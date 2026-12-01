// 3-Mode Granular Audit for Vietnamese corpus (CRLF-safe via parse-vi.mjs).
// Usage: node tools/vi/audit-localization.mjs [--json] [--strict]
// Editorial-system audit (from the app tree). Writes vi/qa/audit-localization.json;
// the canonical audit.mjs -> vi/qa/audit.json gate is separate and unchanged.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';
import { parseChapterFile, maskProtectedSpans } from './lib/parse-vi.mjs';

const BOOK_ZH = resolve(ROOT, 'book');
const BOOK_VI = resolve(ROOT, 'vi/book');
const OUT = resolve(ROOT, 'vi/qa');
const REGISTRY_PATH = resolve(ROOT, 'vi/qa/legal-vn/localized-registry.json');
const OWNERSHIP_PATH = resolve(ROOT, 'vi/qa/legal-vn/entry-ownership.json');

const numHalf = s => s.replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

const parseNum = t => {
  if (t.includes(',') && t.includes('.')) return Number(t.replace(/\./g, '').replace(',', '.'));
  if (t.includes(',')) {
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
  const expanded = numHalf(s)
    .replace(/(^|[^\d.])\.(\d+)/g, '$10.$2')
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*斤/g, (_, n) => String(Math.round(parseNum(n) * 0.5)))
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*万亿/g, (_, n) => String(Math.round(parseNum(n) * 1e12)))
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*千\s*(?:余)?\s*(?:元|块)/g, (_, n) => String(Math.round(parseNum(n) * 1e3)))
    .replace(/(\d+(?:[.,]\d+)*)\s*(?:余|多)?\s*(万|亿)/g, (_, n, u) => String(Math.round(parseNum(n) * (u === '万' ? 1e4 : 1e8))))
    .replace(/(\d+(?:[.,]\d+)*)\s*(trăm triệu|trăm nghìn|nghìn tỷ)/gi, (_, n, u) => String(Math.round(parseNum(n) * ({ 'trăm triệu': 1e8, 'trăm nghìn': 1e5, 'nghìn tỷ': 1e12 }[u.toLowerCase()]))))
    .replace(/(\d+(?:[.,]\d+)*)\s*(nghìn|triệu|tỷ)/gi, (_, n, u) => String(Math.round(parseNum(n) * ({ 'nghìn': 1e3, 'triệu': 1e6, 'tỷ': 1e9 }[u.toLowerCase()]))));
  return [...expanded.matchAll(/\d+(?:[.,]\d+)*/g)].map(m => m[0].replace(/[.,]/g, ''));
};

const urls = s => (s.match(/https?:\/\/[^\s<>）)」】]+/g) ?? []).map(u => u.replace(/[.,;]+$/, ''));
const cjk = s => (s.match(/[\u3400-\u9fff]/g) ?? []);

// Context-aware hotline equivalence for Mode 1 (only waives CN hotline if VN equivalent appears in call context)
const HOTLINE_EQUIV = [
  { cn: '120', vnRe: /(?:gọi|bấm|nhấn|quay số|cấp cứu|điện thoại|tổng đài)[^.\n]{0,25}\b115\b|\b115\b[^.\n]{0,20}(?:cấp cứu|ngay|tại chỗ)/i },
  { cn: '119', vnRe: /(?:gọi|bấm|cứu hỏa|chữa cháy|báo cháy|cứu hộ)[^.\n]{0,25}\b114\b|\b114\b/i },
  { cn: '12119', vnRe: /\b114\b/i },
  { cn: '110', vnRe: /(?:gọi|báo|công an|cảnh sát)[^.\n]{0,25}\b113\b|Công an cấp xã|(?:cứu nạn|cứu hộ|đuối nước)[^.\n]{0,40}\b114\b|\b114\/115\b/i },
  { cn: '12356', vnRe: /\b115\b|\b113\b|\b111\b|096[.\s]*306[.\s]*1414|\bmục\s+25\b/i },
];

// Explicit waivers for 4 entries where non-critical numbers were editorialized into Vietnamese words
const EDITORIAL_WAIVED_NUMS = {
  '3-18': new Set(['18']),
  '6-6': new Set(['2', '300', '700']),
  '8-14': new Set(['2025', '5']),
  '30-8': new Set(['0']),
};

