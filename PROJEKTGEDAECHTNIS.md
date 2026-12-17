# ByteBach – Projektgedächtnis

Stand: 17.12.2026 (nachts, Umbau Stufen 1 bis 3: alle sieben Reihen mit neuem Szenario). Dieses Dokument hält alles fest, was man braucht, um ByteBach in einem neuen Chat oder Projekt ohne Verlust weiterzuführen: Rahmen, verbindliche Wünsche der Lehrkraft, Aufbau, Technik, Auslieferung, Stand der Moodle-Kurse, Prüfwerkzeuge, Entscheidungen und offene Punkte.

**Wo die Quelle liegt und wie man weitermacht:** Seit 16.12. liegt die Quelle im GitHub-Repo `oezt-hub/bitkilobyte` (Arbeitszweig `claude/project-thread-51hqas`, Änderungen als Pull Request) und nach jedem fertigen Stand zusätzlich als `ByteBach-Quellcode-<Datum>.zip` mit den gebauten Paketen in den Projektdateien (Unterordner `stand-<Datum>/`). Word-Blätter gibt es nicht mehr, also nur noch eine Zip. Die oberste Ebene des Repos enthält zusätzlich die gebaute Lehrerversion für GitHub Pages (`python3 tools/pages_sync.py` nach jedem Bauen). Weitermachen: Zip nach /home/claude entpacken (ergibt /home/claude/plattform) oder das Repo nehmen, dieses Dokument lesen, dann `python3 build.py --moodle --ohne-zentrale`. Ins Projektwissen gehören `PROJEKTGEDAECHTNIS.md` und `PROJEKTANWEISUNGEN.txt`.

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
- **Schülerversion:** Lösungen dürfen drin bleiben (wie in der Lehrerversion). Freischaltung per Code und KI-Funktionen sind kein Thema. Drucken und QR sind entfernt. **Word-Blätter sind seit 16.12. ganz entfallen** (zu viel Aufwand, Lernende laden sie nicht herunter).
- **Moodle ohne Admin:** Alles muss mit Lehrkraft-Rechten im Kurs gehen (Kurssicherung einspielen, Sichtbarkeit steuern, Paketdatei austauschen).
- **Regler-Regel:** Bei allen Reglern gilt links einfacher oder weniger, rechts anspruchsvoller oder mehr.
- **Szenarien (16.12.):** Jede Reihe hat ein eigenes, in sich abgeschlossenes Szenario innerhalb der wheresoft GmbH, das die Fachinhalte gut zeigt. Keine Reihe setzt Inhalte oder Dateien der Vorreihe voraus (kein „öffnen Sie Ihre Rechnung aus Reihe 1“). Kleine, schlanke Java-Anwendungen statt einer immer größeren Rechnung. Reihe 1 bleibt bei der Rechnung. Plausible Firmennamen (keine Wortspiele wie „Zweirad Kettenrad“). Thema bleibt Wirtschaft und Verwaltung. Lernsituation und Teillernsituationen werden mit dem Szenario angepasst. Die Bilder bleiben, weil sie die übergeordneten Konzepte zeigen.
- **Begriffe (16.12.):** „Lerneinheit“ statt „Blatt“ (45 oder 90 Minuten). Kürzel **E** statt M, auch in IDs und Paketkennungen (`12.1-E05`).
- **Niveau und Zeit (16.12.):** Basis = absolutes Minimum laut Bildungsplan (`Bildungsplan-WI-GK-Teil3.pdf` in den Projektdateien), Standard eine Schippe mehr, Experte darüber. 45 Minuten enthalten nur das Minimum. Die Präsentationsaufgabe darf Basis nicht überfordern. Jede Aufgabe ist mit der Lerneinheit allein lösbar.
- **Tipps (16.12.):** Drei Tipps je Aufgabe (1 Richtung ≈ 0 %, 2 Gerüst ≈ 50 %, 3 Fast-Lösung ≈ 85–90 %). Offen bleibt immer der Kern der Lerneinheit, nie eine Kleinigkeit. Basis bekommt alle drei, Standard einen dritten Tipp bei ≈ 75 % (`tip3s`), Experte nur Tipp 1 und 2. Danach die volle Lösung als letzter Knopf (geringer Punktwert). Grund: Wer den letzten Schritt selbst macht, kann ihn im Plenum erklären.
- **Punkte und Belohnung (16.12.):** siehe Abschnitt 4. Keine Noten, nur Punkte.
- **Auslieferung (16.12.):** Nach jedem fertigen Stand ein neues Quellcode-Zip und die gebauten Pakete in die Projektdateien legen, damit die Lehrkraft alles herunterladen kann. Dateien für Moodle möglichst unter 50 MB halten (52 MB gingen am 16.12. gerade noch durch).
- **Zwei Klassen:** In Moodle bekommt jede Klasse einen eigenen Kurs (WG12a, WG12b) mit derselben Schülerversion. Der Klassen-Umschalter der Lehrerversion trennt nur die Planung.
- **Java-Blöcke (17.12.):** Jeder Klammer-Block hat nach der öffnenden Klammer einen Kurzkommentar (`// Die Klasse Artikel`, `// Die Hauptmethode`, `// Der Konstruktor`, `// Eine Getter-Methode`, `// Eine Setter-Methode`, `// Die Methode name()`, bei Kontrollstrukturen z. B. `// Wenn …`, `// Zählschleife`), im Block und im erzeugten Code (`commentOf()` in `src/js/javablocks.js`). **Nie zwei Klassen auf einmal** schreiben oder aus Blöcken bauen lassen: Partner- und Testklassen werden fertig vorgegeben (kopieren); `derive()` liefert bei zwei Klassen keine Blöcke. Blöcke kompakt halten; der Hinweis „warum passt das nicht“ darf nie vom gezogenen Block verdeckt werden; beim Ziehen rollt die Seite am Rand mit; Klicken statt Ziehen bleibt möglich. Achtung bei `html { zoom }` ab 1650 px Breite: feste Elemente mit `left/top` durch den Zoom teilen (`zf()`).

## 3. Kursaufbau (aus `src/data/course.js`)

