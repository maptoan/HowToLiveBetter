# Tóm tắt phát hành — bản tiếng Việt, đợt soát 12/11/2026

> Đây là hồ sơ kiểm chứng CHÍNH THỨC của đợt phát hành `vi-v1.1.1`. Mọi tệp QA cũ hơn (progress.md, report.md, final-report.md, reader-compatibility.md, visual.md) là hồ sơ tại thời điểm 2026-11-04, trước các đợt soát S-24–S-26; không dùng số liệu trong các tệp đó cho bản phát hành này.
> Trạng thái của tệp này: KHỞI TẠO 12/11/2026 trên nhánh soát; sẽ chốt lại trên commit sau merge vào `main` (mục 2 và 3 ghi rõ giá trị tại thời điểm chốt).

## 1. Phạm vi và nguồn

- Sách: 34 chương, 772 mục (A 497 · B 223 · C 52), 9 bài dài phụ lục.
- Commit nguyên tác Trung Quốc gần nhất chạm `book/`: `deb43cd278fc4c78c515c06f018ce3824f92d534`. Nguyên tác không bị sửa trong toàn bộ đợt soát (mọi thay đổi chỉ nằm ở `vi/`, `tools/vi/` và hồ sơ QA).
- Nhánh soát: `vi-audit-2026-11-12`. Các commit của đợt: S-24 (soát 6 chương nguy cơ cao), S-25 (soát 28 chương còn lại), S-26a/S-26b (chuẩn hoá 备案 + sửa công cụ audit), đóng hồ sơ QA.

## 2. Tệp phát hành

- Tệp: `dist/HowToLiveBetter-vi.epub`
- Giá trị tại thời điểm khởi tạo (dựng trên nhánh soát, commit `799545fa82ad32ad9eb19c90072603a9491174d4`): 2.616.319 byte; SHA-256 `ae4799c493e024e37450b00bde4cbbb162cbc7c46afd81c5b48eef3f7494c4cb`.
- GIÁ TRỊ CHỐT (dựng từ commit `main` sau merge, chính là tệp tải lên Release): **[chốt ở bước sau merge]**

## 3. Bốn cổng kiểm chứng

Chạy trên nhánh soát tại commit khởi tạo — đạt toàn bộ; sẽ chạy lại toàn bộ trên commit sau merge và ghi kết quả chốt tại đây.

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

- Chưa có người bản ngữ đọc toàn bộ 772 mục. Đã thực hiện thay thế bằng đọc mẫu phân tầng: toàn bộ 9 bài dài + 34 phần mở đầu + mẫu ngẫu nhiên phân tầng 150 mục (ghi seed trong hồ sơ gói đọc mẫu). [Kết quả tỉ lệ lỗi: chốt sau khi gói đọc mẫu hoàn thành.] Đọc toàn bộ vẫn là việc của đợt sau.
- Liên kết ngoài kiểm tra theo tầng: toàn bộ 801 DOI đối chiếu qua Crossref; khoảng 335 liên kết quốc tế/khác kiểm tra HTTP; 1.468 liên kết tới tên miền Trung Quốc chỉ lấy mẫu theo tên miền và ghi nhận «không kiểm chứng được từ ngoài Trung Quốc». [Số liệu chết/chuyển hướng: chốt sau gói liên kết.] Liên kết chết phía nguyên tác không tự sửa.
- Thử thiết bị: [chốt sau gói thử thiết bị — nền tảng nào đã thử bằng tệp phát hành thật, nền tảng nào chưa]. Mọi bằng chứng Boox trước đây đều ở bản dựng 767 mục cũ; bản dựng này phải thử lại.
- Đây là bản dịch độc lập, không phải bản dịch chính thức của tác giả hay nhà xuất bản.
