import { hasAnyProfileInfo, matchesNhom } from './profile';
import { normalizeAccented, normalizeVi } from './sanitize';
import type {
  BenefitLens,
  ChapterMeta,
  CorpusIndexEntry,
  DocRagChunk,
  EvidenceGrade,
  MoneyTag,
  TimeTag,
  UserProfile,
  ValueRatio,
  WillTag,
} from './types';

export interface ExploreFilters {
  query: string;
  chapter: number | null;
  ratios: ValueRatio[];
  grades: EvidenceGrade[];
  lenses: BenefitLens[];
  money: MoneyTag[];
  time: TimeTag[];
  will: WillTag[];
  hideCnInstitution: boolean;
  matchProfileOnly: boolean;
  disputeOnly: boolean;
}

export const DEFAULT_EXPLORE_FILTERS: ExploreFilters = {
  query: '',
  chapter: null,
  ratios: [],
  grades: [],
  lenses: [],
  money: [],
  time: [],
  will: [],
  hideCnInstitution: false,
  matchProfileOnly: false,
  disputeOnly: false,
};

const VI_STOPWORDS = new Set([
  'la', 'va', 'cua', 'cho', 'voi', 'trong', 'ngoai', 'tren', 'duoi', 'khi', 'thi', 'ma',
  'co', 'khong', 'nen', 'duoc', 'bi', 'bi', 'cac', 'nhung', 'mot', 'hai', 'ba', 'nhieu',
  'it', 'rat', 'qua', 'lam', 'di', 'den', 've', 'ra', 'vao', 'len', 'xuong', 'hay', 'hoac',
  'neu', 'vi', 'do', 'tai', 'tu', 'ban', 'toi', 'minh', 'nguoi', 'ai', 'gi', 'nao', 'sao',
  'the', 'nay', 'kia', 'do', 'day', 'nay', 'dang', 'da', 'se', 'cung', 'chi', 'de', 'roi',
  'nhu', 'hon', 'nhat', 'moi', 'viec', 'chuyen', 'nha', 'phai', 'can', 'muon', 'hoi', 'xin',
  'giup', 'xem', 'biet', 'dung', 'sai', 'tot', 'xau', 'bao', 'nhieu', 'lau', 'may',
]);

// Controlled Vietnamese synonym & everyday-language expansion map (plain unaccented keys)
const SYNONYM_MAP: Record<string, string[]> = {
  'sa thai': ['cat giam', 'nghi viec', 'cham dut hop dong', 'boi thuong', 'sa thai'],
  'duoi viec': ['cat giam', 'cham dut hop dong', 'sa thai'],
  layoff: ['cat giam', 'sa thai', 'that nghiep'],
  'that nghiep': ['cat giam', 'bao hiem that nghiep', 'khong co tien'],
  'tai bien': ['dot quy', 'meo mieng', 'liet nua nguoi'],
  'trung gio': ['dot quy', 'meo mieng'],
  'bao lanh': ['bao lanh', 'giay no', 'vay tien', 'ky ten'],
  'dung ten vay': ['bao lanh', 'vay ab', 'giay no', 'cho vay'],
  'quet mat': ['quet mat', 'nhan dien khuon mat', 'vay tien', 'chung kien'],
  'giay trieu tap': ['trieu tap', 'tam giu', 'cong an', 'luat su'],
  'cong an goi': ['trieu tap', 'tam giu', 'cong an'],
  'xoa tin nhan': ['xoa lich su', 'chung cu', 'trieu tap', 'cong an'],
  'ket xe': ['di lam', 'di chuyen', 'thoi gian di lai', 'thue nha'],
  'di lam xa': ['di chuyen', 'hai tieng', 'thue nha', 'di lai'],
  'ca dem': ['ca dem', 'dong ho sinh hoc', 'thuc khuya', 'nhip sinh hoc'],
  'thuc khuya': ['ngu', 'dong ho sinh hoc', 'ca dem'],
  'mat ngu': ['ngu', 'caffeine', 'anh sang', 'dong ho sinh hoc'],
  'ly hon': ['ly hon', 'tai san', 'ket hon', 'cuoi'],
  'ket hon': ['cuoi', 'hon nhan', 'tai san truoc hon nhan'],
  'cuoi vo': ['cuoi', 'hon nhan', 'sanh le', 'tai san'],
  'lay chong': ['cuoi', 'hon nhan', 'tai san', 'viec nha'],
  'cho can': ['cho meo can', 'dai', 'vaccine dai', 'xa nuoc xa phong'],
  'meo cao': ['cho meo can', 'vaccine dai'],
  'te nga': ['thang bang', 'nga', 'xuong', 'nguoi cao tuoi', '60 tuoi'],
  'tieu duong': ['duong huyet', 'benh man tinh', 'chan doan'],
  'cao huyet ap': ['huyet ap', 'thuoc ha huyet ap', 'benh man tinh'],
  'mo mau': ['mo mau', 'cholesterol', 'ldl', 'statin'],
  'nguoi la': ['nguoi la', 'cuu nguoi', 'nga xe', 'an va'],
  'chua chay': ['chay', 'binh chua chay', 'may bao khoi', 'mat na phong doc'],
  'do dung khan cap': ['khan cap', 'binh chua chay', 'tui so cuu', 'mat na'],
  cpr: ['ep tim', 'an nguc', 'hoi sinh tim phoi', 'aed', 'ngung tim'],
  bhxh: ['bao hiem xa hoi', 'luong huu', 'vssid', 'bhxh mot lan'],
  bhyt: ['bao hiem y te', 'y te', 'vssid'],
  nmct: ['nhoi mau co tim', 'dau nguc'],
  tngt: ['tai nan giao thong', 'day an toan', 'mu bao hiem'],
  'mua nha': ['mua nha', 'thue nha', 'vay mua nha', 'nha o xa hoi', 'bao lanh ngan hang'],
  'the tin dung': ['tra toi thieu', 'tra gop', 'vay tieu dung'],
  'lua dao': ['lua dao', 'chuyen tien', 'gia giong', 'goi lai so cu'],
  'so do': ['dat dai', 'so hong', 'mua nha', 'tai san'],
  'bo thuoc': ['bo thuoc la', 'cai thuoc', 'varenicline'],
  'tro cap thoi viec': ['cat giam', 'sa thai', 'nghi viec', 'bao hiem that nghiep'],
  'nong do con': ['lai xe', 'uong ruou', 'nd 168', 'an toan giao thong'],
  'tai san so': ['tien ao', 'tien dien tu', 'tai san ma hoa'],
  'thue tncn': ['thue thu nhập', 'quyet toan thue', 'etax', 'giam tru gia canh'],
};

