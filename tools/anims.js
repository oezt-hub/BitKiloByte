/* Schritt-Animationen für alle Lerneinheiten (21.12.2026)
   Je Lerneinheit ein kurzes Beispielprogramm (Java) oder eine Abfrage (SQL). Die Schritte entstehen im Browser:
   Java führt das Programm Schritt für Schritt aus (JLAB.trace), SQL zerlegt die Abfrage (sqlStepAnim).
   sec = Abschnitt der Information (ab 0), an dessen Ende die Animation steht. */
const J = (title, sec, files, main, o) => ({ sec, block: Object.assign({ t: "anim", kind: "java", auto: true, title, files: files.map(([name, code]) => ({ name, code })), main }, o || {}) });
const Q = (title, sec, sql, o) => ({ sec, block: Object.assign({ t: "anim", kind: "sql", auto: true, title, sql }, o || {}) });

const BONUS = (extra) => `public class Bonuskonto
{
    private String kunde;
    private int punkte;

    public Bonuskonto(String kunde, int punkte)
    {
        this.kunde = kunde;
        this.punkte = punkte;
    }
${extra}
}`;
const ARTIKEL = `public class Artikel
{
    private int artikelnr;
    private int bestand;

    public Artikel(int artikelnr, int bestand)
    {
        this.artikelnr = artikelnr;
        this.bestand = bestand;
    }

    public int getArtikelnr()
    {
        return artikelnr;
    }

    public int getBestand()
    {
        return bestand;
    }

    public void auslagern(int menge)
    {
        bestand = bestand - menge;
    }
}`;


