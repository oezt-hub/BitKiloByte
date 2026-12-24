#!/usr/bin/env python3
"""Aktualisierung der Schülerversion in einem Moodle-Kurs, in dem schon gearbeitet wird.

Ablauf:
  1. python3 build.py --moodle --ohne-zentrale      (baut alle Pakete neu nach dist/moodle)
  2. python3 tools/make_update.py                   (vergleicht mit kursstand.json = was im Kurs liegt)
     → dist/ByteBach-Update-<Datum>/ mit NUR den geänderten Paketen und Checkliste.txt, dazu dieselben Dateien als .zip
  3. Lehrkraft tauscht in Moodle je Aktivität die Paketdatei aus (Anleitung steht in der Checkliste).
  4. python3 tools/make_update.py --uebernehmen     (die gelieferten Pakete werden zum neuen Kursstand)
  Wurde der Kurs stattdessen komplett neu eingespielt:
     python3 tools/make_update.py --stand-setzen     (alle Pakete aus dist/moodle werden zum Kursstand)

kursstand.json hält je Paket fest, was im Kurs liegt: Prüfsummen aller Dateien (Inhalt, nicht Zip-Bytes;
das Build-Datum in config.js zählt nicht), die SCO-Kennung und die Aufgaben-IDs. So bleibt der Kursstand klein
und reist im Quellcode-Paket mit. (Früher lagen hier die Pakete selbst im Ordner kursstand/; liegt der Ordner
vor, wird er beim ersten Aufruf in kursstand.json umgewandelt.)

Moodle behält beim Austausch der Paketdatei alle Antworten und den Status der Lernenden, solange die
SCO-Kennung im Manifest gleich bleibt (ITEM-WI-<Blatt>; build.py erzeugt sie fest aus der Blatt-ID).
Dieses Skript prüft das und warnt außerdem, wenn Aufgaben oder Teilaufgaben wegfallen: deren gespeicherte
Antworten blieben zwar erhalten, würden aber nicht mehr angezeigt.
Bei zwei Kursen (WG12a, WG12b) gilt dasselbe Update für beide Kurse; der Kursstand ist für beide gleich.
"""
import argparse, hashlib, json, re, shutil, subprocess, sys, tempfile, zipfile
from datetime import date
from pathlib import Path
from paketpruefung import pruefe_schuelerpaket

ROOT = Path(__file__).resolve().parent.parent
NEU = ROOT / "dist" / "moodle"
STAND = ROOT / "kursstand.json"
ALT_ORDNER = ROOT / "kursstand"
OFFEN = ROOT / "kursstand-offen.json"   # geliefert, aber noch nicht als hochgeladen bestätigt

NODE_IDS = r"""
global.window = {}; const [dir, sid] = process.argv.slice(1);
require(dir + '/data/' + sid + '.js'); try { require(dir + '/data/ergaenzung.js'); } catch (e) {}
const out = []; const add = t => { if (!t || !t.id) return; out.push(t.id); (t.items || []).forEach(it => { if (it && it.id) out.push(t.id + '.' + it.id); }); };
((window.CONTENT || {})[sid] || {}).aufgaben?.forEach(add);
(((window.ERGAENZUNG || {})[sid] || {}).aufgaben || []).forEach(x => add(x.task));
console.log(JSON.stringify(out));
"""


def abschnitte():
    """Blatt → (Abschnittsname wie im Kurs, Position) aus course.js."""
    js = subprocess.run(["node", "-e", 'global.window={};require(process.argv[1]);console.log(JSON.stringify(window.COURSE.halbjahre.map(h=>({id:h.id,reihen:h.reihen.map(r=>({titel:r.titel,nr:r.nr,opt:!!r.optional,blaetter:r.blaetter}))}))))',
                         str(ROOT / "src" / "data" / "course.js")], capture_output=True, text=True, check=True).stdout
    m, pos = {}, 0
    for h in json.loads(js):
        for r in h["reihen"]:
            name = f'{h["id"]} · ' + (r["titel"] if r["opt"] else f'Reihe {r["nr"]}: {r["titel"]}')
            for b in r["blaetter"]:
                m[b] = (name, pos); pos += 1
    return m


def titel(sid):
    course = (ROOT / "src" / "data" / "course.js").read_text(encoding="utf-8")
    m = re.search(r'"%s":\s*\{\s*titel:\s*"([^"]+)"' % re.escape(sid), course)
    return m.group(1) if m else sid


def inhalt(zp):
    """Datei → Prüfsumme; in config.js zählt das Build-Datum nicht."""
    out = {}
    with zipfile.ZipFile(zp) as z:
        for n in z.namelist():
            if n.endswith("/"):
                continue
            b = z.read(n)
            if n == "config.js":
                b = re.sub(rb'"version":\s*"[^"]*"', b'"version": ""', b)
            out[n] = hashlib.sha1(b).hexdigest()
    return out


