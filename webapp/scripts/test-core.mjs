import { buildSync } from 'esbuild';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outFile = path.join(__dirname, '.test-core.bundle.mjs');

try {
  buildSync({
    entryPoints: [path.join(__dirname, 'test-core.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: outFile,
    external: ['idb-keyval'],
  });
  execFileSync(process.execPath, [outFile], { stdio: 'inherit', cwd: path.resolve(__dirname, '..') });
} finally {
  fs.rmSync(outFile, { force: true });
}
