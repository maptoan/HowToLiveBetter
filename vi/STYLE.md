# Quy ước dịch và biên tập tiếng Việt

Tài liệu này là chuẩn chung cho bản dịch. Mọi người dịch và biên tập viên phải theo.

## 1. Giọng điệu

- Đây là sách phi hư cấu dành cho người Việt trưởng thành, không cần kiến thức chuyên ngành.
- Viết như một biên tập viên sách chuyên nghiệp, không như máy dịch: câu đủ chủ ngữ vị ngữ, ý nối với ý, đọc một lần là hiểu.
- Không thêm lời bình, không thêm khẩu hiệu, không làm câu văn kịch tính hơn nguyên tác.
- Không cắt bớt ý, không gộp nhiều ý thành một câu mơ hồ, không tự suy diễn thêm.
- Được phép đổi trật tự câu, tách câu, gộp câu để tiếng Việt tự nhiên, miễn giữ đủ ý và đủ số.
- Giữ nguyên mọi con số, đơn vị, khoảng tin cậy, tỷ số, năm, số điều luật, mã văn bản, URL, DOI (trừ chuyển đổi tiền tệ theo §4c).
- Câu hỏi tu từ, câu ngắn có chủ ý của tác giả thì giữ nhịp ngắn; đừng biến tất cả thành câu dài.

## 2. Cấu trúc một mục

```
### 1. Tiêu đề là một lời khuyên, bắt đầu bằng động từ
<!-- nhan-chi-phi: tien=0 thoi-gian=it y-chi=khong loi-ich=lon quy-mo=tu-vong -->
- Chi phí: ...
- Nói dễ hiểu: ...
- Lợi ích: ...
- Mức chứng cứ: A
- Nguồn: (giữ nguyên văn bản gốc tiếng Trung, chỉ đổi nhãn thành «Nguồn:»)
- Ghi chú: ...
```

- Nhãn cố định: `Chi phí`, `Nói dễ hiểu`, `Lợi ích`, `Mức chứng cứ`, `Nguồn`, `Ghi chú`.
- Nhãn cost tag: `tien=0|it|nhieu`, `thoi-gian=it|vua|nhieu`, `y-chi=khong|chut|co`, `loi-ich=lon|vua|nho`, `quy-mo=tu-vong|tien|thoi-gian|tu-do`. Nhãn `nhom=` dùng nhãn tiếng Việt trong sách, ánh xạ sang khóa `who` của corpus qua bảng `VN_NHOM_MAP` (`webapp/scripts/build-corpus.mjs`):

| `nhom=` trong sách | Khóa `who` trong corpus |
| --- | --- |
| mang thai | mang-thai |
| trẻ nhỏ | tre-duoi-3 |
| trẻ em | tre-3-18 |
| người cao tuổi | nguoi-cao-tuoi |
| trên 35 tuổi | tu-35 |
| trên 60 tuổi | tu-60 |
| phụ nữ | phu-nu |
| phụ nữ trên 35 tuổi | phu-nu + tu-35 (AND sẵn) |
| phụ nữ trên 60 tuổi | phu-nu + tu-60 (AND sẵn, dự phòng chưa dùng) |

  Ngữ nghĩa: dấu phẩy tách các nhánh OR; dấu cộng nối AND trong một nhánh; nhãn ghép («phụ nữ trên 35 tuổi») là một nhánh AND sẵn. Cảnh báo: `parseWho` cho giá trị lạ đi qua nguyên dạng mà không cảnh báo, nên gõ sai một giá trị `nhom=` sẽ làm sai lọc hồ sơ âm thầm — cổng kiểm chứng: tập giá trị nguyên tử trong sách (97 thẻ, 145 lượt nhắc) phải nằm trọn trong 9 khóa của bảng. Mã nguyên tác (`怀孕`, `婴幼儿`, `孩子`, `老人`, `35岁`, `60岁`, `女性`) chỉ dùng ở `book/`, không dùng trong `vi/book/`.
- Trường `Nguồn` của các mục có nhiều dẫn chứng phân cách bằng dấu `;` hoặc `；` nằm ngoài thẻ URL `<http...>`.
- Mục nào không có trường nào thì giữ đúng như bản gốc (một số mục thiếu `Ghi chú`).
- Tiêu đề đánh số đúng số thứ tự của bản gốc.

## 3. Thuật ngữ

