import React from 'react';
import {
  BookOpen,
  CheckSquare,
  ClipboardCheck,
  HelpCircle,
  Moon,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { TabId } from '../../core/types';
import { useAppState } from '../../hooks/useAppState';

const NAV_ITEMS: Array<{ id: TabId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'explore', label: 'Tra cứu', shortLabel: 'Tra cứu', icon: BookOpen },
  { id: 'selfcheck', label: 'Tự kiểm tra', shortLabel: 'Kiểm tra', icon: ClipboardCheck },
  { id: 'ai', label: 'Hỏi AI · Gemini', shortLabel: 'Hỏi AI', icon: Sparkles },
  { id: 'checklist', label: 'Checklist', shortLabel: 'Checklist', icon: CheckSquare },
  { id: 'settings', label: 'Cài đặt', shortLabel: 'Cài đặt', icon: Settings },
];

const TAB_TITLES: Record<TabId, string> = {
  explore: 'Cẩm nang sống đáng giá',
  selfcheck: 'Tự kiểm tra hoàn cảnh',
  ai: 'Hỏi AI · Tra sách',
  checklist: 'Checklist cá nhân',
  settings: 'Cài đặt & Offline',
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeTab, setActiveTab, openSos, openWelcome, toggleQuickTheme, isDarkActive, checklist, corpus, toast } =
    useAppState();

  const pendingTodoCount = Object.values(checklist).filter(
    (item) => item.status === 'todo' || item.status === 'tracking'
  ).length;

  return (
    <div className="app-viewport lg:flex-row">
      {/* Desktop Left Sidebar (>= 1024px) */}
      <aside
        className="hidden lg:flex lg:w-60 lg:shrink-0 lg:flex-col lg:border-r"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        aria-label="Điều hướng chính"
      >
        <div className="border-b px-5 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-bold"
              style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              SĐG
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold leading-tight">Cẩm nang sống đáng giá</div>
              <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {corpus ? `${corpus.meta.totalEntries} mục · 9 bài dài` : 'Đang nạp dữ liệu…'}
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
                style={{
                  background: active ? 'var(--bg-petrol-tint)' : 'transparent',
                  color: active ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: active ? 600 : 500,
                }}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                {item.id === 'checklist' && pendingTodoCount > 0 && (
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                    style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                  >
                    {pendingTodoCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t p-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={openSos}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
          >
            <ShieldAlert className="h-4 w-4" />
            SOS Khẩn cấp · 115
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={toggleQuickTheme}
              className="flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border-subtle)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {isDarkActive ? 'Sáng' : 'Tối'}
            </button>
            <button
              type="button"
              onClick={openWelcome}
              className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-medium"
              style={{
                borderColor: 'var(--border-subtle)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-secondary)',
              }}
              aria-label="Xem trang giới thiệu"
              title="Trang giới thiệu"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Giới thiệu</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Mobile Compact Header (< 1024px) */}
        <header
          className="safe-top flex shrink-0 items-center justify-between gap-2 border-b px-4 lg:hidden"
          style={{
            minHeight: 'calc(52px + env(safe-area-inset-top, 0px))',
            background: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h1 className="truncate text-[16px] font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {TAB_TITLES[activeTab]}
          </h1>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={openSos}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-xs font-bold"
              style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
              aria-label="Mở hướng dẫn khẩn cấp SOS 115"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              SOS 115
            </button>
            <button
              type="button"
              onClick={openWelcome}
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ color: 'var(--text-secondary)' }}
              aria-label="Xem trang giới thiệu"
              title="Trang giới thiệu"
            >
              <HelpCircle className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={toggleQuickTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ color: 'var(--text-secondary)' }}
              aria-label={isDarkActive ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
            >
              {isDarkActive ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </header>

        {/* Active Tab Viewport */}
        <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">{children}</main>

        {/* Mobile Bottom Navigation (< 1024px) */}
        <nav
          className="mobile-bottom-nav safe-bottom grid shrink-0 grid-cols-5 border-t lg:hidden"
          style={{
            background: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
          aria-label="Thanh điều hướng đáy"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5"
                style={{ color: active ? 'var(--primary)' : 'var(--text-muted)' }}
                aria-current={active ? 'page' : undefined}
              >
                <span
                  className="relative flex h-7 w-12 items-center justify-center rounded-full transition-colors"
                  style={{ background: active ? 'var(--bg-petrol-tint)' : 'transparent' }}
                >
                  <Icon className="h-[20px] w-[20px]" />
                  {item.id === 'checklist' && pendingTodoCount > 0 && (
                    <span
                      className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold"
                      style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                    >
                      {pendingTodoCount > 99 ? '99+' : pendingTodoCount}
                    </span>
                  )}
                </span>
                <span className="whitespace-nowrap text-[11px] font-medium leading-tight">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Global Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-semibold shadow-lg lg:bottom-6"
          style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
