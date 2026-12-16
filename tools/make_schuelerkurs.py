#!/usr/bin/env python3
"""Baut die Schülerversion für Moodle als Kurssicherung(en).
Vorher: python3 build.py --moodle --ohne-zentrale
Ergebnis: dist/ByteBach-Schuelerversion-komplett.mbz und je Halbjahr eine Teildatei (gleiche Abschnittsnummern,
damit sich die Teile in beliebiger Reihenfolge in denselben Kurs einspielen lassen)."""
import re, subprocess, sys, json
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
course = (ROOT / "src" / "data" / "course.js").read_text(encoding="utf-8")
js = subprocess.run(["node", "-e", 'global.window={};require(process.argv[1]);console.log(JSON.stringify(window.COURSE.halbjahre.map(h=>({id:h.id,reihen:h.reihen.map(r=>({titel:r.titel,nr:r.nr,opt:!!r.optional,blaetter:r.blaetter}))}))))',
                     str(ROOT / "src" / "data" / "course.js")], capture_output=True, text=True, check=True).stdout
hj = json.loads(js)
abschnitte = []
for h in hj:
    for r in h["reihen"]:
        name = f'{h["id"]} · ' + (r["titel"] if r["opt"] else f'Reihe {r["nr"]}: {r["titel"]}')
        abschnitte.append((h["id"], name, r["blaetter"]))
def run(out, nur=None):
    args = [sys.executable, str(ROOT / "tools" / "make_mbz.py"), "--name", "ByteBach Schülerversion", "--kurz", "bytebach", "--out", str(out)]
    for hid, name, ids in abschnitte:
        args += ["--abschnitt", name] + (ids if (nur is None or hid == nur) else ["LEER"])
    subprocess.run(args, check=True)
run(ROOT / "dist" / "ByteBach-Schuelerversion-komplett.mbz")
for h in hj:
    run(ROOT / "dist" / f'ByteBach-Schuelerversion-Teil-{h["id"]}.mbz', h["id"])