function tokenizeChannel(str: string): string[] {
  const words = str
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length >= 2);
  return words;
}

function buildTokensWithBigrams(words: string[], dropStopwords = false): Map<string, number> {
  const filtered = dropStopwords ? words.filter((w) => !VI_STOPWORDS.has(normalizeVi(w))) : words;
  const freq = new Map<string, number>();
  for (let i = 0; i < filtered.length; i++) {
    const w = filtered[i];
    freq.set(w, (freq.get(w) || 0) + 1);
    if (i + 1 < filtered.length) {
      const bi = `${w}_${filtered[i + 1]}`;
      freq.set(bi, (freq.get(bi) || 0) + 1);
    }
  }
  return freq;
}

const SYNONYM_REGEX_RULES: Array<{ re: RegExp; expansions: string[] }> = [
  { re: /\b(?:cho|meo)\b.{0,25}\b(?:can|cao)\b/, expansions: ['cho meo can', 'cao rach da', 'vaccine', 'xa nuoc xa phong'] },
  { re: /\b(?:di lam|cong ty)\b.{0,25}\b(?:xa|ket xe|hai tieng|2 tieng)\b/, expansions: ['chon cho o', 'thoi gian di lam', 'quang duong mot chieu'] },
  { re: /\b(?:bi|vua)\b.{0,20}\b(?:lua|chuyen tien)\b/, expansions: ['lua dao', 'chuyen tien', 'goi lai so cu', 'bao cong an'] },
];

function expandSynonyms(plainQuery: string): string[] {
  const extras = new Set<string>();
  for (const [trigger, expansions] of Object.entries(SYNONYM_MAP)) {
    if (plainQuery.includes(trigger)) {
      for (const exp of expansions) extras.add(exp);
    }
  }
  for (const rule of SYNONYM_REGEX_RULES) {
    if (rule.re.test(plainQuery)) {
      for (const exp of rule.expansions) extras.add(exp);
    }
  }
  return [...extras];
}

interface IndexedEntryDoc {
  entry: CorpusIndexEntry;
  plainAll: string;
  accentedTitle: Map<string, number>;
  plainTitle: Map<string, number>;
  accentedBody: Map<string, number>;
  plainBody: Map<string, number>;
  lenTitle: number;
  lenBody: number;
}

interface IndexedDocChunk {
  chunk: DocRagChunk;
  accented: Map<string, number>;
  plain: Map<string, number>;
  len: number;
}

