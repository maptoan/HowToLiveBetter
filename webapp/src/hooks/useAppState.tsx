import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadCorpusIndex, loadDocsIndex, loadGlossary } from '../core/corpus';
import { platform } from '../core/platform';
import { DEFAULT_PROFILE } from '../core/profile';
import { createSearchEngine, type SearchEngine } from '../core/search';
import {
  appStorage,
  DEFAULT_PREFS,
  DEFAULT_SELFCHECK,
  importBackupJson,
  loadChatHistory,
  requestPersistentStorage,
  saveChatHistory,
  secretStorage,
  STORAGE_KEYS,
  THEME_FAST_KEY,
} from '../core/storage';
import type {
  ChatMessage,
  ChecklistItem,
  ChecklistStatus,
  CorpusIndex,
  CorpusIndexEntry,
  DocsIndex,
  GlossaryItem,
  KeyStorageMode,
  SelfCheckAnswer,
  SelfCheckState,
  TabId,
  ThemeMode,
  UserPreferences,
  UserProfile,
} from '../core/types';

export type OverlayItem =
  | { type: 'entry'; entryId: string }
  | { type: 'doc'; slug: string }
  | { type: 'sos' }
  | { type: 'profile' };

interface AppStateValue {
  ready: boolean;
  loadError: string | null;
  corpus: CorpusIndex | null;
  docsIndex: DocsIndex | null;
  glossary: GlossaryItem[];
  entryMap: Map<string, CorpusIndexEntry>;
  validEntryIds: Set<string>;
  searchEngine: SearchEngine | null;

  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  showWelcome: boolean;
  openWelcome: () => void;
  dismissWelcome: (targetTab?: TabId, options?: { searchQuery?: string }) => void;
  pendingSearchQuery: string | null;
  consumePendingSearchQuery: () => string | null;
  overlayStack: OverlayItem[];
  openEntry: (entryId: string) => void;
  openDoc: (slug: string) => void;
  openSos: () => void;
  openProfile: () => void;
  popOverlay: () => void;
  closeAllOverlays: () => void;

  /** Desktop split-pane selected entry on Tab 1 */
  selectedDesktopEntryId: string | null;
  setSelectedDesktopEntryId: (id: string | null) => void;
  /** Jump to Tab 1 filtered to a specific chapter */
  jumpChapter: number | null;
  openChapterInExplore: (ch: number) => void;
  clearJumpChapter: () => void;

  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;

  selfCheck: SelfCheckState;
  setSelfCheckAnswer: (qid: string, ans: SelfCheckAnswer | undefined) => void;
  toggleSelfCheckMod: (mod: string) => void;
  setIncludeCnInstitution: (val: boolean) => void;
  resetSelfCheck: () => void;

  checklist: Record<string, ChecklistItem>;
  setChecklistStatus: (entryId: string, status: ChecklistStatus | null) => void;
  setChecklistNote: (entryId: string, note: string) => void;
  bulkAddChecklist: (entryIds: string[]) => number;

  prefs: UserPreferences;
  updatePrefs: (patch: Partial<UserPreferences>) => void;
  toggleQuickTheme: () => void;
  isDarkActive: boolean;

  apiKey: string | null;
  saveApiKey: (key: string, mode: KeyStorageMode) => Promise<void>;
  clearApiKey: () => Promise<void>;

  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  pendingAiPrompt: { prompt: string; focusEntryId?: string } | null;
  consumePendingAiPrompt: () => void;
  askAiAboutEntry: (entry: CorpusIndexEntry) => void;

  importAllBackup: (rawJson: string) => Promise<void>;
  resetAllData: () => Promise<void>;
  toast: string | null;
  showToast: (msg: string) => void;
}

const VALID_TABS = new Set<TabId>(['explore', 'selfcheck', 'ai', 'checklist', 'settings']);