| Halbjahr | Reihe | Lerneinheiten |
|---|---|---|
| 12.1 | Reihe 1 – Rechnungen als Objekte (12.1-R1) | E01 Vom UML-Klassendiagramm zur Klasse in BlueJ · E02 Attribute und Datentypen · E03 Die main-Methode und die Ausgabe im Terminal · E04 Eingabe über die Tastatur · E05 Objekte und Konstruktoren · A1 Abnahme: Die Klasse Rechnung |
| 12.1 | Reihe 2 – Das Bonusprogramm (12.1-R2) | E07 Methoden programmieren · E08 Parameter und Rückgabewerte · E09 Getter, Setter und Datenkapselung · A2 Abnahme: Das Bonuskonto |
| 12.1 | Reihe 3 – Der Versandkostenrechner (12.1-R3) | E10 Die Auswahlstruktur if und else · E11 Mehrere Fälle: else if und switch-case · E12 Wiederholen mit while und do-while · E12b Die Zählschleife for · A3 Abnahme: Der Versandkostenrechner |
| 12.1 | Reihe 4 – Die Lagerverwaltung (12.1-R4) | E13 Der Artikel kennt seinen Lieferanten · E21 Arrays · E15 ArrayList und for-each · E16 Listen durchsuchen und aktualisieren · A4 Abnahme: Die Lagerverwaltung · E14 Sequenzdiagramm (Reserve) |
| 12.1 | Wenn Zeit bleibt: Vererbung (12.1-Z1) | E17 Generalisierung und Spezialisierung · E18 Methoden überschreiben und abstrakte Klassen |
| 12.1 | Wenn Zeit bleibt: Eingabefehler und Fenster (12.1-Z2) | E19 try und catch · E20 Dialogfenster und Auswahlliste |
| 12.2 | Reihe 5 – Die Fuhrpark-Datenbank (12.2-R5) | E01 Vom Fahrtenbuch zur Datenbank: Redundanz und Konsistenz · E02 Das ER-Modell · E03 Kardinalitäten · E04 Vom ER-Modell zum Relationenmodell · E05 Normalisierung bis zur 3. NF · A5 Abnahme: Die Schulungsdatenbank entwerfen |
| 12.2 | Reihe 6 – Die Schulungsdatenbank (12.2-R6) | E07 Die Schulungsdatenbank anlegen · E08 Daten einfügen, ändern und löschen · E09 SELECT: Projektion und Selektion · E10 Sortieren und gezielt suchen · A6 Abnahme: Testfälle für die Schulungsdatenbank |
| 12.2 | Reihe 7 – Der Service-Monatsbericht (12.2-R7) | E11 Kennzahlen mit Aggregatfunktionen · E12 GROUP BY und HAVING · E13 INNER JOIN · E14 LEFT JOIN · A7 Abnahme: Der Service-Monatsbericht |

41 Lerneinheiten in **9 Abschnitten**: 7 Reihen plus 2 „Wenn Zeit bleibt“-Reihen (Z1, Z2). E14 ist Reserve in Reihe 4. Die Reihen-Nummern in 12.2 sind 5–7.

**Szenarien der neu gebauten Reihen (16.12.):**
- **Reihe 2 – Das Bonusprogramm:** Frau Roth (Marketing) führt Bonuspunkte der Firmenkunden in einer Liste von Hand; es gab doppelte Buchungen und einen negativen Kontostand. Die Lernenden bauen die kleine Klasse `Bonuskonto` (kunde, punkte; gutschreiben, einloesen mit Prüfung, berechneWert mit 10 Punkte = 1 Euro, Getter/Setter) mit Testprogramm. BlueJ-Projekt `wheresoft-bonus`. Ausbilderin Frau Petersen. Kunden: Zweirad Brenner, Café Morgenrot, Blumenhaus Thelen.
- **Reihe 3 – Der Versandkostenrechner:** Herr Nowak (Versand) rechnet Versandkosten von Hand und macht Fehler an den Grenzen (2 kg), beim Express-Zuschlag und bei Etiketten. Die Lernenden bauen die Klasse `Sendung` (empfaenger, gewicht, art S/E/A; Preisstaffel ≤ 2 kg 4,50 · ≤ 10 kg 7,50 · ≤ 31,5 kg 12,00 · darüber 45,00; Express + 7,50; Abholung 0), ein Menü `VersandMenue` mit Scanner und do-while sowie `druckeEtiketten(int anzahl)` mit for. Zusätzlicher Kunde: Autohaus Ruhrblick GmbH, Bäckerei Schmitz.
- **Reihe 4 – Die Lagerverwaltung (16.12.):** Herr Lindner (Lager und Einkauf); Klassen Artikel, Lieferant, Lager; Assoziation, Arrays (Warenausgänge der Woche), ArrayList/for-each, Suchen und Nachbestellliste. Setzt keine Dateien früherer Reihen voraus.
- **Z1 Vererbung:** Frau Seidel (Vertrieb), Kunde → Firmenkunde/Privatkunde. **Z2 Ausnahmen und Fenster:** Frau Demir (Schulungsbuchung). Seit 16.12. drei Tipps je Aufgabe.
- **Reihe 5 – Die Fuhrpark-Datenbank (17.12.):** Herr Schröder führt ein Fahrtenbuch als Liste (Redundanz, Widersprüche); ER-Modell, Kardinalitäten, Relationenmodell, 3. NF. Die Abnahme A5 ist Frau Demirs Schulungsdatenbank (Entwurf: raum, kurs, teilnehmer, buchung).
- **Reihe 6 – Die Schulungsdatenbank (17.12.):** Frau Demir (Personalentwicklung), fachliche Begleitung Herr Okafor (Datenbankentwicklung, Ausbilder im ganzen Halbjahr 12.2). Tabellen raum, teilnehmer, kurs, buchung; CREATE TABLE, INSERT/UPDATE/DELETE, SELECT/WHERE, ORDER BY/LIKE/BETWEEN/DISTINCT/IS NULL.
- **Reihe 7 – Der Service-Monatsbericht (17.12.):** Herr Kaya (Leitung Kundenservice) erstellt für die Geschäftsführung (bewusst ohne Namen, weil Frau Lindner in Reihe 1 und Herr Lindner in Reihe 4 vorkommen) den Bericht über die Tickets im November. Tabellen kunde (7, eine Firma ohne Ticket), mitarbeiter (4, einer ohne Ticket), ticket (16, zwei ohne Bearbeiter). Kennzahlen zum Nachrechnen stehen im Kopf von `tools/reihen/r7/daten.js` (16 Tickets, 640 Minuten, Schnitt 40 …).
- **Regel für alle Reihen:** Keine Reihe setzt Wissen oder Dateien der Vorreihe voraus. Jede Datenbank-Lerneinheit bringt Relationenmodell und alle Daten als **Datenblatt** mit (`D.datenblatt` in `tools/reihen/rN/daten.js`).
- **Firmennamen** nach dem Muster Branche + Familienname + Rechtsform (z. B. Bäckerei Hoffmann GmbH, Autohaus Berger KG).

