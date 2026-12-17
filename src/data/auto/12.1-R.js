window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-R"] = {
"auto": true,
"situation": "Bei der wheresoft GmbH geht kein Programm ungeprüft an die Kundschaft. Jeder gefundene Fehler wird in ein Fehlerprotokoll eingetragen: Was war falsch? Warum? Wie ist es richtig? So macht das Team denselben Fehler nicht zweimal. Genauso arbeiten Sie heute – mit Ihrer Klausur oder mit Ihrem Selbstlernblatt.",
"ziel": "Am Ende der Stunde wissen Sie, welche Fehlerart bei Ihnen am häufigsten vorkommt, und haben Ihre Fehler vollständig berichtigt.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "In der Zeile `int menge = 5` fehlt das Semikolon.",
"accept": [
"Schreibfehler"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Die Aufgabe verlangt „mindestens 1000 Euro“. Im Programm steht `betrag > 1000.0`.",
"accept": [
"Denkfehler"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Das Programm erwartet eine ganze Zahl. Jemand tippt das Wort zwölf ein. Das Programm bricht ab.",
"accept": [
"Laufzeitfehler"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "In der Zeile `String ort = \"Köln;` fehlt ein Anführungszeichen.",
"accept": [
"Schreibfehler"
]
}
],
"info": [
{
"title": "Vier Fehlerarten",
"blocks": [
{
"t": "table",
"head": [
"**Fehlerart**",
"**Woran erkenne ich sie?**",
"**Beispiel**"
],
"rows": [
[
"Schreibfehler (Syntaxfehler)",
"BlueJ markiert die Stelle rot. Das Programm lässt sich nicht starten.",
"Semikolon oder Klammer vergessen"
],
[
"Denkfehler (logischer Fehler)",
"Das Programm läuft, liefert aber ein falsches Ergebnis.",
"`>` statt `>=`, falsche Formel"
],
[
"Laufzeitfehler (Ausnahme)",
"Das Programm startet und bricht mit einer roten Meldung im Terminal ab.",
"Wort statt Zahl eingegeben"
],
[
"Lesefehler",
"Die Lösung passt nicht zur Aufgabe, obwohl sie für sich genommen stimmen kann.",
"Teilaufgabe übersehen, beschrieben statt programmiert"
]
]
},
{
"t": "box",
"kind": "merke",
"x": "Aus Fehlern lernt nur, wer sie benennt. Schreiben Sie nie nur das richtige Wort über das falsche. Schreiben Sie die ganze Lösung noch einmal richtig auf."
}
]
},
{
"title": "So berichtigen Sie",
"blocks": [
{
"t": "p",
"x": "**1.** Lesen Sie alle Randbemerkungen in Ruhe durch. Markieren Sie, was Sie nicht verstehen, und fragen Sie nach."
},
{
"t": "p",
"x": "**2.** Tragen Sie jeden Fehler in das Fehlerprotokoll ein (Aufgabe 1)."
},
{
"t": "p",
"x": "**3.** Lösen Sie die Aufgaben mit den meisten Fehlern vollständig neu (Aufgabe 2). Programme prüfen Sie in BlueJ."
},
{
"t": "p",
"x": "**4.** Notieren Sie in der Reflexion, worauf Sie beim nächsten Mal achten."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Das Fehlerprotokoll",
"x": "Wer die Klausur geschrieben hat, arbeitet mit der Klausur. Alle anderen vergleichen ihr Selbstlernblatt (S1 oder S2) mit dem ausliegenden Lösungsblatt. Tragen Sie Ihre Fehler ein. Wer weniger als fünf Fehler hat, trägt die Stellen ein, an denen er oder sie unsicher war.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "table",
"head": [
"**Aufgabe**",
"**Was war falsch?**",
"**Fehlerart**",
"**So ist es richtig**"
],
"rows": [
[
"",
"",
"",
""
],
[
"",
"",
"",
""
],
[
"",
"",
"",
""
],
[
"",
"",
"",
""
],
[
"",
"",
"",
""
]
]
}
]
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "standard",
"title": "Noch einmal, aber richtig",
"x": "Wählen Sie die zwei Aufgaben mit den meisten Fehlern aus. Lösen Sie beide vollständig neu auf einem eigenen Blatt. Tippen Sie Programmcode in BlueJ ein und starten Sie ihn.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Aufgabe           ist neu gelöst. Der Code lässt sich übersetzen und liefert das richtige Ergebnis."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Aufgabe           ist neu gelöst. Der Code lässt sich übersetzen und liefert das richtige Ergebnis."
}
]
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "standard",
"title": "Vertiefung",
"x": "Wer mit Aufgabe 2 fertig ist, bearbeitet das Vertiefungsblatt, das die Lehrkraft nennt.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "ul",
"items": [
"Nach Klausur 1: Blatt M11 (Mehrfachauswahl), Aufgaben 1 bis 4.",
"Nach Klausur 2: Blatt M16 (Listen durchsuchen), Aufgaben 1 bis 4."
]
}
]
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "experte",
"title": "Fehler einbauen",
"x": "Schreiben Sie für Ihre Sitznachbarin oder Ihren Sitznachbarn eine Fehlersuch-Aufgabe: ein Programmstück mit sechs bis zehn Zeilen zum Thema der Klausur. Bauen Sie drei Fehler ein, darunter mindestens einen Denkfehler, den BlueJ nicht markiert. Notieren Sie die Lösung auf der Rückseite. Tauschen Sie die Aufgaben und lösen Sie die fremde Aufgabe.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
]
}
],
"reflexion": {
"q": "Welche Fehlerart kam bei Ihnen am häufigsten vor? Was nehmen Sie sich für die nächste Klausur oder das nächste Blatt konkret vor?",
"a": "Individuelle Lösung. Gute Antworten nennen eine Fehlerart und eine überprüfbare Handlung, zum Beispiel: „Ich teste jede Bedingung mit dem Grenzwert“ oder „Ich lese jede Aufgabe zweimal und unterstreiche das Verb“."
},
"einstiegIntro": [
{
"t": "p",
"x": "Welche Fehlerart liegt vor? Schreiben Sie Schreibfehler, Denkfehler oder Laufzeitfehler hinter jede Beschreibung. Die Erklärung der Begriffe steht im Informationsteil."
}
],
"bild": {
"id": "IMG-12.1-R-01",
"alt": "Ein Klemmbrett als Fehlerprotokoll mit Häkchen und kleinen Käfer-Symbolen.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Klemmbrett als Fehlerprotokoll mit Häkchen und kleinen Käfer-Symbolen. Eine Person streicht einen Käfer durch und notiert die Berichtigung. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Schreibfehler: BlueJ markiert die Zeile rot. b) Denkfehler: „mindestens“ schließt den Grenzwert ein, richtig ist `betrag >= 1000.0`. Das Programm läuft, rechnet aber bei genau 1000 Euro falsch. c) Laufzeitfehler: Das Programm ist richtig geschrieben, die Eingabe passt nicht zum Datentyp (InputMismatchException). d) Schreibfehler: Der Text ist nicht geschlossen, BlueJ markiert die Zeile rot."
}
]
};
