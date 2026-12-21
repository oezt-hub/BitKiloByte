#!/usr/bin/env python3
"""Fügt tools/app_v13.js in src/js/app.js ein (nach dem v12-Block, vor dem abschließenden route();)
bzw. ersetzt den Block zwischen den Markierungen „v13 BEGIN“ und „v13 END“.
Version 13 (21.12.2026): Umsetzung der Usability-Prüfung vom 20.12.2026."""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
app = root / "src/js/app.js"; frag = (root / "tools/app_v13.js").read_text(encoding="utf-8")
s = app.read_text(encoding="utf-8")
b, e = "  /* ==== v13 BEGIN ==== */", "  /* ==== v13 END ==== */"
if b in s:
    i = s.index(b); j = s.index(e) + len(e)
    s = s[:i] + frag.rstrip("\n") + s[j:]
else:
    k = s.rindex("\n  route();\n})();")
    s = s[:k] + "\n" + frag.rstrip("\n") + s[k:]
app.write_text(s, encoding="utf-8")
print("ok", len(s))
