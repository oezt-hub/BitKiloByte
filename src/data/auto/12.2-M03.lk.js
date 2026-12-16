window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M03"] = {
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
"x": "Echte Rechnung (Ausdruck mit drei Positionen) zeigen. Die zwei Fragen für Rechnung und Artikel stellen: beide Antworten lauten „mehrere“. Dann die Frage „Wohin gehört die Menge?“ offen diskutieren lassen, bevor Abschnitt 2 gelesen wird."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 und 2 allein, Aufgaben 3 und 4 in Partnerarbeit."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 3 an der Tafel, Prüffrage „Wovon hängt dieser Wert ab?“ festhalten."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M03-A1",
"afb": "I",
"p": 6,
"type": "open",
"q": "**Kardinalitäten bestimmen**. Stellen Sie die zwei Fragen und schreiben Sie 1:1, 1:n oder n:m dahinter.\na) Kunde und Rechnung:\nb) Rechnung und Artikel:\nc) Lieferant und Artikel (jeder Artikel kommt von genau einem Lieferanten):\nd) Firmenwagen und Stellplatz:\ne) Kunde und Schulungskurs (ein Kunde bucht mehrere Kurse, ein Kurs wird von mehreren Kunden gebucht):\nf) Land und Hauptstadt:",
"loesung": "a) 1:n b) n:m c) 1:n d) 1:1 e) n:m f) 1:1",
"eh": [
{
"p": 1,
"x": "a) 1:n"
},
{
"p": 1,
"x": "b) n:m"
},
{
"p": 1,
"x": "c) 1:n"
},
{
"p": 1,
"x": "d) 1:1"
},
{
"p": 1,
"x": "e) n:m"
},
{
"p": 1,
"x": "f) 1:1"
}
],
"space": 220,
"auto": true
},
{
"id": "12.2-M03-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Gesamtmodell lesen**. Betrachten Sie das ER-Modell aus Abschnitt 3.\na) Wie viele Entitätstypen und wie viele Beziehungen enthält das Modell?\nb) Lesen Sie die Beziehung „enthält“ in beide Richtungen und schreiben Sie die beiden Sätze auf.\nc) Welches Attribut ist ein Beziehungsattribut?\nd) Kann nach diesem Modell eine Rechnung zu zwei Kunden gehören? Begründen Sie mit der Kardinalität.",
"loesung": "a) Drei Entitätstypen (Kunde, Rechnung, Artikel) und zwei Beziehungen (erhält, enthält). b) Eine Rechnung enthält mehrere Artikel. Ein Artikel steht auf mehreren Rechnungen. c) menge d) Nein. Bei Kunde steht eine 1. Das bedeutet: Eine Rechnung gehört zu genau einem Kunden.",
"eh": [
{
"p": 1,
"x": "a) Drei Entitätstypen (Kunde, Rechnung, Artikel) und zwei Beziehungen (erhält, enthält)."
},
{
"p": 1,
"x": "b) Eine Rechnung enthält mehrere Artikel. Ein Artikel steht auf mehreren Rechnungen."
},
{
"p": 1,
"x": "c) menge"
},
{
"p": 1,
"x": "d) Nein. Bei Kunde steht eine 1. Das bedeutet: Eine Rechnung gehört zu genau einem Kunden."
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M03-A3",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Schulungen buchen**. Die wheresoft GmbH bietet Schulungskurse an. Zu jedem Kurs werden die Kursnummer, der Titel und der Tagespreis gespeichert. Zu jedem Kunden werden die Kundennummer und die Firma gespeichert. Ein Kunde bucht mehrere Kurse. Ein Kurs wird von mehreren Kunden gebucht. Bei jeder Buchung wird festgehalten, mit wie vielen Teilnehmenden der Kunde kommt (teilnehmerzahl).\na) Zeichnen Sie das ER-Diagramm mit allen Attributen und Kardinalitäten.\nb) Begründen Sie, wo Sie das Attribut teilnehmerzahl eingezeichnet haben.",
"loesung": "a) **b)** Die Teilnehmerzahl hängt vom Kunden und vom Kurs ab: Derselbe Kunde kann zu einem Kurs mit zwei Personen und zu einem anderen Kurs mit fünf Personen kommen. Sie gehört deshalb als Beziehungsattribut an die Raute „bucht“.",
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
},
{
"id": "12.2-M03-A4",
"afb": "II",
"p": 6,
"type": "open",
"q": "**Wohin gehört das Attribut?**. Schreiben Sie hinter jedes Attribut, wo es im Gesamtmodell aus Abschnitt 3 steht: Kunde, Rechnung, Artikel oder Beziehung „enthält“.\na) preis\nb) menge\nc) datum\nd) firma\ne) kategorie\nf) status",
"loesung": "a) Artikel b) Beziehung „enthält“ c) Rechnung d) Kunde e) Artikel f) Rechnung",
"eh": [
{
"p": 1,
"x": "a) Artikel"
},
{
"p": 1,
"x": "b) Beziehung „enthält“"
},
{
"p": 1,
"x": "c) Rechnung"
},
{
"p": 1,
"x": "d) Kunde"
},
{
"p": 1,
"x": "e) Artikel"
},
{
"p": 1,
"x": "f) Rechnung"
}
],
"space": 220,
"auto": true
},
{
"id": "12.2-M03-A5",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Das Modell erweitern**. Das Gesamtmodell soll um die Lieferanten erweitert werden (siehe Blatt M02, Aufgabe 4): Ein Lieferant liefert mehrere Artikel, jeder Artikel kommt von genau einem Lieferanten.\na) Zeichnen Sie das erweiterte Modell. Die Attribute von Kunde, Rechnung und Artikel dürfen Sie weglassen.\nb) In Zukunft soll derselbe Artikel bei mehreren Lieferanten eingekauft werden können. Was ändert sich im Modell?",
"loesung": "a) **b)** Aus der 1:n-Beziehung wird eine n:m-Beziehung: Ein Lieferant liefert mehrere Artikel, und ein Artikel kommt von mehreren Lieferanten. An der Seite des Lieferanten steht dann statt der 1 ebenfalls ein Buchstabe für „mehrere“. Ein mögliches Beziehungsattribut wäre der Einkaufspreis, denn er hängt vom Artikel und vom Lieferanten ab.",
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
"ziel": "Die Lernenden unterscheiden 1:1, 1:n und n:m, zeichnen eine n:m-Beziehung mit Beziehungsattribut und lesen das vollständige ER-Modell der wheresoft GmbH.",
"kopien": "Blatt M03 für alle. Ein Rechnungsausdruck mit drei Positionen für den Beamer.",
"vorbereitung": "Das Gesamtmodell aus Abschnitt 3 als Plakat oder Folie. Es wird auf den Blättern M04, M05 und M07 wieder gebraucht.",
"stolpersteine": "Bei n:m wird nur eine Richtung bedacht („eine Rechnung hat viele Artikel, also 1:n“). Das Beziehungsattribut wird an einen Entitätstyp gehängt. Das Beispiel Land und Hauptstadt (Aufgabe 1 f) dient nur als Alltagsbeispiel für 1:1."
};
