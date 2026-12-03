// Proxy Gemini cho web app «Cẩm nang sống đáng giá».
// Giữ API Key phía máy chủ: trình duyệt gọi proxy khi người đọc chưa nhập khóa riêng.
// Chỉ chuyển tiếp generateContent/streamGenerateContent cho các model trong danh sách,
// giới hạn lượt gọi theo IP và toàn cục để bảo vệ quota của khóa mặc định.
//
// Đếm trần lượt theo CÂU HỎI (header x-question-id, cùng một mã qua các mắt xích
// dự phòng), không đếm theo từng lượt gọi HTTP — nếu không, một ngày chuỗi Gemini
// chết sẽ đốt trần ngày gấp 3–4 lần và Gemma ở đuôi chuỗi không còn ngân sách để cứu.
// Mã lỗi riêng (proxyCode) giúp ứng dụng phân biệt trần của proxy với quota của Google:
//   proxy_rate_limited  -> dừng chuỗi, báo thẳng cho người đọc
//   proxy_busy          -> bỏ qua mắt xích này (Gemma đang bận), thử mắt xích sau
//   proxy_circuit_open  -> bỏ qua mắt xích này (model đang lỗi liên tiếp), thử mắt xích sau
import { createServer } from 'node:http';

const PORT = Number(process.env.PORT || 3100);
const API_KEY = (process.env.GEMINI_API_KEY || '').trim();
if (!API_KEY) {
  console.error('Thiếu GEMINI_API_KEY trong môi trường.');
  process.exit(1);
}

const ALLOWED_MODELS = new Set([
  'gemini-3.5-flash-lite',
  'gemini-4-hydrogen',
  'gemini-3.1-flash-lite',
  'gemini-4-argon',
  'gemini-4-carbon',
  'gemini-4-neon',
  'gemma-4-31b-it',
]);

const ALLOWED_ORIGINS = new Set([
  'https://camnangsong.toanm.ap.vn',
  'https://camnang.toanm.ap.vn',
  'https://maptoan.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
]);

const MAX_BODY_BYTES = 512 * 1024;
const PER_IP_QUESTION_LIMIT = 30; // câu hỏi/giờ/IP
const PER_IP_WINDOW_MS = 60 * 60 * 1000;
const GLOBAL_DAILY_QUESTION_LIMIT = 600;
const PER_IP_MAX_CONCURRENT = 2;
const GEMMA_MAX_CONCURRENT = 1; // trần token/phút của Gemma thấp: chỉ 1 lượt cùng lúc
const UPSTREAM_IDLE_TIMEOUT_MS = 30_000; // im lặng quá 30s thì cắt (không cắt câu trả lời dài đang chảy)
const UPSTREAM_TOTAL_TIMEOUT_MS = 300_000;
const CIRCUIT_FAILURE_THRESHOLD = 3;
const CIRCUIT_OPEN_MS = 5 * 60 * 1000;

// questionKey (ip|questionId) -> timestamp lần đầu thấy. Thiếu questionId thì mỗi POST là một câu hỏi riêng.
const seenQuestions = new Map();
let globalDay = '';
const ipInFlight = new Map(); // ip -> số lượt đang chạy
let gemmaInFlight = 0;
const modelStats = new Map(); // model -> { ok, err }
const circuits = new Map(); // model -> { failures, openUntil }

function clientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0].trim();
  return req.socket.remoteAddress || 'unknown';
}

function pruneQuestions(now) {
  const day = new Date(now).toISOString().slice(0, 10);
  if (day !== globalDay) {
    globalDay = day;
    seenQuestions.clear();
    return;
  }
  for (const [k, t] of seenQuestions) {
    if (now - t > PER_IP_WINDOW_MS && !k.startsWith('__today__')) {
      // Giữ lại dấu ngày cho đếm toàn cục: khóa có tiền tố ngày không bị xóa theo giờ.
      if (now - t > 24 * 60 * 60 * 1000) seenQuestions.delete(k);
    }
  }
}

/**
 * Kiểm tra trần lượt cho một câu hỏi. Trả null nếu được phép (và ghi nhận câu hỏi mới),
 * 'global' hoặc 'ip' nếu chạm trần. Cùng một questionId gọi lại (mắt xích dự phòng)
 * không bị đếm thêm.
 */
function checkQuestionLimit(ip, questionId) {
  const now = Date.now();
  pruneQuestions(now);
  const qid = questionId || `__single__${now}-${Math.random().toString(36).slice(2)}`;
  const key = `${ip}|${qid}`;
  if (seenQuestions.has(key)) return null;

  let todayCount = 0;
  let ipHourCount = 0;
  for (const [k, t] of seenQuestions) {
    todayCount += 1;
    if (k.startsWith(`${ip}|`) && now - t < PER_IP_WINDOW_MS) ipHourCount += 1;
  }
  if (todayCount >= GLOBAL_DAILY_QUESTION_LIMIT) return 'global';
  if (ipHourCount >= PER_IP_QUESTION_LIMIT) return 'ip';
  seenQuestions.set(key, now);
  return null;
}

function circuitOpen(model) {
  const c = circuits.get(model);
  return Boolean(c && c.openUntil > Date.now());
}

function recordUpstreamResult(model, ok) {
  const s = modelStats.get(model) || { ok: 0, err: 0 };
  if (ok) s.ok += 1;
  else s.err += 1;
  modelStats.set(model, s);

  const c = circuits.get(model) || { failures: 0, openUntil: 0 };
  if (ok) {
    c.failures = 0;
    c.openUntil = 0;
  } else {
    c.failures += 1;
    if (c.failures >= CIRCUIT_FAILURE_THRESHOLD) {
      c.openUntil = Date.now() + CIRCUIT_OPEN_MS;
      c.failures = 0;
    }
  }
  circuits.set(model, c);
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-question-id',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function sendJson(res, status, obj, origin) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...(origin ? corsHeaders(origin) : {}),
  });
  res.end(body);
}