| Trung | Việt |
| --- | --- |
| 建议 / 条目标题 | lời khuyên / tiêu đề mục |
| 成本 | Chi phí |
| 说人话 | Nói dễ hiểu |
| 收益 | Lợi ích |
| 证据等级 | Mức chứng cứ |
| 来源 | Nguồn |
| 备注 | Ghi chú |
| 总死亡率 / 全因死亡率 | tỷ lệ tử vong mọi nguyên nhân |
| 特定死因 | nguyên nhân tử vong cụ thể |
| 心血管事件 | biến cố tim mạch |
| 随机对照试验 (RCT) | thử nghiệm đối chứng ngẫu nhiên |
| 队列研究 | nghiên cứu đoàn hệ |
| 荟萃分析 | phân tích gộp |
| 观察性研究 | nghiên cứu quan sát |
| 混杂 | yếu tố gây nhiễu |
| 反向因果 | quan hệ nhân quả ngược |
| 效应量 | mức độ ảnh hưởng (effect size) |
| 95% 置信区间 / 可信区间 | khoảng tin cậy 95% |
| 无统计学意义 | không có ý nghĩa thống kê |
| 风险差 | chênh lệch nguy cơ |
| 标准化死亡比 (SMR) | tỷ lệ tử vong chuẩn hóa |
| 意向筛查分析 | phân tích theo ý định sàng lọc |
| 包年 | năm-bao thuốc (pack-year) |
| 证据等级 A/B/C | Mức chứng cứ A/B/C |
| 争议 | còn tranh cãi |
| 待核实 | cần kiểm chứng |
| 治安管理处罚法 | Luật Xử phạt vi phạm hành chính về an ninh trật tự |
| 刑法 | Bộ luật Hình sự |
| 民法典 | Bộ luật Dân sự |
| 劳动法 / 劳动合同法 | Bộ luật Lao động / Luật Hợp đồng lao động |
| 社会保险法 | Luật Bảo hiểm xã hội |
| 医保 | bảo hiểm y tế |
| 工伤保险 | bảo hiểm tai nạn lao động |
| 失业保险 | bảo hiểm thất nghiệp |
| 住房公积金 | quỹ dự trữ nhà ở |
| 劳动仲裁 | trọng tài lao động |
| 工伤认定 | giám định tai nạn lao động |
| 低保 | trợ cấp sinh hoạt tối thiểu |
| 临时救助 | cứu trợ tạm thời |
| 救助站 | trạm cứu trợ |
| 公租房 | nhà ở xã hội cho thuê |
| 户口 | hộ khẩu |
| 身份证 | căn cước công dân |
| 居住证 | giấy phép cư trú |
| 彩礼 | sính lễ |
| 婚前财产 | tài sản trước hôn nhân |
| 离婚冷静期 | thời gian cân nhắc ly hôn |
| 诉讼时效 | thời hiệu khởi kiện |
| 正当防卫 | phòng vệ chính đáng |
| 自首 / 坦白 | tự thú / khai báo thành khẩn |
| 取保候审 | bảo lãnh tại ngoại |
| 国家赔偿 | bồi thường nhà nước |
| 失信名单 | danh sách người mất tín nhiệm |
| 限制消费 | hạn chế chi tiêu |
| 强制执行 | cưỡng chế thi hành |
| 竞业限制 | hạn chế cạnh tranh |
| 职务作品 | tác phẩm trong phạm vi nhiệm vụ |
| 著作权 | quyền tác giả |
| 不正当竞争 | cạnh tranh không lành mạnh |
| 个人信息保护法 | Luật Bảo vệ thông tin cá nhân |
| 网络安全等级保护 | bảo vệ an ninh mạng theo cấp |
| 备案 | khai báo lưu hồ sơ (chỉ nộp để cơ quan ghi nhận, không phải xin phép) |
| ICP 备案 | đăng ký ICP (chỉ nộp để cơ quan ghi nhận, không phải xin phép; phân biệt với «xin giấy phép ICP») |
| 算法备案 | khai báo lưu hồ sơ thuật toán (chỉ nộp để cơ quan ghi nhận, không phải xin phép) |
| 异地就医备案 | khai báo khám chữa bệnh ngoài tỉnh (thủ tục khai báo, không phải xin phép) |
| 注册 / 登记 | đăng ký |
| 三包 | ba bảo đảm (đổi, trả, sửa) |
| 定金 / 订金 | tiền đặt cọc có phạt / tiền trả trước |
| 公积金贷款 | vay quỹ dự trữ nhà ở |
| LPR | lãi suất cho vay cơ sở (LPR) |
| 年化利率 | lãi suất năm |
| 免赔额 | mức miễn bồi thường |
| 犹豫期 | thời gian cân nhắc |
| 受益人 | người thụ hưởng |
| 两年不可抗辩 | hai năm không thể phản đối |
| OR (比值比) | tỷ số chênh (OR) |
| RR (相对风险) | nguy cơ tương đối (RR) |
| HR (风险比) | tỷ số nguy hại (HR) |
| IRR (发病率比) | tỷ số tỷ lệ mới mắc (IRR) |

> **Quyết D4 (Saint chốt 01/12/2026, phương án (iii)):** giữ thuật ngữ «đăng ký ICP» đã ổn định trong sách (6 lượt), khôi phục glose phân biệt «chỉ nộp để cơ quan ghi nhận, không phải xin phép» vào bảng trên và lần nhắc đầu tiên trong chương liên quan (mục 26-2). Quy tắc S-26a (12/11/2026) được thay thế ở điểm thuật ngữ ICP, giữ nguyên ở điểm phân biệt nộp-ghi-nhận với xin phép.

