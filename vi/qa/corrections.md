# Sổ hiệu chỉnh và nhật ký kiểm tra

Cập nhật: đang thực hiện. Mọi con số dưới đây lấy từ `vi/qa/audit.json`, `vi/manifest.json` và `vi/qa/report.md`, không phải ước lượng.

## 0. Nguồn và mốc so sánh

- Nguyên tác tiếng Trung: commit `e2605d3`, 34 chương, 767 mục, 9 bài dài.
- Bản nháp tiếng Việt ban đầu: bản dịch cộng đồng `chuanman2707`, tương ứng với nguyên tác tại commit `a18ee40` (672 mục, 2026-10-08).
- Vì nguyên tác đã thay đổi sau mốc đó (thêm 95 mục, sửa 508 mục, đổi 77 tiêu đề), không thể dùng bản nháp làm bản cuối. Toàn bộ 767 mục được dịch lại từ nguyên tác hiện hành; bản nháp chỉ dùng để tham khảo thuật ngữ.

## 1. Lỗi hệ thống phát hiện trong bản nháp

| Mã | Mức | Mô tả | Bằng chứng | Cách xử lý | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| S-01 | CAO | Cột `Nguồn` bị cắt cụt: 133 mục mất một phần danh mục, có mục chỉ còn nguồn đầu tiên | `audit.json` trước khi sửa: 133 mục thiếu URL | `sync-sources.mjs` chép lại nguyên văn cột `来源`; `merge.mjs` tiếp tục ép lại ở mọi lần gộp | đã sửa toàn bộ 672 mục |
| S-02 | CAO | 404 mục bị lược số liệu trong `Lợi ích`, thường mất khoảng tin cậy, tỷ số và số mẫu | đối chiếu số theo từng mục, `audit.json` | dịch lại toàn bộ từ nguyên tác; kiểm tra số tự động | đang hoàn tất theo từng chương |
| S-03 | CAO | 95 mục mới của nguyên tác chưa có bản dịch | so khớp 672 với 767 | dịch mới | đang hoàn tất |
| S-04 | CAO | 77 tiêu đề mục đã đổi trong nguyên tác, bản nháp vẫn giữ tiêu đề cũ | so khớp tiêu đề giữa hai commit | dịch lại tiêu đề theo bản hiện hành | đang hoàn tất |
| S-05 | CAO | Thuật ngữ hình sự sai: `拘役` bị dịch thành «cải tạo không giam giữ»; `司法解释` thành «giải thích của tòa» | mục 22.3, 22.4 | bảng thuật ngữ pháp lý bắt buộc + soát lại | đã sửa ở các lô mới |
| S-06 | CAO | Dịch sai điều kiện địa điểm: `地下一层以下（不含地下一层）` thành «dưới tầng hầm một» | mục 22.5 | sửa thành «từ tầng hầm hai trở xuống (không tính tầng hầm một)» | đã sửa |
| S-07 | CAO | Thêm dữ kiện không có trong nguyên tác (ví dụ «cửa phải giải đố mới mở», «người bị lừa hút cũng bị tạm giữ 10–15 ngày») | mục 22.4, 22.5 | bỏ; chỉ dịch điều nguyên tác viết | đã sửa |
| S-08 | TRUNG | 9 bài dài bị dịch máy nặng, nhiều câu tối nghĩa («tách một bút sổ rối», «bầy chiếu khán») | `vi/docs/` bản cũ | dịch lại toàn bộ 9 bài | đã xong — ĐÓNG 12/11/2026: 9 bài dài đã được dịch lại toàn bộ; đợt soát độc lập 12/11/2026 kiểm chứng lại đủ 9/9 bài trong EPUB, audit sạch |
| S-09 | TRUNG | Đơn vị Trung Quốc («vạn», «亿») và dấu thập phân không thống nhất | quét toàn văn | `normalize-units.mjs`: «10 vạn» → «100.000», «0.65» → «0,65», giữ nhóm nghìn | đã chạy, sẽ chạy lại sau khi gộp |
| S-10 | TRUNG | Phần mở đầu 34 chương còn là bản cũ, có chương nhắc số mục đã lệch | so sánh `vi/book` với `book` | dịch lại phần mở đầu, kiểm tra tập số mục | chưa xong |
| S-11 | THẤP | Nhãn `Chỉ tham khảo TQ` rải rác, không thống nhất | quét `Ghi chú` | chuẩn hóa thành «Chỉ áp dụng ở Trung Quốc:» ở đầu ghi chú | đã xong — ĐÓNG 12/11/2026: nhãn đã chuẩn hoá theo quy ước STYLE.md §4, kiểm chứng qua audit và soát độc lập 12/11/2026 |
| S-12 | CAO | Mục 1.34: `90895.5 亿元` dịch thành «90895,5 tỷ tệ», sai 10 lần (đúng là 9.089,55 tỷ) | đối chiếu số tự động sau khi bổ sung đơn vị `tỷ/triệu` | sửa cả hai con số; bổ sung kiểm tra đơn vị | đã sửa |
| S-13 | CAO | Mục 22.3 vẫn còn «cải tạo không giam giữ» cho `拘役` và «giải thích của tòa» cho `司法解释` sau khi đã có quy ước | đọc lại chương 22 | sửa thành «tạm giữ hình sự» và «giải thích tư pháp» | đã sửa |
| S-14 | CAO | Mục 22.5: phần «Nói dễ hiểu» vẫn viết «dưới tầng hầm một» dù phần «Lợi ích» đã đúng | đọc lại chương 22 | sửa thành «từ tầng hầm hai trở xuống, tức là tầng hầm một vẫn được phép» | đã sửa |

