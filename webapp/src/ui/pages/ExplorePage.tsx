import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import {
  ArrowRight,
  BookOpenText,
  Clock,
  Filter,
  Search,
  SlidersHorizontal,
  Table2,
  UserCheck,
  X,
} from 'lucide-react';
import { hasAnyProfileInfo } from '../../core/profile';
import { DEFAULT_EXPLORE_FILTERS, type ExploreFilters } from '../../core/search';
import {
  LENS_LABELS,
  MONEY_LABELS,
  RATIO_LABELS,
  TIME_LABELS,
  WILL_LABELS,
  type BenefitLens,
  type EvidenceGrade,
  type MoneyTag,
  type TimeTag,
  type ValueRatio,
  type WillTag,
} from '../../core/types';
import { useAppState } from '../../hooks/useAppState';
import { DecisionCard } from '../components/DecisionCard';
import { EntryDetailView } from '../components/EntryDetailView';

function toggleInArray<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export const ExplorePage: React.FC = () => {
  const {
    corpus,
    docsIndex,
    searchEngine,
    profile,
    checklist,
    setChecklistStatus,
    prefs,
    updatePrefs,
    setActiveTab,
    openEntry,
    openDoc,
    openProfile,
    selectedDesktopEntryId,
    setSelectedDesktopEntryId,
    jumpChapter,
    clearJumpChapter,
    pendingSearchQuery,
    consumePendingSearchQuery,
    showToast,
  } = useAppState();

  const [mode, setMode] = useState<'entries' | 'docs'>('entries');
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [rawInput, setRawInput] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  const listParentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Honor jumpChapter from cross-link clicks
  useEffect(() => {
    if (jumpChapter !== null) {
      setMode('entries');
      setFilters((prev) => ({ ...prev, chapter: jumpChapter }));
      clearJumpChapter();
    }
  }, [jumpChapter, clearJumpChapter]);

  // Honor starter query selected from WelcomePage
  useEffect(() => {
    if (pendingSearchQuery) {
      const q = consumePendingSearchQuery();
      if (q) {
        setMode('entries');
        setRawInput(q);
        setFilters((prev) => ({ ...prev, query: q }));
      }
    }
  }, [pendingSearchQuery, consumePendingSearchQuery]);

  // Debounced IME-safe query sync
  useEffect(() => {
    if (isComposing) return;
    const t = window.setTimeout(() => {
      setFilters((prev) => (prev.query === rawInput ? prev : { ...prev, query: rawInput }));
    }, 120);
    return () => window.clearTimeout(t);
  }, [rawInput, isComposing]);

  const deferredFilters = useDeferredValue(filters);

  const results = useMemo(() => {
    if (!searchEngine) return [];
    return searchEngine.filterEntries(deferredFilters, profile);
  }, [searchEngine, deferredFilters, profile]);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (filters.chapter !== null) n++;
    n += filters.ratios.length + filters.grades.length + filters.lenses.length;
    n += filters.money.length + filters.time.length + filters.will.length;
    if (filters.hideCnInstitution) n++;
    if (filters.matchProfileOnly) n++;
    if (filters.disputeOnly) n++;
    return n;
  }, [filters]);

  const virtualizer = useVirtualizer({
    count: results.length,
    getScrollElement: () => listParentRef.current,
    estimateSize: () => 214,
    overscan: 3,
  });

  const handleCardOpen = useCallback(
    (id: string) => {
      if (isDesktop) {
        setSelectedDesktopEntryId(id);
      } else {
        openEntry(id);
      }
    },
    [isDesktop, setSelectedDesktopEntryId, openEntry]
  );

  const handleToggleCardChecklist = useCallback(
    (id: string) => {
      if (checklist[id]) {
        setChecklistStatus(id, null);
        showToast('Đã gỡ khỏi Checklist.');
      } else {
        setChecklistStatus(id, 'todo');
        showToast('Đã thêm vào Checklist cá nhân.');
      }
    },
    [checklist, setChecklistStatus, showToast]
  );

  const handleToggleProfileFilter = () => {
    if (!filters.matchProfileOnly && !hasAnyProfileInfo(profile)) {
      openProfile();
      setFilters((prev) => ({ ...prev, matchProfileOnly: true }));
      return;
    }
    setFilters((prev) => ({ ...prev, matchProfileOnly: !prev.matchProfileOnly }));
  };

  const resetAllFilters = () => {
    setRawInput('');
    setFilters(DEFAULT_EXPLORE_FILTERS);
  };

  const hiddenByProfileCount =
    filters.matchProfileOnly && corpus ? Math.max(0, corpus.entries.length - results.length) : 0;

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden">
      {/* Left Column (Full width on mobile; 42% on Desktop >= 1024px) */}
      <div
        className={`flex min-h-0 flex-1 flex-col overflow-hidden ${
          isDesktop && mode === 'entries' ? 'lg:max-w-[44%] lg:border-r' : ''
        }`}
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {/* Top Controls Block */}
        <div
          className="shrink-0 space-y-2.5 border-b px-4 py-3"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          {/* Segmented Control: 772 Mục vs 9 Bài chuyên sâu */}
          <div
            className="grid grid-cols-2 rounded-xl p-1"
            style={{ background: 'var(--bg-subtle)' }}
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'entries'}
              onClick={() => setMode('entries')}
              className="min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-all"
              style={{
                background: mode === 'entries' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'entries' ? 'var(--primary)' : 'var(--text-secondary)',
                boxShadow: mode === 'entries' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              {corpus ? `${corpus.meta.totalEntries} Mục quyết định` : '772 Mục quyết định'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'docs'}
              onClick={() => setMode('docs')}
              className="min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-all"
              style={{
                background: mode === 'docs' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'docs' ? 'var(--primary)' : 'var(--text-secondary)',
                boxShadow: mode === 'docs' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              {docsIndex ? `${docsIndex.docs.length} Bài chuyên sâu` : '9 Bài chuyên sâu'}
            </button>
          </div>

          {mode === 'entries' && (
            <>
              {/* Search Bar (16px font to prevent iOS auto-zoom) */}
              <div className="relative flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    type="search"
                    value={rawInput}
                    onCompositionStart={() => setIsComposing(true)}
                    onCompositionEnd={(e) => {
                      setIsComposing(false);
                      setRawInput(e.currentTarget.value);
                    }}
                    onChange={(e) => setRawInput(e.target.value)}
                    placeholder="Tìm không dấu hoặc có dấu (vd: bao lanh, huyet ap)…"
                    className="min-h-[44px] w-full rounded-xl border py-2 pl-10 pr-9 text-base"
                    style={{
                      background: 'var(--bg-subtle)',
                      borderColor: 'var(--border-control)',
                      color: 'var(--text-primary)',
                    }}
                    aria-label="Tìm kiếm trong 772 mục sách"
                  />
                  {rawInput && (
                    <button
                      type="button"
                      onClick={() => setRawInput('')}
                      className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full"
                      style={{ color: 'var(--text-muted)' }}
                      aria-label="Xóa từ khóa tìm kiếm"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowFilterSheet(true)}
                  className="relative flex h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold"
                  style={{
                    borderColor: activeFilterCount > 0 ? 'var(--primary)' : 'var(--border-control)',
                    background: activeFilterCount > 0 ? 'var(--bg-petrol-tint)' : 'var(--bg-surface)',
                    color: activeFilterCount > 0 ? 'var(--primary)' : 'var(--text-primary)',
                  }}
                  aria-label="Mở bộ lọc nâng cao"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="hidden sm:inline">Bộ lọc</span>
                  {activeFilterCount > 0 && (
                    <span
                      className="flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold"
                      style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                    >
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Quick Horizontal Filter Rail */}
              <div
                className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-0.5"
                style={{ touchAction: 'pan-x' }}
              >
                <QuickChip
                  active={filters.hideCnInstitution}
                  onClick={() => setFilters((p) => ({ ...p, hideCnInstitution: !p.hideCnInstitution }))}
                  label="Ẩn thủ tục thuần TQ"
                />
                <QuickChip
                  active={filters.ratios.includes('rat-cao')}
                  onClick={() => setFilters((p) => ({ ...p, ratios: toggleInArray(p.ratios, 'rat-cao') }))}
                  label="Đáng rất cao"
                />
                <QuickChip
                  active={filters.grades.includes('A')}
                  onClick={() => setFilters((p) => ({ ...p, grades: toggleInArray(p.grades, 'A') }))}
                  label="Chứng cứ A"
                />
                <QuickChip
                  active={filters.money.includes('0')}
                  onClick={() => setFilters((p) => ({ ...p, money: toggleInArray(p.money, '0') }))}
                  label="0đ / Tiết kiệm"
                />
                <QuickChip
                  active={filters.will.includes('khong')}
                  onClick={() => setFilters((p) => ({ ...p, will: toggleInArray(p.will, 'khong') }))}
                  label="Làm 1 lần xong"
                />
                <QuickChip
                  active={filters.matchProfileOnly}
                  onClick={handleToggleProfileFilter}
                  label="Hợp hồ sơ tôi"
                  icon={<UserCheck className="h-3.5 w-3.5" />}
                />
              </div>

              {/* Result count & Reset */}
              <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>
                  Hiển thị <strong style={{ color: 'var(--text-primary)' }}>{results.length}</strong> /{' '}
                  {corpus?.meta.totalEntries ?? 772} mục
                  {filters.chapter !== null && corpus
                    ? ` · Phần ${filters.chapter}`
                    : ''}
                </span>
                {(activeFilterCount > 0 || rawInput) && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="font-semibold underline underline-offset-2"
                    style={{ color: 'var(--primary)' }}
                  >
                    Đặt lại bộ lọc
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Content Area */}
        {mode === 'entries' ? (
          <div ref={listParentRef} className="scroll-region relative flex-1 overflow-y-auto px-4 py-3">
            {/* 10-second Dismissible Welcome Card */}
            {!prefs.hideWelcomeCard && !rawInput && activeFilterCount === 0 && (
              <div
                className="mb-3 rounded-2xl border p-4"
                style={{
                  background: 'var(--bg-petrol-tint)',
                  borderColor: 'var(--primary)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold" style={{ color: 'var(--primary)' }}>
                      772 quyết định có chứng cứ · Hoạt động 100% offline
                    </div>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      Mỗi mục đo riêng 4 loại lợi ích (Tuổi thọ, Tiền bạc, Thời gian, Tự do) — không quy đổi sang nhau. Thứ tự trong chương không phải xếp hạng đáng đồng tiền.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updatePrefs({ hideWelcomeCard: true })}
                    className="-mr-1 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ color: 'var(--text-muted)' }}
                    aria-label="Ẩn thẻ chào mừng"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('selfcheck')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold"
                    style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                  >
                    Tự kiểm tra 2 phút
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={openProfile}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--border-control)',
                      background: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    Thiết lập hồ sơ 10 giây
                  </button>
                </div>
              </div>
            )}

            {/* Empty Search State */}
            {results.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-sm font-semibold">Không tìm thấy mục nào khớp bộ lọc hiện tại.</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Thử bỏ bớt điều kiện lọc hoặc đổi sang từ đồng nghĩa khác.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-xl px-4 text-xs font-semibold"
                  style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                >
                  Xóa toàn bộ bộ lọc
                </button>
              </div>
            ) : (
              /* Virtualized List (< 800 DOM nodes at all times) */
              <div
                style={{
                  height: `${virtualizer.getTotalSize()}px`,
                  width: '100%',
                  position: 'relative',
                }}
              >
                {virtualizer.getVirtualItems().map((vRow) => {
                  const entry = results[vRow.index];
                  return (
                    <div
                      key={entry.id}
                      data-index={vRow.index}
                      ref={virtualizer.measureElement}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        transform: `translateY(${vRow.start}px)`,
                        paddingBottom: '10px',
                      }}
                    >
                      <DecisionCard
                        entry={entry}
                        checklistStatus={checklist[entry.id]?.status}
                        selected={isDesktop && selectedDesktopEntryId === entry.id}
                        onOpen={handleCardOpen}
                        onToggleChecklist={handleToggleCardChecklist}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {hiddenByProfileCount > 0 && (
              <div className="mt-4 pb-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                Đang ẩn {hiddenByProfileCount} mục dành riêng cho nhóm hoàn cảnh khác ·{' '}
                <button
                  type="button"
                  onClick={() => setFilters((p) => ({ ...p, matchProfileOnly: false }))}
                  className="font-semibold underline"
                  style={{ color: 'var(--primary)' }}
                >
                  Bấm để xem tất cả
                </button>
              </div>
            )}
          </div>
        ) : (
          /* 9 Long-Form Docs Grid */
          <div className="scroll-region flex-1 overflow-y-auto p-4">
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 md:grid-cols-2">
              {(docsIndex?.docs || []).map((doc) => (
                <article
                  key={doc.slug}
                  onClick={() => openDoc(doc.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openDoc(doc.slug);
                    }
                  }}
                  className="cursor-pointer rounded-2xl border p-4 transition-colors hover:border-[var(--primary)]"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium"
                      style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                    >
                      <Clock className="h-3 w-3" />~{doc.readMinutes} phút đọc
                    </span>
                    {doc.hasTable && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium"
                        style={{ background: 'var(--bg-petrol-tint)', color: 'var(--primary)' }}
                      >
                        <Table2 className="h-3 w-3" />
                        Có bảng đối chiếu
                      </span>
                    )}
                    {doc.chinaOnly && (
                      <span
                        className="rounded-full px-2 py-0.5 font-semibold"
                        style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
                      >
                        Dẫn luật/số liệu TQ
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-bold leading-snug">{doc.title}</h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {doc.summary}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--primary)' }}>
                    <BookOpenText className="h-3.5 w-3.5" />
                    Mở trình đọc chuyên sâu →
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Desktop Right Split Pane (>= 1024px) */}
      {isDesktop && mode === 'entries' && (
        <div className="hidden min-h-0 flex-1 overflow-hidden lg:block">
          {selectedDesktopEntryId ? (
            <EntryDetailView entryId={selectedDesktopEntryId} isOverlay={false} />
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-sm" style={{ color: 'var(--text-muted)' }}>
              Chọn một mục bên trái để đọc chi tiết bằng chứng và nguồn gốc.
            </div>
          )}
        </div>
      )}

      {/* Mobile Floating Filter Pill (Thumb-zone) */}
      {mode === 'entries' && !isDesktop && (
        <button
          type="button"
          onClick={() => setShowFilterSheet(true)}
          className="fixed bottom-[72px] right-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-bold shadow-lg safe-bottom"
          style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
        >
          <Filter className="h-3.5 w-3.5" />
          Bộ lọc{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
        </button>
      )}

      {/* Advanced Filter Bottom Sheet */}
      {showFilterSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 lg:items-center"
          onClick={() => setShowFilterSheet(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc nâng cao"
        >
          <div
            className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border lg:rounded-2xl"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-4 py-3.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <h2 className="text-base font-bold">Bộ lọc nâng cao</h2>
              <button
                type="button"
                onClick={() => setShowFilterSheet(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full"
                aria-label="Đóng bộ lọc"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="scroll-region flex-1 space-y-5 overflow-y-auto p-4">
              {/* Chapter selector */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Chọn chương (34 chương)
                </label>
                <select
                  value={filters.chapter ?? ''}
                  onChange={(e) =>
                    setFilters((p) => ({
                      ...p,
                      chapter: e.target.value ? Number.parseInt(e.target.value, 10) : null,
                    }))
                  }
                  className="min-h-[44px] w-full rounded-xl border px-3 py-2 text-sm"
                  style={{
                    background: 'var(--bg-subtle)',
                    borderColor: 'var(--border-control)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="">Tất cả 34 chương ({corpus?.meta.totalEntries ?? 772} mục)</option>
                  {(corpus?.chapters || []).map((c) => (
                    <option key={c.ch} value={c.ch}>
                      Phần {c.ch}. {c.title} ({c.count} mục)
                    </option>
                  ))}
                </select>
              </div>

              {/* Benefit Lens */}
              <FilterGroup
                title="Loại lợi ích (4 nhóm tính riêng, không quy đổi)"
                options={(['tu-vong', 'tien', 'thoi-gian', 'tu-do'] as BenefitLens[]).map((v) => ({
                  v,
                  label: LENS_LABELS[v],
                }))}
                selected={filters.lenses}
                onToggle={(v) => setFilters((p) => ({ ...p, lenses: toggleInArray(p.lenses, v) }))}
              />

              {/* Value Ratio */}
              <FilterGroup
                title="Hạng đáng đồng tiền (Nhận định tác giả · mức C)"
                options={(['rat-cao', 'cao', 'binh-thuong'] as ValueRatio[]).map((v) => ({
                  v,
                  label: RATIO_LABELS[v],
                }))}
                selected={filters.ratios}
                onToggle={(v) => setFilters((p) => ({ ...p, ratios: toggleInArray(p.ratios, v) }))}
              />

              {/* Evidence Grade */}
              <FilterGroup
                title="Mức chứng cứ khoa học"
                options={(['A', 'B', 'C'] as EvidenceGrade[]).map((v) => ({ v, label: `Chứng cứ ${v}` }))}
                selected={filters.grades}
                onToggle={(v) => setFilters((p) => ({ ...p, grades: toggleInArray(p.grades, v) }))}
              />

              {/* Money / Time / Will */}
              <FilterGroup
                title="Chi phí tiền bạc"
                options={(['0', 'it', 'nhieu'] as MoneyTag[]).map((v) => ({ v, label: MONEY_LABELS[v] }))}
                selected={filters.money}
                onToggle={(v) => setFilters((p) => ({ ...p, money: toggleInArray(p.money, v) }))}
              />
              <FilterGroup
                title="Chi phí thời gian"
                options={(['it', 'vua', 'nhieu'] as TimeTag[]).map((v) => ({ v, label: TIME_LABELS[v] }))}
                selected={filters.time}
                onToggle={(v) => setFilters((p) => ({ ...p, time: toggleInArray(p.time, v) }))}
              />
              <FilterGroup
                title="Mức ý chí cần thiết"
                options={(['khong', 'chut', 'co'] as WillTag[]).map((v) => ({ v, label: WILL_LABELS[v] }))}
                selected={filters.will}
                onToggle={(v) => setFilters((p) => ({ ...p, will: toggleInArray(p.will, v) }))}
              />

              {/* Extra Toggles */}
              <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <label className="flex min-h-[40px] cursor-pointer items-center justify-between gap-3 text-sm">
                  <span>Ẩn thủ tục thuần thể chế Trung Quốc (giữ nguyên lý chung)</span>
                  <input
                    type="checkbox"
                    checked={filters.hideCnInstitution}
                    onChange={(e) => setFilters((p) => ({ ...p, hideCnInstitution: e.target.checked }))}
                    className="h-5 w-5 accent-[var(--primary)]"
                  />
                </label>
                <label className="flex min-h-[40px] cursor-pointer items-center justify-between gap-3 text-sm">
                  <span>Chỉ xem các mục «Còn tranh cãi» (90 mục)</span>
                  <input
                    type="checkbox"
                    checked={filters.disputeOnly}
                    onChange={(e) => setFilters((p) => ({ ...p, disputeOnly: e.target.checked }))}
                    className="h-5 w-5 accent-[var(--primary)]"
                  />
                </label>
              </div>
            </div>

            <div
              className="safe-bottom flex items-center gap-2 border-t px-4 py-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-[44px] rounded-xl border px-4 text-sm font-semibold"
                style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
              >
                Đặt lại
              </button>
              <button
                type="button"
                onClick={() => setShowFilterSheet(false)}
                className="min-h-[44px] flex-1 rounded-xl px-4 text-sm font-semibold"
                style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                Xem {results.length} kết quả
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const QuickChip: React.FC<{
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}> = ({ label, active, onClick, icon }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-colors"
    style={{
      borderColor: active ? 'var(--primary)' : 'var(--border-control)',
      background: active ? 'var(--primary)' : 'var(--bg-surface)',
      color: active ? 'var(--on-primary)' : 'var(--text-primary)',
    }}
    aria-pressed={active}
  >
    {icon}
    {label}
  </button>
);

function FilterGroup<T extends string>({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: Array<{ v: T; label: string }>;
  selected: T[];
  onToggle: (v: T) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
        {title}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = selected.includes(o.v);
          return (
            <button
              key={o.v}
              type="button"
              onClick={() => onToggle(o.v)}
              className="min-h-[38px] rounded-full border px-3 text-xs font-semibold transition-colors"
              style={{
                borderColor: active ? 'var(--primary)' : 'var(--border-control)',
                background: active ? 'var(--primary)' : 'var(--bg-canvas)',
                color: active ? 'var(--on-primary)' : 'var(--text-primary)',
              }}
              aria-pressed={active}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