// Deprecated 2025-2026 VN agency/law linter (active for Mode 2 & Mode 3)
const DEPRECATED_VN_PATTERNS = [
  { id: 'dep-cah', re: /Công an (?:quận|huyện|thị xã)/gi, msg: 'Đã giải thể Công an cấp huyện từ 01/03/2025 (NĐ 02/2025)' },
  { id: 'dep-tandh', re: /Tòa án nhân dân (?:quận|huyện|cấp huyện|cấp cao)/gi, msg: 'Chuyển sang TAND khu vực từ 01/07/2025 (Luật 81/2025)' },
  { id: 'dep-ldtbxh', re: /(?:Bộ|Sở) Lao động[^.,;\n]{0,15}Thương binh/gi, msg: 'Bộ/Sở LĐ-TB&XH đã giải thể (tách về Nội vụ / Y tế / GD&ĐT)' },
  { id: 'dep-tttt', re: /(?:Bộ|Sở) Thông tin và Truyền thông/gi, msg: 'Bộ/Sở TT&TT đã tách về KH&CN / VH-TT&DL / Bộ Công an' },
  { id: 'dep-nd144', re: /Nghị định\s+144\/2021/gi, msg: 'NĐ 144/2021 đã bị thay thế bởi NĐ 282/2025/NĐ-CP từ 15/12/2025' },
  { id: 'dep-gtgc11', re: /giảm trừ bản thân\s+11\s+triệu/gi, msg: 'Mức giảm trừ gia cảnh 2026 là 15,5 triệu / 6,2 triệu (Luật 109/2025 & NQ 110/2025)' },
];

const CN_LEGAL_URL_RE = /\.(?:gov|court|spp)\.cn\b|chinacourt\.org|npc\.gov\.cn|moj\.gov\.cn/i;

const registry = existsSync(REGISTRY_PATH) ? JSON.parse(readFileSync(REGISTRY_PATH, 'utf8')) : { entries: {} };
const ownership = existsSync(OWNERSHIP_PATH) ? JSON.parse(readFileSync(OWNERSHIP_PATH, 'utf8')) : { entries: {} };

const zhFiles = readdirSync(BOOK_ZH).filter(f => f.endsWith('.md')).sort();
const viFiles = readdirSync(BOOK_VI).filter(f => f.endsWith('.md')).sort();

const FIELD_KEYS = [
  { key: 'cost', label: 'Chi phí' },
  { key: 'easy', label: 'Nói dễ hiểu' },
  { key: 'benefit', label: 'Lợi ích' },
  { key: 'grade', label: 'Mức chứng cứ' },
  { key: 'srcRaw', label: 'Nguồn' },
  { key: 'note', label: 'Ghi chú' },
];

const report = { generatedAt: new Date().toISOString(), modeStats: { mode1: 0, mode2: 0, mode3: 0 }, chapters: [], totals: {} };
const tot = {
  zhEntries: 0, viEntries: 0, missing: 0, fieldMissing: 0,
  numMissing: 0, urlMissing: 0, cjkOutsideSource: 0,
  lowRatio: 0, highRatio: 0, sourceMismatch: 0, jargon: 0,
  introCjk: 0, titleCjk: 0, registryMissing: 0, deprecatedAgency: 0,
};

