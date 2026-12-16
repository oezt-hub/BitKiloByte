# ByteBach – Projektgedächtnis

Stand: 15.12.2026. Dieses Dokument hält alles fest, was man braucht, um ByteBach in einem neuen Chat oder Projekt ohne Verlust weiterzuführen: Rahmen, verbindliche Wünsche der Lehrkraft, Aufbau, Technik, Auslieferung, Stand der Moodle-Kurse, Prüfwerkzeuge, Entscheidungen und offene Punkte.

**In einem neuen Chat weitermachen:** Beide Zip-Dateien an die erste Nachricht hängen – `ByteBach-Quellcode-<Datum>.zip` (alles außer den Word-Blättern) und `ByteBach-Quellcode-Wordblaetter-<Datum>.zip` (die 41 Word-Blätter aus `src/downloads/`; getrennt, damit jede Datei unter 30 MB bleibt) – und sagen: „Entpacke beides nach /home/claude (ergibt /home/claude/plattform), lies PROJEKTGEDAECHTNIS.md und mach dort weiter, wo wir aufgehört haben (Abschnitt 10).“ Danach `python3 build.py --moodle --ohne-zentrale` ausführen; damit ist `dist/` wieder da. Zip-Dateien sind kein Projektwissen (dort wird nur Text gelesen); ins Projektwissen gehören `PROJEKTGEDAECHTNIS.md` und `PROJEKTANWEISUNGEN.txt` (Letzteres als Text in das Feld „Projektanweisungen“).

---

## 1. Rahmen

- **Schule:** Berufskolleg Bachstraße (NRW), Berufliches Gymnasium. Fach: Wirtschaftsinformatik, Grundkurs, Jahrgang 12, Schuljahr 2026/27. Klassen **WG12a** und **WG12b**.
- **Inhalte:** 12.1 Java mit BlueJ, 12.2 Datenbankentwurf und SQL.
- **Rahmenhandlung:** Die Lernenden sind Auszubildende bei der **wheresoft GmbH** in Köln (erfundene Beispielfirma, ein kleines Softwarehaus). Jede Reihe ist ein Auftrag einer Abteilung, jede Doppelstunde löst ein Teilproblem, die letzte Doppelstunde jeder Reihe ist eine **Abnahme**.
- **Geräte:** Die Lernenden arbeiten im Klassenraum an Windows-11-Rechnern bzw. Lenovo-Laptops (15–17 Zoll), melden sich mit eigenem Konto an und öffnen Moodle im Browser. Die Lehrkraft zeigt am Beamer.
- **Lernplattform der Schule:** Moodle von **LOGINEO NRW** (LMS). Die Lehrkraft hat Rechte einer Lehrkraft im Kurs, keine Admin-Rechte.

## 2. Verbindliche Wünsche der Lehrkraft

- **Anrede:** Im Chat duzen. Im Material für Lernende siezen („Sie“).
- **Ton im Chat:** freundlich, wertschätzend, objektiv, sachlich und respektvoll (Wunsch vom 15.12.2026). Offen sagen, wenn etwas nicht funktioniert, immer mit Blick auf die Verbesserung.
- **Qualität:** „Du sollst wie immer arbeiten und dich nicht sparsamer verhalten als sonst. Ich will keine Qualitätseinbußen.“ Gründlich arbeiten, alles selbst testen, Befunde offen nennen.
- **Erst fragen, dann bauen,** wenn die Lehrkraft das sagt („noch nichts ändern, auf mein Go warten“). Bei größeren Umbauten erst Vorschlag, dann Go.
- **Nur erfundene Daten** (Firmen, Personen, Zahlen).
- Material **nicht** als Vorbereitung auf eine mündliche Prüfung rahmen.
- **Nicht für Smartphones optimieren, Tablets ignorieren.** Zielgeräte sind Laptops und PCs.
- **Einklappen statt löschen:** weniger sichtbarer Text ohne Informationsverlust.
- **Schülerversion:** Lösungen dürfen drin bleiben (wie in der Lehrerversion). Freischaltung per Code und KI-Funktionen sind kein Thema. Word-Download bleibt, Drucken und QR sind entfernt.
- **Moodle ohne Admin:** Alles muss mit Lehrkraft-Rechten im Kurs gehen (Kurssicherung einspielen, Sichtbarkeit steuern, Paketdatei austauschen).
- **Regler-Regel:** Bei allen Reglern gilt links einfacher oder weniger, rechts anspruchsvoller oder mehr.
- **Zwei Klassen:** In Moodle bekommt jede Klasse einen eigenen Kurs (WG12a, WG12b) mit derselben Schülerversion. Der Klassen-Umschalter der Lehrerversion trennt nur die Planung.

