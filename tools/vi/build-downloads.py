#!/usr/bin/env python3
"""Regenerate the three download files served by the app, in order:

1. pack-ebook-md.py      vi/ tree            -> ebook-...md
2. build-ebook-docx.py   packed MD           -> ebook-...docx
3. copy                  dist/HowToLiveBetter-vi.epub -> ebook-...epub
   (the EPUB itself is built by tools/vi/build-epub.mjs; run that first)

Usage: python3 tools/vi/build-downloads.py [--out-dir DIR]
Default out-dir: webapp/public/downloads/. Use --out-dir for a scratch
regeneration that must not touch the tracked downloads.
"""
import argparse
import hashlib
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BASE = "ebook-vi-hieu-dinh-hoan-thien"


def sha256(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-dir", default=str(ROOT / "webapp/public/downloads"))
    args = ap.parse_args()
    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    epub_src = ROOT / "dist/HowToLiveBetter-vi.epub"
    if not epub_src.exists():
        print("ERROR: dist/HowToLiveBetter-vi.epub missing; run: node tools/vi/build-epub.mjs", file=sys.stderr)
        return 1
    subprocess.run([sys.executable, str(ROOT / "tools/vi/pack-ebook-md.py"), "--out", str(out / f"{BASE}.md")], check=True)
    subprocess.run([sys.executable, str(ROOT / "tools/vi/build-ebook-docx.py"), "--md", str(out / f"{BASE}.md"), "--out", str(out / f"{BASE}.docx")], check=True)
    shutil.copy2(epub_src, out / f"{BASE}.epub")
    for ext in ("md", "docx", "epub"):
        p = out / f"{BASE}.{ext}"
        print(f"{p.name}: {p.stat().st_size} bytes sha256={sha256(p)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
