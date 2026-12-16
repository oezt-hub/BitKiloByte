/* Projektstand für das Java-Labor: Klassen, die zu Beginn der Lerneinheit fertig sind.
   Erzeugt mit tools/make_jlbasis.js – nicht von Hand ändern. */
window.JLBASIS = {
 "12.1-E02": [
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n}\n"
  }
 ],
 "12.1-E03": [
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}\n"
  }
 ],
 "12.1-E04": [
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        int nummer = 1001;\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}\n"
  }
 ],
 "12.1-E05": [
  {
   "name": "Rechnung",
   "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");\n    }\n}\n"
  }
 ],
 "12.1-A1": [
  {
   "name": "Rechnung",
   "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        nummer = nummer;\n        kunde = kunde;\n        netto = netto;\n    }\n}\n"
  }
 ],
 "12.1-E08": [
  {
   "name": "BonusTest",
   "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n        k3.willkommensbonusGeben();\n        k1.anzeigen();\n        k2.anzeigen();\n        k3.anzeigen();\n    }\n}\n"
  },
  {
   "name": "Bonuskonto",
   "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n}\n"
  }
 ],
 "12.1-E09": [
  {
   "name": "BonusTest",
   "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        k1.gutschreiben(200);\n        k1.einloesen(100);\n        k1.anzeigen();\n        double wert = k1.berechneWert();\n        System.out.println(\"Wert: \" + wert + \" Euro\");\n    }\n}\n"
  },
  {
   "name": "Bonuskonto",
   "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n\n    public void einloesen(int anzahl)\n    {\n        punkte = punkte - anzahl;\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public boolean reichtFuer(int anzahl)\n    {\n        return punkte >= anzahl;\n    }\n\n    public void uebertragen(Bonuskonto ziel, int anzahl)\n    {\n        einloesen(anzahl);\n        ziel.gutschreiben(anzahl);\n    }\n}\n"
  }
 ],
 "12.1-A2": [
  {
   "name": "BonusTest",
   "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k1.anzeigen();\n        k1.einloesen(300);\n        k1.gutschreiben(200);\n        k1.einloesen(300);\n        k1.anzeigen();\n        System.out.println(\"Wert: \" + k1.berechneWert() + \" Euro\");\n    }\n}\n"
  },
  {
   "name": "Bonuskonto",
   "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }\n\n    public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }\n}\n"
  }
 ],
 "12.1-E11": [
  {
   "name": "Sendung",
   "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n\n    public Sendung(String empfaenger, double gewicht)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n}\n"
  },
  {
   "name": "VersandTest",
   "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
  }
 ],
 "12.1-E12": [
  {
   "name": "Sendung",
   "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n}\n"
  },
  {
   "name": "VersandTest",
   "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
  }
 ],
 "12.1-E12b": [
  {
   "name": "Sendung",
   "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n}\n"
  },
  {
   "name": "VersandMenue",
   "code": "import java.util.Scanner;\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}\n"
  },
  {
   "name": "VersandTest",
   "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
  }
 ],
 "12.1-A3": [
  {
   "name": "Sendung",
   "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n\n    public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }\n\n    public int berechnePaketanzahl()\n    {\n        double rest = gewicht;\n        int pakete = 0;\n        while (rest > 0)\n        {\n            rest = rest - 31.5;\n            pakete = pakete + 1;\n        }\n        return pakete;\n    }\n}\n"
  },
  {
   "name": "VersandMenue",
   "code": "import java.util.Scanner;\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}\n"
  },
  {
   "name": "VersandTest",
   "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        for (int kg = 1; kg <= 12; kg++)\n        {\n            Sendung s = new Sendung(\"Test\", kg, \"S\");\n            System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");\n        }\n    }\n}\n"
  }
 ],
 "12.1-E21": [
  {
   "name": "Kunde",
   "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}\n"
  },
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}\n"
  }
 ],
 "12.1-E15": [
  {
   "name": "Kunde",
   "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}\n"
  },
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}\n"
  }
 ],
 "12.1-E16": [
  {
   "name": "Kunde",
   "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}\n"
  },
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}\n"
  },
  {
   "name": "Rechnungsbuch",
   "code": "import java.util.ArrayList;\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        rechnungen.add(r);\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n\n    public int zaehleOffen()\n    {\n        int anzahl = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Rechnung groessteOffene()\n    {\n        Rechnung max = null;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && (max == null || r.getBetrag() > max.getBetrag()))\n            {\n                max = r;\n            }\n        }\n        return max;\n    }\n}\n"
  }
 ],
 "12.1-A4": [
  {
   "name": "Kunde",
   "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}\n"
  },
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}\n"
  },
  {
   "name": "Rechnungsbuch",
   "code": "import java.util.ArrayList;\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n\n    public int zaehleOffen()\n    {\n        int anzahl = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Rechnung groessteOffene()\n    {\n        Rechnung max = null;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && (max == null || r.getBetrag() > max.getBetrag()))\n            {\n                max = r;\n            }\n        }\n        return max;\n    }\n\n    public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }\n\n    public void bezahlen(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            r.bezahlen();\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }\n\n    public void offeneFuerKunde(String firma)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n            {\n                r.anzeigen();\n            }\n        }\n    }\n\n    public void stornieren(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            rechnungen.remove(r);\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        if (suche(r.getNummer()) == null)\n        {\n            rechnungen.add(r);\n        }\n        else\n        {\n            System.out.println(\"Nummer \" + r.getNummer() + \" gibt es schon.\");\n        }\n    }\n}\n"
  }
 ],
 "12.1-E14": [
  {
   "name": "BuchTest",
   "code": "public class BuchTest\n{\n    public static void main(String[] args)\n    {\n        Kunde k1 = new Kunde(501, \"Bäckerei Schmitz\", \"Köln\");\n        Kunde k2 = new Kunde(502, \"Zweirad Brenner\", \"Dortmund\");\n        Rechnungsbuch rb = new Rechnungsbuch();\n        rb.hinzufuegen(new Rechnung(1031, 238.0, k1));\n        rb.hinzufuegen(new Rechnung(1032, 462.32, k2));\n        rb.hinzufuegen(new Rechnung(1034, 308.21, k2));\n        System.out.println(\"Offen: \" + rb.summeOffen() + \" Euro\");\n        rb.bezahlen(1032);\n        rb.bezahlen(1099);\n        System.out.println(\"Offen: \" + rb.summeOffen() + \" Euro\");\n        rb.offeneFuerKunde(\"Zweirad Brenner\");\n    }\n}\n"
  },
  {
   "name": "Kunde",
   "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}\n"
  },
  {
   "name": "Rechnung",
   "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}\n"
  },
  {
   "name": "Rechnungsbuch",
   "code": "import java.util.ArrayList;\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        rechnungen.add(r);\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n\n    public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }\n\n    public void bezahlen(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            r.bezahlen();\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }\n\n    public void offeneFuerKunde(String firma)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n            {\n                r.anzeigen();\n            }\n        }\n    }\n\n    public double summeOffenFuerKunde(String firma)\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n}\n"
  }
 ],
 "12.1-E18": [
  {
   "name": "Firmenkunde",
   "code": "public class Firmenkunde extends Kunde\n{\n    private String ustId;\n\n    public Firmenkunde(int kundennr, String name, String ort, String ustId)\n    {\n        super(kundennr, name, ort);\n        this.ustId = ustId;\n    }\n\n    public String getUstId()\n    {\n        return ustId;\n    }\n}\n"
  },
  {
   "name": "Kunde",
   "code": "public class Kunde\n{\n    protected int kundennr;\n    protected String name;\n    protected String ort;\n\n    public Kunde(int kundennr, String name, String ort)\n    {\n        this.kundennr = kundennr;\n        this.name = name;\n        this.ort = ort;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kundennr + \" \" + name + \", \" + ort);\n    }\n}\n"
  },
  {
   "name": "Privatkunde",
   "code": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        super(kundennr, name, ort);\n        this.ersteBestellung = ersteBestellung;\n    }\n}\n"
  },
  {
   "name": "Schulkunde",
   "code": "public class Schulkunde extends Kunde\n{\n    private String schulnummer;\n\n    public Schulkunde(int kundennr, String name, String ort, String schulnummer)\n    {\n        super(kundennr, name, ort);\n        this.schulnummer = schulnummer;\n    }\n}\n"
  }
 ],
 "12.1-E20": [
  {
   "name": "Buchung",
   "code": "import java.util.Scanner;\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 340.0;\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}\n"
  }
 ]
};