### 3b. Chuẩn chính tả & thuật ngữ thống nhất toàn sách (v2.0)

- Thống nhất viết **`vaccine`** (không `vắc-xin`), **`type`** (không `tuýp`), **`gram`** (không `gam`), **`tiểu đường`** (nhất quán cho độc giả phổ thông).
- Dấu chấm kết thúc câu: mọi đoạn trường `Lợi ích`, `Nói dễ hiểu`, `Chi phí`, `Ghi chú` phải kết thúc bằng dấu câu hợp lệ (`.`, `!`, `?`, `»`, `"`).
- Tên cơ quan, tên văn bản pháp luật trong cột `Nguồn` của các mục **chưa quy đổi PL VN** giữ nguyên tiếng Trung để đối chiếu. Với các mục **đã quy đổi PL Việt Nam** (`phap-ly=vn | vn-canh-bao | hon-hop-vn`), cột `Nguồn` thay bằng nguồn pháp luật Việt Nam chính thức (Tier 1 `.gov.vn`/`vbpl.vn` hoặc toàn văn Tier 2 đối chiếu Tier 1); riêng mục M3 (`vn-canh-bao`) giữ 1 dòng đối chiếu ngắn ở cuối nguồn `(Đối chiếu nguyên tác TQ: book/XX-*.md mục Y)`.

### 3c. Định nghĩa đếm «còn tranh cãi» (dispute)

Định nghĩa chuẩn (corpus, app và EPUB đều dùng): bỏ tiền tố nhãn pháp lý ở đầu `Ghi chú`, rồi xét marker đầu câu (`Còn tranh cãi` / `Tranh cãi` / `Có tranh cãi`, không phân biệt hoa thường) → **89 mục**. Ba con số khác gặp trong tài liệu cũ là ba phép đếm khác, không dùng nữa: **83** = builder EPUB repo cũ (neo đầu tuyệt đối, không bỏ tiền tố); **88** = builder EPUB phía app trước đồng bộ (bỏ tiền tố nhưng thiếu marker giữa ghi chú); **91** = đếm lỏng mọi chữ «tranh cãi». Chênh 88 → 89 là duy nhất mục 30-16; chênh 89 → 91 là hai mục 5-31 và 8-23, nơi «tranh cãi» không phải marker đầu câu. Mọi tài liệu và cổng kiểm chứng dùng 89 kèm khẳng định tập (30-16 được đếm; 5-31 và 8-23 không).

## 4. Bản địa hoá đầu số Việt Nam & Quy đổi Pháp luật Việt Nam (v2.0 — mốc 11/2026)

### 4a. Bản địa hoá 22 đầu số TQ → VN (SSOT: `vi/qa/legal-vn/hotlines-vn.json`)
- **Nhóm Khẩn cấp (thay trực tiếp sang số VN)**:
  - `120` → **`115`** (Cấp cứu y tế, miễn phí 24/7). *Ngoại lệ Mục 13.3*: giữ khẩu quyết gốc «đột quỵ 1-2-0» trong trích dẫn Đồng thuận TQ, quy đổi hành động sang **F.A.S.T → gọi 115**.
  - `119` & `12119` → **`114`** (Cảnh sát PCCC & CNCH, dùng chung cháy nhà/cháy rừng/cứu hộ; cháy rừng báo thêm Kiểm lâm sở tại).
  - `110` → **Phân luồng 3 tầng theo ngữ cảnh** (cấm đánh đồng `113` với `110` TQ): nguy hiểm đang diễn ra → **`gọi 113`**; trình báo/tố giác/lừa đảo → **`trình báo Công an cấp xã/phường (hoặc VNeID)`**; vụ nghiêm trọng/liên tỉnh → ghi chú thêm Trực ban C02 `0692 345 860`.
  - Lần đầu tiên xuất hiện số khẩn cấp trong mỗi chương ghi chú gốc ngắn `(số gốc TQ: 120)` nếu cần đối chiếu; các lần sau trong cùng chương chỉ ghi số VN.
