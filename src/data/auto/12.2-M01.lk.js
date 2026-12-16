window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M01"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Brücke von 12.1 (Kunden-Objekt statt Text)."
},
{
"l": "Information",
"m": 30,
"so": "Plenum",
"x": "Die Rechnungsliste als Tabellenblatt am Beamer zeigen. Den Umzug der Bäckerei live durchführen und absichtlich eine Zeile vergessen. Dann die Liste gemeinsam in die Tabellen kunde und rechnung zerlegen. Begriffe an der Tafel sammeln."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 6 in Einzel- und Partnerarbeit auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgaben 4 und 6 besprechen. Vergleichstabelle Java und Datenbank."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M01-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Redundanz finden**. Betrachten Sie die Rechnungsliste aus Abschnitt 1.\na) Welche Angaben stehen mehrfach in der Liste? Nennen Sie drei Beispiele.\nb) Die Bäckerei Sonnenschein zieht nach Bonn. In wie vielen Zeilen muss der Ort geändert werden?\nc) Das Blumenhaus Tulpe heißt ab sofort „Blumenhaus Tulpe und Rose“. In wie vielen Zeilen muss die Firma geändert werden?",
"loesung": "a) Zum Beispiel: Firma und Ort der Bäckerei Sonnenschein (dreimal), Firma und Ort des Blumenhauses Tulpe (zweimal), das Datum der Rechnung 1001 (zweimal), Bezeichnung und Preis des Kassensystems Start (zweimal), Bezeichnung und Preis des Barcode-Scanners (zweimal). b) In 3 Zeilen. c) In 2 Zeilen.",
"eh": [
{
"p": 1,
"x": "a) Zum Beispiel: Firma und Ort der Bäckerei Sonnenschein (dreimal), Firma und Ort des Blumenhauses Tulpe (zweimal), das Datum der Rechnung 1001 (zweimal), Bezeichnung und Preis des Kassensystems Start (zweimal), Bezeichnung und Preis des Barcode-Scanners (zweimal)."
},
{
"p": 1,
"x": "b) In 3 Zeilen."
},
{
"p": 1,
"x": "c) In 2 Zeilen."
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M01-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Begriffe am Beispiel**. Betrachten Sie die Tabelle kunde aus Abschnitt 3.\na) Wie viele Datensätze hat die Tabelle?\nb) Wie viele Attribute hat die Tabelle?\nc) Nennen Sie zwei Attributwerte aus dem Datensatz mit der Kundennummer 103.\nd) Welches Attribut ist der Primärschlüssel?",
"loesung": "a) 3 b) 3 c) Zwei der Werte 103, Blumenhaus Tulpe und Bonn. d) kundennr",
"eh": [
{
"p": 1,
"x": "a) 3"
},
{
"p": 1,
"x": "b) 3"
},
{
"p": 1,
"x": "c) Zwei der Werte 103, Blumenhaus Tulpe und Bonn."
},
{
"p": 1,
"x": "d) kundennr"
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M01-A3",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Lückentext**. Setzen Sie ein: Datensatz, Fremdschlüssel, Primärschlüssel, Redundanz, Spalte.\na) Eine Zeile einer Tabelle heißt                                  .\nb) Ein Attribut ist eine                                   der Tabelle.\nc) Steht dieselbe Information mehrfach in den Daten, spricht man von                                  .\nd) Der                                   hat in jeder Zeile einen anderen Wert.\ne) Der                                   verweist auf einen Datensatz in einer anderen Tabelle.",
"loesung": "a) Datensatz b) Spalte c) Redundanz d) Primärschlüssel e) Fremdschlüssel",
"eh": [
{
"p": 1,
"x": "a) Datensatz"
},
{
"p": 1,
"x": "b) Spalte"
},
{
"p": 1,
"x": "c) Redundanz"
},
{
"p": 1,
"x": "d) Primärschlüssel"
},
{
"p": 1,
"x": "e) Fremdschlüssel"
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-M01-A4",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Welche Anomalie?**. Alle drei Fälle beziehen sich auf die Rechnungsliste aus Abschnitt 1. Schreiben Sie Änderungsanomalie, Einfügeanomalie oder Löschanomalie dahinter.\na) Die wheresoft GmbH nimmt den Etikettendrucker neu ins Sortiment auf. Noch hat ihn niemand gekauft. In der Liste lässt er sich nicht eintragen.\nb) Die Rechnung 1002 wird storniert, ihre Zeile wird gelöscht. Danach weiß niemand mehr, in welcher Stadt der Kunde Zweirad Kettenblatt sitzt.\nc) Das Blumenhaus Tulpe ändert seinen Namen. Ein Kollege ändert die Firma in der ersten Zeile der Rechnung 1004 und vergisst die zweite.",
"loesung": "a) Einfügeanomalie: Ein Artikel ohne Rechnung lässt sich nicht speichern. b) Löschanomalie: Mit der Rechnung gehen die Kundendaten verloren. c) Änderungsanomalie: Die Änderung wurde nicht in allen Zeilen durchgeführt, die Daten widersprechen sich.",
"eh": [
{
"p": 1,
"x": "a) Einfügeanomalie: Ein Artikel ohne Rechnung lässt sich nicht speichern."
},
{
"p": 1,
"x": "b) Löschanomalie: Mit der Rechnung gehen die Kundendaten verloren."
},
{
"p": 1,
"x": "c) Änderungsanomalie: Die Änderung wurde nicht in allen Zeilen durchgeführt, die Daten widersprechen sich."
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M01-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Ein guter Primärschlüssel**. Die neue Tabelle lautet artikel(artikelnr, bezeichnung, preis).\na) Warum eignet sich das Attribut preis nicht als Primärschlüssel?\nb) Warum ist auch die bezeichnung keine gute Wahl, obwohl jeder Artikel anders heißt?\nc) Welches Attribut wählen Sie?",
"loesung": "a) Zwei Artikel können denselben Preis haben. Außerdem ändern sich Preise. Ein Primärschlüssel muss in jeder Zeile anders sein und soll sich nicht ändern. b) Bezeichnungen können sich ändern, werden leicht unterschiedlich geschrieben (Tippfehler, Groß- und Kleinschreibung) und könnten bei neuen Artikeln doppelt vorkommen. Lange Texte sind außerdem als Verweis in anderen Tabellen unpraktisch. c) artikelnr",
"eh": [
{
"p": 1,
"x": "a) Zwei Artikel können denselben Preis haben. Außerdem ändern sich Preise. Ein Primärschlüssel muss in jeder Zeile anders sein und soll sich nicht ändern."
},
{
"p": 1,
"x": "b) Bezeichnungen können sich ändern, werden leicht unterschiedlich geschrieben (Tippfehler, Groß- und Kleinschreibung) und könnten bei neuen Artikeln doppelt vorkommen. Lange Texte sind außerdem als Verweis in anderen Tabellen unpraktisch."
},
{
"p": 1,
"x": "c) artikelnr"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M01-A6",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Dem Fremdschlüssel folgen**. Benutzen Sie die Tabellen kunde und rechnung aus Abschnitt 3.\na) Welche Firma hat die Rechnung 1004 erhalten?\nb) Welche Rechnungsnummern gehören zur Bäckerei Sonnenschein?\nc) Jemand trägt in die Tabelle rechnung eine neue Zeile mit der kundennr 999 ein. Warum ist das ein Fehler?",
"loesung": "a) Blumenhaus Tulpe. Weg: In der Zeile 1004 steht die kundennr 103, in der Tabelle kunde gehört 103 zum Blumenhaus Tulpe. b) 1001 und 1003. Weg: Die Bäckerei hat die kundennr 101. Sie steht in der Tabelle rechnung in zwei Zeilen. c) In der Tabelle kunde gibt es keinen Kunden mit der Nummer 999. Die Rechnung würde auf einen Kunden verweisen, den es nicht gibt. Der Wert eines Fremdschlüssels muss als Primärschlüssel in der anderen Tabelle vorkommen.",
"eh": [
{
"p": 1,
"x": "a) Blumenhaus Tulpe. Weg: In der Zeile 1004 steht die kundennr 103, in der Tabelle kunde gehört 103 zum Blumenhaus Tulpe."
},
{
"p": 1,
"x": "b) 1001 und 1003. Weg: Die Bäckerei hat die kundennr 101. Sie steht in der Tabelle rechnung in zwei Zeilen."
},
{
"p": 1,
"x": "c) In der Tabelle kunde gibt es keinen Kunden mit der Nummer 999. Die Rechnung würde auf einen Kunden verweisen, den es nicht gibt. Der Wert eines Fremdschlüssels muss als Primärschlüssel in der anderen Tabelle vorkommen."
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M01-A7",
"afb": "III",
"p": 6,
"type": "open",
"q": "**Die Liste weiter zerlegen**. Auch die Artikel stehen in der Rechnungsliste mehrfach.\na) Füllen Sie die Tabelle artikel mit allen Artikeln aus der Rechnungsliste. Vergeben Sie die Artikelnummern selbst.\nb) Welche Angabe aus der Rechnungsliste passt weder in die Tabelle kunde noch in die Tabelle rechnung noch in die Tabelle artikel? Machen Sie einen Vorschlag, wo sie gespeichert werden könnte.",
"loesung": "a) Die Nummern sind frei wählbar, jede Nummer darf nur einmal vorkommen. **b)** Die Menge. Sie gehört weder allein zur Rechnung (eine Rechnung hat mehrere Artikel mit verschiedenen Mengen) noch allein zum Artikel. Es fehlt auch die Information, welcher Artikel auf welcher Rechnung steht. Vorschlag: eine vierte Tabelle mit den Spalten rechnungsnr, artikelnr und menge. Genau diese Tabelle entsteht auf Blatt M04 unter dem Namen rechnungsposition.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
}
],
"ziel": "Die Lernenden erklären Redundanz und die drei Anomalien an der Rechnungsliste und benennen Tabelle, Datensatz, Attribut, Primärschlüssel und Fremdschlüssel.",
"kopien": "Blatt M01 für alle.",
"vorbereitung": "Die Rechnungsliste aus Abschnitt 1 als Tabellenblatt vorbereiten (sechs Zeilen). Ein Rechner ist für die Lernenden in dieser Stunde nicht nötig.",
"stolpersteine": "Primärschlüssel und Fremdschlüssel werden verwechselt, weil die kundennr in beiden Tabellen vorkommt. Hilfreich ist die Frage: „In welcher Tabelle ist der Wert in jeder Zeile anders?“ Die Begriffe Attribut und Attributwert sind aus 12.1 bekannt und werden hier bewusst wieder aufgenommen."
};
