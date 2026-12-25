/* Reihe 2: Das Bonusprogramm – Klasse Bonuskonto mit Methoden (Auftraggeberin: Frau Roth, Marketing)
   Neues Szenario seit 16.12.2026: Die Reihe setzt kein Wissen und keine Dateien aus Reihe 1 voraus (nur Klasse, Objekt, Konstruktor).
   Basis = Minimum laut Bildungsplan (Methode schreiben und am Objekt aufrufen, Parameter, Rückgabewert, private + Getter),
   Standard eine Schippe mehr, Experte darüber hinaus. Jede Aufgabe hat drei Tipps (Richtung, Gerüst, Fast-Lösung). */
module.exports = function (H) {
  const { L, T, mc, fld, opn, chk, ck, p, ul, ol, box, table, code, out, uml, sec, mq, LK, ablaufK, lkA, ablA, checkTask, REFL_A, ABLAUF_A,
    puzzle, dgaps, zuordnen, gruppen, schachteln, markieren, codeFb } = H;

  /* ---------- Code-Bausteine der Reihe ---------- */
  const KOPF = `public class Bonuskonto
{
    private String kunde;
    private int punkte;

    public Bonuskonto(String kunde, int punkte)
    {
        this.kunde = kunde;
        this.punkte = punkte;
    }
`;
  const ANZ = `
    public void anzeigen()
    {
        System.out.println(kunde + ": " + punkte + " Punkte");
    }
`;
  const WILLK = `
    public void willkommensbonusGeben()
    {
        punkte = punkte + 50;
    }
`;
  const GUT = `
    public void gutschreiben(int anzahl)
    {
        punkte = punkte + anzahl;
    }
`;
  const WERT = `
    public double berechneWert()
    {
        return punkte / 10.0;
    }
`;
  const EINL_ALT = `
    public void einloesen(int anzahl)
    {
        punkte = punkte - anzahl;
    }
`;
  const GET = `
    public int getPunkte()
    {
        return punkte;
    }

    public String getKunde()
    {
        return kunde;
    }
`;
  const SETK = `
    public void setKunde(String kunde)
    {
        if (kunde.length() > 0)
        {
            this.kunde = kunde;
        }
        else
        {
            System.out.println("Fehler: Der Kundenname darf nicht leer sein.");
        }
    }
`;
  const EINL = `
    public void einloesen(int anzahl)
    {
        if (anzahl <= punkte)
        {
            punkte = punkte - anzahl;
        }
        else
        {
            System.out.println("Abgelehnt: Nicht genug Punkte.");
        }
    }
`;
  const KOPF_P = KOPF.replace("private String kunde;\n    private int punkte;", "private String kunde;\n    private int punkte;");
  const E07_KLASSE = KOPF + ANZ + WILLK + "}";
  const E08_KLASSE = KOPF + ANZ + GUT + WERT + EINL_ALT + "}";
  const FINAL = KOPF + ANZ + GUT + WERT + GET + SETK + EINL + "}";
  const TEST7 = `public class BonusTest
{
    public static void main(String[] args)
    {
        Bonuskonto k1 = new Bonuskonto("Zweirad Brenner", 340);
        Bonuskonto k2 = new Bonuskonto("Café Morgenrot", 120);
        k1.anzeigen();
        k2.anzeigen();
    }
}`;
  const TEST_FINAL = `public class BonusTest
{
    public static void main(String[] args)
    {
        Bonuskonto k1 = new Bonuskonto("Blumenhaus Thelen", 120);
        k1.anzeigen();
        k1.einloesen(300);
        k1.gutschreiben(200);
        k1.einloesen(300);
        k1.anzeigen();
        System.out.println("Wert: " + k1.berechneWert() + " Euro");
    }
}`;
  const TEST_OUT = "Blumenhaus Thelen: 120 Punkte\nAbgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 20 Punkte\nWert: 2.0 Euro";
  const A0 = ["- kunde : String", "- punkte : int"];
  const KON = "+ Bonuskonto(kunde : String, punkte : int)";
  const UML7 = uml("Bonuskonto", A0, [KON, "+ anzeigen() : void", "+ willkommensbonusGeben() : void"], { cap: "Klasse Bonuskonto nach dieser Lerneinheit" });
  /* Schritt-Animation (Pilot 21.12.): ein Methodenaufruf an zwei Objekten */
  const ANIM7 = { t: "anim", kind: "java", title: "Was passiert bei k1.anzeigen()?",
    files: [{ name: "BonusTest.java – main", code: TEST7 }, { name: "Bonuskonto.java – Methode anzeigen", code: "public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}" }],
    objs: [{ name: "k1", cls: "Bonuskonto", attrs: [["kunde", "\"Zweirad Brenner\""], ["punkte", "340"]] }, { name: "k2", cls: "Bonuskonto", attrs: [["kunde", "\"Café Morgenrot\""], ["punkte", "120"]] }],
    outs: ["Zweirad Brenner: 340 Punkte", "Café Morgenrot: 120 Punkte"],
    steps: [
      { f: 0, l: 4, o: 1, x: L("`new` baut das erste Konto. Es heißt k1 und speichert Kunde und Punkte.", "`new` erzeugt das Objekt k1 mit seinen eigenen Attributwerten: Zweirad Brenner, 340 Punkte.") },
      { f: 0, l: 5, o: 2, x: L("Ein zweites Konto entsteht: k2. Es hat eigene Werte.", "Ein zweites Objekt k2 entsteht – nach demselben Bauplan, aber mit eigenen Werten.") },
      { f: 0, l: 6, o: 2, a: "k1", x: L("`k1.anzeigen();` heißt: Konto k1, zeig dich an!", "`k1.anzeigen();` ruft die Methode anzeigen am Objekt k1 auf.") },
      { f: 1, l: 2, o: 2, a: "k1", at: ["kunde", "punkte"], out: 1, x: L("Java springt in die Methode. Sie nimmt die Werte von k1 und schreibt die Zeile.", "Java springt in die Methode. `kunde` und `punkte` sind jetzt die Attribute von k1 – die Zeile erscheint im Terminal.") },
      { f: 0, l: 7, o: 2, a: "k2", out: 1, x: L("Zurück in main. Jetzt ist k2 dran.", "Danach geht es in main weiter: `k2.anzeigen();`") },
      { f: 1, l: 2, o: 2, a: "k2", at: ["kunde", "punkte"], out: 2, x: L("Dieselbe Methode, jetzt mit den Werten von k2. Die Zeile sieht genauso aus.", "Dieselbe Methode arbeitet jetzt mit den Attributen von k2 – das Format ist wieder genau gleich.") },
      { f: 0, l: 8, o: 2, out: 2, x: L("Fertig. Die Methode steht nur einmal im Code. Jedes Konto zeigt sich gleich an.", "Ergebnis: Das Format steht nur an einer Stelle. Jedes Objekt zeigt mit derselben Methode seine eigenen Werte.") }] };
  const UML8 = uml("Bonuskonto", A0, [KON, "+ anzeigen() : void", "+ gutschreiben(anzahl : int) : void", "+ berechneWert() : double", "+ einloesen(anzahl : int) : void"], { cap: "Klasse Bonuskonto mit Parametern und Rückgabewert" });
  const UML9 = uml("Bonuskonto", A0, [KON, "+ anzeigen() : void", "+ gutschreiben(anzahl : int) : void", "+ berechneWert() : double", "+ getPunkte() : int", "+ getKunde() : String", "+ setKunde(kunde : String) : void", "+ einloesen(anzahl : int) : void"], { cap: "Die fertige Klasse Bonuskonto" });
  const MAIN = "public static void main(String[] args)\n{";
  const CLASS_TEST = (kids) => ({ cls: "klasse", head: "public class BonusTest\n{", foot: "}", kids: [{ cls: "methode", head: MAIN, foot: "}", kids: kids }] });

  const sheets = {};
  const blatt = {};

  /* ===================== E07 Methoden ohne Parameter ===================== */
  sheets["12.1-E07"] = [{
    situation: "Frau Roth will jedes Bonuskonto gleich angezeigt sehen.",
    ziel: { e: "Am Ende der Lerneinheit können Sie eine Methode schreiben, die ein Bonuskonto anzeigt. Sie können die Methode an einem Objekt aufrufen.", s: "Am Ende der Lerneinheit können Sie Methoden ohne Parameter schreiben, sie an Objekten aufrufen und den Ablauf von Methodenaufrufen verfolgen." },
    ichkann: ["Ich kann die Teile eines [[Methodenkopf|Methodenkopfs]] benennen.", "Ich kann eine Methode an einem Objekt aufrufen: `k1.anzeigen();`", "Ich kann sagen, was eine Methode am Objekt verändert."],
    begriffe: ["Methode", "Methodenkopf", "Objekt", "Konstruktor"],
    bild: { cap: "Frau Roths Kontenliste: Jede Zeile von Hand. Geht das auch anders?" },
    einstieg: [
      mc("a", "a", L("Was macht ein Konstruktor?", "Welche Aufgabe hat ein Konstruktor?"), ["Er setzt beim Erzeugen die Startwerte.", "Er zeigt das Objekt an.", "Er löscht das Objekt."], 0),
      opn("b", "b", L("Frau Roth schreibt jede Zeile der Kontenliste von Hand. Was kann dabei schiefgehen?", "Frau Roth tippt jede Zeile der Kontenübersicht von Hand ab. Was kann dabei schiefgehen?"))],
    einstiegLsg: [ul(["a) Er setzt beim Erzeugen die Startwerte.", "b) Jede Zeile sieht anders aus, und beim Abtippen entstehen Fehler – zum Beispiel 430 statt 340 Punkte."])],
    info: [
      sec("Was ist eine Methode?", [
        p(L("Eine **Methode** ist eine Fähigkeit eines Objekts. Hier: Das Konto zeigt sich an.", "Eine **Methode** ist eine Fähigkeit, die jedes Objekt einer Klasse hat. Die Klasse `Bonuskonto` bekommt die Methode `anzeigen()`.")),
        code(KOPF + ANZ + "}", "Bonuskonto.java"),
        table(["**Teil**", "**Bedeutung**"], [["`public`", "von außen aufrufbar"], ["`void`", "gibt nichts zurück"], ["`anzeigen`", "der Name, ein Verb"], ["`()`", "braucht keine Werte von außen"], ["`{ … }`", "der Rumpf mit den Anweisungen"]]),
        box("merke", L("Eine Methode hat einen **Kopf** und einen **Rumpf**. Der Name ist ein Verb. Die Methode benutzt die Attribute ihres eigenen Objekts.", "Eine Methode besteht aus **Methodenkopf** und **Rumpf**. Methodennamen sind Verben. In der Methode benutzt man die Attribute des eigenen Objekts direkt."))]),
      sec("Eine Methode am Objekt aufrufen", [
        ANIM7,
        code(TEST7, "BonusTest.java", "Zweirad Brenner: 340 Punkte\nCafé Morgenrot: 120 Punkte"),
        box("achtung", L("Ohne Objekt geht es nicht: `anzeigen();` allein in main kennt Java nicht. Richtig ist `k1.anzeigen();`", "Ein Aufruf in main braucht immer ein Objekt und Klammern: `k1.anzeigen();` – nicht `anzeigen();` und nicht `k1.anzeigen;`")),
        box("tipp", "In ByteBach: Klicken Sie beim Beispiel auf **▶ Ausprobieren** und dann auf **▶ Ausführen**.")]),
      sec("Eine Methode kann Attribute ändern", [
        p(L("Neue Kunden bekommen 50 Punkte. Die Methode `willkommensbonusGeben()` erhöht dafür `punkte`.", "Jedes neue Konto bekommt 50 Willkommenspunkte: `willkommensbonusGeben()` erhöht das Attribut `punkte` des Objekts, an dem sie aufgerufen wird.")),
        code(WILLK, "weitere Methode in Bonuskonto"),
        code("Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\nk3.willkommensbonusGeben();\nk3.anzeigen();", "in main", "Blumenhaus Thelen: 50 Punkte"),
        p(L("Die Reihenfolge zählt: erst buchen, dann anzeigen.", "Die Aufrufe laufen von oben nach unten: erst buchen, dann anzeigen.")),
        UML7])],
    aufgaben: [
      T("A1", 1, "basis", "Den Methodenkopf lesen", 3, { vh: [1], x: L("Ziehen Sie jede Bedeutung zum passenden Teil von `public void anzeigen()`.", "Ordnen Sie jedem Teil des Methodenkopfs `public void anzeigen()` seine Bedeutung zu."), items: [
        zuordnen("a", null, null, [["`public`", "Andere Klassen dürfen die Methode aufrufen.", "public sagt, wer die Methode benutzen darf."], ["`void`", "Die Methode gibt nichts zurück.", "void heißt: kein Ergebnis zurück."], ["`anzeigen`", "der Name der Methode, ein Verb"], ["`()`", "Die Methode braucht keine Werte von außen.", "Leere Klammern: Es wird nichts mitgegeben."]],
          [{ x: "Die Methode erzeugt ein neues Objekt.", why: "Neue Objekte erzeugt `new` mit dem Konstruktor, nicht eine Methode wie anzeigen()." }])],
        tips: ["Schauen Sie in die Tabelle im ersten Informationsabschnitt.", "`public` → Andere Klassen dürfen die Methode aufrufen. `anzeigen` → der Name. Jetzt fehlen noch `void` und `()`.", "Nur `void` ist noch offen: Liefert `anzeigen()` ein Ergebnis zurück – oder tut sie nur etwas?"],
        solution: [ul(["`public`: Andere Klassen dürfen die Methode aufrufen.", "`void`: Die Methode gibt nichts zurück.", "`anzeigen`: der Name der Methode, ein Verb", "`()`: Die Methode braucht keine Werte von außen."])] }),
      T("A2", 2, "basis", "Die Methode anzeigen() zusammensetzen", 5, { vh: [3], x: L("Bauen Sie die Methode `anzeigen()` aus den Bausteinen. Drei Bausteine passen nicht.", "Setzen Sie die Methode `anzeigen()` aus den Bausteinen zusammen. Drei Bausteine sind Ablenker."), items: [
        puzzle("a", null, null, ["public void anzeigen()", "{", "    System.out.println(kunde + \": \" + punkte + \" Punkte\");", "}"],
          [{ x: "public anzeigen()", why: "Im Methodenkopf fehlt der Rückgabetyp. Eine Methode, die nichts zurückgibt, hat `void`." },
           { x: "    System.out.println(\"kunde: punkte Punkte\");", why: "In Anführungszeichen steht fester Text. Dann erscheint immer „kunde: punkte Punkte“ statt der Werte des Objekts." },
           { x: "public void anzeigen();", why: "Nach dem Methodenkopf steht kein Semikolon. Danach folgt der Rumpf in geschweiften Klammern." }],
          { label: "Methode in der Klasse Bonuskonto", head: "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n    // … Konstruktor …\n", foot: "}" })],
        tips: ["Eine Methode besteht aus Kopf und Rumpf. Der Rumpf steht in geschweiften Klammern.", [p("Das Gerüst:"), code("public ___ anzeigen()\n{\n    System.out.println(___);\n}")], [p("Fast fertig. Welcher println-Baustein zeigt die Werte des Objekts?"), code("public void anzeigen()\n{\n    System.out.println(___);\n}")]],
        solution: [code("public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}")] }),
      T("A3", 3, "basis", "Wo steht der Aufruf?", 5, { vh: [3], x: L("Frau Roth will das Konto von Zweirad Brenner sehen. Ziehen Sie die passenden Zeilen in main. Achten Sie auf die Reihenfolge.", "Frau Roth möchte das Konto von Zweirad Brenner sehen. Ziehen Sie die passenden Anweisungen in die main-Methode – in der richtigen Reihenfolge."), items: [
        schachteln("a", null, null, { cls: "datei", label: "Datei BonusTest.java", kids: [CLASS_TEST([{ zone: "main" }])] },
          [{ id: "main", label: "main-Methode", want: ["Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);", "k1.anzeigen();"], ord: true, ordWhy: "Erst muss das Objekt erzeugt werden, dann kann es sich anzeigen.", ph: "Anweisungen hierher ziehen" }],
          [{ id: "c1", x: "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);" }, { id: "c2", x: "k1.anzeigen();" },
           { id: "d1", x: "anzeigen();", why: "Ohne Objekt weiß Java nicht, welches Konto sich anzeigen soll. Richtig: `k1.anzeigen();`" },
           { id: "d2", x: "Bonuskonto.anzeigen();", why: "Die Methode gehört zu einem Objekt, nicht zur Klasse. Richtig: `k1.anzeigen();`" },
           { id: "d3", x: "public void anzeigen()", why: "Das ist ein Methodenkopf. Er steht in der Klasse Bonuskonto, nicht in main." }])],
        tips: ["Zuerst braucht main ein Objekt. Erst dann kann dieses Objekt etwas tun.", [p("Das Gerüst:"), code("Bonuskonto k1 = new Bonuskonto(___, ___);\n___.anzeigen();")], [p("Die erste Zeile steht schon. Welcher Aufruf folgt?"), code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n___")]],
        solution: [code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.anzeigen();", "in main", "Zweirad Brenner: 340 Punkte")] }),
      T("A4", 4, "basis", "Die Klasse Bonuskonto schreiben", 10, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie im Code-Fenster die Klasse `Bonuskonto` mit Attributen, Konstruktor und `anzeigen()`. Klicken Sie dann auf **🔍 Code prüfen**. ByteBach erzeugt ein Konto und ruft `anzeigen()` auf.", "Schreiben Sie im Code-Fenster die Klasse `Bonuskonto` aus der Information (Attribute, Konstruktor, `anzeigen()`). Mit **🔍 Code prüfen** erzeugt ByteBach ein Konto und ruft `anzeigen()` am Objekt auf."), items: [
        codeFb("Ihre Klasse Bonuskonto:", "", [ck("public\\s+class\\s+Bonuskonto\\b", "Klasse Bonuskonto", "Klassenkopf: public class Bonuskonto"), ck("public\\s+Bonuskonto\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)", "Konstruktor richtig", "Konstruktor: public Bonuskonto(String kunde, int punkte)"), ck("public\\s+void\\s+anzeigen\\s*\\(\\s*\\)", "Methode anzeigen()", "Methodenkopf: public void anzeigen()"), ck("println\\s*\\(\\s*kunde\\s*\\+", "Ausgabe beginnt mit dem Kunden", "Ausgabe: kunde + \": \" + punkte + \" Punkte\"")],
          [["public\\s+anzeigen\\s*\\(", "Im Methodenkopf fehlt `void`."], ["println\\s*\\(\\s*\"kunde", "In Anführungszeichen steht fester Text. Schreiben Sie `kunde` ohne Anführungszeichen, dann erscheint der Wert des Objekts."], ["anzeigen\\s*\\(\\s*\\)\\s*;\\s*\\n\\s*\\{", "Nach `public void anzeigen()` steht kein Semikolon."]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "Das Konto „Zweirad Brenner“ mit 340 Punkten lässt sich erzeugen.", "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);", "objs": {"k": {"kunde": "Zweirad Brenner", "punkte": 340}}}, {"t": "`anzeigen()` zeigt: Zweirad Brenner: 340 Punkte", "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.anzeigen();", "expect": "Zweirad Brenner: 340 Punkte"}] })],
        tips: ["Attribute und Konstruktor stehen in der Information. Die Methode kommt unter den Konstruktor, vor die letzte Klammer.",
          [p("Das Gerüst:"), code("public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        ___\n    }\n}")],
          [p("Nur noch die Ausgabe fehlt. Sie setzt Text und Attribute mit + zusammen:"), code("System.out.println(___ + \": \" + ___ + \" Punkte\");")]],
        tip3s: [p("Nur noch die Ausgabe fehlt. Sie verbindet die beiden Attribute mit festem Text, zum Beispiel „: “ und „ Punkte“.")],
        solution: [code(KOPF + ANZ + "}")] }),
      T("A5", 5, "standard", "Ablauf verfolgen: der Willkommensbonus", 6, { vh: [1], x: L("Was steht im Terminal? Schreiben Sie jede Zeile auf.", "Notieren Sie die Ausgabe Zeile für Zeile."), blocks: [code(WILLK.trim(), "in Bonuskonto"), code("Bonuskonto k = new Bonuskonto(\"Café Morgenrot\", 120);\nk.anzeigen();\nk.willkommensbonusGeben();\nk.anzeigen();", "in main")], items: [
        { id: "a", type: "predict", q: "Ausgabe:", lines: ["Café Morgenrot: 120 Punkte", "Café Morgenrot: 170 Punkte"],
          fb: [["120 Punkte\\s*\\n.*120 Punkte", "willkommensbonusGeben() ändert das Attribut punkte. Beim zweiten anzeigen() sind es 50 Punkte mehr."], ["^\\s*Café Morgenrot: 170", "Beim ersten anzeigen() ist der Bonus noch nicht gebucht. Die Aufrufe laufen von oben nach unten."], ["Punkte[^\\n]*\\n[^\\n]*Punkte[^\\n]*\\n\\s*\\S", "Es gibt nur zwei Ausgaben: willkommensbonusGeben() gibt selbst nichts aus."]] }],
        tips: ["Gehen Sie die vier Zeilen in main von oben nach unten durch. Nur anzeigen() schreibt etwas ins Terminal.", "Zeile 1 erzeugt das Konto mit 120 Punkten. Zeile 2 gibt aus: `Café Morgenrot: 120 Punkte`. Was macht Zeile 3 mit den Punkten?", "Erste Ausgabe: `Café Morgenrot: 120 Punkte`. Nach willkommensbonusGeben() hat das Konto 120 + 50 Punkte. Wie lautet die zweite Ausgabe?"],
        solution: [out("Café Morgenrot: 120 Punkte\nCafé Morgenrot: 170 Punkte")] }),
      T("A6", 6, "standard", "Die Kontenübersicht für Frau Roth", 12, { vh: [3], pc: true, produkt: true, x: L("Nehmen Sie die Klasse Bonuskonto aus der Information oder aus Aufgabe 4. Ergänzen Sie die Methode `willkommensbonusGeben()`. Schreiben Sie dann `BonusTest`: drei Konten (Zweirad Brenner 340, Café Morgenrot 120, Blumenhaus Thelen 0). Blumenhaus Thelen ist neu und bekommt den Bonus. Dann zeigen sich alle drei an.", "Ergänzen Sie `willkommensbonusGeben()` in der Klasse Bonuskonto (aus der Information oder aus Aufgabe 4). Schreiben Sie dann die Klasse `BonusTest`: Sie erzeugt die Konten Zweirad Brenner (340), Café Morgenrot (120) und Blumenhaus Thelen (0), bucht für den Neukunden Blumenhaus Thelen den Willkommensbonus und zeigt alle drei Konten an."), items: [
        codeFb("Ihre Klasse BonusTest:", "", [ck("new\\s+Bonuskonto\\s*\\([^)]*\\)[\\s\\S]*new\\s+Bonuskonto\\s*\\([^)]*\\)[\\s\\S]*new\\s+Bonuskonto", "drei Konten erzeugt", "Erzeugen Sie drei Konten mit new."), ck("\\w+\\.willkommensbonusGeben\\s*\\(\\s*\\)\\s*;", "Bonus am Objekt gebucht", "Aufruf: k3.willkommensbonusGeben();"), ck("\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;", "drei Konten angezeigt", "Jedes Konto ruft anzeigen() auf: k1.anzeigen(); …")],
          [["(^|[;{}\\s])anzeigen\\s*\\(\\s*\\)\\s*;", "Ein Aufruf in main braucht ein Objekt: `k1.anzeigen();`"], ["\\.anzeigen\\s*;", "Beim Aufruf fehlen die Klammern: `k1.anzeigen();`"], ["Blumenhaus Thelen\"\\s*,\\s*50", "Starten Sie Blumenhaus Thelen mit 0 Punkten. Die 50 Punkte bucht willkommensbonusGeben()."]],
          { out: "Zweirad Brenner: 340 Punkte\nCafé Morgenrot: 120 Punkte\nBlumenhaus Thelen: 50 Punkte" })],
        tips: ["Die Klasse Bonuskonto steht in der Information. In main brauchen Sie: drei Objekte erzeugen, einmal den Bonus buchen, dreimal anzeigen.",
          [p("Das Gerüst:"), code("public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = ___;\n        Bonuskonto k3 = ___;\n        ___.willkommensbonusGeben();\n        k1.anzeigen();\n        ___\n    }\n}")],
          [p("Fast fertig. Welches Konto bekommt den Bonus?"), code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nBonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\nBonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n___.willkommensbonusGeben();\nk1.anzeigen();\nk2.anzeigen();\nk3.anzeigen();")]],
        tip3s: [p("Erzeugen Sie die drei Konten wie k1. Dann bekommt der Neukunde den Bonus, und alle drei rufen anzeigen() auf.")],
        solution: [code("public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n        k3.willkommensbonusGeben();\n        k1.anzeigen();\n        k2.anzeigen();\n        k3.anzeigen();\n    }\n}")] }),
      T("A7", 7, "experte", "Methoden rufen Methoden auf", 6, { vh: [1], x: L("Was steht im Terminal?", "Notieren Sie die vollständige Ausgabe und erklären Sie den Ablauf."), blocks: [code("public void zeigeLinie()\n{\n    System.out.println(\"----------\");\n}\n\npublic void anzeigenMitLinie()\n{\n    zeigeLinie();\n    anzeigen();\n    zeigeLinie();\n}\n// in main:\nBonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.willkommensbonusGeben();\nk.anzeigenMitLinie();")], items: [
        { id: "a", type: "predict", q: "Ausgabe:", lines: ["----------", "Zweirad Brenner: 390 Punkte", "----------"], fb: [["340 Punkte", "Vor anzeigenMitLinie() wurde schon der Willkommensbonus gebucht: 340 + 50."]] },
        opn("b", null, "Warum steht in `anzeigenMitLinie()` nur `zeigeLinie();` und nicht `k.zeigeLinie();`?", { core: false })],
        tips: ["Folgen Sie den Sprüngen: main → anzeigenMitLinie() → zeigeLinie() → zurück → anzeigen() → zurück …", "Erst wird der Bonus gebucht. Dann ruft anzeigenMitLinie() nacheinander drei Methoden auf.", "Die erste und die letzte Zeile sind Linien. Was steht dazwischen – mit wie vielen Punkten?"],
        solution: [out("----------\nZweirad Brenner: 390 Punkte\n----------"), p("b) Innerhalb der Klasse ruft man eigene Methoden ohne Objekt auf. Sie gelten automatisch für dasselbe Objekt (this).")] }),
      T("A8", 8, "experte", "Kurzanzeige für die Kundenkarte", 8, { vh: [2, 3], pc: true, x: L("Auf der Kundenkarte ist wenig Platz. Schreiben Sie `anzeigenKurz()`. Sie zeigt nur die Punkte, zum Beispiel `340 P.` Ergänzen Sie auch die Zeile im Klassendiagramm.", "Auf der Kundenkarte ist wenig Platz. Schreiben Sie die Methode `anzeigenKurz()`, die nur den Punktestand ausgibt (zum Beispiel `340 P.`), und ergänzen Sie das Klassendiagramm."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+void\\s+anzeigenKurz\\s*\\(\\s*\\)", "Methodenkopf richtig", "public void anzeigenKurz()"), ck("println\\s*\\(\\s*punkte\\s*\\+\\s*\" P\\.\"\\s*\\)", "Ausgabe richtig", "System.out.println(punkte + \" P.\");")], [], { out: "340 P." }),
        fld("b", "b", "Wie lautet die Zeile im Klassendiagramm?", { accept: ["+ anzeigenKurz() : void", "+anzeigenKurz():void", "+ anzeigenKurz(): void"], fb: [["^[^+]", "In UML beginnt eine öffentliche Methode mit +."], ["void\\s+anzeigenKurz", "In UML steht der Rückgabetyp hinten: `+ anzeigenKurz() : void`"]] })],
        tips: ["Wie anzeigen(), nur ohne den Kundennamen.", [code("public void anzeigenKurz()\n{\n    System.out.println(___ + \" P.\");\n}"), p("UML: Sichtbarkeit, Name, Klammern, Doppelpunkt, Rückgabetyp.")], [p("Methode fertig bis auf den Inhalt der Ausgabe. UML:"), code("+ anzeigenKurz() : void")]],
        solution: [code("public void anzeigenKurz()\n{\n    System.out.println(punkte + \" P.\");\n}"), p("UML: `+ anzeigenKurz() : void`")] })],
    quiz: [
      mq("Was bedeutet `void` im Methodenkopf?", ["Die Methode gibt nichts zurück.", "Die Methode ist privat.", "Die Methode hat Parameter.", "Die Methode ist fehlerhaft."], 0, "void: kein Rückgabewert."),
      mq("Wie ruft man `anzeigen()` am Objekt k2 auf?", ["k2.anzeigen();", "anzeigen(k2);", "Bonuskonto.anzeigen();", "k2 = anzeigen();"], 0, "objekt.methode();"),
      mq("Ein Konto hat 120 Punkte. Was zeigt es nach `k.willkommensbonusGeben();` und `k.anzeigen();`?", ["170 Punkte", "120 Punkte", "50 Punkte", "nichts"], 0, "Die Methode erhöht punkte um 50."),
      mq("Wie steht `anzeigen()` im Klassendiagramm?", ["+ anzeigen() : void", "- anzeigen : void", "anzeigen()", "+ void anzeigen"], 0, "Sichtbarkeit, Name, Klammern, Rückgabetyp.")],
    reflexion: { q: "Was ist für Frau Roth besser, seit jedes Bonuskonto die Methode anzeigen() hat?", a: "Alle Konten sehen gleich aus, und niemand muss die Zeilen mehr abtippen. Eine Änderung am Format macht man nur an einer Stelle." }
  }, LK("Die Lernenden schreiben parameterlose Methoden für die Klasse Bonuskonto, rufen sie an Objekten auf und verfolgen, wie eine Methode ein Attribut verändert.",
    ablaufK(true, "Erste Lerneinheit der Reihe: Gesamthandlung gemeinsam lesen, Frau Roths Kontenliste mit dem Minus-Konto zeigen. Dann: Wie oft tippt Frau Roth dieselbe Art Zeile ab?", "Methode als Fähigkeit, Methodenkopf, Aufruf am Objekt, Methode ändert Attribut (Willkommensbonus).", "Basis: Aufgaben 1–4 (Zuordnen, Puzzle, Schachteln, Klasse schreiben). Standard: 5 und 6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 4, sonst Aufgabe 6), Fehler der Stunde (Aufruf ohne Objekt), Kernsatz, Blitzcheck, Exit-Ticket."),
    "void vergessen. Aufruf ohne Objekt in main (anzeigen(); statt k1.anzeigen();). Klammern beim Aufruf vergessen. Attributnamen in Anführungszeichen (\"kunde\") geben festen Text aus.", { vorbereitung: "LFD. Programmiert wird im Code-Fenster von ByteBach (BlueJ-Anleitungen: BlueJ-Ecke). Die Klasse Bonuskonto wächst von Lerneinheit zu Lerneinheit mit. Wer Aufgabe 4 nicht schafft, übernimmt die Klasse aus der Information." })];

  /* ===================== E08 Parameter und Rückgabewerte ===================== */
  sheets["12.1-E08"] = [{
    situation: "Frau Roth will Punkte buchen und den Wert in Euro sehen.",
    ziel: { e: "Am Ende der Lerneinheit können Sie einer Methode einen Wert mitgeben (Parameter). Sie können eine Methode schreiben, die ein Ergebnis zurückgibt.", s: "Am Ende der Lerneinheit können Sie Methoden mit Parametern und mit Rückgabewert schreiben und beim Aufruf Argument, Parameter und Rückgabewert unterscheiden." },
    ichkann: ["Ich kann einer Methode beim Aufruf einen Wert mitgeben: `k1.gutschreiben(200);`", "Ich kann eine Methode mit `return` schreiben.", "Ich kann Parameter und Argument unterscheiden."],
    begriffe: ["Parameter", "Argument", "Rückgabewert", "Methode"],
    bild: { cap: "Mal 200 Punkte, mal 25: Das Konto soll mit jeder Zahl zurechtkommen." },
    einstieg: [
      mc("a", "a", L("Was macht `k1.anzeigen();`?", "Was bewirkt der Aufruf `k1.anzeigen();`?"), ["Das Objekt k1 führt seine Methode anzeigen aus.", "Es erzeugt ein neues Konto.", "Es löscht das Konto k1."], 0),
      opn("b", "b", L("Zweirad Brenner bekommt 200 Punkte für eine Schulung. Café Morgenrot bekommt 25 Punkte. Warum reicht dafür eine Methode wie willkommensbonusGeben() nicht?", "Zweirad Brenner soll 200 Punkte für eine Schulung bekommen, Café Morgenrot 25 Punkte für eine Bestellung. Warum reicht dafür eine Methode wie willkommensbonusGeben() nicht aus?"))],
    einstiegLsg: [ul(["a) Das Objekt k1 führt seine Methode anzeigen aus.", "b) willkommensbonusGeben() bucht immer genau 50 Punkte. Die Anzahl muss sich aber jedes Mal ändern lassen."])],
    info: [
      sec("Parameter: einer Methode einen Wert mitgeben", [
        p(L("Die Methode `gutschreiben` soll verschieden viele Punkte buchen. Die Anzahl gibt man beim Aufruf mit. In der Methode heißt dieser Wert **Parameter**.", "Die Methode `gutschreiben` soll beliebig viele Punkte buchen. Die Anzahl gibt man beim Aufruf mit. Im Methodenkopf steht dafür ein **Parameter**: eine Variable mit Datentyp und Name.")),
        code(GUT.trim(), "in Bonuskonto"),
        code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\nk1.anzeigen();", "in main", "Zweirad Brenner: 540 Punkte"),
        table(["**Begriff**", "**Wo?**", "**Beispiel**"], [["Parameter", "im Methodenkopf", "`int anzahl`"], ["Argument", "beim Aufruf", "`200` in `k1.gutschreiben(200);`"]]),
        box("merke", L("Beim Aufruf wird das **Argument** in den **Parameter** kopiert. Aus `k1.gutschreiben(200);` wird in der Methode `anzahl = 200`.", "Beim Aufruf wird das **Argument** (200) in den **Parameter** (`anzahl`) kopiert. Datentyp und Anzahl müssen passen: `gutschreiben(int anzahl)` braucht genau eine ganze Zahl."))]),
      sec("Rückgabewert: eine Methode liefert ein Ergebnis", [
        p(L("10 Punkte sind 1 Euro wert. Die Methode `berechneWert()` rechnet den Wert aus und gibt ihn mit `return` zurück.", "10 Punkte sind 1 Euro wert. Die Methode `berechneWert()` berechnet den Wert in Euro und liefert ihn mit `return` an die Aufrufstelle zurück. Statt `void` steht im Kopf der **Rückgabetyp** `double`.")),
        code(WERT.trim(), "in Bonuskonto"),
        code("double wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");", "in main", "Wert: 54.0 Euro"),
        table(["", "**void-Methode**", "**Methode mit Rückgabewert**"], [["Beispiel", "`gutschreiben(int anzahl)`", "`berechneWert()`"], ["tut …", "etwas (Punkte buchen)", "rechnet und liefert ein Ergebnis"], ["return", "kein return nötig", "`return wert;` ist Pflicht"], ["Aufruf", "`k1.gutschreiben(200);`", "`double wert = k1.berechneWert();`"]]),
        box("achtung", L("`punkte / 10` rechnet mit ganzen Zahlen: 345 / 10 ergibt 34. Schreiben Sie `10.0`, dann ergibt es 34.5.", "Zwei ganze Zahlen teilt Java ganzzahlig: `345 / 10` ergibt 34. Mit `punkte / 10.0` entsteht die Kommazahl 34.5."))]),
      sec("Punkte einlösen", [
        p(L("Kunden können Punkte einlösen. Dann werden Punkte abgezogen. Auch hier gibt man die Anzahl mit.", "Kunden lösen Punkte gegen Schulungsstunden oder Gutscheine ein. Die Methode `einloesen(int anzahl)` zieht die Punkte ab – wieder mit einem Parameter.")),
        code(EINL_ALT.trim(), "in Bonuskonto"),
        box("achtung", "Diese Methode prüft noch nichts. Wer mehr einlöst, als da ist, landet im Minus – genau wie bei Blumenhaus Thelen. Das lösen wir in der nächsten Lerneinheit."),
        UML8])],
    aufgaben: [
      T("A1", 1, "basis", "Parameter und Argument finden", 3, { vh: [1], x: L("Markieren Sie den Parameter im Methodenkopf und das Argument im Aufruf.", "Markieren Sie im Methodenkopf den Parameter und im Aufruf das Argument."), items: [
        markieren("a", null, null, "public void gutschreiben(int ⟪anzahl⟫)\n{\n    punkte = punkte + anzahl;\n}\n\n// in main:\nk1.gutschreiben(⟪200⟫);",
          { anzahl: "Hier wird der Parameter nur benutzt. Gesucht ist die Stelle, wo er festgelegt wird: im Methodenkopf.", punkte: "punkte ist ein Attribut, kein Parameter.", int: "int ist der Datentyp. Markieren Sie den Namen des Parameters.", gutschreiben: "Das ist der Name der Methode.", k1: "k1 ist das Objekt, an dem die Methode aufgerufen wird." }, { hilfe: "Klicken Sie zwei Stellen an: den Parameter und das Argument." })],
        tips: ["Der Parameter steht im Methodenkopf in den Klammern. Das Argument steht beim Aufruf in den Klammern.", "Im Kopf `gutschreiben(int anzahl)`: Datentyp `int`, Name `anzahl`. Markiert wird der Name.", "Den Parameter haben Sie. Welcher Wert steht beim Aufruf `k1.gutschreiben(…)` in den Klammern?"],
        solution: [p("Parameter: `anzahl` im Methodenkopf. Argument: `200` beim Aufruf.")] }),
      T("A2", 2, "basis", "Lücken füllen: gutschreiben und berechneWert", 5, { vh: [3], x: L("Ziehen Sie die passenden Bausteine in die Lücken. Nicht alle passen.", "Füllen Sie die Lücken mit den passenden Bausteinen. Einige Bausteine sind Ablenker."), items: [
        dgaps("a", null, null, "public void gutschreiben(⟦⟧ anzahl)\n{\n    punkte = punkte + ⟦⟧;\n}\n\npublic ⟦⟧ berechneWert()\n{\n    ⟦⟧ punkte / 10.0;\n}", ["int", "anzahl", "double", "return"],
          [{ x: "void", why: "void heißt: nichts zurück. berechneWert() liefert aber einen Wert." }, { x: "200", why: "200 ist ein Argument beim Aufruf. Im Methodenrumpf steht der Name des Parameters." }, { x: "String", why: "Punkte sind ganze Zahlen: int." }, { x: "println", why: "println gibt nur etwas aus. Zurückgeben heißt return." }])],
        tips: ["Ein Parameter braucht einen Datentyp. Eine Methode mit Ergebnis braucht einen Rückgabetyp und return.", [p("Zwei Lücken sind schon gefüllt:"), code("public void gutschreiben(int anzahl)\n{\n    punkte = punkte + ___;\n}\n\npublic ___ berechneWert()\n{\n    return punkte / 10.0;\n}")], [p("Nur noch eine Lücke ist offen. Welcher Typ hat das Ergebnis 54.0?"), code("public ___ berechneWert()")]],
        solution: [code("public void gutschreiben(int anzahl)\n{\n    punkte = punkte + anzahl;\n}\n\npublic double berechneWert()\n{\n    return punkte / 10.0;\n}")] }),
      T("A3", 3, "basis", "Buchen und Wert ausgeben", 5, { vh: [3], x: L("Zweirad Brenner hat 340 Punkte und bekommt 200 dazu. Danach soll der Wert erscheinen. Bauen Sie main aus den Bausteinen.", "Zweirad Brenner hat 340 Punkte und bekommt 200 Punkte für eine Schulung. Danach soll der Wert in Euro erscheinen. Setzen Sie main aus den Bausteinen zusammen."), items: [
        puzzle("a", null, null, ["Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);", "k1.gutschreiben(200);", "double wert = k1.berechneWert();", "System.out.println(\"Wert: \" + wert + \" Euro\");"],
          [{ x: "k1.gutschreiben();", why: "gutschreiben braucht ein Argument: Wie viele Punkte? `k1.gutschreiben(200);`" }, { x: "int wert = k1.berechneWert();", why: "berechneWert() liefert eine Kommazahl. Die Variable braucht den Typ double." }, { x: "k1.berechneWert(200);", why: "berechneWert() hat keinen Parameter. Die Klammern bleiben leer." }],
          { label: "main-Methode", head: MAIN, foot: "}", ordWhy: "Erst buchen, dann den Wert berechnen und ausgeben." })],
        tips: ["Ablauf: Konto erzeugen → Punkte buchen → Wert berechnen und speichern → ausgeben.", [p("Das Gerüst:"), code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(___);\n___ wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");")], [p("Fast fertig. Welcher Datentyp passt zum Ergebnis von berechneWert()?"), code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\n___ wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");")]],
        solution: [code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\ndouble wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");", "in main", "Wert: 54.0 Euro")] }),
      T("A4", 4, "basis", "Bonuskonto erweitern", 10, { vh: [3], pc: true, produkt: true, x: L("Ergänzen Sie in Bonuskonto `gutschreiben(int anzahl)` und `berechneWert()`. Klicken Sie dann auf **🔍 Code prüfen**: ByteBach schreibt 200 Punkte gut und berechnet den Wert.", "Ergänzen Sie die Klasse Bonuskonto um `gutschreiben(int anzahl)` und `berechneWert()`. Mit **🔍 Code prüfen** testet ByteBach: erst 200 Punkte gutschreiben, dann den Wert berechnen."), items: [
        codeFb("Ihre neuen Methoden:", "", [ck("public\\s+void\\s+gutschreiben\\s*\\(\\s*int\\s+\\w+\\s*\\)", "gutschreiben(int …)", "public void gutschreiben(int anzahl)"), ck("punkte\\s*=\\s*punkte\\s*\\+\\s*\\w+\\s*;|punkte\\s*\\+=\\s*\\w+\\s*;", "Punkte werden addiert", "punkte = punkte + anzahl;"), ck("public\\s+double\\s+berechneWert\\s*\\(\\s*\\)", "berechneWert() mit Rückgabetyp double", "public double berechneWert()"), ck("return\\s+punkte\\s*/\\s*10\\.0\\s*;", "return mit 10.0", "return punkte / 10.0;")],
          [["public\\s+void\\s+berechneWert", "berechneWert() liefert einen Wert. Statt `void` steht dort `double`."], ["return\\s+punkte\\s*/\\s*10\\s*;", "`punkte / 10` rechnet mit ganzen Zahlen: 345 / 10 ergibt 34. Schreiben Sie `10.0`."], ["gutschreiben\\s*\\(\\s*\\)", "Der Methodenkopf braucht einen Parameter: `gutschreiben(int anzahl)`."], ["println\\s*\\(\\s*punkte\\s*/", "berechneWert() soll den Wert zurückgeben, nicht ausgeben: `return punkte / 10.0;`"]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "`gutschreiben(200)` erhöht 340 auf 540 Punkte.", "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.gutschreiben(200);", "objs": {"k": {"punkte": 540}}}, {"t": "`berechneWert()` liefert danach 54.0", "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.gutschreiben(200);\nSystem.out.println(k.berechneWert());", "expect": "54.0"}] })],
        tips: ["Die beiden Methoden stehen in der Information. Sie kommen unter anzeigen(), vor die letzte Klammer.", [p("Das Gerüst:"), code("public void gutschreiben(int anzahl)\n{\n    punkte = ___;\n}\n\npublic ___ berechneWert()\n{\n    ___ punkte / 10.0;\n}")], [p("Fast fertig:"), code("public void gutschreiben(int anzahl)\n{\n    punkte = punkte + anzahl;\n}\n\npublic double berechneWert()\n{\n    ___\n}")]],
        tip3s: [p("gutschreiben ist fertig wie in der Information. In berechneWert() fehlt noch die Zeile, die das Ergebnis zurückgibt.")],
        solution: [code(GUT.trim() + "\n\n" + WERT.trim())] }),
      T("A5", 5, "standard", "Kontostand verfolgen", 6, { vh: [1], x: L("Was steht nach jeder Zeile in `punkte`? Was gibt die letzte Methode zurück?", "Verfolgen Sie den Wert von `punkte` nach jeder Anweisung und notieren Sie den Rückgabewert."), items: [
        { id: "a", type: "trace", head: ["Anweisung in main", "punkte danach", "Rückgabewert"], rows: [["Bonuskonto k = new Bonuskonto(\"Café Morgenrot\", 120);", "120", "=–"], ["k.gutschreiben(30);", "150", "=–"], ["k.einloesen(45);", "105", "=–"], ["double w = k.berechneWert();", "105", "10.5"]] }],
        tips: ["gutschreiben addiert, einloesen zieht ab, berechneWert ändert nichts und rechnet nur.", "Nach dem Konstruktor: 120. Nach gutschreiben(30): 150. Weiter geht es mit einloesen(45).", "punkte: 120, 150, 105, 105. Wie viel Euro sind 105 Punkte (punkte / 10.0)?"],
        solution: [table(["Anweisung", "punkte", "Rückgabe"], [["new … 120", "120", "–"], ["gutschreiben(30)", "150", "–"], ["einloesen(45)", "105", "–"], ["berechneWert()", "105", "10.5"]])] }),
      T("A6", 6, "standard", "Frau Roths Buchungen der Woche", 12, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie `BonusTest` für diese Buchungen: Zweirad Brenner hat 340 Punkte. Er bekommt 200 für eine Schulung und löst 100 ein. Zeigen Sie das Konto und den Wert an.", "Die Methode `einloesen(int anzahl)` (aus der Information) steht schon in `Bonuskonto`. Schreiben Sie `BonusTest` für die Buchungen der Woche: Zweirad Brenner startet mit 340 Punkten, bekommt 200 Punkte für eine Schulung und löst 100 Punkte ein. Danach zeigen Sie Konto und Wert in Euro an."), items: [
        codeFb("Ihre Klasse BonusTest:", "", [ck("new\\s+Bonuskonto\\s*\\(\\s*\"Zweirad Brenner\"\\s*,\\s*340\\s*\\)", "Konto mit 340 Punkten", "new Bonuskonto(\"Zweirad Brenner\", 340)"), ck("\\.gutschreiben\\s*\\(\\s*200\\s*\\)", "200 Punkte gutgeschrieben", "k1.gutschreiben(200);"), ck("\\.einloesen\\s*\\(\\s*100\\s*\\)", "100 Punkte eingelöst", "k1.einloesen(100);"), ck("\\.berechneWert\\s*\\(\\s*\\)", "Wert berechnet", "double wert = k1.berechneWert();")],
          [["\\.gutschreiben\\s*\\(\\s*\\)", "gutschreiben braucht ein Argument: `k1.gutschreiben(200);`"], ["int\\s+\\w+\\s*=\\s*\\w+\\.berechneWert", "berechneWert() liefert double, nicht int."], ["^\\s*\\w+\\.berechneWert\\s*\\(\\s*\\)\\s*;", "Das Ergebnis von berechneWert() geht so verloren. Speichern oder ausgeben Sie es."]],
          { out: "Zweirad Brenner: 440 Punkte\nWert: 44.0 Euro" })],
        tips: ["Vier Schritte: Konto erzeugen, gutschreiben, einloesen, dann anzeigen und den Wert ausgeben.", [p("Das Gerüst:"), code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(___);\nk1.___(100);\nk1.anzeigen();\ndouble wert = ___;\nSystem.out.println(\"Wert: \" + wert + \" Euro\");")], [p("Fast fertig. Wie kommt der Wert in die Variable?"), code("Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\nk1.einloesen(100);\nk1.anzeigen();\ndouble wert = ___;\nSystem.out.println(\"Wert: \" + wert + \" Euro\");")]],
        tip3s: [p("Die Buchungen stehen schon. Rufen Sie noch berechneWert() am Konto auf und speichern Sie das Ergebnis in einer double-Variablen.")],
        solution: [code("public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        k1.gutschreiben(200);\n        k1.einloesen(100);\n        k1.anzeigen();\n        double wert = k1.berechneWert();\n        System.out.println(\"Wert: \" + wert + \" Euro\");\n    }\n}", null, "Zweirad Brenner: 440 Punkte\nWert: 44.0 Euro")] }),
      T("A7", 7, "experte", "Reicht es für eine Schulung?", 6, { vh: [2, 3], pc: true, x: L("Eine Schulungsstunde kostet 250 Punkte. Schreiben Sie `reichtFuer(int anzahl)`. Sie gibt `true` zurück, wenn genug Punkte da sind.", "Eine Schulungsstunde kostet 250 Punkte. Schreiben Sie die Methode `reichtFuer(int anzahl)`, die `true` liefert, wenn das Konto mindestens so viele Punkte hat, sonst `false`."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+boolean\\s+reichtFuer\\s*\\(\\s*int\\s+\\w+\\s*\\)", "Methodenkopf mit boolean und Parameter", "public boolean reichtFuer(int anzahl)"), ck("return\\s+punkte\\s*>=\\s*\\w+\\s*;", "Vergleich mit >=", "return punkte >= anzahl;")], [["return\\s+punkte\\s*>\\s*\\w+", "Mit > reicht es bei genau 250 Punkten nicht. „Mindestens“ heißt >=."]]),
        fld("b", "b", "Was liefert `k.reichtFuer(250)` bei einem Konto mit 250 Punkten?", { accept: ["true"], fb: [["false", "Bei genau 250 Punkten reicht es: 250 >= 250 ist true."]] })],
        tips: ["Ein Vergleich wie `a >= b` ist selbst schon true oder false. Den kann man direkt zurückgeben.", [code("public boolean reichtFuer(int anzahl)\n{\n    return ___;\n}")], [p("Vergleichen Sie punkte mit anzahl. Welcher Vergleichsoperator bedeutet „mindestens“?"), code("return punkte ___ anzahl;")]],
        solution: [code("public boolean reichtFuer(int anzahl)\n{\n    return punkte >= anzahl;\n}"), p("b) true")] }),
      T("A8", 8, "experte", "Punkte übertragen", 8, { vh: [2, 3], pc: true, x: L("Ein Kunde verschenkt Punkte an einen anderen Kunden. Schreiben Sie `uebertragen(Bonuskonto ziel, int anzahl)`.", "Kunden dürfen Punkte an andere Kunden verschenken. Schreiben Sie `uebertragen(Bonuskonto ziel, int anzahl)`: Die Punkte werden hier abgezogen und dem Zielkonto gutgeschrieben."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+void\\s+uebertragen\\s*\\(\\s*Bonuskonto\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)", "zwei Parameter", "public void uebertragen(Bonuskonto ziel, int anzahl)"), ck("\\w+\\.gutschreiben\\s*\\(\\s*\\w+\\s*\\)", "Zielkonto bekommt die Punkte", "ziel.gutschreiben(anzahl);"), ck("einloesen\\s*\\(\\s*\\w+\\s*\\)|punkte\\s*=\\s*punkte\\s*-", "Punkte werden hier abgezogen", "einloesen(anzahl);")], [["ziel\\.punkte", "Auf `ziel.punkte` darf man von außen nicht zugreifen. Nutzen Sie `ziel.gutschreiben(anzahl);`"]])],
        tips: ["Die Methode bekommt zwei Werte mit: das Zielkonto und die Anzahl. Nutzen Sie vorhandene Methoden.", [code("public void uebertragen(Bonuskonto ziel, int anzahl)\n{\n    ___(anzahl);\n    ziel.___(anzahl);\n}")], [p("Abziehen ist fertig. Wer bekommt die Punkte?"), code("public void uebertragen(Bonuskonto ziel, int anzahl)\n{\n    einloesen(anzahl);\n    ___\n}")]],
        solution: [code("public void uebertragen(Bonuskonto ziel, int anzahl)\n{\n    einloesen(anzahl);\n    ziel.gutschreiben(anzahl);\n}")] })],
    quiz: [
      mq("Was ist in `k1.gutschreiben(200);` das Argument?", ["200", "gutschreiben", "k1", "anzahl"], 0, "Das Argument steht beim Aufruf in den Klammern."),
      mq("Was macht `return` in einer Methode?", ["Es liefert das Ergebnis zurück und beendet die Methode.", "Es startet die Methode neu.", "Es gibt etwas im Terminal aus.", "Es löscht das Objekt."], 0, "return liefert den Wert an die Aufrufstelle."),
      mq("Welcher Methodenkopf passt zu `double w = k1.berechneWert();`?", ["public double berechneWert()", "public void berechneWert()", "public double berechneWert(double w)", "public int berechneWert()"], 0, "Rückgabetyp double, keine Parameter."),
      mq("Was ergibt `345 / 10` in Java?", ["34", "34.5", "35", "3.45"], 0, "Ganze Zahlen werden ganzzahlig geteilt.")],
    reflexion: { q: "Erklären Sie an `k1.gutschreiben(200)` und `k1.berechneWert()` den Unterschied zwischen Parameter und Rückgabewert.", a: "Bei gutschreiben geht ein Wert in die Methode hinein (Argument 200 → Parameter anzahl). Bei berechneWert kommt ein Ergebnis aus der Methode heraus (return)." }
  }, LK("Die Lernenden schreiben Methoden mit Parametern und mit Rückgabewert und unterscheiden Argument, Parameter und Rückgabewert.",
    ablaufK(false, "Frau Roths Buchungsliste: 200 Punkte hier, 25 Punkte dort – eine Methode für alle Anzahlen?", "Parameter und Argument, Rückgabetyp und return, Ganzzahldivision (10.0).", "Basis: Aufgaben 1–4. Standard: 5 und 6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (void mit return), Kernsatz, Blitzcheck, Exit-Ticket."),
    "void trotz return. return vergessen. Datentyp beim Parameter vergessen. Aufruf ohne Argument. `punkte / 10` statt `10.0`. Ergebnis berechnet, aber nicht gespeichert oder ausgegeben.")];

  /* ===================== E09 Getter, Setter, Datenkapselung ===================== */
  sheets["12.1-E09"] = [{
    situation: "Bei Blumenhaus Thelen steht das Konto im Minus.",
    ziel: { e: "Am Ende der Lerneinheit können Sie Attribute mit private schützen. Sie können Getter schreiben. Und Sie können eine Methode schreiben, die falsche Werte ablehnt.", s: "Am Ende der Lerneinheit können Sie Attribute kapseln, Getter und Setter schreiben und Methoden so bauen, dass sie unzulässige Werte ablehnen." },
    ichkann: ["Ich kann erklären, warum Attribute `private` sind.", "Ich kann einen Getter schreiben: `getPunkte()`.", "Ich kann eine Methode schreiben, die zu hohe Werte ablehnt."],
    begriffe: ["Datenkapselung", "Getter", "Setter", "private"],
    bild: { cap: "Die Punkte sollen sicher sein, auch vor einer schnellen „Reparatur“." },
    einstieg: [
      mc("a", "a", L("Was liefert `k1.berechneWert()` bei 340 Punkten?", "Welchen Wert liefert `k1.berechneWert()` bei einem Konto mit 340 Punkten?"), ["34.0", "340", "3.4", "nichts"], 0),
      opn("b", "b", L("Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst. Was steht jetzt im Konto? Was hätte passieren sollen?", "Blumenhaus Thelen hatte 120 Punkte und hat 300 Punkte eingelöst. Welcher Kontostand entsteht, und was hätte das Programm tun sollen?"))],
    einstiegLsg: [ul(["a) 34.0", "b) −180 Punkte. Das Programm hätte das Einlösen ablehnen sollen."])],
    info: [
      sec("Datenkapselung: private schützt die Attribute", [
        p(L("Bis jetzt kann man einfach `k3.punkte = -180;` schreiben – wenn das Attribut nicht geschützt ist. Mit **private** darf nur die eigene Klasse das Attribut ändern.", "Ist ein Attribut nicht geschützt, kann jedes Programm `k3.punkte = -180;` schreiben – und niemand prüft den Wert. Mit **private** darf nur die eigene Klasse auf das Attribut zugreifen. Andere Klassen müssen Methoden benutzen.")),
        code("Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk3.punkte = -180;", "in BonusTest – geht nicht mehr", null),
        out("error: punkte has private access in Bonuskonto"),
        box("merke", L("**Datenkapselung**: Attribute sind private. Von außen geht es nur über Methoden. Die Methoden prüfen die Werte.", "**Datenkapselung** heißt: Attribute sind `private`, der Zugriff von außen läuft nur über Methoden. So kann die Klasse selbst entscheiden, welche Werte sie annimmt."))]),
      sec("Getter: Werte lesen", [
        p(L("Frau Roth will den Kontostand als Zahl haben, zum Beispiel zum Vergleichen. Ein **Getter** gibt den Wert eines Attributs zurück.", "Frau Roth braucht den Punktestand als Zahl, etwa für eine Liste. Ein **Getter** liefert den Wert eines privaten Attributs zurück. Er heißt `get` plus Attributname.")),
        code(GET.trim(), "in Bonuskonto"),
        code("int stand = k1.getPunkte();\nSystem.out.println(k1.getKunde() + \" hat \" + stand + \" Punkte.\");", "in main", "Zweirad Brenner hat 340 Punkte."),
        table(["", "**Getter**", "**Setter**"], [["Name", "`getPunkte()`", "`setKunde(String kunde)`"], ["Rückgabetyp", "Typ des Attributs (`int`)", "`void`"], ["Parameter", "keiner", "der neue Wert"], ["Aufgabe", "Wert lesen", "Wert ändern – nur wenn er gültig ist"]])]),
      sec("Falsche Werte ablehnen", [
        p(L("Einlösen darf man nur, wenn genug Punkte da sind. Die Methode prüft das mit **if**. Sonst kommt eine Meldung.", "Einlösen ist nur erlaubt, wenn genug Punkte da sind. Die Methode `einloesen` prüft das mit einer Auswahl (**if / else**). Ist die Anzahl zu hoch, bleibt der Kontostand unverändert und es erscheint eine Meldung.")),
        code(EINL.trim(), "in Bonuskonto"),
        code("Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk3.einloesen(300);\nk3.anzeigen();", "in main", "Abgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 120 Punkte"),
        p(L("Ein **Setter** ändert ein Attribut. Er prüft vorher den neuen Wert. Beispiel: Der Kundenname darf nicht leer sein.", "Ein **Setter** ändert ein Attribut – aber nur, wenn der neue Wert gültig ist. Beispiel: Ein Kunde benennt sich um, der Name darf aber nicht leer sein.")),
        code(SETK.trim(), "in Bonuskonto"),
        box("tipp", L("Es gibt keinen `setPunkte`. Punkte ändern sich nur über gutschreiben und einloesen. So kann niemand einfach eine Zahl hineinschreiben.", "Bewusst gibt es keinen Setter `setPunkte`: Punkte ändern sich nur über `gutschreiben` und `einloesen`. Das passt zu den Regeln des Bonusprogramms.")),
        UML9])],
    aufgaben: [
      T("A1", 1, "basis", "Was ist von außen erlaubt?", 3, { vh: [1], x: L("Die Attribute sind private. Sortieren Sie die Zeilen aus BonusTest: Was geht, was meldet Java als Fehler?", "Die Attribute von Bonuskonto sind `private`. Sortieren Sie die Anweisungen aus BonusTest: Welche sind erlaubt, welche meldet Java als Fehler?"), items: [
        gruppen("a", null, null, [["✓ erlaubt", ["k1.getPunkte()", "k1.einloesen(50);", "k1.anzeigen();"]], ["✗ Fehler: private", ["k1.punkte = -180;", "k1.punkte = k1.punkte + 50;", "System.out.println(k1.kunde);"]]],
          { "k1.getPunkte()": "Ein Getter ist public. So darf man den Wert lesen.", "k1.einloesen(50);": "einloesen ist eine public-Methode und prüft den Wert selbst.", "k1.anzeigen();": "anzeigen ist public. Die Methode darf auf die eigenen Attribute zugreifen.", "k1.punkte = -180;": "punkte ist private. Von außen darf man es nicht ändern.", "k1.punkte = k1.punkte + 50;": "Auch Lesen und Ändern von k1.punkte ist von außen verboten. Richtig: k1.gutschreiben(50);", "System.out.println(k1.kunde);": "Auch Lesen ist bei private verboten. Richtig: k1.getKunde()" })],
        tips: ["Von außen ist nur erlaubt, was über eine public-Methode läuft. Direkter Zugriff auf ein Attribut ist verboten.", "`k1.getPunkte()` ist erlaubt, `k1.punkte = -180;` nicht. Wie ist es mit den anderen?", "Fünf Zeilen sind einsortiert. Bei `System.out.println(k1.kunde);` fragen Sie sich: Greift die Zeile direkt auf ein Attribut zu?"],
        solution: [ul(["Erlaubt: `k1.getPunkte()`, `k1.einloesen(50);`, `k1.anzeigen();`", "Fehler: `k1.punkte = -180;`, `k1.punkte = k1.punkte + 50;`, `System.out.println(k1.kunde);`"])] }),
      T("A2", 2, "basis", "Getter und Prüfung ergänzen", 5, { vh: [3], x: L("Ziehen Sie die Bausteine in die Lücken. Nicht alle passen.", "Vervollständigen Sie den Getter und die Prüfung in einloesen. Einige Bausteine sind Ablenker."), items: [
        dgaps("a", null, null, "public ⟦⟧ getPunkte()\n{\n    return ⟦⟧;\n}\n\npublic void einloesen(int anzahl)\n{\n    if (anzahl ⟦⟧ punkte)\n    {\n        punkte = punkte ⟦⟧ anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n    }\n}", ["int", "punkte", "<=", "-"],
          [{ x: "void", why: "Ein Getter liefert einen Wert zurück. Der Rückgabetyp ist der Typ des Attributs: int." }, { x: ">", why: "Mit > würde nur eingelöst, wenn mehr verlangt wird, als da ist – genau falsch herum." }, { x: "+", why: "Beim Einlösen werden Punkte abgezogen, nicht addiert." }, { x: "anzahl", why: "Der Getter gibt das Attribut zurück, nicht den Parameter einer anderen Methode." }])],
        tips: ["Der Getter gibt das Attribut zurück. einloesen darf nur abziehen, wenn die Anzahl nicht größer als der Kontostand ist.", [p("Der Getter ist fertig:"), code("public int getPunkte()\n{\n    return punkte;\n}\n…\nif (anzahl ___ punkte)\n{\n    punkte = punkte ___ anzahl;\n}")], [p("Nur noch der Vergleich fehlt. Einlösen ist erlaubt, wenn anzahl höchstens so groß ist wie punkte:"), code("if (anzahl ___ punkte)\n{\n    punkte = punkte - anzahl;\n}")]],
        solution: [code("public int getPunkte()\n{\n    return punkte;\n}\n\npublic void einloesen(int anzahl)\n{\n    if (anzahl <= punkte)\n    {\n        punkte = punkte - anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n    }\n}")] }),
      T("A3", 3, "basis", "Was passiert wann?", 5, { vh: [3], x: L("Ziehen Sie die Anweisungen in den richtigen Zweig: Was passiert, wenn genug Punkte da sind? Was sonst?", "Ordnen Sie die Anweisungen dem richtigen Zweig von `einloesen` zu. Zwei Bausteine gehören nirgends hin."), items: [
        schachteln("a", null, null, { cls: "methode", head: "public void einloesen(int anzahl)\n{", foot: "}", kids: [{ cls: "wenn", head: "if (anzahl <= punkte)\n{", foot: "}", kids: [{ zone: "dann" }] }, { cls: "wenn sonst", head: "else\n{", foot: "}", kids: [{ zone: "sonst" }] }] },
          [{ id: "dann", label: "wenn genug Punkte da sind", want: ["punkte = punkte - anzahl;"], ph: "hierher ziehen" }, { id: "sonst", label: "sonst", want: ["System.out.println(\"Abgelehnt: Nicht genug Punkte.\");"], ph: "hierher ziehen" }],
          [{ id: "c1", x: "punkte = punkte - anzahl;", fb: { sonst: "Im else-Zweig sind nicht genug Punkte da. Dann darf nichts abgezogen werden." } }, { id: "c2", x: "System.out.println(\"Abgelehnt: Nicht genug Punkte.\");", fb: { dann: "Wenn genug Punkte da sind, wird eingelöst, nicht abgelehnt." } },
           { id: "d1", x: "punkte = 0;", why: "Dann wären alle Punkte weg. Abziehen heißt: `punkte = punkte - anzahl;`" }, { id: "d2", x: "return punkte;", why: "einloesen ist void und gibt nichts zurück." }])],
        tips: ["Der if-Zweig läuft, wenn die Bedingung stimmt. Der else-Zweig läuft, wenn sie nicht stimmt.", "Wenn genug Punkte da sind, werden sie abgezogen. Was passiert im anderen Fall?", "In den if-Zweig gehört `punkte = punkte - anzahl;`. Was bekommt Blumenhaus Thelen bei 300 von 120 Punkten zu sehen?"],
        solution: [code(EINL.trim())] }),
      T("A4", 4, "basis", "Das Konto schützen", 10, { vh: [3], pc: true, produkt: true, x: L("Machen Sie in Bonuskonto beide Attribute private. Ergänzen Sie `getPunkte()`, `getKunde()` und die Prüfung in `einloesen`. Klicken Sie auf **🔍 Code prüfen**. ByteBach testet: Blumenhaus Thelen (120) will 300 einlösen.", "Kapseln Sie die Klasse Bonuskonto: beide Attribute `private`, Getter `getPunkte()` und `getKunde()`, und `einloesen` mit Prüfung. **🔍 Code prüfen** testet den Fall Blumenhaus Thelen: 120 Punkte, 300 sollen eingelöst werden."), items: [
        codeFb("Ihre Klasse Bonuskonto:", "", [ck("private\\s+String\\s+kunde\\s*;", "kunde ist private", "private String kunde;"), ck("private\\s+int\\s+punkte\\s*;", "punkte ist private", "private int punkte;"), ck("public\\s+int\\s+getPunkte\\s*\\(\\s*\\)", "Getter getPunkte()", "public int getPunkte()"), ck("public\\s+String\\s+getKunde\\s*\\(\\s*\\)", "Getter getKunde()", "public String getKunde()"), ck("if\\s*\\(\\s*anzahl\\s*<=\\s*punkte\\s*\\)|if\\s*\\(\\s*punkte\\s*>=\\s*anzahl\\s*\\)", "Prüfung in einloesen", "if (anzahl <= punkte)")],
          [["public\\s+void\\s+getPunkte", "Ein Getter liefert einen Wert. Der Rückgabetyp ist int, nicht void."], ["if\\s*\\(\\s*anzahl\\s*>\\s*punkte\\s*\\)\\s*\\{?\\s*punkte\\s*=\\s*punkte\\s*-", "Die Bedingung ist verdreht: Abziehen nur, wenn anzahl <= punkte."], ["public\\s+int\\s+punkte", "Attribute sind private, nicht public."]]),
        Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "Blumenhaus Thelen (120 Punkte): `einloesen(300)` meldet „Abgelehnt“, die Punkte bleiben 120.", "code": "Bonuskonto k = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk.einloesen(300);\nSystem.out.println(k.getPunkte());", "re": "Abgelehnt[\\s\\S]*^120$"}, {"t": "`einloesen(100)` klappt, danach hat das Konto 20 Punkte.", "code": "Bonuskonto k = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk.einloesen(100);\nSystem.out.println(k.getPunkte());", "expect": "20"}] })],
        tips: ["Drei Änderungen: private vor die Attribute, zwei Getter ergänzen, in einloesen mit if prüfen.", [p("Das Gerüst für einloesen:"), code("public void einloesen(int anzahl)\n{\n    if (___)\n    {\n        punkte = punkte - anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n    }\n}")], [p("Getter und Aufbau stehen. Es fehlt nur die Bedingung: Wann darf eingelöst werden?"), code("if (anzahl ___ punkte)")]],
        tip3s: [p("Getter und if/else stehen wie in der Information. Überlegen Sie für die Bedingung: Wann ist Einlösen erlaubt – im Vergleich von anzahl und punkte?")],
        solution: [code(FINAL.replace(SETK, ""))] }),
      T("A5", 5, "standard", "Fehlersuche im Getter und Setter", 6, { vh: [4], x: L("Klicken Sie die falschen Zeilen an.", "Klicken Sie die Zeilen mit Fehlern an."), items: [
        { id: "a", type: "bugs", lines: ["public void getPunkte()", "{", "    return punkte;", "}", "public int setKunde(String kunde)", "{", "    if (kunde.length() > 0) { kunde = kunde; }", "}", "// in BonusTest:", "k1.punkte = 50;"], errors: { "1": "Ein Getter braucht den Rückgabetyp int, nicht void.", "5": "Ein Setter gibt nichts zurück: void.", "7": "this fehlt: `this.kunde = kunde;` – sonst wird der Parameter sich selbst zugewiesen.", "10": "punkte ist private. Richtig: `k1.gutschreiben(50);`" } },
        opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
        tips: ["Prüfen Sie bei jeder Methode den Rückgabetyp: Liefert sie etwas, oder ändert sie nur?", "Zeile 1 und Zeile 5 haben beide einen falschen Rückgabetyp. Suchen Sie noch zwei Fehler.", "Drei Fehler haben Sie mit dem Tipp. Schauen Sie sich Zeile 7 genau an: Welches kunde ist das Attribut?"],
        solution: [ul(["Zeile 1: `public int getPunkte()`", "Zeile 5: `public void setKunde(String kunde)`", "Zeile 7: `this.kunde = kunde;`", "Zeile 10: `k1.gutschreiben(50);` statt direktem Zugriff"])] }),
      T("A6", 6, "standard", "Nie wieder ein Minus-Konto", 12, { vh: [3], pc: true, produkt: true, x: L("Ergänzen Sie `setKunde(String kunde)` mit Prüfung. Schreiben Sie dann ein Testprogramm: Blumenhaus Thelen (120) will 300 einlösen, bekommt 200 dazu, löst dann 300 ein. Am Ende: Konto und Wert anzeigen.", "Ergänzen Sie den Setter `setKunde(String kunde)` mit Prüfung. Schreiben Sie dann `BonusTest`, der den Fall Blumenhaus Thelen durchspielt: 120 Punkte, Versuch 300 einzulösen, 200 Punkte gutschreiben, 300 einlösen, Konto und Wert anzeigen."), items: [
        codeFb("Ihre Klasse BonusTest (und der Setter):", "", [ck("public\\s+void\\s+setKunde\\s*\\(\\s*String\\s+\\w+\\s*\\)", "Setter setKunde", "public void setKunde(String kunde)"), ck("this\\.kunde\\s*=\\s*kunde\\s*;", "this.kunde = kunde;", "Im Setter: this.kunde = kunde;"), ck("\\.einloesen\\s*\\(\\s*300\\s*\\)[\\s\\S]*\\.gutschreiben\\s*\\(\\s*200\\s*\\)[\\s\\S]*\\.einloesen\\s*\\(\\s*300\\s*\\)", "Buchungen in der richtigen Reihenfolge", "einloesen(300), gutschreiben(200), einloesen(300)")],
          [["\\b(?!this\\b)[a-z]\\w*\\.punkte\\s*=", "Direkt auf punkte zugreifen geht nicht mehr. Nutzen Sie gutschreiben und einloesen."], ["[^.]\\bkunde\\s*=\\s*kunde\\s*;", "Ohne this wird der Parameter sich selbst zugewiesen. Schreiben Sie `this.kunde = kunde;`"]],
          { out: TEST_OUT })],
        tips: ["Der Setter steht in der Information. Im Testprogramm spielen Sie die Buchungen in genau dieser Reihenfolge durch.", [p("Das Gerüst für main:"), code("Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk1.anzeigen();\nk1.einloesen(___);\nk1.___(200);\nk1.einloesen(300);\nk1.anzeigen();\nSystem.out.println(\"Wert: \" + ___ + \" Euro\");")], [p("Fast fertig. Welche Methode liefert den Wert in Euro?"), code("Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk1.anzeigen();\nk1.einloesen(300);\nk1.gutschreiben(200);\nk1.einloesen(300);\nk1.anzeigen();\nSystem.out.println(\"Wert: \" + ___ + \" Euro\");")]],
        tip3s: [p("Die Buchungen sind klar. Es fehlt die letzte Ausgabe: Rufen Sie dort die Methode auf, die den Wert in Euro zurückgibt.")],
        solution: [code(SETK.trim()), code(TEST_FINAL, "BonusTest.java", TEST_OUT)] }),
      T("A7", 7, "experte", "Auch negative Anzahlen abwehren", 6, { vh: [2, 3], pc: true, x: L("Was passiert bei `k1.einloesen(-50);`? Verbessern Sie die Prüfung.", "Testen Sie `k1.einloesen(-50);`. Erklären Sie das Ergebnis und verbessern Sie die Bedingung in `einloesen`."), items: [
        opn("a", "a", "Was passiert bei `einloesen(-50)` mit der bisherigen Prüfung?"),
        codeFb("Ihre verbesserte Bedingung:", "", [ck("anzahl\\s*>\\s*0\\s*&&\\s*anzahl\\s*<=\\s*punkte|anzahl\\s*<=\\s*punkte\\s*&&\\s*anzahl\\s*>\\s*0", "beide Bedingungen mit &&", "if (anzahl > 0 && anzahl <= punkte)")], [["\\|\\|", "Mit || reicht eine der beiden Bedingungen. Es müssen aber beide gelten: &&."]])],
        tips: ["Rechnen Sie nach: punkte - (-50) ist dasselbe wie punkte + 50.", [p("Zwei Bedingungen verbindet man mit && (und):"), code("if (anzahl ___ 0 && anzahl <= punkte)")], [p("Fertig ist der zweite Teil. Wann ist eine Anzahl gültig?"), code("if (anzahl ___ && anzahl <= punkte)")]],
        solution: [p("a) −50 ≤ punkte stimmt immer, also wird gerechnet: punkte − (−50) = punkte + 50. Das Konto bekommt Punkte geschenkt."), code("if (anzahl > 0 && anzahl <= punkte)")] }),
      T("A8", 8, "experte", "Warum kein setPunkte?", 6, { vh: [5], x: L("Ein Kollege will `setPunkte(int punkte)` ergänzen. Was sagen Sie ihm?", "Ein Kollege schlägt vor, `setPunkte(int punkte)` zu ergänzen. Begründen Sie, warum das dem Bonusprogramm schadet, und nennen Sie eine bessere Lösung."), items: [
        opn("a", null, "Ihre Begründung:")],
        tips: ["Denken Sie an die Regeln des Bonusprogramms: Wodurch dürfen sich Punkte ändern?", "Mit setPunkte könnte man jede Zahl setzen, auch 99999. Was müsste die Methode alles prüfen?", "Punkte entstehen durch Gutschreiben und verschwinden durch Einlösen. Welche zwei Methoden reichen also?"],
        solution: [p("Mit setPunkte könnte man jeden Stand setzen, ohne dass eine Buchung dahintersteht – auch 99999 oder −180. Nach den Regeln ändern sich Punkte nur durch Gutschreiben und Einlösen. Deshalb gibt es nur gutschreiben und einloesen, die beide prüfen können.")] })],
    quiz: [
      mq("Warum ist `punkte` private?", ["Damit nur die Klasse selbst den Wert ändern und prüfen kann.", "Damit das Programm schneller läuft.", "Damit man den Wert nie lesen kann.", "Weil Java das immer verlangt."], 0, "Datenkapselung schützt vor unzulässigen Werten."),
      mq("Welcher Kopf passt zu einem Getter für `kunde`?", ["public String getKunde()", "public void getKunde()", "public String getKunde(String kunde)", "private String getKunde()"], 0, "Rückgabetyp des Attributs, keine Parameter, public."),
      mq("Ein Konto hat 120 Punkte. Was passiert bei `k.einloesen(300);`?", ["Eine Meldung erscheint, die Punkte bleiben 120.", "Das Konto hat −180 Punkte.", "Das Konto hat 0 Punkte.", "Das Programm stürzt ab."], 0, "einloesen prüft und lehnt ab."),
      mq("Was fehlt in `kunde = kunde;` im Setter?", ["this. vor dem Attribut", "ein return", "ein Semikolon", "der Datentyp"], 0, "this.kunde ist das Attribut, kunde der Parameter.")],
    reflexion: { q: "Wie verhindert die Klasse Bonuskonto jetzt, dass ein Konto wie bei Blumenhaus Thelen ins Minus rutscht?", a: "punkte ist private, also kann niemand den Wert direkt ändern. Punkte ändern sich nur über einloesen, und einloesen lehnt zu hohe Anzahlen ab." }
  }, LK("Die Lernenden kapseln die Attribute der Klasse Bonuskonto, schreiben Getter und einen Setter und sichern einloesen gegen unzulässige Werte ab.",
    ablaufK(false, "Blumenhaus Thelen: 120 Punkte, 300 eingelöst, Kontostand −180. Wie kann das passieren, wie verhindern wir es?", "private und Datenkapselung, Getter, Setter mit Prüfung, einloesen mit if/else.", "Basis: Aufgaben 1–4. Standard: 5 und 6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 4, sonst Aufgabe 6), Fehler der Stunde (void beim Getter), Kernsatz, Blitzcheck, Exit-Ticket."),
    "void beim Getter. this vergessen im Setter. Bedingung verdreht (anzahl > punkte). Direkter Zugriff k1.punkte in BonusTest nach dem Umstellen auf private.")];

  /* ===================== A2 Abnahme ===================== */
  sheets["12.1-A2"] = [{
    situation: "Abnahme: Frau Roth testet die Klasse Bonuskonto.",
    ziel: L("Sie zeigen Frau Roth, dass die Klasse Bonuskonto alles kann, was vereinbart war. Sie erklären den Code.", "Sie weisen nach, dass die Klasse Bonuskonto alles kann, was vereinbart war, und übergeben sie mit Erklärungen an Frau Roth."),
    ablauf: ABLAUF_A,
    ichkann: ["Ich kann Methoden mit und ohne Rückgabewert erklären.", "Ich kann Parameter und Argument an einem Aufruf zeigen.", "Ich kann erklären, warum einloesen den Wert prüft."],
    begriffe: ["Methode", "Parameter", "Argument", "Rückgabewert", "Datenkapselung"],
    bild: { cap: "Abnahme: Rechnet das Konto richtig, und sind die Punkte geschützt?" },
    info: [ablA(true, "Frau Roth"), sec("Das Produkt: Klasse Bonuskonto und Testprogramm", [code(FINAL, "Bonuskonto.java", null), code(TEST_FINAL, "BonusTest.java", TEST_OUT), UML9, p("Ihr eigener Code darf anders aussehen. Erklären Sie dann Ihren Code, und nutzen Sie diesen hier zum Vergleichen.")])],
    aufgaben: [
      checkTask(["Ein Konto speichert Kunde und Punkte – beide Attribute sind private.", "anzeigen() zeigt das Konto einheitlich an.", "gutschreiben(anzahl) bucht Punkte, berechneWert() liefert den Wert in Euro.", "einloesen lehnt zu hohe Anzahlen mit Meldung ab.", "Das Testprogramm spielt den Fall Blumenhaus Thelen durch."], 1),
      T("A2", 2, "basis", "Übergabe: den Code erklären", 12, { vh: [4], pa: true, x: L("Erklären Sie den Code so, dass eine Kollegin ihn später versteht. Benutzen Sie Fachwörter.", "Frau Roth möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen."), items: [
        zuordnen("z", "a", "Ordnen Sie zu, bevor Sie erklären:", [["`int anzahl` in `gutschreiben(int anzahl)`", "Parameter"], ["`200` in `k1.gutschreiben(200);`", "Argument"], ["`double` in `public double berechneWert()`", "Rückgabetyp"], ["`private int punkte;`", "Datenkapselung"]], [{ x: "Konstruktor", why: "Der Konstruktor heißt wie die Klasse und hat keinen Rückgabetyp." }]),
        opn("a", "b", "Erklären Sie `berechneWert()`: Rückgabetyp, return, Ergebnis für 340 Punkte."),
        opn("b", "c", "Erklären Sie `einloesen(int anzahl)`: Parameter, Prüfung, was bei 300 von 120 Punkten passiert.")],
        tips: ["Fachbegriffe: Methodenkopf, Rückgabetyp, return, Parameter, Argument, private, Datenkapselung.", "Satzanfänge: „Die Methode liefert …“ – „Die Methode zieht nur dann ab, wenn …“", "Für berechneWert(): „Die Methode liefert eine Kommazahl (double). Sie teilt die Punkte durch 10.0 und gibt das Ergebnis mit return zurück. Bei 340 Punkten …“"],
        solution: [ul(["a) Parameter, Argument, Rückgabetyp, Datenkapselung.", "b) Die Methode liefert eine Kommazahl (double). Sie teilt punkte durch 10.0 und gibt das Ergebnis mit return zurück. Bei 340 Punkten: 34.0.", "c) Der Parameter anzahl bringt die gewünschte Anzahl. Nur wenn sie höchstens so groß ist wie punkte, wird abgezogen. Bei 300 von 120 erscheint „Abgelehnt: Nicht genug Punkte.“, der Stand bleibt 120."])] }),
      T("A3", 3, "standard", "Testlauf: Ausgabe vorhersagen", 8, { vh: [4], x: L("Was gibt BonusTest aus? Schreiben Sie jede Zeile auf.", "Notieren Sie die Ausgabe von BonusTest und rechnen Sie nach."), items: [
        { id: "a", type: "predict", q: "Ausgabe:", lines: TEST_OUT.split("\n"), fb: [["-180", "einloesen(300) wird bei 120 Punkten abgelehnt. Der Stand bleibt 120."], ["320 Punkte", "Nach gutschreiben(200) sind es 320 – aber danach werden noch 300 eingelöst."]] }, opn("b", null, "Rechenweg:", { core: false })],
        tips: ["Gehen Sie BonusTest Zeile für Zeile durch und notieren Sie den Kontostand.", "120 → einloesen(300) wird abgelehnt → 120 → gutschreiben(200) → …", "Stand am Ende: 20 Punkte. Wie viel Euro sind 20 Punkte?"],
        solution: [out(TEST_OUT), p("120 → abgelehnt → 320 → 20 Punkte. Wert: 20 / 10.0 = 2.0 Euro.")] }),
      T("A4", 4, "standard", "Kurzanleitung für Frau Roth", 5, { vh: [5], x: L("Schreiben Sie in zwei oder drei Sätzen: Wie nutzt Frau Roth die Klasse?", "Schreiben Sie für Frau Roth in zwei bis drei Sätzen, wie sie Konten anlegt, Punkte bucht und den Wert abruft."), items: [opn("a", null, "Ihre Anleitung:")],
        tips: ["Denken Sie an: Konto anlegen, Punkte gutschreiben und einlösen, Wert abrufen.", "Satzanfänge: „Legen Sie jedes Konto mit … an.“ – „Punkte buchen Sie mit …“", "Zwei Sätze stehen schon im Tipp 2. Ergänzen Sie den Satz zum Wert in Euro."],
        solution: [p("Zum Beispiel: Legen Sie jedes Konto mit Kundennamen und aktuellem Punktestand an. Punkte buchen Sie mit gutschreiben(Anzahl) und einloesen(Anzahl); zu hohe Einlösungen lehnt das Programm ab. Den Wert in Euro liefert berechneWert().")] }),
      T("A5", 5, "standard", "Rückfragen von Frau Roth", 8, { vh: [5], afb: "III", x: L("Frau Roth fragt nach. Antworten Sie.", "Beantworten Sie die Rückfragen von Frau Roth."), items: [
        opn("a", "a", "„Warum kann ich nicht einfach k1.punkte = 500 schreiben?“"), opn("b", "b", "„Warum gibt berechneWert() den Wert zurück, statt ihn gleich auszugeben?“")],
        tips: ["Denken Sie an Datenkapselung und an das Minus-Konto.", "Zu b): Was kann ein Programm mit einer Zahl alles machen – außer sie anzuzeigen?", "a) punkte ist private … b) Mit dem Rückgabewert kann man weiterrechnen, zum Beispiel …"],
        solution: [ul(["a) punkte ist private. Änderungen laufen nur über gutschreiben und einloesen, die die Werte prüfen (Datenkapselung). So entsteht kein Minus-Konto.", "b) Mit dem Rückgabewert kann man weiterarbeiten: vergleichen, addieren, in eine Liste schreiben oder ausgeben. Eine Ausgabe allein wäre nur zum Lesen."])] }),
      T("A6", 6, "experte", "Änderungswunsch: Bonusstufe", 10, { vh: [3], pc: true, x: L("Frau Roth will Stufen: ab 1000 Punkten „Gold“, sonst „Basis“. Schreiben Sie `getStufe()`.", "Frau Roth möchte Kundenstufen: Ab 1000 Punkten ist ein Konto „Gold“, sonst „Basis“. Schreiben Sie die Methode `getStufe()`, die die Stufe als String zurückgibt."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+String\\s+getStufe\\s*\\(\\s*\\)", "Methodenkopf mit String", "public String getStufe()"), ck("punkte\\s*>=\\s*1000", "Grenze 1000 mit >=", "if (punkte >= 1000)"), ck("return\\s+\"Gold\"", "liefert Gold", "return \"Gold\";"), ck("return\\s+\"Basis\"", "liefert Basis", "return \"Basis\";")], [["punkte\\s*>\\s*1000", "Ab 1000 heißt: bei genau 1000 schon Gold. Nutzen Sie >=."]])],
        tips: ["Die Methode liefert einen Text zurück. Mit if/else entscheiden Sie, welchen.", [code("public String getStufe()\n{\n    if (___)\n    {\n        return \"Gold\";\n    }\n    else\n    {\n        return ___;\n    }\n}")], [p("Fast fertig. Wie lautet die Bedingung für „ab 1000 Punkten“?"), code("if (punkte ___ 1000)")]],
        solution: [code("public String getStufe()\n{\n    if (punkte >= 1000)\n    {\n        return \"Gold\";\n    }\n    else\n    {\n        return \"Basis\";\n    }\n}")] })],
    quiz: [
      mq("Was liefert `k1.berechneWert()` bei 20 Punkten?", ["2.0", "20", "0.2", "200.0"], 0, "20 / 10.0 = 2.0"),
      mq("Was passiert bei `k1.einloesen(300)` mit 120 Punkten?", ["Eine Meldung erscheint, der Stand bleibt 120.", "Der Stand wird −180.", "Das Programm stürzt ab.", "Der Stand wird 0."], 0, "einloesen prüft und lehnt ab."),
      mq("Welche Methode hat einen Parameter?", ["gutschreiben(int anzahl)", "berechneWert()", "anzeigen()", "getPunkte()"], 0, "Der Parameter steht in der Klammer des Kopfs.")],
    reflexion: REFL_A
  }, lkA("Die Lernenden weisen nach, dass die Klasse Bonuskonto die vereinbarten Anforderungen erfüllt, und erklären den Code im Rahmen der Abnahme durch die Auftraggeberin.", "Code wird vorgelesen statt erklärt – Satzanfänge an die Tafel. Ganzzahldivision (punkte / 10) nachrechnen lassen. Argument und Parameter werden verwechselt.")];

  /* ===================== Didaktik ===================== */
  const haupt = {
    titel: "Das Bonusprogramm", auftraggeber: "Marketing (Frau Roth)", produkt: "Klasse Bonuskonto mit Testprogramm",
    kurz: ["Im Bonusprogramm von wheresoft stimmen die Punkte nicht, ein Konto steht sogar im Minus. Sie bauen eine Klasse Bonuskonto. Sie zeigt sich an, bucht Punkte und lässt kein Minus zu.", "Im Bonusprogramm von wheresoft wurden Punkte falsch gebucht, ein Konto steht im Minus. Ziel der Reihe: eine Klasse Bonuskonto, die sich selbst anzeigt, Punkte bucht, ihren Wert berechnet und unzulässige Einlösungen ablehnt."],
    lage: [
      "Die wheresoft GmbH hat ein **Bonusprogramm** für ihre Kunden. Für jeden Auftrag bekommen Kunden Punkte. 10 Punkte sind 1 Euro wert. Mit den Punkten können Kunden Schulungen oder Support bezahlen.\n\nFrau Roth aus dem Marketing führt die Konten in einer Tabelle. Sie tippt jede Buchung von Hand. Dabei ist einiges schiefgegangen: Zweirad Brenner hat 200 Punkte doppelt bekommen. In der Übersicht stand einmal 430 statt 340. Und Blumenhaus Thelen hat 300 Punkte eingelöst, obwohl nur 120 da waren. Jetzt steht das Konto bei −180.\n\nFrau Petersen sagt: „Wir bauen eine Klasse Bonuskonto. Jedes Konto zeigt sich selbst an und bucht selbst. Und ein Minus darf es nicht geben.“ Sie fangen in ByteBach ein neues Programm an.",
      "Die wheresoft GmbH belohnt treue Kunden mit einem **Bonusprogramm**: Für jeden Auftrag gibt es Punkte, 10 Punkte sind 1 Euro wert. Eingelöst werden die Punkte gegen Schulungen oder Support-Stunden.\n\nFrau Roth aus dem Marketing führt die Bonuskonten bisher in einer Tabelle und tippt jede Buchung von Hand. Dabei ist einiges schiefgegangen: Zweirad Brenner wurden 200 Punkte doppelt gutgeschrieben, in der Kontenübersicht stand einmal 430 statt 340 – und Blumenhaus Thelen hat 300 Punkte eingelöst, obwohl nur 120 vorhanden waren. Das Konto steht jetzt bei −180 Punkten.\n\nFrau Petersen, Ihre Ausbilderin, hat eine Idee: „Wir bauen eine Klasse Bonuskonto. Jedes Konto zeigt sich selbst an, bucht Punkte selbst – und ein Minus-Konto lässt die Klasse gar nicht erst zu.“ Dafür beginnen Sie in ByteBach ein neues Programm. Aus Reihe 1 brauchen Sie nur, wie man eine Klasse mit Attributen und Konstruktor schreibt."],
    material: [
      { typ: "mail", von: "Katrin Roth, Marketing", an: "Sie", betreff: "Unser Bonusprogramm braucht eine Klasse", text: [
        "Hallo,\n\nich brauche Hilfe beim Bonusprogramm. Das soll die Klasse Bonuskonto können:\n\n1. Ein Konto speichert den Kunden und die Punkte.\n2. Es zeigt sich selbst an, immer gleich: „Zweirad Brenner: 340 Punkte“.\n3. Man kann Punkte gutschreiben und einlösen. Die Anzahl gibt man jedes Mal mit.\n4. Es sagt, wie viel die Punkte in Euro wert sind (10 Punkte = 1 Euro).\n5. Ein Konto darf nie ins Minus gehen.\n\nViele Grüße\nKatrin Roth",
        "Guten Morgen,\n\nfür unser Bonusprogramm brauche ich eine Klasse Bonuskonto. Meine Anforderungen:\n\n1. Ein Konto speichert Kundenname und Punktestand.\n2. Es zeigt sich selbst einheitlich an, zum Beispiel „Zweirad Brenner: 340 Punkte“.\n3. Punkte lassen sich gutschreiben und einlösen, jeweils mit beliebiger Anzahl.\n4. Das Konto berechnet seinen Wert in Euro (10 Punkte = 1 Euro).\n5. Ein Konto darf nie ins Minus rutschen; niemand soll den Punktestand direkt überschreiben können.\n\nViele Grüße\nKatrin Roth"] },
      { typ: "tabelle", titel: "Anhang: Auszug aus Frau Roths Kontenliste", head: ["Kunde", "Punkte", "Notiz"], rows: [["Zweirad Brenner", "540", "200 für Schulung – doppelt gebucht? (Roth)"], ["Café Morgenrot", "120", ""], ["Blumenhaus Thelen", "−180", "300 eingelöst, nur 120 da!"]] }],
    problem: ["Wie kann ein Bonuskonto selbst buchen und ein Minus verhindern?", "Wie bringt man einem Bonuskonto bei, sich selbst anzuzeigen, Punkte zu buchen und ein Minus zu verhindern?"],
    auftrag: ["Sie bauen die Klasse Bonuskonto in drei Schritten: anzeigen, buchen, schützen. Dann prüft Frau Roth die Klasse.", "Entwickeln Sie die Klasse Bonuskonto in drei Schritten: Das Konto zeigt sich einheitlich an, es bucht beliebige Punktzahlen und nennt seinen Wert in Euro, und es schützt seinen Punktestand vor falschen Werten. Zum Schluss übergeben Sie die Klasse mit Testprogramm an Frau Roth."],
    fertig: [
      { id: "12.1-E07", t: "Jedes Konto zeigt sich selbst an, immer im gleichen Format." },
      { id: "12.1-E08", t: "Beliebige Punktzahlen lassen sich buchen; das Konto nennt seinen Wert in Euro." },
      { id: "12.1-E09", t: "Die Punkte sind geschützt; ein Minus-Konto ist unmöglich." },
      { id: "12.1-A2", t: "Frau Roth hat die Klasse Bonuskonto abgenommen." }]
  };
  blatt["12.1-E07"] = {
    neu: true,
    tls: ["Frau Roth schreibt jede Woche eine neue Kontenliste. Jede Zeile tippt sie von Hand ab. Mal steht da „340 P.“, mal „340 Punkte“. Und einmal stand da 430 statt 340. Ein Kunde hat sich schon beschwert. Frau Roth fragt: „Geht das nicht automatisch? Jede Zeile soll gleich aussehen, zum Beispiel ‚Zweirad Brenner: 340 Punkte‘. Und die Zahl soll immer stimmen.“",
      "Frau Roth legt ihre Kontenübersicht auf den Tisch. Jede Woche tippt sie die Liste neu ab, Zeile für Zeile: „Mal schreibe ich ‚Punkte‘, mal ‚P.‘ – und einmal stand da 430 statt 340. Ein Kunde hat sich schon beschwert.“ Sie wünscht sich, dass jedes Konto immer im gleichen Format erscheint, zum Beispiel ‚Zweirad Brenner: 340 Punkte‘, und dass die Zahl stimmt, ohne dass jemand sie abtippt."],
    erkunden: ["Schauen Sie auf die Kontenliste. Was steht in jeder Zeile? Was ist bei jeder Zeile gleich?", "Welche Angaben hat jede Zeile der Kontenliste? Was ist in jeder Zeile gleich aufgebaut?"],
    frage: ["Wie bekommt jedes Konto eine Zeile, die immer gleich aussieht und die richtige Zahl zeigt?", "Wie sorgen wir dafür, dass jedes Konto immer im gleichen Format und mit dem richtigen Punktestand erscheint, ohne dass jemand die Zeile abtippt?"],
    weg: ["Wir schreiben die Methode anzeigen() und rufen sie am Objekt auf.", "Wir schreiben die Methode anzeigen() in der Klasse Bonuskonto und rufen sie im Testprogramm an jedem Objekt auf: k1.anzeigen();"],
    ideen: ["eine Vorlage für die Zeile", "ein Befehl, den jedes Konto kennt", "die Zeile einmal programmieren, oft benutzen"],
    fehler: { x: "So hat ein Teammitglied die Konten ausgegeben:", code: "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Café Morgenrot\", 120);\n        anzeigen();\n    }\n}", q: "Java meldet „cannot find symbol – method anzeigen()“. Warum?", a: "anzeigen() ist eine Methode der Klasse Bonuskonto. In BonusTest muss man sagen, welches Objekt sich anzeigen soll: `k1.anzeigen();`." },
    kern: ["Eine Methode ist eine Fähigkeit eines Objekts. Man ruft sie so auf: k1.anzeigen();", "Eine Methode beschreibt eine Fähigkeit der Objekte einer Klasse. Sie wird an einem Objekt aufgerufen (`k1.anzeigen();`) und arbeitet mit dessen Attributwerten."],
    praes: { 1: "A4", 2: "A6", 3: "A6" },
    cdt: { code: "public Bonuskonto(String kunde, int punkte)\n{\n    this.kunde = kunde;\n    this.punkte = punkte;\n}", q: "Woran erkennen Sie, dass das ein Konstruktor ist? Was macht `this.punkte = punkte;`?", a: "Er heißt wie die Klasse und hat keinen Rückgabetyp. `this.punkte = punkte;` speichert den Parameter punkte im Attribut punkte des neuen Objekts." }
  };
  blatt["12.1-E08"] = {
    neu: true,
    tls: ["Die Konten zeigen sich jetzt selbst an. Aber Frau Roth rechnet noch mit dem Taschenrechner. Sie schreibt: „Ich muss mal 200 Punkte buchen, mal 25. Und Kunden fragen: Was sind meine Punkte in Euro wert?“ Das soll das Bonuskonto jetzt selbst können.",
      "Die Konten zeigen sich jetzt einheitlich an – doch Frau Roth bucht weiterhin mit dem Taschenrechner. Sie schreibt: „Ich muss mal 200 Punkte gutschreiben, mal 25, mal 100 einlösen. Und Kunden fragen ständig, was ihre Punkte in Euro wert sind.“ Beides soll das Bonuskonto jetzt selbst erledigen – für jede beliebige Punktzahl."],
    material: [{ typ: "notiz", von: "Frau Roth", text: ["**Buchungen dieser Woche:**\n– Zweirad Brenner: +200 (Schulung), −100 (Gutschein)\n– Café Morgenrot: +25 (Bestellung)\n\nWert: 10 Punkte = 1 Euro", "**Buchungen dieser Woche:**\n– Zweirad Brenner: 200 Punkte für eine Schulung gutschreiben, 100 Punkte für einen Gutschein einlösen\n– Café Morgenrot: 25 Punkte für eine Bestellung gutschreiben\n\nUmrechnung: 10 Punkte entsprechen 1 Euro."] }],
    erkunden: ["Welche Buchung braucht eine Zahl von außen? Welche Frage braucht eine Antwort zurück?", "Welche Aufgaben brauchen einen Wert von außen, welche liefern ein Ergebnis zurück?"],
    frage: ["Wie kann das Konto jede Punktzahl buchen und Kunden sagen, was ihre Punkte wert sind?", "Wie bucht das Konto jede beliebige Punktzahl, und wie nennt es auf Nachfrage seinen Wert in Euro?"],
    weg: ["Wir schreiben Methoden mit Parametern und mit return.", "Wir schreiben eine Methode mit Parameter (gutschreiben) und eine mit Rückgabetyp und `return` (berechneWert)."],
    ideen: ["beim Aufruf die Anzahl mitgeben", "die Methode rechnet und gibt das Ergebnis zurück", "den Wert aus den Punkten berechnen"],
    fehler: { x: "Diese Methode lässt sich nicht übersetzen:", code: "public void berechneWert()\n{\n    return punkte / 10.0;\n}", q: "Was meldet Java, und wie lautet die richtige Zeile?", a: "Java meldet „incompatible types: unexpected return value“. Eine void-Methode darf keinen Wert zurückgeben. Richtig: `public double berechneWert()`." },
    kern: ["Parameter bringen Werte in die Methode. Mit return liefert eine Methode ein Ergebnis.", "Parameter nehmen beim Aufruf die Argumente auf. Eine Methode mit Rückgabetyp liefert mit `return` ein Ergebnis an die Aufrufstelle."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}", q: "Was bedeutet void? Was gibt `k.anzeigen();` für Café Morgenrot mit 120 Punkten aus?", a: "void: Die Methode gibt nichts zurück. Ausgabe: `Café Morgenrot: 120 Punkte`." }
  };
  blatt["12.1-E09"] = {
    neu: true,
    tls: ["Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst. Jetzt steht das Konto bei −180. Frau Roth ruft an: „Das darf nie wieder passieren! Und niemand soll einfach eine Zahl in ein Konto schreiben können.“ Heute sorgen Sie dafür, dass so etwas nicht mehr passieren kann.",
      "Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst – das Konto steht bei −180. Frau Roth ist verärgert: „Das darf nie wieder passieren. Und niemand soll den Punktestand einfach überschreiben können!“ Heute sorgen Sie dafür, dass das Bonuskonto so etwas gar nicht erst zulässt."],
    material: [{ typ: "code", titel: "Frau Roths Buchung im Testprogramm", code: "Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk3.einloesen(300);\nk3.anzeigen();      // Blumenhaus Thelen: -180 Punkte\nk3.punkte = 0;      // schnell \"repariert\"" }],
    erkunden: ["Wie konnte das Konto ins Minus rutschen? Wer hätte es verhindern können?", "Wodurch konnte das Konto ins Minus rutschen, und an welcher Stelle hätte das Programm eingreifen müssen?"],
    frage: ["Wie schützen wir die Punkte vor falschen Werten?", "Wie verhindern wir, dass jemand die Punkte direkt ändert oder zu viel einlöst?"],
    weg: ["Wir machen die Attribute private und prüfen in einloesen mit if.", "Wir kapseln die Attribute mit private, schreiben Getter und prüfen in einloesen und im Setter jeden Wert."],
    ideen: ["Attribute verstecken", "vor dem Abziehen nachsehen, ob genug da ist", "nur bestimmte Methoden dürfen ändern"],
    fehler: { x: "Dieser Getter lässt sich nicht übersetzen:", code: "public void getPunkte()\n{\n    return punkte;\n}", q: "Was ist falsch, und wie lautet die richtige Zeile?", a: "Ein Getter liefert einen Wert, also darf der Rückgabetyp nicht `void` sein. Richtig: `public int getPunkte()`." },
    kern: ["Attribute sind private. Von außen geht es nur über Methoden, und die prüfen die Werte.", "Datenkapselung: Attribute sind `private`, Zugriff von außen nur über Methoden (Getter, Setter, Buchungsmethoden), die unzulässige Werte ablehnen."],
    praes: { 1: "A4", 2: "A6", 3: "A6" },
    cdt: { code: "public double berechneWert()\n{\n    return punkte / 10.0;\n}", q: "Was liefert die Methode bei 345 Punkten? Was würde `punkte / 10` liefern?", a: "34.5 – mit `punkte / 10` käme 34 heraus, weil Java zwei ganze Zahlen ganzzahlig teilt." }
  };
  blatt["12.1-A2"] = {
    neu: true,
    tls: ["Heute ist Abnahme. Frau Roth kommt mit ihrer Liste. Sie prüft: Zeigt sich das Konto an? Bucht es richtig? Lehnt es zu hohe Einlösungen ab? Wenn alles stimmt, unterschreibt sie.", "Heute ist Abnahmetermin. Frau Roth prüft mit ihrer Checkliste, ob die Klasse Bonuskonto alles kann, was vereinbart war: einheitlich anzeigen, Punkte buchen, den Wert berechnen und zu hohe Einlösungen ablehnen. Danach stellt sie Rückfragen – und hat einen Änderungswunsch."],
    material: [{ typ: "mail", von: "Katrin Roth, Marketing", an: "Sie", betreff: "Abnahme der Klasse Bonuskonto", text: [
      "Hallo,\n\nich teste heute so:\n\n1. Konto Blumenhaus Thelen mit 120 Punkten anlegen und anzeigen.\n2. 300 Punkte einlösen. Das muss abgelehnt werden.\n3. 200 Punkte gutschreiben und dann 300 einlösen.\n4. Wert in Euro anzeigen. Ich erwarte 2.0 Euro.\n\nBitte erklären Sie mir danach den Code.\n\nViele Grüße\nKatrin Roth",
      "Guten Morgen,\n\nfür die Abnahme spiele ich diesen Fall durch:\n\n1. Konto Blumenhaus Thelen mit 120 Punkten anlegen und anzeigen.\n2. 300 Punkte einlösen – das muss abgelehnt werden.\n3. 200 Punkte gutschreiben, anschließend 300 Punkte einlösen.\n4. Den Wert in Euro anzeigen – erwartet sind 2.0 Euro.\n\nIm Anschluss möchte ich den Code so erklärt bekommen, dass auch eine Kollegin ihn pflegen kann.\n\nViele Grüße\nKatrin Roth"] }],
    erkunden: ["Lesen Sie Frau Roths Testfall. Welche Methode wird bei jedem Schritt gebraucht?", "Ordnen Sie jedem Schritt aus Frau Roths Testfall die Methode zu, die ihn erledigt."],
    ideen: ["den Testfall Schritt für Schritt durchspielen", "vorher aufschreiben, was herauskommen muss", "den Code mit Fachwörtern erklären"],
    weg: ["Wir testen mit der Checkliste, sagen die Ausgabe voraus und erklären den Code.", "Wir prüfen jede Anforderung mit einem Test, sagen die Ausgabe von BonusTest voraus und übergeben die Klasse mit Erklärung."],
    fehler: { x: "Bei der Abnahme zeigt das Programm einen falschen Wert:", code: "public double berechneWert()\n{\n    return punkte / 10;\n}", q: "Frau Roth erwartet bei 25 Punkten 2.5 Euro. Was kommt heraus, und warum?", a: "Es kommt 2.0 heraus. `punkte / 10` teilt zwei ganze Zahlen, der Rest fällt weg. Richtig: `return punkte / 10.0;`." },
    frage: ["Kann die Klasse Bonuskonto alles, was Frau Roth will?", "Erfüllt die Klasse Bonuskonto alle Anforderungen von Frau Roth?"],
    kern: ["Eine Klasse ist fertig, wenn sie alle Anforderungen erfüllt und man ihren Code erklären kann.", "Bei der Abnahme wird das Produkt gegen die vereinbarten Anforderungen geprüft; der Code muss für andere verständlich erklärt werden können."],
    praes: "A2",
    cdt: { code: "public void einloesen(int anzahl)\n{\n    if (anzahl <= punkte)\n    {\n        punkte = punkte - anzahl;\n    }\n}", q: "Was passiert bei `k.einloesen(300);` mit 120 Punkten?", a: "Nichts wird abgezogen, weil 300 nicht kleiner oder gleich 120 ist. Der Stand bleibt 120." }
  };
  return { rid: "12.1-R2", haupt: haupt, sheets: sheets, blatt: blatt };
};
