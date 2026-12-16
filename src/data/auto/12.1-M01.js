window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M01"] = {
"auto": true,
"situation": "Die wheresoft GmbH ist ein kleines Softwarehaus. Bisher schreibt die Buchhaltung jede Rechnung einzeln in einer Textverarbeitung. Die Geschäftsführung möchte ein eigenes Java-Programm für die Rechnungsverwaltung. Sie arbeiten im Entwicklungsteam mit. Heute entsteht der erste Baustein: der Bauplan für eine Rechnung.",
"ziel": "Am Ende der Stunde können Sie ein UML-Klassendiagramm lesen und zeichnen und das Grundgerüst einer Klasse in BlueJ anlegen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Nennen Sie drei Eigenschaften eines Smartphones (zum Beispiel: Farbe)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Nennen Sie zwei Dinge, die ein Smartphone tun kann (zum Beispiel: klingeln)."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Warum zeichnet eine Architektin zuerst einen Bauplan, bevor das Haus gebaut wird?"
}
],
"info": [
{
"title": "Klasse und Objekt",
"blocks": [
{
"t": "p",
"x": "In der Buchhaltung der wheresoft GmbH liegen viele Rechnungen. Alle Rechnungen sind gleich aufgebaut: Jede hat eine Rechnungsnummer, einen Empfänger und einen Rechnungsbetrag. Nur die Werte sind verschieden."
},
{
"t": "box",
"kind": "merke",
"x": "Eine **Klasse** ist der Bauplan. Ein **Objekt** ist ein konkretes Exemplar, das nach diesem Bauplan gebaut wurde."
},
{
"t": "ul",
"items": [
"**Klasse:** Rechnung (der Bauplan für alle Rechnungen)",
"**Objekt:** die Rechnung Nummer 1001 an die Bäckerei Sonnenschein",
"**Attribute** (Eigenschaften): rechnungsnummer, empfaenger, rechnungsbetrag, bezahlt",
"**Attributwerte** (die Werte eines bestimmten Objekts): 1001, \"Bäckerei Sonnenschein\", 150.0, false",
"**Methoden** (Fähigkeiten): zum Beispiel anzeigen()"
]
}
]
},
{
"title": "Das UML-Klassendiagramm",
"blocks": [
{
"t": "p",
"x": "UML ist die Abkürzung für „Unified Modeling Language“. Das ist eine Zeichensprache für Software. Ein Klassendiagramm zeigt eine Klasse als Kasten mit drei Teilen."
},
{
"t": "pic",
"src": "img/doc/12.1-M01-2.png",
"alt": "Abbildung 2 zu 12.1-M01",
"key": "P2"
},
{
"t": "ul",
"items": [
"**Oben** steht der Klassenname. Er beginnt mit einem Großbuchstaben.",
"**In der Mitte** stehen die Attribute. Schreibweise: Name, Doppelpunkt, Datentyp. Beispiel: `rechnungsbetrag: double`",
"**Unten** stehen die Methoden. In den runden Klammern stehen die Parameter. Das sind Werte, die die Methode für ihre Arbeit braucht. Hinter dem Doppelpunkt steht, was die Methode zurückgibt. Das Wort `void` bedeutet: Die Methode gibt nichts zurück.",
"Das Minuszeichen **-** bedeutet `private`: Nur die eigene Klasse darf darauf zugreifen.",
"Das Pluszeichen **+** bedeutet `public`: Auch andere Klassen dürfen darauf zugreifen."
]
},
{
"t": "box",
"kind": "merke",
"x": "Attribute sind in der Regel private (Minuszeichen). Methoden sind in der Regel public (Pluszeichen)."
},
{
"t": "p",
"x": "Die vier wichtigsten Datentypen lernen Sie in der nächsten Stunde genau kennen: `int` (ganze Zahl), `double` (Kommazahl), `String` (Text) und `boolean` (wahr oder falsch)."
}
]
},
{
"title": "Vom Diagramm zum Java-Code",
"blocks": [
{
"t": "p",
"x": "Das Grundgerüst der Klasse Rechnung sieht in Java so aus:"
},
{
"t": "code",
"code": "public class Rechnung {\n\n}"
},
{
"t": "ul",
"items": [
"`public` bedeutet: Die Klasse ist für andere Klassen sichtbar.",
"`class` bedeutet: Hier beginnt eine Klasse.",
"`Rechnung` ist der Name der Klasse. Er steht genauso im Klassendiagramm.",
"`{` und `}` sind der Rahmen der Klasse. Der gesamte Code der Klasse steht zwischen diesen geschweiften Klammern."
]
},
{
"t": "box",
"kind": "merke",
"x": "Zu jeder öffnenden Klammer { gehört eine schließende Klammer }. Java unterscheidet Groß- und Kleinschreibung: `Rechnung` und `rechnung` sind zwei verschiedene Namen."
}
]
},
{
"title": "So geht es in BlueJ",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "1. Starten Sie BlueJ. Wählen Sie im Menü **Projekt** den Punkt **Neues Projekt…**. Geben Sie als Namen `wheresoft` ein und wählen Sie einen Speicherort in Ihrem persönlichen Ordner.",
"items": [
"2. Klicken Sie links auf **Neue Klasse…**. Geben Sie als Klassennamen `Rechnung` ein. Lassen Sie den Klassentyp auf „Klasse“ und bestätigen Sie mit OK.",
"3. Im Hauptfenster erscheint ein Kasten mit dem Namen Rechnung. Diese Fläche ist das **Klassendiagramm** von BlueJ.",
"4. Ein Doppelklick auf den Kasten öffnet den **Editor**. BlueJ hat dort schon Beispielcode eingetragen. Löschen Sie den gesamten Inhalt und tippen Sie das Grundgerüst von oben ein.",
"5. Klicken Sie auf **Übersetzen**. Ein gestreifter (schraffierter) Kasten bedeutet: Die Klasse ist noch nicht übersetzt. Ohne Streifen ist alles in Ordnung.",
"6. Bei einem Fehler unterstreicht BlueJ die Stelle rot. Fahren Sie mit der Maus über die Stelle oder lesen Sie die Meldung am unteren Rand des Editors."
]
},
{
"t": "box",
"kind": "tipp",
"x": "BlueJ speichert die Klasse automatisch in der Datei `Rechnung.java`. Der Dateiname ist immer gleich dem Klassennamen. Darum müssen Sie sich in BlueJ nicht kümmern."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Begriffe zuordnen",
"x": "Schreiben Sie hinter jedes Beispiel den passenden Begriff: Klasse, Objekt, Attribut, Attributwert oder Methode.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Artikel:",
"sol": "Klasse",
"accept": [
"Klasse"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "der Artikel „Kassensystem Start“ mit der Artikelnummer 3:",
"sol": "Objekt",
"accept": [
"Objekt"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "preis:",
"sol": "Attribut",
"accept": [
"Attribut"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "350.0:",
"sol": "Attributwert",
"accept": [
"Attributwert"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "anzeigen():",
"sol": "Methode",
"accept": [
"Methode"
]
},
{
"id": "f",
"type": "field",
"lbl": "f",
"q": "\"Kassensystem Start\":",
"sol": "Attributwert. Erklärung: Die Klasse ist der allgemeine Bauplan. Ein Objekt ist ein bestimmtes Exemplar. Das Attribut ist der Name der Eigenschaft, der Attributwert ist der Wert, den ein bestimmtes Objekt dafür hat.",
"accept": [
"Attributwert"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Klasse, b) Objekt, c) Attribut, d) Attributwert, e) Methode, f) Attributwert. Erklärung: Die Klasse ist der allgemeine Bauplan. Ein Objekt ist ein bestimmtes Exemplar. Das Attribut ist der Name der Eigenschaft, der Attributwert ist der Wert, den ein bestimmtes Objekt dafür hat."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Ein Klassendiagramm lesen",
"x": "Die wheresoft GmbH verkauft Software und Schulungen. Dafür gibt es die Klasse Artikel.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M01-3.png",
"alt": "Abbildung 3 zu 12.1-M01",
"key": "P3"
}
]
},
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Wie viele Attribute hat die Klasse Artikel?",
"sol": "Vier Attribute.",
"accept": [
"Vier Attribute"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welchen Datentyp hat das Attribut preis?",
"sol": "double.",
"accept": [
"double"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welche Methoden geben nichts zurück? Woran erkennen Sie das?",
"sol": "anzeigen() und setPreis(…): Hinter dem Doppelpunkt steht void."
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Was bedeutet das Minuszeichen vor bezeichnung?",
"sol": "Das Attribut ist private. Nur die Klasse Artikel selbst darf darauf zugreifen."
},
{
"id": "e",
"type": "open",
"lbl": "e",
"q": "Welchen Wert braucht die Methode setPreis für ihre Arbeit?",
"sol": "Einen neuen Preis als Kommazahl (Parameter preis vom Typ double)."
}
],
"solution": [
{
"t": "p",
"x": "a) Vier Attribute. b) double. c) anzeigen() und setPreis(…): Hinter dem Doppelpunkt steht void. d) Das Attribut ist private. Nur die Klasse Artikel selbst darf darauf zugreifen. e) Einen neuen Preis als Kommazahl (Parameter preis vom Typ double)."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Die erste Klasse in BlueJ",
"x": "Arbeiten Sie die BlueJ-Anleitung aus dem Informationsteil durch. Haken Sie ab, was erledigt ist.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Das Projekt wheresoft ist angelegt."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Klasse Rechnung ist erstellt und enthält nur das Grundgerüst."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Klasse ist übersetzt. Der Kasten hat keine Streifen mehr."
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
"x": "Kontrolle am Bildschirm: Der Kasten Rechnung hat keine Streifen. Im Editor steht nur das Grundgerüst."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Ein Klassendiagramm zeichnen",
"x": "Lesen Sie den Text und zeichnen Sie das Klassendiagramm der Klasse Kunde in den Rahmen.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Die wheresoft GmbH speichert zu jedem Kunden eine Kundennummer (ganze Zahl), den Firmennamen (Text), den Ort (Text) und den Rabatt in Prozent (Kommazahl). Ein Kunde kann seine Daten anzeigen. Außerdem kann man den Ort abfragen: Die Methode getOrt gibt einen Text zurück."
}
]
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "pic",
"src": "img/doc/12.1-M01-L-1.png",
"alt": "Abbildung 1 zu 12.1-M01-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Aus den Hauptwörtern im Text werden Attribute, aus den Tätigkeiten Methoden. Die Reihenfolge der Attribute ist frei. Der Name rabattProzent steht in camelCase. Die Methode getOrt hat keine Parameter und gibt einen Text zurück, deshalb steht hinter dem Doppelpunkt String."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Die Klasse Kunde anlegen",
"x": "Erstellen Sie im Projekt wheresoft die Klasse Kunde. Schreiben Sie nur das Grundgerüst und übersetzen Sie die Klasse.",
"items": [
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "code",
"code": "public class Kunde {\n\n}"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Fehlersuche",
"x": "In vier Grundgerüsten steckt jeweils ein Problem. Beschreiben Sie das Problem. Ein Hinweis: Nicht jedes Problem ist ein Fehler, den BlueJ rot markiert.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "A   public Class Rechnung {\n    }\n\nB   public class Rechnung {\n\nC   public class 1Rechnung {\n    }\n\nD   public class rechnung {\n    }"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "A:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "B:"
}
]
},
{
"id": "f5",
"type": "open",
"q": ""
},
{
"id": "s6",
"type": "show",
"blocks": [
{
"t": "p",
"x": "C:"
}
]
},
{
"id": "f7",
"type": "open",
"q": ""
},
{
"id": "s8",
"type": "show",
"blocks": [
{
"t": "p",
"x": "D:"
}
]
},
{
"id": "f9",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"A: `Class` ist großgeschrieben. Das Schlüsselwort heißt `class`. BlueJ meldet einen Fehler.",
"B: Die schließende geschweifte Klammer fehlt. BlueJ meldet einen Fehler.",
"C: Der Klassenname beginnt mit einer Ziffer. Das ist verboten. BlueJ meldet einen Fehler.",
"D: Das ist kein Fehler für Java, die Klasse lässt sich übersetzen. Es ist aber ein Verstoß gegen die Vereinbarung, dass Klassennamen mit einem Großbuchstaben beginnen."
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Selbst modellieren",
"x": "Die wheresoft GmbH schreibt vor jeder Rechnung ein Angebot. Zu einem Angebot gehören: die Angebotsnummer, der Firmenname des Kunden, die Angebotssumme in Euro und die Information, ob der Kunde das Angebot schon angenommen hat. Ein Angebot kann angezeigt werden. Der Kunde kann es annehmen. Die Angebotssumme kann abgefragt werden.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Zeichnen Sie das Klassendiagramm der Klasse Angebot. Wählen Sie passende Datentypen und setzen Sie die Zeichen + und - richtig."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Stellen Sie eine Vermutung auf: Warum sind Attribute private, sodass andere Klassen sie nicht direkt ändern können? Denken Sie an die Angebotssumme."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Legen Sie die Klasse Angebot als Grundgerüst in BlueJ an."
}
],
"solution": [
{
"t": "p",
"x": "a) Eine mögliche Lösung:"
},
{
"t": "pic",
"src": "img/doc/12.1-M01-L-2.png",
"alt": "Abbildung 2 zu 12.1-M01-L",
"key": "P2"
},
{
"t": "p",
"x": "**b)** Wäre die Angebotssumme public, könnte jede andere Klasse sie beliebig ändern, zum Beispiel auf einen negativen Wert. Ist sie private, geht eine Änderung nur über eine Methode der Klasse Angebot. Diese Methode kann prüfen, ob die Änderung erlaubt ist. c) Grundgerüst `public class Angebot { }`."
}
]
}
],
"reflexion": {
"q": "Erklären Sie in zwei Sätzen den Unterschied zwischen einer Klasse und einem Objekt. Verwenden Sie ein eigenes Beispiel, das nichts mit Rechnungen zu tun hat.",
"a": "Individuelle Lösung. Beispiel: Die Klasse Auto ist der Bauplan mit den Attributen Farbe und Kennzeichen. Ein Objekt ist ein bestimmtes Auto, zum Beispiel das rote Auto mit dem Kennzeichen K-WS 123."
},
"einstiegIntro": [
{
"t": "p",
"x": "Sie kennen das Modellieren aus dem letzten Halbjahr. Beantworten Sie die Fragen zuerst allein. Vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn."
}
],
"bild": {
"id": "IMG-12.1-M01-01",
"alt": "Eine Entwicklerin hält einen großen Bauplan mit drei Kästchen (UML-Klassendiagramm, ohne lesbare Schrift).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Entwicklerin hält einen großen Bauplan mit drei Kästchen (UML-Klassendiagramm, ohne lesbare Schrift). Daneben stehen drei gleich gebaute, aber unterschiedlich bemalte kleine Häuser, die nach diesem Plan entstanden sind – Sinnbild für eine Klasse und ihre Objekte. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Zum Beispiel Farbe, Speichergröße, Akkustand, Hersteller. b) Zum Beispiel klingeln, fotografieren, eine Nachricht senden. c) Der Bauplan legt für alle Beteiligten fest, wie das Haus aussieht. Nach einem Bauplan können viele gleiche Häuser gebaut werden. Überleitung: Eigenschaften werden zu Attributen, Fähigkeiten zu Methoden, der Bauplan zur Klasse."
}
]
};
