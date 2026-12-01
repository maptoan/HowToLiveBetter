// Generate vi/qa/legal-vn/entry-ownership.json (772 entries + 34 ch-intros + 9 docs)
// using 4-mode ownership: TRACK_A_UNIVERSAL | TRACK_B_P2_HYBRID | MIXED_HANDOFF | TRACK_B_FULL
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';
import { parseChapterFile } from './lib/parse-vi.mjs';


// SAFETY GUARD (sync 01/12/2026): this script regenerates
// vi/qa/legal-vn/entry-ownership.json from scratch and resets the review
// tracker — running it casually wipes the 457 APPROVED_R2 registry states.
// It refuses to run unless ALLOW_BUILD_OWNERSHIP=1 is set deliberately.
if (process.env.ALLOW_BUILD_OWNERSHIP !== '1') {
  console.error('REFUSING to run build-ownership: it regenerates the ownership registry and resets review state.');
  console.error('Set ALLOW_BUILD_OWNERSHIP=1 only for a deliberate, reviewed registry rebuild.');
  process.exit(1);
}

const BOOK_VI = resolve(ROOT, 'vi/book');
const DOCS_VI = resolve(ROOT, 'vi/docs');
const LEGAL_DIR = resolve(ROOT, 'vi/qa/legal-vn');
const ED_DIR = resolve(ROOT, 'vi/qa/editorial-v2');

// Explicit Triage 0 (pure medical/lifestyle/3rd-country law returned to TRACK_A_UNIVERSAL)
const TRIAGE_0_UNIVERSAL = new Set([
  '1-11','1-38','1-45','2-3','2-6','2-10','2-12','3-18','3-19',
  '5-5','5-11','5-14','5-27','5-39','5-40','6-15','6-18','6-28','6-31','6-35',
  '13-15','13-21','13-46','16-8','16-11','17-9','17-13','20-7','20-11','20-13','20-15',
  '27-9','27-13','27-16','28-5','28-6','28-7','28-8','28-9','29-12','30-5','30-14',
  '32-2','32-3','32-5','32-7','34-2','34-4','34-6','34-10',
]);

// Explicit P2 (M4b hyper-specific CN institutions: Track A cleans body, Track B tags + 1-2 VN note sentences)
const P2_HYBRID = new Set([
  // Ch 31 (15/17 entries; 31-14 overseas work & 31-15 remote tax go to TRACK_B_FULL)
  '31-1','31-2','31-3','31-4','31-5','31-6','31-7','31-8','31-9','31-10','31-11','31-12','31-13','31-16','31-17',
  // Ch 23 (CN education census, 27-track professional titles, CN HR catalog)
  '23-3','23-4','23-5','23-8','23-9','23-11','23-12','23-20','23-21','23-22','23-23',
  // Ch 32 (CSCSE degree certification)
  '32-1','32-6','32-9','32-10',
  // Scattered pure-CN M4b institutions
  '5-3','5-13','5-20','5-32','5-34','5-38',
  '7-4','7-6','7-7','7-12','7-13','7-21',
  '15-16','17-7','17-12','18-1','24-13',
  '33-7','33-8','33-9','33-12','33-15',
]);

// Primary Domain assignment for legal entries
function pickPrimaryDomain(ch, no, text) {
  const id = `${ch}-${no}`;
  if (['13-1','13-2','13-36','13-37','13-39','13-42'].includes(id)) return 'L01';
  if (id === '8-43') return 'L05';
  if (['8-17','8-18','8-19','8-20','8-21','8-22','8-27','8-28','8-29','8-30','8-41'].includes(id)) return 'L02';
  if (['8-23','8-24','8-25','8-26','8-44'].includes(id)) return 'L05';
  if (['8-9','8-45'].includes(id)) return 'L06';
  if (ch === 8 || ch === 9 || ch === 22) return 'L01';
  if (ch === 11 || ch === 14 || ch === 26) return 'L08';
  if (ch === 15) return 'L04';
  if (ch === 19) return no === 18 ? 'L06' : 'L03';
  if (ch === 10 || ch === 18 || ch === 30) return 'L05';
  if (ch === 17) return ['17-1','17-2'].includes(id) ? 'L02' : 'L05';
  if (ch === 25) return ['25-11','25-12'].includes(id) ? 'L02' : 'L09';
  if (ch === 12) return ['12-12','12-13','12-14'].includes(id) ? 'L06' : 'L07';
  if (ch === 5) {
    if (['5-1','5-4','5-23','5-24','5-29','5-30','5-31','5-32','5-33','5-34','5-35','5-47','5-48','5-49','5-50'].includes(id)) return 'L07';
    return 'L06';
  }
  if (ch === 7) {
    if (['7-1','7-2','7-5','7-12','7-13','7-18','7-22'].includes(id)) return 'L03';
    if (['7-23'].includes(id)) return 'L06';
    if (['7-3'].includes(id)) return 'L02';
    return 'L09';
  }
  if (ch === 24 || ch === 16 || ch === 27 || ch === 28 || ch === 33 || ch === 20 || ch === 29 || ch === 34) return 'L09';
  if (ch === 1 || ch === 2 || ch === 21 || ch === 23 || ch === 31 || ch === 32) {
    if (id === '31-15') return 'L06';
    if (id === '2-5') return 'L09';
    return 'L10';
  }
  if (/Bộ luật Hình sự|phạt tù|tạm giữ hành chính/i.test(text)) return 'L01';
  if (/Bộ luật Dân sự|thừa kế|di chúc|hợp đồng/i.test(text)) return 'L02';
  if (/Lao động|bảo hiểm xã hội|thất nghiệp/i.test(text)) return 'L03';
  return 'L10';
}

