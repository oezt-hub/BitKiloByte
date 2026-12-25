# Prüfskripte Version 13 (21.12.2026)

Für die Moodle-Pakete, entpackt in einen Ordner je Paket (`PK`, Standard `/tmp/pk2`):

    python3 build.py --moodle --ohne-zentrale
    mkdir -p /tmp/pk2 && for z in dist/moodle/WI-*.zip; do n=$(basename $z .zip); unzip -qo $z -d /tmp/pk2/${n#WI-}; done
    cd pruefung/v13 && npm i playwright axe-core   # einmalig; vorhandenes Chromium nutzen
    PK=/tmp/pk2 node v13test.js        # Bedienung Version 13 (39 Prüfungen)
    PK=/tmp/pk2 node smoke.js          # alle Pakete: JS-Fehler, Kopfzeilenhöhe, Aufgabennummern
    PK=/tmp/pk2 node cc.js $(ls /tmp/pk2)                         # Kontrast (axe-core), nach Farbpaaren
    PK=/tmp/pk2 PREFS='{"n":1,"s":1}' node cc.js $(ls /tmp/pk2)   # dasselbe für Basis/vereinfacht
    PK=/tmp/pk2 node aidaudit.js       # Sprachhilfe je Aufgabenart (vereinfacht), Ergebnis /tmp/aidaudit.json
    PK=/tmp/pk2 node handwarn.js       # Blockansicht: keine Warnung „von Hand geändert“ beim Öffnen
    PK=/tmp/pk2 node pflicht.js        # Pflichtaufgaben Basis 45/90 Min.
    PK=/tmp/pk2 node codeansicht.js 2  # Code-Aufgaben mit Blöcken in der Code-Ansicht lösen (Niveau 1-3)
    PK=/tmp/pk2 ONLY=12.2 node links.js  # Links; ONLY begrenzt auch pflicht.js auf einzelne Pakete
    node term2.js /tmp/pk2 1920 1080   # Begriff-Erklärungen am Begriff (auch mit Seitenzoom)
    node hdr.js /tmp/pk2 12.1-E05 768 432   # Kopfzeile und Sticky-Höhe
    PK=/tmp/pk2 node shots13.js        # Bildschirmfotos der Lieferung (Zielordner im Skript)

`api.js` bildet die SCORM-1.2-Schnittstelle nach (Werte in `window.__st`), `prefs.js` stellt
Niveau, Sprache, Umfang und Dauer über das Einstellungen-Fenster ein.
