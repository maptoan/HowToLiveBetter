import React from 'react';
import { X } from 'lucide-react';
import { useAppState } from '../../hooks/useAppState';
import { DocReaderView } from './DocReaderView';
import { EmergencyQuickSheet } from './EmergencyQuickSheet';
import { EntryDetailView } from './EntryDetailView';
import { ProfileEditor } from './ProfileEditor';

/**
 * Non-Destructive Overlay Stack host.
 * Renders sheets/modals on top of the active tab so scroll/chat/quiz state is never lost.
 */
export const OverlayHost: React.FC = () => {
  const { overlayStack, popOverlay, closeAllOverlays, profile, updateProfile } = useAppState();
  if (overlayStack.length === 0) return null;

  const top = overlayStack[overlayStack.length - 1];
  const canGoBack = overlayStack.length > 1;

  if (top.type === 'sos') {
    return <EmergencyQuickSheet onClose={popOverlay} />;
  }

  if (top.type === 'doc') {
    return <DocReaderView slug={top.slug} onClose={popOverlay} />;
  }

  if (top.type === 'profile') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 lg:items-center"
        onClick={popOverlay}
        role="dialog"
        aria-modal="true"
        aria-label="Hồ sơ hoàn cảnh 10 giây"
      >
        <div
          className="safe-bottom max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl border p-4 lg:rounded-2xl"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold">Hồ sơ hoàn cảnh (10 giây)</h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Dùng chung cho Tra cứu, Tự kiểm tra và Hỏi AI · Lưu cục bộ trên thiết bị
              </p>
            </div>
            <button
              type="button"
              onClick={popOverlay}
              className="flex h-10 w-10 items-center justify-center rounded-full"
              aria-label="Đóng hồ sơ"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <ProfileEditor profile={profile} onChange={updateProfile} />
          <button
            type="button"
            onClick={popOverlay}
            className="mt-4 min-h-[44px] w-full rounded-xl text-sm font-semibold"
            style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
          >
            Xong
          </button>
        </div>
      </div>
    );
  }

  // Entry Detail Overlay Sheet (92dvh on mobile, centered modal on desktop when opened from AI/SelfCheck/Checklist)
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-[2px] lg:items-center lg:p-6"
      onClick={closeAllOverlays}
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết mục ${top.entryId}`}
    >
      <div
        className="h-[92dvh] w-full max-w-2xl overflow-hidden rounded-t-2xl border shadow-2xl lg:h-[86dvh] lg:rounded-2xl"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <EntryDetailView
          entryId={top.entryId}
          isOverlay
          canGoBackInStack={canGoBack}
          onBack={popOverlay}
          onClose={closeAllOverlays}
        />
      </div>
    </div>
  );
};
