/* Ergänzungen zu übernommenen Blättern (Dezember 2026): switch-case, do-while, CREATE DATABASE, Konsistenz.
   Werden beim ersten Öffnen des Blatts eingefügt (app.js, applyErg). Die übernommenen Dateien bleiben unverändert. */
window.ERGAENZUNG = {
  "12.1-M11": {
    info: [{ after: 0, sec: { title: "Mehrere feste Fälle mit switch-case", blocks: [
      { t: "p", x: "Im Menü wird **ein** Wert mit mehreren festen Fällen verglichen: 1, 2 oder 3. Dafür gibt es `switch-case`." },
      { t: "code", title: "Menü", code: "int auswahl = 2;\nswitch (auswahl) {\n    case 1:\n        System.out.println(\"Neue Rechnung\");\n        break;\n    case 2:\n        System.out.println(\"Rechnungen anzeigen\");\n        break;\n    case 3:\n        System.out.println(\"Beenden\");\n        break;\n    default:\n        System.out.println(\"Ungültige Auswahl\");\n}", out: "Rechnungen anzeigen" },
      { t: "ul", items: ["`switch (auswahl)` nennt den Wert, der geprüft wird.", "`case 2:` ist ein Fall. Passt der Wert, beginnt dort die Ausführung.", "`break;` beendet den switch. Fehlt es, läuft das Programm in den nächsten Fall weiter.", "`default:` gilt, wenn kein Fall passt – wie das letzte else."] },
      { t: "box", kind: "merke", x: "**else if** prüft Bereiche, zum Beispiel `betrag >= 1000`. **switch-case** prüft einzelne feste Werte, zum Beispiel 1, 2, 3." }] } }],
    aufgaben: [{ after: "A4", task: { id: "A4s", nr: "4b", tier: "standard", title: "Das Menü mit switch-case", afb: "II", min: 8, vh: [3],
      x: "Ergänzen Sie das Menü. Beantworten Sie danach die Fragen.",
      items: [
        { id: "a", type: "gaps", code: "switch (⟦⟧) {\n    ⟦⟧ 1:\n        System.out.println(\"Neue Rechnung\");\n        ⟦⟧;\n    case 2:\n        System.out.println(\"Rechnungen anzeigen\");\n        break;\n    ⟦⟧:\n        System.out.println(\"Ungültige Auswahl\");\n}", gaps: [["auswahl"], ["case"], ["break"], ["default"]] },
        { id: "b", type: "predict", lbl: "b", q: "Was wird bei `auswahl = 5` ausgegeben?", lines: ["Ungültige Auswahl"] },
        { id: "c", type: "mc", lbl: "c", q: "Stellung nehmen: Die Rabattstaffel (ab 1000 Euro, ab 5000 Euro) – switch-case oder else if?", opts: ["else if, weil Bereiche geprüft werden", "switch-case, weil es kürzer ist", "beides geht gleich gut", "keins von beiden"], a: [0] }],
      hints: ["switch braucht den Wert, der geprüft wird. Jeder Fall beginnt mit case, endet mit break.", "Der Fall für „alles andere“ heißt default."],
      solution: [{ t: "p", x: "a) auswahl, case, break, default. b) Ungültige Auswahl. c) else if: switch-case vergleicht nur mit festen Werten, nicht mit Bereichen wie „mindestens 1000“." }] } }],
    quiz: [{ type: "mc", q: "Was passiert, wenn in einem case das `break` fehlt?", opts: ["Der nächste Fall wird auch ausgeführt.", "Das Programm stürzt ab.", "Der switch wird übersprungen.", "Nichts."], a: [0], expl: "Ohne break läuft das Programm in den nächsten Fall weiter." }]
  },
  "12.1-M12": {
    info: [{ after: 4, sec: { title: "Erst tun, dann prüfen: do-while", blocks: [
      { t: "p", x: "Das Menü soll **mindestens einmal** erscheinen. Bei `while` braucht man dafür einen künstlichen Startwert (`auswahl = 0`). Mit `do-while` wird der Block zuerst ausgeführt, die Bedingung wird erst danach geprüft." },
      { t: "code", title: "Menü mit do-while", code: "Scanner scanner = new Scanner(System.in);\nint auswahl;\ndo {\n    System.out.println(\"1 = Rechnung anzeigen, 5 = Beenden\");\n    auswahl = scanner.nextInt();\n    if (auswahl == 1) {\n        System.out.println(\"Rechnung wird angezeigt.\");\n    }\n} while (auswahl != 5);\nSystem.out.println(\"Programm beendet.\");", out: "1 = Rechnung anzeigen, 5 = Beenden\n> 1\nRechnung wird angezeigt.\n1 = Rechnung anzeigen, 5 = Beenden\n> 5\nProgramm beendet." },
      { t: "table", head: ["", "**while**", "**do-while**"], rows: [["Bedingung wird geprüft", "vor dem Block", "nach dem Block"], ["läuft mindestens", "0-mal", "1-mal"], ["typisch für", "Zählen, Bedingung vorher bekannt", "Menüs, Eingaben wiederholen"]] },
      { t: "box", kind: "achtung", x: "Bei do-while steht nach `while (…)` ein **Semikolon**." }] } }],
    aufgaben: [{ after: "A4", task: { id: "A4d", nr: "4b", tier: "standard", title: "Das Menü mit do-while", afb: "II", min: 8, vh: [3],
      items: [
        { id: "a", type: "gaps", code: "int auswahl;\n⟦⟧ {\n    System.out.println(\"1 = Rechnung anzeigen, 5 = Beenden\");\n    auswahl = scanner.nextInt();\n} ⟦⟧ (auswahl ⟦⟧ 5);", gaps: [["do"], ["while"], ["!="]] },
        { id: "b", type: "field", lbl: "b", q: "Die Benutzerin tippt sofort 5 ein. Wie oft erscheint das Menü?", num: 1 },
        { id: "c", type: "mc", lbl: "c", q: "Stellung nehmen: Warum passt do-while hier besser als while?", opts: ["Weil das Menü mindestens einmal erscheinen muss, bevor geprüft wird.", "Weil do-while schneller ist.", "Weil while keine Bedingung kennt.", "Weil do-while nie endet."], a: [0] }],
      hints: ["Der Block beginnt mit do, die Bedingung steht am Ende nach while.", "Das Menü soll laufen, solange auswahl ungleich 5 ist."],
      solution: [{ t: "p", x: "a) do, while, != b) einmal c) Das Menü muss mindestens einmal erscheinen, bevor die Auswahl geprüft werden kann." }] } }],
    quiz: [{ type: "mc", q: "Wie oft läuft eine do-while-Schleife mindestens?", opts: ["gar nicht", "einmal", "zweimal", "das hängt von der Bedingung ab"], a: [1], expl: "Die Bedingung wird erst nach dem ersten Durchlauf geprüft." }]
  },
  "12.2-M07": {
    info: [{ after: 1, sec: { title: "Die Datenbank anlegen: CREATE DATABASE", blocks: [
      { t: "p", x: "Bevor es Tabellen gibt, braucht es die Datenbank selbst. In MySQL oder MariaDB legt man sie so an und wählt sie aus:" },
      { t: "code", code: "CREATE DATABASE wheresoft;\nUSE wheresoft;" },
      { t: "ul", items: ["`CREATE DATABASE` legt eine neue, leere Datenbank an.", "`USE` wählt sie aus. Alle folgenden Anweisungen gelten für diese Datenbank.", "Danach folgen die Tabellen mit `CREATE TABLE`, zuerst die Tabellen ohne Fremdschlüssel."] },
      { t: "box", kind: "tipp", x: "Das SQL-Werkzeug hier im Browser arbeitet immer mit einer einzigen Datenbank. `CREATE DATABASE` und `USE` werden dort nur bestätigt." }] } }],
    aufgaben: [{ after: null, first: true, task: { id: "A0", nr: "0", tier: "basis", title: "Die richtige Reihenfolge", afb: "I", min: 3, vh: [2],
      items: [{ id: "a", type: "mc", q: "In welcher Reihenfolge legen Sie die Datenbank wheresoft an?", opts: ["CREATE DATABASE – USE – CREATE TABLE kunde – CREATE TABLE rechnung", "CREATE TABLE kunde – CREATE DATABASE – CREATE TABLE rechnung", "USE – CREATE DATABASE – CREATE TABLE rechnung – CREATE TABLE kunde", "CREATE TABLE rechnung – CREATE TABLE kunde – CREATE DATABASE"], a: [0] }],
      hints: ["Erst die Datenbank, dann die Tabellen. Eine Tabelle mit Fremdschlüssel braucht die Tabelle, auf die sie verweist."],
      solution: [{ t: "p", x: "CREATE DATABASE – USE – CREATE TABLE kunde – CREATE TABLE rechnung." }] } }]
  },
  "12.2-M01": {
    info: [{ after: 1, sec: { title: "Konsistenz: Daten ohne Widerspruch", blocks: [
      { t: "p", x: "Ändert eine Kollegin den Ort der Bäckerei Sonnenschein nur in einer von drei Zeilen, widersprechen sich die Daten: Welcher Ort stimmt? Solche Daten nennt man **inkonsistent**." },
      { t: "ul", items: ["**[[Redundanz]]:** Dieselbe Angabe ist mehrfach gespeichert.", "**[[Inkonsistenz]]:** Gespeicherte Daten widersprechen sich.", "**[[Konsistenz]]:** Die Daten sind widerspruchsfrei.", "Redundanz ist die Ursache, Inkonsistenz die Folge."] },
      { t: "box", kind: "merke", x: "Ziel jeder Datenbank: **Redundanzfreiheit und Konsistenz**. Jede Angabe steht nur einmal; eine Änderung erfolgt an genau einer Stelle; Widersprüche sind ausgeschlossen." }] } }],
    quiz: [{ type: "mc", q: "Zwei Zeilen nennen für denselben Kunden verschiedene Orte. Wie heißt das?", opts: ["Inkonsistenz", "Konsistenz", "Normalisierung", "Projektion"], a: [0], expl: "Die Daten widersprechen sich: inkonsistent." }]
  }
};
