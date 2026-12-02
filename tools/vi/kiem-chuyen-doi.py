#!/usr/bin/env python3
"""Trình kiểm chuyển đổi giá tệ -> đồng (độc lập với audit).

Kiểm trên một cây sách cho trước, đối chiếu bảng chuyển đổi (bang-chuyen-doi.json):
 (a) mỗi lượt A: chuỗi «X đồng (Y tệ)» có mặt và X = Y x 4.000 chính xác
     (phép tính kiểm lại từ chuỗi trong file, không tin trường converted);
 (b) mỗi lượt C: cụm tệ gốc còn nguyên; gloss kỳ vọng theo bảng (trường gloss,
     nếu có) phải hiện diện — thiếu là lỗi GLOSS THIẾU;
 (b2) quét độc lập mọi gloss «N tệ (≈ X tỷ/triệu đồng)» và «N tệ (hơn X tỷ/triệu
     đồng)»: «≈» bắt buộc trừ dạng «hơn» (số gốc có «hơn» thì gloss phải là
     «hơn X … đồng» không dấu ≈ và bằng đúng N x 4.000); tỷ làm tròn 2 chữ số
     thập phân (dung sai 0,005 tỷ), triệu nguyên hoặc 1 chữ số thập phân
     (dung sai 0,05 triệu); ngoặc gộp «(≈ X triệu đồng; con số chính xác là
     M tệ)» kiểm theo số N đứng trước ngoặc;
 (c) mọi «tệ» còn lại đều thuộc: ngoặc của lượt A, lượt C, Nguồn (N), loại trừ (D);
 (d) mỗi lượt B: dạng đồng theo thang có mặt, dạng lời tệ gốc không còn.
Thoát 0 khi xanh toàn bộ; thoát 1 và liệt kê lỗi khi đỏ.

Dùng: kiem-chuyen-doi.py [--root <thư mục chứa vi/>] [--chapter N] [--table <json>]
Mặc định --root là gốc repo (khi script nằm ở tools/vi/), --table là
bang-chuyen-doi.json cạnh script. Giá mới phải bổ sung lượt vào bảng trước
khi chạy trình kiểm.
"""
import argparse, json, re, sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
from thang_loi import THANG

NUM = r"\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?"
A_PAT = re.compile(rf"({NUM})\s*đến\s*({NUM})\s*đồng\s*\(([^)]*tệ[^)]*)\)|({NUM})\s*đồng\s*\(([^)]*tệ[^)]*)\)")
GLOSS_PAT = re.compile(
    rf"(?P<srcpre>hơn\s+|khoảng\s+)?(?P<src>{NUM})\s*tệ\s*"
    rf"\((?P<gpre>≈\s*|hơn\s+≈\s*|hơn\s+)?(?P<gnum>{NUM})\s*(?P<gunit>tỷ|triệu)\s*đồng(?P<tail>[^)]*)\)"
)
GLOSS_TAIL_PAT = re.compile(rf"^;\s*con số chính xác là\s+({NUM})\s*tệ$")
PREFIXES = ["một năm ", "mỗi năm ", "mỗi tháng ", "mỗi ngày ", "tới ", "hơn ", "trên "]
LAI_FULL = "0 đến một hai trăm nghìn đồng (0 tệ đến vài chục tệ)"
LAI_PAREN = "(0 tệ đến vài chục tệ)"

def parse_num(s):
    return float(s.replace(".", "").replace(",", "."))

def thang_new(expr):
    key = expr.strip().lower()
    if key in THANG:
        return THANG[key][0]
    for p in PREFIXES:
        if key.startswith(p) and key[len(p):] in THANG:
            return p + THANG[key[len(p):]][0]
    return None

