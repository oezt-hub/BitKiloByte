window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M11"] = {
"auto": true,
"situation": "Für den Monatsbericht braucht die Geschäftsführung der wheresoft GmbH Kennzahlen: Wie viele Kunden haben wir? Was kostet unser teuerster Artikel? Wie viele Rechnungen sind noch offen? Gefragt sind keine Listen, sondern einzelne Zahlen.",
"ziel": "Am Ende der Stunde können Sie mit COUNT, SUM, AVG, MIN und MAX Kennzahlen aus einer Tabelle berechnen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie eine Abfrage, die Bezeichnung und Preis aller Hardware-Artikel zeigt."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was bewirkt `WHERE status = 'offen'`?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welche Funktionen der Tabellenkalkulation kennen Sie für Summe, Mittelwert und Anzahl?"
}
],
"info": [
{
"title": "Zählen mit COUNT",
"blocks": [
{
"t": "code",
"code": "SELECT COUNT(*) AS anzahl\nFROM kunde;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**anzahl**"
],
"rows": [
[
"7"
]
]
},
{
"t": "ul",
"items": [
"`COUNT(*)` zählt die Zeilen.",
"Mit `AS anzahl` bekommt die Ergebnisspalte einen Namen.",
"Das Ergebnis ist immer genau eine Zeile mit einer Zahl."
]
}
]
},
{
"title": "Rechnen mit SUM, AVG, MIN und MAX",
"blocks": [
{
"t": "table",
"head": [
"**Funktion**",
"**Bedeutung**"
],
"rows": [
[
"`COUNT(*)`",
"Anzahl der Zeilen"
],
[
"`SUM(spalte)`",
"Summe aller Werte der Spalte"
],
[
"`AVG(spalte)`",
"Durchschnitt (englisch: average)"
],
[
"`MIN(spalte)`",
"kleinster Wert"
],
[
"`MAX(spalte)`",
"größter Wert"
]
]
},
{
"t": "code",
"code": "SELECT MIN(preis) AS kleinster, MAX(preis) AS groesster,\n       ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**kleinster**",
"**groesster**",
"**durchschnitt**"
],
"rows": [
[
"59",
"790",
"335.16"
]
]
},
{
"t": "p",
"x": "`ROUND(wert, 2)` rundet auf zwei Stellen hinter dem Komma."
}
]
},
{
"title": "Erst auswählen, dann zusammenfassen",
"blocks": [
{
"t": "p",
"x": "Mit WHERE werden zuerst die Zeilen ausgewählt. Danach fasst die Funktion nur diese Zeilen zusammen."
},
{
"t": "code",
"code": "SELECT COUNT(*) AS offene_rechnungen\nFROM rechnung\nWHERE status = 'offen';"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**offene_rechnungen**"
],
"rows": [
[
"5"
]
]
},
{
"t": "code",
"code": "SELECT SUM(menge) AS verkaufte_scanner\nFROM rechnungsposition\nWHERE artikelnr = 6;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**verkaufte_scanner**"
],
"rows": [
[
"10"
]
]
},
{
"t": "box",
"kind": "merke",
"x": "Eine Aggregatfunktion fasst viele Zeilen zu einem einzigen Wert zusammen. Reihenfolge der Arbeit: erst FROM (Tabelle), dann WHERE (Zeilen auswählen), dann die Funktion (zusammenfassen)."
},
{
"t": "box",
"kind": "achtung",
"x": "Mischen Sie hinter SELECT keine normalen Spalten mit Aggregatfunktionen. `SELECT bezeichnung, MAX(preis) FROM artikel;` ist in Standard-SQL ein Fehler: Die Funktion liefert eine Zeile, die Spalte bezeichnung neun."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Die passende Funktion",
"x": "Schreiben Sie COUNT, SUM, AVG, MIN oder MAX dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Wie viele Artikel führt die wheresoft GmbH?",
"sol": "COUNT",
"accept": [
"COUNT"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Was kostet der billigste Artikel?",
"sol": "MIN",
"accept": [
"MIN"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Wie viele Stück wurden insgesamt verkauft?",
"sol": "SUM",
"accept": [
"SUM"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Was kostet ein Artikel im Durchschnitt?",
"sol": "AVG",
"accept": [
"AVG"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Was kostet der teuerste Hardware-Artikel?",
"sol": "MAX",
"accept": [
"MAX"
]
}
],
"solution": [
{
"t": "p",
"x": "a) COUNT b) MIN c) SUM d) AVG e) MAX"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Das Ergebnis vorhersagen",
"x": "Benutzen Sie das Datenblatt.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "`SELECT COUNT(*) FROM artikel WHERE kategorie = 'Hardware';`",
"sol": "4",
"num": 4.0
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "`SELECT MAX(preis) FROM artikel WHERE kategorie = 'Hardware';`",
"sol": "249",
"num": 249.0
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "`SELECT MIN(preis) FROM artikel;`",
"sol": "59",
"num": 59.0
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "`SELECT COUNT(*) FROM rechnung WHERE kundennr = 102;`",
"sol": "2",
"num": 2.0
}
],
"solution": [
{
"t": "p",
"x": "a) 4 b) 249 c) 59 d) 2"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Gesucht ist die Anzahl der Kunden aus Köln. Die Ergebnisspalte soll koelner_kunden heißen. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "SELECT ⟦⟧(*) ⟦⟧ koelner_kunden\nFROM ⟦⟧\nWHERE ort = ⟦⟧;",
"gaps": [
[
"COUNT"
],
[
"AS"
],
[
"kunde"
],
[
"'Köln'"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: COUNT, AS, kunde, 'Köln'."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Kennzahlen berechnen",
"x": "Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie das Ergebnis.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Anzahl aller Artikel:",
"boxes": 2,
"solution": "SELECT COUNT(*) AS anzahl FROM artikel;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Höchster Preis aller Artikel:",
"boxes": 2,
"solution": "SELECT MAX(preis) AS hoechster_preis FROM artikel;"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "Durchschnittspreis der Software, auf zwei Stellen gerundet:",
"boxes": 2,
"solution": "SELECT ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nWHERE kategorie = 'Software';"
},
{
"id": "d",
"type": "sql",
"lbl": "d",
"q": "Anzahl der Rechnungen des Kunden 101:",
"boxes": 2,
"solution": "SELECT COUNT(*) AS anzahl FROM rechnung WHERE kundennr = 101;"
},
{
"id": "e",
"type": "sql",
"lbl": "e",
"q": "Gesamtmenge, die vom Artikel 4 (Schulung) verkauft wurde:",
"boxes": 2,
"solution": "SELECT SUM(menge) AS schulungstage FROM rechnungsposition WHERE artikelnr = 4;"
}
],
"solution": [
{
"t": "p",
"x": "a) 9"
},
{
"t": "code",
"code": "SELECT COUNT(*) AS anzahl FROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**anzahl**"
],
"rows": [
[
"9"
]
]
},
{
"t": "p",
"x": "**b)** 790"
},
{
"t": "code",
"code": "SELECT MAX(preis) AS hoechster_preis FROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**hoechster_preis**"
],
"rows": [
[
"790"
]
]
},
{
"t": "p",
"x": "**c)** 543.33"
},
{
"t": "code",
"code": "SELECT ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nWHERE kategorie = 'Software';"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**durchschnitt**"
],
"rows": [
[
"543.33"
]
]
},
{
"t": "p",
"x": "**d)** 3"
},
{
"t": "code",
"code": "SELECT COUNT(*) AS anzahl FROM rechnung WHERE kundennr = 101;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**anzahl**"
],
"rows": [
[
"3"
]
]
},
{
"t": "p",
"x": "**e)** 7"
},
{
"t": "code",
"code": "SELECT SUM(menge) AS schulungstage FROM rechnungsposition WHERE artikelnr = 4;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**schulungstage**"
],
"rows": [
[
"7"
]
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Jede Abfrage enthält einen Fehler. Berichtigen Sie.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "`SELECT COUNT FROM kunde;`",
"solution": "SELECT COUNT(*) FROM kunde;",
"starter": "SELECT COUNT FROM kunde;"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`SELECT AVG(preis) FROM artikel WHERE kategorie = Hardware;`"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "`SELECT MAX(preis FROM artikel;`",
"solution": "SELECT MAX(preis) FROM artikel;",
"starter": "SELECT MAX(preis FROM artikel;"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Die Klammern fehlen: `SELECT COUNT(*) FROM kunde;`",
"b) Der Text braucht Anführungszeichen: `WHERE kategorie = 'Hardware'`",
"c) Die schließende Klammer fehlt: `SELECT MAX(preis) FROM artikel;`"
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Zwei Fragen der Geschäftsführung",
"x": "",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Wie viele Rechnungen wurden im März 2027 geschrieben? Ergebnis:",
"boxes": 2,
"solution": "SELECT COUNT(*) AS anzahl\nFROM rechnung\nWHERE datum >= '2027-03-01' AND datum <= '2027-03-31';"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Wie viele Artikel kosten mehr als der Durchschnittspreis aller Artikel? Lösen Sie in zwei Schritten: erst den Durchschnitt berechnen, dann zählen. Ergebnis:",
"boxes": 2,
"solution": "SELECT COUNT(*) AS anzahl FROM artikel WHERE preis > 335.16;"
}
],
"solution": [
{
"t": "p",
"x": "a) 4"
},
{
"t": "code",
"code": "SELECT COUNT(*) AS anzahl\nFROM rechnung\nWHERE datum >= '2027-03-01' AND datum <= '2027-03-31';"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**anzahl**"
],
"rows": [
[
"4"
]
]
},
{
"t": "p",
"x": "**b)** 4. Schritt 1 liefert den Durchschnitt 335.16 (siehe Informationsteil). Schritt 2 zählt die teureren Artikel:"
},
{
"t": "code",
"code": "SELECT COUNT(*) AS anzahl FROM artikel WHERE preis > 335.16;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**anzahl**"
],
"rows": [
[
"4"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Verkaufszahlen",
"x": "",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Wie viele Stück wurden insgesamt verkauft (über alle Rechnungen und Artikel)? Ergebnis:",
"boxes": 2,
"solution": "SELECT SUM(menge) AS verkaufte_stueck FROM rechnungsposition;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Wie viele verschiedene Artikel wurden mindestens einmal verkauft? Tipp: `COUNT(DISTINCT spalte)` zählt jeden Wert nur einmal. Ergebnis:",
"boxes": 2,
"solution": "SELECT COUNT(DISTINCT artikelnr) AS verkaufte_artikel FROM rechnungsposition;"
}
],
"solution": [
{
"t": "p",
"x": "a) 79"
},
{
"t": "code",
"code": "SELECT SUM(menge) AS verkaufte_stueck FROM rechnungsposition;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**verkaufte_stueck**"
],
"rows": [
[
"79"
]
]
},
{
"t": "p",
"x": "**b)** 7"
},
{
"t": "code",
"code": "SELECT COUNT(DISTINCT artikelnr) AS verkaufte_artikel FROM rechnungsposition;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**verkaufte_artikel**"
],
"rows": [
[
"7"
]
]
},
{
"t": "p",
"x": "Erklärung: Von neun Artikeln wurden sieben mindestens einmal verkauft. Die Artikel 2 und 9 stehen auf keiner Rechnung."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Rechnen im Ergebnis",
"x": "Hinter SELECT darf gerechnet werden. Berechnen Sie den Bruttopreis des teuersten Artikels (Preis mal 1.19), gerundet auf zwei Stellen. Ergebnis:",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"boxes": 2,
"solution": "SELECT ROUND(MAX(preis) * 1.19, 2) AS bruttopreis FROM artikel;"
}
],
"solution": [
{
"t": "p",
"x": "940.1"
},
{
"t": "code",
"code": "SELECT ROUND(MAX(preis) * 1.19, 2) AS bruttopreis FROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**bruttopreis**"
],
"rows": [
[
"940.1"
]
]
}
]
}
],
"reflexion": {
"q": "Warum kann die Datenbank die Frage „Was kostet der teuerste Artikel?“ mit einer Aggregatfunktion beantworten, die Frage „Wie heißt der teuerste Artikel?“ aber nicht so einfach?",
"a": "MAX liefert nur einen Wert, nämlich die größte Zahl der Spalte preis. Die Bezeichnung steht in einer anderen Spalte derselben Zeile. Die Funktion merkt sich nicht, aus welcher Zeile der Wert stammt. Man braucht eine zweite Abfrage, zum Beispiel `SELECT bezeichnung FROM artikel WHERE preis = 790;`"
},
"bezug": "Bildungsplan 12.2 (Auswahlabfragen mit SELECT: Aggregatfunktionen)",
"bild": {
"id": "IMG-12.2-M11-01",
"alt": "Viele kleine Belege fließen in einen Trichter.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Viele kleine Belege fließen in einen Trichter. Unten kommt eine einzige große Kachel mit einem Diagramm-Symbol heraus (Kennzahl). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Hardware';` b) Es werden nur die Rechnungen ausgewählt, die noch offen sind. c) SUMME, MITTELWERT und ANZAHL."
}
]
};