for (let i = 0; i < zhFiles.length; i++) {
  const zf = zhFiles[i];
  const vf = viFiles[i];
  if (!vf) { report.chapters.push({ zh: zf, vi: null, error: 'no vi file' }); continue; }

  const zh = parseChapterFile(resolve(BOOK_ZH, zf), { lang: 'zh' });
  const vi = parseChapterFile(resolve(BOOK_VI, vf), { lang: 'vi' });
  const viByNo = new Map(vi.entries.map(e => [e.no, e]));

  const ch = {
    zh: zf, vi: vf, zhEntries: zh.entries.length, viEntries: vi.entries.length,
    missing: [], fieldMissing: [], numMissing: [], urlMissing: [],
    cjkOutsideSource: [], lowRatio: [], highRatio: [], sourceMismatch: [],
    jargon: [], introCjk: 0, titleCjk: 0, registryMissing: [], deprecatedAgency: [],
  };

  ch.introCjk = cjk(vi.intro).length; tot.introCjk += ch.introCjk;
  tot.zhEntries += zh.entries.length; tot.viEntries += vi.entries.length;

  for (const ze of zh.entries) {
    const ve = viByNo.get(ze.no);
    if (!ve) { ch.missing.push(ze.no); tot.missing++; continue; }

    const entryId = ve.id;
    const lawScope = ve.lawScope; // null | 'vn' | 'vn-canh-bao' | 'hon-hop-vn' | 'tq-dac-thu'
    const own = ownership.entries?.[entryId];
    const reg = registry.entries?.[entryId];

    // Determine audit mode
    let mode = 'mode1';
    if (lawScope === 'hon-hop-vn' || (own?.mode === 'MIXED_HANDOFF' && lawScope && lawScope !== 'tq-dac-thu')) {
      mode = 'mode3';
    } else if (lawScope === 'vn' || lawScope === 'vn-canh-bao') {
      mode = 'mode2';
    }
    report.modeStats[mode]++;

    // Common checks across all 3 modes
    const plain = ve.fields.easy || '';
    if (/\b(HR|RR|OR|IRR|SMR|CI|RCT)\b|hazard|meta-analysis|đoàn hệ|phân tích gộp|ý nghĩa thống kê/i.test(plain)) {
      ch.jargon.push(ze.no); tot.jargon++;
    }
    if (cjk(ve.title).length) { ch.titleCjk++; tot.titleCjk++; }
    for (const f of FIELD_KEYS) {
      if ((ze.fields[f.key] || '').trim() && !(ve.fields[f.key] || '').trim()) {
        ch.fieldMissing.push([ze.no, f.label]); tot.fieldMissing++;
      }
    }
    const nonSrcVi = [ve.fields.cost, ve.fields.easy, ve.fields.benefit, ve.fields.grade, ve.fields.note].join('\n');
    const cOut = cjk(nonSrcVi);
    if (cOut.length) { ch.cjkOutsideSource.push([ze.no, cOut.length]); tot.cjkOutsideSource += cOut.length; }

    if (mode === 'mode1') {
      // Strict URL/DOI fidelity against zh original (allowing Vietnamese agency/citation translation in Nguồn)
      const zSrc = (ze.fields.srcRaw || '').trim();
      const vSrc = (ve.fields.srcRaw || '').replace(/^Nguồn:\s*/, '').trim();
      const zSrcUrls = new Set(urls(zSrc));
      const vSrcUrls = new Set(urls(vSrc));
      const srcUrlMissed = [...zSrcUrls].some(u => !vSrcUrls.has(u));
      if ((zSrc && !vSrc) || srcUrlMissed) { ch.sourceMismatch.push(ze.no); tot.sourceMismatch++; }

      const zAll = FIELD_KEYS.map(f => ze.fields[f.key] || '').join('\n');
      const vAll = FIELD_KEYS.map(f => ve.fields[f.key] || '').join('\n');
      const vNums = new Set(numbers(vAll));
      const waivedHotlines = new Set(
        HOTLINE_EQUIV.filter(h => h.vnRe.test(nonSrcVi)).map(h => h.cn)
      );
      const editorialWaived = EDITORIAL_WAIVED_NUMS[entryId];
      const miss = [...new Set(numbers(zAll))].filter(
        n => !vNums.has(n) && !waivedHotlines.has(n) && !editorialWaived?.has(n)
      );
      if (miss.length) { ch.numMissing.push([ze.no, miss]); tot.numMissing++; }

      const vUrl = new Set(urls(vAll));
      const missU = [...new Set(urls(zAll))].filter(u => !vUrl.has(u));
      if (missU.length) { ch.urlMissing.push([ze.no, missU]); tot.urlMissing++; }

      for (const f of ['benefit', 'easy', 'note', 'cost']) {
        const zl2 = (ze.fields[f] || '').trim().length;
        const vl2 = (ve.fields[f] || '').trim().length;
        if (zl2 >= 40 && vl2 > 0) {
          const r = vl2 / zl2;
          if (r < 0.55) ch.lowRatio.push([ze.no, f, r.toFixed(2), zl2, vl2]);
          if (r > 2.6) ch.highRatio.push([ze.no, f, r.toFixed(2), zl2, vl2]);
        }
      }
    } else if (mode === 'mode2') {
      // Pure VN-localized legal entry: must be APPROVED_R2 in localized-registry.json
      if (!reg || reg.status !== 'APPROVED_R2') {
        ch.registryMissing.push([ze.no, 'Missing APPROVED_R2 in localized-registry.json']);
        tot.registryMissing++;
      } else if (Array.isArray(reg.officialUrls) && reg.officialUrls.length > 0) {
        const vUrl = new Set(urls(ve.fields.srcRaw || ''));
        const missingOfficial = reg.officialUrls.filter(u => !vUrl.has(u));
        if (missingOfficial.length) { ch.urlMissing.push([ze.no, missingOfficial]); tot.urlMissing++; }
      }
      const masked = maskProtectedSpans(nonSrcVi);
      for (const dp of DEPRECATED_VN_PATTERNS) {
        if (dp.re.test(masked)) {
          ch.deprecatedAgency.push([ze.no, dp.id, dp.msg]);
          tot.deprecatedAgency++;
        }
        dp.re.lastIndex = 0;
      }
    } else if (mode === 'mode3') {
      // MIXED_HANDOFF: lock 100% international scientific DOIs/URLs + benefit numbers (minus waivedCnLawNumbers) + APPROVED_R2
      if (!reg || reg.status !== 'APPROVED_R2') {
        ch.registryMissing.push([ze.no, 'MIXED_HANDOFF missing APPROVED_R2']);
        tot.registryMissing++;
      }
      const waived = new Set((reg?.waivedCnLawNumbers || []).map(String));
      const zBenefitNums = new Set(numbers(ze.fields.benefit || ''));
      const vBenefitNums = new Set(numbers(ve.fields.benefit || ''));
      const missBenefit = [...zBenefitNums].filter(n => !vBenefitNums.has(n) && !waived.has(n));
      if (missBenefit.length) { ch.numMissing.push([ze.no, missBenefit]); tot.numMissing++; }

      const zSciUrls = urls(ze.fields.srcRaw || '').filter(u => !CN_LEGAL_URL_RE.test(u));
      const vUrls = new Set(urls(ve.fields.srcRaw || ''));
      const missSci = zSciUrls.filter(u => !vUrls.has(u));
      if (missSci.length) { ch.urlMissing.push([ze.no, missSci]); tot.urlMissing++; }

      const masked = maskProtectedSpans(nonSrcVi);
      for (const dp of DEPRECATED_VN_PATTERNS) {
        if (dp.re.test(masked)) {
          ch.deprecatedAgency.push([ze.no, dp.id, dp.msg]);
          tot.deprecatedAgency++;
        }
        dp.re.lastIndex = 0;
      }
    }
  }

  tot.lowRatio += ch.lowRatio.length;
  tot.highRatio += ch.highRatio.length;
  report.chapters.push(ch);
}

