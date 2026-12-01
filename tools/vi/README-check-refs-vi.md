# check-refs-vi.mjs — kiểm tra tham chiếu chéo bản tiếng Việt

Port của `tools/check-refs.mjs` (bản gốc kiểm tra nguyên tác tiếng Trung) sang
tiếng Việt, cho ebook «Cẩm nang sống đáng giá» — file đơn đã vá
`ebook-vi-hieu-dinh-hoan-thien.md`. **Không quét cây `vi/book/`** (cây đó không
chứa ghi chú thích ứng VN); tiêu đề đọc từ chính file đơn.

## Cách dùng

```sh
node tools/vi/check-refs-vi.mjs                     # sinh bảng đối chiếu (mặc định)
node tools/vi/check-refs-vi.mjs --check             # chỉ kiểm chứng, không ghi file
node tools/vi/check-refs-vi.mjs --check --suspect   # + liệt kê các ca trần/yếu
node tools/vi/check-refs-vi.mjs --check --stats     # + phân bố lớp neo
node tools/vi/check-refs-vi.mjs --triage            # phân loại nhanh các ca nghi vấn
node tools/vi/check-refs-vi.mjs --target <file>     # quét file khác
node tools/vi/check-refs-vi.mjs --table <file>      # ghi bảng ra file khác
```

**Không chạy `node tools/vi/check-refs-vi.mjs` mà không có `--check` nếu chỉ
muốn kiểm tra** — chế độ mặc định ghi đè bảng đối chiếu.

## Các dạng tham chiếu quét được

- Xuyên phần: «xem phần N, mục M», «phần N, mục M», «mục M phần N» (kể cả
  «mục M của phần N» và «mục M phần này»), «phần N mục M» không dấu phẩy.
- Cùng phần: «(mục N)», «xem mục N», «mục N» trần, «theo/ở phần N, mục M».
- Chỉ phần: «xem phần N», «theo/ở phần N».
- Dạng khoảng («mục 8 đến 11», «mục 3, 5, 6») được expand thành từng mục.

**Loại trừ (đã kiểm chứng tay):** ghi chú «(Đối chiếu nguyên tác TQ: …)» cắt
trước khi quét; `- Nguồn:` chỉ quét dạng xuyên phần; «danh mục 62 bệnh»,
«mỗi mục 1 điểm» (thang điểm CHA2DS2-VASc), «mục 2/6 nhóm bệnh…» (danh mục
bệnh nghề nghiệp TQ) không phải tham chiếu sách; bài dài cuối sách chỉ quét
dạng xuyên phần + chỉ phần; phần mở đầu sách (trước tiêu đề `# 1.`) không quét.
**Phụ lục bảng đối chiếu chèn trong sách không quét**: từ tiêu đề
`# Bảng đối chiếu tham chiếu xuyên phần` đến trước dòng `<!-- SOURCE:` của
bài tiếp theo (nếu bảng ở cuối sách thì đến hết file). Bảng sinh từ nội dung
sách — quét lại nó sẽ báo giả: các dòng bảng dạng «mục N của phần này» không
còn phần hiện tại nên bị tính là tham chiếu ngoài phạm vi (sau khi chèn ngày
27/11/2026 là 284 chỗ giả).

## Kiểm neo (anchor)

Mỗi tham chiếu phải có ít nhất một từ/cụm trong ngữ cảnh trùng với tiêu đề mục
đích. Cửa sổ: `near` = vế chứa tham chiếu (120 ký tự) + chú thích ngay sau
(80 ký tự); `wide` = câu chứa tham chiếu (250 ký tự, ranh giới câu chỉ tính
`. ! ?`) + chú thích ngay sau. Mạnh khi: trùng số/mã (115, 113, BHYT, BHXH,
VNeID…) trong `wide`; hoặc cụm 2 từ đặc trưng (xuất hiện ở ≤ 5 tiêu đề) trong
`near`; hoặc ≥ 2 từ nội dung **khác nhau** trong `near` (đếm trùng một từ hai
lần không tính); hoặc 1 từ đặc trưng (xuất hiện ở ≤ 3 tiêu đề) trong `near`.
Yếu khi chỉ trùng ở `wide`. Dạng khoảng được miễn neo (E3, như bản gốc).

