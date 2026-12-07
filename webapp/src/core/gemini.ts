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

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export const GEMMA_MODEL_ID = 'gemma-4-31b-it';

/** Chuỗi dự phòng khi model đã chọn lỗi/hết quota: thử lần lượt theo thứ tự này. */
export const GEMINI_FALLBACK_MODELS = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'] as const;

/**
 * Đuôi chuỗi riêng cho đường proxy (khóa chung của ấn bản): Gemma 4 31B đứng cuối.
 * Quota ngày của Gemma rất cao nên cứu được ngày họ Gemini cạn, nhưng nó chậm và
 * hay quá tải nên không làm mặc định (panel 2 vòng 02/12/2026).
 */
export const GEMINI_PROXY_TAIL_MODELS = [GEMMA_MODEL_ID] as const;

export const GEMINI_PRESET_MODELS = [
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Mặc định · Nhanh & tiết kiệm)' },
  { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash-Lite (Dự phòng 1)' },
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Dự phòng 2)' },
  { id: 'gemini-4-argon', label: 'Gemini 4 Argon (Suy luận sâu nhất)' },
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Suy luận sâu)' },
  { id: 'gemini-4-neon', label: 'Gemini 4 Neon' },
  { id: 'gemma-4-31b-it', label: 'Gemma 4 31B (Dự phòng cuối · chậm, quota ngày cao)' },
] as const;

/** Model đã bị loại khỏi danh sách: lựa chọn cũ lưu trong máy được chuyển về mặc định. */
const REMOVED_GEMINI_MODELS = new Set(['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.5-flash-lite']);

export function normalizeGeminiModel(model: string): string {
  const m = model.trim();
  return REMOVED_GEMINI_MODELS.has(m) ? DEFAULT_GEMINI_MODEL : m;
}

/**
 * Chuỗi thử gọi: model đã chọn trước, rồi các model dự phòng (bỏ trùng).
 * Đường proxy thêm Gemma ở cuối chuỗi; đường khóa riêng không tự thêm Gemma.
 * Người đọc chọn tay Gemma thì chuỗi là [Gemma, 3.1 Flash-Lite, Hydrogen] ở cả hai đường.
 */
export function buildGeminiModelChain(selected: string, viaProxy = false): string[] {
  const chain: string[] = [];
  const tail = viaProxy ? GEMINI_PROXY_TAIL_MODELS : [];
  for (const m of [normalizeGeminiModel(selected), ...GEMINI_FALLBACK_MODELS, ...tail]) {
    if (m && !chain.includes(m)) chain.push(m);
  }
  return chain;
}

export const VALID_MODEL_ID_RE = /^[a-zA-Z0-9._-]+$/;

/**
 * Máy chủ proxy của ấn bản: giữ khóa mặc định phía máy chủ.
 * Người đọc chưa nhập khóa riêng sẽ gọi qua proxy; có khóa riêng thì gọi thẳng Google.
 */
export const GEMINI_PROXY_BASE = 'https://ai.toanm.ap.vn';

