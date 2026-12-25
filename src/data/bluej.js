/* BlueJ-Ecke: Anleitungen, Testfälle und Musterlösungen zum Nachbauen in BlueJ.
   Erzeugt mit tools/make_bluej.js – nicht von Hand ändern. */
window.BLUEJ = {
 "vonByteBach": [
  "Schalten Sie im Code-Fenster von ByteBach auf **⌨️ Code** und kopieren Sie Ihren Code (Strg + A, dann Strg + C).",
  "Öffnen Sie in BlueJ das Projekt der Reihe oder legen Sie es an (**Projekt → Neues Projekt**).",
  "Legen Sie für **jede Klasse** eine eigene BlueJ-Klasse mit genau diesem Namen an (**Neue Klasse**). Auch die Reiter mit dem Zusatz „vorgegeben“ sind Klassen, die BlueJ braucht.",
  "Doppelklick auf die Klasse öffnet den Editor. Löschen Sie die Vorlage von BlueJ **vollständig**, fügen Sie Ihren Code ein (Strg + V) und klicken Sie auf **Übersetzen**.",
  "Testen Sie wie unten beschrieben: per Rechtsklick auf die Klasse, im Objektinspektor oder in der Direkteingabe."
 ],
 "vergleich": [
  [
   "Code-Fenster unter der Aufgabe",
   "Editor: Doppelklick auf die Klasse"
  ],
  [
   "🔍 Code prüfen",
   "Übersetzen (BlueJ prüft nur die Schreibweise, Testfälle gibt es nicht)"
  ],
  [
   "▶ Ausführen",
   "Rechtsklick auf die Klasse → `void main(String[] args)`"
  ],
  [
   "Objektansicht unter dem Code",
   "Objektinspektor: Doppelklick auf das rote Objekt"
  ],
  [
   "Terminal unter dem Code",
   "eigenes Terminal-Fenster"
  ],
  [
   "🧩 Blöcke",
   "gibt es in BlueJ nicht"
  ],
  [
   "Fehlermeldung mit deutscher Erklärung und Zeilennummer",
   "englische Meldung unten im Editor (Übersetzer am Ende dieser Seite)"
  ],
  [
   "Dialogfenster (JOptionPane) erscheinen im Browser",
   "eigenes Fenster, manchmal hinter BlueJ: dann in der Taskleiste suchen"
  ],
  [
   "Java-Fenster (JFrame) erscheint unter dem Terminal",
   "eigenes Fenster neben BlueJ; vor dem nächsten Start mit ✕ schließen"
  ]
 ],
 "grundlagen": [
  {
   "titel": "Ein Projekt anlegen",
   "schritte": [
    "Menü **Projekt → Neues Projekt**. Geben Sie den Projektnamen ein, zum Beispiel `wheresoft-rechnung`. In diesem Projekt bauen Sie die ganze Reihe weiter.",
    "Speichern Sie das Projekt dort, wo Sie es nächste Stunde wiederfinden: im persönlichen Ordner, auf dem Netzlaufwerk oder auf einem USB-Stick. Auf dem Desktop des Schulrechners ist es in der nächsten Woche oft nicht mehr da.",
    "Ein Projekt ist ein Ordner. Darin liegt für jede Klasse eine Datei, die genauso heißt wie die Klasse: `Rechnung.java`."
   ]
  },
  {
   "titel": "Eine Klasse anlegen und übersetzen",
   "schritte": [
    "**Neue Klasse**: Name genau wie im Klassendiagramm, zum Beispiel `Rechnung`, Art „Klasse“.",
    "Doppelklick auf die Klasse öffnet den Editor. Löschen Sie die Vorlage bis auf das Grundgerüst oder ganz, wenn Sie fertigen Code einfügen.",
    "**Übersetzen**: Unten steht „Klasse übersetzt – keine Syntaxfehler“. Bei einem Fehler markiert BlueJ die Zeile und zeigt die Meldung unten im Editor.",
    "Schraffierte Klassen im Klassenfenster sind noch nicht übersetzt."
   ]
  },
  {
   "titel": "Objekte per Rechtsklick erzeugen",
   "schritte": [
    "Rechtsklick auf die Klasse → `new Rechnung(…)` wählen.",
    "Werte eintragen: Text in Anführungszeichen (\"Bäckerei Schmitz\"), Kommazahlen mit Punkt (1030.0). Dann OK.",
    "Das Objekt erscheint unten als rotes Kästchen in der Objektleiste.",
    "Braucht der Konstruktor ein anderes Objekt (zum Beispiel einen Lieferanten), tragen Sie den Namen dieses Objekts ein (`lieferant1`) oder klicken das rote Objekt an.",
    "Sobald die Klasse einen eigenen Konstruktor hat, gibt es `new Rechnung()` ohne Werte nicht mehr."
   ]
  },
  {
   "titel": "Der Objektinspektor",
   "schritte": [
    "Doppelklick auf das rote Objekt öffnet den **Objektinspektor**.",
    "Dort steht jedes Attribut mit seinem Wert, auch die Startwerte: `int` 0, `double` 0.0, `boolean` false, `String` null.",
    "Zeigt ein Attribut auf ein anderes Objekt, öffnet ein Doppelklick auf den Pfeil dieses Objekt."
   ]
  },
  {
   "titel": "Methoden an einem Objekt aufrufen",
   "schritte": [
    "Rechtsklick auf das rote Objekt → Methode wählen, zum Beispiel `void anzeigen()`.",
    "Braucht die Methode Werte, fragt BlueJ danach.",
    "Gibt die Methode etwas zurück, zeigt BlueJ das Ergebnis in einem kleinen Fenster. Ausgaben mit `System.out.println` erscheinen im Terminal."
   ]
  },
  {
   "titel": "Ein Programm mit main starten",
   "schritte": [
    "Rechtsklick auf die Klasse mit main → `void main(String[] args)` → OK.",
    "Das Terminal öffnet sich. Eingaben tippen Sie dort ein und bestätigen mit Enter.",
    "Kommazahlen tippen Sie im Terminal auf deutschen Rechnern mit Komma ein (2,5). Ganze Zahlen wie 3 funktionieren immer."
   ]
  },
  {
   "titel": "Die Direkteingabe",
   "schritte": [
    "Menü **Ansicht → Direkteingabe** öffnet ein Eingabefeld unten rechts.",
    "Dort probieren Sie Ausdrücke wie `7 / 2` oder einzelne Anweisungen aus, ohne eine Klasse zu schreiben.",
    "Die Testfälle unten können Sie Zeile für Zeile in die Direkteingabe tippen. Alternativ schreiben Sie eine kleine Testklasse mit main."
   ]
  }
 ],
 "reihen": [
  {
   "id": "12.1-R1",
   "kurz": "R1",
   "titel": "Reihe 1: Das Rechnungsprogramm",
   "projekt": "wheresoft-rechnung",
   "tipps": [
    "E01: Projekt `wheresoft-rechnung` anlegen, Klasse `Rechnung` anlegen, Vorlage bis auf das Grundgerüst löschen, übersetzen.",
    "E02: Rechtsklick auf die Klasse → `new Rechnung()` → OK. Doppelklick auf das rote Objekt zeigt im Objektinspektor die Startwerte.",
    "E02, Aufgabe 7: Die Ausdrücke `7 / 2`, `7.0 / 2` und `\"Netto: \" + 100 + 19` in der Direkteingabe ausprobieren.",
    "E03 und E04: main starten mit Rechtsklick auf die Klasse → `void main(String[] args)`. Eingaben im Terminal.",
    "E05: Rechtsklick auf die Klasse → `new Rechnung(int nummer, String kunde, double netto)` → Werte eintragen (Text in Anführungszeichen) → OK. Die Rechnungen 1001 und 1002 im Objektinspektor vergleichen."
   ],
   "einheiten": [
    {
     "id": "12.1-E01",
     "titel": "Eine Rechnung für das ganze Team beschreiben",
     "start": [],
     "aufgaben": [
      {
       "nr": "4",
       "titel": "Die Klasse Rechnung anlegen",
       "tier": "standard",
       "x": "Schreiben Sie in BlueJ das Grundgerüst der Klasse `Rechnung` und übersetzen Sie.",
       "tests": [
        {
         "t": "Die Klasse `Rechnung` wird ohne Fehler übersetzt.",
         "code": "",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "7",
       "titel": "Übertragen: die Klasse Kunde",
       "tier": "experte",
       "x": "Für den Versand braucht die Buchhaltung später Kundendaten: Kundennummer, Firma, Ort und ob jemand Stammkunde ist. Zeichnen Sie das Klassendiagramm der Klasse `Kunde` und legen Sie die Klasse im selben Projekt an.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Rechnung",
       "code": "public class Rechnung\n{\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E02",
     "titel": "Rechnungsangaben so speichern, dass das Programm rechnen kann",
     "start": [
      {
       "name": "Rechnung",
       "code": "public class Rechnung\n{\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Die Attribute programmieren",
       "tier": "basis",
       "x": "Ergänzen Sie in BlueJ die vier Attribute der Klasse `Rechnung`.",
       "tests": [
        {
         "t": "Erzeugen Sie die Objekte und vergleichen Sie sie im Objektinspektor.",
         "code": "Rechnung r1 = new Rechnung();",
         "main": "",
         "input": []
        }
       ],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Rechnung",
       "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E03",
     "titel": "Die Rechnung anzeigen und das Brutto berechnen lassen",
     "start": [
      {
       "name": "Rechnung",
       "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Herrn Brandts Anzeige programmieren",
       "tier": "basis",
       "x": "Ergänzen Sie Ihre Klasse `Rechnung` um die main-Methode aus der Information. Starten Sie das Programm und vergleichen Sie die Ausgabe mit Herrn Brandts Skizze.",
       "tests": [],
       "out": "Rechnung 1001 an Bäckerei Schmitz\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
      },
      {
       "nr": "6",
       "titel": "Die Anzeige für Rechnung 1002 mit Cent",
       "tier": "standard",
       "x": "Herr Brandt testet mit Rechnung 1002 an Zweirad Brenner über 637,50 Euro netto. Ändern Sie Ihr Programm, ergänzen Sie eine Zeile mit der Umsatzsteuer und runden Sie den Bruttobetrag auf Cent.",
       "tests": [],
       "out": "Rechnung 1002 an Zweirad Brenner\nNetto: 637.5 Euro\nUmsatzsteuer: 121.125 Euro\nBrutto: 758.63 Euro"
      },
      {
       "nr": "8",
       "titel": "Skonto berechnen",
       "tier": "experte",
       "x": "Zahlt ein Kunde innerhalb von 10 Tagen, darf er 2 % Skonto vom Bruttobetrag abziehen. Ergänzen Sie die Anzeige um Skonto und Zahlbetrag. Testen Sie mit 1000 Euro netto.",
       "tests": [],
       "out": "Brutto: 1190.0 Euro\nSkonto: 23.8 Euro\nZahlbetrag: 1166.2 Euro"
      }
     ],
     "ende": [
      {
       "name": "Rechnung",
       "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        int nummer = 1001;\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E04",
     "titel": "Den Nettobetrag selbst eintippen",
     "start": [
      {
       "name": "Rechnung",
       "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        int nummer = 1001;\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "5",
       "titel": "Die ganze Rechnung eingeben",
       "tier": "standard",
       "x": "Herr Brandt möchte auch Rechnungsnummer und Kunde eintippen. Erweitern Sie Ihr Programm: Es fragt nacheinander nach Nummer, Kunde und Nettobetrag und zeigt dann die Rechnung wie in seiner Skizze.",
       "tests": [],
       "out": "Rechnungsnummer:\n> 1004\nKunde:\n> Getränke Quelle\nNettobetrag in Euro:\n> 300\nRechnung 1004 an Getränke Quelle\nNetto: 300.0 Euro\nBrutto: 357.0 Euro"
      },
      {
       "nr": "7",
       "titel": "Eine Rechnungsposition berechnen",
       "tier": "experte",
       "x": "Herr Brandt will einzelne Positionen prüfen. Schreiben Sie ein Programm, das Artikel (Text), Menge (ganze Zahl) und Einzelpreis (Kommazahl) einliest und den Positionsbetrag netto und brutto ausgibt.",
       "tests": [],
       "out": "Artikel:\n> Barcode-Scanner\nMenge:\n> 3\nEinzelpreis:\n> 129,5\nBarcode-Scanner: 388.5 Euro netto, 462.32 Euro brutto"
      }
     ],
     "ende": [
      {
       "name": "Rechnung",
       "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E05",
     "titel": "Viele Rechnungen mit eigenen Werten anlegen",
     "start": [
      {
       "name": "Rechnung",
       "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Den Konstruktor schreiben",
       "tier": "basis",
       "x": "Ergänzen Sie Ihre Klasse `Rechnung` um den Konstruktor.",
       "tests": [
        {
         "t": "Erzeugen Sie die Objekte und vergleichen Sie sie im Objektinspektor.",
         "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);",
         "main": "",
         "input": []
        },
        {
         "t": "Rechnung 1001 (Bäckerei Schmitz, 1030.0 Euro) lässt sich erzeugen.",
         "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "Rechnung 1002 (Zweirad Brenner, 637.5 Euro) hat ihre eigenen Werte.",
         "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "Eine neue Rechnung ist noch nicht bezahlt (`bezahlt` ist `false`).",
         "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Das Testprogramm für Herrn Brandt",
       "tier": "standard",
       "x": "Schreiben Sie die main-Methode so, wie Herr Brandt testen will: Sie liest einen Nettobetrag ein und erzeugt damit die Rechnung 1001 an die Bäckerei Schmitz. Außerdem erzeugt sie die Rechnung 1002 an Zweirad Brenner über 200 Euro. Für beide zeigt sie Nummer, Kunde, Netto und Brutto (auf Cent gerundet) an.",
       "tests": [],
       "out": "Nettobetrag:\n> 100\nRechnung 1001 an Bäckerei Schmitz\nNetto: 100.0 Euro\nBrutto: 119.0 Euro\nRechnung 1002 an Zweirad Brenner\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
      }
     ],
     "ende": [
      {
       "name": "Rechnung",
       "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        nummer = nummer;\n        kunde = kunde;\n        netto = netto;\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-A1",
     "titel": "Abnahme: Die Klasse Rechnung",
     "start": [
      {
       "name": "Rechnung",
       "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        nummer = nummer;\n        kunde = kunde;\n        netto = netto;\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "6",
       "titel": "Änderungswunsch: Rechnungsdatum",
       "tier": "experte",
       "x": "Herr Brandt möchte zusätzlich das Rechnungsdatum (als Text, z. B. \"12.01.2027\") speichern und anzeigen.",
       "tests": [],
       "out": "Rechnung 1001 an Bäckerei Schmitz vom 12.01.2027\nNetto: 100.0 Euro\nBrutto: 119.0 Euro"
      }
     ],
     "ende": [
      {
       "name": "Rechnung",
       "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n}\n"
      }
     ]
    }
   ]
  },
  {
   "id": "12.1-R2",
   "kurz": "R2",
   "titel": "Reihe 2: Das Bonusprogramm",
   "projekt": "wheresoft-bonus",
   "tipps": [
    "Objekt per Rechtsklick auf `Bonuskonto` erzeugen, dann Rechtsklick auf das rote Objekt → `void anzeigen()`. Die Ausgabe erscheint im Terminal.",
    "E08: Rechtsklick auf das Konto → `gutschreiben(200)`, danach `berechneWert()`. Das Ergebnis zeigt BlueJ in einem Fenster.",
    "E09: Blumenhaus Thelen mit 120 Punkten erzeugen und `einloesen(300)` aufrufen. Der Objektinspektor zeigt danach weiter 120 Punkte."
   ],
   "einheiten": [
    {
     "id": "12.1-E07",
     "titel": "Alle Konten einheitlich anzeigen",
     "start": [],
     "aufgaben": [
      {
       "nr": "4",
       "titel": "Die Klasse Bonuskonto schreiben",
       "tier": "basis",
       "x": "Schreiben Sie in BlueJ die Klasse `Bonuskonto` aus der Information (Attribute, Konstruktor, `anzeigen()`).",
       "tests": [
        {
         "t": "Das Konto „Zweirad Brenner“ mit 340 Punkten lässt sich erzeugen.",
         "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`anzeigen()` zeigt: Zweirad Brenner: 340 Punkte",
         "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.anzeigen();",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Die Kontenübersicht für Frau Roth",
       "tier": "standard",
       "x": "Ergänzen Sie `willkommensbonusGeben()` in der Klasse Bonuskonto (aus der Information oder aus Aufgabe 4). Schreiben Sie dann die Klasse `BonusTest`: Sie erzeugt die Konten Zweirad Brenner (340), Café Morgenrot (120) und Blumenhaus Thelen (0), bucht für den Neukunden Blumenhaus Thelen den Willkommensbonus und zeigt alle drei Konten an.",
       "tests": [],
       "out": "Zweirad Brenner: 340 Punkte\nCafé Morgenrot: 120 Punkte\nBlumenhaus Thelen: 50 Punkte"
      },
      {
       "nr": "8",
       "titel": "Kurzanzeige für die Kundenkarte",
       "tier": "experte",
       "x": "Auf der Kundenkarte ist wenig Platz. Schreiben Sie die Methode `anzeigenKurz()`, die nur den Punktestand ausgibt (zum Beispiel `340 P.`), und ergänzen Sie das Klassendiagramm.",
       "tests": [],
       "out": "340 P."
      }
     ],
     "ende": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n        k3.willkommensbonusGeben();\n        k1.anzeigen();\n        k2.anzeigen();\n        k3.anzeigen();\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E08",
     "titel": "Beliebige Punktzahlen buchen und den Euro-Wert nennen",
     "start": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n        k3.willkommensbonusGeben();\n        k1.anzeigen();\n        k2.anzeigen();\n        k3.anzeigen();\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "4",
       "titel": "Bonuskonto erweitern",
       "tier": "basis",
       "x": "Ergänzen Sie die Klasse Bonuskonto um `gutschreiben(int anzahl)` und `berechneWert()`.",
       "tests": [
        {
         "t": "`gutschreiben(200)` erhöht 340 auf 540 Punkte.",
         "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.gutschreiben(200);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`berechneWert()` liefert danach 54.0",
         "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.gutschreiben(200);\nSystem.out.println(k.berechneWert());",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Frau Roths Buchungen der Woche",
       "tier": "standard",
       "x": "Die Methode `einloesen(int anzahl)` (aus der Information) steht schon in `Bonuskonto`. Schreiben Sie `BonusTest` für die Buchungen der Woche: Zweirad Brenner startet mit 340 Punkten, bekommt 200 Punkte für eine Schulung und löst 100 Punkte ein. Danach zeigen Sie Konto und Wert in Euro an.",
       "tests": [],
       "out": "Zweirad Brenner: 440 Punkte\nWert: 44.0 Euro"
      },
      {
       "nr": "7",
       "titel": "Reicht es für eine Schulung?",
       "tier": "experte",
       "x": "Eine Schulungsstunde kostet 250 Punkte. Schreiben Sie die Methode `reichtFuer(int anzahl)`, die `true` liefert, wenn das Konto mindestens so viele Punkte hat, sonst `false`.",
       "tests": [],
       "out": ""
      },
      {
       "nr": "8",
       "titel": "Punkte übertragen",
       "tier": "experte",
       "x": "Kunden dürfen Punkte an andere Kunden verschenken. Schreiben Sie `uebertragen(Bonuskonto ziel, int anzahl)`: Die Punkte werden hier abgezogen und dem Zielkonto gutgeschrieben.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        k1.gutschreiben(200);\n        k1.einloesen(100);\n        k1.anzeigen();\n        double wert = k1.berechneWert();\n        System.out.println(\"Wert: \" + wert + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n\n    public void einloesen(int anzahl)\n    {\n        punkte = punkte - anzahl;\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public boolean reichtFuer(int anzahl)\n    {\n        return punkte >= anzahl;\n    }\n\n    public void uebertragen(Bonuskonto ziel, int anzahl)\n    {\n        einloesen(anzahl);\n        ziel.gutschreiben(anzahl);\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E09",
     "titel": "Ein Minus auf dem Konto verhindern",
     "start": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        k1.gutschreiben(200);\n        k1.einloesen(100);\n        k1.anzeigen();\n        double wert = k1.berechneWert();\n        System.out.println(\"Wert: \" + wert + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n\n    public void einloesen(int anzahl)\n    {\n        punkte = punkte - anzahl;\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public boolean reichtFuer(int anzahl)\n    {\n        return punkte >= anzahl;\n    }\n\n    public void uebertragen(Bonuskonto ziel, int anzahl)\n    {\n        einloesen(anzahl);\n        ziel.gutschreiben(anzahl);\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "4",
       "titel": "Das Konto schützen",
       "tier": "basis",
       "x": "Kapseln Sie die Klasse Bonuskonto: beide Attribute `private`, Getter `getPunkte()` und `getKunde()`, und `einloesen` mit Prüfung.",
       "tests": [
        {
         "t": "Blumenhaus Thelen (120 Punkte): `einloesen(300)` meldet „Abgelehnt“, die Punkte bleiben 120.",
         "code": "Bonuskonto k = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk.einloesen(300);\nSystem.out.println(k.getPunkte());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`einloesen(100)` klappt, danach hat das Konto 20 Punkte.",
         "code": "Bonuskonto k = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk.einloesen(100);\nSystem.out.println(k.getPunkte());",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Nie wieder ein Minus-Konto",
       "tier": "standard",
       "x": "Ergänzen Sie den Setter `setKunde(String kunde)` mit Prüfung. Schreiben Sie dann `BonusTest`, der den Fall Blumenhaus Thelen durchspielt: 120 Punkte, Versuch 300 einzulösen, 200 Punkte gutschreiben, 300 einlösen, Konto und Wert anzeigen.",
       "tests": [],
       "out": "Blumenhaus Thelen: 120 Punkte\nAbgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 20 Punkte\nWert: 2.0 Euro"
      },
      {
       "nr": "7",
       "titel": "Auch negative Anzahlen abwehren",
       "tier": "experte",
       "x": "Testen Sie `k1.einloesen(-50);`. Erklären Sie das Ergebnis und verbessern Sie die Bedingung in `einloesen`.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k1.anzeigen();\n        k1.einloesen(300);\n        k1.gutschreiben(200);\n        k1.einloesen(300);\n        k1.anzeigen();\n        System.out.println(\"Wert: \" + k1.berechneWert() + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n\n    public boolean reichtFuer(int anzahl)\n    {\n        return punkte >= anzahl;\n    }\n\n    public void uebertragen(Bonuskonto ziel, int anzahl)\n    {\n        einloesen(anzahl);\n        ziel.gutschreiben(anzahl);\n    }\n\n    public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-A2",
     "titel": "Abnahme: Das Bonuskonto",
     "start": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k1.anzeigen();\n        k1.einloesen(300);\n        k1.gutschreiben(200);\n        k1.einloesen(300);\n        k1.anzeigen();\n        System.out.println(\"Wert: \" + k1.berechneWert() + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n\n    public boolean reichtFuer(int anzahl)\n    {\n        return punkte >= anzahl;\n    }\n\n    public void uebertragen(Bonuskonto ziel, int anzahl)\n    {\n        einloesen(anzahl);\n        ziel.gutschreiben(anzahl);\n    }\n\n    public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "6",
       "titel": "Änderungswunsch: Bonusstufe",
       "tier": "experte",
       "x": "Frau Roth möchte Kundenstufen: Ab 1000 Punkten ist ein Konto „Gold“, sonst „Basis“. Schreiben Sie die Methode `getStufe()`, die die Stufe als String zurückgibt.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "BonusTest",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k1.anzeigen();\n        k1.einloesen(300);\n        k1.gutschreiben(200);\n        k1.einloesen(300);\n        k1.anzeigen();\n        System.out.println(\"Wert: \" + k1.berechneWert() + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "Bonuskonto",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }\n\n    public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }\n\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n\n    public void anzeigenKurz()\n    {\n        System.out.println(punkte + \" P.\");\n    }\n\n    public boolean reichtFuer(int anzahl)\n    {\n        return punkte >= anzahl;\n    }\n\n    public void uebertragen(Bonuskonto ziel, int anzahl)\n    {\n        einloesen(anzahl);\n        ziel.gutschreiben(anzahl);\n    }\n\n    public String getStufe()\n    {\n        if (punkte >= 1000)\n        {\n            return \"Gold\";\n        }\n        else\n        {\n            return \"Basis\";\n        }\n    }\n}\n"
      }
     ]
    }
   ]
  },
  {
   "id": "12.1-R3",
   "kurz": "R3",
   "titel": "Reihe 3: Der Versandkostenrechner",
   "projekt": "wheresoft-versand",
   "tipps": [
    "E10: `berechneKosten()` per Rechtsklick am Objekt mit 1.5, 2.0 und 2.1 kg testen.",
    "Kommazahlen tippen Sie im BlueJ-Terminal auf deutschen Rechnern mit Komma ein (2,5).",
    "E12: main von `VersandMenue` starten und den Testlauf 1, Thelen, 0, 3, dann 0 durchspielen.",
    "E12b: `druckeEtiketten(4)` per Rechtsklick aufrufen. Im Terminal stehen vier Zeilen."
   ],
   "einheiten": [
    {
     "id": "12.1-E10",
     "titel": "Den richtigen Preis an der 2-kg-Grenze finden",
     "start": [],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Die Klasse Sendung schreiben",
       "tier": "basis",
       "x": "Schreiben Sie in BlueJ die Klasse `Sendung` aus der Information.",
       "tests": [
        {
         "t": "1.5 kg → 4.5",
         "code": "System.out.println(new Sendung(\"Test\", 1.5).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "2.0 kg → 4.5",
         "code": "System.out.println(new Sendung(\"Test\", 2.0).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "2.1 kg → 7.5",
         "code": "System.out.println(new Sendung(\"Test\", 2.1).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Das Testprogramm für Herrn Nowak",
       "tier": "standard",
       "x": "Schreiben Sie die Klasse `VersandTest`. Sie erzeugt drei Sendungen (Zweirad Brenner 1.5 kg, Café Morgenrot 2.0 kg, Autohaus Ruhrblick GmbH 6.0 kg) und zeigt sie an. Prüfen Sie, ob der Grenzfall richtig berechnet wird.",
       "tests": [],
       "out": "Zweirad Brenner: 1.5 kg, 4.5 Euro\nCafé Morgenrot: 2.0 kg, 4.5 Euro\nAutohaus Ruhrblick GmbH: 6.0 kg, 7.5 Euro"
      },
      {
       "nr": "7",
       "titel": "Sperrgut erkennen",
       "tier": "experte",
       "x": "Sendungen über 31.5 kg sind Sperrgut und gehen per Spedition. Schreiben Sie die Methode `istSperrgut()`, die true oder false zurückgibt. Zeichnen Sie dazu ein Struktogramm auf Papier.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n\n    public Sendung(String empfaenger, double gewicht)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E11",
     "titel": "Die ganze Preisliste mit Versandarten abbilden",
     "start": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n\n    public Sendung(String empfaenger, double gewicht)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Die Preisstaffel programmieren",
       "tier": "basis",
       "x": "Ersetzen Sie in der Klasse Sendung die einfache Regel durch die Preisstaffel mit else if.",
       "tests": [
        {
         "t": "2 kg → 4.5",
         "code": "System.out.println(new Sendung(\"Test\", 2).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "10 kg → 7.5",
         "code": "System.out.println(new Sendung(\"Test\", 10).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "31.5 kg → 12.0",
         "code": "System.out.println(new Sendung(\"Test\", 31.5).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "40 kg → 45.0",
         "code": "System.out.println(new Sendung(\"Test\", 40).berechneKosten());",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Die Versandart mit switch",
       "tier": "standard",
       "x": "Erweitern Sie die Klasse Sendung um das Attribut `art` (Konstruktor mit drei Parametern) und den switch für die Versandart. Testen Sie in VersandTest: Zweirad Brenner, 8 kg, Express, und Bäckerei Schmitz, 40 kg, Abholung.",
       "tests": [],
       "out": "Zweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro"
      },
      {
       "nr": "7",
       "titel": "Kein Express für Sperrgut",
       "tier": "experte",
       "x": "Express ist nur bis 31.5 kg möglich. Schreiben Sie die Methode `pruefeVersandart()`: Ist die Versandart Express und die Sendung schwerer als 31.5 kg, gibt sie „Express nicht möglich: Sperrgut.“ aus.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E12",
     "titel": "Viele Sendungen ohne Neustart berechnen",
     "start": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Das Menü programmieren",
       "tier": "basis",
       "x": "Schreiben Sie die Klasse `VersandMenue` aus der Information.",
       "tests": [
        {
         "t": "Testlauf 1, Thelen, 0, 3, 0: 0 kg wird abgelehnt und neu abgefragt.",
         "code": "",
         "main": "VersandMenue",
         "input": [
          "1",
          "Thelen",
          "0",
          "3",
          "0"
         ],
         "klick": ""
        },
        {
         "t": "3 kg ergibt 7.5 Euro.",
         "code": "",
         "main": "VersandMenue",
         "input": [
          "1",
          "Thelen",
          "3",
          "0"
         ],
         "klick": ""
        },
        {
         "t": "0 im Menü beendet das Programm.",
         "code": "",
         "main": "VersandMenue",
         "input": [
          "0"
         ],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Tagesbilanz für Herrn Nowak",
       "tier": "standard",
       "x": "Erweitern Sie VersandMenue um eine Tagesbilanz: Zählen Sie die berechneten Sendungen und addieren Sie die Kosten. Nach „Ende“ erscheint zum Beispiel `Heute: 2 Sendungen, 12.0 Euro`.",
       "tests": [],
       "out": "…\nAuf Wiedersehen.\nHeute: 2 Sendungen, 12.0 Euro"
      },
      {
       "nr": "7",
       "titel": "Höchstens drei Versuche",
       "tier": "experte",
       "x": "Nach drei ungültigen Eingaben soll die Prüfung abbrechen und „Zu viele Fehlversuche.“ melden. Erweitern Sie die while-Schleife um einen Zähler.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n}\n"
      },
      {
       "name": "VersandMenue",
       "code": "import java.util.Scanner;\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E12b",
     "titel": "Für jedes Paket ein Etikett drucken",
     "start": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n}\n"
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
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Etiketten drucken",
       "tier": "basis",
       "x": "Ergänzen Sie die Klasse Sendung um `druckeEtiketten(int anzahl)`.",
       "tests": [
        {
         "t": "`druckeEtiketten(4)` druckt vier Zeilen.",
         "code": "new Sendung(\"Blumenhaus Thelen\", 3, \"S\").druckeEtiketten(4);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "Die letzte Zeile heißt „Paket 4 von 4 …“",
         "code": "new Sendung(\"Blumenhaus Thelen\", 3, \"S\").druckeEtiketten(4);",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Die Preistabelle für die Website",
       "tier": "standard",
       "x": "Für die Website braucht Herr Nowak eine Preistabelle für 1 bis 12 kg (Standardversand). Schreiben Sie in VersandTest eine for-Schleife, die für jedes Gewicht eine Sendung erzeugt und `1 kg: 4.5 Euro` usw. ausgibt.",
       "tests": [],
       "out": "1 kg: 4.5 Euro\n2 kg: 4.5 Euro\n3 kg: 7.5 Euro\n…\n10 kg: 7.5 Euro\n11 kg: 12.0 Euro\n12 kg: 12.0 Euro"
      },
      {
       "nr": "7",
       "titel": "Schwere Sendungen aufteilen",
       "tier": "experte",
       "x": "Ein Paket darf höchstens 31.5 kg wiegen. Schreiben Sie `berechnePaketanzahl()`, die mit einer Schleife ermittelt, wie viele Pakete nötig sind (70 kg → 3 Pakete).",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n\n    public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }\n\n    public int berechnePaketanzahl()\n    {\n        double rest = gewicht;\n        int pakete = 0;\n        while (rest > 0)\n        {\n            rest = rest - 31.5;\n            pakete = pakete + 1;\n        }\n        return pakete;\n    }\n}\n"
      },
      {
       "name": "VersandMenue",
       "code": "import java.util.Scanner;\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        for (int kg = 1; kg <= 12; kg++)\n        {\n            Sendung s = new Sendung(\"Test\", kg, \"S\");\n            System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");\n        }\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-A3",
     "titel": "Abnahme: Der Versandkostenrechner",
     "start": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n\n    public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }\n\n    public int berechnePaketanzahl()\n    {\n        double rest = gewicht;\n        int pakete = 0;\n        while (rest > 0)\n        {\n            rest = rest - 31.5;\n            pakete = pakete + 1;\n        }\n        return pakete;\n    }\n}\n"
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
     "aufgaben": [
      {
       "nr": "6",
       "titel": "Änderungswunsch: Inselzuschlag",
       "tier": "experte",
       "x": "Herr Nowak hat einen Änderungswunsch: Zustellungen auf eine Insel kosten 15 Euro Aufschlag (außer bei Abholung). Ergänzen Sie ein Attribut `insel` vom Typ boolean und den Zuschlag in `berechneKosten()`.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Sendung",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }\n\n    public boolean istSperrgut()\n    {\n        return gewicht > 31.5;\n    }\n\n    public void pruefeVersandart()\n    {\n        if (art.equals(\"E\") && gewicht > 31.5)\n        {\n            System.out.println(\"Express nicht möglich: Sperrgut.\");\n        }\n    }\n\n    public int berechnePaketanzahl()\n    {\n        double rest = gewicht;\n        int pakete = 0;\n        while (rest > 0)\n        {\n            rest = rest - 31.5;\n            pakete = pakete + 1;\n        }\n        return pakete;\n    }\n}\n"
      },
      {
       "name": "VersandMenue",
       "code": "import java.util.Scanner;\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}\n"
      },
      {
       "name": "VersandTest",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Café Morgenrot\", 2.0, \"S\");\n        Sendung s2 = new Sendung(\"Zweirad Brenner\", 8.0, \"E\");\n        Sendung s3 = new Sendung(\"Bäckerei Schmitz\", 40.0, \"A\");\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n        s2.druckeEtiketten(2);\n    }\n}\n"
      }
     ]
    }
   ]
  },
  {
   "id": "12.1-R4",
   "kurz": "R4",
   "titel": "Reihe 4: Die Lagerverwaltung",
   "projekt": "wheresoft-lager",
   "tipps": [
    "E13: Erst einen Lieferanten erzeugen. Beim Erzeugen des Artikels tragen Sie als vierten Wert den Namen des Lieferant-Objekts ein (zum Beispiel `lieferant1`) oder klicken das rote Lieferant-Objekt an.",
    "E15 und E16: Die Klasse `LagerTest` mit main gehört ins Projekt. Starten Sie sie mit Rechtsklick → `void main(String[] args)`.",
    "E16: Am Lager-Objekt `auslagern(2001, 5)` aufrufen, danach `gesamtBestand()`, dann eine unbekannte Nummer wie 2099."
   ],
   "einheiten": [
    {
     "id": "12.1-E13",
     "titel": "Lieferantenadressen nur an einer Stelle ändern",
     "start": [],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Die Klasse Artikel schreiben",
       "tier": "basis",
       "x": "Schreiben Sie selbst die Klasse `Artikel`.",
       "tests": [
        {
         "t": "Artikel 2001 Barcode-Scanner, 8 Stück, mit Lieferant 71 Scantec GmbH lässt sich erzeugen.",
         "code": "Lieferant l = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nArtikel a = new Artikel(2001, \"Barcode-Scanner\", 8, l);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`anzeigen()` zeigt: 2001 | Barcode-Scanner | 8 Stück | Scantec GmbH",
         "code": "Lieferant l = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nnew Artikel(2001, \"Barcode-Scanner\", 8, l).anzeigen();",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Das Testprogramm für Herrn Lindner",
       "tier": "standard",
       "x": "Schreiben Sie die Klasse `LagerTest`. Sie erzeugt die Lieferanten 71 und 72 und die Artikel 2001, 2002 und 2003 aus der Bestandsliste (siehe Gesamthandlung) und zeigt alle drei Artikel an.",
       "tests": [],
       "out": "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH\n2002 | Etikettendrucker | 3 Stück | Printwerk AG\n2003 | Thermorollen | 40 Stück | Printwerk AG"
      }
     ],
     "ende": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\n        Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);\n        Artikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);\n        a1.anzeigen();\n        a2.anzeigen();\n        a3.anzeigen();\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E21",
     "titel": "Die Warenausgänge einer Woche auswerten",
     "start": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\n        Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);\n        Artikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);\n        a1.anzeigen();\n        a2.anzeigen();\n        a3.anzeigen();\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "6",
       "titel": "Die Wochenauswertung für Herrn Lindner",
       "tier": "standard",
       "x": "Schreiben Sie das Programm `WochenAuswertung`. Es gibt für die Warenausgänge der Woche die Summe, den Durchschnitt pro Tag, den höchsten Tageswert und die Anzahl der Tage mit mehr als 10 Stück aus.",
       "tests": [],
       "out": "Summe: 47 Stück\nDurchschnitt: 9.4 Stück pro Tag\nHöchster Wert: 15 Stück\nTage über 10 Stück: 2"
      },
      {
       "nr": "7",
       "titel": "Ein Array aus Artikeln",
       "tier": "experte",
       "x": "Ein Array kann auch Objekte speichern. Legen Sie `Artikel[] liste = new Artikel[3];` an, speichern Sie die Artikel 2001, 2002 und 2003 aus der Bestandsliste darin und zeigen Sie mit einer for-Schleife nur die knappen Artikel an (`istKnapp()`).",
       "tests": [],
       "out": "2002 | Etikettendrucker | 3 Stück | Printwerk AG"
      }
     ],
     "ende": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\n        Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);\n        Artikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);\n        a1.anzeigen();\n        a2.anzeigen();\n        a3.anzeigen();\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E15",
     "titel": "Beliebig viele Artikel im Lager führen",
     "start": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\n        Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);\n        Artikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);\n        a1.anzeigen();\n        a2.anzeigen();\n        a3.anzeigen();\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Das Lager programmieren",
       "tier": "basis",
       "x": "Schreiben Sie die Klasse `Lager` aus der Information in BlueJ.",
       "tests": [
        {
         "t": "`LagerTest` zeigt alle drei Artikel an.",
         "code": "",
         "main": "LagerTest",
         "input": [],
         "klick": ""
        },
        {
         "t": "Artikel: 3",
         "code": "",
         "main": "LagerTest",
         "input": [],
         "klick": ""
        },
        {
         "t": "Bestand: 51 Stück",
         "code": "",
         "main": "LagerTest",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Wie viele Artikel sind knapp?",
       "tier": "standard",
       "x": "Herr Lindner möchte wissen, wie viele Artikel nachbestellt werden müssen. Schreiben Sie in der Klasse Lager die Methode `zaehleKnappe()`, die die knappen Artikel zählt (`istKnapp()`). Mit den drei Artikeln aus LagerTest muss 1 herauskommen.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "Lager",
       "code": "import java.util.ArrayList;\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n\n    public int zaehleKnappe()\n    {\n        int anzahl = 0;\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Artikel groessterBestand()\n    {\n        Artikel bester = artikelListe.get(0);\n        for (Artikel a : artikelListe)\n        {\n            if (a.getBestand() > bester.getBestand())\n            {\n                bester = a;\n            }\n        }\n        return bester;\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        lager.alleAnzeigen();\n        System.out.println(\"Artikel: \" + lager.getAnzahl());\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E16",
     "titel": "Artikel finden und Nachbestellungen planen",
     "start": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "Lager",
       "code": "import java.util.ArrayList;\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n\n    public int zaehleKnappe()\n    {\n        int anzahl = 0;\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Artikel groessterBestand()\n    {\n        Artikel bester = artikelListe.get(0);\n        for (Artikel a : artikelListe)\n        {\n            if (a.getBestand() > bester.getBestand())\n            {\n                bester = a;\n            }\n        }\n        return bester;\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        lager.alleAnzeigen();\n        System.out.println(\"Artikel: \" + lager.getAnzahl());\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Suchen und auslagern",
       "tier": "basis",
       "x": "Ergänzen Sie in der Klasse Lager die Methoden `suche` und `auslagern` aus der Information.",
       "tests": [
        {
         "t": "`auslagern(2001, 5)`: Der Bestand von 2001 ist danach 3.",
         "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nLager lager = new Lager();\nlager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nlager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nlager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\nlager.auslagern(2001, 5);\nSystem.out.println(lager.suche(2001).getBestand());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`gesamtBestand()` liefert danach 46.",
         "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nLager lager = new Lager();\nlager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nlager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nlager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\nlager.auslagern(2001, 5);\nSystem.out.println(lager.gesamtBestand());",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`auslagern(2099, 1)` meldet: Artikel 2099 nicht gefunden.",
         "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nLager lager = new Lager();\nlager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nlager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nlager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\nlager.auslagern(2099, 1);",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Die Nachbestellliste",
       "tier": "standard",
       "x": "Herr Lindner bestellt bei jedem Lieferanten einmal pro Woche nach. Schreiben Sie die Methode `knappeVonLieferant(String firma)`, die alle knappen Artikel dieses Lieferanten anzeigt. Testen Sie mit „Printwerk AG“ und „Scantec GmbH“.",
       "tests": [],
       "out": ""
      },
      {
       "nr": "7",
       "titel": "Einen Artikel auslisten",
       "tier": "experte",
       "x": "Ein Artikel wird aus dem Sortiment genommen. Schreiben Sie die Methode `entfernen(int artikelnr)`, die den Artikel aus der Liste entfernt und eine unbekannte Nummer meldet.",
       "tests": [],
       "out": ""
      },
      {
       "nr": "8",
       "titel": "Doppelte Artikelnummern verhindern",
       "tier": "experte",
       "x": "Jede Artikelnummer darf im Lager nur einmal vorkommen. Ändern Sie `hinzufuegen` so, dass ein Artikel mit einer vorhandenen Nummer nicht aufgenommen wird, und geben Sie eine Meldung aus.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "Lager",
       "code": "import java.util.ArrayList;\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n\n    public int zaehleKnappe()\n    {\n        int anzahl = 0;\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Artikel groessterBestand()\n    {\n        Artikel bester = artikelListe.get(0);\n        for (Artikel a : artikelListe)\n        {\n            if (a.getBestand() > bester.getBestand())\n            {\n                bester = a;\n            }\n        }\n        return bester;\n    }\n\n    public Artikel suche(int artikelnr)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.getArtikelnr() == artikelnr)\n            {\n                return a;\n            }\n        }\n        return null;\n    }\n\n    public void auslagern(int artikelnr, int menge)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            a.auslagern(menge);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public void knappeVonLieferant(String firma)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))\n            {\n                a.anzeigen();\n            }\n        }\n    }\n\n    public void entfernen(int artikelnr)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            artikelListe.remove(a);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        if (suche(a.getArtikelnr()) == null)\n        {\n            artikelListe.add(a);\n        }\n        else\n        {\n            System.out.println(\"Artikelnummer \" + a.getArtikelnr() + \" gibt es schon.\");\n        }\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.auslagern(2001, 5);\n        lager.auslagern(2099, 1);\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.knappeVonLieferant(\"Printwerk AG\");\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-A4",
     "titel": "Abnahme: Die Lagerverwaltung",
     "start": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "Lager",
       "code": "import java.util.ArrayList;\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n\n    public int zaehleKnappe()\n    {\n        int anzahl = 0;\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Artikel groessterBestand()\n    {\n        Artikel bester = artikelListe.get(0);\n        for (Artikel a : artikelListe)\n        {\n            if (a.getBestand() > bester.getBestand())\n            {\n                bester = a;\n            }\n        }\n        return bester;\n    }\n\n    public Artikel suche(int artikelnr)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.getArtikelnr() == artikelnr)\n            {\n                return a;\n            }\n        }\n        return null;\n    }\n\n    public void auslagern(int artikelnr, int menge)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            a.auslagern(menge);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public void knappeVonLieferant(String firma)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))\n            {\n                a.anzeigen();\n            }\n        }\n    }\n\n    public void entfernen(int artikelnr)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            artikelListe.remove(a);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        if (suche(a.getArtikelnr()) == null)\n        {\n            artikelListe.add(a);\n        }\n        else\n        {\n            System.out.println(\"Artikelnummer \" + a.getArtikelnr() + \" gibt es schon.\");\n        }\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.auslagern(2001, 5);\n        lager.auslagern(2099, 1);\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.knappeVonLieferant(\"Printwerk AG\");\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "6",
       "titel": "Änderungswunsch: Bestand je Lieferant",
       "tier": "experte",
       "x": "Herr Lindner möchte wissen, wie viele Stück eines Lieferanten insgesamt im Lager liegen. Schreiben Sie die Methode `bestandVonLieferant(String firma)` und testen Sie mit „Printwerk AG“ (erwartet: 43).",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Artikel",
       "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}\n"
      },
      {
       "name": "Lager",
       "code": "import java.util.ArrayList;\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n\n    public Artikel suche(int artikelnr)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.getArtikelnr() == artikelnr)\n            {\n                return a;\n            }\n        }\n        return null;\n    }\n\n    public void auslagern(int artikelnr, int menge)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            a.auslagern(menge);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public void knappeVonLieferant(String firma)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))\n            {\n                a.anzeigen();\n            }\n        }\n    }\n\n    public int zaehleKnappe()\n    {\n        int anzahl = 0;\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp())\n            {\n                anzahl = anzahl + 1;\n            }\n        }\n        return anzahl;\n    }\n\n    public Artikel groessterBestand()\n    {\n        Artikel bester = artikelListe.get(0);\n        for (Artikel a : artikelListe)\n        {\n            if (a.getBestand() > bester.getBestand())\n            {\n                bester = a;\n            }\n        }\n        return bester;\n    }\n\n    public void entfernen(int artikelnr)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            artikelListe.remove(a);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public int bestandVonLieferant(String firma)\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            if (a.getLieferant().getFirma().equals(firma))\n            {\n                summe = summe + a.getBestand();\n            }\n        }\n        return summe;\n    }\n}\n"
      },
      {
       "name": "LagerTest",
       "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.auslagern(2001, 5);\n        lager.auslagern(2099, 1);\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.knappeVonLieferant(\"Printwerk AG\");\n    }\n}\n"
      },
      {
       "name": "Lieferant",
       "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}\n"
      },
      {
       "name": "WochenAuswertung",
       "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}\n"
      }
     ]
    }
   ]
  },
  {
   "id": "12.1-Z1",
   "kurz": "Z1",
   "titel": "Wenn Zeit bleibt: Vererbung",
   "projekt": "wheresoft-kunden",
   "tipps": [
    "BlueJ zeigt den Vererbungspfeil von `Firmenkunde` und `Privatkunde` zu `Kunde` im Klassenfenster an.",
    "`@Override`: BlueJ meldet einen Fehler, wenn es in der Oberklasse gar keine passende Methode gibt.",
    "Eine abstrakte Klasse bietet beim Rechtsklick kein `new` an."
   ],
   "einheiten": [
    {
     "id": "12.1-E17",
     "titel": "Zwei Kundenarten ohne doppelten Code verwalten",
     "start": [],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Die Unterklasse Privatkunde",
       "tier": "basis",
       "x": "Schreiben Sie die Unterklasse Privatkunde und übersetzen Sie.",
       "tests": [
        {
         "t": "Ein Privatkunde ist ein Kunde (`extends Kunde`).",
         "code": "Kunde k = new Privatkunde(602, \"Lea Muster\", \"Essen\", true);",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "`anzeigen()` (geerbt von Kunde) zeigt: 602 Lea Muster, Essen",
         "code": "new Privatkunde(602, \"Lea Muster\", \"Essen\", true).anzeigen();",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Testprogramm mit drei Kunden",
       "tier": "standard",
       "x": "Schreiben Sie `KundenTest`: Es erzeugt einen Firmenkunden (601) und zwei Privatkunden (602, 603) und zeigt alle drei an.",
       "tests": [],
       "out": "601 Café Morgenrot, Bonn\n602 Lena Hoffmann, Köln\n603 Tim Weber, Bonn"
      }
     ],
     "ende": [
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
     ]
    },
    {
     "id": "12.1-E18",
     "titel": "Für jede Kundenart den richtigen Rabatt berechnen",
     "start": [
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
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Überschreiben programmieren",
       "tier": "basis",
       "x": "Machen Sie Kunde abstrakt, ergänzen Sie `berechnePreis` und die abstrakte Methode und überschreiben Sie `berechneRabattProzent()` in beiden Unterklassen.",
       "tests": [
        {
         "t": "`new Kunde(…)` geht nicht mehr – Kunde ist abstrakt.",
         "code": "Kunde k = new Kunde(601, \"Test\", \"Essen\");",
         "main": "",
         "input": [],
         "klick": ""
        },
        {
         "t": "Privatkunde mit erster Bestellung: `berechnePreis(680)` liefert 646.0",
         "code": "System.out.println(new Privatkunde(602, \"Lea Muster\", \"Essen\", true).berechnePreis(680));",
         "main": "",
         "input": [],
         "klick": ""
        }
       ],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Die gemischte Kundenliste",
       "tier": "standard",
       "x": "Schreiben Sie `KundenTest` mit einer `ArrayList<Kunde>`, die Firmen- und Privatkunden enthält. Geben Sie für jeden Kunden die Daten und den Preis der Schulung Kassensystem (680 €) aus.",
       "tests": [],
       "out": "601 Café Morgenrot, Bonn\n   USt-IdNr.: DE123456789\n   Schulung Kassensystem: 659.6 Euro\n602 Lena Hoffmann, Köln\n   Schulung Kassensystem: 646.0 Euro\n603 Tim Weber, Bonn\n   Schulung Kassensystem: 680.0 Euro"
      }
     ],
     "ende": [
      {
       "name": "Firmenkunde",
       "code": "public class Firmenkunde extends Kunde\n{\n    private String ustId;\n\n    public Firmenkunde(int kundennr, String name, String ort, String ustId)\n    {\n        super(kundennr, name, ort);\n        this.ustId = ustId;\n    }\n\n    public String getUstId()\n    {\n        return ustId;\n    }\n\n    @Override\n    public void anzeigen()\n    {\n        super.anzeigen();\n        System.out.println(\"   USt-IdNr.: \" + ustId);\n    }\n}\n"
      },
      {
       "name": "Kunde",
       "code": "public abstract class Kunde\n{\n    protected int kundennr;\n    protected String name;\n    protected String ort;\n\n    public Kunde(int kundennr, String name, String ort)\n    {\n        this.kundennr = kundennr;\n        this.name = name;\n        this.ort = ort;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kundennr + \" \" + name + \", \" + ort);\n    }\n\n    public abstract double berechneRabattProzent();\n\n    public double berechnePreis(double listenpreis)\n    {\n        return Math.round(listenpreis * (100 - berechneRabattProzent())) / 100.0;\n    }\n}\n"
      },
      {
       "name": "KundenTest",
       "code": "import java.util.ArrayList;\npublic class KundenTest\n{\n    public static void main(String[] args)\n    {\n        ArrayList<Kunde> kunden = new ArrayList<Kunde>();\n        kunden.add(new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\"));\n        kunden.add(new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true));\n        kunden.add(new Privatkunde(603, \"Tim Weber\", \"Bonn\", false));\n        for (Kunde k : kunden)\n        {\n            k.anzeigen();\n            System.out.println(\"   Schulung Kassensystem: \" + k.berechnePreis(680.0) + \" Euro\");\n        }\n    }\n}\n"
      },
      {
       "name": "Privatkunde",
       "code": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        super(kundennr, name, ort);\n        this.ersteBestellung = ersteBestellung;\n    }\n\n    @Override\n    public double berechneRabattProzent()\n    {\n        if (ersteBestellung)\n        {\n            return 5;\n        }\n        return 0;\n    }\n}\n"
      },
      {
       "name": "Schulkunde",
       "code": "public class Schulkunde extends Kunde\n{\n    private String schulnummer;\n\n    public Schulkunde(int kundennr, String name, String ort)\n    {\n        super(kundennr, name, ort);\n    }\n\n    @Override\n    public double berechneRabattProzent()\n    {\n        return 10;\n    }\n}\n"
      }
     ]
    }
   ]
  },
  {
   "id": "12.1-Z2",
   "kurz": "Z2",
   "titel": "Wenn Zeit bleibt: Eingabefehler und Fenster",
   "projekt": "wheresoft-buchung",
   "tipps": [
    "E19: main von `Buchung` starten und erst „drei“, dann 3 eingeben.",
    "E20: Das Dialogfenster von JOptionPane erscheint manchmal hinter BlueJ. Suchen Sie es dann in der Taskleiste.",
    "E22: Rechtsklick auf `Schulungsbuchung` → `void main(String[] args)`. Das Buchungsfenster öffnet sich als eigenes Fenster neben BlueJ. Schließen Sie es mit ✕, bevor Sie neu übersetzen und starten. Ausgaben mit `System.out.println` erscheinen im BlueJ-Terminal."
   ],
   "einheiten": [
    {
     "id": "12.1-E19",
     "titel": "Abstürze bei Tippfehlern verhindern",
     "start": [],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Die Buchung programmieren",
       "tier": "basis",
       "x": "Schreiben Sie in BlueJ das Programm `Buchung` aus der Information.",
       "tests": [],
       "out": "Wie viele Teilnehmende?\n> drei\nBitte eine ganze Zahl eingeben, zum Beispiel 3.\nWie viele Teilnehmende?\n> 3\nGesamtpreis: 1020.0 Euro"
      },
      {
       "nr": "6",
       "titel": "Auch der Preis muss stimmen",
       "tier": "standard",
       "x": "Frau Demir möchte auch den Preis pro Person eingeben. Lesen Sie ihn mit `Double.parseDouble(eingabe)` ein und sichern Sie die Eingabe genauso mit try/catch und Wiederholung ab.",
       "tests": [],
       "out": "Wie viele Teilnehmende?\n> 3\nPreis pro Person?\n> 340.0\nGesamtpreis: 1020.0 Euro"
      }
     ],
     "ende": [
      {
       "name": "Buchung",
       "code": "import java.util.Scanner;\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 0;\n        ok = false;\n        do\n        {\n            System.out.println(\"Preis pro Person?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                preis = Double.parseDouble(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E20",
     "titel": "Mit Fenstern und Auswahlliste buchen",
     "start": [
      {
       "name": "Buchung",
       "code": "import java.util.Scanner;\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 0;\n        ok = false;\n        do\n        {\n            System.out.println(\"Preis pro Person?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                preis = Double.parseDouble(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "2",
       "titel": "Das erste Fenster",
       "tier": "basis",
       "x": "Schreiben Sie das Programm `Begruessung`: Ein Eingabefenster fragt nach dem Namen, ein Meldungsfenster zeigt „Willkommen bei wheresoft, …!“.",
       "tests": [],
       "out": ""
      },
      {
       "nr": "3",
       "titel": "Das Buchungsfenster",
       "tier": "basis",
       "x": "Schreiben Sie `BuchungsFenster` aus der Information und testen Sie: Kassensystem Start, 2 Teilnehmende – und einmal mit „zwei“.",
       "tests": [],
       "out": ""
      },
      {
       "nr": "6",
       "titel": "Bestätigen vor dem Buchen",
       "tier": "standard",
       "x": "Ergänzen Sie vor der Erfolgsmeldung ein Bestätigungsfenster mit `JOptionPane.showConfirmDialog`. Nur bei „Ja“ erscheint die Buchungsbestätigung.",
       "tests": [],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Begruessung",
       "code": "import javax.swing.JOptionPane;\npublic class Begruessung\n{\n    public static void main(String[] args)\n    {\n        String name = JOptionPane.showInputDialog(\"Ihr Name?\");\n        JOptionPane.showMessageDialog(null, \"Willkommen bei wheresoft, \" + name + \"!\");\n    }\n}\n"
      },
      {
       "name": "Buchung",
       "code": "import java.util.Scanner;\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 0;\n        ok = false;\n        do\n        {\n            System.out.println(\"Preis pro Person?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                preis = Double.parseDouble(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "BuchungsFenster",
       "code": "import javax.swing.JOptionPane;\npublic class BuchungsFenster\n{\n    public static void main(String[] args)\n    {\n        String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n        double[] preise = {340.0, 680.0, 190.0};\n        String kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n                JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);\n        if (kurs == null)\n        {\n            return;   // Abbrechen gedrückt\n        }\n        int nr = 0;\n        for (int i = 0; i < kurse.length; i++)\n        {\n            if (kurse[i].equals(kurs))\n            {\n                nr = i;\n            }\n        }\n        String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\n        try\n        {\n            int teilnehmer = Integer.parseInt(eingabe);\n            JOptionPane.showMessageDialog(null, kurs + \": \" + teilnehmer + \" Personen, \" + teilnehmer * preise[nr] + \" Euro\");\n        }\n        catch (NumberFormatException e)\n        {\n            JOptionPane.showMessageDialog(null, \"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n}\n"
      }
     ]
    },
    {
     "id": "12.1-E22",
     "titel": "Ein Buchungsfenster bauen, das offen bleibt",
     "start": [
      {
       "name": "Begruessung",
       "code": "import javax.swing.JOptionPane;\npublic class Begruessung\n{\n    public static void main(String[] args)\n    {\n        String name = JOptionPane.showInputDialog(\"Ihr Name?\");\n        JOptionPane.showMessageDialog(null, \"Willkommen bei wheresoft, \" + name + \"!\");\n    }\n}\n"
      },
      {
       "name": "Buchung",
       "code": "import java.util.Scanner;\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 0;\n        ok = false;\n        do\n        {\n            System.out.println(\"Preis pro Person?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                preis = Double.parseDouble(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "BuchungsFenster",
       "code": "import javax.swing.JOptionPane;\npublic class BuchungsFenster\n{\n    public static void main(String[] args)\n    {\n        String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n        double[] preise = {340.0, 680.0, 190.0};\n        String kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n                JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);\n        if (kurs == null)\n        {\n            return;   // Abbrechen gedrückt\n        }\n        int nr = 0;\n        for (int i = 0; i < kurse.length; i++)\n        {\n            if (kurse[i].equals(kurs))\n            {\n                nr = i;\n            }\n        }\n        String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\n        try\n        {\n            int teilnehmer = Integer.parseInt(eingabe);\n            JOptionPane.showMessageDialog(null, kurs + \": \" + teilnehmer + \" Personen, \" + teilnehmer * preise[nr] + \" Euro\");\n        }\n        catch (NumberFormatException e)\n        {\n            JOptionPane.showMessageDialog(null, \"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n}\n"
      }
     ],
     "aufgaben": [
      {
       "nr": "3",
       "titel": "Der Leeren-Knopf",
       "tier": "basis",
       "x": "Im Code-Fenster steht das Buchungsfenster. „Buchen“ funktioniert schon, „Leeren“ noch nicht. Schreiben Sie die Methode `leerenGeklickt()`: Sie leert das Eingabefeld und die Meldung und wählt wieder den ersten Kurs.",
       "tests": [
        {
         "t": "Nach „Leeren“ ist das Eingabefeld leer.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "ins Eingabefeld `5` tippen, auf „Buchen“ klicken, auf „Leeren“ klicken"
        },
        {
         "t": "Nach „Leeren“ ist auch die Meldung leer.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "ins Eingabefeld `5` tippen, auf „Buchen“ klicken, auf „Leeren“ klicken"
        },
        {
         "t": "Nach „Leeren“ ist wieder „Excel Grundlagen“ gewählt.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "in der Liste „Datenschutz kompakt“ wählen, auf „Leeren“ klicken"
        }
       ],
       "out": ""
      },
      {
       "nr": "5",
       "titel": "Der Buchen-Knopf",
       "tier": "standard",
       "x": "Schreiben Sie die Methode `buchenGeklickt()`: Sie holt die Nummer des gewählten Kurses, wandelt die Teilnehmerzahl in eine Zahl um, berechnet den Gesamtpreis und zeigt ihn in `meldung` an. Bei einem Tippfehler erscheint ein verständlicher Hinweis. Testen Sie mit Kassensystem Start und 2 Teilnehmenden – und einmal mit „zwei“.",
       "tests": [
        {
         "t": "Kassensystem Start, 2 Teilnehmende: Die Meldung zeigt 1360.0 Euro.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "in der Liste „Kassensystem Start“ wählen, ins Eingabefeld `2` tippen, auf „Buchen“ klicken"
        },
        {
         "t": "Excel Grundlagen, 3 Teilnehmende: Die Meldung zeigt 1020.0 Euro.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "in der Liste „Excel Grundlagen“ wählen, ins Eingabefeld `3` tippen, auf „Buchen“ klicken"
        },
        {
         "t": "Bei „zwei“ stürzt nichts ab, und die Meldung bittet um eine Zahl.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "ins Eingabefeld `zwei` tippen, auf „Buchen“ klicken"
        }
       ],
       "out": ""
      },
      {
       "nr": "7",
       "titel": "Die Tagessumme",
       "tier": "experte",
       "x": "Frau Demir möchte sehen, wie viel heute schon gebucht wurde. Ergänzen Sie im Fenster eine fünfte Zeile „Heute gebucht:“ mit einem JLabel `summeAnzeige` und ein Attribut `tagessumme`. Jede gültige Buchung erhöht die Summe. Begründen Sie: Warum muss `tagessumme` ein Attribut sein und keine lokale Variable?",
       "tests": [
        {
         "t": "2 × Kassensystem Start, dann 1 × Datenschutz kompakt: „Heute gebucht“ zeigt 1550.0 Euro.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "in der Liste „Kassensystem Start“ wählen, ins Eingabefeld `2` tippen, auf „Buchen“ klicken, in der Liste „Datenschutz kompakt“ wählen, ins Eingabefeld `1` tippen, auf „Buchen“ klicken"
        },
        {
         "t": "Eine falsche Eingabe ändert die Tagessumme nicht.",
         "code": "",
         "main": "",
         "input": [],
         "klick": "in der Liste „Kassensystem Start“ wählen, ins Eingabefeld `2` tippen, auf „Buchen“ klicken, ins Eingabefeld `zwei` tippen, auf „Buchen“ klicken"
        }
       ],
       "out": ""
      }
     ],
     "ende": [
      {
       "name": "Begruessung",
       "code": "import javax.swing.JOptionPane;\npublic class Begruessung\n{\n    public static void main(String[] args)\n    {\n        String name = JOptionPane.showInputDialog(\"Ihr Name?\");\n        JOptionPane.showMessageDialog(null, \"Willkommen bei wheresoft, \" + name + \"!\");\n    }\n}\n"
      },
      {
       "name": "Buchung",
       "code": "import java.util.Scanner;\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 0;\n        ok = false;\n        do\n        {\n            System.out.println(\"Preis pro Person?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                preis = Double.parseDouble(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}\n"
      },
      {
       "name": "BuchungsFenster",
       "code": "import javax.swing.JOptionPane;\npublic class BuchungsFenster\n{\n    public static void main(String[] args)\n    {\n        String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n        double[] preise = {340.0, 680.0, 190.0};\n        String kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n                JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);\n        if (kurs == null)\n        {\n            return;   // Abbrechen gedrückt\n        }\n        int nr = 0;\n        for (int i = 0; i < kurse.length; i++)\n        {\n            if (kurse[i].equals(kurs))\n            {\n                nr = i;\n            }\n        }\n        String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\n        try\n        {\n            int teilnehmer = Integer.parseInt(eingabe);\n            JOptionPane.showMessageDialog(null, kurs + \": \" + teilnehmer + \" Personen, \" + teilnehmer * preise[nr] + \" Euro\");\n        }\n        catch (NumberFormatException e)\n        {\n            JOptionPane.showMessageDialog(null, \"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n}\n"
      },
      {
       "name": "Schulungsbuchung",
       "code": "import javax.swing.*;\nimport java.awt.GridLayout;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\npublic class Schulungsbuchung implements ActionListener\n{\n    private JFrame fenster;\n    private JComboBox<String> kursAuswahl;\n    private JTextField anzahlFeld;\n    private JButton buchenKnopf;\n    private JButton leerenKnopf;\n    private JLabel meldung;\n    private JLabel summeAnzeige;\n    private double tagessumme = 0;\n\n    private String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n    private double[] preise = {340.0, 680.0, 190.0};\n\n    public Schulungsbuchung()\n    {\n        fenster = new JFrame(\"Schulungsbuchung\");\n        fenster.setSize(460, 220);\n        fenster.setLayout(new GridLayout(5, 2, 8, 8));\n        fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n        kursAuswahl = new JComboBox<String>(kurse);\n        anzahlFeld = new JTextField();\n        buchenKnopf = new JButton(\"Buchen\");\n        leerenKnopf = new JButton(\"Leeren\");\n        meldung = new JLabel(\"\");\n        summeAnzeige = new JLabel(\"0.0 Euro\");\n\n        fenster.add(new JLabel(\"Schulung:\"));\n        fenster.add(kursAuswahl);\n        fenster.add(new JLabel(\"Teilnehmende:\"));\n        fenster.add(anzahlFeld);\n        fenster.add(buchenKnopf);\n        fenster.add(leerenKnopf);\n        fenster.add(new JLabel(\"Meldung:\"));\n        fenster.add(meldung);\n        fenster.add(new JLabel(\"Heute gebucht:\"));\n        fenster.add(summeAnzeige);\n\n        buchenKnopf.addActionListener(this);\n        leerenKnopf.addActionListener(this);\n        fenster.setVisible(true);\n    }\n\n    public void actionPerformed(ActionEvent e)\n    {\n        if (e.getSource() == buchenKnopf)\n        {\n            buchenGeklickt();\n        }\n        if (e.getSource() == leerenKnopf)\n        {\n            leerenGeklickt();\n        }\n    }\n\n    private void buchenGeklickt()\n    {\n        int nr = kursAuswahl.getSelectedIndex();\n        try\n        {\n            int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n            double gesamt = teilnehmer * preise[nr];\n            meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");\n            tagessumme = tagessumme + gesamt;\n            summeAnzeige.setText(tagessumme + \" Euro\");\n        }\n        catch (NumberFormatException ex)\n        {\n            meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n\n    private void leerenGeklickt()\n    {\n        anzahlFeld.setText(\"\");\n        meldung.setText(\"\");\n        kursAuswahl.setSelectedIndex(0);\n    }\n\n    public static void main(String[] args)\n    {\n        new Schulungsbuchung();\n    }\n}\n"
      }
     ]
    }
   ]
  }
 ]
};
