// 越南语版结构审计：把中文原文和越南语译文按「节 + 条号」对齐，检查
// 条目数、字段齐全、数字是否漏、链接是否原样、中文残留、译文长度比例。
// 只读，输出 vi/qa/audit.json 和一份摘要。用法：node tools/vi/audit.mjs [--json]
// Miễn trừ có lý do (133 ca dương tính giả, Saint duyệt 01/12/2026) đọc từ
// tools/vi/audit-exemptions.json — xem _comment trong file đó; audit.json ghi số ca qua từng cơ chế.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, basename } from 'node:path';
import { ROOT } from '../lib/book.mjs';

const BOOK_ZH = resolve(ROOT, 'book');
const BOOK_VI = resolve(ROOT, 'vi/book');
const OUT = resolve(ROOT, 'vi/qa');

// Miễn trừ có lý do (Saint duyệt 01/12/2026, hướng (a) của triage 23/113):
// file thiếu/hỏng thì audit dừng ngay (fail-closed), không tự bỏ qua kiểm tra.
// Bốn cơ chế: ánh xạ đầu số khẩn cấp, mapping tên đã duyệt, miễn trừ số theo mục,
// miễn trừ nguồn kèm hash SHA-256 (nguồn bị sửa sau này thì audit báo lại để rà soát).
const EXEMPTIONS = JSON.parse(readFileSync(resolve(ROOT, 'tools/vi/audit-exemptions.json'), 'utf8'));
const EMERGENCY_NUMBER_MAP = EXEMPTIONS.emergencyNumberMap ?? {};
const SOURCE_NAME_MAP = [...(EXEMPTIONS.sourceNameMap ?? [])].sort((a, b) => b[0].length - a[0].length);
const NUM_EXEMPTIONS = new Map((EXEMPTIONS.numMissingExemptions ?? []).map(e => [`${e.chapter}-${e.entry}`, e.numbers ?? []]));
const SRC_EXEMPTIONS = new Map((EXEMPTIONS.sourceExemptions ?? []).map(e => [`${e.chapter}-${e.entry}`, e]));
const sha256 = s => createHash('sha256').update(s, 'utf8').digest('hex');
// Áp mapping tên lên chuỗi nguồn ZH theo thứ tự dài-trước-ngắn để tránh chồng lấp
// (vd 国家卫生健康委办公厅 trước 国家卫生健康委), TRƯỚC khi chuẩn hoá dấu câu.
const applySourceNameMap = s => { let out = s; for (const [zh, vi] of SOURCE_NAME_MAP) out = out.split(zh).join(vi); return out; };
// Chuẩn hoá thuần kiểu chữ: khoảng trắng quanh ;/； và các cặp dấu câu tương đương
// （）→(), 。→., ，→,, ：→:, 、→,, 「」/《》→«», “”→", ‘’→'; 〔〕 giữ nguyên (một phần số hiệu).
// Chỉ đổi dạng chữ, không đổi số/URL/tên nên khác biệt nội dung vẫn bị bắt.
const normalizeSource = s => s
  .replace(/\s*[;；]\s*/g, ';')
  .replace(/（/g, '(').replace(/）/g, ')')
  .replace(/。/g, '.').replace(/，/g, ',').replace(/：/g, ':').replace(/、/g, ',')
  .replace(/「/g, '«').replace(/」/g, '»').replace(/《/g, '«').replace(/》/g, '»')
  .replace(/[“”]/g, '"').replace(/[‘’]/g, "'");

const ZH_TITLE = /^# (\d+)\.\s*(.+)$/m;
const num = s => s.replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

