"""Prüft, dass ein Paket für Lernende nur Dateien enthält, die dorthin gehören.
Verwendet von build.py, make_mbz.py und make_update.py; bei einem Fund bricht der Bau ab."""
import re, zipfile

# Dateien, die nur in die Lehrerversion und die Lehrkraft-Zentrale gehören
NUR_LEHRKRAFT = ("data/klausurpool.js", "data/klausur_vorlage.js", "js/klausur.js")
MERKMALE = re.compile(rb"window\.(KPOOL|KLAUSUR_VORLAGE)\s*=")


def pruefe_schuelerpaket(zp):
    """Bricht ab, wenn das Paket (Zip) eine Lehrkraft-Datei enthält oder in index.html einbindet."""
    funde = []
    with zipfile.ZipFile(zp) as z:
        for n in z.namelist():
            if n.endswith(".lk.js") or any(n == f or n.endswith("/" + f) for f in NUR_LEHRKRAFT):
                funde.append(n)
            elif n.endswith(".js") and MERKMALE.search(z.read(n)):
                funde.append(n + " (Inhalt)")
            elif n.rsplit("/", 1)[-1] == "index.html":
                html = z.read(n).decode("utf-8")
                funde += [f"{n} → {s}" for s in re.findall(r'src="([^"]+)"', html) if s in NUR_LEHRKRAFT or s.endswith(".lk.js")]
    if funde:
        raise SystemExit(f"ABBRUCH: {zp} enthält Lehrkraft-Dateien: {', '.join(funde)}")