function geminiEndpoint(
  apiKey: string,
  model: string,
  action: 'generateContent' | 'streamGenerateContent',
  questionId?: string
): { url: string; headers: Record<string, string> } {
  const key = apiKey.trim();
  const suffix = action === 'streamGenerateContent' ? '?alt=sse' : '';
  if (key) {
    return {
      url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:${action}${suffix}`,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    };
  }
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  // Proxy đếm trần lượt theo câu hỏi (cùng một id qua các mắt xích dự phòng),
  // không đếm theo từng lượt gọi HTTP.
  if (questionId) headers['x-question-id'] = questionId;
  return {
    url: `${GEMINI_PROXY_BASE}/v1beta/models/${encodeURIComponent(model)}:${action}${suffix}`,
    headers,
  };
}

export interface GradeMismatch {
  id: string;
  claimed: string;
  actual: string;
}

export interface CitationValidationResult {
  validInContext: string[];
  validOutsideContext: string[];
  hallucinated: string[];
  /** Câu trả lời ghi mức chứng cứ khác với sách cho mục được trích dẫn kèm theo. */
  gradeMismatches: GradeMismatch[];
  hasChinaOnlyCited: boolean;
  hasVnLawCited: boolean;
  hasVnLawAlertCited: boolean;
}

// Nhánh trích dẫn trần (không [[ ]]) không được khớp phần đầu của một trích dẫn
// [[...]] bị cắt cụt (ví dụ "[[Phần 5, Mục 4" dở dang thành Mục 4).
const CITATION_RE = /\[\[(?:P(\d{1,2})-M(\d{1,3})|(?:Phần|Chương)\s*(\d{1,2})\s*,?\s*Mục\s*(\d{1,3}))\]\]|(?<!\[\[)(?:Phần|Chương)\s+(\d{1,2})\s*,?\s*Mục\s+(\d{1,3})\b/gi;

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

  // Hậu kiểm mức chứng cứ: mỗi khẳng định "mức chứng cứ X" đứng trước một trích dẫn
  // phải khớp trường grade của mục đó trong sách. Chỉ xét đoạn văn ngay trước trích dẫn.
  const gradeMismatches: GradeMismatch[] = [];
  const GRADE_CLAIM_RE = /(?:mức chứng cứ|chứng cứ mức|hạng chứng cứ|chứng cứ\s*:)\s*\**\s*([ABC])\b/gi;
  CITATION_RE.lastIndex = 0;
  let prevEnd = 0;
  let cm: RegExpExecArray | null;
  while ((cm = CITATION_RE.exec(responseText)) !== null) {
    const ch = cm[1] || cm[3] || cm[5];
    const n = cm[2] || cm[4] || cm[6];
    const segment = responseText.slice(prevEnd, cm.index).slice(-400);
    prevEnd = cm.index + cm[0].length;
    if (!ch || !n) continue;
    const id = `${+ch}-${+n}`;
    const entry = corpusMap.get(id);
    if (!entry) continue;
    GRADE_CLAIM_RE.lastIndex = 0;
    let gm: RegExpExecArray | null;
    let claimed: string | null = null;
    while ((gm = GRADE_CLAIM_RE.exec(segment)) !== null) claimed = gm[1];
    if (claimed && claimed !== entry.grade) {
      if (!gradeMismatches.some((g) => g.id === id && g.claimed === claimed)) {
        gradeMismatches.push({ id, claimed, actual: entry.grade });
      }
    }
  }

  return { validInContext, validOutsideContext, hallucinated, gradeMismatches, hasChinaOnlyCited, hasVnLawCited, hasVnLawAlertCited };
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
    return 'Không tìm thấy model Gemini đã chọn (404). Hãy đổi sang «gemini-3.5-flash-lite» trong Cài đặt.';
  }
  if (status === 429) {
    return 'Đã chạm giới hạn tốc độ/quota của Gemini API (429). Vui lòng đợi khoảng 60 giây rồi thử lại.';
  }
  if (status >= 500) {
    return `Máy chủ Google Gemini đang tạm bận (${status}). Bạn hãy bấm thử lại sau vài giây.`;
  }
  return `Lỗi kết nối Gemini API (${status})${bodyText ? `: ${bodyText.slice(0, 140)}` : ''}.`;
}

export async function testGeminiConnection(apiKey: string, model: string): Promise<{ ok: boolean; message: string }> {
  const key = apiKey.trim();
  const mdl = model.trim();
  if (!VALID_MODEL_ID_RE.test(mdl)) return { ok: false, message: 'Tên model không hợp lệ.' };

  const { url, headers } = geminiEndpoint(key, mdl, 'generateContent');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: 'Trả lời đúng 1 chữ: OK' }] }],
        generationConfig: { maxOutputTokens: 16, temperature: 0 },
      }),
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      const proxyErr = parseProxyError(errTxt);
      return {
        ok: false,
        message: proxyErr.proxyCode && proxyErr.message ? proxyErr.message : mapGeminiError(res.status, errTxt),
      };
    }
    return {
      ok: true,
      message: key
        ? `Kết nối thành công với ${mdl} bằng khóa của bạn.`
        : `Kết nối thành công với ${mdl} qua máy chủ ấn bản.`,
    };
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
  /** Mã của câu hỏi hiện tại: proxy đếm trần lượt theo mã này qua mọi mắt xích dự phòng. */
  questionId?: string;
  signal?: AbortSignal;
  onChunk: (fullTextSoFar: string) => void;
}

interface StreamAttemptResult {
  text: string;
  finishReason?: string;
  safetyBlocked?: boolean;
}

class GeminiHttpError extends Error {
  status: number;
  proxyCode?: string;
  /** Luồng bị cắt giữa chừng (cụt/chạm trần/ngắt kết nối): đáng thử lại một lượt mới. */
  truncated?: boolean;
  constructor(status: number, message: string, proxyCode?: string, truncated?: boolean) {
    super(message);
    this.status = status;
    this.proxyCode = proxyCode;
    this.truncated = truncated;
  }
}

/** Proxy ấn bản trả mã lỗi riêng để phân biệt trần của proxy với quota của Google. */
function parseProxyError(bodyText: string): { proxyCode?: string; message?: string } {
  try {
    const d = JSON.parse(bodyText) as { proxyCode?: string; error?: { proxyCode?: string; message?: string }; message?: string };
    return { proxyCode: d?.proxyCode || d?.error?.proxyCode, message: d?.error?.message || d?.message };
  } catch {
    return {};
  }
}

/**
 * Lỗi được phép chuyển sang model dự phòng: model không tồn tại, hết quota Google,
 * máy chủ bận, hoặc proxy báo mắt xích này đang bận/cầu chì mở.
 * Trần lượt của proxy (proxy_rate_limited) thì dừng chuỗi và báo thẳng cho người đọc,
 * vì thử model khác qua cùng proxy cũng chạm cùng một trần.
 */
function isRetryableGeminiError(err: unknown): boolean {
  if (err instanceof GeminiHttpError) {
    if (err.proxyCode === 'proxy_rate_limited') return false;
    if (err.proxyCode) return true;
    return err.status === 404 || err.status === 429 || err.status >= 500;
  }
  // Lỗi mạng (fetch ném TypeError) trước khi nhận được chữ nào: cho phép dự phòng.
  return err instanceof TypeError;
}

/** Gộp text của các part, bỏ part suy luận nội bộ (Gemma 4 sinh thought part mặc định). */
export function extractTextFromParts(parts: unknown): string {
  if (!Array.isArray(parts)) return '';
  let out = '';
  for (const p of parts) {
    const part = p as { thought?: unknown; text?: unknown } | null;
    if (part?.thought) continue;
    if (typeof part?.text === 'string') out += part.text;
  }
  return out;
}

function generationConfigForModel(mdl: string): Record<string, unknown> {
  if (mdl === GEMMA_MODEL_ID) {
    // Token suy luận của Gemma ăn vào trần đầu ra: nâng trần và giảm suy luận,
    // tránh câu trả lời rỗng do chạm trần trước khi viết được chữ nào.
    return { temperature: 0.2, maxOutputTokens: 8192, thinkingConfig: { thinkingLevel: 'minimal' } };
  }
  // Trần 2048 từng làm câu trả lời dài bị cắt giữa chữ (token suy luận của họ
  // Gemini cũng ăn vào trần đầu ra, cộng câu trả lời cấu trúc dài): nâng lên 8192.
  return { temperature: 0.2, maxOutputTokens: 8192 };
}

/**
 * Nhận diện câu trả lời dở dang theo cấu trúc của ứng dụng: kết thúc bằng dấu
 * hai chấm hứa hẹn phần tiếp, trích dẫn [[...]] chưa đóng, dòng cuối chỉ là
 * tiêu đề, hoặc có mục "Làm mấy việc này trước" mà không có hành động nào.
 */
export function looksTruncatedAnswer(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (/[:：]$/.test(trimmed)) return true;
  if (/\[\[[^\]]*$/.test(trimmed)) return true;
  const lastLine = trimmed.split(/\r?\n/).pop()?.trim() || '';
  // Dòng cuối chỉ là tiêu đề: tiêu đề markdown, hoặc một đoạn in đậm duy nhất
  // không chứa dấu kết câu (dòng in đậm trọn câu như "**Tóm lại: đáng làm.**"
  // là câu kết hợp lệ, không phải tiêu đề dở).
  if (/^#{1,4}\s+.+$/.test(lastLine)) return true;
  if (/^\*\*[^*]*[^\s.!?…\]]\*\*$/.test(lastLine)) return true;
  // Có mục "Làm mấy việc này trước" mà không có hành động nào phía sau: chỉ coi
  // là dở dang khi cũng không có mục liệt kê và không có lời thừa nhận sách
  // không viết (ca trung thực khi sách không nêu hành động phù hợp).
  const actionsHeadingIdx = trimmed.search(/Làm mấy việc này trước/);
  const afterHeading = actionsHeadingIdx >= 0 ? trimmed.slice(actionsHeadingIdx) : '';
  if (actionsHeadingIdx >= 0 && !/hành động/i.test(afterHeading)) {
    const hasListItems = /^\s*(?:[-*•]|\d+[.)])\s+\S/m.test(afterHeading);
    const admitsNoCoverage = /Sách không viết|không viết mục/i.test(trimmed);
    if (!hasListItems && !admitsNoCoverage) return true;
  }
  return false;
}

const CONTENT_FILTER_FINISH_REASONS = new Set([
  'SAFETY',
  'RECITATION',
  'BLOCKLIST',
  'PROHIBITED_CONTENT',
  'SPII',
  'LANGUAGE',
]);

/**
 * Đánh giá điểm kết thúc luồng theo danh sách trắng: chỉ STOP kèm chữ nhìn
 * thấy được mới là kết thúc sạch. Luồng cụt (không finishReason), chạm trần
 * token, bị bộ lọc nội dung chặn giữa chừng, hoặc finishReason lạ đều thành
 * lỗi rõ ràng — tránh trình bày câu trả lời bị cắt như thể đã hoàn chỉnh.
 * Riêng ca bị chặn an toàn mà chưa có chữ nào thì trả null để nơi gọi thay
 * bằng thông báo an toàn riêng.
 */
export function streamEndError(
  fullText: string,
  finishReason: string | undefined,
  safetyBlocked: boolean
): { message: string; truncated: boolean } | null {
  const hasText = !!fullText.trim();
  if (safetyBlocked || (finishReason && CONTENT_FILTER_FINISH_REASONS.has(finishReason))) {
    if (hasText) {
      return {
        message: 'Câu trả lời bị bộ lọc an toàn của Google chặn giữa chừng. Bạn hãy xem các mục sách đã tra cứu ở bên dưới.',
        truncated: false,
      };
    }
    // Rỗng do chặn an toàn (SAFETY/promptFeedback): nơi gọi thay bằng thông báo
    // an toàn riêng. Rỗng do bộ lọc nội dung khác (RECITATION, BLOCKLIST...):
    // không có thông báo riêng nên phải thành lỗi rõ ràng.
    return safetyBlocked
      ? null
      : {
          message: 'Câu trả lời bị bộ lọc nội dung của Google chặn. Bạn hãy xem các mục sách đã tra cứu ở bên dưới.',
          truncated: false,
        };
  }
  if (finishReason === 'MAX_TOKENS') {
    return {
      message: hasText
        ? 'Câu trả lời bị cắt vì chạm giới hạn độ dài của model. Bạn hãy hỏi lại, hoặc hỏi hẹp hơn.'
        : 'Model chạm trần token trước khi viết được nội dung.',
      truncated: true,
    };
  }
  if (finishReason === 'STOP') {
    if (!hasText) return { message: 'Model không trả về nội dung.', truncated: true };
    // Model đôi khi dừng sớm với STOP ngay sau một tiêu đề (quan sát thực tế
    // 07/12/2026: luồng hoàn thành trong ~1 giây với câu trả lời cụt): coi các
    // dấu hiệu cấu trúc dở dang là bị cắt để thử lại thay vì trình bày như xong.
    if (looksTruncatedAnswer(fullText)) {
      return { message: 'Luồng trả lời bị ngắt giữa chừng. Bạn hãy hỏi lại.', truncated: true };
    }
    return null;
  }
  return {
    message: hasText
      ? 'Luồng trả lời bị ngắt giữa chừng. Bạn hãy hỏi lại.'
      : 'Model không trả về nội dung.',
    truncated: true,
  };
}

/** Phân tích một sự kiện SSE của Gemini: chữ mới, finishReason, cờ chặn an toàn. */
export function parseGeminiSseEvent(evt: string): {
  addedText: string;
  finishReason?: string;
  safetyBlocked: boolean;
} {
  const dataLines = evt
    .split(/\r?\n/)
    .filter((l) => l.startsWith('data:'))
    .map((l) => l.slice(5).trim());
  if (!dataLines.length) return { addedText: '', safetyBlocked: false };
  const jsonStr = dataLines.join('\n');
  if (jsonStr === '[DONE]') return { addedText: '', safetyBlocked: false };
  try {
    const parsed = JSON.parse(jsonStr);
    const cand = parsed.candidates?.[0];
    const finishReason: string | undefined = cand?.finishReason || undefined;
    return {
      addedText: extractTextFromParts(cand?.content?.parts),
      finishReason,
      safetyBlocked: !!parsed.promptFeedback?.blockReason || finishReason === 'SAFETY',
    };
  } catch {
    return { addedText: '', safetyBlocked: false };
  }
}

/** Model họ Gemini quá 15 giây chưa có chữ đầu tiên thì bỏ mắt xích, chuyển dự phòng. Gemma được miễn vì nó vốn chậm. */
const TTFT_DEADLINE_MS = 15000;

async function streamGeminiAttempt(
  opts: StreamGeminiOptions,
  mdl: string,
  contents: { role: string; parts: { text: string }[] }[]
): Promise<StreamAttemptResult> {
  const { url, headers } = geminiEndpoint(opts.apiKey, mdl, 'streamGenerateContent', opts.questionId);

  const attemptController = new AbortController();
  let ttftTimedOut = false;
  const onUserAbort = () => attemptController.abort();
  if (opts.signal) {
    if (opts.signal.aborted) attemptController.abort();
    else opts.signal.addEventListener('abort', onUserAbort, { once: true });
  }
  const ttftTimer =
    mdl === GEMMA_MODEL_ID
      ? null
      : setTimeout(() => {
          ttftTimedOut = true;
          attemptController.abort();
        }, TTFT_DEADLINE_MS);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      signal: attemptController.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: opts.systemPrompt }] },
        contents,
        generationConfig: generationConfigForModel(mdl),
      }),
    });

    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      const proxyErr = parseProxyError(errTxt);
      throw new GeminiHttpError(
        res.status,
        proxyErr.proxyCode && proxyErr.message ? proxyErr.message : mapGeminiError(res.status, errTxt),
        proxyErr.proxyCode
      );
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

    const handleEvent = (evt: string) => {
      const parsedEvt = parseGeminiSseEvent(evt);
      if (parsedEvt.safetyBlocked) safetyBlocked = true;
      if (parsedEvt.finishReason) finishReason = parsedEvt.finishReason;
      if (parsedEvt.addedText) {
        if (ttftTimer) clearTimeout(ttftTimer);
        fullText += parsedEvt.addedText;
        opts.onChunk(fullText);
      }
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split(/\r?\n\r?\n/);
      buffer = events.pop() || '';

      for (const evt of events) handleEvent(evt);
    }
    // Sự kiện cuối có thể không kèm dòng trống kết thúc: xử lý nốt phần còn lại
    // trong bộ đệm để không mất chữ cuối và finishReason.
    buffer += decoder.decode();
    if (buffer.trim()) handleEvent(buffer);

    // Luồng cụt (không finishReason) hoặc chạm trần token: coi như lỗi của mắt
    // xích này. Chưa có chữ thì chuỗi chuyển sang model dự phòng; đã có chữ dở
    // thì lỗi được báo rõ thay vì trình bày phần bị cắt như câu trả lời hoàn chỉnh.
    const endError = streamEndError(fullText, finishReason, safetyBlocked);
    if (endError) {
      throw new GeminiHttpError(503, endError.message, undefined, endError.truncated);
    }

    return { text: fullText, finishReason, safetyBlocked };
  } catch (err) {
    if (ttftTimedOut && !opts.signal?.aborted) {
      throw new GeminiHttpError(503, `Model ${mdl} quá 15 giây chưa phản hồi.`);
    }
    // Lỗi mạng của trình duyệt (fetch/read bị ngắt, proxy hủy kết nối khi luồng
    // upstream đứt): đổi thành lỗi 503 tiếng Việt để chuỗi dự phòng xử lý thống nhất.
    if (err instanceof TypeError && !opts.signal?.aborted) {
      throw new GeminiHttpError(503, 'Kết nối tới máy chủ Gemini bị ngắt giữa chừng. Bạn hãy hỏi lại.', undefined, true);
    }
    throw err;
  } finally {
    if (ttftTimer) clearTimeout(ttftTimer);
    if (opts.signal) opts.signal.removeEventListener('abort', onUserAbort);
  }
}

/**
 * Stream answer from Gemini REST API using SSE line-buffered parser and x-goog-api-key header.
 * Sliding window keeps max 3 recent turns (6 messages) with pure Q&A text (never resending old RAG contexts).
 * Nếu model đã chọn lỗi trước khi nhận được chữ nào (404/429/5xx/mạng), tự chuyển sang
 * chuỗi dự phòng: gemini-3.1-flash-lite rồi gemini-4-hydrogen; đường proxy thêm
 * gemma-4-31b-it ở cuối chuỗi.
 */
export async function streamGeminiAnswer(opts: StreamGeminiOptions): Promise<{
  text: string;
  finishReason?: string;
  safetyBlocked?: boolean;
  modelUsed: string;
  fellBack: boolean;
}> {
  const chain = buildGeminiModelChain(opts.model, !opts.apiKey.trim());
  if (!chain.length || !VALID_MODEL_ID_RE.test(chain[0])) {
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

  let lastError: unknown = null;
  // Luồng upstream đôi khi kết thúc cụt không lý do (không finishReason, hoặc
  // STOP ngay sau tiêu đề): thử lại tối đa 3 lượt nữa cho cả câu hỏi, kể cả khi
  // đã nhận một phần chữ — lượt mới viết lại từ đầu và thay thế phần dở.
  let truncationRetriesLeft = 3;
  for (let i = 0; i < chain.length; i++) {
    const mdl = chain[i];
    let receivedText = false;
    const attemptOpts: StreamGeminiOptions = {
      ...opts,
      onChunk: (fullText) => {
        receivedText = true;
        opts.onChunk(fullText);
      },
    };
    try {
      const result = await streamGeminiAttempt(attemptOpts, mdl, contents);
      return { ...result, modelUsed: mdl, fellBack: i > 0 };
    } catch (err) {
      lastError = err;
      if (opts.signal?.aborted) throw err;
      const isTruncated = err instanceof GeminiHttpError && !!err.truncated;
      if (isTruncated && truncationRetriesLeft > 0) {
        truncationRetriesLeft--;
        i--; // thử lại chính model này một lượt mới
        continue;
      }
      // Đã nhận được một phần câu trả lời thì không khởi động lại bằng model khác,
      // trừ ca luồng bị cắt đã hết lượt thử lại: dừng sớm là hành vi riêng của
      // từng model nên model dự phòng vẫn có cơ hội cứu câu trả lời.
      if (receivedText && !isTruncated) throw err;
      if (!isRetryableGeminiError(err) || i === chain.length - 1) break;
    }
  }

  const lastMsg = lastError instanceof Error ? lastError.message : 'Lỗi không xác định khi gọi Gemini API.';
  if (chain.length > 1) {
    throw new Error(`Đã thử các model ${chain.join(', ')} đều không thành công. ${lastMsg}`);
  }
  throw lastError instanceof Error ? lastError : new Error(lastMsg);
}
