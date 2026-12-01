import React from 'react';
import { Bookmark, BookmarkCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import {
  MONEY_LABELS,
  TIME_LABELS,
  WILL_LABELS,
  type ChecklistStatus,
  type CorpusIndexEntry,
} from '../../core/types';
import { DisputeBadge, EvidenceBadge, LensBadge, RatioBadge, ScopeBadge } from './Badges';

interface DecisionCardProps {
  entry: CorpusIndexEntry;
  checklistStatus?: ChecklistStatus;
  selected?: boolean;
  onOpen: (id: string) => void;
  onToggleChecklist: (id: string) => void;
}

/**
 * Tier-1 Compact Interactive Card (~200px height) for virtualized 772-entry feed.
 * Designed for 3-second scannability without wall-of-text on 390px screens.
 */
export const DecisionCard = React.memo<DecisionCardProps>(
  ({ entry, checklistStatus, selected = false, onOpen, onToggleChecklist }) => {
    const isDone = checklistStatus === 'done';
    const isInChecklist = Boolean(checklistStatus);

    return (
      <article
        onClick={() => onOpen(entry.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(entry.id);
          }
        }}
        role="button"
        tabIndex={0}
        className="group relative cursor-pointer rounded-2xl border p-4 transition-colors"
        style={{
          background: selected ? 'var(--bg-petrol-tint)' : 'var(--bg-surface)',
          borderColor: selected ? 'var(--primary)' : 'var(--border-subtle)',
        }}
      >
        {/* Top Meta Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold"
              style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
            >
              P{entry.ch}·M{entry.n}
            </span>
            <EvidenceBadge grade={entry.grade} />
            <RatioBadge ratio={entry.ratio} />
            <LensBadge lens={entry.costTags.lens} />
            <ScopeBadge scope={entry.scope} compact />
            {entry.dispute && <DisputeBadge />}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleChecklist(entry.id);
            }}
            className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors"
            style={{
              color: isDone
                ? 'var(--emerald-text)'
                : isInChecklist
                  ? 'var(--primary)'
                  : 'var(--text-muted)',
            }}
            aria-label={
              isDone
                ? 'Đã hoàn thành trong Checklist'
                : isInChecklist
                  ? 'Đang trong Checklist — bấm để gỡ'
                  : 'Thêm vào Checklist cá nhân'
            }
            title={isInChecklist ? 'Trong Checklist' : 'Thêm vào Checklist'}
          >
            {isDone ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : isInChecklist ? (
              <BookmarkCheck className="h-5 w-5" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Title (max 3 lines) */}
        <h3
          className="mt-2 line-clamp-3 text-[15px] font-semibold leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {entry.title}
        </h3>

        {/* Symbolic Cost Strip (1 line replacing verbose cost text) */}
        <div
          className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>{MONEY_LABELS[entry.costTags.money]}</span>
          <span aria-hidden="true">·</span>
          <span>{TIME_LABELS[entry.costTags.time]}</span>
          <span aria-hidden="true">·</span>
          <span>{WILL_LABELS[entry.costTags.will]}</span>
        </div>

        {/* Plain-language Excerpt (max 3 lines) */}
        <p
          className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {entry.easy}
        </p>

        {/* Subtle Footer Cue */}
        <div
          className="mt-2.5 flex items-center justify-between text-xs font-medium"
          style={{ color: 'var(--primary)' }}
        >
          <span>Xem bằng chứng, ghi chú & {entry.sourceCount} nguồn</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </article>
    );
  }
);
DecisionCard.displayName = 'DecisionCard';
