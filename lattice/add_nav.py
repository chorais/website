#!/usr/bin/env python3
"""Insert the capability-map nav link into every authored page."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent

CUSTOM_LINK = '<li><a href="capability-map.html">Capability map</a></li>\n      '
HOME_LINK = '<li><a href="custom/capability-map.html">Capability map</a></li>\n      '

changed = 0
for p in sorted(ROOT.rglob("*.html")):
    if "generated" in p.parts or p.name == "capability-map.html":
        continue
    text = p.read_text(encoding="utf-8")
    if "capability-map.html" in text:
        continue
    if p.name == "index.html":
        new = text.replace(
            '<li><a href="generated/index.html">Full documentation</a></li>',
            HOME_LINK + '<li><a href="generated/index.html">Full documentation</a></li>',
        )
    else:
        new = text.replace(
            '<li><a href="../generated/index.html">Full documentation</a></li>',
            CUSTOM_LINK + '<li><a href="../generated/index.html">Full documentation</a></li>',
        )
    if new != text:
        p.write_text(new, encoding="utf-8")
        changed += 1

print(f"updated {changed} pages")
