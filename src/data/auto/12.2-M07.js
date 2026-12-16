window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M07"] = {
"auto": true,
"situation": "Das Relationenmodell der wheresoft GmbH ist geplant und geprüft. Jetzt wird die Datenbank wirklich gebaut. Dafür gibt es eine eigene Sprache, die fast jedes Datenbanksystem versteht: SQL. Heute legen Sie die vier Tabellen der Rechnungsverwaltung an.",
"ziel": "Am Ende der Stunde können Sie ein Relationenmodell mit der SQL-Anweisung CREATE TABLE in Tabellen umsetzen und dabei Datentypen, Primärschlüssel und Fremdschlüssel festlegen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Notieren Sie das Relationenmodell der wheresoft GmbH aus dem Gedächtnis (vier Tabellen in Kurzschreibweise)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Datentypen kennen Sie aus Java für ganze Zahlen, für Kommazahlen und für Texte?"
}
],
"info": [
{
"title": "Datenbanksystem und SQL",
"blocks": [
{
"t": "ul",
"items": [
"Ein **Datenbankmanagementsystem** (kurz DBMS) ist das Programm, das die Tabellen verwaltet und die Regeln überwacht, zum Beispiel die Schlüssel. Bekannte Systeme sind SQLite und MySQL.",
"**SQL** (Structured Query Language) ist die Sprache, mit der man dem DBMS Anweisungen gibt. Es gibt Anweisungen zum Anlegen von Tabellen (heute), zum Ändern von Daten (Blatt M08) und zum Abfragen von Daten (ab Blatt M09)."
]
}
]
},
{
"title": "Das SQL-Werkzeug im Browser",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "1. Öffnen Sie im Browser das SQL-Werkzeug. Die Adresse nennt Ihre Lehrkraft. Wählen Sie als Datenbank SQLite, falls das Werkzeug danach fragt.",
"title": "Werkzeug"
},
{
"t": "box",
"kind": "bluej",
"x": "2. Schreiben Sie die SQL-Anweisung in das Eingabefeld.",
"items": [
"3. Klicken Sie auf die Schaltfläche zum Ausführen (meistens „Run“). Darunter erscheint eine Meldung oder ein Ergebnis.",
"4. Das Werkzeug speichert Ihre Arbeit nicht dauerhaft. Sichern Sie alle Anweisungen in einer Textdatei (Windows-Editor) in Ihrem Ordner."
]
},
{
"t": "box",
"kind": "achtung",
"x": "Geben Sie im Browser-Werkzeug nur die erfundenen Daten der wheresoft GmbH ein. Keine Namen, Adressen oder Telefonnummern von echten Personen."
}
]
},
{
"title": "Eine Tabelle anlegen",
"blocks": [
{
"t": "code",
"code": "CREATE TABLE kunde (\n    kundennr INTEGER PRIMARY KEY,\n    firma    VARCHAR(60) NOT NULL,\n    plz      CHAR(5),\n    ort      VARCHAR(40)\n);"
},
{
"t": "ul",
"items": [
"Hinter `CREATE TABLE` steht der Name der Tabelle. In den runden Klammern stehen die Spalten, getrennt durch Kommas.",
"Jede Spalte hat einen Namen und einen Datentyp, wie die Attribute in Java. Nur die Reihenfolge ist anders: erst der Name, dann der Datentyp.",
"`PRIMARY KEY` kennzeichnet den Primärschlüssel. Das DBMS lässt dann keine zwei Zeilen mit derselben kundennr zu.",
"`NOT NULL` bedeutet: Dieses Feld darf nicht leer bleiben."
]
},
{
"t": "table",
"head": [
"**Datentyp in SQL**",
"**Bedeutung**",
"**entspricht in Java**"
],
"rows": [
[
"`INTEGER`",
"ganze Zahl",
"int"
],
[
"`DECIMAL(8,2)`",
"Kommazahl mit höchstens 8 Ziffern, davon 2 hinter dem Komma",
"double"
],
[
"`VARCHAR(60)`",
"Text mit höchstens 60 Zeichen",
"String"
],
[
"`CHAR(5)`",
"Text mit genau 5 Zeichen",
"String"
],
[
"`DATE`",
"Datum",
"–"
]
]
},
{
"t": "box",
"kind": "tipp",
"x": "Die Postleitzahl ist ein Text und keine Zahl. Mit einer Postleitzahl wird nicht gerechnet, und manche beginnen mit einer Null (01067 Dresden). Als Zahl ginge die Null verloren."
}
]
},
{
"title": "Eine Tabelle mit Fremdschlüssel",
"blocks": [
{
"t": "code",
"code": "CREATE TABLE rechnung (\n    rechnungsnr INTEGER PRIMARY KEY,\n    datum       DATE,\n    status      VARCHAR(10),\n    kundennr    INTEGER NOT NULL,\n    FOREIGN KEY (kundennr) REFERENCES kunde(kundennr)\n);"
},
{
"t": "p",
"x": "Die letzte Zeile bedeutet: Die Spalte kundennr ist ein Fremdschlüssel. Sie verweist auf die Spalte kundennr der Tabelle kunde. Deshalb muss die Tabelle kunde vor der Tabelle rechnung angelegt werden."
}
]
},
{
"title": "Ein zusammengesetzter Primärschlüssel",
"blocks": [
{
"t": "code",
"code": "CREATE TABLE rechnungsposition (\n    rechnungsnr INTEGER,\n    artikelnr   INTEGER,\n    menge       INTEGER NOT NULL,\n    PRIMARY KEY (rechnungsnr, artikelnr),\n    FOREIGN KEY (rechnungsnr) REFERENCES rechnung(rechnungsnr),\n    FOREIGN KEY (artikelnr) REFERENCES artikel(artikelnr)\n);"
},
{
"t": "p",
"x": "Besteht der Primärschlüssel aus zwei Spalten, steht er in einer eigenen Zeile."
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `CREATE TABLE tabellenname ( spalte datentyp, spalte datentyp, … );` Zwischen den Spalten steht ein Komma, hinter der letzten Zeile vor der Klammer steht keines. Am Ende steht ein Semikolon."
},
{
"t": "box",
"kind": "tipp",
"x": "Vertippt? Mit `DROP TABLE kunde;` löschen Sie die Tabelle samt Inhalt. Danach können Sie sie neu anlegen."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Den Datentyp wählen",
"x": "Schreiben Sie den passenden SQL-Datentyp dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "kundennr",
"sol": "INTEGER",
"accept": [
"INTEGER"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "firma",
"sol": "VARCHAR(60)",
"accept": [
"VARCHAR"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "preis",
"sol": "DECIMAL(8,2)",
"accept": [
"DECIMAL"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "datum",
"sol": "DATE",
"accept": [
"DATE"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "menge",
"sol": "INTEGER",
"accept": [
"INTEGER"
]
},
{
"id": "f",
"type": "field",
"lbl": "f",
"q": "plz                                   Begründung:",
"sol": "CHAR(5). Begründung: Mit einer Postleitzahl wird nicht gerechnet. Als Text bleibt eine führende Null erhalten.",
"accept": [
"CHAR"
]
}
],
"solution": [
{
"t": "p",
"x": "a) INTEGER b) VARCHAR(60) c) DECIMAL(8,2) d) DATE e) INTEGER f) CHAR(5). Begründung: Mit einer Postleitzahl wird nicht gerechnet. Als Text bleibt eine führende Null erhalten."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Lückencode",
"x": "Ergänzen Sie die fünf Lücken für die Tabelle artikel(artikelnr, bezeichnung, kategorie, preis).",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "CREATE ⟦⟧ artikel (\n    artikelnr   INTEGER ⟦⟧ KEY,\n    bezeichnung ⟦⟧(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       ⟦⟧(8,2)\n)⟦⟧",
"gaps": [
[
"TABLE"
],
[
"PRIMARY"
],
[
"VARCHAR"
],
[
"DECIMAL"
],
[
"das Semikolon"
]
]
},
{
"id": "sql",
"type": "sql",
"solution": "CREATE TABLE artikel (\n    artikelnr   INTEGER PRIMARY KEY,\n    bezeichnung VARCHAR(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       DECIMAL(8,2)\n);"
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: TABLE, PRIMARY, VARCHAR, DECIMAL und das Semikolon."
},
{
"t": "code",
"code": "CREATE TABLE artikel (\n    artikelnr   INTEGER PRIMARY KEY,\n    bezeichnung VARCHAR(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       DECIMAL(8,2)\n);"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Die Reihenfolge",
"x": "In welcher Reihenfolge müssen die vier Tabellen kunde, artikel, rechnung und rechnungsposition angelegt werden? Begründen Sie.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Zuerst kunde und artikel (in beliebiger Reihenfolge), dann rechnung, zuletzt rechnungsposition. Begründung: Eine Tabelle mit Fremdschlüssel verweist auf eine andere Tabelle. Diese andere Tabelle muss schon vorhanden sein. Die Tabelle rechnung verweist auf kunde. Die Tabelle rechnungsposition verweist auf rechnung und auf artikel."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Die Datenbank anlegen",
"x": "Legen Sie im SQL-Werkzeug die vier Tabellen der wheresoft GmbH an: kunde, artikel (aus Aufgabe 2), rechnung und rechnungsposition. Sichern Sie Ihre Anweisungen in der Textdatei wheresoft.sql.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Tabelle kunde ist angelegt."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Tabelle artikel ist angelegt."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Tabelle rechnung ist angelegt."
}
]
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Tabelle rechnungsposition ist angelegt."
}
]
},
{
"id": "s5",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Alle vier Anweisungen sind in meiner Textdatei gesichert."
}
]
},
{
"id": "sql",
"type": "sql",
"solution": "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;"
}
],
"solution": [
{
"t": "p",
"x": "Die vier Anweisungen stehen im Informationsteil (kunde, rechnung, rechnungsposition) und in Aufgabe 2 (artikel). Zusammen bilden sie den ersten Teil des Startskripts im Anhang. Kontrolle in SQLite, welche Tabellen es gibt:"
},
{
"t": "code",
"code": "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**name**"
],
"rows": [
[
"artikel"
],
[
"kunde"
],
[
"rechnung"
],
[
"rechnungsposition"
]
]
},
{
"t": "p",
"x": "Diese Kontrollabfrage gibt es nur in SQLite. Die meisten Browser-Werkzeuge zeigen die angelegten Tabellen zusätzlich in einer Liste am Rand."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die Anweisung enthält drei Fehler. Notieren Sie die Zeile und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"CREATE TABLE lieferant (",
"    lieferantnr INTEGER PRIMARY KEY",
"    firma       VARCHAR(60) NOT NUL,",
"    ort         VARCHAR(40),",
");"
],
"errors": {
"2": "Fehler",
"3": "Fehler",
"4": "Fehler"
}
},
{
"id": "f2",
"type": "sql",
"q": "",
"solution": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY,\n    firma       VARCHAR(60) NOT NULL,\n    ort         VARCHAR(40)\n);"
}
],
"solution": [
{
"t": "ul",
"items": [
"Zeile 2: Am Ende der Zeile fehlt das Komma.",
"Zeile 3: NOT NUL ist falsch geschrieben. Richtig ist NOT NULL.",
"Zeile 4: Hinter der letzten Spalte steht ein Komma zu viel."
]
},
{
"t": "code",
"code": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY,\n    firma       VARCHAR(60) NOT NULL,\n    ort         VARCHAR(40)\n);"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Vom Relationenmodell zur Anweisung",
"x": "Schreiben Sie die Anweisung für die Tabelle kurs(kursnr, titel, tagespreis). Der Titel darf nicht leer bleiben.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "CREATE TABLE kurs (\n    kursnr     INTEGER PRIMARY KEY,\n    titel      VARCHAR(60) NOT NULL,\n    tagespreis DECIMAL(8,2)\n);"
}
],
"solution": [
{
"t": "code",
"code": "CREATE TABLE kurs (\n    kursnr     INTEGER PRIMARY KEY,\n    titel      VARCHAR(60) NOT NULL,\n    tagespreis DECIMAL(8,2)\n);"
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Artikel mit Lieferant",
"x": "Im erweiterten Modell gilt: lieferant(lieferantnr, firma, ort) und artikel(artikelnr, bezeichnung, kategorie, preis, ↑lieferantnr).",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Schreiben Sie die Anweisung für die erweiterte Tabelle artikel.",
"solution": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY,\n    firma       VARCHAR(60) NOT NULL,\n    ort         VARCHAR(40)\n);\nCREATE TABLE artikel (\n    artikelnr   INTEGER PRIMARY KEY,\n    bezeichnung VARCHAR(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       DECIMAL(8,2),\n    lieferantnr INTEGER,\n    FOREIGN KEY (lieferantnr) REFERENCES lieferant(lieferantnr)\n);"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Tabelle muss zuerst angelegt werden?"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "CREATE TABLE lieferant (\n    lieferantnr INTEGER PRIMARY KEY,\n    firma       VARCHAR(60) NOT NULL,\n    ort         VARCHAR(40)\n);\nCREATE TABLE artikel (\n    artikelnr   INTEGER PRIMARY KEY,\n    bezeichnung VARCHAR(60) NOT NULL,\n    kategorie   VARCHAR(20),\n    preis       DECIMAL(8,2),\n    lieferantnr INTEGER,\n    FOREIGN KEY (lieferantnr) REFERENCES lieferant(lieferantnr)\n);"
},
{
"t": "p",
"x": "**b)** Die Tabelle lieferant, weil die Tabelle artikel auf sie verweist."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Ein Experiment",
"x": "Führen Sie die Anweisung für die Tabelle kunde ein zweites Mal aus. Notieren Sie die Meldung des Werkzeugs und erklären Sie sie.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Die Meldung lautet in SQLite `table kunde already exists`, in MySQL sinngemäß `Table 'kunde' already exists`. Erklärung: Jeder Tabellenname darf in einer Datenbank nur einmal vorkommen. Wer die Tabelle neu anlegen will, muss sie vorher mit `DROP TABLE kunde;` löschen."
}
]
}
],
"reflexion": {
"q": "Vergleichen Sie eine Tabelle in SQL mit einer Klasse in Java. Was entspricht sich? Was gibt es nur in SQL?",
"a": "Die Tabelle entspricht der Klasse (Bauplan), die Spalte dem Attribut, die Zeile dem Objekt. Beide legen für jedes Attribut einen Namen und einen Datentyp fest. Nur in SQL gibt es Regeln, die das Datenbanksystem selbst überwacht: PRIMARY KEY, FOREIGN KEY und NOT NULL. Methoden gibt es in einer Tabelle nicht."
},
"bezug": "Bildungsplan 12.2 (Relationenmodell und Realisierung mit einem Datenbankmanagementsystem)",
"bild": {
"id": "IMG-12.2-M07-01",
"alt": "Freundliche Bauarbeiter setzen aus Bauteilen vier leere, beschriftungslose Regale (Tabellen) zusammen.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Freundliche Bauarbeiter setzen aus Bauteilen vier leere, beschriftungslose Regale (Tabellen) zusammen. Auf einem ausgerollten Bauplan sind Formen und Verbindungslinien zu sehen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** kunde(kundennr, firma, plz, ort), artikel(artikelnr, bezeichnung, kategorie, preis), rechnung(rechnungsnr, datum, status, ↑kundennr), rechnungsposition(↑rechnungsnr, ↑artikelnr, menge). b) int für ganze Zahlen, double für Kommazahlen, String für Texte."
}
]
};
