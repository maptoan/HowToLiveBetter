import type {
  ChatMessage,
  CorpusIndexEntry,
  DocRagChunk,
  FullEntry,
  UserProfile,
} from './types';
import { isChinaOnlyScope, isVnLawScope, LENS_LABELS, RATIO_LABELS } from './types';
import { formatWhoLabel } from './profile';
import type { SafetyAssessment } from './safety';

export const GEMINI_PRESET_MODELS = [
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Mặc định · Nhanh & tiết kiệm)' },
  { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (Phân tích sâu)' },
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite (Siêu nhẹ · Tiết kiệm quota)' },
] as const;

export const VALID_MODEL_ID_RE = /^[a-zA-Z0-9._-]+$/;

export interface CitationValidationResult {
  validInContext: string[];
  validOutsideContext: string[];
  hallucinated: string[];
  hasChinaOnlyCited: boolean;
  hasVnLawCited: boolean;
  hasVnLawAlertCited: boolean;
}

const CITATION_RE = /\[\[(?:P(\d{1,2})-M(\d{1,3})|(?:Phần|Chương)\s*(\d{1,2})\s*,?\s*Mục\s*(\d{1,3}))\]\]|(?:Phần|Chương)\s+(\d{1,2})\s*,?\s*Mục\s+(\d{1,3})\b/gi;

export function extractCitedEntryIds(text: string): string[] {
  const ids = new Set<string>();
  CITATION_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = CITATION_RE.exec(text)) !== null) {
    const ch = m[1] || m[3] || m[5];
    const n = m[2] || m[4] || m[6];
    if (ch && n) ids.add(`${+ch}-${+n}`);
  }
  return [...ids];
}

/**
 * Post-validate all citations emitted by Gemini into 3 explicit trust tiers.
 */
export function validateCitations(
  responseText: string,
  retrievedEntryIds: string[],
  corpusMap: Map<string, CorpusIndexEntry>
): CitationValidationResult {
  const retrievedSet = new Set(retrievedEntryIds);
  const cited = extractCitedEntryIds(responseText);
  const validInContext: string[] = [];
  const validOutsideContext: string[] = [];
  const hallucinated: string[] = [];
  let hasChinaOnlyCited = false;
  let hasVnLawCited = false;
  let hasVnLawAlertCited = false;

  for (const id of cited) {
    const entry = corpusMap.get(id);
    if (!entry) {
      hallucinated.push(id);
      continue;
    }
    if (entry.chinaOnly || isChinaOnlyScope(entry.scope)) hasChinaOnlyCited = true;
    if (isVnLawScope(entry.scope)) hasVnLawCited = true;
    if (entry.scope === 'vn_law_alert') hasVnLawAlertCited = true;
    if (retrievedSet.has(id)) validInContext.push(id);
    else validOutsideContext.push(id);
  }

  return { validInContext, validOutsideContext, hallucinated, hasChinaOnlyCited, hasVnLawCited, hasVnLawAlertCited };
}

export function packRagContext(
  entries: FullEntry[],
  docChunks: DocRagChunk[],
  maxChars = 14000
): string {
  const blocks: string[] = [];
  let used = 0;

  for (const e of entries) {
    const srcShort = e.sources
      .slice(0, 3)
      .map((s) => `${s.label}${s.urls[0] ? ` (${s.urls[0].href})` : ''}`)
      .join('; ');
    const whoStr = formatWhoLabel(e.who);
    const block = [
      `[ENTRY id="P${e.ch}-M${e.n}" ratio="${RATIO_LABELS[e.ratio]}" evidence="${e.grade}" scale="${LENS_LABELS[e.costTags.lens]}" scope="${e.scope}"${e.lawDate ? ` lawDate="${e.lawDate}"` : ''} chinaOnly="${e.chinaOnly}" dispute="${e.dispute}" unverified="${e.unverified}"${whoStr ? ` who="${whoStr}"` : ''}]`,
      `Tiêu đề: ${e.title}`,
      `Chi phí: ${e.cost}`,
      `Nói dễ hiểu: ${e.easy}`,
      `Lợi ích: ${e.benefit}`,
      `Ghi chú: ${e.note}`,
      srcShort ? `Nguồn: ${srcShort}` : '',
      `[/ENTRY]`,
    ]
      .filter(Boolean)
      .join('\n');

    if (used + block.length > maxChars && blocks.length >= 3) break;
    blocks.push(block);
    used += block.length + 2;
  }

  for (const c of docChunks) {
    const block = [
      `[DOC id="${c.id}" title="${c.docTitle}" heading="${c.heading}" chinaOnly="${c.chinaOnly}"]`,
      c.text,
      `[/DOC]`,
    ].join('\n');
    if (used + block.length > maxChars) break;
    blocks.push(block);
    used += block.length + 2;
  }

  return blocks.join('\n\n');
}

