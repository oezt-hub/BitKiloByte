# ByteBach – Wirtschaftsinformatik am Berufskolleg Bachstraße

Interaktives Lernportal für den Grundkurs Wirtschaftsinformatik (Berufliches Gymnasium Wirtschaft und Verwaltung, Jahrgang 12, Schuljahr 2026/27): 12.1 Java mit BlueJ, 12.2 Datenbankentwurf und SQL. Durchgängiger Kontext: Die Lernenden sind Auszubildende bei der wheresoft GmbH (Beispielfirma). Anrede: Sie.

Gedacht für den Unterricht: Die Lehrkraft zeigt das Portal am Beamer, die Lernenden arbeiten im Unterricht am Rechner (BlueJ) oder mit den Word-Fassungen der Blätter.

## Aufbau des Kurses

| Halbjahr | Reihe | Doppelstunden | Abnahme |
|---|---|---|---|
| 12.1 | R1 Rechnungen als Objekte | M01–M05 | A1 |
| 12.1 | R2 Die Rechnung rechnet selbst | M07–M09 | A2 |
| 12.1 | R3 Rabatte und Menüs (if, else if, switch-case, while, do-while, for) | M10–M12b | A3 |
| 12.1 | R4 Listen von Rechnungen (Arrays, ArrayList, Suche) | M13, M21, M15, M16 (M14 Reserve) | A4 |
| 12.1 | Z1 Wenn Zeit bleibt: Vererbung (auf das Wichtigste reduziert) | M17–M18 | – |
| 12.1 | Z2 Wenn Zeit bleibt: Eingabefehler und Fenster | M19–M20 | – |
| 12.2 | R5 Von der Liste zur Datenbank | M01–M05 | A5 |
| 12.2 | R6 Datenbank bauen und pflegen | M07–M10 | A6 |
| 12.2 | R7 Kennzahlen für die Geschäftsführung | M11–M14 | A7 |

Jede Reihe ist eine vollständige Handlung: Die erste Doppelstunde informiert und plant, die mittleren entscheiden und führen aus, die **Abnahme** (letzte Doppelstunde) kontrolliert und bewertet: Der Auftraggeber prüft das Produkt mit der Checkliste, die Lernenden übergeben es mit Erklärungen, beantworten Rückfragen und bessern nach.

## Was das Portal kann

- **Fixierte Kopfzeile** mit wheresoft GmbH, Kurswahl **WG12a / WG12b**, Reglern und **Fortschrittsleiste der Reihe**.
- **Stundenaufbau in jedem Blatt:** Einstieg (Situation → Problem → Lösungsidee → „So gehen wir heute vor“) · Anknüpfen (**Code des Tages**: ein früheres Thema erklären; Vorwissen; Selbsteinschätzung) · Information · Erarbeitung (Partnerarbeit mit Rollen, Pflichtaufgaben nach Zeitbudget, jede Aufgabe mit ihrer Phase der vollständigen Handlung) · Präsentation und Auswertung (Fehler der Stunde) · Sicherung (zurück zum Problem) · Reflexion.
- **Regler** (überall links einfacher oder weniger, rechts mehr): Niveau (Basis, Standard, Experte), Sprache (vereinfacht, standard), Umfang (kompakt, normal, ausführlich mit „Mehr üben“: kurze selbstprüfende Übungen und „Code erklären“, mit 🔀 neuen Zahlen), Dauer (45 oder 90 Minuten).
- **Tipps und Lösungen:** Lernende sehen gestufte Tipps, Rückmeldungen „richtig/falsch“ und nach dem letzten Tipp „Lösung zeigen“; der Lehrkraft-Modus zeigt zusätzlich Hinweise für die Lehrkraft.
- **Java-Rechtschreibprüfung** in Codefeldern (Groß-/Kleinschreibung, println, fehlendes Semikolon, Klammern, Komma in Zahlen, = statt ==, fehlendes new oder import) und **Übersetzer für BlueJ-Fehlermeldungen**.
- **🧭 Reihenplan je Kurs ohne Datum:** Reihenfolge der Doppelstunden mit ▲▼, ein **freies Feld** je Doppelstunde (z. B. Termin oder Notiz, darf leer bleiben), Puffer einfügen, **„📍 Hier sind wir“ per Klick** (im Plan oder oben auf jedem Blatt), Plan sichern und laden.
- **📄 Klausurgenerator (Lehrkraft-Modus):** Blätter ankreuzen → Klausur über 135 Minuten und 100 Punkte (AFB 30/45/25 %), nur Stift und Papier; Klausur und Musterlösung als Word-Dateien. Pool: 86 Aufgabenarten mit wechselnden Szenarien.
- **Regiekarte und QA-Check (Lehrkraft-Modus)**, ▶ Stundenuhr.
- **🗄️ SQL-Labor und SQL-Aufgaben** mit echter Datenbank im Browser.
- **Word-Download** jedes Blatts (ohne Lösungen, alle Niveaus gekennzeichnet), Druck/PDF, IDs an jeder Stelle für Änderungswünsche.

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein Repository anlegen (oder das bestehende verwenden).
2. Den **Inhalt** dieses Ordners hochladen (nicht den Ordner selbst): „Add file“ → „Upload files“. Bestehende Dateien werden ersetzt.
3. Unter **Settings → Pages**: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
4. Nach ein bis zwei Minuten ist das Portal unter `https://IHR-NAME.github.io/REPOSITORY/` erreichbar.

**Wichtig:** Diese Fassung enthält den Lehrkraft-Modus. Ein öffentliches Repository ist für alle lesbar, also auch die Hinweise im Lehrkraft-Modus. Für Lernende gibt es die Schülerversion als Moodle-Kurssicherung.

## Bilder einfügen

Unter „Bildaufträge“ (Lehrkraft-Modus) gibt es die Liste aller Bildaufträge (`downloads/Bildauftraege.docx`). Das erzeugte Bild unter seiner Bild-ID in den Ordner `img/` legen, zum Beispiel `img/IMG-12.2-M09-01.png`, und neu bauen.

## Aufbau und Änderungen

- `data/course.js`: Karte, Reihen, Blätter, Glossar, QA-Kriterien, Notenschlüssel
- `data/plan.js`: Reihenfolge der Doppelstunden je Kurs, Teilprobleme, vollständige Handlung, Kompetenzen
- `data/didaktik.js`: Haupt- und Teil-Lernsituationen, Code des Tages, Fehler der Stunde
- `data/ergaenzung.js`: Ergänzungen (switch-case, do-while, CREATE DATABASE, Konsistenz)
- `data/ueben.js`: „Mehr üben“; `data/klausurpool.js`: Aufgabenarten des Klausurgenerators
- `data/12.x-…js`: Inhalte für Lernende, `data/12.x-….lk.js`: nur für die Lehrkraft

Ausführliche Projektdokumentation (Entscheidungen, Technik, Moodle, offene Punkte): `PROJEKTGEDAECHTNIS.md` im Quellcode-Paket.

Werkzeuge (nicht Teil der Website): `build.py` baut die Website (`python3 build.py`, mit `--moodle` zusätzlich die SCORM-Pakete), `tools/make_word.js` erzeugt die Word-Blätter, `tools/make_abnahme.js` die Abnahme-Blätter, `tools/merge_didaktik.js` die Lernsituationen.
