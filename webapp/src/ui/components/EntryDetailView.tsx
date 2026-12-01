import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { loadFullEntry } from '../../core/corpus';
import { platform } from '../../core/platform';
import { formatWhoLabel } from '../../core/profile';
import { sanitizeUrl, splitLongParagraph } from '../../core/sanitize';
import {
  LEVEL_LABELS,
  MONEY_LABELS,
  TIME_LABELS,
  WILL_LABELS,
  type FullEntry,
  type GlossaryItem,
} from '../../core/types';
import { findGlossaryMatchesInText } from '../../core/xref';
import { useAppState } from '../../hooks/useAppState';
import { DisputeBadge, EvidenceBadge, LensBadge, RatioBadge, ScopeBadge } from './Badges';
import { RichText } from './RichText';

interface EntryDetailViewProps {
  entryId: string;
  isOverlay?: boolean;
  canGoBackInStack?: boolean;
  onBack?: () => void;
  onClose?: () => void;
}

/**
 * Tier-2 & Tier-3 Progressive Disclosure Detail View.
 * Works both inside mobile EntryDetailSheet (92dvh) and Desktop Split View right panel.
 */
export const EntryDetailView: React.FC<EntryDetailViewProps> = ({
  entryId,
  isOverlay = false,
  canGoBackInStack = false,
  onBack,
  onClose,
}) => {
  const {
    corpus,
    glossary,
    entryMap,
    checklist,
    setChecklistStatus,
    askAiAboutEntry,
    showToast,
  } = useAppState();

  const [entry, setEntry] = useState<FullEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTerm, setActiveTerm] = useState<GlossaryItem | null>(null);
  const [openQuotes, setOpenQuotes] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveTerm(null);
    setOpenQuotes({});
    loadFullEntry(entryId)
      .then((res) => {
        if (cancelled) return;
        if (!res) setError('Không tìm thấy nội dung mục này.');
        else setEntry(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Lỗi tải chi tiết mục.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [entryId]);

  const chapterTitle = useMemo(() => {
    if (!entry || !corpus) return '';
    return corpus.chapters.find((c) => c.ch === entry.ch)?.title || '';
  }, [entry, corpus]);

  const glossaryHits = useMemo(() => {
    if (!entry) return [];
    return findGlossaryMatchesInText(`${entry.easy} ${entry.benefit} ${entry.note}`, glossary);
  }, [entry, glossary]);

  const clItem = checklist[entryId];
  const indexEntry = entryMap.get(entryId);

  const handleCopy = async () => {
    if (!entry) return;
    const text = [
      `Phần ${entry.ch}, Mục ${entry.n}: ${entry.title}`,
      `- Mức chứng cứ: ${entry.grade} | ${LEVEL_LABELS[entry.costTags.level]}`,
      `- Chi phí: ${entry.cost}`,
      `- Nói dễ hiểu: ${entry.easy}`,
      entry.chinaOnly ? `- Lưu ý: Chỉ áp dụng ở Trung Quốc (tham khảo nguyên lý)` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const ok = await platform.copyText(text);
    showToast(ok ? 'Đã sao chép tóm tắt mục.' : 'Không thể sao chép tự động.');
  };

  const handleToggleChecklist = () => {
    if (!clItem) {
      setChecklistStatus(entryId, 'todo');
      showToast('Đã thêm vào Checklist cá nhân.');
    } else if (clItem.status !== 'done') {
      setChecklistStatus(entryId, 'done');
      showToast('Đã đánh dấu Hoàn thành.');
    } else {
      setChecklistStatus(entryId, 'todo');
      showToast('Đã chuyển lại sang Cần làm.');
    }
  };

  if (loading) {
    return (
      <div className="flex h-full min-h-[240px] items-center justify-center p-6 text-sm" style={{ color: 'var(--text-muted)' }}>
        Đang tải nội dung mục {entryId}…
      </div>
    );
  }

  if (error || !entry) {
    return (
      <div className="p-6 text-center text-sm" style={{ color: 'var(--crimson-text)' }}>
        {error || 'Không tìm thấy mục.'}
      </div>
    );
  }

  const benefitParagraphs = splitLongParagraph(entry.benefit, 420);
  const noteParagraphs = splitLongParagraph(entry.note, 420);
  const whoStr = formatWhoLabel(entry.who);

  return (
    <div className="flex h-full flex-col overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
      {/* Sticky Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex min-w-0 items-center gap-2">
          {canGoBackInStack && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
              style={{ background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
              aria-label="Quay lại mục trước"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div className="min-w-0">
            <div className="font-mono text-xs font-bold" style={{ color: 'var(--primary)' }}>
              Phần {entry.ch} · Mục {entry.n}
            </div>
            {chapterTitle && (
              <div className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                {chapterTitle}
              </div>
            )}
          </div>
        </div>
        {isOverlay && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Đóng chi tiết mục"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Scrollable Body */}
      <div className="scroll-region flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {/* Scope Strip for VN-localized & CN-referenced entries */}
        {entry.scope !== 'universal' && (
          <div
            className="flex items-start gap-2 rounded-xl border-l-4 px-3 py-2.5 text-xs leading-relaxed"
            style={
              entry.scope === 'vn_law' || entry.scope === 'universal_vn_law'
                ? {
                    background: 'var(--bg-emerald-soft)',
                    borderColor: 'var(--emerald-text)',
                    color: 'var(--emerald-text)',
                  }
                : entry.scope === 'vn_law_alert'
                  ? {
                      background: 'var(--bg-crimson-soft, var(--bg-amber-soft))',
                      borderColor: 'var(--crimson-text, var(--amber-accent))',
                      color: 'var(--crimson-text, var(--amber-text))',
                    }
                  : {
                      background: 'var(--bg-amber-soft)',
                      borderColor: 'var(--amber-accent)',
                      color: 'var(--amber-text)',
                    }
            }
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {entry.scope === 'vn_law'
                ? `Nội dung pháp lý đã được đối chiếu theo pháp luật Việt Nam (mốc ${entry.lawDate || '11/2026'}). Chỉ mang tính tham khảo định hướng, không thay thế tư vấn luật sư.`
                : entry.scope === 'universal_vn_law'
                  ? `Nguyên lý khoa học áp dụng phổ quát; phần dẫn chiếu pháp lý đã được đối chiếu theo pháp luật Việt Nam (mốc ${entry.lawDate || '11/2026'}).`
                  : entry.scope === 'vn_law_alert'
                    ? `Cảnh báo khác biệt pháp luật Việt Nam (mốc ${entry.lawDate || '11/2026'}): Quy định tại Việt Nam khác biệt căn bản so với nguyên tác Trung Quốc — đọc kỹ trước khi áp dụng.`
                    : entry.scope === 'principle_cn_ref'
                      ? 'Áp dụng được nguyên lý chung, nhưng điều luật, mức giá hoặc số liệu trích dẫn trong mục này là của Trung Quốc đại lục — hãy đối chiếu quy định tại Việt Nam.'
                      : 'Thủ tục/chính sách đặc thù của Trung Quốc đại lục — không áp dụng tại Việt Nam (chỉ mang tính tham khảo).'}
            </span>
          </div>
        )}

        {/* Unverified warning if flagged */}
        {entry.unverified && (
          <div
            className="rounded-xl border px-3 py-2 text-xs font-medium"
            style={{ borderColor: 'var(--amber-accent)', color: 'var(--amber-text)' }}
          >
            Lưu ý: Một phần trích dẫn trong mục này được ghi nhận là chưa đối chiếu xong nguyên văn — không dùng làm kết luận chắc chắn.
          </div>
        )}

        {/* Full Title & Badges */}
        <div>
          <h2 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
            {entry.title}
          </h2>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <EvidenceBadge grade={entry.grade} />
            <RatioBadge ratio={entry.ratio} />
            <LensBadge lens={entry.costTags.lens} />
            <ScopeBadge scope={entry.scope} />
            {entry.dispute && <DisputeBadge />}
          </div>
          {whoStr && (
            <div className="mt-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Đối tượng phù hợp: <span style={{ color: 'var(--text-primary)' }}>{whoStr}</span>
            </div>
          )}
        </div>

        {/* 3 Compact Cost Tiles */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: 'Tiền bạc', v: MONEY_LABELS[entry.costTags.money] },
            { k: 'Thời gian', v: TIME_LABELS[entry.costTags.time] },
            { k: 'Ý chí', v: WILL_LABELS[entry.costTags.will] },
          ].map((tile) => (
            <div
              key={tile.k}
              className="rounded-xl border px-2.5 py-2"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
            >
              <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {tile.k}
              </div>
              <div className="mt-0.5 text-xs font-semibold leading-tight">{tile.v}</div>
            </div>
          ))}
        </div>

        {/* Chi phí đầy đủ */}
        <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Chi phí cần bỏ ra
          </div>
          <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            <RichText text={entry.cost} currentCh={entry.ch} />
          </p>
        </div>

        {/* Nói dễ hiểu (Highlighted Nordic Petrol Tint Box) */}
        <div
          className="rounded-xl border-l-4 p-4"
          style={{ background: 'var(--bg-petrol-tint)', borderColor: 'var(--primary)' }}
        >
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--primary)' }}>
            Nói dễ hiểu
          </div>
          <p className="mt-1.5 text-[15px] leading-[1.68]" style={{ color: 'var(--text-primary)' }}>
            <RichText text={entry.easy} currentCh={entry.ch} />
          </p>
        </div>

        {/* Glossary Term Helper Pills (if scientific terms detected) */}
        {glossaryHits.length > 0 && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                <BookOpen className="h-3.5 w-3.5" />
                Giải thích thuật ngữ:
              </span>
              {glossaryHits.map((g) => {
                const selected = activeTerm?.term === g.term;
                return (
                  <button
                    key={g.term}
                    type="button"
                    onClick={() => setActiveTerm(selected ? null : g)}
                    className="rounded-full border px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      borderColor: selected ? 'var(--primary)' : 'var(--border-control)',
                      background: selected ? 'var(--primary)' : 'var(--bg-canvas)',
                      color: selected ? 'var(--on-primary)' : 'var(--text-primary)',
                    }}
                  >
                    {g.term}
                  </button>
                );
              })}
            </div>
            {activeTerm && (
              <div
                className="rounded-xl border p-3 text-xs leading-relaxed"
                style={{ borderColor: 'var(--primary)', background: 'var(--bg-canvas)' }}
              >
                <div className="font-bold" style={{ color: 'var(--primary)' }}>
                  {activeTerm.term}
                </div>
                <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {activeTerm.definition}
                </p>
              </div>
            )}
          </div>
        )}

        {/* TIER 3 ACCORDIONS (Collapsed by default to prevent wall-of-text) */}
        <div className="space-y-2.5">
          {/* Accordion 1: Lợi ích & Bằng chứng */}
          <details
            className="group rounded-xl border"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
          >
            <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-3 text-sm font-semibold">
              <span>Bằng chứng & Số liệu chi tiết ({LEVEL_LABELS[entry.costTags.level]})</span>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" style={{ color: 'var(--text-muted)' }} />
            </summary>
            <div className="space-y-2.5 border-t px-3.5 py-3 text-sm leading-relaxed" style={{ borderColor: 'var(--border-subtle)' }}>
              {benefitParagraphs.map((para, i) => (
                <p key={i} style={{ color: 'var(--text-primary)' }}>
                  <RichText text={para} currentCh={entry.ch} />
                </p>
              ))}
            </div>
          </details>

          {/* Accordion 2: Ghi chú & Ngoại lệ */}
          {entry.note && (
            <details
              className="group rounded-xl border"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
            >
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-3 text-sm font-semibold">
                <span>
                  Ghi chú, ngoại lệ & liên kết chéo
                  {entry.crossRefs.length > 0 ? ` (${entry.crossRefs.length})` : ''}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" style={{ color: 'var(--text-muted)' }} />
              </summary>
              <div className="space-y-2.5 border-t px-3.5 py-3 text-sm leading-relaxed" style={{ borderColor: 'var(--border-subtle)' }}>
                {noteParagraphs.map((para, i) => (
                  <p key={i} style={{ color: 'var(--text-primary)' }}>
                    <RichText text={para} currentCh={entry.ch} />
                  </p>
                ))}
              </div>
            </details>
          )}

          {/* Accordion 3: Nguồn đối chiếu (Domain Pills, hiding raw long URLs) */}
          <details
            className="group rounded-xl border"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
          >
            <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-3 text-sm font-semibold">
              <span>Nguồn đối chiếu gốc ({entry.sources.length})</span>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" style={{ color: 'var(--text-muted)' }} />
            </summary>
            <div className="space-y-3 border-t px-3.5 py-3" style={{ borderColor: 'var(--border-subtle)' }}>
              {entry.sources.map((src, idx) => (
                <div key={idx} className="space-y-1.5 border-b pb-2.5 last:border-b-0 last:pb-0" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="break-words text-xs leading-relaxed" style={{ color: 'var(--text-primary)', overflowWrap: 'anywhere' }}>
                    <span className="mr-1.5 font-mono font-bold" style={{ color: 'var(--text-muted)' }}>
                      [{idx + 1}]
                    </span>
                    {src.label}
                  </div>
                  {src.urls.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {src.urls.map((u, ui) => {
                        const safe = sanitizeUrl(u.href);
                        if (!safe) return null;
                        return (
                          <a
                            key={ui}
                            href={safe}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="inline-flex min-h-[30px] items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium transition-opacity hover:opacity-80"
                            style={{
                              borderColor: 'var(--border-control)',
                              color: 'var(--primary)',
                              background: 'var(--bg-surface)',
                            }}
                          >
                            {u.host}
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                  {src.quote && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setOpenQuotes((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="text-[11px] font-medium underline underline-offset-2"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {openQuotes[idx] ? 'Ẩn nguyên văn trích dẫn' : 'Xem nguyên văn trích dẫn'}
                      </button>
                      {openQuotes[idx] && (
                        <p
                          className="mt-1 rounded-lg p-2 text-[11px] leading-relaxed"
                          style={{
                            background: 'var(--bg-subtle)',
                            color: 'var(--text-secondary)',
                            overflowWrap: 'anywhere',
                          }}
                        >
                          {src.quote}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>

      {/* Sticky Thumb-Zone Action Bar */}
      <div
        className="safe-bottom flex shrink-0 items-center gap-2 border-t px-4 py-3"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <button
          type="button"
          onClick={handleToggleChecklist}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
          style={{
            background: clItem?.status === 'done' ? 'var(--bg-emerald-soft)' : 'var(--primary)',
            color: clItem?.status === 'done' ? 'var(--emerald-text)' : 'var(--on-primary)',
          }}
        >
          {clItem?.status === 'done' ? (
            <>
              <Check className="h-4 w-4" />
              Đã hoàn thành
            </>
          ) : clItem ? (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Đánh dấu xong
            </>
          ) : (
            <>
              <BookmarkPlus className="h-4 w-4" />
              Thêm Checklist
            </>
          )}
        </button>

        {indexEntry && (
          <button
            type="button"
            onClick={() => askAiAboutEntry(indexEntry)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 text-sm font-semibold"
            style={{
              borderColor: 'var(--border-control)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Sparkles className="h-4 w-4" style={{ color: 'var(--primary)' }} />
            Hỏi AI
          </button>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
          style={{
            borderColor: 'var(--border-control)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
          }}
          aria-label="Sao chép tóm tắt mục"
          title="Sao chép tóm tắt"
        >
          <Copy className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
