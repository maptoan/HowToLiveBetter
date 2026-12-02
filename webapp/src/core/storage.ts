import { DEFAULT_PROFILE } from './profile';
import { DEFAULT_GEMINI_MODEL, normalizeGeminiModel } from './gemini';
import type {
  AppBackupPayload,
  ChatMessage,
  ChecklistItem,
  ChecklistStatus,
  KeyStorageMode,
  SelfCheckAnswer,
  SelfCheckState,
  UserPreferences,
  UserProfile,
} from './types';

export interface StorageAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  keys(): Promise<string[]>;
  clear(): Promise<void>;
}

export interface SecretStorageAdapter {
  getApiKey(): Promise<string | null>;
  setApiKey(key: string, mode: KeyStorageMode): Promise<void>;
  clearApiKey(): Promise<void>;
  getActiveMode(): KeyStorageMode;
}

export const STORAGE_KEYS = {
  PROFILE: 'ldg_v1_profile',
  SELFCHECK: 'ldg_v1_selfcheck',
  CHECKLIST: 'ldg_v1_checklist',
  PREFS: 'ldg_v1_prefs',
  CHAT: 'ldg_v1_chat',
} as const;

export const SECRET_KEY_NAME = 'ldg_v1_gemini_key';
export const THEME_FAST_KEY = 'ldg_theme';

export const DEFAULT_PREFS: UserPreferences = {
  theme: 'system',
  fontScale: 'md',
  geminiModel: DEFAULT_GEMINI_MODEL,
  keyStorageMode: 'local',
  hideWelcomeCard: false,
};

export const DEFAULT_SELFCHECK: SelfCheckState = {
  answers: {},
  disabledMods: [],
  includeCnInstitution: false,
};

export function createMemoryStorageAdapter(): StorageAdapter {
  const map = new Map<string, unknown>();
  return {
    async get<T>(key: string) {
      return (map.has(key) ? (map.get(key) as T) : null);
    },
    async set<T>(key: string, value: T) {
      map.set(key, value);
    },
    async remove(key: string) {
      map.delete(key);
    },
    async keys() {
      return [...map.keys()];
    },
    async clear() {
      map.clear();
    },
  };
}

export function createIndexedDbStorageAdapter(): StorageAdapter {
  const memFallback = createMemoryStorageAdapter();
  let idbModPromise: Promise<typeof import('idb-keyval') | null> | null = null;

  const getIdb = async () => {
    if (typeof indexedDB === 'undefined') return null;
    if (!idbModPromise) {
      idbModPromise = import('idb-keyval').catch(() => null);
    }
    return idbModPromise;
  };

  return {
    async get<T>(key: string): Promise<T | null> {
      const idb = await getIdb();
      if (!idb) return memFallback.get<T>(key);
      try {
        const val = await idb.get<T>(key);
        return val === undefined ? null : val;
      } catch {
        return memFallback.get<T>(key);
      }
    },
    async set<T>(key: string, value: T): Promise<void> {
      const idb = await getIdb();
      if (!idb) return memFallback.set(key, value);
      try {
        await idb.set(key, value);
      } catch {
        await memFallback.set(key, value);
      }
    },
    async remove(key: string): Promise<void> {
      const idb = await getIdb();
      if (!idb) return memFallback.remove(key);
      try {
        await idb.del(key);
      } catch {
        await memFallback.remove(key);
      }
    },
    async keys(): Promise<string[]> {
      const idb = await getIdb();
      if (!idb) return memFallback.keys();
      try {
        const ks = await idb.keys();
        return ks.map(String);
      } catch {
        return memFallback.keys();
      }
    },
    async clear(): Promise<void> {
      const idb = await getIdb();
      if (!idb) return memFallback.clear();
      try {
        await idb.clear();
      } catch {
        await memFallback.clear();
      }
    },
  };
}