| S-15 | CAO | Bộ kiểm tra số bỏ sót đơn vị `千`/`千余`/`多万`, nên `9 千余元` và `2000 多万` bị coi là thiếu số dù bản dịch đúng | rà 34 chương sau khi gộp | mở rộng bộ chuẩn hóa và đối chiếu số | đã sửa |
| S-16 | CAO | Mỗi lần gộp lại ghi đè bản đã chuẩn hóa bằng bản thô, làm `610.6 vạn` quay lại và audit báo thiếu số | phát hiện khi chương 11 tái phát | thêm `postmerge.mjs`, bắt buộc gộp → chuẩn hóa → audit | đã sửa |
| S-17 | TRUNG BÌNH | 22 phần mở đầu cũ thiếu mục mới, có chương thiếu 10 mục; một số tiêu đề còn chữ Hán | kiểm tra tập số mục từng chương | dịch lại 34 phần mở đầu, kiểm tra đủ/không lặp, nối liên kết nội bộ | đã sửa |
| S-18 | THẤP | `十万分之一` dịch thành «một phần một trăm nghìn», đúng nghĩa nhưng mất con số để đối chiếu | audit chương 20 | đổi thành `1/100.000` | đã sửa |

| S-19 | CAO | Các sửa tay ở chương 1, 18, 20, 22 bị lần gộp sau ghi đè, lỗi cũ quay lại (`cải tạo không giam giữ`, `dưới tầng hầm một`) | rà lại sau khi gộp chương 31–33 | thêm `fixups.mjs` chạy trong `postmerge.mjs` sau chuẩn hóa | đã sửa |

| S-20 | NGHIÊM TRỌNG | `normalize-units` đổi dấu chấm trong DOI/mã chuẩn của 9 bài dài (`10.1002` → `10,1002`), làm hỏng liên kết và mã GB | soát độc lập 9 bài dài | bảo vệ URL/DOI/mã GB/số mục trước khi chuẩn hóa; kiểm lại 9/9 bài | đã sửa |
| S-21 | CAO | Soát 34 chương phát hiện 596 chỗ cần sửa, trong đó 3 lỗi nghiêm trọng và 67 lỗi nặng: ngưỡng `十年以上` dịch thành «trên 10 năm», `近亲属` thành «người thân trực hệ», `长租公寓` thành «căn hộ», `地下一层以下` thành «dưới tầng hầm một», `900 斤` thành 450 kg nhưng ghi 900 cân | soát độc lập từng chương | sửa từng chỗ, giữ nguyên số và Nguồn; audit lại 0 thiếu số, 0 lệch nguồn | đã sửa |
| S-22 | TRUNG BÌNH | Phụ lục có URL dài không xuống dòng, trang rộng thêm 749 px ở khổ 620 | đo `scrollWidth` khi chụp ảnh | thêm `overflow-wrap: anywhere` cho liên kết; kiểm lại 0 tràn ngang | đã sửa |

