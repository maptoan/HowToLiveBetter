import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBAPP_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEBAPP_DIR, '..');
const STAGE_DIR = path.join(WEBAPP_DIR, '.dist-stage');
const MANIFEST_PATH = path.join(WEBAPP_DIR, '.root-manifest.json');

// Hard-coded protection list — publish-root.mjs will NEVER delete or overwrite these
const PROTECTED_TOP_LEVEL = new Set([
  'vi',
  'book',
  'docs',
  'skills',
  'tools',
  'ads',
  'webapp',
  '.git',
  '.github',
  '.claude',
  'README.md',
  'README.zh.md',
  'CLAUDE.md',
  'AGENTS.md',
  'LICENSE',
  'LICENSE-CODE',
  '.gitignore',
  '.gitattributes',
  '.nojekyll',
  'updates.json',
  'sitemap.xml',
  'robots.txt',
  '衍生项目.md',
]);

function assertSafeRelPath(relPath) {
  const norm = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!norm || norm.includes('..')) {
    throw new Error(`Unsafe path blocked: ${relPath}`);
  }
  const top = norm.split('/')[0];
  if (PROTECTED_TOP_LEVEL.has(top)) {
    throw new Error(`Refusing to touch protected repository path: ${norm}`);
  }
  return norm;
}

function listFilesRecursive(dir) {
  const out = [];
  function walk(d) {
    for (const ent of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) walk(full);
      else out.push(path.relative(dir, full).replace(/\\/g, '/'));
    }
  }
  walk(dir);
  return out.sort();
}

function main() {
  if (!fs.existsSync(STAGE_DIR)) {
    throw new Error(`Staging directory missing: ${STAGE_DIR}. Run npm run build:stage first.`);
  }

  const nextFiles = listFilesRecursive(STAGE_DIR).map(assertSafeRelPath);

  // 1. Remove only files owned by the previous publish manifest
  if (fs.existsSync(MANIFEST_PATH)) {
    const prev = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    const nextSet = new Set(nextFiles);
    for (const oldRel of prev.files || []) {
      const safe = assertSafeRelPath(oldRel);
      if (!nextSet.has(safe)) {
        const abs = path.join(REPO_ROOT, safe);
        if (fs.existsSync(abs)) fs.rmSync(abs, { force: true });
      }
    }
  }

  // 2. Copy all staged files atomically to repo root
  for (const rel of nextFiles) {
    const src = path.join(STAGE_DIR, rel);
    const dst = path.join(REPO_ROOT, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }

  // 3. Remove empty directories left behind inside assets/, data/, or downloads/
  for (const managedDir of ['assets', 'data', 'downloads']) {
    const abs = path.join(REPO_ROOT, managedDir);
    if (!fs.existsSync(abs)) continue;
    const cleanEmpty = (d) => {
      for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
        if (ent.isDirectory()) cleanEmpty(path.join(d, ent.name));
      }
      if (fs.readdirSync(d).length === 0) fs.rmdirSync(d);
    };
    cleanEmpty(abs);
  }

  // 4. Write deterministic ownership manifest (no dynamic timestamps)
  fs.writeFileSync(
    MANIFEST_PATH,
    `${JSON.stringify({ schemaVersion: 1, files: nextFiles }, null, 2)}\n`,
    'utf8'
  );

  // 5. Clean staging directory
  fs.rmSync(STAGE_DIR, { recursive: true, force: true });

  console.log(`[publish-root] Published ${nextFiles.length} static PWA files cleanly to repository root.`);
}

main();
