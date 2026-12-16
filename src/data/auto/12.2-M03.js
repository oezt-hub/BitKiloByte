window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M03"] = {
"auto": true,
"situation": "Das ER-Modell der wheresoft GmbH ist noch nicht fertig. Auf einer Rechnung stehen mehrere Artikel, und derselbe Artikel steht auf vielen Rechnungen. Diese Beziehung passt nicht zum Muster 1:n. Außerdem fragt die Buchhaltung: Wo wird eigentlich die Menge gespeichert?",
"ziel": "Am Ende der Stunde können Sie die drei Arten von Beziehungen unterscheiden, eine n:m-Beziehung mit Beziehungsattribut zeichnen und das vollständige ER-Modell der wheresoft GmbH lesen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Mit welchen Formen werden Entitätstyp, Attribut und Beziehung gezeichnet?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Wie lauten die zwei Fragen, mit denen man eine Kardinalität bestimmt? Formulieren Sie sie für Lieferant und Artikel."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was bedeutet das n in einer 1:n-Beziehung?"
}
],
"info": [
{
"title": "Drei Arten von Beziehungen",
"blocks": [
{
"t": "p",
"x": "**1:1 – Jeder Firmenwagen hat genau einen Stellplatz. Auf jedem Stellplatz steht genau ein Firmenwagen.**"
},
{
"t": "pic",
"src": "img/doc/12.2-M03-2.png",
"alt": "Abbildung 2 zu 12.2-M03",
"key": "P2"
},
{
"t": "p",
"x": "**1:n – Ein Kunde erhält mehrere Rechnungen. Eine Rechnung gehört zu genau einem Kunden.**"
},
{
"t": "pic",
"src": "img/doc/12.2-M03-4.png",
"alt": "Abbildung 4 zu 12.2-M03",
"key": "P4"
},
{
"t": "p",
"x": "**n:m – Eine Rechnung enthält mehrere Artikel. Ein Artikel steht auf mehreren Rechnungen.**"
},
{
"t": "pic",
"src": "img/doc/12.2-M03-6.png",
"alt": "Abbildung 6 zu 12.2-M03",
"key": "P6"
},
{
"t": "table",
"head": [
"**Art**",
"**Antworten auf die zwei Fragen**",
"**Beispiel**"
],
"rows": [
[
"1:1",
"einer – einer",
"Firmenwagen und Stellplatz"
],
[
"1:n",
"mehrere – einer",
"Kunde und Rechnung"
],
[
"n:m",
"mehrere – mehrere",
"Rechnung und Artikel"
]
]
},
{
"t": "box",
"kind": "merke",
"x": "Lautet die Antwort auf beide Fragen „mehrere“, ist es eine n:m-Beziehung. Der Buchstabe m bedeutet dasselbe wie n: mehrere. Man nimmt zwei Buchstaben, weil die Anzahlen verschieden sein können."
}
]
},
{
"title": "Ein Attribut an der Beziehung",
"blocks": [
{
"t": "p",
"x": "Auf der Rechnung 1001 stehen 2 Schulungstage und 12 Monate Wartung. Wohin gehört die Menge?"
},
{
"t": "ul",
"items": [
"Nicht zum Artikel: Die Schulung hat keine feste Menge. Auf jeder Rechnung ist sie anders.",
"Nicht zur Rechnung: Eine Rechnung hat für jeden Artikel eine andere Menge.",
"Die Menge gehört zur Kombination aus Rechnung und Artikel. Sie wird deshalb an die Raute der Beziehung gezeichnet. Ein solches Attribut heißt **Beziehungsattribut**."
]
}
]
},
{
"title": "Das vollständige ER-Modell der wheresoft GmbH",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.2-M03-8.png",
"alt": "Abbildung 8 zu 12.2-M03",
"key": "P8"
},
{
"t": "box",
"kind": "tipp",
"x": "Prüffrage für jedes Attribut: „Wovon hängt dieser Wert ab?“ Der Preis hängt nur vom Artikel ab. Das Datum hängt nur von der Rechnung ab. Die Menge hängt von der Rechnung und vom Artikel ab."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Kardinalitäten bestimmen",
"x": "Stellen Sie die zwei Fragen und schreiben Sie 1:1, 1:n oder n:m dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Kunde und Rechnung:",
"sol": "1:n",
"accept": [
"1:n"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Rechnung und Artikel:",
"sol": "n:m",
"accept": [
"n:m"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Lieferant und Artikel (jeder Artikel kommt von genau einem Lieferanten):",
"sol": "1:n",
"accept": [
"1:n"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Firmenwagen und Stellplatz:",
"sol": "1:1",
"accept": [
"1:1"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Kunde und Schulungskurs (ein Kunde bucht mehrere Kurse, ein Kurs wird von mehreren Kunden gebucht):",
"sol": "n:m",
"accept": [
"n:m"
]
},
{
"id": "f",
"type": "field",
"lbl": "f",
"q": "Land und Hauptstadt:",
"sol": "1:1",
"accept": [
"1:1"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 1:n b) n:m c) 1:n d) 1:1 e) n:m f) 1:1"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Das Gesamtmodell lesen",
"x": "Betrachten Sie das ER-Modell aus Abschnitt 3.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Wie viele Entitätstypen und wie viele Beziehungen enthält das Modell?",
"sol": "Drei Entitätstypen (Kunde, Rechnung, Artikel) und zwei Beziehungen (erhält, enthält)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Lesen Sie die Beziehung „enthält“ in beide Richtungen und schreiben Sie die beiden Sätze auf.",
"sol": "Eine Rechnung enthält mehrere Artikel. Ein Artikel steht auf mehreren Rechnungen."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Welches Attribut ist ein Beziehungsattribut?",
"sol": "menge",
"accept": [
"menge"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Kann nach diesem Modell eine Rechnung zu zwei Kunden gehören? Begründen Sie mit der Kardinalität.",
"sol": "Nein. Bei Kunde steht eine 1. Das bedeutet: Eine Rechnung gehört zu genau einem Kunden.",
"accept": [
"Nein"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Drei Entitätstypen (Kunde, Rechnung, Artikel) und zwei Beziehungen (erhält, enthält). b) Eine Rechnung enthält mehrere Artikel. Ein Artikel steht auf mehreren Rechnungen. c) menge d) Nein. Bei Kunde steht eine 1. Das bedeutet: Eine Rechnung gehört zu genau einem Kunden."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "standard",
"title": "Schulungen buchen",
"x": "Die wheresoft GmbH bietet Schulungskurse an. Zu jedem Kurs werden die Kursnummer, der Titel und der Tagespreis gespeichert. Zu jedem Kunden werden die Kundennummer und die Firma gespeichert. Ein Kunde bucht mehrere Kurse. Ein Kurs wird von mehreren Kunden gebucht. Bei jeder Buchung wird festgehalten, mit wie vielen Teilnehmenden der Kunde kommt (teilnehmerzahl).",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Zeichnen Sie das ER-Diagramm mit allen Attributen und Kardinalitäten."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Begründen Sie, wo Sie das Attribut teilnehmerzahl eingezeichnet haben."
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "pic",
"src": "img/doc/12.2-M03-L-1.png",
"alt": "Abbildung 1 zu 12.2-M03-L",
"key": "P1"
},
{
"t": "p",
"x": "**b)** Die Teilnehmerzahl hängt vom Kunden und vom Kurs ab: Derselbe Kunde kann zu einem Kurs mit zwei Personen und zu einem anderen Kurs mit fünf Personen kommen. Sie gehört deshalb als Beziehungsattribut an die Raute „bucht“."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Wohin gehört das Attribut?",
"x": "Schreiben Sie hinter jedes Attribut, wo es im Gesamtmodell aus Abschnitt 3 steht: Kunde, Rechnung, Artikel oder Beziehung „enthält“.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "preis",
"sol": "Artikel",
"accept": [
"Artikel"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "menge",
"sol": "Beziehung „enthält“",
"accept": [
"Beziehung „enthält“"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "datum",
"sol": "Rechnung",
"accept": [
"Rechnung"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "firma",
"sol": "Kunde",
"accept": [
"Kunde"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "kategorie",
"sol": "Artikel",
"accept": [
"Artikel"
]
},
{
"id": "f",
"type": "field",
"lbl": "f",
"q": "status",
"sol": "Rechnung",
"accept": [
"Rechnung"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Artikel b) Beziehung „enthält“ c) Rechnung d) Kunde e) Artikel f) Rechnung"
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "experte",
"title": "Das Modell erweitern",
"x": "Das Gesamtmodell soll um die Lieferanten erweitert werden (siehe Blatt M02, Aufgabe 4): Ein Lieferant liefert mehrere Artikel, jeder Artikel kommt von genau einem Lieferanten.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Zeichnen Sie das erweiterte Modell. Die Attribute von Kunde, Rechnung und Artikel dürfen Sie weglassen."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "In Zukunft soll derselbe Artikel bei mehreren Lieferanten eingekauft werden können. Was ändert sich im Modell?"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "pic",
"src": "img/doc/12.2-M03-L-2.png",
"alt": "Abbildung 2 zu 12.2-M03-L",
"key": "P2"
},
{
"t": "p",
"x": "**b)** Aus der 1:n-Beziehung wird eine n:m-Beziehung: Ein Lieferant liefert mehrere Artikel, und ein Artikel kommt von mehreren Lieferanten. An der Seite des Lieferanten steht dann statt der 1 ebenfalls ein Buchstabe für „mehrere“. Ein mögliches Beziehungsattribut wäre der Einkaufspreis, denn er hängt vom Artikel und vom Lieferanten ab."
}
]
}
],
"reflexion": {
"q": "Welche der drei Beziehungsarten war für Sie am schwersten zu erkennen? Woran machen Sie die Entscheidung in Zukunft fest?",
"a": "Individuelle Lösung. Tragfähig ist die Regel: immer beide Fragen stellen und die Antworten notieren, bevor die Zahlen ins Diagramm geschrieben werden."
},
"bezug": "Bildungsplan 12.2 (Datenbankmodellierung mit Entity-Relationship-Diagramm)",
"bild": {
"id": "IMG-12.2-M03-01",
"alt": "Viele Rechnungsblätter und viele Artikelkartons sind mit bunten Fäden kreuz und quer verbunden.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Viele Rechnungsblätter und viele Artikelkartons sind mit bunten Fäden kreuz und quer verbunden. In der Mitte sitzt ein Knoten mit einem kleinen Stapel-Symbol (die Menge). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Entitätstyp als Rechteck, Attribut als Oval, Beziehung als Raute. b) Wie viele Artikel liefert ein Lieferant? (mehrere) Von wie vielen Lieferanten kommt ein Artikel? (von genau einem) c) Das n bedeutet „mehrere“, also beliebig viele."
}
]
};
