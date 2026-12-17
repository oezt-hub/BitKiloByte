const J = require(require('path').join(__dirname, '..', '..', 'src', 'js', 'java.js'));
let fails = 0, n = 0;
function run(files, inputs, main) {
  if (typeof files === 'string') files = [{ name: 'Main.java', code: files }];
  const r = J.compile(files);
  if (!r.ok) return { errors: r.errors, warnings: r.warnings };
  let out = '';
  const m = J.machine(r.prog, { out: (s, k) => { out += (k === 'err' ? '!' : '') + s; }, headless: true, answers: (inputs || []).slice() });
  const th = J.runMain(m, main || r.prog.mains[0]);
  const st = th.runAll(inputs || [], 2e6);
  return { st, out, text: th.text, hint: th.hint, warnings: r.warnings, line: th.errLine };
}
function eq(name, got, want) {
  n++;
  if (got !== want) { fails++; console.log('FAIL', name, '\n  got: ', JSON.stringify(got), '\n  want:', JSON.stringify(want)); }
}
function err(name, code, wantMsg, wantLine) {
  n++;
  const r = run(code);
  if (!r.errors) { fails++; console.log('FAIL', name, 'no error, out=', r.out, r.text); return; }
  const e = r.errors[0];
  if (e.msg.indexOf(wantMsg) < 0 || (wantLine && e.line !== wantLine)) { fails++; console.log('FAIL', name, '\n  got:', e.line, e.msg, '|', e.de, '\n  want:', wantLine, wantMsg); }
  else if (process.env.V) console.log('ok', name, '→', e.line, e.msg.split('\n')[0], '|', e.de);
}
module.exports = { run, eq, err, get fails() { return fails; }, get n() { return n; } };
if (require.main === module) {
  const T = module.exports;
  // 1 Grundlagen
  let r = run(`public class Main { public static void main(String[] args) {
    int a = 7, b = 2; double d = 4.5; char c = 'S'; boolean ok = a > b; long g = 3000000000L;
    System.out.println(a / b); System.out.println(a % b); System.out.println(a / 2.0); System.out.println(d * 2);
    System.out.println(15.0); System.out.println(0.1 + 0.2); System.out.println(c); System.out.println(c + 1); System.out.println("x" + c + a);
    System.out.println(ok); System.out.println(1.0 / 0); System.out.println(1e7); System.out.println(123456789.0 * 10); System.out.println(g);
    System.out.println((int) 7.9); System.out.println((int) -7.9); System.out.println(Math.round(2.5)); System.out.println(Math.round(-2.5));
    System.out.println(Integer.MAX_VALUE + 1); System.out.println("Summe: " + a + b); System.out.println("Summe: " + (a + b)); System.out.println(a + b + " Euro");
    double x = 10; System.out.println(x); System.out.println((double) a / b); int i = 'A'; System.out.println(i); char z = 66; System.out.println(z);
    System.out.println(0.1f); System.out.println(1.0E-4); System.out.println(100.0 / 3);
  } }`);
  eq('basis', r.out, "3\n1\n3.5\n9.0\n15.0\n0.30000000000000004\nS\n84\nxS7\ntrue\nInfinity\n1.0E7\n1.23456789E9\n3000000000\n7\n-7\n3\n-2\n-2147483648\nSumme: 72\nSumme: 9\n9 Euro\n10.0\n3.5\n65\nB\n0.1\n1.0E-4\n33.333333333333336\n");
  // 2 Sendung aus Reihe 3
  const sendung = `public class Sendung
{
    private String empfaenger;
    private double gewicht;
    private String art;

    public Sendung(String empfaenger, double gewicht, String art)
    {
        this.empfaenger = empfaenger;
        this.gewicht = gewicht;
        this.art = art;
    }

    public double berechneKosten()
    {
        double kosten;
        if (gewicht <= 2.0) { kosten = 4.5; }
        else if (gewicht <= 10.0) { kosten = 7.5; }
        else if (gewicht <= 31.5) { kosten = 12.0; }
        else { kosten = 45.0; }
        switch (art)
        {
            case "E": kosten = kosten + 7.5; break;
            case "A": kosten = 0; break;
            default: break;
        }
        return kosten;
    }

    public void anzeigen()
    {
        System.out.println(empfaenger + ": " + gewicht + " kg, " + berechneKosten() + " Euro");
    }

    public void druckeEtiketten(int anzahl)
    {
        for (int i = 1; i <= anzahl; i++)
        {
            System.out.println("Paket " + i + " von " + anzahl + " – " + empfaenger);
        }
    }
}`;
  const test = `public class VersandTest
{
    public static void main(String[] args)
    {
        Sendung s1 = new Sendung("Café Morgenrot", 2.0, "S");
        Sendung s2 = new Sendung("Zweirad Brenner", 8.0, "E");
        Sendung s3 = new Sendung("Bäckerei Schmitz", 40.0, "A");
        s1.anzeigen(); s2.anzeigen(); s3.anzeigen();
        s2.druckeEtiketten(2);
    }
}`;
  r = run([{ name: 'Sendung.java', code: sendung }, { name: 'VersandTest.java', code: test }]);
  eq('sendung', r.out, "Café Morgenrot: 2.0 kg, 4.5 Euro\nZweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro\nPaket 1 von 2 – Zweirad Brenner\nPaket 2 von 2 – Zweirad Brenner\n");
  // 3 Scanner-Menü
  const menu = `import java.util.Scanner;
public class Menue {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int wahl;
    do {
      System.out.println("1 = Kosten, 0 = Ende");
      wahl = sc.nextInt();
      if (wahl == 1) {
        System.out.print("Name: ");
        String name = sc.next();
        System.out.print("Gewicht: ");
        double g = sc.nextDouble();
        while (g <= 0) { System.out.print("Nochmal: "); g = sc.nextDouble(); }
        System.out.println(name + " " + g);
      }
    } while (wahl != 0);
    System.out.println("Tschüss");
  }
}`;
  r = run(menu, ['1', 'Café', '-1', '2,5', '0']);
  eq('menu', r.out, "1 = Kosten, 0 = Ende\n1\nName: Café\nGewicht: -1\nNochmal: 2,5\nCafé 2.5\n1 = Kosten, 0 = Ende\n0\nTschüss\n");
  r = run(menu, ['1', 'Café', '2.5']);
  eq('menu dot', r.st + '|' + (r.text || '').split('\n')[0], 'error|Exception in thread "main" java.util.InputMismatchException');
  eq('menu dot hint', /Komma/.test(r.hint), true);
  // nextInt + nextLine Falle
  r = run(`import java.util.Scanner; public class A { public static void main(String[] a) { Scanner sc = new Scanner(System.in); int x = sc.nextInt(); String s = sc.nextLine(); System.out.println("[" + s + "]"); } }`, ['5', 'Hallo']);
  eq('nextLine trap', r.out, "5\n[]\n");
  // 4 Fehlermeldungen
  err('semikolon', `public class A { public static void main(String[] a) { int x = 5\n System.out.println(x); } }`, "';' expected", 1);
  err('import fehlt', `public class A {\n public static void main(String[] a) {\n Scanner sc = new Scanner(System.in);\n } }`, 'cannot find symbol', 3);
  err('unbekannt', `public class A { public static void main(String[] a) {\n int summe = 0;\n System.out.println(sume); } }`, 'cannot find symbol', 3);
  err('private', `class K { private int p; }\npublic class A { public static void main(String[] a) { K k = new K();\n k.p = 5; } }`, 'p has private access in K', 3);
  err('if =', `public class A { public static void main(String[] a) { int x = 1;\n if (x = 5) { } } }`, 'cannot be converted to boolean', 2);
  err('missing return', `public class A { int f(int x) { if (x > 0) { return 1; }\n } }`, 'missing return statement', 2);
  err('uninit', `public class A { public static void main(String[] a) { int summe;\n summe = summe + 1; } }`, 'might not have been initialized', 2);
  err('lossy', `public class A { public static void main(String[] a) {\n int x = 2.5; } }`, 'possible lossy conversion from double to int', 2);
  err('string to int', `public class A { public static void main(String[] a) {\n int x = "5"; } }`, 'String cannot be converted to int', 2);
  err('ctor args', `class S { S(String n, double g) {} }\npublic class A { public static void main(String[] a) {\n S s = new S(2.0, "x"); } }`, 'constructor S in class S cannot be applied', 3);
  err('nonstatic', `public class A { void m() {}\n public static void main(String[] a) {\n m(); } }`, 'non-static method m() cannot be referenced', 3);
  err('else ohne if', `public class A { public static void main(String[] a) { int x=1;\n if (x > 0); System.out.println(1);\n else System.out.println(2); } }`, "'else' without 'if'", 3);
  err('klammer fehlt', `public class A { public static void main(String[] a) { int x = 1;\n }`, 'reached end of file', 0);
  err('abstract new', `abstract class F {}\npublic class A { public static void main(String[] a) {\n F f = new F(); } }`, 'F is abstract; cannot be instantiated', 3);
  err('abstract impl', `abstract class F { abstract double kosten(); }\nclass P extends F { }`, 'P is not abstract and does not override abstract method kosten()', 2);
  err('super ctor', `class F { F(String n) {} }\nclass P extends F {\n P() { } }`, 'constructor F in class F cannot be applied', 3);
  err('override typo', `class F { @Override\n public String tostring() { return ""; } }`, 'method does not override', 2);
  err('checked', `class E extends Exception { E(String m) { super(m); } }\npublic class A { static void f() {\n throw new E("x"); } }`, 'unreported exception E', 3);
  err('catch order', `public class A { public static void main(String[] a) { try { int x = 1; }\n catch (Exception e) {}\n catch (NumberFormatException e) {} } }`, 'has already been caught', 3);
  err('void result', `public class A { static void f() {}\n public static void main(String[] a) {\n int x = f(); } }`, 'void cannot be converted to int', 3);
  err('println typo', `public class A { public static void main(String[] a) {\n System.out.printn("x"); } }`, 'cannot find symbol', 2);
  err('quotes', `public class A { public static void main(String[] a) {\n System.out.println(„x“); } }`, 'illegal character', 2);
  err('array size', `public class A { public static void main(String[] a) { int[] z = new int[3];\n System.out.println(z.length()); } }`, 'cannot find symbol', 2);
  err('dup var', `public class A { public static void main(String[] a) { int x = 1;\n int x = 2; } }`, 'already defined', 2);
  err('unreachable', `public class A { int f() { return 1;\n int y = 2; } }`, 'unreachable statement', 2);
  err('javax', `import java.swing.JOptionPane;\npublic class A {}`, 'package java.swing does not exist', 1);
  // 5 Vererbung
  r = run(`abstract class Fahrzeug { protected String kennzeichen; private double km;
    public Fahrzeug(String k) { kennzeichen = k; }
    public abstract double kosten();
    public String toString() { return getClass().getSimpleName() + " " + kennzeichen + ": " + kosten(); } }
  class Pkw extends Fahrzeug { public Pkw(String k) { super(k); } public double kosten() { return 50.0; } }
  class Lkw extends Fahrzeug { private int achsen; public Lkw(String k, int a) { super(k); achsen = a; } @Override public double kosten() { return 80.0 * achsen; } }
  public class Main { public static void main(String[] args) {
    java.util.ArrayList<Fahrzeug> l = new java.util.ArrayList<>();
  } }`);
  eq('qualified type ok?', !!r.errors, false);
  r = run(`import java.util.ArrayList;
  abstract class Fahrzeug { protected String kennzeichen;
    public Fahrzeug(String k) { kennzeichen = k; }
    public abstract double kosten();
    public String toString() { return getClass().getSimpleName() + " " + kennzeichen + ": " + kosten(); } }
  class Pkw extends Fahrzeug { public Pkw(String k) { super(k); } public double kosten() { return 50.0; } }
  class Lkw extends Fahrzeug { private int achsen; public Lkw(String k, int a) { super(k); achsen = a; } @Override public double kosten() { return 80.0 * achsen; } }
  public class Main { public static void main(String[] args) {
    ArrayList<Fahrzeug> flotte = new ArrayList<>();
    flotte.add(new Pkw("K-AB 1")); flotte.add(new Lkw("K-CD 2", 3));
    double summe = 0;
    for (Fahrzeug f : flotte) { System.out.println(f); summe += f.kosten(); }
    System.out.println("Summe: " + summe + " " + flotte.size());
    System.out.println(flotte.get(0) instanceof Pkw);
    Fahrzeug f = flotte.get(1); Lkw lk = (Lkw) f; System.out.println(lk.kosten());
    Pkw p = (Pkw) f;
  } }`);
  eq('vererbung', r.out, "Pkw K-AB 1: 50.0\nLkw K-CD 2: 240.0\nSumme: 290.0 2\ntrue\n240.0\n");
  eq('classcast', (r.text || '').split('\n')[0], 'Exception in thread "main" java.lang.ClassCastException: class Lkw cannot be cast to class Pkw');
  // 6 Ausnahmen
  r = run(`import java.util.Scanner;
  class LagerException extends Exception { public LagerException(String m) { super(m); } }
  public class Main {
    static int pruefe(int n) throws LagerException { if (n < 0) throw new LagerException("Bestand negativ: " + n); return n; }
    public static void main(String[] args) {
      Scanner sc = new Scanner(System.in);
      try { int x = Integer.parseInt(sc.nextLine()); System.out.println("Zahl " + x); }
      catch (NumberFormatException e) { System.out.println("Fehler: " + e.getMessage()); }
      finally { System.out.println("fertig"); }
      try { pruefe(-3); } catch (LagerException e) { System.out.println(e.getMessage()); System.out.println(e); }
      int[] z = new int[3];
      try { z[3] = 1; } catch (ArrayIndexOutOfBoundsException e) { System.out.println(e.getMessage()); }
      System.out.println(10 / 0);
    } }`, ['abc']);
  eq('exceptions', r.out, "abc\nFehler: For input string: \"abc\"\nfertig\nBestand negativ: -3\nLagerException: Bestand negativ: -3\nIndex 3 out of bounds for length 3\n");
  eq('div0', (r.text || '').split('\n').slice(0, 2).join('|'), 'Exception in thread "main" java.lang.ArithmeticException: / by zero|\tat Main.main(Main.java:13)');
  // 7 Listen, Arrays, Strings, printf
  r = run(`import java.util.ArrayList; import java.util.Arrays;
  public class Main { public static void main(String[] args) {
    int[] z = {5, 3, 8}; int s = 0; for (int i = 0; i < z.length; i++) s += z[i]; System.out.println(s);
    System.out.println(Arrays.toString(z)); double[] d = new double[2]; System.out.println(Arrays.toString(d));
    ArrayList<String> l = new ArrayList<String>(); l.add("b"); l.add("a"); l.add(0, "c"); System.out.println(l); l.remove("a"); l.remove(0); System.out.println(l + " " + l.size() + l.contains("b"));
    ArrayList<Integer> zi = new ArrayList<>(); zi.add(4); zi.add(9); zi.remove(0); System.out.println(zi); int k = zi.get(0); System.out.println(k + 1);
    String t = "Bonuskonto"; System.out.println(t.length() + " " + t.charAt(0) + t.substring(5) + t.toUpperCase() + t.indexOf("k") + t.equals("Bonuskonto"));
    System.out.printf("%.2f Euro%n", 4.5); System.out.printf("%5d|%-6s|%s%n", 42, "ab", 1.5); System.out.println(String.format("%,.2f", 1234567.891));
    System.out.printf("%d Punkte%n", 2.5);
  } }`);
  eq('listen', r.out, "16\n[5, 3, 8]\n[0.0, 0.0]\n[c, b, a]\n[b] 1true\n[9]\n10\n10 Bkonto" + "BONUSKONTO5true\n4,50 Euro\n   42|ab    |1.5\n1.234.567,89\n".replace('10 Bkonto', '10 B') );
  eq('printf d', (r.text || '').split('\n')[0], 'Exception in thread "main" java.util.IllegalFormatConversionException: d != java.lang.Double');
  // String == 
  r = run(`import java.util.Scanner; public class Main { public static void main(String[] a) { Scanner sc = new Scanner(System.in); String art = "S"; String b = "S"; System.out.println(art == b); String e = sc.next(); System.out.println(e == "S"); System.out.println(e.equals("S")); } }`, ['S']);
  eq('string ==', r.out, "true\nS\nfalse\ntrue\n");
  eq('string == warn', r.warnings.length >= 1, true);
  // Endlosschleife
  r = run(`public class Main { public static void main(String[] a) { int i = 0; while (i < 10) { System.out.print(""); } } }`);
  eq('endless', r.st, 'error');
  // NPE helpful
  r = run(`class K { String n; String getN() { return n; } }\npublic class Main { public static void main(String[] a) { K k = null;\n System.out.println(k.getN()); } }`);
  eq('npe', (r.text || '').split('\n')[0], 'Exception in thread "main" java.lang.NullPointerException: Cannot invoke "K.getN()" because "k" is null');
  // statics, overloading, this-ctor
  r = run(`public class Main { static int zaehler = 0; private int nr; private String n;
    Main() { this("leer"); } Main(String n) { this.n = n; zaehler++; nr = zaehler; }
    static int doppelt(int x) { return 2 * x; } static double doppelt(double x) { return 2 * x; }
    public String toString() { return nr + ":" + n; }
    public static void main(String[] a) { Main m1 = new Main(); Main m2 = new Main("x"); System.out.println(m1 + " " + m2 + " " + zaehler + " " + doppelt(3) + " " + doppelt(1.5)); } }`);
  eq('statics', r.out, "1:leer 2:x 2 6 3.0\n");
  // switch arrow + char + while/break/continue
  r = run(`public class Main { public static void main(String[] a) { char c = 'E'; String t = switch_(c); System.out.println(t); for (int i = 0; i < 6; i++) { if (i == 1) continue; if (i == 4) break; System.out.print(i); } System.out.println(); }
    static String switch_(char c) { switch (c) { case 'S' -> { return "Standard"; } case 'E', 'X' -> { return "Express"; } default -> { return "?"; } } } }`);
  eq('switch arrow', r.out, "Express\n023\n");
  console.log(fails ? fails + ' von ' + n + ' FEHLGESCHLAGEN' : 'alle ' + n + ' Tests ok');
}
