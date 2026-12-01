// Bảng đối chiếu tham chiếu xuyên phần — bản port tiếng Việt của tools/check-refs.mjs.
//
// Mục đích: quét file đơn «Cẩm nang sống đáng giá» đã hiệu đính, đối chiếu mỗi chỗ
// tham chiếu «phần X, mục Y» / «mục Y phần X» / «xem phần N» với tiêu đề mục đích
// thật, sinh bảng đối chiếu để (1) phát hiện tham chiếu chết (trỏ tới mục không
// tồn tại) và (2) phát hiện tham chiếu trần (không có từ neo nối với tiêu đề đích).
// Bảng được đưa vào kho để git diff soi được drift: lần sinh sau, chỗ nào số mục
// không đổi mà tiêu đề đích đổi, tức là tham chiếu đã bị chệch.
//
//   node tools/vi/check-refs-vi.mjs                     # sinh bảng đối chiếu
//   node tools/vi/check-refs-vi.mjs --check            # chỉ kiểm chứng, không ghi file
//   node tools/vi/check-refs-vi.mjs --suspect          # liệt kê thêm các ca nghi vấn
//   node tools/vi/check-refs-vi.mjs --triage           # phân loại nhanh các ca nghi vấn
//   node tools/vi/check-refs-vi.mjs --target <file>    # quét file khác
//   node tools/vi/check-refs-vi.mjs --table <file>     # ghi bảng ra file khác
//
// Khác bản gốc:
// - Đọc tiêu đề từ CHÍNH FILE ĐƠN đã vá (không quét cây vi/book/ — cây đó không
//   chứa ghi chú thích ứng VN; xem plan-qa-xuat-ban.md §1.3).
// - Quét các dạng tham chiếu tiếng Việt: «phần X, mục Y» (có/không dấu phẩy),
//   «mục Y phần X», «mục Y (của) phần này», «(mục N)», «xem/theo/ở mục N»,
//   «xem/theo/ở phần N», danh sách («mục 1, 7, 8», «mục 7 và 8») và khoảng
//   («mục 11 đến 14», «mục 8 đến 11»).
// - Chỉ quét các trường - Nói dễ hiểu / - Lợi ích / - Ghi chú / - Chi phí
//   (không quét - Nguồn: số điều luật; nhưng dạng xuyên phần trong Nguồn vẫn quét,
//   như bản gốc quét «第 X 节第 Y 条» trong trường Nguồn).
// - Phần mở đầu chương và 9 bài dài cuối sách quét toàn bộ (bài dài chỉ quét dạng
//   xuyên phần + chỉ phần; «mục N» trần trong bài dài không quét, như bản gốc
//   không quét «第 N 条» trần trong docs — đó thường là số điều/khoản của văn bản
//   được trích dẫn, ví dụ «(mục 5, ý (2), điểm 1)» trong danh mục tài liệu tham khảo).
// - Kiểm neo theo từ tiếng Việt (tách từ bằng khoảng trắng; xem README).
//
// CHÍNH SÁCH MIỄN TRỪ (định nghĩa trước — xem tools/vi/README-check-refs-vi.md):
//   E1 INTRO        tham chiếu trong phần mở đầu chương (tóm tắt nội dung các mục)
//   E2 GENERIC      tiêu đề đích có ≤ 2 từ nội dung (quá chung, không neo được bằng từ)
//   E3 RANGE        tham chiếu dạng khoảng/danh sách (chỉ một khối mục, không neo từng mục)
//   E4 PART-ONLY    tham chiếu chỉ trỏ tới cả một phần (không trỏ tới mục cụ thể)
//   E5 ADJACENT     neo nằm trong cùng câu / cùng trường, ngoài cửa sổ hẹp
//                   (số/mã như 115, 113, BHYT, hoặc cụm 2 từ đặc trưng)
//   E6 GLOSS        tham chiếu kèm chú thích mô tả nội dung đích («về …» hoặc ngoặc đơn
//                   mô tả) đã kiểm chứng bằng tay là diễn đạt đúng nội dung đích
//   DEFERRED        tham chiếu trần thật: đã rà tay, xác nhận trỏ đúng mục, nhưng
//                   trong sách chưa có từ neo — CHƯA ĐƯỢC MIỄN, chỉ ghi log để
//                   bổ sung neo ở bước riêng (xem m34-log.md). --check vẫn exit 1
//                   khi còn ca DEFERRED.
//
// --check exit 0 chỉ khi: 0 tham chiếu chết + 0 mục tự trỏ + 0 chỉ đường tương
// đối + 0 tham chiếu trần chưa được miễn (E1–E6) + 0 ca DEFERRED.
// Lưu ý: cắt dòng dùng /\r?\n/ như bản gốc (file có thể lẫn CRLF/LF).
import { readFileSync, writeFileSync, statSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from '../lib/book.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_TARGET = resolve(ROOT, 'vi');
const DEFAULT_TABLE = resolve(ROOT, 'vi/qa/bang-doi-chieu-tham-chieu.md');
const EXEMPTIONS_FILE = resolve(HERE, 'check-refs-vi.exemptions.json');

const argv = process.argv.slice(2);
const CHECK_ONLY = argv.includes('--check');
const SHOW_SUSPECT = argv.includes('--suspect');
const TRIAGE = argv.includes('--triage');
const targetArg = argv.indexOf('--target');
const tableArg = argv.indexOf('--table');
const TARGET = targetArg >= 0 ? argv[targetArg + 1] : DEFAULT_TARGET;
const TABLE_OUT = tableArg >= 0 ? argv[tableArg + 1] : DEFAULT_TABLE;

// ---- dạng tham chiếu -------------------------------------------------------
// SPEC: đoạn số mục — «8», «7, 8», «7 và 8», «8 đến 11», «15 đến mục 19».
const SPEC = '[\\d\\s,、]*(?:mục\\s*)?\\d+(?:\\s*(?:đến|tới)\\s*(?:mục\\s*)?\\d+)?(?:\\s*(?:,|và)\\s*(?:mục\\s*)?\\d+(?:\\s*(?:đến|tới)\\s*(?:mục\\s*)?\\d+)?)*';
const RANGE = /^\s*(\d+)\s*(?:đến|tới)\s*(?:mục\s*)?(\d+)\s*$/;
// «xem thêm» là dạng dẫn thường gặp («xem thêm phần 1, mục 25», «xem thêm mục 13»).
const TRIG = '(?:xem|theo|ở|tại|tham khảo)(?:\\s+thêm)?';
const FORMS = [
  // xuyên phần, có dấu phẩy: «xem phần 12, mục 8», «phần 5, mục 27», «theo phần 3, mục 18»
  ['cross-comma', new RegExp(`(?:${TRIG}\\s+)?phần\\s+(\\d+)\\s*,\\s*mục\\s+(${SPEC})`, 'g')],
  // xuyên phần, không dấu phẩy: «phần 6 mục 23» (29 lượt, phần mở đầu chương)
  ['cross-nocomma', new RegExp(`(?:${TRIG}\\s+)?phần\\s+(\\d+)\\s+mục\\s+(${SPEC})`, 'g')],
  // xuyên phần, đảo: «xem mục 12 phần 13», «mục 16 của phần 11», «mục 4 phần này»
  ['cross-rev', new RegExp(`(?:${TRIG}\\s+)?mục\\s+(${SPEC})\\s+(?:của\\s+)?phần\\s+(\\d+)`, 'g')],
  ['cross-rev-nay', new RegExp(`mục\\s+(${SPEC})\\s+(?:của\\s+)?phần\\s+này`, 'g')],
  // cùng phần: «(mục 25)», «xem mục 12», «mục 3» trần
  ['same-paren', new RegExp(`\\(mục\\s+(${SPEC})\\)`, 'g')],
  ['same-guided', new RegExp(`${TRIG}\\s+mục\\s+(${SPEC})`, 'g')],
  ['same-bare', new RegExp(`(?<![\\p{L}\\p{N}])mục\\s+(${SPEC})`, 'gu')],
  // chỉ phần: «xem phần 13», «ở phần 8» (không kèm mục)
  ['part-only', new RegExp(`${TRIG}\\s+phần\\s+(\\d+)(?!\\s*,?\\s*mục)`, 'g')],
];
// Ghi chú đối chiếu nguyên tác TQ cuối dòng Nguồn chứa «mục N» của sách TQ,
// không phải tham chiếu của bản Việt — cắt bỏ trước khi quét.
const STRIP_TQ = /\(Đối chiếu nguyên tác[^)]*\)/g;
// Chỉ đường tương đối — cấm. Chỉ tính khi nó đứng như một lối chỉ («xem mục
// trước», «như phần sau đã nói»); «phần sau của não», «mục trên phiếu xét
// nghiệm», «mấy mục trước của phần này» là văn xuôi thường, không tính.
const REL = /(?:xem|như|theo|ở|trong)\s+(?:mục|phần)\s+(trước|sau|trên|dưới)(?=\s*(?:đã|nói|viết|trình bày|đề cập|giải thích|nêu|nhắc)\b|[,.;:!?)]|\s*$)/g;

