// Context-aware scanner for Vietnamese corpus (vi/book/*.md & vi/docs/*.md).
// Scans 22 CN hotlines with Negative Guard & Positive Context Scoring,
// medical/legal false friends, spelling standardization, missing trailing periods,
// long sentences (>60 syllables advisory), and generates Tier-A patch proposals
// STRICTLY scoped to TRACK_A_UNIVERSAL + TRACK_B_P2_HYBRID + medical fields of MIXED_HANDOFF.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';
import { parseChapterFile, parseDocFile, maskProtectedSpans } from './lib/parse-vi.mjs';

const BOOK_VI = resolve(ROOT, 'vi/book');
const DOCS_VI = resolve(ROOT, 'vi/docs');
const OWNERSHIP_PATH = resolve(ROOT, 'vi/qa/legal-vn/entry-ownership.json');
const OUT_DIR = resolve(ROOT, 'vi/qa/editorial-v2');

const ownership = existsSync(OWNERSHIP_PATH) ? JSON.parse(readFileSync(OWNERSHIP_PATH, 'utf8')) : { entries: {}, docs: {} };

// Entries tied to the 10 RAG Golden Queries in webapp/scripts/test-core.ts
const GOLDEN_RAG_WATCH = new Set([
  '8-18','8-45','4-18','19-1','19-2','19-4','19-7','13-13','1-13','13-1','13-2','8-25','10-1','10-2',
]);

// 22 actual CN hotlines
const HOTLINE_RE = /(?<!\d[.,])(?<!\d)(\+86-10-12308|\+86-10-65612308|12356|12355|12308|96110|12320|12315|12333|12366|12378|12393|12345|12348|12300|12301|12306|12387|12119|10086|10010|10000|120|119|110)(?!\d)(?![.,]\d)/g;

const NEG_AFTER_RE = /^\s*(?:mmHg|mg|mL|g|kg|cm|mm|m|km|mét|lần|phút|giây|giờ|ngày|tháng|năm|tuổi|tệ|USD|%|nghìn|triệu|tỷ|người|phụ nữ|nam giới|ca|thử nghiệm|thực nghiệm|℃|℉|°C|kcal|vạn|điểm|bệnh nhân|trẻ|cân|lít|ml|W|V|Hz)(?![\p{L}\p{N}])/iu;
const NEG_BEFORE_RE = /(?:Điều|Khoản|Mục|Phần|Chương|đến|tới|–|-|dưới|trên|khoảng|hơn|từ|gần|còn|chỉ)\s*$/iu;
const POS_CONTEXT_RE = /(?:gọi|bấm|nhấn|quay số|đường dây|tổng đài|cấp cứu|cứu hỏa|chữa cháy|báo cháy|báo án|công an|cảnh sát|chặn chi|bảo hộ|ứng dụng|khiếu nại|hotline|số điện thoại|1-2-0)/iu;

