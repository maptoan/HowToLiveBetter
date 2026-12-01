import React from 'react';
import { AppStateProvider, useAppState } from './hooks/useAppState';
import { useVisualViewport } from './hooks/useVisualViewport';
import { AppShell } from './ui/components/AppShell';
import { OverlayHost } from './ui/components/OverlayHost';
import { AiChatPage } from './ui/pages/AiChatPage';
import { ChecklistPage } from './ui/pages/ChecklistPage';
import { ExplorePage } from './ui/pages/ExplorePage';
import { SelfCheckPage } from './ui/pages/SelfCheckPage';
import { SettingsPage } from './ui/pages/SettingsPage';
import { WelcomePage } from './ui/pages/WelcomePage';

const AppContent: React.FC = () => {
  useVisualViewport();
  const { ready, loadError, activeTab, showWelcome } = useAppState();
  const [mountedTabs, setMountedTabs] = React.useState<Set<string>>(() => new Set(['explore', activeTab]));

  React.useEffect(() => {
    setMountedTabs((prev) => (prev.has(activeTab) ? prev : new Set([...prev, activeTab])));
  }, [activeTab]);

  if (loadError) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md rounded-2xl border p-6" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <h1 className="text-lg font-bold" style={{ color: 'var(--crimson-text)' }}>
            Không tải được dữ liệu sách
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {loadError}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 min-h-[44px] rounded-xl px-5 text-sm font-semibold"
            style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
          >
            Tải lại trang
          </button>
        </div>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-3 p-6">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-base font-bold"
          style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
        >
          SĐG
        </div>
        <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          Đang nạp 772 mục «Cẩm nang sống đáng giá»…
        </div>
      </div>
    );
  }

  if (showWelcome) {
    return (
      <>
        <WelcomePage />
        <OverlayHost />
      </>
    );
  }

  return (
    <AppShell>
      {/* Lazy Keep-Alive: tabs mount on first visit and stay alive to preserve scroll/quiz/AI state while keeping initial DOM < 700 nodes */}
      <div className={activeTab === 'explore' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
        <ExplorePage />
      </div>
      {mountedTabs.has('selfcheck') && (
        <div className={activeTab === 'selfcheck' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
          <SelfCheckPage />
        </div>
      )}
      {mountedTabs.has('ai') && (
        <div className={activeTab === 'ai' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
          <AiChatPage />
        </div>
      )}
      {mountedTabs.has('checklist') && (
        <div className={activeTab === 'checklist' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
          <ChecklistPage />
        </div>
      )}
      {mountedTabs.has('settings') && (
        <div className={activeTab === 'settings' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
          <SettingsPage />
        </div>
      )}
      <OverlayHost />
    </AppShell>
  );
};

export const App: React.FC = () => (
  <AppStateProvider>
    <AppContent />
  </AppStateProvider>
);
export default App;
