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
| `dist/HowToLiveBetter-vi.epub` | 2.444.924 | `079890cff0477e64bfff280640a958f6bba17058e980a9a910cc20b0208c310e` |
| `downloads/ebook-vi-hieu-dinh-hoan-thien.epub` | 2.444.924 | `56d8ee5daf87c2733997f2fc26a7ca2e671a8cdb9503c4ff1a4fe9681b624566` |
| `downloads/ebook-vi-hieu-dinh-hoan-thien.md` | 3.813.644 | `59d07299f9ed435193d24372e75c970ee0a12f9f2a88a35bdc56b7d69d9af760` |
| `downloads/ebook-vi-hieu-dinh-hoan-thien.docx` | 1.094.347 | `c20d30a95588d9b7178ef87e03d647c75502b1a53c2ac5fd0bb89a57247f5e5e` |

## Giới hạn đã biết

- Không tuyên bố đã được người bản ngữ đọc toàn bộ.
- Chỉ kiểm tra thị giác bằng Chromium; chưa thử Apple Books, Kindle, Kobo, Thorium, Calibre.
- Chưa kiểm tra trực tuyến mọi liên kết ngoài.
- Đây là ấn bản không chính thức, không phải bản dịch chính thức của tác giả hay nhà xuất bản.
- Cổng độ trễ chỉ ghi số đo trên máy đã chạy, không tuyên bố đạt trên mọi môi trường.
- PDF phía Trung chưa kiểm chứng cục bộ (máy thiếu pandoc/typst); kiểm chứng ở lần push/PR đầu trên CI.
- Bản phát hành đăng tại kho `maptoan/HowToLiveBetter` (tag `vi-v1.2.0`, GitHub Release đính kèm EPUB); ứng dụng đọc sách tại <https://maptoan.github.io/HowToLiveBetter/>.
