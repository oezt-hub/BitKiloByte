window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M02"] = {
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
"m": 25,
"so": "Plenum",
"x": "Das Diagramm Kunde – erhält – Rechnung Schritt für Schritt an der Tafel aufbauen (erst Rechtecke, dann Ovale, dann Raute, zuletzt die Kardinalitäten). Die zwei Fragen laut stellen und beantworten lassen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 allein, Aufgabe 4 in Partnerarbeit, Aufgabe 6 für Schnelle."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Zwei Lösungen zu Aufgabe 4 unter der Dokumentenkamera vergleichen. Vergleichstabelle zum Klassendiagramm."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M02-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Diagramm lesen**. Betrachten Sie das ER-Diagramm aus Abschnitt 1.\na) Welche Entitätstypen gibt es?\nb) Welche Attribute hat der Entitätstyp Rechnung?\nc) Welches ist das Schlüsselattribut von Kunde?\nd) Wie heißt die Beziehung?",
"loesung": "a) Kunde und Rechnung b) rechnungsnr, datum und status c) kundennr d) erhält",
"eh": [
{
"p": 1,
"x": "a) Kunde und Rechnung"
},
{
"p": 1,
"x": "b) rechnungsnr, datum und status"
},
{
"p": 1,
"x": "c) kundennr"
},
{
"p": 1,
"x": "d) erhält"
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M02-A2",
"afb": "I",
"p": 6,
"type": "open",
"q": "**Entitätstyp oder Entität?**. Schreiben Sie T für Entitätstyp oder E für Entität dahinter.\na) Kunde\nb) Bäckerei Sonnenschein\nc) Artikel\nd) der Barcode-Scanner mit der Artikelnummer 6\ne) die Rechnung 1004\nf) Rechnung",
"loesung": "a) T b) E c) T d) E e) E f) T. Erklärung: Der Entitätstyp ist die Sorte (wie die Klasse), die Entität ist das einzelne Ding (wie das Objekt).",
"eh": [
{
"p": 1,
"x": "a) T"
},
{
"p": 1,
"x": "b) E"
},
{
"p": 1,
"x": "c) T"
},
{
"p": 1,
"x": "d) E"
},
{
"p": 1,
"x": "e) E"
},
{
"p": 1,
"x": "f) T. Erklärung: Der Entitätstyp ist die Sorte (wie die Klasse), die Entität ist das einzelne Ding (wie das Objekt)."
}
],
"space": 220,
"auto": true
},
{
"id": "12.2-M02-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Die zwei Fragen**. Ergänzen Sie die Lücken für die Beziehung zwischen Kunde und Rechnung.\na) Ein Kunde erhält                                   Rechnungen. Deshalb steht bei Rechnung ein          .\nb) Eine Rechnung gehört zu                                   Kunden. Deshalb steht bei Kunde eine          .",
"loesung": "a) mehrere Rechnungen, deshalb steht bei Rechnung ein n. b) genau einem Kunden, deshalb steht bei Kunde eine 1.",
"eh": [
{
"p": 1,
"x": "a) mehrere Rechnungen, deshalb steht bei Rechnung ein n."
},
{
"p": 1,
"x": "b) genau einem Kunden, deshalb steht bei Kunde eine 1."
}
],
"space": 100,
"auto": true
},
{
"id": "12.2-M02-A4",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Vom Text zum ER-Diagramm**. Lesen Sie den Text. „Die wheresoft GmbH kauft ihre Geräte bei Lieferanten ein. Zu jedem Lieferanten werden die Lieferantennummer, die Firma und der Ort gespeichert. Zu jedem Artikel werden die Artikelnummer, die Bezeichnung und der Preis gespeichert. Ein Lieferant liefert mehrere Artikel. Jeder Artikel wird von genau einem Lieferanten geliefert.“\na) Unterstreichen Sie im Text die beiden Entitätstypen und kreisen Sie das Verb für die Beziehung ein.\nb) Notieren Sie die Attribute. Unterstreichen Sie die Schlüsselattribute.\nc) Zeichnen Sie das ER-Diagramm mit Attributen und Kardinalitäten.",
"loesung": "a) Entitätstypen: Lieferant und Artikel. Verb: liefert. b) Lieferant: lieferantnr, firma, ort. Artikel: artikelnr, bezeichnung, preis. c) Erklärung: Ein Lieferant liefert mehrere Artikel, deshalb steht das n bei Artikel. Jeder Artikel kommt von genau einem Lieferanten, deshalb steht die 1 bei Lieferant.",
"eh": [
{
"p": 1,
"x": "a) Entitätstypen: Lieferant und Artikel. Verb: liefert."
},
{
"p": 1,
"x": "b) Lieferant: lieferantnr, firma, ort. Artikel: artikelnr, bezeichnung, preis."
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
"id": "12.2-M02-A5",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Richtig oder falsch?**. Kreuzen Sie die richtigen Aussagen an. ☐ Ein Entitätstyp wird als Rechteck gezeichnet. ☐ „Bäckerei Sonnenschein“ ist ein Entitätstyp. ☐ Das Schlüsselattribut wird unterstrichen. ☐ Eine Beziehung wird als Raute gezeichnet und mit einem Verb benannt. ☐ Im ER-Diagramm stehen auch die Methoden. ☐ Bei einer 1:n-Beziehung steht das n bei dem Entitätstyp, von dem es mehrere geben kann.\nIhre Lösung:",
"loesung": "Richtig sind die erste, die dritte, die vierte und die sechste Aussage. Zur zweiten Aussage: Die Bäckerei Sonnenschein ist eine Entität, der Entitätstyp heißt Kunde. Zur fünften Aussage: Ein ER-Diagramm enthält keine Methoden.",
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
"id": "12.2-M02-A6",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Die Schulungsräume**. Die wheresoft GmbH hat zwei Schulungsräume. Zu jedem Raum werden die Raumnummer, der Name und die Anzahl der Plätze gespeichert. In jedem Raum finden viele Schulungstermine statt. Ein Schulungstermin findet in genau einem Raum statt. Zu jedem Termin werden die Terminnummer und das Datum gespeichert.\na) Zeichnen Sie das ER-Diagramm.\nb) Begründen Sie die Kardinalitäten mit den zwei Fragen.",
"loesung": "a) **b)** Frage 1: Wie viele Termine finden in einem Raum statt? Mehrere, deshalb steht das n bei Schulungstermin. Frage 2: In wie vielen Räumen findet ein Termin statt? In genau einem, deshalb steht die 1 bei Schulungsraum.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true
}
],
"ziel": "Die Lernenden lesen ein ER-Diagramm mit zwei Entitätstypen und zeichnen zu einem Text ein eigenes Diagramm mit Attributen, Schlüsselattributen und der Kardinalität 1:n.",
"kopien": "Blatt M02 für alle.",
"vorbereitung": "Kein Rechner nötig. Der Bildungsplan empfiehlt ein Zeichenwerkzeug. Für diese Lerngruppe ist das Zeichnen von Hand schneller und weniger fehleranfällig. Wer möchte, kann die Diagramme mit den Formen der Textverarbeitung nachzeichnen.",
"stolpersteine": "Entität und Entitätstyp werden verwechselt (Brücke: Objekt und Klasse). Die Kardinalität wird nur in eine Richtung erfragt. Attribute werden als Rechtecke gezeichnet.",
"hinweise": [
"**Hinweis zur Schreibweise:** Die Materialien verwenden die Chen-Notation mit 1, n und m. Die 1 steht bei dem Entitätstyp, von dem nur eine Entität beteiligt ist. Falls die Schule eine andere Notation festgelegt hat (zum Beispiel Minimum und Maximum in Klammern), bitte auf allen Blättern einheitlich umstellen."
]
};
