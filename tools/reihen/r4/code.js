/* Reihe 4 (Lagerverwaltung, Herr Lindner): Java-Bausteine, die mehrere Lerneinheiten nutzen.
   Bestände sind ganze Zahlen (int), damit keine Rundungsreste entstehen. Meldebestand: unter 5 Stück ist ein Artikel knapp. */
const LIEFERANT = `public class Lieferant
{
    private int nummer;
    private String firma;
    private String ort;

    public Lieferant(int nummer, String firma, String ort)
    {
        this.nummer = nummer;
        this.firma = firma;
        this.ort = ort;
    }

    public int getNummer()
    {
        return nummer;
    }

    public String getFirma()
    {
        return firma;
    }

    public String getOrt()
    {
        return ort;
    }

    public void setOrt(String ort)
    {
        this.ort = ort;
    }
}`;

const ARTIKEL_KOPF = `public class Artikel
{
    private int artikelnr;
    private String bezeichnung;
    private int bestand;
    private Lieferant lieferant;

    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)
    {
        this.artikelnr = artikelnr;
        this.bezeichnung = bezeichnung;
        this.bestand = bestand;
        this.lieferant = lieferant;
    }
`;
const ARTIKEL_GET = `
    public int getArtikelnr()
    {
        return artikelnr;
    }

    public String getBezeichnung()
    {
        return bezeichnung;
    }

    public int getBestand()
    {
        return bestand;
    }

    public Lieferant getLieferant()
    {
        return lieferant;
    }

    public boolean istKnapp()
    {
        return bestand < 5;
    }

    public void auslagern(int menge)
    {
        bestand = bestand - menge;
    }
`;
const ARTIKEL_ANZ = `
    public void anzeigen()
    {
        System.out.println(artikelnr + " | " + bezeichnung + " | " + bestand + " Stück | " + lieferant.getFirma());
    }
`;
const ARTIKEL = ARTIKEL_KOPF + ARTIKEL_GET + ARTIKEL_ANZ + "}";

const LAGER_KOPF = `import java.util.ArrayList;

public class Lager
{
    private ArrayList<Artikel> artikelListe;

    public Lager()
    {
        artikelListe = new ArrayList<Artikel>();
    }

    public void hinzufuegen(Artikel a)
    {
        artikelListe.add(a);
    }

    public int getAnzahl()
    {
        return artikelListe.size();
    }

    public void alleAnzeigen()
    {
        for (Artikel a : artikelListe)
        {
            a.anzeigen();
        }
    }

    public int gesamtBestand()
    {
        int summe = 0;
        for (Artikel a : artikelListe)
        {
            summe = summe + a.getBestand();
        }
        return summe;
    }
`;
const LAGER_SUCHE = `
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
        else
        {
            System.out.println("Artikel " + artikelnr + " nicht gefunden.");
        }
    }

    public void knappeVonLieferant(String firma)
    {
        for (Artikel a : artikelListe)
        {
            if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))
            {
                a.anzeigen();
            }
        }
    }
`;
const LAGER15 = LAGER_KOPF + "}";
const LAGER = LAGER_KOPF + LAGER_SUCHE + "}";

const TEST13 = `public class LagerTest
{
    public static void main(String[] args)
    {
        Lieferant l1 = new Lieferant(71, "Scantec GmbH", "Bielefeld");
        Lieferant l2 = new Lieferant(72, "Printwerk AG", "Essen");
        Artikel a1 = new Artikel(2001, "Barcode-Scanner", 8, l1);
        Artikel a2 = new Artikel(2002, "Etikettendrucker", 3, l2);
        Artikel a3 = new Artikel(2003, "Thermorollen", 40, l2);
        a1.anzeigen();
        a2.anzeigen();
        a3.anzeigen();
    }
}`;
const TEST13_OUT = "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH\n2002 | Etikettendrucker | 3 Stück | Printwerk AG\n2003 | Thermorollen | 40 Stück | Printwerk AG";

const TEST15 = `public class LagerTest
{
    public static void main(String[] args)
    {
        Lieferant l1 = new Lieferant(71, "Scantec GmbH", "Bielefeld");
        Lieferant l2 = new Lieferant(72, "Printwerk AG", "Essen");
        Lager lager = new Lager();
        lager.hinzufuegen(new Artikel(2001, "Barcode-Scanner", 8, l1));
        lager.hinzufuegen(new Artikel(2002, "Etikettendrucker", 3, l2));
        lager.hinzufuegen(new Artikel(2003, "Thermorollen", 40, l2));
        lager.alleAnzeigen();
        System.out.println("Artikel: " + lager.getAnzahl());
        System.out.println("Bestand: " + lager.gesamtBestand() + " Stück");
    }
}`;
const TEST15_OUT = TEST13_OUT + "\nArtikel: 3\nBestand: 51 Stück";

const TEST = `public class LagerTest
{
    public static void main(String[] args)
    {
        Lieferant l1 = new Lieferant(71, "Scantec GmbH", "Bielefeld");
        Lieferant l2 = new Lieferant(72, "Printwerk AG", "Essen");
        Lager lager = new Lager();
        lager.hinzufuegen(new Artikel(2001, "Barcode-Scanner", 8, l1));
        lager.hinzufuegen(new Artikel(2002, "Etikettendrucker", 3, l2));
        lager.hinzufuegen(new Artikel(2003, "Thermorollen", 40, l2));
        System.out.println("Bestand: " + lager.gesamtBestand() + " Stück");
        lager.auslagern(2001, 5);
        lager.auslagern(2099, 1);
        System.out.println("Bestand: " + lager.gesamtBestand() + " Stück");
        lager.knappeVonLieferant("Printwerk AG");
    }
}`;
const TEST_OUT = "Bestand: 51 Stück\nArtikel 2099 nicht gefunden.\nBestand: 46 Stück\n2002 | Etikettendrucker | 3 Stück | Printwerk AG";

module.exports = { LIEFERANT, ARTIKEL_KOPF, ARTIKEL_GET, ARTIKEL_ANZ, ARTIKEL, LAGER_KOPF, LAGER_SUCHE, LAGER15, LAGER, TEST13, TEST13_OUT, TEST15, TEST15_OUT, TEST, TEST_OUT };
