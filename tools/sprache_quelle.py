#!/usr/bin/env python3
"""Gibt die Texte eines Blatts aus, die drei Sprachfassungen bekommen (Schlüssel: S, Z, M<i>.<j>, A-ID)."""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent


def load(sid):
    s = (ROOT / "src" / "data" / "auto" / f"{sid}.js").read_text(encoding="utf-8")
    return json.loads(s[s.index("] = ") + 4:].rstrip().rstrip(";"))


def keys(d):
    out = []
    if d.get("situation"): out.append(("S", d["situation"]))
    if d.get("ziel"): out.append(("Z", d["ziel"]))
    for i, sec in enumerate(d.get("info", [])):
        for j, b in enumerate(sec.get("blocks", [])):
            if b.get("t") == "box" and b.get("kind") in ("merke", "achtung") and isinstance(b.get("x"), str):
                out.append((f"M{i}.{j}", b["x"]))
    for t in d.get("aufgaben", []):
        if isinstance(t.get("x"), str) and t["x"].strip():
            out.append((t["id"], t["x"]))
    return out


if __name__ == "__main__":
    for sid in sys.argv[1:]:
        print(f"### {sid}")
        for k, v in keys(load(sid)):
            print(f"[{k}] {v}")
        print()