export function createSecretStorageAdapter(): SecretStorageAdapter {
  let memKey: string | null = null;
  let memMode: KeyStorageMode = 'local';

  return {
    async getApiKey(): Promise<string | null> {
      if (typeof window === 'undefined') return memKey;
      try {
        const s = window.sessionStorage?.getItem(SECRET_KEY_NAME);
        if (s) return s;
        const l = window.localStorage?.getItem(SECRET_KEY_NAME);
        return l || null;
      } catch {
        return memKey;
      }
    },
    async setApiKey(key: string, mode: KeyStorageMode): Promise<void> {
      const trimmed = key.trim();
      memKey = trimmed || null;
      memMode = mode;
      if (typeof window === 'undefined') return;
      try {
        window.sessionStorage?.removeItem(SECRET_KEY_NAME);
        window.localStorage?.removeItem(SECRET_KEY_NAME);
        if (!trimmed) return;
        if (mode === 'session') {
          window.sessionStorage?.setItem(SECRET_KEY_NAME, trimmed);
        } else {
          window.localStorage?.setItem(SECRET_KEY_NAME, trimmed);
        }
      } catch {
        // Fallback already stored in memKey
      }
    },
    async clearApiKey(): Promise<void> {
      memKey = null;
      if (typeof window === 'undefined') return;
      try {
        window.sessionStorage?.removeItem(SECRET_KEY_NAME);
        window.localStorage?.removeItem(SECRET_KEY_NAME);
      } catch {
        // Ignore
      }
    },
    getActiveMode(): KeyStorageMode {
      if (typeof window === 'undefined') return memMode;
      try {
        if (window.sessionStorage?.getItem(SECRET_KEY_NAME)) return 'session';
        if (window.localStorage?.getItem(SECRET_KEY_NAME)) return 'local';
      } catch {
        // Ignore
      }
      return memMode;
    },
  };
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return false;
  try {
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

const VALID_CHECKLIST_STATUS = new Set<ChecklistStatus>(['todo', 'tracking', 'done', 'skipped']);
const VALID_SC_ANSWER = new Set<SelfCheckAnswer>(['y', 'n', 's']);
const API_KEY_LEAK_RE = /AIza[0-9A-Za-z_-]{20,}/;

/**
 * Strict allowlist Export JSON — GUARANTEES zero API Key leakage.
 */
export function exportBackupJson(data: {
  profile: UserProfile;
  selfCheck: SelfCheckState;
  checklist: Record<string, ChecklistItem>;
  preferences: UserPreferences;
}): string {
  const safeChecklist: Record<string, ChecklistItem> = {};
  for (const [id, item] of Object.entries(data.checklist || {})) {
    if (!item || !VALID_CHECKLIST_STATUS.has(item.status)) continue;
    const cleanNote = typeof item.note === 'string' ? item.note.slice(0, 1000) : undefined;
    if (cleanNote && API_KEY_LEAK_RE.test(cleanNote)) {
      throw new Error('Phát hiện chuỗi giống API Key trong ghi chú. Vui lòng xóa khỏi ghi chú trước khi xuất.');
    }
    safeChecklist[id] = {
      entryId: String(item.entryId || id),
      status: item.status,
      ...(cleanNote ? { note: cleanNote } : {}),
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
    };
  }

  const payload: AppBackupPayload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    profile: {
      ...(typeof data.profile.age === 'number' ? { age: data.profile.age } : {}),
      ...(data.profile.sex === 'm' || data.profile.sex === 'f' ? { sex: data.profile.sex } : {}),
      pregnant: Boolean(data.profile.pregnant),
      infantUnder3: Boolean(data.profile.infantUnder3),
      child3to18: Boolean(data.profile.child3to18),
      elderCare: Boolean(data.profile.elderCare),
    },
    selfCheck: {
      answers: Object.fromEntries(
        Object.entries(data.selfCheck.answers || {}).filter(([, v]) => VALID_SC_ANSWER.has(v))
      ),
      disabledMods: Array.isArray(data.selfCheck.disabledMods)
        ? data.selfCheck.disabledMods.map(String).slice(0, 16)
        : [],
      includeCnInstitution: Boolean(data.selfCheck.includeCnInstitution),
    },
    checklist: safeChecklist,
    preferences: {
      theme: ['system', 'light', 'dark'].includes(data.preferences.theme)
        ? data.preferences.theme
        : 'system',
      fontScale: ['sm', 'md', 'lg'].includes(data.preferences.fontScale)
        ? data.preferences.fontScale
        : 'md',
      geminiModel:
        typeof data.preferences.geminiModel === 'string' &&
        /^[a-zA-Z0-9._-]+$/.test(data.preferences.geminiModel)
          ? normalizeGeminiModel(data.preferences.geminiModel)
          : DEFAULT_PREFS.geminiModel,
      keyStorageMode: data.preferences.keyStorageMode === 'session' ? 'session' : 'local',
      hideWelcomeCard: Boolean(data.preferences.hideWelcomeCard),
    },
  };

  const serialized = JSON.stringify(payload, null, 2);
  if (API_KEY_LEAK_RE.test(serialized)) {
    throw new Error('Phát hiện khả năng rò rỉ khóa API trong tệp sao lưu — đã chặn xuất.');
  }
  return serialized;
}

/**
 * Strict allowlist Import JSON — drops unknown properties, prototype pollution keys, and oversized files.
 */
export function importBackupJson(rawText: string): Omit<AppBackupPayload, 'exportedAt'> {
  if (typeof rawText !== 'string' || rawText.length > 2 * 1024 * 1024) {
    throw new Error('Tệp sao lưu không hợp lệ hoặc vượt quá giới hạn 2 MB.');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Không thể đọc định dạng JSON của tệp sao lưu.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Cấu trúc tệp sao lưu không đúng.');
  }
  const obj = parsed as Record<string, unknown>;
  if (obj.schemaVersion !== 1) {
    throw new Error('Phiên bản sao lưu không được hỗ trợ.');
  }

  const rawProfile = (obj.profile && typeof obj.profile === 'object' ? obj.profile : {}) as Record<string, unknown>;
  const ageNum = typeof rawProfile.age === 'number' && Number.isInteger(rawProfile.age) && rawProfile.age >= 0 && rawProfile.age <= 120
    ? rawProfile.age
    : undefined;
  const profile: UserProfile = {
    ...DEFAULT_PROFILE,
    ...(ageNum !== undefined ? { age: ageNum } : {}),
    ...(rawProfile.sex === 'm' || rawProfile.sex === 'f' ? { sex: rawProfile.sex } : {}),
    pregnant: Boolean(rawProfile.pregnant),
    infantUnder3: Boolean(rawProfile.infantUnder3),
    child3to18: Boolean(rawProfile.child3to18),
    elderCare: Boolean(rawProfile.elderCare),
  };

  const rawSc = (obj.selfCheck && typeof obj.selfCheck === 'object' ? obj.selfCheck : {}) as Record<string, unknown>;
  const answers: Record<string, SelfCheckAnswer> = {};
  if (rawSc.answers && typeof rawSc.answers === 'object' && !Array.isArray(rawSc.answers)) {
    for (const [k, v] of Object.entries(rawSc.answers as Record<string, unknown>)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      if (typeof v === 'string' && VALID_SC_ANSWER.has(v as SelfCheckAnswer)) {
        answers[k.slice(0, 64)] = v as SelfCheckAnswer;
      }
    }
  }
  const selfCheck: SelfCheckState = {
    answers,
    disabledMods: Array.isArray(rawSc.disabledMods)
      ? rawSc.disabledMods.filter((x): x is string => typeof x === 'string').slice(0, 16)
      : [],
    includeCnInstitution: Boolean(rawSc.includeCnInstitution),
  };

  const checklist: Record<string, ChecklistItem> = {};
  if (obj.checklist && typeof obj.checklist === 'object' && !Array.isArray(obj.checklist)) {
    for (const [k, v] of Object.entries(obj.checklist as Record<string, unknown>)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      if (!/^\d{1,2}-\d{1,3}$/.test(k)) continue;
      if (!v || typeof v !== 'object') continue;
      const item = v as Record<string, unknown>;
      if (typeof item.status !== 'string' || !VALID_CHECKLIST_STATUS.has(item.status as ChecklistStatus)) continue;
      checklist[k] = {
        entryId: k,
        status: item.status as ChecklistStatus,
        ...(typeof item.note === 'string' && item.note.trim() ? { note: item.note.trim().slice(0, 1000) } : {}),
        updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt.slice(0, 40) : new Date().toISOString(),
      };
    }
  }

  const rawPrefs = (obj.preferences && typeof obj.preferences === 'object' ? obj.preferences : {}) as Record<string, unknown>;
  const preferences: UserPreferences = {
    theme: rawPrefs.theme === 'light' || rawPrefs.theme === 'dark' || rawPrefs.theme === 'system'
      ? rawPrefs.theme
      : DEFAULT_PREFS.theme,
    fontScale: rawPrefs.fontScale === 'sm' || rawPrefs.fontScale === 'md' || rawPrefs.fontScale === 'lg'
      ? rawPrefs.fontScale
      : DEFAULT_PREFS.fontScale,
    geminiModel:
      typeof rawPrefs.geminiModel === 'string' && /^[a-zA-Z0-9._-]+$/.test(rawPrefs.geminiModel)
        ? normalizeGeminiModel(rawPrefs.geminiModel)
        : DEFAULT_PREFS.geminiModel,
    keyStorageMode: rawPrefs.keyStorageMode === 'session' ? 'session' : 'local',
    hideWelcomeCard: Boolean(rawPrefs.hideWelcomeCard),
  };

  return { schemaVersion: 1, profile, selfCheck, checklist, preferences };
}

export const appStorage = createIndexedDbStorageAdapter();
export const secretStorage = createSecretStorageAdapter();

export async function loadChatHistory(): Promise<ChatMessage[]> {
  const saved = await appStorage.get<ChatMessage[]>(STORAGE_KEYS.CHAT);
  return Array.isArray(saved) ? saved.slice(-40) : [];
}

export async function saveChatHistory(messages: ChatMessage[]): Promise<void> {
  await appStorage.set(STORAGE_KEYS.CHAT, messages.slice(-40));
}
