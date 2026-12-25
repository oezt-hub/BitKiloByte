#!/usr/bin/env python3
"""Stellt die Dateien für die Lehrkraft zusammen (nach dem Bauen und Committen).

Regel der Lehrkraft (26.12.2026): Jeder Dateiname endet auf das Datum JJJJ-MM-TT, auch die Lernpakete
im Moodle-Zip und die Ordner in den Zips. Ab der zweiten Lieferung am selben Tag folgt ein Buchstabe:
…-2026-12-26, …-2026-12-26a, …-2026-12-26b. Dateien innerhalb der Fassungen (index.html usw.) und die
Paketkennungen bleiben gleich, sonst gehen Links und gespeicherte Stände verloren.

Aufruf:
    python3 build.py --moodle --ohne-zentrale
    python3 tools/lieferung.py ZIELORDNER [--buchstabe a] [--datum 2026-12-26] [--moodle]

Ohne --moodle entstehen Lehrerversion, Schülerversion (zum Durchklicken) und Quellcode.
Mit --moodle kommen die Moodle-Pakete und Kurssicherungen dazu (vorher tools/make_schuelerkurs.py aufrufen).
"""
import argparse
import shutil
import subprocess
import zipfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ziel")
    ap.add_argument("--buchstabe", default="", help="ab der zweiten Lieferung am selben Tag: a, dann b usw.")
    ap.add_argument("--datum", default=date.today().isoformat())
    ap.add_argument("--moodle", action="store_true")
    a = ap.parse_args()
    date.fromisoformat(a.datum)
    ziel = Path(a.ziel)
    ziel.mkdir(parents=True, exist_ok=True)
    ende = f"-{a.datum}{a.buchstabe}"

    def name(stamm, endung):
        return ziel / f"{stamm}{ende}{endung}"

    def packen(stamm, quelle):
        with zipfile.ZipFile(name(stamm, ".zip"), "w", zipfile.ZIP_DEFLATED) as z:
            for p in sorted(quelle.rglob("*")):
                if p.is_file():
                    z.write(p, f"{stamm}{ende}/{p.relative_to(quelle)}")

    packen("ByteBach-Lehrerversion", DIST / "github")
    packen("ByteBach-Schuelerversion", DIST / "schueler" / "ByteBach-Schuelerversion")
    subprocess.run(["git", "archive", f"--prefix=ByteBach-Quellcode{ende}/", "-o", str(name("ByteBach-Quellcode", ".zip")), "HEAD"], cwd=ROOT, check=True)
    if a.moodle:
        for teil in ("komplett", "Teil-12.1", "Teil-12.2"):
            shutil.copyfile(DIST / f"ByteBach-Schuelerversion-{teil}.mbz", name(f"ByteBach-Moodle-Kurssicherung-{teil}", ".mbz"))
        with zipfile.ZipFile(name("ByteBach-Moodle-Pakete", ".zip"), "w", zipfile.ZIP_STORED) as z:
            for p in sorted((DIST / "moodle").glob("WI-*.zip")):
                z.write(p, f"{p.stem}{ende}.zip")
    for p in sorted(ziel.iterdir()):
        print(p.name, f"{p.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
