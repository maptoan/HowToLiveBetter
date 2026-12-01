import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

// Minimal deterministic PNG encoder (RGBA, zero native dependencies)
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, pixels) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter none
    pixels.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  let t = lenSq === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function drawIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const bg = [15, 76, 92, 255]; // #0F4C5C Nordic Petrol
  const ring = [45, 212, 191, 95]; // #2DD4BF subtle inner ring
  const amber = [251, 191, 36, 255]; // #FBBF24 Warm Amber checkmark

  const r = size * 0.22;
  const stroke = size * 0.095;
  const p1 = [size * 0.28, size * 0.52];
  const p2 = [size * 0.44, size * 0.68];
  const p3 = [size * 0.74, size * 0.34];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      // Rounded square mask
      const cx = Math.max(r, Math.min(size - 1 - r, x));
      const cy = Math.max(r, Math.min(size - 1 - r, y));
      const cornerDist = Math.hypot(x - cx, y - cy);
      if (cornerDist > r + 0.5) {
        buf[idx + 3] = 0;
        continue;
      }

      let col = bg;
      const edge = Math.min(x, y, size - 1 - x, size - 1 - y);
      if (edge >= size * 0.08 && edge <= size * 0.11) {
        col = [
          Math.round((bg[0] * (255 - ring[3]) + ring[0] * ring[3]) / 255),
          Math.round((bg[1] * (255 - ring[3]) + ring[1] * ring[3]) / 255),
          Math.round((bg[2] * (255 - ring[3]) + ring[2] * ring[3]) / 255),
          255,
        ];
      }

      const d1 = distToSegment(x, y, p1[0], p1[1], p2[0], p2[1]);
      const d2 = distToSegment(x, y, p2[0], p2[1], p3[0], p3[1]);
      if (Math.min(d1, d2) <= stroke / 2) {
        col = amber;
      }

      buf[idx] = col[0];
      buf[idx + 1] = col[1];
      buf[idx + 2] = col[2];
      buf[idx + 3] = col[3];
    }
  }
  return encodePng(size, size, buf);
}

function drawOgImage(w = 1200, h = 630) {
  const buf = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const t = y / h;
    const r = Math.round(12 + t * 8);
    const g = Math.round(20 + t * 56);
    const b = Math.round(24 + t * 68);
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = 255;

      // Subtle Nordic amber accent bar on the left
      if (x >= 72 && x <= 88 && y >= 140 && y <= 490) {
        buf[idx] = 251;
        buf[idx + 1] = 191;
        buf[idx + 2] = 36;
      }
      // Subtle cyan-teal badge circle on right
      const d = Math.hypot(x - 960, y - 315);
      if (d <= 125 && d >= 112) {
        buf[idx] = 45;
        buf[idx + 1] = 212;
        buf[idx + 2] = 191;
      }
      const d1 = distToSegment(x, y, 905, 320, 945, 360);
      const d2 = distToSegment(x, y, 945, 360, 1020, 275);
      if (Math.min(d1, d2) <= 13) {
        buf[idx] = 251;
        buf[idx + 1] = 191;
        buf[idx + 2] = 36;
      }
    }
  }
  return encodePng(w, h, buf);
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.writeFileSync(path.join(PUBLIC_DIR, 'pwa-192.png'), drawIcon(192));
fs.writeFileSync(path.join(PUBLIC_DIR, 'pwa-512.png'), drawIcon(512));
fs.writeFileSync(path.join(PUBLIC_DIR, 'apple-touch-icon.png'), drawIcon(180));
fs.writeFileSync(path.join(PUBLIC_DIR, 'og-vi.png'), drawOgImage(1200, 630));
console.log('[generate-assets] Generated pwa-192.png, pwa-512.png, apple-touch-icon.png, og-vi.png');
