window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-Uebersicht"] = {
"auto": true,
"ziel": "",
"einstieg": [],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "p",
"x": "Wirtschaftsinformatik, Grundkurs, Berufliches Gymnasium Wirtschaft und Verwaltung, Jahrgang 12 (WG12a und WG12b), Schuljahr 2026/27. Durchgängiger Kontext: die Rechnungsverwaltung der wheresoft GmbH. Werkzeug: ein SQL-Werkzeug im Browser (SQLite)."
}
]
},
{
"title": "So sind die Blätter aufgebaut",
"blocks": [
{
"t": "p",
"x": "Jede Doppelstunde (DS) hat genau ein Blatt. Jedes Blatt beginnt auf einer neuen Seite und hat dieselbe Reihenfolge wie in 12.1:"
},
{
"t": "ul",
"items": [
"**Situation und Ziel:** ein kurzer Auftrag aus der wheresoft GmbH und das Lernziel der Stunde.",
"**Wiederholungseinstieg (5–10 Minuten):** drei kurze Fragen zur letzten Stunde.",
"**Information:** Erklärung in kleinen Schritten mit Merksätzen und kommentierten Beispielen.",
"**Aufgaben in drei Stufen:** Basis (das muss jede und jeder können), Standard (das Ziel der Stunde), Experte (für Schnelle und für Klausurschreibende).",
"**Reflexion:** eine Frage zum eigenen Lernen."
]
},
{
"t": "p",
"x": "Die farbigen Kästen bedeuten immer dasselbe: **Merke** (blau) enthält den Merksatz, **Achtung** (gelb) eine Stolperfalle, **Tipp** (grün) eine Hilfe, **Werkzeug** (grau) eine Schritt-für-Schritt-Anleitung für das SQL-Werkzeug."
},
{
"t": "p",
"x": "Alle Blätter lassen sich am Rechner in Word bearbeiten: Antworten werden in die **gelben Felder** geschrieben, Name und Datum in die Felder oben auf jedem Blatt. Eingetippte Antworten erscheinen in blauer Schrift. Ausgedruckt dienen die gelben Felder als Schreibflächen."
}
]
},
{
"title": "Die Schreibweise in diesem Halbjahr",
"blocks": [
{
"t": "ul",
"items": [
"Tabellen werden kurz so notiert: kunde(kundennr, firma, plz, ort). Der Primärschlüssel ist unterstrichen.",
"Ein Fremdschlüssel bekommt einen Pfeil nach oben: rechnung(rechnungsnr, datum, status, ↑kundennr).",
"SQL-Schlüsselwörter stehen in Großbuchstaben (SELECT, FROM, WHERE). Namen von Tabellen und Spalten stehen in Kleinbuchstaben und ohne Umlaute.",
"Texte stehen in SQL in einfachen Anführungszeichen ('Köln'), Kommazahlen mit Punkt (129.50), ein Datum in der Form 'Jahr-Monat-Tag' ('2027-03-18')."
]
}
]
},
{
"title": "Datenschutz",
"blocks": [
{
"t": "p",
"x": "Im SQL-Werkzeug im Browser arbeiten Sie nur mit den erfundenen Firmen der wheresoft GmbH. Geben Sie dort keine Namen, Adressen, Telefonnummern oder andere Daten von echten Personen ein, auch nicht Ihre eigenen."
}
]
},
{
"title": "Materialliste 12.2",
"blocks": [
{
"t": "p",
"x": "K = Kern, V = Vertiefung, S = Selbstlernblatt für die Lernenden, die an einem Klausurtermin nicht mitschreiben. Die Lösungen mit Lehrkraft-Notizen stehen in der Datei „Loesungen_WI_12.2.docx“."
},
{
"t": "table",
"head": [
"**ID**",
"**Titel**",
"**Art**",
"**K/V**",
"**DS**"
],
"rows": [
[
"12.2-E01",
"Von der Liste zur Datenbank: Redundanz, Tabellen, Schlüssel",
"Info- und Arbeitsblatt",
"K",
"1"
],
[
"12.2-E02",
"Das ER-Modell: Entitätstypen, Attribute, Beziehungen",
"Info- und Arbeitsblatt",
"K",
"2"
],
[
"12.2-E03",
"Kardinalitäten: 1:1, 1:n und n:m",
"Info- und Arbeitsblatt",
"K",
"3"
],
[
"12.2-E04",
"Vom ER-Modell zum Relationenmodell",
"Info- und Arbeitsblatt",
"K",
"4"
],
[
"12.2-E05",
"Normalisierung bis zur dritten Normalform",
"Info- und Arbeitsblatt",
"K",
"5"
],
[
"12.2-E06",
"Modellieren und normalisieren üben: die Schulungsverwaltung",
"Übungsblatt (Fallstudie)",
"V",
"Reserve"
],
[
"12.2-E07",
"Tabellen anlegen mit CREATE TABLE",
"Info- und Arbeitsblatt",
"K",
"6"
],
[
"12.2-S1",
"Trainingsparcours Datenbankentwurf",
"Selbstlernblatt (Klausurtermin 1)",
"S",
"7"
],
[
"12.2-E08",
"Daten einfügen, ändern und löschen",
"Info- und Arbeitsblatt",
"K",
"8"
],
[
"12.2-E09",
"Abfragen mit SELECT: Projektion und Selektion",
"Info- und Arbeitsblatt",
"K",
"9"
],
[
"12.2-E10",
"Sortieren und gezielt suchen",
"Info- und Arbeitsblatt",
"V",
"10 (mit R)"
],
[
"12.2-E11",
"Aggregatfunktionen",
"Info- und Arbeitsblatt",
"K",
"11"
],
[
"12.2-E12",
"Gruppieren mit GROUP BY",
"Info- und Arbeitsblatt",
"K",
"12"
],
[
"12.2-E13",
"Tabellen verbinden mit INNER JOIN",
"Info- und Arbeitsblatt",
"K",
"13"
],
[
"12.2-E14",
"Auch ohne Partner: der LEFT JOIN",
"Info- und Arbeitsblatt",
"K",
"14"
],
[
"12.2-S2",
"Trainingsparcours SQL",
"Selbstlernblatt (Klausurtermin 2)",
"S",
"15"
],
[
"12.2-R",
"Klausurrückgabe: Berichtigung und Fehleranalyse",
"Arbeitsblatt für beide Rückgabe-Stunden",
"–",
"10 und 17"
],
[
"12.2-P",
"Präsentation als Zusatzleistung: Auftrag und Themen",
"Auftragsblatt",
"–",
"nach Absprache"
]
]
},
{
"t": "p",
"x": "Die Spalte DS nennt die geplante Doppelstunde im Halbjahr. „Reserve“ bedeutet: Das Blatt wird nur eingesetzt, wenn Zeit gewonnen wird. Die Doppelstunden 16 und 18 sind Puffer. Der vollständige Verlaufsplan mit Kalenderwochen steht in der Lösungsdatei."
}
]
}
],
"aufgaben": [],
"reflexion": {
"q": "Was war heute für Sie neu, und was ist noch unklar?",
"a": "Individuelle Antwort."
}
};
