#!/usr/bin/env python3
"""Fügt tools/app_v12.js in src/js/app.js ein (vor dem abschließenden route();) bzw. ersetzt den Block zwischen den Markierungen."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
app = root / "src/js/app.js"; frag = (root / "tools/app_v12.js").read_text(encoding="utf-8")
s = app.read_text(encoding="utf-8")
b, e = "  /* ==== v12 BEGIN ==== */", "  /* ==== v12 END ==== */"
if b in s:
    i = s.index(b); j = s.index(e) + len(e)
    s = s[:i] + frag.rstrip("\n") + s[j:]
else:
    k = s.rindex("\n  route();\n})();")
    s = s[:k] + "\n\n" + frag.rstrip("\n") + s[k:]
app.write_text(s, encoding="utf-8")
print("ok", len(s))
