import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBAPP_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEBAPP_DIR, '..');
const VI_DIR = path.join(REPO_ROOT, 'vi');
const VI_BOOK_DIR = path.join(VI_DIR, 'book');
const VI_DOCS_DIR = path.join(VI_DIR, 'docs');
const OUT_DATA_DIR = path.join(WEBAPP_DIR, 'public', 'data');
const OUT_CHAPTERS_DIR = path.join(OUT_DATA_DIR, 'chapters');
const OUT_DOCS_DIR = path.join(OUT_DATA_DIR, 'docs');

const COST_W = {
  money: { '0': 0, it: 1, nhieu: 2 },
  time: { it: 0, vua: 1, nhieu: 2 },
  will: { khong: 0, chut: 1, co: 2 },
};

const PRINCIPLE_OVERRIDES = new Set([
  '1-4', '1-6', '1-31', '1-36', '2-12',
  '5-1', '5-5', '5-6', '5-7', '5-27', '5-40',
  '8-4', '8-8', '8-17',
  '13-37', '13-38', '13-42',
  '14-4', '14-10', '14-12',
]);

// Institutional China chapters & strong markers for pure CN institutional procedures
const CN_INSTITUTION_CHAPTERS = new Set([7, 15, 19, 21, 24, 25, 31, 32]);
const CN_INSTITUTION_RE = new RegExp(
  [
    'quỹ dự trữ nhà ở',
    'dùng chung gia đình',
    'hộ khẩu',
    'đăng ký icp',
    'chứng nhận 3c',
    'trợ cấp sinh hoạt tối thiểu',
    'bảo hiểm y tế cư dân',
    'bảo hiểm y tế người lao động',
    'bảo hiểm xã hội trung quốc',
    'quyết toán thuế thu nhập cá nhân',
    'khấu trừ bổ sung chuyên biệt',
    'trọng tài lao động',
    'ngân hàng nhân dân trung quốc',
    'báo cáo tín dụng của ngân hàng nhân dân',
    'bảo hiểm thất nghiệp',
    'sở thuế',
    'lương hưu cơ bản',
    'lương hưu cá nhân',
    'công chứng tại trung quốc',
    'ứng dụng an sinh xã hội',
    'tòa án nhân dân',
    'cục quản lý thị trường',
    '12315',
    '12345',
    '12333',
    '12368',
    '12386',
    '12321',
    'ngân hàng thương mại nhỏ',
    'bảo hiểm tiền gửi 500\\.000 tệ',
    'trái phiếu kho bạc',
    'học nghề công lập',
    'thi công chức',
    'thi cao học',
    'chính sách hỗ trợ',
  ].join('|'),
  'i'
);

const LAW_BASELINE_DATE = '2026-11';
const SRC_OPEN = '([（「【《〈“‘«';
const SRC_CLOSE = '])）」】》〉”’»';

function splitSrc(text) {
  const parts = [];
  let buf = '';
  let depth = 0;
  let inAngle = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '<' && text.slice(i + 1, i + 5) === 'http') inAngle = true;
    else if (c === '>' && inAngle) inAngle = false;
    if (!inAngle) {
      if (SRC_OPEN.includes(c)) depth++;
      if (SRC_CLOSE.includes(c)) depth = Math.max(0, depth - 1);
    }
    const prevIsUrlClose = i > 0 && text[i - 1] === '>';
    const semi =
      !inAngle &&
      (c === '；' || (c === ';' && (prevIsUrlClose || /\s/.test(text[i + 1] || ''))));
    if (semi && depth === 0) {
      parts.push(buf);
      buf = '';
      continue;
    }
    buf += c;
  }
  parts.push(buf);
  return parts.map((s) => s.trim()).filter(Boolean);
}

