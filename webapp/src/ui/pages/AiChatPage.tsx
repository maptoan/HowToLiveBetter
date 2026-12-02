import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  AlertTriangle,
  BookmarkPlus,
  BookOpen,
  ChevronDown,
  Info,
  KeyRound,
  Phone,
  Send,
  ShieldAlert,
  Sparkles,
  Square,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { loadFullEntriesBatch } from '../../core/corpus';
import {
  buildSkillSystemPrompt,
  packRagContext,
  streamGeminiAnswer,
  validateCitations,
} from '../../core/gemini';
import { assessSafetyStep0, type SafetyAssessment } from '../../core/safety';
import { sanitizeUrl } from '../../core/sanitize';
import type { ChatMessage } from '../../core/types';
import { useAppState } from '../../hooks/useAppState';
import { EvidenceBadge, RatioBadge } from '../components/Badges';
import { EntryDetailView } from '../components/EntryDetailView';

const SAMPLE_PROMPTS = [
  'Bạn thân nhờ đứng tên bảo lãnh vay tiền, có nên ký không?',
  'Mỗi ngày đi làm mất 2 tiếng kẹt xe có đáng không?',
  'Vừa bị công ty ép ký đơn tự nguyện nghỉ việc khi cắt giảm nhân sự thì làm gì trước?',
  'Mẹ 65 tuổi hay té ngã, cần kiểm tra và phòng ngừa những gì?',
];

