import React from 'react';
import { ArrowRight, Phone, ShieldAlert, X } from 'lucide-react';
import { GLOBAL_SOS_GUIDES, GLOBAL_SOS_HOTLINES } from '../../core/safety';
import { useAppState } from '../../hooks/useAppState';

export const EmergencyQuickSheet: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { openEntry } = useAppState();

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-[2px] lg:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Hướng dẫn khẩn cấp SOS 115"
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border lg:rounded-2xl"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between gap-3 border-b px-4 py-3.5"
          style={{ background: 'var(--bg-crimson-soft)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0" style={{ color: 'var(--crimson-text)' }} />
            <div>
              <h2 className="text-base font-bold leading-tight" style={{ color: 'var(--crimson-text)' }}>
                Khẩn cấp · Gọi ngay & 30 giây đầu
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Hoạt động 100% ngoại tuyến · Số khẩn cấp tại Việt Nam
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full"
            style={{ color: 'var(--text-primary)' }}
            aria-label="Đóng bảng khẩn cấp"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="scroll-region flex-1 space-y-4 overflow-y-auto p-4 safe-bottom">
          {/* Direct 1-tap hotlines */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {GLOBAL_SOS_HOTLINES.map((h) => (
              <a
                key={h.number}
                href={h.tel}
                className="flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-opacity hover:opacity-90"
                style={{
                  borderColor: 'var(--border-subtle)',
                  background: h.number === '115' || h.number === '114' ? 'var(--bg-crimson-soft)' : 'var(--bg-subtle)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {h.label}
                  </div>
                  {h.note && (
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {h.note}
                    </div>
                  )}
                </div>
                <span
                  className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-bold"
                  style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
                >
                  <Phone className="h-3 w-3" />
                  {h.number}
                </span>
              </a>
            ))}
          </div>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Lưu ý: Nguyên tác sách ghi số 120 (cấp cứu), 119 (cứu hỏa), 12356 (tâm lý) của Trung Quốc. Khi ở Việt Nam hãy gọi các số ở trên; ở nước ngoài hãy gọi số khẩn cấp địa phương.
          </p>

          {/* 30-second first actions */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Động tác đầu tiên tại chỗ (Phần 13 & Phần 1)
            </h3>
            {GLOBAL_SOS_GUIDES.map((g) => (
              <div
                key={g.id}
                className="rounded-xl border p-3.5"
                style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-canvas)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-semibold leading-snug">{g.title}</div>
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold"
                    style={{ background: 'var(--bg-crimson-soft)', color: 'var(--crimson-text)' }}
                  >
                    Gọi {g.call}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {g.firstStep}
                </p>
                <button
                  type="button"
                  onClick={() => openEntry(g.entryId)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
                  style={{ color: 'var(--primary)' }}
                >
                  Xem mục gốc ({g.entryId.replace('-', ' · Mục ')})
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