function parseInitialHash(): { tab: TabId; overlay: OverlayItem | null } {
  if (typeof window === 'undefined') return { tab: 'explore', overlay: null };
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { tab: 'explore', overlay: null };
  if (raw.startsWith('entry/')) {
    return { tab: 'explore', overlay: { type: 'entry', entryId: raw.slice(6) } };
  }
  if (raw.startsWith('doc/')) {
    return { tab: 'explore', overlay: { type: 'doc', slug: raw.slice(4).split('?')[0] } };
  }
  const [tabPart, queryPart] = raw.split('?');
  const tab: TabId = VALID_TABS.has(tabPart as TabId) ? (tabPart as TabId) : 'explore';
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const entry = params.get('entry');
    if (entry) return { tab, overlay: { type: 'entry', entryId: entry } };
    const doc = params.get('doc');
    if (doc) return { tab, overlay: { type: 'doc', slug: doc } };
    if (params.get('sheet') === 'sos') return { tab, overlay: { type: 'sos' } };
    if (params.get('sheet') === 'profile') return { tab, overlay: { type: 'profile' } };
  }
  return { tab, overlay: null };
}

function isSameOverlay(a: OverlayItem | null, b: OverlayItem | null): boolean {
  if (a === b) return true;
  if (!a || !b || a.type !== b.type) return false;
  if (a.type === 'entry' && b.type === 'entry') return a.entryId === b.entryId;
  if (a.type === 'doc' && b.type === 'doc') return a.slug === b.slug;
  return true; // 'sos' / 'profile' carry no id
}