- **Nhóm Chính sách & Dịch vụ công có tương đương VN**:
  - `12308` → **`+84 981 84 84 84`** (`baohocongdan@gmail.com`, Cục Lãnh sự – Bộ Ngoại giao VN, 24/7).
  - `12355` → phân luồng theo tuổi: `<16t` gọi **`111`** (miễn phí 24/7); phụ nữ/trẻ em bị BLGĐ liên hệ UBND xã / Hội LHPN / Ngôi nhà Bình yên **`1900 969 680`** (có cước); `16–24t` & mọi lứa tuổi gặp nguy cấp gọi `113`/`115`/BV Tâm thần.
  - `12315` → **`1800 6838`** (Ủy ban Cạnh tranh QG – Bộ Công Thương, miễn phí giờ HC T2–T6; chỉ tư vấn/hòa giải, hàng giả/ATTP khẩn báo QLTT / Sở ATTP / UBND xã).
  - `12333` & `12393` → **`1900 9068`** (BHXH VN thuộc Bộ Tài chính, **1.000đ/phút**, TVV trực giờ HC T2–T6, app **VssID**; nợ lương/tranh chấp lao động liên hệ **Sở Nội vụ / Hòa giải viên lao động / TAND khu vực**).
  - `12348` → **`1800 1233`** (TGPL miễn phí Bộ Tư pháp, 8h–17h T2–T6; chỉ cấp luật sư miễn phí cho đối tượng Đ.7 Luật TGPL 2017 hoặc bào chữa chỉ định Đ.76 BLTTHS).
  - `12378` → **`024 2220 8018`** & `duongdaynongbaohiem@mof.gov.vn` (Cục QLGS Bảo hiểm – Bộ Tài chính, giờ HC T2–T6).
  - `12320` (cai thuốc lá Mục 2.5) → **`1800 6606`** (BV Bạch Mai – Quỹ PCTHTL Bộ Y tế, miễn phí 8h–22h T2–T7); phản ánh y tế chung: `1900 9095` (có cước).
  - `12387` → **`0692 205 188`** & `contact@vncert.vn` (VNCERT – Cục A05 – Bộ Công an, chỉ dùng cho sự cố mạng tổ chức/nền tảng; cá nhân báo rác/lừa đảo gọi **`156`** / nhắn **`5656`** miễn phí).
  - `12306` → **`dsvn.vn`** (tổng đài `1900 6469`/`1900 0109`/`1900 1520` có cước).
  - `10086/10010/10000` → Viettel **`1800 8098`/`198`**, VinaPhone **`1800 1091`**, MobiFone **`1800 1090`**.
- **Nhóm KHÔNG có đầu số thống nhất tại VN (bắt buộc ghi rõ không có)**: `12356` (khủng hoảng tâm lý/tự sát → tuyến 1 `115`/`113`/Khoa Cấp cứu/BV Tâm thần, `<16t` gọi `111`, tham khảo phụ cộng đồng Ngày Mai `096 306 1414`), `96110` (chặn chi → gọi ngay tổng đài 24/7 ngân hàng + Công an xã/phường; `156` không phong tỏa tiền), `12366` (thuế → `024 7305 5999` chỉ hỗ trợ kỹ thuật eTax/HĐĐT, hồ sơ liên hệ Cục/Chi cục Thuế khu vực), `12345` (dân sinh → không thay cơ học sang `1800 1096`; phân luồng `1800 1096` DVC QG / `1022` tùy tỉnh / UBND xã & Sở Xây dựng cho BĐS), `12300` (viễn thông), `12301` (du lịch).
- Mọi đầu số `1900...` phải ghi rõ có tính cước. Mọi số nằm trong trích dẫn nguyên văn văn bản TQ chưa quy đổi và cột `Nguồn` giữ nguyên.

### 4b. Quy đổi Pháp luật Việt Nam (5-tier `EntryScope` — SSOT HTML comment)
- Mở rộng dòng comment `<!-- nhan-chi-phi: ... phap-ly=<scope> moc-pl=2026-11 -->`:
  - *(không ghi)*: Phổ quát (`universal`).
  - `phap-ly=hon-hop-vn`: Y khoa/kỹ năng phổ quát + phần pháp lý đã quy đổi VN (`universal_vn_law`).
  - `phap-ly=vn`: Quy đổi PL Việt Nam M1/M2/M4a (`vn_law`); `Ghi chú` mở đầu bằng nhãn pháp lý Việt Nam — dạng chuẩn `Pháp luật Việt Nam (mốc 11/2026):` hoặc biến thể đã công nhận: `Áp dụng tại Việt Nam (mốc 11/2026):`, `Áp dụng tại Việt Nam đối với phần pháp lý (mốc 11/2026);`, `Lưu ý pháp lý tại Việt Nam (mốc 11/2026):`, `Lưu ý pháp lý tại Việt Nam:`, `Bối cảnh pháp luật Việt Nam (mốc 11/2026):`, `Bối cảnh thống kê Việt Nam (mốc 11/2026):`, `Lưu ý thực hành tại Việt Nam (mốc 11/2026):`. Mục không nhãn là nợ biên tập, không hợp thức hoá bằng cách nới quy tắc.
  - `phap-ly=vn-canh-bao`: M3 trái ngược bản gốc TQ (`vn_law_alert`), mở đầu `Ghi chú` bằng `Cảnh báo khác biệt PL Việt Nam (mốc 11/2026):` và chèn 1 câu cảnh báo đỏ ≤25 từ cuối `Nói dễ hiểu`.
  - `phap-ly=tq-dac-thu`: M4b chế định đặc thù TQ không có tại VN (`cn_institution`), mở đầu `Ghi chú` bằng `Chỉ áp dụng ở Trung Quốc:` kèm 1–2 câu thực trạng VN.
