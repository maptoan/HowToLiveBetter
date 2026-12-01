# Danh sách kiểm tra phát hành

Phiên bản danh sách: 01/12/2026 (cập nhật sau đợt đồng bộ repo: kho này là nguồn sự thật duy nhất cho cả sách, WebApp và hệ biên tập; các ô chỉ được đánh dấu sau khi chạy lại trên đúng commit phát hành).

Bản dịch tiếng Việt của *Cẩm nang sống đáng giá*. Mọi mục dưới đây phải được chạy lại trên đúng commit phát hành.

## 1. Nguồn và phạm vi

- [ ] `book/` không đổi so với mốc phát hành trước (`git diff --stat <mốc trước> -- book/` rỗng): nguyên tác là bản tham chiếu đóng băng, sửa tiếng Trung ở kho nguyên tác phía trên. `index.html` và `README.md` ở gốc nay thuộc phía tiếng Việt (bản publish của WebApp), không còn thuộc phạm vi nguyên tác.
- [ ] `vi/manifest.json`: `chaptersComplete = 34`, `entriesVerified = 772`, `coverage = 1`.
- [ ] 9 bài dài trong `vi/docs/` đều qua `check-doc`.
- [ ] 34 phần mở đầu qua `check-intro`; mỗi chương nhắc đủ số mục, không lặp, không thiếu.
- [ ] `audit.json`: `sourceMismatch = 0`, `cjkOutsideSource = 0`, `titleCjk = 0`, `missing = 0`, `numMissing = 0`.
- [ ] Cổng `tools/vi/audit.mjs` đã thực thi yêu cầu `numMissing = 0` và `sourceMismatch = 0` (exit 1 khi vi phạm) từ 01/12/2026.
- [ ] Miễn trừ có lý do trong `tools/vi/audit-exemptions.json` (ánh xạ đầu số khẩn cấp, bảng ánh xạ tên đã duyệt, miễn trừ từng ca kèm lý do + ngày duyệt; miễn trừ nguồn kèm hash SHA-256 — nguồn bị sửa thì audit báo lại). Miễn trừ mới phải ghi lý do vào file này và `corrections.md` §5c; không miễn trừ nào được che lỗi nội dung thật.
- [ ] Registry bất biến: 457 mục `APPROVED_R2` trong `tools/vi/ownership-registry.json`; 429 mục `phap-ly` nằm trọn trong registry (thiếu 0). Không chạy `tools/vi/build-ownership.mjs` khi chưa chủ đích đặt `ALLOW_BUILD_OWNERSHIP=1` sau rà soát.
- [ ] Số mục tranh cãi đúng định nghĩa `vi/STYLE.md` §3c (89 ở mốc đồng bộ 01/12/2026); trang ấn bản in số thật, không ghi cứng.

## 2. Nội dung

- [ ] `node tools/vi/check-content.mjs`: 34 chương, 772 mục, tiêu đề khớp nguyên tác, không chương rỗng.
- [ ] `node tools/vi/qa-all.mjs` exit 0: 0 liên kết nội bộ hỏng trên toàn bộ cây `vi/`.
- [ ] `node tools/vi/check-links.mjs <OEBPS>`: 0 liên kết nội bộ hỏng.
- [ ] Liên kết ngoài: đếm và ghi rõ **chưa kiểm tra trực tuyến**.
- [ ] Soát ngẫu nhiên 34 chương đã qua review độc lập; lưu báo cáo review.
- [ ] Không còn sót câu tiếng Trung ngoài `Nguồn` và tên riêng có chủ ý.

## 3. EPUB và bản tải về

- [ ] `node tools/vi/make-cover.mjs` (nếu đổi bìa).
- [ ] `node tools/vi/build-epub.mjs`.
- [ ] `~/workspace/bin/epubcheck dist/HowToLiveBetter-vi.epub` (EPUBCheck 5.4.0): **0 lỗi, 0 cảnh báo**.
- [ ] `dc:language = vi`, `xml:lang="vi"`, có `dcterms:modified`.
- [ ] Bìa, trang tiêu đề, mục lục, 34 chương, 9 phụ lục, trang ấn bản đúng thứ tự.
- [ ] Ảnh bìa có `alt`; bảng có tiêu đề cột; nav có `landmarks`.
- [ ] Giải nén và đối chiếu số tệp XHTML với manifest; không có tệp mồ côi.
- [ ] Ba bản tải về (`downloads/` ở gốc: MD, DOCX, EPUB) sinh lại từ kho bằng `tools/vi/build-downloads.py` (hoặc kiểm chứng tái lập tương đương); EPUB tải về qua EPUBCheck 0/0/0; SHA-256 ở gốc trùng `webapp/public/downloads/` cả 3/3.