function parseEntries(text) {
  const parts = text.split(/^### /m);
  const intro = parts.shift() ?? '';
  const entries = parts.map(p => {
    const nl = p.indexOf('\n');
    const head = nl < 0 ? p : p.slice(0, nl);
    const body = nl < 0 ? '' : p.slice(nl + 1);
    const m = head.match(/^(\d+)\.\s*(.*)$/);
    return { no: m ? Number(m[1]) : null, title: m ? m[2] : head.trim(), body, raw: p };
  });
  return { intro, entries };
}

// 中文字段名 → 越南语字段名
const FIELDS = [
  ['成本', 'Chi phí'],
  ['说人话', 'Nói dễ hiểu'],
  ['收益', 'Lợi ích'],
  ['证据等级', 'Mức chứng cứ'],
  ['来源', 'Nguồn'],
  ['备注', 'Ghi chú'],
];

function fieldMap(body, labels) {
  const out = {};
  let cur = null;
  for (const line of body.split('\n')) {
    const m = line.match(/^- ([^：:]+)[：:]\s*(.*)$/);
    if (m && labels.includes(m[1].trim())) { cur = m[1].trim(); out[cur] = m[2]; continue; }
    if (m) { cur = null; continue; }
    if (cur) out[cur] += '\n' + line;
  }
  return out;
}

const parseNum = t => {
  if (t.includes(',') && t.includes('.')) return Number(t.replace(/\./g, '').replace(',', '.'));
  if (t.includes(',')) {
    // «1,234» khó phân biệt nghìn hay thập phân; coi là thập phân trừ khi có đúng 3 chữ số và phần nguyên dài
    const [a, b] = t.split(',');
    return b.length === 3 && a.length > 1 ? Number(a + b) : Number(a + '.' + b);
  }
  if (t.includes('.')) {
    const [a, b] = t.split('.');
    if (b.length === 3) return Number(a + b);
    return Number(t);
  }
  return Number(t);
};
const numbers = s => {
  const expanded = num(s)
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*斤/g, (m, n) => String(Math.round(parseNum(n) * 0.5)))
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*万亿/g, (m, n) => String(Math.round(parseNum(n) * 1e12)))
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*千\s*(?:余)?\s*(?:元|块)/g, (m, n) => String(Math.round(parseNum(n) * 1e3)))
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*(万|亿)/g, (m, n, u) => String(Math.round(parseNum(n) * (u === '万' ? 1e4 : 1e8))))
    .replace(/(\d+(?:[.,]\d+)*)\s*(trăm triệu|trăm nghìn|nghìn tỷ)/gi, (m, n, u) => String(Math.round(parseNum(n) * ({ 'trăm triệu': 1e8, 'trăm nghìn': 1e5, 'nghìn tỷ': 1e12 }[u.toLowerCase()]))))
    .replace(/(\d+(?:[.,]\d+)*)\s*(nghìn|triệu|tỷ)/gi, (m, n, u) => String(Math.round(parseNum(n) * ({ 'nghìn': 1e3, 'triệu': 1e6, 'tỷ': 1e9 }[u.toLowerCase()]))));
  // S-26: thập phân thuần phân số viết kiểu APA không có 0 đứng đầu («.28», «P = .66»)
  // phải khớp với dạng tiếng Việt «0,28»: chuẩn hoá cả hai về mã «F<phần thập phân, bỏ 0 cuối>».
  // Các dạng khác giữ nguyên hành vi cũ (xoá dấu phân cách), gồm bảo vệ S-20:
  // DOI «10.1002» và số nghìn «1.000»/«100.000» không sụp thành thập phân.
  const canon = t => {
    const m = t.match(/^(?:0[.,]|\.)(\d+)$/);
    if (m) { const f = m[1].replace(/0+$/, ''); return 'F' + (f === '' ? '0' : f); }
    return t.replace(/[.,]/g, '');
  };
  return [...expanded.matchAll(/\d+(?:[.,]\d+)*|\.\d+/g)].map(m => canon(m[0]));
};
const urls = s => (s.match(/https?:\/\/[^\s<>）)」】]+/g) ?? []).map(u => u.replace(/[.,;]+$/, ''));
const cjk = s => (s.match(/[\u3400-\u9fff]/g) ?? []);

const files = readdirSync(BOOK_ZH).filter(f => f.endsWith('.md')).sort();
const report = { generatedAt: new Date().toISOString(), chapters: [], totals: {} };
let tot = { zhEntries: 0, viEntries: 0, missing: 0, extra: 0, fieldMissing: 0, numMissing: 0, urlMissing: 0, cjkOutsideSource: 0, lowRatio: 0, highRatio: 0, sourceMismatch: 0, jargon: 0, introCjk: 0, titleCjk: 0, phapLyExempt: 0 };
// Số ca qua từng cơ chế miễn trừ (đếm theo mục; riêng số còn đếm theo lượt số).
// srcByMap gồm cả mục cần thêm chuẩn hoá — phần đó tách ở srcMapWithNormalization.
const totEx = { numByMap: 0, numByMapNumbers: 0, numByExemption: 0, numByExemptionNumbers: 0, srcByNormalization: 0, srcByMap: 0, srcMapWithNormalization: 0, srcByExemption: 0 };

