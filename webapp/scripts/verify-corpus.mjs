import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBAPP_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(WEBAPP_DIR, 'public', 'data');

function hashDir(dir) {
  const files = [];
  function walk(d) {
    for (const ent of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) walk(full);
      else files.push(full);
    }
  }
  walk(dir);
  const out = {};
  for (const f of files) {
    const rel = path.relative(dir, f).replace(/\\/g, '/');
    out[rel] = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
  }
  return out;
}

function assert(cond, msg) {
  if (!cond) {
    console.error(`[FAIL] ${msg}`);
    process.exitCode = 1;
  } else {
    console.log(`[PASS] ${msg}`);
  }
}

// 1. Run build twice to verify idempotency
execFileSync(process.execPath, [path.join(__dirname, 'build-corpus.mjs')], { stdio: 'inherit' });
const hashes1 = hashDir(DATA_DIR);
execFileSync(process.execPath, [path.join(__dirname, 'build-corpus.mjs')], { stdio: 'pipe' });
const hashes2 = hashDir(DATA_DIR);

assert(
  JSON.stringify(hashes1) === JSON.stringify(hashes2),
  `Idempotency: SHA-256 identical across 2 builds (${Object.keys(hashes1).length} files)`
);

// 2. Verify corpus-index.json stats & budgets
const indexPath = path.join(DATA_DIR, 'corpus-index.json');
const indexRaw = fs.readFileSync(indexPath);
const indexGzip = zlib.gzipSync(indexRaw);
const indexData = JSON.parse(indexRaw.toString('utf8'));

assert(indexData.chapters.length === 34, `Chapters count === 34 (got ${indexData.chapters.length})`);
assert(indexData.entries.length === 772, `Entries count === 772 (got ${indexData.entries.length})`);

const grades = { A: 0, B: 0, C: 0 };
const scopes = {
  universal: 0,
  universal_vn_law: 0,
  vn_law: 0,
  vn_law_alert: 0,
  principle_cn_ref: 0,
  cn_institution: 0,
};
let chinaOnly = 0;
let vnLocalized = 0;
let dispute = 0;
let unverified = 0;
let missingFields = 0;

for (const e of indexData.entries) {
  grades[e.grade] = (grades[e.grade] || 0) + 1;
  scopes[e.scope] = (scopes[e.scope] || 0) + 1;
  if (e.scope === 'cn_institution' || e.scope === 'principle_cn_ref') chinaOnly++;
  if (e.scope === 'vn_law' || e.scope === 'vn_law_alert' || e.scope === 'universal_vn_law') vnLocalized++;
  if (e.dispute) dispute++;
  if (e.unverified) unverified++;
  if (!e.title || !e.easy || !e.costShort || !e.costTags?.lens) missingFields++;
}

const scopeSum = Object.values(scopes).reduce((a, b) => a + b, 0);
assert(missingFields === 0, `Zero missing required fields across 772 entries (got ${missingFields})`);
assert(scopeSum === 772, `All 772 entries mapped to valid 5-tier EntryScope (got ${scopeSum})`);
assert(grades.A + grades.B + grades.C === 772, `Grades sum === 772 (A=${grades.A}, B=${grades.B}, C=${grades.C})`);
// 89 = 88 cũ + mục 30-16 (marker «Còn tranh cãi.» ở giữa ghi chú, regex cũ neo ^ bỏ sót;
// regex mới ở build-corpus.mjs bắt marker ở đầu câu; 5-31/8-23 dùng từ thường nên giữ false).
assert(dispute === 89, `dispute === 89 (got ${dispute})`);
assert(unverified === 2, `unverified === 2 (got ${unverified})`);
assert(!indexData.entries.find((e) => e.id === '8-16')?.unverified, `Entry 8-16 not falsely flagged unverified`);