## 4. Aufbau eines Blatts und die Regler

**Abschnitte einer Lerneinheit** (IDs `<Blatt>-S/E/I/A/V/K/R`): Einstieg mit Problem und **Problem-Werkstatt** (Lernende sammeln Lösungsideen, Satzanfänge, Anstöße) · Anknüpfen (Code des Tages, Vorwissen, Selbsteinschätzung; seit 16.12. anfangs eingeklappt) · Information (Kästen Merke, Achtung, Tipp, BlueJ bzw. SQL-Labor, Profi, Schritt für Schritt; in zugeklappten Abschnitten zeigen farbige Marken, welche Kästen drin sind) · Erarbeitung (Pflichtaufgaben nach Zeitbudget, Partnerarbeit, Tipps, Prüfen, bei Umfang „ausführlich“ zusätzlich „Mehr üben“) · Präsentation und Auswertung (Fehler der Stunde) · Sicherung · Reflexion mit Exit-Ticket.

**Regler** (gespeichert in `S.p`):
- **Niveau** `n`: 1 Basis · 2 Standard · 3 Experte.
- **Sprache** `s`: 1 vereinfacht · 2 standard. (Daten kennen drei Fassungen e/s/f; `f` = fachlich ist nicht mehr wählbar.) Reihenfolge im Kopf: vereinfacht | standard.
- **Umfang** `u`: 1 kompakt · 2 normal · 3 ausführlich. Gemessen am 08.12. (Niveau Standard, 90 Min.):
  - *kompakt:* Pflichtpfad füllt 75 % statt 85 % der Aufgabenzeit (Ø 3,5 statt 4,3 Aufgaben, 25 statt 30 Min.; auf 31 von 41 Blättern weniger Pflicht). 24 Aufgaben rutschen in „Zum Aufwärmen“/„Bonus“, 17 Aufgaben auf 12 Blättern (`core: false`) entfallen ganz, bei 27 Aufgaben fallen Teilaufgaben weg. In der Information bleiben Merke-, Achtung-Kästen, Abbildungen und Bilder sichtbar; der Rest (gut ein Viertel des Textes) liegt in „Ganzen Abschnitt lesen“. Weil vieles ohnehin eingeklappt ist, wirkt die Änderung beim Klicken klein.
  - *ausführlich:* nur zusätzlich der Block „Mehr üben“ (2–3 selbstprüfende Übungen, oft „Code erklären“, 🔀 neue Zahlen). Information und Pflicht wie „normal“.
- **Dauer** `d`: 45 | 90 Minuten (Reihenfolge im Kopf: 45 | 90).
- **Pflichtpfad (`taskPlan`, letzte Fassung in app.js):** Budget = (45 Min.: 17 Minuten, 90 Min.: Aufgabenzeit der Lerneinheit) × (kompakt 0,75, sonst 0,85). Die Präsentationsaufgabe ist immer Pflicht; in den neuen Lerneinheiten ist sie je Niveau eigens festgelegt (`praes: {1: "A4", 2: "A6", 3: "A6"}`), damit Basis nicht überfordert wird. Basis-Aufgaben erscheinen auf Standard/Experte als „Zum Aufwärmen“, darüber als Bonus.

**Aufgaben in den neu gebauten Lerneinheiten (ab Reihe 2, Stand 16.12.):**
- **Aufgabentypen:** Zuordnen, Puzzle mit Ablenkern (Code-Zeilen in die richtige Reihenfolge ziehen), Schachteln (Bausteine in Rahmen wie Klasse, Methode, wenn/sonst, Schleife ziehen), Lücken per Ziehen, Sortieren in Gruppen, Markieren im Code, Ablaufverfolgung (Tabelle), Ausgabe vorhersagen, Fehler finden, Multiple Choice mit Begründung, Code schreiben mit Prüfmustern, Freitext. Gestuft: Puzzle → Lücken → freier Code. Ziehen funktioniert mit der Maus, der Stand bleibt nach dem Neuladen erhalten.
- **Fehlerspezifisches Feedback:** Für typische Fehler gibt es eigene Rückmeldungen (z. B. festen Wert statt Eingabevariable, `=` statt `==`, Grenze 2 kg mit `<` statt `<=`). Prüfmeldung bei Fehlern: „BUILD FAILED – noch nicht ganz.“
- **Punkte (`PT` in app.js):** voll 10, Mindest 5 je automatisch geprüfter Aufgabe, Lösung angesehen 3, Freitext 3 (nur fürs Bearbeiten), Blitzcheck 10, Bonus höchstens 5. Jede Aufgabe zählt einmal (Zurücksetzen bringt nichts), Tipps kosten nichts. Angezeigt werden die Prozent der möglichen Punkte im gewählten Niveau; Punkte über dem Pflichtumfang erscheinen als „+ x extra“. Alles mit Lösung ≈ 40 %, ohne Lösung ≈ 95–100 %. Je Lerneinheit Neustart bei 0. Die Anzeige („Ihr Stand“) lässt sich ausblenden.
- **Belohnung:** `COURSE.belohnung` in `course.js` (Schwelle 90 %, Marken 50/75 %, Namen „Auftrag erledigt / Gute Arbeit / Belohnung“). Ab der Schwelle zeigt die Lerneinheit „Belohnung erreicht“ mit einem **Prüfcode** (an Lerneinheit, Name, Prozent und Niveau gebunden); auf Experte zusätzlich ein Experten-Abzeichen. Die Lehrkraft rechnet den Code in der Lehrerversion unter Einstellungen → „Prüfcode einer Belohnung nachrechnen“ nach und gibt ein selbst erstelltes Rubbellos. Keine Notenwirkung. Punkte und Prüfcode stehen auch im Exit-Ticket.

