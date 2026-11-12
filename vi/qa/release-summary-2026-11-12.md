# Tóm tắt phát hành — bản tiếng Việt, đợt soát 12/11/2026

> Đây là hồ sơ kiểm chứng CHÍNH THỨC của đợt phát hành `vi-v1.1.1`. Mọi tệp QA cũ hơn (progress.md, report.md, final-report.md, reader-compatibility.md, visual.md) là hồ sơ tại thời điểm 2026-11-04, trước các đợt soát S-24–S-26; không dùng số liệu trong các tệp đó cho bản phát hành này.
> Trạng thái của tệp này: ĐÃ CHỐT 12/11/2026 trên commit merge vào `main` (mục 2 và 3 là giá trị cuối của đợt này). Điều chỉnh so với lộ trình đã duyệt: phần GitHub (push nhánh, mở PR, Release trực tuyến) được BỎ QUA theo lệnh của người đặt hàng ngày 12/11/2026 — merge thực hiện bằng merge-commit ngay trên máy này, tag `vi-v1.1.1` gắn tại máy; toàn bộ sẵn sàng đẩy lên GitHub nguyên trạng khi có lệnh. Nhãn «bản cuối» vẫn chờ kết quả gói đọc mẫu bản ngữ (mục 5).

## 1. Phạm vi và nguồn

- Sách: 34 chương, 772 mục (A 497 · B 223 · C 52), 9 bài dài phụ lục.
- Commit nguyên tác Trung Quốc gần nhất chạm `book/`: `deb43cd278fc4c78c515c06f018ce3824f92d534`. Nguyên tác không bị sửa trong toàn bộ đợt soát (mọi thay đổi chỉ nằm ở `vi/`, `tools/vi/` và hồ sơ QA).
- Nhánh soát: `vi-audit-2026-11-12`. Các commit của đợt: S-24 (soát 6 chương nguy cơ cao), S-25 (soát 28 chương còn lại), S-26a/S-26b (chuẩn hoá 备案 + sửa công cụ audit), đóng hồ sơ QA.

## 2. Tệp phát hành

- Tệp: `dist/HowToLiveBetter-vi.epub`
- Giá trị tại thời điểm khởi tạo (dựng trên nhánh soát, commit `799545fa82ad32ad9eb19c90072603a9491174d4`): 2.616.319 byte; SHA-256 `ae4799c493e024e37450b00bde4cbbb162cbc7c46afd81c5b48eef3f7494c4cb`.
- GIÁ TRỊ CHỐT (dựng từ commit merge `18cd56f` trên `main`, tag `vi-v1.1.1` gắn tại commit này): **2.616.320 byte; SHA-256 `9fca9d99f02b26f3b4d142bff7013c1c7e05902e2bca52579dec00d6387cdc1c`**. Đây là tệp giao cho người đặt hàng; EPUBCheck 5.4.0 chạy trên đúng tệp này: 0 lỗi, 0 cảnh báo.

## 3. Bốn cổng kiểm chứng

Chạy trên nhánh soát tại commit khởi tạo — đạt toàn bộ; đã chạy lại toàn bộ trên commit merge `18cd56f` của `main` ngày 12/11/2026 — kết quả chốt: audit 772/772 sạch (0 thiếu ở mọi hạng mục), check-content 0 vấn đề, check-links 2.727 liên kết nội bộ 0 hỏng, EPUBCheck 5.4.0 trên đúng tệp phát hành 0 lỗi 0 cảnh báo.

- `audit.mjs`: 772/772 mục — 0 thiếu mục, 0 thiếu trường, 0 thiếu số, 0 thiếu liên kết, 0 chữ Hán ngoài dòng Nguồn, 0 nguồn lệch.
- `check-content.mjs`: 34 chương, 772 mục, 9 phụ lục — 0 vấn đề.
- `check-links.mjs`: 2.727 liên kết nội bộ, 0 hỏng; 2.637 liên kết ngoài (kiểm tra theo tầng — xem mục 5).
- EPUBCheck 5.4.0 (`~/workspace/bin/epubcheck`) trên đúng tệp sẽ giao: 0 lỗi, 0 cảnh báo.

## 4. Các đợt soát và sửa

