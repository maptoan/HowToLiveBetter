// Verify that git diff on vi/book/*.md only touches entries belonging to the allowed owner(s).
// Usage: node tools/vi/verify-ownership-diff.mjs --owner TRACK_A [--allow-p2] [--allow-mixed]
//        node tools/vi/verify-ownership-diff.mjs --owner L01 [--allow-crossref]
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';
import { parseChapterFile } from './lib/parse-vi.mjs';

const args = process.argv.slice(2);
const getArg = name => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};
const owner = getArg('--owner');
const allowP2 = args.includes('--allow-p2');
const allowMixed = args.includes('--allow-mixed');
const allowCrossref = args.includes('--allow-crossref');

if (!owner) {
  console.error('Usage: node tools/vi/verify-ownership-diff.mjs --owner <TRACK_A|L01..L10> [--allow-p2] [--allow-mixed]');
  process.exit(1);
}

const ownership = JSON.parse(readFileSync(resolve(ROOT, 'vi/qa/legal-vn/entry-ownership.json'), 'utf8'));
const diff = execSync('git diff -U0 -- vi/book', { cwd: ROOT, encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });

if (!diff.trim()) {
  console.log(`verify-ownership-diff (${owner}): 0 changes in vi/book -> PASS.`);
  process.exit(0);
}

let curFile = null;
let curCh = null;
const touched = new Set();

for (const line of diff.split(/\r?\n/)) {
  const fm = line.match(/^\+\+\+ b\/(vi\/book\/.+\.md)$/);
  if (fm) {
    curFile = fm[1];
    curCh = parseChapterFile(resolve(ROOT, curFile), { lang: 'vi' });
    continue;
  }
  const hm = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
  if (hm && curCh) {
    const start = Number(hm[1]);
    const count = hm[2] != null ? Math.max(1, Number(hm[2])) : 1;
    const end = start + count - 1;
    let matchedAny = false;
    for (const e of curCh.entries) {
      if (e.lineStart <= end && e.lineEnd >= start) {
        touched.add(e.id);
        matchedAny = true;
      }
    }
    if (!matchedAny) {
      touched.add(`ch-${String(curCh.ch).padStart(2, '0')}-intro`);
    }
  }
}

const violations = [];
for (const id of touched) {
  if (id.endsWith('-intro')) {
    const key = id.replace('-intro', '');
    const meta = ownership.chapterIntros[key];
    if (meta && meta.owner !== owner && !allowCrossref) {
      violations.push({ id, expectedOwner: meta.owner, mode: meta.mode });
    }
    continue;
  }
  const meta = ownership.entries[id];
  if (!meta) continue;
  const ok = meta.owner === owner ||
    (owner === 'TRACK_A' && allowP2 && meta.mode === 'TRACK_B_P2_HYBRID') ||
    (owner === 'TRACK_A' && allowMixed && meta.mode === 'MIXED_HANDOFF') ||
    allowCrossref;
  if (!ok) {
    violations.push({ id, expectedOwner: meta.owner, mode: meta.mode });
  }
}

console.log(`verify-ownership-diff (${owner}): touched=${touched.size}, violations=${violations.length}`);
if (violations.length > 0) {
  for (const v of violations) {
    console.error(`  VIOLATION: ${v.id} belongs to ${v.expectedOwner} (${v.mode})`);
  }
  process.exit(1);
}
console.log('PASS: 0 ownership violations.');