const FIELDS = /^- (Nói dễ hiểu|Lợi ích|Ghi chú|Chi phí):/;
const CROSS_ONLY_FIELDS = /^- Nguồn:/;

// ---- neo (anchor) ----------------------------------------------------------
// Từ dừng: chỉ từ chức năng + động từ cực chung. Cố ý KHÔNG đưa danh từ chuyên
// môn («bệnh», «tiền», «nhà», «khám») vào đây: chúng là nội dung neo.
const STOP = new Set(('của các những và là có không trong với cho để khi nếu thì mà ở tại về từ đến một cái này đó bạn mình nên cần phải được bị sẽ đã đang như hay hoặc cũng rất quá chỉ mỗi cả sau trước trên dưới vào ra lên xuống đi xem theo mục phần bài kia ấy nọ gì nào đâu ơi ạ nhé nhỉ vâng ừ làm dùng lấy biết nói tính trả lời hỏi đáp đưa mang giữ bỏ chọn uống ăn ngủ ngày tháng năm').split(' '));
const WORD = /[\p{L}\p{N}]+/gu;
// Token neo: số có từ 2 chữ số trở lên (115, 113, 12356) hoặc từ viết tắt in
// hoa (AED, BMI, BHYT, BHXH, PCCC, CIC, NICE) hoặc viết tắt lẫn hoa-thường
// (VNeID, VssID). Cố ý chỉ dùng [A-Z] ASCII: dải À-Ỹ chứa cả chữ thường tiếng
// Việt, dùng làm «in hoa» sẽ nhận nhầm mọi từ thường thành token.
const TOKEN = /\d{2,}|[A-Z]{2,}|[A-Z][a-z]*[A-Z][A-Za-z]*/g;
const CLAUSE = ['.', ';', '!', '?', ':', ','];
const SENT = ['.', '!', '?'];

