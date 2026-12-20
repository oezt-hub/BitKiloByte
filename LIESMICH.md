# ByteBach – Wirtschaftsinformatik am Berufskolleg Bachstraße

Interaktives Lernportal für den Grundkurs Wirtschaftsinformatik (Berufliches Gymnasium Wirtschaft und Verwaltung, Jahrgang 12, Schuljahr 2026/27): 12.1 Java (direkt im Browser, BlueJ nur noch in der BlueJ-Ecke), 12.2 Datenbankentwurf und SQL. Durchgängiger Kontext: Die Lernenden sind Auszubildende bei der wheresoft GmbH (Beispielfirma). Anrede: Sie.

Gedacht für den Unterricht: Die Lehrkraft zeigt das Portal am Beamer (diese Fassung ist die Lehrerversion). Die Lernenden arbeiten mit der Schülerversion: je Lerneinheit ein Lernpaket in Moodle (LOGINEO NRW), dazu BlueJ bzw. das SQL-Labor im Browser. Die Schülerpakete liegen nicht in diesem Repository.

## Aufbau des Kurses

| Halbjahr | Reihe (Szenario in der wheresoft GmbH) | Lerneinheiten | Abnahme |
|---|---|---|---|
| 12.1 | R1 Rechnungen als Objekte | E01–E05 | A1 |
| 12.1 | R2 Das Bonusprogramm (Frau Roth, Marketing) | E07–E09 | A2 |
| 12.1 | R3 Der Versandkostenrechner (Herr Nowak, Versand: if, else if, switch-case, while, do-while, for) | E10–E12b | A3 |
| 12.1 | R4 Die Lagerverwaltung (Herr Lindner, Lager: Assoziation, Arrays, ArrayList, Suche) | E13, E21, E15, E16 (E14 Reserve) | A4 |
| 12.1 | Z1 Wenn Zeit bleibt: Vererbung | E17–E18 | – |
| 12.1 | Z2 Wenn Zeit bleibt: Eingabefehler und Fenster (Frau Demir: try/catch, Dialogfenster, Fenster mit Schaltflächen) | E19, E20, E22 | – |
| 12.2 | R5 Die Fuhrpark-Datenbank (Herr Schröder: Redundanz, ER-Modell, Relationenmodell, 3. NF) | E01–E05 | A5 |
| 12.2 | R6 Die Schulungsdatenbank (Frau Demir: CREATE, INSERT/UPDATE/DELETE, SELECT, ORDER BY, LIKE) | E07–E10 | A6 |
| 12.2 | R7 Der Service-Monatsbericht (Herr Kaya: Aggregatfunktionen, GROUP BY/HAVING, INNER/LEFT JOIN) | E11–E14 | A7 |

Jede Reihe hat ein eigenes Szenario und setzt keine Dateien oder Ergebnisse der Vorreihe voraus; die Datenbank-Reihen bringen ihre Datenbank als Datenblatt mit.

Jede Reihe ist eine vollständige Handlung: Die erste Doppelstunde informiert und plant, die mittleren entscheiden und führen aus, die **Abnahme** (letzte Doppelstunde) kontrolliert und bewertet: Der Auftraggeber prüft das Produkt mit der Checkliste, die Lernenden übergeben es mit Erklärungen, beantworten Rückfragen und bessern nach.

## Was das Portal kann

