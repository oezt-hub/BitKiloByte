window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-S1"] = {
"auto": true,
"situation": "Heute schreiben einige aus dem Kurs die Klausur. Sie arbeiten in dieser Doppelstunde selbstständig und leise. Die wheresoft GmbH bestellt ihre Geräte bei Lieferanten. Auch das Bestellwesen soll in die Datenbank. An diesem neuen Beispiel wiederholen Sie den ganzen Datenbankentwurf.",
"ziel": "Am Ende der Doppelstunde haben Sie Grundbegriffe, ER-Modell, Relationenmodell und Normalformen an einem neuen Beispiel angewendet und wissen, was Sie sicher können.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Was ist ein Primärschlüssel?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Mit welchen Formen zeichnet man Entitätstyp, Attribut und Beziehung?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Wie lauten die zwei Fragen zur Kardinalität für Lieferant und Bestellung?"
}
],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "p",
"x": "**So arbeiten Sie:** Die Stationen 1 bis 4 sind Pflicht (Basis), die Stationen 5 bis 7 sind das Ziel (Standard), die Stationen 8 und 9 sind für Schnelle (Experte). Vergleichen Sie nach jeder Station mit dem ausliegenden Lösungsblatt. Einen Rechner brauchen Sie heute nicht."
}
]
},
{
"title": "Der Spickzettel",
"blocks": [
{
"t": "ul",
"items": [
"**Begriffe:** Tabelle, Datensatz (Zeile), Attribut (Spalte), Primärschlüssel (eindeutig, unterstrichen), Fremdschlüssel (Verweis, mit Pfeil ↑).",
"**Anomalien:** Änderungsanomalie, Einfügeanomalie, Löschanomalie. Ursache ist immer Redundanz.",
"**ER-Diagramm:** Entitätstyp als Rechteck, Attribut als Oval, Schlüsselattribut unterstrichen, Beziehung als Raute mit Verb. Kardinalitäten 1:1, 1:n, n:m mit den zwei Fragen bestimmen.",
"**Regel 1:** Jeder Entitätstyp wird eine Tabelle.",
"**Regel 2:** Bei 1:n kommt der Primärschlüssel der 1-Seite als Fremdschlüssel in die Tabelle der n-Seite.",
"**Regel 3:** Eine n:m-Beziehung wird eine eigene Tabelle mit den Schlüsseln beider Seiten und den Beziehungsattributen.",
"**Normalformen:** 1NF nur ein Wert pro Feld. 2NF alles hängt vom ganzen Schlüssel ab. 3NF nichts hängt von einem Nichtschlüssel ab."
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
"title": "Begriffe",
"x": "Betrachten Sie die Tabelle lieferant.",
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
"**ort**"
],
"rows": [
[
"501",
"Technikgroßhandel Nord",
"Hamburg"
],
[
"502",
"Bürowelt West",
"Aachen"
],
[
"503",
"Kassenprofi Süd",
"München"
]
]
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Wie viele Datensätze und wie viele Attribute hat die Tabelle?",
"sol": "3 Datensätze und 3 Attribute."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welches Attribut ist der Primärschlüssel?",
"sol": "lieferantnr",
"accept": [
"lieferantnr"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Notieren Sie die Tabelle in Kurzschreibweise.",
"sol": "lieferant(lieferantnr, firma, ort)",
"accept": [
"lieferant"
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) 3 Datensätze und 3 Attribute. b) lieferantnr c) lieferant(lieferantnr, firma, ort)"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Anomalien",
"x": "Bisher stehen alle Bestellungen in einer Liste mit den Spalten bestellnr, datum, lieferantfirma, lieferantort, artikel und menge. Schreiben Sie die passende Anomalie dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Die Bürowelt West zieht um. Der Ort wird nur in zwei von fünf Zeilen geändert.",
"sol": "Änderungsanomalie",
"accept": [
"Änderungsanomalie"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Der neue Lieferant Kassenprofi Süd lässt sich erst eintragen, wenn es eine Bestellung gibt.",
"sol": "Einfügeanomalie",
"accept": [
"Einfügeanomalie"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Die einzige Bestellung bei Bürowelt West wird gelöscht. Der Ort des Lieferanten ist danach nicht mehr bekannt.",
"sol": "Löschanomalie",
"accept": [
"Löschanomalie"
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) Änderungsanomalie b) Einfügeanomalie c) Löschanomalie"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Kardinalitäten",
"x": "Schreiben Sie 1:1, 1:n oder n:m dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Ein Lieferant erhält mehrere Bestellungen. Eine Bestellung geht an genau einen Lieferanten.",
"sol": "1:n",
"accept": [
"1:n"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Eine Bestellung umfasst mehrere Artikel. Ein Artikel kommt in mehreren Bestellungen vor.",
"sol": "n:m",
"accept": [
"n:m"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "In einem Schulungsraum stehen mehrere Geräte. Ein Gerät steht in genau einem Raum.",
"sol": "1:n",
"accept": [
"1:n"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Jeder Firmenwagen hat genau einen Stellplatz. Auf jedem Stellplatz steht genau ein Firmenwagen.",
"sol": "1:1",
"accept": [
"1:1"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Ein Kunde bucht mehrere Kurse. Ein Kurs wird von mehreren Kunden gebucht.",
"sol": "n:m",
"accept": [
"n:m"
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) 1:n b) n:m c) 1:n d) 1:1 e) n:m"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "basis",
"title": "Ein ER-Diagramm lesen",
"x": "",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.2-S1-1.png",
"alt": "Abbildung 1 zu 12.2-S1",
"key": "P1"
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Entitätstypen gibt es?",
"sol": "Lieferant, Bestellung, Artikel"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Nennen Sie die drei Schlüsselattribute.",
"sol": "lieferantnr, bestellnr, artikelnr"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Lesen Sie die Beziehung „umfasst“ in beide Richtungen und schreiben Sie die zwei Sätze auf.",
"sol": "Eine Bestellung umfasst mehrere Artikel. Ein Artikel kommt in mehreren Bestellungen vor."
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Warum hängt das Attribut menge an der Raute und nicht am Artikel?",
"sol": "Die Menge hängt von der Bestellung und vom Artikel ab: Derselbe Artikel wird in jeder Bestellung in einer anderen Menge bestellt. Sie ist deshalb ein Beziehungsattribut."
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) Lieferant, Bestellung, Artikel b) lieferantnr, bestellnr, artikelnr c) Eine Bestellung umfasst mehrere Artikel. Ein Artikel kommt in mehreren Bestellungen vor. d) Die Menge hängt von der Bestellung und vom Artikel ab: Derselbe Artikel wird in jeder Bestellung in einer anderen Menge bestellt. Sie ist deshalb ein Beziehungsattribut."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Das Relationenmodell",
"x": "Überführen Sie das ER-Diagramm aus Station 4 in ein Relationenmodell. Notieren Sie alle Tabellen in Kurzschreibweise.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "ul",
"items": [
"lieferant(lieferantnr, firma, ort) – Regel 1",
"bestellung(bestellnr, datum, ↑lieferantnr) – Regel 1 und Regel 2",
"artikel(artikelnr, bezeichnung) – Regel 1",
"bestellposition(↑bestellnr, ↑artikelnr, menge) – Regel 3"
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Ein ER-Diagramm zeichnen",
"x": "In jedem Schulungsraum stehen mehrere Geräte (zum Beispiel Beamer und Rechner). Jedes Gerät steht in genau einem Raum. Zum Raum werden die Raumnummer und der Name gespeichert. Zum Gerät werden die Gerätenummer, die Bezeichnung und das Kaufdatum gespeichert.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "pic",
"src": "img/doc/12.2-S1-L-1.png",
"alt": "Abbildung 1 zu 12.2-S1-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: In einem Raum stehen mehrere Geräte, deshalb steht das n bei Gerät. Ein Gerät steht in genau einem Raum, deshalb steht die 1 bei Schulungsraum."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "standard",
"title": "Die zweite Normalform",
"x": "Gegeben ist die Tabelle bestellposition(bestellnr, artikelnr, bezeichnung, menge).",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welches Attribut hängt nur von einem Teil des Schlüssels ab?",
"sol": "Die bezeichnung. Sie hängt nur von der artikelnr ab.",
"accept": [
"Die bezeichnung"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Zerlegen Sie die Tabelle in zwei Tabellen.",
"sol": "artikel(artikelnr, bezeichnung) und bestellposition(bestellnr, ↑artikelnr, menge)."
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) Die bezeichnung. Sie hängt nur von der artikelnr ab. b) artikel(artikelnr, bezeichnung) und bestellposition(bestellnr, ↑artikelnr, menge)."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Die dritte Normalform",
"x": "Gegeben ist die Tabelle bestellung(bestellnr, datum, lieferantnr, lieferantfirma, lieferantort).",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Warum ist die dritte Normalform verletzt?",
"sol": "lieferantfirma und lieferantort hängen von der lieferantnr ab und nicht direkt von der bestellnr. Die lieferantnr ist in dieser Tabelle kein Schlüssel. Bei jeder Bestellung desselben Lieferanten stehen Firma und Ort erneut da."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Zerlegen Sie die Tabelle.",
"sol": "bestellung(bestellnr, datum, ↑lieferantnr) und lieferant(lieferantnr, firma, ort)."
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) lieferantfirma und lieferantort hängen von der lieferantnr ab und nicht direkt von der bestellnr. Die lieferantnr ist in dieser Tabelle kein Schlüssel. Bei jeder Bestellung desselben Lieferanten stehen Firma und Ort erneut da. b) bestellung(bestellnr, datum, ↑lieferantnr) und lieferant(lieferantnr, firma, ort)."
}
]
},
{
"id": "A9",
"nr": "9",
"tier": "experte",
"title": "Daten eintragen",
"x": "Die Bestellung 9001 vom 05.04.2027 geht an den Lieferanten 501. Bestellt werden 10 Stück des Artikels 6 und 4 Stück des Artikels 7. Tragen Sie die Daten in die Tabellen Ihres Relationenmodells aus Station 5 ein.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "**bestellung**"
}
]
},
{
"id": "s2",
"type": "trace",
"head": [
"**bestellnr**",
"**datum**",
"**lieferantnr**"
],
"rows": [
[
"=",
"05.04.2027",
"501"
]
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "**bestellposition**"
}
]
},
{
"id": "s4",
"type": "trace",
"head": [
"**bestellnr**",
"**artikelnr**",
"**menge**"
],
"rows": [
[
"=",
"6",
"10"
],
[
"=",
"7",
"4"
]
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "**bestellung**"
},
{
"t": "table",
"head": [
"**bestellnr**",
"**datum**",
"**lieferantnr**"
],
"rows": [
[
"9001",
"05.04.2027",
"501"
]
]
},
{
"t": "p",
"x": "**bestellposition**"
},
{
"t": "table",
"head": [
"**bestellnr**",
"**artikelnr**",
"**menge**"
],
"rows": [
[
"9001",
"6",
"10"
],
[
"9001",
"7",
"4"
]
]
}
]
}
],
"reflexion": {
"q": "Kreuzen Sie an, was Sie ohne Hilfe können. Notieren Sie darunter, was Sie noch üben möchten.",
"a": "Individuelle Lösung. Wer bei den ersten drei Punkten der Checkliste unsicher ist, wiederholt die Basis-Aufgaben der Blätter M01 und M03. Wer bei den letzten drei Punkten unsicher ist, wiederholt die Basis-Aufgaben der Blätter M04 und M05.",
"blocks": [
{
"t": "p",
"x": "☐ Ich kann Primärschlüssel und Fremdschlüssel erklären und in einer Tabelle zeigen."
},
{
"t": "p",
"x": "☐ Ich kann die drei Anomalien unterscheiden."
},
{
"t": "p",
"x": "☐ Ich kann Kardinalitäten mit den zwei Fragen bestimmen."
},
{
"t": "p",
"x": "☐ Ich kann ein ER-Diagramm lesen und zeichnen."
},
{
"t": "p",
"x": "☐ Ich kann ein ER-Modell mit den drei Regeln in ein Relationenmodell überführen."
},
{
"t": "p",
"x": "☐ Ich kann prüfen, ob eine Tabelle in der zweiten und dritten Normalform ist."
}
]
},
"bild": {
"id": "IMG-12.2-S1-01",
"alt": "Ein Lieferwagen bringt Kartons.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Lieferwagen bringt Kartons. Daneben zeichnet eine Person auf einem Klemmbrett ein Diagramm aus Rechtecken, Ovalen und Rauten. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Ein Attribut, dessen Wert in jeder Zeile anders ist und das jeden Datensatz eindeutig macht. b) Entitätstyp als Rechteck, Attribut als Oval, Beziehung als Raute. c) Wie viele Bestellungen erhält ein Lieferant? (mehrere) An wie viele Lieferanten geht eine Bestellung? (an genau einen)"
}
]
};