## 4. Thị giác

- [ ] Chụp 620×1000, 820×1200, 1100×1400: bìa, trang tiêu đề, mục lục, mở chương, một mục, bảng, phụ lục, trang ấn bản.
- [ ] Không tràn ngang (`scrollWidth == clientWidth`).
- [ ] Dấu tiếng Việt đủ; không ô vuông; không cắt chữ.
- [ ] Ghi rõ chỉ kiểm tra bằng Chromium; Apple Books/Kindle/Kobo/Thorium chưa thử.

## 5. WebApp và publish

- [ ] `npm ci` trong `webapp/` theo lockfile; `npm run typecheck` exit 0.
- [ ] `npm run build:corpus` rồi `npm run verify:corpus`: ALL PASS (772 mục, tranh cãi đúng số ở §1, glossary 46, `who` nằm trong 7 slug tiếng Việt).
- [ ] `npm run test:core`: mọi khẳng định chức năng PASS. Cổng độ trễ P95 < 50 ms đo trên máy yên tĩnh (CPU dùng chung gây nhiễu — được chạy lại để đo, không nới ngưỡng); ghi số đo thật vào báo cáo phát hành.
- [ ] `npm run build` exit 0; `publish:root` nhất quán: stage = manifest = thư mục gốc, 0 tệp mồ côi.
- [ ] Smoke trên bản publish ở gốc: deep-link 5/5; lọc hồ sơ ẩn đúng số mục theo corpus (72/94/55 ở mốc đồng bộ 01/12/2026).
- [ ] `sw.js` và manifest PWA có mặt ở gốc; `index.html` gốc là app tiếng Việt.
- [ ] `sitemap.xml` và `robots.txt` khớp cài đặt GitHub Pages thật (xác nhận trước khi push; push đầu đưa app tiếng Việt lên trang công khai nếu Pages phục vụ gốc `main`).

## 6. Đóng gói và phát hành

- [ ] `dist/HowToLiveBetter-vi.epub` và `downloads/` tồn tại, kích thước hợp lý.
- [ ] `vi/qa/report.md`, `vi/qa/visual.md`, `vi/qa/corrections.md`, `vi/qa/progress.md` cập nhật.
- [ ] `vi/README.md` hướng dẫn dựng lại từ đầu (gồm WebApp và downloads).
- [ ] Số phiên bản cập nhật đồng bộ ở mọi điểm ghi phiên bản (README, trang ấn bản nếu có) trước khi tag.
- [ ] Commit phát hành nằm trên `main`; chạy lại toàn bộ kiểm tra trên đúng commit đó, dựng EPUB từ commit đó, ghi SHA-256 và dung lượng vào báo cáo phát hành của đợt.
- [ ] Tag `vi-vX.Y.Z` trên đúng commit phát hành. Push chỉ khi tài khoản đẩy có quyền ghi (Write) và cài đặt Pages đã xác nhận ở §5.
- [ ] Lần push/PR đầu sau mỗi thay đổi workflow: kiểm chứng job PDF phía Trung xanh trên CI (máy cục bộ thiếu pandoc/typst nên không kiểm chứng được tại chỗ).
- [ ] Phát hành GitHub Release `vi-vX.Y.Z` đính kèm đúng tệp EPUB đã kiểm chứng, phần giới hạn đã biết chép nguyên văn vào ghi chú phát hành.

## 7. Điều không được tuyên bố

- Không nói đã được người bản ngữ đọc toàn bộ.
- Không nói đã thử Apple Books, Kindle, Kobo, Thorium, Calibre.
- Không nói đã kiểm tra mọi liên kết ngoài.
- Không nói là bản dịch chính thức của tác giả hay nhà xuất bản.
- Không nói cổng độ trễ đạt trên mọi môi trường; chỉ ghi số đo trên máy đã chạy.
- Không nói PDF phía Trung đã kiểm chứng cục bộ khi mới xanh trên CI.
