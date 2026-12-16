window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M12"] = {
"auto": true,
"situation": "Die Kennzahlen kommen bei der Geschäftsführung gut an. Jetzt will sie die Zahlen aufgeschlüsselt sehen: Wie viele Artikel gibt es in jeder Kategorie? Wie viele Rechnungen hat jeder Kunde? Wie viel wurde von jedem Artikel verkauft? Für jede Gruppe eine eigene Abfrage zu schreiben, wäre viel zu umständlich.",
"ziel": "Am Ende der Stunde können Sie Zeilen mit GROUP BY zu Gruppen zusammenfassen und für jede Gruppe Kennzahlen berechnen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Nennen Sie die fünf Aggregatfunktionen und ihre Bedeutung."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Schreiben Sie eine Abfrage, die die Anzahl der Artikel der Kategorie Hardware liefert."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Wie viele Zeilen hat das Ergebnis einer Abfrage mit einer Aggregatfunktion?",
"accept": [
"Genau eine Zeile"
]
}
],
"info": [
{
"title": "Die Idee: Stapel bilden",
"blocks": [
{
"t": "p",
"x": "Stellen Sie sich die neun Artikel als Karteikarten vor. Sie sortieren die Karten nach der Kategorie auf drei Stapel und zählen jeden Stapel. Genau das macht GROUP BY."
},
{
"t": "code",
"code": "SELECT kategorie, COUNT(*) AS anzahl\nFROM artikel\nGROUP BY kategorie;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**kategorie**",
"**anzahl**"
],
"rows": [
[
"Dienstleistung",
"2"
],
[
"Hardware",
"4"
],
[
"Software",
"3"
]
]
},
{
"t": "ul",
"items": [
"`GROUP BY kategorie` bildet für jeden Wert der Spalte kategorie eine Gruppe.",
"Die Aggregatfunktion wird für jede Gruppe einzeln berechnet.",
"Das Ergebnis hat eine Zeile je Gruppe."
]
}
]
},
{
"title": "Mehrere Kennzahlen je Gruppe",
"blocks": [
{
"t": "code",
"code": "SELECT kategorie, COUNT(*) AS anzahl,\n       MIN(preis) AS billigster, MAX(preis) AS teuerster\nFROM artikel\nGROUP BY kategorie;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**kategorie**",
"**anzahl**",
"**billigster**",
"**teuerster**"
],
"rows": [
[
"Dienstleistung",
"2",
"59",
"680"
],
[
"Hardware",
"4",
"79.9",
"249"
],
[
"Software",
"3",
"350",
"790"
]
]
},
{
"t": "box",
"kind": "merke",
"x": "Bei GROUP BY dürfen hinter SELECT nur zwei Dinge stehen: die Spalte, nach der gruppiert wird, und Aggregatfunktionen. Die Spalte bezeichnung wäre hier ein Fehler: In einer Gruppe stehen mehrere Bezeichnungen, im Ergebnis ist aber nur Platz für eine."
}
]
},
{
"title": "Erst auswählen, dann gruppieren",
"blocks": [
{
"t": "code",
"code": "SELECT status, COUNT(*) AS anzahl\nFROM rechnung\nWHERE datum >= '2027-02-01'\nGROUP BY status;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**status**",
"**anzahl**"
],
"rows": [
[
"bezahlt",
"2"
],
[
"offen",
"5"
]
]
},
{
"t": "p",
"x": "Die Reihenfolge der Arbeit: WHERE wählt zuerst die Rechnungen ab Februar aus. Erst danach werden die Stapel gebildet. Die Reihenfolge der Teile ist fest: `SELECT … FROM … WHERE … GROUP BY … ORDER BY …;`"
}
]
},
{
"title": "Gruppen auswählen mit HAVING",
"blocks": [
{
"t": "code",
"code": "SELECT kundennr, COUNT(*) AS anzahl\nFROM rechnung\nGROUP BY kundennr\nHAVING COUNT(*) >= 2;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**kundennr**",
"**anzahl**"
],
"rows": [
[
"101",
"3"
],
[
"102",
"2"
],
[
"103",
"2"
],
[
"105",
"2"
]
]
},
{
"t": "box",
"kind": "tipp",
"x": "WHERE wählt einzelne Zeilen aus, bevor gruppiert wird. HAVING wählt ganze Gruppen aus, nachdem gruppiert wurde. Hinter HAVING steht deshalb eine Aggregatfunktion."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Stapel von Hand bilden",
"x": "Benutzen Sie das Datenblatt. Gruppieren Sie die Tabelle kunde nach dem Ort und zählen Sie.",
"items": [
{
"id": "s1",
"type": "trace",
"head": [
"**ort**",
"**anzahl**"
],
"rows": [
[
"=",
"1"
],
[
"=",
"1"
],
[
"=",
"1"
],
[
"=",
"1"
],
[
"=",
"1"
],
[
"=",
"2"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Reihenfolge der Zeilen ist beliebig."
},
{
"t": "table",
"head": [
"**ort**",
"**anzahl**"
],
"rows": [
[
"Bochum",
"1"
],
[
"Bonn",
"1"
],
[
"Dortmund",
"1"
],
[
"Düsseldorf",
"1"
],
[
"Essen",
"1"
],
[
"Köln",
"2"
]
]
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Das Ergebnis vorhersagen",
"x": "Benutzen Sie das Datenblatt. Notieren Sie das Ergebnis.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT status, COUNT(*) AS anzahl\nFROM rechnung\nGROUP BY status;"
}
]
},
{
"id": "f2",
"type": "sql",
"q": "",
"solution": "SELECT status, COUNT(*) AS anzahl\nFROM rechnung\nGROUP BY status;"
}
],
"solution": [
{
"t": "code",
"code": "SELECT status, COUNT(*) AS anzahl\nFROM rechnung\nGROUP BY status;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**status**",
"**anzahl**"
],
"rows": [
[
"bezahlt",
"5"
],
[
"offen",
"5"
]
]
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Gesucht ist die Anzahl der Rechnungen je Kunde. Ergänzen Sie die drei Lücken.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT ________________, COUNT(*) AS anzahl\nFROM rechnung\n________ ____ kundennr;"
}
]
},
{
"id": "notiz",
"type": "open",
"q": "Ihre Lösung:"
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: kundennr, GROUP BY."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Abfragen schreiben",
"x": "Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die verlangten Werte.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Anzahl der Kunden je Ort. Anzahl für Köln:",
"boxes": 2,
"solution": "SELECT ort, COUNT(*) AS anzahl FROM kunde GROUP BY ort;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Durchschnittspreis je Kategorie, auf zwei Stellen gerundet. Wert für Hardware:",
"boxes": 2,
"solution": "SELECT kategorie, ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nGROUP BY kategorie;"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "Verkaufte Gesamtmenge je Artikelnummer (Tabelle rechnungsposition). Wert für den Artikel 5:",
"boxes": 2,
"solution": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr;"
},
{
"id": "d",
"type": "sql",
"lbl": "d",
"q": "Anzahl der Positionen je Rechnung. Wert für die Rechnung 1007:",
"boxes": 2,
"solution": "SELECT rechnungsnr, COUNT(*) AS positionen\nFROM rechnungsposition\nGROUP BY rechnungsnr;"
}
],
"solution": [
{
"t": "p",
"x": "a) Köln: 2"
},
{
"t": "code",
"code": "SELECT ort, COUNT(*) AS anzahl FROM kunde GROUP BY ort;"
},
{
"t": "p",
"x": "**Ergebnis (6 Zeilen):**"
},
{
"t": "table",
"head": [
"**ort**",
"**anzahl**"
],
"rows": [
[
"Bochum",
"1"
],
[
"Bonn",
"1"
],
[
"Dortmund",
"1"
],
[
"Düsseldorf",
"1"
],
[
"Essen",
"1"
],
[
"Köln",
"2"
]
]
},
{
"t": "p",
"x": "**b)** Hardware: 161.85"
},
{
"t": "code",
"code": "SELECT kategorie, ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nGROUP BY kategorie;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**kategorie**",
"**durchschnitt**"
],
"rows": [
[
"Dienstleistung",
"369.5"
],
[
"Hardware",
"161.85"
],
[
"Software",
"543.33"
]
]
},
{
"t": "p",
"x": "**c)** Artikel 5: 48"
},
{
"t": "code",
"code": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr;"
},
{
"t": "p",
"x": "**Ergebnis (7 Zeilen):**"
},
{
"t": "table",
"head": [
"**artikelnr**",
"**gesamtmenge**"
],
"rows": [
[
"1",
"3"
],
[
"3",
"4"
],
[
"4",
"7"
],
[
"5",
"48"
],
[
"6",
"10"
],
[
"7",
"5"
],
[
"8",
"2"
]
]
},
{
"t": "p",
"x": "**d)** Rechnung 1007: 3"
},
{
"t": "code",
"code": "SELECT rechnungsnr, COUNT(*) AS positionen\nFROM rechnungsposition\nGROUP BY rechnungsnr;"
},
{
"t": "p",
"x": "**Ergebnis (10 Zeilen), hier die ersten 4:**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**positionen**"
],
"rows": [
[
"1001",
"3"
],
[
"1002",
"2"
],
[
"1003",
"1"
],
[
"1004",
"3"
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
"q": "`SELECT kategorie, COUNT(*) FROM artikel;`",
"solution": "SELECT kategorie, COUNT(*) FROM artikel GROUP BY kategorie;",
"starter": "SELECT kategorie, COUNT(*) FROM artikel;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "`SELECT bezeichnung, COUNT(*) FROM artikel GROUP BY kategorie;`",
"solution": "SELECT kategorie, COUNT(*) FROM artikel GROUP BY kategorie;",
"starter": "SELECT bezeichnung, COUNT(*) FROM artikel GROUP BY kategorie;"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`SELECT ort, COUNT(*) FROM kunde GROUP ort;`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) GROUP BY fehlt. Richtig: `SELECT kategorie, COUNT(*) FROM artikel GROUP BY kategorie;`",
"b) Hinter SELECT steht bezeichnung, gruppiert wird aber nach kategorie. Richtig: `SELECT kategorie, COUNT(*) FROM artikel GROUP BY kategorie;`",
"c) Das Wort BY fehlt. Richtig: `GROUP BY ort`"
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Von der Frage zur Abfrage",
"x": "Die Geschäftsführung fragt: „Von welchem Artikel wurde die größte Menge verkauft?“ Schreiben Sie eine Abfrage, die die Gesamtmenge je Artikelnummer zeigt, die größte Menge zuerst. Tipp: Am Ende steht `ORDER BY SUM(menge) DESC`.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Artikelnummer mit der größten Menge:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Artikelnummer mit der größten Menge: 5 (Wartungsvertrag, 48 Monate)."
},
{
"t": "code",
"code": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr\nORDER BY SUM(menge) DESC;"
},
{
"t": "p",
"x": "**Ergebnis (7 Zeilen), hier die ersten 3:**"
},
{
"t": "table",
"head": [
"**artikelnr**",
"**gesamtmenge**"
],
"rows": [
[
"5",
"48"
],
[
"6",
"10"
],
[
"4",
"7"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Nur große Gruppen",
"x": "Welche Artikel wurden insgesamt mindestens fünfmal verkauft? Zeigen Sie Artikelnummer und Gesamtmenge. Zeilen im Ergebnis:",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"boxes": 2,
"solution": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr\nHAVING SUM(menge) >= 5;"
}
],
"solution": [
{
"t": "p",
"x": "4 Zeilen"
},
{
"t": "code",
"code": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr\nHAVING SUM(menge) >= 5;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**artikelnr**",
"**gesamtmenge**"
],
"rows": [
[
"4",
"7"
],
[
"5",
"48"
],
[
"6",
"10"
],
[
"7",
"5"
]
]
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "WHERE oder HAVING?",
"x": "Welche Kategorien haben einen Durchschnittspreis von mehr als 200 Euro?",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Schreiben Sie die Abfrage.",
"solution": "SELECT kategorie, ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nGROUP BY kategorie\nHAVING AVG(preis) > 200;"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Erklären Sie, warum die Bedingung hier nicht hinter WHERE stehen kann."
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "SELECT kategorie, ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nGROUP BY kategorie\nHAVING AVG(preis) > 200;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**kategorie**",
"**durchschnitt**"
],
"rows": [
[
"Dienstleistung",
"369.5"
],
[
"Software",
"543.33"
]
]
},
{
"t": "p",
"x": "**b)** Den Durchschnittspreis einer Kategorie gibt es erst, nachdem die Gruppen gebildet wurden. WHERE wird vorher geprüft, und zwar für jede einzelne Zeile. Eine einzelne Zeile hat keinen Durchschnitt. Bedingungen für ganze Gruppen stehen deshalb hinter HAVING."
}
]
}
],
"reflexion": {
"q": "Erklären Sie GROUP BY jemandem, der die Stunde verpasst hat, mit dem Bild der Kartenstapel.",
"a": "Erwartet wird sinngemäß: Alle Zeilen werden nach dem Wert einer Spalte auf Stapel sortiert. Für jeden Stapel wird gezählt oder gerechnet. Im Ergebnis steht für jeden Stapel genau eine Zeile: der Name des Stapels und die Kennzahl."
},
"bezug": "Bildungsplan 12.2 (Auswahlabfragen mit SELECT: Gruppierung)",
"bild": {
"id": "IMG-12.2-M12-01",
"alt": "Spielkarten werden nach Farben auf Stapel sortiert.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Spielkarten werden nach Farben auf Stapel sortiert. Über jedem Stapel schwebt ein kleines Balkendiagramm. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** COUNT zählt Zeilen, SUM bildet die Summe, AVG den Durchschnitt, MIN liefert den kleinsten und MAX den größten Wert. b) `SELECT COUNT(*) FROM artikel WHERE kategorie = 'Hardware';` c) Genau eine Zeile."
}
]
};
