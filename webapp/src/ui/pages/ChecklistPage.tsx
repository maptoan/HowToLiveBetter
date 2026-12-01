import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Layers,
  Trash2,
  Upload,
} from 'lucide-react';
import { exportBackupJson } from '../../core/storage';
import {
  LENS_LABELS,
  WILL_LABELS,
  type BenefitLens,
  type ChecklistStatus,
  type WillTag,
} from '../../core/types';
import { useAppState } from '../../hooks/useAppState';
import { EvidenceBadge, LensBadge, RatioBadge } from '../components/Badges';

const STARTER_PACK_IDS = ['1-1', '1-7', '1-3', '5-1', '14-1'];

const STATUS_META: Array<{ id: ChecklistStatus; label: string }> = [
  { id: 'todo', label: 'Cần làm' },
  { id: 'tracking', label: 'Đang theo dõi' },
  { id: 'done', label: 'Đã xong' },
  { id: 'skipped', label: 'Bỏ qua' },
];

export const ChecklistPage: React.FC = () => {
  const {
    checklist,
    setChecklistStatus,
    setChecklistNote,
    bulkAddChecklist,
    entryMap,
    openEntry,
    setActiveTab,
    profile,
    selfCheck,
    prefs,
    importAllBackup,
    showToast,
  } = useAppState();

  const [statusFilter, setStatusFilter] = useState<'all' | ChecklistStatus>('all');
  const [groupBy, setGroupBy] = useState<'will' | 'lens'>('will');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo(() => {
    return Object.values(checklist)
      .map((item) => ({ item, entry: entryMap.get(item.entryId) }))
      .filter((x): x is { item: (typeof x)['item']; entry: NonNullable<(typeof x)['entry']> } => Boolean(x.entry))
      .sort((a, b) => b.item.updatedAt.localeCompare(a.item.updatedAt));
  }, [checklist, entryMap]);

  const counts = useMemo(() => {
    const c = { all: items.length, todo: 0, tracking: 0, done: 0, skipped: 0 };
    for (const { item } of items) c[item.status]++;
    return c;
  }, [items]);

  const filtered = useMemo(
    () => (statusFilter === 'all' ? items : items.filter((x) => x.item.status === statusFilter)),
    [items, statusFilter]
  );

  const grouped = useMemo(() => {
    if (groupBy === 'will') {
      return (['khong', 'chut', 'co'] as WillTag[])
        .map((w) => ({
          key: w,
          label: WILL_LABELS[w],
          list: filtered.filter((x) => x.entry.costTags.will === w),
        }))
        .filter((g) => g.list.length > 0);
    }
    return (['tu-vong', 'tien', 'thoi-gian', 'tu-do'] as BenefitLens[])
      .map((l) => ({
        key: l,
        label: LENS_LABELS[l],
        list: filtered.filter((x) => x.entry.costTags.lens === l),
      }))
      .filter((g) => g.list.length > 0);
  }, [filtered, groupBy]);

  const handleExport = () => {
    try {
      const json = exportBackupJson({ profile, selfCheck, checklist, preferences: prefs });
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cam-nang-song-dang-gia-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Đã xuất tệp sao lưu JSON (không chứa API Key).');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi xuất sao lưu.');
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      await importAllBackup(text);
      showToast('Đã khôi phục dữ liệu từ tệp sao lưu JSON.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Tệp sao lưu không hợp lệ.');
    }
  };

  const donePct = counts.all > 0 ? Math.round((counts.done / counts.all) * 100) : 0;

  return (
    <div className="scroll-region flex-1 overflow-y-auto px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-5 pb-16">
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={handleImportFile}
        />

        {/* Empty State with Actionable 5-Item Starter Pack */}
        {items.length === 0 ? (
          <div className="space-y-5">
            <section
              className="rounded-2xl border p-5 text-center"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ background: 'var(--bg-petrol-tint)', color: 'var(--primary)' }}
              >
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-3 text-lg font-bold">Checklist hành động cá nhân đang trống</h2>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Bắt đầu bằng bài Tự kiểm tra 2 phút để hệ thống tự lọc ra các việc phù hợp nhất với hoàn cảnh của bạn, hoặc chọn nhanh gói khởi đầu bên dưới.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('selfcheck')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold"
                  style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                >
                  Làm Tự kiểm tra 2 phút
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 text-xs font-semibold"
                  style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
                >
                  <Upload className="h-4 w-4" />
                  Nhập sao lưu JSON
                </button>
              </div>
            </section>

            {/* Quick Starter Pack */}
            <section
              className="rounded-2xl border p-4"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold">Gói khởi đầu nhanh — 5 việc 0đ/ít tiền đáng làm nhất</h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Làm một lần hoặc tiện tay, bằng chứng vững chắc
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const added = bulkAddChecklist(STARTER_PACK_IDS);
                    showToast(`Đã thêm ${added} việc khởi đầu vào Checklist.`);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold"
                  style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                >
                  <BookmarkPlus className="h-4 w-4" />
                  Thêm cả 5 việc
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {STARTER_PACK_IDS.map((id) => {
                  const e = entryMap.get(id);
                  if (!e) return null;
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between gap-3 rounded-xl border p-3"
                      style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
                    >
                      <button type="button" onClick={() => openEntry(id)} className="min-w-0 flex-1 text-left">
                        <div className="text-xs font-semibold leading-snug">{e.title}</div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          <EvidenceBadge grade={e.grade} />
                          <LensBadge lens={e.costTags.lens} />
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setChecklistStatus(id, 'todo');
                          showToast('Đã thêm vào Checklist.');
                        }}
                        className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-lg border px-3 text-xs font-semibold"
                        style={{ borderColor: 'var(--border-control)', color: 'var(--primary)' }}
                      >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        Thêm
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          <>
            {/* Progress & Backup Header */}
            <section
              className="rounded-2xl border p-4"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold">
                    Tiến độ cá nhân: {counts.done} / {counts.all} việc đã hoàn thành ({donePct}%)
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Lưu cục bộ trên thiết bị · Xuất JSON định kỳ để đồng bộ giữa điện thoại và máy tính
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold"
                    style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Xuất JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold"
                    style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Nhập
                  </button>
                </div>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full" style={{ background: 'var(--bg-subtle)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${donePct}%`, background: 'var(--primary)' }}
                />
              </div>

              {/* Filter & Grouping Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
                  {(
                    [
                      { id: 'all' as const, label: `Tất cả (${counts.all})` },
                      { id: 'todo' as const, label: `Cần làm (${counts.todo})` },
                      { id: 'tracking' as const, label: `Đang theo dõi (${counts.tracking})` },
                      { id: 'done' as const, label: `Đã xong (${counts.done})` },
                      { id: 'skipped' as const, label: `Bỏ qua (${counts.skipped})` },
                    ]
                  ).map((tab) => {
                    const active = statusFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        className="min-h-[36px] shrink-0 whitespace-nowrap rounded-full border px-3 text-xs font-semibold"
                        style={{
                          borderColor: active ? 'var(--primary)' : 'var(--border-control)',
                          background: active ? 'var(--primary)' : 'var(--bg-canvas)',
                          color: active ? 'var(--on-primary)' : 'var(--text-primary)',
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setGroupBy((g) => (g === 'will' ? 'lens' : 'will'))}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold"
                  style={{ borderColor: 'var(--border-control)', color: 'var(--primary)' }}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Gom theo: {groupBy === 'will' ? 'Mức ý chí' : '4 loại lợi ích'}
                </button>
              </div>
            </section>

            {/* Grouped Checklist Cards */}
            {grouped.length === 0 ? (
              <div className="py-12 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                Không có mục nào ở trạng thái này.
              </div>
            ) : (
              grouped.map((g) => (
                <section key={g.key} className="space-y-2.5">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--primary)' }}>
                    {g.label} ({g.list.length})
                  </h3>
                  <div className="space-y-2.5">
                    {g.list.map(({ item, entry }) => {
                      const isDone = item.status === 'done';
                      return (
                        <article
                          key={entry.id}
                          className="rounded-2xl border p-4"
                          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setChecklistStatus(entry.id, isDone ? 'todo' : 'done')}
                              className="-ml-1 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                              style={{ color: isDone ? 'var(--emerald-text)' : 'var(--text-muted)' }}
                              aria-label={isDone ? 'Chuyển lại sang Cần làm' : 'Đánh dấu đã hoàn thành'}
                            >
                              {isDone ? (
                                <CheckCircle2 className="h-5 w-5" />
                              ) : (
                                <span
                                  className="flex h-5 w-5 items-center justify-center rounded-full border-2"
                                  style={{ borderColor: 'var(--border-control)' }}
                                >
                                  <Check className="h-3 w-3 opacity-0" />
                                </span>
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => openEntry(entry.id)}
                                className={`text-left text-sm font-bold leading-snug hover:underline ${
                                  isDone ? 'line-through opacity-70' : ''
                                }`}
                              >
                                {entry.title}
                              </button>
                              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                                  P{entry.ch}·M{entry.n}
                                </span>
                                <EvidenceBadge grade={entry.grade} />
                                <RatioBadge ratio={entry.ratio} />
                                <LensBadge lens={entry.costTags.lens} />
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setChecklistStatus(entry.id, null);
                                showToast('Đã xóa khỏi Checklist.');
                              }}
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                              style={{ color: 'var(--text-muted)' }}
                              aria-label="Xóa khỏi Checklist"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Status switcher & personal note */}
                          <div className="mt-3 flex flex-wrap items-center gap-1.5 pl-9">
                            {STATUS_META.map((st) => {
                              const active = item.status === st.id;
                              return (
                                <button
                                  key={st.id}
                                  type="button"
                                  onClick={() => setChecklistStatus(entry.id, st.id)}
                                  className="min-h-[32px] rounded-full border px-2.5 text-[11px] font-semibold"
                                  style={{
                                    borderColor: active ? 'var(--primary)' : 'var(--border-subtle)',
                                    background: active ? 'var(--bg-petrol-tint)' : 'transparent',
                                    color: active ? 'var(--primary)' : 'var(--text-muted)',
                                  }}
                                >
                                  {st.label}
                                </button>
                              );
                            })}
                          </div>

                          <div className="mt-2.5 pl-9">
                            <input
                              type="text"
                              value={item.note || ''}
                              onChange={(e) => setChecklistNote(entry.id, e.target.value)}
                              placeholder="Ghi chú cá nhân (vd: Đã hẹn lịch khám ngày 15/12)…"
                              className="min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm"
                              style={{
                                background: 'var(--bg-subtle)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-primary)',
                              }}
                              aria-label={`Ghi chú cho mục ${entry.id}`}
                            />
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};
