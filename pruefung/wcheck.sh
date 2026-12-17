#!/bin/bash
# Aufruf: wcheck.sh ID [ID…] → PDF + Kontaktbögen /tmp/wpdf/c-<ID>-<n>.png (3 Seiten je Bild)
SK=/root/.claude/skills/synced/2aa9b122-2336-44ec-9971-060e9bce29f4_5a66c088-a5b1-4b2b-b04e-8ad66af68528/docx/scripts/office/soffice.py
cd /tmp/wpdf
for id in "$@"; do
  timeout 300 python3 $SK --headless --convert-to pdf --outdir /tmp/wpdf /home/claude/plattform/src/downloads/$id.docx >/dev/null 2>&1
  rm -f p-$id-*.png c-$id-*.png; pdftoppm -png -r 70 $id.pdf p-$id
  python3 - "$id" <<'PY'
import sys,glob
from PIL import Image
id=sys.argv[1]; fs=sorted(glob.glob('/tmp/wpdf/p-%s-*.png'%id)); ims=[Image.open(f) for f in fs]; w,h=ims[0].size
for k in range(0,len(ims),3):
    sub=ims[k:k+3]; S=Image.new('RGB',(w*3+20,h),'#888')
    for i,im in enumerate(sub): S.paste(im,(i*(w+10),0))
    S.save('/tmp/wpdf/c-%s-%d.png'%(id,k//3))
print(id, len(ims), "Seiten")
PY
done