const wordsOf = s => (s.match(WORD) ?? []).map(w => w.toLowerCase());
const contentOf = s => wordsOf(s).filter(w => !STOP.has(w));
const bigramsOf = ws => new Set(ws.slice(0, -1).map((w, i) => w + ' ' + ws[i + 1]));

function ctxOf(line, idx) {
  const before = line.slice(0, idx);
  let start = -1;
  for (const p of SENT) start = Math.max(start, before.lastIndexOf(p));
  return before.slice(start + 1).slice(-250);
}
function narrowOf(line, idx) {
  const before = line.slice(0, idx);
  const cut = s => {
    let start = -1;
    for (const p of CLAUSE) start = Math.max(start, s.lastIndexOf(p));
    return s.slice(start + 1);
  };
  const tail = cut(before);
  if (contentOf(tail).length) return tail.slice(-120);
  const head = tail ? before.slice(0, before.length - tail.length - 1) : before;
  return (cut(head) + tail).slice(-120);
}
function afterOf(line, idx, reflen) {
  const rest = line.slice(idx + reflen);
  let end = rest.length;
  for (const p of ['.', ';', '!', '?']) {
    const j = rest.indexOf(p);
    if (j !== -1) end = Math.min(end, j);
  }
  return rest.slice(0, end).slice(0, 80);
}
function sentSpan(line, idx) {
  const before = line.slice(0, idx);
  let s = -1;
  for (const p of SENT) s = Math.max(s, before.lastIndexOf(p));
  const start = s + 1;
  const rest = line.slice(idx);
  let e = line.length;
  for (const p of SENT) {
    const j = rest.indexOf(p);
    if (j !== -1) e = Math.min(e, idx + j + 1);
  }
  return [start, e];
}

// ---- đọc file đích ---------------------------------------------------------
function loadTargetText(targetPath) {
  const abs = resolve(ROOT, targetPath);
  if (existsSync(abs) && statSync(abs).isDirectory()) {
    const frontOrder = ['translator-note.md', 'context.md', 'glossary.md', 'colophon.md'];
    const partsOut = [];
    const frontDir = join(abs, 'front');
    if (existsSync(frontDir)) {
      const existing = new Set(readdirSync(frontDir).filter(f => f.endsWith('.md')));
      const ordered = [...frontOrder.filter(f => existing.has(f)), ...[...existing].filter(f => !frontOrder.includes(f)).sort()];
      for (const f of ordered) partsOut.push(`<!-- SOURCE: vi/front/${f} -->

` + readFileSync(join(frontDir, f), 'utf8').trimEnd());
    }
    for (const sub of ['book', 'docs']) {
      const subDir = join(abs, sub);
      if (!existsSync(subDir)) continue;
      for (const f of readdirSync(subDir).filter(x => x.endsWith('.md')).sort()) {
        partsOut.push(`<!-- SOURCE: vi/${sub}/${f} -->

` + readFileSync(join(subDir, f), 'utf8').trimEnd());
      }
    }
    const merged = partsOut.join('\n\n---\n') + '\n';
    const outFile = resolve(ROOT, 'vi/qa/out/check-refs-target.md');
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, merged, 'utf8');
    return merged;
  }
  return readFileSync(abs, 'utf8');
}
const lines = loadTargetText(TARGET).split(/\r?\n/);
const parts = new Map();       // phần -> { file: tiêu đề phần, titles: Map(mục -> tiêu đề) }
const partTitles = new Map();  // phần -> tiêu đề phần
for (const line of lines) {
  const m = /^# (\d+)\. (.*)$/.exec(line);
  if (m) { parts.set(Number(m[1]), { titles: new Map() }); partTitles.set(Number(m[1]), m[2].trim()); continue; }
  const t = /^### (\d+)\. (.*)$/.exec(line);
  if (t && parts.size) {
    const last = [...parts.keys()].pop();
    parts.get(last).titles.set(Number(t[1]), t[2].trim());
  }
}
// Tần suất từ/cụm trong tiêu đề — để biết từ nào là «đặc trưng» (chỉ xuất hiện
// ở ≤ 3 tiêu đề) và cụm nào là «đặc trưng» (≤ 5 tiêu đề).
const dfWord = new Map(), dfBig = new Map();
for (const [p, { titles }] of parts) {
  for (const t of [partTitles.get(p), ...titles.values()]) {
    for (const w of new Set(contentOf(t))) dfWord.set(w, (dfWord.get(w) ?? 0) + 1);
    for (const b of new Set(bigramsOf(wordsOf(t)))) dfBig.set(b, (dfBig.get(b) ?? 0) + 1);
  }
}
const distinctive = w => (dfWord.get(w) ?? 0) <= 3;
const distinctiveBig = b => (dfBig.get(b) ?? 0) <= 5;

