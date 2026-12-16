window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M02"] = {
"auto": true,
"situation": "Das Grundgerüst der Klasse Rechnung steht. Noch weiß die Klasse aber nichts über eine Rechnung. Die Buchhaltung der wheresoft GmbH nennt Ihnen, was gespeichert werden muss: die Rechnungsnummer, den Empfänger, den Rechnungsbetrag und ob die Rechnung schon bezahlt ist.",
"ziel": "Am Ende der Stunde können Sie Attribute mit dem passenden Datentyp deklarieren und mit einem Startwert versehen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Aus welchen drei Teilen besteht ein UML-Klassendiagramm?"
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Was bedeutet das Minuszeichen vor einem Attribut?",
"accept": [
"private"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Schreiben Sie das Grundgerüst der Klasse Kunde auf."
}
],
"info": [
{
"title": "Ein Attribut deklarieren",
"blocks": [
{
"t": "p",
"x": "Attribute stehen am Anfang der Klasse, direkt hinter der öffnenden geschweiften Klammer."
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;       // ganze Zahl, zum Beispiel 1001\n    private String empfaenger;         // Text, zum Beispiel \"Bäckerei Sonnenschein\"\n    private double rechnungsbetrag;    // Kommazahl, zum Beispiel 150.5\n    private boolean bezahlt;           // true (ja) oder false (nein)\n}"
},
{
"t": "p",
"x": "Jede Zeile ist gleich aufgebaut. Lesen Sie das Beispiel `private double rechnungsbetrag;` von links nach rechts:"
},
{
"t": "ul",
"items": [
"`private` ist die Sichtbarkeit. Nur die Klasse Rechnung darf auf das Attribut zugreifen.",
"`double` ist der Datentyp. Er legt fest, welche Art von Wert gespeichert wird.",
"`rechnungsbetrag` ist der Name des Attributs.",
"`;` beendet die Anweisung."
]
},
{
"t": "p",
"x": "Der Text hinter den zwei Schrägstrichen `//` ist ein **Kommentar**. Java beachtet ihn nicht. Er hilft nur den Menschen, die den Code lesen."
},
{
"t": "box",
"kind": "merke",
"x": "Deklarieren heißt: Java mitteilen, dass es ein Attribut gibt, wie es heißt und welchen Datentyp es hat. Jede Anweisung endet mit einem Semikolon."
}
]
},
{
"title": "Die vier wichtigsten Datentypen",
"blocks": [
{
"t": "table",
"head": [
"**Datentyp**",
"**Was wird gespeichert?**",
"**Beispielwerte**",
"**Darauf achten**"
],
"rows": [
[
"`int`",
"ganze Zahlen von -2.147.483.648 bis 2.147.483.647",
"42 und 0 und -7",
"keine Nachkommastellen"
],
[
"`double`",
"Kommazahlen",
"19.99 und 0.5 und -3.0",
"Punkt statt Komma"
],
[
"`String`",
"Text (Zeichenkette)",
"\"Köln\" und \"A-17\"",
"großes S, Wert in Anführungszeichen"
],
[
"`boolean`",
"Wahrheitswert",
"true und false",
"nur diese zwei Werte, ohne Anführungszeichen"
]
]
},
{
"t": "box",
"kind": "achtung",
"x": "Ziffern sind nicht immer Zahlen. Mit einer Postleitzahl oder einer Telefonnummer rechnet niemand. Außerdem ginge bei einer Zahl die führende Null verloren: Aus 01067 würde 1067. Solche Werte speichert man als String."
}
]
},
{
"title": "Gute Namen für Attribute",
"blocks": [
{
"t": "p",
"x": "Diese Regeln prüft Java. Ein Verstoß ist ein Fehler:"
},
{
"t": "ul",
"items": [
"Ein Name beginnt nicht mit einer Ziffer.",
"Ein Name enthält keine Leerzeichen.",
"Ein Name ist kein Schlüsselwort von Java (zum Beispiel `public`, `class`, `int`)."
]
},
{
"t": "p",
"x": "Diese Regeln sind Vereinbarungen unter Programmiererinnen und Programmierern:"
},
{
"t": "ul",
"items": [
"Der erste Buchstabe ist klein.",
"Jedes weitere Wort beginnt mit einem Großbuchstaben: `rechnungsBetragNetto`. Das heißt camelCase, weil die Großbuchstaben wie die Höcker eines Kamels aussehen.",
"Wir verwenden keine Umlaute und kein ß: `empfaenger` statt empfänger.",
"Der Name sagt, was gespeichert wird: `rechnungsbetrag` ist besser als `x`."
]
}
]
},
{
"title": "Attribute initialisieren",
"blocks": [
{
"t": "p",
"x": "Ein Attribut kann sofort einen Startwert bekommen. Das nennt man **Initialisierung**."
},
{
"t": "code",
"code": "    private double rechnungsbetrag = 0.0;\n    private String empfaenger = \"\";\n    private boolean bezahlt = false;"
},
{
"t": "box",
"kind": "merke",
"x": "Das Zeichen = ist in Java der **Zuweisungsoperator**. Lesen Sie es als „bekommt den Wert“: Der Wert rechts wird in dem Attribut links gespeichert."
},
{
"t": "p",
"x": "Ohne Startwert vergibt Java selbst einen Standardwert: Ein `int` bekommt 0, ein `double` bekommt 0.0, ein `boolean` bekommt false, ein `String` bekommt null. Das Wort null bedeutet: Es ist noch kein Text vorhanden."
}
]
},
{
"title": "Attributwerte in BlueJ ansehen",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "1. Übersetzen Sie die Klasse Rechnung.",
"items": [
"2. Klicken Sie mit der rechten Maustaste auf den Kasten Rechnung und wählen Sie `new Rechnung()`. Bestätigen Sie den vorgeschlagenen Namen mit OK.",
"3. Unten erscheint ein roter Kasten. Diese Fläche heißt **Objektleiste**. Der rote Kasten ist ein Objekt der Klasse Rechnung.",
"4. Klicken Sie mit der rechten Maustaste auf den roten Kasten und wählen Sie **Inspizieren**. Sie sehen alle Attribute mit ihren aktuellen Werten."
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
"title": "Den passenden Datentyp wählen",
"x": "Schreiben Sie hinter jeden Wert den Datentyp: int, double, String oder boolean.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Rechnungsnummer 1001:"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Rechnungsbetrag 150,50 Euro:"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Firmenname „Zweirad Kettenblatt“:"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Rechnung bezahlt (ja oder nein):"
},
{
"id": "e",
"type": "open",
"lbl": "e",
"q": "Anzahl der Beschäftigten:"
},
{
"id": "f",
"type": "open",
"lbl": "f",
"q": "Postleitzahl 01067:"
},
{
"id": "g",
"type": "open",
"lbl": "g",
"q": "Rabatt 2,5 Prozent:"
},
{
"id": "h",
"type": "open",
"lbl": "h",
"q": "Telefonnummer 0221 5550100:"
}
],
"solution": [
{
"t": "p",
"x": "a) int, b) double, c) String, d) boolean, e) int, f) String, g) double, h) String. Erklärung zu f) und h): Mit Postleitzahl und Telefonnummer wird nicht gerechnet. Die führende Null ginge bei einer Zahl verloren. Leerzeichen sind in einer Zahl nicht erlaubt."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Lückencode",
"x": "Ergänzen Sie die fünf Lücken in der Klasse Kunde.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public class Kunde {\n    private ________ kundennummer;\n    private String ________;          // Firmenname\n    ________ String ort;\n    private ________ rabattProzent;   // zum Beispiel 2.5\n    private boolean stammkunde____\n}"
}
]
},
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "code",
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;             // Firmenname\n    private String ort;\n    private double rabattProzent;     // zum Beispiel 2.5\n    private boolean stammkunde;\n}"
},
{
"t": "p",
"x": "Erklärung: Die Kundennummer ist eine ganze Zahl (int). Als Name für den Firmennamen passt firma (auch firmenname ist richtig). Vor jedem Attribut steht private. Ein Rabatt wie 2.5 braucht double. Am Ende der letzten Zeile fehlte das Semikolon."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Attribute in BlueJ",
"x": "Ergänzen Sie in Ihrer Klasse Rechnung die vier Attribute aus dem Informationsteil (ohne Startwerte). Übersetzen Sie. Erzeugen Sie ein Objekt und inspizieren Sie es. Notieren Sie die angezeigten Werte.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "rechnungsnummer =",
"sol": "0",
"num": 0.0
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "empfaenger =",
"sol": "null",
"accept": [
"null"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "rechnungsbetrag =",
"sol": "0.0",
"num": 0.0
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "bezahlt =",
"sol": "false. Erklärung: Ohne Startwert vergibt Java Standardwerte. null bedeutet, dass noch kein Text vorhanden ist.",
"accept": [
"false",
"falsch",
"false",
"f"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 0, b) null, c) 0.0, d) false. Erklärung: Ohne Startwert vergibt Java Standardwerte. null bedeutet, dass noch kein Text vorhanden ist."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Namen prüfen",
"x": "Beurteilen Sie jeden Namen für ein Attribut: „in Ordnung“, „Fehler“ oder „erlaubt, aber unschön“. Begründen Sie kurz.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`rechnungsBetrag`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`2teRechnung`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`kunden nummer`"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "`class`"
},
{
"id": "e",
"type": "open",
"lbl": "e",
"q": "`Ort`"
},
{
"id": "f",
"type": "open",
"lbl": "f",
"q": "`x`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) In Ordnung. Der Name beginnt klein und nutzt camelCase.",
"b) Fehler. Ein Name darf nicht mit einer Ziffer beginnen.",
"c) Fehler. Ein Name darf kein Leerzeichen enthalten. Richtig: kundennummer oder kundenNummer.",
"d) Fehler. class ist ein Schlüsselwort von Java.",
"e) Erlaubt, aber unschön. Attributnamen beginnen klein. Ein großer Anfangsbuchstabe sieht aus wie ein Klassenname.",
"f) Erlaubt, aber unschön. Der Name sagt nicht, was gespeichert wird."
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die Klasse Artikel enthält fünf Fehler. Notieren Sie die Zeilennummer, den Fehler und die richtige Schreibweise.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Artikel {",
"    private int artikelnummer",
"    private string bezeichnung;",
"    private double preis = 19,99;",
"    private boolean lieferbar = \"true\";",
"    private int 2teNummer;",
"}"
],
"errors": {
"2": "Fehler",
"3": "Fehler",
"4": "Fehler",
"5": "Fehler",
"6": "Fehler"
}
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"Zeile 2: Das Semikolon am Ende fehlt.",
"Zeile 3: `string` muss `String` heißen (großes S).",
"Zeile 4: Im Code steht ein Punkt statt eines Kommas: 19.99.",
"Zeile 5: Ein boolean-Wert steht ohne Anführungszeichen: true. Mit Anführungszeichen wäre es ein Text.",
"Zeile 6: Der Name beginnt mit einer Ziffer. Besser: zweiteNummer."
]
},
{
"t": "code",
"code": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis = 19.99;\n    private boolean lieferbar = true;\n    private int zweiteNummer;\n}"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Die Klasse Kunde fertigstellen",
"x": "Ergänzen Sie in BlueJ die Klasse Kunde um die Attribute kundennummer, firma, ort und rabattProzent. Geben Sie dem Attribut ort den Startwert \"unbekannt\" und dem Attribut rabattProzent den Startwert 0.0. Erzeugen Sie ein Objekt und kontrollieren Sie die Werte mit Inspizieren.",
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
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort = \"unbekannt\";\n    private double rabattProzent = 0.0;\n}"
},
{
"t": "p",
"x": "Beim Inspizieren zeigt BlueJ: kundennummer = 0, firma = null, ort = \"unbekannt\", rabattProzent = 0.0."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Java rechnet anders als gedacht",
"x": "Öffnen Sie in BlueJ im Menü **Ansicht** die **Direkteingabe**. Tippen Sie die Ausdrücke einzeln ein und drücken Sie die Eingabetaste. Notieren Sie das Ergebnis und versuchen Sie eine Erklärung.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`2147483647 + 1`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`7 / 2`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`7.0 / 2`"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "`0.1 + 0.2`"
}
],
"solution": [
{
"t": "code",
"code": "System.out.println(2147483647 + 1);\nSystem.out.println(7 / 2);\nSystem.out.println(7.0 / 2);\nSystem.out.println(0.1 + 0.2);"
},
{
"t": "p",
"x": "**Ergebnisse (Reihenfolge a bis d):**\n`-2147483648\n3\n3.5\n0.30000000000000004`"
},
{
"t": "ul",
"items": [
"a) 2147483647 ist der größte int-Wert. Bei plus 1 springt Java zum kleinsten Wert. Das heißt Überlauf.",
"b) Beide Zahlen sind ganze Zahlen. Java rechnet dann ganzzahlig und schneidet die Nachkommastellen ab.",
"c) Sobald eine der Zahlen eine Kommazahl ist, rechnet Java mit Kommazahlen.",
"d) Der Computer speichert Kommazahlen im Zweiersystem. Viele Dezimalzahlen lassen sich dort nicht genau darstellen. Deshalb entstehen winzige Rundungsfehler. Für den Unterricht genügt double. In echter Buchhaltungssoftware werden für Geldbeträge andere Datentypen verwendet."
]
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Entscheiden und begründen",
"x": "Wählen Sie einen Datentyp und begründen Sie Ihre Wahl.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "die Menge eines Artikels auf einer Rechnung (ganze Stück)",
"sol": "int: Es gibt nur ganze Stück.",
"accept": [
"int"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "die Artikelnummer „A-1007“",
"sol": "String: Die Nummer enthält einen Buchstaben und einen Bindestrich.",
"accept": [
"String"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "die IBAN eines Kunden",
"sol": "String: Die IBAN enthält Buchstaben (DE), ist zu lang für int und es wird nicht mit ihr gerechnet.",
"accept": [
"String"
]
}
],
"solution": [
{
"t": "p",
"x": "a) int: Es gibt nur ganze Stück. b) String: Die Nummer enthält einen Buchstaben und einen Bindestrich. c) String: Die IBAN enthält Buchstaben (DE), ist zu lang für int und es wird nicht mit ihr gerechnet."
}
]
}
],
"reflexion": {
"q": "Welcher der vier Datentypen ist für Sie am schwersten zu merken? Erfinden Sie eine Eselsbrücke dafür.",
"a": "Individuelle Lösung. Beispiel für eine Eselsbrücke: „double hat doppelt so viel Platz, da passen auch die Nachkommastellen hinein.“"
},
"bild": {
"id": "IMG-12.1-M02-01",
"alt": "Ein Karteikasten mit vier unterschiedlich geformten Fächern (rund für ganze Zahlen, oval für Kommazahlen, lang für Texte, ein Kippschalter für ja/nein).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Karteikasten mit vier unterschiedlich geformten Fächern (rund für ganze Zahlen, oval für Kommazahlen, lang für Texte, ein Kippschalter für ja/nein). Eine Buchhalterin legt passende Karten in die richtigen Fächer. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Klassenname, Attribute, Methoden. b) private: Nur die eigene Klasse darf zugreifen. c) `public class Kunde { }` mit öffnender und schließender geschweifter Klammer."
}
]
};