## 5. Technik

**Ordner** `/home/claude/plattform`:
- `src/` – Website-Quelle: `index.html`, `js/app.js` (eine IIFE, ca. 4.800 Zeilen), `js/klausur.js`, `js/sql.js`, `js/scorm.js`, `css/app.css`, `data/` (Inhalte), `img/`, `downloads/` (nur noch Bildaufträge; Word-Blätter entfallen).
- `tools/pages_sync.py` – legt nach dem Bauen `dist/github` in die oberste Ebene des Repos. **Pflicht vor jedem Merge in `main`**, denn GitHub Pages zeigt `main` / (root): Ohne `index.html` ganz oben ist der Pages-Link der Lehrkraft tot (so passiert am 17.12. nach dem Merge von PR 1, mit PR 2 behoben).
- `build.py` – baut `dist/github` (Lehrerversion, auch als `dist/ByteBach-GitHub.zip`) und mit `--moodle` die SCORM-Pakete `dist/moodle/WI-<Blatt>.zip`. `--ohne-zentrale` lässt das Lehrkraft-Zentralpaket weg. `--blaetter` baut nur bestimmte Blätter. `--ohne-loesungen` nimmt „Lösung zeigen“ aus den Schülerpaketen (Standard: Lösungen nach dem letzten Tipp sichtbar, wie gewünscht). Achtung: `build.py` löscht `dist/` vollständig.
- `tools/` – Generatoren und Hilfen (siehe unten), `tools/werkstatt/`, `tools/vereinfacht/`, `tools/reihen/`. `tools/paketdaten.js` kürzt beim Bauen die Daten je Schülerpaket auf die eigene Lerneinheit (Pakete ≈ 0,4–0,7 MB, alle 41 zusammen ≈ 25 MB; Kurssicherung komplett ≈ 32 MB, Stand 17.12.). `tools/lib_sheet.js` enthält die Bausteine für Lerneinheiten, seit 16.12. auch `dd`, `puzzle`, `dgaps`, `zuordnen`, `gruppen`, `schachteln` (Rahmen klasse/methode/datei/wenn/sonst/schleife), `markieren` (⟪…⟫) und `codeFb` (Code-Aufgabe mit Prüfmustern und Fehler-Rückmeldungen).
- `kursstand.json` – was gerade in den Moodle-Kursen liegt (je Paket Prüfsummen, Paketkennung, Aufgaben-IDs; Vergleichsbasis für Updates). `kursstand-offen.json` – geliefertes, aber noch nicht als hochgeladen bestätigtes Update.
- `pruefung/` – Prüfwerkzeuge (siehe Abschnitt 8), `tests/` – ältere Tests.
- `quellen/` – Original-Word-Materialien, Klausurvorlage, Schullogo.

**Daten (window-Globale):** `COURSE` (course.js), `PLAN` (plan.js), `DIDAKTIK` (didaktik.js: Lernsituationen, Code des Tages, Fehler der Stunde, Kernsätze, Problem-Werkstatt `pw`, `tls`), `CONTENT[<Blatt>]` (Blatt-Inhalte), `LEHRKRAFT[<Blatt>]` (.lk.js), `ERGAENZUNG`, `VX` (vereinfachte Sprache, `data/sprache/vx.js`), `FIGS`, `KUEBEN` (Mehr üben, ueben.js), Klausurpool.
- **VX-Pfade** überschreiben Texte der Sprachfassung „vereinfacht“; Präfix `erg.` bezieht sich auf `ERGAENZUNG[id]` (nicht bei `eigen`-Lerneinheiten, also allen ab Reihe 2 neu gebauten; `SPRACHE` gilt für sie ebenfalls nicht).

**Erzeugungskette** (am 16.12. geprüft: erzeugt `src/data` exakt neu):
1. `node tools/make_r1.js` – Reihe 1
2. `node tools/make_reihen.js [r2 r3 …]` – Reihen aus `tools/reihen/*.js`, sammelt `tools/didaktik_gen.js`
3. `node tools/make_abnahme.js` – Abnahmen A1, A5–A7 (A2–A4 kommen aus `tools/reihen/*.js`, Liste `SKIP`)
4. `node tools/merge_didaktik.js` – `src/data/didaktik.js` aus didaktik_neu + didaktik_r1 + didaktik_gen + `tools/werkstatt/`
5. `node tools/make_vx.js` – `src/data/sprache/vx.js` aus `tools/vereinfacht/*.js` (prüft Pfade)
6. `node tools/make_jlbasis.js` – Projektstände für das Java-Labor
7. `node tools/make_karten.js` – Karteikarten aus den Begriffen aller Lerneinheiten
8. `python3 build.py --moodle --ohne-zentrale`
- Kurz: `node tools/make_r1.js && node tools/make_reihen.js && node tools/make_abnahme.js && node tools/merge_didaktik.js && node tools/make_vx.js && node tools/make_jlbasis.js && node tools/make_karten.js`
- **Reihen 4 bis 7** liegen als Ordner `tools/reihen/rN/` (daten.js, eNN.js, aN.js, didaktik.js) mit einer kleinen Lade-Datei `tools/reihen/rN.js`. Die alten Lade-Dateien sind eingeklappt als `rN_alt.js.txt` (werden nicht geladen). Die Abnahmen A2 bis A7 kommen aus `tools/reihen`, `make_abnahme.js` baut nur noch A1 (Liste `SKIP`). Für neu gebaute Lerneinheiten die alte Datei in `tools/vereinfacht/` löschen, sonst meldet `make_vx.js` veraltete Pfade. Neue Blätter landen in `src/data/`, das hat Vorrang vor `src/data/auto/`.
- `make_word.js` wird nicht mehr gebraucht (Word-Blätter entfallen).
- **Neu gebaute Lerneinheiten (ab Reihe 2):** Die Reihen-Datei `tools/reihen/rN.js` enthält beide Sprachfassungen selbst (`L(vereinfacht, standard)`), deshalb gibt es für sie keine Datei in `tools/vereinfacht/` und keine Einträge in `src/data/sprache/` mehr (diese gelten nur für Lerneinheiten ohne `eigen`). In der Didaktik markiert `neu: true` eine frische Lerneinheit: `merge_didaktik.js` nimmt dann nur die Angaben aus der Reihen-Datei und die Problem-Werkstatt (`pw`) aus `tools/werkstatt/rN.js`, keine alten Felder aus didaktik_neu. Die Werkstatt-Dateien für R2 und R3 enthalten deshalb nur `pw`.
- **Regel:** Texte immer in der Generatorquelle ändern (und in `src/data`, oder Generator neu laufen lassen). Sonst überschreibt ein späterer Lauf die Korrektur. Übernommene Blätter in `src/data/auto/` sind selbst Quelle.