| S-23 | CAO | Bản dịch dựa trên snapshot `e2605d3`; upstream đã thêm 5 mục và sửa 257 mục (ngưỡng điều luật, OR/RR, đối tượng áp dụng, nguồn mới) | đồng bộ upstream `d2de3fc` | cập nhật `book/`, dịch bổ sung 5 mục, sửa 257 mục theo delta; audit 772/772, 0 thiếu số/0 lệch nguồn | đã sửa |

## 2. Quy trình sửa một mục

1. Đọc nguyên tác của đúng mục đó, không đọc câu rời.
2. Dịch lại đủ sáu trường, giữ nguyên mọi số, URL, DOI, số điều.
3. Chạy `check-out.mjs` cho lô: đủ mục, đủ trường, đủ số, đủ link, không chữ Hán ngoài `Nguồn`.
4. Gộp vào chương bằng `merge.mjs`; script ép lại `Nguồn` và cost tag từ nguyên tác.
5. Chạy `audit.mjs`: mục nào còn thiếu số, lệch nguồn, thiếu trường thì đưa lại vào hàng sửa.
6. Đọc lại cả chương bằng `check-chapter.mjs` (số mục, số, nguồn, câu dài) và đọc mẫu các mục nguy cơ cao.

## 3. Kiểm tra theo chương

Bảng đầy đủ nằm trong `vi/manifest.json` (mỗi chương: số mục nguồn, số mục đã dịch, mục thiếu, số mục thiếu số, nguồn lệch). Cột «đạt» chỉ được đánh khi:

- đủ số mục;
- `audit.json` không còn mục thiếu số;
- `Nguồn` khớp nguyên văn;
- không còn chữ Hán ngoài `Nguồn`;
- đã đọc lại toàn chương và sửa các lỗi nghĩa/tiếng Việt phát hiện được.

## 4. Kiểm tra EPUB

- EPUBCheck 5.4.0: xem `vi/qa/report.md`.
- `check-content.mjs`: đủ chương, đủ mục, tiêu đề khớp nguồn, không rỗng.
- `check-links.mjs`: mọi liên kết nội bộ và neo phải tồn tại.
- `render-qa.mjs`: ảnh chụp bìa, trang tiêu đề, mục lục, mở chương, một mục, phụ lục ở ba khổ.

## 4b. Đợt soát độc lập 12/11/2026 (S-24, nhánh vi-audit-2026-11-12)

Soát đối kháng độc lập 6 chương nguy cơ cao (9, 13, 19, 20, 24, 27 — 155 mục), đối chiếu từng mục với nguyên tác: 0 lỗi CRITICAL, 4 lỗi HIGH, 13 MEDIUM, 28 LOW. Đã sửa và kiểm chứng lại (audit 772/772 sạch, EPUBCheck 5.4.0 0/0 trên bản dựng lại):

