/* „Mehr üben“ (Umfang ausführlich): 2–3 kurze Übungen, die sich selbst prüfen, und 1 Aufgabe „Code erklären“. Zahlen und Firmen wechseln mit „Neue Übungen“.
   Selbstprüfend heißt: richtig oder falsch wird angezeigt, eine Musterlösung gibt es für Lernende nicht. */
(function () {
  var K = window.KPOOL;
  function rng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  function ri(R, a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function shuffle(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ok(x) { return /^-?\d+(\.\d{1,2})?$/.test(String(x)); }
  function jv(x) { return Number.isInteger(x) ? x.toFixed(1) : String(x); } // Ausgabe wie Java (double)
  function cleanPick(R, list, f) { var l = shuffle(R, list); for (var i = 0; i < l.length; i++) if (ok(f(l[i]))) return l[i]; return l[0]; }
  var FIRMEN = ["Bäckerei Schmitz", "Zweirad Brenner", "Blumenhaus Thelen", "Getränke Quelle", "Kiosk Ecke", "Optik Weitblick", "Malerbetrieb Pinsel"];
  var ORTE = ["Köln", "Bonn", "Hamm", "Essen", "Dortmund"];
  var NETTO = [50, 100, 150, 200, 250, 300, 400, 500, 1000, 1200];
  function code(c, title) { return { t: "code", code: c, title: title || "" }; }
  function mc(id, lbl, q, opts, a) { return { id: id, type: "mc", lbl: lbl, q: q, opts: opts, a: [a] }; }
  function numf(id, lbl, q, n) { return { id: id, type: "field", lbl: lbl, q: q, num: n, ph: "Zahl" }; }
  function txtf(id, lbl, q, acc) { return { id: id, type: "field", lbl: lbl, q: q, accept: acc }; }
  function pred(id, lines, q) { return { id: id, type: "predict", q: q || "Was gibt das Programm aus? Eine Ausgabezeile pro Zeile.", lines: lines }; }
  function table(head, rows) { return { t: "table", head: head, rows: rows.map(function (r) { return r.map(String); }) }; }

  /* ---------- Java ---------- */
  var G = [];
  function def(sheets, title, gen) { G.push({ sheets: sheets, title: title, gen: gen }); }

  def(["12.1-E01", "12.1-A1"], "Klasse, Objekt, Attribut", function (R) {
    var L = shuffle(R, [["der Bauplan für alle Rechnungen", "Klasse"], ["die Rechnung 1001 an die Bäckerei Schmitz", "Objekt"], ["der Betrag einer Rechnung", "Attribut"], ["„anzeigen“: die Rechnung zeigt sich an", "Methode"], ["Kunde Kiosk Ecke aus Essen", "Objekt"], ["die Vorlage für alle Kunden", "Klasse"]]).slice(0, 3);
    var o = ["Klasse", "Objekt", "Attribut", "Methode"];
    return { x: "Ordnen Sie zu: Klasse, Objekt, Attribut oder Methode?", items: L.map(function (p, i) { return mc("m" + i, "abc"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.1-E02", "12.1-A1"], "Datentypen zuordnen", function (R) {
    var L = shuffle(R, [["die Rechnungsnummer 1001", "int"], ["den Betrag 249.90 Euro", "double"], ["den Kundennamen", "String"], ["ob die Rechnung bezahlt ist", "boolean"], ["die Menge 12 Stück", "int"], ["den Rabatt 2.5 Prozent", "double"], ["den Ort des Kunden", "String"], ["ob jemand Stammkunde ist", "boolean"]]).slice(0, 3);
    var o = ["int", "double", "String", "boolean"];
    return { x: "Welcher Datentyp passt zu dem Attribut?", items: L.map(function (p, i) { return mc("m" + i, "abc"[i], "Ein Attribut für " + p[0] + ":", o, o.indexOf(p[1])); }) };
  });
  def(["12.1-E02"], "Ein Attribut deklarieren", function (R) {
    var p = pick(R, [["betrag", "double", "den Betrag"], ["nummer", "int", "die Rechnungsnummer"], ["kunde", "String", "den Kundennamen"], ["bezahlt", "boolean", "den Zahlungsstatus"], ["menge", "int", "die Menge"]]);
    return { x: "Schreiben Sie die Zeile für ein **privates** Attribut `" + p[0] + "` für " + p[2] + ".", items: [{ id: "f", type: "field", q: "Ihre Zeile:", kw: [["private"], [p[1]], [p[0] + ";", p[0] + " ;"]], ph: "private …", wrong: "Prüfen Sie: private, Datentyp, Name und Semikolon." }] };
  });
  def(["12.1-E03", "12.1-A1"], "Ausgabe vorhersagen", function (R) {
    var f = pick(R, FIRMEN), n = cleanPick(R, NETTO, function (x) { return x * 1.19; }), b = n * 1.19;
    return { blocks: [code('String kunde = "' + f + '";\ndouble netto = ' + jv(n) + ';\ndouble brutto = netto * 1.19;\nSystem.out.println("Rechnung an " + kunde);\nSystem.out.println("Netto: " + netto + " Euro");\nSystem.out.println("Brutto: " + brutto + " Euro");')],
      items: [pred("p", ["Rechnung an " + f, "Netto: " + jv(n) + " Euro", "Brutto: " + jv(b) + " Euro"])] };
  });
  def(["12.1-E04", "12.1-A1"], "Eingabe und Ausgabe", function (R) {
    var m = ri(R, 2, 6), p = pick(R, [12.5, 20.0, 7.5, 15.0, 9.0]), s = m * p;
    return { x: "Die Benutzerin tippt zuerst **" + m + "** und dann **" + String(p).replace(".", ",") + "** ein. Notieren Sie nur die Zeilen, die das Programm ausgibt.",
      blocks: [code('Scanner sc = new Scanner(System.in);\nSystem.out.println("Menge:");\nint menge = sc.nextInt();\nSystem.out.println("Preis:");\ndouble preis = sc.nextDouble();\nSystem.out.println("Summe: " + (menge * preis));')],
      items: [pred("p", ["Menge:", "Preis:", "Summe: " + jv(s)])] };
  });
  def(["12.1-E04"], "Lückentext Scanner", function (R) {
    var v = pick(R, [["menge", "int", "nextInt"], ["betrag", "double", "nextDouble"]]);
    return { items: [{ id: "g", type: "gaps", code: "import java.util.⟦⟧;\n\nScanner sc = new Scanner(⟦⟧);\nSystem.out.println(\"Bitte eingeben:\");\n" + v[1] + " " + v[0] + " = sc.⟦⟧();", gaps: [["Scanner"], ["System.in"], [v[2]]] }] };
  });
  function rechnungKlasse() { return "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double betrag;\n\n    public Rechnung(int nummer, String kunde, double betrag)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.betrag = betrag;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(nummer + \" \" + kunde + \": \" + betrag + \" Euro\");\n    }\n}"; }
  def(["12.1-E05", "12.1-A1"], "Objekte erzeugen", function (R) {
    var f = shuffle(R, FIRMEN), b = [pick(R, [250.0, 80.0, 1200.0]), pick(R, [99.5, 45.0, 310.0]), pick(R, [19.9, 560.0, 75.5])], n3 = R() < 0.5;
    var c = "Rechnung r1 = new Rechnung(1001, \"" + f[0] + "\", " + jv(b[0]) + ");\nRechnung r2 = new Rechnung(1002, \"" + f[1] + "\", " + jv(b[1]) + ");\n" + (n3 ? "Rechnung r3 = new Rechnung(1003, \"" + f[2] + "\", " + jv(b[2]) + ");\nr3.anzeigen();\n" : "") + "r2.anzeigen();\nr1.anzeigen();";
    var L = (n3 ? ["1003 " + f[2] + ": " + jv(b[2]) + " Euro"] : []).concat(["1002 " + f[1] + ": " + jv(b[1]) + " Euro", "1001 " + f[0] + ": " + jv(b[0]) + " Euro"]);
    return { x: "Die Klasse Rechnung kennen Sie. Dieser Code steht in der main-Methode:", blocks: [code(rechnungKlasse(), "Rechnung.java"), code(c, "in main")],
      items: [numf("n", "a", "Wie viele Objekte entstehen?", n3 ? 3 : 2), pred("p", L, "b) Was wird ausgegeben?")] };
  });
  def(["12.1-E05"], "Konstruktor ergänzen", function () {
    return { items: [{ id: "g", type: "gaps", code: "public ⟦⟧(int nummer, double betrag)\n{\n    ⟦⟧.nummer = nummer;\n    this.betrag = ⟦⟧;\n}\n\n// in main:\nRechnung r = ⟦⟧ Rechnung(1001, 99.0);", gaps: [["Rechnung"], ["this"], ["betrag"], ["new"]] }] };
  });
  /* Reihe 2 (Bonusprogramm) und Reihe 3 (Versandkostenrechner) – neue Szenarien seit 16.12.2026 */
  var KONTO = 'public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n    // Konstruktor, anzeigen(): kunde + ": " + punkte + " Punkte"\n';
  def(["12.1-E07", "12.1-A2"], "Methodenaufrufe verfolgen", function (R) {
    var f = pick(R, FIRMEN), p = pick(R, [0, 20, 120, 340]), seq = shuffle(R, ["k.anzeigen();", "k.willkommensbonusGeben();", pick(R, ["k.anzeigen();", "k.willkommensbonusGeben();"])]).concat(["k.anzeigen();"]);
    var out = [], pt = p; seq.forEach(function (s) { if (s === "k.anzeigen();") out.push(f + ": " + pt + " Punkte"); else pt += 50; });
    return { blocks: [code(KONTO + "\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n}", "Bonuskonto.java"), code('Bonuskonto k = new Bonuskonto("' + f + '", ' + p + ");\n" + seq.join("\n"), "in main")], items: [pred("p", out)] };
  });
  def(["12.1-E08", "12.1-A2"], "Rückgabewert berechnen", function (R) {
    var f = pick(R, FIRMEN), p = pick(R, [120, 200, 340, 75]), g = pick(R, [25, 50, 200, 105]), w = (p + g) / 10;
    return { blocks: [code("public void gutschreiben(int anzahl)\n{\n    punkte = punkte + anzahl;\n}\n\npublic double berechneWert()\n{\n    return punkte / 10.0;\n}", "in Bonuskonto"), code('Bonuskonto k = new Bonuskonto("' + f + '", ' + p + ");\nk.gutschreiben(" + g + ");\ndouble wert = k.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");", "in main")],
      items: [numf("n", "a", "Welchen Wert hat `wert`?", w), mc("m", "b", "Was ist `" + g + "` beim Aufruf `k.gutschreiben(" + g + ")`?", ["ein Parameter", "ein Argument", "der Rückgabetyp", "ein Attribut"], 1), pred("p", ["Wert: " + jv(w) + " Euro"], "c) Was wird ausgegeben?")] };
  });
  def(["12.1-E08"], "Passenden Methodenkopf wählen", function (R) {
    var v = pick(R, [
      ["double w = k.berechneWert();", ["public double berechneWert()", "public void berechneWert()", "public double berechneWert(double w)", "public int berechneWert(String w)"]],
      ["k.gutschreiben(200);", ["public void gutschreiben(int anzahl)", "public int gutschreiben()", "public void gutschreiben()", "public void gutschreiben(String anzahl)"]],
      ["boolean ok = k.reichtFuer(250);", ["public boolean reichtFuer(int anzahl)", "public void reichtFuer(int anzahl)", "public boolean reichtFuer()", "public int reichtFuer(boolean anzahl)"]]]);
    var o = shuffle(R, v[1]);
    return { blocks: [code(v[0])], items: [mc("m", "", "Welcher Methodenkopf passt zu diesem Aufruf?", o.map(function (x) { return "`" + x + "`"; }), o.indexOf(v[1][0]))] };
  });
  def(["12.1-E09", "12.1-A2"], "Einlösen mit Prüfung", function (R) {
    var a = pick(R, [120, 200, 340]), b = pick(R, [300, 50, 100]), c = pick(R, [500, 20, 150]), cur = a;
    [b, c].forEach(function (x) { if (x <= cur) cur -= x; });
    return { blocks: [code("public void einloesen(int anzahl)\n{\n    if (anzahl <= punkte)\n    {\n        punkte = punkte - anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt\");\n    }\n}", "in Bonuskonto"), code('Bonuskonto k = new Bonuskonto("' + pick(R, FIRMEN) + '", ' + a + ");\nk.einloesen(" + b + ");\nk.einloesen(" + c + ");\nSystem.out.println(k.getPunkte());", "in main")],
      items: [pred("p", (b > a ? ["Abgelehnt"] : []).concat(c > (b > a ? a : a - b) ? ["Abgelehnt"] : [], [String(cur)]))] };
  });
  def(["12.1-E09"], "Datenkapselung", function (R) {
    var o = shuffle(R, ["Damit sich die Punkte nur über Methoden mit Prüfung ändern lassen.", "Damit das Programm schneller läuft.", "Weil Java sonst keine ganzen Zahlen speichern kann.", "Damit man die Punkte gar nicht mehr lesen kann, auch nicht über einen Getter."]);
    return { blocks: [code("private int punkte;", "in Bonuskonto")], items: [mc("m", "", "Warum ist das Attribut `private`?", o, o.indexOf("Damit sich die Punkte nur über Methoden mit Prüfung ändern lassen."))] };
  });
  def(["12.1-E10", "12.1-A3"], "if-else verfolgen", function (R) {
    var g = pick(R, [0.5, 1.8, 2.0, 2.1, 3.5, 9.0]);
    var L = g <= 2 ? ["Päckchen: 4.5 Euro"] : ["Paket: 7.5 Euro"];
    return { blocks: [code("double gewicht = " + jv(g) + ";\nif (gewicht <= 2)\n{\n    System.out.println(\"Päckchen: 4.5 Euro\");\n}\nelse\n{\n    System.out.println(\"Paket: 7.5 Euro\");\n}\nSystem.out.println(\"Ende\");")], items: [pred("p", L.concat(["Ende"]))] };
  });
  def(["12.1-E11", "12.1-A3"], "Preisstaffel", function (R) {
    var v = shuffle(R, [1.0, 2.0, 2.5, 10.0, 12.0, 31.5, 40.0]).slice(0, 3);
    function k(x) { return x <= 2 ? 4.5 : x <= 10 ? 7.5 : x <= 31.5 ? 12.0 : 45.0; }
    return { blocks: [code("if (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (gewicht <= 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= 31.5)\n{\n    kosten = 12.0;\n}\nelse\n{\n    kosten = 45.0;\n}")], x: "Welchen Wert hat `kosten`?", items: v.map(function (x, i) { return numf("n" + i, "abc"[i], "bei `gewicht = " + jv(x) + "`", k(x)); }) };
  });
  def(["12.1-E11", "12.1-A3"], "switch-case verfolgen", function (R) {
    var a = pick(R, ["S", "E", "A", "X"]), k0 = pick(R, [4.5, 7.5, 12.0]), k = a === "E" ? k0 + 7.5 : a === "A" ? 0 : k0;
    return { blocks: [code("String art = \"" + a + "\";\ndouble kosten = " + jv(k0) + ";\nswitch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n        break;\n    case \"A\":\n        kosten = 0;\n        break;\n    default:\n        break;\n}\nSystem.out.println(\"Kosten: \" + kosten);")], items: [pred("p", ["Kosten: " + jv(k)])] };
  });
  def(["12.1-E12", "12.1-A3"], "Wie oft läuft die Schleife?", function (R) {
    var s = ri(R, 0, 2), e = ri(R, 4, 7), st = pick(R, [1, 1, 2]), n = 0; for (var i = s; i < e; i += st) n++;
    return { blocks: [code("int i = " + s + ";\nwhile (i < " + e + ")\n{\n    System.out.println(\"Etikett\");\n    i = i + " + st + ";\n}")], items: [numf("n", "", "Wie oft wird „Etikett“ ausgegeben?", n)] };
  });
  def(["12.1-E12", "12.1-A3"], "do-while", function (R) {
    var x = ri(R, 1, 6), y = ri(R, 2, 5), n = 0, a = x; do { n++; a++; } while (a < y);
    return { blocks: [code("int wahl = " + x + ";\ndo\n{\n    System.out.println(\"Menü\");\n    wahl = wahl + 1;\n}\nwhile (wahl < " + y + ");")], items: [numf("n", "a", "Wie oft erscheint „Menü“?", n), mc("m", "b", "Wie oft läuft eine do-while-Schleife mindestens?", ["gar nicht", "einmal", "zweimal", "das hängt nur von der Bedingung ab"], 1)] };
  });
  def(["12.1-E12b", "12.1-A3"], "Etiketten mit for", function (R) {
    var n = ri(R, 2, 4), f = pick(R, FIRMEN), L = [];
    for (var i = 1; i <= n; i++) L.push("Paket " + i + " von " + n + " – " + f);
    return { blocks: [code("String empfaenger = \"" + f + "\";\nint anzahl = " + n + ";\nfor (int i = 1; i <= anzahl; i++)\n{\n    System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n}")], items: [pred("p", L)] };
  });
  def(["12.1-E12b"], "Summe mit for", function (R) {
    var n = ri(R, 3, 5), k = pick(R, [2, 5, 10]), s = 0; for (var i = 1; i <= n; i++) s += i * k;
    return { blocks: [code("int summe = 0;\nfor (int i = 1; i <= " + n + "; i++)\n{\n    summe = summe + i * " + k + ";\n}\nSystem.out.println(summe);")], items: [numf("n", "", "Was wird ausgegeben?", s)] };
  });
  var LIEFERANTEN = ["Scantec GmbH", "Printwerk AG", "Kassenbau Rhein KG", "Kabelhaus Weber", "Papierwerk Sauer"];
  var ARTIKEL = ["Barcode-Scanner", "Etikettendrucker", "Thermorollen", "Handscanner", "Kassenschublade", "Bondrucker", "Kundendisplay"];
  def(["12.1-E13", "12.1-A4"], "Der Artikel fragt seinen Lieferanten", function (R) {
    var f = pick(R, LIEFERANTEN), o = shuffle(R, ORTE), b = pick(R, ARTIKEL), n = ri(R, 2, 30), nr = ri(R, 2001, 2009), um = R() < 0.6;
    return { blocks: [code("public void anzeigen()   // in Artikel\n{\n    System.out.println(bezeichnung + \" von \" + lieferant.getFirma() + \" aus \" + lieferant.getOrt());\n}", "Artikel.java"), code("Lieferant l = new Lieferant(71, \"" + f + "\", \"" + o[0] + "\");\nArtikel a = new Artikel(" + nr + ", \"" + b + "\", " + n + ", l);\n" + (um ? "l.setOrt(\"" + o[1] + "\");\n" : "") + "a.anzeigen();", "in main")],
      items: [pred("p", [b + " von " + f + " aus " + (um ? o[1] : o[0])])] };
  });
  def(["12.1-E21", "12.1-A4"], "Auf ein Array zugreifen", function (R) {
    var v = shuffle(R, [12, 7, 15, 4, 9, 21, 3, 18]).slice(0, ri(R, 4, 6)), k = ri(R, 0, v.length - 1);
    return { blocks: [code("int[] ausgaenge = {" + v.join(", ") + "};")], items: [numf("a", "a", "Welchen Wert hat `ausgaenge[" + k + "]`?", v[k]), numf("b", "b", "Welchen Wert hat `ausgaenge.length`?", v.length), numf("c", "c", "Welchen Index hat das letzte Element?", v.length - 1)] };
  });
  def(["12.1-E21", "12.1-A4"], "Array mit for auswerten", function (R) {
    var v = shuffle(R, [12, 7, 15, 4, 9, 21, 3, 18, 11]).slice(0, 5), g = pick(R, [5, 10, 15]), c = v.filter(function (x) { return x > g; }).length;
    return { blocks: [code("int[] ausgaenge = {" + v.join(", ") + "};\nint anzahl = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    if (ausgaenge[i] > " + g + ")\n    {\n        anzahl++;\n    }\n}\nSystem.out.println(anzahl);")], items: [numf("n", "", "Was wird ausgegeben?", c)] };
  });
  def(["12.1-E15", "12.1-A4"], "ArrayList verfolgen", function (R) {
    var adds = ri(R, 3, 4), rem = R() < 0.6, L = [], bz = shuffle(R, ARTIKEL);
    var c = "ArrayList<Artikel> liste = new ArrayList<Artikel>();\n";
    for (var i = 0; i < adds; i++) { c += "liste.add(new Artikel(" + (2001 + i) + ", \"" + bz[i] + "\", " + ri(R, 1, 40) + ", l1));\n"; L.push(2001 + i); }
    if (rem) { c += "liste.remove(0);\n"; L.shift(); }
    c += "System.out.println(liste.size());\nfor (Artikel a : liste)\n{\n    System.out.println(a.getArtikelnr());\n}";
    return { blocks: [code(c)], items: [pred("p", [String(L.length)].concat(L.map(String)))] };
  });
  def(["12.1-E16", "12.1-A4"], "Suchen in der Liste", function (R) {
    var d = [[2001, ri(R, 1, 30)], [2002, ri(R, 1, 30)], [2003, ri(R, 1, 30)], [2004, ri(R, 1, 30)]], s = pick(R, [2002, 2003, 2004, 2007]), hit = d.filter(function (x) { return x[0] === s; })[0];
    return { x: "In `liste` stehen die Artikel " + d.map(function (x) { return x[0] + " (" + x[1] + " Stück)"; }).join(", ") + ".",
      blocks: [code("int gesucht = " + s + ";\nboolean gefunden = false;\nfor (Artikel a : liste)\n{\n    if (a.getArtikelnr() == gesucht)\n    {\n        System.out.println(\"Bestand: \" + a.getBestand());\n        gefunden = true;\n    }\n}\nif (!gefunden)\n{\n    System.out.println(\"Nicht gefunden\");\n}")],
      items: [pred("p", [hit ? "Bestand: " + hit[1] : "Nicht gefunden"])] };
  });
  def(["12.1-E14"], "Sequenzdiagramm lesen", function (R) {
    var o = ["Der Artikel schickt die Botschaft getFirma() an den Lieferanten.", "Der Lieferant schickt die Botschaft getFirma() an den Artikel.", "main schickt getFirma() direkt an den Lieferanten.", "Es wird keine Botschaft verschickt."];
    return { blocks: [code("public void anzeigen()   // in Artikel\n{\n    System.out.println(bezeichnung + \" von \" + lieferant.getFirma());\n}")], items: [mc("m", "", "Was zeigt ein Sequenzdiagramm zu `a.anzeigen()`?", shuffle(R, o), 0)].map(function (it) { it.a = [it.opts.indexOf(o[0])]; return it; }) };
  });
  def(["12.1-E17"], "Was erbt die Unterklasse?", function (R) {
    var o = shuffle(R, ["name, ort und zahlungsziel", "nur zahlungsziel", "nur name und ort", "name, ort, zahlungsziel und geburtsdatum"]);
    return { blocks: [code("public class Kunde\n{\n    protected String name;\n    protected String ort;\n}\n\npublic class Firmenkunde extends Kunde\n{\n    private int zahlungsziel;\n}")], items: [mc("m", "", "Welche Attribute hat ein Objekt der Klasse Firmenkunde?", o, o.indexOf("name, ort und zahlungsziel"))] };
  });
  def(["12.1-E18"], "Überschriebene Methode", function (R) {
    var f = pick(R, FIRMEN), z = pick(R, [14, 30]);
    return { blocks: [code("public void anzeigen()   // in Kunde\n{\n    System.out.println(name);\n}\n\npublic void anzeigen()   // in Firmenkunde, überschrieben\n{\n    System.out.println(name + \", Zahlungsziel \" + zahlungsziel + \" Tage\");\n}"), code("Firmenkunde k = new Firmenkunde(\"" + f + "\", " + z + ");\nk.anzeigen();", "in main")], items: [pred("p", [f + ", Zahlungsziel " + z + " Tage"])] };
  });
  def(["12.1-E19"], "try und catch", function (R) {
    var e = pick(R, [["zwölf", false], ["12", true], ["7", true], ["sieben", false]]);
    return { x: "Die Benutzerin tippt **" + e[0] + "** ein.", blocks: [code("try\n{\n    int menge = sc.nextInt();\n    System.out.println(\"Menge: \" + menge);\n}\ncatch (Exception ex)\n{\n    System.out.println(\"Bitte eine Zahl eingeben!\");\n}\nSystem.out.println(\"Weiter\");")],
      items: [pred("p", [e[1] ? "Menge: " + e[0] : "Bitte eine Zahl eingeben!", "Weiter"])] };
  });
  def(["12.1-E20"], "Was liefert das Fenster?", function (R) {
    var e = pick(R, [["3", "Text"], ["drei", "Text"], ["Abbrechen", "null"]]), o = shuffle(R, ["Text (String)", "eine ganze Zahl (int)", "null", "eine Kommazahl (double)"]);
    var ok = e[1] === "Text" ? "Text (String)" : "null";
    return { x: e[0] === "Abbrechen" ? "Die Kollegin klickt im Eingabefenster auf **Abbrechen**." : "Die Kollegin tippt im Eingabefenster **" + e[0] + "** ein und klickt auf OK.",
      blocks: [code("String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");")], items: [mc("m", "", "Was steht danach in `eingabe`?", o, o.indexOf(ok))] };
  });
  def(["12.1-E22"], "Ereignisse im Fenster", function (R) {
    var k = pick(R, [["buchenKnopf", "Buchen"], ["leerenKnopf", "Leeren"]]), o = shuffle(R, ["actionPerformed(e)", "main(args)", "println(text)", "toString()"]);
    var g = shuffle(R, ["`e.getSource() == " + k[0] + "`", "`e.getSource() == \"" + k[1] + "\"`", "`" + k[0] + ".getText() == e`", "`e == " + k[0] + "`"]);
    return { x: "Die Klasse ist mit `" + k[0] + ".addActionListener(this);` als Zuhörer angemeldet. Eine Kollegin klickt auf „" + k[1] + "“.",
      items: [mc("m", "a", "Welche Methode ruft Java jetzt auf?", o, o.indexOf("actionPerformed(e)")),
        mc("n", "b", "Mit welcher Bedingung erkennt die Methode, dass es „" + k[1] + "“ war?", g, g.indexOf("`e.getSource() == " + k[0] + "`"))] };
  });

  def(["12.1-E01"], "Klasse und Datei", function (R) {
    var n = pick(R, ["Rechnung", "Kunde", "Artikel", "Mitarbeiter"]);
    return { blocks: [code("public class " + n + "\n{\n}")], items: [txtf("a", "a", "Wie muss die Datei heißen?", [n + ".java"]), mc("b", "b", "Wie schreibt man Klassennamen in Java?", ["mit großem Anfangsbuchstaben", "nur mit kleinen Buchstaben", "nur mit Großbuchstaben", "mit Leerzeichen zwischen den Wörtern"], 0)] };
  });
  def(["12.1-E03"], "Die main-Methode", function () {
    return { items: [{ id: "g", type: "gaps", code: "public class Start\n{\n    public ⟦⟧ void ⟦⟧(String[] args)\n    {\n        System.out.⟦⟧(\"Hallo wheresoft\");\n    }\n}", gaps: [["static"], ["main"], ["println"]] }] };
  });
  def(["12.1-E07"], "Methode ohne Parameter", function (R) {
    var n = pick(R, ["anzeigenKurz", "willkommensbonusGeben", "zuruecksetzen"]);
    return { x: "Schreiben Sie den Methodenkopf einer Methode `" + n + "` in der Klasse Bonuskonto. Sie gibt nichts zurück und braucht keine Werte von außen.", items: [{ id: "f", type: "field", q: "Methodenkopf:", kw: [["public"], ["void"], [n.toLowerCase() + "()"]], ph: "public …", wrong: "Prüfen Sie: public void, Name, leere Klammern." }, mc("m", "b", "Wie rufen Sie die Methode in main am Konto k1 auf?", ["`k1." + n + "();`", "`" + n + "();`", "`k1." + n + ";`", "`Bonuskonto." + n + "();`"], 0)] };
  });
  def(["12.1-E10"], "Vergleichen in Bedingungen", function (R) {
    var L = shuffle(R, [["gewicht höchstens 2 kg", "<= 2"], ["gewicht über 31.5 kg", "> 31.5"], ["anzahl genau 0", "== 0"], ["gewicht mindestens 10 kg", ">= 10"]]).slice(0, 2), o = ["== 0", "<= 2", "> 31.5", ">= 10"];
    return { x: "Welcher Vergleich passt in `if (gewicht …)` bzw. `if (anzahl …)`?", items: L.map(function (p, i) { return mc("m" + i, "ab"[i], p[0], o.map(function (x) { return "`" + x + "`"; }), o.indexOf(p[1])); }) };
  });
  def(["12.1-E13"], "Wohin gehört das Attribut?", function (R) {
    var L = shuffle(R, [["der Ort des Lieferanten", "Lieferant"], ["der Bestand", "Artikel"], ["der Firmenname des Lieferanten", "Lieferant"], ["die Bezeichnung", "Artikel"], ["die Artikelnummer", "Artikel"]]).slice(0, 3), o = ["Lieferant", "Artikel"];
    return { x: "In welche Klasse gehört das Attribut?", items: L.map(function (p, i) { return mc("m" + i, "abc"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.1-E15", "12.1-E21"], "Array oder ArrayList?", function (R) {
    var L = shuffle(R, [["Die zwölf Monatsumsätze eines Jahres", "Array"], ["Alle Artikel im Lager; es kommen neue dazu", "ArrayList"], ["Die Warenausgänge der fünf Werktage", "Array"], ["Die Lieferanten einer Firma, die wächst", "ArrayList"]]).slice(0, 2), o = ["Array", "ArrayList"];
    return { x: "Was passt besser? Begründen Sie Ihre Wahl in Gedanken.", items: L.map(function (p, i) { return mc("m" + i, "ab"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.1-E16"], "Suche verstehen", function (R) {
    var o = ["Ohne die Variable wüsste das Programm nach der Schleife nicht, ob etwas gefunden wurde.", "Die Variable zählt die Artikel.", "Die Variable speichert den Bestand.", "Ohne die Variable würde die Schleife nicht laufen."];
    return { blocks: [code("boolean gefunden = false;")], items: [mc("m", "", "Wozu dient die Variable `gefunden` bei der Suche?", shuffle(R, o), 0)].map(function (it) { it.a = [it.opts.indexOf(o[0])]; return it; }) };
  });

  /* ---------- Datenbanken ---------- */
  var KD = [[101, "Bäckerei Schmitz", "Köln"], [102, "Zweirad Brenner", "Bonn"], [103, "Blumenhaus Thelen", "Köln"], [104, "Getränke Quelle", "Hamm"], [105, "Kiosk Ecke", "Essen"], [106, "Optik Weitblick", "Köln"], [107, "Malerbetrieb Pinsel", "Bonn"]];
  function daten(R) {
    var k = shuffle(R, KD).slice(0, 5).sort(function (a, b) { return a[0] - b[0]; }), ohne = k[ri(R, 0, 4)], mit = k.filter(function (x) { return x !== ohne; }), re = [];
    var bet = shuffle(R, [120.0, 340.5, 89.9, 1200.0, 560.0, 45.0, 780.0]);
    for (var i = 0; i < 6; i++) re.push([1001 + i, (i < mit.length ? mit[i] : pick(R, mit))[0], bet[i], R() < 0.5 ? 1 : 0]);
    return { k: k, r: re, ohne: ohne };
  }
  function kTab(d) { return table(["**kundennr**", "**firma**", "**ort**"], d.k); }
  function rTab(d) { return table(["**rechnungsnr**", "**kundennr**", "**betrag**", "**bezahlt**"], d.r.map(function (x) { return [x[0], x[1], x[2].toFixed(2), x[3]]; })); }
  function firma(d, nr) { return d.k.filter(function (x) { return x[0] === nr; })[0][1]; }

  def(["12.2-E01", "12.2-A5"], "Redundanz in der Liste", function (R) {
    var d = daten(R), c = {}; d.r.forEach(function (x) { c[x[1]] = (c[x[1]] || 0) + 1; });
    var nr = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; })[0] * 1, f = firma(d, nr);
    var rows = d.r.map(function (x) { var k = d.k.filter(function (y) { return y[0] === x[1]; })[0]; return [x[0], k[1], k[2], x[2].toFixed(2)]; });
    return { blocks: [table(["**rechnungsnr**", "**firma**", "**ort**", "**betrag**"], rows)],
      items: [numf("n", "a", "„" + f + "“ zieht um. In wie vielen Zeilen muss der Ort geändert werden?", c[nr]), mc("m", "b", "Eine Kollegin ändert den Ort nur in einer Zeile. Wie heißt das Problem?", ["Inkonsistenz", "Normalisierung", "Projektion", "Kardinalität"], 0)] };
  });
  def(["12.2-E02", "12.2-E03", "12.2-A5"], "Kardinalitäten bestimmen", function (R) {
    var L = shuffle(R, [["Ein Kunde erhält mehrere Rechnungen. Eine Rechnung geht an genau einen Kunden.", "1:n"], ["Auf einer Rechnung stehen mehrere Artikel. Ein Artikel steht auf mehreren Rechnungen.", "n:m"], ["Ein Mitarbeiter fährt genau einen Dienstwagen. Ein Dienstwagen gehört genau einem Mitarbeiter.", "1:1"], ["Ein Kurs hat mehrere Termine. Ein Termin gehört zu genau einem Kurs.", "1:n"], ["Ein Kunde bucht mehrere Termine. Ein Termin wird von mehreren Kunden gebucht.", "n:m"], ["Eine Abteilung hat mehrere Mitarbeiter. Ein Mitarbeiter gehört zu genau einer Abteilung.", "1:n"], ["Ein Lieferant liefert mehrere Artikel. Ein Artikel kommt von mehreren Lieferanten.", "n:m"]]).slice(0, 3);
    var o = ["1:1", "1:n", "n:m"];
    return { x: "Welche Kardinalität passt?", items: L.map(function (p, i) { return mc("m" + i, "abc"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.2-E04", "12.2-A5"], "Vom ER-Modell zu Tabellen", function (R) {
    var p = pick(R, [["Kunde", "Rechnung", "kundennr"], ["Kurs", "Termin", "kursnr"], ["Abteilung", "Mitarbeiter", "abteilungsnr"]]);
    var o = ["in die Tabelle " + p[1].toLowerCase(), "in die Tabelle " + p[0].toLowerCase(), "in eine neue Verbindungstabelle", "in beide Tabellen"];
    return { x: "Beziehung: " + p[0] + " (1) – (n) " + p[1] + ".", items: [mc("a", "a", "Wohin kommt der Fremdschlüssel `" + p[2] + "`?", o, 0), numf("b", "b", "Zwei Entitätstypen haben eine n:m-Beziehung. Wie viele Tabellen entstehen insgesamt?", 3)] };
  });
  def(["12.2-E05", "12.2-A5"], "Normalform bestimmen", function (R) {
    var L = shuffle(R, [["Tabelle kunde, Schlüssel kundennr: In der Spalte telefon steht „0221 123, 0221 456“.", "1. Normalform"], ["Tabelle position, Schlüssel rechnungsnr + artikelnr: Die Spalte bezeichnung hängt nur von artikelnr ab.", "2. Normalform"], ["Tabelle kunde, Schlüssel kundennr: Die Spalte ort hängt von der Spalte plz ab.", "3. Normalform"], ["Tabelle termin, Schlüssel terminnr: Die Spalte kurstitel hängt von der Spalte kursnr ab.", "3. Normalform"], ["Tabelle buchung, Schlüssel terminnr + kundennr: Die Spalte firma hängt nur von kundennr ab.", "2. Normalform"]]).slice(0, 2);
    var o = ["1. Normalform", "2. Normalform", "3. Normalform"];
    return { x: "Welche Normalform ist verletzt?", items: L.map(function (p, i) { return mc("m" + i, "ab"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.2-E07", "12.2-A6"], "Datenbank und Tabelle anlegen", function () {
    return { items: [{ id: "g", type: "gaps", code: "⟦⟧ DATABASE wheresoft;\n\nCREATE ⟦⟧ artikel (\n  artikelnr INTEGER ⟦⟧ KEY,\n  bezeichnung ⟦⟧(60),\n  preis DECIMAL(8,2)\n);", gaps: [["CREATE"], ["TABLE"], ["PRIMARY"], ["VARCHAR"]] }] };
  });
  def(["12.2-E07"], "Reihenfolge beim Anlegen", function (R) {
    var o = ["zuerst kunde, dann rechnung", "zuerst rechnung, dann kunde", "die Reihenfolge ist egal"];
    return { blocks: [code("kunde (kundennr, firma, ort)\nrechnung (rechnungsnr, datum, ↑kundennr)")], items: [mc("m", "", "In welcher Reihenfolge legen Sie die Tabellen an?", o, 0)] };
  });
  def(["12.2-E08", "12.2-A6"], "Daten ändern", function (R) {
    var d = daten(R), o = pick(R, ["Köln", "Bonn"]), n = d.k.filter(function (x) { return x[2] === o; }).length, r = pick(R, d.r)[0];
    var opts = shuffle(R, ["DELETE FROM rechnung WHERE rechnungsnr = " + r + ";", "DELETE FROM rechnung;", "DELETE rechnungsnr = " + r + " FROM rechnung;", "UPDATE rechnung SET rechnungsnr = " + r + ";"]);
    return { blocks: [kTab(d)], items: [numf("n", "a", "Wie viele Datensätze ändert `UPDATE kunde SET ort = 'Hamm' WHERE ort = '" + o + "';`?", n), mc("m", "b", "Welcher Befehl löscht nur die Rechnung " + r + "?", opts.map(function (x) { return "`" + x + "`"; }), opts.indexOf("DELETE FROM rechnung WHERE rechnungsnr = " + r + ";"))] };
  });
  def(["12.2-E09", "12.2-A6"], "Ergebnis einer Abfrage", function (R) {
    var d = daten(R), o = pick(R, ["Köln", "Bonn", "Hamm"]), n = d.k.filter(function (x) { return x[2] === o; }).length, g = pick(R, [100, 300, 500]), m = d.r.filter(function (x) { return x[2] > g; }).length;
    return { blocks: [kTab(d), rTab(d)], items: [numf("a", "a", "Wie viele Zeilen liefert `SELECT firma FROM kunde WHERE ort = '" + o + "';`?", n), numf("b", "b", "Wie viele Zeilen liefert `SELECT * FROM rechnung WHERE betrag > " + g + ";`?", m)] };
  });
  def(["12.2-E10", "12.2-A6"], "Sortieren und Muster", function (R) {
    var d = daten(R), s = d.k.map(function (x) { return x[1]; }).sort(), b = d.k.filter(function (x) { return /^B/.test(x[1]); }).length, top = d.r.slice().sort(function (a, c) { return c[2] - a[2]; })[0];
    return { blocks: [kTab(d), rTab(d)], items: [txtf("a", "a", "Welche Firma steht bei `SELECT firma FROM kunde ORDER BY firma;` in der ersten Zeile?", [s[0]]), numf("b", "b", "Wie viele Zeilen liefert `SELECT firma FROM kunde WHERE firma LIKE 'B%';`?", b), numf("c", "c", "Welche rechnungsnr steht bei `SELECT rechnungsnr FROM rechnung ORDER BY betrag DESC;` oben?", top[0])] };
  });
  def(["12.2-E11", "12.2-A7"], "Kennzahlen berechnen", function (R) {
    var d = daten(R), off = d.r.filter(function (x) { return x[3] === 0; }).length, mx = Math.max.apply(null, d.r.map(function (x) { return x[2]; }));
    return { blocks: [rTab(d)], items: [numf("a", "a", "`SELECT COUNT(*) FROM rechnung WHERE bezahlt = 0;`", off), numf("b", "b", "`SELECT MAX(betrag) FROM rechnung;`", mx)] };
  });
  def(["12.2-E12", "12.2-A7"], "Gruppieren", function (R) {
    var d = daten(R), c = {}; d.r.forEach(function (x) { c[x[1]] = (c[x[1]] || 0) + 1; }); var nr = pick(R, Object.keys(c)) * 1;
    return { blocks: [rTab(d)], items: [numf("a", "a", "`SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;` – welche Anzahl steht bei Kunde " + nr + "?", c[nr]), numf("b", "b", "Wie viele Zeilen hat das Ergebnis?", Object.keys(c).length)] };
  });
  def(["12.2-E13", "12.2-A7"], "Tabellen verbinden", function (R) {
    var d = daten(R), r = pick(R, d.r);
    return { blocks: [kTab(d), rTab(d), code("SELECT rechnung.rechnungsnr, kunde.firma\nFROM kunde INNER JOIN rechnung\n  ON kunde.kundennr = rechnung.kundennr;")], items: [txtf("a", "a", "Welche Firma steht neben Rechnung " + r[0] + "?", [firma(d, r[1])]), numf("b", "b", "Wie viele Zeilen hat das Ergebnis?", d.r.length)] };
  });
  def(["12.2-E14", "12.2-A7"], "Kunden ohne Rechnung", function (R) {
    var d = daten(R), used = {}; d.r.forEach(function (x) { used[x[1]] = 1; }); var ohne = d.k.filter(function (x) { return !used[x[0]]; });
    return { blocks: [kTab(d), rTab(d), code("SELECT kunde.firma\nFROM kunde LEFT JOIN rechnung\n  ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;")], items: [txtf("a", "", "Welche Firma liefert die Abfrage?", ohne.map(function (x) { return x[1]; }).slice(0, 1))] };
  });

  def(["12.2-E01"], "Schlüssel und Begriffe", function (R) {
    var L = shuffle(R, [["Ein Attribut, das jeden Datensatz eindeutig kennzeichnet:", "Primärschlüssel"], ["Dieselbe Angabe ist mehrfach gespeichert:", "Redundanz"], ["Die gespeicherten Daten widersprechen sich:", "Inkonsistenz"], ["Ein Attribut, das auf den Schlüssel einer anderen Tabelle verweist:", "Fremdschlüssel"]]).slice(0, 3), o = ["Primärschlüssel", "Fremdschlüssel", "Redundanz", "Inkonsistenz"];
    return { items: L.map(function (p, i) { return mc("m" + i, "abc"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.2-E02"], "Symbole im ER-Diagramm", function (R) {
    var L = shuffle(R, [["Entitätstyp", "Rechteck"], ["Beziehung", "Raute"], ["Attribut", "Oval"], ["Schlüsselattribut", "unterstrichenes Oval"]]).slice(0, 3), o = ["Rechteck", "Raute", "Oval", "unterstrichenes Oval"];
    return { x: "Mit welchem Symbol wird gezeichnet?", items: L.map(function (p, i) { return mc("m" + i, "abc"[i], p[0], o, o.indexOf(p[1])); }) };
  });
  def(["12.2-E03"], "Beziehungsattribut", function (R) {
    var v = pick(R, [["Rechnung", "Artikel", "menge"], ["Termin", "Kunde", "personen"], ["Projekt", "Mitarbeiter", "stunden"]]), o = ["zur Beziehung zwischen " + v[0] + " und " + v[1], "zu " + v[0], "zu " + v[1], "in eine eigene Entität"];
    return { x: v[0] + " (n) – (m) " + v[1] + ".", items: [mc("m", "", "Wohin gehört das Attribut `" + v[2] + "`?", o, 0)] };
  });
  def(["12.2-E04"], "Relationenmodell lesen", function (R) {
    var o = ["rechnungsnr", "datum", "kundennr", "keines"];
    return { blocks: [code("rechnung (rechnungsnr, datum, ↑kundennr)\n         ‾‾‾‾‾‾‾‾‾‾‾")], items: [mc("a", "a", "Welches Attribut ist der Primärschlüssel?", o, 0), mc("b", "b", "Welches Attribut ist ein Fremdschlüssel?", o, 2)] };
  });
  def(["12.2-E08"], "Datensatz einfügen", function (R) {
    var k = pick(R, [[108, "Kiosk Ecke", "Hamm"], [109, "Café Bohne", "Bonn"]]);
    return { x: "Fügen Sie den Kunden " + k[0] + ", " + k[1] + ", " + k[2] + " ein.", items: [{ id: "g", type: "gaps", code: "⟦⟧ INTO kunde ⟦⟧ (" + k[0] + ", '" + k[1] + "', '" + k[2] + "');", gaps: [["INSERT"], ["VALUES"]] }] };
  });
  def(["12.2-E09"], "Projektion und Selektion", function (R) {
    var o = ["Projektion: nur bestimmte Spalten", "Selektion: nur bestimmte Zeilen", "Sortierung", "Gruppierung"];
    return { items: [mc("a", "a", "Was bewirkt `SELECT firma, ort` (ohne WHERE)?", o, 0), mc("b", "b", "Was bewirkt `WHERE ort = 'Köln'`?", o, 1)] };
  });
  def(["12.2-E13"], "Die Verbindungsbedingung", function (R) {
    var o = ["kunde.kundennr = rechnung.kundennr", "kunde.kundennr = rechnung.rechnungsnr", "kunde.firma = rechnung.kundennr", "rechnung.rechnungsnr = rechnung.kundennr"];
    var sh = shuffle(R, o);
    return { items: [mc("m", "", "Welche Bedingung gehört hinter ON, um kunde und rechnung zu verbinden?", sh.map(function (x) { return "`" + x + "`"; }), sh.indexOf(o[0]))] };
  });
  def(["12.2-E14"], "INNER oder LEFT JOIN?", function (R) {
    var L = shuffle(R, [["Alle Rechnungen mit dem Namen der Firma", "INNER JOIN"], ["Alle Kunden, auch die ohne Rechnung", "LEFT JOIN"], ["Kunden, die noch nie gekauft haben", "LEFT JOIN"], ["Offene Rechnungen mit dem Ort des Kunden", "INNER JOIN"]]).slice(0, 2), o = ["INNER JOIN", "LEFT JOIN"];
    return { items: L.map(function (p, i) { return mc("m" + i, "ab"[i], p[0], o, o.indexOf(p[1])); }) };
  });

  /* ---------- Code erklären ---------- */
  var ERK = { "12.1-E01": "12.1-E02", "12.1-E02": "12.1-E03", "12.1-E03": "12.1-E04", "12.1-E04": "12.1-E05", "12.1-E05": "12.1-A1", "12.1-A1": "12.1-A1",
    "12.1-E07": "12.1-E08", "12.1-E08": "12.1-E09", "12.1-E09": "12.1-A2", "12.1-A2": "12.1-A2", "12.1-E10": "12.1-E11", "12.1-E11": "12.1-E12", "12.1-E12": "12.1-E12b", "12.1-E12b": "12.1-A3", "12.1-A3": "12.1-A3",
    "12.1-E13": "12.1-E14", "12.1-E21": "12.1-E15", "12.1-E15": "12.1-E16", "12.1-E16": "12.1-A4", "12.1-A4": "12.1-E17", "12.1-E14": "12.1-E14", "12.1-E17": "12.1-E18", "12.1-E18": "12.1-E18", "12.1-E19": "12.1-E19", "12.1-E20": "12.1-E22", "12.1-E22": "12.1-E22",
    "12.2-E01": "12.2-E02", "12.2-E02": "12.2-E03", "12.2-E03": "12.2-E04", "12.2-E04": "12.2-E05", "12.2-E05": "12.2-A5", "12.2-A5": "12.2-E07", "12.2-E07": "12.2-E08", "12.2-E08": "12.2-E11", "12.2-E09": "12.2-E10", "12.2-E10": "12.2-A6", "12.2-A6": "12.2-E09",
    "12.2-E11": "12.2-E12", "12.2-E12": "12.2-E13", "12.2-E13": "12.2-E14", "12.2-E14": "12.2-A7", "12.2-A7": "12.2-A7" };
  function erklaeren(id, nr) {
    var c = window.DIDAKTIK && DIDAKTIK.blatt[ERK[id]] && DIDAKTIK.blatt[ERK[id]].cdt; if (!c) return null;
    var java = /^12\.1/.test(id);
    return { id: "U" + nr, nr: "Ü" + nr, title: "Code erklären", tier: "zusatz", min: 6, vh: [5], erk: true,
      x: "Erklären Sie Ihrer Partnerin oder Ihrem Partner den " + (java ? "Code" : "Ausschnitt") + " in ganzen Sätzen. Nutzen Sie Fachbegriffe. Danach tauschen Sie.",
      blocks: [code(c.code)], items: [{ id: "a", type: "open", q: c.q + " Notieren Sie Stichworte.", core: false }], hints: [], solution: [{ t: "p", x: c.a }] };
  }

  var cache = {};
  window.KUEBEN = function (id, n, seed) {
    var key = id + "#" + (seed || 0); if (cache[key]) return cache[key];
    var R = rng(hash(id + "-ueben-" + (seed || 0))), gs = G.filter(function (g) { return g.sheets.indexOf(id) >= 0; });
    var own = gs.filter(function (g) { return g.sheets[0] === id; }), rest = gs.filter(function (g) { return own.indexOf(g) < 0; });
    var chosen = shuffle(R, own).concat(shuffle(R, rest)).slice(0, Math.min(n || 3, 3));
    var out = chosen.map(function (g, i) {
      var t = g.gen(R);
      return { id: "U" + (i + 1), nr: "Ü" + (i + 1), title: g.title, tier: "zusatz", min: 4, x: t.x || "", blocks: t.blocks || [], items: t.items, hints: [], solution: null, selbst: true };
    });
    var e = erklaeren(id, out.length + 1); if (e) out.push(e);
    cache[key] = out; return out;
  };
  window.KUEBEN.generatoren = G;
})();
