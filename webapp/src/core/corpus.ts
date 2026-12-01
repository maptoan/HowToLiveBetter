import type { ChapterChunk, CorpusIndex, DocFull, DocsIndex, FullEntry, GlossaryData } from './types';

declare global {
  interface Window {
    __LDG_CORE__?: {
      corpusIndex: CorpusIndex;
      docsIndex: DocsIndex;
      glossary: GlossaryData;
    };
    __LDG_CHAPTERS__?: Record<string, ChapterChunk>;
    __LDG_DOCS__?: Record<string, DocFull>;
  }
}

let indexPromise: Promise<CorpusIndex> | null = null;
let docsIndexPromise: Promise<DocsIndex> | null = null;
let glossaryPromise: Promise<GlossaryData> | null = null;
let coreScriptPromise: Promise<void> | null = null;

const chapterCache = new Map<number, Promise<ChapterChunk>>();
const docCache = new Map<string, Promise<DocFull>>();
const scriptCache = new Map<string, Promise<void>>();

function isFileProtocol(): boolean {
  return typeof window !== 'undefined' && window.location?.protocol === 'file:';
}

function loadScript(src: string): Promise<void> {
  if (scriptCache.has(src)) return scriptCache.get(src)!;
  const p = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptCache.delete(src);
      reject(new Error(`Không thể tải dữ liệu qua script (${src})`));
    };
    document.head.appendChild(script);
  });
  scriptCache.set(src, p);
  return p;
}

function ensureCoreScript(): Promise<NonNullable<Window['__LDG_CORE__']>> {
  if (typeof window !== 'undefined' && window.__LDG_CORE__) {
    return Promise.resolve(window.__LDG_CORE__);
  }
  if (!coreScriptPromise) {
    coreScriptPromise = loadScript('./data/corpus-core.js');
  }
  return coreScriptPromise.then(() => {
    if (!window.__LDG_CORE__) {
      throw new Error('Không tìm thấy dữ liệu lõi __LDG_CORE__ trong corpus-core.js');
    }
    return window.__LDG_CORE__;
  });
}

async function fetchJson<T>(relPath: string): Promise<T> {
  const res = await fetch(`./data/${relPath}`);
  if (!res.ok) throw new Error(`Không thể tải dữ liệu (${relPath}: ${res.status})`);
  return res.json() as Promise<T>;
}

export function loadCorpusIndex(): Promise<CorpusIndex> {
  if (!indexPromise) {
    indexPromise = isFileProtocol()
      ? ensureCoreScript().then((core) => core.corpusIndex)
      : fetchJson<CorpusIndex>('corpus-index.json');
  }
  return indexPromise;
}

export function loadDocsIndex(): Promise<DocsIndex> {
  if (!docsIndexPromise) {
    docsIndexPromise = isFileProtocol()
      ? ensureCoreScript().then((core) => core.docsIndex)
      : fetchJson<DocsIndex>('docs-index.json');
  }
  return docsIndexPromise;
}

export function loadGlossary(): Promise<GlossaryData> {
  if (!glossaryPromise) {
    glossaryPromise = isFileProtocol()
      ? ensureCoreScript().then((core) => core.glossary)
      : fetchJson<GlossaryData>('glossary.json');
  }
  return glossaryPromise;
}

export function loadChapterChunk(ch: number): Promise<ChapterChunk> {
  if (!chapterCache.has(ch)) {
    const chKey = String(ch).padStart(2, '0');
    if (isFileProtocol()) {
      const existing = typeof window !== 'undefined' ? window.__LDG_CHAPTERS__?.[chKey] : undefined;
      if (existing) {
        chapterCache.set(ch, Promise.resolve(existing));
      } else {
        chapterCache.set(
          ch,
          loadScript(`./data/chapters/${chKey}.js`).then(() => {
            const loaded = window.__LDG_CHAPTERS__?.[chKey];
            if (!loaded) throw new Error(`Không thể nạp dữ liệu chương ${chKey}`);
            return loaded;
          })
        );
      }
    } else {
      chapterCache.set(ch, fetchJson<ChapterChunk>(`chapters/${chKey}.json`));
    }
  }
  return chapterCache.get(ch)!;
}

export async function loadFullEntry(entryId: string): Promise<FullEntry | null> {
  const [chStr] = entryId.split('-');
  const ch = Number.parseInt(chStr, 10);
  if (!Number.isFinite(ch)) return null;
  const chunk = await loadChapterChunk(ch);
  return chunk.entries[entryId] || null;
}

export async function loadFullEntriesBatch(entryIds: string[]): Promise<FullEntry[]> {
  const uniqueChapters = [...new Set(entryIds.map((id) => Number.parseInt(id.split('-')[0], 10)).filter(Number.isFinite))];
  const chunks = await Promise.all(uniqueChapters.map((ch) => loadChapterChunk(ch)));
  const byCh = new Map(chunks.map((c) => [c.ch, c]));
  const result: FullEntry[] = [];
  for (const id of entryIds) {
    const ch = Number.parseInt(id.split('-')[0], 10);
    const entry = byCh.get(ch)?.entries[id];
    if (entry) result.push(entry);
  }
  return result;
}

export function loadDocFull(slug: string): Promise<DocFull> {
  if (!docCache.has(slug)) {
    if (isFileProtocol()) {
      const existing = typeof window !== 'undefined' ? window.__LDG_DOCS__?.[slug] : undefined;
      if (existing) {
        docCache.set(slug, Promise.resolve(existing));
      } else {
        docCache.set(
          slug,
          loadScript(`./data/docs/${slug}.js`).then(() => {
            const loaded = window.__LDG_DOCS__?.[slug];
            if (!loaded) throw new Error(`Không thể nạp bài chuyên sâu (${slug})`);
            return loaded;
          })
        );
      }
    } else {
      docCache.set(slug, fetchJson<DocFull>(`docs/${slug}.json`));
    }
  }
  return docCache.get(slug)!;
}

/**
 * Prefetch all 34 chapter chunks + 9 docs so the PWA works 100% offline immediately.
 */
export async function prefetchAllOffline(
  onProgress?: (done: number, total: number) => void
): Promise<{ ok: number; total: number }> {
  const [idx, docsIdx] = await Promise.all([loadCorpusIndex(), loadDocsIndex()]);
  const tasks: Array<() => Promise<unknown>> = [
    ...idx.chapters.map((c) => () => loadChapterChunk(c.ch)),
    ...docsIdx.docs.map((d) => () => loadDocFull(d.slug)),
  ];
  let done = 0;
  let ok = 0;
  const concurrency = 6;
  const queue = [...tasks];

  async function worker() {
    while (queue.length) {
      const fn = queue.shift();
      if (!fn) break;
      try {
        await fn();
        ok++;
      } catch {
        // Ignore individual network failures during prefetch
      } finally {
        done++;
        onProgress?.(done, tasks.length);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return { ok, total: tasks.length };
}
