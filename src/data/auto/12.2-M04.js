window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M04"] = {
"auto": true,
"situation": "Das ER-Modell der wheresoft GmbH hängt als Plakat im Büro der Entwicklung. Eine Datenbank kennt aber keine Rauten und Ovale. Sie kennt nur Tabellen. Der Plan muss deshalb in Tabellen übersetzt werden. Dafür gibt es feste Regeln, die immer gleich angewendet werden.",
"ziel": "Am Ende der Stunde können Sie ein ER-Modell nach drei Regeln in ein Relationenmodell überführen und Primärschlüssel und Fremdschlüssel richtig kennzeichnen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Kardinalität hat die Beziehung zwischen Kunde und Rechnung? Welche die Beziehung zwischen Rechnung und Artikel?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was ist ein Beziehungsattribut? Nennen Sie das Beispiel aus dem Modell der wheresoft GmbH."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was bedeuten die Unterstreichung und der Pfeil in der Schreibweise rechnung(rechnungsnr, datum, ↑kundennr)?"
}
],
"info": [
{
"title": "Das Relationenmodell",
"blocks": [
{
"t": "p",
"x": "Das **Relationenmodell** ist die Liste aller Tabellen in Kurzschreibweise: Tabellenname, in Klammern die Attribute, Primärschlüssel unterstrichen, Fremdschlüssel mit Pfeil. Ausgangspunkt ist das ER-Modell von Blatt M03."
},
{
"t": "pic",
"src": "img/doc/12.2-M04-2.png",
"alt": "Abbildung 2 zu 12.2-M04",
"key": "P2"
}
]
},
{
"title": "Regel 1: Jeder Entitätstyp wird eine Tabelle",
"blocks": [
{
"t": "p",
"x": "Die Attribute werden zu Spalten. Das Schlüsselattribut wird zum Primärschlüssel."
},
{
"t": "ul",
"items": [
"kunde(kundennr, firma, plz, ort)",
"artikel(artikelnr, bezeichnung, kategorie, preis)",
"rechnung(rechnungsnr, datum, status) – noch nicht fertig, siehe Regel 2"
]
}
]
},
{
"title": "Regel 2: Bei 1:n wandert der Schlüssel zur n-Seite",
"blocks": [
{
"t": "p",
"x": "Eine 1:n-Beziehung bekommt keine eigene Tabelle. Der Primärschlüssel der 1-Seite wird als Fremdschlüssel in die Tabelle der n-Seite aufgenommen."
},
{
"t": "ul",
"items": [
"Kunde (1) erhält Rechnung (n): Die kundennr kommt als Fremdschlüssel in die Tabelle rechnung.",
"rechnung(rechnungsnr, datum, status, ↑kundennr)"
]
},
{
"t": "box",
"kind": "tipp",
"x": "Eselsbrücke: Jede Rechnung muss wissen, zu welchem Kunden sie gehört. Also braucht die Rechnung die Kundennummer. Umgekehrt ginge es nicht: In ein Feld der Tabelle kunde passen nicht mehrere Rechnungsnummern."
}
]
},
{
"title": "Regel 3: Eine n:m-Beziehung wird eine eigene Tabelle",
"blocks": [
{
"t": "p",
"x": "Die neue Tabelle heißt Beziehungstabelle. Sie enthält die Primärschlüssel beider Seiten als Fremdschlüssel. Beide zusammen bilden den Primärschlüssel der Beziehungstabelle. Beziehungsattribute kommen dazu."
},
{
"t": "ul",
"items": [
"Rechnung (n) enthält Artikel (m) mit dem Beziehungsattribut menge",
"rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)"
]
},
{
"t": "p",
"x": "So sieht die Beziehungstabelle mit Daten aus (Ausschnitt):"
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
"1001",
"3",
"1"
],
[
"1001",
"4",
"2"
],
[
"1001",
"5",
"12"
],
[
"1002",
"6",
"3"
]
]
},
{
"t": "p",
"x": "Die Rechnungsnummer 1001 kommt mehrfach vor, die Artikelnummer auch. Erst die Kombination aus beiden ist eindeutig. Deshalb besteht der Primärschlüssel aus zwei Attributen. Man nennt ihn **zusammengesetzten Primärschlüssel**."
}
]
},
{
"title": "Das fertige Relationenmodell der wheresoft GmbH",
"blocks": [
{
"t": "ul",
"items": [
"kunde(kundennr, firma, plz, ort)",
"artikel(artikelnr, bezeichnung, kategorie, preis)",
"rechnung(rechnungsnr, datum, status, ↑kundennr)",
"rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)"
]
},
{
"t": "box",
"kind": "merke",
"x": "Regel 1: Entitätstyp wird Tabelle. Regel 2: Bei 1:n kommt der Primärschlüssel der 1-Seite als Fremdschlüssel in die Tabelle der n-Seite. Regel 3: Eine n:m-Beziehung wird eine eigene Tabelle mit den Schlüsseln beider Seiten."
},
{
"t": "box",
"kind": "tipp",
"x": "Bei einer 1:1-Beziehung gilt Regel 2 entsprechend. Der Fremdschlüssel kommt in eine der beiden Tabellen. Welche das ist, darf man frei wählen."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Die Regeln zuordnen",
"x": "Welche Regel wurde angewendet? Schreiben Sie Regel 1, Regel 2 oder Regel 3 dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Aus dem Entitätstyp Artikel wird die Tabelle artikel.",
"sol": "Regel 1",
"accept": [
"Regel 1"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "In der Tabelle rechnung steht der Fremdschlüssel kundennr.",
"sol": "Regel 2",
"accept": [
"Regel 2"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Es gibt die Tabelle rechnungsposition.",
"sol": "Regel 3",
"accept": [
"Regel 3"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Das Attribut menge steht in der Tabelle rechnungsposition.",
"sol": "Regel 3",
"accept": [
"Regel 3"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Regel 1 b) Regel 2 c) Regel 3 d) Regel 3"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Lückentext",
"x": "Das ER-Modell lautet: Ein Lieferant (lieferantnr, firma, ort) liefert mehrere Artikel (artikelnr, bezeichnung, preis). Jeder Artikel kommt von genau einem Lieferanten. Ergänzen Sie das Relationenmodell.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "lieferant(                                 , firma,                                  )",
"sol": "lieferant(lieferantnr, firma, ort)",
"accept": [
"lieferant"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "artikel(                                 , bezeichnung, preis, ↑                                 )",
"sol": "artikel(artikelnr, bezeichnung, preis, ↑lieferantnr). Erklärung: Lieferant ist die 1-Seite. Sein Primärschlüssel kommt als Fremdschlüssel in die Tabelle der n-Seite, also in artikel.",
"accept": [
"artikel"
]
}
],
"solution": [
{
"t": "p",
"x": "a) lieferant(lieferantnr, firma, ort) b) artikel(artikelnr, bezeichnung, preis, ↑lieferantnr). Erklärung: Lieferant ist die 1-Seite. Sein Primärschlüssel kommt als Fremdschlüssel in die Tabelle der n-Seite, also in artikel."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Schlüssel erkennen",
"x": "Betrachten Sie das fertige Relationenmodell aus Abschnitt 5.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Tabellen enthalten einen Fremdschlüssel?",
"sol": "rechnung (kundennr) und rechnungsposition (rechnungsnr und artikelnr)."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welche Tabelle hat einen zusammengesetzten Primärschlüssel?",
"sol": "rechnungsposition",
"accept": [
"rechnungsposition"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Auf welche Tabelle verweist der Fremdschlüssel artikelnr?",
"sol": "Auf die Tabelle artikel."
}
],
"solution": [
{
"t": "p",
"x": "a) rechnung (kundennr) und rechnungsposition (rechnungsnr und artikelnr). b) rechnungsposition c) Auf die Tabelle artikel."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Schulungen buchen",
"x": "Überführen Sie das ER-Modell von Blatt M03, Aufgabe 3 in ein Relationenmodell: Kunde (kundennr, firma) bucht Kurs (kursnr, titel, tagespreis). Die Beziehung ist eine n:m-Beziehung mit dem Beziehungsattribut teilnehmerzahl. Notieren Sie alle Tabellen in Kurzschreibweise und nennen Sie zu jeder Tabelle die Regel.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"kunde(kundennr, firma) – Regel 1",
"kurs(kursnr, titel, tagespreis) – Regel 1",
"buchung(↑kundennr, ↑kursnr, teilnehmerzahl) – Regel 3"
]
},
{
"t": "p",
"x": "Der Name der Beziehungstabelle ist frei wählbar. Üblich ist ein Substantiv zum Verb der Beziehung (bucht wird zu buchung)."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Ein Kollege hat das Modell der wheresoft GmbH so überführt. Jede Zeile enthält einen Fehler. Beschreiben Sie den Fehler und die Folge.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "kunde(kundennr, firma, plz, ort, ↑rechnungsnr)"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "rechnung(datum, status, ↑kundennr)"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Der Fremdschlüssel steht auf der falschen Seite. In ein Feld passt nur eine Rechnungsnummer. Ein Kunde könnte so nur eine einzige Rechnung haben, oder er müsste für jede Rechnung noch einmal eingetragen werden (Redundanz). Richtig: Die kundennr kommt als Fremdschlüssel in die Tabelle rechnung.",
"b) Der Primärschlüssel rechnungsnr fehlt. Die Rechnungen lassen sich nicht eindeutig unterscheiden, und die Tabelle rechnungsposition kann nicht auf eine Rechnung verweisen. Richtig: rechnung(rechnungsnr, datum, status, ↑kundennr).",
"c) Der Primärschlüssel ist unvollständig: Nur rechnungsnr ist unterstrichen. Dann dürfte jede Rechnungsnummer nur einmal vorkommen, jede Rechnung hätte nur eine Position. Richtig: Beide Fremdschlüssel bilden zusammen den Primärschlüssel."
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Tabellen mit Daten füllen",
"x": "Die Rechnung 1004 vom 03.02.2027 (Status bezahlt) geht an den Kunden 103. Sie enthält je ein Stück der Artikel 3, 6 und 8. Tragen Sie die Daten ein.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "**rechnung**"
}
]
},
{
"id": "s2",
"type": "trace",
"head": [
"**rechnungsnr**",
"**datum**",
"**status**",
"**kundennr**"
],
"rows": [
[
"=",
"03.02.2027",
"bezahlt",
"103"
]
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "**rechnungsposition**"
}
]
},
{
"id": "s4",
"type": "trace",
"head": [
"**rechnungsnr**",
"**artikelnr**",
"**menge**"
],
"rows": [
[
"=",
"3",
"1"
],
[
"=",
"6",
"1"
],
[
"=",
"8",
"1"
]
]
}
],
"solution": [
{
"t": "p",
"x": "**rechnung**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**status**",
"**kundennr**"
],
"rows": [
[
"1004",
"03.02.2027",
"bezahlt",
"103"
]
]
},
{
"t": "p",
"x": "**rechnungsposition**"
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
"1004",
"3",
"1"
],
[
"1004",
"6",
"1"
],
[
"1004",
"8",
"1"
]
]
},
{
"t": "p",
"x": "Erklärung: Die Rechnung steht einmal in der Tabelle rechnung. Für jeden Artikel gibt es eine Zeile in der Beziehungstabelle. Firma und Ort des Kunden und die Bezeichnungen der Artikel werden nicht wiederholt."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Ein Modell mit drei Beziehungen",
"x": "Das erweiterte Modell enthält: Kunde (1) erhält Rechnung (n). Rechnung (n) enthält Artikel (m) mit dem Attribut menge. Lieferant (1) liefert Artikel (n). Firmenwagen (kennzeichen, modell) hat Stellplatz (platznr, etage) als 1:1-Beziehung. Notieren Sie das vollständige Relationenmodell. Die Attribute von Kunde, Rechnung, Artikel und Lieferant kennen Sie aus den bisherigen Blättern.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"kunde(kundennr, firma, plz, ort)",
"rechnung(rechnungsnr, datum, status, ↑kundennr)",
"lieferant(lieferantnr, firma, ort)",
"artikel(artikelnr, bezeichnung, kategorie, preis, ↑lieferantnr)",
"rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)",
"stellplatz(platznr, etage)",
"firmenwagen(kennzeichen, modell, ↑platznr)"
]
},
{
"t": "p",
"x": "Bei der 1:1-Beziehung ist auch die umgekehrte Lösung richtig: stellplatz(platznr, etage, ↑kennzeichen) und firmenwagen(kennzeichen, modell)."
}
]
}
],
"reflexion": {
"q": "Welche der drei Regeln fällt Ihnen am schwersten? Formulieren Sie eine eigene Eselsbrücke dafür.",
"a": "Individuelle Lösung. Beispiele für Eselsbrücken: „Das Kind merkt sich die Mutter“ (bei 1:n kommt der Schlüssel zur n-Seite). „Viele zu viele braucht einen Vermittler“ (bei n:m entsteht eine eigene Tabelle)."
},
"bezug": "Bildungsplan 12.2 (Relationenmodell und Realisierung, Ableitung nach festen Regeln)",
"bild": {
"id": "IMG-12.2-M04-01",
"alt": "Eine Übersetzungsmaschine: Oben werden Formen eines ER-Diagramms (Rechteck, Oval, Raute) eingeworfen, unten kommen ordentliche Tabellen mit Zeilen und Spalten heraus.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Übersetzungsmaschine: Oben werden Formen eines ER-Diagramms (Rechteck, Oval, Raute) eingeworfen, unten kommen ordentliche Tabellen mit Zeilen und Spalten heraus. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Kunde und Rechnung: 1:n. Rechnung und Artikel: n:m. b) Ein Attribut, das zu einer Beziehung gehört, weil sein Wert von beiden beteiligten Entitäten abhängt. Beispiel: die menge an der Beziehung „enthält“. c) Die Unterstreichung kennzeichnet den Primärschlüssel. Der Pfeil kennzeichnet den Fremdschlüssel: kundennr verweist auf die Tabelle kunde."
}
]
};