function pickTriageTier(domain, id, isP2) {
  if (isP2) return 'P2';
  if (['L01', 'L03', 'L04', 'L06'].includes(domain)) return 'P0';
  if (['1-4','1-6','1-9','8-7','22-3','22-4','22-5'].includes(id)) return 'P0';
  return 'P1';
}

const files = readdirSync(BOOK_VI).filter(f => f.endsWith('.md')).sort();
const entries = {};
const chapterIntros = {};
const counts = { TRACK_A_UNIVERSAL: 0, TRACK_B_P2_HYBRID: 0, MIXED_HANDOFF: 0, TRACK_B_FULL: 0 };
const byDomain = {};
const byTier = { A: 0, P0: 0, P1: 0, P2: 0 };

const LEGAL_RE = /Bộ luật |Luật [A-ZĐÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ]|Nghị định|Điều \d+|tòa án|viện kiểm sát|giải thích tư pháp|trọng tài lao động|bảo hiểm xã hội|bảo hiểm y tế|bảo hiểm thất nghiệp|thuế thu nhập|cư trú|hộ khẩu|giấy phép kinh doanh|tạm giữ hành chính|phạt tù|khởi kiện/i;

for (const f of files) {
  const ch = parseChapterFile(resolve(BOOK_VI, f), { lang: 'vi' });
  let chTrackB = 0;

  for (const e of ch.entries) {
    const id = e.id;
    const isCn = /^Chỉ áp dụng ở Trung Quốc:/i.test(e.fields.note.trim());
    const nonSrc = `${e.title}\n${e.fields.cost}\n${e.fields.easy}\n${e.fields.benefit}\n${e.fields.note}`;
    const hasLaw = LEGAL_RE.test(nonSrc);

    let mode = 'TRACK_A_UNIVERSAL';
    let owner = 'TRACK_A';
    let triageTier = 'A';

    if (P2_HYBRID.has(id)) {
      mode = 'TRACK_B_P2_HYBRID';
      owner = pickPrimaryDomain(ch.ch, e.no, nonSrc);
      triageTier = 'P2';
      chTrackB++;
    } else if (TRIAGE_0_UNIVERSAL.has(id)) {
      mode = 'TRACK_A_UNIVERSAL';
      owner = 'TRACK_A';
      triageTier = 'A';
    } else if (isCn) {
      mode = 'TRACK_B_FULL';
      owner = pickPrimaryDomain(ch.ch, e.no, nonSrc);
      triageTier = pickTriageTier(owner, id, false);
      chTrackB++;
    } else if (hasLaw) {
      mode = 'MIXED_HANDOFF';
      owner = pickPrimaryDomain(ch.ch, e.no, nonSrc);
      triageTier = pickTriageTier(owner, id, false);
      chTrackB++;
    }

    counts[mode]++;
    byTier[triageTier]++;
    if (owner !== 'TRACK_A') byDomain[owner] = (byDomain[owner] || 0) + 1;

    entries[id] = {
      file: `vi/book/${f}`,
      ch: ch.ch,
      no: e.no,
      mode,
      owner,
      triageTier,
      wasChinaOnly: isCn,
    };
  }

  // Chapter intro ownership: if >= 50% of entries are Track B or intro mentions CN hotlines/laws -> Track B
  const introHasCnLaw = /110|96110|12356|12333|12315|pháp luật|luật|trọng tài|công tích kim/i.test(ch.intro);
  const introOwner = chTrackB >= ch.entries.length / 2 || introHasCnLaw
    ? pickPrimaryDomain(ch.ch, 1, ch.intro)
    : 'TRACK_A';
  chapterIntros[`ch-${String(ch.ch).padStart(2, '0')}`] = {
    file: `vi/book/${f}`,
    owner: introOwner,
    mode: introOwner === 'TRACK_A' ? 'TRACK_A_UNIVERSAL' : 'TRACK_B_FULL',
  };
}