- S-24: soát đối kháng 6 chương nguy cơ cao (155 mục): 0 CRITICAL, 4 HIGH, 13 MEDIUM, 28 LOW — đã sửa hết các lỗi xác nhận.
- S-25: soát đối kháng 28 chương còn lại (617 mục): 0 CRITICAL, 7 HIGH, khoảng 30 MEDIUM/LOW — đã sửa; ch.15 sạch hoàn toàn.
- S-26: chuẩn hoá 备案 toàn sách theo quy ước mới của STYLE.md (128 token thân bài rà soát từng token: 64 đổi, 63 đã đúng sẵn, 1 giữ nguyên có lý do ghi trong sổ cái); sửa bộ tách mã số của công cụ audit kèm kiểm thử hồi quy và chuẩn hoá 5 mục thập phân kiểu APA (đóng ngoại lệ S-25j).
- Toàn bộ các đợt: 0 dòng `Nguồn` bị chạm, không giá trị số nào thay đổi ngoài chuẩn hoá dấu phân cách đã ghi trong sổ cái `corrections.md` (§4b–4d).

## 5. Giới hạn đã biết (chép vào ghi chú phát hành)

- Chưa có người bản ngữ đọc toàn bộ 772 mục. Gói đọc mẫu phân tầng đã chuẩn bị xong và giao người đặt hàng (toàn bộ 9 bài dài + 34 phần mở đầu + mẫu ngẫu nhiên phân tầng 150 mục, seed 20261112, tái lập được từng byte) nhưng VIỆC ĐỌC CHƯA THỰC HIỆN — cần biên tập viên người Việt. Vì vậy tỉ lệ lỗi văn phong vẫn chưa đo được và ấn bản này chưa được gọi là «bản biên tập hoàn chỉnh»; nếu mẫu cho tỉ lệ lỗi MEDIUM trở lên trên 5% thì phải dừng và quyết định đọc toàn bộ trước khi coi là bản cuối. Đọc toàn bộ vẫn là việc của đợt sau.
- Liên kết ngoài đã kiểm tra theo tầng (12/11/2026, đếm từ mã nguồn Markdown: 2.618 lượt xuất hiện, 2.028 URL duy nhất, 334 tên miền): tầng 1 — 769 DOI duy nhất qua Crossref: 752 có metadata, 17 không nằm trong Crossref nhưng cả 17 đều phân giải được qua doi.org — kết luận 0 DOI chết. Tầng 2 — 270 URL quốc tế/khác qua HTTP: 198 sống (2xx), 9 chuyển hướng thường, 4 chết (cả 4 là trang FTC đã tái cấu trúc), 40 bị chặn 403 (gồm toàn bộ 25 liên kết cdc.gov — chặn truy cập tự động, không kết luận được), 19 lỗi khác (17 trong số đó là web.archive.org giới hạn tốc độ 429). Tầng 3 — 989 URL tên miền Trung Quốc: lấy mẫu 60 URL trên 4 tên miền lớn (seed 20261112): gov.cn 12 sống + 3 chuyển http→https cùng đường dẫn, flk.npc.gov.cn 15/15 sống, court.gov.cn và spp.gov.cn chặn toàn bộ truy cập từ mạng ngoài Trung Quốc (403 — không kết luận được), mẫu không có URL nào 404. Đối chiếu nguyên tác: cả 21 ứng viên chết/không phân giải đều GIỐNG HỆT nguyên tác — 0 lỗi liên kết phía bản dịch; phần chết là rot phía nguyên tác và không tự sửa (chi tiết: hồ sơ gói liên kết kèm bản phát hành nội bộ).
- Thử thiết bị (gói thử 12/11/2026): đã kiểm chứng bằng công cụ trên đúng tệp phát hành — EPUBCheck 5.4.0 0 lỗi 0 cảnh báo, kiểm tra nội dung 0 vấn đề, 2.727 liên kết nội bộ 0 hỏng. Chưa thử được trên thiết bị/ứng dụng đọc thật: Boox/NeoReader, Kindle Previewer, Send to Kindle, Thorium, Calibre viewer, Apple Books, Kobo — môi trường làm việc không có thiết bị, tài khoản hay công cụ tương ứng (đã thử dựng trình duyệt Chromium độc lập để kiểm tra hiển thị nhưng bản dựng trình duyệt sẵn có không cho chạy trực tiếp và tải bản độc lập thất bại). Mọi bằng chứng hiển thị trước đây đều ở bản dựng cũ 767 mục. Kịch bản thử 12 điểm đã soạn sẵn để thử trên thiết bị thật khi có điều kiện; kết quả thử thật sẽ bổ sung vào hồ sơ này.
- Đây là bản dịch độc lập, không phải bản dịch chính thức của tác giả hay nhà xuất bản.
