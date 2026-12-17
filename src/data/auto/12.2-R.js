window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-R"] = {
"auto": true,
"situation": "Auch in der Datenbankentwicklung der wheresoft GmbH gilt: Jeder gefundene Fehler wird in ein Fehlerprotokoll eingetragen. Was war falsch? Warum? Wie ist es richtig? So macht das Team denselben Fehler nicht zweimal. Genauso arbeiten Sie heute – mit Ihrer Klausur oder mit Ihrem Selbstlernblatt.",
"ziel": "Am Ende der Stunde wissen Sie, welche Fehlerart bei Ihnen am häufigsten vorkommt, und haben Ihre Fehler vollständig berichtigt.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "In der Abfrage steht `WHERE ort = Köln` ohne Anführungszeichen.",
"accept": [
"Schreibfehler"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Gesucht sind Artikel bis einschließlich 200 Euro. In der Abfrage steht `preis < 200`.",
"accept": [
"Denkfehler"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Im ER-Diagramm ist die Beziehung zwischen Rechnung und Artikel als 1:n eingezeichnet.",
"accept": [
"Modellfehler"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "In der Abfrage steht `GROUP ort` statt `GROUP BY ort`.",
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
"Das SQL-Werkzeug zeigt eine Fehlermeldung. Die Anweisung wird nicht ausgeführt.",
"Anführungszeichen oder Komma vergessen"
],
[
"Denkfehler (logischer Fehler)",
"Die Abfrage läuft, liefert aber ein falsches Ergebnis.",
"`<` statt `<=`, WHERE vergessen, falsche Verbindungsbedingung"
],
[
"Modellfehler",
"Der Entwurf passt nicht zur beschriebenen Situation.",
"falsche Kardinalität, Fremdschlüssel auf der falschen Seite"
],
[
"Lesefehler",
"Die Lösung passt nicht zur Aufgabe, obwohl sie für sich genommen stimmen kann.",
"Teilaufgabe übersehen, erklärt statt gezeichnet"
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
"x": "**3.** Lösen Sie die Aufgaben mit den meisten Fehlern vollständig neu (Aufgabe 2). SQL-Anweisungen prüfen Sie im SQL-Werkzeug."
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
"x": "Wählen Sie die zwei Aufgaben mit den meisten Fehlern aus. Lösen Sie beide vollständig neu auf einem eigenen Blatt. Führen Sie SQL-Anweisungen im SQL-Werkzeug aus.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Aufgabe           ist neu gelöst und geprüft."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Aufgabe           ist neu gelöst und geprüft."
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
"Nach Klausur 1: Blatt M10 (Sortieren und gezielt suchen), Aufgaben 1 bis 4.",
"Nach Klausur 2: Blatt M06 (Schulungsverwaltung), Aufgaben 1 bis 4."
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
"x": "Schreiben Sie für Ihre Sitznachbarin oder Ihren Sitznachbarn eine Fehlersuch-Aufgabe zum Thema der Klausur: ein Relationenmodell oder eine SQL-Abfrage mit drei Fehlern, darunter mindestens ein Denkfehler, den das Werkzeug nicht meldet. Notieren Sie die Lösung auf der Rückseite. Tauschen Sie die Aufgaben und lösen Sie die fremde Aufgabe.",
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
"a": "Individuelle Lösung. Gute Antworten nennen eine Fehlerart und eine überprüfbare Handlung, zum Beispiel: „Ich stelle bei jeder Beziehung beide Fragen zur Kardinalität“ oder „Ich prüfe jede Bedingung mit dem Grenzwert“."
},
"einstiegIntro": [
{
"t": "p",
"x": "Welche Fehlerart liegt vor? Schreiben Sie Schreibfehler, Denkfehler oder Modellfehler hinter jede Beschreibung. Die Erklärung der Begriffe steht im Informationsteil."
}
],
"bild": {
"id": "IMG-12.2-R-01",
"alt": "Ein Klemmbrett als Fehlerprotokoll mit Häkchen und kleinen Käfer-Symbolen neben einem Datenbank-Zylinder.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Klemmbrett als Fehlerprotokoll mit Häkchen und kleinen Käfer-Symbolen neben einem Datenbank-Zylinder. Eine Person streicht einen Käfer durch und notiert die Berichtigung. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Schreibfehler: Das Werkzeug zeigt eine Fehlermeldung. b) Denkfehler: „bis einschließlich“ verlangt `preis <= 200`. Die Abfrage läuft, der Artikel für genau 200 Euro würde aber fehlen. c) Modellfehler: Eine Rechnung enthält mehrere Artikel, und ein Artikel steht auf mehreren Rechnungen. Richtig ist n:m. d) Schreibfehler."
}
]
};