- S-24a (HIGH, hệ thống, ch.9): mốc luật 以上/以下/以内 (gồm cả số mốc theo Điều 99 Bộ luật Hình sự TQ) bị dịch loại trừ «dưới/trên» — sửa 137 cụm thành «không quá X» / «từ X trở lên», đối chiếu từng cụm với nguyên tác; giữ nguyên 3 cụm loại trừ thật （小于/不到） và 2 cụm dải «đến trên…» bám sát cách viết của nguyên tác.
- S-24b (HIGH, ch.9 mục 17): 轻微伤 (cấp thương tích nhẹ nhất) bị gộp vào «thương tích mức nhẹ» của 轻伤 — sửa cả hai trường, ghi rõ cấp này dưới cả mức «thương tích nhẹ» ở mục 19.
- S-24c (HIGH, ch.13 mục 36): điều kiện phòng vệ chính đáng — «thủ đoạn của họ» gán cách ra tay cho kẻ cướp; sửa thành «cách bạn ra tay».
- S-24d (HIGH, ch.24 mục 2): «多了一半» (tăng thêm đúng một nửa) bị dịch «nhiều hơn một nửa» — sửa thành «bằng đúng một nửa phần bạn tự trả ban đầu — tức phần tự trả tăng thêm 50%».
- S-24e (MEDIUM, hệ thống): 经济补偿 thống nhất thành «trợ cấp kinh tế» (17 chỗ ở ch.19, 7, 11), tách khỏi 赔偿金 «tiền bồi thường»; 违约金 ở ch.19 mục 22 thống nhất «tiền vi phạm hợp đồng».
- Còn lại: 25 sửa MEDIUM/LOW rời rạc (thuật ngữ 检验 «kiểm nghiệm», 检查 ở ch.24 mục 15, «nghiêng người» khi gặp gấu ch.13 mục 31, bỏ «trạm y tế xã, phường» bịa thêm ở ch.27 mục 18, chính tả «Lằn ranh», chuẩn hóa dấu thập phân P=0,001…). Toàn bộ diff: 0 dòng Nguồn bị chạm, không giá trị số nào thay đổi (trừ dấu thập phân P và con số 50% suy trực tiếp từ số liệu của chính mục 24.2).

## 4c. Đợt soát độc lập 12/11/2026 — 28 chương còn lại (S-25, nhánh vi-audit-2026-11-12)

Soát đối kháng toàn bộ 28 chương còn lại (617 mục, từng mục đối chiếu nguyên tác, chia 4 đợt theo mức rủi ro): 0 lỗi CRITICAL. Đã sửa mọi lỗi xác nhận được và kiểm chứng lại (audit 772/772 sạch, 0 dòng `Nguồn` bị chạm, không giá trị số nào thay đổi — trừ chuẩn hoá dấu phân cách nghìn/thập phân ghi rõ bên dưới). Họ lỗi trội nhất vẫn là S-24a: mốc bao hàm 以上/以下 bị dịch loại trừ; ở các chương này phần lớn rơi vào ngưỡng tuổi/dân số nghiên cứu và hạn mức phụ, riêng ch.8 và ch.12 là mốc luật hệ thống. Chương 15 sạch hoàn toàn (0 lỗi nghĩa; 5 điểm trau chuốt LOW không sửa để giữ diff có nghĩa).

