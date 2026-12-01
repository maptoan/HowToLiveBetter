// CDP smoke test for the deep-link fix (panel-v2 brief §IV gate 7).
// Serves webapp/dist on http, drives chrome-headless-shell 157 via CDP
// (Node 24 built-in WebSocket, no deps). Mobile viewport 390x844 so entry
// cards take the openEntry (pushState) path instead of the desktop split-pane.
// Usage: node smoke-deep-link.mjs [published-dir]  (exit 0 = all 5 cases pass)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Target: published tree to serve (default: repository root, two levels up
// from webapp/scripts). Override with argv[2] or SMOKE_DIST.
const DIST = path.resolve(process.argv[2] || process.env.SMOKE_DIST || path.join(__dirname, '..', '..'));
const CHROME =
  process.env.CHROME_BIN ||
  '/home/hatch/.cache/puppeteer/chrome-headless-shell/linux-157.0.8103.78/chrome-headless-shell-linux64/chrome-headless-shell';
const SRV_PORT = Number(process.env.SMOKE_SRV_PORT || 8932);
const CDP_PORT = Number(process.env.SMOKE_CDP_PORT || 9222);
const PROFILE = `/tmp/smoke-profile-${process.pid}`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let failures = 0;
function check(name, cond, evidence) {
  console.log(`[${cond ? 'PASS' : 'FAIL'}] ${name} :: ${evidence}`);
  if (!cond) failures++;
}