- Mọi mục mang `phap-ly=vn | vn-canh-bao | hon-hop-vn` bắt buộc phải có `3-Point Citation Proof` và trạng thái `APPROVED_R2` trong `vi/qa/legal-vn/localized-registry.json`.
- Áp dụng bắt buộc **Bảng Cơ quan Thẩm quyền VN 2025–2026** (cấm dùng tên cơ quan đã giải thể: Công an cấp huyện, TAND cấp huyện/cấp cao, Bộ/Sở LĐ-TB&XH, Bộ/Sở TT&TT, Bộ KH&ĐT, Bộ TN&MT).

- Ghi chú đếm 01/12/2026 (đồng bộ Gói 1, đếm theo phạm vi thẻ): 230 mục `phap-ly=vn` — 153 mở đầu dạng chuẩn, 42 mở đầu bằng biến thể đã công nhận ở trên, 35 không nhãn (nợ biên tập: ch.33 11, ch.12 8, ch.19 7, ch.5 3, ch.29 3, ch.28 2, ch.8 1). `vn-canh-bao`: 170/170 mở đầu «Cảnh báo khác biệt PL Việt Nam (mốc 11/2026):» (mục 7-20 đã relabel ở bước 5 theo quyết D10). Nhãn «Chỉ áp dụng ở Trung Quốc:» 10 lượt, không mục nào mang `phap-ly=tq-dac-thu`. Số 158/171 trong bản ghi đếm trước đây là đếm toàn sách, sai mẫu số, đã thay bằng số theo phạm vi này.

### 4c. Tiền tệ: giá tệ → đồng (chính sách D9, đã thi công 12/2026)

Ranh giới theo chức năng, gắn thẻ từng lượt trong bảng chuyển đổi. Một mục chứa cả hai lớp là bình thường — gắn thẻ theo lượt, không theo mục.

- **Giữ tệ (số liệu sự kiện Trung Quốc)** — bốn lớp: (a) tổng hợp/thống kê (vd doanh thu xổ số ở 5-5); (b) số tiền vụ việc/án lệ, kể cả số mang nghĩa may mắn (vd 888, 48,88 ở 5-10); (c) ngưỡng chính sách Trung Quốc trong ghi chú đối chiếu (đổi sang đồng sẽ ngụ ý Việt Nam có ngưỡng tương đương), kể cả dạng lai số–chữ như «100 triệu tệ» ở 26-1 — dạng này giữ nguyên văn; (d) giá lịch sử làm sự kiện (vd thuốc viêm gan C «trước khi đàm phán» ở 1-45). Toàn bộ trường `Nguồn` không đổi; ghi chú đối chiếu nguyên tác giữ tệ; `vi/docs/` theo cùng ranh giới.
- **Đổi sang đồng (giá quyết định)** — ba lớp: (a) giá người đọc trả; (b) thước đo giả định cho quyết định; (c) cụm tính toán đổi trọn cụm (vd giá vé kỳ vọng 5-5, bảo hành 5-11, nước 5-14), phần trăm và tỷ lệ trong cụm giữ nguyên chữ.
- **Định dạng số cụ thể:** đồng là số chính, kèm tệ nguyên văn chuỗi số gốc trong ngoặc ở mọi lượt, không bỏ ngoặc ở lần nhắc sau (vd «1.200.000 đồng (300 tệ)»). Số đồng bằng số tệ nhân 4.000 chính xác, không làm tròn, viết dấu chấm ngăn nghìn theo §6. Khoảng gốc dùng gạch thì số đồng viết «đến», ngoặc giữ gạch (vd «80.000 đến 120.000 đồng (20–30 tệ)»). Tiền tố như «khoảng», «hơn», «trên», «chưa tới», «tối đa», «vượt» giữ nguyên trước số đồng. Cụm gốc tỉnh lược giới từ trước đơn vị thì bổ giới từ sau ngoặc (vd «4.000 đồng (1 tệ) cho 500 ml» ở 5-14). Giá đã đổi thuộc chính sách Trung Quốc giữ neo cơ quan và cơ chế Trung Quốc sát trước giá trong cùng câu (mẫu 16-11).
- **Định dạng số lời:** số ước lượng bằng lời đổi theo thang viết bằng chữ, không kèm ngoặc; khoảng lời–lời đổi từng đầu theo thang rồi nối «đến». Thang là nguồn sự thật ở `tools/vi/thang_loi.py`.
- **Gloss ngược cho số giữ:** chỉ gloss số vụ việc ở quy mô hộ gia đình hoặc cá nhân khi độ lớn gánh lập luận (mức nghiêm trọng, tương phản quy mô, tính tương xứng của án hay khoản bồi thường). Không gloss tổng hợp quốc gia, ngưỡng chính sách hay giá lịch sử làm sự kiện. Mỗi độ lớn phân biệt gloss một lần ở lần nhắc đầu trong trường chứa nó. Dấu «≈» bắt buộc; số gốc có «hơn» thì gloss viết «hơn X … đồng» không dấu ≈ và bằng đúng số gốc nhân 4.000 (vd «hơn 2.000.000 tệ (hơn 8 tỷ đồng)»); tiền tố «khoảng» của số gốc giữ trước số tệ, gloss vẫn dùng «≈». Làm tròn gloss: tỷ 2 chữ số thập phân, triệu nguyên hoặc 1 chữ số thập phân khi cần. Hai số cùng một độ lớn trong một ngoặc gộp viết «(≈ X triệu đồng; con số chính xác là M tệ)» (mẫu 13-46).
- **Nguồn sự thật và trình kiểm:** bảng gắn thẻ `tools/vi/bang-chuyen-doi.json`, thang `tools/vi/thang_loi.py`, trình kiểm `tools/vi/kiem-chuyen-doi.py`; bản đọc được cho người ở `vi/qa/bang-chuyen-doi-gia.md`. Giá mới phải bổ sung lượt vào bảng trước khi chạy trình kiểm. Mọi sửa giá phải qua trình kiểm: số đồng chính bằng tệ trong ngoặc nhân 4.000, gloss đúng phép tính và đúng dạng làm tròn.
- **Tỉ giá:** tỉ giá làm việc 4.000 đồng/tệ phẳng; cơ sở: giá bán Vietcombank 27/11/2026 = 3.939 đồng (lệch làm tròn +1,5%). Rà lại tỉ giá mỗi lần cắt bản phát hành hoặc khi giá bán Vietcombank lệch quá 5% so với 4.000.
- **Cảnh báo:** giá đã đổi là giá thị trường Trung Quốc biểu diễn bằng đồng, không phải giá Việt Nam; không suy ra mức phạt, trợ cấp hay ngưỡng Việt Nam từ số đã đổi.