function parseSourceItem(raw) {
  const urls = [];
  const seen = new Set();
  const urlRe = /<(https?:\/\/[^>\s]+)>|(https?:\/\/[^\s<>）)」】]+)/g;
  const cleaned = raw.replace(urlRe, (_, angleUrl, bareUrl) => {
    const href = (angleUrl || bareUrl || '').replace(/[.,;]+$/, '');
    if (href && !seen.has(href)) {
      seen.add(href);
      try {
        const u = new URL(href);
        urls.push({
          host: u.hostname.replace(/^www\./, ''),
          href: u.toString(),
        });
      } catch {
        // Ignore malformed URLs
      }
    }
    return '';
  });

  // Extract inline quotes («...» or 「...」) for collapsible display
  const quotes = [];
  const labelWithoutQuotes = cleaned
    .replace(/[：:]\s*「([^」]+)」/g, (_, q) => {
      quotes.push(q.trim());
      return '';
    })
    .replace(/「([^」]{25,})」/g, (_, q) => {
      quotes.push(q.trim());
      return '';
    })
    .replace(/[：:]\s*«([^»]+)»/g, (_, q) => {
      quotes.push(q.trim());
      return '';
    })
    .replace(/«([^»]{25,})»/g, (_, q) => {
      quotes.push(q.trim());
      return '';
    })
    .replace(/\s+/g, ' ')
    .replace(/[.;:,：\s]+$/, '')
    .trim();

  return {
    label: labelWithoutQuotes || raw.slice(0, 120).trim(),
    ...(quotes.length ? { quote: quotes.join(' · ') } : {}),
    urls,
  };
}