## 3. Kursaufbau (aus `src/data/course.js`)

| Halbjahr | Reihe | Blätter |
|---|---|---|
| 12.1 | Reihe 1 – Rechnungen als Objekte (12.1-R1) | M01 Vom UML-Klassendiagramm zur Klasse in BlueJ · M02 Attribute und Datentypen · M03 Die main-Methode und die Ausgabe im Terminal · M04 Eingabe über die Tastatur · M05 Objekte und Konstruktoren · A1 Abnahme: Die Klasse Rechnung |
| 12.1 | Reihe 2 – Positionen, die selbst rechnen (12.1-R2) | M07 Methoden programmieren · M08 Parameter und Rückgabewerte · M09 Getter, Setter und Datenkapselung · A2 Abnahme: Die Rechnung rechnet |
| 12.1 | Reihe 3 – Rabatte und Menüs (12.1-R3) | M10 if und else · M11 else if und switch-case · M12 while und do-while · M12b Die Zählschleife for · A3 Abnahme: Rabattrechner mit Menü |
| 12.1 | Reihe 4 – Listen von Rechnungen (12.1-R4) | M13 Die Rechnung kennt ihren Kunden · M21 Arrays · M15 ArrayList und for-each · M16 Listen durchsuchen und aktualisieren · A4 Abnahme: Die Rechnungsliste · M14 Sequenzdiagramm (Reserve) |
| 12.1 | Wenn Zeit bleibt: Vererbung (12.1-Z1) | M17 Generalisierung und Spezialisierung · M18 Methoden überschreiben und abstrakte Klassen |
| 12.1 | Wenn Zeit bleibt: Eingabefehler und Fenster (12.1-Z2) | M19 try und catch · M20 Dialogfenster und Auswahlliste |
| 12.2 | Reihe 5 – Von der Liste zur Datenbank (12.2-R5) | M01 Redundanz und Konsistenz · M02 Das ER-Modell · M03 Kardinalitäten · M04 Vom ER-Modell zum Relationenmodell · M05 Normalisierung bis zur 3. NF · A5 Abnahme: Die Schulungsdatenbank entwerfen |
| 12.2 | Reihe 6 – Datenbank bauen und pflegen (12.2-R6) | M07 Datenbank und Tabellen anlegen · M08 Daten einfügen, ändern und löschen · M09 SELECT: Projektion und Selektion · M10 Sortieren und gezielt suchen · A6 Abnahme: Testfälle für die Datenbank |
| 12.2 | Reihe 7 – Kennzahlen für die Geschäftsführung (12.2-R7) | M11 Aggregatfunktionen · M12 GROUP BY · M13 INNER JOIN · M14 LEFT JOIN · A7 Abnahme: Der Monatsbericht |

41 Blätter in **9 Abschnitten**: 7 Reihen plus 2 „Wenn Zeit bleibt“-Reihen (Z1, Z2). M14 ist Reserve in Reihe 4. Die Reihen-Nummern in 12.2 sind 5–7 (nicht 7–9 wie in `UMBAU_PLAN.md`).

## 4. Aufbau eines Blatts und die Regler

**Abschnitte eines Blatts** (IDs `<Blatt>-S/E/I/A/V/K/R`): Einstieg mit Problem und **Problem-Werkstatt** (Lernende sammeln Lösungsideen, Satzanfänge, Anstöße) · Anknüpfen (Code des Tages, Vorwissen, Selbsteinschätzung) · Information (Kästen Merke, Achtung, Tipp, BlueJ bzw. SQL-Labor, Profi, Schritt für Schritt; in zugeklappten Abschnitten zeigen farbige Marken, welche Kästen drin sind) · Erarbeitung (Pflichtaufgaben nach Zeitbudget, Partnerarbeit, Tipps, Prüfen, bei Umfang „ausführlich“ zusätzlich „Mehr üben“) · Präsentation und Auswertung (Fehler der Stunde) · Sicherung · Reflexion mit Exit-Ticket.

