# Cẩm nang sống đáng giá — bản tiếng Việt

Bản dịch tiếng Việt của 《高性价比人生指南》 (HowToLiveBetter), nguyên tác của **eternity4719**: <https://github.com/eternity4719/HowToLiveBetter>.

Kho mã nguồn, bản phát hành và nơi gửi báo lỗi của bản tiếng Việt: <https://github.com/thuongtin/HowToLiveBetter>.

Ấn bản điện tử: **`dist/HowToLiveBetter-vi.epub`** (EPUB 3, reflowable, ngôn ngữ `vi`). Ứng dụng WebApp PWA tiếng Việt ở thư mục gốc của kho (`index.html`, mã nguồn `webapp/`); ba file tải về trong `downloads/` sinh từ kho này.

## Nội dung

- 34 chương, 772 mục lời khuyên (mức chứng cứ A = 497, B = 223, C = 52; 89 mục còn tranh cãi theo định nghĩa chuẩn ở `vi/STYLE.md` §3c).
- 429/772 mục đã quy đổi sang pháp luật và đầu số dịch vụ công Việt Nam mốc 11/2026 (230 quy đổi thuần, 170 cảnh báo khác biệt, 29 hỗn hợp); 333 mục phổ quát; 10 mục đặc thù Trung Quốc giữ nguyên bối cảnh Trung Quốc.
- Mỗi mục: tiêu đề (một lời khuyên), Chi phí, Nói dễ hiểu, Lợi ích, Mức chứng cứ, Nguồn, Ghi chú.
- 9 bài dài (phụ lục) về hôn nhân, đồ dùng khẩn cấp, sơ cứu người lạ, giấy phép làm nền tảng, nhịp sinh học và ca đêm, mất việc, sinh con, bệnh mạn tính, đổi việc đổi thành phố.
- Lời giới thiệu của bản dịch, ghi chú về bối cảnh và quy đổi pháp luật Việt Nam, bảng thuật ngữ (46 thuật ngữ trong glossary của ứng dụng).

Quy ước dịch và biên tập nằm trong [STYLE.md](STYLE.md) (cấu trúc mục và bảng `nhom=` ở §2, định nghĩa đếm tranh cãi ở §3c, nhãn pháp lý ở §4b, chính sách tiền tệ ở §4c — pha chuyển đổi giá tệ sang đồng chưa thi công, giá trong sách hiện vẫn ghi tệ).

## Cấu trúc kho

