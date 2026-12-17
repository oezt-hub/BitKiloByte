#!/usr/bin/env python3
"""Legt die gebaute Lehrerversion (dist/github) in die oberste Ebene des Repos.

GitHub Pages ist für das Repo auf „Deploy from a branch“, Branch main, Ordner / (root)
eingestellt. Damit der bisherige Pages-Link (oezt-hub.github.io/…) die
Lehrerversion zeigt, müssen index.html, config.js, css/, data/, img/, js/ usw. ganz oben
im Repo liegen. Die Quelle bleibt in src/, tools/ usw.

Aufruf (nach dem Bauen):
    python3 build.py --moodle --ohne-zentrale
    python3 tools/pages_sync.py

Das Skript ersetzt nur Einträge, die es auch in dist/github gibt, und bricht ab, wenn
dabei ein Quellordner überschrieben würde.
"""
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "dist" / "github"

# Diese Einträge gehören zur Quelle und dürfen nie ersetzt werden.
GESCHUETZT = {
    ".git", ".gitignore", "src", "tools", "pruefung", "tests", "quellen", "dist",
    "build.py", "LIESMICH.md", "PROJEKTANWEISUNGEN.txt", "PROJEKTGEDAECHTNIS.md",
    "UMBAU_PLAN.md", "kursstand.json", "kursstand-offen.json",
}


def main():
    if not (SRC / "index.html").is_file():
        sys.exit("dist/github/index.html fehlt. Erst python3 build.py ausführen.")
    namen = sorted(p.name for p in SRC.iterdir())
    kollision = [n for n in namen if n in GESCHUETZT]
    if kollision:
        sys.exit("Abbruch, würde Quelle überschreiben: " + ", ".join(kollision))
    for n in namen:
        ziel = ROOT / n
        if ziel.is_dir() and not ziel.is_symlink():
            shutil.rmtree(ziel)
        elif ziel.exists() or ziel.is_symlink():
            ziel.unlink()
        quelle = SRC / n
        if quelle.is_dir():
            shutil.copytree(quelle, ziel)
        else:
            shutil.copy2(quelle, ziel)
    print("Lehrerversion in die oberste Ebene gelegt:", ", ".join(namen))


if __name__ == "__main__":
    main()