/* Version 14: Abläufe ohne Abfrage – Schritt für Schritt umbauen (kein SQL, kein Ergebnis) */
const T = (name, cols, rows) => ({ name, cols, rows });
const W1 = T("werkstattliste", ["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell", "leistungen"], [
  ["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit", "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt 12.50 (2×)"],
  ["7002", "20.11.2026", "1", "K-WS 101", "VW ID.3", "L2 Inspektion 240.00 (1×)"],
  ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit", "L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)"]]);
const NF1 = T("werkstattliste (1. NF)", ["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell", "leistungsnr", "bezeichnung", "preis", "menge"], [
  ["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit", "L1", "Ölwechsel", "89.00", "1"],
  ["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit", "L5", "Wischerblatt", "12.50", "2"],
  ["7002", "20.11.2026", "1", "K-WS 101", "VW ID.3", "L2", "Inspektion", "240.00", "1"],
  ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit", "L4", "Reifenwechsel", "60.00", "1"],
  ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit", "L1", "Ölwechsel", "89.00", "1"]]);
const AUF2 = T("auftrag", ["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell"], [["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit"], ["7002", "20.11.2026", "1", "K-WS 101", "VW ID.3"], ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit"]]);
const LEI = T("leistung", ["leistungsnr", "bezeichnung", "preis"], [["L1", "Ölwechsel", "89.00"], ["L2", "Inspektion", "240.00"], ["L4", "Reifenwechsel", "60.00"], ["L5", "Wischerblatt", "12.50"]]);
const POS = T("auftragsposition", ["auftragsnr", "leistungsnr", "menge"], [["7001", "L1", "1"], ["7001", "L5", "2"], ["7002", "L2", "1"], ["7003", "L4", "1"], ["7003", "L1", "1"]]);
const AUF3 = T("auftrag", ["auftragsnr", "datum", "fahrzeugnr"], [["7001", "12.11.2026", "3"], ["7002", "20.11.2026", "1"], ["7003", "02.12.2026", "3"]]);
const FZ = T("fahrzeug", ["fahrzeugnr", "kennzeichen", "modell"], [["1", "K-WS 101", "VW ID.3"], ["3", "K-WS 12", "Ford Transit"]]);
const E05 = { sec: 3, block: { t: "anim", kind: "sql", title: "Wie wird aus der Werkstattliste ein sauberes Tabellenmodell?", sql: "", noRes: true, tables: [W1], quiz: { 3: { q: "Gleich wird aufgeteilt. Wie oft steht der Ölwechsel L1 danach in der Tabelle leistung?", opts: ["einmal", "zweimal", "dreimal"], ok: 0, why: "L1 steht nur noch einmal da. Welche Aufträge ihn brauchen, steht in auftragsposition." } }, steps: [
  { tables: [W1], hl: { werkstattliste: [0, 2] }, x: "Die Werkstattliste von Herrn Schröder. In der Spalte leistungen stehen bei 7001 und 7003 mehrere Werte in einem Feld." },
  { tables: [NF1], hl: { "werkstattliste (1. NF)": [0, 1, 3, 4] }, x: "1. Normalform: Jede Leistung bekommt ihre eigene Zeile. Jetzt steht in jedem Feld genau ein Wert. Dafür wiederholen sich Datum, Kennzeichen und Modell." },
  { tables: [NF1], k: { "werkstattliste (1. NF)": "leistungsnr" }, hl: { "werkstattliste (1. NF)": [0, 4] }, x: "Der Ölwechsel L1 steht zweimal da, beide Male mit 89.00. Bezeichnung und Preis hängen nur an der leistungsnr, nicht am Auftrag." },
  { tables: [AUF2, LEI, POS], k: { auftrag: "auftragsnr", leistung: "leistungsnr" }, hl: { leistung: [0] }, x: "2. Normalform: Was nur am Auftrag hängt, kommt nach auftrag. Was nur an der Leistung hängt, kommt nach leistung. Die menge hängt an beidem und kommt nach auftragsposition. L1 steht jetzt nur noch einmal da." },
  { tables: [AUF2, LEI, POS], k: { auftrag: "fahrzeugnr" }, hl: { auftrag: [0, 2] }, x: "Noch ein Umweg: In auftrag hängen kennzeichen und modell an der fahrzeugnr, nicht an der Auftragsnummer. Deshalb steht „K-WS 12, Ford Transit“ zweimal da." },
  { tables: [AUF3, FZ, LEI, POS], k: { fahrzeug: "fahrzeugnr", auftrag: "fahrzeugnr" }, hl: { fahrzeug: [1] }, x: "3. Normalform: Kennzeichen und Modell ziehen in die Tabelle fahrzeug. In auftrag bleibt nur fahrzeugnr als Fremdschlüssel. Jede Angabe steht jetzt genau einmal in der Datenbank." }] } };
const FAHRER = T("mitarbeiter", ["persnr", "name"], [["201", "Lena Krüger"], ["202", "Murat Yilmaz"], ["203", "Sofia Wagner"]]);
const FAHRZ = T("fahrzeug", ["fahrzeugnr", "kennzeichen"], [["1", "K-WS 101"], ["3", "K-WS 12"]]);
const FAHRT0 = T("fahrt", ["fahrtnr", "datum", "km"], [["501", "04.11.2026", "46"], ["502", "05.11.2026", "112"], ["503", "11.11.2026", "38"]]);
const FAHRT1 = T("fahrt", ["fahrtnr", "datum", "km", "persnr", "fahrzeugnr"], [["501", "04.11.2026", "46", "201", "1"], ["502", "05.11.2026", "112", "202", "3"], ["503", "11.11.2026", "38", "203", "1"]]);
const BER = T("berechtigung", ["persnr", "fahrzeugnr", "seit"], [["201", "1", "01.03.2025"], ["202", "3", "15.06.2024"], ["203", "1", "01.09.2026"]]);
const E04 = { sec: 1, block: { t: "anim", kind: "sql", title: "Wie wird aus dem ER-Modell eine Tabelle nach der anderen?", sql: "", noRes: true, tables: [FAHRER], quiz: { 2: { q: "Ein Mitarbeiter fährt viele Fahrten. In welche Tabelle kommt persnr als Fremdschlüssel?", opts: ["in fahrt", "in mitarbeiter", "in fahrzeug"], ok: 0, why: "Der Fremdschlüssel geht zu den Vielen, also in fahrt." } }, steps: [
  { tables: [FAHRER, FAHRZ], k: { mitarbeiter: "persnr", fahrzeug: "fahrzeugnr" }, x: "Regel 1: Jeder Entitätstyp wird eine Tabelle. Aus Mitarbeiter und Fahrzeug entstehen zwei Tabellen. Das Schlüsselattribut wird Primärschlüssel." },
  { tables: [FAHRER, FAHRZ, FAHRT0], k: { fahrt: "fahrtnr" }, x: "Auch Fahrt ist ein Entitätstyp und wird eine Tabelle. Noch weiß eine Fahrt aber nicht, wer gefahren ist und mit welchem Fahrzeug." },
  { tables: [FAHRER, FAHRZ, FAHRT1], k: { fahrt: "persnr", mitarbeiter: "persnr" }, hl: { fahrt: [0, 1, 2] }, x: "Regel 2 (1:n): Ein Mitarbeiter fährt viele Fahrten. Deshalb wandert persnr als Fremdschlüssel in fahrt, also zu den Vielen. Genauso kommt fahrzeugnr in fahrt." },
  { tables: [FAHRER, FAHRZ, FAHRT1, BER], k: { berechtigung: "persnr" }, hl: { berechtigung: [0, 1, 2] }, x: "Regel 3 (n:m): Ein Mitarbeiter darf mehrere Fahrzeuge fahren, ein Fahrzeug haben mehrere Fahrer. Dafür entsteht die neue Tabelle berechtigung mit beiden Schlüsseln. Das Beziehungsattribut seit kommt dazu." }] } };

module.exports = {
  "12.1-E02": J("Was steht in einem neuen Objekt?", 3, [["RechnungTest.java", `public class RechnungTest
{
    public static void main(String[] args)
    {
        Rechnung r = new Rechnung();
        System.out.println("Objekt erzeugt");
    }
}`], ["Rechnung.java", `public class Rechnung
{
    private int nummer;
    private String kunde;
    private double netto;
    private boolean bezahlt;
}`]], "RechnungTest", { intro: "Die Klasse hat noch keinen Konstruktor. Trotzdem lässt sich ein Objekt erzeugen. Achten Sie auf die **Startwerte** der Attribute." }),
  "12.1-E03": J("Was passiert in main()?", 3, [["Anzeige.java", `public class Anzeige
{
    public static void main(String[] args)
    {
        String kunde = "Bäckerei Schmitz";
        double netto = 200.0;
        double brutto = netto * 1.19;
        System.out.println("Rechnung an " + kunde);
        System.out.println("Brutto: " + brutto + " Euro");
    }
}`]], "Anzeige"),
  "12.1-E04": J("Was passiert bei der Eingabe?", 1, [["Eingabe.java", `import java.util.Scanner;

public class Eingabe
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        System.out.println("Nettobetrag in Euro:");
        double netto = sc.nextDouble();
        double brutto = Math.round(netto * 1.19 * 100) / 100.0;
        System.out.println("Brutto: " + brutto + " Euro");
    }
}`]], "Eingabe", { input: ["250"], intro: "Im Beispiel tippt jemand **250** ein." }),
  "12.1-E05": J("Was passiert bei new?", 2, [["RechnungTest.java", `public class RechnungTest
{
    public static void main(String[] args)
    {
        Rechnung r1 = new Rechnung(1001, "Bäckerei Schmitz", 1030.0);
        Rechnung r2 = new Rechnung(1002, "Zweirad Brenner", 637.5);
    }
}`], ["Rechnung.java", `public class Rechnung
{
    private int nummer;
    private String kunde;
    private double netto;

    public Rechnung(int nummer, String kunde, double netto)
    {
        this.nummer = nummer;
        this.kunde = kunde;
        this.netto = netto;
    }
}`]], "RechnungTest"),
  "12.1-E08": J("Was passiert mit Parameter und Rückgabewert?", 0, [["BonusTest.java", `public class BonusTest
{
    public static void main(String[] args)
    {
        Bonuskonto k1 = new Bonuskonto("Zweirad Brenner", 340);
        k1.gutschreiben(200);
        double wert = k1.berechneWert();
        System.out.println("Wert: " + wert + " Euro");
    }
}`], ["Bonuskonto.java", BONUS(`
    public void gutschreiben(int anzahl)
    {
        punkte = punkte + anzahl;
    }

    public double berechneWert()
    {
        return punkte / 10.0;
    }`)]], "BonusTest"),
  "12.1-E09": J("Was passiert, wenn zu viele Punkte eingelöst werden?", 2, [["BonusTest.java", `public class BonusTest
{
    public static void main(String[] args)
    {
        Bonuskonto k3 = new Bonuskonto("Blumenhaus Thelen", 120);
        k3.einloesen(300);
        k3.einloesen(100);
    }
}`], ["Bonuskonto.java", BONUS(`
    public void einloesen(int anzahl)
    {
        if (anzahl <= punkte)
        {
            punkte = punkte - anzahl;
        }
        else
        {
            System.out.println("Nicht genug Punkte.");
        }
    }`)]], "BonusTest", { vary: { label: "Einlösen", find: "einloesen(300)", tpl: "einloesen({v})", values: ["300", "120", "50"] } }),
  "12.1-E10": J("Welcher Weg wird genommen?", 2, [["VersandTest.java", `public class VersandTest
{
    public static void main(String[] args)
    {
        Sendung s1 = new Sendung("Café Morgenrot", 2.0);
        Sendung s2 = new Sendung("Autohaus Ruhrblick", 2.5);
        double k1 = s1.berechneKosten();
        double k2 = s2.berechneKosten();
    }
}`], ["Sendung.java", `public class Sendung
{
    private String empfaenger;
    private double gewicht;

    public Sendung(String empfaenger, double gewicht)
    {
        this.empfaenger = empfaenger;
        this.gewicht = gewicht;
    }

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
}`]], "VersandTest", { max: 40, vary: { label: "Gewicht der ersten Sendung (kg)", find: '"Café Morgenrot", 2.0', tpl: '"Café Morgenrot", {v}', values: ["2.0", "1.5", "2.1"] } }),
  "12.1-E11": J("Welcher Fall trifft zu?", 0, [["Preis.java", `public class Preis
{
    public static void main(String[] args)
    {
        double gewicht = 12.0;
        String art = "E";
        double kosten;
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
        switch (art)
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
        System.out.println("Kosten: " + kosten + " Euro");
    }
}`]], "Preis", { vary: { label: "Gewicht (kg)", find: "double gewicht = 12.0;", tpl: "double gewicht = {v};", values: ["12.0", "1.0", "8.0", "40.0"] } }),
  "12.1-E12": J("Wie oft läuft die Schleife?", 1, [["Menue.java", `import java.util.Scanner;

public class Menue
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        int wahl;
        do
        {
            System.out.println("1 = Sendung, 0 = Ende");
            wahl = sc.nextInt();
            if (wahl == 1)
            {
                System.out.println("Gewicht in kg:");
                double gewicht = sc.nextDouble();
                while (gewicht <= 0)
                {
                    System.out.println("Bitte über 0:");
                    gewicht = sc.nextDouble();
                }
                System.out.println("Gewicht: " + gewicht + " kg");
            }
        }
        while (wahl != 0);
        System.out.println("Ende");
    }
}`]], "Menue", { input: ["1", "0", "3", "0"], max: 45, intro: "Im Beispiel tippt jemand nacheinander **1**, **0** (falsches Gewicht), **3** und **0** (Ende)." }),
  "12.1-E12b": J("Wie zählt die for-Schleife?", 0, [["Etiketten.java", `public class Etiketten
{
    public static void main(String[] args)
    {
        int anzahl = 3;
        for (int i = 1; i <= anzahl; i++)
        {
            System.out.println("Paket " + i + " von " + anzahl);
        }
        System.out.println("Fertig");
    }
}`]], "Etiketten", { vary: { label: "Anzahl Pakete", find: "int anzahl = 3;", tpl: "int anzahl = {v};", values: ["3", "1", "5"] } }),
  "12.1-E13": J("Wie kennt der Artikel seinen Lieferanten?", 2, [["LagerTest.java", `public class LagerTest
{
    public static void main(String[] args)
    {
        Lieferant l = new Lieferant(72, "Printwerk AG");
        Artikel a2 = new Artikel(2002, "Etikettendrucker", l);
        Artikel a3 = new Artikel(2003, "Thermorollen", l);
        a2.anzeigen();
    }
}`], ["Artikel.java", `public class Artikel
{
    private int artikelnr;
    private String bezeichnung;
    private Lieferant lieferant;

    public Artikel(int artikelnr, String bezeichnung, Lieferant lieferant)
    {
        this.artikelnr = artikelnr;
        this.bezeichnung = bezeichnung;
        this.lieferant = lieferant;
    }

    public void anzeigen()
    {
        System.out.println(bezeichnung + " von " + lieferant.getFirma());
    }
}`], ["Lieferant.java", `public class Lieferant
{
    private int nr;
    private String firma;

    public Lieferant(int nr, String firma)
    {
        this.nr = nr;
        this.firma = firma;
    }

    public String getFirma()
    {
        return firma;
    }
}`]], "LagerTest", { max: 45 }),
  "12.1-E14": J("Welche Methoden rufen sich gegenseitig auf?", 1, [["LagerTest.java", `public class LagerTest
{
    public static void main(String[] args)
    {
        Lager lager = new Lager();
        lager.hinzufuegen(new Artikel(2001, 8));
        lager.hinzufuegen(new Artikel(2002, 3));
        lager.auslagern(2002, 2);
    }
}`], ["Lager.java", `import java.util.ArrayList;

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
            }
        }
        return null;
    }

    public void auslagern(int artikelnr, int menge)
    {
        Artikel a = suche(artikelnr);
        if (a != null)
        {
            a.auslagern(menge);
        }
    }
}`], ["Artikel.java", ARTIKEL]], "LagerTest", { max: 60 }),
  "12.1-E15": J("Was passiert in der Liste?", 0, [["LagerTest.java", `import java.util.ArrayList;

public class LagerTest
{
    public static void main(String[] args)
    {
        ArrayList<Artikel> liste = new ArrayList<Artikel>();
        liste.add(new Artikel(2001, 8));
        liste.add(new Artikel(2002, 3));
        int summe = 0;
        for (Artikel a : liste)
        {
            summe = summe + a.getBestand();
        }
        System.out.println("Gesamtbestand: " + summe);
    }
}`], ["Artikel.java", ARTIKEL]], "LagerTest", { max: 50 }),
  "12.1-E16": J("Wie findet suche() den Artikel?", 0, [["LagerTest.java", `public class LagerTest
{
    public static void main(String[] args)
    {
        Lager lager = new Lager();
        lager.hinzufuegen(new Artikel(2001, 8));
        lager.hinzufuegen(new Artikel(2002, 3));
        lager.hinzufuegen(new Artikel(2003, 40));
        Artikel gefunden = lager.suche(2002);
    }
}`], ["Lager.java", `import java.util.ArrayList;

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
            }
        }
        return null;
    }
}`], ["Artikel.java", ARTIKEL]], "LagerTest", { max: 60 }),
  "12.1-E17": J("Was passiert bei super(…)?", 1, [["KundenTest.java", `public class KundenTest
{
    public static void main(String[] args)
    {
        Firmenkunde f = new Firmenkunde(601, "Café Morgenrot", "Bonn", "DE123456789");
        f.anzeigen();
    }
}`], ["Kunde.java", `public class Kunde
{
    protected int kundennr;
    protected String name;
    protected String ort;

    public Kunde(int kundennr, String name, String ort)
    {
        this.kundennr = kundennr;
        this.name = name;
        this.ort = ort;
    }

    public void anzeigen()
    {
        System.out.println(kundennr + " " + name + ", " + ort);
    }
}`], ["Firmenkunde.java", `public class Firmenkunde extends Kunde
{
    private String ustId;

    public Firmenkunde(int kundennr, String name, String ort, String ustId)
    {
        super(kundennr, name, ort);
        this.ustId = ustId;
    }
}`]], "KundenTest"),
  "12.1-E18": J("Welche Methode wird aufgerufen?", 2, [["KundenTest.java", `import java.util.ArrayList;

public class KundenTest
{
    public static void main(String[] args)
    {
        ArrayList<Kunde> kunden = new ArrayList<Kunde>();
        kunden.add(new Firmenkunde("Café Morgenrot"));
        kunden.add(new Privatkunde("Lena Hoffmann"));
        for (Kunde k : kunden)
        {
            System.out.println(k.getName() + ": " + k.berechneRabattProzent() + " %");
        }
    }
}`], ["Kunde.java", `public abstract class Kunde
{
    protected String name;

    public Kunde(String name)
    {
        this.name = name;
    }

    public String getName()
    {
        return name;
    }

    public abstract double berechneRabattProzent();
}`], ["Firmenkunde.java", `public class Firmenkunde extends Kunde
{
    public Firmenkunde(String name)
    {
        super(name);
    }

    @Override
    public double berechneRabattProzent()
    {
        return 3;
    }
}`], ["Privatkunde.java", `public class Privatkunde extends Kunde
{
    public Privatkunde(String name)
    {
        super(name);
    }

    @Override
    public double berechneRabattProzent()
    {
        return 5;
    }
}`]], "KundenTest", { max: 50 }),
  "12.1-E19": J("Was passiert bei einer falschen Eingabe?", 1, [["Buchung.java", `import java.util.Scanner;

public class Buchung
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        int teilnehmer = 0;
        boolean ok = false;
        do
        {
            System.out.println("Wie viele Teilnehmende?");
            String eingabe = sc.nextLine();
            try
            {
                teilnehmer = Integer.parseInt(eingabe);
                ok = true;
            }
            catch (NumberFormatException e)
            {
                System.out.println("Bitte eine ganze Zahl eingeben.");
            }
        }
        while (!ok);
        System.out.println("Gebucht: " + teilnehmer);
    }
}`]], "Buchung", { input: ["drei", "3"], max: 40, intro: "Im Beispiel tippt jemand zuerst **drei** und dann **3**." }),
  "12.1-E21": J("Wie wird das Array durchlaufen?", 1, [["Auswertung.java", `public class Auswertung
{
    public static void main(String[] args)
    {
        int[] ausgaenge = {12, 7, 15, 4, 9};
        int summe = 0;
        for (int i = 0; i < ausgaenge.length; i++)
        {
            summe = summe + ausgaenge[i];
        }
        System.out.println("Summe: " + summe + " Stück");
    }
}`]], "Auswertung", { max: 40 }),

  "12.2-E04": E04,
  "12.2-E05": E05,
  "12.2-E07": Q("Was passiert beim Anlegen?", 2, "", { base: "", stmts: ["CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n)", "INSERT INTO raum (raumnr, bezeichnung, plaetze)\nVALUES ('1.05', 'Seminarraum Ost', 12)", "INSERT INTO raum (raumnr, bezeichnung, plaetze)\nVALUES ('2.14', 'EDV-Schulungsraum', 16)"] }),
  "12.2-E08": Q("Was passiert bei INSERT, UPDATE und DELETE?", 0, "", { stmts: ["INSERT INTO raum (raumnr, bezeichnung, plaetze)\nVALUES ('1.10', 'Seminarraum Nord', 14)", "UPDATE raum\nSET plaetze = 18\nWHERE raumnr = '1.10'", "DELETE FROM raum\nWHERE raumnr = '1.10'"] }),
  "12.2-E09": Q("Was macht WHERE?", 1, "SELECT titel, kosten\nFROM kurs\nWHERE kosten > 150", { vary: { label: "Grenze", find: "kosten > 150", tpl: "kosten > {v}", values: ["150", "100", "300"] } }),
  "12.2-E10": Q("Was macht ORDER BY?", 0, "SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC", { vary: { label: "Richtung", find: "kosten DESC", tpl: "kosten {v}", values: ["DESC", "ASC"] } }),
  "12.2-E11": Q("Wie rechnen COUNT und SUM?", 1, "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten\nFROM ticket\nWHERE status = 'erledigt'"),
  "12.2-E12": Q("Was macht GROUP BY?", 0, "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie\nORDER BY anzahl DESC"),
  "12.2-E14": Q("Was macht LEFT JOIN anders?", 1, "SELECT kunde.firma, ticket.ticketnr\nFROM kunde\nLEFT JOIN ticket ON kunde.kundennr = ticket.kundennr"),
};