- **Fixierte Kopfzeile** mit wheresoft GmbH, Kurswahl **WG12a / WG12b**, Reglern und **Fortschrittsleiste der Reihe**.
- **Stundenaufbau in jedem Blatt:** Einstieg (Situation → Problem → Lösungsidee → „So gehen wir heute vor“) · Anknüpfen (**Code des Tages**: ein früheres Thema erklären; Vorwissen; Selbsteinschätzung) · Information · Erarbeitung (Partnerarbeit mit Rollen Schreiber/in und Prüfer/in, Pflichtaufgaben nach Zeitbudget, am Ende Bonusaufgaben mit „Mehr üben“ und Fehler der Stunde) · Präsentation & Auswertung (Vorbereitung als Checkliste, Feedback-Karte, Lösungsvergleich mit der Musterlösung) · Sicherung (zurück zum Problem) · Reflexion · Karteikarten zum Üben. Jede Phase hat ihre Farbe; die Navigation links zeigt die Phasen mit Fortschrittsbalken.
- **Regler** (überall links einfacher oder weniger, rechts mehr): Niveau (Basis, Standard, Experte), Sprache (vereinfacht, standard), Umfang (kompakt, normal), Dauer (45 oder 90 Minuten). „Mehr üben“ (kurze selbstprüfende Übungen und „Code erklären“, mit 🔀 neuen Zahlen) steht bei den Bonusaufgaben.
- **Tipps und Lösungen:** Lernende sehen gestufte Tipps, Rückmeldungen „richtig/falsch“ und nach dem letzten Tipp „Lösung zeigen“; der Lehrkraft-Modus zeigt zusätzlich Hinweise für die Lehrkraft.
- **Java-Rechtschreibprüfung** in Codefeldern (Groß-/Kleinschreibung, println, fehlendes Semikolon, Klammern, Komma in Zahlen, = statt ==, fehlendes new oder import) und **Übersetzer für BlueJ-Fehlermeldungen**.
- **🧭 Reihenplan je Kurs ohne Datum:** Reihenfolge der Doppelstunden mit ▲▼, ein **freies Feld** je Doppelstunde (z. B. Termin oder Notiz, darf leer bleiben), Puffer einfügen, **„📍 Hier sind wir“ per Klick** (im Plan oder oben auf jedem Blatt), Plan sichern und laden.
- **📄 Klausurgenerator (Lehrkraft-Modus):** Blätter ankreuzen → Klausur über 135 Minuten und 100 Punkte (AFB 30/45/25 %), nur Stift und Papier; Klausur und Musterlösung als Word-Dateien. Pool: 86 Aufgabenarten mit wechselnden Szenarien.
- **Regiekarte und QA-Check (Lehrkraft-Modus)**, ▶ Stundenuhr.
- **🗄️ SQL-Labor und SQL-Aufgaben** mit echter Datenbank im Browser; jede Datenbank-Reihe hat ihre eigene Datenbank. SQL-Puzzle, ER-Modell verbinden und Tabellen aufteilen mit Rückmeldung zu typischen Fehlern.
- **Java im Browser:** Code-Fenster mit Reitern unter jeder Code-Aufgabe (übersetzen, Fehlermeldungen auf Deutsch, ausführen, Terminal, Objektansicht), Testläufe über „🔍 Code prüfen“, Fenster mit Schaltflächen (Swing-Teilmenge mit ActionListener) direkt unter dem Terminal, Java-Blöcke mit Umschalter Blöcke ↔ Code, Farblegende und großen Bausteinen. Nur in der Lehrerversion: Zeile für Zeile ausführen und Objekt-Werkbank.
- **☕ BlueJ-Ecke:** alle Code-Aufgaben aus 12.1 mit Anleitung, Testfällen und Musterlösungen zum Nachbauen in BlueJ (Kachel in der Lehrerversion, eigenes verborgenes Moodle-Paket).
- **Punkte und Belohnung** in der Schülerversion, **Karteikarten** (Leitner-System) in der Sicherung jeder Lerneinheit.
- Druck/PDF und IDs an jeder Stelle für Änderungswünsche (Word-Blätter entfallen seit 16.12.2026).

## Auf GitHub Pages veröffentlichen

Das Repo `oezt-hub/BitKiloByte` ist so eingerichtet: **Settings → Pages**, „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Deshalb liegt die gebaute Lehrerversion (`index.html`, `config.js`, `css/`, `data/`, `img/`, `js/`, `README.md`, `.nojekyll`) ganz oben im Repo, die Quelle daneben in `src/`, `tools/` usw.

Nach jeder Änderung an der Quelle:

1. `python3 build.py --moodle --ohne-zentrale` baut `dist/github` und die Moodle-Pakete.
2. `python3 tools/pages_sync.py` legt `dist/github` in die oberste Ebene des Repos (ersetzt nur die gebauten Dateien, nie die Quelle).
3. Beides zusammen committen. Nach dem Zusammenführen in `main` ist der neue Stand nach ein bis zwei Minuten unter dem bisherigen Pages-Link erreichbar.

**Wichtig:** Diese Fassung enthält den Lehrkraft-Modus. Ein öffentliches Repository ist für alle lesbar, also auch die Hinweise im Lehrkraft-Modus. Für Lernende gibt es die Schülerversion als Moodle-Kurssicherung.

## Bilder einfügen

Unter „Bildaufträge“ (Lehrkraft-Modus) gibt es die Liste aller Bildaufträge (`downloads/Bildauftraege.docx`). Das erzeugte Bild unter seiner Bild-ID in den Ordner `img/` legen, zum Beispiel `img/IMG-12.2-E09-01.png`, und neu bauen.

## Aufbau und Änderungen

- `data/course.js`: Karte, Reihen, Blätter, Glossar, QA-Kriterien, Notenschlüssel
- `data/plan.js`: Reihenfolge der Doppelstunden je Kurs, Teilprobleme, vollständige Handlung, Kompetenzen
- `data/didaktik.js`: Haupt- und Teil-Lernsituationen, Code des Tages, Fehler der Stunde
- `data/ergaenzung.js`: Ergänzungen (switch-case, do-while, CREATE DATABASE, Konsistenz)
- `data/ueben.js`: „Mehr üben“; `data/klausurpool.js`: Aufgabenarten des Klausurgenerators
- `data/12.x-…js`: Inhalte für Lernende, `data/12.x-….lk.js`: nur für die Lehrkraft

Ausführliche Projektdokumentation (Entscheidungen, Technik, Moodle, offene Punkte): `PROJEKTGEDAECHTNIS.md` im Quellcode-Paket.

Werkzeuge (nicht Teil der Website): `build.py` baut die Website (`python3 build.py`, mit `--moodle` zusätzlich die SCORM-Pakete), die Lerneinheiten entstehen aus `tools/reihen/` (Erzeugungskette siehe `PROJEKTGEDAECHTNIS.md`, Abschnitt 5). Die Schülerpakete (`dist/moodle`) und Kurssicherungen werden nicht ins Repository aufgenommen.
