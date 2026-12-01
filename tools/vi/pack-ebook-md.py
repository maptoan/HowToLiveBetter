#!/usr/bin/env python3
"""Pack the Vietnamese book tree (vi/) into the single-file download ebook MD.

Output: webapp/public/downloads/ebook-vi-hieu-dinh-hoan-thien.md
Format (stable, unpack-compatible): a title header, then one block per source
file in a fixed order, each block introduced by a `---` rule and a
`<!-- SOURCE: <path> -->` marker. The cross-reference QA table
(vi/qa/bang-doi-chieu-tham-chieu.md, from its `# Bảng đối chiếu` heading) is
embedded after the emergency-kit doc, matching the published layout.

The colophon placeholders {{ENTRIES}}/{{A}}/{{B}}/{{C}}/{{DISPUTED}} are
rendered from the book files with the same rules build-corpus.mjs uses
(grade from `- Mức chứng cứ:`, dispute marker at sentence start in the note).

Usage: python3 tools/vi/pack-ebook-md.py [--out PATH] [--check]
  --check  regenerate in memory and compare with the tracked file (exit 1 on diff)
"""
import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_DEFAULT = ROOT / "webapp/public/downloads/ebook-vi-hieu-dinh-hoan-thien.md"
HEADER = "# Cẩm nang sống đáng giá — Bản đã hiệu đính hoàn thiện (mốc 11/2026)\n\n\n"
FRONT = [
    "vi/front/translator-note.md",
    "vi/front/context.md",
    "vi/front/glossary.md",
    "vi/front/colophon.md",
]
QA_TABLE = "vi/qa/bang-doi-chieu-tham-chieu.md"
QA_AFTER = "vi/docs/danh-muc-do-dung-khan-cap-gia-dinh.md"

NOTE_PREFIX_RE = re.compile(
    r"^(?:Chỉ áp dụng ở Trung Quốc|Đặc thù Trung Quốc — không áp dụng tại VN|"
    r"Pháp luật Việt Nam(?:\s*\([^)]*\))?|Cảnh báo khác biệt PL Việt Nam(?:\s*\([^)]*\))?):\s*",
    re.IGNORECASE,
)
DISPUTE_RE = re.compile(
    r"(?:^|[.;:]\s)(?:Còn tranh cãi|Tranh cãi|Có tranh cãi)(?=[\s.,:;]|$)",
    re.IGNORECASE,
)


def book_stats(book_files):
    entries = 0
    grades = {"A": 0, "B": 0, "C": 0}
    disputed = 0
    for rel in book_files:
        text = (ROOT / rel).read_text(encoding="utf-8")
        for chunk in re.split(r"(?m)^### \d+\. ", text)[1:]:
            entries += 1
            m = re.search(r"(?m)^- Mức chứng cứ:\s*([ABC])", chunk)
            grades[m.group(1) if m else "C"] += 1
            note_m = re.search(r"(?m)^- Ghi chú:\s*(.*)$", chunk)
            note = note_m.group(1) if note_m else ""
            if DISPUTE_RE.search(NOTE_PREFIX_RE.sub("", note)):
                disputed += 1
    return entries, grades, disputed


def render_colophon(text, stats):
    entries, grades, disputed = stats
    return (
        text.replace("{{ENTRIES}}", str(entries))
        .replace("{{A}}", str(grades["A"]))
        .replace("{{B}}", str(grades["B"]))
        .replace("{{C}}", str(grades["C"]))
        .replace("{{DISPUTED}}", str(disputed))
    )


def build():
    book = sorted(
        str(p.relative_to(ROOT)) for p in (ROOT / "vi/book").glob("*.md")
    )
    docs = sorted(
        str(p.relative_to(ROOT)) for p in (ROOT / "vi/docs").glob("*.md")
    )
    order = FRONT + book + docs
    if len(order) != 47:
        raise SystemExit(f"expected 47 source files, got {len(order)}")
    stats = book_stats(book)
    qa = (ROOT / QA_TABLE).read_text(encoding="utf-8")
    qa_body = qa[qa.index("# Bảng đối chiếu"):]
    if not qa_body.endswith("\n"):
        qa_body += "\n"

    parts = [HEADER]
    for idx, rel in enumerate(order):
        content = (ROOT / rel).read_text(encoding="utf-8")
        if rel == "vi/front/colophon.md":
            content = render_colophon(content, stats)
        if not content.endswith("\n"):
            content += "\n"
        parts.append(f"---\n<!-- SOURCE: {rel} -->\n\n{content}")
        if rel == QA_AFTER:
            parts.append(f"\n---\n\n{qa_body}")
        if idx < len(order) - 1:
            parts.append("\n")
    out = "".join(parts)
    return out, stats


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(OUT_DEFAULT))
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    text, stats = build()
    entries, grades, disputed = stats
    print(f"stats: entries={entries} A={grades['A']} B={grades['B']} C={grades['C']} disputed={disputed}")
    if args.check:
        current = Path(args.out).read_text(encoding="utf-8") if Path(args.out).exists() else ""
        if current == text:
            print("CHECK OK: tracked MD matches regenerated MD byte-for-byte")
            return 0
        print("CHECK FAIL: tracked MD differs from regenerated MD")
        return 1
    Path(args.out).write_text(text, encoding="utf-8")
    print(f"wrote {args.out} ({len(text.encode('utf-8'))} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