report.totals = tot;
mkdirSync(OUT, { recursive: true });
writeFileSync(resolve(OUT, 'audit-localization.json'), JSON.stringify(report, null, 1));

const criticalErrors = tot.missing + tot.fieldMissing + tot.numMissing + tot.urlMissing +
  tot.cjkOutsideSource + tot.sourceMismatch + tot.jargon + tot.introCjk + tot.titleCjk +
  tot.lowRatio + tot.registryMissing + tot.deprecatedAgency;

if (!process.argv.includes('--json')) {
  console.log(`Audit 3-Mode (CRLF-safe): ${report.chapters.length} chương, ZH=${tot.zhEntries}, VI=${tot.viEntries}`);
  console.log(`Modes: Mode1=${report.modeStats.mode1}, Mode2=${report.modeStats.mode2}, Mode3=${report.modeStats.mode3}`);
  console.log(`Thiếu mục=${tot.missing}, thiếu trường=${tot.fieldMissing}, thiếu số=${tot.numMissing}, thiếu URL=${tot.urlMissing}`);
  console.log(`CJK ngoài Nguồn=${tot.cjkOutsideSource}, nguồn lệch=${tot.sourceMismatch}, jargon=${tot.jargon}, lowRatio=${tot.lowRatio}`);
  console.log(`Thiếu APPROVED_R2=${tot.registryMissing}, cơ quan cũ 2025-2026=${tot.deprecatedAgency}, highRatio(advisory)=${tot.highRatio}`);
  if (criticalErrors === 0) console.log('PASS: 0 lỗi nghiêm trọng.');
}

if (process.argv.includes('--strict') && criticalErrors > 0) {
  process.exit(1);
}
