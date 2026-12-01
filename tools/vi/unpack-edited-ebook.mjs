// Unpack single-file edited Vietnamese ebook Markdown back into vi/front, vi/book, vi/docs,
// and extract embedded cross-reference table (# Bảng đối chiếu tham chiếu xuyên phần) to vi/qa/.
// Usage: node tools/vi/unpack-edited-ebook.mjs [path-to-edited-md]
// WARNING: overwrites vi/front|book|docs in place with no backup.
// Run only against a scratch copy of the tree, never on the working tree.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const DEFAULT_INPUT = path.join(ROOT, 'webapp', 'public', 'downloads', 'ebook-vi-hieu-dinh-hoan-thien.md');
const inputPath = path.resolve(ROOT, process.argv[2] || DEFAULT_INPUT);

if (!fs.existsSync(inputPath)) {
  console.error(`[unpack-edited-ebook] Input file not found: ${inputPath}`);
  process.exit(1);
}

const raw = fs.readFileSync(inputPath, 'utf8');
const sourceRe = /^(?:---\r?\n)?<!-- SOURCE: ([^>]+) -->\r?\n/gm;
const matches = [...raw.matchAll(sourceRe)];

if (matches.length !== 47) {
  console.error(`[unpack-edited-ebook] Expected 47 <!-- SOURCE: ... --> blocks, got ${matches.length}`);
  process.exit(1);
}

let writtenCount = 0;
let extractedRefTable = '';

for (let i = 0; i < matches.length; i++) {
  const rel = matches[i][1].trim().replace(/\\/g, '/');
  if (!/^vi\/(front|book|docs)\/[a-z0-9-]+\.md$/.test(rel)) {
    console.error(`[unpack-edited-ebook] Unexpected target path: ${rel}`);
    process.exit(1);
  }

  const start = matches[i].index + matches[i][0].length;
  const end = i + 1 < matches.length ? matches[i + 1].index : raw.length;
  let body = raw.slice(start, end).replace(/\r\n/g, '\n');

  // Remove trailing section separator added during single-file concatenation
  body = body.replace(/\n---\s*$/, '');

  // Strip embedded cross-reference QA table placed right after danh-muc-do-dung-khan-cap-gia-dinh.md
  if (rel === 'vi/docs/danh-muc-do-dung-khan-cap-gia-dinh.md') {
    const refMarker = /\n---\n+# Bảng đối chiếu tham chiếu xuyên phần\b/;
    const m = refMarker.exec(body);
    if (m) {
      extractedRefTable = `${body.slice(m.index).replace(/^\n---\n+/, '').trim()}\n`;
      body = body.slice(0, m.index);
    }
  }

  const cleanBody = `${body.trim()}\n`;
  if (/<!--\s*SOURCE:/.test(cleanBody)) {
    console.error(`[unpack-edited-ebook] Residual SOURCE comment leaked into ${rel}`);
    process.exit(1);
  }

  const absOut = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.writeFileSync(absOut, cleanBody, 'utf8');
  writtenCount++;
}

if (extractedRefTable) {
  const qaOut = path.join(ROOT, 'vi', 'qa', 'bang-doi-chieu-tham-chieu.md');
  fs.mkdirSync(path.dirname(qaOut), { recursive: true });
  fs.writeFileSync(qaOut, extractedRefTable, 'utf8');
  console.log(`[unpack-edited-ebook] Extracted cross-ref QA table -> vi/qa/bang-doi-chieu-tham-chieu.md (${Buffer.byteLength(extractedRefTable)} bytes)`);
}

console.log(`[unpack-edited-ebook] Successfully unpacked ${writtenCount} files into vi/front, vi/book, and vi/docs.`);
