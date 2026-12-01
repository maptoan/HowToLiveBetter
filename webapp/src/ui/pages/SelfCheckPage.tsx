import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Copy,
  Info,
  RotateCcw,
} from 'lucide-react';
import { platform } from '../../core/platform';
import {
  buildSelfCheckReport,
  getActiveSelfCheckQuestions,
  isProfileReadyForSelfCheck,
  SELFCHECK_MODS,
  type SelfCheckMod,
} from '../../core/selfcheck';
import {
  LENS_LABELS,
  RATIO_LABELS,
  WILL_LABELS,
  type BenefitLens,
  type SelfCheckAnswer,
  type WillTag,
} from '../../core/types';
import { useAppState } from '../../hooks/useAppState';
import { DisputeBadge, EvidenceBadge, LensBadge, RatioBadge } from '../components/Badges';
import { ProfileEditor } from '../components/ProfileEditor';

const WILL_PILE_META: Array<{ will: WillTag; title: string; subtitle: string }> = [
  { will: 'khong', title: 'Làm một lần là xong', subtitle: 'Chỉ cần làm hoặc nhớ một lần, không phải sửa thói quen hằng ngày' },
  { will: 'chut', title: 'Đổi một thói quen', subtitle: 'Chấp nhận chút bất tiện ban đầu, giữ vài tuần là quen' },
  { will: 'co', title: 'Kiên trì lâu dài', subtitle: 'Khó nhất vì phải chống lại quán tính — nên chọn 1 việc làm trước' },
];

