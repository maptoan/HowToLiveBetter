// Safe AST-guided patch applier for Vietnamese editorial & legal localization.
// Usage:
//   node tools/vi/apply-review.mjs --patch <path.json> [--mode=editorial|legal-vn] [--dry-run] [--approve-all]
//   node tools/vi/apply-review.mjs --revert <backup-dir>
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, readdirSync } from 'node:fs';
import { resolve, basename } from 'node:path';
import { ROOT } from '../lib/book.mjs';
import { parseChapterFile, normalizeNewlines, detectLineEnding } from './lib/parse-vi.mjs';

const REGISTRY_PATH = resolve(ROOT, 'vi/qa/legal-vn/localized-registry.json');
const OWNERSHIP_PATH = resolve(ROOT, 'vi/qa/legal-vn/entry-ownership.json');

const args = process.argv.slice(2);
const getArg = name => {
  const idx = args.indexOf(name);
  if (idx >= 0) return args[idx + 1];
  const eq = args.find(a => a.startsWith(name + '='));
  return eq ? eq.slice(name.length + 1) : null;
};

const revertDir = getArg('--revert');
if (revertDir) {
  const dir = resolve(ROOT, revertDir);
  if (!existsSync(dir)) { console.error('Backup dir not found:', dir); process.exit(1); }
  const manifest = JSON.parse(readFileSync(resolve(dir, 'backup-manifest.json'), 'utf8'));
  for (const item of manifest.files) {
    copyFileSync(resolve(dir, item.backupName), resolve(ROOT, item.relPath));
    console.log('Reverted:', item.relPath);
  }
  process.exit(0);
}

const patchPath = getArg('--patch');
const mode = getArg('--mode') || 'editorial';
const dryRun = args.includes('--dry-run');
const approveAll = args.includes('--approve-all');

if (!patchPath) {
  console.error('Usage: node tools/vi/apply-review.mjs --patch <file.json> [--mode=editorial|legal-vn] [--dry-run]');
  process.exit(1);
}

const data = JSON.parse(readFileSync(resolve(ROOT, patchPath), 'utf8'));
const registry = existsSync(REGISTRY_PATH) ? JSON.parse(readFileSync(REGISTRY_PATH, 'utf8')) : { entries: {} };
const ownership = existsSync(OWNERSHIP_PATH) ? JSON.parse(readFileSync(OWNERSHIP_PATH, 'utf8')) : { entries: {} };

const activePatches = (data.patches || []).filter(p => approveAll ? (p.status === 'pending' || p.status === 'approved') : p.status === 'approved');
if (activePatches.length === 0) {
  console.log('No approved patches to apply.');
  process.exit(0);
}

// Group patches by file
const byFile = new Map();
for (const p of activePatches) {
  if (mode === 'editorial') {
    if (p.field === 'srcRaw' || p.field === 'costTag') {
      console.error(`BLOCKED [${p.id}]: --mode=editorial cannot modify ${p.field}`);
      process.exit(1);
    }
    const isIntro = p.entryId.endsWith('-intro') || p.field === 'intro';
    const own = isIntro
      ? ownership.chapterIntros?.[p.entryId.replace('-intro', '')]
      : ownership.entries?.[p.entryId];
    if (own?.mode === 'TRACK_B_FULL') {
      console.error(`BLOCKED [${p.id}]: --mode=editorial cannot touch TRACK_B_FULL entry ${p.entryId}`);
      process.exit(1);
    }
  } else if (mode === 'legal-vn') {
    const reg = registry.entries?.[p.entryId];
    if (!reg || reg.status !== 'APPROVED_R2') {
      console.error(`BLOCKED [${p.id}]: --mode=legal-vn requires APPROVED_R2 in localized-registry.json for ${p.entryId}`);
      process.exit(1);
    }
  }
  if (!byFile.has(p.file)) byFile.set(p.file, []);
  byFile.get(p.file).push(p);
}

const backupId = `backup-${Date.now()}`;
const backupDir = resolve(ROOT, 'vi/qa/editorial-v2/backups', backupId);
const backupManifest = { createdAt: new Date().toISOString(), patchPath, mode, files: [] };