for (const [i, zf] of files.entries()) {
  const vf = readdirSync(BOOK_VI).filter(f => f.endsWith('.md')).sort()[i];
  if (!vf) { report.chapters.push({ zh: zf, vi: null, error: 'no vi file' }); continue; }
  const zhText = readFileSync(resolve(BOOK_ZH, zf), 'utf8');
  const viText = readFileSync(resolve(BOOK_VI, vf), 'utf8');
  const zh = parseEntries(zhText), vi = parseEntries(viText);
  const viByNo = new Map(vi.entries.map(e => [e.no, e]));
  const ch = { zh: zf, vi: vf, zhEntries: zh.entries.length, viEntries: vi.entries.length, missing: [], fieldMissing: [], numMissing: [], urlMissing: [], cjkOutsideSource: [], lowRatio: [], highRatio: [], sourceMismatch: [], jargon: [], introCjk: 0, titleCjk: 0, phapLyExempt: [], exempted: { numByMap: [], numByExemption: [], srcByNormalization: [], srcByMap: [], srcMapWithNormalization: [], srcByExemption: [] } };
  ch.introCjk = cjk(vi.intro).length; tot.introCjk += ch.introCjk;
  tot.zhEntries += zh.entries.length; tot.viEntries += vi.entries.length;

  for (const ze of zh.entries) {
    const ve = viByNo.get(ze.no);
    if (!ve) { ch.missing.push(ze.no); tot.missing++; continue; }
    const tagM = ve.body.match(/<!--\s*nhan-chi-phi:[^>]*-->/);
    const phapLyM = tagM ? tagM[0].match(/(?:^|\s)phap-ly=([^\s>]+)/) : null;
    const isPhapLyExempt = Boolean(phapLyM && ['vn', 'vn-canh-bao', 'hon-hop-vn'].includes(phapLyM[1]));
    if (isPhapLyExempt) { ch.phapLyExempt.push(ze.no); tot.phapLyExempt++; }
    const zf2 = fieldMap(ze.body, FIELDS.map(f => f[0]));
    const vf2 = fieldMap(ve.body, FIELDS.map(f => f[1]));
    const zSrc = (zf2['来源'] ?? '').trim(), vSrc = (vf2['Nguồn'] ?? '').replace(/^Nguồn:\s*/, '').trim();
    if (!isPhapLyExempt && zSrc !== vSrc) {
      // Thứ tự xét: miễn trừ có hash (chỉ khi hash khớp nội dung hiện tại) →
      // chuẩn hoá kiểu chữ → mapping tên + chuẩn hoá. Không qua được thì báo lệch như cũ.
      const srcEx = SRC_EXEMPTIONS.get(`${i + 1}-${ze.no}`);
      if (srcEx && srcEx.zhHash === sha256(zSrc) && srcEx.viHash === sha256(vSrc)) {
        ch.exempted.srcByExemption.push(ze.no); totEx.srcByExemption++;
      } else if (normalizeSource(zSrc) === normalizeSource(vSrc)) {
        ch.exempted.srcByNormalization.push(ze.no); totEx.srcByNormalization++;
      } else {
        const mappedSrc = applySourceNameMap(zSrc);
        if (normalizeSource(mappedSrc) === normalizeSource(vSrc)) {
          ch.exempted.srcByMap.push(ze.no); totEx.srcByMap++;
          if (mappedSrc !== vSrc) { ch.exempted.srcMapWithNormalization.push(ze.no); totEx.srcMapWithNormalization++; }
        } else { ch.sourceMismatch.push(ze.no); tot.sourceMismatch++; }
      }
    }
    const plain = (vf2['Nói dễ hiểu'] ?? '');
    if (/\b(HR|RR|OR|IRR|SMR|CI|RCT)\b|hazard|meta-analysis|đoàn hệ|phân tích gộp|ý nghĩa thống kê/i.test(plain)) { ch.jargon.push(ze.no); tot.jargon++; }
    if (cjk(ve.title).length) { ch.titleCjk++; tot.titleCjk++; }
    for (const [zl, vl] of FIELDS) {
      if ((zf2[zl] ?? '').trim() && !(vf2[vl] ?? '').trim()) { ch.fieldMissing.push([ze.no, vl]); tot.fieldMissing++; }
    }
    // 数字：中文字段里的数字必须都能在越南语同一条目里找到（整条比对，不跨条）
    const zAll = Object.values(zf2).join('\n');
    const vAll = Object.values(vf2).join('\n');
    const vNums = new Set(numbers(vAll));
    if (!isPhapLyExempt) {
      const rawMiss = [...new Set(numbers(zAll))].filter(n => !vNums.has(n));
      // Ánh xạ đầu số khẩn cấp: số ZH coi là có mặt nếu số VN tương ứng có trong mục VI.
      const afterMap = rawMiss.filter(n => !(EMERGENCY_NUMBER_MAP[n] ?? []).some(m => vNums.has(m)));
      // Miễn trừ số theo mục: chỉ bỏ qua đúng các số đã liệt kê, số thiếu khác vẫn bị báo.
      const exNums = NUM_EXEMPTIONS.get(`${i + 1}-${ze.no}`) ?? [];
      const miss = afterMap.filter(n => !exNums.includes(n));
      if (rawMiss.length && !miss.length) {
        const byMapNums = rawMiss.filter(n => !afterMap.includes(n));
        const byExNums = afterMap.filter(n => exNums.includes(n));
        if (byMapNums.length) { ch.exempted.numByMap.push([ze.no, byMapNums]); totEx.numByMap++; totEx.numByMapNumbers += byMapNums.length; }
        if (byExNums.length) { ch.exempted.numByExemption.push([ze.no, byExNums]); totEx.numByExemption++; totEx.numByExemptionNumbers += byExNums.length; }
      }
      if (miss.length) { ch.numMissing.push([ze.no, miss]); tot.numMissing++; }
      // 链接：中文字段里的每个 URL 都要原样出现
      const vUrl = new Set(urls(vAll));
      const missU = [...new Set(urls(zAll))].filter(u => !vUrl.has(u));
      if (missU.length) { ch.urlMissing.push([ze.no, missU]); tot.urlMissing++; }
    }
    // 中文字符只允许出现在来源栏
    const c = cjk(Object.entries(vf2).filter(([k]) => k !== 'Nguồn').map(([, v]) => v).join('\n'));
    if (c.length) { ch.cjkOutsideSource.push([ze.no, c.length]); tot.cjkOutsideSource += c.length; }
    // 长度比例：收益 / 说人话 / 备注 各自比
    for (const [zl, vl] of [['收益', 'Lợi ích'], ['说人话', 'Nói dễ hiểu'], ['备注', 'Ghi chú'], ['成本', 'Chi phí']]) {
      const zl2 = (zf2[zl] ?? '').trim().length, vl2 = (vf2[vl] ?? '').trim().length;
      if (zl2 >= 40 && vl2 > 0) {
        const r = vl2 / zl2;
        if (r < 0.55) ch.lowRatio.push([ze.no, vl, r.toFixed(2), zl2, vl2]);
        if (r > 2.6) ch.highRatio.push([ze.no, vl, r.toFixed(2), zl2, vl2]);
      }
    }
  }
  tot.lowRatio += ch.lowRatio.length; tot.highRatio += ch.highRatio.length;
  report.chapters.push(ch);
}