export const SelfCheckPage: React.FC = () => {
  const {
    profile,
    updateProfile,
    selfCheck,
    setSelfCheckAnswer,
    toggleSelfCheckMod,
    resetSelfCheck,
    entryMap,
    checklist,
    setChecklistStatus,
    bulkAddChecklist,
    openEntry,
    showToast,
  } = useAppState();

  const [view, setView] = useState<'quiz' | 'report'>('quiz');
  const [profileWarning, setProfileWarning] = useState(false);

  const profileReady = isProfileReadyForSelfCheck(profile);
  const activeQuestions = useMemo(
    () => getActiveSelfCheckQuestions(profile, selfCheck),
    [profile, selfCheck]
  );

  const groupedQuestions = useMemo(() => {
    const groups: Array<{ name: string; mod: SelfCheckMod; qs: typeof activeQuestions }> = [];
    const byName = new Map<string, (typeof groups)[number]>();
    for (const q of activeQuestions) {
      let g = byName.get(q.group);
      if (!g) {
        g = { name: q.group, mod: q.mod, qs: [] };
        byName.set(q.group, g);
        groups.push(g);
      }
      g.qs.push(q);
    }
    return groups;
  }, [activeQuestions]);

  const answeredCount = useMemo(
    () => activeQuestions.filter((q) => Boolean(selfCheck.answers[q.id])).length,
    [activeQuestions, selfCheck.answers]
  );

  const report = useMemo(
    () => buildSelfCheckReport(profile, selfCheck, entryMap),
    [profile, selfCheck, entryMap]
  );

  const handleOpenReport = () => {
    if (!profileReady) {
      setProfileWarning(true);
      showToast('Vui lòng nhập Tuổi và Giới tính trước để chọn đúng câu hỏi phù hợp.');
      return;
    }
    setProfileWarning(false);
    setView('report');
  };

  const handleBulkAddMissed = () => {
    const missedIds = [
      ...report.pilesByWill.khong,
      ...report.pilesByWill.chut,
      ...report.pilesByWill.co,
    ].map((x) => x.entry.id);
    const added = bulkAddChecklist(missedIds);
    showToast(
      added > 0
        ? `Đã thêm ${added} việc chưa làm vào Checklist cá nhân.`
        : 'Tất cả các mục chưa làm đều đã có sẵn trong Checklist.'
    );
  };

  const handleCopyReportMarkdown = async () => {
    const lines: string[] = ['Cẩm nang sống đáng giá · Ưu tiên hành động theo từng loại lợi ích', ''];
    for (const lens of ['tu-vong', 'tien', 'thoi-gian', 'tu-do'] as BenefitLens[]) {
      const items = report.topByLens[lens];
      if (!items.length) continue;
      lines.push(`## ${LENS_LABELS[lens]}`);
      for (const { entry } of items) {
        lines.push(
          `- [ ] ${entry.title} (Phần ${entry.ch}, Mục ${entry.n} · ${RATIO_LABELS[entry.ratio]} · Chứng cứ ${entry.grade} · ${WILL_LABELS[entry.costTags.will]})`
        );
      }
      lines.push('');
    }
    const ok = await platform.copyText(lines.join('\n'));
    showToast(ok ? 'Đã sao chép danh sách ưu tiên dạng Markdown.' : 'Không thể sao chép tự động.');
  };

  if (view === 'report') {
    const missedTotal = report.missedCount;
    const weakest = report.groupBars.find((g) => g.total >= 2 && g.pct < 1);

    return (
      <div className="scroll-region flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <div className="mx-auto max-w-5xl space-y-6 pb-16">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <button
                type="button"
                onClick={() => setView('quiz')}
                className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: 'var(--primary)' }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Quay lại sửa câu trả lời
              </button>
              <h2 className="text-xl font-bold tracking-tight">Báo cáo lỗ hổng theo hoàn cảnh</h2>
            </div>

            {missedTotal > 0 && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleBulkAddMissed}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
                  style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                >
                  <BookmarkPlus className="h-4 w-4" />
                  Đẩy {missedTotal} việc vào Checklist
                </button>
                <button
                  type="button"
                  onClick={handleCopyReportMarkdown}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--border-control)',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Copy className="h-4 w-4" />
                  Sao chép Markdown
                </button>
              </div>
            )}
          </div>

          {/* Summary Verdict */}
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Bạn đã trả lời <strong style={{ color: 'var(--text-primary)' }}>{report.answeredCount}</strong> câu, đạt{' '}
            <strong style={{ color: 'var(--emerald-text)' }}>{report.doneCount}</strong> mục và chưa làm{' '}
            <strong style={{ color: 'var(--crimson-text)' }}>{report.missedCount}</strong> mục.
            {weakest && (
              <>
                {' '}
                Mảng hổng lớn nhất là <strong style={{ color: 'var(--text-primary)' }}>«{weakest.group}»</strong> (
                {weakest.done}/{weakest.total}).
              </>
            )}
            {report.oneTimeMissedCount > 0 && (
              <>
                {' '}
                Có <strong style={{ color: 'var(--primary)' }}>{report.oneTimeMissedCount}</strong> việc chỉ cần làm
                một lần là xong
                {report.freeOneTimeCount > 0 ? ` (trong đó ${report.freeOneTimeCount} việc 0 đồng).` : '.'}
              </>
            )}
          </p>

          {/* 4 KPI Stat Tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile value={`${report.donePercent}%`} label="Tỷ lệ đã đạt" accent="primary" />
            <StatTile value={String(report.missedCount)} label="Việc chưa làm" />
            <StatTile value={String(report.highValueMissedCount)} label="Đáng cao / rất cao" accent="amber" />
            <StatTile value={String(report.oneTimeMissedCount)} label="Làm 1 lần là xong" accent="emerald" />
          </div>

          {/* 2-Column Desktop Grid: Gap Bars | Priority Strictly Separated by 4 Benefit Lenses */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Gap Analysis Bars */}
            <section
              className="rounded-2xl border p-4"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <h3 className="text-sm font-bold">Mảng nào đang hổng nhiều nhất?</h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                Xếp theo tỷ lệ đã làm từ thấp đến cao (các câu «Bỏ qua» không tính vào mẫu số)
              </p>
              {report.groupBars.length === 0 ? (
                <p className="py-6 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                  Chưa có câu nào được chọn «Đã làm» hoặc «Chưa làm».
                </p>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {report.groupBars.map((bar) => (
                    <div key={bar.group} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">{bar.group}</span>
                        <span className="font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
                          {bar.done}/{bar.total} ({Math.round(bar.pct * 100)}%)
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full" style={{ background: 'var(--bg-subtle)' }}>
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${Math.round(bar.pct * 100)}%`,
                            background: bar.pct < 0.5 ? 'var(--amber-accent)' : 'var(--primary)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Priorities Separated Strictly by 4 Benefit Lenses */}
            <section
              className="rounded-2xl border p-4"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <h3 className="text-sm font-bold">Việc nên làm trước theo từng loại lợi ích</h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                4 loại lợi ích được xếp riêng, không gộp chung hay quy đổi sang nhau
              </p>
              {missedTotal === 0 ? (
                <p className="py-6 text-center text-xs" style={{ color: 'var(--emerald-text)' }}>
                  Bạn đã làm hết các mục đã trả lời trong bộ kiểm tra này.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {(['tu-vong', 'tien', 'thoi-gian', 'tu-do'] as BenefitLens[]).map((lens) => {
                    const items = report.topByLens[lens];
                    if (!items.length) return null;
                    return (
                      <div key={lens} className="space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--primary)' }}>
                          {LENS_LABELS[lens]}
                        </div>
                        {items.map(({ entry }) => {
                          const inCl = Boolean(checklist[entry.id]);
                          return (
                            <div
                              key={entry.id}
                              className="flex items-start justify-between gap-2 rounded-xl border p-2.5"
                              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
                            >
                              <button
                                type="button"
                                onClick={() => openEntry(entry.id)}
                                className="min-w-0 flex-1 text-left"
                              >
                                <div className="text-xs font-semibold leading-snug">{entry.title}</div>
                                <div className="mt-1 flex flex-wrap gap-1">
                                  <EvidenceBadge grade={entry.grade} />
                                  <RatioBadge ratio={entry.ratio} />
                                </div>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!inCl) {
                                    setChecklistStatus(entry.id, 'todo');
                                    showToast('Đã thêm vào Checklist.');
                                  }
                                }}
                                className="flex h-10 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold"
                                style={{
                                  borderColor: inCl ? 'var(--emerald-text)' : 'var(--border-control)',
                                  color: inCl ? 'var(--emerald-text)' : 'var(--primary)',
                                }}
                              >
                                {inCl ? <Check className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                                {inCl ? 'Đã lưu' : '+ Lưu'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Core Book Principle Note: Why we don't sum years of life */}
          <div
            className="flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed"
            style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--primary)' }} />
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>
                Vì sao không quy đổi thành «mất bao nhiêu năm tuổi thọ» hay một điểm số chung?
              </strong>{' '}
              Mỗi con số trong sách đến từ các nghiên cứu và nhóm dân số khác nhau; các thói quen như hút thuốc, ít vận động, thiếu ngủ thường đi kèm nhau nên nhân gộp rủi ro sẽ bị tính trùng và phóng đại sai lệch. Mỗi mục chỉ giữ đúng phần chứng cứ của riêng nó.
            </div>
          </div>

          {/* 3 Action Piles by Willpower */}
          {WILL_PILE_META.map((pile) => {
            const list = report.pilesByWill[pile.will];
            if (!list.length) return null;
            return (
              <section key={pile.will} className="space-y-3">
                <div>
                  <h3 className="text-base font-bold">
                    {pile.title} ({list.length} việc)
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {pile.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {list.map(({ question, entry }) => {
                    const inCl = Boolean(checklist[entry.id]);
                    return (
                      <div
                        key={entry.id}
                        className="flex flex-col justify-between rounded-2xl border p-4"
                        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--primary)' }}>
                              P{entry.ch}·M{entry.n}
                            </span>
                            <EvidenceBadge grade={entry.grade} />
                            <RatioBadge ratio={entry.ratio} />
                            <LensBadge lens={entry.costTags.lens} />
                            {entry.dispute && <DisputeBadge />}
                          </div>
                          <h4 className="mt-2 text-sm font-bold leading-snug">{entry.title}</h4>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {entry.easy}
                          </p>
                          {question.vnContextHint && (
                            <p
                              className="mt-2 rounded-lg px-2.5 py-1.5 text-[11px]"
                              style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
                            >
                              {question.vnContextHint}
                            </p>
                          )}
                          {question.alsoEntryIds && question.alsoEntryIds.length > 0 && (
                            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              <span>Cách hỗ trợ kèm:</span>
                              {question.alsoEntryIds.map((aid) => (
                                <button
                                  key={aid}
                                  type="button"
                                  onClick={() => openEntry(aid)}
                                  className="font-semibold underline"
                                  style={{ color: 'var(--primary)' }}
                                >
                                  Phần {aid.replace('-', ', Mục ')}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                          <button
                            type="button"
                            onClick={() => openEntry(entry.id)}
                            className="text-xs font-semibold"
                            style={{ color: 'var(--primary)' }}
                          >
                            Xem chi tiết & nguồn →
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setChecklistStatus(entry.id, inCl ? null : 'todo');
                              showToast(inCl ? 'Đã gỡ khỏi Checklist.' : 'Đã thêm vào Checklist.');
                            }}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 text-xs font-semibold"
                            style={{
                              background: inCl ? 'var(--bg-petrol-tint)' : 'var(--primary)',
                              color: inCl ? 'var(--primary)' : 'var(--on-primary)',
                            }}
                          >
                            {inCl ? <BookmarkCheck className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                            {inCl ? 'Trong Checklist' : 'Thêm Checklist'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Done items summary */}
          {report.doneItems.length > 0 && (
            <details
              className="rounded-2xl border p-4"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <summary className="cursor-pointer text-sm font-bold" style={{ color: 'var(--emerald-text)' }}>
                Các việc bạn đã làm tốt ({report.doneItems.length} mục)
              </summary>
              <ul className="mt-3 space-y-1.5 text-xs">
                {report.doneItems.map(({ entry }) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => openEntry(entry.id)}
                      className="text-left underline decoration-dotted underline-offset-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Phần {entry.ch}, Mục {entry.n}: {entry.title}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    );
  }

  // QUIZ VIEW
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="scroll-region flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-5 pb-10">
          {/* Intro & Profile Card */}
          <section
            className="rounded-2xl border p-4 sm:p-5"
            style={{ background: 'var(--bg-surface)', borderColor: profileWarning ? 'var(--crimson-solid)' : 'var(--border-subtle)' }}
          >
            <h2 className="text-lg font-bold">Tự kiểm tra theo hoàn cảnh sống</h2>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Trả lời nhanh các câu Đã làm / Chưa làm để biết mảng nào đang hổng nhiều nhất và nên ưu tiên việc gì trước. Toàn bộ câu trả lời chỉ lưu cục bộ trên thiết bị của bạn.
            </p>

            <div className="mt-4">
              <ProfileEditor profile={profile} onChange={updateProfile} compact />
            </div>

            {profileWarning && !profileReady && (
              <p className="mt-2 text-xs font-semibold" style={{ color: 'var(--crimson-text)' }}>
                Hãy nhập Tuổi (0–120) và chọn Giới tính (Nam/Nữ) để mở khóa các câu hỏi sàng lọc y tế theo độ tuổi.
              </p>
            )}

            {/* Module filter pills */}
            <div className="mt-4 border-t pt-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="mb-2 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Chọn các mảng muốn kiểm tra (bấm để bật/tắt):
              </div>
              <div className="flex flex-wrap gap-2">
                {SELFCHECK_MODS.map((m) => {
                  const enabled = !selfCheck.disabledMods.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleSelfCheckMod(m)}
                      className="min-h-[38px] rounded-full border px-3 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: enabled ? 'var(--primary)' : 'var(--border-control)',
                        background: enabled ? 'var(--bg-petrol-tint)' : 'transparent',
                        color: enabled ? 'var(--primary)' : 'var(--text-muted)',
                      }}
                      aria-pressed={enabled}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Question Groups */}
          {groupedQuestions.map((group) => (
            <section key={group.name} className="space-y-2.5">
              <h3 className="text-sm font-bold" style={{ color: 'var(--primary)' }}>
                {group.name}
                <span className="ml-2 font-normal" style={{ color: 'var(--text-muted)' }}>
                  ({group.qs.length} câu)
                </span>
              </h3>
              <div className="space-y-2.5">
                {group.qs.map((q) => {
                  const cur = selfCheck.answers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border p-3.5"
                      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium leading-snug">{q.text}</div>
                          {q.hint && (
                            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                              {q.hint}
                            </p>
                          )}
                          {q.vnContextHint && (
                            <p
                              className="mt-1.5 inline-block rounded-lg px-2 py-1 text-[11px]"
                              style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
                            >
                              Bối cảnh VN: {q.vnContextHint}
                            </p>
                          )}
                        </div>

                        <div
                          className="grid shrink-0 grid-cols-3 overflow-hidden rounded-xl border sm:w-[240px]"
                          style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)' }}
                          role="group"
                          aria-label={q.text}
                        >
                          {(
                            [
                              { v: 'y' as SelfCheckAnswer, label: 'Đã làm', bg: 'var(--bg-emerald-soft)', fg: 'var(--emerald-text)' },
                              { v: 'n' as SelfCheckAnswer, label: 'Chưa làm', bg: 'var(--bg-crimson-soft)', fg: 'var(--crimson-text)' },
                              { v: 's' as SelfCheckAnswer, label: 'Bỏ qua', bg: 'var(--bg-petrol-tint)', fg: 'var(--primary)' },
                            ]
                          ).map((opt) => {
                            const active = cur === opt.v;
                            return (
                              <button
                                key={opt.v}
                                type="button"
                                onClick={() => setSelfCheckAnswer(q.id, active ? undefined : opt.v)}
                                className="min-h-[42px] px-2 text-xs font-semibold transition-colors"
                                style={{
                                  background: active ? opt.bg : 'transparent',
                                  color: active ? opt.fg : 'var(--text-secondary)',
                                }}
                                aria-pressed={active}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Sticky Progress & Analyze Bar */}
      <div
        className="flex shrink-0 items-center justify-between gap-2 border-t px-4 py-3"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="min-w-0 text-xs" style={{ color: 'var(--text-secondary)' }}>
          {profileReady ? (
            <>
              Đã trả lời <strong style={{ color: 'var(--text-primary)' }}>{answeredCount}</strong> /{' '}
              {activeQuestions.length} câu phù hợp
            </>
          ) : (
            <span>Nhập Tuổi & Giới tính để mở đủ câu ({activeQuestions.length} câu sẵn sàng)</span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => {
                resetSelfCheck();
                showToast('Đã xóa câu trả lời tự kiểm tra.');
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border"
              style={{ borderColor: 'var(--border-control)', color: 'var(--text-secondary)' }}
              aria-label="Xóa toàn bộ câu trả lời"
              title="Làm lại từ đầu"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={handleOpenReport}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold"
            style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
          >
            Xem báo cáo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const StatTile: React.FC<{ value: string; label: string; accent?: 'primary' | 'amber' | 'emerald' }> = ({
  value,
  label,
  accent,
}) => (
  <div
    className="rounded-2xl border p-3.5"
    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
  >
    <div
      className="font-mono text-2xl font-bold leading-tight"
      style={{
        color:
          accent === 'primary'
            ? 'var(--primary)'
            : accent === 'amber'
              ? 'var(--amber-text)'
              : accent === 'emerald'
                ? 'var(--emerald-text)'
                : 'var(--text-primary)',
      }}
    >
      {value}
    </div>
    <div className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
      {label}
    </div>
  </div>
);
