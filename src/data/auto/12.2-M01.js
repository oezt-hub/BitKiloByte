window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M01"] = {
"auto": true,
"situation": "Die Buchhaltung der wheresoft GmbH führt alle Rechnungen in einer einzigen großen Liste in der Tabellenkalkulation. Letzte Woche ist die Bäckerei Sonnenschein umgezogen. Eine Kollegin hat den neuen Ort eingetragen, aber nicht in allen Zeilen. Jetzt steht derselbe Kunde mit zwei verschiedenen Orten in der Liste. Die Geschäftsführung will wissen, wie man Daten so speichert, dass das nicht mehr passieren kann.",
"ziel": "Am Ende der Stunde können Sie erklären, was Redundanz ist und welche Fehler sie verursacht. Sie können die Begriffe Tabelle, Datensatz, Attribut, Primärschlüssel und Fremdschlüssel an einem Beispiel zeigen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "In 12.1 hat sich die Rechnung ihren Kunden als Objekt gemerkt und nicht den Ort als Text gespeichert. Welchen Vorteil hatte das?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was bedeutet der Begriff Redundanz? (Sie kennen ihn von der Vererbung.)"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Wozu hat jeder Kunde eine Kundennummer?"
}
],
"info": [
{
"title": "Die Rechnungsliste der Buchhaltung",
"blocks": [
{
"t": "p",
"x": "Die Tabelle zeigt einen Ausschnitt der Liste. Jede Zeile steht für einen Artikel auf einer Rechnung."
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**kundennr**",
"**firma**",
"**ort**",
"**artikel**",
"**menge**",
"**preis**"
],
"rows": [
[
"1001",
"12.01.2027",
"101",
"Bäckerei Sonnenschein",
"Köln",
"Kassensystem Start",
"1",
"350.00"
],
[
"1001",
"12.01.2027",
"101",
"Bäckerei Sonnenschein",
"Köln",
"Schulung (1 Tag)",
"2",
"680.00"
],
[
"1002",
"15.01.2027",
"102",
"Zweirad Kettenblatt",
"Dortmund",
"Barcode-Scanner",
"3",
"129.50"
],
[
"1003",
"28.01.2027",
"101",
"Bäckerei Sonnenschein",
"Köln",
"Wartungsvertrag (1 Monat)",
"12",
"59.00"
],
[
"1004",
"03.02.2027",
"103",
"Blumenhaus Tulpe",
"Bonn",
"Kassensystem Start",
"1",
"350.00"
],
[
"1004",
"03.02.2027",
"103",
"Blumenhaus Tulpe",
"Bonn",
"Barcode-Scanner",
"1",
"129.50"
]
]
}
]
},
{
"title": "Redundanz und ihre Folgen",
"blocks": [
{
"t": "p",
"x": "Der Name und der Ort der Bäckerei Sonnenschein stehen dreimal in der Liste. Dieselbe Information ist mehrfach gespeichert. Das nennt man **Redundanz**. Redundanz führt zu drei typischen Fehlern. Man nennt sie **Anomalien**."
},
{
"t": "ul",
"items": [
"**Änderungsanomalie:** Die Bäckerei zieht nach Bonn. Der Ort muss in drei Zeilen geändert werden. Wird eine Zeile vergessen, widersprechen sich die Daten.",
"**Einfügeanomalie:** Der neue Kunde Getränke Quelle hat noch keine Rechnung. Ohne Rechnungsnummer lässt er sich nicht sinnvoll in die Liste eintragen.",
"**Löschanomalie:** Die Rechnung 1002 wird gelöscht. Damit verschwindet auch alles, was über den Kunden Zweirad Kettenblatt gespeichert war."
]
},
{
"t": "box",
"kind": "merke",
"x": "Redundanz bedeutet: Dieselbe Information ist mehrfach gespeichert. Redundanz kostet Arbeit und führt zu widersprüchlichen Daten. Das Ziel einer Datenbank ist: Jede Information steht genau einmal an genau einer Stelle."
}
]
},
{
"title": "Die Lösung: mehrere Tabellen",
"blocks": [
{
"t": "p",
"x": "Die Daten werden auf mehrere Tabellen verteilt. Jede Tabelle beschreibt genau eine Sache. Hier sind es die Kunden und die Rechnungen."
},
{
"t": "p",
"x": "**Tabelle kunde**"
},
{
"t": "table",
"head": [
"**kundennr**",
"**firma**",
"**ort**"
],
"rows": [
[
"101",
"Bäckerei Sonnenschein",
"Köln"
],
[
"102",
"Zweirad Kettenblatt",
"Dortmund"
],
[
"103",
"Blumenhaus Tulpe",
"Bonn"
]
]
},
{
"t": "p",
"x": "**Tabelle rechnung**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**kundennr**"
],
"rows": [
[
"1001",
"12.01.2027",
"101"
],
[
"1002",
"15.01.2027",
"102"
],
[
"1003",
"28.01.2027",
"101"
],
[
"1004",
"03.02.2027",
"103"
]
]
},
{
"t": "p",
"x": "Der Ort der Bäckerei Sonnenschein steht jetzt nur noch einmal. In der Tabelle rechnung steht statt Firma und Ort nur noch die Kundennummer. Über diese Nummer findet man den Kunden in der Tabelle kunde. Eine Datenbank, die ihre Daten in verknüpften Tabellen speichert, heißt **relationale Datenbank**."
}
]
},
{
"title": "Die Grundbegriffe",
"blocks": [
{
"t": "ul",
"items": [
"**Tabelle (Relation):** enthält alle Daten zu einer Sache, zum Beispiel zu allen Kunden.",
"**Datensatz:** eine Zeile der Tabelle. Sie beschreibt genau ein Ding, zum Beispiel den Kunden 102.",
"**Attribut:** eine Spalte der Tabelle, zum Beispiel firma. In einer Spalte stehen immer gleichartige Werte.",
"**Attributwert:** der Inhalt eines einzelnen Feldes, zum Beispiel Dortmund.",
"**Primärschlüssel:** ein Attribut, dessen Wert in jeder Zeile anders ist. Damit lässt sich jeder Datensatz eindeutig finden. In der Tabelle kunde ist das die kundennr.",
"**Fremdschlüssel:** ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. In der Tabelle rechnung ist das die kundennr."
]
},
{
"t": "p",
"x": "Kurzschreibweise: kunde(kundennr, firma, ort) und rechnung(rechnungsnr, datum, ↑kundennr). Der Primärschlüssel ist unterstrichen, der Fremdschlüssel hat einen Pfeil."
},
{
"t": "box",
"kind": "merke",
"x": "Der Primärschlüssel macht jeden Datensatz eindeutig. Der Fremdschlüssel verbindet zwei Tabellen: Sein Wert muss als Primärschlüssel in der anderen Tabelle vorkommen."
}
]
},
{
"title": "Das kennen Sie schon aus 12.1",
"blocks": [
{
"t": "table",
"head": [
"**Java (12.1)**",
"**Datenbank (12.2)**"
],
"rows": [
[
"Klasse Kunde",
"Tabelle kunde"
],
[
"ein Objekt der Klasse",
"ein Datensatz (eine Zeile)"
],
[
"Attribut",
"Attribut (eine Spalte)"
],
[
"Attributwert",
"Attributwert (ein Feld)"
],
[
"Attribut vom Typ einer anderen Klasse",
"Fremdschlüssel"
]
]
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Redundanz finden",
"x": "Betrachten Sie die Rechnungsliste aus Abschnitt 1.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welche Angaben stehen mehrfach in der Liste? Nennen Sie drei Beispiele.",
"sol": "Zum Beispiel: Firma und Ort der Bäckerei Sonnenschein (dreimal), Firma und Ort des Blumenhauses Tulpe (zweimal), das Datum der Rechnung 1001 (zweimal), Bezeichnung und Preis des Kassensystems Start (zweimal), Bezeichnung und Preis des Barcode-Scanners (zweimal).",
"accept": [
"Zum Beispiel"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Die Bäckerei Sonnenschein zieht nach Bonn. In wie vielen Zeilen muss der Ort geändert werden?",
"sol": "In 3 Zeilen.",
"accept": [
"In 3 Zeilen"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Das Blumenhaus Tulpe heißt ab sofort „Blumenhaus Tulpe und Rose“. In wie vielen Zeilen muss die Firma geändert werden?",
"sol": "In 2 Zeilen.",
"accept": [
"In 2 Zeilen"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Zum Beispiel: Firma und Ort der Bäckerei Sonnenschein (dreimal), Firma und Ort des Blumenhauses Tulpe (zweimal), das Datum der Rechnung 1001 (zweimal), Bezeichnung und Preis des Kassensystems Start (zweimal), Bezeichnung und Preis des Barcode-Scanners (zweimal). b) In 3 Zeilen. c) In 2 Zeilen."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Begriffe am Beispiel",
"x": "Betrachten Sie die Tabelle kunde aus Abschnitt 3.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Wie viele Datensätze hat die Tabelle?",
"sol": "3",
"num": 3.0
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Wie viele Attribute hat die Tabelle?",
"sol": "3",
"num": 3.0
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Nennen Sie zwei Attributwerte aus dem Datensatz mit der Kundennummer 103.",
"sol": "Zwei der Werte 103, Blumenhaus Tulpe und Bonn."
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Welches Attribut ist der Primärschlüssel?",
"sol": "kundennr",
"accept": [
"kundennr"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 3 b) 3 c) Zwei der Werte 103, Blumenhaus Tulpe und Bonn. d) kundennr"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückentext",
"x": "Setzen Sie ein: Datensatz, Fremdschlüssel, Primärschlüssel, Redundanz, Spalte.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Eine Zeile einer Tabelle heißt                                  .",
"sol": "Datensatz",
"accept": [
"Datensatz"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Ein Attribut ist eine                                   der Tabelle.",
"sol": "Spalte",
"accept": [
"Spalte"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Steht dieselbe Information mehrfach in den Daten, spricht man von                                  .",
"sol": "Redundanz",
"accept": [
"Redundanz"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Der                                   hat in jeder Zeile einen anderen Wert.",
"sol": "Primärschlüssel",
"accept": [
"Primärschlüssel"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Der                                   verweist auf einen Datensatz in einer anderen Tabelle.",
"sol": "Fremdschlüssel",
"accept": [
"Fremdschlüssel"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Datensatz b) Spalte c) Redundanz d) Primärschlüssel e) Fremdschlüssel"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Welche Anomalie?",
"x": "Alle drei Fälle beziehen sich auf die Rechnungsliste aus Abschnitt 1. Schreiben Sie Änderungsanomalie, Einfügeanomalie oder Löschanomalie dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Die wheresoft GmbH nimmt den Etikettendrucker neu ins Sortiment auf. Noch hat ihn niemand gekauft. In der Liste lässt er sich nicht eintragen.",
"sol": "Einfügeanomalie: Ein Artikel ohne Rechnung lässt sich nicht speichern.",
"accept": [
"Einfügeanomalie"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Die Rechnung 1002 wird storniert, ihre Zeile wird gelöscht. Danach weiß niemand mehr, in welcher Stadt der Kunde Zweirad Kettenblatt sitzt.",
"sol": "Löschanomalie: Mit der Rechnung gehen die Kundendaten verloren.",
"accept": [
"Löschanomalie"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Das Blumenhaus Tulpe ändert seinen Namen. Ein Kollege ändert die Firma in der ersten Zeile der Rechnung 1004 und vergisst die zweite.",
"sol": "Änderungsanomalie: Die Änderung wurde nicht in allen Zeilen durchgeführt, die Daten widersprechen sich.",
"accept": [
"Änderungsanomalie"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Einfügeanomalie: Ein Artikel ohne Rechnung lässt sich nicht speichern. b) Löschanomalie: Mit der Rechnung gehen die Kundendaten verloren. c) Änderungsanomalie: Die Änderung wurde nicht in allen Zeilen durchgeführt, die Daten widersprechen sich."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Ein guter Primärschlüssel",
"x": "Die neue Tabelle lautet artikel(artikelnr, bezeichnung, preis).",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Warum eignet sich das Attribut preis nicht als Primärschlüssel?",
"sol": "Zwei Artikel können denselben Preis haben. Außerdem ändern sich Preise. Ein Primärschlüssel muss in jeder Zeile anders sein und soll sich nicht ändern."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Warum ist auch die bezeichnung keine gute Wahl, obwohl jeder Artikel anders heißt?",
"sol": "Bezeichnungen können sich ändern, werden leicht unterschiedlich geschrieben (Tippfehler, Groß- und Kleinschreibung) und könnten bei neuen Artikeln doppelt vorkommen. Lange Texte sind außerdem als Verweis in anderen Tabellen unpraktisch."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Welches Attribut wählen Sie?",
"sol": "artikelnr",
"accept": [
"artikelnr"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Zwei Artikel können denselben Preis haben. Außerdem ändern sich Preise. Ein Primärschlüssel muss in jeder Zeile anders sein und soll sich nicht ändern. b) Bezeichnungen können sich ändern, werden leicht unterschiedlich geschrieben (Tippfehler, Groß- und Kleinschreibung) und könnten bei neuen Artikeln doppelt vorkommen. Lange Texte sind außerdem als Verweis in anderen Tabellen unpraktisch. c) artikelnr"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Dem Fremdschlüssel folgen",
"x": "Benutzen Sie die Tabellen kunde und rechnung aus Abschnitt 3.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welche Firma hat die Rechnung 1004 erhalten?",
"sol": "Blumenhaus Tulpe. Weg: In der Zeile 1004 steht die kundennr 103, in der Tabelle kunde gehört 103 zum Blumenhaus Tulpe.",
"accept": [
"Blumenhaus Tulpe"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Rechnungsnummern gehören zur Bäckerei Sonnenschein?",
"sol": "1001 und 1003. Weg: Die Bäckerei hat die kundennr 101. Sie steht in der Tabelle rechnung in zwei Zeilen."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Jemand trägt in die Tabelle rechnung eine neue Zeile mit der kundennr 999 ein. Warum ist das ein Fehler?",
"sol": "In der Tabelle kunde gibt es keinen Kunden mit der Nummer 999. Die Rechnung würde auf einen Kunden verweisen, den es nicht gibt. Der Wert eines Fremdschlüssels muss als Primärschlüssel in der anderen Tabelle vorkommen."
}
],
"solution": [
{
"t": "p",
"x": "a) Blumenhaus Tulpe. Weg: In der Zeile 1004 steht die kundennr 103, in der Tabelle kunde gehört 103 zum Blumenhaus Tulpe. b) 1001 und 1003. Weg: Die Bäckerei hat die kundennr 101. Sie steht in der Tabelle rechnung in zwei Zeilen. c) In der Tabelle kunde gibt es keinen Kunden mit der Nummer 999. Die Rechnung würde auf einen Kunden verweisen, den es nicht gibt. Der Wert eines Fremdschlüssels muss als Primärschlüssel in der anderen Tabelle vorkommen."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Die Liste weiter zerlegen",
"x": "Auch die Artikel stehen in der Rechnungsliste mehrfach.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Füllen Sie die Tabelle artikel mit allen Artikeln aus der Rechnungsliste. Vergeben Sie die Artikelnummern selbst."
},
{
"id": "s2",
"type": "trace",
"head": [
"**artikelnr**",
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"=",
"Kassensystem Start",
"350.00"
],
[
"=",
"Schulung (1 Tag)",
"680.00"
],
[
"=",
"Barcode-Scanner",
"129.50"
],
[
"=",
"Wartungsvertrag (1 Monat)",
"59.00"
]
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Angabe aus der Rechnungsliste passt weder in die Tabelle kunde noch in die Tabelle rechnung noch in die Tabelle artikel? Machen Sie einen Vorschlag, wo sie gespeichert werden könnte."
}
],
"solution": [
{
"t": "p",
"x": "a) Die Nummern sind frei wählbar, jede Nummer darf nur einmal vorkommen."
},
{
"t": "table",
"head": [
"**artikelnr**",
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"1",
"Kassensystem Start",
"350.00"
],
[
"2",
"Schulung (1 Tag)",
"680.00"
],
[
"3",
"Barcode-Scanner",
"129.50"
],
[
"4",
"Wartungsvertrag (1 Monat)",
"59.00"
]
]
},
{
"t": "p",
"x": "**b)** Die Menge. Sie gehört weder allein zur Rechnung (eine Rechnung hat mehrere Artikel mit verschiedenen Mengen) noch allein zum Artikel. Es fehlt auch die Information, welcher Artikel auf welcher Rechnung steht. Vorschlag: eine vierte Tabelle mit den Spalten rechnungsnr, artikelnr und menge. Genau diese Tabelle entsteht auf Blatt M04 unter dem Namen rechnungsposition."
}
]
}
],
"reflexion": {
"q": "Wo begegnet Ihnen im Alltag eine Liste, in der dieselbe Angabe mehrfach steht (zum Beispiel Kontakte, Vereinslisten, Bestellungen)? Welches Problem kann dabei entstehen?",
"a": "Individuelle Lösung. Beispiel: In der Kontaktliste des Sportvereins steht bei jedem Mitglied einer Familie dieselbe Adresse. Zieht die Familie um, wird die Adresse leicht nur bei einem Mitglied geändert."
},
"bezug": "Bildungsplan 12.2 (Grundelemente einer relationalen Datenbank, Redundanz und Anomalien)",
"bild": {
"id": "IMG-12.2-M01-01",
"alt": "Eine riesige, unordentliche Liste auf einem Bildschirm, in der derselbe Eintrag mehrfach in widersprüchlichen Farben vorkommt.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine riesige, unordentliche Liste auf einem Bildschirm, in der derselbe Eintrag mehrfach in widersprüchlichen Farben vorkommt. Eine Person schneidet die Liste mit einer großen Schere in zwei ordentliche Tabellen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Der Ort stand nur einmal im Kunden-Objekt. Eine Änderung an dieser einen Stelle galt sofort für alle Rechnungen. b) Dieselbe Information (derselbe Code oder dieselben Daten) ist mehrfach vorhanden. c) Damit jeder Kunde eindeutig erkannt wird, auch wenn zwei Kunden gleich heißen oder ein Kunde seinen Namen ändert."
}
]
};