export function buildSkillSystemPrompt(profile: UserProfile, safety: SafetyAssessment): string {
  const profileParts: string[] = [];
  if (typeof profile.age === 'number') profileParts.push(`${profile.age} tuổi`);
  if (profile.sex === 'm') profileParts.push('nam');
  if (profile.sex === 'f') profileParts.push('nữ');
  if (profile.pregnant) profileParts.push('đang mang thai/sau sinh');
  if (profile.infantUnder3) profileParts.push('nhà có con dưới 3 tuổi');
  if (profile.child3to18) profileParts.push('nhà có con 3–18 tuổi');
  if (profile.elderCare) profileParts.push('chăm người lớn tuổi');

  return [
    'Bạn là trợ lý tra cứu cuốn «Cẩm nang sống đáng giá».',
    '',
    'QUY TẮC BẮT BUỘC:',
    '1. CHỈ trả lời dựa trên các khối [ENTRY] và [DOC] được cung cấp trong ngữ cảnh. Không tra ra thì nói thẳng sách không viết; nếu bổ sung hiểu biết thông thường thì phải tách mục riêng và ghi rõ đó không phải nội dung của sách. Tuyệt đối không bịa con số, DOI hay điều luật.',
    '2. Trích dẫn mỗi mục bằng ĐÚNG định dạng [[Phần X, Mục Y]] (ví dụ: [[Phần 8, Mục 18]]). CHỈ trích dẫn những ID có thật trong danh sách [ENTRY] đã cấp.',
    '3. Bốn loại lợi ích (Tuổi thọ, Thời gian & sức lực, Tiền bạc, Tự do thân thể) TÍNH RIÊNG, tuyệt đối không quy đổi hay xếp chung thứ hạng giữa các loại khác nhau.',
    '4. Xếp thứ tự theo trường ratio (Đáng rất cao > Đáng cao > Bình thường) đã tính sẵn, cùng hạng xếp theo chứng cứ A > B > C. Nhắc rõ hạng đáng đồng tiền là nhận định tác giả (mức C), khác với mức chứng cứ.',
    '5. Chép nguyên văn con số, KTC 95%, nhóm đối tượng, mốc thời gian. Với HR/RR/OR giải thích ngắn gọn bên cạnh mà không xóa giá trị gốc.',
    '6. Phân nhánh bắt buộc theo thuộc tính scope của từng [ENTRY]: (a) scope="vn_law" hoặc "universal_vn_law": trả lời theo pháp luật Việt Nam, nêu mốc hiệu lực (mặc định 11/2026) và nhắc kiểm tra văn bản sửa đổi mới nhất; (b) scope="vn_law_alert": BẮT BUỘC nhấn mạnh cảnh báo khác biệt pháp luật Việt Nam ngay đoạn đầu để tránh hiểu lầm theo bản gốc; (c) scope="cn_institution" hoặc "principle_cn_ref" (chinaOnly="true"): BẮT BUỘC nhắc rõ «Đặc thù Trung Quốc — không áp dụng tại Việt Nam». Nếu dispute="true", nêu thêm một câu về chứng cứ chiều ngược lại. Nếu unverified="true", tuyệt đối không dùng làm kết luận chắc chắn.',
    '7. Với việc liên quan người lạ (bậc 4: cứu người lạ, bảo lãnh, chuyển tiền giúp), nêu đủ cả rủi ro lẫn lợi ích. Với việc pháp lý, nói kèm chi phí quá trình (thời gian kiện tụng, án phí không gồm phí luật sư).',
    '8. Giọng điềm tĩnh, dễ hiểu, không lên lớp, KHÔNG dùng dấu chấm than (!), viết bằng tiếng Việt. Không thay thế bác sĩ, luật sư, kế toán; không đưa lời khuyên đầu tư cá nhân.',
    '',
    'KHUNG TRẢ LỜI CHUẨN:',
    '1. **Kết luận một câu**: có đáng/nên làm không và bước đầu tiên là gì.',
    '2. **Làm mấy việc này trước** (3–7 mục, tách nhóm nếu khác loại lợi ích): hành động (động từ đầu câu), bỏ ra gì, đổi lại gì, mức chứng cứ, [[Phần X, Mục Y]].',
    '3. **Đừng làm / không cần làm** (nếu sách có mục phản đối hoặc bằng chứng ngược lại).',
    '4. **Sách không viết** (nêu trung thực nếu câu hỏi có phần vượt ngoài dữ liệu đã cung cấp).',
    '5. **Điểm xem lại** (nếu cần: khi nào đánh giá lại hoặc tín hiệu đổi ý).',
    profileParts.length ? `\nHỒ SƠ NGƯỜI HỎI: ${profileParts.join(', ')}.` : '',
    safety.triggered ? `\nCẢNH BÁO BƯỚC 0 BẮT BUỘC: ${safety.promptDirective}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function mapGeminiError(status: number, bodyText = ''): string {
  if (status === 400) {
    return 'Yêu cầu không hợp lệ (400). Kiểm tra lại tên model Gemini hoặc thử rút gọn câu hỏi.';
  }
  if (status === 401 || status === 403) {
    return 'API Key không hợp lệ hoặc không có quyền gọi model này (401/403). Vui lòng kiểm tra lại Key trong Cài đặt.';
  }
  if (status === 404) {
    return 'Không tìm thấy model Gemini đã chọn (404). Hãy đổi sang «gemini-2.5-flash» trong Cài đặt.';
  }
  if (status === 429) {
    return 'Đã chạm giới hạn tốc độ/quota của Gemini API (429). Vui lòng đợi khoảng 60 giây hoặc chuyển sang «gemini-2.5-flash-lite».';
  }
  if (status >= 500) {
    return `Máy chủ Google Gemini đang tạm bận (${status}). Bạn hãy bấm thử lại sau vài giây.`;
  }
  return `Lỗi kết nối Gemini API (${status})${bodyText ? `: ${bodyText.slice(0, 140)}` : ''}.`;
}

export async function testGeminiConnection(apiKey: string, model: string): Promise<{ ok: boolean; message: string }> {
  const key = apiKey.trim();
  const mdl = model.trim();
  if (!key) return { ok: false, message: 'Vui lòng nhập Gemini API Key trước.' };
  if (!VALID_MODEL_ID_RE.test(mdl)) return { ok: false, message: 'Tên model không hợp lệ.' };

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mdl)}:generateContent`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
      },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: 'Trả lời đúng 1 chữ: OK' }] }],
        generationConfig: { maxOutputTokens: 16, temperature: 0 },
      }),
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      return { ok: false, message: mapGeminiError(res.status, errTxt) };
    }
    return { ok: true, message: `Kết nối thành công với ${mdl}.` };
  } catch {
    return { ok: false, message: 'Không thể kết nối tới máy chủ Gemini. Kiểm tra lại kết nối mạng.' };
  }
}

