#!/bin/sh
# alle Bildteile neu erzeugen (braucht opencv-python-headless, numpy, pillow)
cd "$(dirname "$0")" && rm -f ../../src/img/mal/* info.json && for f in e10 e11 e14 e19 d08 d11; do python3 $f.py $1 || exit 1; done