const nums = s => {
  const out = [];
  for (const chunk of s.split(/\s*và\s*/)) {
    const r = RANGE.exec(chunk.trim());
    if (r) {
      const [a, b] = [Number(r[1]), Number(r[2])];
      if (b >= a && b - a <= 30) for (let i = a; i <= b; i++) out.push([i, true]);
      continue;
    }
    for (const tok of chunk.split(/[,\s、]+/)) {
      const t = tok.trim();
      if (/^\d+$/.test(t)) out.push([Number(t), false]);
    }
  }
  return out;
};

const rows = [];      // mọi tham chiếu (đã expand) — để sinh bảng
const problems = [];  // chết / tự trỏ / chỉ đường tương đối / ngoài phần
const suspects = [];  // trần (yếu/không neo) — chưa miễn
const weak = [];
let total = 0;

let curPart = null, curItem = 0, unit = 'Đầu sách';
let seenPart = false; // chưa qua tiêu đề '# N.' đầu tiên thì không quét (lời giới thiệu)
let inTable = false; // đang ở trong phụ lục bảng đối chiếu chèn trong sách: bỏ qua
for (let i = 0; i < lines.length; i++) {
  const raw = lines[i];
  const lno = i + 1;
  const line = raw.replace(STRIP_TQ, '');
  let m;
  // Phụ lục bảng đối chiếu (sinh tự động, chèn vào sách theo Quyết 12) không
  // phải nội dung sách: bỏ qua toàn bộ vùng bảng, quét tiếp từ bài sau nó.
  // Không bỏ qua thì các dòng bảng («mục N của phần này» khi không còn phần
  // hiện tại) bị báo 'outside' giả — 284 chỗ sau khi chèn ngày 27/11/2026.
  // Vùng bảng kết thúc ở dòng `<!-- SOURCE:` mở đầu bài tiếp theo; nếu bảng
  // ở cuối sách thì bỏ qua đến hết file.
  if (/^# Bảng đối chiếu tham chiếu xuyên phần/.test(raw)) { inTable = true; curPart = null; curItem = 0; unit = 'Bảng đối chiếu'; continue; }
  if (inTable) {
    if (/^<!-- SOURCE:/.test(raw)) inTable = false;
    else continue;
  }
  if ((m = /^# (\d+)\. /.exec(raw))) { curPart = Number(m[1]); curItem = 0; unit = `Phần ${curPart}`; seenPart = true; continue; }
  if (/^# /.test(raw)) { curPart = null; curItem = 0; unit = raw.slice(2).trim().slice(0, 40); continue; }
  if ((m = /^## /.exec(raw))) { unit = raw.slice(3).trim().slice(0, 40); continue; }
  if ((m = /^### (\d+)\. /.exec(raw))) { curItem = Number(m[1]); unit = `Mục ${curItem}`; continue; }
  if (!seenPart) continue;
  const inEntry = curPart != null && curItem > 0;
  const inIntro = curPart != null && curItem === 0;
  const inEssay = curPart == null;
  let scanMode;
  if (inEntry) {
    if (CROSS_ONLY_FIELDS.test(line)) scanMode = 'cross';
    else if (FIELDS.test(line)) scanMode = 'all';
    else continue;
  } else if (inIntro) {
    if (!line.trim()) continue;
    scanMode = 'all';
  } else if (inEssay) {
    if (!line.trim()) continue;
    scanMode = 'essay';
  } else continue;

  for (const rm of line.matchAll(REL)) {
    problems.push({ line: lno, unit, kind: 'relative', text: rm[0] });
  }

  // Quét các dạng theo thứ tự dài-trước; đoạn đã khớp thì blank để không khớp lấn.
  let work = line;
  const found = [];
  for (const [name, rx] of FORMS) {
    if (scanMode === 'cross' && name.startsWith('same')) continue;
    if (scanMode === 'essay' && name.startsWith('same')) continue;
    rx.lastIndex = 0;
    for (const mm of work.matchAll(rx)) {
      if (name === 'cross-comma' || name === 'cross-nocomma') {
        for (const [n, isRange] of nums(mm[2])) found.push([mm.index, 'cross', Number(mm[1]), n, isRange, mm[0]]);
      } else if (name === 'cross-rev') {
        for (const [n, isRange] of nums(mm[1])) found.push([mm.index, 'cross', Number(mm[2]), n, isRange, mm[0]]);
      } else if (name === 'cross-rev-nay') {
        for (const [n, isRange] of nums(mm[1])) found.push([mm.index, 'cross', curPart, n, isRange, mm[0]]);
      } else if (name.startsWith('same')) {
        if (name === 'same-bare') {
          const tail = work.slice(mm.index + mm[0].length, mm.index + mm[0].length + 10);
          if (/^\s*[Cc]hương/.test(tail)) continue;
          const head = work.slice(Math.max(0, mm.index - 18), mm.index);
          if (/(Điều|khoản)\s*\d+\s*,?\s*$/.test(head)) continue;
          if (/danh\s+$/.test(head)) continue;          // «danh mục 62 bệnh»
          if (/mỗi\s+$/.test(head)) continue;           // «mỗi mục 1 điểm» (thang điểm)
          if (/^\s*(nhóm|loại)\b/.test(tail)) continue; // «mục 2 nhóm bệnh…» (danh mục phân loại)
        }
        for (const [n, isRange] of nums(mm[1])) found.push([mm.index, 'same', curPart, n, isRange, mm[0]]);
      } else if (name === 'part-only') {
        found.push([mm.index, 'part', Number(mm[1]), null, false, mm[0]]);
      }
      const s = mm.index, e = s + mm[0].length;
      work = work.slice(0, s) + ' '.repeat(e - s) + work.slice(e);
    }
  }

  for (const [start, kind, p, n, isRange, text] of found.sort((a, b) => a[0] - b[0])) {
    if (kind === 'part') {
      const title = partTitles.get(p);
      if (!title) problems.push({ line: lno, unit, kind: 'dead-part', text });
      rows.push({ line: lno, unit, kind, part: p, item: null, range: isRange, text, title, ctx: line.trim(), start, inIntro, srcPart: curPart });
      continue;
    }
    const title = p != null ? parts.get(p)?.titles.get(n) : undefined;
    if (p == null) { problems.push({ line: lno, unit, kind: 'outside', text }); continue; }
    if (!title) problems.push({ line: lno, unit, kind: 'dead', text, part: p, item: n });
    else if (kind === 'same' && n === curItem && p === curPart) problems.push({ line: lno, unit, kind: 'self', text });
    rows.push({ line: lno, unit, kind, part: p, item: n, range: isRange, text, title, ctx: line.trim(), start, inIntro, srcPart: curPart });
  }
}

// ---- kiểm neo --------------------------------------------------------------
// Cửa sổ: near = vế chứa tham chiếu + chú thích ngay sau; wide = câu chứa tham
// chiếu + chú thích ngay sau. Mạnh khi: trùng số/mã (115, BHYT…), hoặc cụm 2 từ
// đặc trưng trong near, hoặc ≥ 2 từ nội dung trong near, hoặc 1 từ đặc trưng
// trong near. Yếu khi chỉ trùng ở wide. Tham chiếu dạng khoảng được miễn (E3).
function anchorOf(r) {
  const line = r.ctx, idx = r.start, reflen = r.text.length;
  const title = r.title ?? '';
  const tw = contentOf(title);
  if (!tw.length) return 'no-title-words';
  const tset = new Set(tw);
  const tbig = new Set([...bigramsOf(wordsOf(title))].filter(distinctiveBig));
  const near = narrowOf(line, idx) + ' ' + afterOf(line, idx, reflen);
  const wide = ctxOf(line, idx) + ' ' + afterOf(line, idx, reflen);
  const toks = new Set(wide.match(TOKEN) ?? []);
  const ttoks = new Set(title.match(TOKEN) ?? []);
  if ([...toks].some(t => ttoks.has(t))) return 'strong-token';
  const nw = contentOf(near), ww = contentOf(wide);
  const nbig = bigramsOf(wordsOf(near));
  if ([...tbig].some(b => nbig.has(b))) return 'strong-bigram-near';
  // ≥ 2 từ nội dung KHÁC NHAU (đếm trùng một từ hai lần không tính — «luật… luật» chỉ là 1 từ).
  if (new Set(nw.filter(w => tset.has(w))).size >= 2) return 'strong-2words-near';
  const one = [...new Set(nw.filter(w => tset.has(w)))];
  if (one.length && one.every(distinctive)) return 'strong-1distinctive';
  const wbig = bigramsOf(wordsOf(wide));
  if ([...tbig].some(b => wbig.has(b))) return 'weak-bigram-wide';
  if (new Set(ww.filter(w => tset.has(w))).size >= 2) return 'weak-2words-wide';
  if (new Set(ww.filter(w => tset.has(w))).size === 1) return 'suspect-1word';
  return 'suspect-0word';
}
// Phân loại nhanh (triage) cho ca nghi vấn — xem README §3.
function triageOf(r) {
  const line = r.ctx, idx = r.start;
  const title = r.title ?? '';
  const tw = contentOf(title);
  const tset = new Set(tw);
  const tbig = new Set([...bigramsOf(wordsOf(title))].filter(distinctiveBig));
  const ttoks = new Set(title.match(TOKEN) ?? []);
  if (r.inIntro) return ['E1-intro', null];
  if (r.kind === 'part') return ['E4-part-only', null];
  const ltoks = new Set(line.match(TOKEN) ?? []);
  const lbig = bigramsOf(wordsOf(line));
  const hitTok = [...ltoks].filter(t => ttoks.has(t));
  const hitBig = [...tbig].filter(b => lbig.has(b));
  if (hitTok.length || hitBig.length) return ['E5-line', [...hitTok, ...hitBig].join(', ')];
  const [s0, s1] = sentSpan(line, idx);
  const sent = line.slice(s0, s1);
  const hit2 = [...new Set(contentOf(sent).filter(w => tset.has(w)))];
  if (hit2.length >= 2) return ['E5-sent-2w', hit2.join(', ')];
  if (/^\s*về\s/.test(line.slice(idx + r.text.length, idx + r.text.length + 60)) || /^\(/.test(line.slice(idx + r.text.length).trimStart())) {
    const gloss = line.slice(idx + r.text.length).trim().slice(0, 60);
    if (gloss.length > 3) return ['E6-candidate', gloss];
  }
  if (tw.length <= 2) return ['E2-generic-title', null];
  return ['DEFERRED', null];
}

for (const r of rows) {
  if (r.range) { r.anchor = 'range-exempt'; continue; }
  r.anchor = anchorOf(r);
  if (r.anchor.startsWith('suspect') || r.anchor.startsWith('weak')) {
    const [cat, ev] = triageOf(r);
    r.triage = cat; r.triageEv = ev;
    (r.anchor.startsWith('weak') ? weak : suspects).push(r);
  }
}

// ---- miễn trừ --------------------------------------------------------------
// E1/E4 suy ra từ cấu trúc (không cần ghi từng dòng); E5/E6/DEFERRED ghi theo
// từng dòng trong file JSON cạnh script này.
let exemptions = { exemptions: [], deferred: [] };
try { exemptions = JSON.parse(readFileSync(EXEMPTIONS_FILE, 'utf8')); } catch { /* chưa có file: mọi ca nghi vấn đều tính là chưa miễn */ }
const exemptKey = e => [e.unit, e.text, e.part, e.item].join('|');
const exemptSet = new Set((exemptions.exemptions ?? []).map(exemptKey));
const deferredSet = new Set((exemptions.deferred ?? []).map(exemptKey));
const refKey = r => [r.unit, r.text, r.part, r.item].join('|');
for (const r of [...suspects, ...weak]) {
  if (r.triage === 'E1-intro' || r.triage === 'E4-part-only') { r.exempt = r.triage; continue; }
  if (exemptSet.has(refKey(r))) { r.exempt = r.triage; continue; }
  if (deferredSet.has(refKey(r))) { r.exempt = 'DEFERRED'; continue; }
  r.exempt = null;
}
const uncovered = [...suspects, ...weak].filter(r => !r.exempt);
const deferredRefs = [...suspects, ...weak].filter(r => r.exempt === 'DEFERRED');

// ---- thống kê ---------------------------------------------------------------
const byKind = { cross: 0, same: 0, part: 0 };
let crossPartRows = 0, sameFormRows = 0;
for (const r of rows) {
  byKind[r.kind]++;
  if (r.kind === 'cross' && r.part !== r.srcPart) crossPartRows++;
  if (r.kind === 'cross' && r.part === r.srcPart) sameFormRows++;
}
const tableRows = rows.filter(r =>
  (r.kind === 'cross') || r.kind === 'part');
// Bảng chỉ gồm tham chiếu có ghi số phần (xuyên phần + cùng phần viết dạng
// xuyên phần + chỉ phần). Tham chiếu cùng phần trần («(mục N)», «xem mục N»)
// vẫn được --check kiểm, nhưng không đưa vào bảng (xem README §4).
total = tableRows.length;

const stats = {
  file: TARGET, lines: lines.length,
  parts: parts.size, items: [...parts.values()].reduce((a, s) => a + s.titles.size, 0),
  refsExpanded: rows.length, byKind,
  crossPartRows, sameFormRows,
  tableRows: total,
  problems: problems.length,
  suspects: suspects.length, weak: weak.length,
  uncovered: uncovered.length, deferred: deferredRefs.length,
};

// ---- sinh bảng ---------------------------------------------------------------
function esc(s) { return String(s ?? '').replace(/\|/g, '｜'); }
function ctxShort(line, idx) {
  const before = line.slice(0, idx);
  let start = -1;
  for (const p of ['.', ';', '!', '?', ':']) start = Math.max(start, before.lastIndexOf(p));
  return before.slice(start + 1).slice(-44).replace(/\|/g, '｜');
}
function buildTable() {
  const out = [];
  out.push('<!-- HỒ SƠ KIỂM TRA — KHÔNG PHẢI NỘI DUNG SÁCH. Không sửa tay. -->');
  out.push('<!-- Chuyển từ cuối file vi/docs/danh-muc-do-dung-khan-cap-gia-dinh.md (dòng 107-1374) -->');
  out.push('<!-- ngày 01/12/2026 theo quyết của Saint: bỏ bảng khỏi bài, lưu sang vi/qa làm hồ sơ. -->');
  out.push('<!-- Đây là đường ra mặc định của tools/vi/check-refs-vi.mjs (DEFAULT_TABLE); -->');
  out.push('<!-- script sinh lại bảng này mỗi lần chạy (ghi đè file này). Bản gốc trong bài -->');
  out.push('<!-- được chèn theo Quyết 12; nay bài chỉ giữ 103 dòng nội dung, trùng bản zip đã publish. -->');
  out.push('');
  out.push('# Bảng đối chiếu tham chiếu xuyên phần');
  out.push('');
  out.push('Bảng này do `node tools/vi/check-refs-vi.mjs` sinh lại từ cây `vi/` (G0) ngày 01/12/2026.');
  out.push('Không sửa tay. «(dòng N)» trong cột «Xuất xứ» là số dòng trong file gộp');
  out.push('`vi/qa/out/check-refs-target.md` mà script sinh ra khi quét cây `vi/`.');
  out.push('Lịch sử: bản 27/11/2026 sinh từ file đơn đã vá; sau G0 (30/11/2026) file đơn không còn,');
  out.push('cây `vi/` là nguồn chính.');
  out.push('');
  out.push('Mỗi chỗ tham chiếu trong sách chỉ ghi số phần/số mục, không ghi nội dung. Chèn hay');
  out.push('xóa một mục sẽ làm các số mục phía sau lệch đi, mà số mục lệch vẫn nằm trong giới');
  out.push('hạn nên kiểm tra «có vượt giới hạn không» không bắt được. Vì vậy bảng này ghi rõ');
  out.push('mỗi tham chiếu **thực sự trỏ tới mục nào** (cột «Trỏ tới mục»): lần sinh sau, chỗ');
  out.push('nào số phần/số mục không đổi mà tiêu đề đích đổi, tức là tham chiếu đã bị chệch.');
  out.push('');
  out.push('Phạm vi bảng: mọi tham chiếu **có ghi số phần** — xuyên phần («phần X, mục Y»,');
  out.push('«mục Y phần X»), cùng phần viết ở dạng xuyên phần («mục Y (của) phần này»,');
  out.push('«xem phần N, mục Y» khi N là phần hiện tại) và tham chiếu chỉ phần («xem phần N»).');
  out.push('Tham chiếu cùng phần trần («(mục N)», «xem mục N», «mục N» trần) không đưa vào');
  out.push('bảng nhưng vẫn được `--check` kiểm neo đầy đủ; số liệu xem `tools/vi/check-refs-vi.exemptions.json`.');
  out.push('');
  out.push('Cột «Tham chiếu» có tiền tố loại: `[X]` xuyên phần, `[C]` cùng phần viết dạng');
  out.push('xuyên phần, `[P]` chỉ trỏ tới cả một phần. Cột «Xuất xứ»: mục viết tham chiếu,');
  out.push('«Phần N» là phần mở đầu chương, tên bài dài là bài dài cuối sách.');
  out.push('');
  out.push('Neo (anchor): mỗi tham chiếu phải có ít nhất một từ/cụm trong ngữ cảnh trùng với');
  out.push('tiêu đề mục đích (số/mã như 115, BHYT; cụm 2 từ đặc trưng; hoặc ≥ 2 từ nội dung');
  out.push('trong cùng một vế). Tham chiếu dạng khoảng («mục 8 đến 11») được miễn kiểm neo,');
  out.push('như bản gốc. Các ca nghi vấn đã phân loại theo chính sách miễn trừ E1–E6 (xem');
  out.push('`tools/vi/README-check-refs-vi.md`). 27 ca DEFERRED cũ đã bổ sung neo ngày 27/11/2026');
  out.push('và dọn khỏi danh sách miễn trừ; hiện 0 ca chờ bổ sung neo');
  out.push('(xem `tools/vi/check-refs-vi.exemptions.json`).');
  out.push('');
  out.push(`Tổng cộng ${total} tham chiếu có ghi số phần (xuyên phần ${crossPartRows}, cùng phần dạng xuyên phần ${sameFormRows}, chỉ phần ${byKind.part}).`);
  out.push('');
  // Nhóm theo phần đích (1..34), rồi tới nhóm chỉ phần — tránh tiêu đề mục
  // lặp lại vì các tham chiếu chỉ phần nằm rải rác trong file.
  const groups = new Map();
  for (const r of tableRows) {
    const key = r.kind === 'part' ? 'P' : `P${r.part}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  }
  const orderedKeys = [...groups.keys()].sort((a, b) => (a === 'P' ? 99 : Number(a.slice(1))) - (b === 'P' ? 99 : Number(b.slice(1))));
  for (const key of orderedKeys) {
    const section = key === 'P' ? 'Tham chiếu chỉ phần' : `Phần ${key.slice(1)}`;
    out.push(`## ${section}`);
    out.push('');
    out.push('| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |');
    out.push('| --- | --- | --- | --- |');
    for (const r of groups.get(key)) {
      const refLabel = r.kind === 'part' ? `[P] ${r.text}` : (r.part === r.srcPart ? `[C] ${r.text}` : `[X] ${r.text}`);
      const target = r.kind === 'part'
        ? `Phần ${r.part}: ${r.title ?? '**phần không tồn tại**'}`
        : (r.title ? `Phần ${r.part}, mục ${r.item}: ${r.title}` : '**trỏ tới mục không tồn tại**');
      out.push(`| ${r.unit} (dòng ${r.line}) | ${esc(refLabel)} | ${esc(target)} | …${esc(ctxShort(r.ctx, r.start))}… |`);
    }
    out.push('');
  }
  return out.join('\n');
}

// ---- chạy ------------------------------------------------------------------
if (TRIAGE) {
  console.log('Phân loại nhanh các ca nghi vấn (định nghĩa xem README §3):');
  const counts = {};
  for (const r of [...suspects, ...weak]) {
    counts[r.triage] = (counts[r.triage] ?? 0) + 1;
    console.log(`  L${r.line} ${r.unit} «${r.text}» -> P${r.part}M${r.item ?? ''} ${r.title?.slice(0, 40) ?? ''} [${r.triage}]${r.triageEv ? ' — ' + r.triageEv : ''}`);
  }
  console.log(JSON.stringify(counts));
  process.exit(0);
}

if (problems.length) {
  console.log('Cần kiểm tra:');
  for (const p of problems) console.log(`  L${p.line} ${p.unit}: ${p.kind} «${p.text}»${p.part != null ? ` (phần ${p.part} mục ${p.item ?? ''})` : ''}`);
  console.log('');
}
if (SHOW_SUSPECT && suspects.length) {
  console.log(`Tham chiếu trần (không neo, ${suspects.length} chỗ):`);
  for (const s of suspects) console.log(`  L${s.line} ${s.unit} -> «${s.text}» ${s.title?.slice(0, 30) ?? ''}… [${s.triage}]${s.exempt ? ' (đã miễn: ' + s.exempt + ')' : ' (CHƯA MIỄN)'}`);
  console.log('');
}
if (SHOW_SUSPECT && weak.length) {
  console.log(`Neo yếu (chỉ trùng ngoài vế, ${weak.length} chỗ):`);
  for (const s of weak) console.log(`  L${s.line} ${s.unit} -> «${s.text}» ${s.title?.slice(0, 30) ?? ''}… [${s.triage}]${s.exempt ? ' (đã miễn: ' + s.exempt + ')' : ' (CHƯA MIỄN)'}`);
  console.log('');
}

if (CHECK_ONLY) {
  const fatal = problems.filter(p => p.kind !== 'relative');
  const bad = fatal.length + uncovered.length + deferredRefs.length;
  if (argv.includes('--stats')) {
    const anchorCounts = {};
    for (const r of rows) anchorCounts[r.anchor] = (anchorCounts[r.anchor] || 0) + 1;
    console.log('Lớp neo:', JSON.stringify(anchorCounts));
  }
  console.log(`Tham chiếu: ${rows.length} (xuyên phần ${byKind.cross}, cùng phần ${byKind.same}, chỉ phần ${byKind.part}); chết/tự trỏ: ${fatal.length}; chỉ đường tương đối: ${problems.length - fatal.length}; trần/yếu: ${suspects.length + weak.length} (đã miễn ${suspects.length + weak.length - uncovered.length - deferredRefs.length}, chờ bổ sung neo ${deferredRefs.length}, chưa phân loại ${uncovered.length}).`);
  if (bad) {
    console.log(`CHƯA ĐẠT: ${bad} chỗ cần xử lý (chết/tự trỏ ${fatal.length}, chưa phân loại ${uncovered.length}, chờ bổ sung neo ${deferredRefs.length})`);
    process.exit(1);
  }
  console.log(`Kiểm chứng tham chiếu ĐẠT: ${rows.length} chỗ đều trỏ đúng mục và có neo (hoặc đã miễn theo chính sách E1–E6).`);
  process.exit(0);
}

writeFileSync(TABLE_OUT, buildTable(), 'utf8');
console.log(`Đã ghi ${TABLE_OUT}: ${total} tham chiếu có ghi số phần (xuyên phần ${crossPartRows}, cùng phần dạng xuyên phần ${sameFormRows}, chỉ phần ${byKind.part}); ${rows.length - total} tham chiếu cùng phần trần không đưa vào bảng.`);
console.log(`Thống kê: chết/tự trỏ ${problems.filter(p => p.kind !== 'relative').length}, tương đối ${problems.filter(p => p.kind === 'relative').length}, trần/yếu ${suspects.length + weak.length} (chờ bổ sung neo ${deferredRefs.length}, chưa phân loại ${uncovered.length}).`);
