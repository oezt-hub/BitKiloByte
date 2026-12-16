window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M02"] = {
"auto": true,
"situation": "Die wheresoft GmbH will ihre Rechnungsverwaltung auf eine Datenbank umstellen. In 12.1 haben Sie gelernt: Erst kommt das Klassendiagramm, dann der Code. Bei Datenbanken ist es genauso. Bevor die erste Tabelle angelegt wird, entsteht ein Plan. Dieser Plan heißt Entity-Relationship-Modell, kurz ER-Modell.",
"ziel": "Am Ende der Stunde können Sie ein ER-Diagramm lesen und für eine einfache Situation mit zwei Entitätstypen selbst zeichnen.",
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
"q": "Was ist ein Fremdschlüssel?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Nennen Sie eine Anomalie und erklären Sie sie in einem Satz."
}
],
"info": [
{
"title": "Die Bausteine des ER-Diagramms",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.2-M02-2.png",
"alt": "Abbildung 2 zu 12.2-M02",
"key": "P2"
},
{
"t": "ul",
"items": [
"**Entitätstyp (Rechteck):** eine Sorte von Dingen, über die Daten gespeichert werden, zum Beispiel Kunde oder Rechnung. Ein einzelnes Ding heißt **Entität**, zum Beispiel der Kunde Bäckerei Sonnenschein.",
"**Attribut (Oval):** eine Eigenschaft des Entitätstyps, zum Beispiel firma.",
"**Schlüsselattribut (unterstrichen):** das Attribut, das jede Entität eindeutig macht, zum Beispiel kundennr.",
"**Beziehungstyp (Raute):** verbindet zwei Entitätstypen. In der Raute steht ein Verb, zum Beispiel „erhält“.",
"**Kardinalität (1 und n):** gibt an, wie viele Entitäten an der Beziehung beteiligt sind."
]
},
{
"t": "box",
"kind": "merke",
"x": "Entitätstypen sind Substantive (Kunde, Rechnung). Beziehungen sind Verben (erhält). Attribute sind Eigenschaften (firma, datum)."
}
]
},
{
"title": "Die Kardinalität 1:n bestimmen",
"blocks": [
{
"t": "p",
"x": "Die Kardinalität findet man immer mit zwei Fragen, eine für jede Richtung."
},
{
"t": "ul",
"items": [
"Frage 1: Wie viele Rechnungen kann **ein** Kunde erhalten? Antwort: mehrere. Deshalb steht bei Rechnung ein **n**.",
"Frage 2: Zu wie vielen Kunden gehört **eine** Rechnung? Antwort: zu genau einem. Deshalb steht bei Kunde eine **1**."
]
},
{
"t": "p",
"x": "Gelesen wird das Diagramm so: „Ein Kunde erhält n Rechnungen. Eine Rechnung gehört zu genau einem Kunden.“ Diese Beziehung heißt 1:n-Beziehung (sprich: eins zu n)."
},
{
"t": "box",
"kind": "achtung",
"x": "Stellen Sie immer beide Fragen. Wer nur in eine Richtung fragt, zeichnet oft die falsche Kardinalität."
}
]
},
{
"title": "In vier Schritten zum ER-Diagramm",
"blocks": [
{
"t": "p",
"x": "**1.** Entitätstypen finden: Über welche Dinge sollen Daten gespeichert werden? (Substantive im Text)"
},
{
"t": "p",
"x": "**2.** Attribute zuordnen und das Schlüsselattribut unterstreichen."
},
{
"t": "p",
"x": "**3.** Beziehungen finden: Was haben die Entitätstypen miteinander zu tun? (Verben im Text)"
},
{
"t": "p",
"x": "**4.** Kardinalitäten mit den zwei Fragen bestimmen und eintragen."
}
]
},
{
"title": "ER-Diagramm und Klassendiagramm im Vergleich",
"blocks": [
{
"t": "table",
"head": [
"**Klassendiagramm (12.1)**",
"**ER-Diagramm (12.2)**"
],
"rows": [
[
"Klasse",
"Entitätstyp"
],
[
"Objekt",
"Entität"
],
[
"Attribut",
"Attribut"
],
[
"Assoziation mit Multiplizitäten",
"Beziehung mit Kardinalitäten"
],
[
"Methoden",
"gibt es nicht: Eine Datenbank speichert nur Daten"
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
"title": "Das Diagramm lesen",
"x": "Betrachten Sie das ER-Diagramm aus Abschnitt 1.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Entitätstypen gibt es?",
"sol": "Kunde und Rechnung"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Attribute hat der Entitätstyp Rechnung?",
"sol": "rechnungsnr, datum und status"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Welches ist das Schlüsselattribut von Kunde?",
"sol": "kundennr",
"accept": [
"kundennr"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Wie heißt die Beziehung?",
"sol": "erhält",
"accept": [
"erhält"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Kunde und Rechnung b) rechnungsnr, datum und status c) kundennr d) erhält"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Entitätstyp oder Entität?",
"x": "Schreiben Sie T für Entitätstyp oder E für Entität dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Kunde",
"sol": "T",
"accept": [
"T"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Bäckerei Sonnenschein",
"sol": "E",
"accept": [
"E"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Artikel",
"sol": "T",
"accept": [
"T"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "der Barcode-Scanner mit der Artikelnummer 6",
"sol": "E",
"accept": [
"E"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "die Rechnung 1004",
"sol": "E",
"accept": [
"E"
]
},
{
"id": "f",
"type": "field",
"lbl": "f",
"q": "Rechnung",
"sol": "T. Erklärung: Der Entitätstyp ist die Sorte (wie die Klasse), die Entität ist das einzelne Ding (wie das Objekt).",
"accept": [
"T"
]
}
],
"solution": [
{
"t": "p",
"x": "a) T b) E c) T d) E e) E f) T. Erklärung: Der Entitätstyp ist die Sorte (wie die Klasse), die Entität ist das einzelne Ding (wie das Objekt)."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Die zwei Fragen",
"x": "Ergänzen Sie die Lücken für die Beziehung zwischen Kunde und Rechnung.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Ein Kunde erhält                                   Rechnungen. Deshalb steht bei Rechnung ein          .",
"sol": "mehrere Rechnungen, deshalb steht bei Rechnung ein n."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Eine Rechnung gehört zu                                   Kunden. Deshalb steht bei Kunde eine          .",
"sol": "genau einem Kunden, deshalb steht bei Kunde eine 1."
}
],
"solution": [
{
"t": "p",
"x": "a) mehrere Rechnungen, deshalb steht bei Rechnung ein n. b) genau einem Kunden, deshalb steht bei Kunde eine 1."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Vom Text zum ER-Diagramm",
"x": "Lesen Sie den Text.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "„Die wheresoft GmbH kauft ihre Geräte bei Lieferanten ein. Zu jedem Lieferanten werden die Lieferantennummer, die Firma und der Ort gespeichert. Zu jedem Artikel werden die Artikelnummer, die Bezeichnung und der Preis gespeichert. Ein Lieferant liefert mehrere Artikel. Jeder Artikel wird von genau einem Lieferanten geliefert.“"
}
]
},
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Unterstreichen Sie im Text die beiden Entitätstypen und kreisen Sie das Verb für die Beziehung ein.",
"sol": "Entitätstypen: Lieferant und Artikel. Verb: liefert.",
"accept": [
"Entitätstypen"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Notieren Sie die Attribute. Unterstreichen Sie die Schlüsselattribute.",
"sol": "Lieferant: lieferantnr, firma, ort. Artikel: artikelnr, bezeichnung, preis.",
"accept": [
"Lieferant"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Zeichnen Sie das ER-Diagramm mit Attributen und Kardinalitäten.",
"sol": ""
}
],
"solution": [
{
"t": "p",
"x": "a) Entitätstypen: Lieferant und Artikel. Verb: liefert. b) Lieferant: lieferantnr, firma, ort. Artikel: artikelnr, bezeichnung, preis. c)"
},
{
"t": "pic",
"src": "img/doc/12.2-M02-L-1.png",
"alt": "Abbildung 1 zu 12.2-M02-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Ein Lieferant liefert mehrere Artikel, deshalb steht das n bei Artikel. Jeder Artikel kommt von genau einem Lieferanten, deshalb steht die 1 bei Lieferant."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Richtig oder falsch?",
"x": "Kreuzen Sie die richtigen Aussagen an.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ein Entitätstyp wird als Rechteck gezeichnet."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ „Bäckerei Sonnenschein“ ist ein Entitätstyp."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Das Schlüsselattribut wird unterstrichen."
}
]
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Eine Beziehung wird als Raute gezeichnet und mit einem Verb benannt."
}
]
},
{
"id": "s5",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Im ER-Diagramm stehen auch die Methoden."
}
]
},
{
"id": "s6",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Bei einer 1:n-Beziehung steht das n bei dem Entitätstyp, von dem es mehrere geben kann."
}
]
},
{
"id": "notiz",
"type": "open",
"q": "Ihre Lösung:"
}
],
"solution": [
{
"t": "p",
"x": "Richtig sind die erste, die dritte, die vierte und die sechste Aussage. Zur zweiten Aussage: Die Bäckerei Sonnenschein ist eine Entität, der Entitätstyp heißt Kunde. Zur fünften Aussage: Ein ER-Diagramm enthält keine Methoden."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "experte",
"title": "Die Schulungsräume",
"x": "Die wheresoft GmbH hat zwei Schulungsräume. Zu jedem Raum werden die Raumnummer, der Name und die Anzahl der Plätze gespeichert. In jedem Raum finden viele Schulungstermine statt. Ein Schulungstermin findet in genau einem Raum statt. Zu jedem Termin werden die Terminnummer und das Datum gespeichert.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Zeichnen Sie das ER-Diagramm."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Begründen Sie die Kardinalitäten mit den zwei Fragen."
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "pic",
"src": "img/doc/12.2-M02-L-2.png",
"alt": "Abbildung 2 zu 12.2-M02-L",
"key": "P2"
},
{
"t": "p",
"x": "**b)** Frage 1: Wie viele Termine finden in einem Raum statt? Mehrere, deshalb steht das n bei Schulungstermin. Frage 2: In wie vielen Räumen findet ein Termin statt? In genau einem, deshalb steht die 1 bei Schulungsraum."
}
]
}
],
"reflexion": {
"q": "Was ist im ER-Diagramm genauso wie im Klassendiagramm? Was ist anders? Nennen Sie je einen Punkt.",
"a": "Gleich: Beide Diagramme zeigen „Sorten von Dingen“ mit ihren Attributen und die Beziehungen zwischen ihnen mit Mengenangaben. Anders: Das ER-Diagramm hat eigene Formen (Oval, Raute), kennt keine Methoden und zeigt das Schlüsselattribut."
},
"bezug": "Bildungsplan 12.2 (Datenbankmodellierung mit Entity-Relationship-Diagramm)",
"bild": {
"id": "IMG-12.2-M02-01",
"alt": "Ein Whiteboard mit Rechtecken, Ovalen und einer Raute, verbunden durch Linien (ein ER-Diagramm ohne Schrift).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Whiteboard mit Rechtecken, Ovalen und einer Raute, verbunden durch Linien (ein ER-Diagramm ohne Schrift). Zwei Personen planen mit Klebezetteln. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Ein Attribut, dessen Wert in jeder Zeile anders ist. Es macht jeden Datensatz eindeutig. b) Ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. c) Zum Beispiel die Änderungsanomalie: Eine Angabe steht mehrfach in den Daten und wird nur an einer Stelle geändert. Danach widersprechen sich die Daten."
}
]
};
