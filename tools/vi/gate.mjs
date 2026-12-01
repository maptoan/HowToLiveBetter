// 4-Tier Regression Gate for Vietnamese editorial & legal localization.
// Usage: node tools/vi/gate.mjs [--skip-epub] [--skip-webapp]
import { execSync } from 'node:child_process';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';

const args = process.argv.slice(2);
const skipEpub = args.includes('--skip-epub');
const skipWebapp = args.includes('--skip-webapp');

function run(label, cmd, cwd = ROOT) {
  console.log(`\n=== [GATE] ${label} ===`);
  try {
    execSync(cmd, { cwd, stdio: 'inherit' });
    console.log(`>>> PASS: ${label}`);
  } catch (err) {
    console.error(`>>> FAIL: ${label}`);
    process.exit(1);
  }
}

// Tier 1: Content & Number Fidelity (3-Mode Audit)
run('Tier 1 — 3-Mode Audit (--strict)', 'node tools/vi/audit-localization.mjs --strict');

// Tier 2: Vietnamese Cross-Ref (& optional EPUB)
run('Tier 2 — Vietnamese Cross-Ref Check', 'node tools/vi/check-refs-quick.mjs --check');
if (!skipEpub) {
  run('Tier 2b — EPUB Build', 'node tools/vi/build-epub.mjs');
}

// Tier 3 & 4: WebApp Corpus Build, Verify, Core Tests & Build
if (!skipWebapp) {
  const webappDir = resolve(ROOT, 'webapp');
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  run('Tier 3a — Build Corpus', `${npm} run build:corpus`, webappDir);
  run('Tier 3b — Verify Corpus', `${npm} run verify:corpus`, webappDir);
  run('Tier 4a — Test Core (18 Golden & Safety Tests)', `${npm} run test:core`, webappDir);
  run('Tier 4b — TypeScript Typecheck', `${npm} run typecheck`, webappDir);
}

console.log('\n========================================');
console.log('ALL REGRESSION GATES PASSED (exit 0).');
console.log('========================================');
