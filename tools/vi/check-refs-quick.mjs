// Cross-reference checker for Vietnamese corpus (vi/book/*.md & vi/docs/*.md).
// Checks target existence, flags relative references ("mục trên/mục tiếp theo"),
// and flags capitalized "Phần X / Mục Y" that break build-epub.mjs case-sensitive regex.
// Usage: node tools/vi/check-refs-quick.mjs [--check] [--json]
// Editorial-system cross-ref check (from the app tree). Writes
// vi/qa/editorial-v2/check-refs-vi.json (output name retained for the
// editorial chain; V2-D8); the canonical check-refs-vi.mjs
// (QA table generator) is separate and unchanged.
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';
import { parseChapterFile, parseDocFile, maskProtectedSpans } from './lib/parse-vi.mjs';

const BOOK_VI = resolve(ROOT, 'vi/book');
const DOCS_VI = resolve(ROOT, 'vi/docs');
const OUT = resolve(ROOT, 'vi/qa/editorial-v2');

const chFiles = readdirSync(BOOK_VI).filter(f => f.endsWith('.md')).sort();
const validIds = new Set();
const chapters = [];

for (const f of chFiles) {
  const ch = parseChapterFile(resolve(BOOK_VI, f), { lang: 'vi' });
  chapters.push(ch);
  for (const e of ch.entries) validIds.add(`${ch.ch}-${e.no}`);
}

const errors = [];
const warnings = [];
let totalRefs = 0;

function scanText(text, { file, chNo, entryId, field }) {
  const clean = maskProtectedSpans(text);

  // 1. Cross-chapter refs: "phần/chương X, mục Y" or "mục Y [của] phần/chương X"
  const RE_PART_ENTRY = /\b(phần|chương)\s+(\d+)\s*,?\s*(mục)\s+(\d+)\b/gi;
  const RE_ENTRY_PART = /\b(mục)\s+(\d+)\s+(?:của\s+)?(phần|chương)\s+(\d+)\b/gi;
  const RE_SAME_CH = /\b(mục)\s+(\d+)\s+của\s+phần\s+này\b|\bxem\s+(mục)\s+(\d+)\b(?!\s+(?:của\s+)?(?:phần|chương)\s+\d)/gi;
  const RE_REL = /\b(?:mục\s+(?:trên|dưới|tiếp theo|kế tiếp|trước đó|ngay sau|ngay trước))\b/gi;

  for (const m of clean.matchAll(RE_PART_ENTRY)) {
    totalRefs++;
    const target = `${Number(m[2])}-${Number(m[4])}`;
    if (!validIds.has(target)) {
      errors.push({ type: 'BROKEN_TARGET', file, entryId, field, ref: m[0], target });
    }
    if (/^[PC]/.test(m[1]) || /^M/.test(m[3])) {
      warnings.push({ type: 'CAPITALIZED_XREF', file, entryId, field, ref: m[0] });
    }
  }

  for (const m of clean.matchAll(RE_ENTRY_PART)) {
    totalRefs++;
    const target = `${Number(m[4])}-${Number(m[2])}`;
    if (!validIds.has(target)) {
      errors.push({ type: 'BROKEN_TARGET', file, entryId, field, ref: m[0], target });
    }
    if (/^M/.test(m[1]) || /^[PC]/.test(m[3])) {
      warnings.push({ type: 'CAPITALIZED_XREF', file, entryId, field, ref: m[0] });
    }
  }

  if (chNo != null) {
    for (const m of clean.matchAll(RE_SAME_CH)) {
      totalRefs++;
      const no = Number(m[2] || m[4]);
      const target = `${chNo}-${no}`;
      if (!validIds.has(target)) {
        errors.push({ type: 'BROKEN_TARGET', file, entryId, field, ref: m[0], target });
      }
      if (/^M/.test(m[1] || m[3] || '')) {
        warnings.push({ type: 'CAPITALIZED_XREF', file, entryId, field, ref: m[0] });
      }
    }
  }

  for (const m of clean.matchAll(RE_REL)) {
    errors.push({ type: 'RELATIVE_REF', file, entryId, field, ref: m[0] });
  }
}

for (const ch of chapters) {
  scanText(ch.intro, { file: `vi/book/${ch.file.split(/[/\\]/).pop()}`, chNo: ch.ch, entryId: `ch-${ch.ch}-intro`, field: 'intro' });
  for (const e of ch.entries) {
    const fname = `vi/book/${ch.file.split(/[/\\]/).pop()}`;
    for (const f of ['title', 'cost', 'easy', 'benefit', 'note']) {
      const val = f === 'title' ? e.title : e.fields[f];
      if (val) scanText(val, { file: fname, chNo: ch.ch, entryId: e.id, field: f });
    }
  }
}

const docFiles = readdirSync(DOCS_VI).filter(f => f.endsWith('.md')).sort();
for (const df of docFiles) {
  const doc = parseDocFile(resolve(DOCS_VI, df));
  scanText(doc.text, { file: `vi/docs/${df}`, chNo: null, entryId: df, field: 'body' });
}

const out = {
  generatedAt: new Date().toISOString(),
  totalRefs,
  errorCount: errors.length,
  warningCount: warnings.length,
  errors,
  warnings,
};

mkdirSync(OUT, { recursive: true });
writeFileSync(resolve(OUT, 'check-refs-vi.json'), JSON.stringify(out, null, 2));

if (!process.argv.includes('--json')) {
  console.log(`check-refs-quick: ${totalRefs} tham chiếu, ${errors.length} lỗi cứng, ${warnings.length} cảnh báo chữ hoa EPUB.`);
  if (errors.length) {
    for (const e of errors.slice(0, 15)) {
      console.log(`  [${e.type}] ${e.entryId} (${e.field}): "${e.ref}" -> ${e.target || ''}`);
    }
  }
}

if (process.argv.includes('--check') && errors.length > 0) {
  process.exit(1);
}