function sendProxyError(res, status, proxyCode, message, origin) {
  sendJson(res, status, { proxyCode, error: { message } }, origin);
}

const server = createServer(async (req, res) => {
  const startedAt = Date.now();
  const url = new URL(req.url || '/', 'http://localhost');
  const origin = req.headers.origin || '';

  if (url.pathname === '/healthz' && req.method === 'GET') {
    pruneQuestions(Date.now());
    const models = {};
    for (const [m, s] of modelStats) models[m] = s;
    const openCircuits = [...circuits.entries()].filter(([, c]) => c.openUntil > Date.now()).map(([m]) => m);
    sendJson(
      res,
      200,
      { ok: true, todayQuestions: seenQuestions.size, models, openCircuits },
      ALLOWED_ORIGINS.has(origin) ? origin : ''
    );
    return;
  }

  if (!ALLOWED_ORIGINS.has(origin)) {
    sendJson(res, 403, { error: { message: 'Origin không được phép.' } }, '');
    return;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders(origin));
    res.end();
    return;
  }

  const m = url.pathname.match(/^\/v1beta\/models\/([a-zA-Z0-9._-]+):(generateContent|streamGenerateContent)$/);
  if (!m || req.method !== 'POST') {
    sendJson(res, 404, { error: { message: 'Đường dẫn không hỗ trợ.' } }, origin);
    return;
  }
  const [, model, action] = m;
  if (!ALLOWED_MODELS.has(model)) {
    sendJson(res, 404, { error: { message: `Model ${model} không nằm trong danh sách của ấn bản.` } }, origin);
    return;
  }

  const ip = clientIp(req);
  const questionId = typeof req.headers['x-question-id'] === 'string' ? req.headers['x-question-id'].slice(0, 64) : '';

  const limited = checkQuestionLimit(ip, questionId);
  if (limited) {
    sendProxyError(
      res,
      429,
      'proxy_rate_limited',
      limited === 'global'
        ? 'Khóa mặc định của ấn bản đã hết lượt hôm nay. Hãy nhập khóa riêng trong Cài đặt hoặc thử lại ngày mai.'
        : 'Bạn đã gọi AI quá nhiều lần trong một giờ qua khóa mặc định. Hãy đợi hoặc nhập khóa riêng trong Cài đặt.',
      origin
    );
    return;
  }

  if (circuitOpen(model)) {
    sendProxyError(res, 503, 'proxy_circuit_open', `Model ${model} đang tạm lỗi liên tiếp, ứng dụng sẽ thử model dự phòng.`, origin);
    return;
  }

  if ((ipInFlight.get(ip) || 0) >= PER_IP_MAX_CONCURRENT) {
    sendProxyError(res, 429, 'proxy_busy', 'Bạn đang có câu hỏi khác đang chờ trả lời. Hãy đợi câu trả lời xong rồi hỏi tiếp.', origin);
    return;
  }
  if (model === 'gemma-4-31b-it' && gemmaInFlight >= GEMMA_MAX_CONCURRENT) {
    sendProxyError(res, 429, 'proxy_busy', 'Gemma đang bận trả lời một câu hỏi khác.', origin);
    return;
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      sendJson(res, 413, { error: { message: 'Nội dung gửi lên quá lớn.' } }, origin);
      return;
    }
    chunks.push(chunk);
  }
  const body = Buffer.concat(chunks);

  ipInFlight.set(ip, (ipInFlight.get(ip) || 0) + 1);
  if (model === 'gemma-4-31b-it') gemmaInFlight += 1;

  const controller = new AbortController();
  let idleTimer = setTimeout(() => controller.abort(), UPSTREAM_IDLE_TIMEOUT_MS);
  const totalTimer = setTimeout(() => controller.abort(), UPSTREAM_TOTAL_TIMEOUT_MS);
  const resetIdle = () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => controller.abort(), UPSTREAM_IDLE_TIMEOUT_MS);
  };
  req.on('close', () => controller.abort());

  let upstreamStatus = 0;
  try {
    const upstreamUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:${action}${url.search || ''}`;
    const upstream = await fetch(upstreamUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      body,
      signal: controller.signal,
    });
    upstreamStatus = upstream.status;
    resetIdle();

    res.writeHead(upstream.status, {
      'Content-Type': upstream.headers.get('content-type') || 'application/json; charset=utf-8',
      ...corsHeaders(origin),
    });
    if (upstream.body) {
      const reader = upstream.body.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          resetIdle();
          res.write(Buffer.from(value));
        }
      } catch {
        // Luồng bị ngắt giữa chừng (hết thời gian im lặng hoặc client đóng): đóng phản hồi như hiện trạng.
      }
    }
    res.end();
    recordUpstreamResult(model, upstream.status < 400);
  } catch {
    recordUpstreamResult(model, false);
    if (!res.headersSent) {
      sendJson(res, 502, { error: { message: 'Không gọi được máy chủ Google Gemini.' } }, origin);
    } else {
      res.end();
    }
  } finally {
    clearTimeout(idleTimer);
    clearTimeout(totalTimer);
    ipInFlight.set(ip, Math.max(0, (ipInFlight.get(ip) || 1) - 1));
    if (model === 'gemma-4-31b-it') gemmaInFlight = Math.max(0, gemmaInFlight - 1);
    console.log(
      JSON.stringify({ t: new Date().toISOString(), model, status: upstreamStatus, ms: Date.now() - startedAt, q: questionId.slice(0, 8) })
    );
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`hltb-gemini-proxy nghe tại 127.0.0.1:${PORT}`);
});
