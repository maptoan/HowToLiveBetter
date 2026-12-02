# Thang quy đổi số lời tệ -> đồng (Gói 0, trình Saint duyệt cùng mẫu ch.5)
# Khóa: dạng lời tệ chuẩn hoá (thường, bỏ tiền tố ngữ cảnh «một năm», «khoảng» giữ riêng).
# Giá trị: (dạng đồng, khoảng tệ ước lượng, khoảng đồng tương ứng)
THANG = {
    "một hai tệ": ("vài nghìn đồng", "1–2", "4.000–8.000"),
    "vài tệ": ("mười mấy nghìn đồng", "2–9", "8.000–36.000"),
    "mười mấy tệ": ("mấy chục nghìn đồng", "11–19", "44.000–76.000"),
    "vài chục tệ": ("một hai trăm nghìn đồng", "20–90", "80.000–360.000"),
    "một hai trăm tệ": ("vài trăm nghìn đồng", "100–200", "400.000–800.000"),
    "hai ba trăm tệ": ("khoảng một triệu đồng", "200–300", "800.000–1.200.000"),
    "vài trăm tệ": ("khoảng một hai triệu đồng", "200–900", "800.000–3.600.000"),
    "ba trăm đến năm trăm tệ": ("một hai triệu đồng", "300–500", "1.200.000–2.000.000"),
    "khoảng một nghìn tệ": ("khoảng bốn triệu đồng", "~1.000", "~4.000.000"),
    "hơn nghìn tệ": ("hơn bốn triệu đồng", ">1.000", ">4.000.000"),
    "nghìn tệ": ("triệu đồng", "~1.000", "~4.000.000"),
    "ba bốn nghìn tệ": ("mười hai đến mười sáu triệu đồng", "3.000–4.000", "12.000.000–16.000.000"),
    "vài nghìn tệ": ("mười mấy triệu đồng", "2.000–9.000", "8.000.000–36.000.000"),
    "hàng chục nghìn tệ": ("vài chục đến vài trăm triệu đồng", "10.000–90.000", "40.000.000–360.000.000"),
    "vài trăm nghìn tệ": ("tám trăm triệu đến ba bốn tỷ đồng", "200.000–900.000", "800.000.000–3.600.000.000"),
    # khoảng lời-lời: đổi từng đầu theo thang rồi nối «đến»
    "vài tệ đến vài chục tệ": ("mười mấy nghìn đến một hai trăm nghìn đồng", "2–90", "8.000–360.000"),
    "vài tệ đến mười mấy tệ": ("mười mấy nghìn đến mấy chục nghìn đồng", "2–19", "8.000–76.000"),
    "vài chục đến vài trăm tệ": ("một hai trăm nghìn đến khoảng một hai triệu đồng", "20–900", "80.000–3.600.000"),
    "vài chục đến một hai trăm tệ": ("một hai trăm nghìn đến vài trăm nghìn đồng", "20–200", "80.000–800.000"),
    "vài chục đến hơn một trăm tệ": ("một hai trăm nghìn đến hơn bốn trăm nghìn đồng", "20–>100", "80.000–>400.000"),
    "vài chục đến hơn trăm tệ": ("một hai trăm nghìn đến hơn bốn trăm nghìn đồng", "20–>100", "80.000–>400.000"),
    "vài trăm đến hơn một nghìn tệ": ("khoảng một hai triệu đến hơn bốn triệu đồng", "200–>1.000", "800.000–>4.000.000"),
    "vài trăm đến hơn nghìn tệ": ("khoảng một hai triệu đến hơn bốn triệu đồng", "200–>1.000", "800.000–>4.000.000"),
    "vài trăm đến trên một nghìn tệ": ("khoảng một hai triệu đến hơn bốn triệu đồng", "200–>1.000", "800.000–>4.000.000"),
    "vài trăm đến vài nghìn tệ": ("khoảng một hai triệu đến mười mấy triệu đồng", "200–9.000", "800.000–36.000.000"),
    "vài nghìn đến hơn mười nghìn tệ": ("mười mấy triệu đến hơn bốn chục triệu đồng", "2.000–>10.000", "8.000.000–>40.000.000"),
    "vài nghìn đến vài chục nghìn tệ": ("mười mấy triệu đến vài chục triệu đồng", "2.000–90.000", "8.000.000–360.000.000"),
    "mấy trăm đến hơn một nghìn tệ": ("khoảng một hai triệu đến hơn bốn triệu đồng", "200–>1.000", "800.000–>4.000.000"),
    "khoảng hai đến ba trăm tệ": ("khoảng một triệu đồng", "200–300", "800.000–1.200.000"),
    "hai đến ba trăm tệ": ("khoảng một triệu đồng", "200–300", "800.000–1.200.000"),
    # ca lai cụ thể-lời 20-7 (quy tắc ngoặc riêng, trình Saint)
    "0 tệ đến vài chục tệ": ("0 đến một hai trăm nghìn đồng (0 tệ đến vài chục tệ)", "0–90", "0–360.000"),
}