Chỉ đường tương đối («xem mục trước», «ở phần sau»…) bị cấm và báo lỗi; văn
xuôi thường («phần sau của não», «mục trên phiếu xét nghiệm») không bị nhận
nhầm — chỉ báo khi sau từ chỉ hướng là động từ dẫn chiếu, dấu câu, hoặc cuối
dòng.

## Chính sách miễn trừ (E1–E6 + DEFERRED)

`--check` đánh trượt cả tham chiếu trần lẫn neo yếu, nên các ca có chủ đích
được miễn theo chính sách định nghĩa trước sau đây. E1/E4 do code tự suy ra
từ cấu trúc; E5/E6/DEFERRED ghi theo từng dòng trong
`check-refs-vi.exemptions.json` (kèm bằng chứng/lý do).

| Loại | Định nghĩa |
| --- | --- |
| E1-intro | Tham chiếu trong phần mở đầu chương (tóm tắt nội dung các mục) — miễn neo, kiểm chứng bằng bảng đối chiếu. |
| E2-generic-title | Tiêu đề đích ≤ 2 từ nội dung — không đủ từ để neo. (Hiện 0 ca.) |
| E3-range | Tham chiếu dạng khoảng — miễn neo, như bản gốc. |
| E4-part-only | Tham chiếu chỉ trỏ tới cả một phần — miễn neo (số phần ổn định; bảng ghi tiêu đề phần). |
| E5-line | Token (số/mã) hoặc cụm 2 từ đặc trưng trùng ở bất kỳ đâu trong cùng dòng/trường. |
| E5-sent-2w | ≥ 2 từ nội dung trùng trong cùng câu chứa tham chiếu (ranh giới câu chỉ tính `. ! ?`). |
| E6-gloss | Tham chiếu kèm chú thích mô tả nội dung đích ngay trong câu; đã kiểm chứng bằng tay là khớp tiêu đề đích. |
| DEFERRED | **Không phải miễn trừ.** Tham chiếu trần thật — đã đọc tay, xác nhận trỏ ĐÚNG mục, chỉ thiếu từ neo. Chờ bổ sung neo ở bước riêng (cần Saint duyệt bảng mẫu trước, Quyết 12); file JSON ghi sẵn neo đề xuất từng ca. |

## Exit code của `--check`

- Exit 0 chỉ khi sạch hoàn toàn: 0 tham chiếu chết + 0 mục tự trỏ + 0 chỉ
  đường tương đối + 0 ca nghi vấn chưa phân loại + 0 ca DEFERRED.
- Exit 1 khi còn bất kỳ ca nào trên. **Ở bước M34, exit 1 là kết quả mong
  đợi**: 0 chết/tự trỏ/tương đối + 27 ca DEFERRED chờ bổ sung neo (xem
  `m34-log.md`).

## Bảng đối chiếu

Mặc định ghi ra
`goals/howtolivebetter-vietnamese-edition-epub/hidden_files/patch-v4/Bang-doi-chieu-tham-chieu.md`.
Bảng gồm mọi tham chiếu **có ghi số phần**: xuyên phần 710 + cùng phần viết
dạng xuyên phần 261 + chỉ phần 98 = **1.069 dòng**. Tham chiếu cùng phần trần
(825) không đưa vào bảng nhưng vẫn được `--check` kiểm neo đầy đủ. Cột
«Tham chiếu» có tiền tố loại: `[X]` xuyên phần, `[C]` cùng phần dạng xuyên
phần, `[P]` chỉ phần. Bảng nhóm theo phần đích; phần 32 không có tham chiếu
xuyên phần tới nên không có mục riêng.

## Giới hạn đã biết

- Cửa sổ `wide` lấy theo dấu `. ! ?` (không tính `; :` như bản gốc) nên một
  token/cụm nằm ở vế khác cùng câu vẫn tính là neo mạnh — đã kiểm chứng tay
  7 ca chênh với prototype Python, đều là neo thật trong cùng câu.
- «xem mục N» trong trường `- Nguồn:` (số điều luật) không quét, trừ dạng
  xuyên phần.
- Số liệu chi tiết từng lần chạy: xem `m34-log.md` trong `hidden_files/patch-v4/`.
