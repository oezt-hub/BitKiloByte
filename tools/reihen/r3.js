/* Reihe 3: Der Versandkostenrechner – Klasse Sendung und VersandMenue (Auftraggeber: Herr Nowak, Versand)
   Neues Szenario seit 16.12.2026: setzt keine Dateien aus früheren Reihen voraus, nur Klasse, Konstruktor und Methode.
   Inhalte: if/else, else if, switch, while, do-while, for. Jede Aufgabe hat drei Tipps (Richtung, Gerüst, Fast-Lösung).
   Preise sind Vielfache von 0,5 Euro, damit Java beim Addieren keine Rundungsreste zeigt. */
module.exports = function (H) {
  const { L, T, mc, fld, opn, chk, ck, p, ul, ol, box, table, code, out, uml, sec, mq, LK, ablaufK, lkA, ablA, checkTask, REFL_A, ABLAUF_A,
    puzzle, dgaps, zuordnen, gruppen, schachteln, markieren, codeFb } = H;
  const nsd = (body, title, cap) => Object.assign({ t: "nsd", body: body }, title ? { title: title } : {}, cap ? { cap: cap } : {});

  /* ---------- Code-Bausteine ---------- */
  const KOPF10 = `public class Sendung
{
    private String empfaenger;
    private double gewicht;   // in kg

    public Sendung(String empfaenger, double gewicht)
    {
        this.empfaenger = empfaenger;
        this.gewicht = gewicht;
    }
`;
  const KOSTEN10 = `
    public double berechneKosten()
    {
        if (gewicht <= 2)
        {
            return 4.5;
        }
        else
        {
            return 7.5;
        }
    }
`;
  const ANZ = `
    public void anzeigen()
    {
        System.out.println(empfaenger + ": " + gewicht + " kg, " + berechneKosten() + " Euro");
    }
`;
  const E10_KLASSE = KOPF10 + KOSTEN10 + ANZ + "}";
  const KOPF11 = `public class Sendung
{
    private String empfaenger;
    private double gewicht;   // in kg
    private String art;       // "S" Standard, "E" Express, "A" Abholung

    public Sendung(String empfaenger, double gewicht, String art)
    {
        this.empfaenger = empfaenger;
        this.gewicht = gewicht;
        this.art = art;
    }
`;
  const STAFFEL = `        double kosten;
        if (gewicht <= 2)
        {
            kosten = 4.5;
        }
        else if (gewicht <= 10)
        {
            kosten = 7.5;
        }
        else if (gewicht <= 31.5)
        {
            kosten = 12.0;
        }
        else
        {
            kosten = 45.0;
        }
`;
  const SWITCH = `        switch (art)
        {
            case "E":
                kosten = kosten + 7.5;
                break;
            case "A":
                kosten = 0;
                break;
            default:
                break;
        }
`;
  const KOSTEN11 = "\n    public double berechneKosten()\n    {\n" + STAFFEL + SWITCH + "        return kosten;\n    }\n";
  const ETIK = `
    public void druckeEtiketten(int anzahl)
    {
        for (int i = 1; i <= anzahl; i++)
        {
            System.out.println("Paket " + i + " von " + anzahl + " – " + empfaenger);
        }
    }
`;
  const E11_KLASSE = KOPF11 + KOSTEN11 + ANZ + "}";
  const FINAL = KOPF11 + KOSTEN11 + ANZ + ETIK + "}";
  const MENUE = `import java.util.Scanner;

public class VersandMenue
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        int wahl;
        do
        {
            System.out.println("1 = Sendung berechnen, 0 = Ende");
            wahl = sc.nextInt();
            if (wahl == 1)
            {
                System.out.println("Empfänger:");
                String empfaenger = sc.next();
                System.out.println("Gewicht in kg:");
                double gewicht = sc.nextDouble();
                while (gewicht <= 0)
                {
                    System.out.println("Bitte ein Gewicht über 0 eingeben:");
                    gewicht = sc.nextDouble();
                }
                Sendung s = new Sendung(empfaenger, gewicht, "S");
                s.anzeigen();
            }
        }
        while (wahl != 0);
        System.out.println("Auf Wiedersehen.");
    }
}`;
  const LAUF = "1 = Sendung berechnen, 0 = Ende\n> 1\nEmpfänger:\n> Thelen\nGewicht in kg:\n> 0\nBitte ein Gewicht über 0 eingeben:\n> 3\nThelen: 3.0 kg, 7.5 Euro\n1 = Sendung berechnen, 0 = Ende\n> 0\nAuf Wiedersehen.";
  const TEST_FINAL = `public class VersandTest
{
    public static void main(String[] args)
    {
        Sendung s1 = new Sendung("Café Morgenrot", 2.0, "S");
        Sendung s2 = new Sendung("Zweirad Brenner", 8.0, "E");
        Sendung s3 = new Sendung("Bäckerei Schmitz", 40.0, "A");
        s1.anzeigen();
        s2.anzeigen();
        s3.anzeigen();
        s2.druckeEtiketten(2);
    }
}`;
  const TEST_OUT = "Café Morgenrot: 2.0 kg, 4.5 Euro\nZweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro\nPaket 1 von 2 – Zweirad Brenner\nPaket 2 von 2 – Zweirad Brenner";
  const A10 = ["- empfaenger : String", "- gewicht : double"], A11 = A10.concat(["- art : String"]);
  const UML10 = uml("Sendung", A10, ["+ Sendung(empfaenger : String, gewicht : double)", "+ berechneKosten() : double", "+ anzeigen() : void"], { cap: "Klasse Sendung nach dieser Lerneinheit" });
  const UML11 = uml("Sendung", A11, ["+ Sendung(empfaenger : String, gewicht : double, art : String)", "+ berechneKosten() : double", "+ anzeigen() : void"], { cap: "Klasse Sendung mit Versandart" });
  const UMLF = uml("Sendung", A11, ["+ Sendung(empfaenger : String, gewicht : double, art : String)", "+ berechneKosten() : double", "+ anzeigen() : void", "+ druckeEtiketten(anzahl : int) : void"], { cap: "Die fertige Klasse Sendung" });
  const NSD10 = nsd([{ if: "gewicht <= 2", then: ["gib 4.5 zurück"], else: ["gib 7.5 zurück"] }], "berechneKosten()");
  const NSD11 = nsd([{ if: "gewicht <= 2", then: ["kosten = 4.5"], else: [{ if: "gewicht <= 10", then: ["kosten = 7.5"], else: [{ if: "gewicht <= 31.5", then: ["kosten = 12.0"], else: ["kosten = 45.0"] }] }] }, "gib kosten zurück"], "Preisstaffel mit else if");
  const NSDSW = nsd([{ switch: "art", cases: [["\"E\"", ["kosten = kosten + 7.5"]], ["\"A\"", ["kosten = 0"]], ["sonst", []]] }], "Versandart mit switch");
  const NSDDO = nsd(["Scanner anlegen", { do: ["Menü anzeigen", "wahl einlesen", { if: "wahl == 1", then: ["Sendung einlesen, berechnen und anzeigen"], else: [] }], until: "wahl != 0" }, "„Auf Wiedersehen.“ ausgeben"], "Menü mit do-while");
  const NSDWH = nsd(["gewicht einlesen", { while: "gewicht <= 0", body: ["Hinweis ausgeben", "gewicht erneut einlesen"] }], "Eingabe prüfen mit while");
  const NSDFOR = nsd([{ for: "für i von 1 bis anzahl", body: ["Ausgabe: Paket i von anzahl – empfaenger"] }], "druckeEtiketten(anzahl)");
  const MAIN = "public static void main(String[] args)\n{";

  const sheets = {}, blatt = {};

  /* ===================== E10 if und else ===================== */
  sheets["12.1-E10"] = [{
    situation: "Herr Nowak will wissen: Päckchen oder Paket?",
    ziel: { e: "Am Ende der Lerneinheit können Sie mit if und else zwischen zwei Fällen entscheiden. Sie können Grenzwerte testen.", s: "Am Ende der Lerneinheit können Sie Verzweigungen mit if und else programmieren, Bedingungen mit Vergleichsoperatoren formulieren und Grenzwerte gezielt testen." },
    ichkann: ["Ich kann eine [[Verzweigung]] mit if und else schreiben.", "Ich kann eine Bedingung mit <, <=, >, >=, == oder != formulieren.", "Ich kann ein [[Struktogramm]] lesen und Grenzwerte testen."],
    begriffe: ["Verzweigung", "Struktogramm", "Testfall", "Methode"],
    einstieg: [
      mc("a", "a", L("Was liefert eine Methode mit dem Kopf `public double berechneKosten()`?", "Was liefert eine Methode mit dem Kopf `public double berechneKosten()`?"), ["eine Kommazahl", "nichts", "einen Text", "true oder false"], 0),
      opn("b", "b", L("Ein Päckchen darf bis 2 kg wiegen. Ist eine Sendung mit genau 2 kg noch ein Päckchen?", "Laut Preisliste kostet eine Sendung „bis 2 kg“ 4,50 Euro. Gilt das auch für genau 2,0 kg? Begründen Sie."))],
    einstiegLsg: [ul(["a) eine Kommazahl (double)", "b) Ja: „bis 2 kg“ heißt 2 kg und weniger, also gewicht <= 2."])],
    info: [
      sec("Die Verzweigung: if und else", [
        p(L("Ein Programm muss oft entscheiden. Bis 2 kg kostet der Versand 4,50 Euro, sonst 7,50 Euro. Dafür gibt es **if** (wenn) und **else** (sonst).", "Programme müssen oft zwischen Fällen entscheiden: Bis 2 kg kostet der Versand 4,50 Euro, schwerere Sendungen 7,50 Euro. Dafür gibt es die **Verzweigung** mit `if` (wenn) und `else` (sonst).")),
        code(KOSTEN10.trim(), "in Sendung"),
        NSD10,
        ul([L("Hinter `if` steht die **Bedingung** in runden Klammern.", "Hinter `if` steht in runden Klammern eine **Bedingung**. Sie ist entweder wahr (true) oder falsch (false)."),
          L("Ist sie wahr, läuft der if-Teil. Sonst läuft der else-Teil.", "Ist die Bedingung wahr, läuft der if-Zweig, sonst der else-Zweig. Es läuft immer genau einer der beiden."),
          L("`else` hat **keine** eigene Bedingung.", "`else` hat **keine** eigene Bedingung – es gilt für alle übrigen Fälle.")]),
        box("merke", L("Struktogramm: Oben steht die Bedingung. Links der Ja-Fall, rechts der Nein-Fall.", "Im **Struktogramm** steht die Bedingung im Dreieck. Links steht, was bei „ja“ (true) passiert, rechts der Fall „nein“ (false)."))]),
      sec("Vergleichsoperatoren", [
        table(["**Operator**", "**Bedeutung**", "**Beispiel**"], [["`<`", "kleiner", "`gewicht < 2`"], ["`<=`", "kleiner oder gleich (höchstens, bis)", "`gewicht <= 2`"], ["`>`", "größer", "`gewicht > 31.5`"], ["`>=`", "größer oder gleich (mindestens, ab)", "`gewicht >= 10`"], ["`==`", "gleich", "`anzahl == 1`"], ["`!=`", "ungleich", "`wahl != 0`"]]),
        box("achtung", L("`=` speichert einen Wert. `==` vergleicht. In der Bedingung steht `==`.", "`=` ist eine Zuweisung, `==` ein Vergleich. Und `=<` oder `=>` gibt es in Java nicht: Es heißt `<=` und `>=`."))]),
      sec("Die Regel in der Klasse Sendung", [
        p(L("Die Klasse Sendung speichert Empfänger und Gewicht. Sie rechnet die Kosten selbst aus und zeigt sich an.", "Die Klasse `Sendung` speichert Empfänger und Gewicht, berechnet die Versandkosten selbst und zeigt sich mit `anzeigen()` an.")),
        code(E10_KLASSE, "Sendung.java"),
        code("Sendung s1 = new Sendung(\"Café Morgenrot\", 2.0);\ns1.anzeigen();", "in main", "Café Morgenrot: 2.0 kg, 4.5 Euro"),
        UML10]),
      sec("Grenzwerte testen", [
        p(L("Fehler passieren oft genau an der Grenze. Testen Sie darum direkt an der Grenze und knapp daneben.", "Fehler stecken oft genau an der Grenze: `<` statt `<=` fällt bei 1,5 kg nicht auf, aber bei 2,0 kg. Testen Sie deshalb den **Grenzwert** und je einen Wert knapp darunter und darüber.")),
        table(["**Testfall**", "**gewicht**", "**erwartet**"], [["unter der Grenze", "1.5", "4.5"], ["genau auf der Grenze", "2.0", "4.5"], ["knapp über der Grenze", "2.1", "7.5"]])])],
    aufgaben: [
      T("A1", 1, "basis", "Bedingungen auswerten", 4, { vh: [1], x: L("Die Sendung wiegt genau 2.0 kg. Welche Bedingungen sind wahr, welche falsch? Ziehen Sie jede Karte auf die richtige Seite.", "Eine Sendung wiegt genau 2.0 kg. Sortieren Sie: Welche Bedingungen sind wahr (true), welche falsch (false)?"), items: [
        gruppen("a", null, null, [["true", ["gewicht <= 2", "gewicht >= 2", "gewicht == 2"]], ["false", ["gewicht < 2", "gewicht > 2", "gewicht != 2"]]],
          { "gewicht <= 2": "2 ist kleiner oder gleich 2 – das stimmt.", "gewicht >= 2": "2 ist größer oder gleich 2 – das stimmt.", "gewicht == 2": "2 ist gleich 2 – das stimmt.", "gewicht < 2": "2 ist nicht echt kleiner als 2.", "gewicht > 2": "2 ist nicht echt größer als 2.", "gewicht != 2": "!= heißt ungleich. 2 ist aber gleich 2." })],
        tips: ["Setzen Sie für gewicht die Zahl 2 ein und lesen Sie die Bedingung laut: „2 kleiner oder gleich 2?“", "`<` und `>` sind „echt kleiner“ und „echt größer“. Bei genau 2 sind beide falsch. Wie ist es bei `<=`, `>=`, `==`, `!=`?", "Falsch sind `gewicht < 2` und `gewicht > 2`. Eine weitere Karte ist auch falsch: die mit „ungleich“."],
        solution: [ul(["true: `gewicht <= 2`, `gewicht >= 2`, `gewicht == 2`", "false: `gewicht < 2`, `gewicht > 2`, `gewicht != 2`"])] }),
      T("A2", 2, "basis", "Die Kostenregel zusammensetzen", 5, { vh: [3], x: L("Bauen Sie den Rumpf von `berechneKosten()`: bis 2 kg 4.5 Euro, sonst 7.5 Euro. Drei Bausteine passen nicht.", "Setzen Sie den Rumpf von `berechneKosten()` zusammen: bis 2 kg 4.5 Euro, sonst 7.5 Euro. Drei Bausteine sind Ablenker."), items: [
        puzzle("a", null, null, ["if (gewicht <= 2)", "{", "    return 4.5;", "}", "else", "{", "    return 7.5;", "}"],
          [{ x: "if (gewicht => 2)", why: "`=>` gibt es in Java nicht. „Kleiner oder gleich“ heißt `<=`." },
           { x: "else (gewicht > 2)", why: "`else` hat keine Bedingung. Es gilt einfach für alle anderen Fälle." },
           { x: "if gewicht <= 2", why: "Die Bedingung steht immer in runden Klammern: `if (gewicht <= 2)`." }],
          { label: "Methode berechneKosten()", head: "public double berechneKosten()\n{", foot: "}" })],
        tips: ["Erst kommt `if` mit der Bedingung, dann der Block für „ja“. Danach `else` und der Block für „nein“.", [p("Das Gerüst:"), code("if (___)\n{\n    return ___;\n}\nelse\n{\n    return ___;\n}")], [p("Fast fertig. Welche Bedingung gehört hinter if?"), code("if (___)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}")]],
        solution: [code(KOSTEN10.trim())] }),
      T("A3", 3, "basis", "Die Klasse Sendung schreiben", 10, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie im Code-Fenster die Klasse `Sendung` aus der Information. Klicken Sie auf **🔍 Code prüfen**. ByteBach testet mit 1.5, 2.0 und 2.1 kg.", "Schreiben Sie im Code-Fenster die Klasse `Sendung` aus der Information. **🔍 Code prüfen** testet `berechneKosten()` mit den drei Grenzwert-Testfällen."), items: [
        codeFb("Ihre Klasse Sendung:", "", [ck("public\\s+class\\s+Sendung\\b", "Klasse Sendung", "Klassenkopf: public class Sendung"), ck("public\\s+double\\s+berechneKosten\\s*\\(\\s*\\)", "Methode berechneKosten()", "public double berechneKosten()"), ck("if\\s*\\(\\s*gewicht\\s*<=\\s*2(\\.0)?\\s*\\)", "Bedingung gewicht <= 2", "if (gewicht <= 2)"), ck("\\belse\\b", "else-Zweig", "else { return 7.5; }")],
          [["if\\s*\\(\\s*gewicht\\s*<\\s*2(\\.0)?\\s*\\)", "Mit `<` kostet eine Sendung mit genau 2.0 kg schon 7.5 Euro. „Bis 2 kg“ heißt `<=`."], ["=<|=>", "`=<` und `=>` gibt es nicht. Schreiben Sie `<=` oder `>=`."], ["else\\s*\\(", "`else` hat keine Bedingung."], ["if\\s*\\([^)]*\\)\\s*;", "Nach `if (…)` steht kein Semikolon. Sonst gehört der Block nicht mehr zum if."]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "1.5 kg → 4.5", "code": "System.out.println(new Sendung(\"Test\", 1.5).berechneKosten());", "expect": "4.5"}, {"t": "2.0 kg → 4.5", "code": "System.out.println(new Sendung(\"Test\", 2.0).berechneKosten());", "expect": "4.5"}, {"t": "2.1 kg → 7.5", "code": "System.out.println(new Sendung(\"Test\", 2.1).berechneKosten());", "expect": "7.5"}] })],
        tips: ["Die Klasse steht in der Information. Achten Sie besonders auf die Bedingung und die geschweiften Klammern.", [p("Das Gerüst der Methode:"), code("public double berechneKosten()\n{\n    if (___)\n    {\n        return 4.5;\n    }\n    else\n    {\n        return ___;\n    }\n}")], [p("Alles steht bis auf die Bedingung. „Bis 2 kg“ – welcher Operator?"), code("if (gewicht ___ 2)")]],
        tip3s: [p("Methode und Zweige stehen wie in der Information. Prüfen Sie zum Schluss die Bedingung: „bis 2 kg“ schließt 2 kg mit ein.")],
        solution: [code(E10_KLASSE)] }),
      T("A4", 4, "standard", "Testfälle mit Grenzwerten", 6, { vh: [1], x: L("Füllen Sie die Tabelle aus. Was ergibt die Bedingung? Was kostet der Versand?", "Ergänzen Sie für jeden Testfall den Wert der Bedingung und die Versandkosten."), items: [
        { id: "a", type: "trace", head: ["gewicht", "gewicht <= 2", "Kosten in Euro"], rows: [["0.5", "true", "4.5"], ["2.0", "true", "4.5"], ["2.1", "false", "7.5"], ["12.0", "false", "7.5"]] }],
        tips: ["Setzen Sie jedes Gewicht in die Bedingung ein. true → 4.5, false → 7.5.", "0.5 und 2.0 erfüllen die Bedingung. Was ist mit 2.1 und 12.0?", "Die Bedingung ist true, true, false, false. Welche Kosten gehören dazu?"],
        solution: [table(["gewicht", "gewicht <= 2", "Kosten"], [["0.5", "true", "4.5"], ["2.0", "true", "4.5"], ["2.1", "false", "7.5"], ["12.0", "false", "7.5"]])] }),
      T("A5", 5, "standard", "Fehlersuche", 6, { vh: [4], x: L("Klicken Sie die Zeilen mit Fehlern an.", "Finden Sie die drei Fehler in dieser Methode."), items: [
        { id: "a", type: "bugs", lines: ["public double berechneKosten()", "{", "    if (gewicht < 2)", "    {", "        return 4.5;", "    }", "    else (gewicht > 2)", "    {", "        return \"7.5\";", "    }", "}"], errors: { "3": "Mit < kostet genau 2.0 kg schon 7.5 Euro. Richtig: gewicht <= 2", "7": "else hat keine Bedingung. Richtig: else", "9": "Die Methode liefert double, keinen Text. Richtig: return 7.5;" } },
        opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
        tips: ["Prüfen Sie: die Grenze, den else-Teil und den Rückgabewert.", "Ein Fehler steckt in der if-Bedingung, einer hinter else. Suchen Sie noch einen.", "Zwei Fehler haben Sie mit Tipp 2. Schauen Sie sich die Zeilen mit `return` an: Passt alles zum Rückgabetyp double?"],
        solution: [ul(["Zeile 3: `if (gewicht <= 2)`", "Zeile 7: `else` ohne Bedingung", "Zeile 9: `return 7.5;` ohne Anführungszeichen"])] }),
      T("A6", 6, "standard", "Das Testprogramm für Herrn Nowak", 12, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie `VersandTest`. Legen Sie drei Sendungen an: Zweirad Brenner 1.5 kg, Café Morgenrot 2.0 kg, Autohaus Ruhrblick GmbH 6.0 kg. Zeigen Sie alle drei an.", "Schreiben Sie die Klasse `VersandTest`. Sie erzeugt drei Sendungen (Zweirad Brenner 1.5 kg, Café Morgenrot 2.0 kg, Autohaus Ruhrblick GmbH 6.0 kg) und zeigt sie an. Prüfen Sie, ob der Grenzfall richtig berechnet wird."), items: [
        codeFb("Ihre Klasse VersandTest:", "", [ck("new\\s+Sendung\\s*\\([^)]*\\)[\\s\\S]*new\\s+Sendung\\s*\\([^)]*\\)[\\s\\S]*new\\s+Sendung", "drei Sendungen erzeugt", "Erzeugen Sie drei Sendungen mit new."), ck("new\\s+Sendung\\s*\\(\\s*\"Café Morgenrot\"\\s*,\\s*2(\\.0)?\\s*\\)", "Grenzfall 2.0 kg dabei", "Café Morgenrot mit 2.0 kg"), ck("\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;", "alle drei angezeigt", "s1.anzeigen(); s2.anzeigen(); s3.anzeigen();")],
          [["new\\s+Sendung\\s*\\(\\s*[\\d.]+\\s*,", "Erst kommt der Empfänger, dann das Gewicht: new Sendung(\"Café Morgenrot\", 2.0)."], ["(^|[;{}\\s])anzeigen\\s*\\(\\s*\\)\\s*;", "anzeigen() braucht ein Objekt: s1.anzeigen();"]],
          { out: "Zweirad Brenner: 1.5 kg, 4.5 Euro\nCafé Morgenrot: 2.0 kg, 4.5 Euro\nAutohaus Ruhrblick GmbH: 6.0 kg, 7.5 Euro" })],
        tips: ["Drei Objekte erzeugen, dann jedes anzeigen lassen.", [p("Das Gerüst:"), code("public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = ___;\n        Sendung s3 = ___;\n        s1.anzeigen();\n        ___\n    }\n}")], [p("Fast fertig:"), code("Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\nSendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\nSendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\ns1.anzeigen();\n___\n___")]],
        tip3s: [p("Die drei Sendungen sind angelegt wie s1. Jetzt ruft jede Sendung anzeigen() auf.")],
        solution: [code("public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}", "VersandTest.java", "Zweirad Brenner: 1.5 kg, 4.5 Euro\nCafé Morgenrot: 2.0 kg, 4.5 Euro\nAutohaus Ruhrblick GmbH: 6.0 kg, 7.5 Euro")] }),
      T("A7", 7, "experte", "Sperrgut erkennen", 6, { vh: [2, 3], pc: true, x: L("Über 31.5 kg ist eine Sendung Sperrgut. Schreiben Sie `istSperrgut()`. Sie gibt true oder false zurück.", "Sendungen über 31.5 kg sind Sperrgut und gehen per Spedition. Schreiben Sie die Methode `istSperrgut()`, die true oder false zurückgibt. Zeichnen Sie dazu ein Struktogramm auf Papier."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+boolean\\s+istSperrgut\\s*\\(\\s*\\)", "Methodenkopf mit boolean", "public boolean istSperrgut()"), ck("gewicht\\s*>\\s*31\\.5", "Grenze 31.5 mit >", "gewicht > 31.5")], [["gewicht\\s*>=\\s*31\\.5", "Genau 31.5 kg ist noch ein Paket. „Über 31.5 kg“ heißt `>`."]]),
        fld("b", "b", "Was liefert `istSperrgut()` bei genau 31.5 kg?", { accept: ["false"], fb: [["true", "31.5 > 31.5 ist falsch. Genau 31.5 kg ist noch kein Sperrgut."]] })],
        tips: ["Die Methode liefert einen Wahrheitswert. Ein Vergleich ist selbst schon true oder false.", [code("public boolean istSperrgut()\n{\n    return ___;\n}")], [p("Vergleichen Sie gewicht mit 31.5. „Über“ heißt …"), code("return gewicht ___ 31.5;")]],
        solution: [code("public boolean istSperrgut()\n{\n    return gewicht > 31.5;\n}"), p("b) false"), p("Auch richtig: mit if/else true bzw. false zurückgeben.")] }),
      T("A8", 8, "experte", "Zwei Bedingungen verbinden", 6, { vh: [1, 2], x: L("Ein Päckchen wiegt mehr als 0 kg und höchstens 2 kg. Welche Bedingung passt?", "Ein gültiges Päckchen wiegt mehr als 0 kg und höchstens 2 kg. Wählen Sie die passende Bedingung und begründen Sie."), items: [
        Object.assign(mc("a", "a", "Welche Bedingung beschreibt ein gültiges Päckchen?", ["gewicht > 0 && gewicht <= 2", "gewicht > 0 || gewicht <= 2", "0 < gewicht <= 2", "gewicht > 0 & <= 2"], 0), { why: [null, "Mit || (oder) reicht eine der beiden Bedingungen. Dann wäre auch −3 kg ein Päckchen, weil −3 <= 2 stimmt.", "So schreibt man es in Mathe. Java braucht zwei Vergleiche, verbunden mit &&.", "Nach && muss wieder ein vollständiger Vergleich stehen: gewicht <= 2."] }),
        opn("b", "b", "Wozu braucht Herr Nowak die Prüfung auf „mehr als 0 kg“?")],
        tips: ["&& heißt „und“: Beide Bedingungen müssen stimmen. || heißt „oder“: Eine reicht.", "Prüfen Sie jede Möglichkeit mit gewicht = −3. Welche Bedingung lässt −3 kg nicht durch?", "Richtig ist eine Bedingung mit && und zwei vollständigen Vergleichen. Für b): Was passiert, wenn jemand 0 oder −3 eintippt?"],
        solution: [p("a) `gewicht > 0 && gewicht <= 2`"), p("b) Ein Gewicht von 0 kg oder weniger ist ein Tippfehler. Ohne Prüfung würde das Programm dafür trotzdem 4.5 Euro berechnen.")] })],
    quiz: [
      mq("Was passiert bei `if (gewicht <= 2)` mit gewicht = 2.0?", ["Der if-Zweig läuft.", "Der else-Zweig läuft.", "Beide Zweige laufen.", "Keiner läuft."], 0, "2.0 <= 2 ist true."),
      mq("Welche Zeile ist korrekt?", ["else", "else (gewicht > 2)", "else if;", "else {gewicht > 2}"], 0, "else hat keine Bedingung."),
      mq("Welcher Operator bedeutet „mindestens“?", [">=", "=>", ">", "=="], 0, "mindestens = größer oder gleich."),
      mq("Mit welchen Werten testen Sie die Grenze 2 kg am besten?", ["1.5, 2.0 und 2.1", "1, 5 und 10", "nur 2.0", "0 und 100"], 0, "Unter, auf und über der Grenze.")],
    reflexion: { q: "Warum reicht es nicht, ein Programm nur mit „normalen“ Werten wie 1 kg oder 8 kg zu testen?", a: "Fehler wie < statt <= zeigen sich nur genau an der Grenze. Darum testet man den Grenzwert und knapp daneben." }
  }, LK("Die Lernenden programmieren eine Verzweigung mit if und else in der Klasse Sendung, formulieren Bedingungen mit Vergleichsoperatoren und testen Grenzwerte.",
    ablaufK(true, "Erste Lerneinheit der Reihe: Gesamthandlung gemeinsam lesen, Herrn Nowaks Preisliste und die falsch berechnete Sendung (genau 2,0 kg) zeigen.", "if und else, Struktogramm, Vergleichsoperatoren, Grenzwerte testen.", "Basis: Aufgaben 1–3 (Sortieren, Puzzle, Klasse schreiben). Standard: 4–6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (< statt <=), Kernsatz, Blitzcheck, Exit-Ticket."),
    "< statt <= an der Grenze. else mit Bedingung. Semikolon nach if (…). = statt == in der Bedingung. =< statt <=.", { vorbereitung: "Beamer. Programmiert wird im Code-Fenster von ByteBach (BlueJ-Anleitungen: BlueJ-Ecke). Die Klasse Sendung wächst von Lerneinheit zu Lerneinheit mit. Wer Aufgabe 3 nicht schafft, übernimmt die Klasse aus der Information." })];

  /* ===================== E11 else if und switch ===================== */
  sheets["12.1-E11"] = [{
    situation: "Die ganze Preisliste – und dazu Express und Abholung.",
    ziel: { e: "Am Ende der Lerneinheit können Sie mehr als zwei Fälle mit else if unterscheiden. Sie können mit switch auf eine Auswahl reagieren.", s: "Am Ende der Lerneinheit können Sie Mehrfachverzweigungen mit else if und switch-case programmieren und begründen, wann welche Form passt." },
    ichkann: ["Ich kann eine Preisstaffel mit else if programmieren.", "Ich kann eine [[switch-case|Mehrfachauswahl mit switch]] schreiben.", "Ich kann erklären, warum nach jedem case ein break steht."],
    begriffe: ["Verzweigung", "switch-case", "Struktogramm", "Testfall"],
    einstieg: [
      mc("a", "a", L("Was liefert `berechneKosten()` bei 2.0 kg, wenn die Regel `gewicht <= 2` lautet?", "Welche Kosten liefert die Regel aus der letzten Lerneinheit für genau 2.0 kg?"), ["4.5", "7.5", "0", "12.0"], 0),
      opn("b", "b", L("Die Preisliste hat vier Gewichtsstufen. Warum reicht if und else allein nicht?", "Die vollständige Preisliste hat vier Gewichtsstufen. Warum reicht eine einfache Verzweigung mit if und else nicht aus?"))],
    einstiegLsg: [ul(["a) 4.5", "b) if und else unterscheiden nur zwei Fälle. Für vier Stufen braucht man mehrere Bedingungen nacheinander."])],
    info: [
      sec("Mehrere Fälle mit else if", [
        p(L("Herr Nowaks Preisliste hat vier Stufen. Mit **else if** prüft Java eine Bedingung nach der anderen. Die erste wahre gewinnt.", "Herrn Nowaks Preisliste hat vier Gewichtsstufen. Mit `else if` prüft Java die Bedingungen der Reihe nach – die **erste** wahre Bedingung entscheidet, alle weiteren werden übersprungen.")),
        table(["**Gewicht**", "**Kosten**"], [["bis 2 kg", "4,50 €"], ["bis 10 kg", "7,50 €"], ["bis 31,5 kg", "12,00 €"], ["darüber (Spedition)", "45,00 €"]]),
        code(STAFFEL.replace(/^ {8}/gm, ""), "Rumpf von berechneKosten() – Teil 1"),
        NSD11,
        box("merke", L("Die Reihenfolge zählt. Prüft man zuerst `<= 31.5`, kostet auch 1 kg schon 12 Euro.", "Die Reihenfolge der Bedingungen ist entscheidend: Stünde `gewicht <= 31.5` oben, wäre diese Bedingung auch für 1 kg wahr – und jedes Päckchen kostete 12 Euro."))]),
      sec("Mehrfachauswahl mit switch-case", [
        p(L("Neu ist die Versandart: S = Standard, E = Express, A = Abholung. Express kostet 7,50 Euro mehr. Abholung kostet nichts. Für so eine Auswahl gibt es **switch**.", "Zusätzlich gibt es drei Versandarten: S (Standard), E (Express, 7,50 Euro Zuschlag) und A (Abholung, kostenlos). Wird ein Wert mit mehreren festen Möglichkeiten verglichen, ist `switch` übersichtlicher als viele `else if`.")),
        code(SWITCH.replace(/^ {8}/gm, ""), "Rumpf von berechneKosten() – Teil 2"),
        NSDSW,
        ul([L("Hinter `case` steht ein möglicher Wert.", "Hinter `case` steht ein möglicher Wert, gefolgt von einem Doppelpunkt."),
          L("`break` beendet den switch. Ohne break läuft Java in den nächsten case weiter.", "`break` beendet den switch. Fehlt es, läuft Java in den nächsten case weiter („Durchfallen“)."),
          L("`default` gilt für alle anderen Werte.", "`default` fängt alle übrigen Werte ab – hier Standardversand ohne Zuschlag.")]),
        box("achtung", L("Texte stehen in doppelten Anführungszeichen: `case \"E\":`", "Die Versandart ist ein String, darum `case \"E\":` mit doppelten Anführungszeichen. Texte vergleicht man außerhalb von switch mit `equals`: `art.equals(\"E\")`, nicht mit `==`."))]),
      sec("Die erweiterte Klasse Sendung", [code(E11_KLASSE, "Sendung.java"), code("Sendung s = new Sendung(\"Zweirad Brenner\", 8.0, \"E\");\ns.anzeigen();", "in main", "Zweirad Brenner: 8.0 kg, 15.0 Euro"), UML11])],
    aufgaben: [
      T("A1", 1, "basis", "Welcher Zweig läuft?", 4, { vh: [1], x: L("Welche Kosten berechnet die Preisstaffel? Ziehen Sie den Preis zum Gewicht.", "Ordnen Sie jedem Gewicht die Kosten zu, die die Preisstaffel (Standardversand) berechnet."), items: [
        zuordnen("a", null, null, [["0.8 kg", "4.5 Euro"], ["7.0 kg", "7.5 Euro"], ["31.5 kg", "12.0 Euro", "31.5 kg ist genau die Grenze: gewicht <= 31.5 ist noch wahr."], ["40.0 kg", "45.0 Euro", "40 kg ist über allen Grenzen. Dann läuft der else-Zweig."]],
          [{ x: "0.0 Euro", why: "0 Euro kostet nur die Abholung (Versandart A). Hier geht es um Standardversand." }])],
        tips: ["Gehen Sie die Bedingungen von oben nach unten durch. Die erste wahre entscheidet.", "0.8 kg → 4.5 Euro. 7.0 kg: Ist 7.0 <= 2? Nein. Ist 7.0 <= 10? …", "Drei sind klar. Bei 31.5 kg: Ist `31.5 <= 31.5` wahr?"],
        solution: [ul(["0.8 kg → 4.5 Euro", "7.0 kg → 7.5 Euro", "31.5 kg → 12.0 Euro", "40.0 kg → 45.0 Euro"])] }),
      T("A2", 2, "basis", "Lücken in der Preisstaffel", 5, { vh: [3], x: L("Füllen Sie die Lücken mit den Bausteinen. Nicht alle passen.", "Vervollständigen Sie die Preisstaffel. Einige Bausteine sind Ablenker."), items: [
        dgaps("a", null, null, "double kosten;\nif (gewicht ⟦⟧ 2)\n{\n    kosten = 4.5;\n}\n⟦⟧ (gewicht <= 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= ⟦⟧)\n{\n    kosten = 12.0;\n}\n⟦⟧\n{\n    kosten = 45.0;\n}", ["<=", "else if", "31.5", "else"],
          [{ x: "=<", why: "`=<` gibt es nicht. Es heißt `<=`." }, { x: "if", why: "Ein neues `if` ohne `else` würde immer zusätzlich geprüft. Für die Staffel braucht man `else if`." }, { x: "elseif", why: "In Java schreibt man `else if` getrennt." }, { x: "else (gewicht > 31.5)", why: "`else` hat keine Bedingung." }])],
        tips: ["Oben steht der Vergleich „bis 2“. Die mittleren Stufen beginnen mit `else if`, die letzte mit `else`.", [p("Zwei Lücken sind schon gefüllt:"), code("if (gewicht <= 2)\n…\n___ (gewicht <= 10)\n…\nelse if (gewicht <= 31.5)\n…\n___")], [p("Nur noch die letzte Lücke ist offen. Sie gilt für alles über 31.5 kg und hat keine Bedingung.")]],
        solution: [code(STAFFEL.replace(/^ {8}/gm, ""))] }),
      T("A3", 3, "basis", "Die Preisstaffel programmieren", 8, { vh: [3], pc: true, produkt: true, x: L("Bauen Sie die Preisstaffel in `berechneKosten()` ein. **🔍 Code prüfen** testet mit 2, 10, 31.5 und 40 kg.", "Ersetzen Sie in der Klasse Sendung die einfache Regel durch die Preisstaffel mit else if. **🔍 Code prüfen** testet die Grenzwerte 2, 10, 31.5 und einen Wert darüber."), items: [
        codeFb("Ihre Methode berechneKosten():", "", [ck("if\\s*\\(\\s*gewicht\\s*<=\\s*2(\\.0)?\\s*\\)", "erste Stufe bis 2 kg", "if (gewicht <= 2)"), ck("else\\s+if\\s*\\(\\s*gewicht\\s*<=\\s*10(\\.0)?\\s*\\)", "zweite Stufe bis 10 kg", "else if (gewicht <= 10)"), ck("else\\s+if\\s*\\(\\s*gewicht\\s*<=\\s*31\\.5\\s*\\)", "dritte Stufe bis 31.5 kg", "else if (gewicht <= 31.5)"), ck("45(\\.0)?", "Spedition 45.0", "else { kosten = 45.0; }"), ck("return\\s+kosten\\s*;", "kosten wird zurückgegeben", "return kosten;")],
          [["elseif", "Schreiben Sie `else if` getrennt."], ["if\\s*\\(\\s*gewicht\\s*<=\\s*31\\.5[\\s\\S]*if\\s*\\(\\s*gewicht\\s*<=\\s*2", "Die Reihenfolge stimmt nicht: Prüfen Sie zuerst die kleinste Grenze (2 kg)."], ["else\\s*\\(", "`else` hat keine Bedingung."]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "2 kg → 4.5", "code": "System.out.println(new Sendung(\"Test\", 2).berechneKosten());", "expect": "4.5"}, {"t": "10 kg → 7.5", "code": "System.out.println(new Sendung(\"Test\", 10).berechneKosten());", "expect": "7.5"}, {"t": "31.5 kg → 12.0", "code": "System.out.println(new Sendung(\"Test\", 31.5).berechneKosten());", "expect": "12.0"}, {"t": "40 kg → 45.0", "code": "System.out.println(new Sendung(\"Test\", 40).berechneKosten());", "expect": "45.0"}] })],
        tips: ["Statt sofort `return` speichern Sie den Preis in der Variablen `kosten` und geben ihn am Ende zurück.", [p("Das Gerüst:"), code("double kosten;\nif (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (___)\n{\n    kosten = 7.5;\n}\nelse if (___)\n{\n    kosten = 12.0;\n}\nelse\n{\n    kosten = ___;\n}\nreturn kosten;")], [p("Fast fertig. Es fehlen nur die Bedingungen der beiden mittleren Stufen:"), code("else if (gewicht <= ___)\n…\nelse if (gewicht <= ___)")]],
        tip3s: [p("Das Gerüst mit `kosten` und `return kosten;` steht. Ergänzen Sie die Bedingungen der Stufen in aufsteigender Reihenfolge der Grenzen.")],
        solution: [code("public double berechneKosten()\n{\n" + STAFFEL.replace(/^ {4}/gm, "") + "    return kosten;\n}")] }),
      T("A4", 4, "standard", "Testfälle mit Versandart", 6, { vh: [1], x: L("Was kostet der Versand? Rechnen Sie mit Staffel und Versandart.", "Bestimmen Sie die Kosten für jeden Testfall: erst die Staffel, dann der switch."), items: [
        { id: "a", type: "trace", head: ["gewicht", "art", "nach der Staffel", "nach dem switch"], rows: [["1.5", "=\"S\"", "4.5", "4.5"], ["8.0", "=\"E\"", "7.5", "15.0"], ["20.0", "=\"A\"", "12.0", "0"], ["35.0", "=\"E\"", "45.0", "52.5"]] }],
        tips: ["Erst die Staffel: Welche Stufe passt zum Gewicht? Dann der switch: E +7.5, A → 0, sonst unverändert.", "Zeile 1: 4.5 und 4.5. Zeile 2: Staffel 7.5, Express +7.5 → …", "Staffel: 4.5, 7.5, 12.0, 45.0. Nach dem switch: 4.5, 15.0, 0, … – was ergibt 45.0 + 7.5?"],
        solution: [table(["gewicht", "art", "Staffel", "switch"], [["1.5", "S", "4.5", "4.5"], ["8.0", "E", "7.5", "15.0"], ["20.0", "A", "12.0", "0.0"], ["35.0", "E", "45.0", "52.5"]])] }),
      T("A5", 5, "standard", "Fehlersuche im switch", 7, { vh: [4], x: L("Klicken Sie die Zeilen mit Fehlern an.", "Finden Sie die drei Fehler im switch."), items: [
        { id: "a", type: "bugs", lines: ["switch (art)", "{", "    case 'E':", "        kosten = kosten + 7.5;", "    case \"A\":", "        kosten = 0;", "        break;", "    default", "        break;", "}"], errors: { "3": "art ist ein String: case \"E\": mit doppelten Anführungszeichen.", "4|5": "Nach dem Express-Zuschlag fehlt break; – sonst läuft Java in case \"A\" weiter und die Kosten werden 0.", "8": "Nach default fehlt der Doppelpunkt: default:" } },
        opn("b", null, "Was kostet eine Express-Sendung mit 8 kg in diesem fehlerhaften Code (wenn er übersetzt würde)?", { core: false })],
        tips: ["Prüfen Sie: Anführungszeichen, break und Doppelpunkte.", "Ein Fehler steckt in Zeile 3, einer in Zeile 8. Was fehlt zwischen dem Express-Zuschlag und case \"A\"?", "Zwei Fehler haben Sie. Lesen Sie den Express-Fall von oben nach unten: Wo endet er?"],
        solution: [ul(["Zeile 3: `case \"E\":`", "Nach Zeile 4: `break;` fehlt", "Zeile 8: `default:`"]), p("b) 0 Euro: Ohne break läuft Java in case \"A\" weiter und setzt die Kosten auf 0.")] }),
      T("A6", 6, "standard", "Die Versandart mit switch", 12, { vh: [3], pc: true, produkt: true, x: L("Ergänzen Sie in Sendung das Attribut `art` und den switch. Testen Sie: Zweirad Brenner 8 kg Express, Bäckerei Schmitz 40 kg Abholung.", "Erweitern Sie die Klasse Sendung um das Attribut `art` (Konstruktor mit drei Parametern) und den switch für die Versandart. Testen Sie in VersandTest: Zweirad Brenner, 8 kg, Express, und Bäckerei Schmitz, 40 kg, Abholung."), items: [
        codeFb("Ihre Klasse Sendung (Ausschnitt) und VersandTest:", "", [ck("private\\s+String\\s+art\\s*;", "Attribut art", "private String art;"), ck("public\\s+Sendung\\s*\\(\\s*String\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)", "Konstruktor mit drei Parametern", "public Sendung(String empfaenger, double gewicht, String art)"), ck("switch\\s*\\(\\s*art\\s*\\)", "switch über art", "switch (art)"), ck("case\\s+\"E\"\\s*:[\\s\\S]*?break\\s*;", "Express mit break", "case \"E\": kosten = kosten + 7.5; break;"), ck("case\\s+\"A\"\\s*:", "Abholung", "case \"A\": kosten = 0; break;"), ck("new\\s+Sendung\\s*\\(\\s*\"Zweirad Brenner\"\\s*,\\s*8(\\.0)?\\s*,\\s*\"E\"\\s*\\)", "Testfall Express", "new Sendung(\"Zweirad Brenner\", 8.0, \"E\")")],
          [["case\\s+'", "art ist ein String: doppelte Anführungszeichen, also case \"E\":"], ["art\\s*==\\s*\"", "Texte vergleicht man mit equals: art.equals(\"E\")."], ["default\\s*\\n", "Nach default fehlt der Doppelpunkt."]],
          { out: "Zweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro" })],
        tips: ["Drei Schritte: Attribut ergänzen, Konstruktor erweitern, switch vor `return kosten;` einfügen. Dann testen.", [p("Das Gerüst für den switch:"), code("switch (art)\n{\n    case \"E\":\n        kosten = ___;\n        break;\n    case ___:\n        kosten = 0;\n        break;\n    default:\n        break;\n}")], [p("Der switch fast fertig – nur der Express-Zuschlag fehlt:"), code("case \"E\":\n    kosten = ___;\n    break;")]],
        tip3s: [p("Attribut, Konstruktor und switch-Gerüst stehen. Ergänzen Sie im Express-Fall die Rechnung mit dem Zuschlag von 7.5 Euro.")],
        solution: [code(E11_KLASSE, "Sendung.java"), code("Sendung s1 = new Sendung(\"Zweirad Brenner\", 8.0, \"E\");\nSendung s2 = new Sendung(\"Bäckerei Schmitz\", 40.0, \"A\");\ns1.anzeigen();\ns2.anzeigen();", "in VersandTest", "Zweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro")] }),
      T("A7", 7, "experte", "Kein Express für Sperrgut", 6, { vh: [2, 3], pc: true, x: L("Express gibt es nur bis 31.5 kg. Schreiben Sie `pruefeVersandart()`. Sie gibt eine Meldung aus, wenn Express und über 31.5 kg.", "Express ist nur bis 31.5 kg möglich. Schreiben Sie die Methode `pruefeVersandart()`: Ist die Versandart Express und die Sendung schwerer als 31.5 kg, gibt sie „Express nicht möglich: Sperrgut.“ aus."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+void\\s+pruefeVersandart\\s*\\(\\s*\\)", "Methodenkopf", "public void pruefeVersandart()"), ck("art\\.equals\\s*\\(\\s*\"E\"\\s*\\)", "Text mit equals verglichen", "art.equals(\"E\")"), ck("&&", "beide Bedingungen mit &&", "Verbinden Sie beide Bedingungen mit &&."), ck("gewicht\\s*>\\s*31\\.5", "Grenze 31.5", "gewicht > 31.5")], [["art\\s*==\\s*\"E\"", "Mit == vergleicht Java nicht den Text. Nutzen Sie art.equals(\"E\")."], ["\\|\\|", "Mit || reicht eine Bedingung. Dann bekäme auch jedes Express-Päckchen die Meldung."]])],
        tips: ["Zwei Bedingungen müssen beide gelten: Express und schwerer als 31.5 kg.", [code("public void pruefeVersandart()\n{\n    if (___ && ___)\n    {\n        System.out.println(\"Express nicht möglich: Sperrgut.\");\n    }\n}")], [p("Die zweite Bedingung ist `gewicht > 31.5`. Wie vergleichen Sie den Text art mit \"E\"?"), code("if (___ && gewicht > 31.5)")]],
        solution: [code("public void pruefeVersandart()\n{\n    if (art.equals(\"E\") && gewicht > 31.5)\n    {\n        System.out.println(\"Express nicht möglich: Sperrgut.\");\n    }\n}")] }),
      T("A8", 8, "experte", "switch oder else if?", 6, { vh: [5], x: L("Wann nimmt man switch, wann else if? Ordnen Sie zu und begründen Sie.", "Ordnen Sie die Fälle zu und begründen Sie, wann switch und wann else if passt."), items: [
        gruppen("a", null, null, [["else if", ["Gewicht in Stufen (bis 2, bis 10 …)", "Bestellwert ab 500 Euro versandkostenfrei"]], ["switch", ["Versandart S, E oder A", "Menüauswahl 1, 2 oder 0"]]],
          { "Gewicht in Stufen (bis 2, bis 10 …)": "Bereiche wie „bis 10 kg“ kann switch nicht prüfen, nur feste Werte.", "Bestellwert ab 500 Euro versandkostenfrei": "„ab 500“ ist ein Bereich. Dafür braucht man einen Vergleich mit >=.", "Versandart S, E oder A": "Drei feste Werte – genau dafür ist switch gemacht.", "Menüauswahl 1, 2 oder 0": "Feste Zahlen als Auswahl – passt zu switch." }),
        opn("b", "b", "Formulieren Sie eine Regel: Wann nehmen Sie switch, wann else if?")],
        tips: ["switch vergleicht einen Wert mit festen Möglichkeiten. else if kann beliebige Bedingungen prüfen, auch Bereiche.", "Bei „bis 10 kg“ und „ab 500 Euro“ geht es um Bereiche. Wie ist es bei S, E, A und 1, 2, 0?", "Bereiche → else if. Feste Werte → switch. Formulieren Sie das als Satz mit „wenn …, dann …“."],
        solution: [ul(["else if: Gewichtsstufen, Bestellwert ab 500 Euro", "switch: Versandart, Menüauswahl"]), p("b) Wenn ein Wert mit wenigen festen Möglichkeiten verglichen wird, ist switch übersichtlicher. Bei Bereichen oder zusammengesetzten Bedingungen braucht man else if.")] })],
    quiz: [
      mq("Welche Kosten liefert die Staffel für 10.0 kg (Standard)?", ["7.5", "4.5", "12.0", "45.0"], 0, "10.0 <= 10 ist wahr."),
      mq("Was passiert, wenn nach einem case das break fehlt?", ["Java läuft in den nächsten case weiter.", "Das Programm stürzt ab.", "Der switch wird übersprungen.", "Nichts, break ist freiwillig."], 0, "Ohne break „fällt“ Java durch."),
      mq("Wie vergleicht man den Text art mit \"E\" in einem if?", ["art.equals(\"E\")", "art == \"E\"", "art = \"E\"", "art.equals('E')"], 0, "Texte vergleicht man mit equals."),
      mq("Warum steht `gewicht <= 2` vor `gewicht <= 10`?", ["Die erste wahre Bedingung entscheidet.", "Java sortiert die Bedingungen selbst.", "Das ist egal.", "Wegen der Lesbarkeit."], 0, "Sonst wäre schon <= 10 für 1 kg wahr.")],
    reflexion: { q: "Erklären Sie an Herrn Nowaks Preisliste, warum die Reihenfolge der else-if-Bedingungen wichtig ist.", a: "Java nimmt die erste wahre Bedingung. Stünde „bis 31,5 kg“ oben, würde auch ein Päckchen mit 1 kg 12 Euro kosten." }
  }, LK("Die Lernenden programmieren eine Preisstaffel mit else if und die Versandart mit switch-case und begründen, wann welche Form passt.",
    ablaufK(false, "Herrn Nowaks vollständige Preisliste: vier Stufen und drei Versandarten – reicht if/else?", "else if (Reihenfolge!), switch-case mit break und default, Texte mit equals vergleichen.", "Basis: Aufgaben 1–3. Standard: 4–6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (break vergessen), Kernsatz, Blitzcheck, Exit-Ticket."),
    "Reihenfolge der Bedingungen vertauscht. elseif zusammengeschrieben. break vergessen (Express wird zu Abholung). case 'E' statt case \"E\". Texte mit == verglichen.")];

  /* ===================== E12 while und do-while ===================== */
  sheets["12.1-E12"] = [{
    situation: "Herr Nowak will viele Sendungen hintereinander berechnen.",
    ziel: { e: "Am Ende der Lerneinheit können Sie mit do-while ein Menü wiederholen. Sie können mit while eine falsche Eingabe neu abfragen.", s: "Am Ende der Lerneinheit können Sie Wiederholungen mit while und do-while programmieren und begründen, welche Schleife zu welcher Aufgabe passt." },
    ichkann: ["Ich kann ein Menü mit [[do-while]] wiederholen.", "Ich kann eine Eingabe mit while so lange abfragen, bis sie gültig ist.", "Ich kann erklären, wann eine Schleife endet."],
    begriffe: ["do-while", "Verzweigung", "Struktogramm", "Variable"],
    einstieg: [
      mc("a", "a", L("Was kostet eine Express-Sendung mit 8 kg?", "Welche Kosten berechnet die Klasse Sendung für 8 kg Express?"), ["15.0 Euro", "7.5 Euro", "12.0 Euro", "0 Euro"], 0),
      opn("b", "b", L("Herr Nowak muss das Programm für jede Sendung neu starten. Und bei 0 kg rechnet es trotzdem. Was soll das Programm besser machen?", "Herr Nowak startet das Programm für jede Sendung neu, und bei einer Eingabe von 0 kg rechnet es einfach weiter. Was sollte das Programm stattdessen tun?"))],
    einstiegLsg: [ul(["a) 15.0 Euro (7.5 + 7.5 Express)", "b) Das Menü sollte wiederkommen, bis er „Ende“ wählt, und bei 0 kg noch einmal fragen."])],
    info: [
      sec("Das Menü mit do-while", [
        p(L("Ein Menü soll **mindestens einmal** erscheinen. Dann wiederholt es sich, bis man 0 tippt. Dafür gibt es **do-while**.", "Ein Menü soll **mindestens einmal** erscheinen und sich dann so lange wiederholen, bis Herr Nowak „0 = Ende“ wählt. Dafür gibt es die fußgesteuerte Schleife `do-while`: Die Bedingung wird erst **nach** dem Durchlauf geprüft.")),
        code("int wahl;\ndo\n{\n    System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n    wahl = sc.nextInt();\n    // …\n}\nwhile (wahl != 0);", "Menü"),
        NSDDO,
        box("achtung", L("Nach `while (wahl != 0)` steht bei do-while ein Semikolon.", "Bei `do-while` steht nach der Bedingung ein Semikolon: `while (wahl != 0);`"))]),
      sec("Eingaben prüfen mit while", [
        p(L("Tippt Herr Nowak 0 oder −3 kg, soll das Programm noch einmal fragen. So lange, bis die Eingabe stimmt. Dafür gibt es **while**.", "Tippt Herr Nowak 0 oder ein negatives Gewicht ein, soll das Programm erneut fragen – so lange, bis die Eingabe gültig ist. Dafür gibt es die kopfgesteuerte Schleife `while`: Die Bedingung wird **vor** jedem Durchlauf geprüft. Ist die erste Eingabe gleich richtig, läuft die Schleife gar nicht.")),
        code("double gewicht = sc.nextDouble();\nwhile (gewicht <= 0)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}"),
        NSDWH,
        table(["", "**while**", "**do-while**"], [["Prüfung", "vor dem Durchlauf (Kopf)", "nach dem Durchlauf (Fuß)"], ["läuft …", "eventuell gar nicht", "mindestens einmal"], ["typisch für", "Eingabe prüfen", "Menü"]]),
        box("merke", L("In der Schleife muss sich etwas ändern. Sonst läuft sie endlos.", "Im Schleifenrumpf muss sich die Bedingung ändern können (hier: neue Eingabe). Sonst entsteht eine **Endlosschleife**.")),
        box("tipp", L("Kommazahlen tippen Sie im Terminal mit Komma ein: 2,5. Ganze Zahlen gehen immer.", "Kommazahlen tippen Sie im Terminal mit Komma ein (2,5), wie auf deutschen Rechnern üblich. Ganze Zahlen wie 3 funktionieren immer."))]),
      sec("Das Menüprogramm", [
        p(L("Das ganze Programm: Es liest Empfänger und Gewicht ein und benutzt die Klasse Sendung.", "Das vollständige Programm liest Empfänger und Gewicht ein, prüft das Gewicht und nutzt die Klasse Sendung aus den letzten Lerneinheiten.")),
        code(MENUE, "VersandMenue.java"),
        out(LAUF)])],
    aufgaben: [
      T("A1", 1, "basis", "while oder do-while?", 4, { vh: [1], x: L("Ziehen Sie jede Eigenschaft zur passenden Schleife.", "Ordnen Sie die Eigenschaften der passenden Schleife zu."), items: [
        gruppen("a", null, null, [["while (prüft vorher)", ["läuft eventuell gar nicht", "typisch: Eingabe prüfen", "Bedingung steht im Kopf"]], ["do-while (prüft nachher)", ["läuft mindestens einmal", "typisch: Menü", "Bedingung steht im Fuß, danach ein Semikolon"]]],
          { "läuft eventuell gar nicht": "Ist die Bedingung gleich am Anfang falsch, überspringt Java den Rumpf von while.", "läuft mindestens einmal": "do-while prüft erst am Ende. Darum läuft der Rumpf immer mindestens einmal.", "typisch: Menü": "Ein Menü soll immer mindestens einmal erscheinen.", "typisch: Eingabe prüfen": "Ist die erste Eingabe richtig, muss nicht nachgefragt werden.", "Bedingung steht im Kopf": "Bei while steht die Bedingung oben, vor dem Rumpf.", "Bedingung steht im Fuß, danach ein Semikolon": "Bei do-while steht while (…); unten." })],
        tips: ["Stellen Sie sich vor, die Bedingung ist schon beim ersten Mal falsch. Welche Schleife läuft trotzdem einmal?", "do-while läuft mindestens einmal, darum passt es zum Menü. Was gilt dann für while?", "Vier Karten sind klar. Wo steht bei welcher Schleife die Bedingung – oben oder unten?"],
        solution: [ul(["while: läuft eventuell gar nicht, Eingabe prüfen, Bedingung im Kopf", "do-while: mindestens einmal, Menü, Bedingung im Fuß mit Semikolon"])] }),
      T("A2", 2, "basis", "Die Eingabeprüfung zusammensetzen", 5, { vh: [3], x: L("Bauen Sie die Prüfung: Das Programm fragt so lange, bis das Gewicht über 0 ist. Drei Bausteine passen nicht.", "Setzen Sie die Eingabeprüfung zusammen: Das Programm fragt so lange nach, bis das Gewicht größer als 0 ist. Drei Bausteine sind Ablenker."), items: [
        puzzle("a", null, null, ["double gewicht = sc.nextDouble();", "while (gewicht <= 0)", "{", "    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");", "    gewicht = sc.nextDouble();", "}"],
          [{ x: "while (gewicht > 0)", why: "Die Schleife soll laufen, solange die Eingabe ungültig ist – also bei gewicht <= 0." },
           { x: "if (gewicht <= 0)", why: "if fragt nur einmal nach. Wer zweimal falsch tippt, kommt trotzdem durch." },
           { x: "while (gewicht <= 0);", why: "Mit Semikolon nach while gehört der Rumpf nicht mehr zur Schleife: Endlosschleife." }],
          { label: "Ausschnitt aus main" })],
        tips: ["Erst einlesen, dann prüfen: Solange die Eingabe ungültig ist, Hinweis ausgeben und neu einlesen.", [p("Das Gerüst:"), code("double gewicht = sc.nextDouble();\nwhile (___)\n{\n    System.out.println(___);\n    ___\n}")], [p("Fast fertig. Welche Bedingung beschreibt eine ungültige Eingabe?"), code("double gewicht = sc.nextDouble();\nwhile (___)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}")]],
        solution: [code("double gewicht = sc.nextDouble();\nwhile (gewicht <= 0)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}")] }),
      T("A3", 3, "basis", "Das Menü programmieren", 10, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie `VersandMenue` aus der Information. Starten Sie es mit **▶ Ausführen** und probieren Sie: 1, Thelen, 0, 3, dann 0.", "Schreiben Sie die Klasse `VersandMenue` aus der Information. Starten Sie main mit **▶ Ausführen** und spielen Sie den Testlauf durch: 1, Thelen, 0 (wird abgelehnt), 3, dann 0 für Ende."), items: [
        codeFb("Ihre Klasse VersandMenue:", "", [ck("import\\s+java\\.util\\.Scanner\\s*;", "Scanner importiert", "import java.util.Scanner;"), ck("\\bdo\\s*\\{", "do-Schleife", "do { … }"), ck("while\\s*\\(\\s*wahl\\s*!=\\s*0\\s*\\)\\s*;", "Fußbedingung mit Semikolon", "while (wahl != 0);"), ck("while\\s*\\(\\s*gewicht\\s*<=\\s*0\\s*\\)\\s*\\{", "Eingabeprüfung mit while", "while (gewicht <= 0) { … }"), ck("new\\s+Sendung\\s*\\(", "Sendung wird erzeugt", "Sendung s = new Sendung(empfaenger, gewicht, \"S\");")],
          [["while\\s*\\(\\s*wahl\\s*!=\\s*0\\s*\\)\\s*\\n", "Nach while (wahl != 0) fehlt bei do-while das Semikolon."], ["while\\s*\\(\\s*gewicht\\s*<=\\s*0\\s*\\)\\s*;", "Kein Semikolon nach while (gewicht <= 0) – sonst Endlosschleife."], ["if\\s*\\(\\s*gewicht\\s*<=\\s*0\\s*\\)", "if fragt nur einmal nach. Für eine echte Prüfung brauchen Sie while."]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach spielt den Testlauf mit Ihrem Programm durch:" }, { tests: [{"t": "Testlauf 1, Thelen, 0, 3, 0: 0 kg wird abgelehnt und neu abgefragt.", "main": "VersandMenue", "input": ["1", "Thelen", "0", "3", "0"], "re": "[Üü]ber 0|größer|mehr als 0"}, {"t": "3 kg ergibt 7.5 Euro.", "main": "VersandMenue", "input": ["1", "Thelen", "3", "0"], "re": "7[.,]5"}, {"t": "0 im Menü beendet das Programm.", "main": "VersandMenue", "input": ["0"], "re": "\\S"}] })],
        tips: ["Das Programm steht in der Information. Achten Sie auf import, die zwei Schleifen und das Semikolon nach do-while.", [p("Das Gerüst von main:"), code("Scanner sc = new Scanner(System.in);\nint wahl;\ndo\n{\n    System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n    wahl = sc.nextInt();\n    if (wahl == 1)\n    {\n        // Empfänger und Gewicht einlesen, Gewicht prüfen\n        // Sendung erzeugen und anzeigen\n    }\n}\nwhile (___);")], [p("Menü und Einlesen stehen. Es fehlt die Eingabeprüfung:"), code("double gewicht = sc.nextDouble();\nwhile (___)\n{\n    …\n}")]],
        tip3s: [p("Menü, Einlesen und Ausgabe stehen. Ergänzen Sie die Bedingung der do-while-Schleife: Wann soll das Menü wiederkommen?")],
        solution: [code(MENUE)] }),
      T("A4", 4, "standard", "Die Eingabeprüfung verfolgen", 6, { vh: [1], x: L("Herr Nowak tippt nacheinander −2, 0 und 3. Füllen Sie die Tabelle aus.", "Herr Nowak gibt nacheinander −2, 0 und 3 ein. Verfolgen Sie die while-Schleife."), items: [
        { id: "a", type: "trace", head: ["Eingabe", "gewicht <= 0", "Schleife läuft weiter? (ja/nein)"], rows: [["-2", "true", "ja"], ["0", "true", "ja"], ["3", "false", "nein"]] },
        fld("b", "b", "Wie oft erscheint „Bitte ein Gewicht über 0 eingeben:“?", { accept: ["2", "zwei", "2-mal", "2 mal"], fb: [["^\\s*3", "Nach der Eingabe 3 ist die Bedingung falsch. Der Hinweis erscheint nur nach −2 und 0."]] })],
        tips: ["Setzen Sie jede Eingabe in `gewicht <= 0` ein. Ist sie true, läuft die Schleife noch einmal.", "−2 → true → ja. 0 → true → ja. Und 3?", "Die Tabelle ist klar. Für b): Der Hinweis erscheint bei jedem Durchlauf des Rumpfs – wie oft lief er?"],
        solution: [table(["Eingabe", "gewicht <= 0", "weiter?"], [["−2", "true", "ja"], ["0", "true", "ja"], ["3", "false", "nein"]]), p("b) zweimal")] }),
      T("A5", 5, "standard", "Fehlersuche: das Menü hängt", 6, { vh: [4], x: L("Das Menü hört nicht mehr auf. Klicken Sie die Zeilen mit Fehlern an.", "Das Menü reagiert nicht richtig. Finden Sie die drei Fehler."), items: [
        { id: "a", type: "bugs", lines: ["int wahl = sc.nextInt();", "do", "{", "    System.out.println(\"1 = Sendung berechnen, 0 = Ende\");", "    // … Sendung berechnen …", "}", "while (wahl != 0)", "double gewicht = sc.nextDouble();", "while (gewicht <= 0);", "{", "    gewicht = sc.nextDouble();", "}"], errors: { "1|5": "wahl wird nur einmal vor der Schleife eingelesen. In der Schleife fehlt wahl = sc.nextInt(); – sonst ändert sich wahl nie.", "7": "Nach while (wahl != 0) fehlt bei do-while das Semikolon.", "9": "Kein Semikolon nach while (gewicht <= 0) – sonst läuft eine leere Schleife endlos." } },
        opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
        tips: ["Eine Schleife endet nur, wenn sich in ihr die Bedingung ändern kann. Und achten Sie auf Semikolons.", "Ein Fehler steckt in Zeile 7, einer in Zeile 9. Wo wird wahl eingelesen?", "Zwei Fehler haben Sie mit Tipp 2. Wird wahl innerhalb der do-Schleife neu eingelesen?"],
        solution: [ul(["Zeile 1/5: `wahl = sc.nextInt();` gehört in die Schleife", "Zeile 7: `while (wahl != 0);`", "Zeile 9: `while (gewicht <= 0)` ohne Semikolon"])] }),
      T("A6", 6, "standard", "Tagesbilanz für Herrn Nowak", 12, { vh: [3], pc: true, produkt: true, x: L("Herr Nowak will am Ende sehen: Wie viele Sendungen? Wie viel Euro? Erweitern Sie das Menü. Ausgabe am Ende zum Beispiel: `Heute: 2 Sendungen, 12.0 Euro`", "Erweitern Sie VersandMenue um eine Tagesbilanz: Zählen Sie die berechneten Sendungen und addieren Sie die Kosten. Nach „Ende“ erscheint zum Beispiel `Heute: 2 Sendungen, 12.0 Euro`."), items: [
        codeFb("Ihre Klasse VersandMenue:", "", [ck("int\\s+anzahl\\s*=\\s*0\\s*;", "Zähler anzahl startet bei 0", "int anzahl = 0; vor der Schleife"), ck("double\\s+summe\\s*=\\s*0(\\.0)?\\s*;", "summe startet bei 0", "double summe = 0; vor der Schleife"), ck("anzahl\\s*(\\+\\+|=\\s*anzahl\\s*\\+\\s*1|\\+=\\s*1)", "Zähler wird erhöht", "anzahl++;"), ck("summe\\s*(=\\s*summe\\s*\\+|\\+=)\\s*\\w+\\.berechneKosten\\s*\\(\\s*\\)", "Kosten werden addiert", "summe = summe + s.berechneKosten();"), ck("Heute:", "Bilanz wird ausgegeben", "System.out.println(\"Heute: \" + anzahl + \" Sendungen, \" + summe + \" Euro\");")],
          [["do\\s*\\{\\s*\\n?\\s*int\\s+anzahl\\s*=\\s*0", "Steht int anzahl = 0; in der Schleife, beginnt der Zähler jedes Mal neu. Er gehört vor die Schleife."]],
          { out: "…\nAuf Wiedersehen.\nHeute: 2 Sendungen, 12.0 Euro" })],
        tips: ["Zwei Variablen vor der Schleife anlegen (Zähler und Summe). In der Schleife nach jeder Sendung erhöhen. Nach der Schleife ausgeben.", [p("Das Gerüst:"), code("int anzahl = 0;\ndouble summe = 0;\ndo\n{\n    …\n    Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n    s.anzeigen();\n    anzahl = ___;\n    summe = ___;\n    …\n}\nwhile (wahl != 0);\nSystem.out.println(\"Heute: \" + ___ + \" Sendungen, \" + ___ + \" Euro\");")], [p("Fast fertig. Wie kommen die Kosten der Sendung in die Summe?"), code("anzahl = anzahl + 1;\nsumme = summe + ___;")]],
        tip3s: [p("Zähler und Summe sind angelegt und werden ausgegeben. Erhöhen Sie in der Schleife den Zähler um 1 und addieren Sie die Kosten der aktuellen Sendung.")],
        solution: [code("int anzahl = 0;\ndouble summe = 0;\n// … im if-Zweig nach s.anzeigen();\nanzahl = anzahl + 1;\nsumme = summe + s.berechneKosten();\n// … nach der Schleife:\nSystem.out.println(\"Heute: \" + anzahl + \" Sendungen, \" + summe + \" Euro\");")] }),
      T("A7", 7, "experte", "Höchstens drei Versuche", 7, { vh: [2, 3], pc: true, x: L("Nach drei falschen Eingaben soll das Programm abbrechen: „Zu viele Fehlversuche.“ Erweitern Sie die Eingabeprüfung.", "Nach drei ungültigen Eingaben soll die Prüfung abbrechen und „Zu viele Fehlversuche.“ melden. Erweitern Sie die while-Schleife um einen Zähler."), items: [
        codeFb("Ihre Eingabeprüfung:", "", [ck("int\\s+versuche\\s*=\\s*[01]\\s*;", "Zähler versuche", "int versuche = 1;"), ck("while\\s*\\([^)]*gewicht\\s*<=\\s*0[^)]*&&[^)]*versuche|while\\s*\\([^)]*versuche[^)]*&&[^)]*gewicht\\s*<=\\s*0", "zwei Bedingungen mit &&", "while (gewicht <= 0 && versuche < 3)"), ck("versuche\\s*(\\+\\+|=\\s*versuche\\s*\\+\\s*1|\\+=\\s*1)", "Zähler wird erhöht", "versuche++;"), ck("Zu viele Fehlversuche", "Meldung", "System.out.println(\"Zu viele Fehlversuche.\");")], [["\\|\\|", "Mit || läuft die Schleife weiter, solange eine Bedingung stimmt – also auch nach drei Versuchen. Nutzen Sie &&."]])],
        tips: ["Die Schleife soll laufen, solange die Eingabe ungültig ist UND noch Versuche übrig sind.", [code("int versuche = 1;\ndouble gewicht = sc.nextDouble();\nwhile (gewicht <= 0 && ___)\n{\n    …\n    versuche = ___;\n}\nif (gewicht <= 0)\n{\n    System.out.println(\"Zu viele Fehlversuche.\");\n}")], [p("Nur die Bedingung fehlt noch:"), code("while (gewicht <= 0 && versuche ___ 3)")]],
        solution: [code("int versuche = 1;\ndouble gewicht = sc.nextDouble();\nwhile (gewicht <= 0 && versuche < 3)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n    versuche = versuche + 1;\n}\nif (gewicht <= 0)\n{\n    System.out.println(\"Zu viele Fehlversuche.\");\n}")] }),
      T("A8", 8, "experte", "Endlosschleife oder nicht?", 5, { vh: [1, 2], x: L("Welche Schleife endet? Begründen Sie.", "Entscheiden Sie für jede Schleife, ob sie endet, und begründen Sie."), blocks: [code("// (1)\nint i = 0;\nwhile (i < 3)\n{\n    System.out.println(i);\n}\n\n// (2)\nint k = 5;\ndo\n{\n    k = k - 2;\n}\nwhile (k > 0);")], items: [
        Object.assign(mc("a", "a", "Welche Aussage stimmt?", ["(1) läuft endlos, (2) endet.", "Beide enden.", "(1) endet, (2) läuft endlos.", "Beide laufen endlos."], 0), { why: [null, "In (1) ändert sich i nie. i < 3 bleibt immer wahr.", "In (1) ändert sich i nie, in (2) wird k kleiner: 3, 1, −1.", "In (2) wird k bei jedem Durchlauf kleiner und ist irgendwann nicht mehr > 0."] }),
        opn("b", "b", "Wie reparieren Sie Schleife (1)?")],
        tips: ["Fragen Sie bei jeder Schleife: Ändert sich im Rumpf etwas, das in der Bedingung vorkommt?", "In (2) wird k bei jedem Durchlauf um 2 kleiner: 5 → 3 → 1 → … Was passiert mit i in (1)?", "(1) läuft endlos, weil i immer 0 bleibt. Welche Anweisung fehlt im Rumpf?"],
        solution: [p("a) (1) läuft endlos, (2) endet (k: 3, 1, −1)."), p("b) Im Rumpf `i = i + 1;` ergänzen.")] })],
    quiz: [
      mq("Welche Schleife läuft mindestens einmal?", ["do-while", "while", "beide", "keine"], 0, "do-while prüft erst am Ende."),
      mq("Was steht hinter der Bedingung von do-while?", ["ein Semikolon", "eine geschweifte Klammer", "nichts", "ein Doppelpunkt"], 0, "while (wahl != 0);"),
      mq("Wann endet `while (gewicht <= 0)`?", ["wenn gewicht größer als 0 ist", "wenn gewicht 0 ist", "nie", "nach einem Durchlauf"], 0, "Die Schleife läuft, solange die Bedingung wahr ist."),
      mq("Warum entsteht eine Endlosschleife?", ["Im Rumpf ändert sich nichts an der Bedingung.", "Die Bedingung ist falsch.", "Es fehlt ein import.", "Die Schleife hat zu wenig Zeilen."], 0, "Die Bedingung bleibt immer wahr.")],
    reflexion: { q: "Warum passt do-while zum Menü und while zur Eingabeprüfung?", a: "Das Menü soll mindestens einmal erscheinen, darum prüft man am Ende. Die Eingabeprüfung soll nur nachfragen, wenn die erste Eingabe falsch war, darum prüft man vorher." }
  }, LK("Die Lernenden programmieren ein Menü mit do-while und eine Eingabeprüfung mit while und unterscheiden kopf- und fußgesteuerte Schleifen.",
    ablaufK(false, "Herr Nowak startet das Programm für jede Sendung neu – und 0 kg wird berechnet. Was soll anders werden?", "do-while (Menü), while (Eingabeprüfung), Endlosschleifen erkennen. Hinweis: Kommazahlen im Terminal mit Komma.", "Basis: Aufgaben 1–3. Standard: 4–6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (Semikolon nach while), Kernsatz, Blitzcheck, Exit-Ticket."),
    "Semikolon nach while (…) bei while-Schleife. Fehlendes Semikolon bei do-while. Eingabe nur vor der Schleife gelesen (Endlosschleife). if statt while bei der Eingabeprüfung. Zähler in der Schleife initialisiert. Kommazahlen mit Punkt im deutschen Terminal (InputMismatchException).")];

  /* ===================== E12b for ===================== */
  sheets["12.1-E12b"] = [{
    situation: "Vier Kassensysteme, vier Pakete, vier Etiketten.",
    ziel: { e: "Am Ende der Lerneinheit können Sie mit einer for-Schleife etwas genau n-mal wiederholen.", s: "Am Ende der Lerneinheit können Sie Zählschleifen mit for programmieren, Start, Bedingung und Schritt erklären und begründen, wann for statt while passt." },
    ichkann: ["Ich kann die drei Teile eines for-Kopfs benennen.", "Ich kann mit einer [[for-Schleife]] Etiketten drucken.", "Ich kann for, while und do-while begründet auswählen."],
    begriffe: ["for-Schleife", "do-while", "switch-case", "Variable"],
    einstieg: [
      mc("a", "a", L("Welche Schleife läuft mindestens einmal?", "Welche Schleife wird mindestens einmal durchlaufen?"), ["do-while", "while", "keine"], 0),
      opn("b", "b", L("Herr Nowak schreibt für vier Pakete vier Etiketten von Hand. Was kann schiefgehen?", "Herr Nowak beschriftet für eine Sendung mit vier Paketen jedes Etikett von Hand („Paket 1 von 4 …“). Was kann dabei schiefgehen?"))],
    einstiegLsg: [ul(["a) do-while", "b) Er verzählt sich, vergisst ein Etikett oder schreibt zweimal „Paket 2“."])],
    info: [
      sec("Die Zählschleife for", [
        p(L("Weiß man vorher, **wie oft** etwas passieren soll, nimmt man **for**. Die Schleife zählt selbst mit.", "Steht vorher fest, **wie oft** etwas wiederholt werden soll, ist die Zählschleife `for` am übersichtlichsten: Start, Bedingung und Schritt stehen zusammen im Kopf.")),
        code("for (int i = 1; i <= 4; i++)\n{\n    System.out.println(\"Paket \" + i + \" von 4\");\n}", "Zählschleife", "Paket 1 von 4\nPaket 2 von 4\nPaket 3 von 4\nPaket 4 von 4"),
        table(["**Teil**", "**Bedeutung**"], [["`int i = 1`", "Start: Der Zähler beginnt bei 1."], ["`i <= 4`", "Bedingung: Weiter, solange i höchstens 4 ist."], ["`i++`", "Schritt: Nach jedem Durchlauf wird i um 1 erhöht."]]),
        NSDFOR]),
      sec("Etiketten drucken in der Klasse Sendung", [
        p(L("Die Methode `druckeEtiketten(int anzahl)` druckt für jedes Paket ein Etikett. Die Anzahl gibt man beim Aufruf mit.", "Die Methode `druckeEtiketten(int anzahl)` druckt für jedes Paket einer Sendung ein Etikett. Die Anzahl der Pakete wird als Parameter übergeben und steuert die Bedingung der Schleife.")),
        code(ETIK.trim(), "in Sendung"),
        code("Sendung s = new Sendung(\"Autohaus Ruhrblick GmbH\", 24.0, \"S\");\ns.druckeEtiketten(4);", "in main", "Paket 1 von 4 – Autohaus Ruhrblick GmbH\nPaket 2 von 4 – Autohaus Ruhrblick GmbH\nPaket 3 von 4 – Autohaus Ruhrblick GmbH\nPaket 4 von 4 – Autohaus Ruhrblick GmbH"),
        UMLF]),
      sec("for, while oder do-while?", [
        table(["**Schleife**", "**passt, wenn …**", "**Beispiel**"], [["for", "die Anzahl der Durchläufe vorher feststeht", "4 Etiketten drucken"], ["while", "es eventuell gar keinen Durchlauf braucht", "Eingabe prüfen"], ["do-while", "es mindestens einen Durchlauf braucht", "Menü anzeigen"]]),
        box("achtung", L("`i < anzahl` statt `i <= anzahl` druckt ein Etikett zu wenig.", "Ein häufiger Fehler ist `i < anzahl` statt `i <= anzahl`: Bei Start 1 fehlt dann das letzte Etikett."))])],
    aufgaben: [
      T("A1", 1, "basis", "Den Schleifenkopf lesen", 4, { vh: [1], x: L("Ziehen Sie jede Bedeutung zum passenden Teil von `for (int i = 1; i <= anzahl; i++)`.", "Ordnen Sie jedem Teil des Kopfs `for (int i = 1; i <= anzahl; i++)` seine Bedeutung zu."), items: [
        zuordnen("a", null, null, [["`int i = 1`", "Start: Der Zähler beginnt bei 1.", "Hier wird der Zähler angelegt und auf den Startwert gesetzt."], ["`i <= anzahl`", "Bedingung: Weiter, solange sie stimmt.", "Hier wird vor jedem Durchlauf geprüft."], ["`i++`", "Schritt: i wird um 1 erhöht.", "i++ ist die Kurzform von i = i + 1."]],
          [{ x: "Rumpf: Das wird wiederholt.", why: "Der Rumpf steht nicht im Kopf, sondern in den geschweiften Klammern darunter." }])],
        tips: ["Ein for-Kopf hat drei Teile, getrennt durch Semikolons: Start; Bedingung; Schritt.", "`int i = 1` ist der Start. Was davon ist die Bedingung, was der Schritt?", "Start und Bedingung haben Sie. Was macht `i++`?"],
        solution: [ul(["`int i = 1`: Start", "`i <= anzahl`: Bedingung", "`i++`: Schritt"])] }),
      T("A2", 2, "basis", "Ausgabe vorhersagen", 5, { vh: [1], x: L("Was steht im Terminal?", "Notieren Sie die Ausgabe Zeile für Zeile."), blocks: [code("Sendung s = new Sendung(\"Bäckerei Schmitz\", 9.0, \"S\");\ns.druckeEtiketten(3);", "in main")], items: [
        { id: "a", type: "predict", q: "Ausgabe:", lines: ["Paket 1 von 3 – Bäckerei Schmitz", "Paket 2 von 3 – Bäckerei Schmitz", "Paket 3 von 3 – Bäckerei Schmitz"], fb: [["Paket 0", "Der Zähler startet bei 1, nicht bei 0."], ["Paket 4", "Bei i = 4 ist i <= 3 falsch. Die Schleife endet vorher."]] }],
        tips: ["Die Schleife läuft für i = 1, 2, 3. Bei jedem Durchlauf entsteht eine Zeile.", [p("So sieht die erste Zeile aus:"), out("Paket 1 von 3 – Bäckerei Schmitz")], "Erste Zeile: `Paket 1 von 3 – Bäckerei Schmitz`. Was ändert sich in Zeile 2 und 3?"],
        solution: [out("Paket 1 von 3 – Bäckerei Schmitz\nPaket 2 von 3 – Bäckerei Schmitz\nPaket 3 von 3 – Bäckerei Schmitz")] }),
      T("A3", 3, "basis", "Etiketten drucken", 9, { vh: [3], pc: true, produkt: true, x: L("Ergänzen Sie in Sendung die Methode `druckeEtiketten(int anzahl)`. **🔍 Code prüfen** testet mit 4 Paketen.", "Ergänzen Sie die Klasse Sendung um `druckeEtiketten(int anzahl)`. **🔍 Code prüfen** testet mit 4 Paketen."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+void\\s+druckeEtiketten\\s*\\(\\s*int\\s+\\w+\\s*\\)", "Methodenkopf mit Parameter", "public void druckeEtiketten(int anzahl)"), ck("for\\s*\\(\\s*int\\s+i\\s*=\\s*1\\s*;\\s*i\\s*<=\\s*anzahl\\s*;\\s*i\\+\\+\\s*\\)", "for-Kopf richtig", "for (int i = 1; i <= anzahl; i++)"), ck("println\\s*\\(\\s*\"Paket \"\\s*\\+\\s*i", "Ausgabe mit Zähler", "System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);")],
          [["i\\s*<\\s*anzahl\\s*;", "Mit i < anzahl fehlt das letzte Etikett. Nutzen Sie i <= anzahl."], ["for\\s*\\([^;)]*,[^;)]*,", "Im for-Kopf trennen Semikolons die Teile, keine Kommas."], ["for\\s*\\([^)]*\\)\\s*;", "Kein Semikolon nach dem for-Kopf – sonst gehört der Rumpf nicht zur Schleife."]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "`druckeEtiketten(4)` druckt vier Zeilen.", "code": "new Sendung(\"Blumenhaus Thelen\", 3, \"S\").druckeEtiketten(4);", "lines": 4}, {"t": "Die letzte Zeile heißt „Paket 4 von 4 …“", "code": "new Sendung(\"Blumenhaus Thelen\", 3, \"S\").druckeEtiketten(4);", "re": "Paket 4 von 4[^\\n]*$"}] })],
        tips: ["Kopf mit Parameter, darin eine for-Schleife von 1 bis anzahl, im Rumpf eine Ausgabe.", [p("Das Gerüst:"), code("public void druckeEtiketten(int anzahl)\n{\n    for (int i = ___; i ___ anzahl; i++)\n    {\n        System.out.println(___);\n    }\n}")], [p("Der Kopf steht. Es fehlt nur die Ausgabe:"), code("for (int i = 1; i <= anzahl; i++)\n{\n    System.out.println(\"Paket \" + ___ + \" von \" + ___ + \" – \" + empfaenger);\n}")]],
        tip3s: [p("Methodenkopf und for-Schleife stehen. Setzen Sie die Ausgabe aus festem Text, dem Zähler i, der anzahl und dem empfaenger zusammen.")],
        solution: [code(ETIK.trim())] }),
      T("A4", 4, "standard", "Wertetabelle", 6, { vh: [1], x: L("Füllen Sie die Tabelle für diese Schleife aus.", "Verfolgen Sie die Schleife und füllen Sie die Wertetabelle aus."), blocks: [code("double summe = 0;\nfor (int kg = 2; kg <= 8; kg = kg + 3)\n{\n    summe = summe + kg;\n}")], items: [
        { id: "a", type: "trace", head: ["Durchlauf", "kg", "kg <= 8", "summe danach"], rows: [["1", "2", "true", "2"], ["2", "5", "true", "7"], ["3", "8", "true", "15"], ["Ende", "11", "false", "=15 (unverändert)"]] }],
        tips: ["Der Zähler heißt hier kg, startet bei 2 und steigt jeweils um 3.", "kg: 2, 5, 8, 11. Für jeden Wert prüfen Sie kg <= 8 und addieren kg zur Summe.", "Durchlauf 1 und 2: summe 2 und 7. Was kommt bei kg = 8 dazu? Was passiert bei 11?"],
        solution: [table(["Durchlauf", "kg", "kg <= 8", "summe"], [["1", "2", "true", "2"], ["2", "5", "true", "7"], ["3", "8", "true", "15"], ["Ende", "11", "false", "15"]])] }),
      T("A5", 5, "standard", "Fehlersuche", 6, { vh: [4], x: L("Klicken Sie die Zeilen mit Fehlern an.", "Finden Sie die drei Fehler."), items: [
        { id: "a", type: "bugs", lines: ["public void druckeEtiketten(int anzahl)", "{", "    for (int i = 1, i <= anzahl, i++)", "    {", "        System.out.println(\"Paket \" + i);", "    }", "    for (int k = 1; k < anzahl; k++)", "    {", "        System.out.println(\"Kontrolle \" + k);", "    }", "    for (int j = anzahl; j >= 1; j++)", "    {", "        System.out.println(\"Rückwärts \" + j);", "    }", "}"], errors: { "3": "Die Teile im for-Kopf trennt man mit Semikolons: for (int i = 1; i <= anzahl; i++)", "7": "k < anzahl druckt eine Kontrollzeile zu wenig. Richtig: k <= anzahl", "11": "Rückwärts zählen braucht j--. Mit j++ wird j immer größer: Endlosschleife." } },
        opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
        tips: ["Prüfen Sie bei jeder Schleife: Trennzeichen, Bedingung und Schritt.", "Zeile 3 hat ein Problem mit den Trennzeichen. Prüfen Sie bei den anderen beiden Schleifen Bedingung und Schritt.", "Zwei Fehler haben Sie. Bei der Rückwärts-Schleife: Wird j größer oder kleiner?"],
        solution: [ul(["Zeile 3: Semikolons statt Kommas", "Zeile 7: `k <= anzahl`", "Zeile 11: `j--` statt `j++`"])] }),
      T("A6", 6, "standard", "Die Preistabelle für die Website", 12, { vh: [3], pc: true, produkt: true, x: L("Herr Nowak will eine Preistabelle von 1 bis 12 kg. Schreiben Sie das in `VersandTest` mit einer for-Schleife. Ausgabe zum Beispiel: `1 kg: 4.5 Euro`", "Für die Website braucht Herr Nowak eine Preistabelle für 1 bis 12 kg (Standardversand). Schreiben Sie in VersandTest eine for-Schleife, die für jedes Gewicht eine Sendung erzeugt und `1 kg: 4.5 Euro` usw. ausgibt."), items: [
        codeFb("Ihre Klasse VersandTest:", "", [ck("for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1\\s*;\\s*\\w+\\s*<=\\s*12\\s*;\\s*\\w+\\+\\+\\s*\\)", "for von 1 bis 12", "for (int kg = 1; kg <= 12; kg++)"), ck("new\\s+Sendung\\s*\\(\\s*\"[^\"]*\"\\s*,\\s*\\w+\\s*,\\s*\"S\"\\s*\\)", "Sendung im Rumpf mit dem Zähler erzeugt", "Sendung s = new Sendung(\"Test\", kg, \"S\");"), ck("\\.berechneKosten\\s*\\(\\s*\\)", "Kosten berechnet", "s.berechneKosten()"), ck("\" kg: \"", "Ausgabeformat", "System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");")],
          [["\\w+\\s*<\\s*12\\s*;", "Mit < 12 fehlt die Zeile für 12 kg."], ["for\\s*\\([^)]*\\)\\s*;", "Kein Semikolon nach dem for-Kopf."]],
          { out: "1 kg: 4.5 Euro\n2 kg: 4.5 Euro\n3 kg: 7.5 Euro\n…\n10 kg: 7.5 Euro\n11 kg: 12.0 Euro\n12 kg: 12.0 Euro" })],
        tips: ["In der Schleife: für jedes Gewicht eine Sendung erzeugen und deren Kosten ausgeben.", [p("Das Gerüst:"), code("for (int kg = 1; kg <= ___; kg++)\n{\n    Sendung s = new Sendung(\"Test\", ___, \"S\");\n    System.out.println(___ + \" kg: \" + ___ + \" Euro\");\n}")], [p("Fast fertig. Was setzen Sie als Gewicht in die neue Sendung ein?"), code("for (int kg = 1; kg <= 12; kg++)\n{\n    Sendung s = new Sendung(\"Test\", ___, \"S\");\n    System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");\n}")]],
        tip3s: [p("Der Schleifenkopf von 1 bis 12 steht, ebenso die Ausgabe. Erzeugen Sie im Rumpf die Sendung mit dem Zähler als Gewicht.")],
        solution: [code("public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        for (int kg = 1; kg <= 12; kg++)\n        {\n            Sendung s = new Sendung(\"Test\", kg, \"S\");\n            System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");\n        }\n    }\n}")] }),
      T("A7", 7, "experte", "Schwere Sendungen aufteilen", 8, { vh: [2, 3], pc: true, x: L("Ein Paket darf höchstens 31.5 kg wiegen. Schreiben Sie `berechnePaketanzahl()`. Bei 70 kg kommt 3 heraus.", "Ein Paket darf höchstens 31.5 kg wiegen. Schreiben Sie `berechnePaketanzahl()`, die mit einer Schleife ermittelt, wie viele Pakete nötig sind (70 kg → 3 Pakete)."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+int\\s+berechnePaketanzahl\\s*\\(\\s*\\)", "Methodenkopf mit int", "public int berechnePaketanzahl()"), ck("while\\s*\\(|for\\s*\\(", "Schleife", "Nutzen Sie eine while-Schleife."), ck("31\\.5", "Grenze 31.5", "31.5 pro Paket"), ck("return\\s+\\w+\\s*;", "Ergebnis zurückgeben", "return pakete;")], [["gewicht\\s*=\\s*gewicht\\s*-", "Ändern Sie nicht das Attribut gewicht. Rechnen Sie mit einer Hilfsvariablen rest."]])],
        tips: ["Ziehen Sie so lange 31.5 kg ab, bis nichts mehr übrig ist. Zählen Sie dabei mit.", [code("public int berechnePaketanzahl()\n{\n    double rest = gewicht;\n    int pakete = 0;\n    while (rest > 0)\n    {\n        rest = ___;\n        pakete = ___;\n    }\n    return pakete;\n}")], [p("Fast fertig:"), code("while (rest > 0)\n{\n    rest = rest - 31.5;\n    pakete = ___;\n}")]],
        solution: [code("public int berechnePaketanzahl()\n{\n    double rest = gewicht;\n    int pakete = 0;\n    while (rest > 0)\n    {\n        rest = rest - 31.5;\n        pakete = pakete + 1;\n    }\n    return pakete;\n}"), p("Hier passt while: Die Zahl der Durchläufe steht vorher nicht fest.")] }),
      T("A8", 8, "experte", "Die passende Schleife wählen", 5, { vh: [5], x: L("Welche Schleife passt? Ziehen Sie jede Situation zur Schleife.", "Ordnen Sie jede Situation der passenden Schleife zu."), items: [
        gruppen("a", null, null, [["for", ["10 Rücksendeaufkleber drucken", "Preistabelle 1 bis 12 kg"]], ["while", ["Gewicht abfragen, bis es gültig ist", "Pakete abziehen, bis nichts übrig ist"]], ["do-while", ["Menü anzeigen, bis „Ende“ gewählt wird"]]],
          { "10 Rücksendeaufkleber drucken": "Die Anzahl steht vorher fest: for.", "Preistabelle 1 bis 12 kg": "Von 1 bis 12 – feste Anzahl: for.", "Gewicht abfragen, bis es gültig ist": "Ist die erste Eingabe richtig, braucht es keinen Durchlauf: while.", "Pakete abziehen, bis nichts übrig ist": "Wie oft, hängt vom Gewicht ab: while.", "Menü anzeigen, bis „Ende“ gewählt wird": "Das Menü erscheint mindestens einmal: do-while." })],
        tips: ["Fragen Sie: Steht die Anzahl vorher fest? Muss es mindestens einmal laufen?", "Feste Anzahl → for. Mindestens einmal → do-while. Sonst → while.", "Zwei Situationen haben eine feste Anzahl. Bei welcher Situation muss etwas mindestens einmal passieren?"],
        solution: [ul(["for: Rücksendeaufkleber, Preistabelle", "while: Gewicht abfragen, Pakete abziehen", "do-while: Menü"])] })],
    quiz: [
      mq("Wie oft läuft `for (int i = 1; i <= 5; i++)`?", ["5-mal", "4-mal", "6-mal", "endlos"], 0, "i = 1, 2, 3, 4, 5."),
      mq("Was bedeutet `i++`?", ["i wird um 1 erhöht.", "i wird verdoppelt.", "i wird auf 1 gesetzt.", "i wird ausgegeben."], 0, "Kurzform von i = i + 1."),
      mq("Welche Schleife passt, wenn die Anzahl der Durchläufe vorher feststeht?", ["for", "while", "do-while", "switch"], 0, "Zählschleife."),
      mq("Was trennt die drei Teile im for-Kopf?", ["Semikolons", "Kommas", "Doppelpunkte", "Leerzeichen"], 0, "for (Start; Bedingung; Schritt)")],
    reflexion: { q: "Woran erkennen Sie, dass eine for-Schleife besser passt als while?", a: "Wenn die Anzahl der Durchläufe vorher feststeht, zum Beispiel 4 Etiketten für 4 Pakete." }
  }, LK("Die Lernenden programmieren Zählschleifen mit for, erklären Start, Bedingung und Schritt und wählen begründet zwischen for, while und do-while.",
    ablaufK(false, "Vier Kassensysteme für das Autohaus Ruhrblick: vier Etiketten von Hand?", "for-Kopf (Start, Bedingung, Schritt), druckeEtiketten, Auswahl der passenden Schleife.", "Basis: Aufgaben 1–3. Standard: 4–6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (< statt <=), Kernsatz, Blitzcheck, Exit-Ticket."),
    "Kommas statt Semikolons im for-Kopf. i < anzahl statt i <= anzahl (ein Durchlauf zu wenig). Semikolon nach dem for-Kopf. Rückwärts zählen mit i++.")];

  /* ===================== A3 Abnahme ===================== */
  sheets["12.1-A3"] = [{
    situation: "Abnahme: Herr Nowak testet den Versandkostenrechner.",
    ziel: L("Sie zeigen Herrn Nowak, dass der Versandkostenrechner alles kann, was vereinbart war. Sie erklären den Code.", "Sie weisen nach, dass der Versandkostenrechner alle vereinbarten Anforderungen erfüllt, und übergeben ihn mit Erklärungen an Herrn Nowak."),
    ablauf: ABLAUF_A,
    ichkann: ["Ich kann if, else if und switch an der Preisliste erklären.", "Ich kann erklären, welche Schleife wofür benutzt wird.", "Ich kann Grenzwerte gezielt testen."],
    begriffe: ["Verzweigung", "switch-case", "do-while", "for-Schleife", "Testfall"],
    bild: { cap: "Abnahme: Stimmen die Preise an jeder Grenze, und kommt das Menü zuverlässig wieder?" },
    info: [ablA(true, "Herrn Nowak"), sec("Das Produkt: Sendung, VersandMenue und VersandTest", [code(FINAL, "Sendung.java"), code(TEST_FINAL, "VersandTest.java", TEST_OUT), code(MENUE, "VersandMenue.java"), UMLF, p("Ihr eigener Code darf anders aussehen. Erklären Sie dann Ihren Code, und nutzen Sie diesen hier zum Vergleichen.")])],
    aufgaben: [
      checkTask(["Die Preisstaffel stimmt an allen Grenzen (2, 10, 31.5 kg).", "Express kostet 7.5 Euro mehr, Abholung kostet nichts.", "Das Menü kommt wieder, bis 0 gewählt wird.", "Ein Gewicht von 0 oder weniger wird neu abgefragt.", "druckeEtiketten(n) druckt genau n Etiketten."], 1),
      T("A2", 2, "basis", "Testfälle mit Grenzwerten", 10, { vh: [4], x: L("Was muss der Rechner liefern? Füllen Sie die Tabelle aus und prüfen Sie Ihre Werte.", "Bestimmen Sie die erwarteten Kosten und prüfen Sie Ihre Werte anschließend."), items: [
        { id: "a", type: "trace", head: ["Empfänger", "gewicht", "art", "erwartete Kosten"], rows: [["Blumenhaus Thelen", "=2.0", "=\"S\"", "4.5"], ["Café Morgenrot", "=10.0", "=\"E\"", "15.0"], ["Autohaus Ruhrblick GmbH", "=31.5", "=\"S\"", "12.0"], ["Bäckerei Schmitz", "=40.0", "=\"A\"", "0"]] }],
        tips: ["Erst die Gewichtsstufe bestimmen, dann die Versandart anwenden.", "2.0 kg liegt genau auf der ersten Grenze: 4.5. 10.0 kg Express: Stufe 7.5 plus Zuschlag …", "Die ersten beiden: 4.5 und 15.0. 31.5 kg ist noch Paket, 40 kg wird abgeholt."],
        solution: [table(["Empfänger", "gewicht", "art", "Kosten"], [["Blumenhaus Thelen", "2.0", "S", "4.5"], ["Café Morgenrot", "10.0", "E", "15.0"], ["Autohaus Ruhrblick GmbH", "31.5", "S", "12.0"], ["Bäckerei Schmitz", "40.0", "A", "0.0"]])] }),
      T("A3", 3, "standard", "Testlauf: Ausgabe vorhersagen", 8, { vh: [4], x: L("Was gibt VersandTest aus? Schreiben Sie jede Zeile auf.", "Notieren Sie die Ausgabe von VersandTest Zeile für Zeile."), items: [
        { id: "a", type: "predict", q: "Ausgabe:", lines: TEST_OUT.split("\n"), fb: [["8.0 kg, 7.5", "Zweirad Brenner hat Express gewählt: 7.5 + 7.5 = 15.0."], ["40.0 kg, 45", "Bäckerei Schmitz holt ab (A): Die Kosten werden 0."], ["Paket 3", "druckeEtiketten(2) druckt nur zwei Etiketten."]] }],
        tips: ["Gehen Sie VersandTest Zeile für Zeile durch. Für jede Sendung: Stufe, dann Versandart.", "s1: 2.0 kg Standard → 4.5. s2: 8.0 kg Express → … s3: Abholung → …", "Die drei Sendungszeilen: 4.5, 15.0, 0.0 Euro. Danach druckt s2 zwei Etiketten."],
        solution: [out(TEST_OUT)] }),
      T("A4", 4, "standard", "Übergabe: den Code erklären", 10, { vh: [4], pa: true, x: L("Erklären Sie Herrn Nowak den Code. Benutzen Sie Fachwörter.", "Erklären Sie Herrn Nowak den Code so, dass ein Kollege ihn später pflegen kann. Nutzen Sie Fachbegriffe."), items: [
        zuordnen("z", "a", "Ordnen Sie zu, bevor Sie erklären:", [["Preisstaffel nach Gewicht", "else if"], ["Versandart S, E, A", "switch-case"], ["Menü bis „Ende“", "do-while"], ["Etiketten für n Pakete", "for"]], [{ x: "while", why: "while nutzt das Programm für die Eingabeprüfung, nicht für diese vier Teile." }]),
        opn("a", "b", "Erklären Sie die Preisstaffel und die Versandart in ganzen Sätzen."),
        opn("b", "c", "Erklären Sie, warum das Menü do-while und die Eingabeprüfung while nutzt.")],
        tips: ["Fachbegriffe: Verzweigung, Bedingung, else if, switch-case, break, Schleife, kopfgesteuert, fußgesteuert.", "Satzanfänge: „Die Preisstaffel prüft der Reihe nach …“ – „Der switch reagiert auf …“", "Für c): „Das Menü soll mindestens einmal erscheinen, darum … Die Eingabeprüfung soll nur nachfragen, wenn …“"],
        solution: [ul(["a) else if, switch-case, do-while, for", "b) Die Preisstaffel prüft mit else if die Grenzen von unten nach oben; die erste wahre Bedingung bestimmt den Preis. Danach passt der switch die Kosten an die Versandart an: Express +7.5, Abholung 0, sonst unverändert. break beendet jeden Fall.", "c) Das Menü soll mindestens einmal erscheinen, darum prüft do-while am Ende. Die Eingabeprüfung soll nur bei einer falschen Eingabe nachfragen, darum prüft while vorher."])] }),
      T("A5", 5, "standard", "Rückfragen von Herrn Nowak", 6, { vh: [5], afb: "III", x: L("Herr Nowak fragt nach. Antworten Sie.", "Beantworten Sie die Rückfragen von Herrn Nowak."), items: [
        opn("a", "a", "„Was passiert, wenn ich aus Versehen ein kleines e für Express eingebe?“"), opn("b", "b", "„Warum haben Sie genau 2.0, 10.0 und 31.5 kg getestet?“")],
        tips: ["Zu a): Was macht der switch mit Werten, für die es keinen case gibt?", "Zu b): Wo passieren Fehler wie < statt <= am ehesten?", "a) Der switch findet keinen case für \"e\" und nimmt default … b) An den Grenzen …"],
        solution: [ul(["a) \"e\" ist nicht \"E\". Der switch nimmt default: Die Sendung wird ohne Express-Zuschlag berechnet. Abhilfe: Eingabe in Großbuchstaben umwandeln (toUpperCase) oder einen Hinweis ausgeben.", "b) Das sind die Grenzwerte der Preisliste. Ein Fehler wie < statt <= zeigt sich nur genau dort."])] }),
      T("A6", 6, "experte", "Änderungswunsch: Inselzuschlag", 10, { vh: [3], pc: true, x: L("Lieferungen auf eine Insel kosten 15 Euro mehr. Ergänzen Sie das Attribut `insel` (boolean) und den Zuschlag.", "Herr Nowak hat einen Änderungswunsch: Zustellungen auf eine Insel kosten 15 Euro Aufschlag (außer bei Abholung). Ergänzen Sie ein Attribut `insel` vom Typ boolean und den Zuschlag in `berechneKosten()`."), items: [
        codeFb("Ihre Änderungen:", "", [ck("private\\s+boolean\\s+insel\\s*;", "Attribut insel", "private boolean insel;"), ck("if\\s*\\(\\s*insel\\b", "Prüfung auf insel", "if (insel && !art.equals(\"A\"))"), ck("kosten\\s*(=\\s*kosten\\s*\\+|\\+=)\\s*15", "Zuschlag 15 Euro", "kosten = kosten + 15;")], [["insel\\s*==\\s*\"", "insel ist ein boolean, kein Text. Prüfen Sie einfach if (insel)."]])],
        tips: ["Ein boolean speichert true oder false. Der Zuschlag kommt nach dem switch, aber nicht bei Abholung.", [code("private boolean insel;\n…\nif (___ && !art.equals(\"A\"))\n{\n    kosten = ___;\n}\nreturn kosten;")], [p("Fast fertig:"), code("if (insel && !art.equals(\"A\"))\n{\n    kosten = kosten + ___;\n}")]],
        solution: [code("private boolean insel;\n// Konstruktor um boolean insel erweitern: this.insel = insel;\n// in berechneKosten() nach dem switch:\nif (insel && !art.equals(\"A\"))\n{\n    kosten = kosten + 15;\n}\nreturn kosten;")] })],
    quiz: [
      mq("Was kostet eine Sendung mit 10.0 kg Express?", ["15.0 Euro", "7.5 Euro", "19.5 Euro", "12.0 Euro"], 0, "Stufe bis 10 kg: 7.5, Express +7.5."),
      mq("Welche Schleife steuert das Menü?", ["do-while", "for", "while", "switch"], 0, "Das Menü erscheint mindestens einmal."),
      mq("Wie viele Etiketten druckt `druckeEtiketten(2)`?", ["2", "1", "3", "0"], 0, "i = 1 und i = 2.")],
    reflexion: REFL_A
  }, lkA("Die Lernenden weisen nach, dass der Versandkostenrechner die vereinbarten Anforderungen erfüllt, testen Grenzwerte und erklären Verzweigungen und Schleifen im Rahmen der Abnahme.", "Grenzwerte werden nicht getestet. Fachbegriffe kopf- und fußgesteuert fehlen – Satzanfänge an die Tafel. Express und Abholung werden verwechselt.")];

  /* ===================== Didaktik ===================== */
  const haupt = {
    titel: "Der Versandkostenrechner", auftraggeber: "Versand (Herr Nowak)", produkt: "Klasse Sendung mit VersandMenue",
    kurz: ["Herr Nowak aus dem Versand rechnet Versandkosten von Hand aus. Dabei passieren Fehler. Sie bauen einen Versandkostenrechner mit Preisstaffel, Versandart, Menü und Etiketten.", "Herr Nowak aus dem Versand berechnet Versandkosten bisher von Hand und macht dabei Fehler. Ziel der Reihe: ein Versandkostenrechner mit Preisstaffel, Versandarten, Menü mit Eingabeprüfung und Etikettendruck."],
    lage: [
      "Die wheresoft GmbH verschickt Hardware an ihre Kunden: Kassensysteme, Barcode-Scanner, Etikettendrucker. Herr Nowak im Versand rechnet die Versandkosten mit einer Preisliste von Hand aus.\n\nLetzte Woche ging einiges schief: Café Morgenrot bekam für ein Päckchen mit genau 2 kg 7,50 Euro berechnet statt 4,50 Euro. Bei einer Express-Sendung hat Herr Nowak den Zuschlag vergessen. Und beim Autohaus Ruhrblick kamen vier Pakete an, aber nur drei hatten ein Etikett.\n\nFrau Petersen sagt: „Wir bauen Herrn Nowak einen Versandkostenrechner. Er kennt die Preisliste, fragt falsche Eingaben neu ab und druckt die Etiketten.“ Sie fangen in ByteBach ein neues Programm an.",
      "Die wheresoft GmbH verschickt Hardware an ihre Kunden – Kassensysteme, Barcode-Scanner, Etikettendrucker. Herr Nowak aus dem Versand berechnet die Versandkosten bisher von Hand anhand einer Preisliste.\n\nIn der letzten Woche ist einiges schiefgegangen: Dem Café Morgenrot wurden für ein Päckchen mit genau 2,0 kg 7,50 Euro statt 4,50 Euro berechnet, bei einer Express-Sendung fehlte der Zuschlag, und beim Autohaus Ruhrblick kamen vier Pakete an – aber nur drei waren beschriftet.\n\nFrau Petersen, Ihre Ausbilderin, schlägt vor: „Wir bauen Herrn Nowak einen Versandkostenrechner. Der kennt die Preisliste, fragt ungültige Eingaben neu ab und druckt die Etiketten.“ Dafür beginnen Sie in ByteBach ein neues Programm. Vorkenntnisse: Klassen, Konstruktoren und Methoden."],
    material: [
      { typ: "mail", von: "Piotr Nowak, Versand", an: "Sie", betreff: "Versandkosten automatisch berechnen", text: [
        "Hallo,\n\nich brauche ein Programm für die Versandkosten. Es soll:\n\n1. die Kosten nach der Preisliste berechnen (siehe Tabelle),\n2. Express (+7,50 Euro) und Abholung (kostenlos) kennen,\n3. viele Sendungen hintereinander berechnen, bis ich „Ende“ wähle,\n4. falsche Gewichte (0 oder weniger) noch einmal abfragen,\n5. für jede Sendung die Etiketten drucken: „Paket 1 von 4 …“.\n\nDanke!\nPiotr Nowak",
        "Hallo,\n\nich brauche ein Programm für die Versandkosten. Anforderungen:\n\n1. Kosten nach der Preisliste (Tabelle unten), Grenzen jeweils einschließlich.\n2. Versandarten: Standard, Express (+7,50 Euro), Abholung (kostenlos).\n3. Mehrere Sendungen nacheinander berechnen, bis ich „Ende“ wähle.\n4. Ungültige Gewichte (0 kg oder weniger) erneut abfragen.\n5. Etiketten für jede Sendung drucken: „Paket 1 von 4 – Empfänger“.\n\nVielen Dank\nPiotr Nowak"] },
      { typ: "tabelle", titel: "Anhang: Preisliste Versand", head: ["Gewicht", "Standard", "Express"], rows: [["bis 2 kg", "4,50 €", "12,00 €"], ["bis 10 kg", "7,50 €", "15,00 €"], ["bis 31,5 kg", "12,00 €", "19,50 €"], ["über 31,5 kg (Spedition)", "45,00 €", "–"], ["Abholung", "0,00 €", "–"]] }],
    problem: ["Wie rechnet ein Programm die Versandkosten richtig aus – für jede Sendung?", "Wie berechnet ein Programm die Versandkosten zuverlässig nach der Preisliste – für beliebig viele Sendungen und mit Prüfung der Eingaben?"],
    auftrag: ["Sie bauen den Versandkostenrechner in vier Schritten: zwei Preise, ganze Preisliste, Menü, Etiketten. Dann prüft Herr Nowak den Rechner.", "Entwickeln Sie den Versandkostenrechner in vier Schritten: die Preisgrenze bei 2 kg, die ganze Preisliste mit Versandarten, ein Menü mit Prüfung der Eingaben und den Etikettendruck. Zum Schluss übergeben Sie das Produkt an Herrn Nowak."],
    fertig: [
      { id: "12.1-E10", t: "Päckchen oder Paket: Die Kosten hängen vom Gewicht ab." },
      { id: "12.1-E11", t: "Die ganze Preisliste mit Express und Abholung stimmt." },
      { id: "12.1-E12", t: "Das Menü läuft bis „Ende“, falsche Gewichte werden neu abgefragt." },
      { id: "12.1-E12b", t: "Für jedes Paket wird ein Etikett gedruckt." },
      { id: "12.1-A3", t: "Herr Nowak hat den Versandkostenrechner abgenommen." }]
  };
  blatt["12.1-E10"] = {
    neu: true,
    tls: ["Café Morgenrot ruft an: „Unser Päckchen wog genau 2 kg. Warum haben wir 7,50 Euro bezahlt?“ Herr Nowak schaut in die Preisliste: Bis 2 kg kostet es 4,50 Euro. Er hat sich vertan. Heute bauen Sie die erste Regel: Bis 2 kg 4,50 Euro, sonst 7,50 Euro. Das Programm soll den richtigen Preis selbst finden.",
      "Das Café Morgenrot reklamiert: „Unser Päckchen wog genau 2,0 kg – warum wurden 7,50 Euro berechnet?“ Laut Preisliste kostet eine Sendung bis 2 kg nur 4,50 Euro. Herr Nowak hat sich an der Grenze vertan. Heute programmieren Sie die erste Regel: bis 2 kg 4,50 Euro, sonst 7,50 Euro. Das Programm soll den richtigen Preis selbst finden – auch genau an der Grenze."],
    material: [{ typ: "notiz", von: "Herr Nowak", text: ["**Reklamation Café Morgenrot**\nGewicht: 2,0 kg\nberechnet: 7,50 €\nlaut Liste: bis 2 kg = 4,50 €", "**Reklamation Café Morgenrot**\nGewicht der Sendung: 2,0 kg\nberechnet: 7,50 €\nlaut Preisliste: bis 2 kg 4,50 €, darüber 7,50 €"] }],
    erkunden: ["Welche zwei Fälle gibt es? Wo genau liegt die Grenze?", "Welche zwei Fälle unterscheidet die Regel, und zu welchem Fall gehört genau 2,0 kg?"],
    frage: ["Wie entscheidet ein Programm zwischen zwei Preisen?", "Wie lässt man ein Programm abhängig vom Gewicht zwischen zwei Preisen entscheiden – auch genau an der Grenze?"],
    weg: ["Wir schreiben eine Verzweigung mit if und else und testen die Grenze.", "Wir programmieren eine Verzweigung mit if und else in berechneKosten() und testen gezielt den Grenzwert."],
    ideen: ["wenn … dann … sonst", "eine Bedingung mit dem Gewicht", "genau an der Grenze testen"],
    fehler: { x: "So hat ein Teammitglied die Regel programmiert:", code: "if (gewicht < 2)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}", q: "Welche Sendung wird falsch berechnet? Wie lautet die richtige Bedingung?", a: "Eine Sendung mit genau 2,0 kg kostet hier 7,50 Euro. „Bis 2 kg“ schließt 2 kg ein: `if (gewicht <= 2)`." },
    kern: ["Mit if und else entscheidet ein Programm zwischen zwei Fällen. Grenzen testet man genau an der Grenze.", "Eine Verzweigung mit if und else führt abhängig von einer Bedingung genau einen von zwei Zweigen aus. Grenzwerte testet man auf, unter und über der Grenze."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "public String getEmpfaenger()\n{\n    return empfaenger;\n}", q: "Was liefert die Methode? Woran erkennen Sie das?", a: "Einen Text (String), nämlich den Wert des Attributs empfaenger. Das zeigen der Rückgabetyp String und return." }
  };
  blatt["12.1-E11"] = {
    neu: true,
    tls: ["Die Regel für 2 kg stimmt jetzt. Aber Herrn Nowaks Preisliste hat vier Stufen. Und dazu kommen Express und Abholung. Zweirad Brenner schickt 8 kg Express. Was kostet das? Heute bauen Sie die ganze Preisliste ein.",
      "Die Grenze bei 2 kg stimmt jetzt – doch Herrn Nowaks Preisliste hat vier Gewichtsstufen, und dazu kommen die Versandarten Express und Abholung. Zweirad Brenner möchte 8 kg per Express verschicken. Heute bilden Sie die vollständige Preisliste im Programm ab."],
    material: [{ typ: "tabelle", titel: "Herrn Nowaks Preisliste", head: ["Gewicht", "Standard"], rows: [["bis 2 kg", "4,50 €"], ["bis 10 kg", "7,50 €"], ["bis 31,5 kg", "12,00 €"], ["darüber", "45,00 €"]] }, { typ: "notiz", von: "Herr Nowak", text: ["Express: plus 7,50 €. Abholung: kostet nichts.", "Versandart Express: Zuschlag 7,50 €. Abholung im Lager: keine Versandkosten."] }],
    erkunden: ["Wie viele Fälle gibt es beim Gewicht? Wie viele bei der Versandart?", "Wie viele Fälle unterscheidet die Gewichtsstaffel, wie viele die Versandart – und wie unterscheiden sich diese Fälle?"],
    frage: ["Wie bringt man vier Preisstufen und drei Versandarten ins Programm?", "Wie lassen sich mehr als zwei Fälle übersichtlich programmieren – für Gewichtsbereiche und für feste Versandarten?"],
    weg: ["Wir nutzen else if für die Stufen und switch für die Versandart.", "Wir programmieren die Staffel mit else if und die Versandart mit switch-case und testen jede Grenze."],
    ideen: ["mehrere if hintereinander", "von der kleinsten Grenze aufwärts prüfen", "für jede Versandart einen Fall"],
    fehler: { x: "Mit diesem switch kostet Express plötzlich nichts:", code: "switch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n    case \"A\":\n        kosten = 0;\n        break;\n}", q: "Warum kostet eine Express-Sendung 0 Euro?", a: "Nach dem Express-Zuschlag fehlt `break;`. Java läuft in `case \"A\"` weiter und setzt die Kosten auf 0." },
    kern: ["else if prüft Stufen der Reihe nach. switch wählt einen von mehreren festen Werten aus. Nach jedem case steht break.", "Mehrfachverzweigungen: else if prüft Bedingungen der Reihe nach (die erste wahre entscheidet), switch-case vergleicht einen Wert mit festen Fällen; break beendet den jeweiligen Fall."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "if (gewicht <= 2)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}", q: "Was liefert der Code bei 2.0 kg und bei 2.1 kg?", a: "4.5 bei 2.0 kg (2.0 <= 2 ist wahr), 7.5 bei 2.1 kg." }
  };
  blatt["12.1-E12"] = {
    neu: true,
    tls: ["Herr Nowak muss das Programm für jede Sendung neu starten. Das nervt. Und als er aus Versehen 0 kg eintippt, rechnet das Programm trotzdem. Er wünscht sich: Das Menü kommt immer wieder, bis er „Ende“ wählt. Und bei einem falschen Gewicht fragt das Programm noch einmal.",
      "Herr Nowak muss das Programm für jede Sendung neu starten – an einem Tag mit 40 Sendungen ist das mühsam. Außerdem hat er versehentlich 0 kg eingetippt, und das Programm hat trotzdem gerechnet. Er wünscht sich ein Menü, das so lange erscheint, bis er „Ende“ wählt – und ein Programm, das ungültige Gewichte gar nicht erst annimmt."],
    erkunden: ["Was soll immer wieder passieren? Wann soll es aufhören?", "Welche Teile des Programms sollen sich wiederholen, und woran erkennt das Programm, wann es aufhören soll?"],
    frage: ["Wie kann Herr Nowak viele Sendungen nacheinander berechnen, ohne neu zu starten? Und wie verhindert das Programm 0 kg?", "Wie berechnet Herr Nowak viele Sendungen nacheinander, ohne das Programm neu zu starten – und wie weist das Programm ein Gewicht wie 0 kg zurück?"],
    weg: ["Wir bauen ein Menü mit do-while und eine Prüfung mit while.", "Wir programmieren das Menü mit do-while (fußgesteuert) und die Eingabeprüfung mit while (kopfgesteuert)."],
    ideen: ["das Menü immer wieder anzeigen", "so lange fragen, bis die Eingabe stimmt", "eine Zahl für „Ende“"],
    fehler: { x: "Diese Eingabeprüfung hängt sich auf:", code: "double gewicht = sc.nextDouble();\nwhile (gewicht <= 0);\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}", q: "Warum hängt das Programm bei einer Eingabe von 0?", a: "Das Semikolon nach `while (gewicht <= 0)` beendet die Schleife sofort – ihr Rumpf ist leer. Die Bedingung bleibt wahr, die Schleife läuft endlos. Ohne Semikolon gehört der Block zur Schleife." },
    kern: ["while prüft vorher und läuft vielleicht gar nicht. do-while prüft nachher und läuft mindestens einmal.", "while ist kopfgesteuert (Prüfung vor dem Durchlauf), do-while fußgesteuert (mindestens ein Durchlauf). Im Rumpf muss sich die Bedingung ändern können, sonst entsteht eine Endlosschleife."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "switch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n        break;\n    default:\n        break;\n}", q: "Was passiert bei art = \"S\"? Wozu dient break?", a: "Bei \"S\" greift default, die Kosten bleiben gleich. break beendet den switch, damit Java nicht in den nächsten Fall weiterläuft." }
  };
  blatt["12.1-E12b"] = {
    neu: true,
    tls: ["Das Autohaus Ruhrblick bestellt vier Kassensysteme. Jedes kommt in ein eigenes Paket. Letztes Mal hatte ein Paket kein Etikett. Herr Nowak möchte: Das Programm druckt genau so viele Etiketten, wie Pakete da sind.",
      "Das Autohaus Ruhrblick hat vier Kassensysteme bestellt, jedes kommt in ein eigenes Paket. Beim letzten Mal war ein Paket nicht beschriftet. Herr Nowak wünscht sich, dass das Programm für jede Sendung genau so viele Etiketten druckt, wie Pakete verschickt werden."],
    erkunden: ["Wie oft soll das Etikett gedruckt werden? Wissen Sie das vorher?", "Wie oft muss gedruckt werden, und steht diese Zahl schon vor dem Drucken fest?"],
    frage: ["Wie druckt ein Programm genau n Etiketten?", "Wie wiederholt man eine Anweisung genau so oft, wie es Pakete gibt?"],
    weg: ["Wir nutzen eine for-Schleife, die bis zur Anzahl zählt.", "Wir programmieren eine Zählschleife mit for, die von 1 bis zur Paketanzahl zählt."],
    ideen: ["mitzählen", "von 1 bis zur Anzahl", "die Anzahl als Parameter"],
    fehler: { x: "Mit dieser Methode fehlt immer ein Etikett:", code: "for (int i = 1; i < anzahl; i++)\n{\n    System.out.println(\"Paket \" + i + \" von \" + anzahl);\n}", q: "Warum werden bei 4 Paketen nur 3 Etiketten gedruckt?", a: "Bei i = 4 ist `i < 4` falsch, die Schleife endet vorher. Richtig: `i <= anzahl`." },
    kern: ["Steht die Anzahl vorher fest, nimmt man for: Start, Bedingung, Schritt.", "Die Zählschleife for eignet sich, wenn die Anzahl der Durchläufe vorher feststeht; ihr Kopf enthält Start, Bedingung und Schritt."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "int wahl;\ndo\n{\n    wahl = sc.nextInt();\n}\nwhile (wahl != 0);", q: "Wie oft läuft die Schleife mindestens? Wann endet sie?", a: "Mindestens einmal, weil do-while erst am Ende prüft. Sie endet, wenn 0 eingegeben wird." }
  };
  blatt["12.1-A3"] = {
    neu: true,
    tls: ["Heute ist Abnahme. Herr Nowak testet den Versandkostenrechner: Stimmen die Preise an jeder Grenze? Kommt das Menü immer wieder? Werden falsche Gewichte abgelehnt? Dann stellt er Fragen.",
      "Heute ist Abnahmetermin. Herr Nowak prüft mit seiner Checkliste, ob der Versandkostenrechner alles kann, was vereinbart war: richtige Preise an jeder Grenze, Express und Abholung, ein Menü bis „Ende“, die Prüfung ungültiger Gewichte und den Etikettendruck. Danach stellt er Rückfragen – und hat einen Änderungswunsch."],
    material: [{ typ: "mail", von: "Piotr Nowak, Versand", an: "Sie", betreff: "Abnahme Versandkostenrechner", text: [
      "Hallo,\n\nich teste heute:\n1. 2 kg Standard, 10 kg Express, 31,5 kg Standard, 40 kg Abholung.\n2. Ich tippe 0 kg ein. Das Programm muss neu fragen.\n3. Das Menü muss wiederkommen, bis ich 0 wähle.\n4. Für 2 Pakete will ich 2 Etiketten.\n\nViele Grüße\nPiotr Nowak",
      "Hallo,\n\nfür die Abnahme prüfe ich:\n1. die Grenzen: 2 kg Standard, 10 kg Express, 31,5 kg Standard, 40 kg Abholung,\n2. die Eingabe 0 kg – das Programm muss erneut fragen,\n3. das Menü – es muss wiederkommen, bis ich 0 wähle,\n4. den Etikettendruck für eine Sendung mit 2 Paketen.\n\nViele Grüße\nPiotr Nowak"] }],
    erkunden: ["Welcher Testfall prüft welche Anforderung?", "Ordnen Sie jedem Testfall von Herrn Nowak die Anforderung zu, die er überprüft."],
    frage: ["Kann der Versandkostenrechner alles, was Herr Nowak will?", "Erfüllt der Versandkostenrechner alle Anforderungen von Herrn Nowak?"],
    weg: ["Wir testen mit Grenzwerten, sagen die Ausgabe voraus und erklären den Code.", "Wir testen gezielt mit Grenzwerten, sagen die Ausgabe von VersandTest voraus und übergeben das Produkt mit Erklärung."],
    ideen: ["jede Grenze testen", "vorher aufschreiben, was herauskommen muss", "Fachwörter benutzen"],
    fehler: { x: "Bei der Abnahme kostet 10 kg Express plötzlich 19.5 Euro:", code: "if (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (gewicht < 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= 31.5)\n{\n    kosten = 12.0;\n}", q: "Wo steckt der Fehler?", a: "`gewicht < 10` ist bei genau 10 kg falsch, darum greift die nächste Stufe (12.0 + 7.5 = 19.5). Richtig: `gewicht <= 10`." },
    kern: ["Ein Programm ist fertig, wenn es alle Anforderungen erfüllt – auch an den Grenzen – und man den Code erklären kann.", "Bei der Abnahme wird das Produkt gegen die vereinbarten Anforderungen geprüft, besonders an den Grenzwerten; Verzweigungen und Schleifen werden fachgerecht erklärt."],
    praes: { 1: "A2", 2: "A4", 3: "A4" }, // Basis präsentiert eine Basis-Aufgabe (21.12.2026)
    cdt: { code: "for (int i = 1; i <= 3; i++)\n{\n    System.out.println(\"Paket \" + i);\n}", q: "Was gibt die Schleife aus?", a: "Paket 1, Paket 2, Paket 3 – je in einer Zeile." }
  };
  return { rid: "12.1-R3", haupt: haupt, sheets: sheets, blatt: blatt };
};