**Regler** (gespeichert in `S.p`):
- **Niveau** `n`: 1 Basis · 2 Standard · 3 Experte.
- **Sprache** `s`: 1 vereinfacht · 2 standard. (Daten kennen drei Fassungen e/s/f; `f` = fachlich ist nicht mehr wählbar.) Reihenfolge im Kopf: vereinfacht | standard.
- **Umfang** `u`: 1 kompakt · 2 normal · 3 ausführlich. Gemessen am 08.12. (Niveau Standard, 90 Min.):
  - *kompakt:* Pflichtpfad füllt 75 % statt 85 % der Aufgabenzeit (Ø 3,5 statt 4,3 Aufgaben, 25 statt 30 Min.; auf 31 von 41 Blättern weniger Pflicht). 24 Aufgaben rutschen in „Zum Aufwärmen“/„Bonus“, 17 Aufgaben auf 12 Blättern (`core: false`) entfallen ganz, bei 27 Aufgaben fallen Teilaufgaben weg. In der Information bleiben Merke-, Achtung-Kästen, Abbildungen und Bilder sichtbar; der Rest (gut ein Viertel des Textes) liegt in „Ganzen Abschnitt lesen“. Weil vieles ohnehin eingeklappt ist, wirkt die Änderung beim Klicken klein.
  - *ausführlich:* nur zusätzlich der Block „Mehr üben“ (2–3 selbstprüfende Übungen, oft „Code erklären“, 🔀 neue Zahlen). Information und Pflicht wie „normal“.
- **Dauer** `d`: 45 | 90 Minuten (Reihenfolge im Kopf: 45 | 90).

## 5. Technik

**Ordner** `/home/claude/plattform`:
- `src/` – Website-Quelle: `index.html`, `js/app.js` (eine IIFE, ca. 4.200 Zeilen), `js/klausur.js`, `js/sql.js`, `js/scorm.js`, `css/app.css`, `data/` (Inhalte), `img/`, `downloads/` (Word-Blätter u. a.).
- `build.py` – baut `dist/github` (Lehrerversion, auch als `dist/ByteBach-GitHub.zip`) und mit `--moodle` die SCORM-Pakete `dist/moodle/WI-<Blatt>.zip`. `--ohne-zentrale` lässt das Lehrkraft-Zentralpaket weg. `--blaetter` baut nur bestimmte Blätter. `--ohne-loesungen` nimmt „Lösung zeigen“ aus den Schülerpaketen (Standard: Lösungen nach dem letzten Tipp sichtbar, wie gewünscht). Achtung: `build.py` löscht `dist/` vollständig.
- `tools/` – Generatoren und Hilfen (siehe unten), `tools/werkstatt/`, `tools/vereinfacht/`, `tools/reihen/`.
- `kursstand.json` – was gerade in den Moodle-Kursen liegt (je Paket Prüfsummen, Paketkennung, Aufgaben-IDs; Vergleichsbasis für Updates). `kursstand-offen.json` – geliefertes, aber noch nicht als hochgeladen bestätigtes Update.
- `pruefung/` – Prüfwerkzeuge (siehe Abschnitt 8), `tests/` – ältere Tests.
- `quellen/` – Original-Word-Materialien, Klausurvorlage, Schullogo.

**Daten (window-Globale):** `COURSE` (course.js), `PLAN` (plan.js), `DIDAKTIK` (didaktik.js: Lernsituationen, Code des Tages, Fehler der Stunde, Kernsätze, Problem-Werkstatt `pw`, `tls`), `CONTENT[<Blatt>]` (Blatt-Inhalte), `LEHRKRAFT[<Blatt>]` (.lk.js), `ERGAENZUNG`, `VX` (vereinfachte Sprache, `data/sprache/vx.js`), `FIGS`, `KUEBEN` (Mehr üben, ueben.js), Klausurpool.
- **VX-Pfade** überschreiben Texte der Sprachfassung „vereinfacht“; Präfix `erg.` bezieht sich auf `ERGAENZUNG[id]` (nicht bei den `eigen`-Blättern 12.1-M11/M12).

