#!/usr/bin/env python3
"""Schreibt den Datenblock in src/index.html: alle Blätter in der Reihenfolge der Kursdatei.
Handgemachte Blätter (src/data/<ID>.js) haben Vorrang vor übernommenen (src/data/auto/<ID>.js)."""
import re
from pathlib import Path
SRC = Path(__file__).resolve().parent.parent / "src"


def sheet_ids():
    course = (SRC / "data" / "course.js").read_text(encoding="utf-8")
    block = course[course.index("blaetter: {"):]
    return re.findall(r'^\s*"(1[23]\.[12]-[A-Za-z]+\d*b?)":\s*\{\s*titel', block, re.M)


def data_files():
    out = []
    for sid in sheet_ids():
        for suffix in (".js", ".lk.js"):
            hand, auto = SRC / "data" / f"{sid}{suffix}", SRC / "data" / "auto" / f"{sid}{suffix}"
            if hand.exists():
                out.append(f"data/{sid}{suffix}")
            elif auto.exists():
                out.append(f"data/auto/{sid}{suffix}")
    return out


if __name__ == "__main__":
    html = (SRC / "index.html").read_text(encoding="utf-8")
    sprache = sorted(f"data/sprache/{p.name}" for p in (SRC / "data" / "sprache").glob("*.js"))
    block = "\n".join(f'<script src="{f}"></script>' for f in sprache + data_files())
    html = re.sub(r"<!-- DATA -->.*?<!-- /DATA -->", "<!-- DATA -->\n" + block + "\n<!-- /DATA -->", html, flags=re.S)
    if '<script src="img/bilder.js"></script>' not in html:
        html = html.replace('<script src="config.js"></script>', '<script src="config.js"></script>\n<script src="img/bilder.js"></script>')
    (SRC / "index.html").write_text(html, encoding="utf-8")
    import json
    imgs = {f.stem: f.name for f in sorted((SRC / "img").glob("IMG-*")) if f.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp")}
    (SRC / "img" / "bilder.js").write_text("window.IMAGES = " + json.dumps(imgs, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(len(data_files()), "Dateien")
