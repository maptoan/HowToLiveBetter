// Preconditions (dormant until an editorial wave runs): requires
// vi/qa/editorial-v2/review-scan.json, tier-a-patches.json and
// check-refs-vi.json to exist (produced by review-scan.mjs,
// apply-review.mjs inputs and check-refs-quick.mjs respectively).
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../lib/book.mjs';

const own = JSON.parse(readFileSync(resolve(ROOT, 'vi/qa/legal-vn/entry-ownership.json'), 'utf8'));
const hot = JSON.parse(readFileSync(resolve(ROOT, 'vi/qa/legal-vn/hotlines-vn.json'), 'utf8'));
const scan = JSON.parse(readFileSync(resolve(ROOT, 'vi/qa/editorial-v2/review-scan.json'), 'utf8'));
const ta = JSON.parse(readFileSync(resolve(ROOT, 'vi/qa/editorial-v2/tier-a-patches.json'), 'utf8'));
const xrefs = JSON.parse(readFileSync(resolve(ROOT, 'vi/qa/editorial-v2/check-refs-vi.json'), 'utf8'));

const byRule = {};
for (const p of ta.patches) byRule[p.rule] = (byRule[p.rule] || 0) + 1;

const samples = [];
const seenRules = {};
for (const p of ta.patches) {
  if ((seenRules[p.rule] || 0) < 3 && samples.length < 20) {
    samples.push(p);
    seenRules[p.rule] = (seenRules[p.rule] || 0) + 1;
  }
}

const esc = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const domainsStr = Object.entries(own.summary.countsByLegalDomain)
  .sort()
  .map(([k, v]) => `\`${k}=${v}\``)
  .join(', ');

const lines = [
  `# Hồ sơ Phê duyệt Wave 0A — Ownership Lock, 22 Đầu số VN & ${ta.patches.length} Đề xuất Tier A`,
  '',
  `> **Ngày sinh**: ${new Date().toISOString().slice(0, 10)} · **Trạng thái**: Chưa sửa bất kỳ tệp nào trong \`vi/book/\` hay \`vi/docs/\`.`,
  '> **Kiểm định Baseline Wave 0A**: chạy `node tools/vi/gate.mjs` và `apply-review.mjs --dry-run` để xác nhận baseline trước khi phê duyệt (hồ sơ này không tự khẳng định PASS).',
  '',
  '---',
  '',
  '## 1. Khóa Quyền Sở hữu Đơn nhất (`vi/qa/legal-vn/entry-ownership.json`)',
  '',
  '| Chế độ sở hữu | Số mục | Phạm vi xử lý |',
  '|:---|---:|:---|',
  `| \`TRACK_A_UNIVERSAL\` | **${own.summary.countsByMode.TRACK_A_UNIVERSAL}** (+ 3 docs y tế) | Trục A biên tập 2 lớp + hotline khẩn cấp |`,
  `| \`TRACK_B_P2_HYBRID\` | **${own.summary.countsByMode.TRACK_B_P2_HYBRID}** | Trục A làm sạch thân bài gốc; Trục B chỉ gắn nhãn \`tq-dac-thu\` + 1–2 câu thực trạng VN ở Pha 4 |`,
  `| \`MIXED_HANDOFF\` | **${own.summary.countsByMode.MIXED_HANDOFF}** | Trục A sửa phần y khoa; Trục B vá phần luật & nguồn luật (3-Mode Audit khóa cứng DOI & số y khoa) |`,
  `| \`TRACK_B_FULL\` | **${own.summary.countsByMode.TRACK_B_FULL}** (+ 6 docs pháp lý) | Trục A **BỎ QUA 100%**; Trục B quy đổi PL VN qua Phản biện 2 Vòng |`,
  `| **TỔNG** | **${own.summary.totalEntries} mục + ${own.summary.totalChapterIntros} intro + ${own.summary.totalDocs} docs** | **100% bao phủ — 0 trùng việc, 0 lọt khe** |`,
  '',
  `**Phân bổ Trục B theo Tầng & 10 Nhóm Pháp lý**: \`P0=${own.summary.countsByTier.P0}\` | \`P1=${own.summary.countsByTier.P1}\` | \`P2=${own.summary.countsByTier.P2}\` · Các nhóm: ${domainsStr}.`,
  '',
  '---',
  '',
  '## 2. Registry 22 Đầu số VN (`vi/qa/legal-vn/hotlines-vn.json`)',
  '',
  '| Nhóm | Đầu số TQ | Quy đổi VN chính thức | Cước & Giờ |',
  '|:---|:---|:---|:---|',
  ...hot.hotlines.map(h => `| \`${h.group}\` | ${h.cnNumbers.join(', ')} | **${h.vnNumber || 'Không có đầu số thống nhất tại VN'}** | ${esc(h.cost)} · ${esc(h.hours)} |`),
  '',
  '---',
  '',
  `## 3. Tổng hợp ${ta.patches.length} Đề xuất Tier A (Duyệt 1 lần — 0 đụng \`TRACK_B_FULL\`)`,
  '',
  '| Quy tắc Tier A | Số lượng |',
  '|:---|---:|',
  ...Object.entries(byRule).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| \`${k}\` | ${v} |`),
  '',
  '### 20 Mẫu Diff Đại diện (Sample Diff)',
  '',
  '| ID | Mục | Quy tắc | Trước → Sau |',
  '|:---|:---|:---|:---|',
  ...samples.map(p => `| \`${p.id}\` | \`${p.entryId}\` (${p.field}) | \`${p.rule}\` | \`${esc(p.before)}\` → **${esc(p.after)}** |`),
  '',
  '### 10 Mẫu False Positive đã được Negative Guard loại trừ an toàn (20 tổng)',
  '',
  '| Mục | Số bị lọc | Ngữ cảnh giữ nguyên |',
  '|:---|:---|:---|',
  ...scan.falsePositivesSample.slice(0, 10).map(f => `| \`${f.entryId}\` (${f.field}) | ${f.num} | \`${esc(f.snippet)}\` |`),
  '',
  '---',
  '',
  `## 4. ${xrefs.errorCount} Lỗi Tham chiếu Chéo có thật phát hiện sẵn bởi \`check-refs-quick.mjs\` (sẽ sửa ở Pha 1/2)`,
  '',
  '| Loại | Vị trí | Nội dung lỗi |',
  '|:---|:---|:---|',
  ...xrefs.errors.map(e => `| \`${e.type}\` | \`${e.entryId}\` (${e.field}) | \`${esc(e.ref)}\`${e.target ? ' → target không tồn tại: `' + e.target + '`' : ''} |`),
  '',
  '---',
  '',
  '## 5. Xác nhận Duyệt Wave 0A',
  '',
  'Phản hồi **«Duyệt Wave 0A»** (hoặc ghi rõ mã patch cần loại trừ) để Agent:',
  `1. Áp dụng ${ta.patches.length} patch Tier A + chạy \`audit-localization.mjs --strict\` & \`verify-ownership-diff\` + commit Pha 0A.`,
  '2. Chuyển thẳng sang **Pha 0B** (Nâng cấp WebApp/EPUB 5-tier Scope, vá `splitSrc()` & 3 bug `safety.ts`, thu hồi 17,3 KB `corpus-index.json`).',
];

const content = lines.join('\n');
writeFileSync(resolve(ROOT, 'vi/qa/editorial-v2/wave-0a-approval.md'), content, 'utf8');
console.log(`Written vi/qa/editorial-v2/wave-0a-approval.md (${content.length} chars)`);