function rewriteDocLinks(text) {
  return text.replace(
    /\]\((?:\.\.\/|vi\/)?docs\/([a-z0-9-]+)\.md(?:#([^)]+))?\)/gi,
    (_, slug, hash) => `](#doc/${slug}${hash ? `?sec=${hash}` : ''})`
  );
}

const VN_NHOM_MAP = {
  'mang thai': ['mang-thai'],
  'trẻ nhỏ': ['tre-duoi-3'],
  'trẻ em': ['tre-3-18'],
  'người cao tuổi': ['nguoi-cao-tuoi'],
  'trên 35 tuổi': ['tu-35'],
  'trên 60 tuổi': ['tu-60'],
  'phụ nữ': ['phu-nu'],
  'phụ nữ trên 35 tuổi': ['phu-nu', 'tu-35'],
  'phụ nữ trên 60 tuổi': ['phu-nu', 'tu-60'],
};

function parseWho(raw) {
  if (!raw) return [];
  return raw
    .split(',')
    .map((branch) => {
      const b = branch.trim();
      if (!b) return [];
      if (VN_NHOM_MAP[b]) return [...VN_NHOM_MAP[b]];
      return b
        .split('+')
        .flatMap((t) => {
          const k = t.trim();
          return VN_NHOM_MAP[k] ? [...VN_NHOM_MAP[k]] : k ? [k] : [];
        });
    })
    .filter((b) => b.length > 0);
}

function extractCrossRefs(text, currentCh, validIds) {
  const found = new Set();
  const XREF_RE = new RegExp(
    [
      String.raw`(?:phần|chương)\s+(\d{1,2})\s*,?\s*mục\s+(\d{1,3})\b`,
      String.raw`mục\s+(\d{1,3})((?:\s*(?:,|và|đến)\s*(?:mục\s+)?\d{1,3}\b)*)(\s*,?\s+(?:của\s+)?(?:phần|chương)\s+)(\d{1,2})\b`,
      String.raw`mục\s+(\d{1,3})\b`,
    ].join('|'),
    'gi'
  );
  let m;
  while ((m = XREF_RE.exec(text)) !== null) {
    const [, c1, e1, e2, list, , c2, e3] = m;
    if (c1 && e1) {
      const id = `${+c1}-${+e1}`;
      if (validIds.has(id)) found.add(id);
    } else if (c2 && e2) {
      const c = +c2;
      if (!list || !/mục/i.test(list)) {
        const id = `${c}-${+e2}`;
        if (validIds.has(id)) found.add(id);
      }
      if (list) {
        const nums = list.match(/\d{1,3}/g) || [];
        for (const n of nums) {
          const id = `${c}-${+n}`;
          if (validIds.has(id)) found.add(id);
        }
      }
    } else if (e3 && currentCh) {
      const id = `${currentCh}-${+e3}`;
      if (validIds.has(id)) found.add(id);
    }
  }
  return [...found].sort((a, b) => {
    const [ac, an] = a.split('-').map(Number);
    const [bc, bn] = b.split('-').map(Number);
    return ac - bc || an - bn;
  });
}

function mapExplicitLawScope(raw) {
  if (!raw) return null;
  if (raw === 'vn') return 'vn_law';
  if (raw === 'vn-canh-bao') return 'vn_law_alert';
  if (raw === 'hon-hop-vn') return 'universal_vn_law';
  if (raw === 'tq-dac-thu') return 'cn_institution';
  return null;
}

function classifyScope(id, ch, explicitScope, chinaOnly, title, easy, note) {
  if (explicitScope) return explicitScope;
  if (!chinaOnly) return 'universal';
  if (PRINCIPLE_OVERRIDES.has(id)) return 'principle_cn_ref';
  const combined = `${title}\n${easy}\n${note}`;
  if (CN_INSTITUTION_CHAPTERS.has(ch) || CN_INSTITUTION_RE.test(combined)) {
    return 'cn_institution';
  }
  return 'principle_cn_ref';
}

function makeSlugHeading(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseChapterFile(filePath, chNum) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const lines = raw.split(/\r?\n/);

  let chapterTitle = '';
  const introLines = [];
  const entries = [];
  let cur = null;
  let curField = null;

  const FIELD_MAP = {
    'Chi phí': 'cost',
    'Nói dễ hiểu': 'easy',
    'Lợi ích': 'benefit',
    'Mức chứng cứ': 'grade',
    'Nguồn': 'srcRaw',
    'Ghi chú': 'note',
  };

  for (const line of lines) {
    const trimmedEnd = line.trimEnd();
    if (!chapterTitle) {
      const hm = /^#\s+(\d+)\.\s+(.+)$/.exec(trimmedEnd);
      if (hm) {
        chapterTitle = hm[2].trim();
        continue;
      }
      if (/^\[←/.test(trimmedEnd)) continue;
    }

    const em = /^###\s+(\d+)\.\s+(.+)$/.exec(trimmedEnd);
    if (em) {
      cur = {
        id: `${chNum}-${+em[1]}`,
        ch: chNum,
        n: +em[1],
        title: em[2].trim(),
        costTags: { money: '0', time: 'it', will: 'khong', level: 'nho', lens: 'tu-vong' },
        who: [],
        cost: '',
        easy: '',
        benefit: '',
        grade: 'C',
        srcRaw: '',
        note: '',
      };
      entries.push(cur);
      curField = null;
      continue;
    }

    if (!cur) {
      if (chapterTitle && trimmedEnd !== '') introLines.push(trimmedEnd);
      continue;
    }

    const tm = /^<!--\s*nhan-chi-phi:\s*(.*?)\s*-->$/.exec(trimmedEnd);
    if (tm) {
      const kvRe = /([a-z-]+)=(.+?)(?=\s+[a-z-]+=|$)/g;
      let kvm;
      while ((kvm = kvRe.exec(tm[1])) !== null) {
        const k = kvm[1];
        const v = kvm[2].trim();
        if (k === 'tien') cur.costTags.money = v;
        else if (k === 'thoi-gian') cur.costTags.time = v;
        else if (k === 'y-chi') cur.costTags.will = v;
        else if (k === 'loi-ich') cur.costTags.level = v;
        else if (k === 'quy-mo') cur.costTags.lens = v;
        else if (k === 'nhom') cur.who = parseWho(v);
        else if (k === 'phap-ly') cur.explicitScope = mapExplicitLawScope(v);
        else if (k === 'moc-pl') cur.lawDate = v;
      }
      curField = null;
      continue;
    }

    const fm = /^- (Chi phí|Nói dễ hiểu|Lợi ích|Mức chứng cứ|Nguồn|Ghi chú):\s*(.*)$/.exec(trimmedEnd);
    if (fm) {
      const key = FIELD_MAP[fm[1]];
      curField = key;
      cur[key] = fm[2].trim();
      continue;
    }

    if (curField && trimmedEnd !== '') {
      cur[curField] = cur[curField] ? `${cur[curField]}\n${trimmedEnd}` : trimmedEnd;
    }
  }

  for (const e of entries) {
    e.grade = (e.grade.match(/[ABC]/)?.[0] ?? 'C');
    e.cost = rewriteDocLinks(e.cost);
    e.easy = rewriteDocLinks(e.easy);
    e.benefit = rewriteDocLinks(e.benefit);
    e.note = rewriteDocLinks(e.note);

    const cs =
      (COST_W.money[e.costTags.money] ?? 0) +
      (COST_W.time[e.costTags.time] ?? 0) +
      (COST_W.will[e.costTags.will] ?? 0);
    e.costScore = cs;
    e.ratio =
      e.costTags.level === 'lon'
        ? cs === 0
          ? 'rat-cao'
          : cs <= 2
            ? 'cao'
            : 'binh-thuong'
        : e.costTags.level === 'vua'
          ? cs === 0
            ? 'cao'
            : 'binh-thuong'
          : 'binh-thuong';

    const legacyCnPrefix = /^Chỉ áp dụng ở Trung Quốc:/i.test(e.note);
    e.scope = classifyScope(e.id, e.ch, e.explicitScope || null, legacyCnPrefix, e.title, e.easy, e.note);
    e.chinaOnly = e.scope === 'cn_institution' || e.scope === 'principle_cn_ref';
    const noteWithoutPrefix = e.note.replace(
      /^(?:Chỉ áp dụng ở Trung Quốc|Đặc thù Trung Quốc — không áp dụng tại VN|Pháp luật Việt Nam(?:\s*\([^)]*\))?|Cảnh báo khác biệt PL Việt Nam(?:\s*\([^)]*\))?):\s*/i,
      ''
    );
    // Marker tranh cãi có thể đứng ở đầu câu sau dấu chấm (vd 30-16: «…là dữ liệu quốc tế. Còn tranh cãi. …»),
    // không chỉ ở đầu ghi chú. Regex cũ neo ^ bỏ sót 30-16; regex này bắt marker ở đầu câu
    // và đã kiểm chứng cho đúng 89 mục (chỉ thêm 30-16; 5-31/8-23 dùng từ «tranh cãi» thường nên giữ false).
    e.dispute = /(?:^|[.;:]\s)(?:Còn tranh cãi|Tranh cãi|Có tranh cãi)(?=[\s.,:;]|$)/i.test(noteWithoutPrefix);
    e.unverified = /(?:\bTODO\b|cần kiểm chứng|(?:mục|phần)\s+này\s+chưa\s+kiểm\s+chứng)/i.test(
      `${e.srcRaw}\n${e.benefit}\n${e.note}\n${e.cost}`
    );
    e.sources = splitSrc(e.srcRaw).map(parseSourceItem);
  }

  const intro = rewriteDocLinks(introLines.join('\n\n'));
  return {
    ch: chNum,
    slug: path.basename(filePath, '.md'),
    title: chapterTitle,
    intro,
    entries,
  };
}

