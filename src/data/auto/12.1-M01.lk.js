window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M01"] = {
"auto": true,
"ablauf": [
{
"l": "Einstieg",
"m": 10,
"so": "Plenum",
"x": "Wiederholungsfragen zum Smartphone, Überleitung „Bauplan“ zur Rechnung der wheresoft GmbH."
},
{
"l": "Information",
"m": 20,
"so": "Plenum",
"x": "Klasse und Objekt sowie das Klassendiagramm am Beamer besprechen, die sechs BlueJ-Schritte einmal vormachen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis in Einzelarbeit, Standard zu zweit am Rechner, Experte als Zusatz."
},
{
"l": "Sicherung",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 4 an der Tafel vergleichen, Aufgabe 6 gemeinsam auflösen."
},
{
"l": "Reflexion",
"m": 5,
"so": "Plenum / Einzelarbeit",
"x": "Eigenes Beispiel für Klasse und Objekt nennen lassen."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M01-A1",
"afb": "I",
"p": 6,
"type": "open",
"q": "**Begriffe zuordnen**. Schreiben Sie hinter jedes Beispiel den passenden Begriff: Klasse, Objekt, Attribut, Attributwert oder Methode.\na) Artikel:\nb) der Artikel „Kassensystem Start“ mit der Artikelnummer 3:\nc) preis:\nd) 350.0:\ne) anzeigen():\nf) \"Kassensystem Start\":",
"loesung": "a) Klasse, b) Objekt, c) Attribut, d) Attributwert, e) Methode, f) Attributwert. Erklärung: Die Klasse ist der allgemeine Bauplan. Ein Objekt ist ein bestimmtes Exemplar. Das Attribut ist der Name der Eigenschaft, der Attributwert ist der Wert, den ein bestimmtes Objekt dafür hat.",
"eh": [
{
"p": 1,
"x": "a) Klasse"
},
{
"p": 1,
"x": "b) Objekt"
},
{
"p": 1,
"x": "c) Attribut"
},
{
"p": 1,
"x": "d) Attributwert"
},
{
"p": 1,
"x": "e) Methode"
},
{
"p": 1,
"x": "f) Attributwert. Erklärung: Die Klasse ist der allgemeine Bauplan. Ein Objekt ist ein bestimmtes Exemplar. Das Attribut ist der Name der Eigenschaft, der Attributwert ist der Wert, den ein bestimmtes Objekt dafür hat."
}
],
"space": 220,
"auto": true
},
{
"id": "12.1-M01-A2",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Ein Klassendiagramm lesen**. Die wheresoft GmbH verkauft Software und Schulungen. Dafür gibt es die Klasse Artikel.\na) Wie viele Attribute hat die Klasse Artikel?\nb) Welchen Datentyp hat das Attribut preis?\nc) Welche Methoden geben nichts zurück? Woran erkennen Sie das?\nd) Was bedeutet das Minuszeichen vor bezeichnung?\ne) Welchen Wert braucht die Methode setPreis für ihre Arbeit?",
"loesung": "a) Vier Attribute. b) double. c) anzeigen() und setPreis(…): Hinter dem Doppelpunkt steht void. d) Das Attribut ist private. Nur die Klasse Artikel selbst darf darauf zugreifen. e) Einen neuen Preis als Kommazahl (Parameter preis vom Typ double).",
"eh": [
{
"p": 1,
"x": "a) Vier Attribute."
},
{
"p": 1,
"x": "b) double."
},
{
"p": 1,
"x": "c) anzeigen() und setPreis(…): Hinter dem Doppelpunkt steht void."
},
{
"p": 1,
"x": "d) Das Attribut ist private. Nur die Klasse Artikel selbst darf darauf zugreifen."
},
{
"p": 1,
"x": "e) Einen neuen Preis als Kommazahl (Parameter preis vom Typ double)."
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-M01-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Die erste Klasse in BlueJ**. Arbeiten Sie die BlueJ-Anleitung aus dem Informationsteil durch. Haken Sie ab, was erledigt ist. ☐ Das Projekt wheresoft ist angelegt. ☐ Die Klasse Rechnung ist erstellt und enthält nur das Grundgerüst. ☐ Die Klasse ist übersetzt. Der Kasten hat keine Streifen mehr.\nIhre Lösung:",
"loesung": "Kontrolle am Bildschirm: Der Kasten Rechnung hat keine Streifen. Im Editor steht nur das Grundgerüst.",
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
"id": "12.1-M01-A4",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Ein Klassendiagramm zeichnen**. Lesen Sie den Text und zeichnen Sie das Klassendiagramm der Klasse Kunde in den Rahmen. Die wheresoft GmbH speichert zu jedem Kunden eine Kundennummer (ganze Zahl), den Firmennamen (Text), den Ort (Text) und den Rabatt in Prozent (Kommazahl). Ein Kunde kann seine Daten anzeigen. Außerdem kann man den Ort abfragen: Die Methode getOrt gibt einen Text zurück.",
"loesung": "Erklärung: Aus den Hauptwörtern im Text werden Attribute, aus den Tätigkeiten Methoden. Die Reihenfolge der Attribute ist frei. Der Name rabattProzent steht in camelCase. Die Methode getOrt hat keine Parameter und gibt einen Text zurück, deshalb steht hinter dem Doppelpunkt String.",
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
"id": "12.1-M01-A5",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Klasse Kunde anlegen**. Erstellen Sie im Projekt wheresoft die Klasse Kunde. Schreiben Sie nur das Grundgerüst und übersetzen Sie die Klasse.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Kunde {\n\n}"
},
{
"id": "12.1-M01-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Fehlersuche**. In vier Grundgerüsten steckt jeweils ein Problem. Beschreiben Sie das Problem. Ein Hinweis: Nicht jedes Problem ist ein Fehler, den BlueJ rot markiert. A: B: C: D:",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true,
"code": "A   public Class Rechnung {\n    }\n\nB   public class Rechnung {\n\nC   public class 1Rechnung {\n    }\n\nD   public class rechnung {\n    }",
"lines": false
},
{
"id": "12.1-M01-A7",
"afb": "III",
"p": 3,
"type": "open",
"q": "**Selbst modellieren**. Die wheresoft GmbH schreibt vor jeder Rechnung ein Angebot. Zu einem Angebot gehören: die Angebotsnummer, der Firmenname des Kunden, die Angebotssumme in Euro und die Information, ob der Kunde das Angebot schon angenommen hat. Ein Angebot kann angezeigt werden. Der Kunde kann es annehmen. Die Angebotssumme kann abgefragt werden.\na) Zeichnen Sie das Klassendiagramm der Klasse Angebot. Wählen Sie passende Datentypen und setzen Sie die Zeichen + und - richtig.\nb) Stellen Sie eine Vermutung auf: Warum sind Attribute private, sodass andere Klassen sie nicht direkt ändern können? Denken Sie an die Angebotssumme.\nc) Legen Sie die Klasse Angebot als Grundgerüst in BlueJ an.",
"loesung": "a) Eine mögliche Lösung: **b)** Wäre die Angebotssumme public, könnte jede andere Klasse sie beliebig ändern, zum Beispiel auf einen negativen Wert. Ist sie private, geht eine Änderung nur über eine Methode der Klasse Angebot. Diese Methode kann prüfen, ob die Änderung erlaubt ist. c) Grundgerüst `public class Angebot { }`.",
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
}
],
"ziel": "Die Lernenden unterscheiden Klasse, Objekt, Attribut, Attributwert und Methode, lesen und zeichnen ein UML-Klassendiagramm und legen in BlueJ ein Projekt mit einem Klassengerüst an.",
"kopien": "Blatt M01 für alle (doppelseitig).",
"vorbereitung": "BlueJ auf den Schulrechnern starten und Speicherort für Projekte klären (persönlicher Ordner oder Netzlaufwerk). Beamer.",
"stolpersteine": "Die Beispielvorlage von BlueJ wird nicht vollständig gelöscht (doppelte Klammern). Klassenname wird klein geschrieben. Projekt wird auf dem lokalen Desktop gespeichert und ist in der nächsten Woche nicht mehr auffindbar."
};