**Erzeugungskette** (am 15.12. geprüft: erzeugt `src/data` exakt neu, also sind die Generatorquellen aktuell):
1. `node tools/make_r1.js` – Reihe 1
2. `node tools/make_reihen.js` – Reihen aus `tools/reihen/*.js`, sammelt `tools/didaktik_gen.js`
3. `node tools/make_abnahme.js` – Abnahme-Blätter A1–A7
4. `node tools/merge_didaktik.js` – `src/data/didaktik.js` aus didaktik_neu + didaktik_r1 + didaktik_gen
5. `node tools/make_vx.js` – `src/data/sprache/vx.js` aus `tools/vereinfacht/*.js` (prüft Pfade)
6. `node tools/make_word.js [IDs]` – Word-Blätter nach `src/downloads/` (braucht `dist/github` für Diagramme)
- **Regel:** Texte immer in der Generatorquelle ändern (und in `src/data`, oder Generator neu laufen lassen). Sonst überschreibt ein späterer Lauf die Korrektur. Übernommene Blätter in `src/data/auto/` sind selbst Quelle.

**Code-Konventionen in app.js:** Spätere Versionen überschreiben frühere Funktionen (bei Funktionsdeklarationen gilt die letzte, sonst `name = function…`). Aktive Regler-Leiste: `controls()` ab „v7“. Schülerversion erkennbar an `soloMode()` (`CFG.mode === "scorm" && CFG.sheet`). Aufgaben-IDs im DOM über `taskDomId()` (E/R bekommen „-auf“). Speicher-Schlüssel: `wi-plattform-v1` (Lehrerversion), `bytebach-moodle:<Blatt>:<Schüler-ID>` (lokale Kopie in Moodle), `bytebach-tour-gesehen`.

## 6. Fassungen und Auslieferung

**a) Lehrerversion online (Artefakt):** Titel „ByteBach – Wirtschaftsinformatik“, Slug `45ca3663-bfee-4abd-a840-6b5d560290aa`, Link https://claude.ai/artifact/9cqo8hoazDUiirHsYL3uE9, live seit 09.12.: Version `1796841121-52d9` (steht auch in `tools/.pub_version`). Veröffentlichen: bauen → `python3 tools/pubdiff.py` listet geänderte Dateien → `publish_files` mit `slug` und `base_version` = Inhalt von `.pub_version` → neue Version in `.pub_version` schreiben → `python3 tools/pubdiff.py save`.

**b) Lehrerversion offline:** `ByteBach-GitHub.zip` entpacken, `index.html` öffnen. Läuft ohne Sondereinstellungen in Edge/Chrome, auch das SQL-Labor. Neue Fassung = neue Zip entpacken. Einträge und Plan liegen im Browser (bei Chromium für alle lokalen Dateien gemeinsam), bleiben also erhalten; vorher „Lernstand sichern“ (Einstellungen) als Rückversicherung.

**c) Word-Blätter:** 41 Dateien ohne Lösungen, alle Niveaus gekennzeichnet, Problem-Werkstatt auf Papier (Anhang). Ausgeliefert als `ByteBach-Word-Arbeitsblaetter.zip` (Stand 08.12., am 09.12. unverändert).

