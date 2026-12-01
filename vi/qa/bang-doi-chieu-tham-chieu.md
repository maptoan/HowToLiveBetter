<!-- HỒ SƠ KIỂM TRA — KHÔNG PHẢI NỘI DUNG SÁCH. Không sửa tay. -->
<!-- Chuyển từ cuối file vi/docs/danh-muc-do-dung-khan-cap-gia-dinh.md (dòng 107-1374) -->
<!-- ngày 01/12/2026 theo quyết của Saint: bỏ bảng khỏi bài, lưu sang vi/qa làm hồ sơ. -->
<!-- Đây là đường ra mặc định của tools/vi/check-refs-vi.mjs (DEFAULT_TABLE); -->
<!-- script sinh lại bảng này mỗi lần chạy (ghi đè file này). Bản gốc trong bài -->
<!-- được chèn theo Quyết 12; nay bài chỉ giữ 103 dòng nội dung, trùng bản zip đã publish. -->

# Bảng đối chiếu tham chiếu xuyên phần

Bảng này do `node tools/vi/check-refs-vi.mjs` sinh lại từ cây `vi/` (G0) ngày 01/12/2026.
Không sửa tay. «(dòng N)» trong cột «Xuất xứ» là số dòng trong file gộp
`vi/qa/out/check-refs-target.md` mà script sinh ra khi quét cây `vi/`.
Lịch sử: bản 27/11/2026 sinh từ file đơn đã vá; sau G0 (30/11/2026) file đơn không còn,
cây `vi/` là nguồn chính.

Mỗi chỗ tham chiếu trong sách chỉ ghi số phần/số mục, không ghi nội dung. Chèn hay
xóa một mục sẽ làm các số mục phía sau lệch đi, mà số mục lệch vẫn nằm trong giới
hạn nên kiểm tra «có vượt giới hạn không» không bắt được. Vì vậy bảng này ghi rõ
mỗi tham chiếu **thực sự trỏ tới mục nào** (cột «Trỏ tới mục»): lần sinh sau, chỗ
nào số phần/số mục không đổi mà tiêu đề đích đổi, tức là tham chiếu đã bị chệch.

Phạm vi bảng: mọi tham chiếu **có ghi số phần** — xuyên phần («phần X, mục Y»,
«mục Y phần X»), cùng phần viết ở dạng xuyên phần («mục Y (của) phần này»,
«xem phần N, mục Y» khi N là phần hiện tại) và tham chiếu chỉ phần («xem phần N»).
Tham chiếu cùng phần trần («(mục N)», «xem mục N», «mục N» trần) không đưa vào
bảng nhưng vẫn được `--check` kiểm neo đầy đủ; số liệu xem `tools/vi/check-refs-vi.exemptions.json`.

Cột «Tham chiếu» có tiền tố loại: `[X]` xuyên phần, `[C]` cùng phần viết dạng
xuyên phần, `[P]` chỉ trỏ tới cả một phần. Cột «Xuất xứ»: mục viết tham chiếu,
«Phần N» là phần mở đầu chương, tên bài dài là bài dài cuối sách.

Neo (anchor): mỗi tham chiếu phải có ít nhất một từ/cụm trong ngữ cảnh trùng với
tiêu đề mục đích (số/mã như 115, BHYT; cụm 2 từ đặc trưng; hoặc ≥ 2 từ nội dung
trong cùng một vế). Tham chiếu dạng khoảng («mục 8 đến 11») được miễn kiểm neo,
như bản gốc. Các ca nghi vấn đã phân loại theo chính sách miễn trừ E1–E6 (xem
`tools/vi/README-check-refs-vi.md`). 27 ca DEFERRED cũ đã bổ sung neo ngày 27/11/2026
và dọn khỏi danh sách miễn trừ; hiện 0 ca chờ bổ sung neo
(xem `tools/vi/check-refs-vi.exemptions.json`).

Tổng cộng 1072 tham chiếu có ghi số phần (xuyên phần 711, cùng phần dạng xuyên phần 261, chỉ phần 100).

## Phần 1

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 13 (dòng 324) | [C] mục 39 của phần này | Phần 1, mục 39: Phụ nữ từ 65 tuổi trở lên hãy đi đo mật độ xương bằng máy DXA (tia X năng lượng kép) một lần; sau mãn kinh mà có yếu tố nguy cơ loãng xương thì không phải chờ đến 65 tuổi | …Xương có chịu được cú ngã hay không thì xem … |
| Mục 25 (dòng 432) | [C] mục 32 của phần này | Phần 1, mục 32: Ý nghĩ tự tử vừa nảy ra thì nói ngay với một người bên cạnh, đừng ở một mình trong mấy chục phút đó | …t cục dài hạn sau khi tự tử chưa thành, xem … |
| Mục 25 (dòng 432) | [C] mục 33 của phần này | Phần 1, mục 33: Đừng lấy «cứu được rồi» làm chỗ dựa: uống thuốc trừ sâu, hít khí than thì cấp cứu giữ được mạng, có thể không giữ được phổi và não | … Còn được cứu về thì để lại những gì, xem … |
| Mục 26 (dòng 441) | [C] mục 3 của phần này | Phần 1, mục 3: Lắp máy báo khói; nhà nào mùa đông đốt than hoặc dùng gas sưởi trong nhà thì lắp thêm máy báo khí CO | …báo khói và máy báo khí carbon monoxide xem … |
| Mục 28 (dòng 459) | [C] mục 7 và mục 8 của phần này | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | … Những thứ cần kiểm tra giống hệt … |
| Mục 28 (dòng 459) | [C] mục 7 và mục 8 của phần này | Phần 1, mục 8: Sau 35 tuổi, hễ thừa cân là đi xét nghiệm đường huyết lúc đói một lần, kết quả bình thường thì ba năm xét lại | … Những thứ cần kiểm tra giống hệt … |
| Mục 28 (dòng 459) | [C] mục 29 của phần này | Phần 1, mục 29: Giảm cân, bỏ thuốc lá, giữ huyết áp và đường huyết trong tầm kiểm soát thì chức năng cương dương cũng khá lên | … Cách cải thiện xem … |
| Mục 28 (dòng 459) | [C] mục 27 của phần này | Phần 1, mục 27: Thấy máu trong nước tiểu bằng mắt thường thì đi khám một lần, dù không đau, dù hôm sau đã sạch | … tín hiệu như … |
| Mục 29 (dòng 468) | [C] mục 7 của phần này | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | … Huyết áp xem … |
| Mục 32 (dòng 495) | [C] mục 25 của phần này | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … gây chết ra xa và kênh hỗ trợ khẩn cấp xem … |
| Mục 32 (dòng 495) | [C] mục 33 của phần này | Phần 1, mục 33: Đừng lấy «cứu được rồi» làm chỗ dựa: uống thuốc trừ sâu, hít khí than thì cấp cứu giữ được mạng, có thể không giữ được phổi và não | … Di chứng sau khi được cứu xem … |
| Mục 32 (dòng 495) | [C] mục 43 của phần này | Phần 1, mục 43: Cứ hỏi thẳng người bên cạnh đang có tâm trạng không ổn «Bạn có từng nghĩ đến chuyện tự tử không?», hỏi vậy không làm họ nghĩ đến nhiều hơn | …ng có ý nghĩ này, bạn có thể hỏi thẳng, xem … |
| Mục 33 (dòng 504) | [C] mục 25 của phần này | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …rữ thuốc trừ sâu và thuốc ngủ trong nhà xem … |
| Mục 34 (dòng 513) | [C] mục 32 của phần này | Phần 1, mục 32: Ý nghĩ tự tử vừa nảy ra thì nói ngay với một người bên cạnh, đừng ở một mình trong mấy chục phút đó | … Ý nghĩ nảy ra thì làm gì, xem … |
| Mục 34 (dòng 513) | [C] mục 33 của phần này | Phần 1, mục 33: Đừng lấy «cứu được rồi» làm chỗ dựa: uống thuốc trừ sâu, hít khí than thì cấp cứu giữ được mạng, có thể không giữ được phổi và não | … Hậu quả của ngộ độc xem … |
| Mục 37 (dòng 540) | [C] mục 32 của phần này | Phần 1, mục 32: Ý nghĩ tự tử vừa nảy ra thì nói ngay với một người bên cạnh, đừng ở một mình trong mấy chục phút đó | …Sau khi ý nghĩ tự tử nảy ra thì làm gì, xem … |
| Mục 38 (dòng 549) | [C] mục 30 của phần này | Phần 1, mục 30: Quan hệ tình dục dùng bao cao su suốt quá trình, không dùng chung kim tiêm với người khác | …khác, nên bạn vẫn phải dùng bao cao su, xem … |
| Mục 43 (dòng 594) | [C] mục 25 của phần này | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … chi tiết xem … |
| Mục 43 (dòng 594) | [C] mục 32 của phần này | Phần 1, mục 32: Ý nghĩ tự tử vừa nảy ra thì nói ngay với một người bên cạnh, đừng ở một mình trong mấy chục phút đó | …ột nửa số trường hợp không quá 10 phút, xem … |
| Mục 44 (dòng 603) | [C] mục 7 của phần này | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | …ăng huyết áp cũng là một mục tính điểm, xem … |
| Mục 45 (dòng 612) | [C] mục 30 của phần này | Phần 1, mục 30: Quan hệ tình dục dùng bao cao su suốt quá trình, không dùng chung kim tiêm với người khác | … Không dùng chung kim tiêm, xem … |
| Mục 45 (dòng 612) | [C] mục 14 của phần này | Phần 1, mục 14: Xét nghiệm năm chỉ số viêm gan B, kết hợp sổ tiêm chủng để quyết định có tiêm bổ sung hay không | …m gan B phải xét nghiệm bộ chỉ số khác, xem … |
| Mục 45 (dòng 612) | [C] mục 31 của phần này | Phần 1, mục 31: Đã có hành vi nguy cơ thì đi xét nghiệm HIV một lần, trung tâm kiểm soát bệnh tật xét miễn phí, kết quả được giữ kín | … HIV xem … |
| Mục 46 (dòng 621) | [C] mục 3 của phần này | Phần 1, mục 3: Lắp máy báo khói; nhà nào mùa đông đốt than hoặc dùng gas sưởi trong nhà thì lắp thêm máy báo khí CO | …í cacbon monoxit khi đốt than trong nhà xem … |
| Mục 49 (dòng 648) | [C] mục 31 của phần này | Phần 1, mục 31: Đã có hành vi nguy cơ thì đi xét nghiệm HIV một lần, trung tâm kiểm soát bệnh tật xét miễn phí, kết quả được giữ kín | … HIV xem … |
| Mục 49 (dòng 648) | [C] mục 8 của phần này | Phần 1, mục 8: Sau 35 tuổi, hễ thừa cân là đi xét nghiệm đường huyết lúc đói một lần, kết quả bình thường thì ba năm xét lại | …y (xét nghiệm HIV một lần), đường huyết xem … |
| Mục 43 (dòng 1060) | [X] xem phần 1, mục 39 | Phần 1, mục 39: Phụ nữ từ 65 tuổi trở lên hãy đi đo mật độ xương bằng máy DXA (tia X năng lượng kép) một lần; sau mãn kinh mà có yếu tố nguy cơ loãng xương thì không phải chờ đến 65 tuổi | … Về loãng xương, trước hết … |
| Mục 43 (dòng 1060) | [X] phần 1, mục 40 | Phần 1, mục 40: Phát hiện loãng xương, hoặc chỉ ngã nhẹ đã gãy xương, thì nhờ bác sĩ kê thuốc chống loãng xương và kiên trì dùng, đừng lấy bổ sung canxi thay thuốc | …hết xem phần 1, mục 39 (đo mật độ xương) và … |
| Mục 45 (dòng 1078) | [X] xem phần 1, mục 8 | Phần 1, mục 8: Sau 35 tuổi, hễ thừa cân là đi xét nghiệm đường huyết lúc đói một lần, kết quả bình thường thì ba năm xét lại | … Cách phát hiện thì … |
| Mục 46 (dòng 1087) | [X] xem phần 1, mục 14 | Phần 1, mục 14: Xét nghiệm năm chỉ số viêm gan B, kết hợp sổ tiêm chủng để quyết định có tiêm bổ sung hay không | … người chưa từng xét nghiệm viêm gan B … |
| Mục 46 (dòng 1087) | [X] xem phần 1, mục 48 | Phần 1, mục 48: Mộc nhĩ, ngân nhĩ ngâm nở thì ăn hết ngay bữa đó, đừng để qua đêm; bánh phở, bánh cuốn Quảng Đông mua về ăn trong ngày; nhà không tự ủ bột ngô, bột gạo cho lên men | …nở hay bột gạo lên men là loại độc tố khác, … |
| Mục 47 (dòng 1096) | [X] xem phần 1, mục 14 | Phần 1, mục 14: Xét nghiệm năm chỉ số viêm gan B, kết hợp sổ tiêm chủng để quyết định có tiêm bổ sung hay không | …n C cũng làm tổn thương gan và gây ung thư, … |
| Mục 47 (dòng 1096) | [X] phần 1, mục 45 | Phần 1, mục 45: Người lớn xét nghiệm kháng thể viêm gan C một lần, dương tính thì xét nghiệm axit nucleic; chẩn đoán xác định rồi thì uống thuốc 8 đến 12 tuần, đại đa số khỏi bệnh | …m phần 1, mục 14 (xét nghiệm viêm gan B) và … |
| Mục 18 (dòng 1281) | [X] xem thêm phần 1, mục 25 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … … |
| Mục 22 (dòng 1317) | [X] xem phần 1, mục 25 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …, đồng thời đem phương tiện gây chết ra xa, … |
| Mục 24 (dòng 1335) | [X] xem phần 1, mục 25 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …uốc gia thống nhất như 12356 ở Trung Quốc), … |
| Mục 27 (dòng 1362) | [X] xem phần 1, mục 9 | Phần 1, mục 9: Lái xe không vượt tốc độ, không uống rượu rồi lái, không nhìn điện thoại, buồn ngủ thì dừng xe nghỉ | … Lái xe mà buồn ngủ thì dừng xe trước, … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 20 | Phần 1, mục 20: Người có bệnh tim mạch và người cao tuổi tiêm vaccine cúm mỗi năm | …Đưa người già đi tiêm vaccine cúm hằng năm, … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 21 | Phần 1, mục 21: Sau 50 tuổi tiêm vaccine zona thần kinh (giời leo) | … Vaccine zona sau 50 tuổi … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 22 | Phần 1, mục 22: Từ 65 tuổi trở lên tiêm vaccine phế cầu | … Vaccine phế cầu cho người trên 65 tuổi … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 7 | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | …heo y lệnh và hạ huyết áp về mức đạt chuẩn, … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 13 | Phần 1, mục 13: Từ 60 tuổi trở lên thì tập thăng bằng và sức mạnh chân, cải tạo phòng tắm và cầu thang trong nhà | …ập thăng bằng và sức mạnh chân cùng ông bà, … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 17 đến 19 | Phần 1, mục 17: Phụ nữ từ 40 tuổi tầm soát ung thư vú, hai năm một lần chụp nhũ ảnh | …ung thư đến tuổi thì đưa ông bà đi một lần, … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 17 đến 19 | Phần 1, mục 18: Phụ nữ từ 30 tuổi trở lên tầm soát ung thư cổ tử cung, ưu tiên xét nghiệm HPV | …ung thư đến tuổi thì đưa ông bà đi một lần, … |
| Mục 10 (dòng 2130) | [X] xem phần 1, mục 17 đến 19 | Phần 1, mục 19: Từ 45 đến 50 tuổi bắt đầu tầm soát ung thư đại trực tràng, làm xét nghiệm miễn dịch hóa phân tìm máu ẩn (FIT) hoặc nội soi đại tràng | …ung thư đến tuổi thì đưa ông bà đi một lần, … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 7, 8 và 14 | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | … Huyết áp, đường huyết, viêm gan B … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 7, 8 và 14 | Phần 1, mục 8: Sau 35 tuổi, hễ thừa cân là đi xét nghiệm đường huyết lúc đói một lần, kết quả bình thường thì ba năm xét lại | … Huyết áp, đường huyết, viêm gan B … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 7, 8 và 14 | Phần 1, mục 14: Xét nghiệm năm chỉ số viêm gan B, kết hợp sổ tiêm chủng để quyết định có tiêm bổ sung hay không | … Huyết áp, đường huyết, viêm gan B … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 17, 18 và 19 | Phần 1, mục 17: Phụ nữ từ 40 tuổi tầm soát ung thư vú, hai năm một lần chụp nhũ ảnh | … Vú, cổ tử cung, đại trực tràng … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 17, 18 và 19 | Phần 1, mục 18: Phụ nữ từ 30 tuổi trở lên tầm soát ung thư cổ tử cung, ưu tiên xét nghiệm HPV | … Vú, cổ tử cung, đại trực tràng … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 17, 18 và 19 | Phần 1, mục 19: Từ 45 đến 50 tuổi bắt đầu tầm soát ung thư đại trực tràng, làm xét nghiệm miễn dịch hóa phân tìm máu ẩn (FIT) hoặc nội soi đại tràng | … Vú, cổ tử cung, đại trực tràng … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 23 và 24 | Phần 1, mục 23: Xét nghiệm vi khuẩn Helicobacter pylori, dương tính thì tiệt trừ | …i khuẩn Helicobacter pylori và CT liều thấp … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 23 và 24 | Phần 1, mục 24: Người hút thuốc nặng mỗi năm chụp CT lồng ngực liều thấp một lần | …i khuẩn Helicobacter pylori và CT liều thấp … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 39 | Phần 1, mục 39: Phụ nữ từ 65 tuổi trở lên hãy đi đo mật độ xương bằng máy DXA (tia X năng lượng kép) một lần; sau mãn kinh mà có yếu tố nguy cơ loãng xương thì không phải chờ đến 65 tuổi | …nữ từ 65 tuổi trở lên, việc đo mật độ xương … |
| Mục 18 (dòng 2202) | [X] xem phần 1, mục 31 | Phần 1, mục 31: Đã có hành vi nguy cơ thì đi xét nghiệm HIV một lần, trung tâm kiểm soát bệnh tật xét miễn phí, kết quả được giữ kín | …ừng có hành vi nguy cơ cao thì đi kiểm tra, … |
| Mục 26 (dòng 2274) | [X] xem phần 1, mục 23 | Phần 1, mục 23: Xét nghiệm vi khuẩn Helicobacter pylori, dương tính thì tiệt trừ | … Việc cần kiểm tra … |
| Mục 27 (dòng 2283) | [X] theo phần 1, mục 28 | Phần 1, mục 28: Chức năng cương dương có vấn đề thì đi khám tim mạch trước, đừng xem đó thuần túy là «chuyện ấy» | …ỏng chức năng cương dương thì trước hết làm … |
| Mục 30 (dòng 2310) | [X] xem phần 1, mục 40 | Phần 1, mục 40: Phát hiện loãng xương, hoặc chỉ ngã nhẹ đã gãy xương, thì nhờ bác sĩ kê thuốc chống loãng xương và kiên trì dùng, đừng lấy bổ sung canxi thay thuốc | … đã gãy xương, cần thuốc chống loãng xương, … |
| Mục 35 (dòng 2355) | [X] phần 1, mục 7 | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | … Xem … |
| Mục 14 (dòng 2738) | [X] xem mục 25 của phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … Người muốn tự làm hại mình thì … |
| Mục 15 (dòng 2747) | [X] xem mục 43 phần 1 | Phần 1, mục 43: Cứ hỏi thẳng người bên cạnh đang có tâm trạng không ổn «Bạn có từng nghĩ đến chuyện tự tử không?», hỏi vậy không làm họ nghĩ đến nhiều hơn | …có ý định tự tử hay không thì cứ hỏi thẳng, … |
| Mục 37 (dòng 2945) | [X] xem thêm mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … nóng Ngày Mai 096 306 1414 theo khung giờ, … |
| Mục 44 (dòng 3008) | [X] xem mục 37 phần 1 | Phần 1, mục 37: Khi đánh bạc đến mức phải vay tiền để đánh tiếp và tâm trạng tụt dốc kéo dài, hãy tìm hỗ trợ y tế tâm thần ngay, rồi giao thẻ ngân hàng và mật khẩu thanh toán cho người nhà quản | …i nhà đánh bạc đến mức có ý định tự sát thì … |
| Mục 20 (dòng 3231) | [X] mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … (xem thêm mục 7 phần 27, mục 16 phần 27 và … |
| Mục 22 (dòng 3245) | [X] xem mục 35 phần 1 | Phần 1, mục 35: Đừng lấy «thiếu một quả thận không sao» để đổi lấy tiền: quả còn lại phải làm việc thay hai quả, người từng bán thận sau đó 86% nói sức khỏe kém đi | …ái giá của cơ thể sau khi cắt một quả thận, … |
| Mục 23 (dòng 3258) | [X] xem mục 30 phần 1 | Phần 1, mục 30: Quan hệ tình dục dùng bao cao su suốt quá trình, không dùng chung kim tiêm với người khác | … Về nguy cơ lây nhiễm bệnh tình dục và HIV, … |
| Mục 2 (dòng 4076) | [X] xem mục 13 của phần 1 | Phần 1, mục 13: Từ 60 tuổi trở lên thì tập thăng bằng và sức mạnh chân, cải tạo phòng tắm và cầu thang trong nhà | … Cách phòng té ngã … |
| Mục 10 (dòng 4148) | [X] xem phần 1, mục 13 | Phần 1, mục 13: Từ 60 tuổi trở lên thì tập thăng bằng và sức mạnh chân, cải tạo phòng tắm và cầu thang trong nhà | … Phòng té ngã … |
| Mục 19 (dòng 4229) | [X] xem mục 3 phần 1 | Phần 1, mục 3: Lắp máy báo khói; nhà nào mùa đông đốt than hoặc dùng gas sưởi trong nhà thì lắp thêm máy báo khí CO | … Cách lắp máy báo … |
| Mục 25 (dòng 4283) | [X] xem mục 12 của phần 1 | Phần 1, mục 12: Trẻ ở gần nước thì không rời mắt, chèo thuyền và bơi ở sông hồ phải mặc áo phao | …ải cứu phần lớn là con nhà mình, cách phòng … |
| Mục 25 (dòng 4283) | [X] xem mục 41 của phần 1 | Phần 1, mục 41: Trước khi lên băng ngoài trời, hãy khoan lỗ đo độ dày; chưa đủ 15 cm thì đừng lên, băng trên sông và mép lỗ câu cá thì tránh xa | … cách phòng trên mặt băng … |
| Mục 38 (dòng 4400) | [X] xem mục 30 và 31 của phần 1 | Phần 1, mục 30: Quan hệ tình dục dùng bao cao su suốt quá trình, không dùng chung kim tiêm với người khác | … Phòng ngừa và xét nghiệm hằng ngày … |
| Mục 38 (dòng 4400) | [X] xem mục 30 và 31 của phần 1 | Phần 1, mục 31: Đã có hành vi nguy cơ thì đi xét nghiệm HIV một lần, trung tâm kiểm soát bệnh tật xét miễn phí, kết quả được giữ kín | … Phòng ngừa và xét nghiệm hằng ngày … |
| Mục 47 (dòng 4481) | [X] xem mục 42 của phần 1 | Phần 1, mục 42: Lắp tấm chắn, đeo kính bảo hộ cùng tấm che mặt rồi hãy dùng máy mài góc, hai tay giữ chắc, đừng lắp lưỡi cưa gỗ để cắt gỗ | … Phòng hộ khi dùng máy mài góc … |
| Mục 49 (dòng 4499) | [X] xem phần 1 mục 23 | Phần 1, mục 23: Xét nghiệm vi khuẩn Helicobacter pylori, dương tính thì tiệt trừ | …và tiệt trừ Helicobacter pylori thế nào thì … |
| Mục 1 (dòng 4805) | [X] xem mục 49 phần 1 | Phần 1, mục 49: Ho, khạc đờm từ hai tuần trở lên hoặc trong đờm có máu thì đến bệnh viện chuyên điều trị lao để khám lao phổi; chẩn đoán xác định rồi thì uống thuốc đủ theo phác đồ, đừng thấy đỡ rồi ngừng | … ngừng thuốc sẽ khiến vi khuẩn kháng thuốc, … |
| Mục 8 (dòng 4868) | [X] xem mục 27 phần 1 | Phần 1, mục 27: Thấy máu trong nước tiểu bằng mắt thường thì đi khám một lần, dù không đau, dù hôm sau đã sạch | … máu mà không đau thì có thứ khác cần khám, … |
| Mục 11 (dòng 4895) | [X] xem mục 14 phần 1 | Phần 1, mục 14: Xét nghiệm năm chỉ số viêm gan B, kết hợp sổ tiêm chủng để quyết định có tiêm bổ sung hay không | …ủ bộ năm chỉ số viêm gan B và tiêm vaccine, … |
| Mục 11 (dòng 4895) | [X] xem mục 45 phần 1 | Phần 1, mục 45: Người lớn xét nghiệm kháng thể viêm gan C một lần, dương tính thì xét nghiệm axit nucleic; chẩn đoán xác định rồi thì uống thuốc 8 đến 12 tuần, đại đa số khỏi bệnh | … Viêm gan C là bệnh khác, … |
| Mục 12 (dòng 4904) | [X] xem mục 20 phần 1 | Phần 1, mục 20: Người có bệnh tim mạch và người cao tuổi tiêm vaccine cúm mỗi năm | … Vaccine cúm … |
| Mục 12 (dòng 4904) | [X] xem mục 22 phần 1 | Phần 1, mục 22: Từ 65 tuổi trở lên tiêm vaccine phế cầu | …ục 20 phần 1 (vaccine cúm), vaccine phế cầu … |
| Mục 8 (dòng 5003) | [X] xem mục 34 phần 1 | Phần 1, mục 34: Đừng đánh cược «nằm vài ngày là khỏi» với ngã từ trên cao: người vào ICU chấn thương phần lớn sống sót, nhưng cái giá tính bằng năm | …g lâu ngày vì ngã hoặc chấn thương nặng thì … |
| Mục 9 (dòng 5012) | [X] mục 13 phần 1 | Phần 1, mục 13: Từ 60 tuổi trở lên thì tập thăng bằng và sức mạnh chân, cải tạo phòng tắm và cầu thang trong nhà | … muốn ngã ít hơn thì còn phải dựa vào … |
| Mục 9 (dòng 5012) | [X] xem mục 39 phần 1 | Phần 1, mục 39: Phụ nữ từ 65 tuổi trở lên hãy đi đo mật độ xương bằng máy DXA (tia X năng lượng kép) một lần; sau mãn kinh mà có yếu tố nguy cơ loãng xương thì không phải chờ đến 65 tuổi | … Xương có chịu được cú ngã hay không thì … |
| Mục 9 (dòng 5012) | [X] mục 40 phần 1 | Phần 1, mục 40: Phát hiện loãng xương, hoặc chỉ ngã nhẹ đã gãy xương, thì nhờ bác sĩ kê thuốc chống loãng xương và kiên trì dùng, đừng lấy bổ sung canxi thay thuốc | … thì xem mục 39 phần 1 (đo mật độ xương) và … |
| Mục 10 (dòng 5021) | [X] xem mục 39 phần 1 | Phần 1, mục 39: Phụ nữ từ 65 tuổi trở lên hãy đi đo mật độ xương bằng máy DXA (tia X năng lượng kép) một lần; sau mãn kinh mà có yếu tố nguy cơ loãng xương thì không phải chờ đến 65 tuổi | … Xương có chịu được cú ngã hay không thì … |
| Mục 10 (dòng 5021) | [X] mục 40 phần 1 | Phần 1, mục 40: Phát hiện loãng xương, hoặc chỉ ngã nhẹ đã gãy xương, thì nhờ bác sĩ kê thuốc chống loãng xương và kiên trì dùng, đừng lấy bổ sung canxi thay thuốc | … thì xem mục 39 phần 1 (đo mật độ xương) và … |
| Mục 10 (dòng 5021) | [X] xem mục 13 phần 1 | Phần 1, mục 13: Từ 60 tuổi trở lên thì tập thăng bằng và sức mạnh chân, cải tạo phòng tắm và cầu thang trong nhà | … Luyện thăng bằng hằng ngày thì … |
| Mục 16 (dòng 5281) | [X] xem mục 25 của phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …nóng Ngày Mai 096 306 1414 theo khung giờ), … |
| Mục 11 (dòng 5470) | [X] xem mục 10 của phần 1 | Phần 1, mục 10: Cho trẻ dưới 10 tuổi ngồi ghế an toàn khi đi xe, đừng bế trên tay | … Vì sao đi xe phải dùng ghế an toàn thì bạn … |
| Mục 17 (dòng 5524) | [X] xem mục 12 phần 1 | Phần 1, mục 12: Trẻ ở gần nước thì không rời mắt, chèo thuyền và bơi ở sông hồ phải mặc áo phao | … bé chết đuối trong bồn tắm chưa đủ 1 tuổi, … |
| Mục 12 (dòng 5767) | [X] xem mục 2 phần 1 | Phần 1, mục 2: Đi xe máy, xe đạp điện thì đội mũ bảo hiểm và cài chặt quai | … Đội mũ khi đi xe máy, xe đạp điện thì … |
| Mục 25 (dòng 6022) | [X] xem phần 1, mục 25 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …Mai 096 306 1414 theo khung giờ hoạt động), … |
| Mục 18 (dòng 6604) | [X] xem mục 20 phần 1 | Phần 1, mục 20: Người có bệnh tim mạch và người cao tuổi tiêm vaccine cúm mỗi năm | …h tính chuyện người lớn tự tiêm vaccine cúm … |
| Phần 29 (dòng 6734) | [X] xem phần 1 mục 25 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ tự tử thì gọi 115 hoặc 113 trước, … |
| Phần 29 (dòng 6734) | [X] xem phần 1 mục 32 | Phần 1, mục 32: Ý nghĩ tự tử vừa nảy ra thì nói ngay với một người bên cạnh, đừng ở một mình trong mấy chục phút đó | … Ý nghĩ đó kéo dài trong khoảng bao lâu thì … |
| Phần 29 (dòng 6734) | [X] xem phần 1 mục 33 | Phần 1, mục 33: Đừng lấy «cứu được rồi» làm chỗ dựa: uống thuốc trừ sâu, hít khí than thì cấp cứu giữ được mạng, có thể không giữ được phổi và não | … Di chứng sau khi được cứu về thì … |
| Mục 4 (dòng 6770) | [X] xem phần 1, mục 25 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …ách xử lý khi chính bạn có ý nghĩ tự tử thì … |
| Mục 13 (dòng 6851) | [X] xem phần 1, mục 25 và 32 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … Khi ý nghĩ đó xuất hiện thì làm thế nào … |
| Mục 13 (dòng 6851) | [X] xem phần 1, mục 25 và 32 | Phần 1, mục 32: Ý nghĩ tự tử vừa nảy ra thì nói ngay với một người bên cạnh, đừng ở một mình trong mấy chục phút đó | … Khi ý nghĩ đó xuất hiện thì làm thế nào … |
| Mục 13 (dòng 6851) | [X] xem phần 1, mục 33 | Phần 1, mục 33: Đừng lấy «cứu được rồi» làm chỗ dựa: uống thuốc trừ sâu, hít khí than thì cấp cứu giữ được mạng, có thể không giữ được phổi và não | … di chứng sau khi được cứu về … |
| Mục 8 (dòng 6955) | [X] xem mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … Cách xử lý khi con có ý nghĩ tự tử … |
| Mục 11 (dòng 6982) | [X] mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | … trị y tế trước, xem thêm mục 8 phần này và … |
| Mục 15 (dòng 7018) | [X] xem mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …ọi ngay 115, 113 hoặc đưa đến khoa cấp cứu, … |
| Mục 20 (dòng 7063) | [X] xem phần 1, mục 2 | Phần 1, mục 2: Đi xe máy, xe đạp điện thì đội mũ bảo hiểm và cài chặt quai | … đội mũ bảo hiểm và cài quai đúng quy cách, … |
| Mục 2 (dòng 7408) | [X] xem mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …à đừng tích trữ thuốc ngủ và thuốc trừ sâu, … |
| Mục 12 (dòng 7702) | [X] xem phần 1, mục 9 | Phần 1, mục 9: Lái xe không vượt tốc độ, không uống rượu rồi lái, không nhìn điện thoại, buồn ngủ thì dừng xe nghỉ | … Các rủi ro khác khi lái xe mà buồn ngủ thì … |
| Danh mục đồ dùng khẩn cấp gia đình: mua  (dòng 7930) | [X] mục 26 của phần 1 | Phần 1, mục 26: Chuẩn bị đủ bình chữa cháy, chăn chữa cháy, mặt nạ thở và túi sơ cứu, mỗi năm kiểm tra một lần | …Bài này tương ứng … |
| Danh mục đồ dùng khẩn cấp gia đình: mua  (dòng 7930) | [X] xem mục 3 phần 1 | Phần 1, mục 3: Lắp máy báo khói; nhà nào mùa đông đốt than hoặc dùng gas sưởi trong nhà thì lắp thêm máy báo khí CO | …í carbon monoxide chọn thế nào, lắp ra sao, … |
| Danh mục đồ dùng khẩn cấp gia đình: mua  (dòng 7930) | [X] xem mục 4 phần 1 | Phần 1, mục 4: Ống dẫn gas và bếp gas đến hạn thì thay, không tự sửa đường ống hay van gas, ai tự ý đến nhà ép thay thiết bị thì cứ từ chối | … Ống mềm dẫn gas và bếp gas … |
| II. Bộ ba món chữa cháy (dòng 7980) | [X] xem mục 3 phần 1 | Phần 1, mục 3: Lắp máy báo khói; nhà nào mùa đông đốt than hoặc dùng gas sưởi trong nhà thì lắp thêm máy báo khí CO | … Máy báo khói … |
| V. Mỗi năm kiểm tra một lần, mười phút (dòng 8004) | [X] xem mục 3 phần 1 | Phần 1, mục 3: Lắp máy báo khói; nhà nào mùa đông đốt than hoặc dùng gas sưởi trong nhà thì lắp thêm máy báo khí CO | … Mỗi năm thay pin một lần, … |
| Sau khi dừng lại, những khoản chi phí có (dòng 8067) | [X] xem mục 25 phần 1 | Phần 1, mục 25: Khi trầm cảm hoặc có ý nghĩ tự tử thì gọi 115/113 hoặc đến khoa cấp cứu, trong nhà không tích trữ thuốc ngủ và thuốc trừ sâu | …ng Ngày Mai (096 306 1414, theo khung giờ), … |
| IV. Trước khi xuất viện (dòng 8464) | [X] mục 10 phần 1 | Phần 1, mục 10: Cho trẻ dưới 10 tuổi ngồi ghế an toàn khi đi xe, đừng bế trên tay | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8484) | [X] mục 11 phần 1 | Phần 1, mục 11: Nhà có trẻ nhỏ thì lắp chốt chặn hoặc lan can cho cửa sổ và ban công, lưới chống muỗi không tính là bảo vệ | … Xem … |
| Tuần được chẩn đoán (dòng 8505) | [X] mục 7 phần 1 | Phần 1, mục 7: Đo huyết áp, cao thì uống thuốc hạ xuống mức đạt chuẩn | … Xem … |
| Khi bệnh đã ổn định (dòng 8540) | [X] mục 20 phần 1 | Phần 1, mục 20: Người có bệnh tim mạch và người cao tuổi tiêm vaccine cúm mỗi năm | … Xem … |

## Phần 2

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 8 (dòng 279) | [X] xem mục 45 phần 2 | Phần 2, mục 45: Phát hiện tiền tiểu đường (đường huyết cao nhưng chưa tới mức tiểu đường) thì dựa vào ăn ít, giảm cân, vận động nhiều để đẩy lùi bệnh; nửa năm kiểm tra lại đường huyết một lần | … đổi sau khi phát hiện và bao lâu tái khám, … |
| Mục 29 (dòng 468) | [X] xem mục 1 phần 2 | Phần 2, mục 1: Bỏ thuốc lá, càng sớm càng tốt | … Bỏ thuốc lá … |
| Mục 29 (dòng 468) | [X] xem mục 32 phần 2 | Phần 2, mục 32: Giữ BMI trong khoảng 20–25, thừa cân thì giảm | … Giảm cân … |
| Mục 40 (dòng 567) | [X] xem mục 43 của phần 2 | Phần 2, mục 43: Quanh tuổi mãn kinh mà bốc hỏa, đổ mồ hôi ban đêm ảnh hưởng đến sinh hoạt thì đi khám phụ khoa để đánh giá liệu pháp hormone; đừng gắng chịu, đừng tự mua thuốc, càng đừng dùng nó để phòng bệnh tim | …g hormone để chữa bốc hỏa và đổ mồ hôi đêm, … |
| Mục 44 (dòng 603) | [X] xem phần 2, mục 26 | Phần 2, mục 26: Mỗi ngày uống ba đến bốn tách cà phê, tổng lượng caffeine không quá 400 mg, không thêm đường, không thêm kem phủ | …g nhĩ không nhất thiết phải cắt hẳn cà phê, … |
| Mục 45 (dòng 612) | [X] xem phần 2, mục 19 | Phần 2, mục 19: Uống ít rượu hoặc không uống | … chuyện uống rượu … |
| Mục 47 (dòng 630) | [X] xem mục 30 phần 2 | Phần 2, mục 30: Đồ nóng để nguội bớt rồi hãy uống, không uống trà, canh và cà phê còn đang bốc khói | … Người thích uống trà nóng … |
| Mục 2 (dòng 691) | [C] mục 1 của phần này | Phần 2, mục 1: Bỏ thuốc lá, càng sớm càng tốt | … Tự bỏ thuốc lá thì xem … |
| Mục 5 (dòng 718) | [C] mục 3 của phần này | Phần 2, mục 3: Cai thuốc đừng chỉ nhịn, trước hết đi lấy thuốc: uống varenicline tỷ lệ thành công tăng hơn gấp đôi | … Thuốc cần dùng kèm thì xem … |
| Mục 6 (dòng 727) | [C] mục 3 của phần này | Phần 2, mục 3: Cai thuốc đừng chỉ nhịn, trước hết đi lấy thuốc: uống varenicline tỷ lệ thành công tăng hơn gấp đôi | … Về thứ tự thì nên thử … |
| Mục 13 (dòng 790) | [C] mục 38 phần này | Phần 2, mục 38: Thức khuya thì đêm hôm sau ngủ bù ngay, đừng dồn đến cuối tuần | … Cách ngủ bù sau khi thức khuya xem … |
| Mục 19 (dòng 844) | [C] mục 21 phần này | Phần 2, mục 21: Muốn uống ít rượu hơn, trước hết đếm xem một tuần đã uống bao nhiêu, rồi nói chuyện với bác sĩ vài phút | … Muốn uống ít đi thì làm thế nào, xem … |
| Mục 19 (dòng 844) | [C] mục 20 phần này | Phần 2, mục 20: Người ngày nào cũng uống rượu, vừa dừng là run tay hồi hộp, đừng tự cai một mình | … xem … |
| Mục 20 (dòng 853) | [C] mục 19 phần này | Phần 2, mục 19: Uống ít rượu hoặc không uống | … tuần uống bao nhiêu thì tính là nhiều, xem … |
| Mục 20 (dòng 853) | [C] mục 21 phần này | Phần 2, mục 21: Muốn uống ít rượu hơn, trước hết đếm xem một tuần đã uống bao nhiêu, rồi nói chuyện với bác sĩ vài phút | … muốn uống ít đi thì làm thế nào, xem … |
| Mục 21 (dòng 862) | [C] mục 20 của phần này | Phần 2, mục 20: Người ngày nào cũng uống rượu, vừa dừng là run tay hồi hộp, đừng tự cai một mình | … Người đã có triệu chứng cai thì xem … |
| Mục 25 (dòng 898) | [C] mục 30 của phần này | Phần 2, mục 30: Đồ nóng để nguội bớt rồi hãy uống, không uống trà, canh và cà phê còn đang bốc khói | …khi còn quá nóng, nhiệt độ đồ uống nóng xem … |
| Mục 37 (dòng 1006) | [C] mục 13 của phần này | Phần 2, mục 13: Mỗi đêm ngủ khoảng 7 giờ, giờ giấc cố định | … Ngủ đêm bao lâu xem … |
| Mục 38 (dòng 1015) | [C] mục 13 của phần này | Phần 2, mục 13: Mỗi đêm ngủ khoảng 7 giờ, giờ giấc cố định | … xem … |
| Mục 39 (dòng 1024) | [C] mục 1 của phần này | Phần 2, mục 1: Bỏ thuốc lá, càng sớm càng tốt | … bỏ thuốc lá xem … |
| Mục 39 (dòng 1024) | [C] mục 12 của phần này | Phần 2, mục 12: Kiểm tra mỡ máu định kỳ sau khi trưởng thành: trước 40 tuổi mỗi 2 đến 5 năm, từ 40 tuổi mỗi năm; có tăng huyết áp, mỡ máu cao thì uống thuốc theo chỉ định bác sĩ, đừng tự ngừng | … càng sớm càng tốt), huyết áp và mỡ máu xem … |
| Mục 39 (dòng 1024) | [C] mục 38 của phần này | Phần 2, mục 38: Thức khuya thì đêm hôm sau ngủ bù ngay, đừng dồn đến cuối tuần | …hỉ định), còn ngủ bù sau ca đêm thế nào xem … |
| Mục 40 (dòng 1033) | [C] mục 46 của phần này | Phần 2, mục 46: Lạc, ngô, các loại hạt và gạo, bột mì trong nhà bị mốc thì vứt cả gói, đừng nhặt bỏ chỗ mốc rồi ăn phần còn lại; nhai thấy hạt đắng thì nhổ ra ngay | …trong nhà bạn bị mốc thì xử lý thế nào, xem … |
| Mục 42 (dòng 1051) | [C] mục 29 của phần này | Phần 2, mục 29: Nấu ăn và sưởi ấm không đốt than, củi, đổi sang điện hoặc gas | … Việc nấu ăn không đốt than, củi thì xem … |
| Mục 44 (dòng 1069) | [C] mục 11 của phần này | Phần 2, mục 11: Mỗi ngày đi bộ đến 7.000–8.000 bước, hoặc mỗi tuần cộng dồn đi bộ nhanh 150–300 phút | … đủ hay không thì xem … |
| Mục 45 (dòng 1078) | [C] mục 7 của phần này | Phần 2, mục 7: Bỏ đồ uống có đường, đổi sang loại không đường cũng không giải quyết được | … Trước hết bỏ đồ uống có đường, xem … |
| Mục 45 (dòng 1078) | [C] mục 11 của phần này | Phần 2, mục 11: Mỗi ngày đi bộ đến 7.000–8.000 bước, hoặc mỗi tuần cộng dồn đi bộ nhanh 150–300 phút | … Lượng vận động đủ hay chưa thì đối chiếu … |
| Mục 45 (dòng 1078) | [C] mục 32 của phần này | Phần 2, mục 32: Giữ BMI trong khoảng 20–25, thừa cân thì giảm | … Giảm cân đến đâu thì đối chiếu … |
| Mục 46 (dòng 1087) | [C] mục 40 của phần này | Phần 2, mục 40: Mua dầu ăn đóng chai có nhãn mác, công bố sản phẩm rõ ràng, đừng mua dầu lạc ép rời không kiểm định | … Chuyện mua dầu ăn xem … |
| Mục 46 (dòng 1087) | [C] mục 22 của phần này | Phần 2, mục 22: Mỗi ngày ăn một nắm nhỏ hạt | … Các loại hạt không mốc vẫn đáng ăn, xem … |
| Mục 47 (dòng 1096) | [C] mục 46 của phần này | Phần 2, mục 46: Lạc, ngô, các loại hạt và gạo, bột mì trong nhà bị mốc thì vứt cả gói, đừng nhặt bỏ chỗ mốc rồi ăn phần còn lại; nhai thấy hạt đắng thì nhổ ra ngay | …p là vừa theo phán đoán, cùng cách định như … |
| Mục 2 (dòng 1137) | [X] xem mục 38 của phần 2 | Phần 2, mục 38: Thức khuya thì đêm hôm sau ngủ bù ngay, đừng dồn đến cuối tuần | … Thỉnh thoảng thức khuya rồi bù thế nào, … |
| Mục 3 (dòng 1146) | [X] xem mục 13 của phần 2 | Phần 2, mục 13: Mỗi đêm ngủ khoảng 7 giờ, giờ giấc cố định | …hế nào đến nguy cơ tử vong được tính riêng, … |
| Mục 4 (dòng 1155) | [X] xem mục 26 của phần 2 | Phần 2, mục 26: Mỗi ngày uống ba đến bốn tách cà phê, tổng lượng caffeine không quá 400 mg, không thêm đường, không thêm kem phủ | …uống hết mức trần của cả ngày, mức trần thì … |
| Mục 11 (dòng 1218) | [X] xem phần 2, mục 37 | Phần 2, mục 37: Giữ giấc ngủ trưa trong nửa tiếng, đừng quá một tiếng; nếu ngày nào cũng phải ngủ một hai tiếng mới chịu được thì đi tìm nguyên nhân | … tử vong và nguy cơ bệnh mạch vành cao hơn, … |
| Mục 27 (dòng 1362) | [X] xem phần 2, mục 37 | Phần 2, mục 37: Giữ giấc ngủ trưa trong nửa tiếng, đừng quá một tiếng; nếu ngày nào cũng phải ngủ một hai tiếng mới chịu được thì đi tìm nguyên nhân | … Người ban ngày phải ngủ một giấc dài, … |
| Mục 11 (dòng 1470) | [X] xem phần 2, mục 3 | Phần 2, mục 3: Cai thuốc đừng chỉ nhịn, trước hết đi lấy thuốc: uống varenicline tỷ lệ thành công tăng hơn gấp đôi | … Riêng việc cai thuốc thì cai thế nào, … |
| Mục 26 (dòng 2274) | [X] xem phần 2, mục 27 | Phần 2, mục 27: Mỗi ngày ăn đủ 5 phần (khoảng 400 g) rau quả | …ực sự có chứng cứ là ăn gì và ăn bao nhiêu, … |
| Mục 26 (dòng 2274) | [X] phần 2, mục 28 | Phần 2, mục 28: Ăn ít thực phẩm siêu chế biến (khoai tây chiên lát, mì ăn liền, bánh ngọt, đồ ăn nhanh) | … 2, mục 27 (mỗi ngày ăn đủ 5 phần rau quả), … |
| Mục 26 (dòng 2274) | [X] phần 2, mục 32 | Phần 2, mục 32: Giữ BMI trong khoảng 20–25, thừa cân thì giảm | …, mục 28 (ăn ít thực phẩm siêu chế biến) và … |
| Mục 29 (dòng 2301) | [X] xem phần 2, mục 16 | Phần 2, mục 16: Mỗi tuần tập sức mạnh 30–60 phút | … Cách tập … |
| Mục 29 (dòng 2301) | [X] phần 2, mục 11 | Phần 2, mục 11: Mỗi ngày đi bộ đến 7.000–8.000 bước, hoặc mỗi tuần cộng dồn đi bộ nhanh 150–300 phút | …ục 16 (mỗi tuần tập sức mạnh 30–60 phút) và … |
| Mục 33 (dòng 2337) | [X] xem phần 2, mục 16 | Phần 2, mục 16: Mỗi tuần tập sức mạnh 30–60 phút | … Tập gì thì … |
| Mục 33 (dòng 2337) | [X] xem phần 2, mục 32 | Phần 2, mục 32: Giữ BMI trong khoảng 20–25, thừa cân thì giảm | …phần 2, mục 16 (tập sức mạnh), giảm cân thì … |
| Mục 35 (dòng 2355) | [X] phần 2, mục 12 | Phần 2, mục 12: Kiểm tra mỡ máu định kỳ sau khi trưởng thành: trước 40 tuổi mỗi 2 đến 5 năm, từ 40 tuổi mỗi năm; có tăng huyết áp, mỡ máu cao thì uống thuốc theo chỉ định bác sĩ, đừng tự ngừng | … Xem phần 1, mục 7 (đo huyết áp) và … |
| Mục 41 (dòng 4427) | [X] xem mục 1 của phần 2 | Phần 2, mục 1: Bỏ thuốc lá, càng sớm càng tốt | … Xương chưa liền thì đừng hút thuốc, … |
| Mục 9 (dòng 4877) | [X] xem mục 7 và 19 phần 2 | Phần 2, mục 7: Bỏ đồ uống có đường, đổi sang loại không đường cũng không giải quyết được | … Đồ uống có đường và rượu … |
| Mục 9 (dòng 4877) | [X] xem mục 7 và 19 phần 2 | Phần 2, mục 19: Uống ít rượu hoặc không uống | … Đồ uống có đường và rượu … |
| Mục 10 (dòng 4886) | [X] xem mục 18 phần 2 | Phần 2, mục 18: Ăn ít thịt chế biến (giăm bông, thịt xông khói, xúc xích, thịt hộp) | …tỷ lệ tử vong của thịt chế biến và rượu thì … |
| Mục 10 (dòng 4886) | [X] mục 19 phần 2 | Phần 2, mục 19: Uống ít rượu hoặc không uống | … xem mục 18 phần 2 (ăn ít thịt chế biến) và … |
| Mục 11 (dòng 4895) | [X] xem mục 19 phần 2 | Phần 2, mục 19: Uống ít rượu hoặc không uống | … Uống rượu hại gan, … |
| Mục 12 (dòng 4904) | [X] xem mục 3 phần 2 | Phần 2, mục 3: Cai thuốc đừng chỉ nhịn, trước hết đi lấy thuốc: uống varenicline tỷ lệ thành công tăng hơn gấp đôi | … Người còn hút thuốc thì cai thuốc trước, … |
| Mục 14 (dòng 4922) | [X] xem mục 11 phần 2 | Phần 2, mục 11: Mỗi ngày đi bộ đến 7.000–8.000 bước, hoặc mỗi tuần cộng dồn đi bộ nhanh 150–300 phút | … Cách tính lượng đi bộ … |
| Mục 14 (dòng 4922) | [X] xem mục 16 phần 2 | Phần 2, mục 16: Mỗi tuần tập sức mạnh 30–60 phút | … Tập sức mạnh … |
| Mục 10 (dòng 5021) | [X] xem mục 44 phần 2 | Phần 2, mục 44: Nếu vốn đã muốn nuôi chó thì tính việc dắt chó đi dạo mỗi ngày vào lượng đi bộ, đừng nuôi chó chỉ để sống lâu | …đi dạo có tính là tập thể dục hay không thì … |
| Mục 11 (dòng 5758) | [X] xem mục 36 phần 2 | Phần 2, mục 36: Có điều kiện thì ngâm bồn tắm, đừng chỉ tắm vòi sen | … những lưu ý về nhiệt độ nước và thời gian, … |
| Mục 1 (dòng 6642) | [X] xem mục 32 của phần 2 | Phần 2, mục 32: Giữ BMI trong khoảng 20–25, thừa cân thì giảm | … Quan hệ giữa BMI và tỷ lệ tử vong thì … |
| Cơ thể nhận biết thời gian thế nào, và v (dòng 8174) | [X] mục 39 phần 2 | Phần 2, mục 39: Làm ca đêm càng lâu nguy cơ tim mạch càng cao, chuyển được ca thì chuyển sớm | …Đây là bản dài của … |
| VIII. Có thể dịch chuyển đồng hồ sinh họ (dòng 8282) | [X] mục 39 phần 2 | Phần 2, mục 39: Làm ca đêm càng lâu nguy cơ tim mạch càng cao, chuyển được ca thì chuyển sớm | … Nguồn xem ở phần Nguồn của … |
| IX. Bài này không nói những gì (dòng 8312) | [X] ở mục 39 phần 2 | Phần 2, mục 39: Làm ca đêm càng lâu nguy cơ tim mạch càng cao, chuyển được ca thì chuyển sớm | …ên bao nhiêu, tính theo số năm thế nào, thì … |
| IX. Bài này không nói những gì (dòng 8314) | [X] ở mục 38 phần 2 | Phần 2, mục 38: Thức khuya thì đêm hôm sau ngủ bù ngay, đừng dồn đến cuối tuần | …Thức khuya rồi bù giấc bằng cách nào, … |
| IX. Bài này không nói những gì (dòng 8316) | [X] ở mục 13 phần 2 | Phần 2, mục 13: Mỗi đêm ngủ khoảng 7 giờ, giờ giấc cố định | …đêm ngủ bao lâu, giờ giấc có đều hay không, … |
| Trước khi quyết định: sổ sức khỏe (dòng 8332) | [X] mục 39 phần 2 | Phần 2, mục 39: Làm ca đêm càng lâu nguy cơ tim mạch càng cao, chuyển được ca thì chuyển sớm | … Xem … |
| I. Khi chuẩn bị mang thai (dòng 8431) | [X] mục 2 phần 2 | Phần 2, mục 2: Đừng hút thuốc trong nhà và trong xe, cũng đừng để khách hút trong nhà | … Xem … |
| Tuần được chẩn đoán (dòng 8504) | [X] mục 12 phần 2 | Phần 2, mục 12: Kiểm tra mỡ máu định kỳ sau khi trưởng thành: trước 40 tuổi mỗi 2 đến 5 năm, từ 40 tuổi mỗi năm; có tăng huyết áp, mỡ máu cao thì uống thuốc theo chỉ định bác sĩ, đừng tự ngừng | … Xem … |
| Tuần được chẩn đoán (dòng 8511) | [X] mục 4 phần 2 | Phần 2, mục 4: Đặt một ngày cai thuốc, đến ngày đó dừng hẳn một lần, đừng giảm dần trước | … Xem … |
| Tuần được chẩn đoán (dòng 8512) | [X] mục 3 phần 2 | Phần 2, mục 3: Cai thuốc đừng chỉ nhịn, trước hết đi lấy thuốc: uống varenicline tỷ lệ thành công tăng hơn gấp đôi | … Xem … |
| Ba tháng đầu (dòng 8521) | [X] mục 9 phần 2 | Phần 2, mục 9: Đổi muối ăn trong nhà sang muối ít natri (muối kali) | … Xem … |
| Ba tháng đầu (dòng 8522) | [X] mục 11 phần 2 | Phần 2, mục 11: Mỗi ngày đi bộ đến 7.000–8.000 bước, hoặc mỗi tuần cộng dồn đi bộ nhanh 150–300 phút | … Xem … |
| Ba tháng đầu (dòng 8523) | [X] mục 19 phần 2 | Phần 2, mục 19: Uống ít rượu hoặc không uống | … Xem … |
| Ba tháng đầu (dòng 8524) | [X] mục 20 phần 2 | Phần 2, mục 20: Người ngày nào cũng uống rượu, vừa dừng là run tay hồi hộp, đừng tự cai một mình | … Xem … |

## Phần 3

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 9 (dòng 288) | [X] xem mục 27 phần 3 | Phần 3, mục 27: Ngáy rất to, có người thấy bạn ngừng thở trong lúc ngủ, ban ngày buồn ngủ đến mức lái xe cũng muốn ngủ gật thì đến bệnh viện làm xét nghiệm theo dõi giấc ngủ để tìm chứng ngưng thở khi ngủ; mức trung bình đến nặng thì ban đêm đeo máy thở | … lúc nào lái xe cũng buồn ngủ, ngáy rất to, … |
| Mục 32 (dòng 495) | [X] xem mục 18 phần 3 | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | …g việc nên làm trước khi tâm trạng đi xuống … |
| Mục 13 (dòng 790) | [X] xem mục 26 phần 3 | Phần 3, mục 26: Mất ngủ kéo dài (một tuần ba đêm trở lên, kéo dài từ ba tháng trở lên) thì làm liệu pháp nhận thức – hành vi cho mất ngủ trước, đừng vừa vào đã uống thuốc ngủ lâu dài | … Mất ngủ lâu dài thì điều trị thế nào, … |
| Mục 26 (dòng 907) | [X] mục 4 phần 3 | Phần 3, mục 4: Sau hai giờ chiều thì không đụng đến caffeine | … Xem … |
| Mục 37 (dòng 1006) | [X] xem mục 11 phần 3 | Phần 3, mục 11: Chiều mà buồn ngủ thì chợp mắt 10 phút, đừng ngủ nửa tiếng | … Cách chợp mắt ngắn để tỉnh táo … |
| Mục 37 (dòng 1006) | [X] xem mục 27 phần 3 | Phần 3, mục 27: Ngáy rất to, có người thấy bạn ngừng thở trong lúc ngủ, ban ngày buồn ngủ đến mức lái xe cũng muốn ngủ gật thì đến bệnh viện làm xét nghiệm theo dõi giấc ngủ để tìm chứng ngưng thở khi ngủ; mức trung bình đến nặng thì ban đêm đeo máy thở | …ngưng thở khi ngủ khám và điều trị thế nào, … |
| Mục 38 (dòng 1015) | [X] xem mục 2 phần 3 | Phần 3, mục 2: Cố định giờ thức dậy, cuối tuần cũng vậy | … Mục «cuối tuần cũng dậy đúng giờ» … |
| Mục 9 (dòng 1200) | [C] mục 3 của phần này | Phần 3, mục 3: Mỗi đêm ngủ đủ 7 đến 8 tiếng, đừng coi 6 tiếng là đủ | … Cái giá của chính việc thức khuya thì xem … |
| Mục 20 (dòng 1299) | [C] mục 18 của phần này | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | … tâm trạng xuống thấp thì làm gì trước, xem … |
| Mục 23 (dòng 1326) | [C] mục 17 của phần này | Phần 3, mục 17: Lúc tức giận thì rời khỏi chỗ đó trước, coi đối phương như thời tiết chứ không phải kẻ thù | …em phần 22, mục 8 (thở dài theo chu kỳ), và … |
| Mục 26 (dòng 1353) | [C] mục 2 của phần này | Phần 3, mục 2: Cố định giờ thức dậy, cuối tuần cũng vậy | … đó trước hết cần cố định giờ thức dậy, xem … |
| Mục 26 (dòng 1353) | [C] mục 27 của phần này | Phần 3, mục 27: Ngáy rất to, có người thấy bạn ngừng thở trong lúc ngủ, ban ngày buồn ngủ đến mức lái xe cũng muốn ngủ gật thì đến bệnh viện làm xét nghiệm theo dõi giấc ngủ để tìm chứng ngưng thở khi ngủ; mức trung bình đến nặng thì ban đêm đeo máy thở | … Cách kiểm tra xem … |
| Mục 26 (dòng 1353) | [C] mục 18 của phần này | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | … Tâm trạng suy sụp mà lại ngủ kém thì xem … |
| Mục 27 (dòng 1362) | [C] mục 26 của phần này | Phần 3, mục 26: Mất ngủ kéo dài (một tuần ba đêm trở lên, kéo dài từ ba tháng trở lên) thì làm liệu pháp nhận thức – hành vi cho mất ngủ trước, đừng vừa vào đã uống thuốc ngủ lâu dài | … Mất ngủ kéo dài thì xem … |
| Mục 10 (dòng 1461) | [X] xem phần 3, mục 1 | Phần 3, mục 1: Tắt thông báo không cần thiết, lúc làm việc để điện thoại ra ngoài tầm mắt | …goài tầm nhìn thì đã có người đo trực tiếp, … |
| Mục 13 (dòng 1488) | [X] theo phần 3, mục 18 | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | …rạng sa sút hoặc lo âu rõ rệt thì làm trước … |
| Mục 15 (dòng 1506) | [X] xem phần 3, mục 20 | Phần 3, mục 20: Đừng coi «người khác sống thế nào» là bài phải đọc mỗi ngày: đặt giới hạn hoặc tắt hẳn những ứng dụng lướt dòng trạng thái của người cùng tuổi | …ại bao nhiêu và cảm xúc thay đổi bao nhiêu, … |
| Mục 24 (dòng 2256) | [X] xem phần 3, mục 20 | Phần 3, mục 20: Đừng coi «người khác sống thế nào» là bài phải đọc mỗi ngày: đặt giới hạn hoặc tắt hẳn những ứng dụng lướt dòng trạng thái của người cùng tuổi | … Trên mạng lúc nào cũng so lên trên … |
| Mục 27 (dòng 2283) | [X] xem phần 3, mục 9 | Phần 3, mục 9: Đến giờ thì ngủ, đừng thức khuya vì game, video ngắn, nội dung khiêu dâm | … Thức khuya … |
| Mục 34 (dòng 2346) | [X] xem phần 3, mục 26 | Phần 3, mục 26: Mất ngủ kéo dài (một tuần ba đêm trở lên, kéo dài từ ba tháng trở lên) thì làm liệu pháp nhận thức – hành vi cho mất ngủ trước, đừng vừa vào đã uống thuốc ngủ lâu dài | …hì làm liệu pháp nhận thức – hành vi trước, … |
| Mục 34 (dòng 2346) | [X] xem phần 3, mục 27 | Phần 3, mục 27: Ngáy rất to, có người thấy bạn ngừng thở trong lúc ngủ, ban ngày buồn ngủ đến mức lái xe cũng muốn ngủ gật thì đến bệnh viện làm xét nghiệm theo dõi giấc ngủ để tìm chứng ngưng thở khi ngủ; mức trung bình đến nặng thì ban đêm đeo máy thở | …nên kiểm tra chứng ngưng thở khi ngủ trước, … |
| Mục 14 (dòng 2738) | [X] xem mục 18 phần 3 | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | … Tinh thần xuống thấp thì làm gì trước, … |
| Mục 13 (dòng 5776) | [X] mục 18 phần 3 | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | … mục 7 (giảm căng thẳng bằng chánh niệm) và … |
| Mục 25 (dòng 6022) | [X] ở phần 3, mục 18 | Phần 3, mục 18: Khi tinh thần xuống thấp thì làm trước mấy việc đáng giá nhất: vận động, ra chỗ sáng, ngủ đúng giờ, tìm người nói chuyện, tìm hỗ trợ tâm lý hoặc gọi 115/113 khi nguy cấp | …éo dài từ hai tuần trở lên thì làm các bước … |
| Mục 3 (dòng 7621) | [X] xem phần 3, mục 25 | Phần 3, mục 25: Đau bụng kinh thì uống thuốc giảm đau như ibuprofen, đừng cố chịu; đau đến lỡ việc đi làm đi học, hoặc uống thuốc ba tháng vẫn không đỡ thì đi khám phụ khoa | … này thế nào, khi nào nên đi khám phụ khoa, … |
| II. Chiếc đồng hồ này lấy ánh sáng để ch (dòng 8192) | [X] mục 2 phần 3 | Phần 3, mục 2: Cố định giờ thức dậy, cuối tuần cũng vậy | …Đây cũng là lý do … |
| IX. Bài này không nói những gì (dòng 8318) | [X] ở mục 2 phần 3 | Phần 3, mục 2: Cố định giờ thức dậy, cuối tuần cũng vậy | … sáng đón ánh sáng và cố định giờ thức dậy, … |
| Trước khi quyết định: sổ sức khỏe (dòng 8333) | [X] mục 13 phần 3 | Phần 3, mục 13: Đừng một mực tăng giờ làm mỗi tuần: qua khoảng 49 tiếng, mỗi giờ làm thêm cho ra càng ít việc | … Xem … |
| Trước khi quyết định: sổ quan hệ con ngư (dòng 8343) | [X] mục 10 phần 3 | Phần 3, mục 10: Đêm khuya không quyết định việc lớn, không gửi tin nhắn quan trọng | … Xem … |

## Phần 4

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 20 (dòng 1299) | [X] xem phần 4, mục 15 và 16 | Phần 4, mục 15: Đặt giới hạn cứng cho video ngắn và việc lướt màn hình không mục đích | … Chuyện tổng thời gian màn hình thì … |
| Mục 20 (dòng 1299) | [X] xem phần 4, mục 15 và 16 | Phần 4, mục 16: Không xem truyền hình và tin tức cuộn liên tục, thông tin cần thì xem tập trung theo giờ cố định | … Chuyện tổng thời gian màn hình thì … |
| Mục 9 (dòng 1452) | [C] mục 1 của phần này | Phần 4, mục 1: Viết «định làm» thành «mấy giờ, ở đâu, gặp gì thì làm gì» | … Động tác cụ thể nằm ở … |
| Mục 12 (dòng 1479) | [C] mục 1 của phần này | Phần 4, mục 1: Viết «định làm» thành «mấy giờ, ở đâu, gặp gì thì làm gì» | … gắn động tác vào một bối cảnh cố định, xem … |
| Mục 13 (dòng 1488) | [C] mục 10 của phần này | Phần 4, mục 10: Để đồ cần dùng ngay tầm tay, đem thứ không muốn đụng ra xa, đừng trông vào việc nhịn tại chỗ | … Phần kiểm soát kích thích nằm ở … |
| Mục 24 (dòng 2256) | [X] xem phần 4, mục 18 | Phần 4, mục 18: Khi chọn chỗ ở, đặt thời gian đi làm lên trước, rút ngắn quãng đường một chiều | … Chỗ ở nên xếp theo tiêu chí nào … |
| Mục 25 (dòng 2265) | [X] xem phần 4, mục 10 | Phần 4, mục 10: Để đồ cần dùng ngay tầm tay, đem thứ không muốn đụng ra xa, đừng trông vào việc nhịn tại chỗ | …là đổi môi trường và đổi cách lập kế hoạch, … |
| Mục 25 (dòng 2265) | [X] phần 4, mục 1 | Phần 4, mục 1: Viết «định làm» thành «mấy giờ, ở đâu, gặp gì thì làm gì» | …, mục 10 (dời thứ không muốn đụng ra xa) và … |
| Trước khi quyết định: sổ thời gian (dòng 8347) | [X] mục 18 phần 4 | Phần 4, mục 18: Khi chọn chỗ ở, đặt thời gian đi làm lên trước, rút ngắn quãng đường một chiều | … Xem … |
| Trước khi quyết định: sổ thời gian (dòng 8348) | [X] mục 18 phần 4 | Phần 4, mục 18: Khi chọn chỗ ở, đặt thời gian đi làm lên trước, rút ngắn quãng đường một chiều | … Xem … |
| Trước khi quyết định: sổ thời gian (dòng 8349) | [X] mục 3 phần 4 | Phần 4, mục 3: Khi quyết định có tiếp tục hay không, chỉ nhìn khoản bỏ vào và khoản thu về phía trước, đừng nhìn đã bỏ vào bao nhiêu | … Xem … |
| Trước khi quyết định: sổ thời gian (dòng 8350) | [X] mục 2 phần 4 | Phần 4, mục 2: Viết sẵn điều kiện rút lui trước khi bắt tay | … Xem … |

## Phần 5

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 7 (dòng 1621) | [C] mục 49 của phần này | Phần 5, mục 49: Mua xe ở đại lý: không trả «phí dịch vụ tài chính» mập mờ; bảo hiểm vật chất, khoản vay và đăng ký biển số bạn có quyền tự chọn hoặc tự làm | … Phí dịch vụ khi vay mua xe xem … |
| Mục 8 (dòng 1630) | [C] mục 9 phần này | Phần 5, mục 9: Con dùng điện thoại nạp tiền, tặng quà: khoản chi lớn của trẻ chưa đủ 15 tuổi mà cha mẹ không đồng ý thì có thể yêu cầu hoàn lại | …sự theo độ tuổi của Bộ luật Dân sự 2015 xem … |
| Mục 9 (dòng 1639) | [C] mục 8 phần này | Phần 5, mục 8: Không tặng quà cho người phát trực tiếp, không nạp tiền vào game, không đặt mua theo cảm hứng | …ời lớn nạp tiền, tặng quà theo cảm hứng xem … |
| Mục 16 (dòng 1702) | [C] mục 7 của phần này | Phần 5, mục 7: Không dùng mức trả tối thiểu của thẻ tín dụng, không mở trả góp hay vay tiêu dùng để chi tiêu; nếu buộc phải vay thì đổi tiền lãi ra lãi suất năm rồi hãy so sánh | …à đòn bẩy trá hình, lãi suất hai thứ đó xem … |
| Mục 19 (dòng 1729) | [C] mục 17 của phần này | Phần 5, mục 17: Dùng quỹ chỉ số bao phủ rộng thay quỹ quản lý chủ động làm khoản nền dài hạn (phần tiền để yên lâu dài) | … Mua quỹ chỉ số bao phủ rộng (xem … |
| Mục 20 (dòng 1738) | [C] mục 17, 18 phần này | Phần 5, mục 17: Dùng quỹ chỉ số bao phủ rộng thay quỹ quản lý chủ động làm khoản nền dài hạn (phần tiền để yên lâu dài) | … Cách chọn sản phẩm đầu tư phí thấp xem … |
| Mục 20 (dòng 1738) | [C] mục 17, 18 phần này | Phần 5, mục 18: Cùng một loại quỹ thì ưu tiên chọn quỹ có phí thấp | … Cách chọn sản phẩm đầu tư phí thấp xem … |
| Mục 20 (dòng 1738) | [C] mục 2 phần này | Phần 5, mục 2: Mỗi năm chậm nhất cuối tháng 4 làm quyết toán thuế thu nhập cá nhân nếu thuộc diện phải nộp thêm hoặc có thuế nộp thừa cần hoàn; nhớ khai đủ người phụ thuộc | … thủ tục quyết toán thuế TNCN xem … |
| Mục 22 (dòng 1756) | [C] mục 21 của phần này | Phần 5, mục 21: Đi tập gym thì trả theo lần hoặc theo gói ngắn, trừ khi đã có từ một năm trở lên đi đều | … Vì vậy trước hết hãy làm theo … |
| Mục 27 (dòng 1798) | [C] mục 7 của phần này | Phần 5, mục 7: Không dùng mức trả tối thiểu của thẻ tín dụng, không mở trả góp hay vay tiêu dùng để chi tiêu; nếu buộc phải vay thì đổi tiền lãi ra lãi suất năm rồi hãy so sánh | …à của khoản trả tối thiểu thẻ tín dụng, xem … |
| Mục 39 (dòng 1906) | [C] mục 26 của phần này | Phần 5, mục 26: Mua đủ bảo hiểm trách nhiệm bên thứ ba: hạn mức của bảo hiểm bắt buộc thống nhất cả nước và không cao, phần vượt quá thì nhà bạn tự bỏ ra | … Người có xe xem … |
| Mục 39 (dòng 1906) | [C] mục 40 của phần này | Phần 5, mục 40: Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm nhân thọ định kỳ cho người kiếm tiền trước, đừng mua cho con trước | … Nhà có người sống nhờ thu nhập của bạn xem … |
| Mục 39 (dòng 1909) | [C] mục 27 của phần này | Phần 5, mục 27: Trước hết để ra quỹ dự phòng bằng 3 đến 6 tháng sinh hoạt phí, đặt ở nơi rút ra được bất cứ lúc nào | … Tổn thất nhỏ thì lấy gì để gánh, xem … |
| Mục 41 (dòng 1927) | [C] mục 25 của phần này | Phần 5, mục 25: Bảo hiểm thì ưu tiên mua loại không hoàn trả, coi «hoàn trả» và «chia lãi» là phần không bảo đảm | …h chưa hiểu rõ hoặc bị tư vấn sai, xem thêm … |
| Mục 42 (dòng 1936) | [C] mục 41 của phần này | Phần 5, mục 41: Ký bảo hiểm nhân thọ trên một năm mà hối hận thì hủy trong thời gian cân nhắc 21 ngày, phí gần như được trả lại đủ | …ồi thì hủy ngay trong 21 ngày cân nhắc theo … |
| Mục 42 (dòng 1936) | [C] mục 51 của phần này | Phần 5, mục 51: Sản phẩm đầu tư do nhân viên ngân hàng giới thiệu: tra trên App hoặc website của chính ngân hàng đó trước khi mua, tra không ra thì có thể là hàng nhân viên bán ngoài danh mục | …b chính thức của ngân hàng rồi hãy mua, xem … |
| Mục 42 (dòng 1936) | [C] mục 43 của phần này | Phần 5, mục 43: Muốn hủy bảo hiểm thì tự liên hệ công ty bảo hiểm, đừng qua dịch vụ «hủy hợp đồng lấy lại 100% tiền»; thấy bị dẫn dắt sai thì khiếu nại tới Bộ Tài chính | …khiếu nại khi thấy mình bị dẫn dắt sai, xem … |
| Mục 43 (dòng 1945) | [C] mục 41 của phần này | Phần 5, mục 41: Ký bảo hiểm nhân thọ trên một năm mà hối hận thì hủy trong thời gian cân nhắc 21 ngày, phí gần như được trả lại đủ | … Muốn tự hủy trong 21 ngày đầu, xem … |
| Mục 49 (dòng 1999) | [C] mục 7 của phần này | Phần 5, mục 7: Không dùng mức trả tối thiểu của thẻ tín dụng, không mở trả góp hay vay tiêu dùng để chi tiêu; nếu buộc phải vay thì đổi tiền lãi ra lãi suất năm rồi hãy so sánh | …i lãi suất thực tế của khoản vay mua xe xem … |
| Mục 51 (dòng 2017) | [C] mục 6 của phần này | Phần 5, mục 6: Thấy «lợi nhuận cao», «bảo đảm vốn», «chắc chắn lãi» thì bỏ đi ngay | … Lợi nhuận cao đến vô lý thì xem … |
| Mục 51 (dòng 2017) | [C] mục 42 của phần này | Phần 5, mục 42: Trước khi ký ở quầy ngân hàng, nhìn rõ trong tay mình là tiền gửi hay bảo hiểm | … trong tay là bảo hiểm hay tiền gửi thì xem … |
| Mục 22 (dòng 2238) | [X] xem phần 5, mục 33 và 34 | Phần 5, mục 33: Chuỗi hạt, ngọc, đồng hồ hiệu, đồ chơi sưu tầm: tính theo «tiền đã tiêu», không tính theo «tiền để dành» | … và vì sao coi nó là đầu tư thì không đáng, … |
| Mục 22 (dòng 2238) | [X] xem phần 5, mục 33 và 34 | Phần 5, mục 34: Ngọc và đá quý trang sức chỉ nhận chứng thư kiểm định từ trung tâm uy tín, và tự tra mã chứng thư trên trang chính thức của đơn vị cấp | … và vì sao coi nó là đầu tư thì không đáng, … |
| Mục 32 (dòng 2328) | [X] xem phần 5, mục 27 | Phần 5, mục 27: Trước hết để ra quỹ dự phòng bằng 3 đến 6 tháng sinh hoạt phí, đặt ở nơi rút ra được bất cứ lúc nào | … thứ dùng được là quỹ dự phòng và bảo hiểm, … |
| Mục 32 (dòng 2328) | [X] phần 5, mục 39 | Phần 5, mục 39: Chỉ mua bảo hiểm cho những tổn thất mình không gánh nổi, tổn thất gánh được thì để quỹ dự phòng lo | … hiểm, xem phần 5, mục 27 (quỹ dự phòng) và … |
| Mục 32 (dòng 2328) | [X] xem phần 5, mục 40 | Phần 5, mục 40: Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm nhân thọ định kỳ cho người kiếm tiền trước, đừng mua cho con trước | …Người nhà sống dựa vào thu nhập của bạn thì … |
| Mục 15 (dòng 2513) | [X] xem phần 5, mục 7 | Phần 5, mục 7: Không dùng mức trả tối thiểu của thẻ tín dụng, không mở trả góp hay vay tiêu dùng để chi tiêu; nếu buộc phải vay thì đổi tiền lãi ra lãi suất năm rồi hãy so sánh | …ay qua app quy đổi ra lãi suất năm thế nào, … |
| Mục 18 (dòng 2540) | [X] xem phần 5, mục 46 | Phần 5, mục 46: Người lao động tự do tham gia bảo hiểm xã hội tự nguyện: đóng đủ 15 năm để hưởng lương hưu hằng tháng, cân đối mức đóng phù hợp thu nhập | … Tự đóng BHXH tự nguyện … |
| Mục 20 (dòng 2558) | [X] xem phần 5, mục 39 | Phần 5, mục 39: Chỉ mua bảo hiểm cho những tổn thất mình không gánh nổi, tổn thất gánh được thì để quỹ dự phòng lo | …ổn thất nào đáng mua bảo hiểm để phòng ngừa … |
| Mục 23 (dòng 2585) | [X] xem phần 5, mục 7 | Phần 5, mục 7: Không dùng mức trả tối thiểu của thẻ tín dụng, không mở trả góp hay vay tiêu dùng để chi tiêu; nếu buộc phải vay thì đổi tiền lãi ra lãi suất năm rồi hãy so sánh | …sánh khoản vay hãy quy lãi ra lãi suất năm, … |
| Mục 23 (dòng 2585) | [X] xem phần 5, mục 43 | Phần 5, mục 43: Muốn hủy bảo hiểm thì tự liên hệ công ty bảo hiểm, đừng qua dịch vụ «hủy hợp đồng lấy lại 100% tiền»; thấy bị dẫn dắt sai thì khiếu nại tới Bộ Tài chính | … chiêu «đại lý hủy bảo hiểm» tương tự … |
| Mục 21 (dòng 3240) | [X] mục 26 phần 5 | Phần 5, mục 26: Mua đủ bảo hiểm trách nhiệm bên thứ ba: hạn mức của bảo hiểm bắt buộc thống nhất cả nước và không cao, phần vượt quá thì nhà bạn tự bỏ ra | … Xem thêm … |
| Mục 22 (dòng 3533) | [X] xem mục 8 phần 5 | Phần 5, mục 8: Không tặng quà cho người phát trực tiếp, không nạp tiền vào game, không đặt mua theo cảm hứng | … Tự mình bớt tặng quà livestream … |
| Mục 8 (dòng 3851) | [X] xem mục 31 phần 5 | Phần 5, mục 31: Mua phải thực phẩm không an toàn: giữ nguyên hiện trạng và hóa đơn làm chứng cứ để yêu cầu hoàn tiền, bồi thường thiệt hại thực tế | …về thực phẩm không an toàn tại Việt Nam thì … |
| Mục 26 (dòng 4013) | [X] xem mục 6 phần 5 | Phần 5, mục 6: Thấy «lợi nhuận cao», «bảo đảm vốn», «chắc chắn lãi» thì bỏ đi ngay | … Cách nhận diện bẫy «lãi cao, bảo toàn vốn» … |
| Mục 15 (dòng 4760) | [X] xem thêm phần 5, mục 28 | Phần 5, mục 28: Trước khi trả nợ trước hạn khoản vay mua nhà, hãy làm một bài so sánh, đừng làm theo cảm giác | …ó tiền nhàn rỗi và cân nhắc tự trả bớt gốc, … |
| Mục 5 (dòng 4976) | [X] xem phần 5, mục 50 | Phần 5, mục 50: Đi tour trọn gói bị hướng dẫn viên ép mua sắm hoặc đưa vào cửa hàng ngoài hợp đồng: giữ chứng cứ để khiếu nại cơ quan du lịch và bảo vệ người tiêu dùng | …eo đoàn giá rẻ bị đưa vào cửa hàng mua sắm, … |
| Mục 1 (dòng 5066) | [X] xem mục 2 phần 5 | Phần 5, mục 2: Mỗi năm chậm nhất cuối tháng 4 làm quyết toán thuế thu nhập cá nhân nếu thuộc diện phải nộp thêm hoặc có thuế nộp thừa cần hoàn; nhớ khai đủ người phụ thuộc | …nh từ tháng phát sinh nghĩa vụ nuôi dưỡng), … |
| Mục 13 (dòng 6413) | [X] xem mục 1 phần 5 | Phần 5, mục 1: Tắt hết những khoản gia hạn tự động không dùng đến, đến hạn thì tự gia hạn bằng tay | …người dùng thì tắt tự động gia hạn thế nào, … |
| Mục 14 (dòng 7009) | [X] xem mục 9 phần 5 | Phần 5, mục 9: Con dùng điện thoại nạp tiền, tặng quà: khoản chi lớn của trẻ chưa đủ 15 tuổi mà cha mẹ không đồng ý thì có thể yêu cầu hoàn lại | … Nạp tiền và hoàn tiền … |
| Mục 6 (dòng 7444) | [X] xem mục 29 phần 5 | Phần 5, mục 29: Mua hàng qua mạng thì tin quy tắc của sàn và điều luật, không tin người dẫn livestream và «đánh giá tốt» | …heo hướng bảo vệ quyền lợi người tiêu dùng, … |
| Mấy tháng sau đó (dòng 7773) | [X] mục 27 phần 5 | Phần 5, mục 27: Trước hết để ra quỹ dự phòng bằng 3 đến 6 tháng sinh hoạt phí, đặt ở nơi rút ra được bất cứ lúc nào | … Xem … |
| VI. Những thứ không cần mua (dòng 8016) | [X] xem mục 24 phần 5 | Phần 5, mục 24: Đừng tích trữ vì «giá bị gạch» và các đợt khuyến mãi lớn | …rốt cuộc phần lớn chỉ để đến hạn rồi bỏ đi, … |
| Trước khi quyết định: sổ tiền (dòng 8354) | [X] mục 27 phần 5 | Phần 5, mục 27: Trước hết để ra quỹ dự phòng bằng 3 đến 6 tháng sinh hoạt phí, đặt ở nơi rút ra được bất cứ lúc nào | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8401) | [X] mục 3 phần 5 | Phần 5, mục 3: Việt Nam không có quỹ dự trữ nhà ở bắt buộc; người đủ điều kiện có thể tiếp cận gói vay ưu đãi nhà ở xã hội qua Ngân hàng Chính sách xã hội | … Xem … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8415) | [X] mục 2 phần 5 | Phần 5, mục 2: Mỗi năm chậm nhất cuối tháng 4 làm quyết toán thuế thu nhập cá nhân nếu thuộc diện phải nộp thêm hoặc có thuế nộp thừa cần hoàn; nhớ khai đủ người phụ thuộc | … Xem … |
| I. Khi chuẩn bị mang thai (dòng 8432) | [X] mục 40 phần 5 | Phần 5, mục 40: Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm nhân thọ định kỳ cho người kiếm tiền trước, đừng mua cho con trước | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8487) | [X] mục 13 phần 5 | Phần 5, mục 13: Tham gia bảo hiểm y tế theo hộ gia đình để được giảm mức đóng từ người thứ hai trở đi; Việt Nam không có tài khoản tiền mặt BHYT dùng chung | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8488) | [X] mục 2 phần 5 | Phần 5, mục 2: Mỗi năm chậm nhất cuối tháng 4 làm quyết toán thuế thu nhập cá nhân nếu thuộc diện phải nộp thêm hoặc có thuế nộp thừa cần hoàn; nhớ khai đủ người phụ thuộc | … Xem … |
| Tuần được chẩn đoán (dòng 8506) | [X] mục 12 phần 5 | Phần 5, mục 12: Ưu tiên chọn thuốc generic đạt tương đương sinh học và thuốc trúng thầu đấu thầu tập trung | … Xem … |
| Ba tháng đầu (dòng 8519) | [X] mục 13 phần 5 | Phần 5, mục 13: Tham gia bảo hiểm y tế theo hộ gia đình để được giảm mức đóng từ người thứ hai trở đi; Việt Nam không có tài khoản tiền mặt BHYT dùng chung | … Xem … |
| Khi bệnh đã ổn định (dòng 8536) | [X] mục 12 phần 5 | Phần 5, mục 12: Ưu tiên chọn thuốc generic đạt tương đương sinh học và thuốc trúng thầu đấu thầu tập trung | … Xem … |

## Phần 6

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 47 (dòng 630) | [X] xem mục 7 phần 6 | Phần 6, mục 7: Đừng đi làm «PET-CT toàn thân» hay «gói xét nghiệm dấu ấn ung thư» khi cơ thể chưa có triệu chứng | … Gói dấu ấn ung thư … |
| Mục 12 (dòng 776) | [X] xem mục 18 phần 6 | Phần 6, mục 18: Đừng trông vào gói khám sức khỏe tổng quát để phòng bệnh, làm đúng mấy xét nghiệm sàng lọc có chứng cứ theo tuổi và giới | …một lần tại y tế cơ sở, trong đó có mỡ máu, … |
| Mục 16 (dòng 817) | [X] xem mục 33 phần 6 | Phần 6, mục 33: Đừng vì đầu gối của người trung niên và người già đau dần lên (thoái hóa khớp, rách sụn chêm do thoái hóa) mà đi nội soi làm sạch khớp hay cắt sụn chêm, trước hết cần giảm cân và tập cơ đùi | … … |
| Mục 32 (dòng 961) | [X] xem mục 26 phần 6 | Phần 6, mục 26: Đừng trông vào việc ăn sáng hay nhịn ăn 16:8 để kiểm soát cân nặng; giờ ăn thì chọn kiểu bạn duy trì được lâu dài | …8 đều không có lợi thêm, … |
| Mục 20 (dòng 1299) | [X] xem phần 6, mục 23 | Phần 6, mục 23: Đừng trông vào việc mua sắm để cải thiện tâm trạng hay cảm giác về vị thế | …ua sắm để lấy lại cảm giác về thân phận thì … |
| Mục 20 (dòng 1299) | [X] xem phần 6, mục 24 | Phần 6, mục 24: Đừng vì «nhích lên một bậc trong những người xung quanh» mà bỏ thêm tiền đổi nhà, đổi xe, đổi vòng quan hệ | … Tiêu thêm tiền để «nhích lên một nấc» thì … |
| Mục 26 (dòng 1353) | [X] xem phần 6, mục 34 | Phần 6, mục 34: Đừng trông vào melatonin để chữa chứng mất ngủ kéo dài, trung bình nó chỉ giúp vào giấc sớm hơn khoảng 7 phút, cần làm liệu pháp nhận thức – hành vi cho mất ngủ trước | …vào melatonin để chữa khỏi mất ngủ kéo dài, … |
| Mục 35 (dòng 1873) | [X] xem phần 6 mục 23 | Phần 6, mục 23: Đừng trông vào việc mua sắm để cải thiện tâm trạng hay cảm giác về vị thế | … vòng lặp mua sắm giải tỏa tâm trạng … |
| Mục 5 (dòng 2085) | [C] mục 33 của phần này | Phần 6, mục 33: Đừng vì đầu gối của người trung niên và người già đau dần lên (thoái hóa khớp, rách sụn chêm do thoái hóa) mà đi nội soi làm sạch khớp hay cắt sụn chêm, trước hết cần giảm cân và tập cơ đùi | … viêm khớp gối là giảm cân và luyện cơ, xem … |
| Mục 18 (dòng 2202) | [C] mục 7 của phần này | Phần 6, mục 7: Đừng đi làm «PET-CT toàn thân» hay «gói xét nghiệm dấu ấn ung thư» khi cơ thể chưa có triệu chứng | … dấu ấn ung thư và chụp hình toàn thân, xem … |
| Mục 18 (dòng 2202) | [C] mục 19 của phần này | Phần 6, mục 19: Đừng vì khám sức khỏe phát hiện acid uric cao nhưng chưa từng đau mà bắt đầu uống thuốc hạ acid uric | …ật nhưng chưa từng đau thì làm thế nào, xem … |
| Mục 22 (dòng 2238) | [C] mục 15 của phần này | Phần 6, mục 15: Đừng bỏ tiền xem bói, xem tarot, xem cung hoàng đạo để ra quyết định | … Chuyện bỏ tiền xem bói xem … |
| Mục 23 (dòng 2247) | [C] mục 24 của phần này | Phần 6, mục 24: Đừng vì «nhích lên một bậc trong những người xung quanh» mà bỏ thêm tiền đổi nhà, đổi xe, đổi vòng quan hệ | …h cộng thêm vì «hơn người khác một bậc» xem … |
| Mục 24 (dòng 2256) | [C] mục 23 phần này | Phần 6, mục 23: Đừng trông vào việc mua sắm để cải thiện tâm trạng hay cảm giác về vị thế | …c lợi ích được xếp «vừa» theo cách tính của … |
| Mục 24 (dòng 2256) | [C] mục 23 của phần này | Phần 6, mục 23: Đừng trông vào việc mua sắm để cải thiện tâm trạng hay cảm giác về vị thế | … Mua đồ để điều chỉnh cảm xúc xem … |
| Mục 26 (dòng 2274) | [C] mục 20 của phần này | Phần 6, mục 20: Đừng vì khám sức khỏe phát hiện sỏi túi mật nhưng chưa từng đau mà đi cắt túi mật dự phòng | … nhưng chưa bao giờ đau thì nên làm gì, xem … |
| Mục 30 (dòng 2310) | [C] mục 3 của phần này | Phần 6, mục 3: Đừng bổ sung vitamin D cho người không thiếu chỉ để sống lâu | … D mà bổ sung lâu dài thì không có lợi, xem … |
| Mục 30 (dòng 2310) | [C] mục 21 của phần này | Phần 6, mục 21: Đừng vì phòng sỏi thận mà kiêng hẳn canxi | …anxi trong ba bữa vẫn ăn đủ như thường, xem … |
| Mục 32 (dòng 2328) | [C] mục 23 phần này | Phần 6, mục 23: Đừng trông vào việc mua sắm để cải thiện tâm trạng hay cảm giác về vị thế | … Mức lợi ích xếp vừa, theo cách tính của … |
| Mục 32 (dòng 2328) | [C] mục 23 phần này | Phần 6, mục 23: Đừng trông vào việc mua sắm để cải thiện tâm trạng hay cảm giác về vị thế | … Ai tâm trạng xấu là đặt hàng thì xem … |
| Mục 33 (dòng 2337) | [C] mục 5 phần này | Phần 6, mục 5: Đừng mong glucosamine (đường amin) / chondroitin chữa viêm khớp gối | … Đừng trông vào uống glucosamine để đỡ, xem … |
| Mục 10 (dòng 3869) | [X] xem mục 10 của phần 6 | Phần 6, mục 10: Đừng bỏ nhiều tiền mua thực phẩm bảo vệ sức khỏe, cao thuốc hay đồ bổ để «điều dưỡng cơ thể» | …ện các lời quảng cáo thổi phồng thế nào thì … |
| Mục 6 (dòng 4112) | [X] xem phần 6, mục 16 | Phần 6, mục 16: Đừng mua kính lọc ánh sáng xanh để «bảo vệ thị lực», cũng đừng tin câu «dán mắt vào màn hình mấy tháng là mắt hỏng», nhưng mắt đau căng đỏ thì phải coi là cấp cứu | … Kính chống ánh sáng xanh có ích hay không, … |
| Mục 41 (dòng 4427) | [X] xem mục 30 của phần 6 | Phần 6, mục 30: Đừng trông vào chuyện gãy xương rồi bổ sung canxi thật nhiều hay uống nước hầm xương để xương liền nhanh hơn | …ều hay uống canh xương để xương liền nhanh, … |
| Mục 4 (dòng 4832) | [X] xem mục 10 phần 6 | Phần 6, mục 10: Đừng bỏ nhiều tiền mua thực phẩm bảo vệ sức khỏe, cao thuốc hay đồ bổ để «điều dưỡng cơ thể» | … bảo vệ sức khỏe có đáng bỏ tiền mua không, … |
| Mục 8 (dòng 4868) | [X] xem mục 21 phần 6 | Phần 6, mục 21: Đừng vì phòng sỏi thận mà kiêng hẳn canxi | … Đừng vì phòng sỏi mà kiêng hẳn canxi, … |
| Mục 9 (dòng 4877) | [X] xem mục 19 phần 6 | Phần 6, mục 19: Đừng vì khám sức khỏe phát hiện acid uric cao nhưng chưa từng đau mà bắt đầu uống thuốc hạ acid uric | …c cao mà chưa từng phát cơn là chuyện khác, … |
| Mục 16 (dòng 5515) | [X] xem mục 3 phần 6 | Phần 6, mục 3: Đừng bổ sung vitamin D cho người không thiếu chỉ để sống lâu | …iếu vitamin D thì đừng bổ sung để sống lâu, … |
| Mục 9 (dòng 6964) | [X] xem mục 16 phần 6 | Phần 6, mục 16: Đừng mua kính lọc ánh sáng xanh để «bảo vệ thị lực», cũng đừng tin câu «dán mắt vào màn hình mấy tháng là mắt hỏng», nhưng mắt đau căng đỏ thì phải coi là cấp cứu | … Kính chống ánh sáng xanh … |
| Mục 15 (dòng 7018) | [X] xem mục 28 phần 6 | Phần 6, mục 28: Đừng bỏ tiền làm «chỉnh đổi xu hướng tính dục», «chữa đồng tính», cũng đừng đưa người nhà đi | …Vì sao không nên động tới việc «chỉnh đổi», … |
| Mục 6 (dòng 7444) | [X] xem mục 10 phần 6 | Phần 6, mục 10: Đừng bỏ nhiều tiền mua thực phẩm bảo vệ sức khỏe, cao thuốc hay đồ bổ để «điều dưỡng cơ thể» | …hực phẩm bảo vệ sức khỏe cũng cùng một lối, … |
| Mục 7 (dòng 7657) | [X] xem phần 6, mục 35 | Phần 6, mục 35: Đừng vì bị cảm hay vì cơn sốt thường do cảm mà đòi truyền dịch, cũng đừng đi truyền dịch để «xối rửa mạch máu», «thông mạch máu» lúc chuyển mùa | … Bị cảm cũng đừng đòi truyền dịch, … |
| Tuần được chẩn đoán (dòng 8510) | [X] mục 19 phần 6 | Phần 6, mục 19: Đừng vì khám sức khỏe phát hiện acid uric cao nhưng chưa từng đau mà bắt đầu uống thuốc hạ acid uric | … Xem … |
| Ba tháng đầu (dòng 8526) | [X] mục 10 phần 6 | Phần 6, mục 10: Đừng bỏ nhiều tiền mua thực phẩm bảo vệ sức khỏe, cao thuốc hay đồ bổ để «điều dưỡng cơ thể» | … Xem … |

## Phần 7

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 7 (dòng 1621) | [X] xem thêm phần 7, mục 15 | Phần 7, mục 15: Không nộp tiền đặt cọc, không giao giấy tờ, không ký «vay học nghề», không vào đa cấp, không vay nặng lãi | … sự bên ngoài tuyệt đối tránh tín dụng đen, … |
| Mục 7 (dòng 1621) | [X] xem phần 7, mục 23 | Phần 7, mục 23: Khi thẻ tín dụng và vay online đã không trả nổi, hãy tự gọi tổng đài chính thức của ngân hàng hoặc công ty tài chính để xin cơ cấu lại thời hạn trả nợ, đừng vay mới trả cũ, cũng đừng bỏ tiền thuê dịch vụ «treo nợ», «xóa nợ xấu», «chống đòi nợ» | …ng trả nợ thẻ tín dụng hay vay qua ứng dụng … |
| Mục 39 (dòng 1906) | [X] xem phần 7 mục 20 | Phần 7, mục 20: Trước khi bệnh nặng, ngoài BHYT có thể cân nhắc thêm bảo hiểm sức khỏe hoặc bảo hiểm bệnh hiểm nghèo, và đọc kỹ điều khoản tái tục cùng nghĩa vụ kê khai | … Bảo hiểm y tế một năm … |
| Mục 39 (dòng 1909) | [X] xem phần 7 mục 9 | Phần 7, mục 9: Tham gia BHYT hộ gia đình đừng để gián đoạn quá 3 tháng, đóng cùng lúc cả hộ được giảm trừ, hộ nghèo được ngân sách đóng 100% | …hông cân nhắc theo cách này, vẫn phải đóng, … |
| Mục 40 (dòng 1918) | [X] xem phần 7 mục 20 | Phần 7, mục 20: Trước khi bệnh nặng, ngoài BHYT có thể cân nhắc thêm bảo hiểm sức khỏe hoặc bảo hiểm bệnh hiểm nghèo, và đọc kỹ điều khoản tái tục cùng nghĩa vụ kê khai | … trung thực và bảo đảm tái tục xem thế nào, … |
| Mục 43 (dòng 1945) | [X] xem mục 23 phần 7 | Phần 7, mục 23: Khi thẻ tín dụng và vay online đã không trả nổi, hãy tự gọi tổng đài chính thức của ngân hàng hoặc công ty tài chính để xin cơ cấu lại thời hạn trả nợ, đừng vay mới trả cũ, cũng đừng bỏ tiền thuê dịch vụ «treo nợ», «xóa nợ xấu», «chống đòi nợ» | …y trực tuyến cũng là một kiểu bẫy tương tự, … |
| Mục 46 (dòng 1972) | [X] xem thêm mục 18 phần 7 | Phần 7, mục 18: Bảo hiểm xã hội đứt đóng cũng đừng hoảng: lương hưu tính theo cộng dồn, bảo hiểm y tế thì bù theo quy tắc | …hời khó khăn tài chính hoặc gián đoạn đóng, … |
| Mục 31 (dòng 2319) | [X] xem phần 7, mục 3 | Phần 7, mục 3: Không đủ tiền kiện thì xin trợ giúp pháp lý nếu thuộc 14 nhóm đối tượng luật định; vụ án đòi lương được miễn án phí | … Đi kiện mà không có tiền thuê luật sư thì … |
| Mục 2 (dòng 2396) | [C] mục 22 phần này | Phần 7, mục 22: Bị nợ tiền công thì trước hết phải phân biệt ai là người thuê bạn: xưởng không phép vẫn báo Thanh tra hoặc Sở Nội vụ, còn khoán việc dân sự cho cá nhân thì khởi kiện tại Tòa án nhân dân khu vực | …ệ lao động hợp đồng mà bị nợ tiền công, xem … |
| Mục 2 (dòng 2396) | [C] mục 3 phần này | Phần 7, mục 3: Không đủ tiền kiện thì xin trợ giúp pháp lý nếu thuộc 14 nhóm đối tượng luật định; vụ án đòi lương được miễn án phí | …ộc diện được trợ giúp pháp lý miễn phí, xem … |
| Mục 5 (dòng 2423) | [C] mục 1 phần này | Phần 7, mục 1: Thất nghiệp thì trước hết nộp đơn xin tiền bảo hiểm thất nghiệp qua mạng | … bắt buộc để hưởng trợ cấp thất nghiệp (xem … |
| Mục 5 (dòng 2423) | [C] mục 15 phần này | Phần 7, mục 15: Không nộp tiền đặt cọc, không giao giấy tờ, không ký «vay học nghề», không vào đa cấp, không vay nặng lãi | …c hoặc giao bản chính giấy tờ tùy thân (xem … |
| Mục 22 (dòng 2576) | [C] mục 2 phần này | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | …o động trước khi kiện tại TAND khu vực (xem … |
| Mục 22 (dòng 2576) | [C] mục 3 phần này | Phần 7, mục 3: Không đủ tiền kiện thì xin trợ giúp pháp lý nếu thuộc 14 nhóm đối tượng luật định; vụ án đòi lương được miễn án phí | …rợ miễn phí theo diện trợ giúp pháp lý, xem … |
| Mục 23 (dòng 2585) | [C] mục 15 của phần này | Phần 7, mục 15: Không nộp tiền đặt cọc, không giao giấy tờ, không ký «vay học nghề», không vào đa cấp, không vay nặng lãi | … lãi nặng bị xử lý theo Điều 201 BLHS), xem … |
| Mục 23 (dòng 2585) | [C] mục 10 của phần này | Phần 7, mục 10: Mắc bệnh nặng thì đi theo thứ tự BHYT thông cấp (hoặc 62 bệnh lên thẳng cấp chuyên sâu), chế độ ốm đau dài ngày BHXH và trợ giúp đột xuất, đừng đụng vào tín dụng đen | … Người mắc bệnh nặng không trả nổi xem thêm … |
| Mục 9 (dòng 2693) | [X] xem phần 7, mục 23 | Phần 7, mục 23: Khi thẻ tín dụng và vay online đã không trả nổi, hãy tự gọi tổng đài chính thức của ngân hàng hoặc công ty tài chính để xin cơ cấu lại thời hạn trả nợ, đừng vay mới trả cũ, cũng đừng bỏ tiền thuê dịch vụ «treo nợ», «xóa nợ xấu», «chống đòi nợ» | … bị quá hạn và gặp lời mời «xóa nợ xấu CIC» … |
| Mục 12 (dòng 2717) | [X] xem phần 7 mục 2 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | … Cách thực hiện cụ thể … |
| Mục 12 (dòng 2720) | [X] xem phần 7 mục 22 | Phần 7, mục 22: Bị nợ tiền công thì trước hết phải phân biệt ai là người thuê bạn: xưởng không phép vẫn báo Thanh tra hoặc Sở Nội vụ, còn khoán việc dân sự cho cá nhân thì khởi kiện tại Tòa án nhân dân khu vực | …ởi kiện dân sự tại Tòa án nhân dân khu vực (… |
| Mục 19 (dòng 2783) | [X] xem mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | …o động, bảo hiểm xã hội, tai nạn lao động — … |
| Mục 21 (dòng 2801) | [X] xem mục 19 của phần 7 | Phần 7, mục 19: Đã chấp hành xong án phạt tù, đã phá sản doanh nghiệp hay đang nợ quá hạn, pháp luật Việt Nam đều có quy định về xóa án tích và tái hòa nhập | … Việc khôi phục tín dụng sau khi trả nợ … |
| Mục 39 (dòng 4409) | [X] xem mục 3 phần 7 | Phần 7, mục 3: Không đủ tiền kiện thì xin trợ giúp pháp lý nếu thuộc 14 nhóm đối tượng luật định; vụ án đòi lương được miễn án phí | … trợ giúp pháp lý … |
| Mục 7 (dòng 4994) | [X] xem thêm phần 7, mục 8 | Phần 7, mục 8: Có Giấy xác nhận khuyết tật mức độ nặng hoặc đặc biệt nặng thì đi xin trợ cấp xã hội hằng tháng và hỗ trợ kinh phí chăm sóc | … … |
| Mục 17 (dòng 5290) | [X] xem mục 1 phần 7 | Phần 7, mục 1: Thất nghiệp thì trước hết nộp đơn xin tiền bảo hiểm thất nghiệp qua mạng | … Cách nộp hồ sơ hưởng trợ cấp thất nghiệp … |
| Mục 19 (dòng 5308) | [X] xem mục 18 phần 7 | Phần 7, mục 18: Bảo hiểm xã hội đứt đóng cũng đừng hoảng: lương hưu tính theo cộng dồn, bảo hiểm y tế thì bù theo quy tắc | … Chi tiết về đứt đóng … |
| Mục 21 (dòng 5326) | [X] xem mục 18 phần 7 | Phần 7, mục 18: Bảo hiểm xã hội đứt đóng cũng đừng hoảng: lương hưu tính theo cộng dồn, bảo hiểm y tế thì bù theo quy tắc | … gián đoạn đóng bảo hiểm xã hội … |
| Mục 22 (dòng 5335) | [X] xem mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | … Nếu bị giữ lương trái luật, … |
| Mục 23 (dòng 5344) | [X] mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | …hường khi đơn phương chấm dứt trái luật) và … |
| Mục 24 (dòng 5353) | [X] xem mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | … bị nợ lương … |
| Phần 33 (dòng 7374) | [X] xem phần 7, mục 8 | Phần 7, mục 8: Có Giấy xác nhận khuyết tật mức độ nặng hoặc đặc biệt nặng thì đi xin trợ cấp xã hội hằng tháng và hỗ trợ kinh phí chăm sóc | … trợ chăm sóc cho người khuyết tật thế nào, … |
| Mục 7 (dòng 7450) | [X] xem thêm mục 8 phần 7 | Phần 7, mục 8: Có Giấy xác nhận khuyết tật mức độ nặng hoặc đặc biệt nặng thì đi xin trợ cấp xã hội hằng tháng và hỗ trợ kinh phí chăm sóc | …000 đồng/tháng), … |
| Mục 10 (dòng 7480) | [X] xem thêm phần 7, mục 12 và 13 | Phần 7, mục 12: Khi thất nghiệp dài ngày hoặc thuộc nhóm yếu thế, hỏi chính sách việc làm công, vay vốn ưu đãi và hỗ trợ đóng bảo hiểm xã hội tự nguyện tại địa phương | …ách trợ cấp đào tạo nghề và hỗ trợ việc làm … |
| Mục 10 (dòng 7480) | [X] xem thêm phần 7, mục 12 và 13 | Phần 7, mục 13: Trong thời gian thất nghiệp, làm thủ tục hỗ trợ đào tạo, nâng cao kỹ năng nghề qua quỹ bảo hiểm thất nghiệp trước khi tự bỏ tiền đóng học phí | …ách trợ cấp đào tạo nghề và hỗ trợ việc làm … |
| Bị cắt giảm nhân sự rồi, làm gì trước (dòng 7730) | [X] mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | … nợ lương và vẫn đang đi làm, hãy xem thẳng … |
| Tuần đầu (dòng 7752) | [X] mục 1 phần 7 | Phần 7, mục 1: Thất nghiệp thì trước hết nộp đơn xin tiền bảo hiểm thất nghiệp qua mạng | … Xem … |
| Tuần đầu (dòng 7753) | [X] mục 5 phần 7 | Phần 7, mục 5: Tìm việc thì trước hết dùng dịch vụ việc làm công miễn phí và chợ việc làm lẻ, đừng qua môi giới thu phí | … Xem … |
| Tuần đầu (dòng 7754) | [X] mục 1 phần 7 | Phần 7, mục 1: Thất nghiệp thì trước hết nộp đơn xin tiền bảo hiểm thất nghiệp qua mạng | … Xem … |
| Tuần đầu (dòng 7755) | [X] mục 1 phần 7 | Phần 7, mục 1: Thất nghiệp thì trước hết nộp đơn xin tiền bảo hiểm thất nghiệp qua mạng | … Xem … |
| Tuần đầu (dòng 7756) | [X] mục 3 phần 7 | Phần 7, mục 3: Không đủ tiền kiện thì xin trợ giúp pháp lý nếu thuộc 14 nhóm đối tượng luật định; vụ án đòi lương được miễn án phí | … Xem … |
| Tháng đầu (dòng 7762) | [X] mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | … Xem … |
| Tháng đầu (dòng 7763) | [X] mục 22 phần 7 | Phần 7, mục 22: Bị nợ tiền công thì trước hết phải phân biệt ai là người thuê bạn: xưởng không phép vẫn báo Thanh tra hoặc Sở Nội vụ, còn khoán việc dân sự cho cá nhân thì khởi kiện tại Tòa án nhân dân khu vực | … Xem … |
| Tháng đầu (dòng 7764) | [X] mục 2 phần 7 | Phần 7, mục 2: Bị nợ lương thì khiếu nại Thanh tra hoặc Sở Nội vụ, yêu cầu hòa giải lao động rồi khởi kiện ra Tòa án nhân dân khu vực; chuẩn bị đủ chứng cứ trước khi nộp đơn | … Xem … |
| Tháng đầu (dòng 7765) | [X] mục 5 phần 7 | Phần 7, mục 5: Tìm việc thì trước hết dùng dịch vụ việc làm công miễn phí và chợ việc làm lẻ, đừng qua môi giới thu phí | … Xem … |
| Tháng đầu (dòng 7766) | [X] mục 14 phần 7 | Phần 7, mục 14: Tìm việc đừng chỉ nộp hồ sơ, dùng cách có hệ thống: học kỹ năng, đặt mục tiêu, nhờ người giúp | … Xem … |
| Tháng đầu (dòng 7767) | [X] mục 15 phần 7 | Phần 7, mục 15: Không nộp tiền đặt cọc, không giao giấy tờ, không ký «vay học nghề», không vào đa cấp, không vay nặng lãi | … Xem … |
| Tháng đầu (dòng 7768) | [X] mục 13 phần 7 | Phần 7, mục 13: Trong thời gian thất nghiệp, làm thủ tục hỗ trợ đào tạo, nâng cao kỹ năng nghề qua quỹ bảo hiểm thất nghiệp trước khi tự bỏ tiền đóng học phí | … Xem … |
| Tháng đầu (dòng 7769) | [X] mục 12 phần 7 | Phần 7, mục 12: Khi thất nghiệp dài ngày hoặc thuộc nhóm yếu thế, hỏi chính sách việc làm công, vay vốn ưu đãi và hỗ trợ đóng bảo hiểm xã hội tự nguyện tại địa phương | … Xem … |
| Mấy tháng sau đó (dòng 7775) | [X] mục 9 phần 7 | Phần 7, mục 9: Tham gia BHYT hộ gia đình đừng để gián đoạn quá 3 tháng, đóng cùng lúc cả hộ được giảm trừ, hộ nghèo được ngân sách đóng 100% | … Xem … |
| Mấy tháng sau đó (dòng 7776) | [X] mục 18 phần 7 | Phần 7, mục 18: Bảo hiểm xã hội đứt đóng cũng đừng hoảng: lương hưu tính theo cộng dồn, bảo hiểm y tế thì bù theo quy tắc | … Xem … |
| Mấy tháng sau đó (dòng 7777) | [X] mục 7 phần 7 | Phần 7, mục 7: Thu nhập thấp thì đăng ký rà soát hộ nghèo, hộ cận nghèo để được cấp BHYT, miễn học phí và hưởng trợ cấp nếu thuộc diện bảo trợ xã hội | … Xem … |
| Trước khi quyết định: sổ tiền (dòng 8356) | [X] mục 17 phần 7 | Phần 7, mục 17: Ép chi phí ở và ăn xuống mức thấp nhất: ở ghép thuê theo tháng thay cho thuê theo ngày, tự nấu ăn thay cho gọi đồ ăn giao | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8379) | [X] mục 1 phần 7 | Phần 7, mục 1: Thất nghiệp thì trước hết nộp đơn xin tiền bảo hiểm thất nghiệp qua mạng | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8401) | [X] mục 16 phần 7 | Phần 7, mục 16: Khó khăn về nhà ở thì nộp hồ sơ thuê hoặc thuê mua nhà ở xã hội | … Xem mục 3 phần 5 và … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8407) | [X] mục 18 phần 7 | Phần 7, mục 18: Bảo hiểm xã hội đứt đóng cũng đừng hoảng: lương hưu tính theo cộng dồn, bảo hiểm y tế thì bù theo quy tắc | … Xem … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8412) | [X] mục 9 phần 7 | Phần 7, mục 9: Tham gia BHYT hộ gia đình đừng để gián đoạn quá 3 tháng, đóng cùng lúc cả hộ được giảm trừ, hộ nghèo được ngân sách đóng 100% | … Xem … |

## Phần 8

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 9 (dòng 288) | [X] xem thêm mục 7 phần 8 | Phần 8, mục 7: Đã uống rượu thì không chạm vô lăng, kể cả xe điện và «dời xe một chút», cũng đừng cho người đã uống rượu hoặc không có bằng lái mượn xe | … cấm tuyệt đối nồng độ cồn (>0) khi lái xe, … |
| Mục 32 (dòng 495) | [X] xem mục 15 phần 8 | Phần 8, mục 15: Người bên cạnh nói «ai cũng đừng hòng sống yên», «dẫn con đi cùng», đừng coi là lời nói lúc giận: thân nhân gần có thể đưa thẳng đi khám, công an nhận được báo án cũng phải xử lý | … cạnh để lộ ý nghĩ này thì bạn làm được gì, … |
| Mục 37 (dòng 540) | [X] xem phần 8, mục 44 | Phần 8, mục 44: Người nhà đánh bạc mắc nợ, đừng vội trả thay: nợ cờ bạc pháp luật không bảo vệ, tiền vay để đánh bạc cũng không tính là nợ chung của vợ chồng | …hà nợ cờ bạc thì có nên trả thay hay không, … |
| Mục 43 (dòng 594) | [X] xem mục 15 của phần 8 | Phần 8, mục 15: Người bên cạnh nói «ai cũng đừng hòng sống yên», «dẫn con đi cùng», đừng coi là lời nói lúc giận: thân nhân gần có thể đưa thẳng đi khám, công an nhận được báo án cũng phải xử lý | … cách làm … |
| Mục 44 (dòng 1069) | [X] xem phần 8, mục 30 | Phần 8, mục 30: Nuôi chó nơi công cộng phải xích giữ, đeo rọ mõm và tiêm phòng dại cho chó; chó gây thiệt hại thì chủ nuôi phải bồi thường | … vaccine, chó cắn người phải bồi thường thì … |
| Mục 19 (dòng 1290) | [X] ở phần 8, mục 39 | Phần 8, mục 39: Trình báo tố giác tội phạm tại Công an cấp xã/phường hoặc qua VNeID phải được lập biên bản tiếp nhận, giải quyết trong 20 ngày đến tối đa 4 tháng, có quyền khiếu nại lên Viện kiểm sát | …ấy từ hai quy chế của Bộ Công an Trung Quốc … |
| Mục 19 (dòng 1290) | [X] xem phần 8, mục 40 | Phần 8, mục 40: Đừng đưa tiền, đưa quà cho người làm án, người chấp pháp: đưa hối lộ từ 2 triệu đồng trở lên chính mình cũng bị kết án, cao nhất 20 năm tù | …i hối lộ, và luật ghi rõ là bị xử nặng hơn, … |
| Mục 22 (dòng 1317) | [X] xem phần 8, mục 15 | Phần 8, mục 15: Người bên cạnh nói «ai cũng đừng hòng sống yên», «dẫn con đi cùng», đừng coi là lời nói lúc giận: thân nhân gần có thể đưa thẳng đi khám, công an nhận được báo án cũng phải xử lý | … cạnh lộ ra ý nghĩ này thì bạn làm được gì, … |
| Mục 23 (dòng 1326) | [X] xem phần 8, mục 43 | Phần 8, mục 43: Bị bạo lực gia đình: gọi 117 hoặc 113, báo Công an cấp xã lập biên bản và xin Chủ tịch UBND cấp xã ra quyết định cấm tiếp xúc; không cần ly hôn trước | …ó thứ cần xử lý không phải cảm xúc của bạn, … |
| Mục 10 (dòng 1648) | [X] theo phần 8, mục 2 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | … đi không áp dụng điều đó, chỉ còn cách làm … |
| Mục 10 (dòng 1648) | [X] xem phần 8, mục 3 và 4 | Phần 8, mục 3: Nhớ quy tắc cứng chống lừa đảo: cuộc gọi đến không tin vội, thông tin không tiết lộ, đường link không bấm, chuyển tiền phải kiểm tra nhiều lần; bảy loại lừa đảo phổ biến nhất đều cùng một khuôn | …giả người quen, cùng chiêu đổi mặt bằng AI, … |
| Mục 10 (dòng 1648) | [X] xem phần 8, mục 3 và 4 | Phần 8, mục 4: Thấy mặt trong video hay nghe giọng qua điện thoại đều chưa tính là đã kiểm chứng; hễ liên quan chuyển tiền thì cúp máy trước, rồi gọi lại bằng số cũ trong danh bạ của mình | …giả người quen, cùng chiêu đổi mặt bằng AI, … |
| Mục 10 (dòng 1648) | [X] xem phần 8, mục 45 | Phần 8, mục 45: Người quen nhờ bạn «giúp quét mặt, làm người chứng kiến» để làm khoản vay, hoặc bảo bạn đọc mã OTP, thì đừng đồng ý: đó là bẫy đứng tên vay hộ, người đi vay là bạn, không phải người bảo lãnh | … minh và không quét khuôn mặt hộ bất kỳ ai, … |
| Mục 22 (dòng 2576) | [X] xem phần 8, mục 19 | Phần 8, mục 19: Kiện tụng có thời hiệu: dân sự 3 năm; lao động 6 tháng hòa giải viên, 1 năm khởi kiện Tòa án; quá hạn đối phương chỉ cần nêu «hết thời hiệu» | … dân sự tại TAND khu vực (thời hiệu 03 năm, … |
| Mục 23 (dòng 2585) | [X] xem phần 8, mục 20 | Phần 8, mục 20: Bị kiện, bị cưỡng chế thi hành án thì khai thật tài sản, trả được bao nhiêu trả bấy nhiêu, đừng chuyển nhà và tiền cho người thân hay công ty | … án dân sự nếu không tự nguyện thi hành án, … |
| Mục 23 (dòng 2585) | [X] xem phần 8, mục 9 | Phần 8, mục 9: Mỗi năm tra miễn phí một lần báo cáo tín dụng của mình tại CIC, xem có khoản vay hay thẻ nào không do mình mở | …tại CIC (miễn phí 01 lần/năm) để khiếu nại, … |
| Mục 3 (dòng 2636) | [C] mục 2 của phần này | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | … cách xử lý khi lỡ chuyển tiền xem … |
| Mục 3 (dòng 2639) | [C] mục 45 của phần này | Phần 8, mục 45: Người quen nhờ bạn «giúp quét mặt, làm người chứng kiến» để làm khoản vay, hoặc bảo bạn đọc mã OTP, thì đừng đồng ý: đó là bẫy đứng tên vay hộ, người đi vay là bạn, không phải người bảo lãnh | …ận nơi nhờ «quét mặt giúp» để vay tiền, xem … |
| Mục 4 (dòng 2648) | [C] mục 2 của phần này | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | … Nếu đã lỡ chuyển tiền, xem ngay … |
| Mục 6 (dòng 2666) | [C] mục 1 phần này | Phần 8, mục 1: Gặp tai nạn giao thông thì trước hết dừng xe, cứu người, báo cảnh sát, đừng bỏ chạy | …i và báo công an là nghĩa vụ luật định (xem … |
| Mục 16 (dòng 2756) | [C] mục 37 của phần này | Phần 8, mục 37: Bị bạo lực mạng: bật chế độ bảo vệ trước, giữ chứng cứ trước, rồi chọn một trong ba đường: báo nền tảng, báo công an hoặc khởi kiện dân sự | …ử lý từng bước khi bị bạo lực mạng xem thêm … |
| Mục 34 (dòng 2913) | [C] mục 5 của phần này | Phần 8, mục 5: Bị buộc tội hoặc bị triệu tập thì trước hết mời luật sư, không dàn xếp riêng, không xóa ghi chép | …ộc có thể được hỗ trợ luật sư miễn phí, xem … |
| Mục 41 (dòng 2981) | [C] mục 16 của phần này | Phần 8, mục 16: Trên mạng không chửi người, không bịa tin, không chia sẻ chuyện chưa kiểm chứng; bị bạo lực mạng thì giữ chứng cứ trước rồi báo công an | … quyền về đời sống riêng tư và danh dự (xem … |
| Mục 42 (dòng 2990) | [C] mục 1 phần này | Phần 8, mục 1: Gặp tai nạn giao thông thì trước hết dừng xe, cứu người, báo cảnh sát, đừng bỏ chạy | … làm tại hiện trường tai nạn giao thông xem … |
| Mục 43 (dòng 2999) | [C] mục 41 phần này | Phần 8, mục 41: Cuộc gọi và cuộc nói chuyện có thể trở mặt, cứ bật ghi âm luôn: cuộc nói chuyện mình tham gia thì không cần xin phép bên kia trước | …in nhắn đe dọa, bản ghi âm (cách ghi âm xem … |
| Mục 45 (dòng 3017) | [C] mục 18 phần này | Phần 8, mục 18: Cho vay tiền thì viết rõ giấy nợ, trước khi bảo lãnh cho người khác thì nghĩ cho rõ mình có bằng lòng trả thay hay không | …o lãnh với đúng tư cách người bảo lãnh, xem … |
| Mục 45 (dòng 3017) | [C] mục 9 phần này | Phần 8, mục 9: Mỗi năm tra miễn phí một lần báo cáo tín dụng của mình tại CIC, xem có khoản vay hay thẻ nào không do mình mở | …tín dụng tại CIC (miễn phí 01 lần/năm), xem … |
| Mục 45 (dòng 3017) | [C] mục 17 phần này | Phần 8, mục 17: Trước khi ký thì đọc hết tờ giấy, không ký thay người khác, không ký vào giấy trắng | …ợc tính như xác nhận giao dịch điện tử, xem … |
| Mục 45 (dòng 3017) | [C] mục 28 phần này | Phần 8, mục 28: Đừng làm người đại diện theo pháp luật đứng tên hộ, đừng cho mượn căn cước công dân để đăng ký công ty | …êu mượn tên đứng tên đăng ký kinh doanh xem … |
| Mục 45 (dòng 3017) | [C] mục 8 phần này | Phần 8, mục 8: Đừng cho bất cứ ai mượn thẻ ngân hàng, SIM điện thoại hay tài khoản thanh toán; «làm trung gian chuyển tiền thuê» không phải việc làm thêm | … khác mượn thẻ ngân hàng hay tài khoản, xem … |
| Mục 46 (dòng 3026) | [C] mục 10 phần này | Phần 8, mục 10: Xảy ra xung đột thì báo cảnh sát trước, không ra tay; kẻ ra tay trước dễ khiến việc đánh trả của bên kia được tính là phòng vệ chính đáng | …ời thì bạn lùi ra và báo công an trước, xem … |
| Mục 46 (dòng 3026) | [C] mục 11 phần này | Phần 8, mục 11: Xâm hại không tránh được thì có thể đánh trả, nhưng chỉ đánh người đang ra tay, người đó dừng thì bạn dừng | … Hết đường lùi thì xem … |
| Mục 5 (dòng 3096) | [X] mục 8 phần 8 | Phần 8, mục 8: Đừng cho bất cứ ai mượn thẻ ngân hàng, SIM điện thoại hay tài khoản thanh toán; «làm trung gian chuyển tiền thuê» không phải việc làm thêm | … Xem thêm … |
| Mục 6 (dòng 3105) | [X] mục 9 phần 8 | Phần 8, mục 9: Mỗi năm tra miễn phí một lần báo cáo tín dụng của mình tại CIC, xem có khoản vay hay thẻ nào không do mình mở | … Xem thêm mục 5 phần này về rút tiền hộ và … |
| Mục 8 (dòng 3123) | [X] mục 8 phần 8 | Phần 8, mục 8: Đừng cho bất cứ ai mượn thẻ ngân hàng, SIM điện thoại hay tài khoản thanh toán; «làm trung gian chuyển tiền thuê» không phải việc làm thêm | … Xem thêm … |
| Mục 15 (dòng 3181) | [X] xem mục 18 phần 8 | Phần 8, mục 18: Cho vay tiền thì viết rõ giấy nợ, trước khi bảo lãnh cho người khác thì nghĩ cho rõ mình có bằng lòng trả thay hay không | … Giấy vay viết thế nào, … |
| Mục 16 (dòng 3195) | [X] mục 8 phần 8 | Phần 8, mục 8: Đừng cho bất cứ ai mượn thẻ ngân hàng, SIM điện thoại hay tài khoản thanh toán; «làm trung gian chuyển tiền thuê» không phải việc làm thêm | … Xem thêm … |
| Mục 16 (dòng 3195) | [X] mục 28 phần 8 | Phần 8, mục 28: Đừng làm người đại diện theo pháp luật đứng tên hộ, đừng cho mượn căn cước công dân để đăng ký công ty | …g cho bất cứ ai mượn thẻ ngân hàng, SIM) và … |
| Mục 19 (dòng 3222) | [X] xem mục 10 phần 8 | Phần 8, mục 10: Xảy ra xung đột thì báo cảnh sát trước, không ra tay; kẻ ra tay trước dễ khiến việc đánh trả của bên kia được tính là phòng vệ chính đáng | … giới hạn phòng vệ chính đáng tại Việt Nam, … |
| Mục 19 (dòng 3222) | [X] xem mục 12 đến 14 phần 8 | Phần 8, mục 12: Mâu thuẫn vì bị nợ lương, bị sa thải hay bị lừa mất tiền thì đi khiếu nại, hòa giải, khởi kiện, đừng đi tìm người ta tính sổ | … về cái giá của việc trả đũa, … |
| Mục 19 (dòng 3222) | [X] xem mục 12 đến 14 phần 8 | Phần 8, mục 13: Hận đến đâu cũng đừng ra tay với người không liên quan: cố ý lao xe vào đám đông hoặc hành hung nơi công cộng có thể bị truy cứu tội giết người, mức án cao nhất là tù chung thân hoặc tử hình | … về cái giá của việc trả đũa, … |
| Mục 19 (dòng 3222) | [X] xem mục 12 đến 14 phần 8 | Phần 8, mục 14: Khi nảy ra ý nghĩ «kéo theo một người chết cùng», «chết chung», xử lý như cấp cứu: rời khỏi hiện trường, giao chìa khóa xe và dao cho người khác, gọi 115/113 hoặc đến khoa cấp cứu | … về cái giá của việc trả đũa, … |
| Mục 21 (dòng 3240) | [X] mục 38 phần 8 | Phần 8, mục 38: Đường «mua bảo hiểm cho người ta trước rồi ra tay» bị pháp luật chặn từ đầu: không lấy được một xu, tội tính theo tội cố ý giết người cộng với tội lừa đảo bảo hiểm, tổng hợp hình phạt của nhiều tội | … bảo hiểm trách nhiệm dân sự/vật chất xe và … |
| Mục 26 (dòng 3285) | [X] xem mục 10 và 11 phần 8 | Phần 8, mục 10: Xảy ra xung đột thì báo cảnh sát trước, không ra tay; kẻ ra tay trước dễ khiến việc đánh trả của bên kia được tính là phòng vệ chính đáng | … Khi gặp xung đột, … |
| Mục 26 (dòng 3285) | [X] xem mục 10 và 11 phần 8 | Phần 8, mục 11: Xâm hại không tránh được thì có thể đánh trả, nhưng chỉ đánh người đang ra tay, người đó dừng thì bạn dừng | … Khi gặp xung đột, … |
| Mục 12 (dòng 3443) | [X] xem mục 18 phần 8 | Phần 8, mục 18: Cho vay tiền thì viết rõ giấy nợ, trước khi bảo lãnh cho người khác thì nghĩ cho rõ mình có bằng lòng trả thay hay không | … Quy tắc chung về giấy vay và bảo lãnh … |
| Mục 17 (dòng 3488) | [X] xem mục 43 phần 8 | Phần 8, mục 43: Bị bạo lực gia đình: gọi 117 hoặc 113, báo Công an cấp xã lập biên bản và xin Chủ tịch UBND cấp xã ra quyết định cấm tiếp xúc; không cần ly hôn trước | …là vấn đề giao tiếp mà là bạo lực gia đình, … |
| Mục 20 (dòng 3515) | [X] xem mục 43 phần 8 | Phần 8, mục 43: Bị bạo lực gia đình: gọi 117 hoặc 113, báo Công an cấp xã lập biên bản và xin Chủ tịch UBND cấp xã ra quyết định cấm tiếp xúc; không cần ly hôn trước | …òng, chống bạo lực gia đình 2022), chi tiết … |
| Mục 21 (dòng 3524) | [X] xem mục 24 phần 8 | Phần 8, mục 24: Tiền nạp tài, quà cưới giá trị lớn nên chuyển khoản kèm ghi rõ mục đích và giữ chứng cứ; nếu hủy hôn có thể yêu cầu trả lại theo tặng cho có điều kiện | …Tiền, sính lễ chuyển khoản khi chưa kết hôn … |
| Mục 23 (dòng 3542) | [X] xem mục 43 phần 8 | Phần 8, mục 43: Bị bạo lực gia đình: gọi 117 hoặc 113, báo Công an cấp xã lập biên bản và xin Chủ tịch UBND cấp xã ra quyết định cấm tiếp xúc; không cần ly hôn trước | …tiếp xúc (tối đa 03 ngày) hoặc gọi 113/111, … |
| Mục 2 (dòng 3797) | [X] xem mục 18 phần 8 | Phần 8, mục 18: Cho vay tiền thì viết rõ giấy nợ, trước khi bảo lãnh cho người khác thì nghĩ cho rõ mình có bằng lòng trả thay hay không | …tắc chung của giấy vay tiền và bảo lãnh thì … |
| Mục 4 (dòng 3815) | [X] xem mục 28 phần 8 | Phần 8, mục 28: Đừng làm người đại diện theo pháp luật đứng tên hộ, đừng cho mượn căn cước công dân để đăng ký công ty | …g tên làm người đại diện theo pháp luật thì … |
| Mục 14 (dòng 3905) | [X] theo mục 2 của phần 8 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | …hoản/thẻ và trình báo Công an cấp xã/phường … |
| Mục 24 (dòng 3995) | [X] xem mục 2 phần 8 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | …rú (hoặc gọi 113 nếu cần ứng phó khẩn cấp), … |
| Mục 25 (dòng 4004) | [X] theo mục 2 phần 8 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | …ài khoản và trình báo Công an cấp xã/phường … |
| Phần 13 (dòng 4042) | [X] xem mục 3 phần 8 | Phần 8, mục 3: Nhớ quy tắc cứng chống lừa đảo: cuộc gọi đến không tin vội, thông tin không tiết lộ, đường link không bấm, chuyển tiền phải kiểm tra nhiều lần; bảy loại lừa đảo phổ biến nhất đều cùng một khuôn | … lừa đảo và bảy kiểu lừa đảo phổ biến nhất, … |
| Phần 13 (dòng 4042) | [X] xem mục 32 phần 8 | Phần 8, mục 32: Sau khi phát sinh quan hệ hoặc chat khỏa thân, bên kia lấy chuyện báo cảnh sát, phát ảnh, báo cơ quan bạn ra đòi tiền thì không đưa một xu, không xóa một dòng, báo công an ngay | …nh riêng tư hay video chat sex ra đòi tiền, … |
| Phần 13 (dòng 4042) | [X] xem mục 2 phần 8 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | …ng (hoặc gọi 113 nếu cần ứng phó khẩn cấp), … |
| Mục 2 (dòng 4076) | [X] xem mục 16 của phần 8 | Phần 8, mục 16: Trên mạng không chửi người, không bịa tin, không chia sẻ chuyện chưa kiểm chứng; bị bạo lực mạng thì giữ chứng cứ trước rồi báo công an | … giữ chứng cứ và trình báo công an thế nào, … |
| Mục 13 (dòng 4175) | [X] xem phần 8 mục 30 | Phần 8, mục 30: Nuôi chó nơi công cộng phải xích giữ, đeo rọ mõm và tiêm phòng dại cho chó; chó gây thiệt hại thì chủ nuôi phải bồi thường | … cho chó đúng hạn và xích dây khi ra đường, … |
| Mục 36 (dòng 4382) | [X] xem mục 11 phần 8 | Phần 8, mục 11: Xâm hại không tránh được thì có thể đánh trả, nhưng chỉ đánh người đang ra tay, người đó dừng thì bạn dừng | … Chi phí của quá trình này … |
| Mục 36 (dòng 4382) | [X] xem mục 32 phần 8 | Phần 8, mục 32: Sau khi phát sinh quan hệ hoặc chat khỏa thân, bên kia lấy chuyện báo cảnh sát, phát ảnh, báo cơ quan bạn ra đòi tiền thì không đưa một xu, không xóa một dòng, báo công an ngay | … thì ngược lại, một xu cũng không được đưa, … |
| Mục 37 (dòng 4391) | [X] xem mục 10 phần 8 | Phần 8, mục 10: Xảy ra xung đột thì báo cảnh sát trước, không ra tay; kẻ ra tay trước dễ khiến việc đánh trả của bên kia được tính là phòng vệ chính đáng | … Bản thân bị cuốn vào xung đột thì … |
| Mục 42 (dòng 4436) | [X] xem mục 41 của phần 8 | Phần 8, mục 41: Cuộc gọi và cuộc nói chuyện có thể trở mặt, cứ bật ghi âm luôn: cuộc nói chuyện mình tham gia thì không cần xin phép bên kia trước | … Cách ghi âm … |
| Mục 42 (dòng 4436) | [X] xem mục 32 của phần 8 | Phần 8, mục 32: Sau khi phát sinh quan hệ hoặc chat khỏa thân, bên kia lấy chuyện báo cảnh sát, phát ảnh, báo cơ quan bạn ra đòi tiền thì không đưa một xu, không xóa một dòng, báo công an ngay | … tố giác để ép bạn thì đó cũng là phạm tội, … |
| Mục 1 (dòng 4517) | [X] xem mục 45 phần 8 | Phần 8, mục 45: Người quen nhờ bạn «giúp quét mặt, làm người chứng kiến» để làm khoản vay, hoặc bảo bạn đọc mã OTP, thì đừng đồng ý: đó là bẫy đứng tên vay hộ, người đi vay là bạn, không phải người bảo lãnh | … mặt hộ người khác phải gánh hậu quả gì thì … |
| Mục 5 (dòng 4553) | [X] xem mục 2 phần 8 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | …yển tiền đi thì phải xử lý theo hướng khác (… |
| Mục 9 (dòng 4589) | [X] xem mục 45 phần 8 | Phần 8, mục 45: Người quen nhờ bạn «giúp quét mặt, làm người chứng kiến» để làm khoản vay, hoặc bảo bạn đọc mã OTP, thì đừng đồng ý: đó là bẫy đứng tên vay hộ, người đi vay là bạn, không phải người bảo lãnh | …c cho người khác mượn khuôn mặt để vay tiền … |
| Mục 11 (dòng 4607) | [X] xem mục 9 phần 8 | Phần 8, mục 9: Mỗi năm tra miễn phí một lần báo cáo tín dụng của mình tại CIC, xem có khoản vay hay thẻ nào không do mình mở | …và thẻ tín dụng bị mạo danh mở tra qua CIC, … |
| Mục 11 (dòng 4607) | [X] xem mục 8 phần 8 | Phần 8, mục 8: Đừng cho bất cứ ai mượn thẻ ngân hàng, SIM điện thoại hay tài khoản thanh toán; «làm trung gian chuyển tiền thuê» không phải việc làm thêm | …hoại của mình là hành vi vi phạm pháp luật, … |
| Mục 1 (dòng 4634) | [X] xem phần 8, mục 22 | Phần 8, mục 22: Mua hàng trên mạng, mua bán đồ cũ bị lừa: khiếu nại nền tảng trước, báo công an sau, rồi tính xem có đáng khởi kiện không | … thì khởi kiện tại Tòa án nhân dân khu vực, … |
| Mục 2 (dòng 4643) | [X] theo phần 8, mục 22 | Phần 8, mục 22: Mua hàng trên mạng, mua bán đồ cũ bị lừa: khiếu nại nền tảng trước, báo công an sau, rồi tính xem có đáng khởi kiện không | … cân nhắc chi phí và thời gian … |
| Mục 5 (dòng 4976) | [X] theo phần 8, mục 2 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | … theo NĐ 02/2025/NĐ-CP) / PC02 Công an tỉnh … |
| Mục 6 (dòng 4985) | [X] xem phần 8, mục 17 | Phần 8, mục 17: Trước khi ký thì đọc hết tờ giấy, không ký thay người khác, không ký vào giấy trắng | …uy tắc chung về chữ ký và hợp đồng để trắng … |
| Mục 6 (dòng 4985) | [X] xem phần 8, mục 2 | Phần 8, mục 2: Phát hiện bị lừa chuyển tiền thì gọi ngay tổng đài ngân hàng để khóa giao dịch và trình báo Công an cấp xã/phường, đừng tự tra trước | …ị lừa rồi thì chặn chi và trình báo thế nào … |
| Mục 16 (dòng 5281) | [X] xem mục 41 của phần 8 | Phần 8, mục 41: Cuộc gọi và cuộc nói chuyện có thể trở mặt, cứ bật ghi âm luôn: cuộc nói chuyện mình tham gia thì không cần xin phép bên kia trước | … chuyện ghi âm thì … |
| Mục 25 (dòng 5362) | [X] xem mục 17 của phần 8 | Phần 8, mục 17: Trước khi ký thì đọc hết tờ giấy, không ký thay người khác, không ký vào giấy trắng | …ng là đừng bao giờ ký vào tờ giấy để trống, … |
| Mục 25 (dòng 5362) | [X] xem mục 19 phần 8 | Phần 8, mục 19: Kiện tụng có thời hiệu: dân sự 3 năm; lao động 6 tháng hòa giải viên, 1 năm khởi kiện Tòa án; quá hạn đối phương chỉ cần nêu «hết thời hiệu» | … thời hiệu khởi kiện … |
| Mục 12 (dòng 5641) | [X] mục 29 của phần 8 | Phần 8, mục 29: Khi xuất nhập cảnh, không mang đồ hộ người lạ, không nhận hộ bưu kiện không rõ nguồn gốc | … Việc này cũng cùng một lẽ với … |
| Mục 4 (dòng 5695) | [X] xem mục 29 phần 8 | Phần 8, mục 29: Khi xuất nhập cảnh, không mang đồ hộ người lạ, không nhận hộ bưu kiện không rõ nguồn gốc | … Mang đồ hộ người khác thì … |
| Mục 16 (dòng 7027) | [X] xem mục 43 phần 8 | Phần 8, mục 43: Bị bạo lực gia đình: gọi 117 hoặc 113, báo Công an cấp xã lập biên bản và xin Chủ tịch UBND cấp xã ra quyết định cấm tiếp xúc; không cần ly hôn trước | …Điều 25 Luật Phòng, chống bạo lực gia đình) … |
| Mục 17 (dòng 7238) | [X] theo phần 8, mục 3 | Phần 8, mục 3: Nhớ quy tắc cứng chống lừa đảo: cuộc gọi đến không tin vội, thông tin không tiết lộ, đường link không bấm, chuyển tiền phải kiểm tra nhiều lần; bảy loại lừa đảo phổ biến nhất đều cùng một khuôn | …p luật, cần trình báo Công an cấp xã/phường … |
| Ngay hôm đó: trước khi ký (dòng 7736) | [X] mục 41 phần 8 | Phần 8, mục 41: Cuộc gọi và cuộc nói chuyện có thể trở mặt, cứ bật ghi âm luôn: cuộc nói chuyện mình tham gia thì không cần xin phép bên kia trước | … Xem … |
| Mấy tháng sau đó (dòng 7779) | [X] mục 19 phần 8 | Phần 8, mục 19: Kiện tụng có thời hiệu: dân sự 3 năm; lao động 6 tháng hòa giải viên, 1 năm khởi kiện Tòa án; quá hạn đối phương chỉ cần nêu «hết thời hiệu» | … Xem … |
| Sau khi dừng lại, những khoản chi phí có (dòng 8065) | [X] xem mục 37 phần 8 | Phần 8, mục 37: Bị bạo lực mạng: bật chế độ bảo vệ trước, giữ chứng cứ trước, rồi chọn một trong ba đường: báo nền tảng, báo công an hoặc khởi kiện dân sự | …ng an cấp xã/phường hoặc PC02/PA05 thế nào, … |
| Ba trường hợp trách nhiệm còn nặng hơn k (dòng 8073) | [X] xem mục 1 phần 8 | Phần 8, mục 1: Gặp tai nạn giao thông thì trước hết dừng xe, cứu người, báo cảnh sát, đừng bỏ chạy | …024/NĐ-CP và Điều 260 Bộ luật Hình sự 2015, … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8367) | [X] mục 19 phần 8 | Phần 8, mục 19: Kiện tụng có thời hiệu: dân sự 3 năm; lao động 6 tháng hòa giải viên, 1 năm khởi kiện Tòa án; quá hạn đối phương chỉ cần nêu «hết thời hiệu» | … Xem mục 1 phần 19 và … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8369) | [X] mục 41 phần 8 | Phần 8, mục 41: Cuộc gọi và cuộc nói chuyện có thể trở mặt, cứ bật ghi âm luôn: cuộc nói chuyện mình tham gia thì không cần xin phép bên kia trước | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8384) | [X] mục 17 phần 8 | Phần 8, mục 17: Trước khi ký thì đọc hết tờ giấy, không ký thay người khác, không ký vào giấy trắng | … Xem … |

## Phần 9

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 35 (dòng 522) | [X] xem mục 22 phần 9 | Phần 9, mục 22: Đừng bán nội tạng của mình, cũng đừng môi giới tìm người hiến: mua bán bộ phận cơ thể người bị phạt tù 3 đến 7 năm trở lên | … hợp pháp, tiền phạt và trách nhiệm hình sự … |
| Mục 37 (dòng 540) | [X] xem phần 9, mục 13 | Phần 9, mục 13: Mạt chược, bài thì chơi được, nhưng không ăn phần trăm, không làm cái, không đứng ra mở sới thu tiền, không chơi cờ bạc trên mạng | …nh giới pháp luật của đánh bạc tại Việt Nam … |
| Mục 45 (dòng 1963) | [X] xem mục 5 phần 9 | Phần 9, mục 5: «Việc làm thêm» bảo bạn dùng thẻ của mình để nhận tiền, rút tiền mặt, chuyển khoản: cho bao nhiêu tiền hoa hồng cũng không làm | …h vướng tội rửa tiền hoặc tiếp tay lừa đảo, … |
| Mục 27 (dòng 2283) | [X] xem phần 9, mục 4 | Phần 9, mục 4: Video khiêu dâm tự xem thì là chuyện của mình (trừ nội dung liên quan đến người chưa thành niên), đừng gửi vào nhóm, đừng bán «tài nguyên», đừng lập nhóm | … của việc gửi vào nhóm chat, bán tài nguyên … |
| Mục 10 (dòng 2702) | [X] xem phần 9 mục 26 | Phần 9, mục 26: Đừng vì phòng thân mà mua dùi cui rút, thiết bị sốc điện, dao găm, bình xịt hơi cay mang theo người; để trong xe cũng tính là mang theo | …àng trữ, sử dụng trái phép công cụ hỗ trợ) (… |
| Mục 12 (dòng 2720) | [X] xem phần 9 mục 15 | Phần 9, mục 15: Đòi nợ thì không giữ người, không nhốt người, không theo về tận nhà ngồi lì không cho đi | … Vạch đỏ pháp lý khi đi đòi nợ … |
| Mục 38 (dòng 2954) | [X] xem phần 9 mục 21 | Phần 9, mục 21: Đừng làm giả sự cố, đừng phóng đại tổn thất để lừa tiền bảo hiểm: đó là tội lừa đảo bảo hiểm, người làm chứng, người sửa xe, người giám định giúp bạn đều bị tính chung | …ật Hình sự (kể cả người giúp làm chứng giả, … |
| Mục 44 (dòng 3008) | [X] xem mục 15 phần 9 | Phần 9, mục 15: Đòi nợ thì không giữ người, không nhốt người, không theo về tận nhà ngồi lì không cho đi | …ọi 113 hoặc báo Công an cấp xã/phường ngay (… |
| Mục 45 (dòng 3017) | [X] xem phần 9, mục 6 | Phần 9, mục 6: Ai rủ bạn «đóng gói hồ sơ» để vay tiền, chia cho bạn tiền hoa hồng theo số tiền vay: không làm cái nào | …an có thể khiến chính bạn chịu trách nhiệm, … |
| Mục 6 (dòng 3105) | [C] mục 5 phần này | Phần 9, mục 5: «Việc làm thêm» bảo bạn dùng thẻ của mình để nhận tiền, rút tiền mặt, chuyển khoản: cho bao nhiêu tiền hoa hồng cũng không làm | … Xem thêm … |
| Mục 8 (dòng 3123) | [C] mục 16 phần này | Phần 9, mục 16: Không cho mượn căn cước công dân, không dùng căn cước của người khác, cũng không lấy giấy tờ của người khác để đăng ký, mở thẻ, mua vé | …g cho bất cứ ai mượn thẻ ngân hàng, SIM) và … |
| Mục 10 (dòng 3141) | [C] mục 26 phần này | Phần 9, mục 26: Đừng vì phòng thân mà mua dùi cui rút, thiết bị sốc điện, dao găm, bình xịt hơi cay mang theo người; để trong xe cũng tính là mang theo | … hơi cay, dùi cui điện và dao sắc nhọn, xem … |
| Mục 22 (dòng 3249) | [C] mục 6 phần này | Phần 9, mục 6: Ai rủ bạn «đóng gói hồ sơ» để vay tiền, chia cho bạn tiền hoa hồng theo số tiền vay: không làm cái nào | … vì bán nội tạng hay vay «đóng gói hồ sơ» ở … |
| Mục 25 (dòng 3276) | [C] mục 24 phần này | Phần 9, mục 24: Dịch truyện tranh, đăng lại phim điện ảnh và phim truyền hình, chia sẻ tài nguyên ổ đĩa mạng và sách điện tử lậu: không thu tiền cũng là xâm phạm quyền tác giả; gắn quảng cáo, thu phí hội viên thì có thể bị phạt tù | … Xem thêm … |
| Mục 27 (dòng 3294) | [C] mục 14 phần này | Phần 9, mục 14: Không ăn thịt thú rừng, không mua bán và không nuôi động vật được bảo vệ làm thú cưng; lan rừng, bách đá, thanh tùng cũng đừng đào, đừng mua bán | …nặng hơn theo Điều 244 Bộ luật Hình sự (xem … |
| Mục 20 (dòng 3745) | [X] xem thêm mục 24 phần 9 | Phần 9, mục 24: Dịch truyện tranh, đăng lại phim điện ảnh và phim truyền hình, chia sẻ tài nguyên ổ đĩa mạng và sách điện tử lậu: không thu tiền cũng là xâm phạm quyền tác giả; gắn quảng cáo, thu phí hội viên thì có thể bị phạt tù | …i truyền đạt, phân phối tác phẩm trái phép, … |
| Mục 21 (dòng 3968) | [X] xem phần 9 mục 24 | Phần 9, mục 24: Dịch truyện tranh, đăng lại phim điện ảnh và phim truyền hình, chia sẻ tài nguyên ổ đĩa mạng và sách điện tử lậu: không thu tiền cũng là xâm phạm quyền tác giả; gắn quảng cáo, thu phí hội viên thì có thể bị phạt tù | …h sự về phát tán phim ảnh, truyện tranh lậu … |
| Mục 24 (dòng 4274) | [X] xem mục 28 của phần 9 | Phần 9, mục 28: Đi tảo mộ, đốt nương, nấu ăn ngoài trời thì không đốt lửa trong rừng và ven rừng; thấy cháy rừng thì gọi ngay 114 | … Cháy rừng và cháy ngoài trời thì … |
| Mục 36 (dòng 4382) | [X] xem mục 26 phần 9 | Phần 9, mục 26: Đừng vì phòng thân mà mua dùi cui rút, thiết bị sốc điện, dao găm, bình xịt hơi cay mang theo người; để trong xe cũng tính là mang theo | …ười, vì chỉ mang ra khỏi nhà là đã bị phạt, … |
| Mục 9 (dòng 6377) | [X] mục 24 phần 9 | Phần 9, mục 24: Dịch truyện tranh, đăng lại phim điện ảnh và phim truyền hình, chia sẻ tài nguyên ổ đĩa mạng và sách điện tử lậu: không thu tiền cũng là xâm phạm quyền tác giả; gắn quảng cáo, thu phí hội viên thì có thể bị phạt tù | … Xem thêm … |
| Mục 19 (dòng 7054) | [X] xem mục 18 phần 9 | Phần 9, mục 18: Đối phương chưa đủ 16 tuổi thì không được quan hệ tình dục, «đồng ý» không phải là lý do miễn tội | …n chưa đủ tuổi chịu trách nhiệm hình sự thì … |

## Phần 10

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 8 (dòng 1630) | [X] xem phần 10, mục 22 | Phần 10, mục 22: Vợ hoặc chồng lén lấy tiền chung tặng quà lớn cho người livestream, chuyển cho người ngoài hôn nhân: không ly hôn vẫn xin chia tài sản chung được, và kiện đòi lại được tiền đã chuyển cho người ngoài hôn nhân | …ản chung tặng quà số tiền lớn sau lưng bạn, … |
| Mục 24 (dòng 2828) | [X] xem mục 21 phần 10 | Phần 10, mục 21: Đã làm đám cưới, đã mời ăn cỗ thì vẫn phải đi đăng ký kết hôn: không đăng ký thì về pháp luật không phải vợ chồng, người kia mất đi bạn không có quyền thừa kế của vợ hoặc chồng | …không được pháp luật công nhận là vợ chồng, … |
| Mục 25 (dòng 2837) | [X] xem mục 11 phần 10 | Phần 10, mục 11: Bố mẹ góp tiền mua nhà: ngay lúc chuyển khoản hãy ghi rõ là cho hay là vay | …ẹ góp tiền mua nhà là cho vay hay tặng cho, … |
| Mục 43 (dòng 2999) | [X] xem mục 23 phần 10 | Phần 10, mục 23: Vợ chồng có con chưa thành niên ly hôn thì ghi rõ vào thỏa thuận ly hôn con ở với ai, mỗi tháng cấp dưỡng bao nhiêu, thăm nom cách nào và lúc nào: càng ghi cụ thể thì sau ly hôn càng ít phải ra tòa | … Việc nuôi con và cấp dưỡng khi ly hôn … |
| Mục 44 (dòng 3008) | [X] xem mục 12 phần 10 | Phần 10, mục 12: Vợ hoặc chồng vay khoản tiền lớn: bạn không ký, cũng không công nhận sau đó, thì khoản nợ không tự động thành nợ của bạn | … Việc xác định nợ chung của vợ chồng … |
| Mục 4 (dòng 3371) | [C] mục 17 của phần này | Phần 10, mục 17: Coi quan hệ tốt hay xấu là một khoản sức khỏe: cãi nhau thì nói việc chứ đừng nói người, đừng mắng, đừng mỉa mai | …ấu gắn với sức khỏe tốt xấu thế nào thì xem … |
| Mục 13 (dòng 3452) | [C] mục 15 của phần này | Phần 10, mục 15: Tính chi phí rút lui: mọi thủ tục ly hôn đều qua Tòa án và có hòa giải, ly hôn đơn phương phải có căn cứ luật định | … ly hôn tại Tòa án nhân dân khu vực thì xem … |
| Mục 13 (dòng 3452) | [C] mục 21 của phần này | Phần 10, mục 21: Đã làm đám cưới, đã mời ăn cỗ thì vẫn phải đi đăng ký kết hôn: không đăng ký thì về pháp luật không phải vợ chồng, người kia mất đi bạn không có quyền thừa kế của vợ hoặc chồng | … tiệc cưới mà không đăng ký kết hôn thì xem … |
| Mục 15 (dòng 3470) | [C] mục 23 của phần này | Phần 10, mục 23: Vợ chồng có con chưa thành niên ly hôn thì ghi rõ vào thỏa thuận ly hôn con ở với ai, mỗi tháng cấp dưỡng bao nhiêu, thăm nom cách nào và lúc nào: càng ghi cụ thể thì sau ly hôn càng ít phải ra tòa | … về nuôi con, cấp dưỡng và thăm nom thì xem … |
| Mục 17 (dòng 3488) | [C] mục 20 của phần này | Phần 10, mục 20: Quan hệ mắc kẹt trong cãi vã lặp lại và chiến tranh lạnh thì hai người cùng đi trị liệu cặp đôi (trừ trường hợp có bạo lực gia đình): ngồi chờ thì gần như không tự khá lên | …thì hai người cùng đi trị liệu cặp đôi, xem … |
| Mục 17 (dòng 3488) | [C] mục 15 của phần này | Phần 10, mục 15: Tính chi phí rút lui: mọi thủ tục ly hôn đều qua Tòa án và có hòa giải, ly hôn đơn phương phải có căn cứ luật định | …kỹ có nên đi hay không, chi phí rút lui xem … |
| Mục 19 (dòng 3506) | [C] mục 18 phần này | Phần 10, mục 18: Người yêu đồng giới nên tranh thủ lúc cả hai còn minh mẫn mà làm xong hợp đồng ủy quyền và di chúc: về pháp luật hai người không phải vợ chồng, không làm thì không có quyền đại diện và quyền thừa kế | …rõ và lập công chứng di chúc, ủy quyền, xem … |
| Mục 19 (dòng 3506) | [C] mục 15 phần này | Phần 10, mục 15: Tính chi phí rút lui: mọi thủ tục ly hôn đều qua Tòa án và có hòa giải, ly hôn đơn phương phải có căn cứ luật định | …tục ly hôn tại Tòa án nhân dân khu vực, xem … |
| Mục 20 (dòng 3515) | [C] mục 17 phần này | Phần 10, mục 17: Coi quan hệ tốt hay xấu là một khoản sức khỏe: cãi nhau thì nói việc chứ đừng nói người, đừng mắng, đừng mỉa mai | … Cãi nhau thì nói thế nào, xem … |
| Mục 20 (dòng 3515) | [C] mục 15 phần này | Phần 10, mục 15: Tính chi phí rút lui: mọi thủ tục ly hôn đều qua Tòa án và có hòa giải, ly hôn đơn phương phải có căn cứ luật định | … Muốn nghĩ kỹ xem có nên rời đi không, xem … |
| Mục 21 (dòng 3524) | [C] mục 13 phần này | Phần 10, mục 13: Đăng ký kết hôn tại UBND cấp xã hoặc qua Cổng Dịch vụ công Quốc gia bằng Thẻ căn cước/VNeID, không cần sổ hộ khẩu giấy, công dân trong nước được miễn lệ phí | … thủ tục và giấy tờ xem … |
| Mục 22 (dòng 3533) | [C] mục 15 phần này | Phần 10, mục 15: Tính chi phí rút lui: mọi thủ tục ly hôn đều qua Tòa án và có hòa giải, ly hôn đơn phương phải có căn cứ luật định | … tục ly hôn tại Tòa án nhân dân khu vực xem … |
| Mục 22 (dòng 3533) | [C] mục 10 phần này | Phần 10, mục 10: Khoản tiền khi kết hôn: xem quy tắc mặc định của pháp luật trước, rồi mới quyết có cần thỏa thuận bằng văn bản hay không | … Những khoản nào tính là tài sản chung xem … |
| Mục 22 (dòng 3533) | [C] mục 12 phần này | Phần 10, mục 12: Vợ hoặc chồng vay khoản tiền lớn: bạn không ký, cũng không công nhận sau đó, thì khoản nợ không tự động thành nợ của bạn | … Vợ hoặc chồng vay tiền bên ngoài xem … |
| Mục 23 (dòng 3542) | [C] mục 15 phần này | Phần 10, mục 15: Tính chi phí rút lui: mọi thủ tục ly hôn đều qua Tòa án và có hòa giải, ly hôn đơn phương phải có căn cứ luật định | … tục ly hôn tại Tòa án nhân dân khu vực xem … |
| Mục 10 (dòng 6824) | [X] xem phần 10, mục 23 | Phần 10, mục 23: Vợ chồng có con chưa thành niên ly hôn thì ghi rõ vào thỏa thuận ly hôn con ở với ai, mỗi tháng cấp dưỡng bao nhiêu, thăm nom cách nào và lúc nào: càng ghi cụ thể thì sau ly hôn càng ít phải ra tòa | … Việc sắp xếp nuôi con … |
| II. Số liệu và nguồn của từng khoản (dòng 7857) | [X] xem mục 18 của phần 10 | Phần 10, mục 18: Người yêu đồng giới nên tranh thủ lúc cả hai còn minh mẫn mà làm xong hợp đồng ủy quyền và di chúc: về pháp luật hai người không phải vợ chồng, không làm thì không có quyền đại diện và quyền thừa kế | …thế được giám hộ nếu mất năng lực hành vi), … |
| Trước khi quyết định: sổ quan hệ con ngư (dòng 8341) | [X] mục 6 phần 10 | Phần 10, mục 6: Yêu xa không kém yêu cùng thành phố, cái khó thật sự là ba tháng đầu sau khi chuyển về ở chung | … Xem … |

## Phần 11

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 1 (dòng 2387) | [X] xem phần 11, mục 12 | Phần 11, mục 12: Đã ký thỏa thuận bảo mật hoặc không cạnh tranh: giữ bản gốc hợp đồng và bằng chứng trả tiền hỗ trợ; tranh chấp xử lý theo Điều 21 BLLĐ 2019 và thỏa thuận đã ký | … Thỏa thuận bảo mật, không cạnh tranh … |
| Mục 10 (dòng 4598) | [X] xem mục 19 phần 11 | Phần 11, mục 19: Đừng dựng «trạm trung chuyển AI» bán lại trái phép API mô hình lớn: dễ vi phạm Đ.288, Đ.290 BLHS 2015, Luật 71/2025/QH15 và Luật Viễn thông 24/2023/QH15 | …ó rủi ro hình sự theo Bộ luật Hình sự 2015, … |
| Mục 11 (dòng 6394) | [X] mục 16 phần 11 | Phần 11, mục 16: Website, app đưa lên mạng tại Việt Nam phải xin phép hoặc thông báo đúng loại hình (trang tổng hợp, MXH theo NĐ 147/2024; TMĐT theo Luật 122/2025) và lưu nhật ký, dữ liệu theo quy định | …vn> (xem thêm mục 4 phần này và … |
| Mục 12 (dòng 6404) | [X] xem mục 16 phần 11 | Phần 11, mục 16: Website, app đưa lên mạng tại Việt Nam phải xin phép hoặc thông báo đúng loại hình (trang tổng hợp, MXH theo NĐ 147/2024; TMĐT theo Luật 122/2025) và lưu nhật ký, dữ liệu theo quy định | …t ký hệ thống cần lưu đầy đủ theo quy định (… |
| Ngay hôm đó: trước khi ký (dòng 7738) | [X] mục 7 phần 11 | Phần 11, mục 7: Khi nghỉ việc, không mang theo mã nguồn, danh sách khách hàng và tài liệu kỹ thuật, không tải lên ổ lưu trữ cá nhân, không dùng lại ở công ty sau | … Xem … |
| Ngay hôm đó: trước khi ký (dòng 7739) | [X] mục 6 phần 11 | Phần 11, mục 6: Khi nghỉ việc thì bàn giao sạch tài khoản và quyền hạn, không xóa kho dữ liệu, không để lại cửa sau, không đổi mật khẩu khóa hệ thống, kể cả khi công ty nợ tiền bạn | … Xem … |
| Tuần đầu (dòng 7757) | [X] mục 12 phần 11 | Phần 11, mục 12: Đã ký thỏa thuận bảo mật hoặc không cạnh tranh: giữ bản gốc hợp đồng và bằng chứng trả tiền hỗ trợ; tranh chấp xử lý theo Điều 21 BLLĐ 2019 và thỏa thuận đã ký | … Xem … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8363) | [X] mục 12 phần 11 | Phần 11, mục 12: Đã ký thỏa thuận bảo mật hoặc không cạnh tranh: giữ bản gốc hợp đồng và bằng chứng trả tiền hỗ trợ; tranh chấp xử lý theo Điều 21 BLLĐ 2019 và thỏa thuận đã ký | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8375) | [X] mục 6 phần 11 | Phần 11, mục 6: Khi nghỉ việc thì bàn giao sạch tài khoản và quyền hạn, không xóa kho dữ liệu, không để lại cửa sau, không đổi mật khẩu khóa hệ thống, kể cả khi công ty nợ tiền bạn | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8376) | [X] mục 7 phần 11 | Phần 11, mục 7: Khi nghỉ việc, không mang theo mã nguồn, danh sách khách hàng và tài liệu kỹ thuật, không tải lên ổ lưu trữ cá nhân, không dùng lại ở công ty sau | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8388) | [X] mục 13 phần 11 | Phần 11, mục 13: Code viết trong giờ làm, bằng tài nguyên của công ty thì thuộc về công ty; dự án mã nguồn mở của mình thì làm bằng thời gian và thiết bị của mình, không trộn code của công ty | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8389) | [X] mục 12 phần 11 | Phần 11, mục 12: Đã ký thỏa thuận bảo mật hoặc không cạnh tranh: giữ bản gốc hợp đồng và bằng chứng trả tiền hỗ trợ; tranh chấp xử lý theo Điều 21 BLLĐ 2019 và thỏa thuận đã ký | … Xem … |

## Phần 12

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 6 (dòng 1612) | [X] tại phần 12, mục 26 | Phần 12, mục 26: Muốn gom tiền làm ăn thì chỉ tìm người thân, bạn bè và nhân viên nói chuyện trực tiếp, không đăng lên mạng xã hội hay nhóm chat để công khai kêu gọi góp tiền, cũng đừng để người thân, bạn bè đi kéo thêm người khác hộ bạn | …vay tiền hoặc gọi vốn xem ranh giới pháp lý … |
| Mục 31 (dòng 1837) | [X] xem phần 12, mục 8 đến 11 | Phần 12, mục 8: Làm thực phẩm trước hết xem mình thuộc nhóm nào: sản xuất và dịch vụ ăn uống phải có giấy chứng nhận ATTP, bán đồ bao gói sẵn hoặc nhỏ lẻ được miễn nhưng vẫn phải tự công bố và bảo đảm nguồn gốc | …nh về tự làm thực phẩm bán và nhãn hàng hóa … |
| Mục 31 (dòng 1837) | [X] xem phần 12, mục 8 đến 11 | Phần 12, mục 9: Bán thực phẩm đóng gói sẵn thì soát nhãn trước: ngày sản xuất, hạn dùng, bảng thành phần phải ghi đủ theo quy định | …nh về tự làm thực phẩm bán và nhãn hàng hóa … |
| Mục 31 (dòng 1837) | [X] xem phần 12, mục 8 đến 11 | Phần 12, mục 10: Thực phẩm thường không được nói chữa được bệnh: nhãn, tờ hướng dẫn, quảng cáo và lời nói trên livestream đều tính | …nh về tự làm thực phẩm bán và nhãn hàng hóa … |
| Mục 31 (dòng 1837) | [X] xem phần 12, mục 8 đến 11 | Phần 12, mục 11: Nghề thực phẩm có vạch hình sự: dùng chất cấm, bán thịt chết bệnh từ 10 triệu đồng hoặc làm ngộ độc từ 5 người trở lên có thể bị phạt tù 1–5 năm | …nh về tự làm thực phẩm bán và nhãn hàng hóa … |
| Mục 36 (dòng 1882) | [X] xem phần 12 mục 9 | Phần 12, mục 9: Bán thực phẩm đóng gói sẵn thì soát nhãn trước: ngày sản xuất, hạn dùng, bảng thành phần phải ghi đủ theo quy định | …phẩm bao gói sẵn thì phải ghi nhãn thế nào, … |
| Mục 3 (dòng 2639) | [X] xem phần 12 mục 24 | Phần 12, mục 24: Trước khi bỏ tiền thuê người vận hành hộ cửa hàng online, đi học lớp đào tạo mở shop hay làm «không có nguồn hàng», hỏi rõ sau đó còn phải đóng thêm tiền không và doanh số từ đâu ra | … bẫy thuê vận hành hộ gian hàng trực tuyến, … |
| Mục 6 (dòng 3833) | [C] mục 3 của phần này | Phần 12, mục 3: Chọn đúng loại hình trước khi khai trương: hộ kinh doanh cá thể và thành viên hợp danh phải trả đến cùng, chỉ công ty trách nhiệm hữu hạn mới «hữu hạn» | … xem … |
| Mục 6 (dòng 3833) | [C] mục 7 của phần này | Phần 12, mục 7: Nghề cần giấy phép thì chưa có giấy không khai trương | … xem … |
| Mục 12 (dòng 3887) | [C] mục 23 của phần này | Phần 12, mục 23: Lỗ rồi thì rút lui theo đúng thủ tục: làm hồ sơ giải thể hoặc chấm dứt hoạt động khi hết nợ, mất khả năng thanh toán thì nộp đơn phá sản, đừng bỏ mặc | … Thủ tục rút lui đúng quy định xem … |
| Mục 14 (dòng 3905) | [C] mục 25 của phần này | Phần 12, mục 25: Doanh nghiệp phải nộp báo cáo tài chính năm và quyết toán thuế chậm nhất 90 ngày sau kết thúc năm tài chính; nộp điện tử hoàn toàn miễn phí, ai gọi điện đòi thu phí «báo cáo năm» là lừa đảo | …doanh đòi tiền làm báo cáo năm tương tự xem … |
| Mục 19 (dòng 3950) | [C] mục 20 và 21 của phần này | Phần 12, mục 20: Nhập mỗi lô hàng thì giữ chứng từ và thông tin nhà cung cấp của lô đó, giá nhập thấp hơn hẳn giá thị trường thì không nhập: hàng giả do nhân viên nhập, khi tính là tội của công ty thì người bị kết án vẫn là ông chủ | …ng nhãn hiệu và hình ảnh của người khác xem … |
| Mục 19 (dòng 3950) | [C] mục 20 và 21 của phần này | Phần 12, mục 21: Hình trên hàng hóa, bao bì, nhãn treo và ảnh quảng cáo thì hoặc tự làm hoặc mua quyền dùng; đổi màu, thêm biểu tượng không tính là «đã sửa rồi» | …ng nhãn hiệu và hình ảnh của người khác xem … |
| Mục 23 (dòng 3986) | [C] mục 25 của phần này | Phần 12, mục 25: Doanh nghiệp phải nộp báo cáo tài chính năm và quyết toán thuế chậm nhất 90 ngày sau kết thúc năm tài chính; nộp điện tử hoàn toàn miễn phí, ai gọi điện đòi thu phí «báo cáo năm» là lừa đảo | … Quy định về nộp báo cáo tài chính năm xem … |
| Mục 24 (dòng 3995) | [C] mục 5 của phần này | Phần 12, mục 5: Trước khi nhận nhượng quyền, lấy Bản giới thiệu thông tin trước 15 ngày làm việc, tra đăng ký Bộ Công Thương (nếu từ nước ngoài) và tự ghi điều khoản rút lui vào hợp đồng | …yền thương mại để thu tiền thì tra cứu theo … |
| Mục 25 (dòng 4004) | [C] mục 14 của phần này | Phần 12, mục 14: Ai tự xưng cơ quan thuế, gọi điện hay nhắn tin giục bạn cài ứng dụng lạ hoặc chuyển tiền vào tài khoản chỉ định đều là lừa đảo; thủ tục thuế chỉ đi qua Cổng Thuế điện tử (thuedientu.gdt.gov.vn) và eTax Mobile | …hiêu lừa giả danh cơ quan thuế tương tự xem … |
| Mục 26 (dòng 4013) | [C] mục 28 của phần này | Phần 12, mục 28: Mấy người góp vốn mở cửa hàng thì trước khi khai trương phải viết thành văn bản thỏa thuận về góp vốn, chia lợi nhuận, ai quyết định, ai nhận lương và rút ra thế nào | …h nghiệp, ký hợp đồng hợp tác minh bạch như … |
| Mục 27 (dòng 4022) | [C] mục 7 và mục 8 của phần này | Phần 12, mục 7: Nghề cần giấy phép thì chưa có giấy không khai trương | … Các giấy phép cần xin xem … |
| Mục 27 (dòng 4022) | [C] mục 7 và mục 8 của phần này | Phần 12, mục 8: Làm thực phẩm trước hết xem mình thuộc nhóm nào: sản xuất và dịch vụ ăn uống phải có giấy chứng nhận ATTP, bán đồ bao gói sẵn hoặc nhỏ lẻ được miễn nhưng vẫn phải tự công bố và bảo đảm nguồn gốc | … Các giấy phép cần xin xem … |
| Mục 28 (dòng 4031) | [C] mục 3 của phần này | Phần 12, mục 3: Chọn đúng loại hình trước khi khai trương: hộ kinh doanh cá thể và thành viên hợp danh phải trả đến cùng, chỉ công ty trách nhiệm hữu hạn mới «hữu hạn» | …ải chịu trách nhiệm bằng tài sản riêng, xem … |
| Mục 1 (dòng 4634) | [X] xem mục 27 phần 12 | Phần 12, mục 27: Thuê mặt bằng mở cửa hàng thì kiểm tra công năng trước khi ký hợp đồng: cấm dùng căn hộ chung cư để kinh doanh, còn nhà ở riêng lẻ phải đạt chuẩn phòng cháy chữa cháy và môi trường | …, mảng ăn uống có xin được giấy phép không, … |
| Mục 11 (dòng 4721) | [X] xem thêm phần 12, mục 15 | Phần 12, mục 15: Thu tiền thì ghi «đặt cọc» chứ đừng ghi «trả trước», phạt vi phạm ghi rõ số tiền, cho trả chậm thì xét như cho vay | … Cách ghi thỏa thuận đặt cọc … |
| Mục 20 (dòng 5317) | [X] xem mục 16 phần 12 | Phần 12, mục 16: Nhận người vào làm việc từ đủ 1 tháng trở lên phải ký hợp đồng lao động bằng văn bản và đăng ký bảo hiểm xã hội bắt buộc trong 30 ngày | … lao động về nghĩa vụ ký hợp đồng đúng hạn, … |
| Mục 16 (dòng 7229) | [X] ở phần 12, mục 1 | Phần 12, mục 1: Chỉ khởi nghiệp bằng số tiền lỗ được, không đụng vào gia sản, không vay để khai trương | … Lập trường của sách … |

## Phần 13

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 26 (dòng 441) | [X] xem mục 12 phần 13 | Phần 13, mục 12: Chảy máu nhiều thì trước hết lấy tay ấn chặt vết thương, tay chân ấn không cầm được thì buộc garô, đồng thời gọi 115 | … Cách dùng garô … |
| Mục 33 (dòng 504) | [X] xem mục 19 phần 13 | Phần 13, mục 19: Máy báo khí CO kêu, hoặc cả nhà cùng đau đầu buồn nôn, thì ra khỏi nhà trước rồi mới gọi điện | … xử trí tại chỗ khi ngộ độc carbon monoxide … |
| Mục 33 (dòng 504) | [X] xem mục 20 phần 13 | Phần 13, mục 20: Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh thì trước hết đừng gây nôn, mang theo chai lọ đi khám ngay; nếu bắn vào mắt hoặc da thì xả nhiều nước sạch ít nhất 15 phút | …ây nôn, mang theo chai thuốc đến bệnh viện, … |
| Mục 34 (dòng 513) | [X] xem mục 11 phần 13 | Phần 13, mục 11: Một chân đột nhiên sưng lên, căng, ấn vào đau — đi khám càng sớm càng tốt; nếu thêm đột nhiên không thở nổi hoặc đau ngực thì gọi 115 ngay | …Huyết khối tĩnh mạch sâu và thuyên tắc phổi … |
| Mục 38 (dòng 549) | [X] xem phần 13, mục 38 | Phần 13, mục 38: Có thể đã phơi nhiễm HIV: trong 72 giờ đi lấy thuốc dự phòng, càng sớm càng tốt | … Nếu đã xảy ra hành vi nguy cơ, cách cứu … |
| Mục 41 (dòng 576) | [X] xem mục 25 của phần 13 | Phần 13, mục 25: Thấy người đuối nước thì trước hết gọi người và gọi 114/115, đưa sào, ném vật nổi, bản thân không xuống nước | … cách làm … |
| Mục 42 (dòng 585) | [X] xem mục 12 của phần 13 | Phần 13, mục 12: Chảy máu nhiều thì trước hết lấy tay ấn chặt vết thương, tay chân ấn không cầm được thì buộc garô, đồng thời gọi 115 | …lớn, trước hết bạn phải ấn chặt vết thương, … |
| Mục 42 (dòng 585) | [X] xem mục 47 của phần 13 | Phần 13, mục 47: Ngón tay, ngón chân bị đứt lìa: trước hết ép chặt vết thương để cầm máu, phần đứt bọc gạc ẩm cho vào túi kín, đặt túi vào nước đá, đến bệnh viện có khoa phẫu thuật bàn tay | …ngón tay bị cắt đứt, cách bảo quản phần đứt … |
| Mục 44 (dòng 603) | [X] xem phần 13, mục 3 | Phần 13, mục 3: Đột nhiên méo miệng, một bên cánh tay mất sức, nói không rõ thì gọi ngay 115, đừng chờ, đừng tự lái xe đi | …ang uống thuốc hay không cũng gọi 115 ngay, … |
| Mục 46 (dòng 621) | [X] xem phần 13, mục 1 | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | … người đó không thở bình thường thì ép tim, … |
| Mục 46 (dòng 621) | [X] phần 13, mục 25 | Phần 13, mục 25: Thấy người đuối nước thì trước hết gọi người và gọi 114/115, đưa sào, ném vật nổi, bản thân không xuống nước | …i lạ thì cách làm đều như nhau, lý lẽ giống … |
| Mục 47 (dòng 630) | [X] xem mục 49 phần 13 | Phần 13, mục 49: Phân trở nên đen, dính bồn cầu như hắc ín thì trong ngày đi cấp cứu; chóng mặt, vã mồ hôi lạnh hoặc nôn ra máu thì gọi 115 | … như hắc ín thì đi cấp cứu ngay trong ngày, … |
| Mục 16 (dòng 2184) | [X] xem phần 13, mục 6 | Phần 13, mục 6: Một mắt vừa căng vừa đau, đỏ, nhìn đèn thấy một vòng cầu vồng, kèm đau đầu, buồn nôn, nôn — trong ngày đi cấp cứu mắt | …y, nên ngay hôm đó bạn phải đi cấp cứu mắt, … |
| Mục 30 (dòng 2310) | [X] xem phần 13, mục 41 | Phần 13, mục 41: Nghi gãy xương thì đừng cử động chỗ đó nữa, đỡ lấy, giữ yên, chườm lạnh không quá 20 phút, đừng tự nắn chỉnh | … Vừa ngã, nghi gãy xương thì làm gì, … |
| Mục 31 (dòng 2319) | [X] phần 13, mục 3 | Phần 13, mục 3: Đột nhiên méo miệng, một bên cánh tay mất sức, nói không rõ thì gọi ngay 115, đừng chờ, đừng tự lái xe đi | … Xem … |
| Mục 31 (dòng 2319) | [X] phần 13, mục 7 | Phần 13, mục 7: Ngực đau như bị đè, tức, thắt chặt quá 15 phút không đỡ, hoặc lúc đau ra mồ hôi lạnh, buồn nôn, không thở nổi — gọi 115, đừng tự gắng chịu cũng đừng tự lái xe | … 3 (méo miệng, một bên cánh tay mất sức) và … |
| Mục 11 (dòng 2711) | [X] xem phần 13 mục 37 | Phần 13, mục 37: Bắt gặp một đám đánh nhau thì lùi ra bỏ đi, đừng lên can, đừng đứng xem, đừng nhặt hung khí dưới đất; muốn báo công an thì lùi tới khoảng cách an toàn rồi gọi 113 | …o cuộc ẩu đả giữa người lạ có rủi ro riêng, … |
| Mục 30 (dòng 2882) | [X] xem mục 13 phần 13 | Phần 13, mục 13: Bị chó, mèo cắn hoặc cào rách da thì trước hết xả nước xà phòng và nước chảy thay nhau 15 phút, trong ngày đi tiêm vaccine | … Bị chó cắn xử lý y tế thế nào, … |
| Mục 31 (dòng 2891) | [X] xem phần 13 mục 42 | Phần 13, mục 42: Bị xâm hại tình dục: trước hết đến nơi an toàn rồi gọi 113 (trẻ dưới 16 tuổi gọi thêm 111); trước khi khám thương đừng tắm, đừng giặt quần áo, đừng dọn phòng, trong 72 giờ phải đến bệnh viện | …nhân bị xâm hại tình dục, việc cần làm ngay … |
| Mục 43 (dòng 2999) | [X] xem mục 37 phần 13 | Phần 13, mục 37: Bắt gặp một đám đánh nhau thì lùi ra bỏ đi, đừng lên can, đừng đứng xem, đừng nhặt hung khí dưới đất; muốn báo công an thì lùi tới khoảng cách an toàn rồi gọi 113 | …ng tự xông vào can ngăn đám đông đánh nhau (… |
| Mục 23 (dòng 3258) | [X] mục 38 phần 13 | Phần 13, mục 38: Có thể đã phơi nhiễm HIV: trong 72 giờ đi lấy thuốc dự phòng, càng sớm càng tốt | … bệnh tình dục và HIV, xem mục 30 phần 1 và … |
| Mục 1 (dòng 4067) | [C] mục 44 của phần này | Phần 13, mục 44: Em bé dưới 1 tuổi không phản ứng, không thở bình thường: bật loa ngoài gọi 115, làm hồi sức tim phổi cho em bé, ép tim 30 lần, thổi ngạt 2 lần | …ẻ dưới 1 tuổi làm khác, phải thổi ngạt, xem … |
| Mục 2 (dòng 4076) | [C] mục 10 của phần này | Phần 13, mục 10: Người già va đầu xong, hai ba tuần đến vài tháng sau đi không vững, chậm chạp, buồn ngủ hoặc yếu một bên — đi chụp CT sọ não | …iệu chứng muộn sau khi người già va đầu xem … |
| Mục 2 (dòng 4076) | [C] mục 39 của phần này | Phần 13, mục 39: Cứu người mà bị thương, lại phải bỏ tiền: Việt Nam không có chế định «kiến nghĩa dũng vi» hay quỹ bảo đảm riêng, chủ yếu dùng BHYT cá nhân và đòi bồi thường dân sự | … Chuyện tiền khi cứu người mà bị thương xem … |
| Mục 16 (dòng 4202) | [C] mục 2 của phần này | Phần 13, mục 2: Người già té ngã, có người ngã xuống: trước hết ngồi xổm xuống gọi họ, gọi 115, đừng vội đỡ người lên; bỏ mặc không cứu có thể phạm tội theo luật Việt Nam | … nhiệm dân sự (Điều 184 Bộ luật Dân sự, xem … |
| Mục 18 (dòng 4217) | [C] mục 1 của phần này | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | …ở bình thường thì làm hồi sức tim phổi theo … |
| Mục 26 (dòng 4292) | [C] mục 43 của phần này | Phần 13, mục 43: Em bé dưới 1 tuổi bị nghẹn, khóc không ra tiếng: cho nằm sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm thay phiên, đừng ấn bụng | …đủ 1 tuổi thì không ấn bụng mà ấn ngực, xem … |
| Mục 28 (dòng 4306) | [C] mục 1 của phần này | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | …nh thường thì bạn làm hồi sức tim phổi theo … |
| Mục 28 (dòng 4307) | [C] mục 1 của phần này | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | … tim hay không và phán đoán thế nào thì xem … |
| Mục 37 (dòng 4391) | [C] mục 2 của phần này | Phần 13, mục 2: Người già té ngã, có người ngã xuống: trước hết ngồi xổm xuống gọi họ, gọi 115, đừng vội đỡ người lên; bỏ mặc không cứu có thể phạm tội theo luật Việt Nam | …dẫn đến chết người thì xem xét Điều 132 tại … |
| Mục 37 (dòng 4391) | [C] mục 36 của phần này | Phần 13, mục 36: Ở nơi hoang vắng bị người lạ đòi tiền thì đưa tiền cho họ, không động tay, nhớ đặc điểm, thoát thân rồi gọi 113 hoặc trình báo công an | …mục 10 phần 8, bị người lạ đòi tiền thì xem … |
| Mục 37 (dòng 4391) | [C] mục 39 của phần này | Phần 13, mục 39: Cứu người mà bị thương, lại phải bỏ tiền: Việt Nam không có chế định «kiến nghĩa dũng vi» hay quỹ bảo đảm riêng, chủ yếu dùng BHYT cá nhân và đòi bồi thường dân sự | … bạc sau khi cứu người mà bị thương thì xem … |
| Mục 42 (dòng 4431) | [C] mục 38 của phần này | Phần 13, mục 38: Có thể đã phơi nhiễm HIV: trong 72 giờ đi lấy thuốc dự phòng, càng sớm càng tốt | …y tế, việc kê đơn do bác sĩ quyết định, xem … |
| Mục 43 (dòng 4445) | [C] mục 26 của phần này | Phần 13, mục 26: Có người bị nghẹn không nói ra tiếng: người từ 1 tuổi trở lên thì đứng ra sau lưng làm 5 lần vỗ lưng và 5 lần thúc bụng; ngã xuống thì làm hồi sức tim phổi | …và người lớn thì chuyển sang thúc bụng, xem … |
| Mục 43 (dòng 4445) | [C] mục 44 của phần này | Phần 13, mục 44: Em bé dưới 1 tuổi không phản ứng, không thở bình thường: bật loa ngoài gọi 115, làm hồi sức tim phổi cho em bé, ép tim 30 lần, thổi ngạt 2 lần | … Bé mất phản ứng rồi thì làm thế nào, xem … |
| Mục 44 (dòng 4454) | [C] mục 1 của phần này | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | … So với … |
| Mục 44 (dòng 4454) | [C] mục 43 của phần này | Phần 13, mục 43: Em bé dưới 1 tuổi bị nghẹn, khóc không ra tiếng: cho nằm sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm thay phiên, đừng ấn bụng | … xem … |
| Mục 45 (dòng 4463) | [C] mục 26 của phần này | Phần 13, mục 26: Có người bị nghẹn không nói ra tiếng: người từ 1 tuổi trở lên thì đứng ra sau lưng làm 5 lần vỗ lưng và 5 lần thúc bụng; ngã xuống thì làm hồi sức tim phổi | …ổ họng, không thở được thì xử lý trước theo … |
| Mục 45 (dòng 4463) | [C] mục 20 của phần này | Phần 13, mục 20: Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh thì trước hết đừng gây nôn, mang theo chai lọ đi khám ngay; nếu bắn vào mắt hoặc da thì xả nhiều nước sạch ít nhất 15 phút | … Uống nhầm chất tẩy rửa, thuốc thì xem … |
| Mục 46 (dòng 4472) | [C] mục 2 của phần này | Phần 13, mục 2: Người già té ngã, có người ngã xuống: trước hết ngồi xổm xuống gọi họ, gọi 115, đừng vội đỡ người lên; bỏ mặc không cứu có thể phạm tội theo luật Việt Nam | … lý do xem … |
| Mục 46 (dòng 4472) | [C] mục 28 của phần này | Phần 13, mục 28: Run, nói không rõ lời, đi lảo đảo là hạ thân nhiệt: thay quần áo ướt, bọc lại, làm ấm thân trước, cho uống đồ ngọt nóng và không cho uống rượu | … cách ủ ấm xem … |
| Mục 47 (dòng 4481) | [C] mục 12 của phần này | Phần 13, mục 12: Chảy máu nhiều thì trước hết lấy tay ấn chặt vết thương, tay chân ấn không cầm được thì buộc garô, đồng thời gọi 115 | …chảy máu không cầm được, cách buộc garô xem … |
| Mục 8 (dòng 5003) | [X] xem mục 11 phần 13 | Phần 13, mục 11: Một chân đột nhiên sưng lên, căng, ấn vào đau — đi khám càng sớm càng tốt; nếu thêm đột nhiên không thở nổi hoặc đau ngực thì gọi 115 ngay | …ên thì xử lý theo huyết khối tĩnh mạch sâu, … |
| Mục 13 (dòng 5048) | [X] xem phần 13, mục 10 | Phần 13, mục 10: Người già va đầu xong, hai ba tuần đến vài tháng sau đi không vững, chậm chạp, buồn ngủ hoặc yếu một bên — đi chụp CT sọ não | …ên chậm chạp, đi không vững là chuyện khác, … |
| Mục 10 (dòng 5227) | [X] xem phần 13 mục 21 | Phần 13, mục 21: Hóa chất axit, kiềm bắn lên người thì lập tức cởi bỏ quần áo bị nhiễm, xả bằng nhiều nước sạch đang chảy, với mắt phải banh mi mắt ra xả, xả đủ thời gian rồi mới đi | …ch xử lý tại chỗ khi hóa chất bắn vào người … |
| Mục 12 (dòng 5479) | [X] xem mục 43 của phần 13 | Phần 13, mục 43: Em bé dưới 1 tuổi bị nghẹn, khóc không ra tiếng: cho nằm sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm thay phiên, đừng ấn bụng | … bé dưới 1 tuổi … |
| Mục 12 (dòng 5479) | [X] xem mục 26 của phần 13 | Phần 13, mục 26: Có người bị nghẹn không nói ra tiếng: người từ 1 tuổi trở lên thì đứng ra sau lưng làm 5 lần vỗ lưng và 5 lần thúc bụng; ngã xuống thì làm hồi sức tim phổi | … không khóc ra tiếng), bé từ 1 tuổi trở lên … |
| Mục 17 (dòng 5524) | [X] xem mục 14 phần 13 | Phần 13, mục 14: Bị bỏng thì lập tức xả nước mát đang chảy 20 phút, đừng bôi kem đánh răng hay nước tương | … Bị bỏng rồi thì xối nước lạnh trước, … |
| Mục 11 (dòng 5758) | [X] xem mục 46 phần 13 | Phần 13, mục 46: Có người say rượu: cho nằm nghiêng, có người trông liên tục, đừng để họ ngủ một mình; gọi không tỉnh, thở chậm hoặc không đều, co giật, người lạnh thì gọi 115 | … Cách trông nom người bạn đã say, … |
| Mục 6 (dòng 6788) | [X] xem phần 13, mục 1 | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | …ì sao «trong nhà có người» lại đáng giá thì … |
| Mục 14 (dòng 6860) | [X] xem phần 13, mục 42 | Phần 13, mục 42: Bị xâm hại tình dục: trước hết đến nơi an toàn rồi gọi 113 (trẻ dưới 16 tuổi gọi thêm 111); trước khi khám thương đừng tắm, đừng giặt quần áo, đừng dọn phòng, trong 72 giờ phải đến bệnh viện | …u khi bị xâm hại tình dục thì làm gì trước, … |
| Mục 19 (dòng 7054) | [X] xem mục 42 phần 13 | Phần 13, mục 42: Bị xâm hại tình dục: trước hết đến nơi an toàn rồi gọi 113 (trẻ dưới 16 tuổi gọi thêm 111); trước khi khám thương đừng tắm, đừng giặt quần áo, đừng dọn phòng, trong 72 giờ phải đến bệnh viện | …ch thì đừng tắm cho con, đừng thay quần áo, … |
| Mục 21 (dòng 7072) | [X] xem phần 13, mục 10 | Phần 13, mục 10: Người già va đầu xong, hai ba tuần đến vài tháng sau đi không vững, chậm chạp, buồn ngủ hoặc yếu một bên — đi chụp CT sọ não | … già bị đập đầu vài tuần sau mới có vấn đề, … |
| Phần 34 (dòng 7592) | [X] xem phần 13, mục 20 | Phần 13, mục 20: Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh thì trước hết đừng gây nôn, mang theo chai lọ đi khám ngay; nếu bắn vào mắt hoặc da thì xả nhiều nước sạch ít nhất 15 phút | …uốc hoặc chất tẩy rửa thì trước hết làm gì, … |
| Mục 6 (dòng 7648) | [X] xem phần 13, mục 49 | Phần 13, mục 49: Phân trở nên đen, dính bồn cầu như hắc ín thì trong ngày đi cấp cứu; chóng mặt, vã mồ hôi lạnh hoặc nôn ra máu thì gọi 115 | … cách làm … |
| Mục 10 (dòng 7684) | [X] xem phần 13, mục 20 | Phần 13, mục 20: Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh thì trước hết đừng gây nôn, mang theo chai lọ đi khám ngay; nếu bắn vào mắt hoặc da thì xả nhiều nước sạch ít nhất 15 phút | …hai lọ khác, và để ở chỗ trẻ không với tới, … |
| Mục 11 (dòng 7693) | [X] xem phần 13, mục 46 | Phần 13, mục 46: Có người say rượu: cho nằm nghiêng, có người trông liên tục, đừng để họ ngủ một mình; gọi không tỉnh, thở chậm hoặc không đều, co giật, người lạnh thì gọi 115 | … Cách trông nom người say rượu thì … |
| II. Bộ ba món chữa cháy (dòng 7980) | [X] xem mục 24 phần 13 | Phần 13, mục 24: Gặp cháy nhà thì bò sát đất, sờ cửa rồi mới mở, cửa nóng thì đừng mở; đi cầu thang bộ chứ không đi thang máy, ra được rồi thì đừng quay lại | …mở, đi cầu thang bộ chứ không đi thang máy) … |
| III. Trong túi sơ cứu để gì (dòng 7988) | [X] xem mục 12 phần 13 | Phần 13, mục 12: Chảy máu nhiều thì trước hết lấy tay ấn chặt vết thương, tay chân ấn không cầm được thì buộc garô, đồng thời gọi 115 | …vì sao «không nới ra để cho máu lưu thông», … |
| III. Trong túi sơ cứu để gì (dòng 7990) | [X] xem mục 14 phần 13 | Phần 13, mục 14: Bị bỏng thì lập tức xả nước mát đang chảy 20 phút, đừng bôi kem đánh răng hay nước tương | …hỉ làm một việc là xả nước máy mát 20 phút, … |
| III. Trong túi sơ cứu để gì (dòng 7993) | [X] xem mục 15 phần 13 | Phần 13, mục 15: Đột nhiên nổi mẩn khắp người, không thở nổi hoặc choáng váng thì xử lý như sốc phản vệ, gọi ngay 115 và nói rõ | … Đây là thuốc kê đơn, phải xin bác sĩ kê, … |
| Trên đường thấy người lạ gặp chuyện, bỏ  (dòng 8040) | [X] mục 2 phần 13 | Phần 13, mục 2: Người già té ngã, có người ngã xuống: trước hết ngồi xổm xuống gọi họ, gọi 115, đừng vội đỡ người lên; bỏ mặc không cứu có thể phạm tội theo luật Việt Nam | …Đây là bản bài dài của … |
| Khi quyết định dừng lại, cách làm đỡ tốn (dòng 8078) | [X] xem mục 1 phần 13 | Phần 13, mục 1: Có người ngã xuống, gọi không đáp, không thở bình thường thì lập tức ép tim ngoài lồng ngực, nhờ người xung quanh gọi 115 và tìm AED | …thở bình thường thì ép tim ngoài lồng ngực, … |
| Khi quyết định dừng lại, cách làm đỡ tốn (dòng 8081) | [X] xem mục 39 phần 13 | Phần 13, mục 39: Cứu người mà bị thương, lại phải bỏ tiền: Việt Nam không có chế định «kiến nghĩa dũng vi» hay quỹ bảo đảm riêng, chủ yếu dùng BHYT cá nhân và đòi bồi thường dân sự | …bỏ tiền ra, muốn đòi lại khoản tiền này thì … |

## Phần 14

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 9 (dòng 2693) | [X] xem phần 14, mục 11 | Phần 14, mục 11: Mỗi năm tra một lần xem đứng tên mình có mấy thuê bao điện thoại, thẻ tín dụng hay khoản vay nào không; thấy cái nào không phải mình mở thì đi hủy | …ị trong báo cáo CIC mà phải kiểm tra riêng, … |
| Mục 37 (dòng 2945) | [X] xem mục 8 phần 14 | Phần 14, mục 8: Bạn có quyền xem, sao chép, sửa và xóa thông tin cá nhân của mình; bị từ chối thì có thể khởi kiện | … Yêu cầu nền tảng xóa thông tin cá nhân … |
| Mục 19 (dòng 3736) | [X] xem mục 10 phần 14 | Phần 14, mục 10: Đừng giao mã nguồn, khóa và tài liệu riêng tư cho «trạm trung chuyển AI» không rõ nguồn gốc, nhất là khi để AI tự chạy lệnh | …ạm trung chuyển có rủi ro lộ dữ liệu riêng, … |
| Mục 6 (dòng 5587) | [X] xem mục 5 của phần 14 | Phần 14, mục 5: Thẻ bị kẻ gian quẹt trộm thì gọi tổng đài ngân hàng khóa thẻ trước, rồi trình báo công an, sau đó yêu cầu tra soát và bồi thường: thời điểm bạn báo khóa thẻ là ranh giới trách nhiệm | … máy nuốt hay bị quẹt trộm thì làm thế nào, … |

## Phần 15

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 3 (dòng 1585) | [X] xem thêm phần 15, mục 16 | Phần 15, mục 16: Mua nhà đầu tiên nếu đủ điều kiện thì ưu tiên kiểm tra gói vay ưu đãi nhà ở xã hội qua Ngân hàng Chính sách xã hội trước khi vay thương mại toàn bộ | … Về vay mua nhà ở nói chung … |
| Mục 3 (dòng 1585) | [X] xem phần 15, mục 17 | Phần 15, mục 17: Ở chung cư hay khu nhà ở mà bị đơn vị quản lý cắt điện, cắt nước để ép đóng phí quản lý thì báo ngay Ban quản trị, UBND cấp xã/phường hoặc Sở Xây dựng; nếu bạn nợ phí thì đơn vị quản lý chỉ được nhắc nhở hoặc khởi kiện ra Tòa án | …, nước trái quy định để ép đóng phí quản lý … |
| Mục 28 (dòng 1810) | [X] xem phần 15, mục 15 | Phần 15, mục 15: Đang vay mua nhà lãi suất thả nổi mà lãi suất cao hơn hẳn mức cho vay mới, hãy đến ngân hàng thương lượng giảm lãi suất hoặc xin vay mới thay khoản cũ | …ãi suất hoặc xem xét tái tài trợ khoản vay, … |
| Mục 15 (dòng 3914) | [X] xem phần 15 mục 11 | Phần 15, mục 11: Mua nhà mới, đặt cọc giữ chỗ nhưng không ký được hợp đồng hoặc không vay được ngân hàng: đòi hoàn cọc nếu lỗi ở chủ đầu tư, dự án chưa đủ điều kiện bán hoặc có thỏa thuận hoàn cọc khi không duyệt vay | …thành trong tương lai thì có quy tắc riêng, … |
| Tìm chỗ ở tại thành phố mới (dòng 8394) | [X] mục 1 phần 15 | Phần 15, mục 1: Khi thuê nhà, số tiền đặt cọc, thời hạn hoàn trả và các trường hợp bị trừ phải được ghi vào hợp đồng | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8395) | [X] mục 6 phần 15 | Phần 15, mục 6: Trước khi ký hợp đồng thuê nhà, đối chiếu Giấy chứng nhận (Sổ hồng/Sổ đỏ) và tình trạng thế chấp; mọi khoản tiền chuyển khoản và ghi rõ mục đích | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8396) | [X] mục 3 phần 15 | Phần 15, mục 3: Không đưa tiền thuê và tiền cọc cho môi giới giữ hộ; bạn trả tiền thẳng cho chủ nhà | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8397) | [X] mục 4 phần 15 | Phần 15, mục 4: Thuê căn hộ dài hạn thì kiểm tra kỹ tư cách pháp lý của công ty cho thuê lại, đừng ham rẻ mà trả một lần cả năm | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8398) | [X] mục 8 phần 15 | Phần 15, mục 8: Đừng thuê phòng ngăn vách tạm bợ, thiếu lối thoát nạn: nhà trọ cho thuê phải bảo đảm điều kiện an toàn PCCC và diện tích ở tối thiểu | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8399) | [X] mục 5 phần 15 | Phần 15, mục 5: Nhà bị bán trong thời hạn thuê thì hợp đồng thuê vẫn có hiệu lực, bạn không phải dọn đi | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8400) | [X] mục 2 phần 15 | Phần 15, mục 2: Bị cắt nước, cắt điện, thay khóa hay bị đến tận nhà đe dọa đuổi đi thì gọi 113 hoặc báo công an giữ chứng cứ trước: pháp luật cấm dùng những cách này ép bạn dọn trả nhà | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8402) | [X] mục 7 phần 15 | Phần 15, mục 7: Mua nhà cũ phải công chứng hợp đồng và thanh toán qua ngân hàng trực tiếp với bên bán, không chuyển tiền mua nhà cho môi giới | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8403) | [X] mục 9 phần 15 | Phần 15, mục 9: Người thành thị được mua đất ở nông thôn nếu đất có Sổ đỏ và đủ điều kiện chuyển nhượng; tuyệt đối tránh mua giấy tay hoặc đất nông nghiệp chưa chuyển mục đích | … Xem … |

## Phần 16

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 14 (dòng 333) | [X] xem mục 11 phần 16 | Phần 16, mục 11: Xét nghiệm ra dương tính với kháng nguyên bề mặt viêm gan B thì mỗi nửa năm siêu âm gan một lần kèm xét nghiệm alpha-fetoprotein, để bác sĩ đánh giá có uống thuốc kháng virus hay không; đã uống thì đừng tự ngừng | … bề mặt HBsAg thì đến khoa gan để đánh giá, … |
| Mục 19 (dòng 378) | [X] xem mục 14 phần 16 | Phần 16, mục 14: Người mắc ung thư đại tràng đã phẫu thuật và hóa trị xong thì tham gia chương trình tập luyện có người hướng dẫn, kiên trì tập đủ ba năm | …tràng, đã mổ và hóa trị xong, việc vận động … |
| Mục 20 (dòng 387) | [X] xem mục 12 phần 16 | Phần 16, mục 12: Người được chẩn đoán bệnh phổi tắc nghẽn mạn tính (COPD): khi tái khám, để bác sĩ hoặc dược sĩ xem bạn dùng thuốc hít ngay trước mặt một lần; người từng nhập viện vì đợt cấp thì sau khi xuất viện đi phục hồi chức năng phổi | …t hoạt), người bệnh phổi tắc nghẽn mạn tính … |
| Mục 35 (dòng 522) | [X] xem mục 1, 2 phần 16 | Phần 16, mục 1: Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ rồi tự ngừng | …n trực tiếp liên tỉnh và thuốc dùng dài hạn … |
| Mục 35 (dòng 522) | [X] xem mục 1, 2 phần 16 | Phần 16, mục 2: Bệnh hiếm, bệnh hiểm nghèo thuộc danh mục 62 bệnh được lên thẳng cấp chuyên sâu BHYT không cần giấy chuyển; tăng huyết áp, tiểu đường thông thường khám tại cấp ban đầu | …n trực tiếp liên tỉnh và thuốc dùng dài hạn … |
| Mục 44 (dòng 603) | [X] xem phần 16, mục 1 | Phần 16, mục 1: Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ rồi tự ngừng | …, đừng thấy không có chuyện gì mà tự ngừng, … |
| Mục 49 (dòng 648) | [X] xem mục 1 phần 16 | Phần 16, mục 1: Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ rồi tự ngừng | … chung của việc uống thuốc đủ theo chỉ định … |
| Mục 12 (dòng 781) | [X] xem mục 13 phần 16 | Phần 16, mục 13: Người mắc tiểu đường (tuýp 1 tính từ khi mắc bệnh đủ 5 năm) mỗi năm xét nghiệm một lần tỷ lệ albumin/creatinin trong nước tiểu và creatinin máu; người bị tăng huyết áp cũng phải xét nghiệm, để phát hiện sớm bệnh thận mạn | …ểu đường thì mỗi năm kiểm tra thận một lần, … |
| Mục 12 (dòng 1666) | [X] theo mục 3 của phần 16 | Phần 16, mục 3: Tái khám theo đúng lịch hẹn bác sĩ cho, và ghi chỉ số của mỗi lần vào cùng một quyển sổ | …u đặn chỉ số huyết áp, đường huyết và HbA1c … |
| Mục 14 (dòng 2166) | [X] xem phần 16, mục 8 | Phần 16, mục 8: Từng bị sỏi thận thì uống nước đến 2,5–3 lít mỗi ngày, hạ muối xuống không quá 6 gram | …Người từng bị sỏi thận thì phải uống nhiều, … |
| Mục 19 (dòng 2211) | [X] xem phần 16, mục 9 | Phần 16, mục 9: Đã chẩn đoán gút mà mọc hạt tophi, chụp phim thấy xương bị ăn mòn thành chỗ khuyết, hoặc mỗi năm phát cơn từ 2 lần trở lên thì uống thuốc hạ acid uric lâu dài, ép acid uric máu xuống dưới 360 µmol/L và giữ nguyên mức đó | … Chi tiết … |
| Mục 19 (dòng 2211) | [X] xem phần 16, mục 9 | Phần 16, mục 9: Đã chẩn đoán gút mà mọc hạt tophi, chụp phim thấy xương bị ăn mòn thành chỗ khuyết, hoặc mỗi năm phát cơn từ 2 lần trở lên thì uống thuốc hạ acid uric lâu dài, ép acid uric máu xuống dưới 360 µmol/L và giữ nguyên mức đó | …ng thì trước đó đi xét nghiệm kiểu gen này, … |
| Mục 21 (dòng 2229) | [X] xem phần 16, mục 8 | Phần 16, mục 8: Từng bị sỏi thận thì uống nước đến 2,5–3 lít mỗi ngày, hạ muối xuống không quá 6 gram | … Việc uống nhiều nước … |
| Mục 14 (dòng 5497) | [X] xem mục 4 của phần 16 | Phần 16, mục 4: Đừng vì muốn thử bài thuốc dân gian, thực phẩm bảo vệ sức khỏe mà ngừng trị liệu chính quy | …đừng từ chối chỉ vì tin bài thuốc dân gian, … |
| Mục 5 (dòng 6078) | [X] xem mục 3 phần 16 | Phần 16, mục 3: Tái khám theo đúng lịch hẹn bác sĩ cho, và ghi chỉ số của mỗi lần vào cùng một quyển sổ | … Chỉ số bệnh mạn tính theo dõi định kỳ … |
| Mục 14 (dòng 6159) | [X] xem mục 5 phần 16 | Phần 16, mục 5: Bệnh mạn tính đã ổn định thì hỏi bác sĩ để kê đơn ngoại trú tối đa 90 ngày tại cơ sở cấp ban đầu hoặc nơi đang theo dõi | …ối đa 90 ngày theo Thông tư 26/2025/TT-BYT (… |
| Mục 4 (dòng 7426) | [X] xem mục 1 phần 16 | Phần 16, mục 1: Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ rồi tự ngừng | … chính người chăm sóc thì đừng ngừng thuốc, … |
| Phần 34 (dòng 7592) | [X] xem phần 16, mục 1 | Phần 16, mục 1: Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ rồi tự ngừng | … Thuốc bệnh mạn tính uống đủ theo chỉ định, … |
| Mục 14 (dòng 7720) | [X] xem phần 16, mục 13 | Phần 16, mục 13: Người mắc tiểu đường (tuýp 1 tính từ khi mắc bệnh đủ 5 năm) mỗi năm xét nghiệm một lần tỷ lệ albumin/creatinin trong nước tiểu và creatinin máu; người bị tăng huyết áp cũng phải xét nghiệm, để phát hiện sớm bệnh thận mạn | … ai chưa khám thì đi khám trước, … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8413) | [X] mục 2 phần 16 | Phần 16, mục 2: Bệnh hiếm, bệnh hiểm nghèo thuộc danh mục 62 bệnh được lên thẳng cấp chuyên sâu BHYT không cần giấy chuyển; tăng huyết áp, tiểu đường thông thường khám tại cấp ban đầu | … Xem … |
| Tuần được chẩn đoán (dòng 8503) | [X] mục 1 phần 16 | Phần 16, mục 1: Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ rồi tự ngừng | … Xem … |
| Tuần được chẩn đoán (dòng 8507) | [X] mục 7 phần 16 | Phần 16, mục 7: Chẩn đoán tiểu đường thì đi kiểm tra đáy mắt một lần, sau đó kiểm tra theo khoảng thời gian bác sĩ hẹn; mỗi năm kiểm tra bàn chân một lần | … Xem … |
| Tuần được chẩn đoán (dòng 8508) | [X] mục 9 phần 16 | Phần 16, mục 9: Đã chẩn đoán gút mà mọc hạt tophi, chụp phim thấy xương bị ăn mòn thành chỗ khuyết, hoặc mỗi năm phát cơn từ 2 lần trở lên thì uống thuốc hạ acid uric lâu dài, ép acid uric máu xuống dưới 360 µmol/L và giữ nguyên mức đó | … Xem … |
| Tuần được chẩn đoán (dòng 8509) | [X] mục 9 phần 16 | Phần 16, mục 9: Đã chẩn đoán gút mà mọc hạt tophi, chụp phim thấy xương bị ăn mòn thành chỗ khuyết, hoặc mỗi năm phát cơn từ 2 lần trở lên thì uống thuốc hạ acid uric lâu dài, ép acid uric máu xuống dưới 360 µmol/L và giữ nguyên mức đó | … Xem … |
| Ba tháng đầu (dòng 8516) | [X] mục 3 phần 16 | Phần 16, mục 3: Tái khám theo đúng lịch hẹn bác sĩ cho, và ghi chỉ số của mỗi lần vào cùng một quyển sổ | … Xem … |
| Ba tháng đầu (dòng 8518) | [X] mục 2 phần 16 | Phần 16, mục 2: Bệnh hiếm, bệnh hiểm nghèo thuộc danh mục 62 bệnh được lên thẳng cấp chuyên sâu BHYT không cần giấy chuyển; tăng huyết áp, tiểu đường thông thường khám tại cấp ban đầu | … Xem … |
| Ba tháng đầu (dòng 8520) | [X] mục 6 phần 16 | Phần 16, mục 6: Trước khi đăng ký gói khám bác sĩ gia đình hoặc gói theo dõi sức khỏe, hỏi rõ phần nào được BHYT chi trả và phần nào tự trả | … Xem … |
| Ba tháng đầu (dòng 8525) | [X] mục 4 phần 16 | Phần 16, mục 4: Đừng vì muốn thử bài thuốc dân gian, thực phẩm bảo vệ sức khỏe mà ngừng trị liệu chính quy | … Xem … |
| Ba tháng đầu (dòng 8527) | [X] mục 9 phần 16 | Phần 16, mục 9: Đã chẩn đoán gút mà mọc hạt tophi, chụp phim thấy xương bị ăn mòn thành chỗ khuyết, hoặc mỗi năm phát cơn từ 2 lần trở lên thì uống thuốc hạ acid uric lâu dài, ép acid uric máu xuống dưới 360 µmol/L và giữ nguyên mức đó | … Xem … |
| Ba tháng đầu (dòng 8530) | [X] mục 10 phần 16 | Phần 16, mục 10: Người từng bị gút, khi ăn đồ nướng hay đi ăn tập thể thì đừng ăn một bữa quá nhiều thịt và hải sản, rượu cũng phải uống ít | … Xem … |
| Khi bệnh đã ổn định (dòng 8534) | [X] mục 5 phần 16 | Phần 16, mục 5: Bệnh mạn tính đã ổn định thì hỏi bác sĩ để kê đơn ngoại trú tối đa 90 ngày tại cơ sở cấp ban đầu hoặc nơi đang theo dõi | … Xem … |
| Khi bệnh đã ổn định (dòng 8535) | [X] mục 3 phần 16 | Phần 16, mục 3: Tái khám theo đúng lịch hẹn bác sĩ cho, và ghi chỉ số của mỗi lần vào cùng một quyển sổ | … Xem … |
| Khi bệnh đã ổn định (dòng 8537) | [X] mục 7 phần 16 | Phần 16, mục 7: Chẩn đoán tiểu đường thì đi kiểm tra đáy mắt một lần, sau đó kiểm tra theo khoảng thời gian bác sĩ hẹn; mỗi năm kiểm tra bàn chân một lần | … Xem … |
| Khi bệnh đã ổn định (dòng 8538) | [X] mục 9 phần 16 | Phần 16, mục 9: Đã chẩn đoán gút mà mọc hạt tophi, chụp phim thấy xương bị ăn mòn thành chỗ khuyết, hoặc mỗi năm phát cơn từ 2 lần trở lên thì uống thuốc hạ acid uric lâu dài, ép acid uric máu xuống dưới 360 µmol/L và giữ nguyên mức đó | … Xem … |
| Khi bệnh đã ổn định (dòng 8539) | [X] mục 8 phần 16 | Phần 16, mục 8: Từng bị sỏi thận thì uống nước đến 2,5–3 lít mỗi ngày, hạ muối xuống không quá 6 gram | … Xem … |

## Phần 17

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 13 (dòng 324) | [X] xem mục 9 phần 17 | Phần 17, mục 9: Đục thủy tinh thể của người già đã ảnh hưởng đến việc nhìn đường thì đưa đi khoa mắt đánh giá để mổ; nếu hai mắt đều bị thì đừng để mắt thứ hai chờ quá lâu | … tinh thể ảnh hưởng đến việc nhìn đường thì … |
| Mục 13 (dòng 324) | [X] xem mục 10 phần 17 | Phần 17, mục 10: Người già trong nhà dắt chó đi dạo thì nắm dây dắt trong lòng bàn tay, đừng quấn quanh tay, thu dây ngắn lại, và huấn luyện chó trước để dắt đi mà không lao về phía trước | …Người già dắt chó đi dạo bị chó kéo ngã thì … |
| Mục 34 (dòng 513) | [X] xem mục 8 phần 17 | Phần 17, mục 8: Nhà có người nằm liệt giường lâu ngày thì coi loét do nằm là kẻ thù số một: dùng nệm hơi điện, lật người đúng giờ, mỗi ngày xem một lượt những chỗ xương lồi ra | …thứ đáng để mắt nhất khi phải nằm dài ngày, … |
| Mục 44 (dòng 1069) | [X] xem phần 17, mục 10 | Phần 17, mục 10: Người già trong nhà dắt chó đi dạo thì nắm dây dắt trong lòng bàn tay, đừng quấn quanh tay, thu dây ngắn lại, và huấn luyện chó trước để dắt đi mà không lao về phía trước | …à trong nhà dắt chó thế nào để khỏi ngã thì … |
| Mục 50 (dòng 2008) | [X] xem thêm phần 17, mục 5 | Phần 17, mục 5: Kiểu «đầu tư dưỡng lão» nào bắt người già nộp tiền trước cũng đừng đụng: làm thẻ, mua giường, mua căn hộ dưỡng lão, dưỡng lão lưu trú, mua sản phẩm cho người già đều là cùng một kiểu huy động vốn trái phép | … Bẫy lừa đảo nhắm vào người cao tuổi … |
| Mục 51 (dòng 2017) | [X] xem phần 17, mục 3 | Phần 17, mục 3: Tiền của người già để riêng một tài khoản, khoản chi lớn đặt quy tắc hai người cùng xác nhận | … hai người cùng xác nhận cho khoản chi lớn, … |
| Mục 10 (dòng 2130) | [X] xem phần 17, mục 7 và 8 | Phần 17, mục 7: Người già nằm liệt lâu dài hoặc mất năng lực tự chăm sóc ở mức nặng thì làm hồ sơ xin xác nhận mức độ khuyết tật và trợ cấp xã hội tại UBND cấp xã; người từ 75 tuổi trở lên không có lương hưu hưởng trợ cấp hưu trí xã hội | …y thì phòng loét do nằm và chăm sóc dài hạn … |
| Mục 10 (dòng 2130) | [X] xem phần 17, mục 7 và 8 | Phần 17, mục 8: Nhà có người nằm liệt giường lâu ngày thì coi loét do nằm là kẻ thù số một: dùng nệm hơi điện, lật người đúng giờ, mỗi ngày xem một lượt những chỗ xương lồi ra | …y thì phòng loét do nằm và chăm sóc dài hạn … |
| Mục 10 (dòng 2130) | [X] xem phần 17, mục 5 | Phần 17, mục 5: Kiểu «đầu tư dưỡng lão» nào bắt người già nộp tiền trước cũng đừng đụng: làm thẻ, mua giường, mua căn hộ dưỡng lão, dưỡng lão lưu trú, mua sản phẩm cho người già đều là cùng một kiểu huy động vốn trái phép | …rước, hai là loại thay thế thuốc đang uống, … |
| Mục 18 (dòng 3497) | [X] mục 1 phần 17 | Phần 17, mục 1: Khi người già mất hoặc suy giảm năng lực hành vi, xác định người giám hộ theo thứ tự đương nhiên hoặc đề nghị UBND cấp xã, Tòa án chỉ định | …bằng văn bản» như Trung Quốc (nhất quán với … |
| Mục 18 (dòng 3497) | [X] xem mục 2 phần 17 | Phần 17, mục 2: Lập di chúc khi còn minh mẫn: bản hợp pháp lập sau thay thế bản trước, di chúc không công chứng vẫn có hiệu lực nếu đủ điều kiện luật định | … bản di chúc thì lấy bản hợp pháp sau cùng, … |
| Mục 18 (dòng 3497) | [X] xem mục 1 phần 17 | Phần 17, mục 1: Khi người già mất hoặc suy giảm năng lực hành vi, xác định người giám hộ theo thứ tự đương nhiên hoặc đề nghị UBND cấp xã, Tòa án chỉ định | …h xác định người giám hộ theo luật Việt Nam … |
| Mục 26 (dòng 4013) | [X] mục 5 phần 17 | Phần 17, mục 5: Kiểu «đầu tư dưỡng lão» nào bắt người già nộp tiền trước cũng đừng đụng: làm thẻ, mua giường, mua căn hộ dưỡng lão, dưỡng lão lưu trú, mua sản phẩm cho người già đều là cùng một kiểu huy động vốn trái phép | …«lãi cao, bảo toàn vốn» xem mục 6 phần 5 và … |
| Mục 10 (dòng 4148) | [X] xem phần 17, mục 13 | Phần 17, mục 13: Người già trí nhớ ngày càng kém, bắt đầu ảnh hưởng đến sinh hoạt hằng ngày: đưa đến phòng khám trí nhớ hoặc khoa thần kinh của bệnh viện khám một lần, trước hết loại trừ trầm cảm, thuốc đang uống, nghe kém nhìn kém và những nguyên nhân có thể khắc phục được | … Trí nhớ kém dần từng năm, không do va đầu, … |
| Mục 8 (dòng 5003) | [C] mục 7 của phần này | Phần 17, mục 7: Người già nằm liệt lâu dài hoặc mất năng lực tự chăm sóc ở mức nặng thì làm hồ sơ xin xác nhận mức độ khuyết tật và trợ cấp xã hội tại UBND cấp xã; người từ 75 tuổi trở lên không có lương hưu hưởng trợ cấp hưu trí xã hội | …à bảo hiểm chăm sóc dài hạn chi trả thì xem … |
| Mục 11 (dòng 5030) | [C] mục 5 của phần này | Phần 17, mục 5: Kiểu «đầu tư dưỡng lão» nào bắt người già nộp tiền trước cũng đừng đụng: làm thẻ, mua giường, mua căn hộ dưỡng lão, dưỡng lão lưu trú, mua sản phẩm cho người già đều là cùng một kiểu huy động vốn trái phép | …còn là thu phí dịch vụ bình thường nữa, xem … |
| Phần 33 (dòng 7374) | [X] xem phần 17, mục 7 | Phần 17, mục 7: Người già nằm liệt lâu dài hoặc mất năng lực tự chăm sóc ở mức nặng thì làm hồ sơ xin xác nhận mức độ khuyết tật và trợ cấp xã hội tại UBND cấp xã; người từ 75 tuổi trở lên không có lương hưu hưởng trợ cấp hưu trí xã hội | …rợ cấp xã hội và hỗ trợ kinh phí chăm sóc), … |
| Mục 5 (dòng 7435) | [X] xem mục 8 phần 17 | Phần 17, mục 8: Nhà có người nằm liệt giường lâu ngày thì coi loét do nằm là kẻ thù số một: dùng nệm hơi điện, lật người đúng giờ, mỗi ngày xem một lượt những chỗ xương lồi ra | … lâu dài, gồm đệm hơi và trở mình định giờ, … |
| Mục 19 (dòng 7561) | [X] xem thêm mục 1 phần 17 | Phần 17, mục 1: Khi người già mất hoặc suy giảm năng lực hành vi, xác định người giám hộ theo thứ tự đương nhiên hoặc đề nghị UBND cấp xã, Tòa án chỉ định | … cách viết cụ thể … |

## Phần 18

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 1 (dòng 6451) | [X] xem phần 18, mục 7 | Phần 18, mục 7: Định sinh muộn vài năm thì trước hết hãy tính khoản tuổi của người vợ: quanh tuổi 40, khả năng thụ thai tự nhiên và tỷ lệ thành công của thụ tinh trong ống nghiệm đều giảm rõ rệt | …vân nên sinh con vào lúc nào, bài tính tuổi … |
| Mục 11 (dòng 6541) | [X] xem thêm mục 2 phần 18 | Phần 18, mục 2: Nghỉ thai sản 06 tháng hưởng 100% bình quân 6 tháng lương đóng BHXH và trợ cấp một lần 02 lần mức tham chiếu; chồng được nghỉ từ 05 đến 14 ngày làm việc | … Chi tiết tính ngày nghỉ và tiền thai sản … |
| II. Sau khi có thai, trước khi sinh (dòng 8446) | [X] mục 2 phần 18 | Phần 18, mục 2: Nghỉ thai sản 06 tháng hưởng 100% bình quân 6 tháng lương đóng BHXH và trợ cấp một lần 02 lần mức tham chiếu; chồng được nghỉ từ 05 đến 14 ngày làm việc | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8447) | [X] mục 3 phần 18 | Phần 18, mục 3: Biết điều này: cấm sa thải, đơn phương chấm dứt hợp đồng hay ép làm đêm vì mang thai, sinh con, nuôi con dưới 12 tháng tuổi | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8469) | [X] mục 2 phần 18 | Phần 18, mục 2: Nghỉ thai sản 06 tháng hưởng 100% bình quân 6 tháng lương đóng BHXH và trợ cấp một lần 02 lần mức tham chiếu; chồng được nghỉ từ 05 đến 14 ngày làm việc | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8486) | [X] mục 3 phần 18 | Phần 18, mục 3: Biết điều này: cấm sa thải, đơn phương chấm dứt hợp đồng hay ép làm đêm vì mang thai, sinh con, nuôi con dưới 12 tháng tuổi | … Xem … |

## Phần 19

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 42 (dòng 585) | [X] xem mục 10 của phần 19 | Phần 19, mục 10: Tổn thương do bụi, tiếng ồn, chất độc hóa học phần nhiều không hồi phục được (như bụi phổi, điếc nghề nghiệp): đồ bảo hộ đơn vị bắt buộc phải cấp, công việc không có phòng hộ thì được từ chối | … về khẩu trang và nút bịt tai, … |
| Mục 46 (dòng 621) | [X] xem phần 19, mục 10 | Phần 19, mục 10: Tổn thương do bụi, tiếng ồn, chất độc hóa học phần nhiều không hồi phục được (như bụi phổi, điếc nghề nghiệp): đồ bảo hộ đơn vị bắt buộc phải cấp, công việc không có phòng hộ thì được từ chối | … Căn cứ để từ chối … |
| Mục 46 (dòng 1972) | [X] xem mục 19 phần 19 | Phần 19, mục 19: Đổi tỉnh, thành phố làm việc tại Việt Nam không cần thủ tục chuyển quan hệ bảo hiểm: quá trình đóng bảo hiểm xã hội tự động cộng dồn toàn quốc qua mã số trên VssID | …trú, việc tiếp tục tham gia và hưởng chế độ … |
| Mục 16 (dòng 2184) | [X] xem phần 19, mục 10 | Phần 19, mục 10: Tổn thương do bụi, tiếng ồn, chất độc hóa học phần nhiều không hồi phục được (như bụi phổi, điếc nghề nghiệp): đồ bảo hộ đơn vị bắt buộc phải cấp, công việc không có phòng hộ thì được từ chối | …mặt nạ, không phải tròng lọc ánh sáng xanh, … |
| Mục 1 (dòng 2387) | [X] xem phần 19, mục 7 | Phần 19, mục 7: Đừng ký «tự nguyện xin nghỉ vì lý do cá nhân», ký là mất trợ cấp mất việc làm và có thể mất trợ cấp thất nghiệp | … chi tiết về chấm dứt hợp đồng … |
| Mục 1 (dòng 2387) | [X] xem phần 19, mục 17 | Phần 19, mục 17: Khi nghỉ việc, hãy yêu cầu đơn vị hoàn tất xác nhận thời gian đóng bảo hiểm xã hội, bảo hiểm thất nghiệp, trả lại bản chính giấy tờ và cấp quyết định hoặc thông báo chấm dứt hợp đồng | …chốt và giấy tờ xác nhận chấm dứt hợp đồng, … |
| Mục 18 (dòng 2540) | [X] xem phần 19, mục 19 | Phần 19, mục 19: Đổi tỉnh, thành phố làm việc tại Việt Nam không cần thủ tục chuyển quan hệ bảo hiểm: quá trình đóng bảo hiểm xã hội tự động cộng dồn toàn quốc qua mã số trên VssID | …ủ tục chuyển vùng khi chuyển tỉnh làm việc (… |
| Mục 17 (dòng 2765) | [X] xem mục 25 phần 19 | Phần 19, mục 25: Hợp đồng lao động phải đòi lại bản của mình; đã lỡ ký vào hợp đồng để trống hoặc điền chưa đủ thì ngay trong ngày gửi tin nhắn bằng văn bản yêu cầu đơn vị điền xong và giao cho bạn một bản, đồng thời để lại bằng chứng «lúc ký là giấy trắng» | … trót ký vào hợp đồng lao động để trắng thì … |
| Mục 41 (dòng 2981) | [X] xem mục 8 của phần 19 | Phần 19, mục 8: Trước khi nghỉ việc, lưu sẵn bảng lương, chấm công, hợp đồng lao động, hồ sơ VssID và tin nhắn | … Tài liệu nên lưu trước khi nghỉ việc … |
| Mục 12 (dòng 3673) | [X] xem thêm mục 22 của phần 19 | Phần 19, mục 22: Nghỉ việc mà công ty đòi bồi thường thì phân biệt rõ: hoàn trả chi phí đào tạo nghề, bồi thường do nghỉ không báo trước và thỏa thuận bảo mật, không cạnh tranh | …về phạt vi phạm đào tạo nghề khi nghỉ việc, … |
| Mục 16 (dòng 3923) | [X] xem thêm phần 19 mục 20 | Phần 19, mục 20: Công việc từ một tháng trở lên phải ký hợp đồng lao động bằng văn bản; hết hạn hợp đồng xác định thời hạn quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | …ao động khi không được đóng bảo hiểm xã hội … |
| Mục 21 (dòng 4247) | [X] xem mục 9 và 10 phần 19 | Phần 19, mục 9: Trước khi vào vị trí có bụi, tiếng ồn, hóa chất, xem hợp đồng có ghi nguy hại hay không; khám sức khỏe nghề nghiệp do đơn vị bố trí và trả tiền | …Bảo hộ và khám sức khỏe trước khi nhận việc … |
| Mục 21 (dòng 4247) | [X] xem mục 9 và 10 phần 19 | Phần 19, mục 10: Tổn thương do bụi, tiếng ồn, chất độc hóa học phần nhiều không hồi phục được (như bụi phổi, điếc nghề nghiệp): đồ bảo hộ đơn vị bắt buộc phải cấp, công việc không có phòng hộ thì được từ chối | …Bảo hộ và khám sức khỏe trước khi nhận việc … |
| Mục 39 (dòng 4409) | [X] xem mục 14, 15 phần 19 | Phần 19, mục 14: Khi thương tích ổn định thì đi giám định mức suy giảm khả năng lao động: từ 5%–30% hưởng trợ cấp một lần, từ 31% trở lên hưởng trợ cấp hằng tháng | … Chế độ tai nạn lao động … |
| Mục 39 (dòng 4409) | [X] xem mục 14, 15 phần 19 | Phần 19, mục 15: Khi chết vì tai nạn lao động, cần phân biệt đủ bốn khoản: trợ cấp mai táng, trợ cấp một lần 36 tháng mức tham chiếu, trợ cấp tuất và khoản bồi thường của đơn vị | … Chế độ tai nạn lao động … |
| Mục 4 (dòng 5093) | [X] xem mục 23 phần 19 | Phần 19, mục 23: Đơn vị điều chuyển bạn sang vị trí khác hoặc giảm lương mà bạn không đồng ý thì phải nêu ra bằng văn bản ngay tại chỗ, đừng im lặng làm theo sắp xếp mới hơn một tháng | …hay giảm lương của bạn thì nên nói thế nào, … |
| Mục 4 (dòng 5173) | [C] mục 18 của phần này | Phần 19, mục 18: Nhận trợ cấp thôi việc, mất việc làm thì kiểm tra thuế TNCN trước: khoản đúng mức Bộ luật Lao động được miễn thuế, phần chi trả thêm ngoài luật mới tính thuế | …rợ cấp thôi việc, trợ cấp mất việc làm, xem … |
| Mục 8 (dòng 5209) | [C] mục 17 của phần này | Phần 19, mục 17: Khi nghỉ việc, hãy yêu cầu đơn vị hoàn tất xác nhận thời gian đóng bảo hiểm xã hội, bảo hiểm thất nghiệp, trả lại bản chính giấy tờ và cấp quyết định hoặc thông báo chấm dứt hợp đồng | …TN và trả lại bản chính giấy tờ đã giữ (xem … |
| Mục 16 (dòng 5281) | [C] mục 7 của phần này | Phần 19, mục 7: Đừng ký «tự nguyện xin nghỉ vì lý do cá nhân», ký là mất trợ cấp mất việc làm và có thể mất trợ cấp thất nghiệp | …oặc không đóng bảo hiểm xã hội thì làm theo … |
| Mục 16 (dòng 5281) | [C] mục 4 của phần này | Phần 19, mục 4: Bị cắt giảm nhân sự vì cơ cấu, công nghệ hoặc lý do kinh tế thì tính rõ trợ cấp mất việc làm: 1 tháng lương mỗi năm, tối thiểu 2 tháng, trừ thời gian đã đóng bảo hiểm thất nghiệp | …ách tính trợ cấp mất việc làm/thôi việc xem … |
| Mục 17 (dòng 5290) | [C] mục 7 của phần này | Phần 19, mục 7: Đừng ký «tự nguyện xin nghỉ vì lý do cá nhân», ký là mất trợ cấp mất việc làm và có thể mất trợ cấp thất nghiệp | …o thôi việc, hãy phản đối ngay tại chỗ, xem … |
| Mục 18 (dòng 5299) | [C] mục 4, mục 5 và mục 6 của phần này | Phần 19, mục 4: Bị cắt giảm nhân sự vì cơ cấu, công nghệ hoặc lý do kinh tế thì tính rõ trợ cấp mất việc làm: 1 tháng lương mỗi năm, tối thiểu 2 tháng, trừ thời gian đã đóng bảo hiểm thất nghiệp | …ỉ việc và bồi thường chấm dứt trái luật xem … |
| Mục 18 (dòng 5299) | [C] mục 4, mục 5 và mục 6 của phần này | Phần 19, mục 5: Công ty đơn phương chấm dứt hợp đồng lao động phải báo trước 45 ngày, 30 ngày hoặc 3 ngày làm việc tùy loại hợp đồng | …ỉ việc và bồi thường chấm dứt trái luật xem … |
| Mục 18 (dòng 5299) | [C] mục 4, mục 5 và mục 6 của phần này | Phần 19, mục 6: Công ty đơn phương chấm dứt hợp đồng trái luật phải nhận lại làm việc, trả lương những ngày không làm việc và bồi thường ít nhất 2 tháng lương | …ỉ việc và bồi thường chấm dứt trái luật xem … |
| Mục 21 (dòng 5326) | [C] mục 13 phần này | Phần 19, mục 13: Đơn vị không đóng bảo hiểm tai nạn lao động cho bạn thì đãi ngộ tai nạn lao động vẫn có, đơn vị phải tự trả đủ theo đúng chuẩn | …ạn lao động mà bạn bị tai nạn lao động, xem … |
| Mục 23 (dòng 5344) | [C] mục 6 phần này | Phần 19, mục 6: Công ty đơn phương chấm dứt hợp đồng trái luật phải nhận lại làm việc, trả lương những ngày không làm việc và bồi thường ít nhất 2 tháng lương | …ự ý cắt giảm lương trái thỏa thuận, bạn xem … |
| Mục 24 (dòng 5353) | [C] mục 4 phần này | Phần 19, mục 4: Bị cắt giảm nhân sự vì cơ cấu, công nghệ hoặc lý do kinh tế thì tính rõ trợ cấp mất việc làm: 1 tháng lương mỗi năm, tối thiểu 2 tháng, trừ thời gian đã đóng bảo hiểm thất nghiệp | …h tế thì phải trả trợ cấp mất việc làm theo … |
| Mục 24 (dòng 5353) | [C] mục 11 phần này | Phần 19, mục 11: Bị thương khi làm việc hoặc bị tai nạn trên tuyến đường đi về hợp lý: yêu cầu lập biên bản tai nạn lao động và điều tra ngay | … Bị tai nạn lao động tại nơi làm việc xem … |
| Mục 25 (dòng 5362) | [C] mục 8 phần này | Phần 19, mục 8: Trước khi nghỉ việc, lưu sẵn bảng lương, chấm công, hợp đồng lao động, hồ sơ VssID và tin nhắn | … cách lưu chứng cứ xem … |
| Mục 25 (dòng 5362) | [C] mục 20 phần này | Phần 19, mục 20: Công việc từ một tháng trở lên phải ký hợp đồng lao động bằng văn bản; hết hạn hợp đồng xác định thời hạn quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | … Đơn vị không ký hợp đồng bằng văn bản xem … |
| Mục 25 (dòng 5362) | [C] mục 6 phần này | Phần 19, mục 6: Công ty đơn phương chấm dứt hợp đồng trái luật phải nhận lại làm việc, trả lương những ngày không làm việc và bồi thường ít nhất 2 tháng lương | … chấm dứt hợp đồng trái luật xem … |
| Mục 13 (dòng 6851) | [X] xem phần 19, mục 15 | Phần 19, mục 15: Khi chết vì tai nạn lao động, cần phân biệt đủ bốn khoản: trợ cấp mai táng, trợ cấp một lần 36 tháng mức tham chiếu, trợ cấp tuất và khoản bồi thường của đơn vị | … Chế độ tai nạn lao động … |
| Mục 14 (dòng 6860) | [X] xem phần 19, mục 10 | Phần 19, mục 10: Tổn thương do bụi, tiếng ồn, chất độc hóa học phần nhiều không hồi phục được (như bụi phổi, điếc nghề nghiệp): đồ bảo hộ đơn vị bắt buộc phải cấp, công việc không có phòng hộ thì được từ chối | … Chi tiết … |
| Phần 33 (dòng 7374) | [X] xem phần 19, mục 14 | Phần 19, mục 14: Khi thương tích ổn định thì đi giám định mức suy giảm khả năng lao động: từ 5%–30% hưởng trợ cấp một lần, từ 31% trở lên hưởng trợ cấp hằng tháng | …ao động và mức hưởng quy ra bao nhiêu tiền, … |
| Mục 7 (dòng 7453) | [X] xem mục 14 phần 19 | Phần 19, mục 14: Khi thương tích ổn định thì đi giám định mức suy giảm khả năng lao động: từ 5%–30% hưởng trợ cấp một lần, từ 31% trở lên hưởng trợ cấp hằng tháng | …ạn lao động, mức suy giảm khả năng lao động … |
| Mục 20 (dòng 7570) | [X] xem mục 8 phần 19 | Phần 19, mục 8: Trước khi nghỉ việc, lưu sẵn bảng lương, chấm công, hợp đồng lao động, hồ sơ VssID và tin nhắn | …g, cách giữ chứng cứ và thời hiệu khởi kiện … |
| Ngay hôm đó: trước khi ký (dòng 7734) | [X] mục 7 phần 19 | Phần 19, mục 7: Đừng ký «tự nguyện xin nghỉ vì lý do cá nhân», ký là mất trợ cấp mất việc làm và có thể mất trợ cấp thất nghiệp | … Xem … |
| Ngay hôm đó: trước khi ký (dòng 7735) | [X] mục 7 phần 19 | Phần 19, mục 7: Đừng ký «tự nguyện xin nghỉ vì lý do cá nhân», ký là mất trợ cấp mất việc làm và có thể mất trợ cấp thất nghiệp | … Xem … |
| Ngay hôm đó: trước khi ký (dòng 7737) | [X] mục 8 phần 19 | Phần 19, mục 8: Trước khi nghỉ việc, lưu sẵn bảng lương, chấm công, hợp đồng lao động, hồ sơ VssID và tin nhắn | … Xem … |
| Từ hôm đó đến mấy ngày đầu: tính rõ tiền (dòng 7743) | [X] xem mục 4 phần 19 | Phần 19, mục 4: Bị cắt giảm nhân sự vì cơ cấu, công nghệ hoặc lý do kinh tế thì tính rõ trợ cấp mất việc làm: 1 tháng lương mỗi năm, tối thiểu 2 tháng, trừ thời gian đã đóng bảo hiểm thất nghiệp | …nhưng ít nhất phải bằng 2 tháng tiền lương (… |
| Từ hôm đó đến mấy ngày đầu: tính rõ tiền (dòng 7744) | [X] mục 4 phần 19 | Phần 19, mục 4: Bị cắt giảm nhân sự vì cơ cấu, công nghệ hoặc lý do kinh tế thì tính rõ trợ cấp mất việc làm: 1 tháng lương mỗi năm, tối thiểu 2 tháng, trừ thời gian đã đóng bảo hiểm thất nghiệp | … Xem … |
| Từ hôm đó đến mấy ngày đầu: tính rõ tiền (dòng 7745) | [X] mục 5 phần 19 | Phần 19, mục 5: Công ty đơn phương chấm dứt hợp đồng lao động phải báo trước 45 ngày, 30 ngày hoặc 3 ngày làm việc tùy loại hợp đồng | … Xem … |
| Từ hôm đó đến mấy ngày đầu: tính rõ tiền (dòng 7746) | [X] mục 6 phần 19 | Phần 19, mục 6: Công ty đơn phương chấm dứt hợp đồng trái luật phải nhận lại làm việc, trả lương những ngày không làm việc và bồi thường ít nhất 2 tháng lương | … Xem … |
| Từ hôm đó đến mấy ngày đầu: tính rõ tiền (dòng 7747) | [X] mục 2 phần 19 | Phần 19, mục 2: Phép năm tính 12, 14 hoặc 16 ngày tùy điều kiện làm việc, cứ đủ 5 năm thêm 1 ngày; ngày chưa nghỉ chỉ thanh toán 100% khi thôi việc hoặc mất việc | … Xem … |
| Từ hôm đó đến mấy ngày đầu: tính rõ tiền (dòng 7748) | [X] mục 1 phần 19 | Phần 19, mục 1: Tính tiền tăng ca theo ba bậc 150%, 200% và 300%; chậm trả từ 15 ngày trở lên phải trả thêm lãi suất, không có khoản phạt 50%–100% trả thẳng cho người lao động | … Xem … |
| Tuần đầu (dòng 7757) | [X] mục 22 phần 19 | Phần 19, mục 22: Nghỉ việc mà công ty đòi bồi thường thì phân biệt rõ: hoàn trả chi phí đào tạo nghề, bồi thường do nghỉ không báo trước và thỏa thuận bảo mật, không cạnh tranh | … Xem mục 12 phần 11 và … |
| Sau khi dừng lại, những khoản chi phí có (dòng 8061) | [X] xem mục 6 phần 19 | Phần 19, mục 6: Công ty đơn phương chấm dứt hợp đồng trái luật phải nhận lại làm việc, trả lương những ngày không làm việc và bồi thường ít nhất 2 tháng lương | …t và phải bồi thường theo Bộ luật Lao động (… |
| Trước khi quyết định: sổ sức khỏe (dòng 8334) | [X] mục 9 phần 19 | Phần 19, mục 9: Trước khi vào vị trí có bụi, tiếng ồn, hóa chất, xem hợp đồng có ghi nguy hại hay không; khám sức khỏe nghề nghiệp do đơn vị bố trí và trả tiền | … Xem … |
| Trước khi quyết định: sổ sức khỏe (dòng 8335) | [X] mục 9 phần 19 | Phần 19, mục 9: Trước khi vào vị trí có bụi, tiếng ồn, hóa chất, xem hợp đồng có ghi nguy hại hay không; khám sức khỏe nghề nghiệp do đơn vị bố trí và trả tiền | … Xem … |
| Trước khi quyết định: sổ quan hệ con ngư (dòng 8339) | [X] mục 16 phần 19 | Phần 19, mục 16: Bị bắt nạt, sỉ nhục, làm khó lâu ngày ở đơn vị thì đừng cắn răng chịu: trước hết ghi lại và giữ chứng cứ, rồi tùy tính chất mà khiếu nại, báo công an hoặc khởi kiện | … Xem … |
| Trước khi quyết định: sổ tiền (dòng 8359) | [X] mục 7 phần 19 | Phần 19, mục 7: Đừng ký «tự nguyện xin nghỉ vì lý do cá nhân», ký là mất trợ cấp mất việc làm và có thể mất trợ cấp thất nghiệp | … Xem … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8363) | [X] mục 22 phần 19 | Phần 19, mục 22: Nghỉ việc mà công ty đòi bồi thường thì phân biệt rõ: hoàn trả chi phí đào tạo nghề, bồi thường do nghỉ không báo trước và thỏa thuận bảo mật, không cạnh tranh | … Xem mục 12 phần 11 và … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8364) | [X] mục 22 phần 19 | Phần 19, mục 22: Nghỉ việc mà công ty đòi bồi thường thì phân biệt rõ: hoàn trả chi phí đào tạo nghề, bồi thường do nghỉ không báo trước và thỏa thuận bảo mật, không cạnh tranh | … Xem … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8366) | [X] mục 2 phần 19 | Phần 19, mục 2: Phép năm tính 12, 14 hoặc 16 ngày tùy điều kiện làm việc, cứ đủ 5 năm thêm 1 ngày; ngày chưa nghỉ chỉ thanh toán 100% khi thôi việc hoặc mất việc | … Xem … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8367) | [X] mục 1 phần 19 | Phần 19, mục 1: Tính tiền tăng ca theo ba bậc 150%, 200% và 300%; chậm trả từ 15 ngày trở lên phải trả thêm lãi suất, không có khoản phạt 50%–100% trả thẳng cho người lao động | … Xem … |
| Trước khi nộp đơn xin nghỉ việc (dòng 8368) | [X] mục 8 phần 19 | Phần 19, mục 8: Trước khi nghỉ việc, lưu sẵn bảng lương, chấm công, hợp đồng lao động, hồ sơ VssID và tin nhắn | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8373) | [X] mục 17 phần 19 | Phần 19, mục 17: Khi nghỉ việc, hãy yêu cầu đơn vị hoàn tất xác nhận thời gian đóng bảo hiểm xã hội, bảo hiểm thất nghiệp, trả lại bản chính giấy tờ và cấp quyết định hoặc thông báo chấm dứt hợp đồng | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8374) | [X] mục 17 phần 19 | Phần 19, mục 17: Khi nghỉ việc, hãy yêu cầu đơn vị hoàn tất xác nhận thời gian đóng bảo hiểm xã hội, bảo hiểm thất nghiệp, trả lại bản chính giấy tờ và cấp quyết định hoặc thông báo chấm dứt hợp đồng | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8377) | [X] mục 9 phần 19 | Phần 19, mục 9: Trước khi vào vị trí có bụi, tiếng ồn, hóa chất, xem hợp đồng có ghi nguy hại hay không; khám sức khỏe nghề nghiệp do đơn vị bố trí và trả tiền | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8378) | [X] mục 18 phần 19 | Phần 19, mục 18: Nhận trợ cấp thôi việc, mất việc làm thì kiểm tra thuế TNCN trước: khoản đúng mức Bộ luật Lao động được miễn thuế, phần chi trả thêm ngoài luật mới tính thuế | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8385) | [X] mục 3 phần 19 | Phần 19, mục 3: Thử việc có trần thời hạn 180, 60, 30 ngày hoặc 6 ngày làm việc, lương tối thiểu 85%, và chỉ được thử việc một lần cho một công việc | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8386) | [X] mục 3 phần 19 | Phần 19, mục 3: Thử việc có trần thời hạn 180, 60, 30 ngày hoặc 6 ngày làm việc, lương tối thiểu 85%, và chỉ được thử việc một lần cho một công việc | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8387) | [X] mục 3 phần 19 | Phần 19, mục 3: Thử việc có trần thời hạn 180, 60, 30 ngày hoặc 6 ngày làm việc, lương tối thiểu 85%, và chỉ được thử việc một lần cho một công việc | … Xem … |
| Khi ký hợp đồng ở nơi làm mới (dòng 8389) | [X] mục 22 phần 19 | Phần 19, mục 22: Nghỉ việc mà công ty đòi bồi thường thì phân biệt rõ: hoàn trả chi phí đào tạo nghề, bồi thường do nghỉ không báo trước và thỏa thuận bảo mật, không cạnh tranh | … Xem mục 12 phần 11 và … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8408) | [X] mục 19 phần 19 | Phần 19, mục 19: Đổi tỉnh, thành phố làm việc tại Việt Nam không cần thủ tục chuyển quan hệ bảo hiểm: quá trình đóng bảo hiểm xã hội tự động cộng dồn toàn quốc qua mã số trên VssID | … Xem … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8409) | [X] mục 19 phần 19 | Phần 19, mục 19: Đổi tỉnh, thành phố làm việc tại Việt Nam không cần thủ tục chuyển quan hệ bảo hiểm: quá trình đóng bảo hiểm xã hội tự động cộng dồn toàn quốc qua mã số trên VssID | … Xem … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8410) | [X] mục 19 phần 19 | Phần 19, mục 19: Đổi tỉnh, thành phố làm việc tại Việt Nam không cần thủ tục chuyển quan hệ bảo hiểm: quá trình đóng bảo hiểm xã hội tự động cộng dồn toàn quốc qua mã số trên VssID | … Xem … |

## Phần 20

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 11 (dòng 306) | [X] xem mục 15 phần 20 | Phần 20, mục 15: Khi sắm đồ cho bé đừng mua xe tập đi có bánh, muốn cho bé ngồi chơi thì đổi sang trạm chơi hoặc quây chơi không bánh | …đi rồi cả người lẫn xe lăn xuống cầu thang, … |
| Mục 3 (dòng 2067) | [X] xem mục 16 phần 20 | Phần 20, mục 16: Sau khi bé sinh ra, ngày nào cũng cho uống 400 đơn vị quốc tế vitamin D, bé bú mẹ càng không được quên; bé đủ tháng trong 6 tháng đầu thường không phải bổ sung canxi riêng | … Trẻ sơ sinh bổ sung thế nào, … |
| Mục 14 (dòng 4184) | [X] xem phần 20 mục 17 | Phần 20, mục 17: Tắm cho bé thì đổ nước lạnh trước rồi pha nước nóng, thử bằng mặt trong cổ tay hoặc khuỷu tay rồi mới đặt bé vào; bình nóng lạnh tức thời đặt được nhiệt độ nước ra thì chỉnh xuống dưới 50°C | … Cách phòng bỏng khi tắm cho trẻ nhỏ, … |
| Mục 4 (dòng 5407) | [C] mục 12 của phần này | Phần 20, mục 12: Bé bị chàm nặng hoặc dị ứng trứng thì đừng né đậu phộng, theo chỉ dẫn bác sĩ cho ăn sớm, nhưng tuyệt đối không cho ăn hạt nguyên | …g, có nên tránh đậu phộng hay không thì xem … |
| Mục 4 (dòng 5407) | [C] mục 14 của phần này | Phần 20, mục 14: Mang thai, cho con bú mà đang ăn chay thì bổ sung vitamin B12 hoặc ăn thực phẩm tăng cường; thức ăn bổ sung của bé phải có thức ăn động vật, nhất định cho ăn thuần chay thì hỏi bác sĩ trước | … ăn chay, hoặc muốn cho bé ăn chay, thì xem … |
| Mục 11 (dòng 5470) | [C] mục 1 của phần này | Phần 20, mục 1: Cho trẻ sơ sinh ngủ ngửa, ngủ trên mặt phẳng cứng, cùng phòng nhưng khác giường, trên giường không để đồ mềm nào | …ế nào, trên giường đặt những gì thì bạn xem … |
| Mục 12 (dòng 5479) | [C] mục 4 của phần này | Phần 20, mục 4: 6 tháng đầu chỉ cho bú sữa mẹ, nước cũng không cần cho uống; từ 6 tháng tuổi thêm thức ăn bổ sung và tiếp tục cho bú sữa mẹ | …uổi mới bắt đầu cho ăn thức ăn bổ sung, xem … |
| Mục 13 (dòng 5488) | [C] mục 3 của phần này | Phần 20, mục 3: Tiêm đủ các vaccine trong Chương trình Tiêm chủng mở rộng miễn phí; lỡ lịch thì chỉ tiêm bù những mũi còn thiếu | … da không làm lỡ việc tiêm vaccine, bạn xem … |
| Mục 14 (dòng 5497) | [C] mục 4 của phần này | Phần 20, mục 4: 6 tháng đầu chỉ cho bú sữa mẹ, nước cũng không cần cho uống; từ 6 tháng tuổi thêm thức ăn bổ sung và tiếp tục cho bú sữa mẹ | … Cách thêm thức ăn bổ sung thì xem … |
| Mục 15 (dòng 5506) | [C] mục 11 phần này | Phần 20, mục 11: Đồ cồng kềnh thì tính theo thứ tự mượn, mua đồ cũ, mua đồ mới, đừng sắm đủ một lượt; đệm thì mua mới, ghế an toàn cũ phải kiểm tra lại rồi mới dùng | … Thứ tự sắm đồ lớn xem … |
| Mục 1 (dòng 6451) | [X] xem phần 20, mục 14 | Phần 20, mục 14: Mang thai, cho con bú mà đang ăn chay thì bổ sung vitamin B12 hoặc ăn thực phẩm tăng cường; thức ăn bổ sung của bé phải có thức ăn động vật, nhất định cho ăn thuần chay thì hỏi bác sĩ trước | …toàn còn phải bổ sung vitamin B12 mỗi ngày, … |
| Mục 3 (dòng 6466) | [X] xem thêm phần 20, mục 2 | Phần 20, mục 2: Tiêm mũi vaccine viêm gan B đầu tiên trong vòng 24 giờ sau khi sinh | …êm gan B (HBIG) trong vòng 24 giờ sau sinh (… |
| Mục 2 (dòng 7612) | [X] xem phần 20, mục 8 | Phần 20, mục 8: Trẻ chưa đủ 3 tháng tuổi sốt từ 38°C trở lên thì đi thẳng đến bệnh viện, không theo dõi ở nhà | …3 tháng tuổi mà sốt thì đưa thẳng đến viện, … |
| Mục 4 (dòng 7630) | [X] xem phần 20, mục 6 | Phần 20, mục 6: Không cho trẻ dưới 1 tuổi ăn mật ong | … đủ 1 tuổi thì không được cho uống mật ong, … |
| II. Sau khi có thai, trước khi sinh (dòng 8448) | [X] mục 11 phần 20 | Phần 20, mục 11: Đồ cồng kềnh thì tính theo thứ tự mượn, mua đồ cũ, mua đồ mới, đừng sắm đủ một lượt; đệm thì mua mới, ghế an toàn cũ phải kiểm tra lại rồi mới dùng | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8449) | [X] mục 10 phần 20 | Phần 20, mục 10: Tã không xét hãng, xét ba việc: có vừa người không, có thay thường xuyên không, có từng bị thông báo kiểm tra mẫu không | … Xem … |
| III. Khi vào viện sinh con (dòng 8455) | [X] mục 4 phần 20 | Phần 20, mục 4: 6 tháng đầu chỉ cho bú sữa mẹ, nước cũng không cần cho uống; từ 6 tháng tuổi thêm thức ăn bổ sung và tiếp tục cho bú sữa mẹ | … Xem … |
| III. Khi vào viện sinh con (dòng 8456) | [X] mục 2 phần 20 | Phần 20, mục 2: Tiêm mũi vaccine viêm gan B đầu tiên trong vòng 24 giờ sau khi sinh | … Xem … |
| III. Khi vào viện sinh con (dòng 8457) | [X] mục 7 phần 20 | Phần 20, mục 7: Mũi tiêm vitamin K lúc sinh nhất định phải tiêm | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8470) | [X] mục 1 phần 20 | Phần 20, mục 1: Cho trẻ sơ sinh ngủ ngửa, ngủ trên mặt phẳng cứng, cùng phòng nhưng khác giường, trên giường không để đồ mềm nào | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8471) | [X] mục 5 phần 20 | Phần 20, mục 5: Pha sữa công thức bằng nước từ 70°C trở lên, trẻ sinh non, trẻ nhẹ cân khi sinh và trẻ chưa đủ 2 tháng tuổi càng phải làm theo, pha xong để nguội rồi mới cho bú, sữa còn thừa thì đổ đi | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8472) | [X] mục 8 phần 20 | Phần 20, mục 8: Trẻ chưa đủ 3 tháng tuổi sốt từ 38°C trở lên thì đi thẳng đến bệnh viện, không theo dõi ở nhà | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8473) | [X] mục 9 phần 20 | Phần 20, mục 9: Đừng lắc em bé, dù mệt đến đâu hay bực đến đâu | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8479) | [X] mục 3 phần 20 | Phần 20, mục 3: Tiêm đủ các vaccine trong Chương trình Tiêm chủng mở rộng miễn phí; lỡ lịch thì chỉ tiêm bù những mũi còn thiếu | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8480) | [X] mục 4 phần 20 | Phần 20, mục 4: 6 tháng đầu chỉ cho bú sữa mẹ, nước cũng không cần cho uống; từ 6 tháng tuổi thêm thức ăn bổ sung và tiếp tục cho bú sữa mẹ | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8481) | [X] mục 6 phần 20 | Phần 20, mục 6: Không cho trẻ dưới 1 tuổi ăn mật ong | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8482) | [X] mục 12 phần 20 | Phần 20, mục 12: Bé bị chàm nặng hoặc dị ứng trứng thì đừng né đậu phộng, theo chỉ dẫn bác sĩ cho ăn sớm, nhưng tuyệt đối không cho ăn hạt nguyên | … Xem … |

## Phần 21

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 38 (dòng 1900) | [X] xem phần 21 mục 6 | Phần 21, mục 6: Mang tiền mặt xuất nhập cảnh Việt Nam: trên 5.000 đô la Mỹ hoặc trên 15 triệu đồng phải khai báo hải quan, khi rút tiền ở nước ngoài ưu tiên quẹt thẻ thay vì rút tiền mặt | …tệ ra nước ngoài có hạn mức khai báo riêng, … |
| Mục 39 (dòng 1906) | [X] xem phần 21 mục 4 | Phần 21, mục 4: Mua một gói bảo hiểm có phần y tế ở nước ngoài và chuyển viện y tế, đừng chỉ mua bảo hiểm trễ chuyến bay | … Người ra nước ngoài … |
| Mục 29 (dòng 2873) | [X] xem mục 12 phần 21 | Phần 21, mục 12: Mang thuốc ra nước ngoài thì tra trước quy định của nơi đến: thuốc cảm và thuốc ho có pseudoephedrine, codeine; thuốc ngủ, thuốc hướng thần và thuốc giảm đau mạnh: phải mang vỏ hộp gốc, đơn thuốc hoặc giấy chứng nhận của bác sĩ, chỉ mang lượng dùng cho bản thân | … chứa chất cấm hoặc vượt hạn mức kiểm soát, … |
| Mục 4 (dòng 5566) | [C] mục 3 của phần này | Phần 21, mục 3: Biết bảo hộ lãnh sự làm được gì và không làm được gì: thăm được, không đưa người ra được, chi phí vẫn phải tự trả | …h sự cũng không chi trả khoản tiền này, xem … |
| Mục 7 (dòng 5593) | [C] mục 2 của phần này | Phần 21, mục 2: Lưu số Tổng đài Bảo hộ công dân +84 981 84 84 84 và số bảo hộ lãnh sự của sứ quán, lãnh sự quán nơi đến vào điện thoại, chép thêm một bản bỏ vào ví | …chính là hai số bảo hộ lãnh sự bạn đã lưu ở … |
| Mục 12 (dòng 5641) | [C] mục 7 của phần này | Phần 21, mục 7: Hộ chiếu, thị thực, căn cước công dân đều chụp ảnh lưu một bản trên đám mây, mất thì báo công an trước rồi xin cấp lại giấy tờ đi lại | …huốc thì chụp ảnh lưu một bản, cách lưu xem … |
| Mục 14 (dòng 7211) | [X] xem phần 21, mục 5 | Phần 21, mục 5: «Tuyển dụng lương cao ở nước ngoài» không qua kênh hợp pháp thì nhất loạt coi là lừa đảo, tham gia lừa đảo viễn thông còn có thể bị truy cứu hình sự | …g lương cao ở nước ngoài và các khu lừa đảo … |

## Phần 22

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 2 (dòng 225) | [X] xem mục 12 phần 22 | Phần 22, mục 12: Trượt tuyết, trượt ván tuyết, trượt patin, đạp xe địa hình thì đội mũ bảo hiểm | …ểm khi trượt tuyết, trượt ván tuyết, đạp xe … |
| Mục 6 (dòng 727) | [X] xem mục 4 phần 22 | Phần 22, mục 4: Không ăn kẹo và đồ ăn vặt người lạ đưa, không uống đồ uống đã rời khỏi tầm mắt, không nhận đầu pod người khác đưa | … trộn chất ma túy như cannabinoid tổng hợp, … |
| Mục 36 (dòng 997) | [X] xem mục 11 phần 22 | Phần 22, mục 11: Uống rượu thì đừng ngâm suối nước nóng, đừng xông hơi, về nhà cũng đừng ngâm bồn nước nóng | … … |
| Mục 18 (dòng 1277) | [X] xem phần 22, mục 6 | Phần 22, mục 6: Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy: mức độ ảnh hưởng chống trầm cảm (độ lớn hiệu quả) tỷ lệ thuận với cường độ | … trầm cảm, cường độ càng lớn càng hiệu quả (… |
| Mục 23 (dòng 1326) | [X] xem phần 22, mục 8 | Phần 22, mục 8: Muốn dịu lại ngay tại chỗ, dùng 5 phút «thở dài theo chu kỳ»: hít vào hai đoạn, thở ra kéo dài | … Cách dùng ngay tại chỗ … |
| Mục 23 (dòng 1326) | [X] xem phần 22, mục 6 | Phần 22, mục 6: Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy: mức độ ảnh hưởng chống trầm cảm (độ lớn hiệu quả) tỷ lệ thuận với cường độ | … dài, nó có hiệu quả với tâm trạng suy sụp, … |
| Mục 46 (dòng 4472) | [X] xem mục 11 của phần 22 | Phần 22, mục 11: Uống rượu thì đừng ngâm suối nước nóng, đừng xông hơi, về nhà cũng đừng ngâm bồn nước nóng | … … |
| Mục 4 (dòng 5695) | [C] mục 3 của phần này | Phần 22, mục 3: Trong quán có người đưa “đồ” thì đứng dậy đi ngay: chứa chấp hay cung cấp đều không phải “giúp bạn bè” | …, viên nén, đầu pod lạ thì làm thế nào, xem … |
| Mục 13 (dòng 5776) | [C] mục 9 của phần này | Phần 22, mục 9: Coi việc «gặp gỡ người khác định kỳ» là một khoản chi cho sức khỏe, đừng chỉ lúc tâm trạng tệ mới tìm người: người ít qua lại với ai có nguy cơ tử vong cao hơn, nhưng chưa phân định được đâu là nhân đâu là quả | … làm được cùng người khác thì tính luôn vào … |
| Mục 13 (dòng 5776) | [C] mục 6 của phần này | Phần 22, mục 6: Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy: mức độ ảnh hưởng chống trầm cảm (độ lớn hiệu quả) tỷ lệ thuận với cường độ | … chọn món phải vận động thì tính vào … |
| Mục 13 (dòng 5776) | [C] mục 6 của phần này | Phần 22, mục 6: Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy: mức độ ảnh hưởng chống trầm cảm (độ lớn hiệu quả) tỷ lệ thuận với cường độ | … Việc mình tự làm được thì xem … |
| Mục 6 (dòng 6788) | [X] xem phần 22, mục 9 | Phần 22, mục 9: Coi việc «gặp gỡ người khác định kỳ» là một khoản chi cho sức khỏe, đừng chỉ lúc tâm trạng tệ mới tìm người: người ít qua lại với ai có nguy cơ tử vong cao hơn, nhưng chưa phân định được đâu là nhân đâu là quả | …Tỷ số chết của người sống một mình là 1,32, … |
| Mục 20 (dòng 7063) | [X] phần 22, mục 12 | Phần 22, mục 12: Trượt tuyết, trượt ván tuyết, trượt patin, đạp xe địa hình thì đội mũ bảo hiểm | …n 1, mục 2 (đội mũ bảo hiểm và cài chặt) và … |
| Mục 21 (dòng 7072) | [X] xem phần 22, mục 12 | Phần 22, mục 12: Trượt tuyết, trượt ván tuyết, trượt patin, đạp xe địa hình thì đội mũ bảo hiểm | …iệc đội mũ bảo hiểm khi đạp xe, trượt tuyết … |
| Trước khi quyết định: sổ quan hệ con ngư (dòng 8340) | [X] mục 9 phần 22 | Phần 22, mục 9: Coi việc «gặp gỡ người khác định kỳ» là một khoản chi cho sức khỏe, đừng chỉ lúc tâm trạng tệ mới tìm người: người ít qua lại với ai có nguy cơ tử vong cao hơn, nhưng chưa phân định được đâu là nhân đâu là quả | … Xem … |
| Tìm chỗ ở tại thành phố mới (dòng 8393) | [X] mục 10 phần 22 | Phần 22, mục 10: Chọn chỗ ở thì tính cả mảng xanh quanh đó, nhưng đừng trông vào việc «đi công viên nhiều» để sống lâu | … Xem … |

## Phần 23

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 1 (dòng 5806) | [C] mục 5 và mục 10 của phần này | Phần 23, mục 5: Không đỗ trung học phổ thông không có nghĩa là hết đường: trung cấp nghề có tuyển liên thông và thi riêng, tuyển dụng vị trí kỹ năng của đơn vị sự nghiệp còn được hạ yêu cầu học vấn | … trung cấp nghề và các tiêu chí chọn nghề ở … |
| Mục 1 (dòng 5806) | [C] mục 5 và mục 10 của phần này | Phần 23, mục 10: Chọn kỹ năng thì ưu tiên xem «có phải động tay, có phải phán đoán tại chỗ hay không», loại này khó bị tự động hóa thay thế nhất | … trung cấp nghề và các tiêu chí chọn nghề ở … |
| Mục 2 (dòng 5810) | [C] mục 4 của phần này | Phần 23, mục 4: «Không học nổi» thì tính theo chính sách Việt Nam một lượt trước: phổ thông công lập và trung cấp sau cấp hai được miễn học phí, vay học tập tối đa 4 triệu đồng mỗi tháng | … phần học phí xem … |
| Mục 6 (dòng 5848) | [C] mục 7 của phần này | Phần 23, mục 7: Nhớ vạch chuẩn trước: mỗi năm học thêm, suất sinh lời cá nhân trung bình trên toàn cầu (phần rơi vào thu nhập của chính mình) khoảng 9% một năm | … Mức trung bình toàn cầu xem … |
| Mục 6 (dòng 5851) | [C] mục 4 của phần này | Phần 23, mục 4: «Không học nổi» thì tính theo chính sách Việt Nam một lượt trước: phổ thông công lập và trung cấp sau cấp hai được miễn học phí, vay học tập tối đa 4 triệu đồng mỗi tháng | …rừ đi những khoản miễn học phí và trợ cấp ở … |
| Mục 6 (dòng 5851) | [C] mục 2 của phần này | Phần 23, mục 2: Đưa cả câu «học có ích không» vào bài toán tỷ lệ tử vong: mỗi năm học thêm, nguy cơ tử vong ở người trưởng thành giảm khoảng 1,9% | …ập), ngoài ra còn phải tính thêm bài toán ở … |
| Mục 6 (dòng 5851) | [C] mục 7 của phần này | Phần 23, mục 7: Nhớ vạch chuẩn trước: mỗi năm học thêm, suất sinh lời cá nhân trung bình trên toàn cầu (phần rơi vào thu nhập của chính mình) khoảng 9% một năm | … Mức trung bình toàn cầu 9% ở … |
| Mục 6 (dòng 5851) | [C] mục 5 của phần này | Phần 23, mục 5: Không đỗ trung học phổ thông không có nghĩa là hết đường: trung cấp nghề có tuyển liên thông và thi riêng, tuyển dụng vị trí kỹ năng của đơn vị sự nghiệp còn được hạ yêu cầu học vấn | … ngưỡng học vấn luật định xem … |
| Mục 24 (dòng 6013) | [C] mục 6 của phần này | Phần 23, mục 6: Đưa «đi học hay đi làm» thành một bài toán: ba năm lương kiếm sớm khi đi làm trước, so với mức chênh lệch thu nhập hằng năm trong mấy chục năm sau nhờ học tiếp | … Cách tính giống … |
| Mục 25 (dòng 6019) | [C] mục 24 của phần này | Phần 23, mục 24: Tốt nghiệp đại học có nên học tiếp thạc sĩ: trước hết tính học phí và hai ba năm lương bị mất, rồi xem ngành mình học có kiếm được nhiều hơn không; người đã đi làm có thể học vừa làm vừa học, bằng có giá trị pháp lý như nhau | …cứu của Bộ Giáo dục Anh công bố năm 2020 mà … |
| Mục 25 (dòng 6022) | [C] mục 24 của phần này | Phần 23, mục 24: Tốt nghiệp đại học có nên học tiếp thạc sĩ: trước hết tính học phí và hai ba năm lương bị mất, rồi xem ngành mình học có kiếm được nhiều hơn không; người đã đi làm có thể học vừa làm vừa học, bằng có giá trị pháp lý như nhau | … Hạn chế của số liệu thu nhập giống … |
| Mục 1 (dòng 7094) | [X] xem phần 23 mục 4 và mục 5 | Phần 23, mục 4: «Không học nổi» thì tính theo chính sách Việt Nam một lượt trước: phổ thông công lập và trung cấp sau cấp hai được miễn học phí, vay học tập tối đa 4 triệu đồng mỗi tháng | … trung cấp, cao đẳng nghề và hỗ trợ học phí … |
| Mục 1 (dòng 7094) | [X] xem phần 23 mục 4 và mục 5 | Phần 23, mục 5: Không đỗ trung học phổ thông không có nghĩa là hết đường: trung cấp nghề có tuyển liên thông và thi riêng, tuyển dụng vị trí kỹ năng của đơn vị sự nghiệp còn được hạ yêu cầu học vấn | … trung cấp, cao đẳng nghề và hỗ trợ học phí … |
| Mục 10 (dòng 7175) | [X] xem phần 23 mục 8 | Phần 23, mục 8: Trước khi bỏ tiền thi chứng chỉ, tra xem chứng chỉ đó có nằm trong hệ thống kỹ năng nghề quốc gia hoặc do cơ quan có thẩm quyền tại Việt Nam cấp phép hay không | … chuyện bỏ tiền mua chứng chỉ nhái … |
| Trước khi quyết định: sổ tiền (dòng 8355) | [X] mục 12 phần 23 | Phần 23, mục 12: Đừng coi «trên mạng nói lương cao» là thiếu người, tra Bản tin thị trường lao động và số liệu thu nhập thực tế của địa phương | … Xem … |
| Trước khi quyết định: sổ tiền (dòng 8358) | [X] mục 6 phần 23 | Phần 23, mục 6: Đưa «đi học hay đi làm» thành một bài toán: ba năm lương kiếm sớm khi đi làm trước, so với mức chênh lệch thu nhập hằng năm trong mấy chục năm sau nhờ học tiếp | … Xem … |

## Phần 24

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 10 (dòng 763) | [X] xem mục 12 phần 24 | Phần 24, mục 12: Trước khi trồng răng, yêu cầu báo giá trọn gói bằng văn bản từng hạng mục và phân biệt rõ phần điều trị bệnh lý với phần tự trả | …g những mục nào được bảo hiểm y tế chi trả, … |
| Mục 19 (dòng 1290) | [X] phần 24, mục 7 | Phần 24, mục 7: Thương bệnh nặng và gấp thì đi thẳng tới bàn phân loại tại khoa Cấp cứu, đừng xếp hàng chờ ở quầy đăng ký khám thường | … nặng của bệnh chứ không theo ai đến trước (… |
| Mục 19 (dòng 1290) | [X] xem phần 24, mục 11 | Phần 24, mục 11: Cảm ơn bác sĩ thì viết thư cảm ơn hoặc điền phiếu khảo sát hài lòng, đừng đưa phong bì | … đường thư cảm ơn và đánh giá mức hài lòng, … |
| Mục 10 (dòng 2468) | [X] xem phần 24, mục 8 | Phần 24, mục 8: Không mang tiền, không mang giấy tờ hay chưa rõ nhân thân thì khoa Cấp cứu vẫn phải tiếp nhận và cứu chữa trước | …ấp cứu vì bệnh viện bị cấm từ chối cấp cứu (… |
| Mục 40 (dòng 2972) | [X] xem mục 11 phần 24 | Phần 24, mục 11: Cảm ơn bác sĩ thì viết thư cảm ơn hoặc điền phiếu khảo sát hài lòng, đừng đưa phong bì | …hong bì trong bệnh viện thuộc quy tắc khác, … |
| Mục 40 (dòng 4418) | [X] xem mục 7 của phần 24 | Phần 24, mục 7: Thương bệnh nặng và gấp thì đi thẳng tới bàn phân loại tại khoa Cấp cứu, đừng xếp hàng chờ ở quầy đăng ký khám thường | … … |
| Mục 41 (dòng 4427) | [X] xem mục 9 và 10 của phần 24 | Phần 24, mục 9: Đợi điều trị kết thúc hoặc tổn thương ổn định rồi mới đi giám định tỷ lệ tổn thương cơ thể | …tật, có nên làm thẻ người khuyết tật không, … |
| Mục 41 (dòng 4427) | [X] xem mục 9 và 10 của phần 24 | Phần 24, mục 10: Chữa xong mà còn suy giảm chức năng lâu dài thì nộp hồ sơ tại UBND cấp xã nơi cư trú để xin Giấy xác nhận khuyết tật | …tật, có nên làm thẻ người khuyết tật không, … |
| Mục 48 (dòng 4490) | [X] xem mục 12 của phần 24 | Phần 24, mục 12: Trước khi trồng răng, yêu cầu báo giá trọn gói bằng văn bản từng hạng mục và phân biệt rõ phần điều trị bệnh lý với phần tự trả | … Cách hỏi giá trồng răng … |
| Mục 2 (dòng 4814) | [X] mục 13 phần 24 | Phần 24, mục 13: Khi bệnh viện thiếu thuốc hiếm hoặc thiết bị y tế loại C, D, giữ đơn chỉ định và hóa đơn hợp pháp để nộp cơ quan BHXH thanh toán trực tiếp | … Xem thêm … |
| Mục 3 (dòng 4823) | [X] xem mục 5 phần 24 | Phần 24, mục 5: Mỗi lần khám xong, tự lưu một bản bệnh án, báo cáo xét nghiệm và phim ảnh | … Bệnh án và phim chụp sao lưu thế nào, … |
| Mục 5 (dòng 4841) | [X] theo mục 14 phần 24 | Phần 24, mục 14: Bệnh mạn tính thuộc danh mục cho phép và đã ổn định có thể tái khám từ xa qua kênh chính thức của bệnh viện, trường hợp cấp tính hoặc cần khám thực thể vẫn phải đến viện | …hoặc kiểm tra khả năng khám chữa bệnh từ xa … |
| Mục 9 (dòng 6714) | [X] xem phần 24, mục 12 | Phần 24, mục 12: Trước khi trồng răng, yêu cầu báo giá trọn gói bằng văn bản từng hạng mục và phân biệt rõ phần điều trị bệnh lý với phần tự trả | … Bảo hiểm y tế không chi trả chỉnh nha, … |
| Phần 33 (dòng 7374) | [X] xem phần 24, mục 10 | Phần 24, mục 10: Chữa xong mà còn suy giảm chức năng lâu dài thì nộp hồ sơ tại UBND cấp xã nơi cư trú để xin Giấy xác nhận khuyết tật | …tật và 3 mức độ khuyết tật đánh giá ra sao, … |
| Phần 33 (dòng 7374) | [X] xem phần 24, mục 9 | Phần 24, mục 9: Đợi điều trị kết thúc hoặc tổn thương ổn định rồi mới đi giám định tỷ lệ tổn thương cơ thể | …thương cơ thể phải đợi đến lúc nào mới làm, … |
| Mục 7 (dòng 7453) | [X] xem mục 10 phần 24 | Phần 24, mục 10: Chữa xong mà còn suy giảm chức năng lâu dài thì nộp hồ sơ tại UBND cấp xã nơi cư trú để xin Giấy xác nhận khuyết tật | … Quy trình xin cấp Giấy xác nhận khuyết tật … |
| Mục 16 (dòng 7534) | [X] xem phần 24, mục 1 | Phần 24, mục 1: Bệnh thông thường khám ở cấp ban đầu hoặc cấp cơ bản đúng quy định để hưởng trọn mức hưởng BHYT, chuyển lên cấp chuyên sâu phải xin giấy chuyển cơ sở khám chữa bệnh | … bắt đầu được bảo hiểm chi trả tính ra sao, … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8413) | [X] mục 4 phần 24 | Phần 24, mục 4: Khi đi khám ở tỉnh khác, kiểm tra cấp của bệnh viện và mang theo thẻ BHYT hoặc Căn cước / VNeID mức độ 2 để hưởng thông cấp toàn quốc | … Xem mục 2 phần 16 và … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8414) | [X] mục 5 phần 24 | Phần 24, mục 5: Mỗi lần khám xong, tự lưu một bản bệnh án, báo cáo xét nghiệm và phim ảnh | … Xem … |
| Ba tháng đầu (dòng 8517) | [X] mục 5 phần 24 | Phần 24, mục 5: Mỗi lần khám xong, tự lưu một bản bệnh án, báo cáo xét nghiệm và phim ảnh | … Xem … |
| Khi bệnh đã ổn định (dòng 8541) | [X] mục 1 phần 24 | Phần 24, mục 1: Bệnh thông thường khám ở cấp ban đầu hoặc cấp cơ bản đúng quy định để hưởng trọn mức hưởng BHYT, chuyển lên cấp chuyên sâu phải xin giấy chuyển cơ sở khám chữa bệnh | … Xem … |
| Khi bệnh đã ổn định (dòng 8542) | [X] mục 2 phần 24 | Phần 24, mục 2: Phân biệt đi khám đúng cấp, thông cấp và tự vượt cấp để tránh bị giảm mức hưởng hoặc không được quỹ BHYT chi trả | … Xem … |
| Khi bệnh đã ổn định (dòng 8543) | [X] mục 3 phần 24 | Phần 24, mục 3: Muốn lên bệnh viện cấp chuyên sâu thì xin giấy chuyển cơ sở khám chữa bệnh và đặt lịch qua kênh chính thức, đừng tìm cò bán số khám | … Xem … |
| Khi bệnh đã ổn định (dòng 8544) | [X] mục 4 phần 24 | Phần 24, mục 4: Khi đi khám ở tỉnh khác, kiểm tra cấp của bệnh viện và mang theo thẻ BHYT hoặc Căn cước / VNeID mức độ 2 để hưởng thông cấp toàn quốc | … Xem … |

## Phần 25

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 44 (dòng 1954) | [X] xem mục 9 phần 25 | Phần 25, mục 9: Các khoản tiền thân nhân được lĩnh từ Bảo hiểm xã hội khi người thân qua đời: trợ cấp mai táng, trợ cấp tuất và chế độ tai nạn lao động | …lĩnh các khoản tiền sau khi người thân mất, … |
| Mục 2 (dòng 4949) | [X] xem phần 25, mục 12 | Phần 25, mục 12: Người nhà qua đời, rút tiền gửi ngân hàng hay sang tên nhà đất thừa kế đều cần lập văn bản khai nhận hoặc thỏa thuận phân chia di sản có công chứng, chứng thực | …n và tránh tranh chấp khi khai nhận di sản (… |
| Mục 13 (dòng 6851) | [X] xem phần 25, mục 11 | Phần 25, mục 11: Người thân qua đời để lại nợ, người thừa kế chỉ trả trong phạm vi di sản để lại; không muốn nhận thì lập văn bản từ chối nhận di sản trước thời điểm phân chia di sản | … Cách xử lý di sản và nợ … |
| Mục 13 (dòng 6851) | [X] xem phần 25, mục 9 | Phần 25, mục 9: Các khoản tiền thân nhân được lĩnh từ Bảo hiểm xã hội khi người thân qua đời: trợ cấp mai táng, trợ cấp tuất và chế độ tai nạn lao động | …iền bảo hiểm xã hội cần đi làm thủ tục nhận … |

## Phần 26

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 16 (dòng 3709) | [X] xem thêm mục 4 phần 26 | Phần 26, mục 4: Trang tin tổng hợp và mạng xã hội phải dùng tên miền .vn và đặt máy chủ tại Việt Nam, App thương mại điện tử phải đăng ký Bộ Công Thương, nhà cung cấp hạ tầng phải đủ tư cách theo Luật Viễn thông | … Chi tiết giấy phép theo mô hình … |
| Mục 19 (dòng 3736) | [X] xem mục 2 phần 26 | Phần 26, mục 2: Website tự bán hàng có đặt hàng trực tuyến phải thông báo Bộ Công Thương, mở sàn cho người khác bán phải đăng ký sàn TMĐT, còn tổng hợp tin hoặc cho đăng bài phải xin phép theo Nghị định 147 | …nh và tuân thủ điều kiện thu tiền nền tảng, … |
| Mục 19 (dòng 3736) | [X] xem mục 10 phần 26 | Phần 26, mục 10: Đừng tùy tiện lưu dữ liệu người dùng ở nước ngoài, chuyển dữ liệu cá nhân ra nước ngoài phải lập hồ sơ đánh giá tác động gửi Bộ Công an | … dùng ra nước ngoài có điều kiện luật định, … |
| Mục 11 (dòng 6394) | [C] mục 4 phần này | Phần 26, mục 4: Trang tin tổng hợp và mạng xã hội phải dùng tên miền .vn và đặt máy chủ tại Việt Nam, App thương mại điện tử phải đăng ký Bộ Công Thương, nhà cung cấp hạ tầng phải đủ tư cách theo Luật Viễn thông | …vn> (xem thêm … |
| III. Chọn máy chủ: ba mức, chọn thế nào (dòng 8159) | [X] mục 5 đến 10 của phần 26 | Phần 26, mục 5: Cho người dùng lên bán hàng thì nền tảng phải định danh người bán, lưu dữ liệu giao dịch và khấu trừ nộp thuế thay hoặc báo cáo cho cơ quan thuế | …ránh được nghĩa vụ pháp luật Việt Nam ở các … |
| III. Chọn máy chủ: ba mức, chọn thế nào (dòng 8159) | [X] mục 5 đến 10 của phần 26 | Phần 26, mục 6: Nội dung người dùng đăng thì bạn phải quản: cơ chế duyệt, kênh báo cáo, phát hiện vi phạm là dừng truyền ngay và báo cáo | …ránh được nghĩa vụ pháp luật Việt Nam ở các … |
| III. Chọn máy chủ: ba mức, chọn thế nào (dòng 8159) | [X] mục 5 đến 10 của phần 26 | Phần 26, mục 7: Cung cấp dịch vụ đăng thông tin và tin nhắn tức thời thì phải yêu cầu người dùng cung cấp thông tin danh tính thật | …ránh được nghĩa vụ pháp luật Việt Nam ở các … |
| III. Chọn máy chủ: ba mức, chọn thế nào (dòng 8159) | [X] mục 5 đến 10 của phần 26 | Phần 26, mục 8: Tài khoản người dưới 16 tuổi phải do cha mẹ đăng ký và giám sát, giao dịch tặng thưởng của trẻ em không có sự đồng ý có thể bị đòi lại | …ránh được nghĩa vụ pháp luật Việt Nam ở các … |
| III. Chọn máy chủ: ba mức, chọn thế nào (dòng 8159) | [X] mục 5 đến 10 của phần 26 | Phần 26, mục 9: Nhận yêu cầu xâm phạm quyền sở hữu trí tuệ thì xử lý gỡ bỏ đúng hạn, quy trình phản đối và khôi phục theo mốc 10 ngày làm việc | …ránh được nghĩa vụ pháp luật Việt Nam ở các … |
| III. Chọn máy chủ: ba mức, chọn thế nào (dòng 8159) | [X] mục 5 đến 10 của phần 26 | Phần 26, mục 10: Đừng tùy tiện lưu dữ liệu người dùng ở nước ngoài, chuyển dữ liệu cá nhân ra nước ngoài phải lập hồ sơ đánh giá tác động gửi Bộ Công an | …ránh được nghĩa vụ pháp luật Việt Nam ở các … |

## Phần 27

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 20 (dòng 387) | [X] xem mục 18 phần 27 | Phần 27, mục 18: Gặp mùa cúm khi đang mang thai thì tiêm một mũi vaccine cúm bất hoạt, giai đoạn nào của thai kỳ cũng tiêm được, đừng dùng loại xịt mũi | … Phụ nữ mang thai … |
| Mục 20 (dòng 3231) | [X] xem thêm mục 7                 phần 27 | Phần 27, mục 7: Học thuộc danh sách «đi bệnh viện ngay» này, trong thai kỳ và một năm sau sinh đều tính | …Khoa Cấp cứu / Bệnh viện Tâm thần gần nhất (… |
| Mục 20 (dòng 3231) | [X] phần 27, mục 16 | Phần 27, mục 16: Đừng bỏ qua lần khám lại 42 ngày sau sinh, ở một số nơi lần khám này đồng thời là sàng lọc trầm cảm sau sinh | …Bệnh viện Tâm thần gần nhất (xem thêm mục 7 … |
| Mục 42 (dòng 4436) | [X] xem mục 20 của phần 27 | Phần 27, mục 20: Sinh xong, khi quan hệ lại thì phải tránh thai, cho con bú không phải là biện pháp tránh thai; muốn có thai tiếp thì chờ ít nhất 18 tháng, Tổ chức Y tế Thế giới khuyến nghị ít nhất hai năm | … Cách tránh thai hằng ngày sau khi sinh con … |
| Mục 7 (dòng 5120) | [X] mục 1 phần 27 | Phần 27, mục 1: Chuẩn bị có thai thì bắt đầu uống 0,4 mg acid folic mỗi ngày, uống đến hết 3 tháng đầu thai kỳ | …định có con rồi thì làm gì tiếp, bắt đầu từ … |
| Mục 2 (dòng 5389) | [X] xem mục 3 của phần 27 | Phần 27, mục 3: Lần khám thai đầu làm luôn ba xét nghiệm HIV, giang mai, viêm gan B; xét ra HIV thì cũng có thuốc chặn lây miễn phí | … mẹ xét nghiệm viêm gan B lúc khám thai thì … |
| Mục 13 (dòng 5488) | [X] xem mục 13 của phần 27 | Phần 27, mục 13: Đừng từ chối xét nghiệm máu gót chân và sàng lọc thính lực cho trẻ sơ sinh | … Sàng lọc trẻ sơ sinh thì bạn … |
| Mục 14 (dòng 5497) | [X] xem mục 1 của phần 27 | Phần 27, mục 1: Chuẩn bị có thai thì bắt đầu uống 0,4 mg acid folic mỗi ngày, uống đến hết 3 tháng đầu thai kỳ | …c ăn bổ sung), acid folic khi mang thai thì … |
| Mục 20 (dòng 6622) | [C] mục 16 của phần này | Phần 27, mục 16: Đừng bỏ qua lần khám lại 42 ngày sau sinh, ở một số nơi lần khám này đồng thời là sàng lọc trầm cảm sau sinh | …bác sĩ ở lần khám lại 42 ngày sau sinh, xem … |
| Mục 5 (dòng 7639) | [X] xem phần 27, mục 5 | Phần 27, mục 5: Ai có yếu tố nguy cơ cao tiền sản giật thì từ sau tuần thai 12 uống mỗi ngày một viên aspirin liều thấp theo chỉ định của bác sĩ | …spirin liều thấp để phòng tiền sản giật thì … |
| I. Khi chuẩn bị mang thai (dòng 8429) | [X] mục 1 phần 27 | Phần 27, mục 1: Chuẩn bị có thai thì bắt đầu uống 0,4 mg acid folic mỗi ngày, uống đến hết 3 tháng đầu thai kỳ | … Xem … |
| I. Khi chuẩn bị mang thai (dòng 8430) | [X] mục 11 phần 27 | Phần 27, mục 11: Trước khi mang thai hãy kiểm tra thẻ BHYT của vợ và thời gian đóng BHXH của cả hai vợ chồng để không mất quyền lợi viện phí và trợ cấp thai sản | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8436) | [X] mục 2 phần 27 | Phần 27, mục 2: Trong 3 tháng đầu thai kỳ đi lập Sổ theo dõi sức khỏe bà mẹ và trẻ em, dùng thẻ BHYT khám thai định kỳ và hưởng 5 lần nghỉ khám thai theo BHXH | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8437) | [X] mục 3 phần 27 | Phần 27, mục 3: Lần khám thai đầu làm luôn ba xét nghiệm HIV, giang mai, viêm gan B; xét ra HIV thì cũng có thuốc chặn lây miễn phí | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8438) | [X] mục 4 phần 27 | Phần 27, mục 4: Suốt thai kỳ không một điếu thuốc, không một ngụm rượu, người nhà cũng đừng hút trong nhà | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8439) | [X] mục 5 phần 27 | Phần 27, mục 5: Ai có yếu tố nguy cơ cao tiền sản giật thì từ sau tuần thai 12 uống mỗi ngày một viên aspirin liều thấp theo chỉ định của bác sĩ | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8440) | [X] mục 6 phần 27 | Phần 27, mục 6: Từ tuần thai 24 trở đi làm một lần sàng lọc tiểu đường thai kỳ, đừng ngại chuyện uống nước đường | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8442) | [X] mục 7 phần 27 | Phần 27, mục 7: Học thuộc danh sách «đi bệnh viện ngay» này, trong thai kỳ và một năm sau sinh đều tính | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8443) | [X] mục 9 phần 27 | Phần 27, mục 9: Muốn giảm đau khi sinh thì nói thẳng ra, nó không làm tăng nguy cơ mổ lấy thai | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8444) | [X] mục 10 phần 27 | Phần 27, mục 10: Không có chỉ định y học thì đừng chủ động đòi mổ lấy thai, cũng đừng vì chọn ngày mà lên bàn mổ | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8445) | [X] mục 11 phần 27 | Phần 27, mục 11: Trước khi mang thai hãy kiểm tra thẻ BHYT của vợ và thời gian đóng BHXH của cả hai vợ chồng để không mất quyền lợi viện phí và trợ cấp thai sản | … Xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8450) | [X] mục 12 phần 27 | Phần 27, mục 12: Lấy xong Giấy chứng sinh trước khi ra viện, chốt sẵn tên con và đối chiếu kỹ thông tin cha mẹ để tránh sai sót | … Xem … |
| III. Khi vào viện sinh con (dòng 8454) | [X] mục 8 phần 27 | Phần 27, mục 8: Vỡ ối thì nằm phẳng tại chỗ, kê cao mông, gọi 115; đừng đi lại cũng đừng tắm | … Xem … |
| III. Khi vào viện sinh con (dòng 8458) | [X] mục 13 phần 27 | Phần 27, mục 13: Đừng từ chối xét nghiệm máu gót chân và sàng lọc thính lực cho trẻ sơ sinh | … Xem … |
| IV. Trước khi xuất viện (dòng 8462) | [X] mục 12 phần 27 | Phần 27, mục 12: Lấy xong Giấy chứng sinh trước khi ra viện, chốt sẵn tên con và đối chiếu kỹ thông tin cha mẹ để tránh sai sót | … Xem … |
| IV. Trước khi xuất viện (dòng 8463) | [X] mục 14 phần 27 | Phần 27, mục 14: Trẻ em dưới 6 tuổi được cấp thẻ BHYT miễn phí; chưa kịp có thẻ vẫn dùng Giấy chứng sinh để hưởng BHYT ngay tại bệnh viện | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8468) | [X] mục 15 phần 27 | Phần 27, mục 15: Trong vòng 60 ngày sau sinh, làm thủ tục liên thông Khai sinh — Thường trú — BHYT cho con; việc tiêm chủng thực hiện theo nơi ở không cần đợi giấy tờ | … Xem … |
| V. Tháng đầu sau khi sinh (dòng 8474) | [X] mục 7 phần 27 | Phần 27, mục 7: Học thuộc danh sách «đi bệnh viện ngay» này, trong thai kỳ và một năm sau sinh đều tính | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8478) | [X] mục 16 phần 27 | Phần 27, mục 16: Đừng bỏ qua lần khám lại 42 ngày sau sinh, ở một số nơi lần khám này đồng thời là sàng lọc trầm cảm sau sinh | … Xem … |

## Phần 28

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 29 (dòng 468) | [X] xem mục 4 phần 28 | Phần 28, mục 4: Đừng mua thuốc giảm cân, cà phê giảm cân, kẹo giảm cân và mơ ngâm enzyme (loại mơ được quảng cáo là ngâm enzyme) hứa hẹn «gầy nhanh» | … phân biệt thực phẩm chức năng mua qua mạng … |
| Mục 26 (dòng 2274) | [X] xem phần 28, mục 1 | Phần 28, mục 1: Đừng dùng kiêng ăn cực đoan, nhịn ăn hay gây nôn để kiểm soát cân nặng; muốn giảm thì giảm bằng vận động | …Nhịn ăn cực đoan và gây nôn là chuyện khác, … |
| Mục 3 (dòng 6660) | [C] mục 2 của phần này | Phần 28, mục 2: Trước khi tiêm, cấy chỉ hay mổ, hãy kiểm tra hai thứ: cơ sở có Giấy phép hoạt động khám bệnh, chữa bệnh chuyên khoa thẩm mỹ không, và người trực tiếp làm có Giấy phép hành nghề bác sĩ phù hợp không | … Trước khi làm, đối chiếu một lượt theo … |
| Mục 6 (dòng 6684) | [C] mục 2 của phần này | Phần 28, mục 2: Trước khi tiêm, cấy chỉ hay mổ, hãy kiểm tra hai thứ: cơ sở có Giấy phép hoạt động khám bệnh, chữa bệnh chuyên khoa thẩm mỹ không, và người trực tiếp làm có Giấy phép hành nghề bác sĩ phù hợp không | … ở tiệm làm đẹp đều không hợp quy định, xem … |
| Mục 6 (dòng 6687) | [C] mục 5 và mục 7 của phần này | Phần 28, mục 5: Đừng dùng steroid đồng hóa («mũi tiêm tăng cơ», «thuốc uống») để lên cơ | … Steroid và hormone giới tính ở … |
| Mục 6 (dòng 6687) | [C] mục 5 và mục 7 của phần này | Phần 28, mục 7: Thuốc hormone giới tính chỉ dùng khi bác sĩ kê đơn và có tái khám định kỳ; đừng mua qua mạng, đừng tự tăng liều | … Steroid và hormone giới tính ở … |
| Mục 9 (dòng 6714) | [C] mục 2 của phần này | Phần 28, mục 2: Trước khi tiêm, cấy chỉ hay mổ, hãy kiểm tra hai thứ: cơ sở có Giấy phép hoạt động khám bệnh, chữa bệnh chuyên khoa thẩm mỹ không, và người trực tiếp làm có Giấy phép hành nghề bác sĩ phù hợp không | … Muốn tra thì xem … |
| Phần 34 (dòng 7592) | [X] xem phần 28, mục 6 | Phần 28, mục 6: Muốn uống thuốc giảm cân hay tiêm thuốc giảm cân như semaglutide thì đến bệnh viện lấy đơn, tăng liều và tái khám theo lịch bác sĩ; đừng mua ở cửa hàng online giao hàng không cần đơn, cũng đừng đến tiệm làm đẹp để tiêm | … kê đơn trên mạng phải qua duyệt đơn trước, … |

## Phần 29

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 44 (dòng 1954) | [X] xem mục 13 phần 29 | Phần 29, mục 13: Đừng lấy cái chết làm cách trả nợ: bảo hiểm nhân thọ trong 2 năm không bồi thường, tai nạn lao động không được công nhận, nợ vẫn bị trừ từ di sản trước | …n lấy cái chết để xóa nợ thì không đi được, … |
| Mục 42 (dòng 4436) | [X] xem mục 14 của phần 29 | Phần 29, mục 14: Sau khi bản thân gặp tai nạn xe, bị đánh hay trải qua thảm họa, đừng trông vào buổi nói chuyện tâm lý một lần làm ngay sau khi xảy ra; quá một tháng mà ác mộng, hồi tưởng và cảnh giác vẫn còn nặng thì đi khoa tâm thần làm liệu pháp tâm lý tập trung vào sang chấn | … gặp ác mộng, vẫn hồi tưởng lại cảnh cũ thì … |
| Mục 10 (dòng 5227) | [X] xem phần 29 mục 14 | Phần 29, mục 14: Sau khi bản thân gặp tai nạn xe, bị đánh hay trải qua thảm họa, đừng trông vào buổi nói chuyện tâm lý một lần làm ngay sau khi xảy ra; quá một tháng mà ác mộng, hồi tưởng và cảnh giác vẫn còn nặng thì đi khoa tâm thần làm liệu pháp tâm lý tập trung vào sang chấn | … rối loạn căng thẳng sau sang chấn … |
| Mục 11 (dòng 6278) | [X] xem mục 13 phần 29 | Phần 29, mục 13: Đừng lấy cái chết làm cách trả nợ: bảo hiểm nhân thọ trong 2 năm không bồi thường, tai nạn lao động không được công nhận, nợ vẫn bị trừ từ di sản trước | … Vì sao không thể lấy cái chết để xóa nợ, … |
| Mục 1 (dòng 6743) | [C] mục 6 phần này | Phần 29, mục 6: Không có người thân cũng không có bạn, thay «người theo dõi bạn» bằng ba thứ: hàng xóm vào được cửa nhà, danh sách thăm hỏi của cộng đồng, liên lạc khẩn cấp trong điện thoại | …chắc chắn phải ở một mình trong nhà thì xem … |
| Mục 2 (dòng 6752) | [C] mục 6 phần này | Phần 29, mục 6: Không có người thân cũng không có bạn, thay «người theo dõi bạn» bằng ba thứ: hàng xóm vào được cửa nhà, danh sách thăm hỏi của cộng đồng, liên lạc khẩn cấp trong điện thoại | … Không tìm được người đi cùng thì xem … |
| Mục 4 (dòng 6770) | [C] mục 14 phần này | Phần 29, mục 14: Sau khi bản thân gặp tai nạn xe, bị đánh hay trải qua thảm họa, đừng trông vào buổi nói chuyện tâm lý một lần làm ngay sau khi xảy ra; quá một tháng mà ác mộng, hồi tưởng và cảnh giác vẫn còn nặng thì đi khoa tâm thần làm liệu pháp tâm lý tập trung vào sang chấn | …ng dám chạm vào những thứ liên quan thì xem … |
| Mục 5 (dòng 6779) | [C] mục 6 phần này | Phần 29, mục 6: Không có người thân cũng không có bạn, thay «người theo dõi bạn» bằng ba thứ: hàng xóm vào được cửa nhà, danh sách thăm hỏi của cộng đồng, liên lạc khẩn cấp trong điện thoại | …o việc này cho cộng đồng và điện thoại, xem … |
| Mục 6 (dòng 6788) | [C] mục 11 phần này | Phần 29, mục 11: Khi khủng hoảng tâm lý: tình huống nguy cấp gọi 115, 113 hoặc đến Khoa Cấp cứu; trẻ dưới 16 tuổi gọi 111; muốn gặp bác sĩ thì đăng ký khám chuyên khoa tâm thần hoặc tâm lý lâm sàng | …i hàng xóm, bạn bè hoặc tìm hỗ trợ tâm lý ở … |
| Mục 12 (dòng 6842) | [C] mục 11 phần này | Phần 29, mục 11: Khi khủng hoảng tâm lý: tình huống nguy cấp gọi 115, 113 hoặc đến Khoa Cấp cứu; trẻ dưới 16 tuổi gọi 111; muốn gặp bác sĩ thì đăng ký khám chuyên khoa tâm thần hoặc tâm lý lâm sàng | …ời ngoài cuộc như vậy, bạn có thể tham khảo … |
| Mục 13 (dòng 6847) | [C] mục 4 phần này | Phần 29, mục 4: Người thân chết vì tự tử, tai nạn hoặc án mạng thì đừng trông vào việc tự gắng chịu, hãy chủ động tìm trợ giúp chuyên môn | … Họ còn phải chịu cái giá sức khỏe mà … |
| Mục 13 (dòng 6851) | [C] mục 4 phần này | Phần 29, mục 4: Người thân chết vì tự tử, tai nạn hoặc án mạng thì đừng trông vào việc tự gắng chịu, hãy chủ động tìm trợ giúp chuyên môn | … Cái giá sức khỏe của người nhà xem … |
| Mục 14 (dòng 6860) | [C] mục 9 phần này | Phần 29, mục 9: Đừng vội bỏ tiền làm tư vấn đau buồn ngay từ đầu, hãy xem nỗi đau của mình có thật sự bị kẹt không (mấy triệu chứng ở mục 8) | … Lý lẽ giống … |
| Mục 14 (dòng 6860) | [C] mục 4 phần này | Phần 29, mục 4: Người thân chết vì tự tử, tai nạn hoặc án mạng thì đừng trông vào việc tự gắng chịu, hãy chủ động tìm trợ giúp chuyên môn | …ạng cũng thường có các triệu chứng này, xem … |
| Mục 2 (dòng 7408) | [X] xem thêm mục 11 phần 29 | Phần 29, mục 11: Khi khủng hoảng tâm lý: tình huống nguy cấp gọi 115, 113 hoặc đến Khoa Cấp cứu; trẻ dưới 16 tuổi gọi 111; muốn gặp bác sĩ thì đăng ký khám chuyên khoa tâm thần hoặc tâm lý lâm sàng | …96 306 1414, cước di động, theo khung giờ), … |
| Mục 2 (dòng 7408) | [X] xem mục 8 phần 29 | Phần 29, mục 8: Đau buồn quá nửa năm vẫn giậm chân tại chỗ, cuộc sống không đi nổi, thì đi đăng ký khám ở khoa tâm thần hoặc tâm lý lâm sàng | … ở khoa tâm thần hoặc khoa tâm lý lâm sàng, … |
| Tuần đầu (dòng 7758) | [X] mục 3 phần 29 | Phần 29, mục 3: Sau khi mất việc, trước hết hãy ổn định giờ giấc, chuyện bảo hiểm y tế và nhịp tìm việc, đừng ở nhà cả ngày | … Xem … |
| Mấy tháng sau đó (dòng 7774) | [X] mục 12 phần 29 | Phần 29, mục 12: Ba tháng đầu sau biến cố, mọi quyết định lớn không thể đảo ngược đều đẩy về sau | … Xem … |
| Mấy tháng sau đó (dòng 7778) | [X] mục 11 phần 29 | Phần 29, mục 11: Khi khủng hoảng tâm lý: tình huống nguy cấp gọi 115, 113 hoặc đến Khoa Cấp cứu; trẻ dưới 16 tuổi gọi 111; muốn gặp bác sĩ thì đăng ký khám chuyên khoa tâm thần hoặc tâm lý lâm sàng | … Xem … |
| Trước khi quyết định: sổ quan hệ con ngư (dòng 8342) | [X] mục 12 phần 29 | Phần 29, mục 12: Ba tháng đầu sau biến cố, mọi quyết định lớn không thể đảo ngược đều đẩy về sau | … Xem … |
| Những ngày rời nơi làm cũ (dòng 8380) | [X] mục 3 phần 29 | Phần 29, mục 3: Sau khi mất việc, trước hết hãy ổn định giờ giấc, chuyện bảo hiểm y tế và nhịp tìm việc, đừng ở nhà cả ngày | … Xem … |
| Tuần được chẩn đoán (dòng 8502) | [X] mục 2 phần 29 | Phần 29, mục 2: Tuần nhận chẩn đoán bệnh nặng, đừng một mình đi lấy kết quả; quyết định ngoài việc điều trị thì để sau | … Xem … |

## Phần 30

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 2 (dòng 225) | [X] xem mục 20 phần 30 | Phần 30, mục 20: Đừng để trẻ chưa đủ 16 tuổi điều khiển xe gắn máy dưới 50 cm³ hoặc xe máy điện ra đường: cha mẹ giao xe bị phạt nặng, gây tai nạn thì cha mẹ phải đền, còn chính con bị đâm cũng có thể phải tự chịu một phần | …Ngưỡng tuổi cho trẻ đi xe đạp điện ra đường … |
| Mục 22 (dòng 1317) | [X] xem phần 30, mục 8 | Phần 30, mục 8: Theo hướng dẫn dự phòng của Mỹ, con 12 đến 18 tuổi làm một lần sàng lọc trầm cảm, đừng lấy bài đo tâm lý của trường làm chẩn đoán | … Sàng lọc trầm cảm cho trẻ, … |
| Mục 16 (dòng 2184) | [X] xem phần 30, mục 4, 12 và 9 | Phần 30, mục 4: Cho con mỗi ngày ở ngoài trời đủ 2 giờ, đây là cách phòng cận thị duy nhất có thử nghiệm ngẫu nhiên trong những cách không tốn tiền, không dùng thuốc hiện nay | … và thanh thiếu niên phòng cận thị thế nào, … |
| Mục 16 (dòng 2184) | [X] xem phần 30, mục 4, 12 và 9 | Phần 30, mục 12: Phát hiện thị lực kém thì đưa con đi bệnh viện khám khúc xạ có giãn đồng tử, sau đó tái khám theo khoảng cách bác sĩ cho | … và thanh thiếu niên phòng cận thị thế nào, … |
| Mục 16 (dòng 2184) | [X] xem phần 30, mục 4, 12 và 9 | Phần 30, mục 9: Đừng mua những sản phẩm và dịch vụ quảng cáo là «chữa khỏi cận thị», «giảm độ» | … và thanh thiếu niên phòng cận thị thế nào, … |
| Mục 28 (dòng 2292) | [X] xem phần 30, mục 15 | Phần 30, mục 15: Con nói mình thích người cùng giới thì đừng mắng, đừng đuổi ra khỏi nhà, đừng đưa con đi «chỉnh đổi»: thái độ của gia đình có liên quan đến việc con có thử tự tử hay không | …au khi con nói ra thì trong nhà nên làm gì, … |
| Mục 18 (dòng 3213) | [X] mục 19 phần 30 | Phần 30, mục 19: Dạy con biết các vùng kín trên cơ thể, ai chạm vào hay bảo giữ bí mật thì phải về nhà nói; con nói ra thì trước hết tin con, đừng mắng, rồi đưa con đi báo công an và đi khám | … Xem thêm … |
| Mục 42 (dòng 4436) | [X] xem mục 19 của phần 30 | Phần 30, mục 19: Dạy con biết các vùng kín trên cơ thể, ai chạm vào hay bảo giữ bí mật thì phải về nhà nói; con nói ra thì trước hết tin con, đừng mắng, rồi đưa con đi báo công an và đi khám | …ẻ hằng ngày, và cách đáp lại khi trẻ kể ra, … |
| Mục 11 (dòng 6982) | [C] mục 8 phần này | Phần 30, mục 8: Theo hướng dẫn dự phòng của Mỹ, con 12 đến 18 tuổi làm một lần sàng lọc trầm cảm, đừng lấy bài đo tâm lý của trường làm chẩn đoán | … hại, ưu tiên điều trị y tế trước, xem thêm … |
| Mục 14 (dòng 7009) | [C] mục 10 của phần này | Phần 30, mục 10: Dạy thêm, đánh giá xếp hạng có quy định thành văn, còn giấc ngủ và vận động có khuyến nghị y khoa; nếu trường làm quá mức gây quá tải, phụ huynh có thể nêu ý kiến | … Yêu cầu thành văn về giấc ngủ xem … |
| Mục 14 (dòng 7009) | [C] mục 4 của phần này | Phần 30, mục 4: Cho con mỗi ngày ở ngoài trời đủ 2 giờ, đây là cách phòng cận thị duy nhất có thử nghiệm ngẫu nhiên trong những cách không tốn tiền, không dùng thuốc hiện nay | … Việc ra ngoài trời xem … |
| Mục 14 (dòng 7009) | [C] mục 5 của phần này | Phần 30, mục 5: 0 đến 3 tuổi không cho dùng màn hình, 3 đến 6 tuổi cố gắng không cho, học sinh tiểu học và trung học dùng cho việc không phải học thì mỗi ngày không quá 1 tiếng | …ng ngoài trời), thời gian dùng màn hình xem … |
| Mục 14 (dòng 7009) | [C] mục 18 của phần này | Phần 30, mục 18: Đừng đưa con vào «trường cai nghiện mạng» hay «trại đặc huấn» quản lý khép kín: luật cấm dùng cách làm hại thân thể và tinh thần để cai nghiện mạng, đã có đứa trẻ bị nhốt đến chết | …rường cai nghiện mạng quản lý khép kín, xem … |
| Mục 15 (dòng 7018) | [C] mục 8 của phần này | Phần 30, mục 8: Theo hướng dẫn dự phòng của Mỹ, con 12 đến 18 tuổi làm một lần sàng lọc trầm cảm, đừng lấy bài đo tâm lý của trường làm chẩn đoán | … Bạn cũng có thể theo … |
| Mục 16 (dòng 7022) | [C] mục 17 phần này | Phần 30, mục 17: Con khó dạy, chính bạn cứ không nhịn được mà đánh mắng thì đi học một khóa dành cho cha mẹ, dạy cách làm cụ thể | … Đổi sang cách nào thì xem … |
| Mục 17 (dòng 7036) | [C] mục 8 phần này | Phần 30, mục 8: Theo hướng dẫn dự phòng của Mỹ, con 12 đến 18 tuổi làm một lần sàng lọc trầm cảm, đừng lấy bài đo tâm lý của trường làm chẩn đoán | … khoa tâm thần hoặc khoa tâm lý trẻ em, xem … |
| Mục 18 (dòng 7045) | [C] mục 14 phần này | Phần 30, mục 14: Con mê chơi game thì trước hết xem giấc ngủ, bài tập và việc ra ngoài hoạt động có bị lấn mất không, đừng chỉ nhìn xem con chơi bao lâu | … Con mê game thì trước hết bạn làm theo … |
| Mục 14 (dòng 7516) | [X] xem phần 30, mục 3 | Phần 30, mục 3: Con bị bắt nạt thì báo lên trường ngay trong ngày và yêu cầu xử lý bằng văn bản; nếu có đánh người, cướp tiền, tung tin đồn thì báo thẳng công an | …ắt nạt ở trường, cách giữ chứng cứ và xử lý … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8485) | [X] mục 5 phần 30 | Phần 30, mục 5: 0 đến 3 tuổi không cho dùng màn hình, 3 đến 6 tuổi cố gắng không cho, học sinh tiểu học và trung học dùng cho việc không phải học thì mỗi ngày không quá 1 tiếng | … Xem … |

## Phần 31

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 19 (dòng 5308) | [X] xem mục 11 phần 31 | Phần 31, mục 11: Không vào đơn vị mà làm tự do: tự tham gia BHXH tự nguyện và BHYT hộ gia đình tại nơi cư trú (không còn vướng hộ khẩu giấy), từ 07/2025 đóng đủ 15 năm là đủ điều kiện hưởng lương hưu | …ảo hiểm xã hội tự nguyện khi làm việc tự do … |
| Mục 8 (dòng 5869) | [X] xem thêm phần 31, mục 10 | Phần 31, mục 10: Bằng cấp không phải chuyện định đoạt một lần là hết: hệ vừa làm vừa học, đào tạo từ xa và đại học mở đều bù được và không giới hạn tuổi; văn bằng phải tra được trên cổng của trường hoặc Bộ GD&ĐT, đừng tin lớp «miễn thi, bao đỗ» | … Về bằng cấp đại học, cao đẳng, … |
| Mục 1 (dòng 7094) | [C] mục 14 của phần này | Phần 31, mục 14: Muốn ra nước ngoài làm việc thì trước hết tra xem công ty có giấy phép trên cổng Cục Quản lý lao động ngoài nước (dolab.gov.vn) hay không: công ty bị cấm thu tiền môi giới | …vn), chi tiết xem … |
| Mục 15 (dòng 7220) | [C] mục 14 của phần này | Phần 31, mục 14: Muốn ra nước ngoài làm việc thì trước hết tra xem công ty có giấy phép trên cổng Cục Quản lý lao động ngoài nước (dolab.gov.vn) hay không: công ty bị cấm thu tiền môi giới | …m việc trực tiếp cho chủ nước ngoài thì xem … |
| Trước khi quyết định: sổ tiền (dòng 8357) | [X] mục 11 phần 31 | Phần 31, mục 11: Không vào đơn vị mà làm tự do: tự tham gia BHXH tự nguyện và BHYT hộ gia đình tại nơi cư trú (không còn vướng hộ khẩu giấy), từ 07/2025 đóng đủ 15 năm là đủ điều kiện hưởng lương hưu | … Xem … |
| Sau khi chuyển tới: bảo hiểm xã hội, bảo (dòng 8411) | [X] mục 11 phần 31 | Phần 31, mục 11: Không vào đơn vị mà làm tự do: tự tham gia BHXH tự nguyện và BHYT hộ gia đình tại nơi cư trú (không còn vướng hộ khẩu giấy), từ 07/2025 đóng đủ 15 năm là đủ điều kiện hưởng lương hưu | … Xem … |

## Phần 33

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 13 (dòng 5048) | [X] xem phần 33, mục 17 | Phần 33, mục 17: Thính lực giảm thì đi lắp máy trợ thính, lý do là nghe được bây giờ, không phải để phòng sa sút trí tuệ | …ém thì đi lắp máy trợ thính để nghe rõ hơn, … |
| Mục 13 (dòng 5048) | [X] xem phần 33, mục 18 | Phần 33, mục 18: Tuyên bố một người lớn mất hoặc hạn chế năng lực hành vi dân sự phải do Tòa án quyết định, người nhà tự nói không có giá trị | …iệc của mình thì phải xin tòa án công nhận, … |
| Mục 5 (dòng 7435) | [C] mục 7 phần này | Phần 33, mục 7: Làm xong Giấy xác nhận khuyết tật tại UBND cấp xã thì rà soát đủ các chế độ trợ cấp, BHYT và hỗ trợ dụng cụ chỉnh hình | …ấp phát khí cụ trợ giúp loại cơ bản thì xem … |
| Mục 7 (dòng 7450) | [C] mục 12, 14 phần này | Phần 33, mục 12: Người khuyết tật nặng và đặc biệt nặng được miễn, giảm giá vé giao thông công cộng; mang theo dụng cụ trợ giúp miễn phí khi đi lại | …iễn giảm học phí và hỗ trợ học tập (xem các … |
| Mục 7 (dòng 7450) | [C] mục 12, 14 phần này | Phần 33, mục 14: Trẻ khuyết tật xin nhập học, nhà trường không được từ chối nhận vì lý do khuyết tật; trường hợp không đến trường được có thể học hòa nhập linh hoạt hoặc được hỗ trợ tại cộng đồng | …iễn giảm học phí và hỗ trợ học tập (xem các … |
| Mục 8 (dòng 7462) | [C] mục 6 phần này | Phần 33, mục 6: Đừng mua những liệu pháp và thiết bị y tế nói là «chữa khỏi được liệt, mù, điếc» | …hỏi» tự kỷ, bại não hay liệt thì xử lý theo … |
| Mục 13 (dòng 7507) | [C] mục 14 phần này | Phần 33, mục 14: Trẻ khuyết tật xin nhập học, nhà trường không được từ chối nhận vì lý do khuyết tật; trường hợp không đến trường được có thể học hòa nhập linh hoạt hoặc được hỗ trợ tại cộng đồng | … Quy định về quyền nhập học xem … |
| Mục 14 (dòng 7516) | [C] mục 13 phần này | Phần 33, mục 13: Thí sinh khuyết tật thi tốt nghiệp THPT và xét tuyển đại học: có thể xin miễn thi tốt nghiệp hoặc bố trí hỗ trợ tại phòng thi qua Sở Giáo dục và Đào tạo | … Chính sách thi tốt nghiệp THPT xem … |
| Mục 16 (dòng 7534) | [C] mục 7 của phần này | Phần 33, mục 7: Làm xong Giấy xác nhận khuyết tật tại UBND cấp xã thì rà soát đủ các chế độ trợ cấp, BHYT và hỗ trợ dụng cụ chỉnh hình | …ng đồng và việc cấp phát dụng cụ hỗ trợ xem … |
| Mục 17 (dòng 7543) | [C] mục 13 của phần này | Phần 33, mục 13: Thí sinh khuyết tật thi tốt nghiệp THPT và xét tuyển đại học: có thể xin miễn thi tốt nghiệp hoặc bố trí hỗ trợ tại phòng thi qua Sở Giáo dục và Đào tạo | … đại học được miễn phần nghe ngoại ngữ, xem … |
| Mục 17 (dòng 7543) | [C] mục 15 của phần này | Phần 33, mục 15: Người khuyết tật chi vẫn có thể thi giấy phép lái xe hạng B số tự động nếu xe có kết cấu phù hợp và đạt chuẩn sức khỏe | …khi lái xe phải đeo thiết bị trợ thính, xem … |
| Mục 18 (dòng 7552) | [C] mục 19 phần này | Phần 33, mục 19: Người giám hộ của người lớn xác định theo thứ tự luật định; người được giám hộ làm hại người khác thì người giám hộ đền | …Người giám hộ được xác định thế nào thì xem … |
| Mục 21 (dòng 7579) | [C] mục 1 của phần này | Phần 33, mục 1: Sau tổn thương tủy sống, nếu đột nhiên đau đầu dữ dội và vã mồ hôi thì dìu ngồi thẳng, nới quần áo, gọi 115 cùng lúc | … xem … |

## Phần 34

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 9 (dòng 288) | [X] xem mục 12 phần 34 | Phần 34, mục 12: Đã uống thuốc cảm hoặc thuốc chống dị ứng có clorpheniramin (còn viết là chlorphenamine) hay diphenhydramin thì trong lúc dùng thuốc đừng lái xe, đừng lên cao làm việc, đừng vận hành máy móc | …eniramin, diphenhydramin cũng gây buồn ngủ, … |
| Mục 44 (dòng 603) | [X] xem phần 34, mục 3 | Phần 34, mục 3: Người từ 60 tuổi trở lên, từng chảy máu dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau như ibuprofen | … đừng tự thêm thuốc giảm đau như ibuprofen, … |
| Mục 47 (dòng 630) | [X] xem mục 6 phần 34 | Phần 34, mục 6: Tự mua omeprazol về trị trào ngược, ợ nóng thì uống nhiều nhất 7 ngày; nuốt khó, nôn ra máu, phân đen thì đến viện ngay | …ốt là đi khám bệnh chứ không phải tầm soát, … |
| Mục 25 (dòng 1344) | [X] xem phần 34, mục 3 | Phần 34, mục 3: Người từ 60 tuổi trở lên, từng chảy máu dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau như ibuprofen | … Chi tiết … |
| Mục 25 (dòng 1344) | [X] xem phần 34, mục 5 | Phần 34, mục 5: Mang thai từ tuần thứ 20 trở đi thì đừng tự uống thuốc giảm đau như ibuprofen | … từ tuần thai 20 trở đi đừng tự uống, … |
| Mục 25 (dòng 1344) | [X] xem phần 34, mục 1 | Phần 34, mục 1: Xem bảng thành phần trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau; paracetamol chỉ được nằm trong một loại; quá liều thì dù không thấy khó chịu vẫn phải đến viện ngay trong ngày | …uyển sang paracetamol, liều tối đa mỗi ngày … |
| Mục 25 (dòng 1344) | [X] ở phần 34, mục 9 | Phần 34, mục 9: Thuốc giảm đau một tháng đừng uống quá 15 ngày, thuốc giảm đau phối hợp đừng quá 10 ngày, không thì cơn đau đầu có thể do chính thuốc mà ra | … Ngưỡng … |
| Mục 33 (dòng 2337) | [X] xem phần 34, mục 3 | Phần 34, mục 3: Người từ 60 tuổi trở lên, từng chảy máu dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau như ibuprofen | … Đau thì uống thuốc giảm đau nào, … |
| Mục 35 (dòng 2355) | [X] xem phần 34, mục 7 | Phần 34, mục 7: Cảm thường thì đừng tìm bác sĩ đòi kháng sinh | …ị cảm mà xin bác sĩ kháng sinh cũng vô ích, … |
| Mục 35 (dòng 2355) | [X] xem phần 34, mục 8 | Phần 34, mục 8: Bị tiêu chảy thì trước hết bù nước bằng dung dịch bù nước đường uống; trẻ dưới 5 tuổi thì không cho thuốc cầm tiêu chảy | …hì uống dung dịch bù nước đường uống trước, … |
| Mục 46 (dòng 4472) | [X] xem mục 11 của phần 34 | Phần 34, mục 11: Đang dùng thuốc kháng khuẩn như cephalosporin, metronidazol thì đừng uống rượu, và 7 ngày sau khi ngừng thuốc cũng vậy; thuốc có cồn như siro ho, rượu thuốc cũng đừng đụng vào | …orin hoặc metronidazol mà lại uống rượu thì … |
| Mục 49 (dòng 4499) | [X] xem phần 34 mục 6 | Phần 34, mục 6: Tự mua omeprazol về trị trào ngược, ợ nóng thì uống nhiều nhất 7 ngày; nuốt khó, nôn ra máu, phân đen thì đến viện ngay | …eprazol chữa trào ngược thay vì đi khám thì … |
| Mục 13 (dòng 4913) | [X] xem mục 14 phần 34 | Phần 34, mục 14: Người có bệnh thận mạn hoặc chức năng thận không tốt thì đừng tự mua thuốc giảm đau như ibuprofen về uống lâu dài, hãy hỏi bác sĩ trước, cũng đừng ăn khế và uống nước ép khế | …mạn tự mua thuốc giảm đau và ăn quả khế thì … |
| Mục 3 (dòng 7621) | [C] mục 14 của phần này | Phần 34, mục 14: Người có bệnh thận mạn hoặc chức năng thận không tốt thì đừng tự mua thuốc giảm đau như ibuprofen về uống lâu dài, hãy hỏi bác sĩ trước, cũng đừng ăn khế và uống nước ép khế | …ận không tốt mà dùng nhóm thuốc này thì xem … |
| Mục 4 (dòng 7630) | [C] mục 1 của phần này | Phần 34, mục 1: Xem bảng thành phần trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau; paracetamol chỉ được nằm trong một loại; quá liều thì dù không thấy khó chịu vẫn phải đến viện ngay trong ngày | …êm thuốc hạ sốt nữa là trùng hoạt chất, xem … |
| Mục 10 (dòng 7684) | [C] mục 7 của phần này | Phần 34, mục 7: Cảm thường thì đừng tìm bác sĩ đòi kháng sinh | …hừa trong nhà cũng đừng tự lấy ra uống, xem … |
| Mục 11 (dòng 7693) | [C] mục 1 của phần này | Phần 34, mục 1: Xem bảng thành phần trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau; paracetamol chỉ được nằm trong một loại; quá liều thì dù không thấy khó chịu vẫn phải đến viện ngay trong ngày | …c dùng paracetamol cũng đừng uống rượu, xem … |
| Mục 12 (dòng 7702) | [C] mục 1 của phần này | Phần 34, mục 1: Xem bảng thành phần trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau; paracetamol chỉ được nằm trong một loại; quá liều thì dù không thấy khó chịu vẫn phải đến viện ngay trong ngày | …loại thuốc cảm này cũng có paracetamol, xem … |
| Mục 14 (dòng 7720) | [C] mục 1 của phần này | Phần 34, mục 1: Xem bảng thành phần trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau; paracetamol chỉ được nằm trong một loại; quá liều thì dù không thấy khó chịu vẫn phải đến viện ngay trong ngày | … một ngày uống nhiều nhất bao nhiêu thì xem … |
| Mục 14 (dòng 7720) | [C] mục 3 của phần này | Phần 34, mục 3: Người từ 60 tuổi trở lên, từng chảy máu dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau như ibuprofen | …cơ cao bị nhóm thuốc này hại dạ dày thì xem … |
| II. Sau khi có thai, trước khi sinh (dòng 8441) | [X] mục 5 phần 34 | Phần 34, mục 5: Mang thai từ tuần thứ 20 trở đi thì đừng tự uống thuốc giảm đau như ibuprofen | … Xem … |
| VI. Từ sau đầy tháng đến tròn một tuổi (dòng 8483) | [X] mục 4 phần 34 | Phần 34, mục 4: Con dưới 2 tuổi bị cảm thì đừng tự cho uống thuốc cảm phối hợp và thuốc ho | … Xem … |
| Ba tháng đầu (dòng 8528) | [X] mục 1 phần 34 | Phần 34, mục 1: Xem bảng thành phần trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau; paracetamol chỉ được nằm trong một loại; quá liều thì dù không thấy khó chịu vẫn phải đến viện ngay trong ngày | … Xem … |
| Ba tháng đầu (dòng 8529) | [X] mục 3 phần 34 | Phần 34, mục 3: Người từ 60 tuổi trở lên, từng chảy máu dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau như ibuprofen | … Xem … |

## Tham chiếu chỉ phần

| Xuất xứ | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Mục 4 (dòng 243) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … Ngộ độc khí CO là chuyện khác, … |
| Mục 30 (dòng 477) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … Đã phơi nhiễm rồi thì làm gì, … |
| Mục 31 (dòng 486) | [P] xem phần 27 | Phần 27: Mang thai và sinh con: từ phát hiện có thai đến xuất viện làm giấy | …nh trong thai kỳ và chặn lây từ mẹ sang con … |
| Mục 16 (dòng 817) | [P] ở phần 1 | Phần 1: Đừng chết sớm | … những lợi ích đó viết … |
| Mục 17 (dòng 1272) | [P] ở phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | …t sự có thiệt hại thì đi theo đường pháp lý … |
| Mục 14 (dòng 1684) | [P] xem phần 9 | Phần 9: Làn ranh đỏ pháp luật người thường dễ vi phạm | … báo giả, người đăng đã bị tạm giữ hình sự (… |
| Mục 7 (dòng 2103) | [P] xem phần 1 | Phần 1: Đừng chết sớm | …thấp cho người nguy cơ cao, là chuyện khác, … |
| Mục 8 (dòng 2112) | [P] xem phần 2 | Phần 2: Đừng chết từ từ | … Bản thân việc vận động thì có hiệu quả, … |
| Mục 23 (dòng 2247) | [P] xem phần 5 | Phần 5: Đừng lãng phí tiền | … Các động tác cụ thể để tiết kiệm tiền … |
| Mục 25 (dòng 2265) | [P] ở phần 3 | Phần 3: Đừng lãng phí sức lực | …, xử lý theo mấy mục về giấc ngủ và giờ làm … |
| Mục 22 (dòng 3249) | [P] ở phần 7 | Phần 7: Sống khi không có tiền | … chính, hãy tìm hiểu các chính sách an sinh … |
| Mục 6 (dòng 3614) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | …yệt đối đừng tự mình ra tay (cách đòi lương … |
| Mục 4 (dòng 4544) | [P] ở phần 7 | Phần 7: Sống khi không có tiền | …ất kèm giấy tờ tùy thân xem thủ tục cấp lại … |
| Mục 4 (dòng 4544) | [P] xem phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | … nếu lo bị mạo danh vay tiền … |
| Mục 3 (dòng 4958) | [P] xem phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | … nguyên tắc chung chống lừa đảo … |
| Mục 4 (dòng 4967) | [P] xem phần 1 | Phần 1: Đừng chết sớm | …nhà chống trượt ngã cũng tiện tay làm luôn, … |
| Phần 18 (dòng 5057) | [P] xem phần 27 | Phần 27: Mang thai và sinh con: từ phát hiện có thai đến xuất viện làm giấy | …mang thai và phải làm thủ tục từng bước thì … |
| Mục 3 (dòng 5080) | [P] xem phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …òa án để đòi nhận lại việc hoặc bồi thường, … |
| Mục 3 (dòng 5084) | [P] xem phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …luật, đường đòi bồi thường và nhận lại việc … |
| Mục 4 (dòng 5090) | [P] ở phần 10 | Phần 10: Yêu và cưới có đáng không | … Cách tính giống cách tính việc nhà … |
| Mục 4 (dòng 5092) | [P] xem phần 10 | Phần 10: Yêu và cưới có đáng không | … cách tính … |
| Mục 6 (dòng 5110) | [P] xem phần 10 | Phần 10: Yêu và cưới có đáng không | … phân tích tương tự … |
| Mục 1 (dòng 5146) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | … cầu giải quyết tranh chấp lao động cá nhân … |
| Mục 8 (dòng 5209) | [P] xem phần 11 | Phần 11: Làn ranh đỏ dân lập trình và dân kỹ thuật dễ vi phạm | …í mật công nghệ của công ty (rủi ro pháp lý … |
| Phần 20 (dòng 5371) | [P] xem phần 27 | Phần 27: Mang thai và sinh con: từ phát hiện có thai đến xuất viện làm giấy | … trước khi sinh và trong ngày xuất viện thì … |
| Mục 9 (dòng 5452) | [P] xem phần 3 | Phần 3: Đừng lãng phí sức lực | … Cách xử lý cảm xúc của bản thân thì … |
| Mục 10 (dòng 5623) | [P] ở phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | …ên tắc «không mang hộ hành lý cho người lạ» … |
| Mục 6 (dòng 5713) | [P] ở phần 3 | Phần 3: Đừng lãng phí sức lực | … ý «khi tinh thần xuống thì vận động trước» … |
| Mục 9 (dòng 5740) | [P] ở phần 3 | Phần 3: Đừng lãng phí sức lực | …ục «giảm bớt những quan hệ làm bạn hao mòn» … |
| Mục 1 (dòng 5806) | [P] ở phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …òi quyền lợi BHYT, tai nạn lao động như nêu … |
| Mục 4 (dòng 5833) | [P] ở phần 7 | Phần 7: Sống khi không có tiền | …kênh hỗ trợ học nghề và trợ cấp thất nghiệp … |
| Phần 24 (dòng 6031) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | … Bạn được hưởng chế độ gì thì … |
| Phần 24 (dòng 6031) | [P] xem phần 16 | Phần 16: Sống sau khi mắc bệnh mạn tính | … Bệnh mạn tính quản lý lâu dài thế nào thì … |
| Phần 24 (dòng 6031) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | …tại chỗ xảy ra chuyện thì nên làm gì trước, … |
| Mục 7 (dòng 6096) | [P] xem thêm phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | …e cứu thương, gọi ngay 115 (miễn phí 24/7), … |
| Mục 9 (dòng 6114) | [P] xem phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …hế độ tai nạn lao động/nghỉ hưu trước tuổi, … |
| Phần 25 (dòng 6177) | [P] xem phần 17 | Phần 17: Nhà có người già | …i mất năng lực hành vi, di chúc, tài khoản, … |
| Phần 25 (dòng 6177) | [P] xem phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …i nạn lao động, bệnh nghề nghiệp chết người … |
| Mục 4 (dòng 6215) | [P] xem thêm phần 24 | Phần 24: Đi khám bệnh: sao cho ít tốn tiền ít đi đường vòng | …việc với bệnh viện khi có tranh chấp y khoa … |
| Mục 9 (dòng 6260) | [P] xem thêm phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | … Chế độ tai nạn lao động … |
| Mục 10 (dòng 6269) | [P] xem thêm phần 17 | Phần 17: Nhà có người già | …ài khoản quan trọng giao cho người tin cậy (… |
| Mục 10 (dòng 6269) | [P] xem thêm phần 14 | Phần 14: Tài khoản và an toàn thông tin | …ệt việc khóa tài khoản với việc xóa dữ liệu … |
| Phần 26 (dòng 6296) | [P] ở phần 11 | Phần 11: Làn ranh đỏ dân lập trình và dân kỹ thuật dễ vi phạm | …uật đi làm thuê thì lằn ranh đỏ của bạn nằm … |
| Phần 26 (dòng 6296) | [P] xem phần 12 | Phần 12: Khởi nghiệp và làm ăn: đừng đem gia sản đổ vào | …ty đăng ký thế nào và khai thuế thế nào thì … |
| Mục 12 (dòng 6404) | [P] xem phần 14 | Phần 14: Tài khoản và an toàn thông tin | …dùng bị lộ thông tin tự phòng ngừa thế nào, … |
| Phần 27 (dòng 6426) | [P] xem phần 18 | Phần 18: Nuôi con có đáng không | …h con, nghỉ thai sản và khoản tiền nuôi con … |
| Phần 27 (dòng 6426) | [P] xem phần 20 | Phần 20: Chăm trẻ sơ sinh thế nào | … Con sinh ra rồi chăm thế nào … |
| Phần 27 (dòng 6426) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … Trường hợp cấp cứu … |
| Mục 3 (dòng 6469) | [P] xem thêm phần 1 | Phần 1: Đừng chết sớm | … Cách dự phòng phơi nhiễm khẩn cấp … |
| Mục 4 (dòng 6478) | [P] xem phần 2 | Phần 2: Đừng chết từ từ | …i tính thuốc lá và rượu với chính người lớn … |
| Mục 7 (dòng 6505) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | …đau thì hướng tới huyết khối tĩnh mạch sâu (… |
| Mục 16 (dòng 6586) | [P] theo phần 1 | Phần 1: Đừng chết sớm | …tự sát hoặc làm hại con, cần xử lý khẩn cấp … |
| Phần 29 (dòng 6734) | [P] xem phần 25 | Phần 25: Người thân qua đời rồi phải làm những việc gì | …n mất, thi thể và những khoản tiền cần lấy, … |
| Phần 29 (dòng 6734) | [P] xem phần 17 | Phần 17: Nhà có người già | …ám hộ và di chúc của người già lúc còn sống … |
| Phần 29 (dòng 6734) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | … Mất việc thì được hưởng những gì … |
| Phần 29 (dòng 6734) | [P] xem phần 3 | Phần 3: Đừng lãng phí sức lực | …Vận động và ánh sáng khi tâm trạng đi xuống … |
| Mục 1 (dòng 6743) | [P] xem phần 2 | Phần 2: Đừng chết từ từ | … Đừng dựa vào rượu để vượt qua, chuyện rượu … |
| Mục 1 (dòng 6743) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … máu cơ tim, đột quỵ và cách gọi xe cấp cứu … |
| Mục 2 (dòng 6752) | [P] xem phần 16 | Phần 16: Sống sau khi mắc bệnh mạn tính | …iệc quản lý lâu dài, thanh toán và tái khám … |
| Mục 3 (dòng 6761) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | …g BHYT hộ gia đình ngay để không gián đoạn (… |
| Mục 3 (dòng 6761) | [P] xem phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …thường thế nào, và đừng ký đơn tự xin nghỉ, … |
| Mục 5 (dòng 6779) | [P] theo phần 17 | Phần 17: Nhà có người già | … Nhà có người già vừa mất vợ hoặc chồng thì … |
| Mục 6 (dòng 6788) | [P] xem phần 25 | Phần 25: Người thân qua đời rồi phải làm những việc gì | …cấp xã/phường làm khai tử, bảo hiểm xã hội (… |
| Mục 7 (dòng 6797) | [P] xem phần 17 | Phần 17: Nhà có người già | … Chỉ định người giám hộ và sắp xếp tài sản … |
| Mục 7 (dòng 6797) | [P] xem phần 18 | Phần 18: Nuôi con có đáng không | … Tiền nuôi con và việc học của con … |
| Mục 10 (dòng 6824) | [P] xem phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | … Tài sản, nợ và sính lễ khi ly hôn … |
| Mục 12 (dòng 6842) | [P] xem phần 17 | Phần 17: Nhà có người già | … nhắm vào người mất người thân và người già … |
| Mục 12 (dòng 6842) | [P] xem phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | … Cạm bẫy của bảo lãnh và giấy vay … |
| Mục 12 (dòng 6842) | [P] xem phần 25 | Phần 25: Người thân qua đời rồi phải làm những việc gì | …p tuất, bồi thường tai nạn lao động nếu có, … |
| Phần 30 (dòng 6871) | [P] xem phần 1 | Phần 1: Đừng chết sớm | … nước, giao thông, mũ bảo hiểm, vaccine HPV … |
| Phần 30 (dòng 6871) | [P] xem phần 20 | Phần 20: Chăm trẻ sơ sinh thế nào | … Trẻ nhỏ … |
| Phần 30 (dòng 6871) | [P] xem phần 5 | Phần 5: Đừng lãng phí tiền | … Con bị lừa và nạp tiền vào game … |
| Phần 30 (dòng 6871) | [P] xem phần 9 | Phần 9: Làn ranh đỏ pháp luật người thường dễ vi phạm | …gười chưa thành niên không được tự bước qua … |
| Phần 30 (dòng 6871) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … cấp tính nhận ra thế nào và gọi xe thế nào … |
| Phần 30 (dòng 6871) | [P] xem phần 29 | Phần 29: Sau khi gặp cú sốc lớn | … Con cái sau khi cha mẹ qua đời … |
| Mục 1 (dòng 6892) | [P] xem phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … Cách nhận ra bệnh cấp cứu và cách gọi xe … |
| Mục 8 (dòng 6955) | [P] xem phần 29 | Phần 29: Sau khi gặp cú sốc lớn | … Cách ứng phó trong gia đình … |
| Mục 10 (dòng 6973) | [P] xem phần 2 | Phần 2: Đừng chết từ từ | … Chuyện ngủ của người lớn … |
| Phần 31 (dòng 7085) | [P] xem phần 23 | Phần 23: Học kỹ năng gì thì đáng | …y đi làm tính thế nào, chọn kỹ năng ra sao, … |
| Phần 31 (dòng 7085) | [P] xem phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | … giờ, tai nạn lao động và trợ cấp nghỉ việc … |
| Phần 31 (dòng 7085) | [P] xem phần 12 | Phần 12: Khởi nghiệp và làm ăn: đừng đem gia sản đổ vào | …ốn mở cửa hàng, lập công ty và đường rút ra … |
| Phần 31 (dòng 7085) | [P] xem phần 32 | Phần 32: Du học nước ngoài: tư cách lưu trú, làm thêm, bảo hiểm và công nhận bằng khi về nước | … Du học … |
| Phần 31 (dòng 7085) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | … Chế độ bảo đảm sau khi mất việc … |
| Mục 1 (dòng 7094) | [P] xem phần 12 | Phần 12: Khởi nghiệp và làm ăn: đừng đem gia sản đổ vào | …oanh không xét bằng cấp nhưng rủi ro nợ nần … |
| Mục 10 (dòng 7175) | [P] xem phần 23 | Phần 23: Học kỹ năng gì thì đáng | …o thì đáng» là hai việc khác nhau, việc sau … |
| Mục 16 (dòng 7229) | [P] xem phần 12 | Phần 12: Khởi nghiệp và làm ăn: đừng đem gia sản đổ vào | …g ký hộ kinh doanh, mở công ty và khai thuế … |
| Mục 16 (dòng 7229) | [P] xem phần 7 | Phần 7: Sống khi không có tiền | …ách bảo hiểm thất nghiệp và hỗ trợ học nghề … |
| Phần 32 (dòng 7251) | [P] xem phần 21 | Phần 21: Đi nước ngoài, du lịch và an toàn ở nước ngoài | …cứu hộ chuyển viện ở nước ngoài mua ra sao, … |
| Phần 32 (dòng 7251) | [P] xem phần 23 | Phần 23: Học kỹ năng gì thì đáng | … Bài toán nên đi học hay đi làm, … |
| Phần 32 (dòng 7251) | [P] xem phần 14 | Phần 14: Tài khoản và an toàn thông tin | … Tài khoản bị đánh cắp … |
| Phần 32 (dòng 7251) | [P] xem phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | …ánh cắp xem phần 14, lừa đảo qua điện thoại … |
| Mục 6 (dòng 7305) | [P] xem phần 21 | Phần 21: Đi nước ngoài, du lịch và an toàn ở nước ngoài | …oài, bảo hộ lãnh sự và cách lưu số khẩn cấp … |
| Phần 33 (dòng 7368) | [P] ở phần 1 | Phần 1: Đừng chết sớm | … Cách phòng để không bị tàn tật nằm … |
| Mục 3 (dòng 7417) | [P] xem phần 8 | Phần 8: Đừng tự chuốc họa vào thân: pháp luật và an toàn tài sản | … động làm hại người khác thì xử lý thế nào, … |
| Bị cắt giảm nhân sự rồi, làm gì trước (dòng 7730) | [P] ở phần 19 | Phần 19: Đang làm việc, nghỉ việc và tai nạn lao động | …c bị công ty cho thôi việc đang nằm rải rác … |
| Danh mục đồ dùng khẩn cấp gia đình: mua  (dòng 7930) | [P] ở phần 13 | Phần 13: Tình huống khẩn cấp: làm gì trước | … phải xử lý tại chỗ ra sao, tất cả đều viết … |
| VII. Mấy món này rốt cuộc có ích đến đâu (dòng 8022) | [P] ở phần 1 | Phần 1: Đừng chết sớm | …Bằng chứng của bài này yếu hơn các mục khác … |
| Làm nền tảng cần những giấy phép gì: bản (dòng 8102) | [P] xem phần 12 | Phần 12: Khởi nghiệp và làm ăn: đừng đem gia sản đổ vào | … Cách đăng ký công ty và khai thuế … |
| Làm nền tảng cần những giấy phép gì: bản (dòng 8102) | [P] xem phần 11 | Phần 11: Làn ranh đỏ dân lập trình và dân kỹ thuật dễ vi phạm | …à người làm kỹ thuật đi làm thuê phải tránh … |
| Trước khi đổi việc, đổi thành phố: mấy c (dòng 8328) | [P] ở phần 2 | Phần 2: Đừng chết từ từ | … đổi việc và đổi thành phố kéo theo nằm rải … |
