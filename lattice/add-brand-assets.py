#!/usr/bin/env python3
"""One-off: wire the shared brand image and favicon into the hand-written
custom guide pages so they match the generated documentation sidebar.

- Replaces the text brand anchor with the lattice-header.png image version.
- Inserts the favicon link (../assets/favicon.svg) if absent.
Idempotent: pages already carrying the brand image or favicon are skipped.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent / "custom"

BRAND_OLD = re.compile(
    r'<a class="brand" href="\.\./index\.html">Lattice<small>A living cognitive fabric</small></a>'
)
BRAND_NEW = (
    '<a class="brand" href="../index.html">'
    '<img class="brand-logo" src="../assets/lattice-header.png" alt="Lattice">'
    "<small>A living cognitive fabric</small></a>"
)
FAVICON = '<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">\n'

changed = skipped_brand = favicons_added = 0
for page in sorted(ROOT.glob("*.html")):
    text = page.read_text(encoding="utf-8")
    if "brand-logo" not in text:
        text, n = BRAND_OLD.subn(BRAND_NEW, text)
        if n != 1:
            sys.exit(f"error: {page.name}: expected exactly one brand anchor, found {n}")
        changed += 1
    else:
        skipped_brand += 1
    if 'rel="icon"' not in text:
        text = text.replace("</head>", FAVICON + "</head>", 1)
        favicons_added += 1
    page.write_text(text, encoding="utf-8")

total = len(list(ROOT.glob("*.html")))
print(f"brand image added to {changed} pages ({skipped_brand} already had it); "
      f"favicon added to {favicons_added} pages ({total - favicons_added} already had one)")