- S-25a (HIGH, ch.1 mục 3): quan hệ số liệu — các tỉ lệ «…% số ca xảy ra tại nhà» theo từng tháng bị viết thành tỉ lệ của tổng số ca (cộng lại 206%); sửa lại đúng nghĩa nguyên tác: mỗi tháng, …% số ca của tháng đó xảy ra tại nhà.
- S-25b (HIGH, hệ thống, ch.8): 44 cụm mốc luật 以上/以下 trong 14 mục dịch loại trừ «dưới/trên» — sửa thành «không quá X» / «từ X% trở lên»; soát bổ sung phát hiện thêm 3 cụm cùng Điều 50 và tiêu đề mục 33, sửa nốt.
- S-25c (HIGH, ch.30 mục 2): tiêu chí thất bại của nẹp BRAIST «cong đến 50 độ trở lên» bị dịch «trên 50 độ» — sửa «từ 50 độ trở lên».
- S-25d (HIGH, hệ thống, ch.11): 35 cụm mốc hình phạt 以下/以上 dịch loại trừ — sửa «không quá» / «từ … trở lên». Kèm MEDIUM: mục 21 bịa «tháng 1 năm 2020» cho 一审 (sửa «năm 2020, án sơ thẩm tuyên 1 năm tù», bỏ số «1» thừa); mục 12 补偿 4 chỗ «bồi thường» → «trợ cấp kinh tế» nối tiếp S-24e.
- S-25e (HIGH, hệ thống, ch.12): 22 cụm 以下 dịch «dưới» — sửa «không quá X»; MEDIUM: 备案 ở mục 5 và phần mở đầu (~8 chỗ) «đăng ký» → hình thức «lưu hồ sơ».
- S-25f (HIGH, ch.7 mục 1 + MEDIUM mục 23): bậc trợ cấp thất nghiệp «trên 10 năm» làm người đóng đúng 10 năm rơi khỏi bậc — sửa «từ 10 năm trở lên» (2 trường); mục 23 đảo chiều lệnh cấm đòi nợ qua bên thứ ba trong trường Lợi ích — sửa lại đúng chiều cấm.
- S-25g (HIGH, ch.26 mục 1 + MEDIUM): «phạt tù dưới 5 năm» （判5年以下） → «không quá 5 năm»; mục 3 «dưới 30.000 tệ» ×3 → «không quá»; mục 12 cấp sự cố 较大 bị rơi («lớn» → «mức khá lớn»); toàn chương 26: 备案 (25 chỗ) «đăng ký» → «khai báo lưu hồ sơ» vì chính chương này phân biệt khai báo với cấp phép, giữ nguyên «đăng ký» ở mọi chỗ nguyên tác là 注册/登记. LƯU Ý: STYLE.md dòng 98 quy định «ICP 备案 → đăng ký ICP»; đợt này làm ngược lại theo quyết định riêng cho ch.26 (và các điểm lẻ ở ch.12, 18, 23, 25, 28) — STYLE.md chưa sửa, chờ người biên tập quyết có sửa quy ước chung hay không.
- S-25h (MEDIUM, các chương 2, 5, 6, 16, 17, 18, 22, 25, 33, 34): các cụm mốc bao hàm đơn lẻ — hạn mức muối ch.16 mục 8 (cả tiêu đề), ngưỡng 60 tuổi và 3 ly rượu ch.34, ngưỡng 10% ch.5 mục 6 và ch.17 mục 6, trẻ từ đủ 8 tuổi ch.5 mục 9, «không quá» ở ch.5 các mục 22/29/34, melatonin từ 5 múi giờ ch.6 mục 34, câu thuốc ch.18 mục 3 bị mở rộng ngoài sa thải trái luật (thu hẹp lại), dải tuổi nghiên cứu ch.22 (9 cụm ở các mục 11–13), Braden và thời gian ngồi xe lăn ch.33 mục 5, hạn 50.000 tệ ch.25 mục 12.
- S-25i (LOW, rải rác): khôi phục thành phần bị rơi — 3 tên thuốc ch.34 mục 12, định danh «theo Điều 50» và các 余 bị rơi ở ch.17; 备案 lẻ ở ch.25 mục 8 và ch.18 mục 1, ch.23 mục 8/22; khôi phục tên nền tảng Học Tín Võng ch.23 mục 8; «tỷ số chênh OR» ở ghi chú ch.29 mục 6; đảo chủ thể cơ quan ch.32 mục 1; đảo hướng «từ cao xuống thấp» bịa thêm ch.21 mục 1 (bỏ); chuẩn hoá dấu thập phân kiểu Anh → dấu phẩy và dấu phân cách nghìn ở ch.3 (các mục 3, 15, 20–24, 27), ch.10 mục 17, ch.21 mục 6, ch.22, ch.26 mục 4.
- S-25j (NGOẠI LỆ có chủ đích): các giá trị viết kiểu APA không có số 0 đứng đầu trong nguyên tác («.28», «P = .66»…) giữ nguyên dạng đó ở 5 mục (ch.1 mục 43; ch.3 mục 21, 22, 24; ch.10 mục 17). Đổi sang «0,28» làm công cụ audit lệch mã số (nguyên tác tách mã «28», dạng «0,28» tách mã «028») và báo thiếu số giả; giá trị số không đổi. Đây là thông lệ sẵn có của bản dịch ở các mục này.

## 4d. Đợt chuẩn hoá 12/11/2026 (S-26, nhánh vi-audit-2026-11-12) — theo khuyến nghị tổ chuyên gia được duyệt

