window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M08"] = {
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
"x": "Alle führen gemeinsam das Startskript aus. Dann am Beamer: Kunde einfügen, mit SELECT kontrollieren, doppelte Kundennummer versuchen (Fehlermeldung lesen), Umzug mit UPDATE, Löschen mit DELETE. Zum Schluss absichtlich UPDATE artikel SET preis = 0; ausführen und die Tabelle zeigen. Danach das Startskript neu ausführen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgaben 4 bis 6 am Rechner."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 b besprechen, Reflexionsfrage."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M08-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Anweisungen lesen**. Beschreiben Sie in einem Satz, was die Anweisung bewirkt.\na) `INSERT INTO artikel (artikelnr, bezeichnung, kategorie, preis) VALUES (10, 'Kundendisplay', 'Hardware', 99.00);`\nb) `UPDATE artikel SET preis = 139.50 WHERE artikelnr = 6;`\nc) `DELETE FROM artikel WHERE artikelnr = 9;`\nd) `UPDATE rechnung SET status = 'bezahlt';`",
"loesung": "a) Der neue Artikel 10 (Kundendisplay, Hardware, 99.00 Euro) wird in die Tabelle artikel eingefügt. b) Der Preis des Artikels 6 wird auf 139.50 Euro geändert. c) Der Artikel 9 wird gelöscht. d) Der Status aller Rechnungen wird auf bezahlt gesetzt, weil die Bedingung mit WHERE fehlt.",
"eh": [
{
"p": 1,
"x": "a) Der neue Artikel 10 (Kundendisplay, Hardware, 99.00 Euro) wird in die Tabelle artikel eingefügt."
},
{
"p": 1,
"x": "b) Der Preis des Artikels 6 wird auf 139.50 Euro geändert."
},
{
"p": 1,
"x": "c) Der Artikel 9 wird gelöscht."
},
{
"p": 1,
"x": "d) Der Status aller Rechnungen wird auf bezahlt gesetzt, weil die Bedingung mit WHERE fehlt."
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M08-A2",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Der neue Kunde 109 heißt Eiscafé Venezia und sitzt in 45127 Essen. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: INTO, VALUES, 'Eiscafé Venezia' und das Semikolon.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "INSERT _____ kunde (kundennr, firma, plz, ort)\n_____ (109, _____, '45127', 'Essen')_____",
"lines": false
},
{
"id": "12.2-M08-A3",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Die Schreibweise der Werte**. Richtig oder falsch? Berichtigen Sie die falschen Schreibweisen.\na) Ort: Köln\nb) Preis: 129,50\nc) Datum: '2027-04-06'\nd) Datum: 06.04.2027\ne) Menge: 3",
"loesung": "a) falsch, richtig ist 'Köln' b) falsch, richtig ist 129.50 c) richtig d) falsch, richtig ist '2027-04-06' e) richtig",
"eh": [
{
"p": 1,
"x": "a) falsch, richtig ist 'Köln'"
},
{
"p": 1,
"x": "b) falsch, richtig ist 129.50"
},
{
"p": 1,
"x": "c) richtig"
},
{
"p": 1,
"x": "d) falsch, richtig ist '2027-04-06'"
},
{
"p": 1,
"x": "e) richtig"
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-M08-A4",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Eine neue Rechnung erfassen**. Führen Sie das Startskript aus. Schreiben Sie dann die drei Anweisungen, führen Sie sie aus und notieren Sie sie.\na) Fügen Sie den Kunden 109 aus Aufgabe 2 ein.\nb) Der Kunde 109 erhält am 06.04.2027 die Rechnung 1011. Sie ist noch offen.\nc) Auf der Rechnung 1011 stehen 2 Stück des Artikels 6.",
"loesung": "Die Reihenfolge ist wichtig: erst der Kunde, dann die Rechnung, dann die Position. Kontrolle: **Ergebnis (1 Zeile):**",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"lcode": "INSERT INTO kunde (kundennr, firma, plz, ort)\nVALUES (109, 'Eiscafé Venezia', '45127', 'Essen');\n\nINSERT INTO rechnung (rechnungsnr, datum, status, kundennr)\nVALUES (1011, '2027-04-06', 'offen', 109);\n\nINSERT INTO rechnungsposition (rechnungsnr, artikelnr, menge)\nVALUES (1011, 6, 2);"
},
{
"id": "12.2-M08-A5",
"afb": "II",
"p": 7,
"type": "open",
"q": "**Daten ändern**. Schreiben Sie die Anweisungen und führen Sie sie nacheinander aus.\na) Der Barcode-Scanner (Artikel 6) kostet ab sofort 139.50 Euro.\nb) Die Rechnung 1005 ist bezahlt.\nc) Alle Artikel der Kategorie Hardware werden um 10 Euro teurer. Tipp: `SET preis = preis + 10`\nd) Kontrolle: Wie viel kostet der Etikettendrucker jetzt?                       Und der Barcode-Scanner?",
"loesung": "**d)** Der Etikettendrucker kostet jetzt 259 Euro, der Barcode-Scanner 149.50 Euro (erst 139.50, dann 10 Euro mehr). Kontrolle: **Ergebnis (4 Zeilen):** Erklärung zu c): Rechts vom Gleichheitszeichen steht der alte Preis. Für jede Hardware-Zeile wird der neue Preis aus dem alten berechnet.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "d) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true,
"lcode": "UPDATE artikel SET preis = 139.50 WHERE artikelnr = 6;\n\nUPDATE rechnung SET status = 'bezahlt' WHERE rechnungsnr = 1005;\n\nUPDATE artikel SET preis = preis + 10 WHERE kategorie = 'Hardware';"
},
{
"id": "12.2-M08-A6",
"afb": "II",
"p": 8,
"type": "open",
"q": "**Daten löschen**. \na) Der Kunde 107 hat nie etwas gekauft und wird gelöscht. Schreiben Sie die Anweisung.\nb) Die Rechnung 1009 wird storniert. Sie hat eine Rechnungsposition. In welcher Reihenfolge muss gelöscht werden? Schreiben Sie beide Anweisungen auf und begründen Sie die Reihenfolge.",
"loesung": "a) **b)** Zuerst die Position, dann die Rechnung: Begründung: Die Rechnungsposition verweist mit ihrem Fremdschlüssel auf die Rechnung. Solange es die Position gibt, lehnt das Datenbanksystem das Löschen der Rechnung ab. Sonst bliebe eine Position zurück, die zu keiner Rechnung gehört.",
"eh": [
{
"p": 4,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "DELETE FROM kunde WHERE kundennr = 107;"
},
{
"id": "12.2-M08-A7",
"afb": "III",
"p": 3,
"type": "open",
"q": "**Fehlermeldungen deuten**. Jede Anweisung wird vom Datenbanksystem abgelehnt. Nennen Sie die Regel, die verletzt wird.\na) `INSERT INTO artikel (artikelnr, bezeichnung, kategorie, preis) VALUES (3, 'Kassensystem Profi', 'Software', 890.00);`\nb) `INSERT INTO rechnungsposition (rechnungsnr, artikelnr, menge) VALUES (1001, 77, 1);`\nc) `INSERT INTO kunde (kundennr, plz, ort) VALUES (110, '50667', 'Köln');`",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M08-A8",
"afb": "III",
"p": 5,
"type": "open",
"q": "**Ein teurer Tippfehler**. Ein Kollege wollte den Preis des Artikels 9 auf 0 setzen und hat getippt: `UPDATE artikel SET preis = 0;`\na) Was ist passiert?\nb) Wie hätte er vor dem Ausführen prüfen können, welche Zeilen seine Anweisung trifft?",
"loesung": "a) Alle neun Artikel kosten jetzt 0 Euro, weil die Bedingung fehlt. b) Er hätte zuerst eine Abfrage mit derselben Bedingung ausführen können: `SELECT * FROM artikel WHERE artikelnr = 9;` Sie zeigt genau die Zeilen, die von der Änderung betroffen wären. Erscheinen mehr Zeilen als erwartet, stimmt die Bedingung nicht.",
"eh": [
{
"p": 4,
"x": "a) Alle neun Artikel kosten jetzt 0 Euro, weil die Bedingung fehlt."
},
{
"p": 1,
"x": "b) Er hätte zuerst eine Abfrage mit derselben Bedingung ausführen können: SELECT * FROM artikel WHERE artikelnr = 9; Sie zeigt genau die Zeilen, die von der Änderung betroffen wären. Erscheinen mehr Zeilen als erwartet, stimmt die Bedingung nicht."
}
],
"space": 100,
"auto": true
}
],
"ziel": "Die Lernenden fügen Datensätze mit INSERT ein, ändern sie mit UPDATE, löschen sie mit DELETE und begründen die Bedeutung der WHERE-Bedingung.",
"kopien": "Blatt M08 für alle. Das Datenblatt mit den vier Tabellen (Seite „Die Datenbank wheresoft auf einen Blick“ aus dem Vorspann der Materialdatei) einmal für jede Person. Es wird bis Blatt M14 gebraucht.",
"vorbereitung": "Die Datei wheresoft_start.sql aus dem Anhang dieser Lösungsdatei in Moodle ablegen. Am Schulrechner prüfen, ob das Werkzeug das ganze Skript in einem Durchgang ausführt.",
"stolpersteine": "WHERE vergessen. Doppelte statt einfache Anführungszeichen. Datum in deutscher Schreibweise. Reihenfolge beim Einfügen (erst Kunde, dann Rechnung, dann Position) und beim Löschen (umgekehrt).",
"hinweise": [
"**Hinweis zu SQLite:** Fremdschlüssel werden nur nach `PRAGMA foreign_keys = ON;` geprüft. Ob diese Einstellung zwischen zwei Ausführungen erhalten bleibt, hängt vom Werkzeug ab. Sicher ist: die Zeile jedes Mal mit ausführen. Die Meldungen im Blatt stammen aus SQLite. MySQL meldet dieselben Verstöße mit anderen Worten (Duplicate entry, Cannot add or update a child row)."
]
};