function resolveDark(theme: ThemeMode): boolean {
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

const AppStateContext = createContext<AppStateValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => parseInitialHash(), []);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [corpus, setCorpus] = useState<CorpusIndex | null>(null);
  const [docsIndex, setDocsIndex] = useState<DocsIndex | null>(null);
  const [glossary, setGlossary] = useState<GlossaryItem[]>([]);

  const [activeTab, setActiveTabState] = useState<TabId>(initial.tab);
  const [showWelcome, setShowWelcome] = useState(false);
  const [pendingSearchQuery, setPendingSearchQuery] = useState<string | null>(null);
  const [overlayStack, setOverlayStack] = useState<OverlayItem[]>(
    initial.overlay ? [initial.overlay] : []
  );
  const [selectedDesktopEntryId, setSelectedDesktopEntryId] = useState<string | null>(null);
  const [jumpChapter, setJumpChapter] = useState<number | null>(null);

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [selfCheck, setSelfCheck] = useState<SelfCheckState>(DEFAULT_SELFCHECK);
  const [checklist, setChecklist] = useState<Record<string, ChecklistItem>>({});
  const [prefs, setPrefs] = useState<UserPreferences>(DEFAULT_PREFS);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [chatHistory, setChatHistoryState] = useState<ChatMessage[]>([]);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<{ prompt: string; focusEntryId?: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isDarkActive, setIsDarkActive] = useState(() => resolveDark(DEFAULT_PREFS.theme));

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Load corpus + persistent state in parallel on boot
  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        const [cIdx, dIdx, glData, savedProfile, savedSc, savedCl, savedPrefs, savedKey, savedChat] =
          await Promise.all([
            loadCorpusIndex(),
            loadDocsIndex(),
            loadGlossary(),
            appStorage.get<UserProfile>(STORAGE_KEYS.PROFILE),
            appStorage.get<SelfCheckState>(STORAGE_KEYS.SELFCHECK),
            appStorage.get<Record<string, ChecklistItem>>(STORAGE_KEYS.CHECKLIST),
            appStorage.get<UserPreferences>(STORAGE_KEYS.PREFS),
            secretStorage.getApiKey(),
            loadChatHistory(),
          ]);
        if (cancelled) return;
        setCorpus(cIdx);
        setDocsIndex(dIdx);
        setGlossary(glData.items);
        if (cIdx.entries[0]) setSelectedDesktopEntryId(cIdx.entries[0].id);
        if (savedProfile) setProfile({ ...DEFAULT_PROFILE, ...savedProfile });
        if (savedSc) setSelfCheck({ ...DEFAULT_SELFCHECK, ...savedSc });
        if (savedCl) setChecklist(savedCl);
        if (savedPrefs) setPrefs({ ...DEFAULT_PREFS, ...savedPrefs });
        if (savedKey) setApiKey(savedKey);
        if (savedChat.length) setChatHistoryState(savedChat);

        const rawHash = typeof window !== 'undefined' ? window.location.hash : '';
        const isDefaultEntry = !initial.overlay && (!rawHash || rawHash === '#explore');
        const hasExistingUsage =
          Boolean(savedSc && Object.keys(savedSc.answers || {}).length > 0) ||
          Boolean(savedCl && Object.keys(savedCl).length > 0);
        if (isDefaultEntry && !savedPrefs?.hideWelcomeCard && !hasExistingUsage) {
          setShowWelcome(true);
        }

        setReady(true);
      } catch (err) {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Lỗi tải dữ liệu sách.');
        }
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  // Apply theme & fontScale to <html>
  useEffect(() => {
    const apply = () => {
      const dark = resolveDark(prefs.theme);
      setIsDarkActive(dark);
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.setAttribute('data-font-scale', prefs.fontScale);
      try {
        localStorage.setItem(THEME_FAST_KEY, prefs.theme);
      } catch {
        // Ignore
      }
    };
    apply();
    if (prefs.theme === 'system' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
  }, [prefs.theme, prefs.fontScale]);

  // Reconcile app state from the URL hash when the user navigates with the
  // browser back/forward buttons or opens a link while the app is already
  // open. This replaces the old popstate handler, which blindly popped one
  // overlay on EVERY popstate — including the popstate Chrome fires when
  // location.hash is merely assigned to another entry (which wrongly closed
  // the overlay instead of switching it). The app previously also read the
  // hash only once at mount, so a hash change while open was ignored.
  // Both `hashchange` and `popstate` fire on a hash assignment (popstate
  // first), so the second call must be a no-op: the functional updates below
  // return the previous state unchanged when the parsed state already
  // matches, and same-value setState calls bail out. Reconcile only reads
  // the hash and never writes it, so it cannot loop through syncHash.
  const reconcileFromHash = useCallback(() => {
    const { tab, overlay } = parseInitialHash();
    setActiveTabState((prevTab) => (prevTab === tab ? prevTab : tab));
    setOverlayStack((prev) => {
      const prevTop = prev[prev.length - 1] || null;
      if (isSameOverlay(prevTop, overlay)) return prev;
      return overlay ? [overlay] : [];
    });
    if (overlay?.type === 'entry') setSelectedDesktopEntryId(overlay.entryId);
    if (overlay) setShowWelcome(false);
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', reconcileFromHash);
    window.addEventListener('popstate', reconcileFromHash);
    return () => {
      window.removeEventListener('hashchange', reconcileFromHash);
      window.removeEventListener('popstate', reconcileFromHash);
    };
  }, [reconcileFromHash]);

  const syncHash = useCallback((tab: TabId, top: OverlayItem | null, push = false) => {
    if (typeof window === 'undefined') return;
    let hash = `#${tab}`;
    if (top?.type === 'entry') hash = `#${tab}?entry=${top.entryId}`;
    else if (top?.type === 'doc') hash = `#${tab}?doc=${top.slug}`;
    else if (top?.type === 'sos') hash = `#${tab}?sheet=sos`;
    else if (top?.type === 'profile') hash = `#${tab}?sheet=profile`;
    if (window.location.hash !== hash) {
      try {
        if (push) window.history.pushState({ ldgOverlay: true }, '', hash);
        else window.history.replaceState(null, '', hash);
      } catch {
        window.location.hash = hash;
      }
    }
  }, []);

  const updatePrefs = useCallback((patch: Partial<UserPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      void appStorage.set(STORAGE_KEYS.PREFS, next);
      void requestPersistentStorage();
      return next;
    });
  }, []);

  const setActiveTab = useCallback(
    (tab: TabId) => {
      setShowWelcome(false);
      setActiveTabState(tab);
      setOverlayStack([]);
      syncHash(tab, null, false);
    },
    [syncHash]
  );

  const openWelcome = useCallback(() => {
    setOverlayStack([]);
    setShowWelcome(true);
  }, []);

  const dismissWelcome = useCallback(
    (targetTab: TabId = 'explore', options?: { searchQuery?: string }) => {
      setShowWelcome(false);
      updatePrefs({ hideWelcomeCard: true });
      if (options?.searchQuery) {
        setPendingSearchQuery(options.searchQuery);
      }
      setActiveTabState(targetTab);
      setOverlayStack([]);
      syncHash(targetTab, null, false);
    },
    [syncHash, updatePrefs]
  );

  const consumePendingSearchQuery = useCallback(() => {
    const q = pendingSearchQuery;
    if (q !== null) setPendingSearchQuery(null);
    return q;
  }, [pendingSearchQuery]);

  const pushOverlay = useCallback(
    (item: OverlayItem) => {
      setOverlayStack((prev) => {
        const next = [...prev, item];
        syncHash(activeTab, item, true);
        return next;
      });
    },
    [activeTab, syncHash]
  );

  const openEntry = useCallback(
    (entryId: string) => {
      setSelectedDesktopEntryId(entryId);
      pushOverlay({ type: 'entry', entryId });
    },
    [pushOverlay]
  );

  const openDoc = useCallback((slug: string) => pushOverlay({ type: 'doc', slug }), [pushOverlay]);
  const openSos = useCallback(() => pushOverlay({ type: 'sos' }), [pushOverlay]);
  const openProfile = useCallback(() => pushOverlay({ type: 'profile' }), [pushOverlay]);

  const popOverlay = useCallback(() => {
    setOverlayStack((prev) => {
      if (prev.length === 0) return prev;
      const next = prev.slice(0, -1);
      syncHash(activeTab, next[next.length - 1] || null, false);
      return next;
    });
  }, [activeTab, syncHash]);

  const closeAllOverlays = useCallback(() => {
    setOverlayStack([]);
    syncHash(activeTab, null, false);
  }, [activeTab, syncHash]);

  const openChapterInExplore = useCallback(
    (ch: number) => {
      setJumpChapter(ch);
      setActiveTab('explore');
    },
    [setActiveTab]
  );

  const clearJumpChapter = useCallback(() => setJumpChapter(null), []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      void appStorage.set(STORAGE_KEYS.PROFILE, next);
      void requestPersistentStorage();
      return next;
    });
  }, []);

  const setSelfCheckAnswer = useCallback((qid: string, ans: SelfCheckAnswer | undefined) => {
    setSelfCheck((prev) => {
      const answers = { ...prev.answers };
      if (ans === undefined) delete answers[qid];
      else answers[qid] = ans;
      const next = { ...prev, answers };
      void appStorage.set(STORAGE_KEYS.SELFCHECK, next);
      void requestPersistentStorage();
      return next;
    });
  }, []);

  const toggleSelfCheckMod = useCallback((mod: string) => {
    setSelfCheck((prev) => {
      const set = new Set(prev.disabledMods);
      if (set.has(mod)) set.delete(mod);
      else set.add(mod);
      const next = { ...prev, disabledMods: [...set] };
      void appStorage.set(STORAGE_KEYS.SELFCHECK, next);
      return next;
    });
  }, []);

  const setIncludeCnInstitution = useCallback((val: boolean) => {
    setSelfCheck((prev) => {
      const next = { ...prev, includeCnInstitution: val };
      void appStorage.set(STORAGE_KEYS.SELFCHECK, next);
      return next;
    });
  }, []);

  const resetSelfCheck = useCallback(() => {
    setSelfCheck(DEFAULT_SELFCHECK);
    void appStorage.set(STORAGE_KEYS.SELFCHECK, DEFAULT_SELFCHECK);
  }, []);

  const setChecklistStatus = useCallback(
    (entryId: string, status: ChecklistStatus | null) => {
      platform.haptic('light');
      setChecklist((prev) => {
        const next = { ...prev };
        if (status === null) {
          delete next[entryId];
        } else {
          next[entryId] = {
            entryId,
            status,
            note: prev[entryId]?.note,
            updatedAt: new Date().toISOString(),
          };
        }
        void appStorage.set(STORAGE_KEYS.CHECKLIST, next);
        void requestPersistentStorage();
        return next;
      });
    },
    []
  );

  const setChecklistNote = useCallback((entryId: string, note: string) => {
    setChecklist((prev) => {
      const existing = prev[entryId];
      const next = {
        ...prev,
        [entryId]: {
          entryId,
          status: existing?.status || 'todo',
          note: note.slice(0, 1000),
          updatedAt: new Date().toISOString(),
        },
      };
      void appStorage.set(STORAGE_KEYS.CHECKLIST, next);
      return next;
    });
  }, []);

  const bulkAddChecklist = useCallback(
    (entryIds: string[]) => {
      const toAdd = entryIds.filter((id) => !checklist[id]);
      if (toAdd.length === 0) return 0;
      const now = new Date().toISOString();
      setChecklist((prev) => {
        const next = { ...prev };
        for (const id of toAdd) {
          if (!next[id]) next[id] = { entryId: id, status: 'todo', updatedAt: now };
        }
        void appStorage.set(STORAGE_KEYS.CHECKLIST, next);
        void requestPersistentStorage();
        return next;
      });
      return toAdd.length;
    },
    [checklist]
  );

  const toggleQuickTheme = useCallback(() => {
    const nextTheme: ThemeMode = isDarkActive ? 'light' : 'dark';
    updatePrefs({ theme: nextTheme });
    platform.haptic('light');
  }, [isDarkActive, updatePrefs]);

  const saveApiKey = useCallback(
    async (key: string, mode: KeyStorageMode) => {
      await secretStorage.setApiKey(key, mode);
      const trimmed = key.trim() || null;
      setApiKey(trimmed);
      updatePrefs({ keyStorageMode: mode });
    },
    [updatePrefs]
  );

  const clearApiKey = useCallback(async () => {
    await secretStorage.clearApiKey();
    setApiKey(null);
  }, []);

  const setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>> = useCallback((updater) => {
    setChatHistoryState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      void saveChatHistory(next);
      return next;
    });
  }, []);

  const askAiAboutEntry = useCallback(
    (entry: CorpusIndexEntry) => {
      setPendingAiPrompt({
        prompt: `Hãy giải thích rõ hơn và tư vấn áp dụng mục «Phần ${entry.ch}, Mục ${entry.n}: ${entry.title}» vào hoàn cảnh của tôi.`,
        focusEntryId: entry.id,
      });
      setActiveTab('ai');
    },
    [setActiveTab]
  );

  const consumePendingAiPrompt = useCallback(() => setPendingAiPrompt(null), []);

  const importAllBackup = useCallback(async (rawJson: string) => {
    const imported = importBackupJson(rawJson);
    setProfile(imported.profile);
    setSelfCheck(imported.selfCheck);
    setChecklist(imported.checklist);
    setPrefs(imported.preferences);
    await Promise.all([
      appStorage.set(STORAGE_KEYS.PROFILE, imported.profile),
      appStorage.set(STORAGE_KEYS.SELFCHECK, imported.selfCheck),
      appStorage.set(STORAGE_KEYS.CHECKLIST, imported.checklist),
      appStorage.set(STORAGE_KEYS.PREFS, imported.preferences),
    ]);
  }, []);

  const resetAllData = useCallback(async () => {
    await appStorage.clear();
    setProfile(DEFAULT_PROFILE);
    setSelfCheck(DEFAULT_SELFCHECK);
    setChecklist({});
    setPrefs(DEFAULT_PREFS);
    setChatHistoryState([]);
  }, []);

  const entryMap = useMemo(
    () => new Map((corpus?.entries || []).map((e) => [e.id, e])),
    [corpus]
  );
  const validEntryIds = useMemo(() => new Set(entryMap.keys()), [entryMap]);
  const searchEngine = useMemo(() => {
    if (!corpus || !docsIndex) return null;
    return createSearchEngine(corpus.chapters, corpus.entries, docsIndex.chunks);
  }, [corpus, docsIndex]);

  const value: AppStateValue = {
    ready,
    loadError,
    corpus,
    docsIndex,
    glossary,
    entryMap,
    validEntryIds,
    searchEngine,
    activeTab,
    setActiveTab,
    showWelcome,
    openWelcome,
    dismissWelcome,
    pendingSearchQuery,
    consumePendingSearchQuery,
    overlayStack,
    openEntry,
    openDoc,
    openSos,
    openProfile,
    popOverlay,
    closeAllOverlays,
    selectedDesktopEntryId,
    setSelectedDesktopEntryId,
    jumpChapter,
    openChapterInExplore,
    clearJumpChapter,
    profile,
    updateProfile,
    selfCheck,
    setSelfCheckAnswer,
    toggleSelfCheckMod,
    setIncludeCnInstitution,
    resetSelfCheck,
    checklist,
    setChecklistStatus,
    setChecklistNote,
    bulkAddChecklist,
    prefs,
    updatePrefs,
    toggleQuickTheme,
    isDarkActive,
    apiKey,
    saveApiKey,
    clearApiKey,
    chatHistory,
    setChatHistory,
    pendingAiPrompt,
    consumePendingAiPrompt,
    askAiAboutEntry,
    importAllBackup,
    resetAllData,
    toast,
    showToast,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
