#!/usr/bin/env python3
"""Baut die Schülerversion für Moodle als Kurssicherung(en).
Vorher: python3 build.py --moodle --ohne-zentrale
Ergebnis: dist/ByteBach-Schuelerversion-komplett.mbz und je Halbjahr eine Teildatei (gleiche Abschnittsnummern,
damit sich die Teile in beliebiger Reihenfolge in denselben Kurs einspielen lassen).
Mit --nur BLATT … [--out DATEI] entsteht eine kleine Nachlieferung, die nur diese Lernpakete enthält."""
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
# Version 12: BlueJ-Ecke als eigener, letzter Abschnitt (Aktivität wie alle verborgen; nur bei Bedarf sichtbar schalten)
if (ROOT / "dist" / "moodle" / "WI-12.1-BlueJ-Ecke.zip").exists():
    abschnitte.append(("12.1", "12.1 · BlueJ-Ecke (für die Lehrkraft, verborgen lassen)", ["12.1-BlueJ-Ecke"]))
def run(out, nur=None):
    args = [sys.executable, str(ROOT / "tools" / "make_mbz.py"), "--name", "ByteBach Schülerversion", "--kurz", "bytebach", "--out", str(out)]
    for hid, name, ids in abschnitte:
        args += ["--abschnitt", name] + (ids if (nur is None or hid == nur) else ["LEER"])
    subprocess.run(args, check=True)
def run_nur(out, nur_ids):
    """Kleine Nachlieferung: dieselben Abschnitte, aber nur die genannten Lernpakete (alle anderen Abschnitte LEER).
    Zum Einspielen in einen bestehenden Kurs („in diesen Kurs zusammenführen“), ohne vorhandene Pakete anzufassen."""
    args = [sys.executable, str(ROOT / "tools" / "make_mbz.py"), "--name", "ByteBach Schülerversion", "--kurz", "bytebach", "--out", str(out)]
    for hid, name, ids in abschnitte:
        neu = [i for i in ids if i in nur_ids]
        args += ["--abschnitt", name] + (neu or ["LEER"])
    subprocess.run(args, check=True)
if "--nur" in sys.argv:
    # z. B.: python3 tools/make_schuelerkurs.py --nur 12.1-E22 12.1-BlueJ-Ecke --out dist/ByteBach-Neu-E22-und-BlueJ-Ecke.mbz
    a = sys.argv[sys.argv.index("--nur") + 1:]
    out = ROOT / "dist" / "ByteBach-Schuelerversion-Nachlieferung.mbz"
    if "--out" in a:
        i = a.index("--out"); out = Path(a[i + 1]).resolve(); a = a[:i] + a[i + 2:]
    run_nur(out, set(a))
    sys.exit(0)
run(ROOT / "dist" / "ByteBach-Schuelerversion-komplett.mbz")
for h in hj:
    run(ROOT / "dist" / f'ByteBach-Schuelerversion-Teil-{h["id"]}.mbz', h["id"])