const docOwnership = {
  'danh-muc-do-dung-khan-cap-gia-dinh.md': { owner: 'TRACK_A', mode: 'TRACK_A_UNIVERSAL', triageTier: 'A' },
  'nhip-dong-ho-sinh-hoc-va-ca-dem.md': { owner: 'TRACK_A', mode: 'TRACK_A_UNIVERSAL', triageTier: 'A' },
  'vua-chan-doan-benh-man-tinh.md': { owner: 'TRACK_A', mode: 'TRACK_A_UNIVERSAL', triageTier: 'A' },
  'gap-nguoi-la-bi-nan-co-nen-dung-lai.md': { owner: 'L01', mode: 'TRACK_B_FULL', triageTier: 'P0' },
  'bi-cat-giam-roi-lam-gi-truoc.md': { owner: 'L03', mode: 'TRACK_B_FULL', triageTier: 'P0' },
  'truoc-khi-doi-viec-doi-thanh-pho.md': { owner: 'L03', mode: 'TRACK_B_FULL', triageTier: 'P0' },
  'cuoi-co-dang-khong.md': { owner: 'L05', mode: 'TRACK_B_FULL', triageTier: 'P1' },
  'lam-nen-tang-can-nhung-giay-phep-gi.md': { owner: 'L08', mode: 'TRACK_B_FULL', triageTier: 'P1' },
  'viec-can-lam-truoc-va-sau-khi-sinh-con.md': { owner: 'L09', mode: 'TRACK_B_FULL', triageTier: 'P1' },
};

const docFiles = readdirSync(DOCS_VI).filter(f => f.endsWith('.md')).sort();
const docs = {};
for (const df of docFiles) {
  docs[df] = { file: `vi/docs/${df}`, ...(docOwnership[df] || { owner: 'TRACK_A', mode: 'TRACK_A_UNIVERSAL', triageTier: 'A' }) };
}

const ownership = {
  schemaVersion: '3.0',
  generatedAt: new Date().toISOString(),
  summary: {
    totalEntries: Object.keys(entries).length,
    totalChapterIntros: Object.keys(chapterIntros).length,
    totalDocs: Object.keys(docs).length,
    countsByMode: counts,
    countsByTier: byTier,
    countsByLegalDomain: byDomain,
  },
  entries,
  chapterIntros,
  docs,
};

mkdirSync(LEGAL_DIR, { recursive: true });
mkdirSync(ED_DIR, { recursive: true });
writeFileSync(resolve(LEGAL_DIR, 'entry-ownership.json'), JSON.stringify(ownership, null, 2));

// Initialize localized-registry.json (empty at Wave 0A)
writeFileSync(resolve(LEGAL_DIR, 'localized-registry.json'), JSON.stringify({
  schemaVersion: '2.0',
  lawBaselineDate: '2026-11',
  updatedAt: new Date().toISOString(),
  entries: {},
  docs: {},
}, null, 2));

// Initialize review-tracker.json
writeFileSync(resolve(ED_DIR, 'review-tracker.json'), JSON.stringify({
  schemaVersion: '3.0',
  branch: 'vi-editorial-v3',
  activePhase: 'Wave 0A',
  styleAnchorVersion: null,
  phases: {
    '0A': { status: 'in_progress', description: 'Governance, Ownership Lock, QA Tooling & Tier A Proposal' },
    '0B': { status: 'pending', description: 'WebApp, EPUB & AI Q&A 5-Tier Upgrade' },
    'P1': { status: 'pending', description: 'Track A Streamlined (3 Waves A, ~22 batches)' },
    'P2': { status: 'pending', description: 'Track B P0 (L01, L03, L06, L04, L10-P0)' },
    'P3': { status: 'pending', description: 'Track B P1 (L02, L05, L07, L08, L09, L10-P1)' },
    'P4': { status: 'pending', description: 'Track B P2 Tagging & Final Release' },
  },
  batches: {},
}, null, 2));

console.log(JSON.stringify(ownership.summary, null, 2));
