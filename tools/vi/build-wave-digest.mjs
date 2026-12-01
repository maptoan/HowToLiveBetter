// Compile one or more batch .patch.json files into a concise Markdown approval digest.
// Usage: node tools/vi/build-wave-digest.mjs --title "Wave A1" --out vi/qa/editorial-v2/wave-a1-digest.md <batch1.json> [batch2.json ...]
// Precondition: input patch JSON files exist (produced by review-scan.mjs or an
// editorial wave). Dormant until an editorial wave runs; outside the sync gate.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { ROOT } from '../lib/book.mjs';

const args = process.argv.slice(2);
let title = 'Wave Digest';
let outPath = '';
const inputs = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--title') { title = args[++i]; }
  else if (args[i] === '--out') { outPath = args[++i]; }
  else inputs.push(args[i]);
}

if (!outPath || inputs.length === 0) {
  console.error('Usage: node tools/vi/build-wave-digest.mjs --title "..." --out <file.md> <patch1.json> ...');
  process.exit(1);
}

const tierB = [];
const tierC = [];
const tierA = [];

for (const inp of inputs) {
  const data = JSON.parse(readFileSync(resolve(ROOT, inp), 'utf8'));
  for (const p of data.patches || []) {
    const t = (p.tier || (p.id?.startsWith('TA-') ? 'A' : 'B')).toUpperCase();
    if (t === 'A') tierA.push(p);
    else if (t === 'C') tierC.push(p);
    else tierB.push(p);
  }
}

const lines = [
  `# ${title} — Digest Phê duyệt Phân tầng`,
  '',
  `> Sinh tự động lúc ${new Date().toISOString()} · Tổng đề xuất: **${tierA.length + tierB.length + tierC.length}** (Tier A: ${tierA.length} | Tier B: ${tierB.length} | Tier C: ${tierC.length})`,
  '',
];

if (tierB.length > 0) {
  lines.push(`## 🔴 Ngăn Tier B — Duyệt từng mục (${tierB.length} mục)`, '');
  for (const p of tierB) {
    lines.push(`### [${p.id}] Mục \`${p.entryId}\` · \`${p.field}\` · \`${p.code}\``);
    if (p.zhQuote) lines.push(`- **Gốc ZH**: ${p.zhQuote}`);
    lines.push(`- **VI cũ**: ${p.before}`);
    lines.push(`- **VI mới**: **${p.after}**`);
    lines.push(`- **Lý do**: ${p.rationale || ''}`);
    lines.push('');
  }
}

if (tierC.length > 0) {
  lines.push(`## 🟡 Ngăn Tier C — Approve-by-Exception (${tierC.length} mục)`, '');
  lines.push('| ID | Mục | Trường | Cũ → Mới | Lý do |');
  lines.push('|:---|:---|:---|:---|:---|');
  for (const p of tierC) {
    const esc = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(`| \`${p.id}\` | \`${p.entryId}\` | ${p.field} | \`${esc(p.before)}\` → **${esc(p.after)}** | ${esc(p.rationale)} |`);
  }
  lines.push('');
}

if (tierA.length > 0) {
  lines.push(`## 🟢 Ngăn Tier A — Quy tắc Cơ học (${tierA.length} mục)`, '');
  lines.push('| ID | Mục | Quy tắc | Cũ → Mới |');
  lines.push('|:---|:---|:---|:---|');
  for (const p of tierA.slice(0, 50)) {
    const esc = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(`| \`${p.id}\` | \`${p.entryId}\` | ${p.rule || p.code} | \`${esc(p.before)}\` → **${esc(p.after)}** |`);
  }
  if (tierA.length > 50) {
    lines.push('', `*...và ${tierA.length - 50} đề xuất Tier A tương tự khác (xem chi tiết trong file JSON).*`);
  }
}

const absOut = resolve(ROOT, outPath);
mkdirSync(dirname(absOut), { recursive: true });
writeFileSync(absOut, lines.join('\n'), 'utf8');
console.log(`Digest written: ${outPath} (A=${tierA.length}, B=${tierB.length}, C=${tierC.length})`);