## 5. Câu và đoạn

- Một câu nên nói một ý; câu dài quá 45–50 từ thì tách.
- Mỗi câu phải có chủ ngữ rõ. Hạn chế bị động, hạn chế «được», «bị» khi không cần.
- Nối ý bằng «vì», «nên», «nhưng», «nếu», «để» khi quan hệ nhân quả, tương phản, điều kiện là thật.
- Không dùng từ đệm sáo rỗng: «đáng chú ý là», «về bản chất», «có thể nói rằng», «tóm lại».
- Không kết đoạn bằng câu nâng tầm kiểu «từ giây phút đó, quyết định này không thể rút lại».
- Không dịch sát chữ Hán thành cụm danh từ nặng: «việc tiến hành kiểm tra» → «kiểm tra».
- Câu hỏi trong nguyên tác giữ dấu hỏi; câu cảm thán giữ dấu chấm than.

## 6. Số và dẫn chứng

- Giữ nguyên định dạng số: `0,87` hay `0.87`? Dùng dấu phẩy thập phân kiểu Việt Nam khi chép lại số thập phân (0,87), nhưng không đổi giá trị. Nếu nguyên tác ghi `95% CI 0.50–0.63`, có thể viết «KTC 95% 0,50–0,63».
- Không làm tròn, không đổi đơn vị, không bỏ khoảng tin cậy (trừ chuyển đổi tiền tệ theo §4c).
- Giữ nguyên URL, DOI, số hiệu văn bản, số điều.
- Trích dẫn nguyên văn điều luật: dịch nghĩa và đặt trong ngoặc kép. Không chèn chữ Hán vào thân bài (cổng audit tính chữ Hán ngoài `Nguồn` là lỗi); cần đối chiếu thì ghi tên văn bản tiếng Việt kèm số hiệu, chữ Hán chỉ ở trường `Nguồn`.

## 7. Tiêu đề mục

- Dịch thành một câu khuyên tự nhiên, bắt đầu bằng động từ khi nguyên tác làm vậy.
- Giữ đúng số thứ tự.
- Không thêm «Hãy» vào mọi tiêu đề; không làm tiêu đề dài hơn nguyên tác quá 1,5 lần.
- Nếu tiêu đề có ngoặc giải thích thì giữ ngoặc.

## 8. Những lỗi phải tránh (đã gặp trong bản nháp)

1. Bỏ khoảng tin cậy, bỏ số liệu phụ → sai yêu cầu, phải khôi phục đủ.
2. Dịch «说人话» thành một đoạn dài dùng thuật ngữ thống kê → phải là lời giải thích đời thường, 2–4 câu.
3. Thêm nhận xét không có trong nguyên tác («điều này rất quan trọng», «bạn nên nhớ») → bỏ.
4. Dùng «(TQ)» rải rác → thay bằng câu mở đầu Ghi chú khi cần.
5. Câu cụt, thiếu vị ngữ do bám chữ Hán → viết lại thành câu hoàn chỉnh.
6. Đổi «3 đến 6 tháng» thành «vài tháng» → sai, phải giữ số.

## 9. Thuật ngữ pháp lý bắt buộc

