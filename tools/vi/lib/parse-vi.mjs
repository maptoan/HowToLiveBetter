// Shared CRLF-safe parser and text masking helpers for Vietnamese corpus QA tools.
import { readFileSync } from 'node:fs';

export const VI_FIELDS = [
  { key: 'cost', label: 'Chi phí', zh: '成本' },
  { key: 'easy', label: 'Nói dễ hiểu', zh: '说人话' },
  { key: 'benefit', label: 'Lợi ích', zh: '收益' },
  { key: 'grade', label: 'Mức chứng cứ', zh: '证据等级' },
  { key: 'srcRaw', label: 'Nguồn', zh: '来源' },
  { key: 'note', label: 'Ghi chú', zh: '备注' },
];

export const VI_LABEL_TO_KEY = Object.fromEntries(VI_FIELDS.map(f => [f.label, f.key]));
export const ZH_LABEL_TO_KEY = Object.fromEntries(VI_FIELDS.map(f => [f.zh, f.key]));

export function normalizeNewlines(text) {
  return String(text ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

export function detectLineEnding(text) {
  return text.includes('\r\n') ? '\r\n' : '\n';
}

export function parseCostTag(rawLine) {
  const m = rawLine.match(/<!--\s*nhan-chi-phi:\s*([^>]+?)\s*-->/i);
  if (!m) return null;
  const tag = {};
  const kvRe = /([a-z-]+)=(.+?)(?=\s+[a-z-]+=|$)/gi;
  let kvm;
  while ((kvm = kvRe.exec(m[1].trim())) !== null) {
    tag[kvm[1].trim()] = kvm[2].trim();
  }
  return tag;
}

export function parseChapterText(rawText, { lang = 'vi', chNo = null, file = '' } = {}) {
  const eol = detectLineEnding(rawText);
  const text = normalizeNewlines(rawText);
  const lines = text.split('\n');
  const labelMap = lang === 'zh' ? ZH_LABEL_TO_KEY : VI_LABEL_TO_KEY;

  let title = '';
  let titleLine = -1;
  const entryStarts = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (titleLine < 0) {
      const hm = line.match(/^#\s+(\d+)\.\s*(.+)$/);
      if (hm) {
        if (chNo == null) chNo = Number(hm[1]);
        title = hm[2].trim();
        titleLine = i + 1;
      }
    }
    if (/^###\s+\d+\./.test(line)) {
      entryStarts.push(i);
    }
  }

  const introEnd = entryStarts.length ? entryStarts[0] : lines.length;
  const intro = lines.slice(0, introEnd).join('\n');

  const entries = [];
  for (let idx = 0; idx < entryStarts.length; idx++) {
    const startIdx = entryStarts[idx];
    const endIdx = idx + 1 < entryStarts.length ? entryStarts[idx + 1] : lines.length;
    const blockLines = lines.slice(startIdx, endIdx);
    const head = blockLines[0];
    const hm = head.match(/^###\s+(\d+)\.\s*(.*)$/);
    const no = hm ? Number(hm[1]) : null;
    const entryTitle = hm ? hm[2].trim() : head.replace(/^###\s*/, '').trim();
    const id = chNo != null && no != null ? `${chNo}-${no}` : String(no ?? idx + 1);

    let costTagRaw = '';
    let costTagLine = -1;
    let costTag = null;
    const fields = { cost: '', easy: '', benefit: '', grade: '', srcRaw: '', note: '' };
    const fieldLines = {};
    let curKey = null;

    for (let j = 1; j < blockLines.length; j++) {
      const l = blockLines[j];
      const absLine = startIdx + j + 1;
      if (!costTagRaw && /^<!--\s*(?:nhan-chi-phi|成本标签)/i.test(l.trim())) {
        costTagRaw = l;
        costTagLine = absLine;
        costTag = parseCostTag(l);
        continue;
      }
      const fm = l.match(/^- ([^：:]+)[：:]\s*(.*)$/);
      if (fm) {
        const key = labelMap[fm[1].trim()];
        if (key) {
          curKey = key;
          fields[key] = fm[2];
          fieldLines[key] = absLine;
        } else {
          curKey = null;
        }
        continue;
      }
      if (curKey && l.trim() !== '') {
        fields[curKey] += '\n' + l;
      }
    }

    const lawScope = costTag?.['phap-ly'] ?? null;
    const lawDate = costTag?.['moc-pl'] ?? null;

    entries.push({
      id,
      ch: chNo,
      no,
      title: entryTitle,
      lineStart: startIdx + 1,
      lineEnd: endIdx,
      costTagRaw,
      costTagLine,
      costTag,
      lawScope,
      lawDate,
      fields,
      fieldLines,
      raw: blockLines.join('\n'),
    });
  }

  return { ch: chNo, file, title, titleLine, eol, intro, entries };
}

export function parseChapterFile(filePath, opts = {}) {
  const raw = readFileSync(filePath, 'utf8');
  return parseChapterText(raw, { ...opts, file: opts.file || filePath });
}

export function parseDocText(rawText, file = '') {
  const eol = detectLineEnding(rawText);
  const text = normalizeNewlines(rawText);
  const lines = text.split('\n');
  let title = '';
  let scopeMeta = null;
  for (let i = 0; i < Math.min(lines.length, 15); i++) {
    if (!title && /^#\s+/.test(lines[i])) title = lines[i].replace(/^#\s+/, '').trim();
    const sm = lines[i].match(/<!--\s*pham-vi:\s*([^>]+?)\s*-->/i);
    if (sm) {
      scopeMeta = {};
      for (const pair of sm[1].trim().split(/\s+/)) {
        const eq = pair.indexOf('=');
        if (eq > 0) scopeMeta[pair.slice(0, eq).trim()] = pair.slice(eq + 1).trim();
      }
    }
  }
  return { file, title, eol, text, lines, scopeMeta };
}

export function parseDocFile(filePath) {
  return parseDocText(readFileSync(filePath, 'utf8'), filePath);
}

// Mask URLs, DOIs, GB/T standards, Markdown links and inline code before running regex scans.
export function maskProtectedSpans(text) {
  let out = String(text ?? '');
  const masks = [
    /https?:\/\/[^\s<>）)」】)]+/g,
    /`[^`]+`/g,
    /\[[^\]]+\]\([^)]+\)/g,
    /\b10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g,
    /\bGB(?:\/T)?\s*\d+(?:\.\d+)?-\d{4}\b/gi,
  ];
  for (const re of masks) {
    out = out.replace(re, m => ' '.repeat(m.length));
  }
  return out;
}