**d) Schülerversion in Moodle:**
- Ein **SCORM-1.2-Lernpaket je Blatt** (`WI-<Blatt>.zip`, je ≤ 1,8 MB). Paketkennung fest `ITEM-WI-<Blatt>` – nur deshalb bleiben beim Austausch der Paketdatei alle Schülerdaten erhalten.
- Moodle-Einstellungen (in `tools/make_mbz.py`): neues Fenster (popup=1) mit „Betreten“-Knopf (skipview=0), hidebrowse=1, hidetoc=3, nav=0, Abschluss bei „completed“ (completionstatusrequired=4, completion=2), Bewertung verborgen, es wird keine Punktzahl gesendet. Alle Aktivitäten werden verborgen angelegt; die Lehrkraft schaltet sichtbar.
- **Speichern:** `scorm.js` komprimiert den Lernstand (eigenes LZW, „Z1:“) in `cmi.suspend_data` (Grenze 4096 Zeichen); Überlauf in 250-Zeichen-Stücken in `cmi.objectives.N.id` (bis 60). Zusätzlich lokale Kopie; die neuere gewinnt. Exit-Ticket → Interaktionen (Problem_Antwort, Mitnehmen, Unklar, Reflexion, Blitzcheck) + Status „completed“; danach Ansichtsmodus, Speichern geht weiter.
- **Nur in der Schülerversion:** Reihenleiste mit allen Blättern der Reihe (Klick sagt, in welchem Moodle-Abschnitt ein Blatt liegt), 🗺️ Überblick über alle Reihen, Anleitung (10 Schritte, startet einmal pro Rechner, danach über ❓ Anleitung), Fenster „wheresoft GmbH“. Links auf andere Blätter zeigen einen Hinweis statt ins Leere zu führen. Kein Klassen-Umschalter, kein Drucken/QR, Exit-Ticket ohne „Kurs“.
- **Kurssicherungen:** `python3 tools/make_schuelerkurs.py` → `dist/ByteBach-Schuelerversion-komplett.mbz` (41 Pakete, 9 Abschnitte „12.1 · Reihe 1: …“ bis „12.2 · Reihe 7: …“ plus „Wenn Zeit bleibt“) und `-Teil-12.1.mbz` / `-Teil-12.2.mbz` mit gleicher Abschnittsnummerierung. Format nach Moodle-Testdatei (3.2-Format), in Moodle 4.5 erprobt.
- **Einspielen (LOGINEO):** Kurs → Mehr → Kurs wiederverwenden → Wiederherstellen → Datei hochladen. Leerer Kurs: „Gesicherten Kurs zu diesem Kurs hinzufügen“. Kurs mit Altlasten: „Inhalte dieses Kurses löschen und dann wiederherstellen“ und im Schritt „Schema“ **„Aktuelle Rollen und Einschreibungen beibehalten“ und „Aktuelle Gruppen und Gruppierungen beibehalten“ auf Ja** – sonst werden alle Schüler ausgetragen (nicht umkehrbar). Wiederherstellung läuft im Hintergrund („ausstehend“).
- **Update, wenn schon Schüler gearbeitet haben:** `build.py --moodle --ohne-zentrale` → `python3 tools/make_update.py` → `dist/ByteBach-Update-<Datum>.zip` mit nur den geänderten Paketen und `Checkliste.txt` (Aktivität → Einstellungen → Paketdatei: neue Datei draufziehen → „Überschreiben“ → „Speichern und zum Kurs zurück“; Ausweg bei geändertem Dateinamen: alte Datei löschen, neue hineinziehen). Erprobt: Antworten, Status, Exit-Tickets und Einstellungen bleiben, neue Fassung sofort sichtbar. **Nie** per „Wiederherstellen“ aktualisieren (Doppelungen bzw. Datenverlust). Nach dem Hochladen: `python3 tools/make_update.py --uebernehmen` (übernimmt `kursstand-offen.json` in `kursstand.json`). Wurde stattdessen komplett neu eingespielt: `python3 tools/make_update.py --stand-setzen` (nach dem Bauen genau der eingespielten Fassung). Programmänderungen (app.js, CSS) betreffen immer alle 41 Pakete und gehören in beide Kurse.

**e) Weitere Funktionen der Lehrerversion:** Reihenplan je Klasse (Reihenfolge ▲▼, Puffer, Notizfeld, 📍 Hier sind wir), Klausurgenerator mit Word-Ausgabe, Regiekarte und QA-Check, Stundenuhr, SQL-Labor, Wiederholen-Seite, Bildaufträge, Einstellungen (Lernstand sichern/laden/löschen – Löschen betrifft nur Antworten und Einschätzungen).

## 7. Stand in den Moodle-Kursen (bitte bei der Lehrkraft bestätigen)

- **WG12a:** Im Kurs liegen bereits Inhalte. Die Probe (Reihe 1) lief am 08.12. bei der Lehrkraft; ob danach die Komplett-Sicherung vom 08.12. eingespielt wurde, ist nicht ausdrücklich bestätigt. `kursstand.json` beschreibt die Pakete dieser Komplett-Sicherung vom 08.12. Am 09.12. wurden neue Dateien geliefert (Komplett, Teile, Update mit allen 41 Paketen). `kursstand-offen.json` enthält dieses Update vom 09.12. (inhaltlich identisch mit der Komplett-Datei vom 09.12.). Rückmeldung der Lehrkraft steht noch aus → bei Update `--uebernehmen`, bei komplettem Neueinspielen `--stand-setzen` (beides führt hier zum selben Stand).
- **WG12b:** Neuer Kurs geplant, dort die Komplett-Datei einspielen. Ab dann jedes Update in beiden Kursen.
- Reihe 1 wurde inzwischen im Unterricht durchgeführt (siehe Abschnitt 10).

