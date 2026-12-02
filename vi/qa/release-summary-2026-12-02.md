# Tổng kết phát hành v1.2.0 — 02/12/2026

Bản phát hành `vi-v1.2.0` của bản dịch tiếng Việt «Cẩm nang sống đáng giá». Mọi kiểm tra dưới đây chạy lại trên đúng commit phát hành ngày 02/12/2026, theo `vi/qa/release-checklist.md` (phiên bản danh sách 01/12/2026).

## Nội dung bản phát hành

- **Đồng bộ kho (01/12/2026, commit `3290ddf`)**: gộp WebApp tiếng Việt (PWA) và hệ biên tập vào kho này; kho là nguồn sự thật duy nhất cho sách, ứng dụng và công cụ. Ứng dụng chiếm trang gốc; web tiếng Trung nghỉ hưu ở kho này (EPUB/PDF/Anki phía Trung vẫn dựng, `book/` là bản tham chiếu đóng băng).
- **Chuyển đổi giá tệ → đồng (02/12/2026, commit `4e8b68c`)**: 178 lượt giá hành động đổi sang đồng ở tỉ giá phẳng 4.000 đồng/tệ (số cụ thể kèm tệ gốc trong ngoặc; số bằng lời theo thang quy đổi), 62 lượt số liệu sự kiện/ngưỡng Trung Quốc giữ tệ, gloss ngược chọn lọc ở 4 mục vụ việc quy mô hộ gia đình (17-3, 5-45, 6-15, 13-46). Quy tắc ghi tại `vi/STYLE.md` §4c; trình kiểm độc lập `tools/vi/kiem-chuyen-doi.py`.
- Sách: 34 chương, 772 mục, 9 bài dài; 429 mục đã quy đổi pháp luật Việt Nam; 89 mục có ghi chú «còn tranh cãi».

## Kiểm tra trên commit phát hành

- `tools/vi/audit.mjs`: exit 0 (`numMissing = 0`, `sourceMismatch = 0`, 772/772 khớp nguồn).
- `tools/vi/qa-all.mjs`: exit 0 (0 liên kết nội bộ hỏng).
- `tools/vi/kiem-chuyen-doi.py`: XANH toàn sách (mọi số đồng khớp ×4.000 với tệ trong ngoặc; lượt giữ nguyên vẹn).
- WebApp: `verify:corpus` ALL PASS (772 mục, tranh cãi 89, glossary 46); build + publish 127 file nhất quán (stage = manifest = gốc, 0 mồ côi); smoke deep-link 5/5, lọc hồ sơ ẩn 72/94/55.
- EPUB dựng từ commit phát hành; EPUBCheck 5.4.0: **0 lỗi, 0 cảnh báo** trên cả bản `dist/` và bản tải về.
- Độ trễ `test:core` (P95, ngưỡng 50 ms): lượt đo trong pha giá 70–74 ms trên máy dùng chung (corpus nền cùng môi trường 67 ms), đo lại độc lập đạt 15,62 ms. Ngưỡng không nới; số đo phụ thuộc CPU của máy chạy.

## Tệp phát hành (SHA-256)

| Tệp | Dung lượng (byte) | SHA-256 |
|---|---:|---|
| `dist/HowToLiveBetter-vi.epub` | 2.444.926 | `9fbb60d95d0fda8340e7f88d1ce687110387682957a02a3b49c78b686cf2ed3b` |
| `downloads/ebook-vi-hieu-dinh-hoan-thien.epub` | 2.444.925 | `bc4fe4d4bc5b8051860faa464ba4422546c038e1e003ba17f483d92e4228d57e` |
| `downloads/ebook-vi-hieu-dinh-hoan-thien.md` | 3.813.650 | `a5877a48885eb5a6cc3c1b8584b80e2acb9781dc9e6a6fc349828e790ca29566` |
| `downloads/ebook-vi-hieu-dinh-hoan-thien.docx` | 1.094.350 | `c69712a4f5a04537b4d187aaa084d44b362769363039e805765e962e8c79dfc1` |

## Giới hạn đã biết

- Không tuyên bố đã được người bản ngữ đọc toàn bộ.
- Chỉ kiểm tra thị giác bằng Chromium; chưa thử Apple Books, Kindle, Kobo, Thorium, Calibre.
- Chưa kiểm tra trực tuyến mọi liên kết ngoài.
- Đây là ấn bản không chính thức, không phải bản dịch chính thức của tác giả hay nhà xuất bản.
- Cổng độ trễ chỉ ghi số đo trên máy đã chạy, không tuyên bố đạt trên mọi môi trường.
- PDF phía Trung chưa kiểm chứng cục bộ (máy thiếu pandoc/typst); kiểm chứng ở lần push/PR đầu trên CI.
- Tag `vi-v1.2.0` cắt tại máy cục bộ ngày 02/12/2026; push và GitHub Release thực hiện khi tài khoản đẩy có quyền ghi và cài đặt GitHub Pages đã xác nhận.
