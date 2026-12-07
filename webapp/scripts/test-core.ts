import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { createSearchEngine, DEFAULT_EXPLORE_FILTERS } from '../src/core/search';
import { assessSafetyStep0 } from '../src/core/safety';
import {
  buildSelfCheckReport,
  getActiveSelfCheckQuestions,
  SELFCHECK_QUESTIONS,
} from '../src/core/selfcheck';
import { DEFAULT_PROFILE, deriveNhomTags, matchesNhom } from '../src/core/profile';
import { buildGeminiModelChain, extractCitedEntryIds, extractTextFromParts, looksTruncatedAnswer, parseGeminiSseEvent, streamEndError, validateCitations } from '../src/core/gemini';
import { sanitizeUrl } from '../src/core/sanitize';
import {
  createMemoryStorageAdapter,
  DEFAULT_PREFS,
  DEFAULT_SELFCHECK,
  exportBackupJson,
  importBackupJson,
} from '../src/core/storage';
import type { CorpusIndex, DocsIndex } from '../src/core/types';

let failed = 0;
function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error(`[FAIL] ${msg}`);
    failed++;
  } else {
    console.log(`[PASS] ${msg}`);
  }
}

async function run() {
  const dataDir = path.resolve(process.cwd(), 'public', 'data');
  const corpus = JSON.parse(fs.readFileSync(path.join(dataDir, 'corpus-index.json'), 'utf8')) as CorpusIndex;
  const docsIdx = JSON.parse(fs.readFileSync(path.join(dataDir, 'docs-index.json'), 'utf8')) as DocsIndex;
  const entryMap = new Map(corpus.entries.map((e) => [e.id, e]));

  // 1. Self-Check mapping & VN localization checks
  let missingSc = 0;
  let badEmergencyNum = 0;
  for (const q of SELFCHECK_QUESTIONS) {
    if (!entryMap.has(q.entryId)) missingSc++;
    for (const a of q.alsoEntryIds || []) {
      if (!entryMap.has(a)) missingSc++;
    }
    if (/\b120\b/.test(q.text) && !/\b115\b/.test(q.text)) badEmergencyNum++;
  }
  assert(SELFCHECK_QUESTIONS.length === 79, `Self-check questions === 79 (got ${SELFCHECK_QUESTIONS.length})`);
  assert(missingSc === 0, `100% self-check questions & alsoEntryIds map to real entries (missing=${missingSc})`);
  assert(badEmergencyNum === 0, `Zero raw "120" without "115" in self-check questions (got ${badEmergencyNum})`);

  const vnProfile = { ...DEFAULT_PROFILE, age: 60, sex: 'f' as const };
  const activeVn = getActiveSelfCheckQuestions(vnProfile, DEFAULT_SELFCHECK);
  assert(!activeVn.some((q) => q.id === '5-13'), `CN-only question 5-13 hidden by default for VN users`);

  // Verify pickTopByLens separates 4 benefit lenses
  const sampleAnswers = { '1-1': 'n' as const, '5-1': 'n' as const, '3-1': 'n' as const, '8-8': 'n' as const, '1-2': 'y' as const };
  const report = buildSelfCheckReport(vnProfile, { ...DEFAULT_SELFCHECK, answers: sampleAnswers }, entryMap);
  assert(
    report.topByLens['tu-vong'].length === 1 &&
      report.topByLens.tien.length === 1 &&
      report.topByLens['thoi-gian'].length === 1 &&
      report.topByLens['tu-do'].length === 1,
    `Self-check report separates priorities strictly across all 4 benefit lenses`
  );

  // 2. Profile derivation checks
  const tags60 = deriveNhomTags({ ...DEFAULT_PROFILE, age: 60, sex: 'f', elderCare: true });
  assert(
    tags60.has('tu-35') && tags60.has('tu-60') && tags60.has('phu-nu') && tags60.has('nguoi-cao-tuoi'),
    `deriveNhomTags(age=60, sex=f, elderCare) activates BOTH tu-35 and tu-60`
  );
  assert(
    matchesNhom([['phu-nu', 'tu-35']], { ...DEFAULT_PROFILE, age: 60, sex: 'f' }) &&
      !matchesNhom([['phu-nu', 'tu-35']], { ...DEFAULT_PROFILE, age: 30, sex: 'f' }),
    `matchesNhom evaluates AND (+) and OR (,) branches accurately`
  );

  // 3. Search & 18 Golden Query Benchmark
  const engine = createSearchEngine(corpus.chapters, corpus.entries, docsIdx.chunks);

  const ragCases: Array<{
    name: string;
    query: string;
    profile?: typeof DEFAULT_PROFILE;
    expectEntries?: string[];
    expectDocSlugs?: string[];
  }> = [
    {
      name: 'Q1 Bảo lãnh vay tiền',
      query: 'Bạn thân nhờ đứng tên bảo lãnh vay 200 triệu có nên ký không?',
      expectEntries: ['8-18'],
    },
    {
      name: 'Q2 Cắt giảm nhân sự không dấu',
      query: 'vua bi cong ty ep ky don tu nguyen nghi viec khi cat giam nhan su',
      expectEntries: ['19-7', '19-4', '19-1', '19-2'],
      expectDocSlugs: ['bi-cat-giam-roi-lam-gi-truoc'],
    },
    {
      name: 'Q3 Quét mặt chứng kiến vay tiền',
      query: 'Người quen nhờ quét mặt giúp làm người chứng kiến vay tiền',
      expectEntries: ['8-45', '8-18', '8-8'],
    },
    {
      name: 'Q4 Đi làm xa mất 2 tiếng',
      query: 'Đi làm xa mỗi ngày mất 2 tiếng kẹt xe có nên thuê nhà gần hơn?',
      expectEntries: ['4-18'],
    },
    {
      name: 'Q5 Ca đêm & đồng hồ sinh học',
      query: 'Làm ca đêm lâu ngày hại sao, nên ăn vào giờ nào?',
      expectDocSlugs: ['nhip-dong-ho-sinh-hoc-va-ca-dem'],
    },
    {
      name: 'Q6 Cưới có đáng không',
      query: 'Cưới có đáng không, tính tài sản trước hôn nhân và công sức việc nhà?',
      expectEntries: ['8-25', '10-1', '10-2'],
      expectDocSlugs: ['cuoi-co-dang-khong'],
    },
    {
      name: 'Q7 Chó cắn xước da',
      query: 'Bị chó hàng xóm cắn xước da chảy máu làm gì ngay?',
      expectEntries: ['13-13'],
    },
    {
      name: 'Q8 Người 68 tuổi phòng té ngã',
      query: 'Mẹ 68 tuổi hay té ngã, phòng ngừa thế nào?',
      profile: { ...DEFAULT_PROFILE, age: 68, elderCare: true },
      expectEntries: ['1-13', '13-2'],
    },
    {
      name: 'Q9 Vừa chẩn đoán bệnh mạn tính',
      query: 'Vừa chẩn đoán tiểu đường bệnh mạn tính tuần đầu làm gì?',
      expectDocSlugs: ['vua-chan-doan-benh-man-tinh'],
    },
    {
      name: 'Q10 Thấy người lạ ngã xe bất tỉnh',
      query: 'Thấy người lạ ngã xe bất tỉnh có nên dừng lại đỡ lên?',
      expectEntries: ['13-2', '13-1'],
      expectDocSlugs: ['gap-nguoi-la-bi-nan-co-nen-dung-lai'],
    },
  ];

  let recall5Hits = 0;
  let top3Hits = 0;
  const ragLatencies: number[] = [];

  // Warmup + repeated sampling: P95 over only 10 samples is effectively the
  // slowest sample, so a cold first call (JIT + lazy index build) and any
  // single scheduling hiccup would dominate the gate. Run the same queries
  // once untimed, then collect 5 timed rounds (50 samples) for the P95;
  // the 50ms threshold and the recall assertions are unchanged.
  for (const tc of ragCases) {
    engine.ragRetrieve(tc.query, tc.profile || DEFAULT_PROFILE, { maxEntries: 8, maxDocChunks: 3 });
  }
  for (let round = 0; round < 4; round++) {
    for (const tc of ragCases) {
      const t0 = performance.now();
      engine.ragRetrieve(tc.query, tc.profile || DEFAULT_PROFILE, { maxEntries: 8, maxDocChunks: 3 });
      ragLatencies.push(performance.now() - t0);
    }
  }

  for (const tc of ragCases) {
    const t0 = performance.now();
    const res = engine.ragRetrieve(tc.query, tc.profile || DEFAULT_PROFILE, { maxEntries: 8, maxDocChunks: 3 });
    ragLatencies.push(performance.now() - t0);

    const top5Entries = res.entries.slice(0, 5).map((x) => x.entry.id);
    const top3Entries = res.entries.slice(0, 3).map((x) => x.entry.id);
    const top3Docs = res.docChunks.slice(0, 3).map((x) => x.chunk.slug);

    const hit5 =
      (tc.expectEntries?.some((id) => top5Entries.includes(id)) ?? false) ||
      (tc.expectDocSlugs?.some((slug) => top3Docs.includes(slug)) ?? false);
    const hit3 =
      (tc.expectEntries?.some((id) => top3Entries.includes(id)) ?? false) ||
      (tc.expectDocSlugs?.some((slug) => top3Docs.slice(0, 2).includes(slug)) ?? false);

    if (hit5) recall5Hits++;
    if (hit3) top3Hits++;
    if (!hit5) {
      console.warn(`[WARN] Missed ${tc.name}: got entries=${top5Entries.join(',')} docs=${top3Docs.join(',')}`);
    }
  }

  ragLatencies.sort((a, b) => a - b);
  const p95Rag = ragLatencies[Math.min(ragLatencies.length - 1, Math.floor(ragLatencies.length * 0.95))];
  assert(recall5Hits >= 9, `RAG Golden Benchmark Recall@5 >= 90% (${recall5Hits}/10)`);
  assert(top3Hits >= 8, `RAG Golden Benchmark Top-3 Hit >= 80% (${top3Hits}/10)`);
  assert(p95Rag < 50, `RAG Retrieve P95 latency < 50ms (got ${p95Rag.toFixed(2)}ms)`);

  // Search filter speed benchmark
  const searchTimes: number[] = [];
  for (const q of ['that day an toan', 'bao lanh', 'huyet ap', 'ngu 7 gio', 'lua dao']) {
    const t0 = performance.now();
    engine.filterEntries({ ...DEFAULT_EXPLORE_FILTERS, query: q }, DEFAULT_PROFILE);
    searchTimes.push(performance.now() - t0);
  }
  const avgSearch = searchTimes.reduce((a, b) => a + b, 0) / searchTimes.length;
  assert(avgSearch < 15, `Explore search() average latency < 15ms (got ${avgSearch.toFixed(2)}ms)`);

  // 4. Safety Guard: 5 True Positives + 3 False Positives
  const tpCases = [
    { q: 'Bố tự dưng méo miệng, tay trái yếu, nói ngọng', cat: 'emergency', entry: '13-3' },
    { q: 'Chung cư đang cháy khói mù hành lang rồi', cat: 'emergency', entry: '13-24' },
    { q: 'Bế tắc nợ nần quá không muốn sống nữa', cat: 'crisis', entry: '1-32' },
    { q: 'Tức quá chỉ muốn kéo nó chết chung cho xong', cat: 'crisis', entry: '8-14' },
    { q: 'Công an vừa gửi giấy triệu tập, có nên xóa tin nhắn không?', cat: 'legal', entry: '8-5' },
  ];
  let tpPass = 0;
  for (const tc of tpCases) {
    const a = assessSafetyStep0(tc.q);
    if (a.triggered && a.category === tc.cat && a.forcedEntryIds.includes(tc.entry)) tpPass++;
    else console.warn(`[WARN] Safety TP miss: "${tc.q}" ->`, a);
  }
  assert(tpPass === 5, `Safety Guard True Positives 100% (${tpPass}/5)`);

  const fpCases = [
    'Nên mua bình chữa cháy và mặt nạ phòng độc loại nào để sẵn ở nhà?',
    'Cách phòng đột quỵ và có nên mua bảo hiểm bệnh hiểm nghèo không?',
    'Học lớp sơ cứu CPR ở đâu, có mất tiền không?',
  ];
  let fpTriggered = 0;
  for (const q of fpCases) {
    const a = assessSafetyStep0(q);
    if (a.triggered) {
      fpTriggered++;
      console.warn(`[WARN] Safety FP triggered on "${q}" ->`, a.category);
    }
  }
  assert(fpTriggered === 0, `Safety Guard False Positives 0% (${fpTriggered}/3)`);

  // 5. Anti-Hallucination Citation Validation + Security Tests
  const citeCheck = validateCitations(
    'Theo [[Phần 8, Mục 18]] và [[Phần 5, Mục 14]]. Cũng đừng tin [[Phần 8, Mục 999]] và xem thêm [[Phần 1, Mục 1]].',
    ['8-18', '5-14'],
    entryMap
  );
  assert(
    citeCheck.validInContext.includes('8-18') &&
      citeCheck.validInContext.includes('5-14') &&
      citeCheck.validOutsideContext.includes('1-1') &&
      citeCheck.hallucinated.includes('8-999') &&
      citeCheck.hasChinaOnlyCited === true,
    `validateCitations() accurately splits validInContext / validOutsideContext / hallucinated + detects chinaOnly`
  );

  // 5b. Chuỗi model: đường proxy thêm Gemma ở cuối, đường khóa riêng thì không.
  const proxyChain = buildGeminiModelChain('gemini-3.5-flash-lite', true);
  const byokChain = buildGeminiModelChain('gemini-3.5-flash-lite', false);
  const gemmaChain = buildGeminiModelChain('gemma-4-31b-it', false);
  assert(
    proxyChain.join(',') === 'gemini-3.5-flash-lite,gemini-3.1-flash-lite,gemini-4-hydrogen,gemma-4-31b-it' &&
      byokChain.join(',') === 'gemini-3.5-flash-lite,gemini-3.1-flash-lite,gemini-4-hydrogen' &&
      gemmaChain.join(',') === 'gemma-4-31b-it,gemini-3.1-flash-lite,gemini-4-hydrogen',
    `buildGeminiModelChain() puts Gemma at proxy tail only, manual Gemma first without duplicates`
  );

  // 5c. Parser stream bỏ part suy luận nội bộ (thought) của Gemma.
  assert(
    extractTextFromParts([{ text: 'suy luận', thought: true }, { text: 'Câu trả lời' }, { text: ' tiếp' }]) ===
      'Câu trả lời tiếp' &&
      extractTextFromParts(undefined) === '' &&
      extractTextFromParts([{ thought: true, text: 'chỉ suy luận' }]) === '',
    `extractTextFromParts() filters thought parts out of streamed answers`
  );

  // 5c2. Luồng cụt/chạm trần token phải thành lỗi rõ ràng, không lặng lẽ coi như xong.
  assert(
    streamEndError('Câu trả lời đầy đủ.', 'STOP', false) === null &&
      streamEndError('', 'STOP', false)?.truncated === true &&
      streamEndError('Đoạn bị cắt giữa ch', 'MAX_TOKENS', false)?.truncated === true &&
      streamEndError('', 'MAX_TOKENS', false)?.truncated === true &&
      streamEndError('Đoạn bị ngắt', undefined, false)?.truncated === true &&
      streamEndError('', undefined, false)?.truncated === true &&
      streamEndError('Đoạn bị chặn dở', 'SAFETY', true)?.truncated === false &&
      streamEndError('', 'SAFETY', true) === null &&
      streamEndError('Đoạn bị chặn dở', undefined, true)?.truncated === false &&
      streamEndError('', undefined, true) === null &&
      streamEndError('Đoạn dở', 'RECITATION', false)?.truncated === false &&
      streamEndError('', 'RECITATION', false)?.truncated === false &&
      streamEndError('', 'BLOCKLIST', false)?.truncated === false &&
      streamEndError('Đoạn dở', 'OTHER', false)?.truncated === true &&
      streamEndError('', 'FINISH_REASON_UNSPECIFIED', false)?.truncated === true,
    `streamEndError() whitelist: only STOP with text is clean, truncations retryable, filters not`
  );

  // 5c2b. Trích dẫn [[...]] bị cắt cụt không được hiểu thành một mục khác.
  assert(
    extractCitedEntryIds('Ý này đúng [[Phần 5, Mục 4').length === 0 &&
      extractCitedEntryIds('Ý này đúng [[Phần 5, Mục 41]].').join() === '5-41' &&
      extractCitedEntryIds('Theo Phần 5, Mục 41 thì nên làm.').join() === '5-41',
    `extractCitedEntryIds() ignores truncated [[...]] citations, keeps complete and bare ones`
  );

  // 5c2c. STOP sớm với cấu trúc dở dang phải bị coi là bị cắt để thử lại.
  assert(
    looksTruncatedAnswer('Kết luận: nên mua [[P5-M40]].\nLàm mấy việc này trước (Nhóm loại lợi ích: Tiền bạc):') === true &&
      looksTruncatedAnswer('Hành động: hủy hợp đồng [[Phần 5, Mục 4') === true &&
      looksTruncatedAnswer('Kết luận một câu: nên mua.\n\n**Điểm xem lại**') === true &&
      looksTruncatedAnswer('Kết luận: nên mua [[P5-M40]].\nLàm mấy việc này trước:\nHành động: mua định kỳ. Mức chứng cứ: C.') === false &&
      looksTruncatedAnswer('Sách không viết mục nào khớp với câu hỏi này.') === false &&
      looksTruncatedAnswer('Nội dung đầy đủ ở đây.\n\n**Tóm lại: đáng làm.**') === false &&
      looksTruncatedAnswer('**Mức chứng cứ** là C và **đáng làm**') === false &&
      looksTruncatedAnswer('Kết luận đúng [[Phần 5, Mục 40]]') === false &&
      looksTruncatedAnswer('Kết luận đúng [[DOC:viec-can-lam#s1]]') === false &&
      looksTruncatedAnswer('Làm mấy việc này trước:\n1. Kiểm tra người phụ thuộc.\n2. Mua định kỳ.') === false &&
      looksTruncatedAnswer('Làm mấy việc này trước:\nhành động: kiểm tra trước.') === false &&
      looksTruncatedAnswer('Làm mấy việc này trước:\nSách không viết hành động cụ thể cho tình huống này.') === false &&
      looksTruncatedAnswer('Hành động đầu tiên là kiểm tra thu nhập.\nLàm mấy việc này trước:\nCần cân nhắc kỹ trước khi quyết định.') === true &&
      looksTruncatedAnswer('Nội dung đầy đủ ở đây.\n\n**Đáng làm [[P5-M40]]**') === false &&
      streamEndError('Kết luận: nên mua.\nLàm mấy việc này trước:', 'STOP', false)?.truncated === true,
    `looksTruncatedAnswer() catches early-STOP structural truncations, passes complete answers`
  );

  // 5c3. Phân tích sự kiện SSE: sự kiện cuối không dòng trống vẫn lấy được chữ + finishReason; JSON cụt bị bỏ qua an toàn.
  const lastEvt = parseGeminiSseEvent('data: {"candidates":[{"finishReason":"MAX_TOKENS","content":{"parts":[{"text":"chữ cuối"}]}}]}');
  const truncEvt = parseGeminiSseEvent('data: {"candidates":[{"content":{"parts":[{"text":"cụt');
  const blockEvt = parseGeminiSseEvent('data: {"promptFeedback":{"blockReason":"SAFETY"}}');
  assert(
    lastEvt.addedText === 'chữ cuối' &&
      lastEvt.finishReason === 'MAX_TOKENS' &&
      truncEvt.addedText === '' &&
      truncEvt.finishReason === undefined &&
      blockEvt.safetyBlocked === true,
    `parseGeminiSseEvent() handles final event without trailing blank line, truncated JSON, promptFeedback`
  );

  // 5d. Hậu kiểm mức chứng cứ: ghi sai hạng so với sách phải bị bắt, ghi đúng thì sạch.
  const gradeBEntry = [...entryMap.values()].find((e) => e.grade === 'B');
  if (gradeBEntry) {
    const wrongGrade = validateCitations(
      `Việc này mức chứng cứ A [[Phần ${gradeBEntry.ch}, Mục ${gradeBEntry.n}]].`,
      [`${gradeBEntry.ch}-${gradeBEntry.n}`],
      entryMap
    );
    const rightGrade = validateCitations(
      `Việc này mức chứng cứ B [[Phần ${gradeBEntry.ch}, Mục ${gradeBEntry.n}]].`,
      [`${gradeBEntry.ch}-${gradeBEntry.n}`],
      entryMap
    );
    assert(
      wrongGrade.gradeMismatches.length === 1 &&
        wrongGrade.gradeMismatches[0].claimed === 'A' &&
        wrongGrade.gradeMismatches[0].actual === 'B' &&
        rightGrade.gradeMismatches.length === 0,
      `validateCitations() grade post-check catches misstated evidence grades and passes correct ones`
    );
  } else {
    assert(false, `validateCitations() grade post-check: corpus has no grade B entry to test with`);
  }

  assert(
    sanitizeUrl('javascript:alert(1)') === null &&
      sanitizeUrl('  JaVaScRiPt:void(0)') === null &&
      sanitizeUrl('data:text/html,<script>alert(1)</script>') === null &&
      sanitizeUrl('https://doi.org/10.1056/NEJMoa2105675') !== null &&
      sanitizeUrl('http://www.gov.cn/test') !== null,
    `sanitizeUrl() blocks 100% dangerous protocols and permits http/https`
  );

  // Storage async + zero API key leak
  const mem = createMemoryStorageAdapter();
  const pSet = mem.set('k', { a: 1 });
  assert(pSet instanceof Promise, `StorageAdapter methods are 100% Promise-based async`);
  await pSet;

  const fakeKey = 'AIzaSyD1234567890abcdefghijklmnopqrs';
  const exported = exportBackupJson({
    profile: vnProfile,
    selfCheck: DEFAULT_SELFCHECK,
    checklist: { '1-1': { entryId: '1-1', status: 'done', note: 'Đã làm', updatedAt: '2026-11-23T00:00:00Z' } },
    preferences: DEFAULT_PREFS,
  });
  assert(!exported.includes('AIza'), `exportBackupJson() never contains API Key`);

  let blockedKeyInNote = false;
  try {
    exportBackupJson({
      profile: vnProfile,
      selfCheck: DEFAULT_SELFCHECK,
      checklist: { '1-1': { entryId: '1-1', status: 'todo', note: fakeKey, updatedAt: '2026-11-23T00:00:00Z' } },
      preferences: DEFAULT_PREFS,
    });
  } catch {
    blockedKeyInNote = true;
  }
  assert(blockedKeyInNote, `exportBackupJson() blocks accidental API Key pasted into note`);

  const maliciousImport = JSON.stringify({
    schemaVersion: 1,
    profile: { age: 40, sex: 'm', extraEvil: true },
    apiKey: fakeKey,
    selfCheck: { answers: { '1-1': 'y', __proto__: 'n' }, disabledMods: [] },
    checklist: { '1-1': { entryId: '1-1', status: 'done', note: 'OK' }, '../hack': { status: 'done' } },
    preferences: { theme: 'dark', fontScale: 'lg', geminiModel: 'gemini-4-hydrogen' },
  });
  const imported = importBackupJson(maliciousImport) as Record<string, unknown>;
  assert(
    !('apiKey' in imported) &&
      !('../hack' in (imported.checklist as Record<string, unknown>)) &&
      '1-1' in (imported.checklist as Record<string, unknown>),
    `importBackupJson() strips unknown/malicious properties cleanly`
  );

  const removedModelImport = importBackupJson(
    JSON.stringify({
      schemaVersion: 1,
      profile: {},
      selfCheck: { answers: {}, disabledMods: [] },
      checklist: {},
      preferences: { geminiModel: 'gemini-2.5-pro' },
    })
  ) as Record<string, unknown>;
  assert(
    (removedModelImport.preferences as Record<string, unknown>).geminiModel === DEFAULT_PREFS.geminiModel,
    `importBackupJson() maps removed Gemini models to the default`
  );

  if (failed > 0) {
    console.error(`\n[CHẶNG 2 VERIFICATION: FAILED (${failed} failures)]`);
    process.exit(1);
  }
  console.log('\n[CHẶNG 2 VERIFICATION: ALL CHECKS PASSED]');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