export interface SearchEngine {
  filterEntries(filters: ExploreFilters, profile: UserProfile): CorpusIndexEntry[];
  ragRetrieve(
    query: string,
    profile: UserProfile,
    opts?: { forcedEntryIds?: string[]; maxEntries?: number; maxDocChunks?: number }
  ): {
    entries: Array<{ entry: CorpusIndexEntry; score: number }>;
    docChunks: Array<{ chunk: DocRagChunk; score: number }>;
    topChapters: number[];
  };
}

export function createSearchEngine(
  chapters: ChapterMeta[],
  entries: CorpusIndexEntry[],
  docChunks: DocRagChunk[]
): SearchEngine {
  const dfPlain = new Map<string, number>();
  const dfAccented = new Map<string, number>();

  let totalTitleLen = 0;
  let totalBodyLen = 0;

  const indexedEntries: IndexedEntryDoc[] = entries.map((entry) => {
    const tAcc = tokenizeChannel(normalizeAccented(entry.title));
    const tPln = tokenizeChannel(normalizeVi(entry.title));
    const bodyRaw = `${entry.easy} ${entry.costShort}`;
    const bAcc = tokenizeChannel(normalizeAccented(bodyRaw));
    const bPln = tokenizeChannel(normalizeVi(bodyRaw));

    const accentedTitle = buildTokensWithBigrams(tAcc, false);
    const plainTitle = buildTokensWithBigrams(tPln, false);
    const accentedBody = buildTokensWithBigrams(bAcc, false);
    const plainBody = buildTokensWithBigrams(bPln, false);

    totalTitleLen += tPln.length || 1;
    totalBodyLen += bPln.length || 1;

    const seenPln = new Set([...plainTitle.keys(), ...plainBody.keys()]);
    for (const k of seenPln) dfPlain.set(k, (dfPlain.get(k) || 0) + 1);
    const seenAcc = new Set([...accentedTitle.keys(), ...accentedBody.keys()]);
    for (const k of seenAcc) dfAccented.set(k, (dfAccented.get(k) || 0) + 1);

    return {
      entry,
      plainAll: normalizeVi(`${entry.id} phan ${entry.ch} muc ${entry.n} ${entry.title} ${entry.easy} ${entry.costShort}`),
      accentedTitle,
      plainTitle,
      accentedBody,
      plainBody,
      lenTitle: tPln.length || 1,
      lenBody: bPln.length || 1,
    };
  });

  const indexedChapters = chapters.map((c) => ({
    ch: c.ch,
    plain: buildTokensWithBigrams(tokenizeChannel(normalizeVi(`${c.title} ${c.summary}`)), true),
  }));

  let totalChunkLen = 0;
  const indexedChunks: IndexedDocChunk[] = docChunks.map((chunk) => {
    const raw = `${chunk.docTitle} ${chunk.heading} ${chunk.text}`;
    const accWords = tokenizeChannel(normalizeAccented(raw));
    const plnWords = tokenizeChannel(normalizeVi(raw));
    totalChunkLen += plnWords.length || 1;
    const accented = buildTokensWithBigrams(accWords, false);
    const plain = buildTokensWithBigrams(plnWords, false);
    for (const k of plain.keys()) dfPlain.set(k, (dfPlain.get(k) || 0) + 1);
    for (const k of accented.keys()) dfAccented.set(k, (dfAccented.get(k) || 0) + 1);
    return { chunk, accented, plain, len: plnWords.length || 1 };
  });

  const N = indexedEntries.length + indexedChunks.length;
  const avgTitleLen = totalTitleLen / Math.max(1, indexedEntries.length);
  const avgBodyLen = totalBodyLen / Math.max(1, indexedEntries.length);
  const avgChunkLen = totalChunkLen / Math.max(1, indexedChunks.length);

  const idf = (dfMap: Map<string, number>, term: string) => {
    const df = dfMap.get(term) || 0;
    return Math.log(1 + (N - df + 0.5) / (df + 0.5));
  };

  function scoreQuery(
    query: string,
    profile: UserProfile,
    opts?: { forcedEntryIds?: string[]; maxEntries?: number; maxDocChunks?: number }
  ) {
    const rawQ = query.trim();
    const accWords = tokenizeChannel(normalizeAccented(rawQ));
    const plnWords = tokenizeChannel(normalizeVi(rawQ));
    const plainFull = normalizeVi(rawQ);

    const qAccMap = buildTokensWithBigrams(accWords, true);
    const qPlnMap = buildTokensWithBigrams(plnWords, true);

    // Fallback if all query words were stopwords
    if (qPlnMap.size === 0) {
      for (const w of plnWords) qPlnMap.set(w, 1);
    }

    // Synonym expansion at 0.6x weight
    const synTerms = new Map<string, number>();
    for (const exp of expandSynonyms(plainFull)) {
      const ew = tokenizeChannel(exp);
      const em = buildTokensWithBigrams(ew, false);
      for (const [k] of em) {
        if (!qPlnMap.has(k)) synTerms.set(k, 0.6);
      }
    }

    // Stage 1: Chapter routing (+15% bonus to top 3 chapters)
    const chScores = indexedChapters
      .map((c) => {
        let s = 0;
        for (const [k] of qPlnMap) {
          if (c.plain.has(k)) s += k.includes('_') ? 2.2 : 1.0;
        }
        for (const [k, w] of synTerms) {
          if (c.plain.has(k)) s += (k.includes('_') ? 1.8 : 0.8) * w;
        }
        return { ch: c.ch, s };
      })
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s);
    const topChapters = chScores.slice(0, 3).map((x) => x.ch);
    const topChapterSet = new Set(topChapters);

    const hasProfile = hasAnyProfileInfo(profile);
    const k1 = 1.2;
    const b = 0.75;

    const bm25Term = (tf: number, dl: number, avgdl: number) =>
      tf === 0 ? 0 : (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (dl / avgdl)));

    // Direct entry reference match like "8-18" or "phan 8 muc 18"
    const directRefMatch = /(?:phan|chuong)?\s*(\d{1,2})\s*[,.\-\s]\s*(?:muc\s*)?(\d{1,3})/.exec(plainFull);
    const directRefId = directRefMatch ? `${+directRefMatch[1]}-${+directRefMatch[2]}` : null;

    const scoredEntries: Array<{ entry: CorpusIndexEntry; score: number }> = [];
    for (const doc of indexedEntries) {
      let score = 0;
      if (directRefId && doc.entry.id === directRefId) score += 50;

      // Accented channel (weight 1.0)
      for (const [term] of qAccMap) {
        const isBi = term.includes('_');
        const mult = isBi ? 1.8 : 1.0;
        const tfT = doc.accentedTitle.get(term) || 0;
        const tfB = doc.accentedBody.get(term) || 0;
        if (tfT || tfB) {
          const wIdf = idf(dfAccented, term);
          score +=
            wIdf *
            mult *
            (3.5 * bm25Term(tfT, doc.lenTitle, avgTitleLen) + 2.0 * bm25Term(tfB, doc.lenBody, avgBodyLen));
        }
      }

      // Unaccented channel (weight 0.6)
      for (const [term] of qPlnMap) {
        const isBi = term.includes('_');
        const mult = (isBi ? 1.8 : 1.0) * 0.6;
        const tfT = doc.plainTitle.get(term) || 0;
        const tfB = doc.plainBody.get(term) || 0;
        if (tfT || tfB) {
          const wIdf = idf(dfPlain, term);
          score +=
            wIdf *
            mult *
            (3.5 * bm25Term(tfT, doc.lenTitle, avgTitleLen) + 2.0 * bm25Term(tfB, doc.lenBody, avgBodyLen));
        }
      }

      // Synonym channel (weight 0.6)
      for (const [term, sw] of synTerms) {
        const isBi = term.includes('_');
        const mult = (isBi ? 1.8 : 1.0) * sw;
        const tfT = doc.plainTitle.get(term) || 0;
        const tfB = doc.plainBody.get(term) || 0;
        if (tfT || tfB) {
          const wIdf = idf(dfPlain, term);
          score +=
            wIdf *
            mult *
            (3.0 * bm25Term(tfT, doc.lenTitle, avgTitleLen) + 1.8 * bm25Term(tfB, doc.lenBody, avgBodyLen));
        }
      }

      if (score > 0) {
        if (topChapterSet.has(doc.entry.ch)) score *= 1.15;
        // Soft profile weighting (never hard-exclude in RAG because users often ask for parents/spouse)
        if (hasProfile && doc.entry.who && doc.entry.who.length > 0 && !matchesNhom(doc.entry.who, profile)) {
          score *= 0.5;
        }
        scoredEntries.push({ entry: doc.entry, score });
      }
    }

    scoredEntries.sort((a, b) => b.score - a.score || a.entry.ch - b.entry.ch || a.entry.n - b.entry.n);

    // Diversity cap: max 4 entries per chapter unless forced
    const forcedIds = opts?.forcedEntryIds || [];
    const maxEntries = opts?.maxEntries ?? 8;
    const pickedEntries: Array<{ entry: CorpusIndexEntry; score: number }> = [];
    const pickedSet = new Set<string>();
    const perChapter = new Map<number, number>();

    for (const fid of forcedIds) {
      const found = entries.find((e) => e.id === fid);
      if (found && !pickedSet.has(fid)) {
        pickedEntries.push({ entry: found, score: 999 });
        pickedSet.add(fid);
        perChapter.set(found.ch, (perChapter.get(found.ch) || 0) + 1);
      }
    }

    for (const item of scoredEntries) {
      if (pickedEntries.length >= maxEntries) break;
      if (pickedSet.has(item.entry.id)) continue;
      const cCount = perChapter.get(item.entry.ch) || 0;
      if (cCount >= 4 && pickedEntries.length >= 4) continue;
      pickedEntries.push(item);
      pickedSet.add(item.entry.id);
      perChapter.set(item.entry.ch, cCount + 1);
    }

    // Score 9 long-form doc chunks
    const scoredChunks: Array<{ chunk: DocRagChunk; score: number }> = [];
    for (const dc of indexedChunks) {
      let score = 0;
      for (const [term] of qAccMap) {
        const tf = dc.accented.get(term) || 0;
        if (tf) score += idf(dfAccented, term) * (term.includes('_') ? 1.8 : 1.0) * bm25Term(tf, dc.len, avgChunkLen);
      }
      for (const [term] of qPlnMap) {
        const tf = dc.plain.get(term) || 0;
        if (tf) score += idf(dfPlain, term) * (term.includes('_') ? 1.8 : 1.0) * 0.6 * bm25Term(tf, dc.len, avgChunkLen);
      }
      for (const [term, sw] of synTerms) {
        const tf = dc.plain.get(term) || 0;
        if (tf) score += idf(dfPlain, term) * (term.includes('_') ? 1.8 : 1.0) * sw * bm25Term(tf, dc.len, avgChunkLen);
      }
      if (score > 0) scoredChunks.push({ chunk: dc.chunk, score });
    }
    scoredChunks.sort((a, b) => b.score - a.score);

    // Diversity: max 2 chunks from same doc
    const maxDocChunks = opts?.maxDocChunks ?? 3;
    const pickedChunks: Array<{ chunk: DocRagChunk; score: number }> = [];
    const perDoc = new Map<string, number>();
    for (const c of scoredChunks) {
      if (pickedChunks.length >= maxDocChunks) break;
      const cnt = perDoc.get(c.chunk.slug) || 0;
      if (cnt >= 2) continue;
      pickedChunks.push(c);
      perDoc.set(c.chunk.slug, cnt + 1);
    }

    return { entries: pickedEntries, docChunks: pickedChunks, topChapters };
  }

  return {
    filterEntries(filters: ExploreFilters, profile: UserProfile): CorpusIndexEntry[] {
      const q = filters.query.trim();
      let pool = entries;

      if (q) {
        const { entries: ranked } = scoreQuery(q, profile, { maxEntries: 772, maxDocChunks: 0 });
        const qPln = normalizeVi(q);
        // Also catch exact substring matches if BM25 missed short fragments
        const rankedIds = new Set(ranked.map((r) => r.entry.id));
        const extra = indexedEntries
          .filter((d) => !rankedIds.has(d.entry.id) && d.plainAll.includes(qPln))
          .map((d) => d.entry);
        pool = [...ranked.map((r) => r.entry), ...extra];
      }

      const ratioSet = filters.ratios.length ? new Set(filters.ratios) : null;
      const gradeSet = filters.grades.length ? new Set(filters.grades) : null;
      const lensSet = filters.lenses.length ? new Set(filters.lenses) : null;
      const moneySet = filters.money.length ? new Set(filters.money) : null;
      const timeSet = filters.time.length ? new Set(filters.time) : null;
      const willSet = filters.will.length ? new Set(filters.will) : null;

      return pool.filter((e) => {
        if (filters.chapter !== null && e.ch !== filters.chapter) return false;
        if (filters.hideCnInstitution && e.scope === 'cn_institution') return false;
        if (filters.disputeOnly && !e.dispute) return false;
        if (filters.matchProfileOnly && !matchesNhom(e.who, profile)) return false;
        if (ratioSet && !ratioSet.has(e.ratio)) return false;
        if (gradeSet && !gradeSet.has(e.grade)) return false;
        if (lensSet && !lensSet.has(e.costTags.lens)) return false;
        if (moneySet && !moneySet.has(e.costTags.money)) return false;
        if (timeSet && !timeSet.has(e.costTags.time)) return false;
        if (willSet && !willSet.has(e.costTags.will)) return false;
        return true;
      });
    },

    ragRetrieve: scoreQuery,
  };
}