## 8. Prüfwerkzeuge

`pruefung/` (Pfade in den Skripten zeigen auf `/home/claude/plattform` bzw. `/tmp/…`; bei Bedarf anpassen):
- `qa_all.py` – alle Blätter in 4 Profilen: Pflichtzeit, Wortzahl, Fehler.
- `pw_all.py` – Problem-Werkstatt (bekannter Fehlalarm: 12.2-M05 „Brücke fehlt im Plenum“).
- `crawl_lehrer.py` – alle Seiten: JS-Fehler, verdächtige Texte, Links, Bilder, doppelte IDs.
- `crawl_klick2.py <URL> lehrer <ausgabe.json>` – klickt jeden Knopf auf allen Seiten (6 Arbeiter, ca. 15 Min.). „nicht klickbar“ bei Kopfzeilen-Knöpfen ist ein Fehlalarm.
- `linkcheck.py` – alle internen Sprungziele und Downloads.
- `stud_all.py` – alle 41 Schülerpakete mit nachgebildeter SCORM-Schnittstelle: Anleitung, Links, Speichern auf anderem PC, Exit-Ticket, alle Knöpfe.
- `domtext.py` – gerenderter Text aller Blätter für alle Niveaus/Sprachen (für Sprachprüfungen).
- `rechtschreibung/` – `extract.py` (alle Zeichenketten), `words.py` (Wortliste zum Durchsehen), `patterns.py` (du-Form, doppelte Wörter, Zeichensetzung, alte Rechtschreibung u. a.).
- `umfang_all.py`, `kurstest.py` (Klassen-Umschalter), `resettest.py`, `etask.py`, `ghlocal.py` (Offline-Zip ohne Sonderrechte), `tourtest.py`, `wcheck.sh` (Word → PDF → Kontaktbögen).
- `moodle/` – lokales Test-Moodle 4.5: `minstall.sh 45` (PHP 8.3, PostgreSQL 16, Datenbank moodle45, Benutzer moodle/moodle; Moodle-Quelle Branch MOODLE_405_STABLE nach `/tmp/moodlesrc/m405`), Start: `pg_ctlcluster 16 main start` und `PHP_CLI_SERVER_WORKERS=6 php -S localhost:8045` im Moodle-Ordner, `config.php` mit `cookiesecure=0`. Konten admin/Admin123!, schueler1 und lehrer1 (Test123!). `mrestore.php <mbz> new|adding|deleting [kurs]`, `msetup.php <kurs> <cmids>` (einschreiben, sichtbar schalten), `mflow.py <cmid> schueler1 1` (Ablauf im Popup: Anleitung, Speichern, Überlauf, anderer PC, Exit-Ticket, Ansichtsmodus), `mupdate.py`/`mupdate2.py` (Paketdatei austauschen über die Oberfläche, auch mit anderem Dateinamen), `muirestore.py`, `parse_manifest.php`.

## 9. Entscheidungsprotokoll (Auswahl, chronologisch)

- **Nov. 2026:** Plattform aus den Word-Materialien gebaut (Lehrerversion, SQL-Labor, Reihenplan, Klausurgenerator, Sprachfassungen, Word-Ausgabe).
- **06.12.:** Umbau nach `UMBAU_PLAN.md` (neue Reihen, vollständige Handlung, Abnahmen, Code des Tages, Mehr üben, Java-Rechtschreibprüfung). Später geändert: Lösungen bleiben in der Schülerversion; Sprache nur noch vereinfacht/standard wählbar.
- **Anfang Dez.:** Problem-Werkstatt und vereinfachte Sprache für alle Blätter, Reihe für Reihe; Word-Blätter mit Werkstatt auf Papier; farbige Marken für Kästen in zugeklappten Abschnitten (die Lehrkraft fand Merke/Achtung nicht mehr).
- **08.12.:** Schülerversion für Moodle als Lernpakete in einer Kurssicherung; Moodle-Probe mit Reihe 1 lief bei der Lehrkraft. Überblick über alle Reihen und Anleitung nur für Schüler; Lehrerversion ohne Anleitung.
- **09.12.:** Update-Weg für laufende Kurse (Paketdatei austauschen) erprobt und `make_update.py` gebaut. Zwei Moodle-Kurse für zwei Klassen. Drucken/QR aus der Schülerversion, Word-Download bleibt. Regler einheitlich (links weniger). Gesamttest beider Fassungen; behoben: Reflexion-Abschnitt verschwand nach „Lösung zeigen“ (doppelte IDs), „Zurücksetzen“ löschte auch den Reihenplan und erzeugte einen Fehler, tote Links in der Schülerversion, wheresoft-Knopf ohne Ziel, Exit-Ticket mit festem „Kurs: WG12a“, Hinweistext zu „ausführlich“, „Fall-Durchfall“, Java-Wörter am Satzanfang als Code, ein Satz der vereinfachten Fassung.
- **15.12.:** Korrekturen auch in die Generatorquellen übertragen; Projektgedächtnis, Prüfwerkzeuge und Quellcode-Paket für den Umzug in ein Projekt.

