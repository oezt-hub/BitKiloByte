/* Reihe 4, Lerneinheit E21: Arrays – die Warenausgänge der Woche auswerten */
module.exports = function (H, C) {
  const { L, T, mc, fld, opn, ck, p, ul, box, table, code, out, sec, mq, LK, ablaufK, zuordnen, gruppen, dgaps, codeFb } = H;
  const WOCHE = `public class WochenAuswertung
{
    public static void main(String[] args)
    {
        int[] ausgaenge = {12, 7, 15, 4, 9};
        int summe = 0;
        int max = ausgaenge[0];
        int tageUeber10 = 0;
        for (int i = 0; i < ausgaenge.length; i++)
        {
            summe = summe + ausgaenge[i];
            if (ausgaenge[i] > max)
            {
                max = ausgaenge[i];
            }
            if (ausgaenge[i] > 10)
            {
                tageUeber10 = tageUeber10 + 1;
            }
        }
        double schnitt = (double) summe / ausgaenge.length;
        System.out.println("Summe: " + summe + " Stück");
        System.out.println("Durchschnitt: " + schnitt + " Stück pro Tag");
        System.out.println("Höchster Wert: " + max + " Stück");
        System.out.println("Tage über 10 Stück: " + tageUeber10);
    }
}`;
  const WOCHE_OUT = "Summe: 47 Stück\nDurchschnitt: 9.4 Stück pro Tag\nHöchster Wert: 15 Stück\nTage über 10 Stück: 2";
  const STARTER = "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n\n    }\n}";
  const KNAPP = `Lieferant l1 = new Lieferant(71, "Scantec GmbH", "Bielefeld");
Lieferant l2 = new Lieferant(72, "Printwerk AG", "Essen");
Artikel[] liste = new Artikel[3];
liste[0] = new Artikel(2001, "Barcode-Scanner", 8, l1);
liste[1] = new Artikel(2002, "Etikettendrucker", 3, l2);
liste[2] = new Artikel(2003, "Thermorollen", 40, l2);
for (int i = 0; i < liste.length; i++)
{
    if (liste[i].istKnapp())
    {
        liste[i].anzeigen();
    }
}`;
  const sheet = {
    situation: "Herr Lindner will wissen: Wie viele Thermorollen gehen pro Tag raus?",
    ziel: { e: "Am Ende der Lerneinheit speichern Sie viele Werte in einem Array und rechnen ihre Summe aus.", s: "Am Ende der Lerneinheit können Sie viele Werte in einem Array speichern, über den Index darauf zugreifen und mit einer for-Schleife Summe, Durchschnitt, Höchstwert und Anzahl berechnen." },
    ichkann: ["Ich kann ein [[Array]] mit Startwerten anlegen.", "Ich kann über den [[Index]] einen Wert lesen und ändern.", "Ich kann mit for und length alle Werte durchlaufen und auswerten."],
    begriffe: ["Array", "Index", "for-Schleife", "Variable"],
    bild: { cap: "Fünf Tage, fünf Zahlen – und bald ein ganzes Jahr." },
    einstieg: [
      fld("a", "a", L("Von Montag bis Freitag hat Herr Lindner die Warenausgänge notiert. Wie viele Variablen bräuchten Sie dafür mit Ihrem bisherigen Wissen?", "Herr Lindner hat die Warenausgänge von Montag bis Freitag notiert. Wie viele Variablen bräuchten Sie mit Ihrem bisherigen Wissen, um sie zu speichern?"), { num: 5 }),
      { id: "a2", type: "predict", lbl: "b", q: "Was gibt `for (int i = 0; i < 3; i++) { System.out.println(i); }` aus?", lines: ["0", "1", "2"] }],
    einstiegLsg: [ul(["a) fünf – für ein ganzes Jahr wären es über 250 Variablen.", "b) 0, 1, 2"])],
    info: [
      sec("Viele Werte in einer Variablen", [
        code("int[] ausgaenge = {12, 7, 15, 4, 9};   // Montag bis Freitag"),
        table(["**Index**", "0", "1", "2", "3", "4"], [["**Wert**", "12", "7", "15", "4", "9"], ["**Tag**", "Mo", "Di", "Mi", "Do", "Fr"]]),
        ul([L("Ein **Array** speichert viele Werte vom **gleichen Datentyp**.", "Ein **Array** speichert mehrere Werte **desselben Datentyps** unter einem Namen."),
          L("Jeder Platz hat eine Nummer, den **Index**. Er beginnt bei **0**.", "Jeder Platz hat eine Nummer, den **Index**. Gezählt wird ab **0**: Der erste Wert steht in `ausgaenge[0]`, der letzte in `ausgaenge[4]`."),
          L("`ausgaenge.length` sagt, wie viele Plätze es gibt: 5.", "`ausgaenge.length` liefert die Anzahl der Plätze, hier 5. Der letzte Index ist immer `length − 1`.")]),
        code("System.out.println(ausgaenge[0]);\nausgaenge[3] = 6;   // Korrektur: Am Donnerstag waren es 6", null, "12"),
        box("achtung", L("`ausgaenge[5]` gibt es nicht. Das Programm bricht ab.", "Einen Index außerhalb von 0 bis length − 1 gibt es nicht: `ausgaenge[5]` bricht mit einer **ArrayIndexOutOfBoundsException** ab."))]),
      sec("Alle Werte durchlaufen", [
        code("int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}\nSystem.out.println(\"Summe: \" + summe + \" Stück\");", null, "Summe: 47 Stück"),
        p(L("Die Schleife zählt den Index von 0 bis 4 hoch. In jedem Durchlauf kommt ein Wert dazu.", "Die Zählschleife läuft mit `i` von 0 bis `length − 1`. In jedem Durchlauf wird ein Tageswert zur Summe addiert."))]),
      sec("Durchschnitt, höchster Wert und zählen", [
        code("int max = ausgaenge[0];\nint tageUeber10 = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    if (ausgaenge[i] > max)\n    {\n        max = ausgaenge[i];\n    }\n    if (ausgaenge[i] > 10)\n    {\n        tageUeber10 = tageUeber10 + 1;\n    }\n}\ndouble schnitt = (double) summe / ausgaenge.length;"),
        box("achtung", L("Teilt Java zwei ganze Zahlen, fallen die Nachkommastellen weg: 47 / 5 ergibt 9. Mit `(double)` davor rechnet Java mit Komma: 9.4.", "Teilt Java zwei ganze Zahlen (int), schneidet es die Nachkommastellen ab: `47 / 5` ergibt 9. Schreibt man `(double)` vor die Summe, rechnet Java mit Kommazahlen und liefert 9.4.")),
        box("merke", L("Muster: Summe mit 0 beginnen und addieren. Höchstwert mit dem ersten Wert beginnen und vergleichen. Zähler mit 0 beginnen und erhöhen.", "Drei Grundmuster: **Summe** (bei 0 beginnen, addieren), **Maximum** (beim ersten Wert beginnen, vergleichen und ersetzen), **Zählen** (bei 0 beginnen, bei Treffer um 1 erhöhen)."))]),
      sec("Grenzen von Arrays", [
        p(L("Ein Array hat eine **feste Länge**. Für die fünf Werktage passt das. Für alle Artikel im Lager passt es nicht: Es kommen immer neue dazu. Dafür gibt es in der nächsten Lerneinheit die ArrayList.", "Ein Array hat eine **feste Länge**, die beim Anlegen feststeht. Für die fünf Werktage einer Woche passt das. Für alle Artikel im Lager passt es nicht, denn das Sortiment wächst. Dafür lernen Sie in der nächsten Lerneinheit die **ArrayList** kennen."))])],
    aufgaben: [
      T("A1", 1, "basis", "Index und Länge", 4, { vh: [1], x: L("`String[] tage = {\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"};` Ziehen Sie jeden Wert zum passenden Ausdruck.", "Gegeben ist `String[] tage = {\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"};`. Ordnen Sie jedem Ausdruck seinen Wert zu."), items: [
        zuordnen("a", null, null, [["`tage[0]`", "\"Mo\"", "Der Index beginnt bei 0: tage[0] ist der erste Wert."], ["`tage[1]`", "\"Di\"", "tage[1] ist der zweite Wert."], ["`tage[4]`", "\"Fr\"", "Der letzte Index ist length − 1, also 4."], ["`tage.length`", "5", "length zählt die Plätze: fünf Tage."]],
          [{ x: "\"Sa\"", why: "Das Array hat nur fünf Einträge, Montag bis Freitag." }, { x: "4", why: "4 ist der letzte Index. length zählt aber die Plätze – das sind 5." }]),
        mc("b", "b", "Was passiert bei `tage[5]`?", ["Das Programm bricht ab: Den Index 5 gibt es nicht.", "Es wird \"Fr\" ausgegeben.", "Java legt einen sechsten Platz an."], 0)],
        tips: ["Der Index beginnt bei 0. Zählen Sie: Mo hat den Index 0.", "tage[0] ist \"Mo\", tage[1] ist \"Di\". Wo steht \"Fr\"? Und wie viele Plätze gibt es?", "\"Fr\" steht bei Index 4, length ist 5. Einen Platz mit Index 5 gibt es nicht."],
        solution: [ul(["`tage[0]` → \"Mo\", `tage[1]` → \"Di\", `tage[4]` → \"Fr\", `tage.length` → 5", "b) Abbruch mit ArrayIndexOutOfBoundsException"])] }),
      T("A2", 2, "basis", "Ausgabe vorhersagen", 5, { vh: [1], x: L("Was steht im Terminal?", "Bestimmen Sie die Ausgabe Zeile für Zeile."), blocks: [code("int[] ausgaenge = {12, 7, 15, 4, 9};\nSystem.out.println(ausgaenge.length);\nSystem.out.println(ausgaenge[2]);\nausgaenge[4] = 0;\nSystem.out.println(ausgaenge[4]);")], items: [
        { id: "a", type: "predict", q: "Ausgabe:", lines: ["5", "15", "0"], fb: [["^\\s*4\\s*\\n", "length zählt die Plätze: Es sind 5."], ["^\\s*5\\s*\\n\\s*7", "Der Index beginnt bei 0: ausgaenge[2] ist der dritte Wert."], ["\\n\\s*9\\s*$", "ausgaenge[4] wurde vorher auf 0 gesetzt."]] }],
        tips: ["Gehen Sie Zeile für Zeile vor. Der Index beginnt bei 0.", "Die erste Ausgabe ist die Anzahl der Plätze. Welcher Wert steht bei Index 2 – der zweite oder der dritte?", "Erste Zeile 5, zweite Zeile 15. Was steht in ausgaenge[4], nachdem die vierte Zeile gelaufen ist?"],
        solution: [out("5\n15\n0")] }),
      T("A3", 3, "basis", "Lückencode: die Summe", 5, { vh: [3], produkt: true, x: L("Ziehen Sie die passenden Bausteine in die Lücken. Drei Bausteine passen nicht.", "Ergänzen Sie die Summenschleife. Drei Bausteine sind Ablenker."), items: [
        dgaps("a", null, null, "int[] ausgaenge = {12, 7, 15, 4, 9};\nint summe = ⟦⟧;\nfor (int i = 0; i < ausgaenge.⟦⟧; i++)\n{\n    summe = summe + ausgaenge[⟦⟧];\n}", ["0", "length", "i"],
          [{ x: "1", why: "Die Summe beginnt bei 0. Mit 1 wäre sie am Ende um 1 zu groß." }, { x: "size()", why: "size() gibt es bei der ArrayList. Ein Array hat length – ohne Klammern." }, { x: "summe", why: "In den eckigen Klammern steht der Index, also die Zählvariable." }])],
        tips: ["Eine Summe beginnt mit einem neutralen Startwert. Die Schleife läuft bis zur Anzahl der Plätze.", [p("Das Gerüst:"), code("int summe = ___;\nfor (int i = 0; i < ausgaenge.___; i++)\n{\n    summe = summe + ausgaenge[___];\n}")], [p("Die ersten beiden Lücken: 0 und length. Welcher Index wird in jedem Durchlauf gelesen?"), code("summe = summe + ausgaenge[___];")]],
        solution: [code("int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}")] }),
      T("A4", 4, "standard", "Wertetabelle", 6, { vh: [1], x: L("Verfolgen Sie die Summenschleife. Füllen Sie die Tabelle aus.", "Verfolgen Sie die Summenschleife für das Array `ausgaenge` und füllen Sie die Wertetabelle aus."), items: [
        { id: "a", type: "trace", head: ["Durchlauf", "i", "ausgaenge[i]", "summe danach"], rows: [["1", "0", "12", "12"], ["2", "1", "7", "19"], ["3", "2", "15", "34"], ["4", "3", "4", "38"], ["5", "4", "9", "47"]] }],
        tips: ["Im ersten Durchlauf ist i = 0. summe beginnt bei 0.", "Durchlauf 1: i = 0, ausgaenge[0] = 12, summe danach 12. Durchlauf 2: i = 1, Wert 7, summe 19.", "Es geht weiter mit 15, 4 und 9. Addieren Sie jeweils zur letzten Summe."],
        solution: [p("12 → 19 → 34 → 38 → 47")] }),
      T("A5", 5, "standard", "Fehlersuche", 7, { vh: [4], x: L("Klicken Sie die Zeilen mit Fehlern an.", "Finden Sie die drei Fehler."), items: [
        { id: "a", type: "bugs", lines: ["int[] ausgaenge = {12, 7, 15, 4, 9};", "int summe = 0;", "for (int i = 1; i <= ausgaenge.length; i++)", "{", "    summe = summe + ausgaenge[i];", "}", "int[] neu = new int(5);", "String erster = ausgaenge[0];"],
          errors: { "3": "Der Index beginnt bei 0 und endet bei length − 1: for (int i = 0; i < ausgaenge.length; i++)", "7": "Ein neues Array legt man mit eckigen Klammern an: new int[5]", "8": "Im Array stehen ganze Zahlen: int erster = ausgaenge[0];" } },
        opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
        tips: ["Prüfen Sie: Wo beginnt und endet der Index? Passen die Klammern? Passt der Datentyp links zum Wert rechts?", "Ein Fehler steckt im Schleifenkopf – sogar zweimal. Suchen Sie in den letzten beiden Zeilen weiter.", "Zeile 3 ist falsch. In Zeile 7 stimmen die Klammern nicht, in Zeile 8 der Datentyp."],
        solution: [ul(["Zeile 3: `for (int i = 0; i < ausgaenge.length; i++)`", "Zeile 7: `new int[5]`", "Zeile 8: `int erster = ausgaenge[0];`"])] }),
      T("A6", 6, "standard", "Die Wochenauswertung für Herrn Lindner", 12, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie das Programm `WochenAuswertung`. Es gibt für die fünf Tage aus: Summe, Durchschnitt, höchsten Wert und wie viele Tage über 10 Stück lagen.", "Schreiben Sie das Programm `WochenAuswertung`. Es gibt für die Warenausgänge der Woche die Summe, den Durchschnitt pro Tag, den höchsten Tageswert und die Anzahl der Tage mit mehr als 10 Stück aus."), items: [
        codeFb("Ihr Programm:", STARTER, [ck("for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*0\\s*;\\s*\\w+\\s*<\\s*ausgaenge\\.length", "Schleife über alle Tage", "for (int i = 0; i < ausgaenge.length; i++)"), ck("\\w+\\s*=\\s*\\w+\\s*\\+\\s*ausgaenge\\s*\\[|\\+=\\s*ausgaenge\\s*\\[", "Summe gebildet", "summe = summe + ausgaenge[i];"), ck("max\\s*=\\s*ausgaenge\\s*\\[\\s*0\\s*\\]", "Maximum beginnt beim ersten Wert", "int max = ausgaenge[0];"), ck(">\\s*10\\b", "Tage über 10 gezählt", "if (ausgaenge[i] > 10)")],
          [["<=\\s*ausgaenge\\.length", "Mit <= greift die Schleife zuletzt auf ausgaenge[5] zu. Richtig: i < ausgaenge.length"], ["ausgaenge\\.length\\s*\\(\\s*\\)", "length ist bei Arrays keine Methode: ausgaenge.length ohne Klammern."], ["int\\s+max\\s*=\\s*0", "Beginnen Sie das Maximum mit dem ersten Wert: int max = ausgaenge[0];"]],
          { out: WOCHE_OUT })],
        tips: ["Sie brauchen eine Schleife und darin drei Dinge: addieren, mit dem Maximum vergleichen, zählen. Den Durchschnitt rechnen Sie nach der Schleife.",
          [p("Das Gerüst:"), code("int summe = 0;\nint max = ausgaenge[0];\nint tageUeber10 = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = ___;\n    if (___)\n    {\n        max = ausgaenge[i];\n    }\n    if (___)\n    {\n        tageUeber10 = tageUeber10 + 1;\n    }\n}\ndouble schnitt = (double) summe / ___;")],
          [p("Fast fertig. Es fehlen nur die Ausgaben:"), code("System.out.println(\"Summe: \" + summe + \" Stück\");\nSystem.out.println(\"Durchschnitt: \" + ___ + \" Stück pro Tag\");\nSystem.out.println(\"Höchster Wert: \" + ___ + \" Stück\");\nSystem.out.println(\"Tage über 10 Stück: \" + ___);")]],
        tip3s: [p("Die Schleife addiert, vergleicht und zählt. Danach rechnen Sie den Durchschnitt mit (double) und geben die vier Werte aus.")],
        solution: [code(WOCHE, "WochenAuswertung.java", WOCHE_OUT)] }),
      T("A7", 7, "experte", "Ein Array aus Artikeln", 10, { vh: [3], pc: true, x: L("Speichern Sie drei Artikel in einem Array `Artikel[]`. Zeigen Sie nur die knappen Artikel an.", "Ein Array kann auch Objekte speichern. Legen Sie `Artikel[] liste = new Artikel[3];` an, speichern Sie die Artikel 2001, 2002 und 2003 aus der Bestandsliste darin und zeigen Sie mit einer for-Schleife nur die knappen Artikel an (`istKnapp()`)."), items: [
        codeFb("Ihr Code:", "", [ck("Artikel\\s*\\[\\s*\\]\\s*\\w+\\s*=\\s*new\\s+Artikel\\s*\\[\\s*3\\s*\\]", "Array für drei Artikel", "Artikel[] liste = new Artikel[3];"), ck("\\w+\\s*\\[\\s*[0-2]\\s*\\]\\s*=\\s*new\\s+Artikel", "Artikel eingetragen", "liste[0] = new Artikel(…);"), ck("\\w+\\s*\\[\\s*\\w+\\s*\\]\\.istKnapp\\s*\\(\\s*\\)", "nur knappe Artikel", "if (liste[i].istKnapp())")],
          [["new\\s+Artikel\\s*\\(\\s*3\\s*\\)", "Ein Array legt man mit eckigen Klammern an: new Artikel[3]."], ["istKnapp\\s*\\(\\s*\\)\\s*==\\s*true", "istKnapp() liefert schon true oder false. `== true` ist nicht nötig."]],
          { out: "2002 | Etikettendrucker | 3 Stück | Printwerk AG" })],
        tips: ["Ein Array aus Objekten legt man wie ein Zahlen-Array an. Jeder Platz bekommt mit `new` einen Artikel.", [p("Das Gerüst:"), code("Artikel[] liste = new Artikel[3];\nliste[0] = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nliste[1] = ___;\nliste[2] = ___;\nfor (int i = 0; i < liste.length; i++)\n{\n    if (___)\n    {\n        liste[i].anzeigen();\n    }\n}")], [p("Fast fertig. Welche Bedingung zeigt nur knappe Artikel?"), code("if (liste[i].___())")]],
        tip3s: [p("Legen Sie die Lieferanten an, füllen Sie die drei Plätze und prüfen Sie in der Schleife jeden Artikel mit istKnapp().")],
        solution: [code(KNAPP, "in main", "2002 | Etikettendrucker | 3 Stück | Printwerk AG")] }),
      T("A8", 8, "experte", "Wann passt ein Array?", 5, { vh: [5], x: L("Passt ein Array oder eine Liste, die mitwächst? Ziehen Sie jede Karte in die richtige Gruppe.", "Entscheiden Sie: Passt ein Array mit fester Länge, oder braucht man eine Liste, die mitwächst? Sortieren Sie die Karten."), items: [
        gruppen("a", null, null, [["Array (feste Länge)", ["die Warenausgänge der fünf Werktage", "die zwölf Monatsumsätze eines Jahres", "die 24 Fächer eines Regals"]], ["Liste, die mitwächst", ["alle Artikel im Lager – neue kommen dazu", "alle Bestellungen eines Jahres", "die Lieferanten, mit denen wheresoft arbeitet"]]],
          { "die Warenausgänge der fünf Werktage": "Eine Woche hat immer fünf Werktage – die Anzahl steht fest.", "die zwölf Monatsumsätze eines Jahres": "Ein Jahr hat immer zwölf Monate.", "die 24 Fächer eines Regals": "Das Regal hat genau 24 Fächer – nicht mehr und nicht weniger.", "alle Artikel im Lager – neue kommen dazu": "Das Sortiment wächst. Beim Anlegen weiß man nicht, wie viele Artikel es werden.", "alle Bestellungen eines Jahres": "Wie viele Bestellungen kommen, weiß vorher niemand.", "die Lieferanten, mit denen wheresoft arbeitet": "Es kommen neue Lieferanten dazu, andere fallen weg." }),
        opn("b", "b", "Nach welcher Regel haben Sie entschieden?", { core: false })],
        tips: ["Fragen Sie bei jeder Karte: Steht die Anzahl beim Anlegen schon fest?", "Wochentage, Monate und Regalfächer haben eine feste Anzahl. Wie ist es bei Artikeln und Bestellungen?", "Array: Wochentage, Monate, Regalfächer. Für alles, was wachsen kann, braucht man eine Liste."],
        solution: [p("Array: Warenausgänge der fünf Werktage, zwölf Monatsumsätze, 24 Regalfächer. Liste, die mitwächst: Artikel im Lager, Bestellungen, Lieferanten."), p("b) Ein Array passt, wenn die Anzahl beim Anlegen feststeht. Kann sie wachsen, braucht man eine ArrayList.")] })],
    quiz: [
      mq("`int[] b = {4, 7, 2};` – welchen Wert hat `b[1]`?", ["7", "4", "2", "Fehler"], 0, "Der Index beginnt bei 0."),
      mq("Was liefert `b.length`?", ["3", "2", "4", "7"], 0, "Anzahl der Plätze."),
      mq("Welcher Schleifenkopf durchläuft alle Werte?", ["for (int i = 0; i < b.length; i++)", "for (int i = 1; i <= b.length; i++)", "for (int i = 0; i <= b.length; i++)", "for (int i = 1; i < b.length; i++)"], 0, "Von 0 bis length − 1."),
      mq("Was ist der Nachteil eines Arrays?", ["Die Länge ist fest.", "Es kann nur Text speichern.", "Man kann nicht addieren.", "Der Index beginnt bei 1."], 0, "Feste Länge.")],
    reflexion: { q: "Woran erkennen Sie, dass ein Array die richtige Wahl ist?", a: "Wenn viele Werte desselben Datentyps zusammengehören und ihre Anzahl beim Anlegen feststeht." }
  };
  const lk = LK("Die Lernenden speichern Tageswerte in einem Array und berechnen mit Zählschleifen Summe, Durchschnitt, Maximum und Anzahl.",
    ablaufK(false, "Herrn Lindners Frage: Wie viele Thermorollen gehen pro Tag raus? Fünf Variablen – und für ein ganzes Jahr?", "Array anlegen, Index ab 0, length, Summe/Maximum/Zähler als Muster, Ganzzahldivision und (double).", "Basis: Aufgaben 1–3. Standard: 4–6 (Aufgabe 6 am Rechner). Experte: 7 und 8.", "Aufgabe 6 vorstellen, Fehler der Stunde (i <= length), Kernsatz, Blitzcheck, Exit-Ticket."),
    "Index beginnt bei 1. i <= length führt zum Abbruch. length mit Klammern. max mit 0 begonnen. 47 / 5 ergibt 9 statt 9.4 (Ganzzahldivision).",
    { vorbereitung: "Beamer. Programmiert wird im Code-Fenster von ByteBach (BlueJ-Anleitungen: BlueJ-Ecke). Die Klassen Lieferant und Artikel aus E13 werden nur in Aufgabe 7 gebraucht." });
  return { id: "12.1-E21", sheet: sheet, lk: lk };
};