- S-26a (Q2 hướng a — 备案 toàn sách): STYLE.md sửa quy ước chung: 备案 → «khai báo lưu hồ sơ» (ICP 备案 → «khai báo lưu hồ sơ ICP» lần đầu trong chương, rút gọn «khai báo ICP» sau; 算法备案 → «khai báo lưu hồ sơ thuật toán»; 异地就医备案 → «khai báo khám chữa bệnh ngoài tỉnh» + glose lần đầu; 注册/登记 giữ «đăng ký»). Rà soát toàn bộ 128 token 备案 ở thân bài nguyên tác (21 chương): 64 chỗ vừa đổi từ dạng «đăng ký»/dạng lai sang quy ước mới (ch.11: 22 + 2 chỗ «hủy đăng ký» thuộc thủ tục của chính 备案 ở mục 17; ch.7/16/17/27: 23 + 1 dạng tách 备了案 ở ch.7; ch.12: 3 chỗ nâng dạng rút gọn lên đầy đủ + bổ sung glose lần đầu; ch.26: 1 chỗ rút gọn «khai báo ICP» theo tiểu quy tắc; các chương nhỏ: 15 + 1 token phụ 报备 ở ch.21), 63 chỗ đã đúng sẵn từ các đợt S-24/S-25, 1 chỗ giữ nguyên có ghi lý do: ch.8 mục 39 hợp từ 登记备案 (công an ghi nhận tin báo vào sổ tiếp nhận) — bản Việt «ghi vào sổ» đúng ngữ cảnh, không phải thủ tục khai báo của người dân. Glose «(chỉ nộp để cơ quan ghi nhận, không phải xin phép)» đặt ở lần xuất hiện đầu tiên của các chương nặng thủ tục 11, 12, 17, 26 (ch.26 đã có sẵn từ đợt S-25g với câu chữ tương đương); nhóm 异地就医备案 có glose riêng «(thủ tục khai báo, không phải xin phép)» ở ch.7, 16, 24. Việc này thay thế lưu ý «STYLE.md chưa sửa» ở S-25g.
- S-26b (Q4-iv — đóng S-25j): sửa bộ tách mã số của tools/vi/audit.mjs: token thập phân thuần phân số (dạng APA «.28» và dạng Việt «0,28») được chuẩn hoá về cùng một mã trước khi so, áp cho cả hai phía; có kiểm thử hồi quy trước khi sửa văn bản (17 ca: các cặp .28↔0,28, .075↔0,075, −.13↔−0,13, P=.66↔0,66 đều khớp; các ca bảo vệ S-20 — DOI «10.1002», số nghìn «1.000»/«100.000»/«65.520.000» — không sụp thành thập phân; phân số vẫn phân biệt với số nguyên). Sau khi sửa công cụ, 5 mục của S-25j (ch.1 mục 43; ch.3 mục 21, 22, 24; ch.10 mục 17) được chuẩn hoá về dạng «0,NN» như phần còn lại của sách. S-25j từ «ngoại lệ có chủ đích» chuyển thành ĐÃ SỬA. Toàn bộ chuỗi cổng chạy lại sau khi đổi cả công cụ lẫn văn bản: audit 772/772 sạch, check-content 0 vấn đề, 2.727 liên kết nội bộ 0 hỏng, EPUBCheck trên bản dựng mới (kết quả ghi ở release-summary-2026-11-12.md).

## 5. Những gì chưa kiểm tra được

(Cập nhật 12/11/2026 sau các đợt S-24–S-26; hồ sơ kiểm chứng chính thức của đợt phát hành là `release-summary-2026-11-12.md`.)

- Chưa thử trên thiết bị thật Boox/Kindle/Apple Books/Kobo; tới nay chỉ kiểm tra bằng EPUBCheck 5.4.0 (0 lỗi, 0 cảnh báo) và engine Chromium. Gói thử thiết bị và kết quả từng nền tảng ghi ở release-summary.
- Chưa có người bản ngữ đọc toàn bộ 772 mục. Phương án thay thế đã duyệt: đọc mẫu phân tầng (toàn bộ 9 bài dài + 34 phần mở đầu + mẫu 150 mục, có ghi seed) — tỉ lệ lỗi văn phong mức MEDIUM trở lên trong mẫu là căn cứ quyết định có cần đọc toàn bộ trước phát hành hay không; đọc toàn bộ vẫn là giới hạn đã biết của ấn bản này và sẽ ghi trong ghi chú phát hành.
- Các liên kết ngoài chưa kiểm tra trực tuyến toàn bộ: kế hoạch kiểm tra theo tầng (Crossref cho 801 DOI, HTTP cho khoảng 335 liên kết quốc tế/khác, lấy mẫu theo tên miền cho 1.468 liên kết Trung Quốc) và kết quả ghi ở release-summary; liên kết chết phía nguyên tác không tự sửa.