## 10. Offene Punkte – hier geht es weiter

**Didaktischer Umbau nach der Erfahrung mit Reihe 1 (Gespräch vom 14./15.12.2026):**
- **Befund:** Kein einziger Schüler hat in Reihe 1 („Objekte und Konstruktoren“, vermutlich 12.1-M05, Aufgabe A6 „Das Testprogramm für Herrn Brandt“ – bestätigen lassen) die Endlösung geschafft, auch nicht mit Basis, vereinfachter Sprache, kompaktem Umfang und 45 Minuten. Die Infoteile verstehen sie einzeln („ah, okay“), scheitern aber am Zusammensetzen eines Programms: Wo kommt was hin? Sie vergaßen die `import`-Anweisung, wussten nicht, wo der Scanner hingehört, und sahen nicht, dass die eingegebene Variable beim Erzeugen des Objekts als Argument in den Konstruktor gehört (statt des festen Werts „Bäckerei …“ aus dem Infoblock). Erst nach direktem Zeigen nannte ein Schüler „das von der Eingabe“.
- **Analyse-Hinweis:** A6 ist auf Niveau „standard“ angelegt, aber als Präsentationsaufgabe (`praes: "A6"` in didaktik.js) für alle Niveaus Pflicht, also auch für Basis mit kompakt und 45 Minuten. Grundsätzlich gilt: Die Präsentationsaufgabe eines Blatts landet immer im Pflichtpfad. Das ist beim Umbau mitzudenken.
- **Neuer Maßstab:** Das absolute Minimum laut Bildungsplan wird das Minimum (Basis); eine kleine Schippe mehr ist Standard. Ziel: Pro Stunde mindestens das Minimum erreichen.
- **Zeit:** Die 45-Minuten-Fassung enthält nur noch das absolute Minimum. Die 90-Minuten-Fassung enthält etwa so viel wie bisher in 60 Minuten passte; die Schüler brauchen mehr Zeit und mehr Möglichkeiten, mit dem Code auszuprobieren.
- **Anknüpfen** soll anfangs eingeklappt sein.
- **Ablauf aus Sicht der Lehrkraft:** Problematisierung → (eingeklappte) Anknüpfung → Vorwissen der letzten Stunde holen → Infoblock → Erarbeitung, in der jede Aufgabe mit den Informationen des Materialblatts lösbar ist.
- **Idee der Lehrkraft (noch nicht fertig erzählt):** In der Erarbeitung können die Lernenden die Lösung zumindest minimal per Drag and Drop zusammensetzen, z. B. Bausteine wie „main-Methode“ und „Klassendefinition“ in ein Feld in die richtige Reihenfolge ziehen. Drag and Drop ist technisch möglich (auch in den Moodle-Paketen). Tablets sind egal. **Die Lehrkraft will den Rest der Idee noch erklären** – erst zuhören, dann Vorschlag machen, dann auf Go warten.
- Noch zu klären: Bildungsplan als Dokument (für das „Minimum“) von der Lehrkraft erbitten bzw. ins Projekt legen.

