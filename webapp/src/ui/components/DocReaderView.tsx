import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, List, Table as TableIcon, LayoutList, Type, X } from 'lucide-react';
import { loadDocFull } from '../../core/corpus';
import { sanitizeUrl } from '../../core/sanitize';
import type { DocFull, FontScale } from '../../core/types';
import { useAppState } from '../../hooks/useAppState';

/**
 * Hybrid Responsive Markdown Table:
 * Defaults to Stacked Cards on mobile (< 640px) with 1-tap toggle to Horizontal Sticky-Column-1 Table.
 */
const ResponsiveMarkdownTable: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [cardMode, setCardMode] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  // Extract headers and body rows cleanly from React children
  const parsed = useMemo(() => {
    const headers: React.ReactNode[] = [];
    const rows: React.ReactNode[][] = [];
    React.Children.forEach(children, (section) => {
      if (!React.isValidElement<{ children?: React.ReactNode }>(section)) return;
      if (section.type === 'thead') {
        React.Children.forEach(section.props.children, (tr) => {
          if (!React.isValidElement<{ children?: React.ReactNode }>(tr)) return;
          React.Children.forEach(tr.props.children, (th) => {
            if (React.isValidElement<{ children?: React.ReactNode }>(th)) {
              headers.push(th.props.children);
            }
          });
        });
      } else if (section.type === 'tbody') {
        React.Children.forEach(section.props.children, (tr) => {
          if (!React.isValidElement<{ children?: React.ReactNode }>(tr)) return;
          const cells: React.ReactNode[] = [];
          React.Children.forEach(tr.props.children, (td) => {
            if (React.isValidElement<{ children?: React.ReactNode }>(td)) {
              cells.push(td.props.children);
            }
          });
          if (cells.length) rows.push(cells);
        });
      }
    });
    return { headers, rows };
  }, [children]);

  return (
    <div className="my-4 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
          Bảng đối chiếu ({parsed.rows.length} dòng · {parsed.headers.length} cột)
        </span>
        <div
          className="inline-flex overflow-hidden rounded-lg border text-[11px] font-semibold"
          style={{ borderColor: 'var(--border-control)' }}
        >
          <button
            type="button"
            onClick={() => setCardMode(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1"
            style={{
              background: cardMode ? 'var(--primary)' : 'var(--bg-surface)',
              color: cardMode ? 'var(--on-primary)' : 'var(--text-secondary)',
            }}
          >
            <LayoutList className="h-3 w-3" />
            Dạng thẻ
          </button>
          <button
            type="button"
            onClick={() => setCardMode(false)}
            className="inline-flex items-center gap-1 px-2.5 py-1"
            style={{
              background: !cardMode ? 'var(--primary)' : 'var(--bg-surface)',
              color: !cardMode ? 'var(--on-primary)' : 'var(--text-secondary)',
            }}
          >
            <TableIcon className="h-3 w-3" />
            Dạng bảng
          </button>
        </div>
      </div>

      {cardMode && parsed.headers.length > 0 ? (
        <div className="space-y-2.5">
          {parsed.rows.map((row, ri) => (
            <div
              key={ri}
              className="rounded-xl border p-3 text-xs leading-relaxed"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
            >
              {row.map((cell, ci) => (
                <div
                  key={ci}
                  className={ci === 0 ? 'mb-1.5 text-sm font-bold' : 'mt-1.5 border-t pt-1.5'}
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {ci > 0 && parsed.headers[ci] && (
                    <div className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {parsed.headers[ci]}
                    </div>
                  )}
                  <div style={{ color: 'var(--text-primary)' }}>{cell}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="relative">
          <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr style={{ background: 'var(--bg-subtle)' }}>
                  {parsed.headers.map((h, hi) => (
                    <th
                      key={hi}
                      className={`border-b px-3 py-2.5 font-semibold ${hi === 0 ? 'sticky left-0 z-10 min-w-[125px]' : 'min-w-[140px]'}`}
                      style={{
                        borderColor: 'var(--border-subtle)',
                        background: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsed.rows.map((row, ri) => (
                  <tr key={ri} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={`px-3 py-2.5 align-top leading-relaxed ${ci === 0 ? 'sticky left-0 z-10 font-semibold' : ''}`}
                        style={{
                          background: ci === 0 ? 'var(--bg-surface)' : 'transparent',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-1 text-right text-[11px] sm:hidden" style={{ color: 'var(--text-muted)' }}>
            ← Vuốt ngang để xem đủ cột →
          </div>
        </div>
      )}
    </div>
  );
};

export const DocReaderView: React.FC<{ slug: string; onClose: () => void }> = ({ slug, onClose }) => {
  const { prefs, updatePrefs, openDoc } = useAppState();
  const [doc, setDoc] = useState<DocFull | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showToc, setShowToc] = useState(false);
  const [showFontMenu, setShowFontMenu] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadDocFull(slug)
      .then((res) => {
        if (!cancelled) setDoc(res);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0);
  };

  const scrollToHeading = (id: string) => {
    setShowToc(false);
    const el = scrollRef.current?.querySelector(`[data-hid="${id}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  let headingCounter = 0;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-hidden"
      style={{ background: 'var(--bg-canvas)' }}
      role="dialog"
      aria-modal="true"
      aria-label={doc?.title || 'Đọc bài chuyên sâu'}
    >
      {/* Reader Header */}
      <header
        className="safe-top relative shrink-0 border-b"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex min-h-[52px] items-center justify-between gap-2 px-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-sm font-semibold"
            style={{ color: 'var(--primary)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowFontMenu((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Chỉnh cỡ chữ"
              title="Chỉnh cỡ chữ"
            >
              <Type className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full"
              style={{ color: 'var(--text-secondary)' }}
              aria-label="Đóng trình đọc"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Reading Progress Bar 3px */}
        <div className="h-[3px] w-full" style={{ background: 'var(--bg-subtle)' }}>
          <div
            className="h-full transition-[width] duration-150"
            style={{ width: `${progress}%`, background: 'var(--primary)' }}
          />
        </div>

        {/* Quick Aa Popover */}
        {showFontMenu && (
          <div
            className="absolute right-4 top-14 z-30 flex items-center gap-1 rounded-xl border p-1.5 shadow-lg"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {(
              [
                { v: 'sm' as FontScale, label: 'Nhỏ' },
                { v: 'md' as FontScale, label: 'Vừa' },
                { v: 'lg' as FontScale, label: 'Lớn' },
              ]
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => {
                  updatePrefs({ fontScale: opt.v });
                  setShowFontMenu(false);
                }}
                className="min-h-[36px] rounded-lg px-3 text-xs font-semibold"
                style={{
                  background: prefs.fontScale === opt.v ? 'var(--primary)' : 'transparent',
                  color: prefs.fontScale === opt.v ? 'var(--on-primary)' : 'var(--text-primary)',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Reader Body + Optional Desktop Sticky TOC */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div ref={scrollRef} onScroll={handleScroll} className="scroll-region flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          {loading || !doc ? (
            <div className="py-20 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              Đang mở bài chuyên sâu…
            </div>
          ) : (
            <article className="prose-nordic mx-auto max-w-[68ch] pb-24">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>~{doc.readMinutes} phút đọc</span>
                {doc.chinaOnly && (
                  <span
                    className="rounded-full px-2.5 py-0.5 font-semibold"
                    style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
                  >
                    Có số liệu/quy định tại Trung Quốc
                  </span>
                )}
              </div>
              <h1 className="mb-5 text-2xl font-bold leading-tight">{doc.title}</h1>

              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h2: ({ children }) => {
                    const hid = doc.toc[headingCounter++]?.id || `h2-${headingCounter}`;
                    return <h2 data-hid={hid}>{children}</h2>;
                  },
                  h3: ({ children }) => {
                    const hid = doc.toc[headingCounter++]?.id || `h3-${headingCounter}`;
                    return <h3 data-hid={hid}>{children}</h3>;
                  },
                  table: ({ children }) => <ResponsiveMarkdownTable>{children}</ResponsiveMarkdownTable>,
                  a: ({ href, children }) => {
                    if (href?.startsWith('#doc/')) {
                      const targetSlug = href.slice(5).split('?')[0];
                      return (
                        <button
                          type="button"
                          onClick={() => openDoc(targetSlug)}
                          className="font-medium underline"
                          style={{ color: 'var(--primary)' }}
                        >
                          {children}
                        </button>
                      );
                    }
                    const safe = sanitizeUrl(href || '');
                    if (!safe) return <span>{children}</span>;
                    return (
                      <a href={safe} target="_blank" rel="noopener noreferrer nofollow">
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {doc.content}
              </ReactMarkdown>
            </article>
          )}
        </div>

        {/* Desktop Sticky TOC (>= 1280px) */}
        {doc && doc.toc.length > 0 && (
          <aside
            className="hidden w-64 shrink-0 overflow-y-auto border-l p-4 xl:block"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Mục lục bài viết
            </div>
            <nav className="space-y-1">
              {doc.toc.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => scrollToHeading(t.id)}
                  className={`block w-full rounded-lg py-1.5 text-left text-xs leading-snug transition-colors hover:opacity-80 ${
                    t.level === 3 ? 'pl-4' : 'pl-2 font-semibold'
                  }`}
                  style={{ color: t.level === 3 ? 'var(--text-muted)' : 'var(--text-primary)' }}
                >
                  {t.text}
                </button>
              ))}
            </nav>
          </aside>
        )}
      </div>

      {/* Mobile Floating TOC Pill */}
      {doc && doc.toc.length > 0 && (
        <button
          type="button"
          onClick={() => setShowToc(true)}
          className="fixed bottom-6 right-4 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-bold shadow-lg xl:hidden"
          style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
        >
          <List className="h-4 w-4" />
          Mục lục
        </button>
      )}

      {/* Mobile TOC Bottom Sheet */}
      {showToc && doc && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50"
          onClick={() => setShowToc(false)}
        >
          <div
            className="safe-bottom max-h-[75dvh] w-full overflow-y-auto rounded-t-2xl border-t p-4"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold">Mục lục bài viết</span>
              <button
                type="button"
                onClick={() => setShowToc(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1">
              {doc.toc.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => scrollToHeading(t.id)}
                  className={`block min-h-[40px] w-full rounded-lg px-2 py-2 text-left text-sm ${
                    t.level === 3 ? 'pl-6' : 'font-semibold'
                  }`}
                  style={{ color: t.level === 3 ? 'var(--text-secondary)' : 'var(--text-primary)' }}
                >
                  {t.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
