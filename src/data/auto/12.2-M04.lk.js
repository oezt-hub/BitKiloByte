window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M04"] = {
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
"m": 30,
"so": "Plenum",
"x": "Das Gesamtmodell hängt aus. Die drei Regeln nacheinander anwenden und nach jeder Regel das Zwischenergebnis an die Tafel schreiben. Bei Regel 3 die Beziehungstabelle mit den Daten der Rechnung 1001 füllen und fragen: „Warum reicht die Rechnungsnummer allein nicht als Primärschlüssel?“"
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 allein, Aufgaben 4 bis 6 in Partnerarbeit."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 5 besprechen. Eselsbrücken sammeln."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M04-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Die Regeln zuordnen**. Welche Regel wurde angewendet? Schreiben Sie Regel 1, Regel 2 oder Regel 3 dahinter.\na) Aus dem Entitätstyp Artikel wird die Tabelle artikel.\nb) In der Tabelle rechnung steht der Fremdschlüssel kundennr.\nc) Es gibt die Tabelle rechnungsposition.\nd) Das Attribut menge steht in der Tabelle rechnungsposition.",
"loesung": "a) Regel 1 b) Regel 2 c) Regel 3 d) Regel 3",
"eh": [
{
"p": 1,
"x": "a) Regel 1"
},
{
"p": 1,
"x": "b) Regel 2"
},
{
"p": 1,
"x": "c) Regel 3"
},
{
"p": 1,
"x": "d) Regel 3"
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M04-A2",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückentext**. Das ER-Modell lautet: Ein Lieferant (lieferantnr, firma, ort) liefert mehrere Artikel (artikelnr, bezeichnung, preis). Jeder Artikel kommt von genau einem Lieferanten. Ergänzen Sie das Relationenmodell.\na) lieferant(                                 , firma,                                  )\nb) artikel(                                 , bezeichnung, preis, ↑                                 )",
"loesung": "a) lieferant(lieferantnr, firma, ort) b) artikel(artikelnr, bezeichnung, preis, ↑lieferantnr). Erklärung: Lieferant ist die 1-Seite. Sein Primärschlüssel kommt als Fremdschlüssel in die Tabelle der n-Seite, also in artikel.",
"eh": [
{
"p": 1,
"x": "a) lieferant(lieferantnr, firma, ort)"
},
{
"p": 1,
"x": "b) artikel(artikelnr, bezeichnung, preis, ↑lieferantnr). Erklärung: Lieferant ist die 1-Seite. Sein Primärschlüssel kommt als Fremdschlüssel in die Tabelle der n-Seite, also in artikel."
}
],
"space": 100,
"auto": true
},
{
"id": "12.2-M04-A3",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Schlüssel erkennen**. Betrachten Sie das fertige Relationenmodell aus Abschnitt 5.\na) Welche Tabellen enthalten einen Fremdschlüssel?\nb) Welche Tabelle hat einen zusammengesetzten Primärschlüssel?\nc) Auf welche Tabelle verweist der Fremdschlüssel artikelnr?",
"loesung": "a) rechnung (kundennr) und rechnungsposition (rechnungsnr und artikelnr). b) rechnungsposition c) Auf die Tabelle artikel.",
"eh": [
{
"p": 1,
"x": "a) rechnung (kundennr) und rechnungsposition (rechnungsnr und artikelnr)."
},
{
"p": 1,
"x": "b) rechnungsposition"
},
{
"p": 1,
"x": "c) Auf die Tabelle artikel."
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M04-A4",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Schulungen buchen**. Überführen Sie das ER-Modell von Blatt M03, Aufgabe 3 in ein Relationenmodell: Kunde (kundennr, firma) bucht Kurs (kursnr, titel, tagespreis). Die Beziehung ist eine n:m-Beziehung mit dem Beziehungsattribut teilnehmerzahl. Notieren Sie alle Tabellen in Kurzschreibweise und nennen Sie zu jeder Tabelle die Regel.",
"loesung": "Der Name der Beziehungstabelle ist frei wählbar. Üblich ist ein Substantiv zum Verb der Beziehung (bucht wird zu buchung).",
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
"id": "12.2-M04-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Fehlersuche**. Ein Kollege hat das Modell der wheresoft GmbH so überführt. Jede Zeile enthält einen Fehler. Beschreiben Sie den Fehler und die Folge.\na) kunde(kundennr, firma, plz, ort, ↑rechnungsnr)\nb) rechnung(datum, status, ↑kundennr)\nc) rechnungsposition(↑rechnungsnr, ↑artikelnr, menge)",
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
"id": "12.2-M04-A6",
"afb": "II",
"p": 5,
"type": "open",
"q": "**Tabellen mit Daten füllen**. Die Rechnung 1004 vom 03.02.2027 (Status bezahlt) geht an den Kunden 103. Sie enthält je ein Stück der Artikel 3, 6 und 8. Tragen Sie die Daten ein. **rechnung** **rechnungsposition**",
"loesung": "**rechnung** **rechnungsposition** Erklärung: Die Rechnung steht einmal in der Tabelle rechnung. Für jeden Artikel gibt es eine Zeile in der Beziehungstabelle. Firma und Ort des Kunden und die Bezeichnungen der Artikel werden nicht wiederholt.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 3,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true
},
{
"id": "12.2-M04-A7",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Ein Modell mit drei Beziehungen**. Das erweiterte Modell enthält: Kunde (1) erhält Rechnung (n). Rechnung (n) enthält Artikel (m) mit dem Attribut menge. Lieferant (1) liefert Artikel (n). Firmenwagen (kennzeichen, modell) hat Stellplatz (platznr, etage) als 1:1-Beziehung. Notieren Sie das vollständige Relationenmodell. Die Attribute von Kunde, Rechnung, Artikel und Lieferant kennen Sie aus den bisherigen Blättern.",
"loesung": "Bei der 1:1-Beziehung ist auch die umgekehrte Lösung richtig: stellplatz(platznr, etage, ↑kennzeichen) und firmenwagen(kennzeichen, modell).",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
}
],
"ziel": "Die Lernenden überführen ein ER-Modell nach drei Regeln in ein Relationenmodell und kennzeichnen Primärschlüssel und Fremdschlüssel.",
"kopien": "Blatt M04 für alle.",
"vorbereitung": "Gesamtmodell von Blatt M03 als Plakat oder Folie.",
"stolpersteine": "Der Fremdschlüssel landet auf der 1-Seite (Aufgabe 5 a). Bei der Beziehungstabelle wird nur ein Attribut unterstrichen. Für die 1:n-Beziehung wird unnötig eine eigene Tabelle angelegt.",
"hinweise": [
"**Hinweis zur Schreibweise:** Primärschlüssel unterstrichen, Fremdschlüssel mit vorangestelltem Pfeil. Ein Attribut kann beides zugleich sein (Tabelle rechnungsposition)."
]
};