```
vi/
  front/           lời giới thiệu, bối cảnh, bảng thuật ngữ, ấn bản
  book/            34 chương tiếng Việt (nguồn cho EPUB, ứng dụng và file tải về)
  docs/            9 bài dài tiếng Việt
  fonts/           Literata, Be Vietnam Pro, Cormorant Garamond (OFL 1.1)
  source.json      commit nguyên tác, giấy phép, nguồn
  manifest.json    bản đồ nguồn Trung → bản dịch, số mục, tình trạng
  qa/              báo cáo kiểm tra, sổ hiệu chỉnh, bảng đối chiếu tham chiếu,
                   hồ sơ pháp luật Việt Nam (legal-vn/), dữ liệu hệ biên tập
                   (editorial-v2/: file sinh lại được đưa vào .gitignore,
                   chỉ giữ disposition đã chốt)
tools/vi/
  make-tasks.mjs / make-intro-tasks.mjs / make-doc-tasks.mjs
                   cắt nguyên tác thành lô dịch (mục, mở đầu chương, bài dài)
  check-out.mjs     kiểm tra một lô: số mục, trường, số, link, chữ Hán
  check-chapter.mjs / check-intro.mjs / check-doc.mjs
                   kiểm tra chương, mở đầu chương, bài dài sau biên tập
  merge.mjs / merge-intros.mjs / merge-docs.mjs
                   gộp bản dịch vào vi/, ép lại Nguồn và nhãn chi phí
  sync-sources.mjs  đồng bộ trường Nguồn theo nguyên văn nguyên tác
  fixups.mjs        các sửa tay đã kiểm chứng, chạy lại sau mỗi lần gộp
  normalize-units.mjs   đổi «vạn / 亿» sang cách viết Việt Nam
  normalize-terms.mjs   thống nhất «phần/mục», KTC, tên cơ quan
  postmerge.mjs     gộp + chuẩn hóa + audit + manifest đúng thứ tự
  make-review-tasks.mjs sinh đề bài soát độc lập từng chương
  audit.mjs         audit kinh điển: đối chiếu toàn bộ với nguyên tác,
                   cổng thoát mã 1 khi thiếu số/lệch nguồn; miễn trừ có lý do
                   trong audit-exemptions.json; đầu ra vi/qa/audit.json
  audit-localization.mjs
                   audit bản địa hoá 3 chế độ của hệ biên tập, chạy --strict
                   ở tầng 1 của gate.mjs; đầu ra riêng vi/qa/audit-localization.json
  check-refs-vi.mjs kiểm tra tham chiếu chéo kinh điển (--check; sinh bảng
                   đối chiếu vi/qa/bang-doi-chieu-tham-chieu.md;
                   miễn trừ trong check-refs-vi.exemptions.json)
  check-refs-quick.mjs
                   kiểm tra tham chiếu chéo nhanh của hệ biên tập
  gate.mjs          cổng hồi quy hệ biên tập: audit-localization --strict,
                   check-refs-quick, dựng EPUB, build:corpus, verify:corpus,
                   test:core, typecheck
  review-scan.mjs   quét soát xét của hệ biên tập
  apply-review.mjs  áp patch soát xét (sao lưu vào editorial-v2/backups)
  verify-ownership-diff.mjs
                   kiểm tra patch không chạm mục thuộc diện quy đổi toàn phần
  build-wave-digest.mjs / make-wave0a-approval.mjs
                   tài liệu phê duyệt từng đợt soát xét (cần dữ liệu editorial-v2)
  build-ownership.mjs
                   dựng lại sổ sở hữu mục và registry phê duyệt — CÓ KHOÁ:
                   chỉ chạy khi chủ đích đặt ALLOW_BUILD_OWNERSHIP=1 sau rà soát
                   (chạy thường sẽ dựng lại registry 457 mục APPROVED_R2)
  unpack-edited-ebook.mjs
                   tách file Markdown gộp về cây vi/ (ghi đè không sao lưu —
                   chỉ chạy trên bản scratch)
  manifest.mjs      sinh vi/manifest.json
  make-cover.mjs    dựng bìa 1600×2400
  build-epub.mjs    dựng EPUB
  qa-all.mjs        chạy toàn bộ kiểm tra sách và ghi vi/qa/report.md
  check-content.mjs / check-links.mjs
                   đối chiếu nội dung và liên kết nội bộ trong EPUB đã dựng
  render-qa.mjs     chụp ảnh các trang ở 3 khổ màn hình
  pack-ebook-md.py / build-ebook-docx.py / build-downloads.py
                   sinh 3 file tải về (MD → DOCX → chép EPUB từ dist/);
                   phụ thuộc Python ghim trong requirements-docx.txt
  lib/parse-vi.mjs  thư viện phân tích cây vi/ dùng chung cho hệ biên tập
webapp/
  scripts/build-corpus.mjs    sinh dữ liệu ứng dụng từ vi/ (772 mục, 71 đoạn RAG)
  scripts/verify-corpus.mjs   kiểm định dữ liệu (772 mục, tranh cãi 89, glossary 46)
  scripts/test-core.mjs       79 câu tự kiểm tra + 10 truy vấn Golden Q1–Q10,
                              bộ chặn an toàn, hậu kiểm trích dẫn
  scripts/publish-root.mjs    xuất bản bản PWA tĩnh ra thư mục gốc của kho
  scripts/smoke-deep-link.mjs / smoke-profile-filter.mjs
                              kiểm tra khói bản publish (liên kết sâu, lọc hồ sơ)
```

## Dựng lại và kiểm định

Yêu cầu: Node.js ≥ 22, Java (để chạy EPUBCheck), Chrome/Chromium (để dựng bìa và chụp ảnh kiểm tra), Python 3 với `python-docx` và `lxml` (để sinh file tải về, xem `tools/vi/requirements-docx.txt`).

Thứ tự chuẩn sau khi sửa sách: kiểm tra sách bằng `qa-all`, sinh và kiểm định dữ liệu ứng dụng, rồi mới publish.

```bash
# 1. Sách: audit kinh điển + manifest + dựng EPUB + kiểm tra nội dung/liên kết
npm --prefix tools/vi ci
node tools/vi/qa-all.mjs
java -jar epubcheck.jar dist/HowToLiveBetter-vi.epub

# 2. Tham chiếu chéo kinh điển
node tools/vi/check-refs-vi.mjs --check

# 3. Ứng dụng: sinh dữ liệu, kiểm định, kiểm tra lõi, publish ra gốc kho
cd webapp
npm ci
npm run build:corpus
npm run verify:corpus
npm run test:core
npm run typecheck
npm run publish:root
cd ..

# 4. File tải về (sau khi EPUB ở dist/ đã dựng)
python3 tools/vi/build-downloads.py
```

Cổng hồi quy của hệ biên tập (audit bản địa hoá, tham chiếu nhanh, EPUB, dữ liệu ứng dụng) chạy riêng:

```bash
node tools/vi/gate.mjs
```

Tách ngược từ file Markdown gộp của ứng dụng về cây `vi/` (chỉ khi đồng bộ từ bản hiệu đính đơn lẻ):

```bash
node tools/vi/unpack-edited-ebook.mjs webapp/public/downloads/ebook-vi-hieu-dinh-hoan-thien.md
```

Cảnh báo: lệnh trên ghi đè `vi/front`, `vi/book`, `vi/docs` mà không sao lưu — chỉ chạy trên bản sao scratch, kiểm tra diff xong mới chép về cây thật. Sau khi tách, chạy lại `qa-all`, `build:corpus` + `verify:corpus` và `publish:root` theo thứ tự trên.

