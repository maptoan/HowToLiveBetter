export function normalizeVi(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

export function normalizeAccented(text: string): string {
  return text.normalize('NFC').toLowerCase();
}

export function sanitizeUrl(raw: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function stripMarkdownInline(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\\([*_])/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

export function splitLongParagraph(text: string, maxChars = 420): string[] {
  const clean = text.trim();
  if (clean.length <= maxChars) return [clean];
  const sentences = clean.split(/(?<=[.!?。])\s+(?=[A-ZÀ-Ỹ0-9«"“])/);
  if (sentences.length <= 2) return [clean];
  const paragraphs: string[] = [];
  let buf = '';
  let count = 0;
  for (const s of sentences) {
    buf = buf ? `${buf} ${s}` : s;
    count++;
    if (count >= 3 || buf.length >= maxChars) {
      paragraphs.push(buf);
      buf = '';
      count = 0;
    }
  }
  if (buf) paragraphs.push(buf);
  return paragraphs;
}