const server = spawn('python3', ['-m', 'http.server', String(SRV_PORT), '--directory', DIST], {
  stdio: 'ignore',
});
const chrome = spawn(
  CHROME,
  [
    '--no-sandbox',
    '--disable-gpu',
    `--remote-debugging-port=${CDP_PORT}`,
    '--window-size=390,844',
    `--user-data-dir=${PROFILE}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function waitForJsonList() {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
      if (res.ok) return await res.json();
    } catch {}
    await sleep(200);
  }
  throw new Error('CDP endpoint never came up');
}

let ws;
let msgId = 0;
const pending = new Map();
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaljs(expression) {
  const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (res.exceptionDetails) throw new Error('page JS error: ' + JSON.stringify(res.exceptionDetails).slice(0, 400));
  return res.result.value;
}
const PROBE = `(() => {
  const dialogs = [...document.querySelectorAll('[role="dialog"]')];
  return {
    hash: location.hash,
    dialogs: dialogs.length,
    h2: dialogs.flatMap((d) => [...d.querySelectorAll('h2')].map((h) => h.textContent)),
    dialogText: dialogs.map((d) => d.textContent.slice(0, 300)),
    dispute: dialogs.some((d) => d.textContent.includes('Còn tranh cãi')),
    bodyHasSettings: document.body.innerText.includes('Cài đặt'),
    ready: !!document.querySelector('#root')?.children.length,
  };
})()`;
async function probe() {
  return evaljs(PROBE);
}
// Poll the probe until pred(state) is true (overlay content loads async after
// the dialog shell appears, so a single snapshot right after navigation is
// too early on first load).
async function waitForState(pred, label, timeoutMs = 6000) {
  const t0 = Date.now();
  let s = await probe();
  while (!pred(s)) {
    if (Date.now() - t0 > timeoutMs) throw new Error(`timeout waiting for ${label}; last state: ${JSON.stringify(s).slice(0, 300)}`);
    await sleep(250);
    s = await probe();
  }
  return s;
}
async function waitReady() {
  for (let i = 0; i < 25; i++) {
    const s = await probe().catch(() => null);
    if (s?.ready && s.hash !== undefined) {
      await sleep(600);
      return probe();
    }
    await sleep(200);
  }
  throw new Error('app never became ready');
}
async function navigate(url) {
  await send('Page.navigate', { url });
  return waitReady();
}

try {
  const targets = await waitForJsonList();
  const page = targets.find((t) => t.type === 'page');
  if (!page) throw new Error('no page target');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id).resolve(msg.result || {});
      pending.delete(msg.id);
    }
  };
  await send('Page.enable');
  await send('Runtime.enable');
  const base = `http://127.0.0.1:${SRV_PORT}/index.html`;

  // Case 1: fresh deep-link opens the right entry overlay
  let s = await navigate(`${base}#explore?entry=2-1`);
  s = await waitForState((x) => x.dialogs === 1 && x.h2.length > 0, 'entry 2-1 content');
  check(
    'Case 1 — fresh #explore?entry=2-1 opens overlay 2-1',
    s.dialogs === 1 && s.h2.some((t) => t.includes('Bỏ thuốc lá')),
    `dialogs=${s.dialogs} h2=${JSON.stringify(s.h2)}`,
  );

  // Case 2 (main): changing the hash while the app is open SWITCHES the overlay
  await evaljs(`location.hash = '#explore?entry=13-3'`);
  await sleep(900);
  s = await probe();
  check(
    'Case 2 — hash change 2-1 -> 13-3 SWITCHES overlay (not close)',
    s.dialogs === 1 && s.h2.some((t) => t.includes('Đột nhiên méo miệng')),
    `dialogs=${s.dialogs} hash=${s.hash} h2=${JSON.stringify(s.h2)}`,
  );

  // Case 3: click opens entry via pushState; Back closes overlay, hash returns
  s = await navigate(`${base}#explore`);
  const dismissed = await evaljs(`(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Vào trang Tra cứu'));
    if (b) { b.click(); return true; }
    return false;
  })()`);
  await sleep(900);
  const clicked = await evaljs(`(() => {
    const arts = [...document.querySelectorAll('article')];
    if (!arts.length) return null;
    arts[0].click();
    return arts[0].textContent.slice(0, 50);
  })()`);
  await sleep(900);
  s = await probe();
  check(
    'Case 3a — click card opens overlay via pushState',
    s.dialogs === 1 && /^#explore\?entry=/.test(s.hash),
    `welcomeDismissed=${dismissed} clicked=${JSON.stringify(clicked)} dialogs=${s.dialogs} hash=${s.hash}`,
  );
  await evaljs('history.back()');
  await sleep(900);
  s = await probe();
  check(
    'Case 3b — Back closes overlay, hash back to #explore',
    s.dialogs === 0 && s.hash === '#explore',
    `dialogs=${s.dialogs} hash=${s.hash}`,
  );

  // Case 4: doc deep-link, then settings tab
  // (a doc overlay renders section h2s, not a single title h2 — assert on dialog text)
  await evaljs(`location.hash = '#explore?doc=cuoi-co-dang-khong'`);
  s = await waitForState((x) => x.dialogs === 1 && x.dialogText.some((t) => t.includes('Cưới có đáng không')), 'doc overlay content');
  check(
    'Case 4a — #explore?doc=cuoi-co-dang-khong opens doc overlay',
    s.dialogs === 1 && s.dialogText.some((t) => t.includes('Cưới có đáng không')),
    `dialogs=${s.dialogs} h2=${JSON.stringify(s.h2)}`,
  );
  await evaljs(`location.hash = '#settings'`);
  await sleep(900);
  s = await probe();
  check(
    'Case 4b — #settings shows settings tab, no overlay',
    s.dialogs === 0 && s.hash === '#settings' && s.bodyHasSettings,
    `dialogs=${s.dialogs} hash=${s.hash} bodyHasSettings=${s.bodyHasSettings}`,
  );

  // Case 5: 30-16 shows the dispute badge
  await evaljs(`location.hash = '#explore?entry=30-16'`);
  await sleep(900);
  s = await probe();
  check(
    'Case 5 — entry 30-16 shows «Còn tranh cãi» badge',
    s.dialogs === 1 && s.dispute === true,
    `dialogs=${s.dialogs} dispute=${s.dispute} h2=${JSON.stringify(s.h2)}`,
  );
} catch (err) {
  console.error('[ERROR]', err.message);
  failures++;
} finally {
  try {
    ws?.close();
  } catch {}
  chrome.kill('SIGKILL');
  server.kill('SIGKILL');
  fs.rmSync(PROFILE, { recursive: true, force: true });
}
console.log(failures === 0 ? '\nSMOKE TEST: ALL 5 CASES PASSED' : `\nSMOKE TEST: FAILED (${failures} failures)`);
process.exit(failures === 0 ? 0 : 1);
