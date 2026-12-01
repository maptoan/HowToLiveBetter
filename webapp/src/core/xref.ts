import type { GlossaryItem } from './types';

export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'entry'; text: string; entryId: string }
  | { type: 'chapter'; text: string; ch: number }
  | { type: 'doc'; text: string; slug: string }
  | { type: 'glossary'; text: string; item: GlossaryItem };

const XREF_COMBINED_RE = new RegExp(
  [
    // Markdown doc link rewritten by build-corpus: [label](#doc/slug)
    String.raw`\[([^\]]+)\]\(#doc\/([a-z0-9-]+)(?:\?[^)]*)?\)`,
    // phần X, mục Y  |  chương X, mục Y
    String.raw`(?:phần|chương)\s+(\d{1,2})\s*,?\s*mục\s+(\d{1,3})\b`,
    // mục Y phần X  |  mục Y của phần X
    String.raw`mục\s+(\d{1,3})\s*,?\s+(?:của\s+)?(?:phần|chương)\s+(\d{1,2})\b`,
    // mục Y (same chapter)
    String.raw`mục\s+(\d{1,3})\b`,
    // phần X standalone (avoid matching when immediately followed by mục)
    String.raw`(?:phần|chương)\s+(\d{1,2})\b(?!\s*,?\s*mục)`,
  ].join('|'),
  'gi'
);

export function tokenizeCrossRefs(
  text: string,
  currentCh: number | null,
  validIds: Set<string>
): InlineToken[] {
  const tokens: InlineToken[] = [];
  let lastIdx = 0;
  XREF_COMBINED_RE.lastIndex = 0;

  let m: RegExpExecArray | null;
  while ((m = XREF_COMBINED_RE.exec(text)) !== null) {
    if (m.index > lastIdx) {
      tokens.push({ type: 'text', text: text.slice(lastIdx, m.index) });
    }
    const [full, docLabel, docSlug, c1, e1, e2, c2, e3, cOnly] = m;
    if (docSlug) {
      tokens.push({ type: 'doc', text: docLabel, slug: docSlug });
    } else if (c1 && e1) {
      const id = `${+c1}-${+e1}`;
      tokens.push(validIds.has(id) ? { type: 'entry', text: full, entryId: id } : { type: 'text', text: full });
    } else if (e2 && c2) {
      const id = `${+c2}-${+e2}`;
      tokens.push(validIds.has(id) ? { type: 'entry', text: full, entryId: id } : { type: 'text', text: full });
    } else if (e3 && currentCh) {
      const id = `${currentCh}-${+e3}`;
      tokens.push(validIds.has(id) ? { type: 'entry', text: full, entryId: id } : { type: 'text', text: full });
    } else if (cOnly) {
      const ch = +cOnly;
      tokens.push(ch >= 1 && ch <= 34 ? { type: 'chapter', text: full, ch } : { type: 'text', text: full });
    } else {
      tokens.push({ type: 'text', text: full });
    }
    lastIdx = m.index + full.length;
  }

  if (lastIdx < text.length) {
    tokens.push({ type: 'text', text: text.slice(lastIdx) });
  }
  return tokens;
}

const SHORT_CASE_SENSITIVE_TERMS = new Set([
  'HR', 'RR', 'OR', 'IRR', 'RaR', 'SMR', 'RCT', 'MET', 'GRADE', 'BMI', 'LDL', 'eGFR',
  'HBsAg', 'HPV', 'LDCT', 'PM2.5', 'NOVA', 'LPR', 'AED', 'CPR', 'GPL', 'KTC 95%', '95% CI', 'ACM',
]);

export function findGlossaryMatchesInText(text: string, glossary: GlossaryItem[]): GlossaryItem[] {
  const hits: GlossaryItem[] = [];
  const seen = new Set<string>();
  const lower = text.toLowerCase();
  for (const item of glossary) {
    if (seen.has(item.term)) continue;
    for (const alias of item.aliases) {
      if (alias.length < 2) continue;
      if (SHORT_CASE_SENSITIVE_TERMS.has(alias)) {
        const re = new RegExp(`(?<![A-Za-z0-9])${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9])`);
        if (re.test(text)) {
          seen.add(item.term);
          hits.push(item);
          break;
        }
      } else if (alias.length >= 4 && lower.includes(alias.toLowerCase())) {
        seen.add(item.term);
        hits.push(item);
        break;
      }
    }
  }
  return hits;
}
