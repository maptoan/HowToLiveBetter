import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileCode2,
  FileText,
  HardDriveDownload,
  KeyRound,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { prefetchAllOffline } from '../../core/corpus';
import { GEMINI_PRESET_MODELS, testGeminiConnection, VALID_MODEL_ID_RE } from '../../core/gemini';
import { platform } from '../../core/platform';
import { exportBackupJson } from '../../core/storage';
import type { FontScale, KeyStorageMode, ThemeMode } from '../../core/types';
import { useAppState } from '../../hooks/useAppState';
import { ProfileEditor } from '../components/ProfileEditor';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function maskKey(k: string): string {
  if (k.length <= 10) return '••••••••';
  return `${k.slice(0, 6)}••••••${k.slice(-4)}`;
}

export const SettingsPage: React.FC = () => {
  const {
    corpus,
    profile,
    updateProfile,
    selfCheck,
    setIncludeCnInstitution,
    checklist,
    prefs,
    updatePrefs,
    apiKey,
    saveApiKey,
    clearApiKey,
    setChatHistory,
    importAllBackup,
    resetAllData,
    showToast,
  } = useAppState();

  const [keyInput, setKeyInput] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [storageMode, setStorageMode] = useState<KeyStorageMode>(prefs.keyStorageMode);
  const [customModel, setCustomModel] = useState(
    GEMINI_PRESET_MODELS.some((m) => m.id === prefs.geminiModel) ? '' : prefs.geminiModel
  );
  const [testingKey, setTestingKey] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [prefetchProgress, setPrefetchProgress] = useState<{ done: number; total: number } | null>(null);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleSaveKey = async () => {
    const trimmed = keyInput.trim();
    if (!trimmed) {
      showToast('Hãy dán Gemini API Key trước khi lưu.');
      return;
    }
    await saveApiKey(trimmed, storageMode);
    setKeyInput('');
    setTestResult(null);
    showToast(
      storageMode === 'session'
        ? 'Đã lưu API Key cho phiên hiện tại (sessionStorage).'
        : 'Đã lưu API Key cục bộ trên thiết bị (localStorage).'
    );
  };

  const handleTestConnection = async () => {
    const candidate = keyInput.trim() || apiKey || '';
    setTestingKey(true);
    setTestResult(null);
    const res = await testGeminiConnection(candidate, prefs.geminiModel);
    setTestResult(res);
    setTestingKey(false);
  };

  const handleApplyCustomModel = () => {
    const m = customModel.trim();
    if (!VALID_MODEL_ID_RE.test(m)) {
      showToast('Tên model chỉ gồm chữ, số, dấu gạch ngang, gạch dưới hoặc dấu chấm.');
      return;
    }
    updatePrefs({ geminiModel: m });
    showToast(`Đã chuyển sang model ${m}.`);
  };

  const handlePrefetchOffline = async () => {
    setPrefetchProgress({ done: 0, total: 43 });
    const res = await prefetchAllOffline((done, total) => setPrefetchProgress({ done, total }));
    showToast(`Đã nạp sẵn ${res.ok}/${res.total} gói dữ liệu (34 chương + 9 bài dài) để đọc 100% offline.`);
  };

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
      showToast('Đã xuất tệp sao lưu JSON (tuyệt đối không kèm API Key).');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi xuất sao lưu.');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      await importAllBackup(text);
      showToast('Đã khôi phục Hồ sơ, Tự kiểm tra và Checklist.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Tệp sao lưu không hợp lệ.');
    }
  };

  return (
    <div className="scroll-region flex-1 overflow-y-auto px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-5 pb-16">
        <input
          ref={importInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={handleImport}
        />

        {/* 1. Display & Theme */}
        <section
          className="space-y-4 rounded-2xl border p-4 sm:p-5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <h2 className="text-base font-bold">Giao diện & Cỡ chữ</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Chế độ hiển thị (Nordic Petrol & Amber)
              </div>
              <div
                className="grid min-h-[44px] grid-cols-3 overflow-hidden rounded-xl border"
                style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)' }}
              >
                {(
                  [
                    { v: 'system' as ThemeMode, label: 'Hệ thống' },
                    { v: 'light' as ThemeMode, label: 'Sáng', icon: Sun },
                    { v: 'dark' as ThemeMode, label: 'Tối', icon: Moon },
                  ]
                ).map((opt) => {
                  const active = prefs.theme === opt.v;
                  return (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => updatePrefs({ theme: opt.v })}
                      className="text-xs font-semibold transition-colors"
                      style={{
                        background: active ? 'var(--primary)' : 'transparent',
                        color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Cỡ chữ đọc sách
              </div>
              <div
                className="grid min-h-[44px] grid-cols-3 overflow-hidden rounded-xl border"
                style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)' }}
              >
                {(
                  [
                    { v: 'sm' as FontScale, label: 'Nhỏ' },
                    { v: 'md' as FontScale, label: 'Vừa' },
                    { v: 'lg' as FontScale, label: 'Lớn' },
                  ]
                ).map((opt) => {
                  const active = prefs.fontScale === opt.v;
                  return (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => updatePrefs({ fontScale: opt.v })}
                      className="text-xs font-semibold transition-colors"
                      style={{
                        background: active ? 'var(--primary)' : 'transparent',
                        color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Gemini API Key (BYOK) */}
        <section
          className="space-y-4 rounded-2xl border p-4 sm:p-5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold">
                <KeyRound className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                Cấu hình Google Gemini API (BYOK)
              </h2>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Ứng dụng đã có khóa mặc định chạy qua máy chủ của ấn bản (<code>ai.toanm.ap.vn</code>) nên tính năng AI dùng được ngay. Nếu bạn nhập khóa riêng, ứng dụng gọi thẳng Google Gemini bằng khóa của bạn và không qua máy chủ ấn bản.
              </p>
            </div>
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
              style={{ borderColor: 'var(--border-control)', color: 'var(--primary)' }}
            >
              Lấy Key
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {!apiKey && (
            <div
              className="flex flex-wrap items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs"
              style={{ background: 'var(--bg-emerald-soft)', color: 'var(--emerald-text)' }}
            >
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Đang dùng khóa mặc định của ấn bản qua máy chủ <code className="font-mono">ai.toanm.ap.vn</code>.
              </span>
            </div>
          )}

          {apiKey && (
            <div
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs"
              style={{ background: 'var(--bg-emerald-soft)', color: 'var(--emerald-text)' }}
            >
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Đã lưu Key: <code className="font-mono">{maskKey(apiKey)}</code> (
                {prefs.keyStorageMode === 'session' ? 'chỉ phiên này' : 'localStorage'})
              </span>
              <button
                type="button"
                onClick={async () => {
                  await clearApiKey();
                  setTestResult(null);
                  showToast('Đã xóa sạch Gemini API Key khỏi trình duyệt.');
                }}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2.5 font-bold"
                style={{ background: 'var(--bg-crimson-soft)', color: 'var(--crimson-text)' }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Xóa Key ngay
              </button>
            </div>
          )}

          {/* Storage Mode Selector */}
          <div className="space-y-1.5">
            <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Chế độ lưu trữ API Key
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setStorageMode('local')}
                className="min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs"
                style={{
                  borderColor: storageMode === 'local' ? 'var(--primary)' : 'var(--border-control)',
                  background: storageMode === 'local' ? 'var(--bg-petrol-tint)' : 'var(--bg-canvas)',
                }}
              >
                <div className="font-bold">Ghi nhớ trên thiết bị (localStorage)</div>
                <div style={{ color: 'var(--text-muted)' }}>Tiện dùng lâu dài trên điện thoại/máy cá nhân</div>
              </button>
              <button
                type="button"
                onClick={() => setStorageMode('session')}
                className="min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs"
                style={{
                  borderColor: storageMode === 'session' ? 'var(--primary)' : 'var(--border-control)',
                  background: storageMode === 'session' ? 'var(--bg-petrol-tint)' : 'var(--bg-canvas)',
                }}
              >
                <div className="font-bold">Chỉ nhớ trong phiên này (sessionStorage)</div>
                <div style={{ color: 'var(--text-muted)' }}>Tự xóa khi đóng tab · Khuyên dùng trên máy lạ</div>
              </button>
            </div>
          </div>

          {/* Input + Save + Test */}
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <input
                type={showKey ? 'text' : 'password'}
                autoComplete="off"
                spellCheck={false}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder={apiKey ? 'Dán Key mới để thay thế…' : 'Dán Gemini API Key (bắt đầu bằng AIza…) '}
                className="min-h-[44px] w-full rounded-xl border py-2 pl-3.5 pr-11 font-mono text-sm"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Nhập Google Gemini API Key"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full"
                style={{ color: 'var(--text-muted)' }}
                aria-label={showKey ? 'Ẩn API Key' : 'Hiện API Key'}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <button
              type="button"
              onClick={handleSaveKey}
              className="min-h-[44px] rounded-xl px-4 text-xs font-bold"
              style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              Lưu Key
            </button>
            <button
              type="button"
              disabled={testingKey}
              onClick={handleTestConnection}
              className="min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold disabled:opacity-50"
              style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
            >
              {testingKey ? 'Đang thử…' : 'Kiểm tra kết nối'}
            </button>
          </div>

          {testResult && (
            <div
              className="rounded-xl px-3 py-2 text-xs font-medium"
              style={{
                background: testResult.ok ? 'var(--bg-emerald-soft)' : 'var(--bg-crimson-soft)',
                color: testResult.ok ? 'var(--emerald-text)' : 'var(--crimson-text)',
              }}
            >
              {testResult.message}
            </div>
          )}

          {/* Model Selection + Custom Model ID */}
          <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <label className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Chọn model Gemini
            </label>
            <select
              value={
                GEMINI_PRESET_MODELS.some((m) => m.id === prefs.geminiModel)
                  ? prefs.geminiModel
                  : '__custom__'
              }
              onChange={(e) => {
                if (e.target.value !== '__custom__') {
                  updatePrefs({ geminiModel: e.target.value });
                  setCustomModel('');
                }
              }}
              className="min-h-[44px] w-full rounded-xl border px-3 py-2 text-sm"
              style={{
                background: 'var(--bg-subtle)',
                borderColor: 'var(--border-control)',
                color: 'var(--text-primary)',
              }}
            >
              {GEMINI_PRESET_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
              <option value="__custom__">Model tùy chỉnh ({prefs.geminiModel})</option>
            </select>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Nếu model đã chọn lỗi hoặc hết quota, ứng dụng tự chuyển sang Gemini 4 Hydrogen,
              rồi Gemini 3.1 Flash-Lite. Khi dùng khóa mặc định của ấn bản, cuối chuỗi còn có
              Gemma 4 31B (chậm hơn nhưng quota ngày cao) để giữ tính năng AI hoạt động.
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={customModel}
                onChange={(e) => setCustomModel(e.target.value)}
                placeholder="Hoặc nhập mã model khác (vd: gemini-4-argon)…"
                className="min-h-[42px] flex-1 rounded-xl border px-3 text-sm"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
              <button
                type="button"
                disabled={!customModel.trim()}
                onClick={handleApplyCustomModel}
                className="min-h-[42px] rounded-xl border px-3.5 text-xs font-semibold disabled:opacity-40"
                style={{ borderColor: 'var(--border-control)', color: 'var(--primary)' }}
              >
                Áp dụng
              </button>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Cảnh báo bảo mật: Không lưu API Key dài hạn trên máy tính công cộng. Tệp Xuất sao lưu JSON của ứng dụng tuyệt đối không bao giờ chứa API Key.
          </p>
        </section>

        {/* 3. Shared Profile & Regional SelfCheck Toggle */}
        <section
          className="space-y-4 rounded-2xl border p-4 sm:p-5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <h2 className="text-base font-bold">Hồ sơ hoàn cảnh dùng chung</h2>
          <ProfileEditor profile={profile} onChange={updateProfile} />
          <label
            className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 border-t pt-3 text-xs"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span>
              Bật câu hỏi thủ tục đặc thù Trung Quốc trong Tự kiểm tra (mục <code>[5-13]</code> BHYT dùng chung gia đình — dành cho người sống tại Trung Quốc)
            </span>
            <input
              type="checkbox"
              checked={Boolean(selfCheck.includeCnInstitution)}
              onChange={(e) => setIncludeCnInstitution(e.target.checked)}
              className="h-5 w-5 shrink-0 accent-[var(--primary)]"
            />
          </label>
        </section>

        {/* 4. Ebook Downloads (EPUB / DOCX / MD) */}
        <section
          className="space-y-3 rounded-2xl border p-4 sm:p-5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="space-y-1">
            <h2 className="text-base font-bold">Tải sách điện tử (Bản hiệu đính 11/2026)</h2>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Trọn bộ 34 chương, 772 mục và 9 bài chuyên sâu đã hiệu đính ngôn ngữ, y khoa và quy đổi pháp luật Việt Nam.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            <a
              href="./downloads/ebook-vi-hieu-dinh-hoan-thien.epub"
              download="Cam-nang-song-dang-gia-hieu-dinh-2026-11.epub"
              className="flex min-h-[64px] items-start gap-3 rounded-xl border p-3 transition-colors hover:opacity-90"
              style={{ borderColor: 'var(--primary)', background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
            >
              <BookOpen className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--primary)' }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold">EPUB 3</span>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--primary)' }}>
                    2,5 MB
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  Máy đọc sách E-Ink, Apple Books, điện thoại
                </div>
              </div>
            </a>

            <a
              href="./downloads/ebook-vi-hieu-dinh-hoan-thien.docx"
              download="Cam-nang-song-dang-gia-hieu-dinh-2026-11.docx"
              className="flex min-h-[64px] items-start gap-3 rounded-xl border p-3 transition-colors hover:opacity-90"
              style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
            >
              <FileText className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--text-secondary)' }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold">Word DOCX</span>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                    1,1 MB
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  Đọc trên máy tính, ghi chú &amp; in ấn
                </div>
              </div>
            </a>

            <a
              href="./downloads/ebook-vi-hieu-dinh-hoan-thien.md"
              download="Cam-nang-song-dang-gia-hieu-dinh-2026-11.md"
              className="flex min-h-[64px] items-start gap-3 rounded-xl border p-3 transition-colors hover:opacity-90"
              style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
            >
              <FileCode2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--text-secondary)' }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold">Markdown</span>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                    3,8 MB
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  Văn bản thuần đủ nguồn dẫn &amp; tra cứu AI
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* 5. Offline PWA & Data Backup */}
        <section
          className="space-y-3 rounded-2xl border p-4 sm:p-5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <h2 className="text-base font-bold">Đọc ngoại tuyến (PWA) & Sao lưu dữ liệu</h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handlePrefetchOffline}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs font-bold"
              style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              <HardDriveDownload className="h-4 w-4" />
              Tải sẵn 34 chương & 9 bài dài (~1,1 MB)
            </button>

            {installEvent && (
              <button
                type="button"
                onClick={async () => {
                  await installEvent.prompt();
                  await installEvent.userChoice;
                  setInstallEvent(null);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-xs font-semibold"
                style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
              >
                <Smartphone className="h-4 w-4" />
                Cài ứng dụng lên màn hình chính
              </button>
            )}
          </div>

          {prefetchProgress && (
            <div className="space-y-1 text-xs" style={{ color: 'var(--emerald-text)' }}>
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                Đã nạp {prefetchProgress.done}/{prefetchProgress.total} gói dữ liệu offline
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold"
              style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
            >
              <Download className="h-4 w-4" />
              Xuất sao lưu JSON
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold"
              style={{ borderColor: 'var(--border-control)', color: 'var(--text-primary)' }}
            >
              <Upload className="h-4 w-4" />
              Nhập sao lưu JSON
            </button>
            <button
              type="button"
              onClick={() => {
                setChatHistory([]);
                showToast('Đã xóa lịch sử trò chuyện AI.');
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold"
              style={{ borderColor: 'var(--border-control)', color: 'var(--text-secondary)' }}
            >
              Xóa lịch sử chat
            </button>
          </div>

          <div className="border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                style={{ background: 'var(--bg-crimson-soft)', color: 'var(--crimson-text)' }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Xóa toàn bộ dữ liệu cá nhân (Hồ sơ, Tự kiểm tra, Checklist)
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold" style={{ color: 'var(--crimson-text)' }}>
                  Xác nhận xóa trắng dữ liệu cá nhân (giữ nguyên API Key)?
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await resetAllData();
                    setConfirmReset(false);
                    showToast('Đã đặt lại toàn bộ dữ liệu cá nhân.');
                  }}
                  className="min-h-[38px] rounded-lg px-3 font-bold"
                  style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
                >
                  Xóa ngay
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[38px] rounded-lg border px-3 font-semibold"
                  style={{ borderColor: 'var(--border-control)' }}
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 6. Version & Credits */}
        <footer className="px-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          <div>
            <strong>Cẩm nang sống đáng giá</strong> · Bản dịch tiếng Việt (nguyên tác:{' '}
            <code>eternity4719</code>, bản dịch: <code>maptoan/HowToLiveBetter</code>).
          </div>
          <div className="mt-1">
            Dữ liệu: {corpus?.meta.totalEntries ?? 772} mục · {corpus?.meta.totalChapters ?? 34} chương ·{' '}
            {corpus?.meta.totalDocs ?? 9} bài chuyên sâu (hiệu đính PL VN mốc {corpus?.meta.lawBaselineDate ?? '2026-11'}, nguồn:{' '}
            {corpus?.meta.sourceDate ?? '2026-11-04'}, commit <code>{corpus?.meta.sourceCommit ?? 'd2de3fc'}</code>) · Giấy phép nội dung: CC BY 4.0 · Môi trường:{' '}
            {platform.isNative ? 'Native Mobile WebView' : 'Web PWA'}.
          </div>
        </footer>
      </div>
    </div>
  );
};
