window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-D"] = {
"auto": true,
"ziel": "",
"einstieg": [],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "p",
"x": "Dieses Blatt zeigt alle Daten, die das Startskript in die Datenbank schreibt. Sie brauchen es ab Blatt M08 für alle Aufgaben, die ohne Rechner gelöst werden. SQLite zeigt Preise ohne überflüssige Nullen: 490 bedeutet 490.00 Euro, 129.5 bedeutet 129.50 Euro."
}
]
},
{
"title": "Das Relationenmodell",
"blocks": [
{
"t": "ul",
"items": [
"kunde(kundennr, firma, plz, ort)",
"artikel(artikelnr, bezeichnung, kategorie, preis)",
"rechnung(rechnungsnr, datum, status, ↑kundennr)",
"rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)"
]
}
]
},
{
"title": "Tabelle kunde",
"blocks": [
{
"t": "p",
"x": "**Ergebnis (7 Zeilen):**"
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
]
]
}
]
},
{
"title": "Tabelle artikel",
"blocks": [
{
"t": "p",
"x": "**Ergebnis (9 Zeilen):**"
},
{
"t": "table",
"head": [
"**artikelnr**",
"**bezeichnung**",
"**kategorie**",
"**preis**"
],
"rows": [
[
"1",
"Lagerverwaltung Basic",
"Software",
"490"
],
[
"2",
"Rechnungsprogramm Pro",
"Software",
"790"
],
[
"3",
"Kassensystem Start",
"Software",
"350"
],
[
"4",
"Schulung (1 Tag)",
"Dienstleistung",
"680"
],
[
"5",
"Wartungsvertrag (1 Monat)",
"Dienstleistung",
"59"
],
[
"6",
"Barcode-Scanner",
"Hardware",
"129.5"
],
[
"7",
"Etikettendrucker",
"Hardware",
"249"
],
[
"8",
"Bondrucker",
"Hardware",
"189"
],
[
"9",
"Kassenlade",
"Hardware",
"79.9"
]
]
}
]
},
{
"title": "Tabelle rechnung",
"blocks": [
{
"t": "p",
"x": "**Ergebnis (10 Zeilen):**"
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
"1001",
"2027-01-12",
"bezahlt",
"101"
],
[
"1002",
"2027-01-15",
"bezahlt",
"102"
],
[
"1003",
"2027-01-28",
"bezahlt",
"101"
],
[
"1004",
"2027-02-03",
"bezahlt",
"103"
],
[
"1005",
"2027-02-10",
"offen",
"104"
],
[
"1006",
"2027-02-17",
"offen",
"101"
],
[
"1007",
"2027-03-02",
"bezahlt",
"105"
],
[
"1008",
"2027-03-09",
"offen",
"102"
],
[
"1009",
"2027-03-16",
"offen",
"103"
],
[
"1010",
"2027-03-18",
"offen",
"105"
]
]
}
]
},
{
"title": "Tabelle rechnungsposition",
"blocks": [
{
"t": "p",
"x": "**Ergebnis (21 Zeilen):**"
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
],
[
"1002",
"7",
"1"
],
[
"1003",
"5",
"12"
],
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
],
[
"1005",
"1",
"1"
],
[
"1005",
"4",
"1"
],
[
"1006",
"6",
"2"
],
[
"1007",
"1",
"2"
],
[
"1007",
"4",
"3"
],
[
"1007",
"5",
"24"
],
[
"1008",
"7",
"2"
],
[
"1008",
"8",
"1"
],
[
"1009",
"4",
"1"
],
[
"1010",
"3",
"2"
],
[
"1010",
"6",
"4"
],
[
"1010",
"7",
"2"
]
]
}
]
}
],
"aufgaben": [],
"reflexion": {
"q": "Was war heute für Sie neu, und was ist noch unklar?",
"a": "Individuelle Antwort."
},
"bild": {
"id": "IMG-12.2-D-01",
"alt": "Ein aufgeklappter Ordner mit vier farbigen Tabellenblättern, die mit dünnen Linien verbunden sind.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein aufgeklappter Ordner mit vier farbigen Tabellenblättern, die mit dünnen Linien verbunden sind. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
}
};