def kennung(zp):
    with zipfile.ZipFile(zp) as z:
        m = re.search(r'<item identifier="([^"]+)"', z.read("imsmanifest.xml").decode("utf-8"))
    return m.group(1) if m else None


def aufgaben_ids(zp, sid):
    with tempfile.TemporaryDirectory() as d:
        with zipfile.ZipFile(zp) as z:
            for n in z.namelist():
                if n.startswith("data/") and n.endswith(".js") and "/" not in n[5:]:
                    z.extract(n, d)
        r = subprocess.run(["node", "-e", NODE_IDS, d, sid], capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 and r.stdout.strip() else None


def eintrag(zp):
    sid = Path(zp).name[3:-4]
    return {"inhalt": inhalt(zp), "kennung": kennung(zp), "ids": aufgaben_ids(zp, sid)}


def stand_laden():
    if STAND.exists():
        return json.loads(STAND.read_text(encoding="utf-8"))
    if ALT_ORDNER.exists() and any(ALT_ORDNER.glob("WI-*.zip")):
        st = {"seit": "aus kursstand/ übernommen", "pakete": {p.name: eintrag(p) for p in sorted(ALT_ORDNER.glob("WI-*.zip"))}}
        stand_speichern(st)
        print(f"kursstand/ in kursstand.json umgewandelt ({len(st['pakete'])} Pakete).")
        return st
    sys.exit("kursstand.json fehlt: Erst festhalten, was im Kurs liegt (--stand-setzen nach dem Einspielen).")


def stand_speichern(st):
    STAND.write_text(json.dumps(st, ensure_ascii=False, indent=0, sort_keys=True), encoding="utf-8")


def grund(dateien, sid):
    g = []
    if f"data/{sid}.js" in dateien: g.append("Inhalt des Blatts")
    if any(d.startswith(("js/", "css/")) or d == "index.html" for d in dateien): g.append("Bedienung/Aussehen")
    if any(d.startswith("data/") and d != f"data/{sid}.js" for d in dateien): g.append("gemeinsame Inhalte")
    if any(d.startswith(("img/", "downloads/")) for d in dateien): g.append("Bilder/Downloads")
    if any(d == "config.js" for d in dateien): g.append("Einstellungen")
    return ", ".join(g) or "Paket"


ANLEITUNG = """So geht es, je Paket etwa eine Minute:
  1. Im Kurs die Aktivität öffnen und oben auf „Einstellungen“ klicken.
  2. Nach unten bis „Paket“ scrollen. Die neue Datei aus diesem Ordner auf das Feld „Paketdatei“ ziehen.
  3. Die Meldung, dass es die Datei schon gibt, mit „Überschreiben“ bestätigen.
  4. Ganz unten auf „Speichern und zum Kurs zurück“ klicken.

Antworten, Bearbeitungsstand und Exit-Tickets der Lernenden bleiben erhalten, ebenso Sichtbarkeit und
Einstellungen der Aktivität. Wer das Blatt gerade offen hat, sieht die neue Fassung beim nächsten Öffnen.
Gibt es zwei Kurse (WG12a und WG12b), in beiden Kursen austauschen.

Vorher die Zip-Datei entpacken (Rechtsklick → „Alle extrahieren“) und die Dateinamen nicht ändern.
Nur bei gleichem Namen bietet Moodle das Überschreiben an. Meldet Moodle stattdessen, dass nur eine Datei
erlaubt ist (z. B. weil Windows „(1)“ an den Namen gehängt hat): Meldung schließen, die alte Datei im Feld
anklicken, „Löschen“ und „Ja“ wählen, dann die neue Datei hineinziehen und speichern. Auch so bleibt alles erhalten.
"""


def vergleichen(nur=None):
    if not NEU.exists():
        sys.exit("dist/moodle fehlt: erst python3 build.py --moodle --ohne-zentrale")
    st = stand_laden(); alt = st["pakete"]
    abs_ = abschnitte()
    neu = {p.name: p for p in NEU.glob("WI-*.zip") if p.name != "WI-Lehrkraft-Zentrale.zip"}
    if nur:
        neu = {k: v for k, v in neu.items() if k[3:-4] in nur}
    geaendert, warnungen, hinzu = [], [], []
    for name, p in sorted(neu.items()):
        pruefe_schuelerpaket(p)
        sid = name[3:-4]
        if name not in alt:
            hinzu.append(sid); continue
        a, b = alt[name]["inhalt"], inhalt(p)
        diff = sorted(set(k for k in set(a) | set(b) if a.get(k) != b.get(k)))
        if not diff:
            continue
        kn = kennung(p)
        if alt[name]["kennung"] != kn:
            warnungen.append(f"{sid}: Die Paketkennung hat sich geändert ({alt[name]['kennung']} → {kn}). "
                             "Moodle würde dabei alle Antworten löschen. NICHT hochladen, erst build.py prüfen.")
        ia, ib = alt[name].get("ids"), aufgaben_ids(p, sid)
        if ia is not None and ib is not None:
            weg = [x for x in ia if x not in ib]
            if weg:
                warnungen.append(f"{sid}: Diese Aufgaben fallen weg: {', '.join(weg)}. Bereits gegebene Antworten bleiben "
                                 "gespeichert, werden aber nicht mehr angezeigt.")
        geaendert.append((sid, grund(diff, sid), len(diff)))
    weg_blaetter = [n[3:-4] for n in alt if n not in neu and not nur]
    return abs_, neu, geaendert, warnungen, hinzu, weg_blaetter


def liefern(nur=None):
    abs_, neu, geaendert, warnungen, hinzu, weg = vergleichen(nur)
    if not geaendert and not hinzu:
        print("Keine Änderungen gegenüber dem Kursstand.")
        for w in warnungen: print("WARNUNG:", w)
        return
    tag = date.today()
    ziel = ROOT / "dist" / f"ByteBach-Update-{tag.isoformat()}"
    if ziel.exists(): shutil.rmtree(ziel)
    ziel.mkdir(parents=True)
    geaendert.sort(key=lambda g: abs_.get(g[0], ("~", 999))[1])
    zeilen = [f"ByteBach – Aktualisierung vom {tag.strftime('%d.%m.%Y')}",
              f"Geänderte Lernpakete: {len(geaendert)} von {len(neu)}", "", ANLEITUNG]
    if warnungen:
        zeilen += ["ACHTUNG", *["  - " + w for w in warnungen], ""]
    zeilen.append("Checkliste (Abschnitt → Aktivität → Datei):")
    letzter = None
    for sid, gr, _ in geaendert:
        ab = abs_.get(sid, ("(ohne Abschnitt)", 0))[0]
        if ab != letzter:
            zeilen += ["", f"  {ab}"]; letzter = ab
        zeilen.append(f"    [ ] {sid} {titel(sid)}  →  WI-{sid}.zip   ({gr})")
        shutil.copy(neu[f"WI-{sid}.zip"], ziel / f"WI-{sid}.zip")
    if hinzu:
        zeilen += ["", "Neue Blätter (gibt es im Kurs noch nicht, daher nicht über „Überschreiben“):",
                   *[f"    {s} {titel(s)}" for s in hinzu],
                   "  Diese kommen als eigene Kurssicherung, die mit „Gesicherten Kurs zu diesem Kurs hinzufügen“ eingespielt wird."]
    if weg:
        zeilen += ["", "Im Kurs, aber nicht mehr im Projekt (im Kurs einfach verborgen lassen):", *[f"    {s}" for s in weg]]
    (ziel / "Checkliste.txt").write_text("\r\n".join(zeilen) + "\r\n", encoding="utf-8-sig")
    shutil.make_archive(str(ziel), "zip", ziel)
    OFFEN.write_text(json.dumps({"datum": tag.isoformat(), "pakete": {f"WI-{s}.zip": eintrag(neu[f"WI-{s}.zip"]) for s, _, _ in geaendert}},
                                ensure_ascii=False, indent=0, sort_keys=True), encoding="utf-8")
    print("\n".join(zeilen))
    print("\nOrdner:", ziel, "\nZip:", str(ziel) + ".zip")


def uebernehmen():
    if not OFFEN.exists():
        sys.exit("Kein Update offen (kursstand-offen.json fehlt).")
    info = json.loads(OFFEN.read_text(encoding="utf-8"))
    st = stand_laden()
    st["pakete"].update(info["pakete"])
    st["seit"] = f"Update vom {info['datum']}"
    stand_speichern(st); OFFEN.unlink()
    print(f"Kursstand aktualisiert: {len(info['pakete'])} Pakete vom {info['datum']}.")


def stand_setzen():
    pk = sorted(p for p in NEU.glob("WI-*.zip") if p.name != "WI-Lehrkraft-Zentrale.zip")
    if not pk:
        sys.exit("dist/moodle fehlt: erst python3 build.py --moodle --ohne-zentrale")
    stand_speichern({"seit": f"komplett eingespielt, Stand {date.today().isoformat()}", "pakete": {p.name: eintrag(p) for p in pk}})
    if OFFEN.exists(): OFFEN.unlink()
    print(f"Kursstand gesetzt: {len(pk)} Pakete aus dist/moodle.")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--uebernehmen", action="store_true", help="die zuletzt gelieferten Pakete als neuen Kursstand übernehmen")
    ap.add_argument("--stand-setzen", action="store_true", help="alle Pakete aus dist/moodle als Kursstand festhalten (nach komplettem Einspielen)")
    ap.add_argument("--blaetter", default="", help="nur diese Blätter prüfen (kommagetrennt)")
    a = ap.parse_args()
    if a.uebernehmen:
        uebernehmen()
    elif a.stand_setzen:
        stand_setzen()
    else:
        liefern([s for s in a.blaetter.split(",") if s] or None)