function parseDocFile(filePath) {
  const slug = path.basename(filePath, '.md');
  const raw = fs.readFileSync(filePath, 'utf8');
  const cleanedRaw = rewriteDocLinks(
    raw.replace(/^\[←[^\n]*\n+/, '').trim()
  );
  const lines = cleanedRaw.split(/\r?\n/);

  let title = slug;
  const toc = [];
  const usedIds = new Set();
  const bodyLines = [];
  let firstParagraph = '';
  let foundTitle = false;
  let explicitDocScope = null;
  let docLawDate = undefined;

  for (const line of lines) {
    if (!foundTitle && /^#\s+(.+)$/.test(line)) {
      title = line.replace(/^#\s+/, '').trim();
      foundTitle = true;
      continue;
    }
    const sm = /^<!--\s*pham-vi:\s*(.*?)\s*-->$/.exec(line.trim());
    if (sm) {
      for (const kv of sm[1].split(/\s+/)) {
        const idx = kv.indexOf('=');
        if (idx === -1) continue;
        const k = kv.slice(0, idx);
        const v = kv.slice(idx + 1);
        if (k === 'phap-ly') explicitDocScope = mapExplicitLawScope(v);
        else if (k === 'moc-pl') docLawDate = v;
      }
      continue;
    }
    const hm = /^(#{2,3})\s+(.+)$/.exec(line);
    if (hm) {
      const level = hm[1].length;
      const text = hm[2].trim();
      let hid = makeSlugHeading(text) || `muc-${toc.length + 1}`;
      if (usedIds.has(hid)) {
        let k = 2;
        while (usedIds.has(`${hid}-${k}`)) k++;
        hid = `${hid}-${k}`;
      }
      usedIds.add(hid);
      toc.push({ level, id: hid, text });
    } else if (
      foundTitle &&
      !firstParagraph &&
      line.trim() &&
      !/^Chỉ áp dụng ở Trung Quốc:/i.test(line.trim()) &&
      !/^[-|>]/i.test(line.trim())
    ) {
      firstParagraph = line.trim();
    }
    bodyLines.push(line);
  }

  const content = bodyLines.join('\n').trim();
  const legacyDocCn = /Chỉ áp dụng ở Trung Quốc:/i.test(content.slice(0, 1200));
  const docScope = explicitDocScope || (legacyDocCn ? 'principle_cn_ref' : 'universal');
  const chinaOnly = docScope === 'cn_institution' || docScope === 'principle_cn_ref';
  const hasTable = /^\|.+\|\s*$/m.test(content);
  const words = content.split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(2, Math.round(words / 220));

  // Build hierarchical chunks for Client-side RAG (## -> ### when > 1800 chars, excluding ## Nguồn)
  const chunks = [];
  const h2Sections = content.split(/(?=^##\s+)/m).filter((s) => s.trim());
  let secIdx = 0;
  for (const sec of h2Sections) {
    const h2Match = /^##\s+(.+)$/m.exec(sec);
    const h2Title = h2Match ? h2Match[1].trim() : 'Mở đầu';
    if (/^(?:[IVX]+\.\s*)?(?:Nguồn|Tài liệu nguồn|Tham khảo)/i.test(h2Title)) {
      continue;
    }
    if (sec.length > 1800 && /^###\s+/m.test(sec)) {
      const h3Parts = sec.split(/(?=^###\s+)/m).filter((p) => p.trim());
      let subIdx = 0;
      for (const sub of h3Parts) {
        const h3Match = /^###\s+(.+)$/m.exec(sub);
        const h3Title = h3Match ? h3Match[1].trim() : '';
        const text = sub.replace(/^#{2,3}\s+.+$/m, '').trim();
        if (!text) continue;
        chunks.push({
          id: `DOC:${slug}#s${secIdx}-${subIdx}`,
          slug,
          docTitle: title,
          heading: h3Title ? `${h2Title} — ${h3Title}` : h2Title,
          headingId: makeSlugHeading(h3Title || h2Title),
          chinaOnly,
          text: text.slice(0, 2200),
        });
        subIdx++;
      }
    } else {
      const text = sec.replace(/^##\s+.+$/m, '').trim();
      if (text) {
        chunks.push({
          id: `DOC:${slug}#s${secIdx}`,
          slug,
          docTitle: title,
          heading: h2Title,
          headingId: makeSlugHeading(h2Title),
          chinaOnly,
          text: text.slice(0, 2200),
        });
      }
    }
    secIdx++;
  }

  return {
    meta: {
      slug,
      title,
      summary: firstParagraph.slice(0, 220),
      chinaOnly,
      scope: docScope,
      ...(docLawDate ? { lawDate: docLawDate } : {}),
      readMinutes,
      hasTable,
    },
    full: {
      slug,
      title,
      summary: firstParagraph,
      chinaOnly,
      scope: docScope,
      ...(docLawDate ? { lawDate: docLawDate } : {}),
      readMinutes,
      hasTable,
      toc,
      content,
    },
    chunks,
  };
}

function parseGlossary(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const items = [];
  for (const line of raw.split(/\r?\n/)) {
    if (/^##\s+/.test(line.trim())) break;
    const m = /^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/.exec(line.trim());
    if (!m) continue;
    const term = m[1].trim();
    const def = m[2].trim();
    if (term === 'Thuật ngữ' || /^---/.test(term)) continue;
    const aliases = [term];
    // Extract parenthetical or comma aliases like "KTC 95% (95% CI)" or "d, g"
    const paren = /\(([^)]+)\)/.exec(term);
    if (paren) {
      aliases.push(term.replace(/\s*\([^)]+\)/, '').trim());
      aliases.push(paren[1].trim());
    }
    if (term.includes(',')) {
      for (const part of term.split(',')) {
        const p = part.trim();
        if (p.length >= 2) aliases.push(p);
      }
    }
    items.push({
      term,
      aliases: [...new Set(aliases.filter(Boolean))],
      definition: def,
    });
  }
  // §2 «Vài đơn vị, ký hiệu và phạm vi của bản tiếng Việt»: bảng quy đổi tệ → đồng.
  // Vòng lặp trên dừng ở dòng `##` đầu tiên nên bảng này trước đây bị rớt (38/46 mục).
  // Đọc 7 dòng quy đổi thành 7 item (term «N tệ», definition «≈ M đồng») + 1 item «Tệ»
  // (đơn vị tiền tệ; tỉ giá gốc Vietcombank 27/11/2026: 1 tệ ≈ 3.939 đồng).
  const lines = raw.split(/\r?\n/);
  const convStart = lines.findIndex((l) => /^\|\s*Tệ\s*\|\s*≈\s*Đồng\s*\|$/.test(l.trim()));
  if (convStart >= 0) {
    items.push({
      term: 'Tệ',
      aliases: ['Tệ', 'CNY', 'nhân dân tệ'],
      definition:
        'Đơn vị tiền tệ Trung Quốc (nhân dân tệ, CNY). Quy đổi theo tỉ giá làm việc: 1 tệ = 4.000 đồng (cơ sở: giá bán ra của Vietcombank ngày 27/11/2026 là 1 tệ ≈ 3.939 đồng). Bảng quy đổi dùng để nhẩm độ lớn.',
    });
    for (let i = convStart + 2; i < lines.length; i++) {
      const row = /^\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|$/.exec(lines[i].trim());
      if (!row) break;
      items.push({
        term: `${row[1]} tệ`,
        aliases: [`${row[1]} tệ`, `${row[1]} CNY`],
        definition: `≈ ${row[2]} đồng`,
      });
    }
  }
  return items;
}

function writeJsonDeterministic(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data), 'utf8');
}

function writeJsDeterministic(filePath, jsCode) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const safeJs = jsCode.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  fs.writeFileSync(filePath, safeJs, 'utf8');
}

// costShort v3 (pha giá Gói 1): quét độ sâu ngoặc, giữ trọn ngoặc khi đóng
// trong trần 130, ngoặc mở sớm làm thân <60 thì ghép «(…)» với phần sau ngoặc,
// không thêm «…» khi câu đã trọn, không bao giờ trả rỗng. Hai bảo vệ bổ sung:
// (i) không cắt giữa cụm số lời — kéo tới hết đơn vị «đồng»/«tệ» nếu ≤130,
// quá trần thì lùi về trước cụm số; (ii) tránh danh từ treo — thân cắt kết
// thúc bằng «, X» một từ mở mệnh đề mới thì lùi về ranh giới mệnh đề gần nhất.
function cutCostShort(s) {
  if (s.length <= 105) return s;
  const LIMIT = 102, MAX = 130;
  const NUMWORD = '(?:một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|mấy|vài|chục|trăm|nghìn|triệu|tỷ|khoảng|hơn|đến)';
  const PHRASE_RE = new RegExp(`(?<![\\p{L}\\p{N}])${NUMWORD}(?:\\s+${NUMWORD})*\\s+(?:đồng|tệ)(?![\\p{L}\\p{N}])`, 'giu');
  const phraseSpans = (text) => {
    const spans = [];
    PHRASE_RE.lastIndex = 0;
    let m;
    while ((m = PHRASE_RE.exec(text)) !== null) spans.push({ start: m.index, end: m.index + m[0].length });
    return spans;
  };
  const adjustCut = (text, cut) => {
    for (let guard = 0; guard < 10; guard++) {
      let changed = false;
      for (const sp of phraseSpans(text)) {
        if (cut > sp.start && cut < sp.end) {
          cut = sp.end <= MAX ? sp.end : sp.start;
          changed = true;
          break;
        }
      }
      let end = cut;
      while (end > 0 && text[end - 1] === ' ') end--;
      const body = text.slice(0, end);
      const m = /[,;]\s+(\S+)$/.exec(body);
      if (m && /[\p{L}\p{N}]/u.test(m[1])) {
        const commaIdx = body.length - m[0].length;
        if (commaIdx > 0) { cut = commaIdx; changed = true; }
      }
      if (!changed) break;
    }
    return cut;
  };
  const stack = [];
  for (let i = 0; i < LIMIT; i++) {
    if (s[i] === '(') stack.push(i);
    else if (s[i] === ')') stack.pop();
  }
  let cut = LIMIT, kept = false, closePos = -1, runStart = stack.length ? stack[0] : LIMIT;
  if (stack.length > 0 || s[LIMIT] === '(') {
    if (s[LIMIT] === ')' && stack.length > 0) {
      closePos = LIMIT;
    } else {
      let d = stack.length + (s[LIMIT] === '(' ? 1 : 0);
      for (let i = LIMIT + 1; i < s.length; i++) {
        if (s[i] === '(') d++;
        else if (s[i] === ')') { d--; if (d === 0) { closePos = i; break; } }
      }
    }
    if (closePos !== -1 && closePos <= MAX) { cut = closePos + 1; kept = true; }
    else cut = runStart;
  }
  if (!kept) {
    const sp = s.lastIndexOf(' ', cut);
    if (sp > 40) cut = sp;
  }
  cut = adjustCut(s, cut);
  let body = s.slice(0, cut).trimEnd();
  if (!kept && (stack.length > 0 || s[LIMIT] === '(') && body.length < 60 && closePos !== -1) {
    const prefix = s.slice(0, runStart).trimEnd();
    const suffix = s.slice(closePos + 1).trimStart();
    const joiner = /^[.,;:!?]/.test(suffix) ? '' : ' ';
    let cand = prefix ? `${prefix} (…)${joiner}${suffix}` : `(…)${joiner}${suffix}`;
    cand = cand.replace(/[.!?。]+$/, '');
    if (cand.length > MAX) {
      const sp = cand.lastIndexOf(' ', MAX);
      let ccut = sp > 40 ? sp : MAX;
      ccut = adjustCut(cand, ccut);
      cand = cand.slice(0, ccut).trimEnd();
      let dd = 0; for (const c of cand) { if (c === '(') dd++; else if (c === ')') dd--; }
      if (dd !== 0) cand = body;
    }
    if (/[\p{L}\p{N}]/u.test(suffix) && cand.length > body.length) body = cand;
  }
  if (body.length === 0) {
    const sp = s.lastIndexOf(' ', LIMIT);
    body = s.slice(0, sp > 0 ? sp : LIMIT).trimEnd().replace(/\(+$/, '').trimEnd();
  }
  if (s.startsWith(body) && /^[.!?。\s]*$/.test(s.slice(body.length))) return s;
  return `${body}…`;
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(VI_DIR, 'manifest.json'), 'utf8'));

  // Clean output dirs cleanly
  fs.rmSync(OUT_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_CHAPTERS_DIR, { recursive: true });
  fs.mkdirSync(OUT_DOCS_DIR, { recursive: true });

  const chapterFiles = fs
    .readdirSync(VI_BOOK_DIR)
    .filter((f) => /^\d{2}-.*\.md$/.test(f))
    .sort();

  const parsedChapters = chapterFiles.map((f) => {
    const chNum = Number.parseInt(f.slice(0, 2), 10);
    return parseChapterFile(path.join(VI_BOOK_DIR, f), chNum);
  });

  const validIds = new Set();
  for (const ch of parsedChapters) {
    for (const e of ch.entries) validIds.add(e.id);
  }

  const chaptersMeta = [];
  const indexEntries = [];

  for (const ch of parsedChapters) {
    chaptersMeta.push({
      ch: ch.ch,
      slug: ch.slug,
      title: ch.title,
      summary: ch.intro.split(/\n\n/)[0]?.slice(0, 220) || '',
      count: ch.entries.length,
    });

    const fullChapterEntries = {};
    for (const e of ch.entries) {
      const crossRefs = extractCrossRefs(
        `${e.cost}\n${e.easy}\n${e.benefit}\n${e.note}`,
        e.ch,
        validIds
      ).filter((id) => id !== e.id);

      const firstSentence = e.cost.split(/(?<=[.!?。])\s+/)[0] || e.cost;
      const costShort = cutCostShort(firstSentence);

      const idxEntry = {
        id: e.id,
        ch: e.ch,
        n: e.n,
        title: e.title,
        easy: e.easy,
        costShort,
        costTags: e.costTags,
        costScore: e.costScore,
        ratio: e.ratio,
        grade: e.grade,
        scope: e.scope,
        sourceCount: e.sources.length,
      };
      if (e.who.length) idxEntry.who = e.who;
      // Omit redundant chinaOnly in corpus-index.json (derived from 5-tier scope, saves ~7.3 KB)
      if (e.lawDate && e.lawDate !== LAW_BASELINE_DATE) idxEntry.lawDate = e.lawDate;
      if (e.dispute) idxEntry.dispute = true;
      if (e.unverified) idxEntry.unverified = true;
      if (crossRefs.length) idxEntry.crossRefs = crossRefs;
      indexEntries.push(idxEntry);

      fullChapterEntries[e.id] = {
        id: e.id,
        ch: e.ch,
        n: e.n,
        title: e.title,
        cost: e.cost,
        easy: e.easy,
        benefit: e.benefit,
        note: e.note,
        grade: e.grade,
        costTags: e.costTags,
        costScore: e.costScore,
        ratio: e.ratio,
        who: e.who,
        chinaOnly: e.chinaOnly,
        scope: e.scope,
        ...(e.lawDate ? { lawDate: e.lawDate } : {}),
        dispute: e.dispute,
        unverified: e.unverified,
        sources: e.sources,
        crossRefs,
      };
    }

    const chKey = String(ch.ch).padStart(2, '0');
    const chapterPayload = {
      schemaVersion: 1,
      ch: ch.ch,
      slug: ch.slug,
      title: ch.title,
      intro: ch.intro,
      entries: fullChapterEntries,
    };
    writeJsonDeterministic(path.join(OUT_CHAPTERS_DIR, `${chKey}.json`), chapterPayload);
    writeJsDeterministic(
      path.join(OUT_CHAPTERS_DIR, `${chKey}.js`),
      `window.__LDG_CHAPTERS__=window.__LDG_CHAPTERS__||{};window.__LDG_CHAPTERS__[${JSON.stringify(chKey)}]=${JSON.stringify(chapterPayload)};`
    );
  }

  // Parse 9 long-form docs
  const docFiles = fs
    .readdirSync(VI_DOCS_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort();

  const docsMeta = [];
  const docChunks = [];
  for (const f of docFiles) {
    const parsed = parseDocFile(path.join(VI_DOCS_DIR, f));
    docsMeta.push(parsed.meta);
    docChunks.push(...parsed.chunks);
    const docPayload = {
      schemaVersion: 1,
      ...parsed.full,
    };
    writeJsonDeterministic(path.join(OUT_DOCS_DIR, `${parsed.meta.slug}.json`), docPayload);
    writeJsDeterministic(
      path.join(OUT_DOCS_DIR, `${parsed.meta.slug}.js`),
      `window.__LDG_DOCS__=window.__LDG_DOCS__||{};window.__LDG_DOCS__[${JSON.stringify(parsed.meta.slug)}]=${JSON.stringify(docPayload)};`
    );
  }

  // Parse glossary
  const glossary = parseGlossary(path.join(VI_DIR, 'front', 'glossary.md'));

  // Write index files (deterministic — uses sourceDate/sourceCommit from manifest, no Date.now())
  const corpusIndexPayload = {
    schemaVersion: 2,
    meta: {
      sourceDate: manifest.source.sourceDate,
      sourceCommit: manifest.source.sourceCommit.slice(0, 7),
      lawBaselineDate: LAW_BASELINE_DATE,
      totalChapters: chaptersMeta.length,
      totalEntries: indexEntries.length,
      totalDocs: docsMeta.length,
    },
    chapters: chaptersMeta,
    entries: indexEntries,
  };
  const docsIndexPayload = {
    schemaVersion: 1,
    docs: docsMeta,
    chunks: docChunks,
  };
  const glossaryPayload = {
    schemaVersion: 1,
    items: glossary,
  };

  writeJsonDeterministic(path.join(OUT_DATA_DIR, 'corpus-index.json'), corpusIndexPayload);
  writeJsonDeterministic(path.join(OUT_DATA_DIR, 'docs-index.json'), docsIndexPayload);
  writeJsonDeterministic(path.join(OUT_DATA_DIR, 'glossary.json'), glossaryPayload);

  writeJsDeterministic(
    path.join(OUT_DATA_DIR, 'corpus-core.js'),
    `window.__LDG_CORE__={corpusIndex:${JSON.stringify(corpusIndexPayload)},docsIndex:${JSON.stringify(docsIndexPayload)},glossary:${JSON.stringify(glossaryPayload)}};`
  );

  console.log(
    `[build-corpus] Built ${chaptersMeta.length} chapters, ${indexEntries.length} entries, ${docsMeta.length} docs (${docChunks.length} RAG chunks), ${glossary.length} glossary terms.`
  );
}

main();
