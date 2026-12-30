#!/bin/sh
# Ganze Erzeugungskette (Projektgedächtnis, Abschnitt 5), ohne build.py
set -e
cd "$(dirname "$0")/.."
for f in make_r1 make_reihen make_abnahme make_codetipps merge_didaktik make_vx make_jlbasis make_bluej make_karten; do node tools/$f.js > /tmp/kette_$f.log 2>&1 || { cat /tmp/kette_$f.log; exit 1; }; done