// Known calques / false friends / medical & legal pitfalls
const TERM_RULES = [
  { id: 'T-agonal', code: 'E2', tier: 'A', re: /(?:hơi )?thở ngược(?![\p{L}])/giu, replace: m => m.toLowerCase().startsWith('hơi') ? (m[0] === 'H' ? 'Hơi thở ngáp cá' : 'hơi thở ngáp cá') : (m[0] === 'T' ? 'Thở ngáp cá' : 'thở ngáp cá'), reason: 'Agonal breathing chuẩn y khoa VN là "thở ngáp cá"' },
  { id: 'T-acc', code: 'E2', tier: 'A', re: /Trường Cao đẳng Tim mạch Hoa Kỳ/g, replace: () => 'Trường môn Tim mạch Hoa Kỳ (ACC)', reason: 'American College of Cardiology = Trường môn Tim mạch Hoa Kỳ' },
  { id: 'T-garo', code: 'E2', tier: 'A', re: /(?<![\p{L}])lên garô(?![\p{L}])/giu, replace: m => m[0] === 'L' ? 'Buộc garô' : 'buộc garô', reason: 'Calque "上止血带" -> buộc garô' },
  { id: 'T-prehosp', code: 'E2', tier: 'A', re: /(?<![\p{L}])cấp cứu trước viện(?![\p{L}])/giu, replace: m => m[0] === 'C' ? 'Cấp cứu ngoại viện' : 'cấp cứu ngoại viện', reason: 'Thuật ngữ chuẩn Bộ Y tế VN: cấp cứu ngoại viện' },
  { id: 'T-triage', code: 'E2', tier: 'A', re: /(?<![\p{L}])bàn phân loại trước khám(?:\s+cấp cứu)?(?![\p{L}])/giu, replace: m => m[0] === 'B' ? 'Bàn sàng lọc – phân loại cấp cứu' : 'bàn sàng lọc – phân loại cấp cứu', reason: 'Triage desk chuẩn VN' },
  { id: 'T-fragility', code: 'E2', tier: 'A', re: /(?<![\p{L}])gãy xương do xương giòn(?![\p{L}])/giu, replace: m => m[0] === 'G' ? 'Gãy xương do loãng xương' : 'gãy xương do loãng xương', reason: 'Fragility fracture chuẩn y khoa VN' },
  { id: 'T-cpr-press', code: 'E6', tier: 'B', re: /\bấn mạnh vào lồng ngực\b/gi, replace: () => 'ép tim ngoài lồng ngực', reason: 'Thống nhất thuật ngữ CPR theo STYLE.md §9b' },
  { id: 'T-cpr-breath', code: 'E6', tier: 'B', re: /\bthổi hơi\b/gi, replace: () => 'thổi ngạt', reason: 'Thống nhất thuật ngữ CPR theo STYLE.md §9b' },
  { id: 'T-hormon', code: 'E2', tier: 'B', re: /\bhormon(?:e)?\b/gi, replace: null, reason: 'Kiểm ngữ cảnh: nếu là 激素 kháng viêm/NSAID/sốc/hen phải đổi sang "corticoid"' },
  { id: 'T-paofen', code: 'E2', tier: 'B', re: /chạy điểm/gi, replace: null, reason: 'False friend 跑分: làm trung gian chuyển tiền thuê / rửa tiền bẩn' },
  { id: 'T-qifuxian', code: 'E2', tier: 'B', re: /ngưỡng khởi tuyến/gi, replace: null, reason: 'Từ tự chế cho 住院起付线 -> mức miễn trừ / ngưỡng thanh toán BHYT' },
  { id: 'T-extrel', code: 'E2', tier: 'A', re: /chế phẩm giải phóng chậm/gi, replace: () => 'chế phẩm phóng thích kéo dài', reason: 'Extended-release chuẩn Dược điển VN' },
  { id: 'T-spell-vaccine', code: 'E6', tier: 'A', re: /\bvắc-xin\b/gi, replace: m => m[0] === 'V' ? 'Vaccine' : 'vaccine', reason: 'Thống nhất chính tả "vaccine" theo STYLE.md §3b' },
  { id: 'T-spell-tuyp', code: 'E6', tier: 'A', re: /\btuýp\b/gi, replace: m => m[0] === 'T' ? 'Type' : 'type', reason: 'Thống nhất chính tả "type" theo STYLE.md §3b' },
  { id: 'T-spell-gam', code: 'E6', tier: 'A', re: /\b(\d+(?:[.,]\d+)?)\s*gam\b/gi, replace: (_, n) => `${n} gram`, reason: 'Thống nhất chính tả "gram" theo STYLE.md §3b' },
  { id: 'T-ai-filler', code: 'E7', tier: 'C', re: /\b(?:đáng chú ý là|về bản chất|có thể nói rằng)\b/gi, replace: null, reason: 'Từ đệm sáo rỗng / AI-ish' },
  { id: 'T-unit-van', code: 'E6', tier: 'B', re: /\b\d+(?:[.,]\d+)?\s*(?:vạn|ức)\b/gi, replace: null, reason: 'Đơn vị TQ còn sót' },
];

const findings = [];
const falsePositivesFiltered = [];
const tierAPatches = [];
const stats = {
  filesScanned: 0,
  entriesScanned: 0,
  hotlinesMatched: 0,
  hotlinesFilteredFP: 0,
  termHits: 0,
  missingPeriods: 0,
  longSentencesAdvisory: 0,
  tierAProposed: 0,
};

function makeUniqueContext(fullEntryText, fieldText, idx, matchLen, replacement) {
  for (const pad of [22, 40, 65, 100]) {
    const start = Math.max(0, idx - pad);
    const end = Math.min(fieldText.length, idx + matchLen + pad);
    const before = fieldText.slice(start, end);
    const localIdx = idx - start;
    const after = before.slice(0, localIdx) + replacement + before.slice(localIdx + matchLen);
    if (before !== after && fullEntryText.split(before).length === 2) {
      return { before, after };
    }
  }
  return null;
}