export interface StreamGeminiOptions {
  apiKey: string;
  model: string;
  systemPrompt: string;
  history: ChatMessage[];
  userQuestion: string;
  ragContext: string;
  signal?: AbortSignal;
  onChunk: (fullTextSoFar: string) => void;
}

/**
 * Stream answer from Gemini REST API using SSE line-buffered parser and x-goog-api-key header.
 * Sliding window keeps max 3 recent turns (6 messages) with pure Q&A text (never resending old RAG contexts).
 */
export async function streamGeminiAnswer(opts: StreamGeminiOptions): Promise<{
  text: string;
  finishReason?: string;
  safetyBlocked?: boolean;
}> {
  const mdl = opts.model.trim();
  if (!VALID_MODEL_ID_RE.test(mdl)) {
    throw new Error('Tên model Gemini không hợp lệ.');
  }

  // Sliding window: last 3 completed turns (6 messages), excluding errored/offline-only messages
  const recentHistory = opts.history
    .filter((m) => !m.error && !m.offlineRagOnly && m.text.trim())
    .slice(-6)
    .map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text.slice(0, 2500) }],
    }));

  const currentTurnText = [
    `CÂU HỎI CỦA NGƯỜI DÙNG:\n${opts.userQuestion}`,
    '',
    opts.ragContext
      ? `NGỮ CẢNH ĐÃ TRA TỪ «CẨM NANG SỐNG ĐÁNG GIÁ» (CHỈ ĐƯỢC DÙNG DỮ LIỆU NÀY):\n${opts.ragContext}`
      : 'KHÔNG TRA ĐƯỢC MỤC NÀO KHỚP TRONG SÁCH. Hãy nói rõ sách không viết mục liên quan.',
  ].join('\n');

  const contents = [...recentHistory, { role: 'user', parts: [{ text: currentTurnText }] }];
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mdl)}:streamGenerateContent?alt=sse`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': opts.apiKey.trim(),
    },
    signal: opts.signal,
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: opts.systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!res.ok) {
    const errTxt = await res.text().catch(() => '');
    throw new Error(mapGeminiError(res.status, errTxt));
  }

  if (!res.body) {
    throw new Error('Trình duyệt không hỗ trợ đọc luồng phản hồi (ReadableStream).');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';
  let finishReason: string | undefined;
  let safetyBlocked = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split(/\r?\n\r?\n/);
    buffer = events.pop() || '';

    for (const evt of events) {
      const dataLines = evt
        .split(/\r?\n/)
        .filter((l) => l.startsWith('data:'))
        .map((l) => l.slice(5).trim());
      if (!dataLines.length) continue;
      const jsonStr = dataLines.join('\n');
      if (jsonStr === '[DONE]') continue;

      try {
        const parsed = JSON.parse(jsonStr);
        if (parsed.promptFeedback?.blockReason) {
          safetyBlocked = true;
        }
        const cand = parsed.candidates?.[0];
        if (cand?.finishReason) {
          finishReason = cand.finishReason;
          if (cand.finishReason === 'SAFETY') safetyBlocked = true;
        }
        const parts = cand?.content?.parts;
        if (Array.isArray(parts)) {
          let added = '';
          for (const p of parts) {
            if (typeof p?.text === 'string') added += p.text;
          }
          if (added) {
            fullText += added;
            opts.onChunk(fullText);
          }
        }
      } catch {
        // Ignore partial non-JSON lines
      }
    }
  }

  return { text: fullText, finishReason, safetyBlocked };
}
