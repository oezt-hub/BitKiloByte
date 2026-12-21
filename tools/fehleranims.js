/* Version 14 (21.12.2026): „Fehler der Stunde in Bewegung“ – falscher und richtiger Code laufen nebeneinander.
   java: wrong/right = { files: [[name, code]], main, input }   sql: wrong/right = Abfrage, show = Abfrage, die danach den Zustand zeigt (bei DELETE/UPDATE) */
const JV = (title, wrong, right, o) => Object.assign({ t: "anim", kind: "vgl", lang: "java", title, wrong, right }, o || {});
const SQ = (title, wrong, right, o) => Object.assign({ t: "anim", kind: "vgl", lang: "sql", title, wrong, right }, o || {});
const prog = (name, body) => [[name + ".java", `public class ${name}
{
    public static void main(String[] args)
    {
${body.split("\n").map(l => "        " + l).join("\n")}
    }
}`]];
const SENDUNG = (cond) => `public class Sendung
{
    private double gewicht;

    public Sendung(double gewicht)
    {
        this.gewicht = gewicht;
    }

    public double berechneKosten()
    {
        if (${cond})
        {
            return 4.5;
        }
        else
        {
            return 7.5;
        }
    }
}`;
const LAGER = (inLoop) => `import java.util.ArrayList;

public class Lager
{
    private ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();

    public void hinzufuegen(Artikel a)
    {
        artikelListe.add(a);
    }

    public Artikel suche(int artikelnr)
    {
        for (Artikel a : artikelListe)
        {
            if (a.getArtikelnr() == artikelnr)
            {
                return a;
            }${inLoop ? "\n            return null;" : ""}
        }
        return null;
    }
}`;
const ARTIKEL = `public class Artikel
{
    private int artikelnr;

    public Artikel(int artikelnr)
    {
        this.artikelnr = artikelnr;
    }

    public int getArtikelnr()
    {
        return artikelnr;
    }
}`;
const LTEST = `public class LagerTest
{
    public static void main(String[] args)
    {
        Lager lager = new Lager();
        lager.hinzufuegen(new Artikel(2001));
        lager.hinzufuegen(new Artikel(2002));
        Artikel a = lager.suche(2002);
        System.out.println(a == null ? "nicht gefunden" : "gefunden: " + a.getArtikelnr());
    }
}`;
const STEST = `public class VersandTest
{
    public static void main(String[] args)
    {
        Sendung s = new Sendung(2.0);
        System.out.println("2,0 kg kosten " + s.berechneKosten() + " Euro");
    }
}`;
const preis = (brk) => prog("Preis", `double kosten = 12.0;
String art = "E";
switch (art)
{
    case "E":
        kosten = kosten + 7.5;${brk ? "\n        break;" : ""}
    case "A":
        kosten = 0;
        break;
}
System.out.println("Kosten: " + kosten + " Euro");`);

module.exports = {
  "12.1-E03": JV("Falsch und richtig im Ablauf", { files: prog("Anzeige", `double netto = 200.0;
double steuer = netto * 0.19;
System.out.println("Brutto: " + netto + steuer);`), main: "Anzeige" }, { files: prog("Anzeige", `double netto = 200.0;
double steuer = netto * 0.19;
System.out.println("Brutto: " + (netto + steuer));`), main: "Anzeige" }),
  "12.1-E10": JV("Falsch und richtig im Ablauf", { files: [["VersandTest.java", STEST], ["Sendung.java", SENDUNG("gewicht < 2")]], main: "VersandTest" },
    { files: [["VersandTest.java", STEST], ["Sendung.java", SENDUNG("gewicht <= 2")]], main: "VersandTest" }),
  "12.1-E11": JV("Falsch und richtig im Ablauf", { files: preis(false), main: "Preis" }, { files: preis(true), main: "Preis" }),
  "12.1-E12b": JV("Falsch und richtig im Ablauf", { files: prog("Etiketten", `int anzahl = 4;
for (int i = 1; i < anzahl; i++)
{
    System.out.println("Paket " + i + " von " + anzahl);
}`), main: "Etiketten" }, { files: prog("Etiketten", `int anzahl = 4;
for (int i = 1; i <= anzahl; i++)
{
    System.out.println("Paket " + i + " von " + anzahl);
}`), main: "Etiketten" }, { max: 60 }),
  "12.1-E16": JV("Falsch und richtig im Ablauf", { files: [["LagerTest.java", LTEST], ["Lager.java", LAGER(true)], ["Artikel.java", ARTIKEL]], main: "LagerTest" },
    { files: [["LagerTest.java", LTEST], ["Lager.java", LAGER(false)], ["Artikel.java", ARTIKEL]], main: "LagerTest" }, { max: 60 }),
  "12.1-E21": JV("Falsch und richtig im Ablauf", { files: prog("Auswertung", `int[] ausgaenge = {12, 7, 15};
for (int i = 0; i <= ausgaenge.length; i++)
{
    System.out.println(ausgaenge[i]);
}`), main: "Auswertung" }, { files: prog("Auswertung", `int[] ausgaenge = {12, 7, 15};
for (int i = 0; i < ausgaenge.length; i++)
{
    System.out.println(ausgaenge[i]);
}`), main: "Auswertung" }, { max: 60 }),
  "12.2-E08": SQ("Falsch und richtig: Was bleibt übrig?", "DELETE FROM buchung\nWHERE kursnr = 307", "DELETE FROM buchung\nWHERE kursnr = 307 AND teilnehmernr = 204", { show: "SELECT * FROM buchung WHERE kursnr = 307" }),
  "12.2-E09": SQ("Falsch und richtig im Ergebnis", "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR 'Sicherheit'", "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit'"),
  "12.2-E10": SQ("Falsch und richtig im Ergebnis", "SELECT titel\nFROM kurs\nWHERE raumnr = NULL", "SELECT titel\nFROM kurs\nWHERE raumnr IS NULL"),
  "12.2-E13": SQ("Falsch und richtig im Ergebnis", "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.ticketnr = k.kundennr", "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr"),
  "12.2-E14": SQ("Falsch und richtig im Ergebnis", "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr = NULL", "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL")
};
