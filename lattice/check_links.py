#!/usr/bin/env python3
"""Validate authored Lattice pages: internal links, anchors, and dash usage."""
import html.parser
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
ERRORS = []


def collect_anchors(path):
    try:
        text = path.read_text(encoding="utf-8")
    except Exception:
        return set()

    class Collector(html.parser.HTMLParser):
        def __init__(self):
            super().__init__()
            self.anchors = set()

        def handle_starttag(self, tag, attrs):
            d = dict(attrs)
            for key in ("id", "name"):
                if key in d:
                    self.anchors.add(d[key])

    c = Collector()
    try:
        c.feed(text)
    except Exception:
        pass
    return c.anchors


def check_file(path):
    rel = path.relative_to(ROOT)
    text = path.read_text(encoding="utf-8")
    base = path.parent

    for ch in ("\u2014", "\u2013"):
        if ch in text:
            ERRORS.append(f"{rel}: contains {'em' if ch == chr(0x2014) else 'en'} dash")

    for m in re.finditer(r'href="([^"]+)"', text):
        href = m.group(1).split("#")[0]
        anchor = m.group(1).split("#")[1] if "#" in m.group(1) else None
        if not href:
            continue
        if re.match(r"^(https?:)?//", href):
            continue
        if href.startswith(("mailto:", "tel:")):
            continue
        target = (base / href).resolve()
        if not target.exists():
            ERRORS.append(f"{rel}: missing target {href}")
            continue
        if anchor is not None:
            if not target.is_dir() and anchor not in collect_anchors(target):
                ERRORS.append(f"{rel}: missing anchor #{anchor} in {href}")


pages = [p for p in ROOT.rglob("*.html") if "generated" not in p.parts]
for p in sorted(pages):
    check_file(p)

for e in ERRORS:
    print("ERROR:", e)
print(f"DONE {len(pages)} files, {len(ERRORS)} errors")
sys.exit(1 if ERRORS else 0)
