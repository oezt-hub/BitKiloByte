window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M08"] = {
"auto": true,
"situation": "Die Datenbank der wheresoft GmbH läuft. Im Alltag der Buchhaltung ändert sich ständig etwas: Ein neuer Kunde kommt dazu, die Bäckerei Sonnenschein zieht um, eine Rechnung wird storniert. Für diese drei Fälle gibt es drei SQL-Anweisungen.",
"ziel": "Am Ende der Stunde können Sie Datensätze mit INSERT einfügen, mit UPDATE ändern und mit DELETE löschen. Sie können erklären, warum die Bedingung hinter WHERE dabei so wichtig ist.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Mit welcher Anweisung wird eine Tabelle angelegt?",
"accept": [
"CREATE TABLE"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was bewirkt `PRIMARY KEY` hinter einer Spalte?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Warum muss die Tabelle kunde vor der Tabelle rechnung angelegt werden?"
}
],
"info": [
{
"title": "Ab heute: das Startskript",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "1. Öffnen Sie die Datei wheresoft_start.sql aus Moodle und kopieren Sie den ganzen Inhalt in das SQL-Werkzeug.",
"title": "Werkzeug"
},
{
"t": "box",
"kind": "bluej",
"x": "2. Führen Sie das Skript aus. Es legt die vier Tabellen an und füllt sie mit den Daten der wheresoft GmbH (7 Kunden, 9 Artikel, 10 Rechnungen).",
"items": [
"3. Wiederholen Sie das zu Beginn jeder Doppelstunde. So arbeiten alle mit demselben Datenbestand. Das Datenblatt mit allen Tabellen liegt aus."
]
}
]
},
{
"title": "Einfügen mit INSERT",
"blocks": [
{
"t": "code",
"code": "INSERT INTO kunde (kundennr, firma, plz, ort)\nVALUES (108, 'Reisebüro Fernweh', '48143', 'Münster');"
},
{
"t": "ul",
"items": [
"Hinter `INSERT INTO` stehen die Tabelle und in Klammern die Spalten.",
"Hinter `VALUES` stehen die Werte in derselben Reihenfolge wie die Spalten.",
"Texte stehen in einfachen Anführungszeichen. Zahlen stehen ohne Anführungszeichen, Kommazahlen mit Punkt (129.50). Ein Datum wird als Text in der Form 'Jahr-Monat-Tag' geschrieben, zum Beispiel '2027-04-06'."
]
},
{
"t": "p",
"x": "Die Kontrolle zeigt den neuen Kunden in der letzten Zeile:"
},
{
"t": "code",
"code": "SELECT * FROM kunde;"
},
{
"t": "p",
"x": "**Ergebnis (8 Zeilen):**"
},
{
"t": "table",
"head": [
"**kundennr**",
"**firma**",
"**plz**",
"**ort**"
],
"rows": [
[
"101",
"Bäckerei Sonnenschein",
"50667",
"Köln"
],
[
"102",
"Zweirad Kettenblatt",
"44135",
"Dortmund"
],
[
"103",
"Blumenhaus Tulpe",
"53111",
"Bonn"
],
[
"104",
"Getränke Quelle",
"45127",
"Essen"
],
[
"105",
"Stadtwerke Rheinaue",
"50679",
"Köln"
],
[
"106",
"Buchhandlung Lesezeichen",
"40213",
"Düsseldorf"
],
[
"107",
"Fitnessstudio Kraftwerk",
"44787",
"Bochum"
],
[
"108",
"Reisebüro Fernweh",
"48143",
"Münster"
]
]
}
]
},
{
"title": "Die Schlüssel passen auf",
"blocks": [
{
"t": "p",
"x": "Das Datenbanksystem prüft bei jeder Anweisung die Regeln der Tabelle. Zwei Beispiele, die abgelehnt werden:"
},
{
"t": "code",
"code": "INSERT INTO kunde (kundennr, firma, plz, ort)\nVALUES (101, 'Eiscafé Venezia', '45127', 'Essen');"
},
{
"t": "p",
"x": "Die Kundennummer 101 gibt es schon. Der Primärschlüssel muss eindeutig sein. Meldung in SQLite: `UNIQUE constraint failed: kunde.kundennr`"
},
{
"t": "code",
"code": "INSERT INTO rechnung (rechnungsnr, datum, status, kundennr)\nVALUES (1011, '2027-04-06', 'offen', 999);"
},
{
"t": "p",
"x": "Einen Kunden 999 gibt es nicht. Der Fremdschlüssel muss auf einen vorhandenen Kunden verweisen. Meldung in SQLite: `FOREIGN KEY constraint failed`"
},
{
"t": "box",
"kind": "tipp",
"x": "SQLite prüft Fremdschlüssel nur, wenn die Prüfung eingeschaltet ist. Schreiben Sie dazu die Zeile `PRAGMA foreign_keys = ON;` als erste Zeile vor Ihre Anweisung. In MySQL ist die Prüfung immer eingeschaltet.",
"title": "Werkzeug"
}
]
},
{
"title": "Ändern mit UPDATE",
"blocks": [
{
"t": "code",
"code": "UPDATE kunde\nSET plz = '53111', ort = 'Bonn'\nWHERE kundennr = 101;"
},
{
"t": "ul",
"items": [
"Hinter `UPDATE` steht die Tabelle.",
"Hinter `SET` stehen die Spalten mit ihren neuen Werten.",
"Hinter `WHERE` steht die Bedingung: Nur in den Zeilen, für die sie gilt, wird geändert."
]
},
{
"t": "code",
"code": "SELECT kundennr, firma, plz, ort FROM kunde WHERE kundennr = 101;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**kundennr**",
"**firma**",
"**plz**",
"**ort**"
],
"rows": [
[
"101",
"Bäckerei Sonnenschein",
"53111",
"Bonn"
]
]
}
]
},
{
"title": "Löschen mit DELETE",
"blocks": [
{
"t": "code",
"code": "DELETE FROM kunde\nWHERE kundennr = 108;"
},
{
"t": "p",
"x": "DELETE löscht immer ganze Zeilen. Verweisen noch Rechnungen auf einen Kunden, lehnt das DBMS das Löschen ab – sofern die Fremdschlüsselprüfung eingeschaltet ist (`PRAGMA foreign_keys = ON;`). So schützt der Fremdschlüssel die Daten."
},
{
"t": "box",
"kind": "achtung",
"x": "Ohne WHERE gilt die Anweisung für alle Zeilen der Tabelle. `DELETE FROM kunde;` löscht alle Kunden. `UPDATE artikel SET preis = 0;` setzt alle Preise auf 0. Eine Rückgängig-Taste gibt es nicht."
},
{
"t": "box",
"kind": "merke",
"x": "INSERT fügt eine neue Zeile ein. UPDATE ändert Werte in vorhandenen Zeilen. DELETE löscht ganze Zeilen. Die Bedingung hinter WHERE legt fest, welche Zeilen gemeint sind."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Anweisungen lesen",
"x": "Beschreiben Sie in einem Satz, was die Anweisung bewirkt.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`INSERT INTO artikel (artikelnr, bezeichnung, kategorie, preis) VALUES (10, 'Kundendisplay', 'Hardware', 99.00);`",
"sol": "Der neue Artikel 10 (Kundendisplay, Hardware, 99.00 Euro) wird in die Tabelle artikel eingefügt."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`UPDATE artikel SET preis = 139.50 WHERE artikelnr = 6;`",
"sol": "Der Preis des Artikels 6 wird auf 139.50 Euro geändert."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`DELETE FROM artikel WHERE artikelnr = 9;`",
"sol": "Der Artikel 9 wird gelöscht."
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "`UPDATE rechnung SET status = 'bezahlt';`",
"sol": "Der Status aller Rechnungen wird auf bezahlt gesetzt, weil die Bedingung mit WHERE fehlt."
}
],
"solution": [
{
"t": "p",
"x": "a) Der neue Artikel 10 (Kundendisplay, Hardware, 99.00 Euro) wird in die Tabelle artikel eingefügt. b) Der Preis des Artikels 6 wird auf 139.50 Euro geändert. c) Der Artikel 9 wird gelöscht. d) Der Status aller Rechnungen wird auf bezahlt gesetzt, weil die Bedingung mit WHERE fehlt."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Lückencode",
"x": "Der neue Kunde 109 heißt Eiscafé Venezia und sitzt in 45127 Essen. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "INSERT ⟦⟧ kunde (kundennr, firma, plz, ort)\n⟦⟧ (109, ⟦⟧, '45127', 'Essen')⟦⟧",
"gaps": [
[
"INTO"
],
[
"VALUES"
],
[
"'Eiscafé Venezia'"
],
[
"das Semikolon"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: INTO, VALUES, 'Eiscafé Venezia' und das Semikolon."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Die Schreibweise der Werte",
"x": "Richtig oder falsch? Berichtigen Sie die falschen Schreibweisen.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Ort: Köln",
"sol": "falsch, richtig ist 'Köln'"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Preis: 129,50",
"sol": "falsch, richtig ist 129.50"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Datum: '2027-04-06'",
"sol": "richtig",
"accept": [
"richtig"
]
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Datum: 06.04.2027",
"sol": "falsch, richtig ist '2027-04-06'"
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Menge: 3",
"sol": "richtig",
"accept": [
"richtig"
]
}
],
"solution": [
{
"t": "p",
"x": "a) falsch, richtig ist 'Köln' b) falsch, richtig ist 129.50 c) richtig d) falsch, richtig ist '2027-04-06' e) richtig"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Eine neue Rechnung erfassen",
"x": "Führen Sie das Startskript aus. Schreiben Sie dann die drei Anweisungen, führen Sie sie aus und notieren Sie sie.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Fügen Sie den Kunden 109 aus Aufgabe 2 ein."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Der Kunde 109 erhält am 06.04.2027 die Rechnung 1011. Sie ist noch offen."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Auf der Rechnung 1011 stehen 2 Stück des Artikels 6."
}
],
"solution": [
{
"t": "p",
"x": "Die Reihenfolge ist wichtig: erst der Kunde, dann die Rechnung, dann die Position."
},
{
"t": "code",
"code": "INSERT INTO kunde (kundennr, firma, plz, ort)\nVALUES (109, 'Eiscafé Venezia', '45127', 'Essen');\n\nINSERT INTO rechnung (rechnungsnr, datum, status, kundennr)\nVALUES (1011, '2027-04-06', 'offen', 109);\n\nINSERT INTO rechnungsposition (rechnungsnr, artikelnr, menge)\nVALUES (1011, 6, 2);"
},
{
"t": "p",
"x": "Kontrolle:"
},
{
"t": "code",
"code": "SELECT * FROM rechnungsposition WHERE rechnungsnr = 1011;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**artikelnr**",
"**menge**"
],
"rows": [
[
"1011",
"6",
"2"
]
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Daten ändern",
"x": "Schreiben Sie die Anweisungen und führen Sie sie nacheinander aus.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Der Barcode-Scanner (Artikel 6) kostet ab sofort 139.50 Euro."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Die Rechnung 1005 ist bezahlt."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Alle Artikel der Kategorie Hardware werden um 10 Euro teurer. Tipp: `SET preis = preis + 10`"
},
{
"id": "d",
"type": "sql",
"lbl": "d",
"q": "Kontrolle: Wie viel kostet der Etikettendrucker jetzt?                       Und der Barcode-Scanner?",
"solution": "SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Hardware';"
}
],
"solution": [
{
"t": "code",
"code": "UPDATE artikel SET preis = 139.50 WHERE artikelnr = 6;\n\nUPDATE rechnung SET status = 'bezahlt' WHERE rechnungsnr = 1005;\n\nUPDATE artikel SET preis = preis + 10 WHERE kategorie = 'Hardware';"
},
{
"t": "p",
"x": "**d)** Der Etikettendrucker kostet jetzt 259 Euro, der Barcode-Scanner 149.50 Euro (erst 139.50, dann 10 Euro mehr). Kontrolle:"
},
{
"t": "code",
"code": "SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Hardware';"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Barcode-Scanner",
"149.5"
],
[
"Etikettendrucker",
"259"
],
[
"Bondrucker",
"199"
],
[
"Kassenlade",
"89.9"
]
]
},
{
"t": "p",
"x": "Erklärung zu c): Rechts vom Gleichheitszeichen steht der alte Preis. Für jede Hardware-Zeile wird der neue Preis aus dem alten berechnet."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Daten löschen",
"x": "",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Der Kunde 107 hat nie etwas gekauft und wird gelöscht. Schreiben Sie die Anweisung.",
"solution": "DELETE FROM kunde WHERE kundennr = 107;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Die Rechnung 1009 wird storniert. Sie hat eine Rechnungsposition. In welcher Reihenfolge muss gelöscht werden? Schreiben Sie beide Anweisungen auf und begründen Sie die Reihenfolge.",
"solution": "DELETE FROM rechnungsposition WHERE rechnungsnr = 1009;\n\nDELETE FROM rechnung WHERE rechnungsnr = 1009;"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "DELETE FROM kunde WHERE kundennr = 107;"
},
{
"t": "p",
"x": "**b)** Zuerst die Position, dann die Rechnung:"
},
{
"t": "code",
"code": "DELETE FROM rechnungsposition WHERE rechnungsnr = 1009;\n\nDELETE FROM rechnung WHERE rechnungsnr = 1009;"
},
{
"t": "p",
"x": "Begründung: Die Rechnungsposition verweist mit ihrem Fremdschlüssel auf die Rechnung. Solange es die Position gibt, lehnt das Datenbanksystem das Löschen der Rechnung ab (bei eingeschalteter Fremdschlüsselprüfung). Ohne Prüfung bliebe eine Position zurück, die zu keiner Rechnung gehört – die Daten wären widersprüchlich."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Fehlermeldungen deuten",
"x": "Jede Anweisung wird vom Datenbanksystem abgelehnt (Fremdschlüsselprüfung eingeschaltet: `PRAGMA foreign_keys = ON;`). Nennen Sie die Regel, die verletzt wird.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`INSERT INTO artikel (artikelnr, bezeichnung, kategorie, preis) VALUES (3, 'Kassensystem Profi', 'Software', 890.00);`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`INSERT INTO rechnungsposition (rechnungsnr, artikelnr, menge) VALUES (1001, 77, 1);`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`INSERT INTO kunde (kundennr, plz, ort) VALUES (110, '50667', 'Köln');`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Der Primärschlüssel wird verletzt: Die Artikelnummer 3 gibt es schon. Meldung in SQLite: `UNIQUE constraint failed: artikel.artikelnr`",
"b) Der Fremdschlüssel wird verletzt: Einen Artikel 77 gibt es nicht. Meldung in SQLite: `FOREIGN KEY constraint failed`",
"c) Die Regel NOT NULL wird verletzt: Die Firma fehlt, das Feld darf aber nicht leer bleiben. Meldung in SQLite: `NOT NULL constraint failed: kunde.firma`"
]
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Ein teurer Tippfehler",
"x": "Ein Kollege wollte den Preis des Artikels 9 auf 0 setzen und hat getippt: `UPDATE artikel SET preis = 0;`",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Was ist passiert?",
"sol": "Alle neun Artikel kosten jetzt 0 Euro, weil die Bedingung fehlt.",
"solution": "SELECT * FROM artikel WHERE artikelnr = 9;"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Wie hätte er vor dem Ausführen prüfen können, welche Zeilen seine Anweisung trifft?",
"sol": "Er hätte zuerst eine Abfrage mit derselben Bedingung ausführen können: SELECT * FROM artikel WHERE artikelnr = 9; Sie zeigt genau die Zeilen, die von der Änderung betroffen wären. Erscheinen mehr Zeilen als erwartet, stimmt die Bedingung nicht."
}
],
"solution": [
{
"t": "p",
"x": "a) Alle neun Artikel kosten jetzt 0 Euro, weil die Bedingung fehlt. b) Er hätte zuerst eine Abfrage mit derselben Bedingung ausführen können: `SELECT * FROM artikel WHERE artikelnr = 9;` Sie zeigt genau die Zeilen, die von der Änderung betroffen wären. Erscheinen mehr Zeilen als erwartet, stimmt die Bedingung nicht."
}
]
}
],
"reflexion": {
"q": "Bei welcher der drei Anweisungen ist ein Fehler am gefährlichsten? Welche Gewohnheit schützt Sie davor?",
"a": "Am gefährlichsten sind UPDATE und DELETE ohne WHERE: Sie treffen alle Zeilen und lassen sich nicht rückgängig machen. Schutz: vor jeder Änderung eine Abfrage mit derselben Bedingung ausführen und das Startskript als Sicherung bereithalten."
},
"bezug": "Bildungsplan 12.2 (Änderungsabfragen: INSERT, UPDATE, DELETE)",
"bild": {
"id": "IMG-12.2-M08-01",
"alt": "Ein Aktenschrank mit Datenbank-Zylinder-Symbol und drei Werkzeugen davor: ein Plus-Stempel (einfügen), ein Stift (ändern) und ein Radiergummi (löschen).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Aktenschrank mit Datenbank-Zylinder-Symbol und drei Werkzeugen davor: ein Plus-Stempel (einfügen), ein Stift (ändern) und ein Radiergummi (löschen). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** CREATE TABLE b) Die Spalte ist der Primärschlüssel. Jeder Wert darf nur einmal vorkommen. c) Die Tabelle rechnung enthält einen Fremdschlüssel, der auf die Tabelle kunde verweist. Diese Tabelle muss schon vorhanden sein."
}
]
};
