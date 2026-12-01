import React from 'react';
import { tokenizeCrossRefs } from '../../core/xref';
import { useAppState } from '../../hooks/useAppState';

interface RichTextProps {
  text: string;
  currentCh?: number | null;
  className?: string;
}

/**
 * Pure React AST inline renderer (Zero dangerouslySetInnerHTML).
 * Turns cross-references (phần X mục Y, mục Y, #doc/slug) into interactive buttons.
 */
export const RichText: React.FC<RichTextProps> = ({ text, currentCh = null, className }) => {
  const { validEntryIds, openEntry, openDoc, openChapterInExplore } = useAppState();
  const tokens = tokenizeCrossRefs(text, currentCh, validEntryIds);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'text') {
          return <React.Fragment key={idx}>{renderBoldInline(tok.text)}</React.Fragment>;
        }
        if (tok.type === 'entry') {
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openEntry(tok.entryId);
              }}
              className="mx-0.5 inline-flex items-baseline rounded px-1 py-0.5 font-medium underline decoration-dotted underline-offset-2 transition-opacity hover:opacity-80"
              style={{ color: 'var(--primary)', background: 'var(--bg-petrol-tint)' }}
            >
              {tok.text}
            </button>
          );
        }
        if (tok.type === 'doc') {
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openDoc(tok.slug);
              }}
              className="mx-0.5 inline-flex items-baseline rounded px-1 py-0.5 font-medium underline decoration-dotted underline-offset-2"
              style={{ color: 'var(--amber-text)', background: 'var(--bg-amber-soft)' }}
            >
              {tok.text}
            </button>
          );
        }
        if (tok.type === 'chapter') {
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openChapterInExplore(tok.ch);
              }}
              className="mx-0.5 inline-flex items-baseline font-medium underline decoration-dotted underline-offset-2"
              style={{ color: 'var(--primary)' }}
            >
              {tok.text}
            </button>
          );
        }
        return null;
      })}
    </span>
  );
};

function renderBoldInline(str: string): React.ReactNode {
  if (!str.includes('**')) return str;
  const parts = str.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**') ? (
      <strong key={i} className="font-semibold">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    )
  );
}
