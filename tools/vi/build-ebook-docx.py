#!/usr/bin/env python3
"""Build the DOCX download from the packed single-file ebook MD.

Input : webapp/public/downloads/ebook-vi-hieu-dinh-hoan-thien.md
Output: webapp/public/downloads/ebook-vi-hieu-dinh-hoan-thien.docx

Presentation contract (measured from the published DOCX, 01/12/2026):
- Normal style: Times New Roman 12pt; heading/title styles are the
  python-docx defaults (theme fonts, bold headings).
- First `#` line -> Title; `#` -> Heading 1; `##` -> Heading 2; `###` -> Heading 3.
- `- ` -> List Bullet; `N. ` -> List Number; every other non-empty line is
  its own Normal paragraph.
- Pipe tables -> 'Table Grid' tables with a bold header row.
- Inline: **bold**, *italic*, `code` in Consolas; markdown links render as
  `text (url)`; autolinks `<https://...>` stay literal text.
- HTML comments and `---` separators are dropped.

Dependencies are pinned in tools/vi/requirements-docx.txt.

Usage: python3 tools/vi/build-ebook-docx.py [--md PATH] [--out PATH]
"""
import argparse
import re
import sys
from pathlib import Path

from docx import Document
from docx.shared import Pt

ROOT = Path(__file__).resolve().parents[2]
DL = ROOT / "webapp/public/downloads"

# Single-asterisk spans stay literal text: the published DOCX keeps the
# asterisks (e.g. `*(đối chiếu TQ)*`), so no italic parsing here.
INLINE_RE = re.compile(
    r"(\*\*.+?\*\*|`[^`]+`|\[[^\]]*\]\([^)]*\)|\\\*)"
)


ESCAPED_STAR = "\ue000"


def add_inline(paragraph, text, base_bold=False):
    # Resolve `\*` escapes up front so an escaped star inside a bold span
    # is not left literal by the non-recursive bold handling below.
    text = text.replace("\\*", ESCAPED_STAR)
    for tok in INLINE_RE.split(text):
        tok = tok.replace(ESCAPED_STAR, "*")
        if not tok:
            continue
        if tok.startswith("**") and tok.endswith("**") and len(tok) > 4:
            run = paragraph.add_run(tok[2:-2])
            run.bold = True
        elif tok.startswith("`") and tok.endswith("`") and len(tok) > 2:
            run = paragraph.add_run(tok[1:-1])
            run.font.name = "Consolas"
            if base_bold:
                run.bold = True
        elif tok.startswith("[") and "](" in tok:
            m = re.match(r"\[([^\]]*)\]\(([^)]*)\)", tok)
            run = paragraph.add_run(f"{m.group(1)} ({m.group(2)})")
            if base_bold:
                run.bold = True
        elif tok == "\\*":
            run = paragraph.add_run("*")
            if base_bold:
                run.bold = True
        else:
            run = paragraph.add_run(tok)
            if base_bold:
                run.bold = True


def parse_table(lines):
    rows = []
    for line in lines:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
            continue
        rows.append(cells)
    return rows


def build(md_path, out_path):
    lines = Path(md_path).read_text(encoding="utf-8").split("\n")
    doc = Document()
    normal = doc.styles["Normal"]
    normal.font.name = "Times New Roman"
    normal.font.size = Pt(12)

    i = 0
    seen_title = False
    in_comment = False
    # Consecutive plain lines form one paragraph (Markdown semantics), joined
    # with a space — this matches the published DOCX paragraph structure.
    pending = []

    def flush():
        if pending:
            p = doc.add_paragraph()
            add_inline(p, " ".join(pending))
            pending.clear()

    while i < len(lines):
        line = lines[i]
        i += 1
        if in_comment:
            if "-->" in line:
                in_comment = False
            continue
        if line.lstrip().startswith("<!--"):
            flush()
            if "-->" not in line:
                in_comment = True
            continue
        if not line.strip() or line.strip() == "---":
            flush()
            continue
        if line.startswith("|"):
            flush()
            tbl_lines = [line]
            while i < len(lines) and lines[i].startswith("|"):
                tbl_lines.append(lines[i])
                i += 1
            rows = parse_table(tbl_lines)
            if not rows:
                continue
            table = doc.add_table(rows=len(rows), cols=len(rows[0]))
            table.style = "Table Grid"
            for r, row in enumerate(rows):
                for c, cell_text in enumerate(row[: len(rows[0])]):
                    cell = table.cell(r, c)
                    cell.text = ""
                    add_inline(cell.paragraphs[0], cell_text, base_bold=(r == 0))
            continue
        if line.startswith("# "):
            flush()
            text = line[2:].strip()
            style = "Title" if not seen_title else "Heading 1"
            seen_title = True
            p = doc.add_paragraph(style=style)
            add_inline(p, text)
        elif line.startswith("## "):
            flush()
            p = doc.add_paragraph(style="Heading 2")
            add_inline(p, line[3:].strip())
        elif line.startswith("### "):
            flush()
            p = doc.add_paragraph(style="Heading 3")
            add_inline(p, line[4:].strip())
        elif line.startswith("- "):
            flush()
            p = doc.add_paragraph(style="List Bullet")
            text = line[2:]
            # Entry field labels render bold (measured from the published
            # DOCX: exactly these 6 labels, 772 times each).
            m = re.match(r"^(Chi phí|Nói dễ hiểu|Lợi ích|Mức chứng cứ|Nguồn|Ghi chú):", text)
            if m:
                run = p.add_run(m.group(0))
                run.bold = True
                add_inline(p, text[m.end():])
            else:
                add_inline(p, text)
        elif re.match(r"^\d+\. ", line):
            flush()
            p = doc.add_paragraph(style="List Number")
            add_inline(p, re.sub(r"^\d+\. ", "", line))
        elif line.startswith("> "):
            pending.append(line[2:].strip())
        else:
            pending.append(line.strip())
    flush()
    doc.save(out_path)
    return out_path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--md", default=str(DL / "ebook-vi-hieu-dinh-hoan-thien.md"))
    ap.add_argument("--out", default=str(DL / "ebook-vi-hieu-dinh-hoan-thien.docx"))
    args = ap.parse_args()
    build(args.md, args.out)
    print(f"wrote {args.out} ({Path(args.out).stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
