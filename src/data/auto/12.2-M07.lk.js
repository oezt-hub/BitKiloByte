window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M07"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Information",
"m": 25,
"so": "Plenum",
"x": "Das SQL-Werkzeug am Beamer zeigen. Die Tabelle kunde gemeinsam anlegen, Zeile für Zeile mit dem Relationenmodell vergleichen. Dann die Tabelle rechnung mit Fremdschlüssel."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgabe 4 am Rechner, Aufgabe 5 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Kontrolle, ob alle vier Tabellen angelegt und gesichert sind. Vergleich Tabelle und Klasse."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M07-A1",
"afb": "I",
"p": 6,
"type": "open",
"q": "**Den Datentyp wählen**. Schreiben Sie den passenden SQL-Datentyp dahinter.\na) kundennr\nb) firma\nc) preis\nd) datum\ne) menge\nf) plz                                   Begründung:",
"loesung": "a) INTEGER b) VARCHAR(60) c) DECIMAL(8,2) d) DATE e) INTEGER f) CHAR(5). Begründung: Mit einer Postleitzahl wird nicht gerechnet. Als Text bleibt eine führende Null erhalten.",
"eh": [
{
"p": 1,
"x": "a) INTEGER"
},
{
"p": 1,
"x": "b) VARCHAR(60)"
},
{
"p": 1,
"x": "c) DECIMAL(8,2)"
},
{
"p": 1,
"x": "d) DATE"
},
{
"p": 1,
"x": "e) INTEGER"
},
{
"p": 1,
"x": "f) CHAR(5). Begründung: Mit einer Postleitzahl wird nicht gerechnet. Als Text bleibt eine führende Null erhalten."
}
],
"space": 220,
"auto": true
},
{
"id": "12.2-M07-A2",
"afb": "I",
"p": 6,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie die fünf Lücken für die Tabelle artikel(artikelnr, bezeichnung, kategorie, preis).",
"loesung": "Die Lücken der Reihe nach: TABLE, PRIMARY, VARCHAR, DECIMAL und das Semikolon.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "CREATE _____ artikel (\n    artikelnr   INTEGER _____ KEY,\n    bezeichnung _____(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       _____(8,2)\n)_____",
"lines": false,
"lcode": "CREATE TABLE artikel (\n    artikelnr   INTEGER PRIMARY KEY,\n    bezeichnung VARCHAR(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       DECIMAL(8,2)\n);"
},
{
"id": "12.2-M07-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Die Reihenfolge**. In welcher Reihenfolge müssen die vier Tabellen kunde, artikel, rechnung und rechnungsposition angelegt werden? Begründen Sie.",
"loesung": "Zuerst kunde und artikel (in beliebiger Reihenfolge), dann rechnung, zuletzt rechnungsposition. Begründung: Eine Tabelle mit Fremdschlüssel verweist auf eine andere Tabelle. Diese andere Tabelle muss schon vorhanden sein. Die Tabelle rechnung verweist auf kunde. Die Tabelle rechnungsposition verweist auf rechnung und auf artikel.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-M07-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Datenbank anlegen**. Legen Sie im SQL-Werkzeug die vier Tabellen der wheresoft GmbH an: kunde, artikel (aus Aufgabe 2), rechnung und rechnungsposition. Sichern Sie Ihre Anweisungen in der Textdatei wheresoft.sql. ☐ Die Tabelle kunde ist angelegt. ☐ Die Tabelle artikel ist angelegt. ☐ Die Tabelle rechnung ist angelegt. ☐ Die Tabelle rechnungsposition ist angelegt. ☐ Alle vier Anweisungen sind in meiner Textdatei gesichert.",
"loesung": "Die vier Anweisungen stehen im Informationsteil (kunde, rechnung, rechnungsposition) und in Aufgabe 2 (artikel). Zusammen bilden sie den ersten Teil des Startskripts im Anhang. Kontrolle in SQLite, welche Tabellen es gibt: **Ergebnis (4 Zeilen):** Diese Kontrollabfrage gibt es nur in SQLite. Die meisten Browser-Werkzeuge zeigen die angelegten Tabellen zusätzlich in einer Liste am Rand.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;"
},
{
"id": "12.2-M07-A5",
"afb": "II",
"p": 10,
"type": "open",
"q": "**Fehlersuche**. Die Anweisung enthält drei Fehler. Notieren Sie die Zeile und die Korrektur.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 6,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY\n    firma       VARCHAR(60) NOT NUL,\n    ort         VARCHAR(40),\n);",
"lines": false,
"lcode": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY,\n    firma       VARCHAR(60) NOT NULL,\n    ort         VARCHAR(40)\n);"
},
{
"id": "12.2-M07-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Vom Relationenmodell zur Anweisung**. Schreiben Sie die Anweisung für die Tabelle kurs(kursnr, titel, tagespreis). Der Titel darf nicht leer bleiben.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "CREATE TABLE kurs (\n    kursnr     INTEGER PRIMARY KEY,\n    titel      VARCHAR(60) NOT NULL,\n    tagespreis DECIMAL(8,2)\n);"
},
{
"id": "12.2-M07-A7",
"afb": "III",
"p": 5,
"type": "open",
"q": "**Artikel mit Lieferant**. Im erweiterten Modell gilt: lieferant(lieferantnr, firma, ort) und artikel(artikelnr, bezeichnung, kategorie, preis, ↑lieferantnr).\na) Schreiben Sie die Anweisung für die erweiterte Tabelle artikel.\nb) Welche Tabelle muss zuerst angelegt werden?",
"loesung": "a) **b)** Die Tabelle lieferant, weil die Tabelle artikel auf sie verweist.",
"eh": [
{
"p": 4,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY,\n    firma       VARCHAR(60) NOT NULL,\n    ort         VARCHAR(40)\n);\nCREATE TABLE artikel (\n    artikelnr   INTEGER PRIMARY KEY,\n    bezeichnung VARCHAR(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       DECIMAL(8,2),\n    lieferantnr INTEGER,\n    FOREIGN KEY (lieferantnr) REFERENCES lieferant(lieferantnr)\n);"
},
{
"id": "12.2-M07-A8",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Ein Experiment**. Führen Sie die Anweisung für die Tabelle kunde ein zweites Mal aus. Notieren Sie die Meldung des Werkzeugs und erklären Sie sie.",
"loesung": "Die Meldung lautet in SQLite `table kunde already exists`, in MySQL sinngemäß `Table 'kunde' already exists`. Erklärung: Jeder Tabellenname darf in einer Datenbank nur einmal vorkommen. Wer die Tabelle neu anlegen will, muss sie vorher mit `DROP TABLE kunde;` löschen.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
}
],
"ziel": "Die Lernenden setzen das Relationenmodell mit CREATE TABLE um und legen Datentypen, Primärschlüssel und Fremdschlüssel fest.",
"kopien": "Blatt M07 für alle.",
"vorbereitung": "[ANNAHME] Als Werkzeug dient ein SQLite-Editor im Browser, zum Beispiel sqliteonline.com (ohne Anmeldung). Zum Vergleich mit MySQL eignen sich db-fiddle.com oder extendsclass.com/sql-online. Vor der Stunde an einem Schulrechner prüfen, ob die Seite erreichbar ist (Jugendschutzfilter) und wie die Schaltfläche zum Ausführen heißt. Die Adresse an die Tafel schreiben.",
"stolpersteine": "Komma hinter der letzten Spalte. Fehlendes Komma zwischen zwei Spalten. Datentyp vor dem Namen (wie in Java). Falsche Reihenfolge der Tabellen.",
"hinweise": [
"**Besonderheiten von SQLite:** SQLite nimmt Datentypen locker: Es speichert auch einen Text in einer INTEGER-Spalte, ohne zu meckern. Werte in DECIMAL-Spalten ohne Nachkommastellen zeigt es als 490 statt 490.00. Fremdschlüssel prüft es nur nach der Anweisung `PRAGMA foreign_keys = ON;` (siehe Blatt M08). MySQL ist in allen drei Punkten strenger."
]
};