Quy trình dịch (chạy khi cần cập nhật theo nguyên tác mới):

```bash
node tools/vi/make-tasks.mjs     # sinh vi/qa/tasks/*.md
# dịch từng lô vào vi/qa/out/*.md, kiểm tra bằng check-out.mjs
node tools/vi/merge.mjs          # gộp chương đã đủ mục
node tools/vi/normalize-units.mjs
node tools/vi/audit.mjs          # audit kinh điển đối chiếu nguyên tác
node tools/vi/build-epub.mjs
```

## Kiểm tra chất lượng

Hai hệ kiểm định chạy song song, không thay thế nhau:

- **Audit kinh điển (`audit.mjs`)** đối chiếu bản dịch với nguyên tác Trung Quốc: mỗi chương đủ số mục; mỗi mục đủ sáu trường và nhãn chi phí; mọi con số trong nguyên tác xuất hiện trong bản dịch cùng mục (kể cả khoảng tin cậy, tỷ số, số điều luật); trường `Nguồn` khớp nguyên tác; ngoài trường `Nguồn` không còn chữ Hán. Đây là cổng cứng: còn mục thiếu số (`numMissing`) hoặc lệch nguồn (`sourceMismatch`) thì thoát mã 1. Các ca dương tính giả đã biết được miễn trừ có ghi lý do trong `tools/vi/audit-exemptions.json` (ánh xạ đầu số khẩn cấp 18 mục/20 số, miễn trừ số 2 mục, chuẩn hoá nguồn 13 mục, ánh xạ tên nguồn 119 mục, miễn trừ theo hash nguồn 7 mục); 429 mục đã quy đổi pháp luật Việt Nam đối chiếu theo hồ sơ riêng trong `vi/qa/legal-vn/`. Miễn trừ theo hash tự hết hiệu lực khi nguồn bị sửa, và cổng đã được kiểm chứng bằng đột biến (sửa DOI, số liệu hoặc ghi chú nguồn đều bị báo lại).
- **Audit bản địa hoá (`audit-localization.mjs --strict`)** là tầng 1 của `gate.mjs` thuộc hệ biên tập, đầu ra riêng `vi/qa/audit-localization.json` (không ghi đè đầu ra của audit kinh điển). Ba chế độ: phổ quát (bảo toàn số liệu nghiên cứu và URL/DOI gốc), quy đổi pháp luật Việt Nam (bắt buộc trạng thái `APPROVED_R2` trong `vi/qa/legal-vn/localized-registry.json`, kiểm tra nguồn `.gov.vn`/`vbpl.vn`/`quochoi.vn`, chặn tên cơ quan đã giải thể), hỗn hợp y khoa + pháp luật Việt Nam (khoá DOI/URL y khoa quốc tế, đồng thời kiểm tra cơ quan pháp luật Việt Nam).
- **Tham chiếu chéo**: `check-refs-vi.mjs --check` kiểm tra 1.897 tham chiếu chương/mục trong Markdown (0 chết, 0 tự trỏ; bảng đối chiếu 1.072 tham chiếu có ghi số phần tại `vi/qa/bang-doi-chieu-tham-chieu.md`); `check-refs-quick.mjs` là bản nhanh của hệ biên tập; `check-links.mjs` kiểm tra liên kết nội bộ trong EPUB (2.691 liên kết, 0 hỏng).
- **EPUBCheck 5.4.0**: mục tiêu 0 lỗi, 0 cảnh báo trên chính file EPUB sẽ giao.
- **Dữ liệu ứng dụng**: `verify:corpus` khẳng định 772 mục, 89 mục còn tranh cãi, 46 thuật ngữ glossary; `test:core` chạy 79 câu tự kiểm tra và 10 truy vấn Golden Q1–Q10 (Recall@5 ≥ 9/10, Top-3 ≥ 8/10) cùng bộ chặn khẩn cấp 115/114/113.
- **Thị giác**: `render-qa.mjs` chụp trang bìa, trang tiêu đề, mục lục, mở chương, một mục, phụ lục ở 620, 820 và 1100 px.

Giới hạn đã biết: chưa có người bản ngữ đọc toàn bộ; mới kiểm tra bằng EPUBCheck và Chromium, chưa thử Apple Books, Kindle, Kobo, Thorium, Calibre; 2.453 liên kết ngoài chưa kiểm tra trực tuyến; nội dung pháp luật gắn với mốc Việt Nam 11/2026 ở mục đã quy đổi, mục đặc thù Trung Quốc giữ nguyên bối cảnh Trung Quốc.

## Giấy phép và ghi công

- Nguyên tác và bản dịch phát hành theo **CC BY 4.0**: <https://creativecommons.org/licenses/by/4.0/>.
- Bản dịch kế thừa bản cộng đồng của **chuanman2707** (CC BY 4.0), sau đó được đối chiếu lại với nguyên tác tiếng Trung và dịch lại toàn bộ theo bản hiện hành.
- Phông chữ theo SIL Open Font License 1.1; xem `fonts/`.

Đây là ấn bản không chính thức, không liên kết với nhà xuất bản của bản tiếng Trung.
