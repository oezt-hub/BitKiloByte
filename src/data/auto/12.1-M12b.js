window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M12b"] = {
"auto": true,
"situation": "Die wheresoft GmbH bietet ihren Kunden Ratenzahlung an. Für die Bäckerei Sonnenschein soll das Programm einen Ratenplan ausgeben: „Rate 1 von 6“, „Rate 2 von 6“ bis „Rate 6 von 6“. Mit der while-Schleife geht das. Aber Startwert, Bedingung und Veränderung stehen an drei verschiedenen Stellen im Code, und wer die Veränderung vergisst, baut eine Endlosschleife. Die for-Schleife fasst alle drei Zutaten an einer Stelle zusammen.",
"ziel": "Am Ende der Stunde können Sie eine for-Schleife lesen und schreiben, eine while-Schleife in eine for-Schleife umwandeln und Fehler in for-Schleifen mit BlueJ finden.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Eine Zählschleife mit while braucht drei Zutaten. Nennen Sie sie."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Was gibt dieses Programmstück aus? `int i = 1; while (i <= 3) { System.out.print(i + \" \"); i = i + 1; }`",
"accept": [
"1 2 3"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Wie oft läuft diese Schleife, und welchen Wert hat i danach? `int i = 10; while (i > 0) { i = i - 3; }`"
}
],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "**So bearbeiten Sie dieses Dokument:** Sie arbeiten am Rechner mit diesem Dokument und mit BlueJ. Mehr brauchen Sie nicht: Alles, was Sie wissen müssen, steht in der Information. Schreiben Sie Ihre Antworten in die gelben Felder. Programmcode kopieren Sie aus BlueJ in die gelben Codefelder (markieren, Strg + C, im Dokument Strg + V). Speichern Sie das Dokument zwischendurch und am Ende unter dem Namen M12b_Ihr Nachname.",
"title": "Werkzeug"
}
]
},
{
"title": "Von der while-Schleife zur for-Schleife",
"blocks": [
{
"t": "p",
"x": "Der Ratenplan mit der while-Schleife, die Sie von Blatt M12 kennen:"
},
{
"t": "code",
"code": "int rate = 1;                                     // 1. Startwert\nwhile (rate <= 6) {                               // 2. Bedingung\n    System.out.println(\"Rate \" + rate + \" von 6\");\n    rate = rate + 1;                              // 3. Veränderung\n}"
},
{
"t": "p",
"x": "Dieselbe Schleife als for-Schleife:"
},
{
"t": "code",
"code": "//   1. Startwert   2. Bedingung   3. Veränderung\nfor (int rate = 1;  rate <= 6;     rate++) {\n    System.out.println(\"Rate \" + rate + \" von 6\");\n}",
"out": "Rate 1 von 6\nRate 2 von 6\nRate 3 von 6\nRate 4 von 6\nRate 5 von 6\nRate 6 von 6"
},
{
"t": "ul",
"items": [
"Die drei Zutaten stehen gemeinsam im Schleifenkopf, getrennt durch zwei Semikolons.",
"`rate++` ist die Kurzform von `rate = rate + 1`. Ebenso bedeutet `rate--` dasselbe wie `rate = rate - 1`.",
"Die Zählvariable rate wird im Schleifenkopf deklariert. Sie gilt nur innerhalb der Schleife. Nach der schließenden Klammer ist sie nicht mehr bekannt."
]
}
]
},
{
"title": "So läuft die for-Schleife ab",
"blocks": [
{
"t": "p",
"x": "**1.** Der Startwert wird einmal gesetzt: `int rate = 1`"
},
{
"t": "p",
"x": "**2.** Die Bedingung wird geprüft: `rate <= 6`. Ist sie falsch, endet die Schleife."
},
{
"t": "p",
"x": "**3.** Der Rumpf wird ausgeführt."
},
{
"t": "p",
"x": "**4.** Die Veränderung wird ausgeführt: `rate++`. Weiter mit Schritt 2."
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `for (Startwert; Bedingung; Veränderung) { Rumpf }`. Die for-Schleife ist eine kopfgesteuerte Schleife wie die while-Schleife: Die Bedingung wird vor jedem Durchlauf geprüft. Sie eignet sich, wenn die Anzahl der Durchläufe vorher feststeht. Jede for-Schleife lässt sich auch als while-Schleife schreiben."
},
{
"t": "box",
"kind": "achtung",
"x": "Im Schleifenkopf stehen Semikolons, keine Kommas. Hinter der runden Klammer steht kein Semikolon, sonst gehört der Rumpf nicht mehr zur Schleife."
}
]
},
{
"title": "Mit der Kontrollausgabe verfolgen",
"blocks": [
{
"t": "p",
"x": "Ein Kunde zahlt 1200 Euro in vier Monatsraten zu je 300 Euro ab. Die Ausgabe im Rumpf zeigt bei jedem Durchlauf, welche Werte die Variablen gerade haben. Eine solche Zeile heißt **Kontrollausgabe**. Mit ihr erstellt der Rechner die Wertetabelle für Sie."
},
{
"t": "code",
"code": "double restschuld = 1200.0;\nfor (int monat = 1; monat <= 4; monat++) {\n    restschuld = restschuld - 300.0;\n    System.out.println(\"Monat \" + monat + \": Restschuld \" + restschuld + \" Euro\");\n}",
"out": "Monat 1: Restschuld 900.0 Euro\nMonat 2: Restschuld 600.0 Euro\nMonat 3: Restschuld 300.0 Euro\nMonat 4: Restschuld 0.0 Euro"
},
{
"t": "table",
"head": [
"**Zeitpunkt**",
"**monat**",
"**Bedingung** `monat <= 4`",
"**restschuld**"
],
"rows": [
[
"vor der Schleife",
"–",
"–",
"1200.0"
],
[
"1. Durchlauf",
"1",
"wahr",
"900.0"
],
[
"2. Durchlauf",
"2",
"wahr",
"600.0"
],
[
"3. Durchlauf",
"3",
"wahr",
"300.0"
],
[
"4. Durchlauf",
"4",
"wahr",
"0.0"
],
[
"Prüfung danach",
"5",
"falsch, die Schleife endet",
"0.0"
]
]
},
{
"t": "p",
"x": "Die letzte Zeile zeigt der Rechner nicht an: Nach dem 4. Durchlauf wird monat auf 5 erhöht, die Bedingung ist falsch, und die Schleife endet ohne Ausgabe."
}
]
},
{
"title": "Andere Schrittweiten",
"blocks": [
{
"t": "p",
"x": "Die Veränderung muss nicht immer „plus 1“ sein. Eine Preisliste für den Barcode-Scanner (129.50 Euro je Stück) in Zehnerschritten:"
},
{
"t": "code",
"code": "for (int menge = 10; menge <= 50; menge = menge + 10) {\n    System.out.println(menge + \" Stück: \" + menge * 129.5 + \" Euro\");\n}",
"out": "10 Stück: 1295.0 Euro\n20 Stück: 2590.0 Euro\n30 Stück: 3885.0 Euro\n40 Stück: 5180.0 Euro\n50 Stück: 6475.0 Euro"
},
{
"t": "p",
"x": "Rückwärts zählen geht mit `--`:"
},
{
"t": "code",
"code": "for (int bestand = 3; bestand >= 1; bestand--) {\n    System.out.println(\"Kassenlade auf Lager: \" + bestand + \" Stück\");\n}",
"out": "Kassenlade auf Lager: 3 Stück\nKassenlade auf Lager: 2 Stück\nKassenlade auf Lager: 1 Stück"
},
{
"t": "box",
"kind": "achtung",
"x": "Mal und geteilt rechnet Java vor dem Verketten mit Text. Deshalb stimmt `menge * 129.5` in der Ausgabe. Bei plus und minus brauchen Sie Klammern: `\"Pos. \" + (i + 1)`. Ohne Klammern hängt Java erst i und dann die 1 als Text an: Aus `\"Pos. \" + i + 1` wird bei i gleich 0 der Text „Pos. 01“."
}
]
},
{
"title": "for-Schleife und if kombinieren",
"blocks": [
{
"t": "p",
"x": "Im Rumpf einer for-Schleife darf auch eine Auswahl stehen. Die wheresoft GmbH belohnt lange Wartungsverträge: In den ersten 6 Monaten kostet die Wartung 59.0 Euro im Monat, ab dem 7. Monat nur noch 49.0 Euro."
},
{
"t": "code",
"code": "double gesamt = 0.0;\nfor (int monat = 1; monat <= 12; monat++) {\n    if (monat <= 6) {\n        gesamt = gesamt + 59.0;        // Monat 1 bis 6\n    } else {\n        gesamt = gesamt + 49.0;        // ab Monat 7\n    }\n}\nSystem.out.println(\"Wartung für 12 Monate: \" + gesamt + \" Euro\");",
"out": "Wartung für 12 Monate: 648.0 Euro"
},
{
"t": "box",
"kind": "tipp",
"x": "Das Muster „Aufsummieren“ kommt oft vor: Die Variable gesamt wird vor der Schleife mit 0.0 angelegt, in der Schleife wird addiert, nach der Schleife wird das Ergebnis ausgegeben."
}
]
}
],
"aufgaben": [
{
"id": "A0",
"nr": "0",
"tier": "basis",
"title": "Arbeitsauftrag",
"x": "",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "**In BlueJ einrichten (5 Minuten):**",
"title": "Werkzeug"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "1. Legen Sie in BlueJ das Projekt schleifen an (Menü Projekt, Neues Projekt)."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "2. Legen Sie für jede Aufgabe eine eigene Klasse an (Schaltfläche „Neue Klasse“). Der Name steht bei der Aufgabe, zum Beispiel Aufgabe1."
}
]
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "3. Öffnen Sie die Klasse mit einem Doppelklick. Löschen Sie den Inhalt, den BlueJ vorgibt, vollständig und schreiben Sie das Gerüst unten hinein. Der Name hinter `public class` muss genau der Klassenname sein."
}
]
},
{
"id": "s5",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "4. Übersetzen Sie. Starten Sie mit einem Rechtsklick auf die Klasse und `void main(String[] args)`. Die Ausgabe erscheint im Terminalfenster."
}
]
},
{
"id": "s6",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public class Aufgabe1 {\n    public static void main(String[] args) {\n        // Hier steht Ihr Code.\n    }\n}"
}
]
}
]
},
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Vorhersagen und prüfen (Klasse Aufgabe1, etwa 10 Minuten)",
"x": "Jede Schleife hat den Rumpf `{ System.out.print(i + \" \"); }` und gibt deshalb alles in einer Zeile aus.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Tragen Sie zuerst für alle vier Schleifen Ihre Vorhersage ein, ohne BlueJ."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Tippen Sie dann die vier Schleifen nacheinander in die main-Methode. Schreiben Sie nach jeder Schleife `System.out.println();`, damit jede Ausgabe in einer eigenen Zeile steht. Starten Sie und tragen Sie ein, was BlueJ ausgibt."
},
{
"id": "s3",
"type": "trace",
"head": [
"**Schleifenkopf**",
"**Meine Vorhersage**",
"**Ausgabe in BlueJ**",
"**Durchläufe**"
],
"rows": [
[
"=for (int i = 1; i <= 4; i++)",
"individuell",
"1 2 3 4",
"4"
],
[
"=for (int i = 0; i < 4; i++)",
"individuell",
"0 1 2 3",
"4"
],
[
"=for (int i = 10; i >= 0; i = i - 5)",
"individuell",
"10 5 0",
"3"
],
[
"=for (int i = 5; i < 5; i++)",
"individuell",
"(leere Zeile)",
"0"
]
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Bei welcher Schleife lag Ihre Vorhersage daneben? Erklären Sie mit der Bedingung, warum BlueJ etwas anderes ausgibt. Falls alle Vorhersagen stimmten: Erklären Sie die letzte Zeile."
}
],
"solution": [
{
"t": "table",
"head": [
"**Schleifenkopf**",
"**Vorhersage**",
"**Ausgabe in BlueJ**",
"**Durchläufe**"
],
"rows": [
[
"`for (int i = 1; i <= 4; i++)`",
"individuell",
"`1 2 3 4`",
"4"
],
[
"`for (int i = 0; i < 4; i++)`",
"individuell",
"`0 1 2 3`",
"4"
],
[
"`for (int i = 10; i >= 0; i = i - 5)`",
"individuell",
"`10 5 0`",
"3"
],
[
"`for (int i = 5; i < 5; i++)`",
"individuell",
"(leere Zeile)",
"0"
]
]
},
{
"t": "p",
"x": "**c)** Individuell. Häufig liegen die zweite und die vierte Vorhersage daneben. Zur zweiten Schleife: Die Zählung beginnt bei 0, die 4 gehört wegen „kleiner als“ nicht dazu. Zur dritten Schleife: Auch die 0 wird ausgegeben, weil `0 >= 0` wahr ist. Zur vierten Schleife: `5 < 5` ist schon bei der ersten Prüfung falsch, die Schleife läuft kein einziges Mal. So sieht die main-Methode der Klasse Aufgabe1 aus:"
},
{
"t": "code",
"code": "for (int i = 1; i <= 4; i++) { System.out.print(i + \" \"); }\nSystem.out.println();\nfor (int i = 0; i < 4; i++) { System.out.print(i + \" \"); }\nSystem.out.println();\nfor (int i = 10; i >= 0; i = i - 5) { System.out.print(i + \" \"); }\nSystem.out.println();\nfor (int i = 5; i < 5; i++) { System.out.print(i + \" \"); }\nSystem.out.println();",
"out": "1 2 3 4 \n0 1 2 3 \n10 5 0"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Die Wertetabelle vom Rechner erstellen lassen (Klasse Aufgabe2, etwa 8 Minuten)",
"x": "Die wheresoft GmbH belohnt treue Wartungskunden: Im 1. Monat gibt es 1 Treuepunkt, im 2. Monat 2 Treuepunkte, im 3. Monat 3 Treuepunkte. Das Programmstück berechnet die Punkte nach vier Monaten.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "int punkte = 0;\nfor (int monat = 1; monat <= 4; monat++) {\n    punkte = punkte + monat;\n}\nSystem.out.println(\"Treuepunkte: \" + punkte);"
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Tippen Sie das Programmstück in die main-Methode. Ergänzen Sie im Rumpf der Schleife als letzte Zeile eine Kontrollausgabe, die monat und punkte ausgibt (wie in Abschnitt 3).",
"sol": "und"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Starten Sie und übertragen Sie die Werte aus dem Terminalfenster in die Wertetabelle. Die letzte Zeile zeigt der Rechner nicht an. Überlegen Sie selbst."
},
{
"id": "s4",
"type": "trace",
"head": [
"**Zeitpunkt**",
"**monat**",
"**Bedingung** `monat <= 4`",
"**punkte**"
],
"rows": [
[
"=vor der Schleife",
"=–",
"=–",
"=0"
],
[
"=1. Durchlauf",
"1",
"wahr",
"1"
],
[
"=2. Durchlauf",
"2",
"wahr",
"3"
],
[
"=3. Durchlauf",
"3",
"wahr",
"6"
],
[
"=4. Durchlauf",
"4",
"wahr",
"10"
],
[
"=Prüfung danach",
"5",
"falsch, die Schleife endet",
"10"
]
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Kopieren Sie Ihre Zeile mit der Kontrollausgabe hier hinein.",
"sol": "Die Kontrollausgabe kann zum Beispiel so lauten:"
}
],
"solution": [
{
"t": "p",
"x": "a) und c) Die Kontrollausgabe kann zum Beispiel so lauten:"
},
{
"t": "code",
"code": "int punkte = 0;\nfor (int monat = 1; monat <= 4; monat++) {\n    punkte = punkte + monat;\n    System.out.println(\"Monat \" + monat + \": punkte = \" + punkte);\n}\nSystem.out.println(\"Treuepunkte: \" + punkte);",
"out": "Monat 1: punkte = 1\nMonat 2: punkte = 3\nMonat 3: punkte = 6\nMonat 4: punkte = 10\nTreuepunkte: 10"
},
{
"t": "p",
"x": "b)"
},
{
"t": "table",
"head": [
"**Zeitpunkt**",
"**monat**",
"**Bedingung** `monat <= 4`",
"**punkte**"
],
"rows": [
[
"vor der Schleife",
"–",
"–",
"0"
],
[
"1. Durchlauf",
"1",
"wahr",
"1"
],
[
"2. Durchlauf",
"2",
"wahr",
"3"
],
[
"3. Durchlauf",
"3",
"wahr",
"6"
],
[
"4. Durchlauf",
"4",
"wahr",
"10"
],
[
"Prüfung danach",
"5",
"falsch, die Schleife endet",
"10"
]
]
},
{
"t": "p",
"x": "Erklärung: In jedem Durchlauf kommt die Nummer des Monats dazu: 1 plus 2 plus 3 plus 4 ergibt 10. Die letzte Zeile zeigt der Rechner nicht, sie folgt aus Abschnitt 3."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode (Klasse Wartungsplan, etwa 6 Minuten)",
"x": "Ein Wartungsvertrag läuft zwölf Monate. Das Programm soll ausgeben: „Wartung Monat 1: 59.0 Euro“, „Wartung Monat 2: 59.0 Euro“ bis „Wartung Monat 12: 59.0 Euro“. Übernehmen Sie den Code in BlueJ, füllen Sie die fünf Lücken und starten Sie.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "public class Wartungsplan {\n    public static void main(String[] args) {\n        ⟦⟧ (⟦⟧ monat = ⟦⟧; monat ⟦⟧ 12; monat⟦⟧) {\n            System.out.println(\"Wartung Monat \" + monat + \": 59.0 Euro\");\n        }\n    }\n}",
"gaps": [
[
"for"
],
[
"int"
],
[
"1"
],
[
"<="
],
[
"++"
]
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Kopieren Sie Ihre fertige Zeile mit for hier hinein.",
"sol": "for (int monat = 1; monat <= 12; monat++) { – die Lücken der Reihe nach: for, int, 1, <=, ++."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Wie viele Zeilen gibt das Programm aus, und wie lautet die letzte?",
"sol": "12 Zeilen, die letzte lautet „Wartung Monat 12: 59.0 Euro“."
}
],
"solution": [
{
"t": "p",
"x": "a) `for (int monat = 1; monat <= 12; monat++) {` – die Lücken der Reihe nach: for, int, 1, <=, ++. b) 12 Zeilen, die letzte lautet „Wartung Monat 12: 59.0 Euro“."
},
{
"t": "code",
"code": "public class Wartungsplan {\n    public static void main(String[] args) {\n        for (int monat = 1; monat <= 12; monat++) {\n            System.out.println(\"Wartung Monat \" + monat + \": 59.0 Euro\");\n        }\n    }\n}",
"out": "Wartung Monat 1: 59.0 Euro\nWartung Monat 2: 59.0 Euro\nWartung Monat 3: 59.0 Euro\nWartung Monat 4: 59.0 Euro\nWartung Monat 5: 59.0 Euro\nWartung Monat 6: 59.0 Euro\nWartung Monat 7: 59.0 Euro\nWartung Monat 8: 59.0 Euro\nWartung Monat 9: 59.0 Euro\nWartung Monat 10: 59.0 Euro\nWartung Monat 11: 59.0 Euro\nWartung Monat 12: 59.0 Euro"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Umschreiben (Klasse Aufgabe4, etwa 8 Minuten)",
"x": "Tippen Sie die while-Schleife in die main-Methode. Schreiben Sie darunter `System.out.println(\"---\");` und danach dieselbe Schleife als for-Schleife. Starten Sie: Über und unter den drei Strichen müssen dieselben fünf Zeilen stehen.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "int nummer = 1001;\nwhile (nummer <= 1005) {\n    System.out.println(\"Rechnung \" + nummer + \" drucken\");\n    nummer = nummer + 1;\n}"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "achtung",
"x": "Die Variable nummer gibt es in der main-Methode schon. Geben Sie der Zählvariablen Ihrer for-Schleife deshalb einen anderen Namen, zum Beispiel n. Sonst meldet BlueJ einen Fehler."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Kopieren Sie Ihre for-Schleife hier hinein."
}
]
},
{
"id": "f4",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Gesuchte for-Schleife:"
},
{
"t": "code",
"code": "int nummer = 1001;\nwhile (nummer <= 1005) {\n    System.out.println(\"Rechnung \" + nummer + \" drucken\");\n    nummer = nummer + 1;\n}\nSystem.out.println(\"---\");\nfor (int n = 1001; n <= 1005; n++) {\n    System.out.println(\"Rechnung \" + n + \" drucken\");\n}",
"out": "Rechnung 1001 drucken\nRechnung 1002 drucken\nRechnung 1003 drucken\nRechnung 1004 drucken\nRechnung 1005 drucken\n---\nRechnung 1001 drucken\nRechnung 1002 drucken\nRechnung 1003 drucken\nRechnung 1004 drucken\nRechnung 1005 drucken"
},
{
"t": "p",
"x": "Erklärung: Startwert, Bedingung und Veränderung wandern in den Schleifenkopf. Heißt die Zählvariable auch nummer, meldet BlueJ `variable nummer is already defined`, weil die while-Schleife diesen Namen schon deklariert hat. Darauf weist das Blatt hin."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Der Ratenplan (Klasse Ratenplan, etwa 12 Minuten)",
"x": "Für einen Betrag von 1200.0 Euro und 6 Raten soll das Programm genau diese Ausgabe erzeugen:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Ratenplan über 1200.0 Euro\nRate 1 von 6: 200.0 Euro\nRate 2 von 6: 200.0 Euro\nRate 3 von 6: 200.0 Euro\nRate 4 von 6: 200.0 Euro\nRate 5 von 6: 200.0 Euro\nRate 6 von 6: 200.0 Euro\nSumme: 1200.0 Euro"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "Legen Sie zwei Variablen an: `double betrag = 1200.0;` und `int anzahlRaten = 6;`. Berechnen Sie die Rate vor der Schleife: `double rate = betrag / anzahlRaten;`. Die Summe addieren Sie in der Schleife auf, genau wie gesamt in Abschnitt 5."
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie das Programm, starten Sie es und vergleichen Sie Zeile für Zeile mit der Vorgabe. Kopieren Sie Ihre ganze Klasse hier hinein."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Ändern Sie anzahlRaten auf 8 und starten Sie erneut. Wie hoch ist jetzt eine Rate, und wie viele Zeilen gibt das Programm aus?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Fügen Sie einen Bildschirmausschnitt Ihres Terminalfensters mit den 8 Raten ein: Windows-Taste + Umschalt + S drücken, das Terminalfenster umrahmen, dann hier klicken und Strg + V drücken."
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "public class Ratenplan {\n    public static void main(String[] args) {\n        double betrag = 1200.0;\n        int anzahlRaten = 6;\n        double rate = betrag / anzahlRaten;\n        double summe = 0.0;\n\n        System.out.println(\"Ratenplan über \" + betrag + \" Euro\");\n        for (int nummer = 1; nummer <= anzahlRaten; nummer++) {\n            System.out.println(\"Rate \" + nummer + \" von \" + anzahlRaten\n                    + \": \" + rate + \" Euro\");\n            summe = summe + rate;\n        }\n        System.out.println(\"Summe: \" + summe + \" Euro\");\n    }\n}"
},
{
"t": "p",
"x": "Die Ausgabe stimmt Zeile für Zeile mit der Vorgabe auf dem Blatt überein. Weil die Bedingung `nummer <= anzahlRaten` lautet, passt sich die Schleife von selbst an, wenn sich die Anzahl der Raten ändert."
},
{
"t": "p",
"x": "**b)** Eine Rate beträgt 150.0 Euro. Das Programm gibt 10 Zeilen aus: die Überschrift, 8 Raten und die Summe."
},
{
"t": "code",
"code": "double betrag = 1200.0;\nint anzahlRaten = 8;\nSystem.out.println(betrag / anzahlRaten);",
"out": "150.0"
},
{
"t": "p",
"x": "**c)** Der Bildschirmausschnitt zeigt die Zeilen „Rate 1 von 8: 150.0 Euro“ bis „Rate 8 von 8: 150.0 Euro“ und „Summe: 1200.0 Euro“."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "experte",
"title": "Fehlersuche (Klasse Aufgabe6, etwa 10 Minuten)",
"x": "Das Programmstück soll die Ausgabe unten erzeugen. Es enthält vier Fehler. Tippen Sie es genau so in die main-Methode und übersetzen Sie. Berichtigen Sie die Fehler nacheinander, bis das Programm genau diese Ausgabe erzeugt.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"for (int i = 0, i <= 5, i++) {",
"    System.out.println(\"Pos. \" + i + 1);",
"}",
"System.out.println(\"Letzte Position: \" + i);"
],
"errors": {
"1": "Fehler",
"4": "Fehler"
}
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "BlueJ zeigt beim Übersetzen immer nur den ersten Fehler an, unten im Editorfenster. Erst wenn er berichtigt ist, erscheint der nächste. Fehler, die BlueJ nicht meldet, finden Sie durch Vergleichen mit der Vorgabe. Die Abschnitte 1, 2 und 4 helfen Ihnen."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Tragen Sie jeden Fehler ein. In die zweite Spalte schreiben Sie die Meldung von BlueJ oder, wenn BlueJ nichts meldet, was in der Ausgabe falsch war."
}
]
},
{
"id": "s4",
"type": "trace",
"head": [
"**Zeile**",
"**Meldung von BlueJ oder falsche Ausgabe**",
"**Korrektur**"
],
"rows": [
[
"=",
"';' expected (Kommas statt Semikolons im Schleifenkopf)",
"for (int i = 0; i < 5; i++) {"
],
[
"=",
"cannot find symbol (i ist nach der Schleife nicht mehr bekannt)",
"Variable letzte vor der Schleife anlegen, siehe unten"
],
[
"=",
"Ausgabe „Pos. 01“, „Pos. 11“, „Pos. 21“: Die 1 wird als Text angehängt",
"\"Pos. \" + (i + 1)"
],
[
"=",
"Eine Zeile zu viel („Pos. 6“): i <= 5 ergibt bei Startwert 0 sechs Durchläufe",
"i < 5"
]
]
},
{
"id": "notiz",
"type": "code",
"q": "Notieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.",
"core": false
}
],
"solution": [
{
"t": "table",
"head": [
"**Zeile**",
"**Meldung von BlueJ oder falsche Ausgabe**",
"**Korrektur**"
],
"rows": [
[
"1",
"`';' expected` (Kommas statt Semikolons im Schleifenkopf)",
"`for (int i = 0; i < 5; i++) {`"
],
[
"4",
"`cannot find symbol` (i ist nach der Schleife nicht mehr bekannt)",
"Variable letzte vor der Schleife anlegen, siehe unten"
],
[
"2",
"Ausgabe „Pos. 01“, „Pos. 11“, „Pos. 21“: Die 1 wird als Text angehängt",
"`\"Pos. \" + (i + 1)`"
],
[
"1",
"Eine Zeile zu viel („Pos. 6“): `i <= 5` ergibt bei Startwert 0 sechs Durchläufe",
"`i < 5`"
]
]
},
{
"t": "p",
"x": "Die Reihenfolge entspricht dem Vorgehen am Rechner: Erst meldet BlueJ Zeile 1, nach der Korrektur Zeile 4. Erst wenn das Programm läuft, zeigt der Vergleich mit der Vorgabe die beiden Denkfehler. Berichtigte Fassung der Klasse Aufgabe6:"
},
{
"t": "code",
"code": "public class Aufgabe6 {\n    public static void main(String[] args) {\n        int letzte = 0;\n        for (int i = 0; i < 5; i++) {\n            System.out.println(\"Pos. \" + (i + 1));\n            letzte = i + 1;\n        }\n        System.out.println(\"Letzte Position: \" + letzte);\n    }\n}",
"out": "Pos. 1\nPos. 2\nPos. 3\nPos. 4\nPos. 5\nLetzte Position: 5"
},
{
"t": "p",
"x": "Auch richtig: Statt der Variablen letzte steht in der letzten Zeile `System.out.println(\"Letzte Position: 5\");`. Ebenfalls richtig ist die Lösung mit Startwert 1 und Bedingung `i <= 5`, dann genügt `\"Pos. \" + i`."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Wartungsplan mit Treuerabatt (Klasse Treuerabatt, etwa 10 Minuten)",
"x": "Erweitern Sie das Beispiel aus Abschnitt 5: Das Programm soll für jeden Monat den Preis ausgeben und am Ende die Summe. So soll die Ausgabe aussehen:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Monat 1: 59.0 Euro\nMonat 2: 59.0 Euro\nMonat 3: 59.0 Euro\nMonat 4: 59.0 Euro\nMonat 5: 59.0 Euro\nMonat 6: 59.0 Euro\nMonat 7: 49.0 Euro\nMonat 8: 49.0 Euro\nMonat 9: 49.0 Euro\nMonat 10: 49.0 Euro\nMonat 11: 49.0 Euro\nMonat 12: 49.0 Euro\nSumme: 648.0 Euro"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "box",
"kind": "tipp",
"x": "Legen Sie im Rumpf eine Variable `double preis;` an. Die Auswahl setzt preis auf 59.0 oder 49.0. Danach geben Sie den Monat und den Preis aus und addieren den Preis zur Summe."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Kopieren Sie Ihre ganze Klasse hier hinein."
}
]
},
{
"id": "f4",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "public class Treuerabatt {\n    public static void main(String[] args) {\n        double summe = 0.0;\n        for (int monat = 1; monat <= 12; monat++) {\n            double preis;\n            if (monat <= 6) {\n                preis = 59.0;\n            } else {\n                preis = 49.0;\n            }\n            System.out.println(\"Monat \" + monat + \": \" + preis + \" Euro\");\n            summe = summe + preis;\n        }\n        System.out.println(\"Summe: \" + summe + \" Euro\");\n    }\n}"
},
{
"t": "p",
"x": "Die Ausgabe stimmt mit der Vorgabe auf dem Blatt überein. Erklärung: Gegenüber Abschnitt 5 wird der Preis erst in einer Variablen gemerkt, weil er zweimal gebraucht wird: für die Ausgabe und für die Summe. Die Summe von 648.0 Euro ergibt sich aus 6 mal 59 Euro plus 6 mal 49 Euro."
}
]
}
],
"reflexion": {
"q": "Die for-Schleife ist kürzer als die while-Schleife. Ist sie für Sie auch leichter zu lesen? Begründen Sie in zwei Sätzen. Nennen Sie außerdem eine Stelle, an der Sie bei der for-Schleife noch unsicher sind.",
"a": "Individuelle Lösung. Beide Antworten sind möglich. Für die for-Schleife spricht, dass alle drei Zutaten auf einen Blick in einer Zeile stehen und die Veränderung nicht vergessen werden kann. Gegen sie spricht, dass in dieser einen Zeile viel auf einmal passiert. Typische Unsicherheiten sind die Semikolons im Schleifenkopf, die Wahl zwischen < und <= und das Rückwärtszählen."
},
"bezug": "Bildungsplan 12.1 (kopfgesteuerte Schleifen) – Ergänzung zu M12",
"bild": {
"id": "IMG-12.1-M12b-01",
"alt": "Ein Wandkalender mit sechs Feldern.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Wandkalender mit sechs Feldern. Eine Hand legt sechs gleich hohe Münzstapel (Raten) nacheinander in die Felder. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Startwert, Bedingung, Veränderung. b) `1 2 3` (alles in einer Zeile, weil print keinen Zeilenumbruch setzt). c) 4 Durchläufe, danach hat i den Wert -2. Die Werte von i nach den Durchläufen: 7, 4, 1, -2. Bei -2 ist `i > 0` falsch."
},
{
"t": "code",
"code": "int i = 10;\nint durchlaeufe = 0;\nwhile (i > 0) {\n    i = i - 3;\n    durchlaeufe = durchlaeufe + 1;\n}\nSystem.out.println(\"Durchläufe: \" + durchlaeufe + \", i danach: \" + i);",
"out": "Durchläufe: 4, i danach: -2"
}
]
};