**Neue Bausteine und Aufgabentypen (16./17.12.):**
- `lib_sheet.js`: `zuordnen`, `gruppen`, `puzzle` (mit `extra: { sql: true }` als SQL-Puzzle mit „Abfrage ausführen“, `base: ""` = leere Datenbank), `er` (ER-Modell verbinden: `fest` = Beziehungen vorgegeben, nur Kardinalitäten wählen; `verbs`, `nein`, `auch`, `h`), `nf` (Tabellen aufteilen: `names` fest oder freie Namen mit `tabs` = Startzahl und `max`; Rückmeldung `why` je Attribut). **Nie** ein Feld `n` an Aufgaben-Items hängen (kollidiert mit dem Niveau-Filter).
- SQL-Aufgaben `{ type: "sql", solution, fb }`: Prüfung vergleicht Spalten und Zeilen (geordnet nur, wenn die Lösung ORDER BY hat), DML/DDL über den Tabellenzustand; frühere Nicht-SELECT-Lösungen derselben Aufgabe laufen vorher. `fb: [[Muster, Hinweis], …]` gibt bei falschem Ergebnis einen Hinweis zu typischen Fehlern (seit 17.12.).
- **Datenbanken je Reihe:** `window.SQL_DBS["12.2-R6"]` (Schulungsdatenbank) und `["12.2-R7"]` (Servicedatenbank) in `src/data/sql_start.js`; ohne Eintrag gilt `SQL_START` (wheresoft). `startScript(id)` wählt automatisch. 12.2-E07 startet leer.
- **SQL-Labor:** wählt die Datenbank der zuletzt geöffneten Reihe (Auswahlliste `#labdb`), eigene Beispiele je Datenbank (`LAB_BSPS`) und Relationenmodell (`LAB_DBINFO[…].rel`), getrennter Verlauf je Datenbank. Seit 17.12. auch in den Moodle-Paketen der 12.2-Lerneinheiten über 🗄️ SQL-Labor oben erreichbar (nur mit der Datenbank dieser Reihe, Rückweg über 📄 Zur Lerneinheit).
- **Java-Labor (Stufe 2):** `src/js/java.js` (Übersetzer und schrittweise Ausführung im Umfang 12.1), `src/js/javalab.js` (Editor, Terminal, Debugger mit Variablen und Objekten, Objekt-Werkbank wie BlueJ), Java-Blöcke mit Umschalter Blöcke ↔ Code. 12.2-Pakete enthalten das Java-Labor nicht.
- **Karteikarten** (Leitner, fünf Fächer) in der Sicherung jeder Lerneinheit; **Lehrkraft:** „Problematisierung zurücksetzen“ in jeder Problem-Werkstatt.

**Code-Konventionen in app.js:** Spätere Versionen überschreiben frühere Funktionen (bei Funktionsdeklarationen gilt die letzte, sonst `name = function…`). Aktive Regler-Leiste: `controls()` ab „v7“. Schülerversion erkennbar an `soloMode()` (`CFG.mode === "scorm" && CFG.sheet`). Aufgaben-IDs im DOM über `taskDomId()` (E/R bekommen „-auf“). Speicher-Schlüssel: `wi-plattform-v1` (Lehrerversion), `bytebach-moodle:<Blatt>:<Schüler-ID>` (lokale Kopie in Moodle), `bytebach-tour-gesehen`.

## 6. Fassungen und Auslieferung

**a) Lehrerversion online (Artefakt):** Titel „ByteBach – Wirtschaftsinformatik“, Slug `45ca3663-bfee-4abd-a840-6b5d560290aa`, Link https://claude.ai/artifact/9cqo8hoazDUiirHsYL3uE9, live seit 09.12.: Version `1796841121-52d9` (steht auch in `tools/.pub_version`). Veröffentlichen: bauen → `python3 tools/pubdiff.py` listet geänderte Dateien → `publish_files` mit `slug` und `base_version` = Inhalt von `.pub_version` → neue Version in `.pub_version` schreiben → `python3 tools/pubdiff.py save`.

**b) Lehrerversion offline:** `ByteBach-GitHub.zip` entpacken, `index.html` öffnen. Läuft ohne Sondereinstellungen in Edge/Chrome, auch das SQL-Labor. Neue Fassung = neue Zip entpacken. Einträge und Plan liegen im Browser (bei Chromium für alle lokalen Dateien gemeinsam), bleiben also erhalten; vorher „Lernstand sichern“ (Einstellungen) als Rückversicherung.

**c) Word-Blätter:** seit 16.12. entfallen (Wunsch der Lehrkraft). Ältere Word-Zips in den Projektdateien sind veraltet.