def default_root():
    cand = HERE.parents[1] if len(HERE.parents) > 1 else None
    if cand is not None and (cand / "vi").is_dir():
        return str(cand)
    return None

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=default_root())
    ap.add_argument("--chapter", type=int, default=None)
    ap.add_argument("--table", default=str(HERE / "bang-chuyen-doi.json"))
    args = ap.parse_args()
    if not args.root:
        ap.error("--root là bắt buộc khi script không nằm ở tools/vi/ của repo")
    root = Path(args.root)
    table = json.load(open(args.table))
    if args.chapter:
        table = [e for e in table if e.get("chapter") == args.chapter]
    errors = []

    # nạp file đích theo bảng
    texts = {}
    for e in table:
        f = root / e["file"]
        if e["file"] not in texts:
            texts[e["file"]] = f.read_text(encoding="utf-8") if f.exists() else None
        if texts[e["file"]] is None:
            errors.append(f"THIẾU FILE {e['file']}")

    def line_text(e):
        t = texts[e["file"]]
        if t is None:
            return ""
        ls = t.split("\n")
        return ls[e["line"] - 1] if e["line"] <= len(ls) else ""

    # (a) lượt A (ca lai 20-7 kiểm ở phần B)
    for e in table:
        if e["tag"] != "A":
            continue
        lt = line_text(e)
        if e["expr"].strip() == "0 tệ" and LAI_FULL in lt:
            continue
        conv = e["converted"]
        if conv not in lt:
            errors.append(f"A THIẾU {e['file']}:{e['line']} «{conv}»")
            continue
        m = A_PAT.search(conv)
        if not m:
            errors.append(f"A KHÔNG PARSE ĐƯỢC {conv}")
            continue
        if m.group(1):  # khoảng
            vnd = [parse_num(m.group(1)), parse_num(m.group(2))]
            inner = m.group(3)
        else:
            vnd = [parse_num(m.group(4))]
            inner = m.group(5)
        cny = [parse_num(x) for x in re.findall(NUM, inner)]
        if len(vnd) != len(cny) or any(abs(a - b * 4000) > 0.001 for a, b in zip(vnd, cny)):
            errors.append(f"A SAI PHÉP TÍNH {e['file']}:{e['line']} «{conv}» (đồng {vnd} vs tệ {cny})")
        # ngoặc phải nguyên văn cụm gốc
        if inner.strip() != e["expr"].strip():
            errors.append(f"A NGOẶC KHÔNG NGUYÊN VĂN {e['file']}:{e['line']} «{inner}» != «{e['expr']}»")

    # (a2) quét độc lập mọi «X đồng (Y tệ)» trong file: X = Y x 4.000
    for fname, t in texts.items():
        if t is None:
            continue
        for i, line in enumerate(t.split("\n"), 1):
            for m in A_PAT.finditer(line):
                if m.group(1):
                    vnd = [parse_num(m.group(1)), parse_num(m.group(2))]
                    inner = m.group(3)
                else:
                    vnd = [parse_num(m.group(4))]
                    inner = m.group(5)
                cny = [parse_num(x) for x in re.findall(NUM, inner)]
                if len(vnd) != len(cny) or any(abs(a - b * 4000) > 0.001 for a, b in zip(vnd, cny)):
                    errors.append(f"A SAI PHÉP TÍNH {fname}:{i} «{m.group(0)}» (đồng {vnd} vs tệ {cny})")

    # (b) lượt C còn nguyên + gloss kỳ vọng theo bảng
    for e in table:
        if e["tag"] != "C":
            continue
        lt = line_text(e)
        if e["expr"] not in lt:
            errors.append(f"C BỊ SỬA {e['file']}:{e['line']} «{e['expr']}» không còn")
        gloss = e.get("gloss")
        if gloss and gloss not in lt:
            errors.append(f"GLOSS THIẾU {e['file']}:{e['line']} «{gloss}»")

    # (b2) quét độc lập gloss ngược: tỷ/triệu, dạng «hơn», ngoặc gộp
    for fname, t in texts.items():
        if t is None:
            continue
        for m in GLOSS_PAT.finditer(t):
            whole = m.group(0)
            srcpre = (m.group("srcpre") or "").strip()
            gpre_raw = m.group("gpre") or ""
            gpre = gpre_raw.strip()
            src_val = parse_num(m.group("src"))
            gnum_s = m.group("gnum")
            gnum = parse_num(gnum_s)
            unit = m.group("gunit")
            tail = m.group("tail") or ""
            if tail.strip():
                if not GLOSS_TAIL_PAT.match(tail.strip()):
                    errors.append(f"GLOSS SAI {fname}: «{whole}» đuôi ngoặc lạ «{tail.strip()}»")
                    continue
            is_hon_gloss = gpre.startswith("hơn") and "≈" not in gpre
            is_approx = gpre == "≈"
            if "hơn" in gpre and "≈" in gpre:
                errors.append(f"GLOSS SAI {fname}: «{whole}» dạng «hơn ≈» không hợp lệ")
                continue
            if srcpre == "hơn" and not is_hon_gloss:
                errors.append(f"GLOSS SAI {fname}: «{whole}» số gốc có «hơn» nên gloss phải là «hơn X {unit} đồng» không dấu ≈")
                continue
            if srcpre != "hơn" and not is_approx:
                errors.append(f"GLOSS SAI {fname}: «{whole}» gloss phải bắt đầu «≈» (hoặc «hơn» khi số gốc có «hơn»)")
                continue
            exact = src_val * 4000 / (1e9 if unit == "tỷ" else 1e6)
            if is_hon_gloss:
                if abs(gnum - exact) > 1e-9:
                    errors.append(f"GLOSS SAI {fname}: «{whole}» kỳ vọng hơn {exact:g} {unit}")
                continue
            # dạng ≈: kiểm định dạng làm tròn + dung sai
            if unit == "tỷ":
                if not re.fullmatch(r"\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2}", gnum_s):
                    errors.append(f"GLOSS SAI {fname}: «{whole}» gloss tỷ phải có 2 chữ số thập phân")
                    continue
                if abs(gnum - exact) > 0.005 + 1e-9:
                    errors.append(f"GLOSS SAI {fname}: «{whole}» kỳ vọng ≈ {round(exact, 2)} tỷ")
            else:
                if not re.fullmatch(r"\d{1,3}(?:\.\d{3})+|\d+|\d+,\d", gnum_s):
                    errors.append(f"GLOSS SAI {fname}: «{whole}» gloss triệu phải nguyên hoặc 1 chữ số thập phân")
                    continue
                if abs(gnum - exact) > 0.05 + 1e-9:
                    errors.append(f"GLOSS SAI {fname}: «{whole}» kỳ vọng ≈ {exact:g} triệu")

    # (d) lượt B — gom khoảng lời-lời và ca lai 20-7 thành một đơn vị kiểm
    b_by_line = {}
    for e in table:
        if e["tag"] == "B":
            b_by_line.setdefault((e["file"], e["line"]), []).append(e)
    lai_lines = {(e["file"], e["line"]) for e in table
                 if e["tag"] == "A" and e["expr"].strip() == "0 tệ"}
    for (f, ln), es in b_by_line.items():
        lt = line_text(es[0])
        i = 0
        while i < len(es):
            e = es[i]
            if (f, ln) in lai_lines and e["expr"].lower().startswith("đến "):
                if LAI_FULL not in lt:
                    errors.append(f"LAI THIẾU {f}:{ln}")
                i += 1
                continue
            if i + 1 < len(es) and es[i + 1]["expr"].lower().startswith("đến "):
                full = f"{e['expr']} {es[i + 1]['expr']}"
                new = thang_new(full)
                if new is None:
                    errors.append(f"B THIẾU THANG «{full}»")
                else:
                    cand = new[:1].upper() + new[1:] if e["expr"][:1].isupper() else new
                    if cand not in lt and new not in lt:
                        errors.append(f"B THIẾU {f}:{ln} «{new}»")
                    if full in lt:
                        errors.append(f"B CÒN DẠNG GỐC {f}:{ln} «{full}»")
                i += 2
                continue
            new = thang_new(e["expr"])
            if new is None:
                errors.append(f"B THIẾU THANG «{e['expr']}»")
                i += 1
                continue
            cand = new[:1].upper() + new[1:] if e["expr"][:1].isupper() else new
            if cand not in lt and new not in lt:
                errors.append(f"B THIẾU {f}:{ln} «{new}»")
            if e["expr"] in lt and e["expr"].lower() not in new.lower():
                errors.append(f"B CÒN DẠNG GỐC {f}:{ln} «{e['expr']}»")
            i += 1

    # (c) quét «tệ» còn lại: mỗi occurrence phải giải thích được
    allowed = {}
    for e in table:
        allowed.setdefault((e["file"], e["line"]), []).append(e)
    for fname, t in texts.items():
        if t is None:
            continue
        for i, line in enumerate(t.split("\n"), 1):
            for tm in re.finditer(r"tệ", line):
                # trong ngoặc của chuỗi A hoặc ca lai 20-7?
                in_a = False
                for m in A_PAT.finditer(line):
                    if m.start() <= tm.start() < m.end():
                        in_a = True
                lai = line.find(LAI_PAREN)
                if lai >= 0 and lai <= tm.start() < lai + len(LAI_PAREN):
                    in_a = True
                if fname.startswith("vi/front/"):
                    in_a = True  # vùng F viết lại riêng ở pha chính thức
                if in_a:
                    continue
                es = allowed.get((fname, i), [])
                ok = False
                for e in es:
                    if e["tag"] in ("C", "N", "D", "F") and e["expr"].split(" tệ")[0][-12:] in line[max(0, tm.start() - 40):tm.start() + 4]:
                        ok = True
                    if e["tag"] in ("C", "N") and e["expr"] in line:
                        ok = True
                if not ok:
                    errors.append(f"TỆ LẠ {fname}:{i} «{line[max(0, tm.start()-30):tm.start()+16].strip()}»")

    if errors:
        from collections import Counter
        kinds = Counter(x.split(" ")[0] + " " + x.split(" ")[1] for x in errors)
        print(f"ĐỎ: {len(errors)} lỗi", dict(kinds))
        for x in errors:
            print(" -", x)
        sys.exit(1)
    print("XANH: mọi kiểm tra đạt")

if __name__ == "__main__":
    main()
