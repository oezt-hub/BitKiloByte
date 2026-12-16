window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M05"] = {
"auto": true,
"situation": "Ein Praktikant der wheresoft GmbH hat alle Rechnungsdaten in eine einzige große Tabelle geschrieben, „damit man alles auf einen Blick sieht“. Die Leiterin der Entwicklung schüttelt den Kopf: „Bevor eine Tabelle in unsere Datenbank kommt, muss sie drei Prüfungen bestehen.“ Diese drei Prüfungen heißen Normalformen.",
"ziel": "Am Ende der Stunde können Sie eine Tabelle Schritt für Schritt in die erste, zweite und dritte Normalform überführen und erklären, warum danach keine Anomalien mehr auftreten.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Nennen Sie die drei Anomalien, die durch Redundanz entstehen."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was ist ein zusammengesetzter Primärschlüssel? Nennen Sie das Beispiel aus dem Modell der wheresoft GmbH."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was passiert nach Regel 3 mit einer n:m-Beziehung?"
}
],
"info": [
{
"title": "Die Tabelle des Praktikanten",
"blocks": [
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**kundennr**",
"**firma**",
"**ort**",
"**artikel**"
],
"rows": [
[
"1001",
"12.01.2027",
"101",
"Bäckerei Sonnenschein",
"Köln",
"3 Kassensystem Start 350.00 (1 Stück), 4 Schulung (1 Tag) 680.00 (2 Stück)"
],
[
"1002",
"15.01.2027",
"102",
"Zweirad Kettenblatt",
"Dortmund",
"6 Barcode-Scanner 129.50 (3 Stück)"
],
[
"1004",
"03.02.2027",
"103",
"Blumenhaus Tulpe",
"Bonn",
"3 Kassensystem Start 350.00 (1 Stück), 6 Barcode-Scanner 129.50 (1 Stück)"
]
]
},
{
"t": "p",
"x": "In der Spalte artikel stehen mehrere Angaben in einem Feld. Niemand kann damit rechnen oder sortieren."
}
]
},
{
"title": "Erste Normalform (1NF): in jedem Feld nur ein Wert",
"blocks": [
{
"t": "p",
"x": "Jede Angabe bekommt eine eigene Spalte. Jeder Artikel einer Rechnung bekommt eine eigene Zeile."
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**kundennr**",
"**firma**",
"**ort**",
"**artikelnr**",
"**bezeichnung**",
"**preis**",
"**menge**"
],
"rows": [
[
"1001",
"12.01.2027",
"101",
"Bäckerei Sonnenschein",
"Köln",
"3",
"Kassensystem Start",
"350.00",
"1"
],
[
"1001",
"12.01.2027",
"101",
"Bäckerei Sonnenschein",
"Köln",
"4",
"Schulung (1 Tag)",
"680.00",
"2"
],
[
"1002",
"15.01.2027",
"102",
"Zweirad Kettenblatt",
"Dortmund",
"6",
"Barcode-Scanner",
"129.50",
"3"
],
[
"1004",
"03.02.2027",
"103",
"Blumenhaus Tulpe",
"Bonn",
"3",
"Kassensystem Start",
"350.00",
"1"
],
[
"1004",
"03.02.2027",
"103",
"Blumenhaus Tulpe",
"Bonn",
"6",
"Barcode-Scanner",
"129.50",
"1"
]
]
},
{
"t": "p",
"x": "Die Rechnungsnummer allein ist jetzt nicht mehr eindeutig. Der Primärschlüssel besteht aus rechnungsnr und artikelnr zusammen. Die Tabelle ist in der ersten Normalform. Sie enthält aber viel Redundanz."
}
]
},
{
"title": "Zweite Normalform (2NF): alles hängt vom ganzen Schlüssel ab",
"blocks": [
{
"t": "p",
"x": "Prüffrage für jedes Attribut, das nicht zum Schlüssel gehört: „Brauche ich **beide** Teile des Schlüssels, um diesen Wert zu kennen?“"
},
{
"t": "ul",
"items": [
"datum, kundennr, firma, ort: Dafür reicht die rechnungsnr. Die Artikelnummer spielt keine Rolle.",
"bezeichnung, preis: Dafür reicht die artikelnr.",
"menge: Dafür braucht man beide. Die Menge gilt für einen Artikel auf einer Rechnung."
]
},
{
"t": "p",
"x": "Attribute, die nur von einem Teil des Schlüssels abhängen, kommen in eine eigene Tabelle:"
},
{
"t": "ul",
"items": [
"rechnung(rechnungsnr, datum, kundennr, firma, ort)",
"artikel(artikelnr, bezeichnung, preis)",
"rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)"
]
}
]
},
{
"title": "Dritte Normalform (3NF): nichts hängt von einem Nichtschlüssel ab",
"blocks": [
{
"t": "p",
"x": "In der Tabelle rechnung hängen firma und ort nicht direkt von der Rechnung ab, sondern vom Kunden: Wer die kundennr kennt, kennt Firma und Ort. Die kundennr ist aber nicht der Schlüssel der Tabelle rechnung. Hat ein Kunde drei Rechnungen, stehen Firma und Ort dreimal da. Solche Attribute kommen wieder in eine eigene Tabelle:"
},
{
"t": "ul",
"items": [
"kunde(kundennr, firma, ort)",
"rechnung(rechnungsnr, datum, ↑kundennr)"
]
}
]
},
{
"title": "Das Ergebnis",
"blocks": [
{
"t": "ul",
"items": [
"kunde(kundennr, firma, ort)",
"rechnung(rechnungsnr, datum, ↑kundennr)",
"artikel(artikelnr, bezeichnung, preis)",
"rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)"
]
},
{
"t": "p",
"x": "Das sind genau die Tabellen, die auf Blatt M04 aus dem ER-Modell entstanden sind. Wer mit dem ER-Modell plant und die drei Regeln anwendet, erhält in der Regel sofort Tabellen in der dritten Normalform. Die Normalformen sind die Kontrolle."
},
{
"t": "box",
"kind": "merke",
"x": "1NF: In jedem Feld steht nur ein Wert. 2NF: Jedes Attribut hängt vom ganzen Primärschlüssel ab. 3NF: Jedes Attribut hängt nur vom Primärschlüssel ab und nicht von einem anderen Attribut. Kurz: „Der Schlüssel, der ganze Schlüssel und nichts als der Schlüssel.“"
},
{
"t": "box",
"kind": "tipp",
"x": "Die zweite Normalform kann nur verletzt sein, wenn der Primärschlüssel aus mehreren Attributen besteht. Bei einem einfachen Primärschlüssel ist sie automatisch erfüllt."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Nur ein Wert im Feld?",
"x": "Schreiben Sie ja oder nein dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "ort: Köln",
"sol": "ja",
"accept": [
"ja"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "artikel: Barcode-Scanner, Etikettendrucker",
"sol": "nein",
"accept": [
"nein"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "preis: 129.50",
"sol": "ja",
"accept": [
"ja"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "kategorien: Hardware und Zubehör",
"sol": "nein",
"accept": [
"nein"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "datum: 12.01.2027",
"sol": "ja",
"accept": [
"ja"
]
}
],
"solution": [
{
"t": "p",
"x": "a) ja b) nein c) ja d) nein e) ja"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Die erste Normalform herstellen",
"x": "Die Tabelle lieferant ist nicht in der ersten Normalform.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "table",
"head": [
"**lieferantnr**",
"**firma**",
"**artikel**"
],
"rows": [
[
"501",
"Technikgroßhandel Nord",
"Barcode-Scanner, Etikettendrucker, Bondrucker"
],
[
"502",
"Bürowelt West",
"Kassenlade"
]
]
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Überführen Sie die Tabelle in die erste Normalform."
}
]
},
{
"id": "s3",
"type": "trace",
"head": [
"**lieferantnr**",
"**firma**",
"**artikel**"
],
"rows": [
[
"=",
"Technikgroßhandel Nord",
"Barcode-Scanner"
],
[
"=",
"Technikgroßhandel Nord",
"Etikettendrucker"
],
[
"=",
"Technikgroßhandel Nord",
"Bondrucker"
],
[
"=",
"Bürowelt West",
"Kassenlade"
]
]
}
],
"solution": [
{
"t": "table",
"head": [
"**lieferantnr**",
"**firma**",
"**artikel**"
],
"rows": [
[
"501",
"Technikgroßhandel Nord",
"Barcode-Scanner"
],
[
"501",
"Technikgroßhandel Nord",
"Etikettendrucker"
],
[
"501",
"Technikgroßhandel Nord",
"Bondrucker"
],
[
"502",
"Bürowelt West",
"Kassenlade"
]
]
},
{
"t": "p",
"x": "Erklärung: Jeder Artikel bekommt eine eigene Zeile. Die Lieferantennummer allein ist danach nicht mehr eindeutig. Die Firma steht jetzt mehrfach in der Tabelle. Diese Redundanz beseitigen erst die zweite und dritte Normalform."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Welche Normalform wird geprüft?",
"x": "Schreiben Sie 1NF, 2NF oder 3NF hinter die Prüffrage.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Hängt ein Attribut von einem anderen Attribut ab, das kein Schlüssel ist?",
"sol": "3NF",
"accept": [
"3NF"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Steht in jedem Feld nur ein Wert?",
"sol": "1NF",
"accept": [
"1NF"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Hängt jedes Attribut vom ganzen zusammengesetzten Schlüssel ab?",
"sol": "2NF",
"accept": [
"2NF"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 3NF b) 1NF c) 2NF"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Die zweite Normalform",
"x": "Gegeben ist die Tabelle bestellposition(bestellnr, artikelnr, bezeichnung, preis, bestellmenge).",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Von welchem Teil des Schlüssels hängen bezeichnung und preis ab?",
"sol": "Nur von der artikelnr."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Wovon hängt die bestellmenge ab?",
"sol": "Von bestellnr und artikelnr zusammen."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Zerlegen Sie die Tabelle so, dass die zweite Normalform erfüllt ist. Notieren Sie die Tabellen in Kurzschreibweise.",
"sol": ""
}
],
"solution": [
{
"t": "p",
"x": "a) Nur von der artikelnr. b) Von bestellnr und artikelnr zusammen. c)"
},
{
"t": "ul",
"items": [
"artikel(artikelnr, bezeichnung, preis)",
"bestellposition(bestellnr, ↑artikelnr, bestellmenge)"
]
},
{
"t": "p",
"x": "Erklärung: Bezeichnung und Preis gehören zum Artikel, egal in welcher Bestellung er vorkommt. Sie wandern in die Tabelle artikel. In der Tabelle bestellposition bleibt die artikelnr als Fremdschlüssel."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Die dritte Normalform",
"x": "Gegeben ist die Tabelle artikel(artikelnr, bezeichnung, preis, lieferantnr, lieferantfirma, lieferantort).",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "table",
"head": [
"**artikelnr**",
"**bezeichnung**",
"**preis**",
"**lieferantnr**",
"**lieferantfirma**",
"**lieferantort**"
],
"rows": [
[
"6",
"Barcode-Scanner",
"129.50",
"501",
"Technikgroßhandel Nord",
"Hamburg"
],
[
"7",
"Etikettendrucker",
"249.00",
"501",
"Technikgroßhandel Nord",
"Hamburg"
],
[
"9",
"Kassenlade",
"79.90",
"502",
"Bürowelt West",
"Aachen"
]
]
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Angaben stehen mehrfach in der Tabelle?",
"sol": "Die Lieferantennummer 501 mit der Firma Technikgroßhandel Nord und dem Ort Hamburg (zweimal)."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Von welchem Attribut hängen lieferantfirma und lieferantort ab?",
"sol": "Von der lieferantnr.",
"accept": [
"Von der lieferantnr"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Zerlegen Sie die Tabelle so, dass die dritte Normalform erfüllt ist.",
"sol": ""
}
],
"solution": [
{
"t": "p",
"x": "a) Die Lieferantennummer 501 mit der Firma Technikgroßhandel Nord und dem Ort Hamburg (zweimal). b) Von der lieferantnr. c)"
},
{
"t": "ul",
"items": [
"lieferant(lieferantnr, lieferantfirma, lieferantort)",
"artikel(artikelnr, bezeichnung, preis, ↑lieferantnr)"
]
},
{
"t": "p",
"x": "Die Spalten der neuen Tabelle können jetzt auch kurz firma und ort heißen."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Wozu der Aufwand?",
"x": "Der Lieferant Technikgroßhandel Nord zieht von Hamburg nach Bremen. Erklären Sie, welche Anomalie in der Tabelle aus Aufgabe 5 droht und warum sie nach Ihrer Zerlegung nicht mehr auftreten kann.",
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
"x": "Es droht die Änderungsanomalie: Der Ort Hamburg steht in zwei Zeilen. Wird nur eine geändert, hat derselbe Lieferant zwei verschiedene Orte. Nach der Zerlegung steht der Ort nur noch einmal in der Tabelle lieferant. Es gibt nur eine Stelle zum Ändern, ein Widerspruch ist nicht mehr möglich."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Postleitzahl und Ort",
"x": "In der Tabelle kunde(kundennr, firma, plz, ort) stehen zwei Kunden aus 50667 Köln.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Von welchem Attribut hängt der Ort ab, wenn man es genau nimmt?",
"sol": "Von der plz.",
"accept": [
"Von der plz"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welche Normalform ist dann streng genommen verletzt?",
"sol": "Die dritte Normalform: Der Ort hängt von der plz ab, und die plz ist nicht der Schlüssel der Tabelle kunde.",
"accept": [
"Die dritte Normalform"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Notieren Sie die Zerlegung in Kurzschreibweise.",
"sol": "kunde(kundennr, firma, ↑plz) und ortsverzeichnis(plz, ort)."
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "In der Praxis lässt man plz und ort meistens zusammen in der Tabelle kunde. Nennen Sie einen Grund dafür.",
"sol": "Ein Grund reicht: Postleitzahlen und Ortsnamen ändern sich so gut wie nie, die Änderungsanomalie spielt also praktisch keine Rolle. Eine zusätzliche Tabelle macht dagegen jede Adressabfrage aufwendiger. Außerdem teilen sich in Deutschland manche kleinen Orte eine Postleitzahl, sodass die plz den Ort nicht in jedem Fall eindeutig festlegt.",
"accept": [
"Ein Grund reicht"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Von der plz. b) Die dritte Normalform: Der Ort hängt von der plz ab, und die plz ist nicht der Schlüssel der Tabelle kunde. c) kunde(kundennr, firma, ↑plz) und ortsverzeichnis(plz, ort). d) Ein Grund reicht: Postleitzahlen und Ortsnamen ändern sich so gut wie nie, die Änderungsanomalie spielt also praktisch keine Rolle. Eine zusätzliche Tabelle macht dagegen jede Adressabfrage aufwendiger. Außerdem teilen sich in Deutschland manche kleinen Orte eine Postleitzahl, sodass die plz den Ort nicht in jedem Fall eindeutig festlegt."
}
]
}
],
"reflexion": {
"q": "Erklären Sie den Merksatz „Der Schlüssel, der ganze Schlüssel und nichts als der Schlüssel“ mit eigenen Worten.",
"a": "„Der Schlüssel“: Jede Tabelle braucht einen Primärschlüssel, und in jedem Feld steht nur ein Wert (1NF). „Der ganze Schlüssel“: Jedes Attribut muss vom gesamten Primärschlüssel abhängen und nicht nur von einem Teil (2NF). „Nichts als der Schlüssel“: Kein Attribut darf von einem anderen Attribut abhängen, das nicht der Schlüssel ist (3NF)."
},
"bezug": "Bildungsplan 12.2 (dritte Normalform als Ergebnis der Modellierung, Redundanzfreiheit)",
"bild": {
"id": "IMG-12.2-M05-01",
"alt": "Eine große, unordentliche Tabelle läuft über ein Förderband durch drei Prüfstationen mit Sieben.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine große, unordentliche Tabelle läuft über ein Förderband durch drei Prüfstationen mit Sieben. Am Ende liegen drei kleine, saubere Tabellen auf dem Tisch. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Änderungsanomalie, Einfügeanomalie, Löschanomalie. b) Ein Primärschlüssel, der aus mehreren Attributen besteht. Beispiel: rechnungsposition(↑rechnungsnr, ↑artikelnr, menge). c) Sie wird eine eigene Tabelle mit den Schlüsseln beider Seiten und den Beziehungsattributen."
}
]
};