**d) Schülerversion in Moodle:**
- Ein **SCORM-1.2-Lernpaket je Lerneinheit** (`WI-<Lerneinheit>.zip`, je ≈ 0,4–0,6 MB). Paketkennung fest `ITEM-WI-<Lerneinheit>` – nur deshalb bleiben beim Austausch der Paketdatei alle Schülerdaten erhalten. **Achtung 16.12.:** Mit dem Wechsel von M zu E haben sich alle Paketkennungen geändert (`ITEM-WI-12.1-M07` → `ITEM-WI-12.1-E07`). Ein Update per Paketaustausch übernimmt deshalb keine alten Schülerdaten; die Kurse werden mit der neuen Kurssicherung neu aufgebaut (die Lehrkraft hat das am 16.12. freigegeben: Die Schüler starten mit Reihe 2 frisch). `kursstand.json` passt danach nicht mehr und wird nach dem Einspielen mit `--stand-setzen` neu gesetzt.
- Moodle-Einstellungen (in `tools/make_mbz.py`): neues Fenster (popup=1) mit „Betreten“-Knopf (skipview=0), hidebrowse=1, hidetoc=3, nav=0, Abschluss bei „completed“ (completionstatusrequired=4, completion=2), Bewertung verborgen, es wird keine Punktzahl gesendet. Alle Aktivitäten werden verborgen angelegt; die Lehrkraft schaltet sichtbar.
- **Speichern:** `scorm.js` komprimiert den Lernstand (eigenes LZW, „Z1:“) in `cmi.suspend_data` (Grenze 4096 Zeichen); Überlauf in 250-Zeichen-Stücken in `cmi.objectives.N.id` (bis 60). Zusätzlich lokale Kopie; die neuere gewinnt. Exit-Ticket → Interaktionen (Problem_Antwort, Mitnehmen, Unklar, Reflexion, Blitzcheck) + Status „completed“; danach Ansichtsmodus, Speichern geht weiter.
- **Nur in der Schülerversion:** Reihenleiste mit allen Blättern der Reihe (Klick sagt, in welchem Moodle-Abschnitt ein Blatt liegt), 🗺️ Überblick über alle Reihen, Anleitung (11 Schritte inkl. „Ihre Punkte“, startet einmal pro Rechner, danach über ❓ Anleitung), Punkteanzeige „Ihr Stand“ mit Belohnung und Prüfcode, Fenster „wheresoft GmbH“. Links auf andere Blätter zeigen einen Hinweis statt ins Leere zu führen. Kein Klassen-Umschalter, kein Drucken/QR, Exit-Ticket ohne „Kurs“.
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
- `pw_all.py` – Problem-Werkstatt (bekannter Fehlalarm: 12.2-E05 „Brücke fehlt im Plenum“).
- `crawl_lehrer.py` – alle Seiten: JS-Fehler, verdächtige Texte, Links, Bilder, doppelte IDs.
- `crawl_klick2.py <URL> lehrer <ausgabe.json>` – klickt jeden Knopf auf allen Seiten (6 Arbeiter, ca. 15 Min.). „nicht klickbar“ bei Kopfzeilen-Knöpfen ist ein Fehlalarm.
- `linkcheck.py` – alle internen Sprungziele und Downloads.
- `stud_all.py` – alle 41 Schülerpakete mit nachgebildeter SCORM-Schnittstelle: Anleitung, Links, Speichern auf anderem PC, Exit-Ticket, alle Knöpfe.
- `domtext.py` – gerenderter Text aller Blätter für alle Niveaus/Sprachen (für Sprachprüfungen).
- `rechtschreibung/` – `extract.py` (alle Zeichenketten), `words.py` (Wortliste zum Durchsehen), `patterns.py` (du-Form, doppelte Wörter, Zeichensetzung, alte Rechtschreibung u. a.).
- `aufgaben/shots_r5.py`, `shots_sql.py`, `shots_lab.py` (17.12.) – Bildschirmfotos aus entpackten Paketen (`/tmp/pk/<Lerneinheit>/`): eine Stelle richtig/falsch gelöst, eine bestimmte (falsche) SQL-Eingabe mit Rückmeldung, das SQL-Labor im Paket.
- `aufgaben/run_solve.py <Ordner mit entpackten Paketen> <IDs> right|wrong|solution` (16.12., seit 17.12. auch für SQL-Aufgaben) – löst alle Aufgaben einer Lerneinheit automatisch (`solve.js`): `right` muss überall grün sein, `wrong` zeigt die fehlerspezifischen Rückmeldungen, `solution` zeigt den niedrigen Punktestand bei „Lösung zeigen“. Bekannter Fehlalarm in `stud_all.py`: Klicks auf „Überblick“ und auf die Einstellungs-Schalter melden „nicht klickbar“, funktionieren aber.
- `umfang_all.py`, `kurstest.py` (Klassen-Umschalter), `resettest.py`, `etask.py`, `ghlocal.py` (Offline-Zip ohne Sonderrechte), `tourtest.py`, `wcheck.sh` (Word → PDF → Kontaktbögen).
- `moodle/` – lokales Test-Moodle 4.5: `minstall.sh 45` (PHP 8.3, PostgreSQL 16, Datenbank moodle45, Benutzer moodle/moodle; Moodle-Quelle Branch MOODLE_405_STABLE nach `/tmp/moodlesrc/m405`), Start: `pg_ctlcluster 16 main start` und `PHP_CLI_SERVER_WORKERS=6 php -S localhost:8045` im Moodle-Ordner, `config.php` mit `cookiesecure=0`. Konten admin/Admin123!, schueler1 und lehrer1 (Test123!). `mrestore.php <mbz> new|adding|deleting [kurs]`, `msetup.php <kurs> <cmids>` (einschreiben, sichtbar schalten), `mflow.py <cmid> schueler1 1` (Ablauf im Popup: Anleitung, Speichern, Überlauf, anderer PC, Exit-Ticket, Ansichtsmodus), `mupdate.py`/`mupdate2.py` (Paketdatei austauschen über die Oberfläche, auch mit anderem Dateinamen), `muirestore.py`, `parse_manifest.php`.

## 9. Entscheidungsprotokoll (Auswahl, chronologisch)