function scanField({ file, entryId, field, line, text, fullEntryText, ownMode, isFirst120InCh }) {
  if (!text) return;
  const masked = maskProtectedSpans(text);
  const watch = [];
  if (GOLDEN_RAG_WATCH.has(entryId)) watch.push('golden-rag');
  if (/^Chỉ áp dụng ở Trung Quốc:/i.test(text)) watch.push('cn-scope');

  const canTierA = ownMode === 'TRACK_A_UNIVERSAL' || ownMode === 'TRACK_B_P2_HYBRID' ||
    (ownMode === 'MIXED_HANDOFF' && field !== 'note' && field !== 'srcRaw');

  const usedSpans = [];
  const overlaps = (s, e) => usedSpans.some(([a, b]) => s < b && e > a);

  // 1. Hotlines
  for (const m of masked.matchAll(HOTLINE_RE)) {
    const num = m[1];
    const idx = m.index;
    const before = masked.slice(Math.max(0, idx - 25), idx);
    const after = masked.slice(idx + num.length, idx + num.length + 25);

    if (['120', '119', '110'].includes(num)) {
      if (NEG_AFTER_RE.test(after) || NEG_BEFORE_RE.test(before)) {
        stats.hotlinesFilteredFP++;
        if (falsePositivesFiltered.length < 40) {
          falsePositivesFiltered.push({ entryId, field, num, snippet: masked.slice(Math.max(0, idx - 18), idx + num.length + 18).trim() });
        }
        continue;
      }
    }

    const posHit = POS_CONTEXT_RE.test(before + ' ' + after);
    const inQuote = /«[^»]*$/.test(masked.slice(Math.max(0, idx - 40), idx));
    const confidence = inQuote ? 'SKIP_QUOTE' : (posHit ? 'HIGH' : 'NEEDS_REVIEW');

    stats.hotlinesMatched++;
    findings.push({
      file, entryId, field, line, code: 'E5', rule: `hotline-${num}`,
      ownMode, confidence, watch,
      snippet: text.slice(Math.max(0, idx - 25), idx + num.length + 25).trim(),
    });

    // Propose Tier A ONLY for 120->115 and 119->114 inside safe Track A scope (NEVER touch 110 or TRACK_B_FULL!)
    if (canTierA && confidence === 'HIGH' && (num === '120' || num === '119') && entryId !== '13-3') {
      const vn = num === '120' ? '115' : '114';
      const replacement = (num === '120' && isFirst120InCh.flag) ? `${vn} (số gốc TQ: 120)` : vn;
      const ctx = makeUniqueContext(fullEntryText, text, idx, num.length, replacement);
      if (ctx) {
        const s = text.indexOf(ctx.before);
        if (!overlaps(s, s + ctx.before.length)) {
          if (num === '120' && isFirst120InCh.flag) isFirst120InCh.flag = false;
          usedSpans.push([s, s + ctx.before.length]);
          tierAPatches.push({
            id: `TA-${entryId}-${field}-${tierAPatches.length + 1}`,
            file, entryId, field, code: 'E5', rule: `hotline-${num}-to-${vn}`,
            ownMode, status: 'pending',
            before: ctx.before, after: ctx.after,
            rationale: `Bản địa hoá số khẩn cấp ${num} -> ${vn} (phạm vi ${ownMode})`,
          });
          stats.tierAProposed++;
        }
      }
    }
  }

  // 2. Term & spelling rules
  for (const rule of TERM_RULES) {
    for (const m of masked.matchAll(rule.re)) {
      stats.termHits++;
      const idx = m.index;
      const beforeSnippet = text.slice(Math.max(0, idx - 15), Math.min(text.length, idx + m[0].length + 15));
      findings.push({
        file, entryId, field, line, code: rule.code, rule: rule.id,
        tier: rule.tier, ownMode, watch,
        snippet: beforeSnippet.trim(), reason: rule.reason,
      });

      if (canTierA && rule.tier === 'A' && rule.replace) {
        const rep = rule.replace(...m);
        const ctx = makeUniqueContext(fullEntryText, text, idx, m[0].length, rep);
        if (ctx) {
          const s = text.indexOf(ctx.before);
          if (!overlaps(s, s + ctx.before.length)) {
            usedSpans.push([s, s + ctx.before.length]);
            tierAPatches.push({
              id: `TA-${entryId}-${field}-${tierAPatches.length + 1}`,
              file, entryId, field, code: rule.code, rule: rule.id,
              ownMode, status: 'pending',
              before: ctx.before, after: ctx.after,
              rationale: rule.reason,
            });
            stats.tierAProposed++;
          }
        }
      }
    }
    rule.re.lastIndex = 0;
  }

  // 3. Missing trailing period on Lợi ích
  if (field === 'benefit' && text.trim().length > 20 && !/[.!?»")]$/.test(text.trim())) {
    stats.missingPeriods++;
    findings.push({
      file, entryId, field, line, code: 'E7', rule: 'missing-period',
      tier: 'A', ownMode, watch,
      snippet: text.trim().slice(-40), reason: 'Thiếu dấu chấm kết thúc đoạn Lợi ích',
    });
    if (canTierA) {
      const trimmed = text.trim();
      for (const len of [35, 55, 80]) {
        const tail = trimmed.slice(-len);
        const s = text.lastIndexOf(tail);
        if (fullEntryText.split(tail).length === 2 && !overlaps(s, s + tail.length)) {
          usedSpans.push([s, s + tail.length]);
          tierAPatches.push({
            id: `TA-${entryId}-benefit-period-${tierAPatches.length + 1}`,
            file, entryId, field, code: 'E7', rule: 'missing-period',
            ownMode, status: 'pending',
            before: tail, after: tail + '.',
            rationale: 'Bổ sung dấu chấm kết thúc đoạn Lợi ích (STYLE.md §3b)',
          });
          stats.tierAProposed++;
          break;
        }
      }
    }
  }

  // 4. Long sentence advisory (>60 syllables, excluding quotes)
  const noQuotes = masked.replace(/«[^»]*»|"[^"]*"/g, ' ');
  const sents = noQuotes.split(/(?<=[.!?])\s+/);
  for (const s of sents) {
    const syllables = (s.match(/[\p{L}\p{N}-]+/gu) || []).length;
    if (syllables > 60) {
      stats.longSentencesAdvisory++;
      findings.push({
        file, entryId, field, line, code: 'E7', rule: 'long-sentence-advisory',
        tier: 'C', ownMode, watch, syllables,
        snippet: s.trim().slice(0, 90) + '…',
      });
    }
  }
}

const chFiles = readdirSync(BOOK_VI).filter(f => f.endsWith('.md')).sort();
for (const f of chFiles) {
  const ch = parseChapterFile(resolve(BOOK_VI, f), { lang: 'vi' });
  stats.filesScanned++;
  const isFirst120InCh = { flag: true };
  for (const e of ch.entries) {
    stats.entriesScanned++;
    const ownMode = ownership.entries?.[e.id]?.mode || 'TRACK_A_UNIVERSAL';
    scanField({ file: `vi/book/${f}`, entryId: e.id, field: 'title', line: e.lineStart, text: e.title, fullEntryText: e.raw, ownMode, isFirst120InCh });
    for (const k of ['cost', 'easy', 'benefit', 'note']) {
      scanField({ file: `vi/book/${f}`, entryId: e.id, field: k, line: e.fieldLines[k] || e.lineStart, text: e.fields[k], fullEntryText: e.raw, ownMode, isFirst120InCh });
    }
  }
}

const docFiles = readdirSync(DOCS_VI).filter(f => f.endsWith('.md')).sort();
for (const df of docFiles) {
  const doc = parseDocFile(resolve(DOCS_VI, df));
  stats.filesScanned++;
  const ownMode = ownership.docs?.[df]?.mode || 'TRACK_A_UNIVERSAL';
  scanField({ file: `vi/docs/${df}`, entryId: df, field: 'body', line: 1, text: doc.text, fullEntryText: doc.text, ownMode, isFirst120InCh: { flag: true } });
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(resolve(OUT_DIR, 'review-scan.json'), JSON.stringify({
  generatedAt: new Date().toISOString(),
  stats,
  falsePositivesSample: falsePositivesFiltered,
  findings,
}, null, 2));

writeFileSync(resolve(OUT_DIR, 'tier-a-patches.json'), JSON.stringify({
  schemaVersion: '3.0',
  generatedAt: new Date().toISOString(),
  mode: 'editorial',
  description: 'Tier-A mechanical patches strictly scoped to TRACK_A_UNIVERSAL + TRACK_B_P2_HYBRID + medical fields of MIXED_HANDOFF (0 TRACK_B_FULL touched).',
  totalPatches: tierAPatches.length,
  patches: tierAPatches,
}, null, 2));

console.log(JSON.stringify(stats, null, 2));