console.log(`[INFO] Scope breakdown (chinaOnly=${chinaOnly}, vnLocalized=${vnLocalized}):`, scopes);
console.log(
  `[INFO] corpus-index.json size: ${(indexRaw.length / 1024).toFixed(1)} KB raw / ${(indexGzip.length / 1024).toFixed(1)} KB gzip`
);
if (indexRaw.length > 770 * 1024) {
  console.warn(`[WARN] corpus-index.json exceeded early warning threshold 770 KB (${(indexRaw.length / 1024).toFixed(1)} KB)`);
}
assert(indexRaw.length <= 795 * 1024, `corpus-index.json <= 795 KB raw (${(indexRaw.length / 1024).toFixed(1)} KB)`);
assert(indexGzip.length <= 220 * 1024, `corpus-index.json <= 220 KB gzip (${(indexGzip.length / 1024).toFixed(1)} KB)`);

// 3. Verify chapter chunks size budget & dead ../docs/*.md links
const chDir = path.join(DATA_DIR, 'chapters');
const chFiles = fs.readdirSync(chDir).filter((f) => f.endsWith('.json'));
let maxChSize = 0;
let deadDocLinks = 0;
let totalCrossRefs = 0;
// parseWho cho giá trị nhom= lạ đi qua nguyên dạng không cảnh báo (build-corpus.mjs),
// nên cổng phải tự khẳng định mọi slug who thuộc tập 7 slug hợp lệ — gõ sai một
// giá trị nhom= trong sách sẽ làm lọc hồ sơ sai âm thầm nếu không có khẳng định này.
const WHO_SLUGS = new Set(['mang-thai', 'tre-duoi-3', 'tre-3-18', 'nguoi-cao-tuoi', 'tu-35', 'tu-60', 'phu-nu']);
const whoSeen = new Set();
const whoBad = [];
for (const f of chFiles) {
  const buf = fs.readFileSync(path.join(chDir, f));
  if (buf.length > maxChSize) maxChSize = buf.length;
  const txt = buf.toString('utf8');
  if (/\.\.\/docs\/[^)]+\.md/.test(txt)) deadDocLinks++;
  const chObj = JSON.parse(txt);
  for (const e of Object.values(chObj.entries)) {
    totalCrossRefs += (e.crossRefs || []).length;
    // who là mảng các nhóm AND (OR của AND); kiểm từng slug trong từng nhóm.
    for (const group of e.who || []) {
      for (const w of group) {
        whoSeen.add(w);
        if (!WHO_SLUGS.has(w)) whoBad.push(`${e.id}:${w}`);
      }
    }
  }
}
assert(whoBad.length === 0, `who ⊆ 7 slug hợp lệ (thấy: ${[...whoSeen].sort().join(', ')}${whoBad.length ? `; lạ: ${whoBad.join(', ')}` : ''})`);
assert(chFiles.length === 34, `Chapter chunk files === 34 (got ${chFiles.length})`);
assert(maxChSize <= 350 * 1024, `Max chapter chunk <= 350 KB raw (max=${(maxChSize / 1024).toFixed(1)} KB, well below 2 MiB Workbox limit)`);
assert(deadDocLinks === 0, `Zero dead ../docs/*.md links remaining (got ${deadDocLinks})`);
console.log(`[INFO] Total structured cross-references extracted: ${totalCrossRefs}`);

// 4. Verify docs & glossary
const docsIndex = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'docs-index.json'), 'utf8'));
assert(docsIndex.docs.length === 9, `Long-form docs === 9 (got ${docsIndex.docs.length})`);
assert(docsIndex.chunks.length >= 30, `RAG doc chunks >= 30 (got ${docsIndex.chunks.length})`);

const glossary = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'glossary.json'), 'utf8'));
// 46 = 38 thuật ngữ bảng đầu + 8 mục §2 (1 item «Tệ» + 7 dòng quy đổi tệ → đồng;
// parseGlossary trước đây break ở dòng `##` nên rớt cả §2).
assert(glossary.items.length === 46, `Glossary terms === 46 (got ${glossary.items.length})`);

if (process.exitCode) {
  console.error('\n[CHẶNG 1 VERIFICATION: FAILED]');
  process.exit(1);
} else {
  console.log('\n[CHẶNG 1 VERIFICATION: ALL CHECKS PASSED]');
}