tot.exempted = { ...totEx, srcNormalizationContributed: totEx.srcByNormalization + totEx.srcMapWithNormalization };
report.totals = tot;
mkdirSync(OUT, { recursive: true });
writeFileSync(resolve(OUT, 'audit.json'), JSON.stringify(report, null, 1));

if (!process.argv.includes('--json')) {
  console.log(`章节 ${report.chapters.length}，中文 ${tot.zhEntries} 条，越南语 ${tot.viEntries} 条`);
  console.log(`缺条 ${tot.missing}，缺字段 ${tot.fieldMissing}，缺数字的条 ${tot.numMissing}，缺链接的条 ${tot.urlMissing}`);
  console.log(`来源栏外的中文 ${tot.cjkOutsideSource} 字，偏短字段 ${tot.lowRatio}，偏长字段 ${tot.highRatio}`);
  console.log(`来源栏与原文不一致 ${tot.sourceMismatch} 条，说人话含研究行话 ${tot.jargon} 条，引文里中文 ${tot.introCjk} 字，标题含中文 ${tot.titleCjk} 条`);
  for (const c of report.chapters) {
    const flags = c.missing.length + c.numMissing.length + c.urlMissing.length + c.cjkOutsideSource.length + c.lowRatio.length + c.sourceMismatch.length + c.jargon.length;
    if (flags) console.log(`${c.zh} → ${c.vi}: 缺 ${c.missing.length}，数字 ${c.numMissing.length}，链接 ${c.urlMissing.length}，中文 ${c.cjkOutsideSource.length}，短 ${c.lowRatio.length}`);
  }
  console.log(`Miễn trừ phap-ly (vn/vn-canh-bao/hon-hop-vn): ${tot.phapLyExempt} mục`);
  console.log(`Miễn trừ audit-exemptions.json: số qua ánh xạ đầu số ${totEx.numByMap} mục (${totEx.numByMapNumbers} số), qua miễn trừ số ${totEx.numByExemption} mục (${totEx.numByExemptionNumbers} số); nguồn qua chuẩn hoá ${totEx.srcByNormalization} mục, qua mapping tên ${totEx.srcByMap} mục (trong đó ${totEx.srcMapWithNormalization} mục cần cả chuẩn hoá), qua miễn trừ có hash ${totEx.srcByExemption} mục`);
}
// Cổng nay tính cả numMissing và sourceMismatch theo release-checklist.md §1 (sửa 01/12/2026):
// trước đây hai chỉ số này không có trong realErrors nên cổng vẫn exit 0 dù vi phạm chữ của checklist.
const realErrors = tot.missing + tot.fieldMissing + tot.urlMissing + tot.cjkOutsideSource + tot.titleCjk + tot.jargon + tot.numMissing + tot.sourceMismatch;
if (realErrors > 0) process.exit(1);