| Trung | Việt |
| --- | --- |
| 有期徒刑 | tù có thời hạn |
| 无期徒刑 | tù chung thân |
| 拘役 | giam giữ hình sự ngắn hạn (hình phạt 1–6 tháng) |
| 管制 | quản chế |
| 罚金 | phạt tiền (hình phạt) |
| 拘留（治安） | tạm giữ hành chính |
| 行政拘留 | tạm giữ hành chính |
| 刑事拘留 | tạm giữ hình sự (biện pháp điều tra) |
| 取保候审 | bảo lãnh tại ngoại |
| 监视居住 | quản thúc tại gia |
| 缓刑 | án treo |
| 假释 | tha tù trước thời hạn có điều kiện |
| 追诉时效 | thời hiệu truy cứu trách nhiệm hình sự |
| 诉讼时效 | thời hiệu khởi kiện |
| 司法解释 | giải thích tư pháp |
| 最高人民法院 | Tòa án nhân dân tối cao |
| 最高人民检察院 | Viện kiểm sát nhân dân tối cao |
| 国务院 | Quốc vụ viện |
| 全国人大 / 全国人大常委会 | Đại hội đại biểu nhân dân toàn quốc / Ủy ban Thường vụ |
| 治安管理处罚法 | Luật Xử phạt vi phạm hành chính về an ninh trật tự |
| 容留他人吸毒罪 | tội chứa chấp người khác sử dụng ma túy |
| 正当防卫 | phòng vệ chính đáng |
| 防卫过当 | phòng vệ quá mức |
| 紧急避险 | gây thiệt hại trong tình thế cấp thiết |
| 自首 | tự thú |
| 坦白 | khai báo thành khẩn |
| 立功 | lập công |
| 累犯 | tái phạm |
| 数罪并罚 | tổng hợp hình phạt của nhiều tội |
| 共同犯罪 | đồng phạm |
| 主犯 / 从犯 | chủ mưu / đồng phạm giúp sức |
| 未遂 / 既遂 | phạm tội chưa đạt / đã hoàn thành |
| 不起诉 | không truy tố |
| 相对不起诉 | không truy tố có điều kiện |
| 国家赔偿 | bồi thường nhà nước |
| 强制执行 | cưỡng chế thi hành án |
| 失信被执行人 | người bị cưỡng chế thi hành án mất tín nhiệm |
| 限制高消费 | hạn chế chi tiêu cao |
| 财产保全 | bảo toàn tài sản |
| 先予执行 | thi hành trước |
| 支付令 | lệnh thanh toán |
| 小额诉讼 | tố tụng giá trị nhỏ |
| 简易程序 | thủ tục rút gọn |
| 普通程序 | thủ tục thông thường |
| 一审 | sơ thẩm |
| 二审 | phúc thẩm |
| 再审 | tái thẩm |
| 抗诉 | kháng nghị |
| 上诉 | kháng cáo |
| 管辖 | thẩm quyền xét xử |
| 举证责任 | nghĩa vụ chứng minh |
| 非法证据排除 | loại trừ chứng cứ bất hợp pháp |
| 疑罪从无 | nghi ngờ thì suy đoán vô tội |

## 9b. Từ điển Thuật ngữ Y khoa Lâm sàng & Bẫy dịch Hán–Việt bắt buộc (v2.0)

