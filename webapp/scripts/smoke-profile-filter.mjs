// CDP smoke test for the who-key rename (cleanup A2): profile filtering must
// behave identically with the new Vietnamese keys, live in the app.
// Expected hidden counts are computed at runtime from <DIST>/data/chapters
// (at the 01/12/2026 sync they were A=72, B=94, C=55).
// Usage: node smoke-profile-filter.mjs [published-dir]  (exit 0 = all cases pass)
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
const SRV_PORT = Number(process.env.SMOKE_SRV_PORT || 8933);
const CDP_PORT = Number(process.env.SMOKE_CDP_PORT || 9223);
const PROFILE = `/tmp/smoke-profile-filter-${process.pid}`;


// Expected hidden counts are computed from the published corpus itself
// (who = OR of AND groups; hidden = who non-empty and no group fully active),
// so the gate stays data-driven as the book changes.
function expectedHidden(activeTags) {
  const active = new Set(activeTags);
  const chDir = path.join(DIST, 'data', 'chapters');
  let hidden = 0;
  let total = 0;
  for (const f of fs.readdirSync(chDir).filter((x) => x.endsWith('.json'))) {
    const ch = JSON.parse(fs.readFileSync(path.join(chDir, f), 'utf8'));
    for (const e of Object.values(ch.entries)) {
      total++;
      const who = e.who || [];
      if (who.length && !who.some((g) => g.every((t) => active.has(t)))) hidden++;
    }
  }
  return { hidden, total };
}
const EXP_A = expectedHidden(['tu-35', 'tu-60', 'phu-nu', 'nguoi-cao-tuoi']);
const EXP_B = expectedHidden(['phu-nu']);
const EXP_C = expectedHidden(['mang-thai']);
console.log(`[INFO] expected from corpus: A=${EXP_A.hidden} B=${EXP_B.hidden} C=${EXP_C.hidden} (total ${EXP_A.total})`);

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

const SET_AGE = (v) => `(() => {
  const d = document.querySelector('[role="dialog"]');
  if (!d) return 'no-dialog';
  const inp = d.querySelector('input[type="number"]');
  if (!inp) return 'no-age-input';
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(inp, ${JSON.stringify(v)});
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  return inp.value;
})()`;
const CLICK_IN_DIALOG = (label) => `(() => {
  const d = document.querySelector('[role="dialog"]');
  if (!d) return 'no-dialog';
  const b = [...d.querySelectorAll('button')].find((x) => x.textContent.trim() === ${JSON.stringify(label)});
  if (!b) return 'no-button:' + ${JSON.stringify(label)};
  b.click();
  return 'clicked:' + ${JSON.stringify(label)} + ' pressed=' + b.getAttribute('aria-pressed');
})()`;
const DIALOG_TEXT = `(() => {
  const d = document.querySelector('[role="dialog"]');
  return d ? d.textContent : '';
})()`;
const HIDDEN_COUNT = `(() => {
  const m = document.body.innerText.match(/Đang ẩn (\\d+) mục/);
  return m ? Number(m[1]) : null;
})()`;
const ENSURE_FILTER_ON = `(() => {
  if (document.body.innerText.includes('Đang ẩn')) return 'already-on';
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Hợp hồ sơ tôi');
  if (!b) return 'no-chip';
  b.scrollIntoView({ block: 'center' });
  b.click();
  return 'clicked-chip';
})()`;

async function waitFor(pred, label, timeoutMs = 8000) {
  const t0 = Date.now();
  while (true) {
    const v = await pred().catch(() => null);
    if (v) return v;
    if (Date.now() - t0 > timeoutMs) throw new Error(`timeout waiting for ${label}`);
    await sleep(250);
  }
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

  // Load explore and dismiss the welcome screen if it shows.
  await send('Page.navigate', { url: `${base}#explore` });
  await sleep(1500);
  await evaljs(`(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Vào trang Tra cứu'));
    if (b) b.click();
    return !!b;
  })()`);
  await sleep(900);

  async function openProfileSheet() {
    await evaljs(`location.hash = '#explore?sheet=profile'`);
    await waitFor(async () => (await evaljs(DIALOG_TEXT)).includes('Tuổi của bạn'), 'profile sheet');
  }
  async function closeProfileSheet() {
    await evaljs(`location.hash = '#explore'`);
    await sleep(700);
  }
  // Set one profile (age string '' clears it; sex 'f'/'m'/null; chips by label to toggle on/off).
  async function setProfile({ age, sex, chipsOn = [], chipsOff = [] }) {
    await openProfileSheet();
    if (age !== undefined) await evaljs(SET_AGE(age));
    if (sex === 'f') await evaljs(CLICK_IN_DIALOG('Nữ'));
    else if (sex === 'm') await evaljs(CLICK_IN_DIALOG('Nam'));
    else if (sex === null) await evaljs(CLICK_IN_DIALOG('Bỏ qua'));
    for (const c of chipsOn) await evaljs(CLICK_IN_DIALOG(c));
    for (const c of chipsOff) await evaljs(CLICK_IN_DIALOG(c));
    await sleep(500);
    return evaljs(DIALOG_TEXT);
  }
  async function hiddenCount() {
    await evaljs(ENSURE_FILTER_ON);
    await sleep(900);
    return evaljs(HIDDEN_COUNT);
  }

  // Case A: age 60, female, elderCare
  let t = await setProfile({ age: '60', sex: 'f', chipsOn: ['Chăm người lớn tuổi'] });
  check(
    'Case A — preview shows all 4 derived Vietnamese labels',
    ['Từ 35 tuổi trở lên', 'Từ 60 tuổi trở lên', 'Phụ nữ', 'Chăm người lớn tuổi'].every((x) => t.includes(x)),
    t.slice(t.indexOf('Nhóm đang kích hoạt'), t.indexOf('Nhóm đang kích hoạt') + 160),
  );
  await closeProfileSheet();
  let n = await hiddenCount();
  check(`Case A — hidden count matches corpus (${EXP_A.hidden})`, n === EXP_A.hidden, `hidden=${n} expected=${EXP_A.hidden}`);

  // Case B: age 30, female (elderCare off)
  t = await setProfile({ age: '30', chipsOff: ['Chăm người lớn tuổi'] });
  await closeProfileSheet();
  n = await hiddenCount();
  check(`Case B — hidden count matches corpus (${EXP_B.hidden})`, n === EXP_B.hidden, `hidden=${n} expected=${EXP_B.hidden}`);

  // Case C: pregnant only (age cleared, sex skipped)
  t = await setProfile({ age: '', sex: null, chipsOn: ['Mang thai / chuẩn bị / sau sinh < 1 năm'] });
  check(
    'Case C — preview shows only the pregnancy label',
    t.includes('Mang thai / sau sinh') && !t.includes('Từ 35 tuổi') && !t.includes('Phụ nữ'),
    t.slice(t.indexOf('Nhóm đang kích hoạt'), t.indexOf('Nhóm đang kích hoạt') + 120),
  );
  await closeProfileSheet();
  n = await hiddenCount();
  check(`Case C — hidden count matches corpus (${EXP_C.hidden})`, n === EXP_C.hidden, `hidden=${n} expected=${EXP_C.hidden}`);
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
console.log(failures === 0 ? '\nPROFILE SMOKE: ALL CASES PASSED' : `\nPROFILE SMOKE: FAILED (${failures} failures)`);
process.exit(failures === 0 ? 0 : 1);
