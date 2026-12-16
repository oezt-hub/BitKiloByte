window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M12b"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 8,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Dokument öffnen, Fragen a) bis c) im Dokument beantworten, kurz im Plenum vergleichen."
},
{
"l": "Information",
"m": 17,
"so": "Plenum",
"x": "Die while-Schleife des Ratenplans an die Tafel schreiben und die drei Zutaten farbig markieren (Startwert grün, Bedingung blau, Veränderung rot). Dann die drei farbigen Teile in den Kopf der for-Schleife „hochziehen“. Den Ablauf in vier Schritten am Code verfolgen. Abschnitte 3 bis 5 lesen die Lernenden selbst, die Lehrkraft zeigt den Achtung-Kasten in Abschnitt 4 am Beamer (einmal mit, einmal ohne Klammer um i + 1)."
},
{
"l": "Einrichten in BlueJ",
"m": 5,
"so": "Plenum / Einzelarbeit",
"x": "Den Kasten „In BlueJ einrichten“ gemeinsam am Beamer umsetzen, bis bei allen die Klasse Aufgabe1 läuft."
},
{
"l": "Arbeitsphase",
"m": 45,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis (Aufgaben 1 bis 3, etwa 24 Minuten) und Standard (Aufgaben 4 und 5, etwa 20 Minuten) sind Pflicht. Experte (Aufgaben 6 und 7) ist für Schnelle."
},
{
"l": "Sicherung und Reflexion",
"m": 10,
"so": "Plenum",
"x": "Aufgabe 5 b) und die Meldungen von BlueJ aus Aufgabe 6 im Plenum. Reflexion im Dokument, Dokument speichern."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M12b-A1",
"afb": "I",
"p": 9,
"type": "open",
"q": "**Vorhersagen und prüfen (Klasse Aufgabe1, etwa 10 Minuten)**. Jede Schleife hat den Rumpf `{ System.out.print(i + \" \"); }` und gibt deshalb alles in einer Zeile aus.\na) Tragen Sie zuerst für alle vier Schleifen Ihre Vorhersage ein, ohne BlueJ.\nb) Tippen Sie dann die vier Schleifen nacheinander in die main-Methode. Schreiben Sie nach jeder Schleife `System.out.println();`, damit jede Ausgabe in einer eigenen Zeile steht. Starten Sie und tragen Sie ein, was BlueJ ausgibt.\nc) Bei welcher Schleife lag Ihre Vorhersage daneben? Erklären Sie mit der Bedingung, warum BlueJ etwas anderes ausgibt. Falls alle Vorhersagen stimmten: Erklären Sie die letzte Zeile.",
"loesung": "**c)** Individuell. Häufig liegen die zweite und die vierte Vorhersage daneben. Zur zweiten Schleife: Die Zählung beginnt bei 0, die 4 gehört wegen „kleiner als“ nicht dazu. Zur dritten Schleife: Auch die 0 wird ausgegeben, weil `0 >= 0` wahr ist. Zur vierten Schleife: `5 < 5` ist schon bei der ersten Prüfung falsch, die Schleife läuft kein einziges Mal. So sieht die main-Methode der Klasse Aufgabe1 aus:",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 6,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true,
"lcode": "for (int i = 1; i <= 4; i++) { System.out.print(i + \" \"); }\nSystem.out.println();\nfor (int i = 0; i < 4; i++) { System.out.print(i + \" \"); }\nSystem.out.println();\nfor (int i = 10; i >= 0; i = i - 5) { System.out.print(i + \" \"); }\nSystem.out.println();\nfor (int i = 5; i < 5; i++) { System.out.print(i + \" \"); }\nSystem.out.println();"
},
{
"id": "12.1-M12b-A2",
"afb": "I",
"p": 10,
"type": "open",
"q": "**Die Wertetabelle vom Rechner erstellen lassen (Klasse Aufgabe2, etwa 8 Minuten)**. Die wheresoft GmbH belohnt treue Wartungskunden: Im 1. Monat gibt es 1 Treuepunkt, im 2. Monat 2 Treuepunkte, im 3. Monat 3 Treuepunkte. Das Programmstück berechnet die Punkte nach vier Monaten.\na) Tippen Sie das Programmstück in die main-Methode. Ergänzen Sie im Rumpf der Schleife als letzte Zeile eine Kontrollausgabe, die monat und punkte ausgibt (wie in Abschnitt 3).\nb) Starten Sie und übertragen Sie die Werte aus dem Terminalfenster in die Wertetabelle. Die letzte Zeile zeigt der Rechner nicht an. Überlegen Sie selbst.\nc) Kopieren Sie Ihre Zeile mit der Kontrollausgabe hier hinein.",
"loesung": "a) und c) Die Kontrollausgabe kann zum Beispiel so lauten: b) Erklärung: In jedem Durchlauf kommt die Nummer des Monats dazu: 1 plus 2 plus 3 plus 4 ergibt 10. Die letzte Zeile zeigt der Rechner nicht, sie folgt aus Abschnitt 3.",
"eh": [
{
"p": 1,
"x": "a) und"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 7,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) Die Kontrollausgabe kann zum Beispiel so lauten:"
}
],
"space": 160,
"auto": true,
"code": "int punkte = 0;\nfor (int monat = 1; monat <= 4; monat++) {\n    punkte = punkte + monat;\n}\nSystem.out.println(\"Treuepunkte: \" + punkte);",
"lines": false,
"lcode": "int punkte = 0;\nfor (int monat = 1; monat <= 4; monat++) {\n    punkte = punkte + monat;\n    System.out.println(\"Monat \" + monat + \": punkte = \" + punkte);\n}\nSystem.out.println(\"Treuepunkte: \" + punkte);"
},
{
"id": "12.1-M12b-A3",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Lückencode (Klasse Wartungsplan, etwa 6 Minuten)**. Ein Wartungsvertrag läuft zwölf Monate. Das Programm soll ausgeben: „Wartung Monat 1: 59.0 Euro“, „Wartung Monat 2: 59.0 Euro“ bis „Wartung Monat 12: 59.0 Euro“. Übernehmen Sie den Code in BlueJ, füllen Sie die fünf Lücken und starten Sie.\na) Kopieren Sie Ihre fertige Zeile mit for hier hinein.\nb) Wie viele Zeilen gibt das Programm aus, und wie lautet die letzte?",
"loesung": "a) `for (int monat = 1; monat <= 12; monat++) {` – die Lücken der Reihe nach: for, int, 1, <=, ++. b) 12 Zeilen, die letzte lautet „Wartung Monat 12: 59.0 Euro“.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "a) for (int monat = 1; monat <= 12; monat++) { – die Lücken der Reihe nach: for, int, 1, <=, ++."
},
{
"p": 1,
"x": "b) 12 Zeilen, die letzte lautet „Wartung Monat 12: 59.0 Euro“."
}
],
"space": 130,
"auto": true,
"code": "public class Wartungsplan {\n    public static void main(String[] args) {\n        _____ (_____ monat = _____; monat _____ 12; monat_____) {\n            System.out.println(\"Wartung Monat \" + monat + \": 59.0 Euro\");\n        }\n    }\n}",
"lines": false,
"lcode": "public class Wartungsplan {\n    public static void main(String[] args) {\n        for (int monat = 1; monat <= 12; monat++) {\n            System.out.println(\"Wartung Monat \" + monat + \": 59.0 Euro\");\n        }\n    }\n}"
},
{
"id": "12.1-M12b-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Umschreiben (Klasse Aufgabe4, etwa 8 Minuten)**. Tippen Sie die while-Schleife in die main-Methode. Schreiben Sie darunter `System.out.println(\"---\");` und danach dieselbe Schleife als for-Schleife. Starten Sie: Über und unter den drei Strichen müssen dieselben fünf Zeilen stehen. Kopieren Sie Ihre for-Schleife hier hinein.",
"loesung": "Gesuchte for-Schleife: Erklärung: Startwert, Bedingung und Veränderung wandern in den Schleifenkopf. Heißt die Zählvariable auch nummer, meldet BlueJ `variable nummer is already defined`, weil die while-Schleife diesen Namen schon deklariert hat. Darauf weist das Blatt hin.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "int nummer = 1001;\nwhile (nummer <= 1005) {\n    System.out.println(\"Rechnung \" + nummer + \" drucken\");\n    nummer = nummer + 1;\n}",
"lines": false,
"lcode": "int nummer = 1001;\nwhile (nummer <= 1005) {\n    System.out.println(\"Rechnung \" + nummer + \" drucken\");\n    nummer = nummer + 1;\n}\nSystem.out.println(\"---\");\nfor (int n = 1001; n <= 1005; n++) {\n    System.out.println(\"Rechnung \" + n + \" drucken\");\n}"
},
{
"id": "12.1-M12b-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Der Ratenplan (Klasse Ratenplan, etwa 12 Minuten)**. Für einen Betrag von 1200.0 Euro und 6 Raten soll das Programm genau diese Ausgabe erzeugen:\na) Schreiben Sie das Programm, starten Sie es und vergleichen Sie Zeile für Zeile mit der Vorgabe. Kopieren Sie Ihre ganze Klasse hier hinein.\nb) Ändern Sie anzahlRaten auf 8 und starten Sie erneut. Wie hoch ist jetzt eine Rate, und wie viele Zeilen gibt das Programm aus?\nc) Fügen Sie einen Bildschirmausschnitt Ihres Terminalfensters mit den 8 Raten ein: Windows-Taste + Umschalt + S drücken, das Terminalfenster umrahmen, dann hier klicken und Strg + V drücken.",
"loesung": "a) Die Ausgabe stimmt Zeile für Zeile mit der Vorgabe auf dem Blatt überein. Weil die Bedingung `nummer <= anzahlRaten` lautet, passt sich die Schleife von selbst an, wenn sich die Anzahl der Raten ändert. **b)** Eine Rate beträgt 150.0 Euro. Das Programm gibt 10 Zeilen aus: die Überschrift, 8 Raten und die Summe. **c)** Der Bildschirmausschnitt zeigt die Zeilen „Rate 1 von 8: 150.0 Euro“ bis „Rate 8 von 8: 150.0 Euro“ und „Summe: 1200.0 Euro“.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"lcode": "public class Ratenplan {\n    public static void main(String[] args) {\n        double betrag = 1200.0;\n        int anzahlRaten = 6;\n        double rate = betrag / anzahlRaten;\n        double summe = 0.0;\n\n        System.out.println(\"Ratenplan über \" + betrag + \" Euro\");\n        for (int nummer = 1; nummer <= anzahlRaten; nummer++) {\n            System.out.println(\"Rate \" + nummer + \" von \" + anzahlRaten\n                    + \": \" + rate + \" Euro\");\n            summe = summe + rate;\n        }\n        System.out.println(\"Summe: \" + summe + \" Euro\");\n    }\n}"
},
{
"id": "12.1-M12b-A6",
"afb": "III",
"p": 12,
"type": "open",
"q": "**Fehlersuche (Klasse Aufgabe6, etwa 10 Minuten)**. Das Programmstück soll die Ausgabe unten erzeugen. Es enthält vier Fehler. Tippen Sie es genau so in die main-Methode und übersetzen Sie. Berichtigen Sie die Fehler nacheinander, bis das Programm genau diese Ausgabe erzeugt. Tragen Sie jeden Fehler ein. In die zweite Spalte schreiben Sie die Meldung von BlueJ oder, wenn BlueJ nichts meldet, was in der Ausgabe falsch war.\nNotieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.",
"loesung": "Die Reihenfolge entspricht dem Vorgehen am Rechner: Erst meldet BlueJ Zeile 1, nach der Korrektur Zeile 4. Erst wenn das Programm läuft, zeigt der Vergleich mit der Vorgabe die beiden Denkfehler. Berichtigte Fassung der Klasse Aufgabe6: Auch richtig: Statt der Variablen letzte steht in der letzten Zeile `System.out.println(\"Letzte Position: 5\");`. Ebenfalls richtig ist die Lösung mit Startwert 1 und Bedingung `i <= 5`, dann genügt `\"Pos. \" + i`.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"code": "for (int i = 0, i <= 5, i++) {\n    System.out.println(\"Pos. \" + i + 1);\n}\nSystem.out.println(\"Letzte Position: \" + i);",
"lines": false,
"lcode": "public class Aufgabe6 {\n    public static void main(String[] args) {\n        int letzte = 0;\n        for (int i = 0; i < 5; i++) {\n            System.out.println(\"Pos. \" + (i + 1));\n            letzte = i + 1;\n        }\n        System.out.println(\"Letzte Position: \" + letzte);\n    }\n}"
},
{
"id": "12.1-M12b-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Wartungsplan mit Treuerabatt (Klasse Treuerabatt, etwa 10 Minuten)**. Erweitern Sie das Beispiel aus Abschnitt 5: Das Programm soll für jeden Monat den Preis ausgeben und am Ende die Summe. So soll die Ausgabe aussehen: Kopieren Sie Ihre ganze Klasse hier hinein.",
"loesung": "Die Ausgabe stimmt mit der Vorgabe auf dem Blatt überein. Erklärung: Gegenüber Abschnitt 5 wird der Preis erst in einer Variablen gemerkt, weil er zweimal gebraucht wird: für die Ausgabe und für die Summe. Die Summe von 648.0 Euro ergibt sich aus 6 mal 59 Euro plus 6 mal 49 Euro.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Treuerabatt {\n    public static void main(String[] args) {\n        double summe = 0.0;\n        for (int monat = 1; monat <= 12; monat++) {\n            double preis;\n            if (monat <= 6) {\n                preis = 59.0;\n            } else {\n                preis = 49.0;\n            }\n            System.out.println(\"Monat \" + monat + \": \" + preis + \" Euro\");\n            summe = summe + preis;\n        }\n        System.out.println(\"Summe: \" + summe + \" Euro\");\n    }\n}"
}
],
"ziel": "Die Lernenden lesen und schreiben for-Schleifen, wandeln eine while-Schleife in eine for-Schleife um und finden Fehler in for-Schleifen mit Hilfe von BlueJ.",
"vorbereitung": "Rechnerraum mit BlueJ und Word. Das Dokument als .docx in Moodle ablegen. Ausprobieren, ob die Lernenden ein Projekt in ihrem Ordner anlegen dürfen und ob das Ausschneiden mit Windows-Taste + Umschalt + S funktioniert. Falls nicht, Aufgabe 5 c) streichen.",
"hinweise": [
"**Form:** Digitales Arbeitsblatt. Die Lernenden öffnen das Word-Dokument am Rechner, schreiben ihre Antworten in die gelben Felder und programmieren parallel in BlueJ. Antworten erscheinen in den Feldern automatisch in blauer Schrift, das erleichtert die Durchsicht.",
"**Ablauf (90 Minuten):** ",
"**Zeitbedarf:** Die Minutenangaben bei den Aufgaben sind Richtwerte für schwächere Lernende. Alle Pflichtaufgaben passen in eine Doppelstunde. Wer langsamer ist, lässt Aufgabe 5 c) weg.",
"**Schwierigkeit:** Basis leicht, Standard leicht bis moderat, Experte moderat. Neu ist nur die for-Schleife selbst. Alle anderen Bausteine (Ausgabe, Variablen, if, while, Wertetabelle) kennen die Lernenden.",
"**Ohne fremde Hilfe und ohne KI:** Das Blatt ist so gebaut, dass es ohne weitere Unterlagen lösbar ist. Alle nötigen Informationen stehen in den Abschnitten 1 bis 5, die Tipps verweisen nur auf diese Abschnitte. Damit selbst lösen schneller geht als eine KI zu fragen, beruhen die meisten Antworten auf dem, was das eigene BlueJ zeigt: Vorhersage gegen Ausgabe (Aufgabe 1), Kontrollausgabe (Aufgabe 2), Meldungen von BlueJ (Aufgabe 6), Bildschirmausschnitt des eigenen Terminalfensters (Aufgabe 5 c). Die Aufgaben sind klein und bauen auf vorgegebenem Code auf. Verhindern kann ein Arbeitsblatt die Nutzung von KI nicht. Wirksam sind zusätzlich: Browser in der Stunde geschlossen halten oder den Internetzugang im Rechnerraum sperren, falls die Schule das anbietet, und bei der Durchsicht stichprobenartig nachfragen („Erklären Sie mir diese Zeile“).",
"**Stolpersteine in BlueJ:** Der vorgegebene Inhalt einer neuen Klasse wird nicht gelöscht. Der Name hinter `public class` passt nicht zum Klassennamen. Vor dem Start wird nicht übersetzt. Die Ausgaben mehrerer Starts stehen untereinander im Terminalfenster: Es vor jedem Start leeren lassen (Menü Optionen im Terminalfenster).",
"**Stolpersteine bei der for-Schleife:** Kommas statt Semikolons im Schleifenkopf. Ein Semikolon hinter der runden Klammer: Dann läuft eine leere Schleife, und der Rumpf wird nur einmal ausgeführt. `<=` statt `<` (ein Durchlauf zu viel). Die fehlende Klammer um (i + 1). Die Zählvariable wird nach der Schleife benutzt. Ein Variablenname wird in derselben main-Methode zweimal deklariert (Aufgabe 4). `i++` ist neu: immer als „i wird um 1 erhöht“ vorlesen lassen.",
"**Hinweis zum Bildungsplan:** Der Plan verlangt für 12.1 „kopfgesteuerte Schleifen in Verbindung mit der Klasse ArrayList“. Die for-Schleife ist eine kopfgesteuerte Schleife und gehört damit zum Bildungsplan. Der Hinweis in der Lehrkraft-Notiz zu M12, die for-Schleife werde nicht eingeführt, ist mit diesem Blatt überholt. Das Blatt setzt nur Ausgabe, Variablen, if und while voraus. ArrayList und for-each kommen nicht vor."
]
};