- **Nov. 2026:** Plattform aus den Word-Materialien gebaut (Lehrerversion, SQL-Labor, Reihenplan, Klausurgenerator, Sprachfassungen, Word-Ausgabe).
- **06.12.:** Umbau nach `UMBAU_PLAN.md` (neue Reihen, vollständige Handlung, Abnahmen, Code des Tages, Mehr üben, Java-Rechtschreibprüfung). Später geändert: Lösungen bleiben in der Schülerversion; Sprache nur noch vereinfacht/standard wählbar.
- **Anfang Dez.:** Problem-Werkstatt und vereinfachte Sprache für alle Blätter, Reihe für Reihe; Word-Blätter mit Werkstatt auf Papier; farbige Marken für Kästen in zugeklappten Abschnitten (die Lehrkraft fand Merke/Achtung nicht mehr).
- **08.12.:** Schülerversion für Moodle als Lernpakete in einer Kurssicherung; Moodle-Probe mit Reihe 1 lief bei der Lehrkraft. Überblick über alle Reihen und Anleitung nur für Schüler; Lehrerversion ohne Anleitung.
- **09.12.:** Update-Weg für laufende Kurse (Paketdatei austauschen) erprobt und `make_update.py` gebaut. Zwei Moodle-Kurse für zwei Klassen. Drucken/QR aus der Schülerversion, Word-Download bleibt. Regler einheitlich (links weniger). Gesamttest beider Fassungen; behoben: Reflexion-Abschnitt verschwand nach „Lösung zeigen“ (doppelte IDs), „Zurücksetzen“ löschte auch den Reihenplan und erzeugte einen Fehler, tote Links in der Schülerversion, wheresoft-Knopf ohne Ziel, Exit-Ticket mit festem „Kurs: WG12a“, Hinweistext zu „ausführlich“, „Fall-Durchfall“, Java-Wörter am Satzanfang als Code, ein Satz der vereinfachten Fassung.
- **15.12.:** Korrekturen auch in die Generatorquellen übertragen; Projektgedächtnis, Prüfwerkzeuge und Quellcode-Paket für den Umzug in ein Projekt.
- **16.12.:** Umzug in das Claude-Projekt „ByteBach“ mit GitHub-Repo. Umbau-Wünsche gesammelt (`UMBAU-WUENSCHE-2026-12-16.md`), Bericht mit Stufenplan. Entscheidungen: neue Szenarien je Reihe (ab Reihe 2), Reihe 1 bleibt Rechnung; „Lerneinheit“ und Kürzel E auch intern; Word-Blätter raus; Punkte und Belohnung einbauen; Go für Stufe 1 am Abend.
- **16./17.12. nachts – Stufen 2 und 3 umgesetzt:** Java-Labor (Ausführen, Schritt für Schritt, Werkbank, Java-Blöcke); Reihe 4 „Die Lagerverwaltung“; Z1/Z2 mit drei Tipps; neue Datenbank-Aufgabentypen (ER-Modell verbinden, Tabellen aufteilen, SQL-Puzzle); Karteikarten; Lehrkraft-Knopf „Problematisierung zurücksetzen“ (Wunsch 16.12.); Reihen 5, 6 und 7 mit neuen Szenarien (Fuhrpark, Schulungsdatenbank, Service-Monatsbericht) und eigener Datenbank je Reihe; SQL-Labor in den Moodle-Paketen. Lieferwunsch der Lehrkraft (17.12.): GitHub = nur Lehrerversion (Quelle); Schülerpakete und Kurssicherung nie ins Repo (`dist/` ist ausgeschlossen), sondern in die Projektdateien.
- **16.12. abends – Stufe 1 umgesetzt:** E statt M überall, Word raus, Pakete gekürzt (`paketdaten.js`); Reihe 2 „Das Bonusprogramm“ und Reihe 3 „Der Versandkostenrechner“ komplett neu (Lernsituation, Lerneinheiten, Abnahmen, Problem-Werkstatt, Mehr üben, Plan-Texte); neue Aufgabentypen mit Ziehen, Markieren und fehlerspezifischem Feedback; drei Tipps je Aufgabe nach Niveau; Punkte, Belohnungsschwelle, Prüfcode, Experten-Abzeichen; Anknüpfen eingeklappt, „Ihr Stand“ ausblendbar, breiteres Layout; Anleitung um „Ihre Punkte“ ergänzt.
- **17.12. morgens:** PR 1 auf Wunsch der Lehrkraft in `main` zusammengeführt. Danach war der GitHub-Pages-Link tot, weil die Quelle die gebaute Fassung in der obersten Ebene ersetzt hatte. Behoben mit PR 2: gebaute Lehrerversion wieder ganz oben, Quelle daneben, neues Werkzeug `tools/pages_sync.py`.
- **17.12. vormittags – Java-Blöcke nach Rückmeldung der Lehrkraft:** Kurzkommentare in den Blöcken, Fehlerhinweis über dem gezogenen Block (vorher auf Bildschirmen ab 1650 px Breite verdeckt, weil der Zoom den gezogenen Block verschob), Blöcke kompakter, Bausteine kleben beim Scrollen, Mitscrollen beim Ziehen. 12.1-E13 A3 (nur noch `Artikel`, `Lieferant` vorgegeben) und 12.1-E15 A3 (nur noch `Lager`, `LagerTest` vorgegeben). Die Knopf-Änderung „Problematisierung zurücksetzen immer zeigen“ hat die Lehrkraft vorerst abgelehnt (zurückgenommen, Commit b913de4 bei Bedarf wieder holen).

## 10. Offene Punkte – hier geht es weiter