export const AiChatPage: React.FC = () => {
  const {
    searchEngine,
    entryMap,
    docsIndex,
    profile,
    prefs,
    apiKey,
    chatHistory,
    setChatHistory,
    pendingAiPrompt,
    consumePendingAiPrompt,
    checklist,
    setChecklistStatus,
    openEntry,
    openDoc,
    setActiveTab,
    showToast,
  } = useAppState();

  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [slowThinking, setSlowThinking] = useState(false);
  const [liveSafety, setLiveSafety] = useState<SafetyAssessment | null>(null);
  const [desktopRefEntryId, setDesktopRefEntryId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory.length, streaming]);

  // Chờ quá 3 giây chưa có chữ nào thì đổi chỉ báo sang "đang suy luận"
  // (model chậm như Gemma suy luận lâu trước chữ đầu tiên).
  useEffect(() => {
    if (!streaming) {
      setSlowThinking(false);
      return;
    }
    const t = setTimeout(() => setSlowThinking(true), 3000);
    return () => clearTimeout(t);
  }, [streaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleOpenCitation = useCallback(
    (entryId: string) => {
      if (isDesktop) setDesktopRefEntryId(entryId);
      else openEntry(entryId);
    },
    [isDesktop, openEntry]
  );

  const docChunkMap = useMemo(
    () => new Map((docsIndex?.chunks || []).map((c) => [c.id, c])),
    [docsIndex]
  );

  const runQuestion = useCallback(
    async (rawQuestion: string, focusEntryId?: string) => {
      const q = rawQuestion.trim();
      if (!q || !searchEngine || streaming) return;

      // 1. STEP 0: Offline-first Safety Guard (< 5ms, runs even without API Key or offline)
      const safety = assessSafetyStep0(q);
      setLiveSafety(safety.triggered ? safety : null);

      // Augment very short follow-up questions (< 6 words) with last user question for better RAG recall
      let ragQuery = q;
      const wordCount = q.split(/\s+/).filter(Boolean).length;
      if (wordCount < 6 && chatHistory.length > 0) {
        const lastUser = [...chatHistory].reverse().find((m) => m.role === 'user');
        if (lastUser) ragQuery = `${lastUser.text} ${q}`;
      }

      const forcedIds = [
        ...(focusEntryId ? [focusEntryId] : []),
        ...safety.forcedEntryIds,
      ];

      // 2. Local Two-Stage Bigram BM25F RAG Retrieval
      const rag = searchEngine.ragRetrieve(ragQuery, profile, {
        forcedEntryIds: forcedIds,
        maxEntries: 8,
        maxDocChunks: 3,
      });
      const retrievedEntryIds = rag.entries.map((r) => r.entry.id);
      const retrievedDocIds = rag.docChunks.map((c) => c.chunk.id);
      if (isDesktop && retrievedEntryIds[0]) {
        setDesktopRefEntryId(retrievedEntryIds[0]);
      }

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: q,
        createdAt: new Date().toISOString(),
      };
      const assistantId = `a-${Date.now() + 1}`;
      const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;

      // 3. Fallback Offline Local RAG Mode (instant, useful in first 10 seconds!)
      // Chưa nhập khóa riêng vẫn gọi AI qua máy chủ ấn bản (proxy giữ khóa mặc định).
      if (!isOnline) {
        const reason = 'Bạn đang ngoại tuyến — đang dùng chế độ tra sách cục bộ.';
        const fallbackMsg: ChatMessage = {
          id: assistantId,
          role: 'assistant',
          text: retrievedEntryIds.length
            ? `${reason}\n\nHệ thống đã lọc ra **${retrievedEntryIds.length} mục liên quan nhất**${
                retrievedDocIds.length ? ` và **${retrievedDocIds.length} đoạn bài chuyên sâu**` : ''
              } ngay bên dưới.`
            : `${reason}\n\nChưa tìm thấy mục khớp trực tiếp trong sách cho từ khóa này. Thử diễn đạt ngắn gọn hơn bằng từ khóa đời sống.`,
          createdAt: new Date().toISOString(),
          retrievedEntryIds,
          retrievedDocIds,
          safetyCategory: safety.category,
          offlineRagOnly: true,
        };
        setChatHistory((prev) => [...prev, userMsg, fallbackMsg]);
        return;
      }

      // 4. Online Gemini Streaming Mode (khóa riêng gọi thẳng Google; chưa có khóa thì qua proxy ấn bản)
      const placeholder: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        text: '',
        createdAt: new Date().toISOString(),
        retrievedEntryIds,
        retrievedDocIds,
        safetyCategory: safety.category,
      };
      const historySnapshot = chatHistory;
      setChatHistory((prev) => [...prev, userMsg, placeholder]);
      setStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const fullEntries = await loadFullEntriesBatch(retrievedEntryIds);
        const ragContext = packRagContext(
          fullEntries,
          rag.docChunks.map((c) => c.chunk),
          14000
        );
        const systemPrompt = buildSkillSystemPrompt(profile, safety);

        const result = await streamGeminiAnswer({
          apiKey: apiKey ?? '',
          model: prefs.geminiModel,
          systemPrompt,
          history: historySnapshot,
          userQuestion: q,
          ragContext,
          questionId: crypto.randomUUID(),
          signal: controller.signal,
          onChunk: (fullText) => {
            setChatHistory((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, text: fullText } : m))
            );
          },
        });

        // Nhãn model đã dùng lưu riêng trên tin nhắn, không nối vào text
        // (text còn được gửi lại làm lịch sử cho các lượt sau).
        setChatHistory((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, modelUsed: result.modelUsed, fellBack: result.fellBack } : m
          )
        );

        if (result.safetyBlocked && !result.text.trim()) {
          setChatHistory((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    text: 'Bộ lọc an toàn của Google Gemini đã chặn phản hồi tự động cho câu hỏi này. Bạn hãy xem ngay hướng dẫn khẩn cấp ở trên và các mục gốc từ sách bên dưới.',
                    offlineRagOnly: true,
                  }
                : m
            )
          );
        }
      } catch (err) {
        if (controller.signal.aborted) {
          setChatHistory((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, stopped: true, text: m.text || 'Đã dừng phản hồi theo yêu cầu.' }
                : m
            )
          );
        } else {
          const msg = err instanceof Error ? err.message : 'Lỗi không xác định khi gọi Gemini API.';
          setChatHistory((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    error: msg,
                    text: m.text || 'Không nhận được phản hồi từ Gemini. Bạn vẫn có thể bấm xem trực tiếp các mục sách đã tra cứu ở bên dưới.',
                  }
                : m
            )
          );
        }
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [apiKey, chatHistory, isDesktop, prefs.geminiModel, profile, searchEngine, setChatHistory, streaming]
  );

  // Consume pending prompt triggered from "Hỏi AI" button on an entry card
  useEffect(() => {
    if (pendingAiPrompt && !streaming && searchEngine) {
      const { prompt, focusEntryId } = pendingAiPrompt;
      consumePendingAiPrompt();
      void runQuestion(prompt, focusEntryId);
    }
  }, [pendingAiPrompt, streaming, searchEngine, consumePendingAiPrompt, runQuestion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || streaming) return;
    const q = input;
    setInput('');
    void runQuestion(q);
  };

  const handleStop = () => {
    abortRef.current?.abort();
  };

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden">
      {/* Left / Main Chat Column (60% on Desktop >= 1024px) */}
      <div
        className={`flex min-h-0 flex-1 flex-col overflow-hidden ${
          isDesktop ? 'lg:max-w-[60%] lg:border-r' : ''
        }`}
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {/* Status Strip */}
        <div
          className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-2.5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <Sparkles className="h-4 w-4 shrink-0" style={{ color: 'var(--primary)' }} />
            {apiKey ? (
              <span className="truncate font-semibold" style={{ color: 'var(--emerald-text)' }}>
                Gemini · {prefs.geminiModel}
              </span>
            ) : (
              <span className="truncate font-semibold" style={{ color: 'var(--emerald-text)' }}>
                Gemini qua máy chủ ấn bản · {prefs.geminiModel}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {!apiKey && (
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-full px-3 text-xs font-semibold"
                style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                <KeyRound className="h-3.5 w-3.5" />
                Dùng khóa riêng
              </button>
            )}
            {chatHistory.length > 0 && !streaming && (
              <button
                type="button"
                onClick={() => {
                  setChatHistory([]);
                  setLiveSafety(null);
                  showToast('Đã xóa lịch sử trò chuyện.');
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Xóa lịch sử trò chuyện"
                title="Cuộc trò chuyện mới"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="scroll-region flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {/* Active Step 0 Safety Banner (Always shown offline-first) */}
          {liveSafety && liveSafety.triggered && (
            <div
              className="rounded-2xl border-2 p-4"
              style={{
                borderColor: liveSafety.category === 'legal' ? 'var(--amber-accent)' : 'var(--crimson-solid)',
                background: liveSafety.category === 'legal' ? 'var(--bg-amber-soft)' : 'var(--bg-crimson-soft)',
              }}
              role="alert"
            >
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: liveSafety.category === 'legal' ? 'var(--amber-text)' : 'var(--crimson-text)' }}
                />
                <div className="min-w-0 flex-1 space-y-2">
                  <div
                    className="text-sm font-bold"
                    style={{ color: liveSafety.category === 'legal' ? 'var(--amber-text)' : 'var(--crimson-text)' }}
                  >
                    {liveSafety.title}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {liveSafety.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {liveSafety.hotlines.map((h) => (
                      <a
                        key={h.number}
                        href={h.tel}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-xs font-bold"
                        style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {h.label}: {h.number}
                      </a>
                    ))}
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {liveSafety.urgentActions.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                  {liveSafety.forcedEntryIds.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {liveSafety.forcedEntryIds.map((id) => {
                        const e = entryMap.get(id);
                        if (!e) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleOpenCitation(id)}
                            className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
                            style={{
                              background: 'var(--bg-surface)',
                              borderColor: 'var(--border-control)',
                              color: 'var(--primary)',
                            }}
                          >
                            Mở Phần {e.ch}, Mục {e.n} →
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Empty State Onboarding */}
          {chatHistory.length === 0 ? (
            <div className="mx-auto max-w-xl space-y-4 py-4">
              <div
                className="rounded-2xl border p-4"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <h2 className="text-base font-bold">Trợ lý tra cứu «Cẩm nang sống đáng giá»</h2>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Mỗi câu hỏi đều được hệ thống tra cứu cục bộ trong <strong>772 mục</strong> & <strong>9 bài chuyên sâu</strong> trước, sau đó tổng hợp đúng quy tắc <code>SKILL.md</code> — không bịa số liệu, tách riêng 4 loại lợi ích và hậu kiểm mọi trích dẫn.
                </p>

                {!apiKey && (
                  <div
                    className="mt-3 rounded-xl border p-3 text-xs leading-relaxed"
                    style={{ background: 'var(--bg-petrol-tint)', borderColor: 'var(--primary)' }}
                  >
                    <div className="font-bold" style={{ color: 'var(--primary)' }}>
                      AI sẵn sàng ngay, không cần API Key
                    </div>
                    <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                      Ứng dụng đã có khóa mặc định chạy qua máy chủ của ấn bản, bạn cứ gõ câu hỏi ngay bên dưới. Nếu muốn dùng quota riêng, vào <strong>Cài đặt</strong> gắn Gemini API Key miễn phí từ Google AI Studio.
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Câu hỏi gợi ý
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {SAMPLE_PROMPTS.map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => void runQuestion(sp)}
                      className="min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium leading-snug transition-colors hover:border-[var(--primary)]"
                      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                    >
                      {sp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Chat Messages */
            chatHistory.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div
                      className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm leading-relaxed"
                      style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              }

              const retrievedIds = msg.retrievedEntryIds || [];
              const citeCheck = validateCitations(msg.text, retrievedIds, entryMap);
              const showChinaWarning =
                citeCheck.hasChinaOnlyCited ||
                (msg.offlineRagOnly && retrievedIds.some((id) => entryMap.get(id)?.chinaOnly));

              return (
                <div key={msg.id} className="space-y-2.5">
                  <div
                    className="rounded-2xl rounded-tl-sm border p-4"
                    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    {/* Retrieved Context Disclosure */}
                    {retrievedIds.length > 0 && (
                      <details
                        className="mb-3 rounded-xl border px-3 py-2 text-xs"
                        style={{ background: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                        open={Boolean(msg.offlineRagOnly)}
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-semibold">
                          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--primary)' }}>
                            <BookOpen className="h-3.5 w-3.5" />
                            Mục sách đối chiếu ({retrievedIds.length} mục
                            {msg.retrievedDocIds?.length ? ` · ${msg.retrievedDocIds.length} bài dài` : ''})
                          </span>
                          <ChevronDown className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
                        </summary>
                        <div className="mt-2.5 space-y-2">
                          {retrievedIds.slice(0, msg.offlineRagOnly ? 6 : 8).map((id) => {
                            const e = entryMap.get(id);
                            if (!e) return null;
                            const inCl = Boolean(checklist[id]);
                            return (
                              <div
                                key={id}
                                className="flex items-start justify-between gap-2 rounded-lg border p-2.5"
                                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                              >
                                <button
                                  type="button"
                                  onClick={() => handleOpenCitation(id)}
                                  className="min-w-0 flex-1 text-left"
                                >
                                  <div className="font-mono text-[11px] font-bold" style={{ color: 'var(--primary)' }}>
                                    Phần {e.ch}, Mục {e.n}
                                  </div>
                                  <div className="text-xs font-semibold leading-snug">{e.title}</div>
                                  <div className="mt-1 flex flex-wrap gap-1">
                                    <EvidenceBadge grade={e.grade} />
                                    <RatioBadge ratio={e.ratio} />
                                  </div>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!inCl) {
                                      setChecklistStatus(id, 'todo');
                                      showToast('Đã thêm vào Checklist.');
                                    }
                                  }}
                                  className="flex h-9 shrink-0 items-center gap-1 rounded-lg border px-2 text-[11px] font-semibold"
                                  style={{ borderColor: 'var(--border-control)', color: 'var(--primary)' }}
                                >
                                  <BookmarkPlus className="h-3.5 w-3.5" />
                                  {inCl ? 'Đã lưu' : 'Lưu'}
                                </button>
                              </div>
                            );
                          })}
                          {(msg.retrievedDocIds || []).map((cid) => {
                            const chunk = docChunkMap.get(cid);
                            if (!chunk) return null;
                            return (
                              <button
                                key={cid}
                                type="button"
                                onClick={() => openDoc(chunk.slug)}
                                className="block w-full rounded-lg border p-2 text-left text-xs"
                                style={{ background: 'var(--bg-petrol-tint)', borderColor: 'var(--primary)' }}
                              >
                                <span className="font-bold" style={{ color: 'var(--primary)' }}>
                                  Bài chuyên sâu:
                                </span>{' '}
                                {chunk.docTitle} — {chunk.heading} →
                              </button>
                            );
                          })}
                        </div>
                      </details>
                    )}

                    {/* Error Strip */}
                    {msg.error && (
                      <div
                        className="mb-3 flex items-start gap-2 rounded-xl px-3 py-2 text-xs font-medium"
                        style={{ background: 'var(--bg-crimson-soft)', color: 'var(--crimson-text)' }}
                      >
                        <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{msg.error}</span>
                      </div>
                    )}

                    {/* AI Markdown Output — Strict Zero-dangerouslySetInnerHTML */}
                    <div className="prose-nordic text-sm leading-relaxed">
                      {msg.text ? (
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            a: ({ href, children }) => {
                              const safe = sanitizeUrl(href || '');
                              if (!safe) return <span>{children}</span>;
                              return (
                                <a href={safe} target="_blank" rel="noopener noreferrer nofollow">
                                  {children}
                                </a>
                              );
                            },
                          }}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      ) : (
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {streaming && slowThinking && msg.id === chatHistory[chatHistory.length - 1]?.id
                            ? 'Đang suy luận, việc này có thể mất một lúc…'
                            : 'Đang tra cứu và tổng hợp câu trả lời…'}
                        </span>
                      )}
                    </div>

                    {msg.stopped && (
                      <div className="mt-2 text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        (Đã dừng sớm theo yêu cầu)
                      </div>
                    )}

                    {msg.fellBack && msg.modelUsed && (
                      <div className="mt-2 text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        Model chính tạm không khả dụng — câu trả lời này dùng {msg.modelUsed}.
                      </div>
                    )}

                    {/* 3-Tier Post-Validated Citation Chips */}
                    {(citeCheck.validInContext.length > 0 ||
                      citeCheck.validOutsideContext.length > 0 ||
                      citeCheck.hallucinated.length > 0) && (
                      <div className="mt-3 space-y-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                        <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          Trích dẫn đã kiểm chứng
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {citeCheck.validInContext.map((id) => {
                            const e = entryMap.get(id);
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => handleOpenCitation(id)}
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-full px-2.5 text-xs font-semibold"
                                style={{ background: 'var(--bg-petrol-tint)', color: 'var(--primary)' }}
                              >
                                Phần {e?.ch}, Mục {e?.n}
                              </button>
                            );
                          })}
                          {citeCheck.validOutsideContext.map((id) => {
                            const e = entryMap.get(id);
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => handleOpenCitation(id)}
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-full border px-2.5 text-xs font-semibold"
                                style={{ borderColor: 'var(--amber-accent)', color: 'var(--amber-text)' }}
                                title="Mục có trong sách nhưng nằm ngoài ngữ cảnh gửi AI — hãy bấm đối chiếu trực tiếp"
                              >
                                Phần {e?.ch}, Mục {e?.n} (tự đối chiếu)
                              </button>
                            );
                          })}
                          {citeCheck.hallucinated.map((id) => (
                            <span
                              key={id}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-full px-2.5 text-xs font-semibold"
                              style={{ background: 'var(--bg-crimson-soft)', color: 'var(--crimson-text)' }}
                            >
                              <AlertTriangle className="h-3.5 w-3.5" />
                              Mục {id} không có trong sách
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Hậu kiểm mức chứng cứ: câu trả lời ghi hạng khác sách thì cảnh báo tại chỗ */}
                    {citeCheck.gradeMismatches.length > 0 && (
                      <div
                        className="mt-3 flex items-start gap-2 rounded-xl px-3 py-2 text-[11px] leading-relaxed"
                        style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
                      >
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          Kiểm chứng tự động phát hiện mức chứng cứ ghi chưa khớp sách:{' '}
                          {citeCheck.gradeMismatches
                            .map((g) => {
                              const e = entryMap.get(g.id);
                              const label = e ? `Phần ${e.ch}, Mục ${e.n}` : `Mục ${g.id}`;
                              return `${label} (câu trả lời ghi ${g.claimed}, sách ghi ${g.actual})`;
                            })
                            .join('; ')}
                          . Hãy bấm mở mục gốc để đối chiếu.
                        </span>
                      </div>
                    )}

                    {/* Mandatory UI-enforced China-only Jurisdiction Reminder */}
                    {showChinaWarning && (
                      <div
                        className="mt-3 flex items-start gap-2 rounded-xl px-3 py-2 text-[11px] leading-relaxed"
                        style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
                      >
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          Lưu ý địa phương: Có mục được trích dẫn mang nhãn «Chỉ áp dụng ở Trung Quốc». Nếu bạn sống tại Việt Nam, hãy áp dụng nguyên lý chung và tự kiểm tra điều luật, mức tiền, tổng đài địa phương.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Bottom Chat Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex shrink-0 items-end gap-2 border-t px-3 py-2.5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Hỏi tình huống đời sống (vd: có nên ký bảo lãnh không)…"
            className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border px-3.5 py-2.5 text-base leading-snug"
            style={{
              background: 'var(--bg-subtle)',
              borderColor: 'var(--border-control)',
              color: 'var(--text-primary)',
            }}
            aria-label="Nhập câu hỏi cho trợ lý tra sách"
          />

          {streaming ? (
            <button
              type="button"
              onClick={handleStop}
              className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold"
              style={{ background: 'var(--crimson-solid)', color: '#ffffff' }}
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Dừng
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-opacity disabled:opacity-40"
              style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
              aria-label="Gửi câu hỏi"
            >
              <Send className="h-4 w-4" />
            </button>
          )}
        </form>
      </div>

      {/* Desktop Right Live Citation Reference Panel (>= 1024px) */}
      {isDesktop && (
        <div className="hidden min-h-0 flex-1 overflow-hidden lg:block">
          {desktopRefEntryId ? (
            <EntryDetailView entryId={desktopRefEntryId} isOverlay={false} />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <BookOpen className="h-8 w-8" style={{ color: 'var(--text-muted)' }} />
              <div className="mt-2 text-sm font-semibold">Khung đối chiếu nguyên văn sách</div>
              <p className="mt-1 max-w-xs text-xs" style={{ color: 'var(--text-muted)' }}>
                Khi AI trả lời, bấm vào bất kỳ chip «Phần X, Mục Y» nào để đối chiếu số liệu và nguồn gốc ngay bên cạnh.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
