window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M14"] = {
"auto": true,
"situation": "Ein neuer Kollege im Entwicklungsteam der wheresoft GmbH versteht nicht, was beim Aufruf r1.anzeigen() eigentlich alles passiert. Das Klassendiagramm zeigt ihm nur, welche Klassen es gibt. Es zeigt nicht, in welcher Reihenfolge die Objekte miteinander sprechen. Dafür gibt es ein zweites Diagramm.",
"ziel": "Am Ende der Stunde können Sie ein Sequenzdiagramm lesen, zu einem Programmstück ergänzen und in Java-Code übersetzen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Was bedeutet die Zeile `private Kunde kunde;` in der Klasse Rechnung?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was ist eine Botschaft zwischen zwei Objekten?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welche Methoden der Klasse Kunde ruft die Methode anzeigen() der Klasse Rechnung auf?"
}
],
"info": [
{
"title": "Zwei Diagramme, zwei Blickwinkel",
"blocks": [
{
"t": "ul",
"items": [
"Das **Klassendiagramm** zeigt den Aufbau: Welche Klassen gibt es? Welche Attribute und Methoden haben sie? Wie hängen sie zusammen?",
"Das **Sequenzdiagramm** zeigt einen Ablauf: Welche Objekte schicken sich in welcher Reihenfolge welche Botschaften?"
]
}
]
},
{
"title": "Ein Sequenzdiagramm lesen",
"blocks": [
{
"t": "p",
"x": "Das Diagramm zeigt, was im Programm von Blatt M13 beim Aufruf `r1.anzeigen();` passiert."
},
{
"t": "pic",
"src": "img/doc/12.1-M14-2.png",
"alt": "Abbildung 2 zu 12.1-M14",
"key": "P2"
},
{
"t": "ul",
"items": [
"**Oben** stehen die beteiligten Objekte in Kästen. Schreibweise: Objektname, Doppelpunkt, Klassenname, alles unterstrichen. Die main-Methode des Programms steht ganz links.",
"Die gestrichelte senkrechte Linie unter jedem Objekt ist seine **Lebenslinie**.",
"Die **Zeit** läuft von oben nach unten.",
"Ein **durchgezogener Pfeil** ist eine Botschaft, also ein Methodenaufruf. Er zeigt vom Aufrufer zum Empfänger. Über dem Pfeil steht der Name der Methode.",
"Ein **gestrichelter Pfeil** ist die Antwort. Über ihm steht der Rückgabewert. Bei void-Methoden bleibt die Beschriftung leer."
]
},
{
"t": "box",
"kind": "merke",
"x": "Ein Sequenzdiagramm wird von oben nach unten gelesen. Jeder durchgezogene Pfeil entspricht einem Methodenaufruf im Code: Empfänger, Punkt, Methodenname."
}
]
},
{
"title": "Vom Code zum Diagramm",
"blocks": [
{
"t": "p",
"x": "So gehen Sie vor:"
},
{
"t": "p",
"x": "**1.** Notieren Sie alle Objekte, die im Programmstück vorkommen, als Kästen nebeneinander."
},
{
"t": "p",
"x": "**2.** Gehen Sie den Code Zeile für Zeile durch. Für jeden Methodenaufruf zeichnen Sie einen durchgezogenen Pfeil."
},
{
"t": "p",
"x": "**3.** Ruft die aufgerufene Methode selbst wieder Methoden auf, zeichnen Sie diese Pfeile darunter, bevor die Antwort zurückgeht."
},
{
"t": "p",
"x": "**4.** Zeichnen Sie für jeden Rückgabewert einen gestrichelten Pfeil zurück."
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
"x": "Betrachten Sie das Sequenzdiagramm im Informationsteil.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Wie viele Objekte sind beteiligt und zu welchen Klassen gehören sie?",
"sol": "Beteiligt sind zwei Objekte: r1 aus der Klasse Rechnung und k1 aus der Klasse Kunde. Ganz links steht zusätzlich die main-Methode als Auslöser."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Methode ruft die main-Methode auf? An welchem Objekt?",
"sol": "Die Methode anzeigen() am Objekt r1."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welche Botschaften schickt das Objekt r1 an das Objekt k1?",
"sol": "getFirma() und getOrt()."
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Was antwortet k1 auf die Botschaft getOrt()?",
"sol": "\"Köln\".",
"accept": [
"\"Köln\""
]
}
],
"solution": [
{
"t": "p",
"x": "a) Beteiligt sind zwei Objekte: r1 aus der Klasse Rechnung und k1 aus der Klasse Kunde. Ganz links steht zusätzlich die main-Methode als Auslöser. b) Die Methode anzeigen() am Objekt r1. c) getFirma() und getOrt(). d) \"Köln\"."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Richtig oder falsch?",
"x": "Kreuzen Sie die richtigen Aussagen an.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ein Sequenzdiagramm zeigt die Attribute einer Klasse."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Die Zeit läuft im Sequenzdiagramm von oben nach unten."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ein durchgezogener Pfeil bedeutet einen Methodenaufruf."
}
]
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ein gestrichelter Pfeil bedeutet eine Vererbung."
}
]
},
{
"id": "s5",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Der Pfeil einer Botschaft zeigt auf das Objekt, dessen Methode ausgeführt wird."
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
"x": "Richtig sind die zweite, die dritte und die fünfte Aussage. Zur ersten Aussage: Attribute zeigt das Klassendiagramm. Zur vierten Aussage: Ein gestrichelter Pfeil im Sequenzdiagramm ist die Antwort auf eine Botschaft."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "standard",
"title": "Ein Diagramm ergänzen",
"x": "Im Programm steht die Zeile `double rabatt = r1.berechneRabattbetrag();`. Die Methode kennen Sie von Blatt M13, Aufgabe 5. Für die Rechnung 1001 über 150.0 Euro und den Kunden mit 3.0 Prozent Rabatt ergibt sich das folgende Diagramm. Drei Beschriftungen fehlen. Ergänzen Sie sie.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M14-3.png",
"alt": "Abbildung 3 zu 12.1-M14",
"key": "P3"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "(1)"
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
"x": "(2)"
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
"x": "(3)"
}
]
},
{
"id": "f7",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "(1) getRabattProzent() (2) 3.0 (3) 4.5"
},
{
"t": "pic",
"src": "img/doc/12.1-M14-L-1.png",
"alt": "Abbildung 1 zu 12.1-M14-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Die Rechnung r1 fragt den Kunden k1 nach seinem Rabatt in Prozent. Mit der Antwort 3.0 rechnet sie 150.0 mal 3.0 geteilt durch 100 und gibt 4.5 an die main-Methode zurück."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Vom Diagramm zum Code",
"x": "Schreiben Sie die drei Zeilen der main-Methode auf, die zu diesem Diagramm gehören. Die Objekte k1 und r1 gibt es schon.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M14-4.png",
"alt": "Abbildung 4 zu 12.1-M14",
"key": "P4"
}
]
},
{
"id": "f2",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\n// die drei gesuchten Zeilen:\nk1.setOrt(\"Bonn\");\nKunde kunde = r1.getKunde();\nString ort = kunde.getOrt();\n// zur Kontrolle:\nSystem.out.println(ort);",
"out": "Bonn"
},
{
"t": "p",
"x": "Erklärung: Jeder durchgezogene Pfeil wird zu einem Methodenaufruf. Die Antworten k1 und \"Bonn\" werden in Variablen gespeichert. Die zweite und die dritte Zeile lassen sich auch zusammenfassen: `String ort = r1.getKunde().getOrt();`"
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "experte",
"title": "Ein eigenes Sequenzdiagramm",
"x": "Die Methode anzeigen() der Klasse Rechnung wurde erweitert (Blatt M13, Aufgabe 6). Sie ruft jetzt nacheinander auf: getFirma() und getOrt() am Kunden, danach die eigene Methode berechneRabattbetrag(). Diese ruft getRabattProzent() am Kunden auf. Zeichnen Sie das Sequenzdiagramm für den Aufruf `r1.anzeigen();` aus der main-Methode. Ruft ein Objekt eine eigene Methode auf, zeichnen Sie einen Pfeil, der von der Lebenslinie zur selben Lebenslinie zurückführt.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "pic",
"src": "img/doc/12.1-M14-L-2.png",
"alt": "Abbildung 2 zu 12.1-M14-L",
"key": "P2"
},
{
"t": "p",
"x": "Erklärung: Der Aufruf der eigenen Methode berechneRabattbetrag() ist ein Pfeil von der Lebenslinie von r1 zurück zu derselben Lebenslinie. Erst danach fragt r1 den Kunden nach getRabattProzent(). Die Antwort an die main-Methode ist leer, weil anzeigen() vom Typ void ist."
}
]
}
],
"reflexion": {
"q": "Wann würden Sie in einem Softwareprojekt ein Klassendiagramm zeichnen und wann ein Sequenzdiagramm? Nennen Sie je eine Situation.",
"a": "Ein Klassendiagramm zeichnet man, bevor programmiert wird: Es legt fest, welche Klassen mit welchen Attributen und Methoden gebraucht werden und wie sie zusammenhängen. Ein Sequenzdiagramm zeichnet man, wenn ein bestimmter Ablauf geklärt werden soll, an dem mehrere Objekte beteiligt sind, zum Beispiel um ihn einem neuen Kollegen zu erklären oder um einen Fehler im Zusammenspiel zu finden."
},
"bezug": "Bildungsplan 12.1 (Darstellung dynamischen Verhaltens mit Sequenzdiagrammen)",
"bild": {
"id": "IMG-12.1-M14-01",
"alt": "Drei Figuren stehen nebeneinander, von jeder führt eine gestrichelte Linie nach unten.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Drei Figuren stehen nebeneinander, von jeder führt eine gestrichelte Linie nach unten. Zwischen ihnen fliegen nacheinander Briefumschläge mit Pfeilen hin und her – ein Sequenzdiagramm als Szene. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Die Klasse Rechnung hat ein Attribut mit dem Namen kunde. Sein Datentyp ist die Klasse Kunde. Jede Rechnung merkt sich damit ein Kunden-Objekt (Assoziation). b) Ein Objekt ruft eine Methode eines anderen Objekts auf. c) getFirma() und getOrt()."
}
]
};