**Umbau nach Stufenplan (Bericht vom 16.12., Go am 16.12.):**
- **Stufen 1 bis 3 (erledigt 16./17.12., alles in Pull Request 1, am 17.12. in `main` zusammengeführt):** siehe Abschnitt 9. Rückmeldung der Lehrkraft zu den neuen Reihen, zu den Bildschirmfotos und zur Wirkung der Punkte steht aus. Lieferung vom 17.12. liegt in `stand-2026-12-17/`.
- **Bekannte Lücken im automatischen Lösungstest:** `solve.js` kann Lücken- (`gaps`) und Parsons-Aufgaben nicht ausfüllen; deshalb erreichen einige Lerneinheiten aus 12.1 im Test nicht die volle Punktzahl. Das ist kein Fehler der Lerneinheiten (keine JS-Fehler, alle anderen Aufgaben grün).
- **Reihe 1** behält Szenario und alten Aufgabenstil (Tipps als `hints`, kein Ziehen). Die Schüler sind damit fertig; bei Bedarf später nachziehen.
- **Klausurpool** und Klausurgenerator (nur Lehrerversion) nutzen für 12.1 noch Aufgaben mit dem alten Rechnungs-Szenario; vor der nächsten Klausur prüfen.
- **Moodle-Kurse neu aufbauen:** Wegen der neuen Paketkennungen (E statt M) die neue Kurssicherung vom 17.12. in beide Kurse einspielen (WG12a: „Inhalte löschen und wiederherstellen“, Rollen/Einschreibungen und Gruppen beibehalten = Ja; WG12b: in den leeren Kurs). Danach `python3 tools/make_update.py --stand-setzen`. Ob die Lehrkraft die Fassung vom 16.12. schon eingespielt hat, ist nicht bestätigt.

**Erfahrung mit Reihe 1 (Gespräch vom 14./15.12.2026), Grundlage des Umbaus:**
- Kein Schüler schaffte in 12.1-E05 die Endlösung (A6, Testprogramm mit Eingabe), auch nicht auf Basis mit vereinfachter Sprache. Die Infoteile verstanden sie einzeln, scheiterten aber am Zusammensetzen: `import` vergessen, Scanner an falscher Stelle, Eingabevariable nicht als Argument im Konstruktor. Daraus folgen Schachteln, Puzzle mit Ablenkern, gestufter Code und die Tipp-Leiter.
- Die Präsentationsaufgabe landet immer im Pflichtpfad; in den neuen Lerneinheiten ist sie deshalb je Niveau eigens festgelegt.

**Sonstiges:**
- Kursstand nach Rückmeldung der Lehrkraft aktualisieren (Abschnitt 7).
- Test-Moodle: Im Projekt ist es vermutlich wieder aufbaubar (PHP 8.3, PostgreSQL 16, GitHub erreichbar); bisher nicht versucht.
- `LIESMICH.md` ist die Kurzbeschreibung für die GitHub-Fassung; `UMBAU_PLAN.md` ist historisch.
- In den Projektdateien liegen ältere Dateien (z. B. `ByteBach-Quellcode-Wordblaetter-2026-12-15.zip`); maßgeblich ist der neueste Unterordner `stand-<Datum>/`.

## 11. Nachtrag (15.12.): Details aus dem Chat

- **Wiederherstellen vs. Update:** „Nie per Wiederherstellen aktualisieren“ gilt nur für Kurse, in denen schon Schüler gearbeitet haben. Ein neuer Kurs (WG12b) oder ein Kurs ohne Schülerdaten bekommt die Komplett-Datei per Wiederherstellen; danach `--stand-setzen`. Updates gehören immer in **beide** Kurse.
- **Wiederherstellen in einen Kurs mit Inhalt:** Moodle führt Abschnitte über die Abschnittsnummer zusammen; vorhandene, nicht leere Abschnittsnamen bleiben stehen. Beim Ziel „Löschen und wiederherstellen“ stehen „Rollen und Einschreibungen beibehalten“ und „Gruppen beibehalten“ standardmäßig auf Nein (Schüler würden ausgetragen). Die Lehrkraft-Oberfläche schlägt als Ziel „Gesicherten Kurs … hinzufügen“ vor.
- **Warum keine Bewertung:** Die Sichtbarkeit der Bewertung folgt in Moodle der Sichtbarkeit der Aktivität; deshalb sendet ByteBach keine Punktzahl. `cmi.comments` hängt nur an und ist unbrauchbar; Interaktionen sind nur schreibbar, aber im Bericht „Interaktionen“ sichtbar (dort stehen die Exit-Tickets). Nach „completed“ öffnet Moodle im Ansichtsmodus, speichert aber weiter.
- **Anzeige-Varianten:** Standard ist das eigene Fenster mit „Betreten“-Knopf (der Klick verhindert Popup-Blocker). `tools/make_mbz.py --im-fenster` bettet stattdessen ein, `--sichtbar` legt Aktivitäten sichtbar an.
- **Getestete Moodle-Version:** nur Moodle 4.5 lokal (4.1 ließ sich mit PHP 8.3 nicht installieren). Die LOGINEO-Version ist unbekannt; die Probe mit Reihe 1 lief dort.
- **Arbeitsumgebung:** Für die Shell ist auf diesem Konto der Netzzugang aus (keine Installationen per pip/npm/git). Das lokale Test-Moodle (PHP, PostgreSQL, Moodle-Quelle) existierte nur in der Arbeitsumgebung des alten Chats. In einem neuen Chat ist es ohne Netzfreigabe nicht wieder aufzubauen; dann Moodle-Verhalten mit `pruefung/stud_all.py` (nachgebildete SCORM-Schnittstelle) prüfen und echte Moodle-Schritte von der Lehrkraft testen lassen.
- **Große Bildschirme:** Ab 1650 px Breite vergrößert `html { zoom }` die Seite (`--zf` 1,1 bis 1,55). `getBoundingClientRect` liefert dann Gerätepixel; feste Positionen (z. B. Anleitung) müssen durch den Zoom geteilt werden.
- **Änderungswünsche:** Im Lehrkraft-Modus trägt jede Stelle eine ID (z. B. `12.1-E05-A6`, `12.1-E05-I1`). Die Lehrkraft kann Änderungen so genau benennen.
- **Bilder:** Alle Bildaufträge aus `Bildprompts_neue_Blaetter.md` sind eingebaut (`src/img/IMG-…webp`); es gibt keine offenen Bildplatzhalter.
- **Drag and Drop:** Seit 16.12. in den neuen Lerneinheiten eingebaut (Zuordnen, Puzzle, Schachteln, Lücken, Gruppen), auch in den Moodle-Paketen. Eine Klick-Variante für Tablets ist nicht nötig.
- **Ton und Rolle:** Die Lehrkraft schätzt ehrliche, sachliche Rückmeldung (auch Kritik am eigenen Anspruch) in freundlichem, respektvollem Ton.