## 5b. Cập nhật 30/11/2026 — chênh lệch audit 23 thiếu số / 113 lệch nguồn (đã xác minh nguyên nhân)

Hồ sơ 12/11 (§4b–§4d, S-23) ghi «audit 772/772 sạch, 0 thiếu số, 0 lệch nguồn»;
`vi/qa/audit.json` + `vi/manifest.json` + `vi/qa/report.md` 30/11 ghi 23 thiếu số /
113 lệch nguồn. Cả hai đều đúng trên trạng thái nội dung của từng thời điểm.
Nguyên nhân đã xác minh bằng file thật và git (chi tiết đầy đủ ở
`vi/qa/release-summary-2026-11-12.md`, mục «Cập nhật 30/11»):

- Sau 12/11, các đợt sửa file đơn (vòng 1/2, hoàn thiện 7 nhóm, M34 — 27–29/11)
  đã chạm nội dung, rồi G0 (30/11, commit `4541964`) tách lại cây `vi/` từ file
  đơn đó. Logic so khớp của `tools/vi/audit.mjs` không đổi giữa hai thời điểm
  (chỉ thêm miễn trừ `phap-ly` 429 mục, làm giảm số đếm).
- *Thiếu số (23 mục, 28 lượt số)*: 21/28 lượt là số điện thoại Trung Quốc trong
  gốc bị bản địa hoá hoặc bỏ — «120» → «115», «110» → «113», «119» → «114»,
  «12356» bỏ hẳn (ch.13 mục 4: «gọi 120» → «gọi 115»; ch.1 mục 32: «số 12356»
  → «kênh hỗ trợ khẩn cấp»). 7 lượt còn lại là số trong gốc bị lược khi viết
  lại (ch.3 mục 18: «18»; ch.6 mục 6: «2», «300», «700»; ch.8 mục 14: «2025»,
  «5»; ch.30 mục 8: «0»).
- *Lệch nguồn (113 mục)*: audit so sánh toàn bộ trường `Nguồn` theo chuỗi tuyệt
  đối; mọi lần chạm — bỏ khoảng trắng quanh dấu `;` (`> ; ` → `>;`, 14 mục chỉ
  khác đúng chỗ này), dịch tên cơ quan trong `Nguồn`, thêm chú giải — đều tính
  là lệch. 4/4 mục mẫu kiểm tra có trường `Nguồn` bản Việt tại `18cd56f`
  byte-identical với gốc.
- *Vì sao `report.md` 30/11 vẫn ghi «đạt»*: exit code của `audit.mjs` không tính
  `numMissing`/`sourceMismatch`; `qa-all.mjs` chỉ kiểm exit code. Lần chạy
  30/11 KHÔNG thoả `release-checklist.md` §1 theo đúng chữ
  (`numMissing = 0`, `sourceMismatch = 0`) — cần Saint quyết hướng xử lý
  (sửa 23/113 về 0, miễn trừ có lý do từng ca, hoặc sửa lại cổng kiểm chứng).

Các khẳng định «audit sạch» ở §4b–§4d và S-21/S-23 vẫn đúng cho đợt 12/11;
không sửa chúng. Trạng thái hiện tại (30/11) là 23/113 như trên.

## 5c. Cập nhật 01/12/2026 — xử lý 23/113: sửa cổng, triage 136 ca, sửa 3 lỗi thật, miễn trừ 133 ca

Saint chọn phương án (c) — sửa cổng cho đúng checklist rồi rà từng ca — và
duyệt gói xử lý sau triage (báo cáo triage:
`goals/howtolivebetter-vietnamese-edition-epub/hidden_files/app-zip-review/bao-cao-ra-soat-audit-23-113-2026-12-01.md`;
báo cáo xử lý: `bao-cao-xu-ly-audit-2026-12-01.md` cùng thư mục).

