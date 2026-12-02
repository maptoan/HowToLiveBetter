export type MoneyTag = '0' | 'it' | 'nhieu';
export type TimeTag = 'it' | 'vua' | 'nhieu';
export type WillTag = 'khong' | 'chut' | 'co';
export type BenefitLevel = 'lon' | 'vua' | 'nho';
export type BenefitLens = 'tu-vong' | 'tien' | 'thoi-gian' | 'tu-do';
export type EvidenceGrade = 'A' | 'B' | 'C';
export type ValueRatio = 'rat-cao' | 'cao' | 'binh-thuong';
export type EntryScope =
  | 'universal'
  | 'universal_vn_law'
  | 'vn_law'
  | 'vn_law_alert'
  | 'principle_cn_ref'
  | 'cn_institution';

export function isChinaOnlyScope(scope: EntryScope): boolean {
  return scope === 'cn_institution' || scope === 'principle_cn_ref';
}

export function isVnLawScope(scope: EntryScope): boolean {
  return scope === 'vn_law' || scope === 'vn_law_alert' || scope === 'universal_vn_law';
}

export interface CostTags {
  money: MoneyTag;
  time: TimeTag;
  will: WillTag;
  level: BenefitLevel;
  lens: BenefitLens;
}

export interface SourceUrl {
  host: string;
  href: string;
}

export interface ParsedSource {
  label: string;
  quote?: string;
  urls: SourceUrl[];
}

export interface ChapterMeta {
  ch: number;
  slug: string;
  title: string;
  summary: string;
  count: number;
}

export interface CorpusIndexEntry {
  id: string;
  ch: number;
  n: number;
  title: string;
  easy: string;
  costShort: string;
  costTags: CostTags;
  costScore: number;
  ratio: ValueRatio;
  grade: EvidenceGrade;
  scope: EntryScope;
  lawDate?: string;
  sourceCount: number;
  who?: string[][];
  chinaOnly?: boolean;
  dispute?: boolean;
  unverified?: boolean;
  crossRefs?: string[];
}

export interface FullEntry {
  id: string;
  ch: number;
  n: number;
  title: string;
  cost: string;
  easy: string;
  benefit: string;
  note: string;
  grade: EvidenceGrade;
  costTags: CostTags;
  costScore: number;
  ratio: ValueRatio;
  who: string[][];
  chinaOnly: boolean;
  scope: EntryScope;
  lawDate?: string;
  dispute: boolean;
  unverified: boolean;
  sources: ParsedSource[];
  crossRefs: string[];
}

export interface ChapterChunk {
  schemaVersion: number;
  ch: number;
  slug: string;
  title: string;
  intro: string;
  entries: Record<string, FullEntry>;
}

export interface CorpusIndex {
  schemaVersion: number;
  meta: {
    sourceDate: string;
    sourceCommit: string;
    lawBaselineDate?: string;
    totalChapters: number;
    totalEntries: number;
    totalDocs: number;
  };
  chapters: ChapterMeta[];
  entries: CorpusIndexEntry[];
}

export interface DocMeta {
  slug: string;
  title: string;
  summary: string;
  chinaOnly: boolean;
  scope?: EntryScope;
  lawDate?: string;
  readMinutes: number;
  hasTable: boolean;
}

export interface DocTocItem {
  level: number;
  id: string;
  text: string;
}

export interface DocFull extends DocMeta {
  schemaVersion: number;
  toc: DocTocItem[];
  content: string;
}

export interface DocRagChunk {
  id: string;
  slug: string;
  docTitle: string;
  heading: string;
  headingId: string;
  chinaOnly: boolean;
  text: string;
}

export interface DocsIndex {
  schemaVersion: number;
  docs: DocMeta[];
  chunks: DocRagChunk[];
}

export interface GlossaryItem {
  term: string;
  aliases: string[];
  definition: string;
}

export interface GlossaryData {
  schemaVersion: number;
  items: GlossaryItem[];
}

export interface UserProfile {
  age?: number;
  sex?: 'm' | 'f';
  pregnant: boolean;
  infantUnder3: boolean;
  child3to18: boolean;
  elderCare: boolean;
}

export type ChecklistStatus = 'todo' | 'tracking' | 'done' | 'skipped';

export interface ChecklistItem {
  entryId: string;
  status: ChecklistStatus;
  note?: string;
  updatedAt: string;
}

export type SelfCheckAnswer = 'y' | 'n' | 's';

export interface SelfCheckState {
  answers: Record<string, SelfCheckAnswer>;
  disabledMods: string[];
  includeCnInstitution?: boolean;
}

export type ThemeMode = 'system' | 'light' | 'dark';
export type FontScale = 'sm' | 'md' | 'lg';
export type KeyStorageMode = 'local' | 'session';

export interface UserPreferences {
  theme: ThemeMode;
  fontScale: FontScale;
  geminiModel: string;
  keyStorageMode: KeyStorageMode;
  hideWelcomeCard?: boolean;
}

export interface AppBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  profile: UserProfile;
  selfCheck: SelfCheckState;
  checklist: Record<string, ChecklistItem>;
  preferences: UserPreferences;
}

export type TabId = 'explore' | 'selfcheck' | 'ai' | 'checklist' | 'settings';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  retrievedEntryIds?: string[];
  retrievedDocIds?: string[];
  safetyCategory?: 'emergency' | 'crisis' | 'legal' | null;
  offlineRagOnly?: boolean;
  stopped?: boolean;
  error?: string;
  /** Model thật sự đã trả lời tin nhắn này (nhãn hiển thị riêng, không nối vào text). */
  modelUsed?: string;
  fellBack?: boolean;
}

export const LENS_LABELS: Record<BenefitLens, string> = {
  'tu-vong': 'Tuổi thọ',
  tien: 'Tiền bạc',
  'thoi-gian': 'Thời gian & sức lực',
  'tu-do': 'Tự do thân thể',
};

export const RATIO_LABELS: Record<ValueRatio, string> = {
  'rat-cao': 'Đáng rất cao',
  cao: 'Đáng cao',
  'binh-thuong': 'Bình thường',
};

export const MONEY_LABELS: Record<MoneyTag, string> = {
  '0': '0đ / Tiết kiệm',
  it: 'Ít tiền',
  nhieu: 'Tốn nhiều tiền',
};

export const TIME_LABELS: Record<TimeTag, string> = {
  it: 'Ít thời gian',
  vua: 'Vài giờ',
  nhieu: 'Tốn hằng ngày',
};

export const WILL_LABELS: Record<WillTag, string> = {
  khong: 'Làm 1 lần xong',
  chut: 'Đổi 1 thói quen',
  co: 'Kiên trì lâu dài',
};

export const LEVEL_LABELS: Record<BenefitLevel, string> = {
  lon: 'Lợi ích lớn',
  vua: 'Lợi ích vừa',
  nho: 'Lợi ích nhỏ',
};