let appliedCount = 0;
const errors = [];

for (const [relFile, patches] of byFile.entries()) {
  const absFile = resolve(ROOT, relFile);
  const raw = readFileSync(absFile, 'utf8');
  const eol = detectLineEnding(raw);
  let text = normalizeNewlines(raw);

  // Validate against parsed chapter to ensure field boundaries when editing book files
  const isBook = relFile.startsWith('vi/book/');
  const ch = isBook ? parseChapterFile(absFile, { lang: 'vi' }) : null;

  for (const p of patches) {
    if (isBook && ch && (p.entryId.endsWith('-intro') || p.field === 'intro')) {
      if (!ch.intro || !ch.intro.includes(p.before)) {
        errors.push(`[${p.id}] 'before' not found inside intro of ${p.entryId}`);
        continue;
      }
      const firstEntryIdx = text.indexOf('### 1. ');
      const iEnd = firstEntryIdx >= 0 ? firstEntryIdx : text.length;
      const slice = text.slice(0, iEnd);
      const occurrences = slice.split(p.before).length - 1;
      if (occurrences !== 1) {
        errors.push(`[${p.id}] Expected exactly 1 match in ${p.entryId}, found ${occurrences}`);
        continue;
      }
      const newSlice = slice.replace(p.before, p.after);
      text = newSlice + text.slice(iEnd);
      appliedCount++;
    } else if (isBook && ch) {
      const entry = ch.entries.find(e => e.id === p.entryId);
      if (!entry) {
        errors.push(`[${p.id}] Entry ${p.entryId} not found in ${relFile}`);
        continue;
      }
      const fieldText = p.field === 'title' ? entry.title : (p.field === 'costTag' ? entry.costTagRaw : entry.fields[p.field]);
      if (!fieldText || !fieldText.includes(p.before)) {
        errors.push(`[${p.id}] 'before' not found inside field '${p.field}' of ${p.entryId}`);
        continue;
      }
      // Locate exact entry slice in text
      const entryMarker = `### ${entry.no}. `;
      const eStart = text.indexOf(entryMarker);
      const nextEntry = ch.entries.find(e => e.no === entry.no + 1);
      const eEnd = nextEntry ? text.indexOf(`### ${nextEntry.no}. `, eStart + 1) : text.length;
      const slice = text.slice(eStart, eEnd);
      const occurrences = slice.split(p.before).length - 1;
      if (occurrences !== 1) {
        errors.push(`[${p.id}] Expected exactly 1 match in ${p.entryId}, found ${occurrences}`);
        continue;
      }
      const newSlice = slice.replace(p.before, p.after);
      text = text.slice(0, eStart) + newSlice + text.slice(eEnd);
      appliedCount++;
    } else {
      const occurrences = text.split(p.before).length - 1;
      if (occurrences !== 1) {
        errors.push(`[${p.id}] Expected exactly 1 match in ${relFile}, found ${occurrences}`);
        continue;
      }
      text = text.replace(p.before, p.after);
      appliedCount++;
    }
  }

  if (!dryRun && errors.length === 0) {
    mkdirSync(backupDir, { recursive: true });
    const backupName = relFile.replace(/[/\\]/g, '__');
    copyFileSync(absFile, resolve(backupDir, backupName));
    backupManifest.files.push({ relPath: relFile, backupName });
    writeFileSync(absFile, eol === '\r\n' ? text.replace(/\n/g, '\r\n') : text, 'utf8');
  }
}

if (errors.length > 0) {
  console.error('APPLY FAILED with errors:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

if (!dryRun && backupManifest.files.length > 0) {
  writeFileSync(resolve(backupDir, 'backup-manifest.json'), JSON.stringify(backupManifest, null, 2));
  console.log(`Applied ${appliedCount} patches across ${byFile.size} files. Backup: vi/qa/editorial-v2/backups/${backupId}`);
} else {
  console.log(`[DRY-RUN] Verified ${appliedCount} patches across ${byFile.size} files (0 errors).`);
}