- *Cổng*: `tools/vi/audit.mjs` nay tính `numMissing` + `sourceMismatch` vào
  điều kiện exit (trước đây không tính, nên `qa-all` vẫn «đạt» dù vi phạm chữ
  của `release-checklist.md` §1). Sau sửa, trên cùng nội dung 30/11: audit exit
  1 với 23/113 (trước sửa exit 0).
- *Triage 136 ca*: 3 lỗi thật / 133 dương tính giả / 0 chưa rõ. 3 lỗi thật đều
  nhẹ, đều ở thiếu số; 133 ca còn lại là khác biệt có chủ ý khi bản địa hoá
  (đầu số khẩn cấp, tên cơ quan trong `Nguồn` dịch đúng nghĩa, khoảng trắng
  quanh `;`) — không ca nào mất nguồn hay sai sự thật (tập URL giống hệt
  113/113 ca lệch nguồn).
- *3 lỗi thật đã sửa nội dung* (01/12): ch.6 mục 6 bổ sung khoảng giá vào Chi
  phí («Mỗi viên sủi khoảng 1 đến 2 tệ, một năm 300 đến 700 tệ»); ch.3 mục 18
  bổ sung «Đường dây hỗ trợ tâm lý 12356 ở Trung Quốc mở mỗi ngày không dưới
  18 giờ» vào Lợi ích; ch.8 mục 14 khôi phục cả hai dữ kiện 12356 («áp dụng
  toàn quốc từ ngày 1 tháng 5 năm 2025, mở mỗi ngày không dưới 18 giờ»).
  Ngoài ra khôi phục tiền tố mã cơ quan ở ch.30 mục 5:
  «(2018, số 3)» → «(教体艺〔2018〕3 号)».
- *133 ca dương tính giả xử lý bằng cơ chế trong cổng* (hướng (a), file
  `tools/vi/audit-exemptions.json`, audit đọc fail-closed — thiếu/hỏng file
  thì dừng): ánh xạ đầu số khẩn cấp (120→115, 119→114, 110→113 chung và
  110→114 cứu nạn — 18 mục, 20 lượt số); chuẩn hoá kiểu chữ khi so nguồn
  (khoảng trắng quanh `;`/`；`, dấu câu tương đương — đóng góp ở 30 mục);
  bảng ánh xạ tên đã duyệt 80 cặp ZH→VI (92 mục); miễn trừ từng ca có lý do
  + ngày duyệt 01/12/2026 (số: 2 mục — ch.1 mục 32 số 12356 bỏ hẳn, ch.30
  mục 8 số 0 viết bằng lời; nguồn: 7 mục kèm hash SHA-256 của hai phía —
  nguồn bị sửa sau này thì audit báo lại để rà soát). Năm ca ghi chú «kinh
  nghiệm tác giả» trong `Nguồn` giữ nguyên tiếng Việt theo quyết panel
  01/12 cho phép dịch ghi chú biên tập.
- *Mutation test cổng* (bản sao scratch, hoàn nguyên từ backup, so byte):
  xoá số 700 ở Chi phí ch.6 mục 6 → audit báo thiếu đúng «700», exit 1;
  đổi DOI `CD000980.pub4` → `pub5` → báo lệch nguồn + thiếu URL, exit 1;
  sửa 1 ký tự vào `Nguồn` mục 16 ch.10 (mục có miễn trừ hash) → hash trượt,
  báo lệch lại, exit 1. Sau hoàn nguyên cả ba: exit 0. Miễn trừ không che
  được lỗi mới.
- *Trạng thái cuối*: `node tools/vi/audit.mjs` exit 0 (`numMissing = 0`,
  `sourceMismatch = 0`, 772/772 mục); `node tools/vi/qa-all.mjs` exit 0.
  Điểm mở ở cuối §5b («cần Saint quyết hướng xử lý») coi như đã đóng bằng
  quyết (c) và gói xử lý trên. Hai điểm mù của cơ chế đếm ghi vào hồ sơ:
  hàm `numbers` không đọc số viết bằng chữ; số trùng số mục tham chiếu có
  thể che dữ kiện thật sự thiếu (ch.8 mục 14 trước khi sửa).