**Sonstiges:**
- Kursstand nach Rückmeldung der Lehrkraft aktualisieren (Abschnitt 7).
- `LIESMICH.md` ist die Kurzbeschreibung für die GitHub-Fassung; `UMBAU_PLAN.md` ist historisch.
- Im Ausgabeordner liegen ältere Dateien (z. B. `WI-Plattform-*.zip` vom 29.11., `ByteBach-Arbeitsblaetter-Word.zip` vom 06.12.); maßgeblich sind die neuesten Dateien.

## 11. Nachtrag (15.12.): Details aus dem Chat

- **Wiederherstellen vs. Update:** „Nie per Wiederherstellen aktualisieren“ gilt nur für Kurse, in denen schon Schüler gearbeitet haben. Ein neuer Kurs (WG12b) oder ein Kurs ohne Schülerdaten bekommt die Komplett-Datei per Wiederherstellen; danach `--stand-setzen`. Updates gehören immer in **beide** Kurse.
- **Wiederherstellen in einen Kurs mit Inhalt:** Moodle führt Abschnitte über die Abschnittsnummer zusammen; vorhandene, nicht leere Abschnittsnamen bleiben stehen. Beim Ziel „Löschen und wiederherstellen“ stehen „Rollen und Einschreibungen beibehalten“ und „Gruppen beibehalten“ standardmäßig auf Nein (Schüler würden ausgetragen). Die Lehrkraft-Oberfläche schlägt als Ziel „Gesicherten Kurs … hinzufügen“ vor.
- **Warum keine Bewertung:** Die Sichtbarkeit der Bewertung folgt in Moodle der Sichtbarkeit der Aktivität; deshalb sendet ByteBach keine Punktzahl. `cmi.comments` hängt nur an und ist unbrauchbar; Interaktionen sind nur schreibbar, aber im Bericht „Interaktionen“ sichtbar (dort stehen die Exit-Tickets). Nach „completed“ öffnet Moodle im Ansichtsmodus, speichert aber weiter.
- **Anzeige-Varianten:** Standard ist das eigene Fenster mit „Betreten“-Knopf (der Klick verhindert Popup-Blocker). `tools/make_mbz.py --im-fenster` bettet stattdessen ein, `--sichtbar` legt Aktivitäten sichtbar an.
- **Getestete Moodle-Version:** nur Moodle 4.5 lokal (4.1 ließ sich mit PHP 8.3 nicht installieren). Die LOGINEO-Version ist unbekannt; die Probe mit Reihe 1 lief dort.
- **Arbeitsumgebung:** Für die Shell ist auf diesem Konto der Netzzugang aus (keine Installationen per pip/npm/git). Das lokale Test-Moodle (PHP, PostgreSQL, Moodle-Quelle) existierte nur in der Arbeitsumgebung des alten Chats. In einem neuen Chat ist es ohne Netzfreigabe nicht wieder aufzubauen; dann Moodle-Verhalten mit `pruefung/stud_all.py` (nachgebildete SCORM-Schnittstelle) prüfen und echte Moodle-Schritte von der Lehrkraft testen lassen.
- **Große Bildschirme:** Ab 1650 px Breite vergrößert `html { zoom }` die Seite (`--zf` 1,1 bis 1,55). `getBoundingClientRect` liefert dann Gerätepixel; feste Positionen (z. B. Anleitung) müssen durch den Zoom geteilt werden.
- **Änderungswünsche:** Im Lehrkraft-Modus trägt jede Stelle eine ID (z. B. `12.1-M05-A6`, `12.1-M05-I1`). Die Lehrkraft kann Änderungen so genau benennen.
- **Bilder:** Alle Bildaufträge aus `Bildprompts_neue_Blaetter.md` sind eingebaut (`src/img/IMG-…webp`); es gibt keine offenen Bildplatzhalter.
- **Drag and Drop:** Im Sprachchat (14./15.12.) habe ich zugesagt, dass Drag and Drop geht, auch in den Moodle-Paketen. Eine Klick-Variante für Tablets ist nicht nötig. Die Lehrkraft wollte die Idee weiter ausführen; bisher genannt: Bausteine wie „main-Methode“ und „Klassendefinition“ in ein Feld in die richtige Reihenfolge ziehen, um die Lösung zumindest minimal zusammenzusetzen.
- **Ton und Rolle:** Die Lehrkraft schätzt ehrliche, sachliche Rückmeldung (auch Kritik am eigenen Anspruch) in freundlichem, respektvollem Ton.