| Tiếng Trung / Tiếng Anh | Chuẩn tiếng Việt bắt buộc | Lỗi sai cần tránh |
| --- | --- | --- |
| 激素 / corticosteroid *(kháng viêm, NSAID, sốc phản vệ, hen)* | **corticoid** *(hoặc thuốc kháng viêm corticoid/steroid)* | **CẤM** dịch «hormon/hormone» trong ngữ cảnh thuốc kháng viêm |
| 激素 / hormone *(nội tiết: mãn kinh, tuyến giáp, progestin)* | **hormone** *(hoặc nội tiết tố)* | Chỉ dùng khi đúng là nội tiết tố |
| 濒死叹息样呼吸 / 倒气 / agonal breathing | **thở ngáp cá** *(thở hấp hối)* | **CẤM** dịch «thở ngược / hơi thở ngược» |
| 胸外按压 / chest compressions | **ép tim ngoài lồng ngực** *(ngắn: ép tim)* | Tránh «ấn mạnh vào lồng ngực» bất nhất |
| 人工呼吸 / rescue breaths | **thổi ngạt** *(hà hơi thổi ngạt)* | Tránh «thổi hơi» |
| 院前急救 / prehospital EMS | **cấp cứu ngoại viện** | Tránh «cấp cứu trước viện» |
| 急诊预检分诊台 / triage desk | **bàn sàng lọc – phân loại cấp cứu (triage)** | Tránh «bàn phân loại trước khám» |
| 主动脉夹层（A型） | **bóc tách động mạch chủ type A** | Không viết tắt «bóc tách type A» ở lần nhắc đầu |
| 撕裂样疼痛 / tearing pain | **đau dữ dội như bị xé rách** | Thống nhất trong cùng mục (tránh lẫn «xé toạc» / «xé rách») |
| 光吃药 *(medical therapy nội viện)* | **chỉ điều trị nội khoa (dùng thuốc, không phẫu thuật)** | Tránh «chỉ uống thuốc» gây hiểu nhầm |
| 往腰 *(đau lan)* | **dọc xuống thắt lưng / hông lưng** | Tránh «xuống eo» |
| 双侧血压差 / 脉搏缺失 | **huyết áp hai tay chênh lệch rõ** / **mất mạch một bên** | Tránh «chênh huyết áp nhiều» mơ hồ |
| 上止血带 | **buộc garô / đặt garô** | Tránh «lên garô» |
| 缓释制剂 / extended-release | **chế phẩm phóng thích kéo dài** *(giải phóng kéo dài)* | Tránh «giải phóng chậm» |
| 脆性骨折 / fragility fracture | **gãy xương do loãng xương** *(do chấn thương nhẹ)* | Tránh «gãy xương do xương giòn» |
| 创伤聚焦心理治疗 | **trị liệu tâm lý tập trung vào sang chấn** | Tránh lặp «chấn thương tâm lý» |
| 美国心脏病学会 / American College of Cardiology | **Trường môn Tim mạch Hoa Kỳ (ACC)** | **CẤM** dịch «Trường Cao đẳng Tim mạch Hoa Kỳ» |
| 住院起付线 | **mức miễn trừ / ngưỡng bắt đầu thanh toán BHYT** | **CẤM** dịch «ngưỡng khởi tuyến» |
| 跑分 | **làm trung gian chuyển tiền thuê / rửa tiền bẩn (跑分)** | **CẤM** dịch «chạy điểm» |
| 做银行流水账 | **tạo dòng tiền giả / làm đẹp sao kê** | Tránh «làm sổ sao kê ngân hàng» |
| 民间借贷 | **vay mượn dân sự** | Tránh «vay mượn dân gian» |
| 港股通 | **kênh kết nối giao dịch chứng khoán Hồng Kông (Stock Connect)** | Tránh «cổ phiếu thông Hồng Kông» |
| X 以上 / X 以下 | **từ X trở lên** / **từ X trở xuống (tối đa X)** | **CẤM** dịch «trên X / dưới X» làm mất mốc biên `=` |

## 10. Những lỗi đã gặp, phải soát lại

1. **「地下一层以下（不含地下一层）」** không phải «dưới tầng hầm một». Phải viết: «từ tầng hầm hai trở xuống (không tính tầng hầm một)».
2. **「处三年以下有期徒刑、拘役或者管制」** phải là «phạt tù đến ba năm, giam giữ hình sự ngắn hạn hoặc quản chế», không phải «cải tạo không giam giữ».
3. **「司法解释」** là «giải thích tư pháp», không phải «giải thích của tòa».
4. **「办案检察官」** là «kiểm sát viên thụ lý vụ án».
5. **「精神药品」** là «thuốc hướng thần»; **「麻醉药品」** là «thuốc gây nghiện».
6. **「上头电子烟」** là «thuốc lá điện tử gây phê» — không dịch thành «thuốc lá điện tử phê» cụt nghĩa.
7. Tiêu đề dài, nhiều mệnh đề: được phép rút gọn nhẹ nhưng phải giữ đủ điều kiện và đối tượng; không biến thành hai câu khẳng định khác nghĩa.
8. Không dùng «cái gọi là» liên tục; không dùng «về phía cá nhân:» kiểu công văn.

## 11. Quy tắc định dạng sau đợt hoàn thiện 7 nhóm (Quyết 15, Saint duyệt 27/11/2026)

1. **«Nói dễ hiểu» không thêm dữ kiện mới.** Mọi số liệu, điều luật, mốc thời gian trong «Nói dễ hiểu» phải đã có trong «Lợi ích» hoặc «Ghi chú» của cùng mục; chỉ được diễn đạt lại bằng lời đời thường.
2. **Cảnh báo khác biệt chế định đặt trong «Ghi chú», mở đầu bằng «Cảnh báo khác biệt PL Việt Nam (mốc …):».** Chỉ rủi ro hành vi (nguy hiểm, bị phạt, mất tiền) mới dùng nhãn «Cảnh báo:» trong «Nói dễ hiểu».
3. **Không dùng nhãn «Lưu ý:» trong «Nói dễ hiểu».** Ngoại lệ duy nhất đã chốt: câu Lưu ý về đầu số 96110 ở mục chống lừa đảo qua điện thoại (giữ nguyên theo §3.2 đợt M28, đã ghi log).
4. **Một dữ kiện chỉ xuất hiện một lần trong cùng một mục.** Nếu dữ kiện đã có trong «Ghi chú» thì không nhắc lại trong «Nói dễ hiểu» và ngược lại; khi cần nhắc lại, chỉ viết câu trỏ («xem Ghi chú») chứ không chép lại nội dung.
