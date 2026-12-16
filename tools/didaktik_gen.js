/* Erzeugt mit tools/make_reihen.js */
window.DIDAKTIK_G = {
 "haupt": {
  "12.1-R2": {
   "titel": "Positionen, die selbst rechnen",
   "auftraggeber": "Buchhaltung (Herr Brandt)",
   "produkt": "Klasse Position mit Methoden und Testprogramm",
   "kurz": [
    "Herr Brandt rechnet jede Zeile einer Rechnung von Hand aus. Sie bauen eine Klasse Position. Sie zeigt sich an, rechnet selbst und lässt keine falschen Werte zu.",
    "Jede Rechnung besteht aus Positionen. Ziel der Reihe: eine Klasse Position, die sich selbst anzeigt, Netto, Brutto und Rabatt berechnet und unsinnige Werte ablehnt.",
    "Ziel der Reihe ist eine Klasse Position mit Methoden für Ausgabe und Berechnung sowie gekapselten, validierten Attributen."
   ],
   "lage": [
    "Die Klasse Rechnung aus Reihe 1 läuft. Aber eine Rechnung hat oft mehrere Zeilen. Jede Zeile heißt **Position**. Zum Beispiel: 3 Barcode-Scanner zu je 129,50 Euro. Herr Brandt rechnet jede Position noch mit dem Taschenrechner aus.\n\nLetzte Woche ist etwas passiert: Auf Rechnung 1019 stand bei den Etikettenrollen die Menge −2. Herr Brandt hatte sich vertippt. Die Rechnung war dadurch zu niedrig. Dem Kunden fehlten 51,60 Euro netto auf der Rechnung.\n\nFrau Petersen sagt: „Wir bauen eine Klasse Position. Jede Position soll sich selbst anzeigen und selbst rechnen. Und eine falsche Menge soll gar nicht erst hineinkommen.“ Sie fangen in BlueJ ein neues Projekt an.",
    "Die Klasse Rechnung aus Reihe 1 ist im Einsatz. Doch eine echte Rechnung besteht meist aus mehreren Zeilen, den **Positionen** – zum Beispiel „3 Barcode-Scanner zu je 129,50 Euro“. Herr Brandt rechnet jede Position noch mit dem Taschenrechner aus und tippt sie einzeln ab.\n\nLetzte Woche ist dabei ein peinlicher Fehler passiert: Auf Rechnung 1019 stand bei den Etikettenrollen die Menge −2 statt 2. Die Rechnung wurde dadurch zu niedrig, dem Kunden wurden 51,60 Euro netto zu wenig berechnet.\n\nFrau Petersen hat eine Idee: „Wir bauen eine Klasse Position. Jede Position kann sich selbst anzeigen, rechnet Netto, Brutto und Rabatt selbst aus – und eine unsinnige Menge kommt gar nicht erst hinein.“ Dafür legen Sie in BlueJ ein neues Projekt an.",
    "Rechnungen bestehen aus **Positionen** (Artikel, Menge, Einzelpreis). Deren Berechnung erfolgt bislang manuell durch Herrn Brandt. Auf Rechnung 1019 führte eine fehlerhafte Mengenangabe (−2) zu einer um 51,60 € netto zu niedrigen Rechnung.\n\nFrau Petersen beauftragt Sie mit einer Klasse Position, die ihre Daten einheitlich ausgibt, Netto-, Brutto- und Rabattbeträge selbst berechnet und ihre Attribute gegen unplausible Werte schützt (Datenkapselung). Die Umsetzung erfolgt in einem neuen BlueJ-Projekt."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Sabine Petersen, Entwicklung",
     "an": "Sie",
     "betreff": "Neuer Auftrag: die Klasse Position",
     "text": [
      "Hallo,\n\nHerr Brandt braucht eine Klasse Position. Das soll sie können:\n\n1. Eine Position speichert Artikel, Menge und Einzelpreis.\n2. Sie zeigt sich selbst an, immer gleich: „3 x Barcode-Scanner zu je 129.5 Euro“.\n3. Sie rechnet selbst: Netto, Brutto (auf Cent) und Rabatt für einen Prozentsatz.\n4. Menge und Preis kann man nur über Methoden ändern. Werte unter 1 werden abgelehnt.\n5. Ein Testprogramm zeigt, dass alles stimmt.\n\nViele Grüße\nSabine Petersen",
      "Guten Morgen,\n\nfür Herrn Brandt entsteht jetzt die Klasse Position. Seine Anforderungen:\n\n1. Eine Position speichert Artikel, Menge und Einzelpreis.\n2. Sie zeigt sich selbst einheitlich an, zum Beispiel „3 x Barcode-Scanner zu je 129.5 Euro“.\n3. Sie berechnet selbst Netto, Brutto (auf Cent gerundet) und den Rabatt für einen beliebigen Prozentsatz.\n4. Menge und Einzelpreis lassen sich nur über Methoden ändern, die Werte von 0 oder kleiner ablehnen.\n5. Ein Testprogramm weist nach, dass alles funktioniert.\n\nViele Grüße\nSabine Petersen"
     ]
    },
    {
     "typ": "beleg",
     "titel": "Anhang: Rechnung 1019 mit dem Tippfehler",
     "nr": 1019,
     "datum": "24.11.2026",
     "kunde": "Café Morgenrot, Bonn",
     "pos": [
      [
       "Kassensystem Start",
       1,
       350
      ],
      [
       "Etikettenrollen",
       -2,
       12.9
      ],
      [
       "Schulung (halber Tag)",
       1,
       340
      ]
     ],
     "bezahlt": true,
     "notiz": "Menge −2?! Richtig waren 2 Rollen – 51,60 € netto zu wenig berechnet. (Brandt)"
    }
   ],
   "problem": [
    "Wie kann eine Position selbst rechnen und falsche Werte verhindern?",
    "Wie bringt man einer Position bei, sich selbst anzuzeigen, selbst zu rechnen und falsche Werte abzulehnen?",
    "Wie lassen sich Verhalten und Datenschutz einer Klasse über Methoden realisieren?"
   ],
   "auftrag": [
    "Sie bauen die Klasse Position in drei Schritten: anzeigen, rechnen, schützen. Dann prüft Herr Brandt die Klasse.",
    "Entwickeln Sie die Klasse Position in drei Schritten: Methoden zum Anzeigen, Methoden zum Rechnen, Getter und Setter zum Schützen. Zum Schluss übergeben Sie die Klasse mit Testprogramm an Herrn Brandt.",
    "Implementieren Sie die Klasse Position (Ausgabemethoden, Berechnungsmethoden mit Parametern und Rückgabewerten, Getter/Setter mit Validierung) und übergeben Sie sie mit Testklasse zur Abnahme."
   ],
   "fertig": [
    {
     "id": "12.1-E07",
     "t": "Jede Position zeigt sich mit anzeigen() selbst an."
    },
    {
     "id": "12.1-E08",
     "t": "Methoden berechnen Netto, Brutto und Rabatt jeder Position."
    },
    {
     "id": "12.1-E09",
     "t": "Menge und Preis sind geschützt; falsche Werte werden abgelehnt."
    },
    {
     "id": "12.1-A2",
     "t": "Herr Brandt hat die Klasse Position abgenommen."
    }
   ]
  },
  "12.1-R3": {
   "titel": "Rabatte und Menüs",
   "auftraggeber": "Vertrieb (Herr Wolff)",
   "produkt": "Angebotsrechner mit Menü (Klassen Angebot und AngebotsMenue)",
   "kurz": [
    "Der Vertrieb rechnet Rabatte von Hand aus und macht Fehler. Sie bauen einen Angebotsrechner mit Menü.",
    "Ziel der Reihe: ein Angebotsrechner, der die Rabattstaffel und die Kundengruppen kennt, über ein Menü bedient wird und Ratenpläne erstellt.",
    "Ziel der Reihe ist ein menügesteuerter Angebotsrechner mit Mehrfachverzweigungen, Eingabevalidierung und Ratenplan."
   ],
   "lage": [
    "Im Vertrieb der wheresoft GmbH arbeiten Herr Wolff und Frau Seidel. Sie machen Angebote für Kunden. Oft telefonieren sie dabei mit dem Kunden. Den Rabatt suchen sie in einer Tabelle, der **Rabattstaffel**. Dann rechnen sie mit dem Taschenrechner.\n\nLetzten Monat gab es zwei Fehler. Das Café Morgenrot bekam für genau 1000 Euro keinen Rabatt. Dabei steht in der Staffel „ab 1000 Euro“. Und Zweirad Kettenblatt ist Stammkunde. Es hat den Extra-Prozentpunkt nicht bekommen. Der Kunde hat sich beschwert.\n\nHerr Wolff möchte einen **Angebotsrechner**. Er soll die Regeln kennen. Er soll ein Menü haben. Und er soll Ratenpläne zeigen, denn manche Kunden zahlen in Monatsraten.",
    "Im Vertrieb der wheresoft GmbH erstellen Herr Wolff und Frau Seidel täglich Angebote – oft direkt am Telefon mit dem Kunden. Den Rabatt schlagen sie in der **Rabattstaffel** der Vertriebsrichtlinie nach und rechnen ihn mit dem Taschenrechner aus.\n\nIm letzten Monat ist das zweimal schiefgegangen: Das Café Morgenrot hat für ein Angebot über genau 1000 Euro keinen Rabatt bekommen, obwohl die Staffel „ab 1000 Euro“ sagt. Und der Stammkunde Zweirad Kettenblatt hat seinen zusätzlichen Prozentpunkt nicht erhalten und sich beschwert.\n\nHerr Wolff wünscht sich deshalb einen **Angebotsrechner**: Er soll alle Regeln der Staffel und die Kundengruppen kennen, über ein Menü bedient werden und auf Wunsch einen Ratenplan zeigen, denn einige kleine Kunden zahlen in Monatsraten.",
    "Der Vertrieb (Herr Wolff, Frau Seidel) ermittelt Angebotsrabatte manuell anhand der Rabattstaffel. Im Vormonat traten Fehler an einer Staffelgrenze (genau 1000 €) und beim Stammkundenzuschlag auf.\n\nGefordert ist ein menügesteuerter Angebotsrechner, der die Staffel samt Kundengruppenzuschlag regelkonform anwendet, ungültige Eingaben abfängt und Ratenpläne ausgibt."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Vertriebsrichtlinie: Rabattstaffel (gültig ab 01.10.2026)",
     "head": [
      "**Nettobetrag des Angebots**",
      "**Rabatt**"
     ],
     "rows": [
      [
       "unter 500 €",
       "0 %"
      ],
      [
       "ab 500 €",
       "2 %"
      ],
      [
       "ab 1.000 €",
       "3 %"
      ],
      [
       "ab 5.000 €",
       "5 %"
      ],
      [
       "Zuschlag Stammkunde (S)",
       "+1 Prozentpunkt"
      ],
      [
       "Zuschlag Großkunde (G)",
       "+2 Prozentpunkte"
      ]
     ]
    },
    {
     "typ": "mail",
     "von": "Jan Wolff, Vertrieb",
     "an": "Sie",
     "betreff": "Angebotsrechner für den Vertrieb",
     "text": [
      "Hallo,\n\nwir brauchen einen Angebotsrechner. Er soll Folgendes können:\n\n1. Ab 1000 Euro gibt es 3 % Rabatt. Genau 1000 Euro zählen mit!\n2. Er kennt die ganze Staffel und die Kundengruppen N, S und G.\n3. Er hat ein Menü. Das Menü kommt immer wieder, bis wir 0 tippen. Falsche Beträge (0 oder weniger) fragt er neu ab.\n4. Er zeigt einen Ratenplan für mehrere Monate.\n5. Sie testen alles mit den Grenzen der Staffel.\n\nViele Grüße\nJan Wolff",
      "Hallo,\n\nfür den Vertrieb brauchen wir einen Angebotsrechner mit folgenden Funktionen:\n\n1. Ab 1000 Euro netto gibt es 3 % Rabatt – genau 1000 Euro zählen ausdrücklich mit.\n2. Er wendet die vollständige Staffel an und berücksichtigt die Kundengruppen N, S und G.\n3. Er wird über ein Menü bedient, das sich wiederholt, bis 0 gewählt wird. Ungültige Beträge (0 oder weniger) werden erneut abgefragt.\n4. Er erstellt auf Wunsch einen Ratenplan für eine wählbare Zahl von Monaten.\n5. Alle Regeln werden mit den Grenzwerten der Staffel getestet.\n\nViele Grüße\nJan Wolff"
     ]
    }
   ],
   "problem": [
    "Wie trifft ein Programm Entscheidungen und wiederholt Abläufe?",
    "Wie kann ein Programm je nach Betrag und Kunde richtig entscheiden und Abläufe wiederholen?",
    "Wie werden Entscheidungs- und Wiederholungsstrukturen zur Umsetzung von Geschäftsregeln eingesetzt?"
   ],
   "auftrag": [
    "Sie bauen den Angebotsrechner in vier Schritten: Rabattregel, Staffel, Menü, Ratenplan. Dann prüft Herr Wolff ihn.",
    "Entwickeln Sie den Angebotsrechner in vier Schritten: Rabattregel mit if, Staffel und Kundengruppen, Menü mit Eingabeprüfung, Ratenplan. Zum Schluss nimmt Herr Wolff ihn mit Grenzwerttests ab.",
    "Implementieren Sie den Angebotsrechner (Verzweigungen, Mehrfachauswahl, kopf- und fußgesteuerte Schleifen, Zählschleife) und übergeben Sie ihn nach Grenzwerttests zur Abnahme."
   ],
   "fertig": [
    {
     "id": "12.1-E10",
     "t": "Ab 1000 Euro gibt es 3 % – getestet an der Grenze."
    },
    {
     "id": "12.1-E11",
     "t": "Die ganze Staffel und die Kundengruppen werden richtig angewendet."
    },
    {
     "id": "12.1-E12",
     "t": "Ein Menü wiederholt sich; falsche Beträge werden neu abgefragt."
    },
    {
     "id": "12.1-E12b",
     "t": "Der Angebotsrechner zeigt einen Ratenplan."
    },
    {
     "id": "12.1-A3",
     "t": "Herr Wolff hat den Angebotsrechner abgenommen."
    }
   ]
  },
  "12.1-R4": {
   "titel": "Listen von Rechnungen",
   "auftraggeber": "Buchhaltung (Frau Krüger)",
   "produkt": "Rechnungsbuch mit Kunden, Rechnungen und Mahnliste",
   "kurz": [
    "Die Buchhaltung verliert den Überblick über offene Rechnungen. Sie bauen ein Rechnungsbuch.",
    "Ziel der Reihe: ein Rechnungsbuch, das beliebig viele Rechnungen mit ihren Kunden verwaltet, offene Beträge summiert, Zahlungen einträgt und Mahnlisten erstellt.",
    "Ziel der Reihe ist ein Rechnungsbuch mit Assoziationen und dynamischer Liste, das offene Posten verwaltet und auswertet."
   ],
   "lage": [
    "Frau Krüger leitet die Buchhaltung. Sie führt eine Liste mit allen offenen Rechnungen. In jeder Zeile stehen die Nummer, der Kunde mit Ort und der Betrag. Wenn ein Kunde bezahlt, streicht sie die Zeile durch.\n\nLetzte Woche ist etwas Peinliches passiert. Zweirad Kettenblatt hat eine Mahnung bekommen. Aber der Kunde hatte schon bezahlt. Die Zahlung war nicht eingetragen. Außerdem stand bei einer Rechnung noch der alte Ort des Kunden.\n\nFrau Petersen sagt: „Wir bauen ein **Rechnungsbuch** in Java. Jede Rechnung kennt ihren Kunden. Das Buch kann beliebig viele Rechnungen speichern. Und es weiß immer, was noch offen ist.“",
    "Frau Krüger leitet die Buchhaltung der wheresoft GmbH. Die offenen Rechnungen führt sie in einer **Offene-Posten-Liste**: In jeder Zeile stehen Rechnungsnummer, Kunde mit Ort und Betrag. Geht eine Zahlung ein, streicht sie die Zeile.\n\nLetzte Woche ist dabei etwas Peinliches passiert: Zweirad Kettenblatt hat eine Mahnung erhalten, obwohl die Rechnung längst bezahlt war – die Zahlung war nicht eingetragen worden. Außerdem stand bei einer Rechnung noch der alte Ort des Kunden, weil er beim Umzug nur in einer von drei Zeilen geändert wurde.\n\nFrau Petersen schlägt ein **Rechnungsbuch** in Java vor: Jede Rechnung kennt ihren Kunden, die Kundendaten gibt es nur einmal, das Buch nimmt beliebig viele Rechnungen auf, findet jede über ihre Nummer und weiß jederzeit, was noch offen ist.",
    "Die Offene-Posten-Liste der Buchhaltung (Frau Krüger) wird manuell geführt und enthält redundante Kundendaten. Folge waren eine Mahnung trotz Zahlung und inkonsistente Adressdaten.\n\nGefordert ist ein Rechnungsbuch mit Assoziation Rechnung → Kunde, dynamischer Sammlung aller Rechnungen sowie Funktionen für Summierung, Suche, Zahlungserfassung und kundenbezogene Mahnliste."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Offene-Posten-Liste Dezember 2026 (Auszug, von Hand geführt)",
     "head": [
      "**Nr.**",
      "**Kunde**",
      "**Ort**",
      "**Betrag**",
      "**Status**"
     ],
     "rows": [
      [
       "1031",
       "Bäckerei Sonnenschein",
       "Köln",
       "238,00 €",
       "offen"
      ],
      [
       "1032",
       "Zweirad Kettenblatt",
       "Dortmund",
       "462,32 €",
       "offen ✗ (war bezahlt!)"
      ],
      [
       "1033",
       "Café Morgenrot",
       "Bonn",
       "1.152,00 €",
       "bezahlt"
      ],
      [
       "1034",
       "Zweirad Kettenblatt",
       "Bochum",
       "308,21 €",
       "offen"
      ],
      [
       "1035",
       "Bäckerei Sonnenschein",
       "Köln",
       "595,00 €",
       "bezahlt"
      ]
     ]
    },
    {
     "typ": "mail",
     "von": "Petra Krüger, Buchhaltung",
     "an": "Sie",
     "betreff": "Rechnungsbuch – was wir brauchen",
     "text": [
      "Hallo,\n\ndas brauchen wir:\n\n1. Jede Rechnung kennt ihren Kunden. Kundendaten gibt es nur einmal.\n2. Das Rechnungsbuch speichert beliebig viele Rechnungen.\n3. Es sagt mir, wie viel insgesamt noch offen ist.\n4. Ich gebe eine Nummer ein, und die Rechnung wird als bezahlt eingetragen.\n5. Es zeigt mir die offenen Rechnungen eines Kunden (für die Mahnung).\n\nViele Grüße\nPetra Krüger",
      "Hallo,\n\nfür das Rechnungsbuch brauchen wir Folgendes:\n\n1. Jede Rechnung kennt ihren Kunden; Kundendaten werden nur einmal gespeichert.\n2. Das Rechnungsbuch nimmt beliebig viele Rechnungen auf.\n3. Es berechnet die Summe aller offenen Rechnungen.\n4. Nach Eingabe einer Rechnungsnummer wird die Rechnung als bezahlt eingetragen; eine falsche Nummer wird gemeldet.\n5. Es zeigt die offenen Rechnungen eines bestimmten Kunden an (Mahnliste).\n\nViele Grüße\nPetra Krüger"
     ]
    }
   ],
   "problem": [
    "Wie verwaltet ein Programm viele Rechnungen mit ihren Kunden?",
    "Wie kann ein Programm viele Rechnungen samt Kunden verwalten und jederzeit sagen, was noch offen ist?",
    "Wie werden Objektbeziehungen und Objektsammlungen modelliert, implementiert und ausgewertet?"
   ],
   "auftrag": [
    "Sie bauen das Rechnungsbuch in vier Schritten: Kunde und Rechnung verbinden, viele Beträge speichern, Liste anlegen, suchen und filtern. Dann prüft Frau Krüger es.",
    "Entwickeln Sie das Rechnungsbuch in vier Schritten: Assoziation Rechnung → Kunde, Arrays als Einstieg, ArrayList mit Summe, Suchen und Filtern. Zum Schluss nimmt Frau Krüger es ab.",
    "Implementieren Sie Assoziation, Array-Auswertung, ArrayList-Verwaltung sowie Such- und Filterfunktionen und übergeben Sie das Rechnungsbuch zur Abnahme."
   ],
   "fertig": [
    {
     "id": "12.1-E13",
     "t": "Jede Rechnung kennt ihren Kunden."
    },
    {
     "id": "12.1-E21",
     "t": "Offene Beträge eines Kunden lassen sich im Array auswerten."
    },
    {
     "id": "12.1-E15",
     "t": "Das Rechnungsbuch sammelt Rechnungen und summiert die offenen."
    },
    {
     "id": "12.1-E16",
     "t": "Zahlungen werden über die Nummer eingetragen; die Mahnliste stimmt."
    },
    {
     "id": "12.1-A4",
     "t": "Frau Krüger hat das Rechnungsbuch abgenommen."
    },
    {
     "id": "12.1-E14",
     "t": "Der Ablauf ist als Sequenzdiagramm dokumentiert (Vertiefung)."
    }
   ]
  },
  "12.1-Z1": {
   "titel": "Kundenarten ohne doppelten Code",
   "auftraggeber": "Vertrieb (Frau Seidel)",
   "produkt": "Kundenverwaltung mit Oberklasse Kunde und Kundenarten",
   "kurz": [
    "wheresoft hat jetzt Firmen- und Privatkunden. Sie bauen eine Kundenverwaltung ohne doppelten Code.",
    "Ziel der Reihe: eine Kundenverwaltung, in der Firmen- und Privatkunden von einer gemeinsamen Oberklasse erben und ihren Rabatt jeweils selbst berechnen.",
    "Ziel der Reihe ist eine Klassenhierarchie mit abstrakter Oberklasse, Unterklassen und polymorpher Preisberechnung."
   ],
   "lage": [
    "wheresoft bietet jetzt auch Online-Schulungen für **Privatleute** an. Bisher gab es nur **Firmenkunden**. Zwei Kollegen haben dafür zwei Klassen geschrieben: Firmenkunde und Privatkunde. Vieles darin ist genau gleich.\n\nFrau Seidel aus dem Vertrieb möchte die Adressanzeige ändern. Jetzt muss jemand beide Klassen ändern. Und die Rabatte sind auch verschieden: Firmen bekommen 3 %, Privatleute bei der ersten Bestellung 5 %.\n\nFrau Petersen sagt: „Das Gemeinsame schreiben wir nur einmal. Das Besondere bleibt in der eigenen Klasse.“",
    "Seit Kurzem bietet die wheresoft GmbH Online-Schulungen auch für **Privatpersonen** an – bisher gab es nur **Firmenkunden**. Zwei Entwickler haben dafür unabhängig voneinander die Klassen Firmenkunde und Privatkunde geschrieben, die zu großen Teilen identisch sind.\n\nFrau Seidel aus dem Vertrieb wünscht sich eine geänderte Adressanzeige – nun muss jemand beide Klassen anpassen und darf keine vergessen. Außerdem gelten unterschiedliche Rabattregeln: Firmenkunden erhalten 3 %, Privatkunden bei der ersten Bestellung 5 %.\n\nFrau Petersen gibt die Richtung vor: „Was alle Kunden gemeinsam haben, programmieren wir nur einmal. Das Besondere jeder Kundenart bleibt in ihrer eigenen Klasse.“",
    "Mit dem Privatkundengeschäft entstanden zwei weitgehend redundante Klassen Firmenkunde und Privatkunde. Änderungen müssen doppelt erfolgen; zudem gelten kundenartspezifische Rabattregeln (3 % bzw. 5 % bei Erstbestellung).\n\nGefordert ist eine Klassenhierarchie, die Gemeinsamkeiten generalisiert und Besonderheiten – insbesondere die Rabattregel – spezialisiert."
   ],
   "material": [
    {
     "typ": "code",
     "titel": "Die beiden bisherigen Klassen (gekürzt)",
     "code": "public class Firmenkunde                  public class Privatkunde\n{                                         {\n    private int kundennr;                     private int kundennr;\n    private String name;                      private String name;\n    private String ort;                       private String ort;\n    private String ustId;                     private boolean ersteBestellung;\n    public void anzeigen() { … }              public void anzeigen() { … }\n}                                         }"
    }
   ],
   "problem": [
    "Wie schreibt man gemeinsamen Code nur einmal?",
    "Wie schreibt man Code, den mehrere Kundenarten gemeinsam haben, nur einmal – und erlaubt trotzdem eigene Regeln?",
    "Wie werden Gemeinsamkeiten generalisiert und Besonderheiten spezialisiert?"
   ],
   "auftrag": [
    "Sie bauen eine Oberklasse Kunde und zwei Unterklassen. Dann bekommt jede Kundenart ihren Rabatt.",
    "Entwickeln Sie die Oberklasse Kunde mit den Unterklassen Firmenkunde und Privatkunde und lassen Sie jede Kundenart ihren Rabatt selbst berechnen.",
    "Implementieren Sie eine Vererbungshierarchie mit abstrakter Oberklasse und überschriebener Rabattmethode."
   ],
   "fertig": [
    {
     "id": "12.1-E17",
     "t": "Firmenkunde und Privatkunde erben von Kunde."
    },
    {
     "id": "12.1-E18",
     "t": "Jede Kundenart berechnet ihren Rabatt selbst; eine Liste verarbeitet alle."
    }
   ]
  },
  "12.1-Z2": {
   "titel": "Eine Schulungsbuchung, die nicht abstürzt",
   "auftraggeber": "Schulungen (Frau Demir)",
   "produkt": "Robuste Schulungsbuchung mit Fenstern",
   "kurz": [
    "Die Schulungsbuchung stürzt bei Tippfehlern ab. Sie machen sie robust und bauen Fenster.",
    "Ziel der Reihe: eine Schulungsbuchung, die Tippfehler abfängt statt abzustürzen und über Fenster mit Auswahlliste bedient wird.",
    "Ziel der Reihe ist eine fehlertolerante Buchungsanwendung mit Ausnahmebehandlung und grafischen Dialogen."
   ],
   "lage": [
    "Frau Demir leitet die Schulungen bei wheresoft. Ihr Team nimmt Buchungen am Telefon an und tippt sie in ein kleines Programm. Das Programm fragt: „Wie viele Teilnehmende?“\n\nGestern hat eine Kollegin „drei“ statt 3 eingetippt. Das Programm ist abgestürzt. Die Buchung war weg. Der Kunde musste warten.\n\nFrau Demir wünscht sich: Das Programm soll bei Tippfehlern nicht abstürzen. Und es soll Fenster haben, wie andere Programme auch.",
    "Frau Demir leitet den Bereich Schulungen. Ihr Team nimmt Anmeldungen telefonisch entgegen und erfasst sie in einem kleinen Java-Programm, das im Terminal nach Schulung und Teilnehmerzahl fragt.\n\nGestern hat eine Kollegin bei der Teilnehmerzahl „drei“ statt 3 eingetippt – das Programm ist abgestürzt, die Eingaben waren verloren, und der Kunde am Telefon musste warten.\n\nFrau Demir wünscht sich zweierlei: Das Programm soll Tippfehler abfangen, statt abzustürzen, und es soll mit Fenstern und einer Auswahlliste bedient werden können.",
    "Die terminalbasierte Schulungsbuchung bricht bei ungültigen Eingaben mit einer Ausnahme ab. Gefordert sind eine Ausnahmebehandlung mit erneuter Abfrage sowie eine Bedienung über Dialogfenster."
   ],
   "material": [
    {
     "typ": "terminal",
     "titel": "So sah der Absturz aus",
     "x": "Wie viele Teilnehmende?\n> drei\nException in thread \"main\" java.lang.NumberFormatException: For input string: \"drei\""
    }
   ],
   "problem": [
    "Wie stürzt ein Programm bei Tippfehlern nicht ab?",
    "Wie reagiert ein Programm auf Tippfehler, ohne abzustürzen – und wie bekommt es Fenster?",
    "Wie werden Laufzeitfehler behandelt und grafische Dialoge eingesetzt?"
   ],
   "auftrag": [
    "Sie fangen Fehler mit try und catch ab. Dann bauen Sie Fenster.",
    "Machen Sie die Buchung mit try/catch robust und bauen Sie anschließend eine Fensterversion mit Auswahlliste.",
    "Implementieren Sie Ausnahmebehandlung und eine dialogbasierte Benutzeroberfläche."
   ],
   "fertig": [
    {
     "id": "12.1-E19",
     "t": "Tippfehler werden abgefangen; das Programm fragt erneut."
    },
    {
     "id": "12.1-E20",
     "t": "Die Buchung läuft über Fenster mit Auswahlliste."
    }
   ]
  },
  "12.2-R5": {
   "titel": "Von der Liste zur Datenbank",
   "auftraggeber": "Datenbankentwicklung (Herr Okafor)",
   "produkt": "Datenbankentwurf: ER-Modell und Relationenmodell in 3. Normalform",
   "kurz": [
    "Die Rechnungsliste der Buchhaltung ist voller Fehler. Sie planen eine Datenbank ohne doppelte Daten.",
    "Ziel der Reihe: ein Datenbankentwurf für Kunden, Rechnungen und Artikel – ohne Doppelungen und Widersprüche, vom ER-Modell bis zu den Tabellen.",
    "Ziel der Reihe ist ein redundanzfreier Datenbankentwurf (ER-Modell, Relationenmodell, 3NF) für das Rechnungswesen."
   ],
   "lage": [
    "Die Buchhaltung von wheresoft hat alle Rechnungen in **einer großen Liste** in der Tabellenkalkulation. In jeder Zeile stehen die Rechnung, der Kunde mit Ort und ein Artikel. Kauft ein Kunde viel, steht er oft in der Liste.\n\nLetzte Woche ist die Bäckerei Sonnenschein umgezogen. Eine Kollegin hat den neuen Ort eingetragen. Aber nicht in allen Zeilen. Jetzt steht der Kunde mit zwei Orten in der Liste. Welcher stimmt? Und Frau Lindner, die Chefin, fragt: „Wie viel Umsatz macht die Bäckerei?“ Das kann niemand schnell sagen.\n\nHerr Okafor arbeitet in der Datenbankentwicklung. Er sagt: „So geht das nicht weiter. Wir planen eine **Datenbank**. Jede Angabe soll nur einmal gespeichert werden.“ Sie planen mit ihm. Zum Schluss machen Sie allein einen Entwurf für die Schulungsabteilung. Herr Okafor prüft ihn.",
    "Die Buchhaltung der wheresoft GmbH führt alle Rechnungen in **einer einzigen großen Liste** in der Tabellenkalkulation. Jede Zeile enthält eine Rechnung, den Kunden mit Ort und einen Artikel – wer viel kauft, steht entsprechend oft darin.\n\nLetzte Woche ist die Bäckerei Sonnenschein umgezogen. Eine Kollegin hat den neuen Ort eingetragen, aber nicht in allen Zeilen. Seitdem steht derselbe Kunde mit zwei verschiedenen Orten in der Liste. Als Frau Lindner, die Geschäftsführerin, wissen will, wie viel Umsatz die Bäckerei im Quartal gebracht hat, kann das niemand verlässlich beantworten.\n\nHerr Okafor aus der Datenbankentwicklung zieht die Konsequenz: „Wir planen eine **Datenbank**, in der jede Angabe genau einmal gespeichert ist.“ Gemeinsam mit ihm entwerfen Sie Schritt für Schritt das Modell für Kunden, Rechnungen und Artikel. Zum Abschluss erstellen Sie selbstständig einen Entwurf für die Schulungsabteilung, den Herr Okafor abnimmt.",
    "Die Rechnungsdaten werden in einer redundanten Gesamtliste geführt; eine unvollständig nachgetragene Adressänderung hat zu Inkonsistenzen geführt, Auswertungen sind unzuverlässig.\n\nDie Datenbankentwicklung (Herr Okafor) beauftragt einen redundanzfreien Entwurf: Analyse der Liste, konzeptionelles ER-Modell, Überführung in das Relationenmodell und Prüfung der Normalformen. Abschließend ist für die Schulungsabteilung eigenständig ein Entwurf zu erstellen und abzunehmen."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Ausschnitt aus der Rechnungsliste der Buchhaltung",
     "head": [
      "**rechnungsnr**",
      "**kundennr**",
      "**firma**",
      "**ort**",
      "**artikel**",
      "**menge**"
     ],
     "rows": [
      [
       "1001",
       "101",
       "Bäckerei Sonnenschein",
       "Köln",
       "Kassensystem Start",
       "1"
      ],
      [
       "1001",
       "101",
       "Bäckerei Sonnenschein",
       "Köln",
       "Schulung (1 Tag)",
       "2"
      ],
      [
       "1003",
       "101",
       "Bäckerei Sonnenschein",
       "Bonn ✗",
       "Wartungsvertrag (1 Monat)",
       "12"
      ]
     ]
    },
    {
     "typ": "mail",
     "von": "David Okafor, Datenbankentwicklung",
     "an": "Sie",
     "betreff": "Unsere neue Datenbank – der Entwurf",
     "text": [
      "Hallo,\n\nwir planen eine Datenbank für Kunden, Rechnungen und Artikel. Das soll der Entwurf können:\n\n1. Jede Angabe steht nur einmal drin. Ein Umzug wird nur an einer Stelle geändert.\n2. Wir zeichnen zuerst ein ER-Modell: Was gibt es? Wie hängt es zusammen?\n3. Auch Rechnungen mit vielen Artikeln sind im Modell.\n4. Aus dem Modell machen wir Tabellen mit Schlüsseln.\n5. Die Tabellen bestehen die Prüfung der drei Normalformen.\n\nZum Schluss machen Sie allein einen Entwurf für die Schulungsabteilung.\n\nDavid Okafor",
      "Hallo,\n\nfür unsere neue Datenbank (Kunden, Rechnungen, Artikel) gelten folgende Anforderungen an den Entwurf:\n\n1. Jede Angabe wird genau einmal gespeichert; eine Adressänderung erfolgt an einer einzigen Stelle.\n2. Zuerst entsteht ein ER-Modell: Welche Dinge gibt es, welche Eigenschaften haben sie, wie hängen sie zusammen?\n3. Das Modell bildet auch ab, dass eine Rechnung viele Artikel enthalten kann – und ein Artikel auf vielen Rechnungen steht.\n4. Aus dem ER-Modell wird das Relationenmodell mit Primär- und Fremdschlüsseln.\n5. Alle Tabellen erfüllen die dritte Normalform.\n\nZum Abschluss erstellen Sie selbstständig einen Entwurf für die Schulungsabteilung, den ich abnehme.\n\nViele Grüße\nDavid Okafor"
     ]
    }
   ],
   "problem": [
    "Wie speichert man Daten ohne Doppelungen?",
    "Wie plant man eine Datenbank, in der jede Angabe nur einmal steht und sich nichts widerspricht?",
    "Wie wird ein redundanzfreies, konsistentes Datenmodell systematisch entworfen?"
   ],
   "auftrag": [
    "Sie planen die Datenbank in fünf Schritten: Liste zerlegen, ER-Modell, viele Artikel, Tabellen, Normalformen. Dann machen Sie allein einen Entwurf.",
    "Entwerfen Sie die Datenbank in fünf Schritten: Redundanz erkennen, ER-Modell, n:m-Beziehungen, Relationenmodell und Normalisierung. Zum Abschluss entwerfen Sie selbstständig die Schulungsdatenbank.",
    "Erstellen Sie systematisch ein ER-Modell, überführen Sie es in ein normalisiertes Relationenmodell und weisen Sie Ihre Entwurfskompetenz an einem neuen Anwendungsfall nach."
   ],
   "fertig": [
    {
     "id": "12.2-E01",
     "t": "Die Liste ist in Tabellen zerlegt; Redundanz und ihre Folgen sind erklärt."
    },
    {
     "id": "12.2-E02",
     "t": "Ein ER-Diagramm zeigt Kunde und Rechnung mit 1:n."
    },
    {
     "id": "12.2-E03",
     "t": "Das ER-Modell enthält Rechnung und Artikel mit n:m und der Menge."
    },
    {
     "id": "12.2-E04",
     "t": "Das Relationenmodell mit Primär- und Fremdschlüsseln steht."
    },
    {
     "id": "12.2-E05",
     "t": "Alle Tabellen sind in der dritten Normalform."
    },
    {
     "id": "12.2-A5",
     "t": "Herr Okafor hat Ihren Entwurf für die Schulungsabteilung abgenommen."
    }
   ]
  },
  "12.2-R6": {
   "titel": "Datenbank bauen und pflegen",
   "auftraggeber": "Datenbankentwicklung (Herr Okafor)",
   "produkt": "Datenbank wheresoft: angelegt, gefüllt, abfragbar und mit Testfällen geprüft",
   "kurz": [
    "Der Plan steht. Jetzt bauen Sie die Datenbank wirklich und testen sie.",
    "Ziel der Reihe: Die Datenbank wheresoft ist mit SQL angelegt, gefüllt, gepflegt und beantwortet die Fragen der Fachabteilungen – nachgewiesen mit Testfällen.",
    "Ziel der Reihe ist die Implementierung des Entwurfs mit SQL (DDL, DML, DQL) und der Nachweis der Funktionsfähigkeit durch Testfälle."
   ],
   "lage": [
    "Herr Okafor hat Ihren Entwurf abgenommen. Jetzt bauen Sie die Datenbank. Dafür gibt es eine eigene Sprache: **SQL**. Sie arbeiten im SQL-Labor im Browser.\n\nZuerst legen Sie die Tabellen an. Dann tragen Sie Kunden, Artikel und Rechnungen ein. Kunden ziehen um, Rechnungen werden storniert. Und die Abteilungen haben Fragen: „Welche Kunden sitzen in Köln?“ „Welche Rechnungen sind offen?“\n\nVor der Übergabe will Herr Okafor Testfälle sehen. Zu jedem Testfall gibt es einen SQL-Befehl. Nur wenn alle Tests klappen, geht die Datenbank in Betrieb.",
    "Herr Okafor hat den Entwurf abgenommen – jetzt wird die Datenbank wirklich gebaut. Dafür verwenden Sie die Datenbanksprache **SQL**, die Sie direkt im SQL-Labor im Browser ausführen.\n\nZuerst legen Sie Datenbank und Tabellen mit allen Schlüsseln an. Dann pflegen Sie die Daten: neue Kunden und Rechnungen erfassen, Umzüge eintragen, Stornos löschen. Gleichzeitig kommen die ersten Fragen aus den Abteilungen: Welche Kunden sitzen in Köln? Welche Rechnungen sind noch offen? Welche Artikel kosten unter 200 Euro – sortiert nach Preis?\n\nBevor die Datenbank in Betrieb geht, verlangt Herr Okafor **Testfälle**: Für jede Anforderung formulieren Sie eine SQL-Anweisung, deren Ergebnis zeigt, dass die Datenbank korrekt arbeitet.",
    "Der abgenommene Entwurf ist mit SQL zu implementieren (CREATE), mit Daten zu befüllen und zu pflegen (INSERT, UPDATE, DELETE) sowie für Fachabfragen zu nutzen (SELECT mit Projektion, Selektion, Sortierung und Mustersuche). Die Übergabe setzt einen Nachweis durch SQL-Testfälle voraus."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "David Okafor, Datenbankentwicklung",
     "an": "Sie",
     "betreff": "Jetzt wird gebaut",
     "text": [
      "Hallo,\n\nIhr Entwurf ist gut. Jetzt bauen wir:\n\n1. Datenbank und vier Tabellen mit allen Schlüsseln anlegen.\n2. Daten eintragen, ändern und löschen.\n3. Fragen der Abteilungen mit SELECT beantworten.\n4. Ergebnisse sortieren und nach Mustern suchen.\n5. Für jede Anforderung einen Testfall in SQL schreiben.\n\nDavid Okafor",
      "Hallo,\n\nIhr Entwurf ist abgenommen. Die nächsten Schritte:\n\n1. Datenbank wheresoft und die vier Tabellen mit Primär- und Fremdschlüsseln anlegen.\n2. Daten erfassen, ändern und löschen – die Schlüssel müssen dabei Fehler verhindern.\n3. Die Fragen der Fachabteilungen mit SELECT beantworten.\n4. Ergebnisse sortieren, Doppelte ausblenden und nach Mustern suchen.\n5. Für jede Anforderung einen Testfall in SQL formulieren – erst dann geht die Datenbank in Betrieb.\n\nViele Grüße\nDavid Okafor"
     ]
    }
   ],
   "problem": [
    "Wie baut man die Datenbank und stellt ihr Fragen?",
    "Wie legt man die Datenbank mit SQL an, pflegt ihre Daten und beantwortet Fragen der Abteilungen?",
    "Wie wird ein Datenmodell mit SQL implementiert, gepflegt und abgefragt?"
   ],
   "auftrag": [
    "Sie bauen die Datenbank, füllen sie, fragen sie ab und testen sie.",
    "Implementieren Sie die Datenbank mit SQL, pflegen Sie die Daten, beantworten Sie Fachfragen mit Abfragen und weisen Sie die Funktionsfähigkeit mit Testfällen nach.",
    "Implementieren, befüllen und testen Sie die Datenbank mit DDL-, DML- und DQL-Anweisungen."
   ],
   "fertig": [
    {
     "id": "12.2-E07",
     "t": "Datenbank und Tabellen sind mit allen Schlüsseln angelegt."
    },
    {
     "id": "12.2-E08",
     "t": "Daten werden eingefügt, geändert und gelöscht – die Schlüssel schützen."
    },
    {
     "id": "12.2-E09",
     "t": "Abfragen beantworten die Fragen der Abteilungen."
    },
    {
     "id": "12.2-E10",
     "t": "Ergebnisse sind sortiert und gezielt gesucht."
    },
    {
     "id": "12.2-A6",
     "t": "Herr Okafor hat die Datenbank mit Testfällen abgenommen."
    }
   ]
  },
  "12.2-R7": {
   "titel": "Kennzahlen für die Geschäftsführung",
   "auftraggeber": "Geschäftsführung (Frau Lindner)",
   "produkt": "Monatsbericht: geprüfte Abfragen mit Kennzahlen",
   "kurz": [
    "Die Chefin will jeden Monat Zahlen. Sie schreiben Abfragen für den Monatsbericht.",
    "Ziel der Reihe: ein Monatsbericht für Frau Lindner – Kennzahlen, Umsätze je Kunde und Listen, die Tabellen verbinden.",
    "Ziel der Reihe ist ein Monatsbericht aus aggregierenden, gruppierenden und verbindenden Abfragen."
   ],
   "lage": [
    "Frau Lindner ist die Geschäftsführerin von wheresoft. Jeden Monat will sie wissen, wie es der Firma geht. Bisher hat ihr jemand die Zahlen mit dem Taschenrechner zusammengesucht. Das dauert einen ganzen Tag. Und manchmal sind die Zahlen falsch.\n\nJetzt gibt es die Datenbank. Frau Lindner fragt: „Wie viele Kunden haben wir? Wie viel Umsatz macht jeder Kunde? Welche Rechnungen sind offen – mit dem Namen des Kunden? Und wer hat noch nie bei uns gekauft?“\n\nSie schreiben für jede Frage eine Abfrage. Zusammen ergeben sie den **Monatsbericht**. Am Ende prüft Frau Lindner, ob die Zahlen stimmen.",
    "Frau Lindner, die Geschäftsführerin der wheresoft GmbH, möchte jeden Monat wissen, wie es dem Unternehmen geht. Bisher hat eine Kollegin die Zahlen aus der alten Liste mit dem Taschenrechner zusammengesucht – das dauerte einen ganzen Tag und war fehleranfällig.\n\nMit der neuen Datenbank soll das schneller und zuverlässiger gehen. Frau Lindner hat ihre Fragen notiert: Wie viele Kunden und Rechnungen haben wir? Was kostet unser teuerster Artikel? Welchen Umsatz macht jeder Kunde? Welche Rechnungen sind offen – mit dem Firmennamen statt nur der Kundennummer? Und welche Kunden haben noch nie etwas gekauft?\n\nFür jede Frage schreiben Sie eine Abfrage. Zusammen bilden sie den **Monatsbericht**, den Frau Lindner zum Abschluss der Reihe prüft.",
    "Die Geschäftsführung benötigt monatlich verdichtete Kennzahlen, die bislang manuell und fehleranfällig ermittelt werden. Gefordert sind Abfragen mit Aggregatfunktionen, Gruppierungen sowie Inner und Left Joins, die zu einem Monatsbericht zusammengeführt und abgenommen werden."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Lindner",
     "text": [
      "**Meine Fragen für den Monatsbericht:**\n1. Wie viele Kunden, wie viele Rechnungen?\n2. Teuerster und günstigster Artikel?\n3. Wie viele Rechnungen je Kunde?\n4. Offene Rechnungen – mit Firmenname!\n5. Welche Kunden haben noch nie gekauft?",
      "**Fragen für den Monatsbericht:**\n1. Anzahl der Kunden und Rechnungen\n2. Teuerster und günstigster Artikel, Durchschnittspreis\n3. Anzahl der Rechnungen je Kunde\n4. Offene Rechnungen mit Firmenname und Ort\n5. Kunden ohne Rechnung (für eine Werbeaktion)"
     ]
    }
   ],
   "problem": [
    "Wie bekommt man Zahlen statt langer Listen?",
    "Wie verdichtet man Daten zu Kennzahlen und verbindet Tabellen für den Monatsbericht?",
    "Wie werden Daten aggregiert, gruppiert und über mehrere Relationen verknüpft?"
   ],
   "auftrag": [
    "Sie schreiben Abfragen für jede Frage von Frau Lindner.",
    "Entwickeln Sie für jede Frage von Frau Lindner eine Abfrage – mit Aggregatfunktionen, GROUP BY, INNER JOIN und LEFT JOIN – und übergeben Sie den geprüften Monatsbericht.",
    "Implementieren Sie die Berichtsabfragen (Aggregation, Gruppierung, Joins) und weisen Sie ihre Korrektheit nach."
   ],
   "fertig": [
    {
     "id": "12.2-E11",
     "t": "Kennzahlen wie Anzahl, Summe und Durchschnitt stehen."
    },
    {
     "id": "12.2-E12",
     "t": "Kennzahlen je Kunde und je Kategorie stehen."
    },
    {
     "id": "12.2-E13",
     "t": "Offene Rechnungen werden mit Firmenname angezeigt."
    },
    {
     "id": "12.2-E14",
     "t": "Kunden ohne Rechnung werden gefunden."
    },
    {
     "id": "12.2-A7",
     "t": "Frau Lindner hat den Monatsbericht abgenommen."
    }
   ]
  }
 },
 "blatt": {
  "12.1-E07": {
   "tls": [
    "Frau Petersen zeigt auf Beleg 1019: „Jede Zeile hat Herr Brandt selbst geschrieben. Einmal sieht sie so aus, einmal anders. Und einmal stand da −2.“ Heute bekommt die Position eine erste Fähigkeit: Sie soll sich selbst anzeigen. Immer gleich. Dafür schreiben Sie eine **Methode**.",
    "Frau Petersen legt Beleg 1019 auf den Tisch: „Jede Zeile hat Herr Brandt von Hand geschrieben – mal mit „Stück“, mal mit „x“, und einmal mit der Menge −2.“ Heute bekommt die Klasse Position ihre erste Fähigkeit: Jede Position soll sich selbst anzeigen, immer im gleichen Format. Fähigkeiten eines Objekts programmiert man als **Methoden**.",
    "Die Positionszeilen auf Beleg 1019 sind uneinheitlich und fehleranfällig. Heute erhält die Klasse Position ihre erste Methode: eine einheitliche Ausgabe des Objektzustands, aufrufbar an jedem Objekt."
   ],
   "erkunden": [
    "Schauen Sie auf Beleg 1019. Was steht in jeder Zeile? Was ist bei jeder Zeile gleich?",
    "Welche Angaben hat jede Position auf Beleg 1019? Was ist in jeder Zeile gleich aufgebaut?",
    "Welche Struktur haben die Positionszeilen von Beleg 1019?"
   ],
   "frage": [
    "Wie zeigt sich eine Position selbst an?",
    "Wie bringt man einer Position bei, sich selbst immer gleich anzuzeigen?",
    "Wie wird Verhalten als Methode einer Klasse implementiert und aufgerufen?"
   ],
   "weg": [
    "Wir schreiben die Methode anzeigen() und rufen sie am Objekt auf.",
    "Wir schreiben die Methode anzeigen() in der Klasse Position und rufen sie im Testprogramm an jedem Objekt auf: p1.anzeigen();"
   ],
   "ideen": [
    "eine Vorlage für die Zeile",
    "ein Befehl, den jede Position kennt",
    "die Zeile einmal programmieren, oft benutzen"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Positionen ausgegeben:",
    "code": "public class PositionTest\n{\n    public static void main(String[] args)\n    {\n        Position p1 = new Position(\"Scanner\", 3, 129.5);\n        anzeigen();\n    }\n}",
    "q": "BlueJ meldet „cannot find symbol – method anzeigen()“. Warum?",
    "a": "anzeigen() ist eine Methode der Klasse Position. In PositionTest muss man sagen, welches Objekt sich anzeigen soll: `p1.anzeigen();`."
   },
   "kern": [
    "Eine Methode ist eine Fähigkeit eines Objekts. Man ruft sie so auf: p1.anzeigen();",
    "Eine Methode beschreibt eine Fähigkeit der Objekte einer Klasse. Sie wird an einem Objekt aufgerufen (`p1.anzeigen();`) und arbeitet mit dessen Attributwerten.",
    "Methoden implementieren das Verhalten einer Klasse; ein Aufruf `objekt.methode()` überträgt den Kontrollfluss in die Methode und kehrt danach zurück."
   ],
   "praes": "A6",
   "cdt": {
    "code": "public Rechnung(int nummer, String kunde, double netto)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = netto;\n    this.bezahlt = false;\n}",
    "q": "Woran erkennen Sie, dass das ein Konstruktor ist? Was macht `this.netto = netto;`?",
    "a": "Er heißt wie die Klasse und hat keinen Rückgabetyp. `this.netto = netto;` speichert den Parameter netto im Attribut netto des neuen Objekts."
   }
  },
  "12.1-E08": {
   "tls": [
    "Die Positionen zeigen sich jetzt selbst an. Aber Herr Brandt rechnet noch mit dem Taschenrechner. Er schreibt Ihnen: „Kann die Position nicht selbst ausrechnen, was sie kostet? Netto, Brutto und manchmal 3 Prozent Rabatt.“ Dafür braucht die Methode ein **Ergebnis**. Und beim Rabatt muss man ihr sagen, wie viel Prozent.",
    "Die Positionen zeigen sich jetzt einheitlich an – doch Herr Brandt rechnet die Beträge weiterhin mit dem Taschenrechner aus. In seiner Nachricht bittet er: „Kann die Position nicht selbst ausrechnen, was sie netto und brutto kostet? Und wie viel Rabatt es bei 2, 3 oder 5 Prozent gibt?“ Dafür müssen Methoden ein **Ergebnis liefern** – und beim Rabatt einen **Wert von außen** bekommen.",
    "Herr Brandt fordert, dass Positionen ihre Beträge (netto, brutto, Rabatt für beliebige Prozentsätze) selbst berechnen. Dafür sind Methoden mit Rückgabewerten und Parametern erforderlich."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Herrn Brandt",
     "text": [
      "**Was die Position ausrechnen soll:**\n– Netto = Menge mal Einzelpreis\n– Brutto = Netto plus 19 % (auf Cent)\n– Rabatt: mal 2 %, mal 3 %, mal 5 % – je nach Kunde\n\nTest: 3 Barcode-Scanner zu je 129,50 € → Netto 388,50 €",
      "**Was die Position selbst berechnen soll:**\n– Netto = Menge · Einzelpreis\n– Brutto = Netto zuzüglich 19 % USt, auf Cent gerundet\n– Rabatt in Euro für einen wechselnden Prozentsatz (2 %, 3 % oder 5 %)\n\nTestfall: 3 Barcode-Scanner zu je 129,50 € → Netto 388,50 €"
     ]
    }
   ],
   "erkunden": [
    "Welche der drei Rechnungen braucht eine Angabe von außen? Welche nicht?",
    "Welche Berechnung braucht einen zusätzlichen Wert von außen, welche kommt mit den Attributen aus?",
    "Welche Berechnungen hängen nur vom Objektzustand ab, welche zusätzlich von einem Eingabewert?"
   ],
   "frage": [
    "Wie liefert eine Methode ein Ergebnis?",
    "Wie liefert eine Methode ein Ergebnis zurück, und wie gibt man ihr einen Wert mit?",
    "Wie werden Rückgabewerte und Parameter in Methoden umgesetzt?"
   ],
   "weg": [
    "Wir schreiben Methoden mit return und mit Parametern.",
    "Wir schreiben Methoden mit Rückgabetyp und `return` (Netto, Brutto) und eine Methode mit Parameter (Rabatt)."
   ],
   "ideen": [
    "die Methode rechnet und gibt das Ergebnis zurück",
    "beim Aufruf den Prozentsatz mitgeben",
    "Brutto aus Netto berechnen"
   ],
   "fehler": {
    "x": "Diese Methode lässt sich nicht übersetzen:",
    "code": "public void berechneNetto()\n{\n    return menge * einzelpreis;\n}",
    "q": "Was meldet BlueJ, und wie lautet die richtige Zeile?",
    "a": "BlueJ meldet „incompatible types: unexpected return value“. Eine void-Methode darf keinen Wert zurückgeben. Richtig: `public double berechneNetto()`."
   },
   "kern": [
    "Mit return liefert eine Methode ein Ergebnis. Parameter bringen Werte in die Methode.",
    "Eine Methode mit Rückgabetyp liefert mit `return` ein Ergebnis an die Aufrufstelle. Parameter nehmen beim Aufruf die Argumente auf.",
    "Rückgabewerte transportieren Ergebnisse zum Aufrufer, Parameter übergeben Eingabewerte an die Methode; Typen und Anzahl müssen übereinstimmen."
   ],
   "praes": "A6",
   "cdt": {
    "code": "public void anzeigen()\n{\n    System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n}",
    "q": "Was bedeutet void? Was gibt `p.anzeigen();` für 10 Etikettenrollen zu je 4,50 € aus?",
    "a": "void: Die Methode gibt nichts zurück. Ausgabe: `10 x Etikettenrolle zu je 4.5 Euro`."
   }
  },
  "12.1-E09": {
   "tls": [
    "Herr Brandt testet die Klasse. Ein Kunde will 2 statt 3 Scanner. Herr Brandt schreibt `p1.menge = 2;`. BlueJ zeigt einen Fehler. Er ruft an: „Wie ändere ich die Menge? Aber bitte so, dass nie wieder −2 drinsteht!“ Heute bauen Sie Methoden zum Lesen und Ändern. Sie lassen nur gute Werte herein.",
    "Herr Brandt testet die Klasse Position. Ein Kunde reduziert seine Bestellung von 3 auf 2 Scanner. Herr Brandt schreibt in sein Testprogramm `p1.menge = 2;` – und BlueJ meldet einen Fehler. Am Telefon sagt er: „Ich muss die Menge doch ändern können! Aber bitte so, dass nie wieder eine −2 hineinrutscht.“ Heute bekommt die Position Methoden zum Lesen und Ändern, die nur sinnvolle Werte durchlassen.",
    "Der direkte Schreibzugriff auf `menge` aus der Testklasse scheitert an der Sichtbarkeit private. Gefordert ist eine kontrollierte Schnittstelle: lesende und verändernde Methoden, die nur plausible Werte zulassen (Datenkapselung)."
   ],
   "material": [
    {
     "typ": "code",
     "titel": "Herrn Brandts Versuch in PositionTest",
     "code": "Position p1 = new Position(\"Barcode-Scanner\", 3, 129.5);\np1.menge = 2;   // Kunde will nur 2 Stück"
    },
    {
     "typ": "terminal",
     "titel": "Meldung von BlueJ",
     "x": "menge has private access in Position"
    }
   ],
   "erkunden": [
    "Warum meldet BlueJ einen Fehler? Lesen Sie die Meldung genau.",
    "Was bedeutet die Meldung „private access“? Warum ist dieser Schutz eigentlich gut?",
    "Erläutern Sie die Fehlermeldung und bewerten Sie den Zugriffsschutz."
   ],
   "frage": [
    "Wie ändert man die Menge sicher?",
    "Wie kann man Menge und Preis ändern, ohne dass falsche Werte hineinkommen?",
    "Wie wird kontrollierter Zugriff auf gekapselte Attribute realisiert?"
   ],
   "weg": [
    "Wir schreiben Getter zum Lesen und Setter mit Prüfung zum Ändern.",
    "Wir schreiben Getter zum Lesen und Setter zum Ändern, die mit `if` prüfen, ob der Wert sinnvoll ist: Datenkapselung."
   ],
   "ideen": [
    "eine Methode, die die Menge ändert und vorher prüft",
    "eine Methode, die die Menge nur verrät",
    "private lassen, aber eine Tür mit Kontrolle einbauen"
   ],
   "fehler": {
    "x": "Dieser Getter lässt sich nicht übersetzen:",
    "code": "public void getMenge()\n{\n    return menge;\n}",
    "q": "Was ist falsch, und wie lautet die richtige Zeile?",
    "a": "Ein Getter liefert einen Wert, also darf der Rückgabetyp nicht `void` sein. Richtig: `public int getMenge()`."
   },
   "kern": [
    "Attribute sind private. Getter lesen, Setter ändern und prüfen.",
    "Datenkapselung: Attribute sind `private`; Getter liefern ihre Werte, Setter ändern sie und lehnen unsinnige Werte ab.",
    "Kapselung verbirgt den Zustand; die öffentliche Schnittstelle aus Gettern und validierenden Settern sichert die Konsistenz des Objekts."
   ],
   "praes": "A6",
   "cdt": {
    "code": "public double berechneRabatt(double prozent)\n{\n    double rabatt = berechneNetto() * prozent / 100;\n    return Math.round(rabatt * 100) / 100.0;\n}",
    "q": "Was ist hier Parameter, was Rückgabewert? Was liefert der Aufruf mit 3 bei 388,50 € netto?",
    "a": "prozent ist der Parameter, der gerundete Rabatt der Rückgabewert. Ergebnis: 11.66."
   }
  },
  "12.1-A2": {
   "tls": [
    "Heute ist Abnahme. Herr Brandt kommt mit seiner Liste. Er prüft: Zeigt sich die Position an? Rechnet sie richtig? Lehnt sie −2 ab? Wenn alles stimmt, unterschreibt er.",
    "Heute ist Abnahmetermin. Herr Brandt prüft mit seiner Checkliste, ob die Klasse Position alles kann, was vereinbart war: einheitlich anzeigen, Netto, Brutto und Rabatt richtig berechnen und falsche Mengen ablehnen. Danach stellt er Rückfragen – und hat einen Änderungswunsch.",
    "Abnahme der Klasse Position durch den Auftraggeber: Prüfung der Anforderungen, Erläuterung des Codes, Beantwortung von Rückfragen und Umsetzung eines Änderungswunsches."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Thomas Brandt, Buchhaltung",
     "an": "Sie",
     "betreff": "Abnahme der Klasse Position",
     "text": [
      "Hallo,\n\nich teste heute:\n\n1. 3 Barcode-Scanner zu je 129,50 €: Netto 388,50 €, Brutto 462,32 €.\n2. 3 % Rabatt: 11,66 €.\n3. Menge −2: Das Programm muss das ablehnen.\n4. Menge 2: Dann muss Netto 259,00 € sein.\n\nUnd danach habe ich noch einen Wunsch.\n\nThomas Brandt",
      "Hallo,\n\nfür die Abnahme teste ich Folgendes:\n\n1. 3 Barcode-Scanner zu je 129,50 €: Netto 388,50 €, Brutto 462,32 €.\n2. 3 % Rabatt auf diese Position: 11,66 €.\n3. Änderung der Menge auf −2: muss abgelehnt werden.\n4. Änderung der Menge auf 2: Netto muss danach 259,00 € betragen.\n\nIm Anschluss habe ich noch einen Änderungswunsch.\n\nViele Grüße\nThomas Brandt"
     ]
    }
   ],
   "erkunden": [
    "Welche Punkte aus der E-Mail können Sie schon sicher? Wo sind Sie unsicher?",
    "Welche Testfälle aus der E-Mail erfüllt Ihr Code schon? Bei welchem sind Sie unsicher?",
    "Gleichen Sie die Testfälle mit Ihrem Implementierungsstand ab."
   ],
   "frage": [
    "Kann die Klasse Position alles, was vereinbart war?",
    "Erfüllt die Klasse Position alle vereinbarten Anforderungen?",
    "Erfüllt das Produkt die Anforderungen des Auftraggebers?"
   ],
   "weg": [
    "Wir testen mit der Checkliste und erklären den Code.",
    "Wir testen mit der Checkliste, rechnen die Testfälle nach, erklären den Code und setzen einen Änderungswunsch um."
   ],
   "ideen": [
    "jeden Punkt der E-Mail ausprobieren",
    "die Beträge von Hand nachrechnen"
   ],
   "fehler": {
    "x": "Bei der Übergabe sagt ein Azubi über `p1.berechneRabatt(3)`:",
    "code": "p1.berechneRabatt(3)",
    "q": "„Die 3 ist der Parameter.“ Stimmt das?",
    "a": "Nein. Die 3 im Aufruf ist das Argument. Der Parameter ist `prozent` im Methodenkopf; er bekommt beim Aufruf den Wert 3."
   },
   "kern": [
    "Die Position rechnet selbst und schützt ihre Werte.",
    "Die Klasse Position stellt über Methoden Anzeige und Berechnungen bereit und schützt ihre Attribute durch Kapselung.",
    "Methoden mit Parametern und Rückgabewerten sowie validierende Setter bilden die öffentliche Schnittstelle der gekapselten Klasse Position."
   ],
   "praes": "A2",
   "cdt": {
    "code": "public void setMenge(int menge)\n{\n    if (menge > 0)\n    {\n        this.menge = menge;\n    }\n}",
    "q": "Was passiert bei `p1.setMenge(0);`?",
    "a": "Nichts wird gespeichert, weil 0 nicht größer als 0 ist. Die alte Menge bleibt erhalten."
   }
  },
  "12.1-E10": {
   "tls": [
    "Frau Seidel zeigt Ihnen das Angebot für das Café Morgenrot. Es hat genau 1000 Euro. Rabatt: 0 Euro. „Ich dachte, ab heißt über“, sagt sie. Heute bauen Sie die erste Regel in den Rechner ein: Ab 1000 Euro gibt es 3 % Rabatt. Das Programm muss also entscheiden.",
    "Frau Seidel zeigt Ihnen das Angebot an das Café Morgenrot: genau 1000 Euro netto, Rabatt 0 Euro. „Ich habe „ab 1000“ als „über 1000“ gelesen“, gibt sie zu. Heute bauen Sie die erste Regel in den Angebotsrechner ein: Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen. Dafür muss das Programm eine **Entscheidung** treffen – und genau an der Grenze richtig liegen.",
    "Das Angebot an das Café Morgenrot (exakt 1000 €) wurde fälschlich ohne Rabatt erstellt. Heute wird die Grundregel „ab 1000 € netto 3 % Rabatt“ als Verzweigung implementiert und an der Grenze getestet."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Angebot an das Café Morgenrot (Auszug)",
     "head": [
      "**Position**",
      "**Betrag**"
     ],
     "rows": [
      [
       "Netto",
       "1.000,00 €"
      ],
      [
       "Rabatt",
       "0,00 € ✗"
      ],
      [
       "Endbetrag netto",
       "1.000,00 €"
      ]
     ]
    }
   ],
   "erkunden": [
    "Was hätte beim Café Morgenrot herauskommen müssen? Rechnen Sie nach.",
    "Welcher Rabatt und welcher Endbetrag wären richtig gewesen? Wo genau lag der Denkfehler?",
    "Ermitteln Sie die korrekten Werte und benennen Sie die Fehlerursache."
   ],
   "frage": [
    "Wie entscheidet ein Programm, ob es Rabatt gibt?",
    "Wie entscheidet ein Programm je nach Betrag, ob es Rabatt gibt – auch genau an der Grenze?",
    "Wie wird eine Geschäftsregel als Verzweigung implementiert und abgesichert?"
   ],
   "weg": [
    "Wir schreiben eine Verzweigung mit if und else und testen an der Grenze.",
    "Wir programmieren die Regel mit `if` und `else`, zeichnen ein Struktogramm und testen mit 999,99 €, 1000 € und 1000,01 €."
   ],
   "ideen": [
    "wenn … dann …, sonst …",
    "eine Bedingung prüfen",
    "genau 1000 testen"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Regel programmiert:",
    "code": "if (netto > 1000)\n{\n    return 3;\n}\nelse\n{\n    return 0;\n}",
    "q": "Welcher Testfall deckt den Fehler auf? Wie lautet die Korrektur?",
    "a": "Der Testfall 1000.0 liefert 0 statt 3. „Ab 1000“ bedeutet größer oder gleich: `if (netto >= 1000)`."
   },
   "kern": [
    "Mit if und else entscheidet das Programm. Getestet wird direkt an der Grenze.",
    "Eine Verzweigung führt je nach Bedingung den if- oder den else-Block aus. Grenzwerte (999,99 / 1000 / 1000,01) decken Fehler wie > statt >= auf.",
    "Verzweigungen setzen Geschäftsregeln um; die Grenzwertanalyse ist die zentrale Teststrategie für Bedingungen."
   ],
   "praes": "A6",
   "cdt": {
    "code": "public void setMenge(int menge)\n{\n    if (menge > 0)\n    {\n        this.menge = menge;\n    }\n}",
    "q": "Was passiert bei setMenge(0) und bei setMenge(5)?",
    "a": "Bei 0 ist die Bedingung falsch – nichts wird gespeichert. Bei 5 ist sie wahr – die Menge wird 5."
   }
  },
  "12.1-E11": {
   "tls": [
    "Die Regel aus Stunde 1 klappt. Aber die Staffel hat mehr Stufen: 2 %, 3 % und 5 %. Und Stammkunden bekommen einen Prozentpunkt mehr. Das hat bei Zweirad Kettenblatt gefehlt. Heute kann Ihr Rechner viele Fälle unterscheiden.",
    "Die Regel aus der letzten Stunde funktioniert – aber die Rabattstaffel hat mehr als zwei Stufen, und die Kundengruppen fehlen noch. Genau das wurde Zweirad Kettenblatt zum Verhängnis: Als Stammkunde hätte es einen Prozentpunkt mehr bekommen müssen. Heute lernt der Angebotsrechner, **mehrere Fälle** zu unterscheiden.",
    "Die Rabattstaffel umfasst vier Stufen und einen gruppenabhängigen Zuschlag; beim Stammkunden Zweirad Kettenblatt wurde dieser vergessen. Heute werden Mehrfachverzweigungen implementiert."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Zweirad Kettenblatt, Einkauf",
     "an": "Vertrieb wheresoft",
     "betreff": "Unser Angebot vom 12.11.",
     "text": [
      "Guten Tag,\n\nwir sind seit drei Jahren Ihr Kunde. Im Angebot über 1.200 Euro stehen nur 3 % Rabatt. Als Stammkunde bekommen wir doch 4 %. Bitte prüfen Sie das.\n\nMit freundlichen Grüßen\nZweirad Kettenblatt",
      "Guten Tag,\n\nwir sind seit drei Jahren Stammkunde bei Ihnen. In Ihrem Angebot über 1.200 Euro netto sind jedoch nur 3 % Rabatt berücksichtigt – laut Ihrer Vertriebsrichtlinie stehen uns 4 % zu. Wir bitten um Korrektur.\n\nMit freundlichen Grüßen\nZweirad Kettenblatt, Einkauf"
     ]
    }
   ],
   "erkunden": [
    "Wie viel Rabatt in Euro hätte Zweirad Kettenblatt bekommen müssen?",
    "Wie viel Rabatt hätte Zweirad Kettenblatt erhalten müssen, und wie viel Euro macht der Fehler aus?",
    "Quantifizieren Sie den Fehler im Angebot an Zweirad Kettenblatt."
   ],
   "frage": [
    "Wie unterscheidet ein Programm viele Fälle?",
    "Wie unterscheidet ein Programm mehr als zwei Fälle – nach Betrag und nach Kundengruppe?",
    "Wie werden Mehrfachverzweigungen strukturiert umgesetzt?"
   ],
   "weg": [
    "Wir benutzen else if für die Staffel und switch für die Gruppe.",
    "Wir programmieren die Staffel mit `else if` (Reihenfolge beachten!) und den Gruppenzuschlag mit `switch-case`."
   ],
   "ideen": [
    "mehrere if hintereinander",
    "von der größten Grenze aus prüfen",
    "für jede Gruppe einen Fall"
   ],
   "fehler": {
    "x": "Diese Staffel liefert bei 6000 Euro nur 2 %:",
    "code": "if (netto >= 500)\n{\n    prozent = 2;\n}\nelse if (netto >= 1000)\n{\n    prozent = 3;\n}\nelse if (netto >= 5000)\n{\n    prozent = 5;\n}",
    "q": "Warum? Wie muss die Reihenfolge sein?",
    "a": "Die erste wahre Bedingung gewinnt: 6000 ≥ 500 ist schon wahr, die weiteren Zweige werden übersprungen. Die größte Grenze muss zuerst geprüft werden: 5000, dann 1000, dann 500."
   },
   "kern": [
    "`else if`: die erste wahre Bedingung gewinnt. `switch`: ein Fall pro Wert, mit `break`.",
    "Bei `else if` wird nur der Zweig der ersten wahren Bedingung ausgeführt – die Reihenfolge entscheidet. `switch-case` unterscheidet feste Werte; `break` beendet den Fall, `default` fängt den Rest.",
    "Mehrfachverzweigungen: else-if-Ketten für Bereiche (Reihenfolge relevant), switch für diskrete Werte (break, default); Strings werden inhaltlich mit equals verglichen."
   ],
   "praes": "A6",
   "cdt": {
    "code": "if (netto >= 1000)\n{\n    return 3;\n}\nelse\n{\n    return 0;\n}",
    "q": "Was liefert der Code für 1000 und für 999.99?",
    "a": "Für 1000 die 3 (>= schließt die Grenze ein), für 999.99 die 0."
   }
  },
  "12.1-E12": {
   "tls": [
    "Frau Seidel arbeitet jetzt mit dem Rechner. Aber für jedes Angebot startet sie das Programm neu. Und einmal hat sie aus Versehen −50 eingetippt. Sie wünscht sich ein Menü. Es soll immer wiederkommen. Und falsche Beträge soll es nicht annehmen.",
    "Frau Seidel nutzt den Angebotsrechner inzwischen täglich. Doch für jedes Angebot muss sie das Programm neu starten – bei zwanzig Angeboten am Tag lästig. Außerdem hat sie neulich versehentlich −50 eingetippt, und das Programm hat ein unsinniges Angebot berechnet. Sie wünscht sich ein **Menü**, das immer wiederkommt, und eine Eingabe, die falsche Beträge gar nicht erst annimmt.",
    "Der Angebotsrechner muss bislang für jedes Angebot neu gestartet werden und akzeptiert ungültige Beträge. Gefordert sind ein wiederholbares Menü und eine Eingabevalidierung."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Seidel",
     "text": [
      "**Wunschliste:**\n– nicht jedes Mal neu starten\n– Menü: 1 = Angebot, 0 = Ende\n– bei −50 oder 0 bitte noch mal fragen\n– am Abend: wie viele Angebote, welche Summe?",
      "**Wunschliste für den Angebotsrechner:**\n– nicht für jedes Angebot neu starten müssen\n– Menü: 1 = Angebot berechnen, 0 = Ende\n– Beträge von 0 oder weniger sofort neu abfragen\n– am Ende des Tages: Anzahl der Angebote und Summe"
     ]
    }
   ],
   "erkunden": [
    "Welche Wünsche brauchen eine Wiederholung? Welcher Wunsch braucht eine Prüfung?",
    "Welche Wünsche erfordern, dass sich etwas wiederholt? Wie oft jeweils?",
    "Welche Wiederholungsstrukturen erfordern die Wünsche, und ist die Anzahl der Wiederholungen jeweils bekannt?"
   ],
   "frage": [
    "Wie wiederholt ein Programm etwas?",
    "Wie lässt man ein Programm etwas wiederholen, bis die Nutzerin aufhören will oder die Eingabe stimmt?",
    "Wie werden bedingte Wiederholungen implementiert?"
   ],
   "weg": [
    "Wir benutzen do-while für das Menü und while für die Prüfung.",
    "Wir bauen das Menü mit `do-while` (läuft mindestens einmal) und prüfen die Eingabe mit `while` (läuft nur bei Fehlern)."
   ],
   "ideen": [
    "so lange, bis 0 kommt",
    "noch mal fragen, solange falsch",
    "zählen und addieren"
   ],
   "fehler": {
    "x": "Dieses Programm hängt nach der Eingabe −50 fest:",
    "code": "double netto = sc.nextDouble();\nwhile (netto <= 0)\n{\n    System.out.println(\"Bitte über 0 eingeben:\");\n}",
    "q": "Warum? Wie lautet die Korrektur?",
    "a": "netto ändert sich in der Schleife nie – Endlosschleife. In den Rumpf gehört `netto = sc.nextDouble();`."
   },
   "kern": [
    "do-while läuft mindestens einmal, while vielleicht gar nicht.",
    "do-while ist fußgesteuert und läuft mindestens einmal (Menü). while ist kopfgesteuert und läuft nur, solange die Bedingung gilt (Eingabeprüfung). Im Rumpf muss sich die Bedingung ändern.",
    "Fußgesteuerte Schleifen garantieren eine Ausführung, kopfgesteuerte prüfen vorab; Terminierung erfordert eine Änderung der Bedingungsvariablen im Rumpf."
   ],
   "praes": "A6",
   "cdt": {
    "code": "switch (gruppe)\n{\n    case \"S\":\n        prozent = prozent + 1;\n        break;\n    case \"G\":\n        prozent = prozent + 2;\n        break;\n    default:\n        break;\n}",
    "q": "Was passiert bei gruppe = \"S\", wenn das erste break fehlt?",
    "a": "Die Ausführung läuft in den Fall G weiter: Es kommen 1 + 2 = 3 Prozentpunkte dazu statt 1."
   }
  },
  "12.1-E12b": {
   "tls": [
    "Die Bäckerei Sonnenschein ruft an. Sie will 1152 Euro in sechs Monaten zahlen. Frau Seidel rechnet die Raten mit dem Taschenrechner. Herr Wolff sagt: „Das soll der Rechner können. Und zwar für jede Zahl von Monaten.“",
    "Die Bäckerei Sonnenschein möchte ihr Angebot über 1152 Euro in sechs Monatsraten bezahlen. Frau Seidel rechnet die Raten mit dem Taschenrechner aus und schreibt sie einzeln auf. Herr Wolff winkt ab: „Das soll der Angebotsrechner können – für jede beliebige Zahl von Monaten.“ Diesmal steht vorher fest, wie oft sich etwas wiederholt.",
    "Für Ratenzahlungen soll der Angebotsrechner einen Ratenplan für eine vorgegebene Zahl von Monaten ausgeben. Die Anzahl der Wiederholungen ist vorab bekannt."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Seidel",
     "text": [
      "**Ratenplan Bäckerei Sonnenschein**\nEndbetrag: 1.152,00 €\nMonat 1: 192,00 €\nMonat 2: 192,00 €\nMonat 3: …\n(von Hand – dauert!)",
      "**Ratenplan Bäckerei Sonnenschein (von Hand)**\nEndbetrag: 1.152,00 €, 6 Monate\nMonat 1: 192,00 €\nMonat 2: 192,00 €\nMonat 3: …\nBei 12 oder 24 Monaten wird das mühsam."
     ]
    }
   ],
   "erkunden": [
    "Was ist in jeder Zeile gleich? Was ändert sich von Zeile zu Zeile?",
    "Was bleibt in jeder Zeile gleich, was zählt hoch? Wie oft wiederholt sich die Zeile?",
    "Identifizieren Sie Laufvariable, Startwert, Endwert und Schrittweite."
   ],
   "frage": [
    "Wie gibt das Programm genau sechs Raten aus?",
    "Wie wiederholt ein Programm etwas genau so oft, wie es vorher feststeht?",
    "Wie wird eine Wiederholung mit bekannter Iterationszahl umgesetzt?"
   ],
   "weg": [
    "Wir benutzen die Zählschleife for.",
    "Wir schreiben die Methode `zeigeRatenplan(int monate)` mit einer `for`-Schleife und bauen das Menü auf `switch` um."
   ],
   "ideen": [
    "von 1 bis 6 zählen",
    "die Rate einmal ausrechnen",
    "die Zahl der Monate mitgeben"
   ],
   "fehler": {
    "x": "Dieser Ratenplan zeigt nur fünf Monate:",
    "code": "for (int monat = 1; monat < 6; monat++)\n{\n    System.out.println(\"Monat \" + monat + \": \" + rate);\n}",
    "q": "Warum? Wie lautet die Korrektur?",
    "a": "Die Bedingung `monat < 6` ist bei 6 falsch – Monat 6 fehlt. Richtig: `monat <= 6` (bzw. `monat <= monate`)."
   },
   "kern": [
    "for zählt: Start, Bedingung, Schritt.",
    "Die Zählschleife for verbindet Start, Bedingung und Schritt in einem Kopf; sie passt, wenn die Zahl der Durchläufe vorher feststeht.",
    "Die for-Schleife kapselt Initialisierung, Abbruchbedingung und Inkrement; sie ist die Wahl bei vorab bekannter Iterationszahl."
   ],
   "praes": "A6",
   "cdt": {
    "code": "int wahl;\ndo\n{\n    wahl = sc.nextInt();\n}\nwhile (wahl != 0);",
    "q": "Wie oft läuft die Schleife mindestens? Wann endet sie?",
    "a": "Mindestens einmal (fußgesteuert). Sie endet, sobald 0 eingegeben wird."
   }
  },
  "12.1-A3": {
   "tls": [
    "Heute nimmt Herr Wolff den Angebotsrechner ab. Er testet genau an den Grenzen der Staffel. Er tippt absichtlich falsche Zahlen. Und er will einen Ratenplan sehen.",
    "Heute ist Abnahme: Herr Wolff testet den Angebotsrechner gezielt an den Grenzen der Staffel, gibt absichtlich ungültige Werte ein und lässt sich einen Ratenplan zeigen. Danach hat er Rückfragen – und einen Änderungswunsch.",
    "Abnahme des Angebotsrechners durch den Vertrieb: Grenzwerttests, Robustheit gegenüber Fehleingaben, Erläuterung der Kontrollstrukturen, Änderungswunsch."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Jan Wolff, Vertrieb",
     "an": "Sie",
     "betreff": "Abnahme Angebotsrechner",
     "text": [
      "Hallo,\n\nich teste heute:\n1. 499,99 € und 500 € (Gruppe N)\n2. 4.999,99 € (N) und 5.000 € (G)\n3. Betrag −50: muss neu gefragt werden\n4. Ratenplan: 1.200 € S in 6 Monaten\n\nJan Wolff",
      "Hallo,\n\nfür die Abnahme teste ich:\n1. die Grenze 500 € mit 499,99 € und 500 € (Gruppe N),\n2. die Grenze 5.000 € mit 4.999,99 € (N) und 5.000 € (G),\n3. die Eingabe −50 – sie muss erneut abgefragt werden,\n4. den Ratenplan für 1.200 € (S) in 6 Monaten.\n\nViele Grüße\nJan Wolff"
     ]
    }
   ],
   "erkunden": [
    "Welche Ergebnisse erwartet Herr Wolff bei seinen Tests? Rechnen Sie vorher.",
    "Welche Sollwerte ergeben sich für seine Testfälle?",
    "Bestimmen Sie die Sollwerte aller Testfälle."
   ],
   "frage": [
    "Rechnet der Angebotsrechner an allen Grenzen richtig?",
    "Erfüllt der Angebotsrechner alle Regeln – auch an den Grenzen und bei falschen Eingaben?",
    "Erfüllt das Produkt die Anforderungen, insbesondere an Grenzwerten und bei Fehleingaben?"
   ],
   "weg": [
    "Wir testen mit Grenzwerten und erklären den Code.",
    "Wir stellen Soll-Werte auf, testen das Programm, erklären die Kontrollstrukturen und setzen einen Änderungswunsch um."
   ],
   "ideen": [
    "jede Grenze testen",
    "absichtlich falsch eingeben"
   ],
   "fehler": {
    "x": "Ein Team testet die Staffel nur mit diesen Werten:",
    "code": "300 €, 800 €, 2000 €, 8000 €",
    "q": "Warum reichen diese Tests nicht?",
    "a": "Keiner der Werte liegt an einer Grenze. Ein Fehler wie > statt >= bei 1000 bliebe unentdeckt. Nötig sind Werte direkt an und knapp unter jeder Grenze."
   },
   "kern": [
    "Gut getestet heißt: an jeder Grenze testen.",
    "Ein Produkt mit Verzweigungen ist erst abgenommen, wenn es an allen Grenzen und bei ungültigen Eingaben richtig reagiert.",
    "Abnahmetests für regelbasierte Software umfassen systematische Grenzwert- und Robustheitstests."
   ],
   "praes": "A3",
   "cdt": {
    "code": "for (int monat = 1; monat <= monate; monat++)\n{\n    System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n}",
    "q": "Wie viele Zeilen erscheinen bei monate = 4?",
    "a": "Vier: Monat 1 bis Monat 4."
   }
  },
  "12.1-E13": {
   "tls": [
    "Frau Krüger zeigt auf ihre Liste: „Zweirad Kettenblatt steht dreimal da. Einmal mit Dortmund, einmal mit Bochum. Was stimmt denn jetzt?“ Heute bekommt jede Rechnung einen Verweis auf ihren Kunden. Die Kundendaten gibt es dann nur noch einmal.",
    "Frau Krüger zeigt auf ihre Liste: „Zweirad Kettenblatt steht hier zweimal – einmal mit Dortmund, einmal mit Bochum. Was stimmt denn nun?“ Der Kunde ist umgezogen, geändert wurde aber nur eine Zeile. Heute sorgen Sie dafür, dass die Kundendaten nur noch **einmal** existieren und jede Rechnung auf ihren Kunden **verweist**.",
    "Redundante Kundendaten in der Offene-Posten-Liste haben zu Inkonsistenzen geführt. Heute wird die Beziehung Rechnung → Kunde als Assoziation modelliert und implementiert."
   ],
   "erkunden": [
    "Suchen Sie in der Liste: Welche Angaben stehen mehrmals da? Wo widersprechen sie sich?",
    "Welche Kundendaten stehen in der Liste mehrfach, und wo widersprechen sie sich?",
    "Identifizieren Sie Redundanzen und Inkonsistenzen in der Liste."
   ],
   "frage": [
    "Wie kennt eine Rechnung ihren Kunden?",
    "Wie kann eine Rechnung ihren Kunden kennen, ohne seine Daten zu kopieren?",
    "Wie wird eine Beziehung zwischen Objekten modelliert und implementiert?"
   ],
   "weg": [
    "Wir legen eine Klasse Kunde an und geben jeder Rechnung ein Attribut vom Typ Kunde.",
    "Wir zeichnen die Assoziation im Klassendiagramm, legen die Klasse Kunde an und geben der Rechnung ein Attribut `private Kunde kunde;`."
   ],
   "ideen": [
    "den Kunden nur einmal speichern",
    "in der Rechnung nur auf den Kunden zeigen",
    "eine Kundennummer statt der Daten"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Rechnung erzeugt:",
    "code": "Rechnung r = new Rechnung(1031, 238.0, \"Bäckerei Sonnenschein\");",
    "q": "BlueJ meldet „incompatible types: String cannot be converted to Kunde“. Warum?",
    "a": "Der Konstruktor erwartet ein Kunde-Objekt, keinen Text. Erst den Kunden erzeugen: `Kunde k1 = new Kunde(501, \"Bäckerei Sonnenschein\", \"Köln\");`, dann `new Rechnung(1031, 238.0, k1)`."
   },
   "kern": [
    "Eine Rechnung kennt ihren Kunden über ein Attribut vom Typ Kunde.",
    "Eine Assoziation ist eine Beziehung zwischen Klassen: im Code ein Attribut vom Typ der anderen Klasse, im Diagramm eine Linie mit Multiplizitäten.",
    "Assoziationen werden als Referenzattribute umgesetzt; sie vermeiden Redundanz, weil mehrere Objekte dieselbe Instanz referenzieren."
   ],
   "praes": "A6",
   "cdt": {
    "code": "for (int monat = 1; monat <= monate; monat++)\n{\n    System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n}",
    "q": "Wie oft läuft die Schleife bei monate = 3? Welche Werte nimmt monat an?",
    "a": "Dreimal; monat ist 1, 2, 3 (danach 4, dann endet die Schleife)."
   }
  },
  "12.1-E21": {
   "tls": [
    "Frau Krüger fragt: „Wie viel schuldet uns Zweirad Kettenblatt insgesamt?“ Der Kunde hat vier offene Rechnungen. Für jeden Betrag eine eigene Variable? Bei 100 Rechnungen wären das 100 Variablen. Heute lernen Sie das **Array** kennen: viele Werte in einer Variablen.",
    "Frau Krüger möchte wissen, wie viel Zweirad Kettenblatt insgesamt schuldet, welcher Betrag der höchste ist und wie viele Rechnungen über 500 Euro liegen. Der Kunde hat vier offene Rechnungen – mit Ihrem bisherigen Wissen bräuchten Sie vier Variablen, bei 100 Rechnungen hundert. Heute lernen Sie das **Array** kennen.",
    "Für die Auswertung der vier offenen Beträge eines Kunden (Summe, Maximum, Anzahl über 500 €) ist eine Datenstruktur für mehrere gleichartige Werte erforderlich."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Offene Rechnungen von Zweirad Kettenblatt",
     "head": [
      "**Nr.**",
      "**Betrag**"
     ],
     "rows": [
      [
       "1032",
       "462,32 €"
      ],
      [
       "1034",
       "308,21 €"
      ],
      [
       "1038",
       "129,50 €"
      ],
      [
       "1041",
       "899,00 €"
      ]
     ]
    }
   ],
   "erkunden": [
    "Wie viele Werte sind es? Haben alle denselben Datentyp?",
    "Wie viele Beträge sind es, und welchen Datentyp haben sie? Was ist für Frau Krügers Fragen zu tun?",
    "Bestimmen Sie Anzahl, Datentyp und die benötigten Auswertungen."
   ],
   "frage": [
    "Wie speichert man viele Beträge auf einmal?",
    "Wie speichert man viele gleichartige Werte in einer Variablen und rechnet mit allen?",
    "Wie werden gleichartige Daten in Arrays gespeichert und ausgewertet?"
   ],
   "weg": [
    "Wir legen ein Array an und durchlaufen es mit for.",
    "Wir legen ein Array `double[]` an, greifen über den Index zu und berechnen mit `for` und `length` Summe, Maximum und Anzahl."
   ],
   "ideen": [
    "eine Liste mit Nummern",
    "alle Beträge in einen Topf",
    "eine Schleife über alle"
   ],
   "fehler": {
    "x": "Diese Schleife bricht mit einem Fehler ab:",
    "code": "double[] offen = {462.32, 308.21, 129.5, 899.0};\nfor (int i = 0; i <= offen.length; i++)\n{\n    System.out.println(offen[i]);\n}",
    "q": "Welche Meldung erscheint, und warum?",
    "a": "ArrayIndexOutOfBoundsException: Bei `i <= length` greift die Schleife zuletzt auf offen[4] zu. Den letzten Index 4 gibt es nicht. Richtig: `i < offen.length`."
   },
   "kern": [
    "Ein Array speichert viele Werte. Der Index beginnt bei 0.",
    "Ein Array speichert mehrere Werte desselben Typs; Zugriff über den Index ab 0, Durchlauf mit for von 0 bis length − 1.",
    "Arrays sind indizierte Datenstrukturen fester Länge; Standardalgorithmen sind Akkumulation, Maximumsuche und Zählen."
   ],
   "praes": "A6",
   "cdt": {
    "code": "System.out.println(r.getKunde().getFirma());",
    "q": "Was passiert hier Schritt für Schritt?",
    "a": "r.getKunde() liefert das Kunde-Objekt der Rechnung, an dem getFirma() aufgerufen wird. Ausgegeben wird der Firmenname."
   }
  },
  "12.1-E15": {
   "tls": [
    "Jeden Tag schreibt wheresoft neue Rechnungen. Ein Array hat aber eine feste Länge. Frau Krüger sagt: „Ich weiß doch nicht, wie viele Rechnungen es im Dezember werden!“ Heute bekommt das Rechnungsbuch eine Liste, die mitwächst.",
    "Jeden Tag kommen neue Rechnungen hinzu – ein Array mit fester Länge ist da schnell voll. „Ich weiß doch heute nicht, wie viele Rechnungen wir im Dezember schreiben“, sagt Frau Krüger. Heute bekommt das Rechnungsbuch eine **Liste, die mitwächst**, und kann die offene Summe ausrechnen.",
    "Die Anzahl der Rechnungen ist dynamisch. Benötigt wird eine wachsende Sammlung von Rechnung-Objekten mit Auswertung der offenen Posten."
   ],
   "erkunden": [
    "Was muss das Rechnungsbuch alles können? Welche Rechnungen zählen zur offenen Summe?",
    "Welche Funktionen braucht das Rechnungsbuch heute? Welche Rechnungen gehören zur offenen Summe?",
    "Leiten Sie die heutigen Anforderungen aus Frau Krügers Mail ab."
   ],
   "frage": [
    "Wie speichert man beliebig viele Rechnungen?",
    "Wie speichert ein Programm beliebig viele Rechnungen und rechnet mit allen?",
    "Wie werden Objekte in einer dynamischen Sammlung verwaltet und ausgewertet?"
   ],
   "weg": [
    "Wir benutzen eine ArrayList und for-each.",
    "Wir legen die Klasse Rechnungsbuch mit einer `ArrayList<Rechnung>` an und durchlaufen sie mit for-each."
   ],
   "ideen": [
    "eine Liste ohne feste Länge",
    "jede neue Rechnung hinten anhängen",
    "nur offene addieren"
   ],
   "fehler": {
    "x": "Beim ersten `hinzufuegen` stürzt das Programm ab (NullPointerException):",
    "code": "private ArrayList<Rechnung> rechnungen;\n\npublic Rechnungsbuch()\n{\n}",
    "q": "Was fehlt?",
    "a": "Die Liste wird nie erzeugt; `rechnungen` ist null. Im Konstruktor fehlt `rechnungen = new ArrayList<Rechnung>();`."
   },
   "kern": [
    "Eine `ArrayList` wächst mit. Die `for-each`-Schleife geht jede Rechnung durch.",
    "Eine ArrayList speichert beliebig viele Objekte (add, size, get); for-each durchläuft alle Einträge ohne Index.",
    "Dynamische Sammlungen (ArrayList<T>) und die erweiterte for-Schleife ermöglichen die Verwaltung und Auswertung variabel vieler Objekte."
   ],
   "praes": "A6",
   "cdt": {
    "code": "double summe = 0;\nfor (int i = 0; i < offen.length; i++)\n{\n    summe = summe + offen[i];\n}",
    "q": "Warum beginnt summe bei 0, und warum steht < statt <=?",
    "a": "0 ist der neutrale Startwert für eine Summe. Mit <= würde auf offen[length] zugegriffen, den es nicht gibt."
   }
  },
  "12.1-E16": {
   "tls": [
    "Auf dem Kontoauszug steht: „RE 1032 Zweirad Kettenblatt, 462,32 Euro“. Frau Krüger will die Zahlung eintragen. Das Rechnungsbuch muss die Rechnung also finden. Und es soll eine Mahnliste machen, damit nie wieder ein Kunde aus Versehen gemahnt wird.",
    "Auf dem Kontoauszug steht „RE 1032 Zweirad Kettenblatt, 462,32 Euro“. Frau Krüger will die Zahlung eintragen – dafür muss das Rechnungsbuch die Rechnung über ihre Nummer **finden** und als bezahlt **markieren**. Danach möchte sie eine Mahnliste je Kunde, damit nie wieder jemand gemahnt wird, der schon bezahlt hat.",
    "Zahlungseingänge sollen über die Rechnungsnummer erfasst und kundenbezogene Mahnlisten erzeugt werden; erforderlich sind Suche, Aktualisierung und gefilterte Ausgabe."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Kontoauszug (Auszug) vom 07.12.2026",
     "head": [
      "**Datum**",
      "**Verwendungszweck**",
      "**Betrag**"
     ],
     "rows": [
      [
       "07.12.",
       "RE 1032 Zweirad Kettenblatt",
       "+462,32 €"
      ],
      [
       "07.12.",
       "RE 1099 Kiosk Ecke",
       "+59,90 €"
      ]
     ]
    }
   ],
   "erkunden": [
    "Welche Rechnung gehört zur ersten Zahlung? Was ist mit der zweiten?",
    "Welche Rechnung gehört zu welcher Zahlung? Was fällt bei RE 1099 auf?",
    "Ordnen Sie die Zahlungen zu und bewerten Sie den Fall RE 1099."
   ],
   "frage": [
    "Wie findet das Programm eine Rechnung?",
    "Wie findet das Programm eine Rechnung über ihre Nummer – und was passiert, wenn es sie nicht gibt?",
    "Wie werden Suche, Aktualisierung und Fehlerfall in einer Objektsammlung umgesetzt?"
   ],
   "weg": [
    "Wir schreiben eine Suche und prüfen auf null.",
    "Wir schreiben `suche(int nummer)` mit for-each, `bezahlen(int nummer)` mit null-Prüfung und eine gefilterte Mahnliste."
   ],
   "ideen": [
    "jede Rechnung ansehen, bis die Nummer passt",
    "melden, wenn es die Nummer nicht gibt",
    "nur offene eines Kunden zeigen"
   ],
   "fehler": {
    "x": "Diese Suche findet nur die erste Rechnung:",
    "code": "for (Rechnung r : rechnungen)\n{\n    if (r.getNummer() == nummer)\n    {\n        return r;\n    }\n    return null;\n}",
    "q": "Warum?",
    "a": "`return null;` steht in der Schleife: Passt die erste Rechnung nicht, endet die Methode sofort. Es gehört hinter die Schleife."
   },
   "kern": [
    "Suchen: jede Rechnung prüfen. Nichts gefunden: null.",
    "Lineare Suche prüft jedes Element; bei Treffer wird es zurückgegeben, sonst null. Vor der Benutzung prüft man auf null.",
    "Lineare Suche mit vorzeitigem Abbruch; null als Kennzeichen erfolgloser Suche erfordert eine Prüfung vor der Dereferenzierung."
   ],
   "praes": "A6",
   "cdt": {
    "code": "for (Rechnung r : rechnungen)\n{\n    if (!r.isBezahlt())\n    {\n        summe = summe + r.getBetrag();\n    }\n}",
    "q": "Was bedeutet das Ausrufezeichen?",
    "a": "Es verneint: Die Bedingung ist wahr, wenn die Rechnung nicht bezahlt ist."
   }
  },
  "12.1-A4": {
   "tls": [
    "Heute prüft Frau Krüger das Rechnungsbuch. Sie trägt Zahlungen ein, vertippt sich absichtlich und will eine Mahnliste sehen.",
    "Heute ist Abnahme: Frau Krüger trägt Zahlungen ein, vertippt sich absichtlich bei einer Nummer, lässt sich die offene Summe und eine Mahnliste zeigen – und hat danach einen Änderungswunsch.",
    "Abnahme des Rechnungsbuchs durch die Buchhaltung: Funktions- und Fehlerfalltests, Erläuterung, Änderungswunsch."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Petra Krüger, Buchhaltung",
     "an": "Sie",
     "betreff": "Abnahme Rechnungsbuch",
     "text": [
      "Hallo,\n\nich teste:\n1. Offene Summe der Rechnungen 1031, 1032, 1034: 1.008,53 €\n2. Zahlung 1032 eintragen: danach 546,21 €\n3. Zahlung 1099: muss gemeldet werden\n4. Mahnliste Zweirad Kettenblatt\n\nPetra Krüger",
      "Hallo,\n\nfür die Abnahme teste ich:\n1. die offene Summe der Rechnungen 1031, 1032 und 1034 (erwartet: 1.008,53 €),\n2. das Eintragen der Zahlung zu 1032 (danach erwartet: 546,21 €),\n3. eine Zahlung zur nicht existierenden Rechnung 1099 (muss gemeldet werden),\n4. die Mahnliste für Zweirad Kettenblatt.\n\nViele Grüße\nPetra Krüger"
     ]
    }
   ],
   "erkunden": [
    "Was erwartet Frau Krüger bei jedem Test? Rechnen Sie vorher.",
    "Welche Ergebnisse erwartet Frau Krüger? Prüfen Sie ihre Zahlen nach.",
    "Verifizieren Sie die erwarteten Ergebnisse."
   ],
   "frage": [
    "Kann das Rechnungsbuch alles, was vereinbart war?",
    "Erfüllt das Rechnungsbuch alle vereinbarten Anforderungen – auch bei Tippfehlern?",
    "Erfüllt das Produkt die Anforderungen einschließlich der Fehlerfälle?"
   ],
   "weg": [
    "Wir testen, rechnen nach und erklären den Code.",
    "Wir testen mit Frau Krügers Fällen, rechnen nach, erklären den Code und setzen einen Änderungswunsch um."
   ],
   "ideen": [
    "jeden Testfall ausprobieren",
    "die Summen nachrechnen"
   ],
   "fehler": {
    "x": "Ein Azubi erklärt: „In der Rechnung ist der Kunde gespeichert.“",
    "code": "private Kunde kunde;",
    "q": "Was ist an der Erklärung ungenau?",
    "a": "Gespeichert ist ein Verweis auf das Kunde-Objekt, keine Kopie. Mehrere Rechnungen verweisen auf denselben Kunden – deshalb wirkt eine Änderung überall."
   },
   "kern": [
    "Das Rechnungsbuch verwaltet Rechnungen mit ihren Kunden.",
    "Das Rechnungsbuch verbindet Rechnungen über Assoziationen mit ihren Kunden und verwaltet sie in einer ArrayList mit Summe, Suche und Filter.",
    "Assoziationen und dynamische Sammlungen bilden die Grundlage des Rechnungsbuchs mit Aggregations-, Such- und Filterfunktionen."
   ],
   "praes": "A2",
   "cdt": {
    "code": "Rechnung r = suche(nummer);\nif (r != null)\n{\n    r.bezahlen();\n}",
    "q": "Warum ist die if-Abfrage nötig?",
    "a": "suche liefert null, wenn es die Nummer nicht gibt. Ohne Prüfung käme es bei r.bezahlen() zu einer NullPointerException."
   }
  },
  "12.1-E14": {
   "tls": [
    "Frau Neumann ist neu im Entwicklungsteam. Sie soll das Rechnungsbuch weiterentwickeln. „Was passiert eigentlich bei bezahlen(1032)?“, fragt sie. Sie zeichnen es ihr auf.",
    "Frau Neumann ist neu im Entwicklungsteam und soll das Rechnungsbuch weiterentwickeln. „Was passiert eigentlich alles bei rb.bezahlen(1032)?“, fragt sie. Statt ihr den ganzen Code zu erklären, zeichnen Sie den Ablauf als **Sequenzdiagramm**.",
    "Zur Einarbeitung einer neuen Entwicklerin soll die Interaktion der Objekte bei rb.bezahlen(1032) als UML-Sequenzdiagramm dokumentiert werden."
   ],
   "erkunden": [
    "Welche Objekte machen bei bezahlen(1032) mit?",
    "Welche Objekte sind beteiligt, und welche Methoden rufen sie nacheinander auf?",
    "Ermitteln Sie die beteiligten Objekte und die Aufruffolge."
   ],
   "frage": [
    "Wie zeigt man, wer wann wen aufruft?",
    "Wie stellt man den Ablauf zwischen Objekten übersichtlich dar?",
    "Wie werden Interaktionen zwischen Objekten modelliert?"
   ],
   "weg": [
    "Wir lesen und zeichnen Sequenzdiagramme.",
    "Wir lesen das Sequenzdiagramm zu bezahlen(1032), zeichnen eines zu summeOffen() und übersetzen ein Diagramm in Code."
   ],
   "ideen": [
    "Pfeile zwischen Objekten",
    "oben die Objekte, nach unten die Zeit"
   ],
   "fehler": {
    "x": "So hat jemand das Diagramm begonnen:",
    "code": "Kasten oben: „Rechnungsbuch“ (nicht unterstrichen, ohne Objektnamen)",
    "q": "Was ist falsch?",
    "a": "Im Sequenzdiagramm stehen Objekte, keine Klassen: „rb : Rechnungsbuch“, unterstrichen."
   },
   "kern": [
    "Ein Sequenzdiagramm zeigt den Ablauf zwischen Objekten.",
    "Ein Sequenzdiagramm zeigt Objekte mit Lebenslinien und ihre Methodenaufrufe und Rückgaben in zeitlicher Reihenfolge.",
    "Sequenzdiagramme modellieren das dynamische Verhalten als zeitlich geordnete Nachrichten zwischen Objekten."
   ],
   "praes": "A2",
   "cdt": {
    "code": "public void bezahlen(int nummer)\n{\n    Rechnung r = suche(nummer);\n    if (r != null)\n    {\n        r.bezahlen();\n    }\n}",
    "q": "Welche Methoden werden nacheinander aufgerufen?",
    "a": "Erst suche(nummer) beim Rechnungsbuch selbst (dabei getNummer() bei den Rechnungen), dann bezahlen() bei der gefundenen Rechnung."
   }
  },
  "12.1-E17": {
   "tls": [
    "Frau Seidel will, dass bei jedem Kunden zuerst die Kundennummer steht. Ein Kollege ändert Firmenkunde. Privatkunde vergisst er. Jetzt sehen die Anzeigen verschieden aus. Heute fassen Sie das Gemeinsame zusammen.",
    "Frau Seidel möchte, dass in der Anzeige zuerst die Kundennummer steht. Ein Kollege ändert die Klasse Firmenkunde – und vergisst Privatkunde. Seitdem sehen die Anzeigen unterschiedlich aus. Heute fassen Sie das Gemeinsame in einer **Oberklasse** zusammen.",
    "Eine Formatänderung wurde nur in einer von zwei redundanten Klassen umgesetzt. Heute wird der gemeinsame Teil generalisiert."
   ],
   "erkunden": [
    "Markieren Sie im Material: Was ist in beiden Klassen gleich?",
    "Welche Zeilen sind in beiden Klassen gleich, welche verschieden?",
    "Identifizieren Sie gemeinsame und spezifische Merkmale beider Klassen."
   ],
   "frage": [
    "Wie schreibt man Gleiches nur einmal?",
    "Wie kann man Code, den zwei Klassen gemeinsam haben, nur einmal schreiben?",
    "Wie wird gemeinsamer Code in einer Oberklasse generalisiert?"
   ],
   "weg": [
    "Wir bauen eine Oberklasse und erben mit extends.",
    "Wir schreiben die Oberklasse Kunde und lassen Firmenkunde und Privatkunde mit `extends` von ihr erben."
   ],
   "ideen": [
    "eine gemeinsame Vorlage",
    "das Gleiche in eine eigene Klasse",
    "nur das Besondere extra"
   ],
   "fehler": {
    "x": "Dieser Konstruktor lässt sich nicht übersetzen:",
    "code": "public Firmenkunde(int kundennr, String name, String ort, String ustId)\n{\n    this.ustId = ustId;\n    super(kundennr, name, ort);\n}",
    "q": "Warum?",
    "a": "`super(…)` muss die erste Anweisung im Konstruktor sein. Erst wird der Kunde-Teil aufgebaut, dann der Firmenkunden-Teil."
   },
   "kern": [
    "Gemeinsames in die Oberklasse, Besonderes in die Unterklasse.",
    "Gemeinsame Attribute und Methoden stehen in der Oberklasse; Unterklassen erben sie mit `extends` und ergänzen ihr Besonderes. `super(…)` ruft zuerst den Oberklassenkonstruktor auf.",
    "Generalisierung bündelt Gemeinsamkeiten in der Oberklasse; Unterklassen erben und spezialisieren („ist-ein“-Beziehung)."
   ],
   "praes": "A6",
   "cdt": {
    "code": "private Kunde kunde;",
    "q": "Ist das Vererbung oder Assoziation?",
    "a": "Assoziation: Die Klasse hat ein Attribut vom Typ Kunde (hat-ein), sie erbt nicht von Kunde."
   }
  },
  "12.1-E18": {
   "tls": [
    "Jetzt kommen die Rabatte. Firmen bekommen 3 %. Privatleute bekommen bei der ersten Bestellung 5 %. Frau Seidel will alle Kunden in einer Liste haben und für jeden den Preis sehen.",
    "Jetzt geht es um die Rabatte: Firmenkunden erhalten 3 %, Privatkunden bei ihrer ersten Bestellung 5 %. Frau Seidel möchte alle Kunden in **einer** Liste führen und für jeden mit derselben Methode den Preis einer Schulung abfragen – egal, welche Kundenart es ist.",
    "Kundenartspezifische Rabattregeln sollen über eine einheitliche Schnittstelle abgefragt werden, sodass eine gemischte Kundenliste einheitlich verarbeitet werden kann."
   ],
   "erkunden": [
    "Wie viel zahlt jeder Kunde für die Schulung für 680 Euro?",
    "Welche Preise ergeben sich für die Schulung über 680 € bei den drei Testkunden?",
    "Ermitteln Sie die Sollpreise für die drei Testkunden."
   ],
   "frage": [
    "Wie bekommt jede Kundenart ihren eigenen Rabatt?",
    "Wie berechnet jede Kundenart ihren Rabatt selbst – über dieselbe Methode?",
    "Wie wird kundenartspezifisches Verhalten über eine gemeinsame Schnittstelle umgesetzt?"
   ],
   "weg": [
    "Wir überschreiben die Methode in jeder Unterklasse.",
    "Wir überschreiben `berechneRabattProzent()` in jeder Unterklasse und machen Kunde abstrakt."
   ],
   "ideen": [
    "dieselbe Methode, verschiedene Regeln",
    "jede Klasse rechnet selbst"
   ],
   "fehler": {
    "x": "BlueJ meldet: „Firmenkunde is not abstract and does not override abstract method berechneRabattProzent()“:",
    "code": "public class Firmenkunde extends Kunde\n{\n    public double berechneRabatt()\n    {\n        return 3;\n    }\n}",
    "q": "Was ist falsch?",
    "a": "Der Methodenname stimmt nicht mit der abstrakten Methode überein (berechneRabatt statt berechneRabattProzent). Die abstrakte Methode ist also nicht überschrieben."
   },
   "kern": [
    "Jede Unterklasse schreibt ihre eigene Rabattregel.",
    "Unterklassen überschreiben geerbte Methoden mit gleichem Kopf. Eine abstrakte Methode zwingt jede Unterklasse dazu. Beim Aufruf entscheidet das Objekt, welche Version läuft (Polymorphie).",
    "Überschreiben und abstrakte Methoden ermöglichen Polymorphie: Die Implementierung wird zur Laufzeit anhand der Objektklasse gewählt."
   ],
   "praes": "A6",
   "cdt": {
    "code": "public class Firmenkunde extends Kunde\n{\n    public Firmenkunde(int kundennr, String name, String ort, String ustId)\n    {\n        super(kundennr, name, ort);\n        this.ustId = ustId;\n    }\n}",
    "q": "Was macht super(…)?",
    "a": "Es ruft den Konstruktor der Oberklasse Kunde auf, der kundennr, name und ort setzt."
   }
  },
  "12.1-E19": {
   "tls": [
    "Sie probieren das alte Programm aus. Sie tippen „drei“. Das Programm stürzt ab. Im Terminal steht eine rote Meldung. Heute sorgen Sie dafür, dass das nicht mehr passiert.",
    "Sie testen das alte Buchungsprogramm und tippen „drei“ ein – das Programm bricht mit einer roten Meldung ab. Heute sorgen Sie dafür, dass das Programm den Fehler **abfängt**, einen Hinweis gibt und einfach noch einmal fragt.",
    "Das Buchungsprogramm bricht bei ungültiger Eingabe mit einer NumberFormatException ab. Heute wird eine Ausnahmebehandlung mit Wiederholung implementiert."
   ],
   "erkunden": [
    "Lesen Sie die rote Meldung. Welches Wort darin kennen Sie?",
    "Lesen Sie die Fehlermeldung genau: Welche Ausnahme ist aufgetreten, und bei welcher Eingabe?",
    "Analysieren Sie die Fehlermeldung (Ausnahmeklasse, Ursache)."
   ],
   "frage": [
    "Wie verhindert man den Absturz?",
    "Wie kann ein Programm einen Fehler abfangen, statt abzustürzen?",
    "Wie werden Ausnahmen behandelt?"
   ],
   "weg": [
    "Wir benutzen try und catch.",
    "Wir fangen die Ausnahme mit `try` und `catch` ab und wiederholen die Frage mit einer do-while-Schleife."
   ],
   "ideen": [
    "den Fehler abfangen",
    "noch mal fragen",
    "vorher prüfen, ob es eine Zahl ist"
   ],
   "fehler": {
    "x": "Dieses Programm fragt nach einem Fehler endlos weiter:",
    "code": "boolean ok = false;\ndo\n{\n    try\n    {\n        teilnehmer = Integer.parseInt(sc.nextLine());\n    }\n    catch (NumberFormatException e)\n    {\n        System.out.println(\"Bitte eine Zahl.\");\n    }\n}\nwhile (!ok);",
    "q": "Warum?",
    "a": "ok wird nie auf true gesetzt – auch nicht bei gültiger Eingabe. Nach `Integer.parseInt(…)` gehört `ok = true;` in den try-Block."
   },
   "kern": [
    "try/catch fängt Fehler ab. Das Programm läuft weiter.",
    "Ausnahmen fängt man mit try/catch ab; zusammen mit einer Schleife wird die Eingabe wiederholt, bis sie gültig ist.",
    "Ausnahmebehandlung trennt Normal- und Fehlerfall; kombiniert mit einer Wiederholungsschleife entstehen robuste Eingaberoutinen."
   ],
   "praes": "A6",
   "cdt": {
    "code": "Scanner sc = new Scanner(System.in);\nint anzahl = sc.nextInt();",
    "q": "Was passiert bei der Eingabe „zwei“?",
    "a": "Eine InputMismatchException – das Programm bricht ab."
   }
  },
  "12.1-E20": {
   "tls": [
    "Das Programm stürzt nicht mehr ab. Aber Frau Demirs Team findet das Terminal komisch. „Kann das nicht aussehen wie ein normales Programm? Mit Fenstern?“ Heute bauen Sie Fenster.",
    "Das Programm stürzt nicht mehr ab – doch Frau Demirs Team findet das Terminal umständlich. „Kann das nicht wie ein normales Programm aussehen – mit Fenstern und einer Liste, aus der man den Kurs auswählt?“ Heute bauen Sie eine Fensterversion.",
    "Die Bedienung soll über grafische Dialoge erfolgen, die Kursauswahl über eine Liste."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Demir",
     "text": [
      "**Unsere Schulungen:**\n– Excel Grundlagen: 340 €\n– Kassensystem Start: 680 €\n– Datenschutz kompakt: 190 €\n(Preis pro Person)",
      "**Schulungsangebot (Preis pro Person):**\n– Excel Grundlagen: 340 €\n– Kassensystem Start: 680 €\n– Datenschutz kompakt: 190 €"
     ]
    }
   ],
   "erkunden": [
    "Was soll man im Fenster auswählen, was soll man eintippen?",
    "Welche Angaben eignen sich für eine Auswahlliste, welche müssen getippt werden?",
    "Bestimmen Sie geeignete Dialogtypen für die Eingaben."
   ],
   "frage": [
    "Wie bekommt das Programm Fenster?",
    "Wie bedient man ein Programm über Fenster statt über das Terminal?",
    "Wie werden einfache grafische Dialoge umgesetzt?"
   ],
   "weg": [
    "Wir benutzen JOptionPane.",
    "Wir nutzen die Klasse `JOptionPane` für Eingabe-, Auswahl- und Meldungsfenster."
   ],
   "ideen": [
    "ein Fenster mit Eingabefeld",
    "eine Liste zum Anklicken",
    "eine Meldung am Ende"
   ],
   "fehler": {
    "x": "BlueJ meldet „incompatible types: String cannot be converted to int“:",
    "code": "int teilnehmer = JOptionPane.showInputDialog(\"Wie viele?\");",
    "q": "Warum?",
    "a": "showInputDialog liefert immer Text. Richtig: `String eingabe = JOptionPane.showInputDialog(\"Wie viele?\"); int teilnehmer = Integer.parseInt(eingabe);` – mit try/catch."
   },
   "kern": [
    "JOptionPane zeigt Fenster. Eingaben kommen als Text.",
    "JOptionPane bietet Eingabe-, Auswahl- und Meldungsfenster. Eingaben kommen als Text (oder null) zurück und müssen umgewandelt und geprüft werden.",
    "Dialoge liefern String-Werte bzw. null; Konvertierung und Ausnahmebehandlung bleiben erforderlich."
   ],
   "praes": "A3",
   "cdt": {
    "code": "try\n{\n    teilnehmer = Integer.parseInt(eingabe);\n    ok = true;\n}\ncatch (NumberFormatException e)\n{\n    System.out.println(\"Bitte eine ganze Zahl.\");\n}",
    "q": "Was passiert bei „3“, was bei „drei“?",
    "a": "Bei „3“: teilnehmer = 3, ok = true. Bei „drei“: Ausnahme, Hinweis wird ausgegeben, ok bleibt false."
   }
  },
  "12.2-E01": {
   "tls": [
    "Herr Okafor zeigt Ihnen die Liste der Buchhaltung. „Schauen Sie mal auf die Bäckerei Sonnenschein“, sagt er. Einmal steht Köln da, einmal Bonn. Heute finden Sie heraus, warum so etwas passiert. Und Sie zerlegen die Liste in kleinere Tabellen.",
    "Herr Okafor legt Ihnen einen Ausdruck der Rechnungsliste hin: „Schauen Sie sich die Bäckerei Sonnenschein an.“ In zwei Zeilen steht Köln, in der dritten Bonn. Welche Angabe stimmt? Heute untersuchen Sie, woher solche Widersprüche kommen, und zerlegen die Liste so in mehrere Tabellen, dass jede Angabe nur noch einmal vorkommt.",
    "Die Rechnungsliste enthält widersprüchliche Ortsangaben für denselben Kunden. Heute werden Redundanz, Inkonsistenz und Anomalien analysiert und die Liste in Tabellen mit Schlüsseln zerlegt."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Rechnungsliste (Ausschnitt): die Zeilen der Bäckerei Sonnenschein",
     "head": [
      "**rechnungsnr**",
      "**firma**",
      "**ort**",
      "**artikel**"
     ],
     "rows": [
      [
       "1001",
       "Bäckerei Sonnenschein",
       "Köln",
       "Kassensystem Start"
      ],
      [
       "1001",
       "Bäckerei Sonnenschein",
       "Köln",
       "Schulung (1 Tag)"
      ],
      [
       "1003",
       "Bäckerei Sonnenschein",
       "Bonn",
       "Wartungsvertrag (1 Monat)"
      ]
     ]
    }
   ],
   "erkunden": [
    "Wie oft steht die Bäckerei in der Liste? Wie oft müsste man den Ort beim Umzug ändern?",
    "Wie oft stehen Firma und Ort der Bäckerei in der Liste? An wie vielen Stellen müsste man einen Umzug nachtragen?",
    "Bestimmen Sie den Umfang der Redundanz und den Änderungsaufwand bei einem Umzug."
   ],
   "frage": [
    "Warum widersprechen sich die Daten?",
    "Warum entstehen in der Liste Widersprüche, und wie verhindert man sie?",
    "Wie entstehen Inkonsistenzen, und wie werden sie durch Tabellenzerlegung vermieden?"
   ],
   "weg": [
    "Wir suchen doppelte Daten und teilen die Liste in Tabellen.",
    "Wir finden Redundanz und ihre Folgen (Anomalien) und zerlegen die Liste in Tabellen, die über Schlüssel verbunden sind."
   ],
   "kern": [
    "Doppelte Daten führen zu Widersprüchen. Darum teilt man die Liste in Tabellen.",
    "Redundanz (doppelte Daten) führt bei Änderungen zu Inkonsistenz. Zerlegt man die Liste in Tabellen mit Primär- und Fremdschlüsseln, steht jede Angabe nur einmal.",
    "Redundanz verursacht Anomalien und Inkonsistenzen; die Zerlegung in über Schlüssel verknüpfte Relationen beseitigt sie."
   ]
  },
  "12.2-E02": {
   "tls": [
    "Die Liste ist zerlegt. Herr Okafor sagt: „Bevor wir Tabellen bauen, zeichnen wir einen Plan.“ Der Plan heißt ER-Diagramm. Heute zeichnen Sie Kunde und Rechnung und wie sie zusammenhängen.",
    "Die Liste ist zerlegt – aber wie hängen die Teile zusammen? „Bevor wir eine einzige Tabelle anlegen, zeichnen wir einen Plan“, sagt Herr Okafor. In der Datenbankentwicklung heißt dieser Plan **ER-Diagramm**. Heute modellieren Sie Kunde und Rechnung und bestimmen, wie viele Rechnungen ein Kunde haben kann.",
    "Vor der Implementierung wird das konzeptionelle Datenmodell als Entity-Relationship-Diagramm erstellt. Heute werden die Entitätstypen Kunde und Rechnung mit ihrer 1:n-Beziehung modelliert."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Herrn Okafor",
     "text": [
      "**Was wir wissen:**\n– Ein Kunde hat Kundennummer, Firma, PLZ und Ort.\n– Eine Rechnung hat Rechnungsnummer, Datum und Status.\n– Ein Kunde kann viele Rechnungen bekommen.\n– Jede Rechnung geht an genau einen Kunden.",
      "**Fachliche Regeln:**\n– Ein Kunde wird beschrieben durch Kundennummer, Firma, PLZ und Ort.\n– Eine Rechnung hat Rechnungsnummer, Datum und Status.\n– Ein Kunde kann beliebig viele Rechnungen erhalten.\n– Jede Rechnung ist genau einem Kunden zugeordnet."
     ]
    }
   ],
   "erkunden": [
    "Welche Wörter in der Notiz sind „Dinge“? Welche sind Eigenschaften?",
    "Welche Begriffe der Notiz beschreiben Dinge, welche ihre Eigenschaften, welche eine Beziehung?",
    "Identifizieren Sie Entitätstypen, Attribute und Beziehungen in der Notiz."
   ],
   "frage": [
    "Wie zeichnet man den Plan einer Datenbank?",
    "Wie stellt man dar, welche Daten es gibt und wie sie zusammenhängen?",
    "Wie wird ein konzeptionelles Datenmodell erstellt?"
   ],
   "weg": [
    "Wir zeichnen ein ER-Diagramm mit Rechtecken, Ovalen und einer Raute.",
    "Wir zeichnen ein ER-Diagramm in vier Schritten und bestimmen die Kardinalität mit zwei Fragen."
   ],
   "kern": [
    "Ein ER-Diagramm zeigt Dinge, Eigenschaften und Beziehungen.",
    "Das ER-Diagramm zeigt Entitätstypen (Rechteck), Attribute (Oval) und Beziehungen (Raute) mit Kardinalitäten wie 1:n.",
    "Das ER-Modell beschreibt Entitätstypen, Attribute, Beziehungstypen und Kardinalitäten implementierungsunabhängig."
   ]
  },
  "12.2-E03": {
   "tls": [
    "Herr Okafor zeigt auf Rechnung 1001. Darauf stehen zwei Artikel. Und den Barcode-Scanner gibt es auf vielen Rechnungen. „Wie zeichnen wir das?“, fragt er. Heute lernen Sie die Beziehung n:m kennen.",
    "Herr Okafor zeigt auf Rechnung 1001: Kassensystem und Schulung stehen darauf. Gleichzeitig taucht der Barcode-Scanner auf vielen verschiedenen Rechnungen auf. „Wie bilden wir das im Modell ab – und wo speichern wir, wie viele Stück verkauft wurden?“ Heute vervollständigen Sie das ER-Modell der wheresoft GmbH.",
    "Rechnung und Artikel stehen in einer n:m-Beziehung; die Menge ist ein Attribut der Beziehung. Heute wird das ER-Modell vervollständigt."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Rechnungspositionen (Auszug)",
     "head": [
      "**rechnungsnr**",
      "**artikel**",
      "**menge**"
     ],
     "rows": [
      [
       "1001",
       "Kassensystem Start",
       "1"
      ],
      [
       "1001",
       "Schulung (1 Tag)",
       "2"
      ],
      [
       "1002",
       "Barcode-Scanner",
       "3"
      ],
      [
       "1004",
       "Barcode-Scanner",
       "1"
      ],
      [
       "1006",
       "Barcode-Scanner",
       "2"
      ]
     ]
    }
   ],
   "erkunden": [
    "Kann eine Rechnung mehrere Artikel haben? Kann ein Artikel auf mehreren Rechnungen stehen?",
    "Kann eine Rechnung mehrere Artikel haben, kann ein Artikel auf mehreren Rechnungen stehen? Und wozu gehört die Menge – zur Rechnung, zum Artikel oder zu beidem?",
    "Bestimmen Sie die Kardinalität zwischen Rechnung und Artikel und ordnen Sie das Attribut menge zu."
   ],
   "frage": [
    "Wie zeichnet man „viele zu viele“?",
    "Wie modelliert man, dass eine Rechnung viele Artikel und ein Artikel viele Rechnungen hat?",
    "Wie werden n:m-Beziehungen mit Beziehungsattributen modelliert?"
   ],
   "weg": [
    "Wir lernen 1:1, 1:n und n:m und schreiben die Menge an die Beziehung.",
    "Wir unterscheiden 1:1, 1:n und n:m, setzen die Menge als Attribut an die Beziehung und vervollständigen das ER-Modell."
   ],
   "kern": [
    "Rechnung und Artikel: viele zu viele (n:m). Die Menge gehört zur Beziehung.",
    "Zwischen Rechnung und Artikel besteht eine n:m-Beziehung. Die Menge ist ein Attribut der Beziehung, weil sie weder nur zur Rechnung noch nur zum Artikel gehört.",
    "n:m-Beziehungen verknüpfen beliebig viele Entitäten beider Seiten; Attribute, die von beiden abhängen, sind Beziehungsattribute."
   ]
  },
  "12.2-E04": {
   "tls": [
    "Das ER-Modell ist fertig. Aber eine Datenbank kennt keine Rauten und Ovale. Sie kennt nur Tabellen. Heute übersetzen Sie das Modell mit drei Regeln in Tabellen.",
    "Das ER-Modell ist fertig – doch ein Datenbanksystem kennt keine Rauten und Ovale, sondern nur **Tabellen**. Herr Okafor gibt Ihnen drei Regeln, mit denen jedes ER-Modell in Tabellen übersetzt wird. Heute entsteht das Relationenmodell der wheresoft-Datenbank.",
    "Das konzeptionelle ER-Modell ist in das logische Relationenmodell zu überführen; dafür gelten drei Abbildungsregeln."
   ],
   "erkunden": [
    "Was wird aus einem Rechteck? Was wird aus der Raute zwischen Rechnung und Artikel?",
    "Überlegen Sie: Was wird aus einem Entitätstyp, was aus einer 1:n-, was aus einer n:m-Beziehung?",
    "Formulieren Sie Hypothesen zur Abbildung von Entitätstypen sowie 1:n- und n:m-Beziehungen."
   ],
   "frage": [
    "Wie wird aus dem ER-Modell eine Tabelle?",
    "Wie übersetzt man ein ER-Modell in Tabellen mit Schlüsseln?",
    "Nach welchen Regeln wird ein ER-Modell in ein Relationenmodell überführt?"
   ],
   "weg": [
    "Wir benutzen drei Regeln.",
    "Wir wenden drei Regeln an: Entitätstyp → Tabelle, 1:n → Fremdschlüssel auf der n-Seite, n:m → eigene Tabelle."
   ],
   "kern": [
    "Jedes Ding wird eine Tabelle. Bei 1:n kommt ein Fremdschlüssel dazu. n:m wird eine eigene Tabelle.",
    "Regel 1: Jeder Entitätstyp wird eine Tabelle. Regel 2: Bei 1:n wandert der Primärschlüssel der 1-Seite als Fremdschlüssel zur n-Seite. Regel 3: Eine n:m-Beziehung wird eine eigene Tabelle mit zusammengesetztem Schlüssel.",
    "Abbildungsregeln: Entitätstypen werden Relationen; 1:n über Fremdschlüssel auf der n-Seite; n:m über eine Zwischenrelation mit zusammengesetztem Primärschlüssel."
   ]
  },
  "12.2-E05": {
   "tls": [
    "Ein Praktikant hat alle Daten in eine einzige Tabelle geschrieben. „Dann sieht man alles auf einen Blick“, sagt er. Herr Okafor schüttelt den Kopf. „Jede Tabelle muss drei Prüfungen bestehen.“ Heute lernen Sie diese Prüfungen kennen.",
    "Ein Praktikant hat alle Rechnungsdaten in eine einzige große Tabelle geschrieben – „damit man alles auf einen Blick sieht“. Herr Okafor schüttelt den Kopf: „Bevor eine Tabelle in unsere Datenbank kommt, muss sie drei Prüfungen bestehen.“ Diese Prüfungen heißen **Normalformen**. Heute prüfen Sie die Tabelle des Praktikanten und bringen sie in Ordnung.",
    "Die Tabelle eines Praktikanten verletzt mehrere Normalformen. Heute wird sie schrittweise in die erste, zweite und dritte Normalform überführt."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Die Tabelle des Praktikanten (Ausschnitt)",
     "head": [
      "**rechnungsnr**",
      "**firma**",
      "**ort**",
      "**artikel**"
     ],
     "rows": [
      [
       "1001",
       "Bäckerei Sonnenschein",
       "Köln",
       "3 Kassensystem Start 350.00 (1 Stück), 4 Schulung (1 Tag) 680.00 (2 Stück)"
      ],
      [
       "1002",
       "Zweirad Kettenblatt",
       "Dortmund",
       "6 Barcode-Scanner 129.50 (3 Stück)"
      ]
     ]
    }
   ],
   "erkunden": [
    "Was steht alles in der Spalte artikel? Kann man damit rechnen?",
    "Wie viele Angaben stecken in einem Feld der Spalte artikel? Welche Probleme entstehen beim Sortieren oder Rechnen?",
    "Analysieren Sie die Atomarität der Spalte artikel und ihre Folgen."
   ],
   "frage": [
    "Woran erkennt man eine gute Tabelle?",
    "Woran erkennt man, ob eine Tabelle in die Datenbank darf – und wie bringt man sie in Ordnung?",
    "Wie werden Relationen normalisiert?"
   ],
   "weg": [
    "Wir prüfen die Tabelle mit drei Normalformen.",
    "Wir prüfen die Tabelle Stufe für Stufe: 1NF (ein Wert pro Feld), 2NF (alles hängt vom ganzen Schlüssel ab), 3NF (nichts hängt von einem Nichtschlüssel ab)."
   ],
   "kern": [
    "1NF: ein Wert pro Feld. 2NF: alles hängt vom ganzen Schlüssel ab. 3NF: nichts hängt von einem Nichtschlüssel ab.",
    "Normalisierung beseitigt Redundanz: 1NF verlangt atomare Werte, 2NF volle Abhängigkeit vom Schlüssel, 3NF keine transitiven Abhängigkeiten.",
    "Die Normalformen 1NF bis 3NF sichern atomare Attribute, volle funktionale Abhängigkeit vom Primärschlüssel und das Fehlen transitiver Abhängigkeiten."
   ]
  },
  "12.2-A5": {
   "tls": [
    "Heute ist Abnahme. Die Schulungsabteilung braucht eine Datenbank. Sie bekommen die Beschreibung und machen den Entwurf allein. Herr Okafor prüft ihn mit seiner Liste.",
    "Heute ist Abnahme: Frau Demir aus der Schulungsabteilung braucht eine Datenbank für Schulungen, Termine und Teilnehmende. Sie erhalten ihre Beschreibung und erstellen den Entwurf selbstständig – vom ER-Modell bis zu den Tabellen in der dritten Normalform. Herr Okafor prüft ihn mit seiner Checkliste und stellt Rückfragen.",
    "Abnahme: Für die Schulungsverwaltung ist eigenständig ein vollständiger Datenbankentwurf (ER-Modell, Relationenmodell, 3NF) zu erstellen und gegenüber dem Auftraggeber zu begründen."
   ]
  },
  "12.2-E07": {
   "tls": [
    "Jetzt wird gebaut. Sie öffnen das SQL-Labor. Herr Okafor sagt: „Erst die Datenbank, dann die Tabellen. Und vergessen Sie die Schlüssel nicht.“",
    "Jetzt wird gebaut: Sie öffnen das SQL-Labor im Browser. „Zuerst legen wir die Datenbank selbst an, dann die Tabellen – genau nach dem Relationenmodell“, sagt Herr Okafor. „Und denken Sie an die Schlüssel. Sie sind später unsere Versicherung gegen falsche Daten.“",
    "Das Relationenmodell wird mit DDL-Anweisungen (CREATE DATABASE, CREATE TABLE) einschließlich Primär- und Fremdschlüsseln implementiert."
   ],
   "erkunden": [
    "Schauen Sie auf das Relationenmodell. Welche Tabelle muss zuerst angelegt werden? Warum?",
    "In welcher Reihenfolge müssen die vier Tabellen angelegt werden? Begründen Sie mit den Fremdschlüsseln.",
    "Leiten Sie aus den Fremdschlüsselbeziehungen die Reihenfolge der Tabellenerstellung ab."
   ],
   "frage": [
    "Wie legt man die Tabellen mit SQL an?",
    "Wie legt man Datenbank und Tabellen mit allen Schlüsseln in SQL an?",
    "Wie wird das Relationenmodell mit DDL implementiert?"
   ],
   "weg": [
    "Wir schreiben CREATE-Befehle im SQL-Labor.",
    "Wir schreiben `CREATE DATABASE` und `CREATE TABLE` mit Datentypen, Primär- und Fremdschlüsseln – in der richtigen Reihenfolge."
   ],
   "kern": [
    "CREATE TABLE legt eine Tabelle an. Schlüssel nicht vergessen.",
    "Mit CREATE TABLE legt man Tabellen mit Datentypen an; PRIMARY KEY und FOREIGN KEY sichern die Beziehungen. Tabellen, auf die verwiesen wird, kommen zuerst.",
    "DDL-Anweisungen definieren das Schema; Integritätsbedingungen (PRIMARY KEY, FOREIGN KEY) sichern Entitäts- und referenzielle Integrität."
   ]
  },
  "12.2-E08": {
   "tls": [
    "Die Tabellen sind leer. Heute füllen Sie sie. Ein neuer Kunde kommt dazu. Ein Kunde zieht um. Eine Rechnung wird storniert.",
    "Die Tabellen stehen, sind aber noch leer. Heute kommt Leben hinein: Ein neuer Kunde wird erfasst, ein anderer zieht um, eine Rechnung wird storniert. Herr Okafor warnt: „Ein UPDATE ohne WHERE – und alle Kunden wohnen plötzlich in Bonn.“",
    "Die Tabellen werden mit DML-Anweisungen (INSERT, UPDATE, DELETE) befüllt und gepflegt; dabei wirken die Integritätsbedingungen."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Herrn Okafor",
     "text": [
      "**Heute zu tun:**\n– Neukunde: 108, Reisebüro Fernweh, 48143 Münster\n– Die Bäckerei Sonnenschein (101) ist nach 53111 Bonn gezogen\n– Rechnung 1009 wurde storniert",
      "**Aufträge für heute:**\n– Neukunde erfassen: 108, Reisebüro Fernweh, 48143 Münster\n– Umzug nachtragen: Bäckerei Sonnenschein (101) nach 53111 Bonn – diesmal an einer einzigen Stelle\n– Storno: Rechnung 1009 mit ihrer Position löschen"
     ]
    }
   ],
   "erkunden": [
    "Welcher Auftrag fügt etwas hinzu? Welcher ändert, welcher löscht?",
    "Welcher Auftrag fügt Daten hinzu, welcher ändert, welcher löscht? Wo kann man aus Versehen zu viel ändern?",
    "Klassifizieren Sie die Aufträge und benennen Sie Risiken."
   ],
   "frage": [
    "Wie trägt man Daten ein, ändert und löscht sie?",
    "Wie fügt man Daten ein, ändert und löscht sie – ohne aus Versehen zu viel zu treffen?",
    "Wie werden Daten mit DML sicher manipuliert?"
   ],
   "weg": [
    "Wir benutzen INSERT, UPDATE und DELETE.",
    "Wir nutzen INSERT, UPDATE und DELETE – UPDATE und DELETE immer mit WHERE – und beobachten, wie die Schlüssel Fehler verhindern."
   ],
   "kern": [
    "INSERT fügt ein, UPDATE ändert, DELETE löscht. Immer mit WHERE.",
    "INSERT fügt Zeilen ein, UPDATE ändert und DELETE löscht sie; ohne WHERE betreffen UPDATE und DELETE alle Zeilen. Schlüssel lehnen doppelte oder verwaiste Einträge ab.",
    "DML-Anweisungen verändern den Datenbestand; WHERE begrenzt die betroffenen Tupel, Integritätsbedingungen verhindern inkonsistente Zustände."
   ]
  },
  "12.2-E09": {
   "tls": [
    "Die Datenbank ist gefüllt. Jetzt kommen Fragen. Der Vertrieb fragt: „Welche Kunden sitzen in Köln?“ Die Buchhaltung fragt: „Welche Rechnungen sind offen?“ Heute schreiben Sie Abfragen.",
    "Die Datenbank ist gefüllt – und die Abteilungen haben Fragen: Der Vertrieb möchte wissen, welche Kunden in Köln sitzen. Die Buchhaltung braucht alle offenen Rechnungen. Der Einkauf sucht Artikel unter 200 Euro. Heute beantworten Sie solche Fragen mit **Abfragen**.",
    "Fachliche Informationsbedarfe werden in SELECT-Abfragen mit Projektion und Selektion übersetzt."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "den Abteilungen",
     "text": [
      "– Vertrieb: Welche Kunden sitzen in Köln?\n– Buchhaltung: Welche Rechnungen sind offen?\n– Einkauf: Welche Artikel kosten höchstens 200 Euro?",
      "– Vertrieb: Firma und PLZ aller Kunden in Köln\n– Buchhaltung: Nummer und Datum aller offenen Rechnungen\n– Einkauf: Bezeichnung und Preis aller Artikel bis 200 Euro"
     ]
    }
   ],
   "erkunden": [
    "Welche Spalten braucht jede Abteilung? Welche Zeilen?",
    "Welche Spalten und welche Zeilen braucht jede Abteilung?",
    "Bestimmen Sie für jede Frage Projektion und Selektion."
   ],
   "frage": [
    "Wie fragt man die Datenbank?",
    "Wie fragt man genau die Spalten und Zeilen ab, die eine Abteilung braucht?",
    "Wie werden Informationsbedarfe in SELECT-Abfragen übersetzt?"
   ],
   "weg": [
    "Wir schreiben SELECT … FROM … WHERE.",
    "Wir wählen Spalten aus (Projektion: SELECT) und Zeilen (Selektion: WHERE, auch mit AND und OR)."
   ],
   "kern": [
    "SELECT wählt Spalten, WHERE wählt Zeilen.",
    "SELECT wählt Spalten aus (Projektion), WHERE wählt Zeilen aus (Selektion); AND und OR verknüpfen Bedingungen.",
    "Projektion und Selektion sind die Grundoperationen der Abfrage; logische Operatoren verknüpfen Selektionsbedingungen."
   ]
  },
  "12.2-E10": {
   "tls": [
    "Die Abfragen klappen. Aber der Vertrieb will die Liste sortiert. Und er sucht alle Kunden, deren Name mit „B“ anfängt. Heute sortieren und suchen Sie.",
    "Die Abfragen funktionieren – doch die Abteilungen werden anspruchsvoller: Der Vertrieb möchte die Artikel nach Preis sortiert, sucht alle Kunden, deren Firmenname mit „B“ beginnt, und braucht eine Liste aller Orte ohne Doppelte. Heute sortieren Sie und suchen gezielt.",
    "Abfrageergebnisse sind zu sortieren, Duplikate zu entfernen und Datensätze über Muster, Bereiche und Wertlisten zu selektieren."
   ],
   "erkunden": [
    "Was soll sortiert werden? Wonach soll gesucht werden?",
    "Welche Wünsche betreffen die Reihenfolge, welche das Suchen nach Mustern oder Bereichen?",
    "Ordnen Sie die Wünsche den Abfragekonstrukten zu."
   ],
   "frage": [
    "Wie sortiert man und sucht nach Mustern?",
    "Wie sortiert man Ergebnisse und sucht nach Mustern, Bereichen oder Listen?",
    "Wie werden Sortierung, Duplikatentfernung und erweiterte Selektion umgesetzt?"
   ],
   "weg": [
    "Wir benutzen ORDER BY, DISTINCT, LIKE, BETWEEN und IN.",
    "Wir sortieren mit ORDER BY, blenden Doppelte mit DISTINCT aus und suchen mit LIKE, BETWEEN und IN."
   ],
   "kern": [
    "ORDER BY sortiert, LIKE sucht nach Mustern.",
    "ORDER BY sortiert (ASC/DESC), DISTINCT entfernt Doppelte, LIKE sucht nach Mustern mit % und _, BETWEEN und IN wählen Bereiche und Listen.",
    "Sortierung, Duplikatelimination und mustergestützte Selektion erweitern die Grundabfrage."
   ]
  },
  "12.2-A6": {
   "tls": [
    "Heute ist Abnahme. Herr Okafor will Testfälle sehen. Zu jeder Anforderung schreiben Sie einen SQL-Befehl. Stimmt das Ergebnis, ist der Test bestanden.",
    "Heute ist Abnahme: Bevor die Datenbank in Betrieb geht, will Herr Okafor sehen, dass sie funktioniert. Zu jeder Anforderung formulieren Sie einen Testfall als SQL-Anweisung und prüfen das Ergebnis. Danach erklären Sie ihm Ihre Anweisungen und beantworten seine Rückfragen.",
    "Abnahme: Die Funktionsfähigkeit der Datenbank wird über SQL-Testfälle nachgewiesen und erläutert."
   ]
  },
  "12.2-E11": {
   "tls": [
    "Frau Lindner will keine langen Listen. Sie will Zahlen. „Wie viele Kunden haben wir? Was kostet unser teuerster Artikel?“ Heute rechnet die Datenbank für Sie.",
    "Frau Lindner legt ihre Notiz auf den Tisch: „Ich brauche keine Listen, ich brauche Zahlen.“ Wie viele Kunden hat wheresoft? Was kostet der teuerste Artikel, was der günstigste? Wie viele Rechnungen sind offen? Heute lassen Sie die Datenbank selbst zählen und rechnen.",
    "Für den Monatsbericht sind Kennzahlen über Aggregatfunktionen zu ermitteln."
   ],
   "erkunden": [
    "Welche Fragen von Frau Lindner kann man mit einer einzigen Zahl beantworten?",
    "Welche Fragen lassen sich mit einer einzelnen Zahl beantworten? Muss man dafür zählen, addieren oder vergleichen?",
    "Ordnen Sie den Fragen geeignete Aggregatfunktionen zu."
   ],
   "frage": [
    "Wie rechnet die Datenbank Zahlen aus?",
    "Wie bekommt man aus vielen Zeilen eine einzige Kennzahl?",
    "Wie werden Daten zu Kennzahlen aggregiert?"
   ],
   "weg": [
    "Wir benutzen COUNT, SUM, AVG, MIN und MAX.",
    "Wir nutzen die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX – auch zusammen mit WHERE."
   ],
   "kern": [
    "COUNT zählt, SUM addiert, AVG bildet den Durchschnitt.",
    "Aggregatfunktionen verdichten viele Zeilen zu einem Wert: COUNT zählt, SUM summiert, AVG mittelt, MIN und MAX finden Extremwerte. WHERE wählt vorher die Zeilen aus.",
    "Aggregatfunktionen fassen eine Tupelmenge zu einem Skalar zusammen; die Selektion erfolgt vor der Aggregation."
   ]
  },
  "12.2-E12": {
   "tls": [
    "Frau Lindner will mehr wissen. „Wie viele Rechnungen hat jeder Kunde?“ Eine Zahl für alle reicht nicht. Sie braucht eine Zahl je Kunde. Heute bilden Sie Gruppen.",
    "Die Kennzahlen gefallen Frau Lindner – aber eine Zahl für alle reicht ihr nicht: „Wie viele Rechnungen hat **jeder** Kunde? Wie viele Artikel haben wir je Kategorie?“ Heute bilden Sie Gruppen und berechnen die Kennzahlen je Gruppe.",
    "Kennzahlen sind je Kunde bzw. je Kategorie zu ermitteln; dafür werden Gruppierungen und Gruppenfilter benötigt."
   ],
   "erkunden": [
    "Bilden Sie von Hand Stapel: Welche Rechnungen gehören zu Kunde 101?",
    "Sortieren Sie die Rechnungen gedanklich in Stapel je Kunde. Wie viele liegen auf jedem Stapel?",
    "Partitionieren Sie die Rechnungen nach Kunde und zählen Sie je Partition."
   ],
   "frage": [
    "Wie bekommt man eine Zahl je Kunde?",
    "Wie berechnet man Kennzahlen getrennt für jeden Kunden oder jede Kategorie?",
    "Wie werden Aggregationen je Gruppe berechnet und gefiltert?"
   ],
   "weg": [
    "Wir benutzen GROUP BY und HAVING.",
    "Wir bilden Gruppen mit GROUP BY, rechnen je Gruppe und filtern Gruppen mit HAVING."
   ],
   "kern": [
    "GROUP BY bildet Gruppen. HAVING filtert Gruppen.",
    "GROUP BY bildet Stapel gleicher Werte; jede Aggregatfunktion rechnet je Stapel. WHERE filtert Zeilen vor dem Gruppieren, HAVING filtert Gruppen danach.",
    "Gruppierung partitioniert die Tupel; HAVING selektiert auf aggregierter Ebene, WHERE auf Tupelebene."
   ]
  },
  "12.2-E13": {
   "tls": [
    "Frau Lindner schaut auf die offenen Rechnungen. Da steht nur „Kunde 104“. „Wer ist das denn?“, fragt sie. Der Name steht in einer anderen Tabelle. Heute verbinden Sie zwei Tabellen.",
    "Frau Lindner schaut auf die Liste der offenen Rechnungen und stutzt: Dort steht nur „Kunde 104“. „Wer ist das? Ich will den Firmennamen sehen!“ Der Name steht aber in der Tabelle kunde, die Rechnung in der Tabelle rechnung. Heute verbinden Sie Tabellen – und berechnen sogar Rechnungsbeträge aus drei Tabellen.",
    "Für den Bericht sind Daten aus mehreren Relationen über ihre Schlüsselbeziehungen zu verknüpfen (INNER JOIN)."
   ],
   "erkunden": [
    "In welcher Tabelle steht der Name zu Kunde 104? Über welche Spalte findet man ihn?",
    "In welchen Tabellen stehen Rechnungsnummer und Firmenname? Über welche Spalte gehören sie zusammen?",
    "Identifizieren Sie die Verbindungsbedingung zwischen rechnung und kunde."
   ],
   "frage": [
    "Wie verbindet man zwei Tabellen?",
    "Wie zeigt man Daten aus zwei oder drei Tabellen in einem Ergebnis?",
    "Wie werden Relationen über Schlüsselbeziehungen verknüpft?"
   ],
   "weg": [
    "Wir benutzen INNER JOIN mit ON.",
    "Wir verbinden Tabellen mit INNER JOIN … ON über Fremdschlüssel und Primärschlüssel – auch drei Tabellen."
   ],
   "kern": [
    "INNER JOIN verbindet Tabellen über den Schlüssel.",
    "INNER JOIN verbindet Zeilen zweier Tabellen, deren Schlüssel übereinstimmen (ON fremdschlüssel = primärschlüssel); Zeilen ohne Partner fallen heraus.",
    "Der Inner Join liefert die Tupelpaare, die die Verbundbedingung erfüllen; nicht passende Tupel entfallen."
   ]
  },
  "12.2-E14": {
   "tls": [
    "Der Vertrieb plant eine Werbeaktion. Sie ist für Kunden, die noch nie gekauft haben. Aber der INNER JOIN zeigt diese Kunden gar nicht. Heute finden Sie sie.",
    "Der Vertrieb plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben – und Frau Lindner will wissen, welche Artikel Ladenhüter sind. Doch der INNER JOIN zeigt nur Kunden mit Rechnung; genau die Gesuchten fehlen. Heute lernen Sie eine Verbindung kennen, die niemanden verliert.",
    "Gesucht sind Datensätze ohne Verbundpartner (Kunden ohne Rechnung, Artikel ohne Verkauf); dies erfordert einen Outer Join."
   ],
   "erkunden": [
    "Welche Kunden fehlen im Ergebnis des INNER JOIN? Warum?",
    "Welche Kunden tauchen im INNER JOIN nicht auf, und warum?",
    "Analysieren Sie, welche Tupel der Inner Join verwirft."
   ],
   "frage": [
    "Wie findet man Kunden ohne Rechnung?",
    "Wie zeigt man auch die Kunden, die keine Rechnung haben?",
    "Wie werden Tupel ohne Verbundpartner ermittelt?"
   ],
   "weg": [
    "Wir benutzen LEFT JOIN und IS NULL.",
    "Wir verbinden mit LEFT JOIN, sodass alle Kunden bleiben, und finden die ohne Partner mit IS NULL."
   ],
   "kern": [
    "LEFT JOIN behält alle Zeilen der linken Tabelle.",
    "Beim LEFT JOIN bleiben alle Zeilen der linken Tabelle erhalten; fehlt ein Partner, steht NULL. Mit WHERE … IS NULL findet man die Zeilen ohne Partner.",
    "Der Left Outer Join erhält alle Tupel der linken Relation; fehlende Partner werden mit NULL aufgefüllt und über IS NULL selektierbar."
   ]
  },
  "12.2-A7": {
   "tls": [
    "Heute ist Abnahme. Frau Lindner prüft den Monatsbericht. Stimmen die Zahlen? Sie erklären ihr jede Abfrage.",
    "Heute ist Abnahme: Frau Lindner prüft den Monatsbericht. Sie vergleicht Ihre Zahlen mit Stichproben, fragt nach, wie jede Kennzahl entsteht, und hat zum Schluss noch einen zusätzlichen Wunsch.",
    "Abnahme des Monatsberichts: Korrektheitsnachweis, Erläuterung der Abfragen und Umsetzung eines Änderungswunsches."
   ]
  }
 }
};
