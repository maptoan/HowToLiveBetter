import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Download,
  Moon,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useAppState } from '../../hooks/useAppState';

const STARTER_QUERIES = [
  { label: 'Bảo lãnh vay tiền', query: 'bảo lãnh' },
  { label: 'Cắt giảm nhân sự', query: 'cắt giảm' },
  { label: 'Đo huyết áp', query: 'huyết áp' },
];

export const WelcomePage: React.FC = () => {
  const { corpus, dismissWelcome, openSos, toggleQuickTheme, isDarkActive } = useAppState();

  const totalEntries = corpus?.meta.totalEntries ?? 772;
  const totalChapters = corpus?.meta.totalChapters ?? 34;
  const totalDocs = corpus?.meta.totalDocs ?? 9;

  return (
    <div
      className="flex min-h-dvh flex-col overflow-y-auto"
      style={{ background: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      {/* Compact Top Bar */}
      <header
        className="safe-top sticky top-0 z-20 border-b backdrop-blur-sm"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
              style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              SĐG
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold leading-tight">Cẩm nang sống đáng giá</div>
              <div className="truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {totalEntries} mục · {totalChapters} chương · Pháp luật VN 11/2026
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={openSos}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-opacity hover:opacity-90"
              style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
              aria-label="Mở hướng dẫn khẩn cấp SOS 115"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>SOS 115</span>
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
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-4 py-6 sm:px-6 sm:py-10">
        {/* 1. Hero — Identity & Purpose */}
        <section className="space-y-3">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
            style={{ background: 'var(--bg-petrol-tint)', color: 'var(--primary)' }}
          >
            <span>Ấn bản hiệu đính 11/2026</span>
            <span>·</span>
            <span>Miễn phí &amp; dùng Offline 100%</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ lineHeight: 1.25 }}>
            Đổi ít tiền, thời gian và sức lực lấy nhiều tuổi thọ, tiền bạc và tự do hơn.
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Đây là kho tra cứu <strong>{totalEntries} quyết định thực tế trong đời sống</strong> (sức khỏe, tiền bạc,
            lao động, pháp luật, gia đình). Mỗi mục đều chỉ rõ <em>phải bỏ ra gì</em>, <em>đổi lại được bao nhiêu</em>{' '}
            và <em>nguồn chứng cứ</em> — không lời khuyên sáo rỗng.
          </p>
        </section>

        {/* 2. Quick 3-pillar Decoder */}
        <section className="grid gap-2.5 sm:grid-cols-3">
          <div
            className="flex items-start gap-2.5 rounded-xl border p-3"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--primary)' }} />
            <div className="text-xs leading-relaxed">
              <div className="font-bold">Mức chứng cứ A / B / C</div>
              <div style={{ color: 'var(--text-secondary)' }}>
                Chữ <strong>A</strong> là có số liệu nghiên cứu hoặc điều luật kiểm chứng được.
              </div>
            </div>
          </div>

          <div
            className="flex items-start gap-2.5 rounded-xl border p-3"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <Search className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--primary)' }} />
            <div className="text-xs leading-relaxed">
              <div className="font-bold">3 Thước đo chi phí</div>
              <div style={{ color: 'var(--text-secondary)' }}>
                Tách riêng <strong>Tiền · Thời gian · Ý chí</strong> để chọn việc nhẹ mà lời nhất.
              </div>
            </div>
          </div>

          <div
            className="flex items-start gap-2.5 rounded-xl border p-3"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <Scale className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--primary)' }} />
            <div className="text-xs leading-relaxed">
              <div className="font-bold">Quy đổi PL Việt Nam</div>
              <div style={{ color: 'var(--text-secondary)' }}>
                429 mục luật, BHYT, lao động &amp; đầu số VN (11/2026); ẩn được mục đặc thù TQ.
              </div>
            </div>
          </div>
        </section>

        {/* 3. 4 Clear Entry Doors */}
        <section className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Bạn muốn bắt đầu từ đâu?
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* Door 1: Explore + Starter Chips */}
            <div
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--primary)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ background: 'var(--bg-petrol-tint)', color: 'var(--primary)' }}
                  >
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-bold">Tra cứu {totalEntries} mục &amp; {totalDocs} bài dài</h2>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Gõ từ khóa không dấu hoặc lọc theo mức đáng giá, tiền bạc, sức khỏe.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_QUERIES.map((sq) => (
                    <button
                      key={sq.query}
                      type="button"
                      onClick={() => dismissWelcome('explore', { searchQuery: sq.query })}
                      className="rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors hover:opacity-85"
                      style={{
                        borderColor: 'var(--border-control)',
                        background: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Thử: «{sq.label}»
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => dismissWelcome('explore')}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold transition-opacity hover:opacity-90"
                  style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                >
                  <span>Vào trang Tra cứu</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Door 2: Self-Check */}
            <button
              type="button"
              onClick={() => dismissWelcome('selfcheck')}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-colors hover:opacity-90"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ background: 'var(--bg-subtle)', color: 'var(--primary)' }}
                  >
                    <ClipboardCheck className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-bold">Tự kiểm tra hoàn cảnh (2 phút)</h2>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Chọn tuổi và hoàn cảnh gia đình để xem bạn đang bỏ sót việc gì quan trọng nhất cần làm trước.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--primary)' }}>
                <span>Làm bài tự kiểm tra</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>

            {/* Door 3: AI Chat */}
            <button
              type="button"
              onClick={() => dismissWelcome('ai')}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-colors hover:opacity-90"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ background: 'var(--bg-subtle)', color: 'var(--primary)' }}
                  >
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-bold">Hỏi AI theo tình huống của bạn</h2>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Kể vấn đề bạn đang gặp; trợ lý AI (dùng Gemini API Key cá nhân) sẽ tra và trích dẫn đúng mục trong sách.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--primary)' }}>
                <span>Mở Hỏi AI · Tra sách</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>

            {/* Door 4: Offline Ebook */}
            <button
              type="button"
              onClick={() => dismissWelcome('settings')}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-colors hover:opacity-90"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ background: 'var(--bg-subtle)', color: 'var(--primary)' }}
                  >
                    <Download className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-bold">Tải Ebook &amp; Cài đặt đọc Offline</h2>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Tải bản sách hoàn chỉnh (EPUB 3, Word DOCX, Markdown) về máy đọc sách hoặc lưu app dùng không cần mạng.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--primary)' }}>
                <span>Mở trang Tải Ebook &amp; Cài đặt</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          </div>
        </section>

        {/* Footer Note */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
          <span>
            Nguyên tác: <code>eternity4719</code> · Bản tiếng Việt: <code>HowToLiveBetter-vi</code> · Giấy phép CC BY 4.0
          </span>
          <span>Lần sau mở sẽ vào thẳng trang Tra cứu (có thể mở lại trang này ở mục Giới thiệu).</span>
        </footer>
      </main>
    </div>
  );
};
