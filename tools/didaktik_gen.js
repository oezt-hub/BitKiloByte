/* Erzeugt mit tools/make_reihen.js */
window.DIDAKTIK_G = {
 "haupt": {
  "12.1-R2": {
   "titel": "Das Bonusprogramm",
   "auftraggeber": "Marketing (Frau Roth)",
   "produkt": "Klasse Bonuskonto mit Testprogramm",
   "kurz": [
    "Im Bonusprogramm von wheresoft stimmen die Punkte nicht, ein Konto steht sogar im Minus. Sie bauen eine Klasse Bonuskonto. Sie zeigt sich an, bucht Punkte und lässt kein Minus zu.",
    "Im Bonusprogramm von wheresoft wurden Punkte falsch gebucht, ein Konto steht im Minus. Ziel der Reihe: eine Klasse Bonuskonto, die sich selbst anzeigt, Punkte bucht, ihren Wert berechnet und unzulässige Einlösungen ablehnt."
   ],
   "lage": [
    "Die wheresoft GmbH hat ein **Bonusprogramm** für ihre Kunden. Für jeden Auftrag bekommen Kunden Punkte. 10 Punkte sind 1 Euro wert. Mit den Punkten können Kunden Schulungen oder Support bezahlen.\n\nFrau Roth aus dem Marketing führt die Konten in einer Tabelle. Sie tippt jede Buchung von Hand. Dabei ist einiges schiefgegangen: Zweirad Brenner hat 200 Punkte doppelt bekommen. In der Übersicht stand einmal 430 statt 340. Und Blumenhaus Thelen hat 300 Punkte eingelöst, obwohl nur 120 da waren. Jetzt steht das Konto bei −180.\n\nFrau Petersen sagt: „Wir bauen eine Klasse Bonuskonto. Jedes Konto zeigt sich selbst an und bucht selbst. Und ein Minus darf es nicht geben.“ Sie fangen in ByteBach ein neues Programm an.",
    "Die wheresoft GmbH belohnt treue Kunden mit einem **Bonusprogramm**: Für jeden Auftrag gibt es Punkte, 10 Punkte sind 1 Euro wert. Eingelöst werden die Punkte gegen Schulungen oder Support-Stunden.\n\nFrau Roth aus dem Marketing führt die Bonuskonten bisher in einer Tabelle und tippt jede Buchung von Hand. Dabei ist einiges schiefgegangen: Zweirad Brenner wurden 200 Punkte doppelt gutgeschrieben, in der Kontenübersicht stand einmal 430 statt 340 – und Blumenhaus Thelen hat 300 Punkte eingelöst, obwohl nur 120 vorhanden waren. Das Konto steht jetzt bei −180 Punkten.\n\nFrau Petersen, Ihre Ausbilderin, hat eine Idee: „Wir bauen eine Klasse Bonuskonto. Jedes Konto zeigt sich selbst an, bucht Punkte selbst – und ein Minus-Konto lässt die Klasse gar nicht erst zu.“ Dafür beginnen Sie in ByteBach ein neues Programm. Aus Reihe 1 brauchen Sie nur, wie man eine Klasse mit Attributen und Konstruktor schreibt."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Katrin Roth, Marketing",
     "an": "Sie",
     "betreff": "Unser Bonusprogramm braucht eine Klasse",
     "text": [
      "Hallo,\n\nich brauche Hilfe beim Bonusprogramm. Das soll die Klasse Bonuskonto können:\n\n1. Ein Konto speichert den Kunden und die Punkte.\n2. Es zeigt sich selbst an, immer gleich: „Zweirad Brenner: 340 Punkte“.\n3. Man kann Punkte gutschreiben und einlösen. Die Anzahl gibt man jedes Mal mit.\n4. Es sagt, wie viel die Punkte in Euro wert sind (10 Punkte = 1 Euro).\n5. Ein Konto darf nie ins Minus gehen.\n\nViele Grüße\nKatrin Roth",
      "Guten Morgen,\n\nfür unser Bonusprogramm brauche ich eine Klasse Bonuskonto. Meine Anforderungen:\n\n1. Ein Konto speichert Kundenname und Punktestand.\n2. Es zeigt sich selbst einheitlich an, zum Beispiel „Zweirad Brenner: 340 Punkte“.\n3. Punkte lassen sich gutschreiben und einlösen, jeweils mit beliebiger Anzahl.\n4. Das Konto berechnet seinen Wert in Euro (10 Punkte = 1 Euro).\n5. Ein Konto darf nie ins Minus rutschen; niemand soll den Punktestand direkt überschreiben können.\n\nViele Grüße\nKatrin Roth"
     ]
    },
    {
     "typ": "tabelle",
     "titel": "Anhang: Auszug aus Frau Roths Kontenliste",
     "head": [
      "Kunde",
      "Punkte",
      "Notiz"
     ],
     "rows": [
      [
       "Zweirad Brenner",
       "540",
       "200 für Schulung – doppelt gebucht? (Roth)"
      ],
      [
       "Café Morgenrot",
       "120",
       ""
      ],
      [
       "Blumenhaus Thelen",
       "−180",
       "300 eingelöst, nur 120 da!"
      ]
     ]
    }
   ],
   "problem": [
    "Wie kann ein Bonuskonto selbst buchen und ein Minus verhindern?",
    "Wie bringt man einem Bonuskonto bei, sich selbst anzuzeigen, Punkte zu buchen und ein Minus zu verhindern?"
   ],
   "auftrag": [
    "Sie bauen die Klasse Bonuskonto in drei Schritten: anzeigen, buchen, schützen. Dann prüft Frau Roth die Klasse.",
    "Entwickeln Sie die Klasse Bonuskonto in drei Schritten: Das Konto zeigt sich einheitlich an, es bucht beliebige Punktzahlen und nennt seinen Wert in Euro, und es schützt seinen Punktestand vor falschen Werten. Zum Schluss übergeben Sie die Klasse mit Testprogramm an Frau Roth."
   ],
   "fertig": [
    {
     "id": "12.1-E07",
     "t": "Jedes Konto zeigt sich selbst an, immer im gleichen Format."
    },
    {
     "id": "12.1-E08",
     "t": "Beliebige Punktzahlen lassen sich buchen; das Konto nennt seinen Wert in Euro."
    },
    {
     "id": "12.1-E09",
     "t": "Die Punkte sind geschützt; ein Minus-Konto ist unmöglich."
    },
    {
     "id": "12.1-A2",
     "t": "Frau Roth hat die Klasse Bonuskonto abgenommen."
    }
   ]
  },
  "12.1-R3": {
   "titel": "Der Versandkostenrechner",
   "auftraggeber": "Versand (Herr Nowak)",
   "produkt": "Klasse Sendung mit VersandMenue",
   "kurz": [
    "Herr Nowak aus dem Versand rechnet Versandkosten von Hand aus. Dabei passieren Fehler. Sie bauen einen Versandkostenrechner mit Preisstaffel, Versandart, Menü und Etiketten.",
    "Herr Nowak aus dem Versand berechnet Versandkosten bisher von Hand und macht dabei Fehler. Ziel der Reihe: ein Versandkostenrechner mit Preisstaffel, Versandarten, Menü mit Eingabeprüfung und Etikettendruck."
   ],
   "lage": [
    "Die wheresoft GmbH verschickt Hardware an ihre Kunden: Kassensysteme, Barcode-Scanner, Etikettendrucker. Herr Nowak im Versand rechnet die Versandkosten mit einer Preisliste von Hand aus.\n\nLetzte Woche ging einiges schief: Café Morgenrot bekam für ein Päckchen mit genau 2 kg 7,50 Euro berechnet statt 4,50 Euro. Bei einer Express-Sendung hat Herr Nowak den Zuschlag vergessen. Und beim Autohaus Ruhrblick kamen vier Pakete an, aber nur drei hatten ein Etikett.\n\nFrau Petersen sagt: „Wir bauen Herrn Nowak einen Versandkostenrechner. Er kennt die Preisliste, fragt falsche Eingaben neu ab und druckt die Etiketten.“ Sie fangen in ByteBach ein neues Programm an.",
    "Die wheresoft GmbH verschickt Hardware an ihre Kunden – Kassensysteme, Barcode-Scanner, Etikettendrucker. Herr Nowak aus dem Versand berechnet die Versandkosten bisher von Hand anhand einer Preisliste.\n\nIn der letzten Woche ist einiges schiefgegangen: Dem Café Morgenrot wurden für ein Päckchen mit genau 2,0 kg 7,50 Euro statt 4,50 Euro berechnet, bei einer Express-Sendung fehlte der Zuschlag, und beim Autohaus Ruhrblick kamen vier Pakete an – aber nur drei waren beschriftet.\n\nFrau Petersen, Ihre Ausbilderin, schlägt vor: „Wir bauen Herrn Nowak einen Versandkostenrechner. Der kennt die Preisliste, fragt ungültige Eingaben neu ab und druckt die Etiketten.“ Dafür beginnen Sie in ByteBach ein neues Programm. Vorkenntnisse: Klassen, Konstruktoren und Methoden."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Piotr Nowak, Versand",
     "an": "Sie",
     "betreff": "Versandkosten automatisch berechnen",
     "text": [
      "Hallo,\n\nich brauche ein Programm für die Versandkosten. Es soll:\n\n1. die Kosten nach der Preisliste berechnen (siehe Tabelle),\n2. Express (+7,50 Euro) und Abholung (kostenlos) kennen,\n3. viele Sendungen hintereinander berechnen, bis ich „Ende“ wähle,\n4. falsche Gewichte (0 oder weniger) noch einmal abfragen,\n5. für jede Sendung die Etiketten drucken: „Paket 1 von 4 …“.\n\nDanke!\nPiotr Nowak",
      "Hallo,\n\nich brauche ein Programm für die Versandkosten. Anforderungen:\n\n1. Kosten nach der Preisliste (Tabelle unten), Grenzen jeweils einschließlich.\n2. Versandarten: Standard, Express (+7,50 Euro), Abholung (kostenlos).\n3. Mehrere Sendungen nacheinander berechnen, bis ich „Ende“ wähle.\n4. Ungültige Gewichte (0 kg oder weniger) erneut abfragen.\n5. Etiketten für jede Sendung drucken: „Paket 1 von 4 – Empfänger“.\n\nVielen Dank\nPiotr Nowak"
     ]
    },
    {
     "typ": "tabelle",
     "titel": "Anhang: Preisliste Versand",
     "head": [
      "Gewicht",
      "Standard",
      "Express"
     ],
     "rows": [
      [
       "bis 2 kg",
       "4,50 €",
       "12,00 €"
      ],
      [
       "bis 10 kg",
       "7,50 €",
       "15,00 €"
      ],
      [
       "bis 31,5 kg",
       "12,00 €",
       "19,50 €"
      ],
      [
       "über 31,5 kg (Spedition)",
       "45,00 €",
       "–"
      ],
      [
       "Abholung",
       "0,00 €",
       "–"
      ]
     ]
    }
   ],
   "problem": [
    "Wie rechnet ein Programm die Versandkosten richtig aus – für jede Sendung?",
    "Wie berechnet ein Programm die Versandkosten zuverlässig nach der Preisliste – für beliebig viele Sendungen und mit Prüfung der Eingaben?"
   ],
   "auftrag": [
    "Sie bauen den Versandkostenrechner in vier Schritten: zwei Preise, ganze Preisliste, Menü, Etiketten. Dann prüft Herr Nowak den Rechner.",
    "Entwickeln Sie den Versandkostenrechner in vier Schritten: die Preisgrenze bei 2 kg, die ganze Preisliste mit Versandarten, ein Menü mit Prüfung der Eingaben und den Etikettendruck. Zum Schluss übergeben Sie das Produkt an Herrn Nowak."
   ],
   "fertig": [
    {
     "id": "12.1-E10",
     "t": "Päckchen oder Paket: Die Kosten hängen vom Gewicht ab."
    },
    {
     "id": "12.1-E11",
     "t": "Die ganze Preisliste mit Express und Abholung stimmt."
    },
    {
     "id": "12.1-E12",
     "t": "Das Menü läuft bis „Ende“, falsche Gewichte werden neu abgefragt."
    },
    {
     "id": "12.1-E12b",
     "t": "Für jedes Paket wird ein Etikett gedruckt."
    },
    {
     "id": "12.1-A3",
     "t": "Herr Nowak hat den Versandkostenrechner abgenommen."
    }
   ]
  },
  "12.1-R4": {
   "titel": "Die Lagerverwaltung",
   "auftraggeber": "Lager und Einkauf (Herr Lindner)",
   "produkt": "Lagerverwaltung mit Artikeln, Lieferanten und Nachbestellliste",
   "kurz": [
    "Herr Lindner führt die Bestandsliste des Lagers von Hand. Dabei gehen Dinge schief. Sie bauen eine Lagerverwaltung.",
    "Herr Lindner aus Lager und Einkauf führt die Bestandsliste bisher von Hand. Ziel der Reihe: eine Lagerverwaltung, die beliebig viele Artikel mit ihren Lieferanten verwaltet, Warenausgänge bucht und rechtzeitig zeigt, was nachbestellt werden muss."
   ],
   "lage": [
    "Die wheresoft GmbH verkauft Kassensysteme und das Zubehör dazu: Barcode-Scanner, Etikettendrucker, Thermorollen für Kassenbons. Herr Lindner leitet das Lager und den Einkauf. Er führt eine Bestandsliste. In jeder Zeile stehen die Artikelnummer, der Artikel, der Bestand und der Lieferant mit Ort.\n\nLetzte Woche ging einiges schief. Ein Kunde wartete drei Tage auf einen Etikettendrucker. Niemand hatte gemerkt, dass nur noch wenige da waren. Und eine Nachbestellung bei Scantec ging an die alte Adresse. Der Lieferant war umgezogen. Herr Lindner hatte den Ort aber nur in einer Zeile geändert.\n\nFrau Petersen aus der Entwicklung sagt: „Wir bauen eine **Lagerverwaltung** in Java. Eine neue Lieferantenadresse ändern wir dann nur noch an einer Stelle. Das Lager kann beliebig viele Artikel speichern. Und es sagt uns rechtzeitig, was knapp wird.“",
    "Die wheresoft GmbH verkauft Kassensysteme und das passende Zubehör – Barcode-Scanner, Etikettendrucker, Thermorollen für Kassenbons. Herr Lindner leitet Lager und Einkauf. Den Bestand führt er in einer **Bestandsliste**: In jeder Zeile stehen Artikelnummer, Artikel, Bestand und Lieferant mit Ort.\n\nIn der letzten Woche ist einiges schiefgegangen: Ein Kunde wartete drei Tage auf einen Etikettendrucker, weil niemand bemerkt hatte, dass der Bestand fast aufgebraucht war. Außerdem ging eine Nachbestellung bei Scantec an die alte Adresse – der Lieferant war umgezogen, der Ort aber nur in einer von zwei Zeilen geändert worden.\n\nFrau Petersen aus der Entwicklung schlägt eine **Lagerverwaltung** in Java vor: Lieferantendaten ändert man nur noch an einer Stelle, das Lager nimmt beliebig viele Artikel auf, bucht Warenausgänge und zeigt rechtzeitig, was nachbestellt werden muss."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Bestandsliste Dezember 2026 (Auszug, von Hand geführt)",
     "head": [
      "**Art.-Nr.**",
      "**Artikel**",
      "**Bestand**",
      "**Lieferant**",
      "**Ort**"
     ],
     "rows": [
      [
       "2001",
       "Barcode-Scanner",
       "8",
       "Scantec GmbH",
       "Bielefeld"
      ],
      [
       "2002",
       "Etikettendrucker",
       "3",
       "Printwerk AG",
       "Essen"
      ],
      [
       "2003",
       "Thermorollen",
       "40",
       "Printwerk AG",
       "Essen"
      ],
      [
       "2004",
       "Handscanner",
       "12",
       "Scantec GmbH",
       "Gütersloh ✗ (nur hier geändert!)"
      ],
      [
       "2005",
       "Kassenschublade",
       "6",
       "Kassenbau Rhein KG",
       "Köln"
      ]
     ]
    },
    {
     "typ": "mail",
     "von": "Jonas Lindner, Lager und Einkauf",
     "an": "Sie",
     "betreff": "Lagerverwaltung – was wir brauchen",
     "text": [
      "Hallo,\n\ndas brauchen wir:\n\n1. Jeder Artikel kennt seinen Lieferanten. Lieferantendaten gibt es nur einmal.\n2. Eine Wochenauswertung: Wie viele Thermorollen gehen pro Tag raus?\n3. Das Lager speichert beliebig viele Artikel und sagt mir den Gesamtbestand.\n4. Ich gebe Artikelnummer und Menge ein, und der Warenausgang wird gebucht. Eine falsche Nummer wird gemeldet.\n5. Es zeigt mir die knappen Artikel eines Lieferanten (weniger als 5 Stück). Dann kann ich nachbestellen.\n\nViele Grüße\nJonas Lindner",
      "Hallo,\n\nfür die Lagerverwaltung brauchen wir Folgendes:\n\n1. Jeder Artikel kennt seinen Lieferanten; Lieferantendaten werden nur einmal gespeichert.\n2. Eine Wochenauswertung der Warenausgänge (Summe, Durchschnitt, stärkster Tag).\n3. Das Lager nimmt beliebig viele Artikel auf und nennt den Gesamtbestand.\n4. Nach Eingabe von Artikelnummer und Menge wird der Warenausgang gebucht; eine unbekannte Nummer wird gemeldet.\n5. Es zeigt die knappen Artikel eines Lieferanten (Meldebestand: weniger als 5 Stück) als Nachbestellliste.\n\nViele Grüße\nJonas Lindner"
     ]
    }
   ],
   "problem": [
    "Wie verwaltet ein Programm viele Artikel mit ihren Lieferanten?",
    "Wie kann ein Programm viele Artikel samt Lieferanten verwalten, Warenausgänge buchen und rechtzeitig zeigen, was nachbestellt werden muss?"
   ],
   "auftrag": [
    "Sie bauen die Lagerverwaltung in vier Schritten: Lieferantendaten nur einmal speichern, Warenausgänge einer Woche auswerten, ein Lager anlegen, Artikel finden und eine Nachbestellliste erstellen. Dann prüft Herr Lindner sie.",
    "Entwickeln Sie die Lagerverwaltung in vier Schritten: Lieferantendaten nur einmal speichern, die Warenausgänge einer Woche auswerten, ein Lager für beliebig viele Artikel anlegen, Artikel finden und eine Nachbestellliste erstellen. Zum Schluss nimmt Herr Lindner sie ab."
   ],
   "fertig": [
    {
     "id": "12.1-E13",
     "t": "Lieferantendaten stehen nur noch einmal im Programm."
    },
    {
     "id": "12.1-E21",
     "t": "Die Warenausgänge der Woche lassen sich auswerten."
    },
    {
     "id": "12.1-E15",
     "t": "Das Lager sammelt Artikel und nennt den Gesamtbestand."
    },
    {
     "id": "12.1-E16",
     "t": "Warenausgänge werden über die Nummer gebucht; die Nachbestellliste stimmt."
    },
    {
     "id": "12.1-A4",
     "t": "Herr Lindner hat die Lagerverwaltung abgenommen."
    },
    {
     "id": "12.1-E14",
     "t": "Der Ablauf beim Auslagern ist für neue Kolleginnen und Kollegen aufgezeichnet (Vertiefung)."
    }
   ]
  },
  "12.1-Z1": {
   "titel": "Kundenarten ohne doppelten Code",
   "auftraggeber": "Vertrieb (Frau Seidel)",
   "produkt": "Kundenverwaltung mit Oberklasse Kunde und Kundenarten",
   "kurz": [
    "wheresoft hat jetzt Firmen- und Privatkunden. Sie bauen eine Kundenverwaltung ohne doppelten Code.",
    "Ziel der Reihe: eine Kundenverwaltung, in der das Gemeinsame aller Kunden nur einmal programmiert ist und jede Kundenart ihren Rabatt selbst berechnet.",
    "Ziel der Reihe ist eine redundanzfreie Kundenverwaltung mit kundenartspezifischer Rabattberechnung."
   ],
   "lage": [
    "wheresoft bietet jetzt auch Online-Schulungen für **Privatleute** an. Bisher gab es nur **Firmenkunden**. Zwei Kollegen haben dafür zwei Klassen geschrieben: Firmenkunde und Privatkunde. Vieles darin ist genau gleich.\n\nFrau Seidel aus dem Vertrieb möchte die Adressanzeige ändern. Jetzt muss jemand beide Klassen ändern. Und die Rabatte sind auch verschieden: Firmen bekommen 3 %, Privatleute bei der ersten Bestellung 5 %.\n\nFrau Petersen sagt: „Das Gemeinsame schreiben wir nur einmal. Das Besondere bleibt in der eigenen Klasse.“",
    "Seit Kurzem bietet die wheresoft GmbH Online-Schulungen auch für **Privatpersonen** an – bisher gab es nur **Firmenkunden**. Zwei Entwickler haben dafür unabhängig voneinander die Klassen Firmenkunde und Privatkunde geschrieben, die zu großen Teilen identisch sind.\n\nFrau Seidel aus dem Vertrieb wünscht sich eine geänderte Adressanzeige – nun muss jemand beide Klassen anpassen und darf keine vergessen. Außerdem gelten unterschiedliche Rabattregeln: Firmenkunden erhalten 3 %, Privatkunden bei der ersten Bestellung 5 %.\n\nFrau Petersen gibt die Richtung vor: „Was alle Kunden gemeinsam haben, programmieren wir nur einmal. Das Besondere jeder Kundenart bleibt in ihrer eigenen Klasse.“",
    "Mit dem Privatkundengeschäft entstanden zwei weitgehend redundante Klassen Firmenkunde und Privatkunde. Änderungen müssen doppelt erfolgen; zudem gelten kundenartspezifische Rabattregeln (3 % bzw. 5 % bei Erstbestellung).\n\nGefordert ist eine Lösung, die Gemeinsamkeiten nur einmal implementiert und Besonderheiten – insbesondere die Rabattregel – je Kundenart zulässt."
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
    "Wie lassen sich Gemeinsamkeiten einmalig implementieren und Besonderheiten je Kundenart erhalten?"
   ],
   "auftrag": [
    "Sie schreiben das Gemeinsame aller Kunden nur einmal. Dann bekommt jede Kundenart ihren eigenen Rabatt.",
    "Bauen Sie die Kundenverwaltung so um, dass das Gemeinsame von Firmenkunde und Privatkunde nur einmal programmiert ist, und lassen Sie jede Kundenart ihren Rabatt selbst berechnen.",
    "Implementieren Sie eine redundanzfreie Kundenverwaltung, in der jede Kundenart ihren Rabatt selbst berechnet."
   ],
   "fertig": [
    {
     "id": "12.1-E17",
     "t": "Das Gemeinsame von Firmenkunde und Privatkunde steht nur noch einmal im Code."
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
   "produkt": "Robuste Schulungsbuchung mit einem Buchungsfenster",
   "kurz": [
    "Die Schulungsbuchung stürzt bei Tippfehlern ab. Sie machen sie robust und bauen ein Fenster, das auf Klicks reagiert.",
    "Ziel der Reihe: eine Schulungsbuchung, die Tippfehler abfängt statt abzustürzen und über ein Fenster mit Auswahlliste und Schaltflächen bedient wird.",
    "Ziel der Reihe ist eine fehlertolerante Buchungsanwendung mit grafischer Oberfläche, die auf Benutzeraktionen reagiert."
   ],
   "lage": [
    "Frau Demir leitet die Schulungen bei wheresoft. Ihr Team nimmt Buchungen am Telefon an und tippt sie in ein kleines Programm. Das Programm fragt: „Wie viele Teilnehmende?“\n\nGestern hat eine Kollegin „drei“ statt 3 eingetippt. Das Programm ist abgestürzt. Die Buchung war weg. Der Kunde musste warten.\n\nFrau Demir wünscht sich: Das Programm soll bei Tippfehlern nicht abstürzen. Und es soll Fenster haben, wie andere Programme auch. Am liebsten ein Fenster, das offen bleibt, mit einem Knopf zum Buchen.",
    "Frau Demir leitet den Bereich Schulungen. Ihr Team nimmt Anmeldungen telefonisch entgegen und erfasst sie in einem kleinen Java-Programm, das im Terminal nach Schulung und Teilnehmerzahl fragt.\n\nGestern hat eine Kollegin bei der Teilnehmerzahl „drei“ statt 3 eingetippt – das Programm ist abgestürzt, die Eingaben waren verloren, und der Kunde am Telefon musste warten.\n\nFrau Demir wünscht sich zweierlei: Das Programm soll Tippfehler abfangen, statt abzustürzen, und es soll mit Fenstern und einer Auswahlliste bedient werden können – am besten in einem Buchungsfenster, das offen bleibt und auf Klicks reagiert.",
    "Die terminalbasierte Schulungsbuchung bricht bei ungültigen Eingaben mit einer Ausnahme ab. Gefordert sind eine Behandlung ungültiger Eingaben mit erneuter Abfrage, eine Bedienung über Fenster und schließlich eine Oberfläche, die dauerhaft geöffnet bleibt und auf Klicks reagiert."
   ],
   "material": [
    {
     "typ": "terminal",
     "titel": "So sah der Absturz aus",
     "x": "Wie viele Teilnehmende?\n> drei\nException in thread \"main\" java.lang.NumberFormatException: For input string: \"drei\""
    }
   ],
   "problem": [
    "Wie stürzt ein Programm bei Tippfehlern nicht ab? Und wie reagiert es auf Klicks?",
    "Wie reagiert ein Programm auf Tippfehler, ohne abzustürzen – und wie bekommt es ein Fenster, das auf Klicks reagiert?",
    "Wie werden Laufzeitfehler behandelt und grafische, ereignisgesteuerte Oberflächen umgesetzt?"
   ],
   "auftrag": [
    "Sie machen die Buchung sicher gegen Tippfehler. Dann bauen Sie Fenster und zum Schluss ein Fenster mit Schaltflächen.",
    "Machen Sie die Buchung robust gegen Tippfehler, bauen Sie eine Fensterversion mit Auswahlliste und zum Schluss ein Buchungsfenster, das auf Klicks reagiert.",
    "Machen Sie die Buchung fehlertolerant und setzen Sie eine Bedienung über Fenster um, abschließend mit einem dauerhaft geöffneten Buchungsfenster."
   ],
   "fertig": [
    {
     "id": "12.1-E19",
     "t": "Tippfehler werden abgefangen; das Programm fragt erneut."
    },
    {
     "id": "12.1-E20",
     "t": "Die Buchung läuft über Fenster mit Auswahlliste."
    },
    {
     "id": "12.1-E22",
     "t": "Das Buchungsfenster reagiert auf Klicks und meldet falsche Eingaben verständlich."
    }
   ]
  },
  "12.2-R5": {
   "titel": "Die Fuhrpark-Datenbank",
   "auftraggeber": "Verwaltung, Fuhrpark (Herr Schröder)",
   "produkt": "Entwurf der Fuhrpark-Datenbank: ER-Modell und Tabellen in der 3. Normalform",
   "kurz": [
    "Herr Schröder führt das Fahrtenbuch der Firmenwagen als lange Liste. Die Auswertung stimmt nicht. Sie planen eine Datenbank für den Fuhrpark.",
    "Herr Schröder aus der Verwaltung führt das Fahrtenbuch der Firmenfahrzeuge als Tabellenkalkulation – und seine Auswertung zählt plötzlich vier statt drei Fahrzeuge. Ziel der Reihe: ein sauberer Entwurf der Fuhrpark-Datenbank, vom ER-Modell bis zu Tabellen in der 3. Normalform."
   ],
   "lage": [
    "Die wheresoft GmbH hat drei Firmenfahrzeuge: einen VW ID.3, einen Škoda Octavia und einen Ford Transit. Der Vertrieb fährt damit zu Kunden, der Support liefert Kassen aus. Herr Schröder aus der Verwaltung kümmert sich um den Fuhrpark. Jede Fahrt trägt er in ein Fahrtenbuch ein. In jeder Zeile stehen Datum, Fahrzeug mit Kennzeichen und Modell, Name und Abteilung und die Kilometer.\n\nIm November will er wissen, wie viel jedes Fahrzeug gefahren ist. Die Auswertung zeigt vier Fahrzeuge. Der Transporter steht dreimal anders in der Liste: „Ford Transit“, „Ford Transit Custom“ und „K-WS12“ ohne Leerzeichen.\n\nHerr Okafor aus der Datenbankentwicklung sagt: „Wir bauen eine **Datenbank**. Vorher planen wir sie sauber. Dann steht jedes Fahrzeug nur einmal drin.“",
    "Die wheresoft GmbH unterhält drei Firmenfahrzeuge: einen VW ID.3, einen Škoda Octavia und einen Ford Transit. Der Vertrieb fährt damit zu Kundenterminen, der Support liefert Kassensysteme aus. Herr Schröder aus der Verwaltung betreut den Fuhrpark und führt das **Fahrtenbuch** als Tabellenkalkulation: Jede Zeile enthält Datum, Fahrzeug mit Kennzeichen und Modell, Fahrerin oder Fahrer mit Abteilung, Kilometer und Zweck.\n\nFür die Novemberabrechnung wertet er die Kilometer je Fahrzeug aus – und erhält vier Fahrzeuge. Der Transporter steht in drei Schreibweisen in der Liste. Hinzu kommen neue Wünsche: Wer darf welches Fahrzeug fahren? Wann war welches Fahrzeug in der Werkstatt?\n\nHerr Okafor aus der Datenbankentwicklung schlägt vor, eine **relationale Datenbank** zu entwerfen: „Erst der Plan, dann die Tabellen. Jede Angabe steht genau einmal drin.“"
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Fahrtenbuch November 2026 (Auszug)",
     "head": [
      "**fahrtnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**persnr**",
      "**name**",
      "**abteilung**",
      "**km**",
      "**zweck**"
     ],
     "rows": [
      [
       "501",
       "04.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "201",
       "Sabine Krüger",
       "Vertrieb",
       "46",
       "Kundentermin Bäckerei Hoffmann"
      ],
      [
       "502",
       "05.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "202",
       "Murat Aydın",
       "Support",
       "112",
       "Kassen ausliefern"
      ],
      [
       "503",
       "11.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "203",
       "Lena Vogt",
       "Vertrieb",
       "38",
       "Messe Köln"
      ],
      [
       "504",
       "18.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit Custom",
       "202",
       "Murat Aydın",
       "Support",
       "95",
       "Kassen ausliefern"
      ],
      [
       "505",
       "19.11.2026",
       "3",
       "K-WS12",
       "Ford Transit",
       "204",
       "Paul Richter",
       "Support",
       "60",
       "Installation Elektro Arslan"
      ]
     ]
    },
    {
     "typ": "mail",
     "von": "Herr Schröder, Verwaltung",
     "an": "Sie",
     "betreff": "Fuhrpark – was die Datenbank können soll",
     "text": [
      "Hallo,\n\ndas brauche ich:\n\n1. Jedes Fahrzeug und jede Person steht nur einmal drin.\n2. Ich sehe auf einen Blick, wer welche Fahrten gemacht hat.\n3. Ich weiß, wer welches Fahrzeug fahren darf – und seit wann.\n4. Jedes Fahrzeug hat eine Tankkarte.\n5. Die Werkstattaufträge kommen auch in die Datenbank.\n\nViele Grüße\nHerr Schröder",
      "Hallo,\n\nfür den Fuhrpark brauche ich Folgendes:\n\n1. Fahrzeuge und Mitarbeiter werden nur einmal gespeichert; Schreibfehler wie beim Transporter dürfen nicht mehr passieren.\n2. Zu jeder Fahrt ist klar, wer mit welchem Fahrzeug gefahren ist.\n3. Ich kann festhalten, wer welches Fahrzeug fahren darf und seit wann.\n4. Jedes Fahrzeug hat genau eine Tankkarte.\n5. Die Aufträge der Kfz-Service Brandt GmbH sollen ebenfalls in die Datenbank – ohne doppelte Angaben.\n\nViele Grüße\nHerr Schröder"
     ]
    }
   ],
   "problem": [
    "Wie plant man eine Datenbank, in der jede Angabe nur einmal steht?",
    "Wie entwirft man eine Datenbank so, dass jede Angabe genau einmal gespeichert ist und sich die Daten nicht widersprechen können?"
   ],
   "auftrag": [
    "Sie planen die Fuhrpark-Datenbank in fünf Schritten: Liste zerlegen, einen Plan zeichnen, klären, wie viele zu wie vielen gehören, Tabellen festlegen, eine unordentliche Liste in Ordnung bringen. Danach entwerfen Sie allein eine Datenbank für Frau Demir.",
    "Entwerfen Sie die Fuhrpark-Datenbank in fünf Schritten: doppelte Angaben finden und die Liste zerlegen, einen Plan der Daten und ihrer Zusammenhänge zeichnen, klären, wie viele zu wie vielen gehören, aus dem Plan Tabellen ableiten und eine unübersichtliche Liste schrittweise bereinigen. In der Abnahme entwerfen Sie eigenständig die Schulungsdatenbank für Frau Demir."
   ],
   "fertig": [
    {
     "id": "12.2-E01",
     "t": "Die Probleme des Fahrtenbuchs sind benannt; die Liste ist in Tabellen zerlegt."
    },
    {
     "id": "12.2-E02",
     "t": "Mitarbeiter, Fahrt und Fahrzeug stehen in einem Plan der Datenbank."
    },
    {
     "id": "12.2-E03",
     "t": "Für jede Beziehung ist geklärt, wie viele zu wie vielen gehören, auch bei „darf fahren“."
    },
    {
     "id": "12.2-E04",
     "t": "Aus dem Plan sind Tabellen mit Schlüsseln geworden."
    },
    {
     "id": "12.2-E05",
     "t": "Die Werkstattliste ist so zerlegt, dass keine vermeidbare doppelte Angabe bleibt."
    },
    {
     "id": "12.2-A5",
     "t": "Frau Demir hat den Entwurf der Schulungsdatenbank abgenommen."
    }
   ]
  },
  "12.2-R6": {
   "titel": "Die Schulungsdatenbank",
   "auftraggeber": "Personalentwicklung (Frau Demir)",
   "produkt": "Schulungsdatenbank: angelegt, gepflegt, abfragbar und mit Testfällen geprüft",
   "kurz": [
    "Frau Demir plant die Schulungen bei wheresoft. Der Plan für ihre Datenbank steht. Sie bauen die Datenbank mit SQL, pflegen die Daten und beantworten ihre Fragen.",
    "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Der Entwurf ihrer Datenbank ist abgenommen. Ziel der Reihe: die Schulungsdatenbank mit SQL anlegen, die Daten pflegen, Fragen mit Abfragen beantworten und alles mit Testfällen nachweisen."
   ],
   "lage": [
    "Frau Demir aus der Personalentwicklung plant die Schulungen bei wheresoft: Kurse wie „Datenschutz im Büro“ oder „SQL für Einsteiger“, die Räume dafür und wer welchen Kurs bucht. Bisher führt sie eine Liste. Herr Okafor hat für sie eine Datenbank geplant: vier Tabellen – raum, teilnehmer, kurs und buchung.\n\nJetzt wird gebaut. Dafür gibt es eine eigene Sprache: **SQL**. Sie arbeiten im SQL-Labor im Browser. Zuerst legen Sie die Tabellen an. Dann kommen neue Anmeldungen, ein Kurs zieht in einen anderen Raum, jemand sagt ab. Und Frau Demir hat Fragen: „Wer aus dem Vertrieb ist dabei?“ „Welche Kurse sind im Februar?“\n\nVor dem Start will Herr Okafor **Testfälle** sehen.",
    "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH – Kurse wie „Datenschutz im Büro“ oder „SQL für Einsteiger“, die Schulungsräume und die Buchungen der Mitarbeitenden. Bisher führt sie dafür eine Liste. Herr Okafor hat ihr eine relationale Datenbank mit den Tabellen raum, teilnehmer, kurs und buchung entworfen.\n\nJetzt wird die Datenbank mit **SQL** umgesetzt – direkt im SQL-Labor im Browser. Zuerst entstehen die Tabellen mit allen Schlüsseln. Danach ist der Alltag zu bewältigen: neue Anmeldungen, Raumwechsel, Stornierungen. Gleichzeitig hat Frau Demir Fragen an ihre Daten: Wer aus dem Vertrieb nimmt teil? Welche Kurse finden im Februar statt? Welcher Kurs hat noch keinen Raum?\n\nBevor die Datenbank in Betrieb geht, verlangt Herr Okafor **Testfälle**, die jede Anforderung mit einer SQL-Anweisung nachweisen."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Frau Demir, Personalentwicklung",
     "an": "Sie",
     "betreff": "Unsere Schulungsdatenbank",
     "text": [
      "Hallo,\n\ndas brauche ich:\n\n1. Die vier Tabellen sind mit allen Schlüsseln angelegt.\n2. Ich kann Anmeldungen eintragen, Kurse ändern und Absagen löschen.\n3. Ich bekomme Antworten auf meine Fragen, zum Beispiel: Wer aus dem Vertrieb ist dabei?\n4. Der Schulungsplan ist nach Datum sortiert, und ich finde Kurse auch mit einem Teil des Titels.\n5. Herr Okafor bekommt Testfälle für alles.\n\nViele Grüße\nFrau Demir",
      "Hallo,\n\nfür die Schulungsdatenbank brauche ich Folgendes:\n\n1. Die Tabellen raum, teilnehmer, kurs und buchung sind mit Primär- und Fremdschlüsseln angelegt.\n2. Anmeldungen, Raumwechsel und Stornierungen lassen sich eintragen – ohne versehentlich andere Daten zu treffen.\n3. Meine Fragen lassen sich mit Abfragen beantworten, z. B. welche Mitarbeitenden aus dem Vertrieb teilnehmen.\n4. Der Schulungsplan ist nach Beginn sortiert; Kurse finde ich auch über einen Teil des Titels oder einen Zeitraum.\n5. Für jede Anforderung gibt es einen Testfall in SQL.\n\nViele Grüße\nFrau Demir"
     ]
    }
   ],
   "problem": [
    "Wie baut man die Datenbank und stellt ihr Fragen?",
    "Wie setzt man den Entwurf mit SQL um, pflegt die Daten sicher und beantwortet Fragen der Fachabteilung mit Abfragen?"
   ],
   "auftrag": [
    "Sie bauen die Schulungsdatenbank in vier Schritten: Tabellen anlegen, Daten pflegen, abfragen, sortieren und suchen. Dann prüft Herr Okafor sie mit Testfällen.",
    "Setzen Sie die Schulungsdatenbank in vier Schritten um: Tabellen mit allen Schlüsseln anlegen, Daten eintragen, ändern und löschen, Frau Demirs Fragen mit Abfragen beantworten, Ergebnisse sortieren und gezielt suchen. In der Abnahme weisen Sie die Funktionsfähigkeit mit Testfällen nach."
   ],
   "fertig": [
    {
     "id": "12.2-E07",
     "t": "Die vier Tabellen sind mit allen Schlüsseln angelegt."
    },
    {
     "id": "12.2-E08",
     "t": "Anmeldungen, Änderungen und Absagen lassen sich eintragen."
    },
    {
     "id": "12.2-E09",
     "t": "Abfragen beantworten Frau Demirs Fragen."
    },
    {
     "id": "12.2-E10",
     "t": "Der Schulungsplan ist sortiert; Kurse lassen sich gezielt suchen."
    },
    {
     "id": "12.2-A6",
     "t": "Herr Okafor hat die Datenbank mit Testfällen abgenommen."
    }
   ]
  },
  "12.2-R7": {
   "titel": "Der Service-Monatsbericht",
   "auftraggeber": "Kundenservice (Herr Kaya) für die Geschäftsführung",
   "produkt": "Service-Monatsbericht November: geprüfte Abfragen mit Kennzahlen und Listen",
   "kurz": [
    "Herr Kaya leitet den Kundenservice. Die Geschäftsführung will jeden Monat einen Bericht mit Zahlen. Sie schreiben die Abfragen dafür.",
    "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Die Geschäftsführung erwartet jeden Monat einen Service-Monatsbericht. Ziel der Reihe: die Kennzahlen und Listen des Berichts mit SQL-Abfragen ermitteln und mit Testfällen absichern."
   ],
   "lage": [
    "Herr Kaya leitet den Kundenservice bei wheresoft. Wenn ein Kunde ein Problem hat – die Kasse hängt, der Drucker druckt nicht –, wird daraus ein **Ticket**. Jedes Ticket gehört zu einem Kunden. Meist kümmert sich ein Mitarbeiter darum.\n\nJeden Monat will die Geschäftsführung einen **Service-Monatsbericht**: Wie viele Tickets gab es? Wie lange hat die Bearbeitung gedauert? Welche Kunden melden sich oft? Wer im Team hat wie viel zu tun? Bisher zählt Herr Kaya das mit Strichlisten. Das dauert lange, und manchmal stimmt es nicht.\n\nDie Tickets stehen schon in einer Datenbank. Sie schreiben die Abfragen für den Bericht über den November. Am Ende prüft Herr Kaya Ihre Zahlen.",
    "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Jede Kundenanfrage – vom hängenden Kassensystem bis zum Netzwerkproblem – wird als **Ticket** erfasst, einem Kunden zugeordnet und meist einer Mitarbeiterin oder einem Mitarbeiter zur Bearbeitung übergeben.\n\nDie Geschäftsführung erwartet jeden Monat einen **Service-Monatsbericht**: Wie viele Tickets sind eingegangen, wie lange dauerte die Bearbeitung, welche Kunden melden sich besonders häufig, wie ist das Team ausgelastet – und wer fehlt in der Statistik? Bislang ermittelt Herr Kaya diese Zahlen mit Strichlisten; das ist zeitaufwendig und fehleranfällig.\n\nDie Servicedatenbank ist bereits gefüllt. Sie formulieren die Abfragen für den Bericht über den November und weisen in der Abnahme mit Testfällen nach, dass alle Zahlen stimmen."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Herr Kaya, Kundenservice",
     "an": "Sie",
     "betreff": "Service-Monatsbericht November",
     "text": [
      "Hallo,\n\nfür den Bericht an die Geschäftsführung brauche ich:\n\n1. Die Kennzahlen: Wie viele Tickets? Wie viele Minuten? Kürzestes und längstes Ticket?\n2. Die Zahlen je Kategorie, je Kunde und je Mitarbeiter.\n3. Listen mit Firmennamen statt Kundennummern.\n4. Auch die Kunden ohne Ticket und die Tickets ohne Bearbeiter.\n5. Testfälle, damit ich die Zahlen prüfen kann.\n\nViele Grüße\nHerr Kaya",
      "Hallo,\n\nfür den Service-Monatsbericht an die Geschäftsführung benötige ich:\n\n1. Kennzahlen des Monats: Anzahl der Tickets, gesamte und durchschnittliche Bearbeitungszeit, kürzestes und längstes Ticket.\n2. Aufschlüsselungen je Kategorie, je Kunde und je Mitarbeiter – mit der Möglichkeit, Gruppen zu filtern.\n3. Listen mit Firmennamen und Namen der Bearbeiter statt Nummern.\n4. Vollständigkeit: Auch Kunden ohne Ticket und noch nicht zugeordnete Tickets müssen sichtbar sein.\n5. Für jede Zahl einen Testfall, damit ich sie nachprüfen kann.\n\nViele Grüße\nHerr Kaya"
     ]
    }
   ],
   "problem": [
    "Wie macht man aus vielen Tickets wenige, richtige Zahlen?",
    "Wie verdichtet man Daten zu Kennzahlen, schlüsselt sie auf und verbindet Tabellen so, dass der Bericht vollständig und richtig ist?"
   ],
   "auftrag": [
    "Sie schreiben den Bericht in vier Schritten: Kennzahlen, Zahlen je Gruppe, Listen mit Namen, Listen mit allen Kunden. Dann prüft Herr Kaya ihn.",
    "Erstellen Sie den Bericht in vier Schritten: Kennzahlen des Monats, Zahlen je Kategorie, Kunde und Mitarbeiter, Listen mit Namen statt Nummern, vollständige Listen auch mit Kunden ohne Ticket. In der Abnahme weisen Sie die Richtigkeit mit Testfällen nach."
   ],
   "fertig": [
    {
     "id": "12.2-E11",
     "t": "Die Kennzahlen des Monats stehen."
    },
    {
     "id": "12.2-E12",
     "t": "Die Zahlen sind je Kategorie, Kunde und Mitarbeiter aufgeschlüsselt."
    },
    {
     "id": "12.2-E13",
     "t": "Die Listen zeigen Firmen und Bearbeiter mit Namen."
    },
    {
     "id": "12.2-E14",
     "t": "Auch Kunden ohne Ticket und Tickets ohne Bearbeiter sind im Bericht."
    },
    {
     "id": "12.2-A7",
     "t": "Herr Kaya hat den Monatsbericht mit Testfällen abgenommen."
    }
   ]
  }
 },
 "blatt": {
  "12.1-E07": {
   "neu": true,
   "tls": [
    "Frau Roth schreibt jede Woche eine neue Kontenliste. Jede Zeile tippt sie von Hand ab. Mal steht da „340 P.“, mal „340 Punkte“. Und einmal stand da 430 statt 340. Ein Kunde hat sich schon beschwert. Frau Roth fragt: „Geht das nicht automatisch? Jede Zeile soll gleich aussehen, zum Beispiel ‚Zweirad Brenner: 340 Punkte‘. Und die Zahl soll immer stimmen.“",
    "Frau Roth legt ihre Kontenübersicht auf den Tisch. Jede Woche tippt sie die Liste neu ab, Zeile für Zeile: „Mal schreibe ich ‚Punkte‘, mal ‚P.‘ – und einmal stand da 430 statt 340. Ein Kunde hat sich schon beschwert.“ Sie wünscht sich, dass jedes Konto immer im gleichen Format erscheint, zum Beispiel ‚Zweirad Brenner: 340 Punkte‘, und dass die Zahl stimmt, ohne dass jemand sie abtippt."
   ],
   "erkunden": [
    "Schauen Sie auf die Kontenliste. Was steht in jeder Zeile? Was ist bei jeder Zeile gleich?",
    "Welche Angaben hat jede Zeile der Kontenliste? Was ist in jeder Zeile gleich aufgebaut?"
   ],
   "frage": [
    "Wie bekommt jedes Konto eine Zeile, die immer gleich aussieht und die richtige Zahl zeigt?",
    "Wie sorgen wir dafür, dass jedes Konto immer im gleichen Format und mit dem richtigen Punktestand erscheint, ohne dass jemand die Zeile abtippt?"
   ],
   "weg": [
    "Wir schreiben die Methode anzeigen() und rufen sie am Objekt auf.",
    "Wir schreiben die Methode anzeigen() in der Klasse Bonuskonto und rufen sie im Testprogramm an jedem Objekt auf: k1.anzeigen();"
   ],
   "ideen": [
    "eine Vorlage für die Zeile",
    "ein Befehl, den jedes Konto kennt",
    "die Zeile einmal programmieren, oft benutzen"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Konten ausgegeben:",
    "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Café Morgenrot\", 120);\n        anzeigen();\n    }\n}",
    "q": "Java meldet „cannot find symbol – method anzeigen()“. Warum?",
    "a": "anzeigen() ist eine Methode der Klasse Bonuskonto. In BonusTest muss man sagen, welches Objekt sich anzeigen soll: `k1.anzeigen();`."
   },
   "kern": [
    "Eine Methode ist eine Fähigkeit eines Objekts. Man ruft sie so auf: k1.anzeigen();",
    "Eine Methode beschreibt eine Fähigkeit der Objekte einer Klasse. Sie wird an einem Objekt aufgerufen (`k1.anzeigen();`) und arbeitet mit dessen Attributwerten."
   ],
   "praes": {
    "1": "A4",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "public Bonuskonto(String kunde, int punkte)\n{\n    this.kunde = kunde;\n    this.punkte = punkte;\n}",
    "q": "Woran erkennen Sie, dass das ein Konstruktor ist? Was macht `this.punkte = punkte;`?",
    "a": "Er heißt wie die Klasse und hat keinen Rückgabetyp. `this.punkte = punkte;` speichert den Parameter punkte im Attribut punkte des neuen Objekts."
   }
  },
  "12.1-E08": {
   "neu": true,
   "tls": [
    "Die Konten zeigen sich jetzt selbst an. Aber Frau Roth rechnet noch mit dem Taschenrechner. Sie schreibt: „Ich muss mal 200 Punkte buchen, mal 25. Und Kunden fragen: Was sind meine Punkte in Euro wert?“ Das soll das Bonuskonto jetzt selbst können.",
    "Die Konten zeigen sich jetzt einheitlich an – doch Frau Roth bucht weiterhin mit dem Taschenrechner. Sie schreibt: „Ich muss mal 200 Punkte gutschreiben, mal 25, mal 100 einlösen. Und Kunden fragen ständig, was ihre Punkte in Euro wert sind.“ Beides soll das Bonuskonto jetzt selbst erledigen – für jede beliebige Punktzahl."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Roth",
     "text": [
      "**Buchungen dieser Woche:**\n– Zweirad Brenner: +200 (Schulung), −100 (Gutschein)\n– Café Morgenrot: +25 (Bestellung)\n\nWert: 10 Punkte = 1 Euro",
      "**Buchungen dieser Woche:**\n– Zweirad Brenner: 200 Punkte für eine Schulung gutschreiben, 100 Punkte für einen Gutschein einlösen\n– Café Morgenrot: 25 Punkte für eine Bestellung gutschreiben\n\nUmrechnung: 10 Punkte entsprechen 1 Euro."
     ]
    }
   ],
   "erkunden": [
    "Welche Buchung braucht eine Zahl von außen? Welche Frage braucht eine Antwort zurück?",
    "Welche Aufgaben brauchen einen Wert von außen, welche liefern ein Ergebnis zurück?"
   ],
   "frage": [
    "Wie kann das Konto jede Punktzahl buchen und Kunden sagen, was ihre Punkte wert sind?",
    "Wie bucht das Konto jede beliebige Punktzahl, und wie nennt es auf Nachfrage seinen Wert in Euro?"
   ],
   "weg": [
    "Wir schreiben Methoden mit Parametern und mit return.",
    "Wir schreiben eine Methode mit Parameter (gutschreiben) und eine mit Rückgabetyp und `return` (berechneWert)."
   ],
   "ideen": [
    "beim Aufruf die Anzahl mitgeben",
    "die Methode rechnet und gibt das Ergebnis zurück",
    "den Wert aus den Punkten berechnen"
   ],
   "fehler": {
    "x": "Diese Methode lässt sich nicht übersetzen:",
    "code": "public void berechneWert()\n{\n    return punkte / 10.0;\n}",
    "q": "Was meldet Java, und wie lautet die richtige Zeile?",
    "a": "Java meldet „incompatible types: unexpected return value“. Eine void-Methode darf keinen Wert zurückgeben. Richtig: `public double berechneWert()`."
   },
   "kern": [
    "Parameter bringen Werte in die Methode. Mit return liefert eine Methode ein Ergebnis.",
    "Parameter nehmen beim Aufruf die Argumente auf. Eine Methode mit Rückgabetyp liefert mit `return` ein Ergebnis an die Aufrufstelle."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}",
    "q": "Was bedeutet void? Was gibt `k.anzeigen();` für Café Morgenrot mit 120 Punkten aus?",
    "a": "void: Die Methode gibt nichts zurück. Ausgabe: `Café Morgenrot: 120 Punkte`."
   }
  },
  "12.1-E09": {
   "neu": true,
   "tls": [
    "Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst. Jetzt steht das Konto bei −180. Frau Roth ruft an: „Das darf nie wieder passieren! Und niemand soll einfach eine Zahl in ein Konto schreiben können.“ Heute sorgen Sie dafür, dass so etwas nicht mehr passieren kann.",
    "Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst – das Konto steht bei −180. Frau Roth ist verärgert: „Das darf nie wieder passieren. Und niemand soll den Punktestand einfach überschreiben können!“ Heute sorgen Sie dafür, dass das Bonuskonto so etwas gar nicht erst zulässt."
   ],
   "material": [
    {
     "typ": "code",
     "titel": "Frau Roths Buchung im Testprogramm",
     "code": "Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk3.einloesen(300);\nk3.anzeigen();      // Blumenhaus Thelen: -180 Punkte\nk3.punkte = 0;      // schnell \"repariert\""
    }
   ],
   "erkunden": [
    "Wie konnte das Konto ins Minus rutschen? Wer hätte es verhindern können?",
    "Wodurch konnte das Konto ins Minus rutschen, und an welcher Stelle hätte das Programm eingreifen müssen?"
   ],
   "frage": [
    "Wie schützen wir die Punkte vor falschen Werten?",
    "Wie verhindern wir, dass jemand die Punkte direkt ändert oder zu viel einlöst?"
   ],
   "weg": [
    "Wir machen die Attribute private und prüfen in einloesen mit if.",
    "Wir kapseln die Attribute mit private, schreiben Getter und prüfen in einloesen und im Setter jeden Wert."
   ],
   "ideen": [
    "Attribute verstecken",
    "vor dem Abziehen nachsehen, ob genug da ist",
    "nur bestimmte Methoden dürfen ändern"
   ],
   "fehler": {
    "x": "Dieser Getter lässt sich nicht übersetzen:",
    "code": "public void getPunkte()\n{\n    return punkte;\n}",
    "q": "Was ist falsch, und wie lautet die richtige Zeile?",
    "a": "Ein Getter liefert einen Wert, also darf der Rückgabetyp nicht `void` sein. Richtig: `public int getPunkte()`."
   },
   "kern": [
    "Attribute sind private. Von außen geht es nur über Methoden, und die prüfen die Werte.",
    "Datenkapselung: Attribute sind `private`, Zugriff von außen nur über Methoden (Getter, Setter, Buchungsmethoden), die unzulässige Werte ablehnen."
   ],
   "praes": {
    "1": "A4",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "public double berechneWert()\n{\n    return punkte / 10.0;\n}",
    "q": "Was liefert die Methode bei 345 Punkten? Was würde `punkte / 10` liefern?",
    "a": "34.5 – mit `punkte / 10` käme 34 heraus, weil Java zwei ganze Zahlen ganzzahlig teilt."
   }
  },
  "12.1-A2": {
   "neu": true,
   "tls": [
    "Heute ist Abnahme. Frau Roth kommt mit ihrer Liste. Sie prüft: Zeigt sich das Konto an? Bucht es richtig? Lehnt es zu hohe Einlösungen ab? Wenn alles stimmt, unterschreibt sie.",
    "Heute ist Abnahmetermin. Frau Roth prüft mit ihrer Checkliste, ob die Klasse Bonuskonto alles kann, was vereinbart war: einheitlich anzeigen, Punkte buchen, den Wert berechnen und zu hohe Einlösungen ablehnen. Danach stellt sie Rückfragen – und hat einen Änderungswunsch."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Katrin Roth, Marketing",
     "an": "Sie",
     "betreff": "Abnahme der Klasse Bonuskonto",
     "text": [
      "Hallo,\n\nich teste heute so:\n\n1. Konto Blumenhaus Thelen mit 120 Punkten anlegen und anzeigen.\n2. 300 Punkte einlösen. Das muss abgelehnt werden.\n3. 200 Punkte gutschreiben und dann 300 einlösen.\n4. Wert in Euro anzeigen. Ich erwarte 2.0 Euro.\n\nBitte erklären Sie mir danach den Code.\n\nViele Grüße\nKatrin Roth",
      "Guten Morgen,\n\nfür die Abnahme spiele ich diesen Fall durch:\n\n1. Konto Blumenhaus Thelen mit 120 Punkten anlegen und anzeigen.\n2. 300 Punkte einlösen – das muss abgelehnt werden.\n3. 200 Punkte gutschreiben, anschließend 300 Punkte einlösen.\n4. Den Wert in Euro anzeigen – erwartet sind 2.0 Euro.\n\nIm Anschluss möchte ich den Code so erklärt bekommen, dass auch eine Kollegin ihn pflegen kann.\n\nViele Grüße\nKatrin Roth"
     ]
    }
   ],
   "erkunden": [
    "Lesen Sie Frau Roths Testfall. Welche Methode wird bei jedem Schritt gebraucht?",
    "Ordnen Sie jedem Schritt aus Frau Roths Testfall die Methode zu, die ihn erledigt."
   ],
   "ideen": [
    "den Testfall Schritt für Schritt durchspielen",
    "vorher aufschreiben, was herauskommen muss",
    "den Code mit Fachwörtern erklären"
   ],
   "weg": [
    "Wir testen mit der Checkliste, sagen die Ausgabe voraus und erklären den Code.",
    "Wir prüfen jede Anforderung mit einem Test, sagen die Ausgabe von BonusTest voraus und übergeben die Klasse mit Erklärung."
   ],
   "fehler": {
    "x": "Bei der Abnahme zeigt das Programm einen falschen Wert:",
    "code": "public double berechneWert()\n{\n    return punkte / 10;\n}",
    "q": "Frau Roth erwartet bei 25 Punkten 2.5 Euro. Was kommt heraus, und warum?",
    "a": "Es kommt 2.0 heraus. `punkte / 10` teilt zwei ganze Zahlen, der Rest fällt weg. Richtig: `return punkte / 10.0;`."
   },
   "frage": [
    "Kann die Klasse Bonuskonto alles, was Frau Roth will?",
    "Erfüllt die Klasse Bonuskonto alle Anforderungen von Frau Roth?"
   ],
   "kern": [
    "Eine Klasse ist fertig, wenn sie alle Anforderungen erfüllt und man ihren Code erklären kann.",
    "Bei der Abnahme wird das Produkt gegen die vereinbarten Anforderungen geprüft; der Code muss für andere verständlich erklärt werden können."
   ],
   "praes": "A2",
   "cdt": {
    "code": "public void einloesen(int anzahl)\n{\n    if (anzahl <= punkte)\n    {\n        punkte = punkte - anzahl;\n    }\n}",
    "q": "Was passiert bei `k.einloesen(300);` mit 120 Punkten?",
    "a": "Nichts wird abgezogen, weil 300 nicht kleiner oder gleich 120 ist. Der Stand bleibt 120."
   }
  },
  "12.1-E10": {
   "neu": true,
   "tls": [
    "Café Morgenrot ruft an: „Unser Päckchen wog genau 2 kg. Warum haben wir 7,50 Euro bezahlt?“ Herr Nowak schaut in die Preisliste: Bis 2 kg kostet es 4,50 Euro. Er hat sich vertan. Heute bauen Sie die erste Regel: Bis 2 kg 4,50 Euro, sonst 7,50 Euro. Das Programm soll den richtigen Preis selbst finden.",
    "Das Café Morgenrot reklamiert: „Unser Päckchen wog genau 2,0 kg – warum wurden 7,50 Euro berechnet?“ Laut Preisliste kostet eine Sendung bis 2 kg nur 4,50 Euro. Herr Nowak hat sich an der Grenze vertan. Heute programmieren Sie die erste Regel: bis 2 kg 4,50 Euro, sonst 7,50 Euro. Das Programm soll den richtigen Preis selbst finden – auch genau an der Grenze."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Herr Nowak",
     "text": [
      "**Reklamation Café Morgenrot**\nGewicht: 2,0 kg\nberechnet: 7,50 €\nlaut Liste: bis 2 kg = 4,50 €",
      "**Reklamation Café Morgenrot**\nGewicht der Sendung: 2,0 kg\nberechnet: 7,50 €\nlaut Preisliste: bis 2 kg 4,50 €, darüber 7,50 €"
     ]
    }
   ],
   "erkunden": [
    "Welche zwei Fälle gibt es? Wo genau liegt die Grenze?",
    "Welche zwei Fälle unterscheidet die Regel, und zu welchem Fall gehört genau 2,0 kg?"
   ],
   "frage": [
    "Wie entscheidet ein Programm zwischen zwei Preisen?",
    "Wie lässt man ein Programm abhängig vom Gewicht zwischen zwei Preisen entscheiden – auch genau an der Grenze?"
   ],
   "weg": [
    "Wir schreiben eine Verzweigung mit if und else und testen die Grenze.",
    "Wir programmieren eine Verzweigung mit if und else in berechneKosten() und testen gezielt den Grenzwert."
   ],
   "ideen": [
    "wenn … dann … sonst",
    "eine Bedingung mit dem Gewicht",
    "genau an der Grenze testen"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Regel programmiert:",
    "code": "if (gewicht < 2)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}",
    "q": "Welche Sendung wird falsch berechnet? Wie lautet die richtige Bedingung?",
    "a": "Eine Sendung mit genau 2,0 kg kostet hier 7,50 Euro. „Bis 2 kg“ schließt 2 kg ein: `if (gewicht <= 2)`."
   },
   "kern": [
    "Mit if und else entscheidet ein Programm zwischen zwei Fällen. Grenzen testet man genau an der Grenze.",
    "Eine Verzweigung mit if und else führt abhängig von einer Bedingung genau einen von zwei Zweigen aus. Grenzwerte testet man auf, unter und über der Grenze."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "public String getEmpfaenger()\n{\n    return empfaenger;\n}",
    "q": "Was liefert die Methode? Woran erkennen Sie das?",
    "a": "Einen Text (String), nämlich den Wert des Attributs empfaenger. Das zeigen der Rückgabetyp String und return."
   }
  },
  "12.1-E11": {
   "neu": true,
   "tls": [
    "Die Regel für 2 kg stimmt jetzt. Aber Herrn Nowaks Preisliste hat vier Stufen. Und dazu kommen Express und Abholung. Zweirad Brenner schickt 8 kg Express. Was kostet das? Heute bauen Sie die ganze Preisliste ein.",
    "Die Grenze bei 2 kg stimmt jetzt – doch Herrn Nowaks Preisliste hat vier Gewichtsstufen, und dazu kommen die Versandarten Express und Abholung. Zweirad Brenner möchte 8 kg per Express verschicken. Heute bilden Sie die vollständige Preisliste im Programm ab."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Herrn Nowaks Preisliste",
     "head": [
      "Gewicht",
      "Standard"
     ],
     "rows": [
      [
       "bis 2 kg",
       "4,50 €"
      ],
      [
       "bis 10 kg",
       "7,50 €"
      ],
      [
       "bis 31,5 kg",
       "12,00 €"
      ],
      [
       "darüber",
       "45,00 €"
      ]
     ]
    },
    {
     "typ": "notiz",
     "von": "Herr Nowak",
     "text": [
      "Express: plus 7,50 €. Abholung: kostet nichts.",
      "Versandart Express: Zuschlag 7,50 €. Abholung im Lager: keine Versandkosten."
     ]
    }
   ],
   "erkunden": [
    "Wie viele Fälle gibt es beim Gewicht? Wie viele bei der Versandart?",
    "Wie viele Fälle unterscheidet die Gewichtsstaffel, wie viele die Versandart – und wie unterscheiden sich diese Fälle?"
   ],
   "frage": [
    "Wie bringt man vier Preisstufen und drei Versandarten ins Programm?",
    "Wie lassen sich mehr als zwei Fälle übersichtlich programmieren – für Gewichtsbereiche und für feste Versandarten?"
   ],
   "weg": [
    "Wir nutzen else if für die Stufen und switch für die Versandart.",
    "Wir programmieren die Staffel mit else if und die Versandart mit switch-case und testen jede Grenze."
   ],
   "ideen": [
    "mehrere if hintereinander",
    "von der kleinsten Grenze aufwärts prüfen",
    "für jede Versandart einen Fall"
   ],
   "fehler": {
    "x": "Mit diesem switch kostet Express plötzlich nichts:",
    "code": "switch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n    case \"A\":\n        kosten = 0;\n        break;\n}",
    "q": "Warum kostet eine Express-Sendung 0 Euro?",
    "a": "Nach dem Express-Zuschlag fehlt `break;`. Java läuft in `case \"A\"` weiter und setzt die Kosten auf 0."
   },
   "kern": [
    "else if prüft Stufen der Reihe nach. switch wählt einen von mehreren festen Werten aus. Nach jedem case steht break.",
    "Mehrfachverzweigungen: else if prüft Bedingungen der Reihe nach (die erste wahre entscheidet), switch-case vergleicht einen Wert mit festen Fällen; break beendet den jeweiligen Fall."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "if (gewicht <= 2)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}",
    "q": "Was liefert der Code bei 2.0 kg und bei 2.1 kg?",
    "a": "4.5 bei 2.0 kg (2.0 <= 2 ist wahr), 7.5 bei 2.1 kg."
   }
  },
  "12.1-E12": {
   "neu": true,
   "tls": [
    "Herr Nowak muss das Programm für jede Sendung neu starten. Das nervt. Und als er aus Versehen 0 kg eintippt, rechnet das Programm trotzdem. Er wünscht sich: Das Menü kommt immer wieder, bis er „Ende“ wählt. Und bei einem falschen Gewicht fragt das Programm noch einmal.",
    "Herr Nowak muss das Programm für jede Sendung neu starten – an einem Tag mit 40 Sendungen ist das mühsam. Außerdem hat er versehentlich 0 kg eingetippt, und das Programm hat trotzdem gerechnet. Er wünscht sich ein Menü, das so lange erscheint, bis er „Ende“ wählt – und ein Programm, das ungültige Gewichte gar nicht erst annimmt."
   ],
   "erkunden": [
    "Was soll immer wieder passieren? Wann soll es aufhören?",
    "Welche Teile des Programms sollen sich wiederholen, und woran erkennt das Programm, wann es aufhören soll?"
   ],
   "frage": [
    "Wie kann Herr Nowak viele Sendungen nacheinander berechnen, ohne neu zu starten? Und wie verhindert das Programm 0 kg?",
    "Wie berechnet Herr Nowak viele Sendungen nacheinander, ohne das Programm neu zu starten – und wie weist das Programm ein Gewicht wie 0 kg zurück?"
   ],
   "weg": [
    "Wir bauen ein Menü mit do-while und eine Prüfung mit while.",
    "Wir programmieren das Menü mit do-while (fußgesteuert) und die Eingabeprüfung mit while (kopfgesteuert)."
   ],
   "ideen": [
    "das Menü immer wieder anzeigen",
    "so lange fragen, bis die Eingabe stimmt",
    "eine Zahl für „Ende“"
   ],
   "fehler": {
    "x": "Diese Eingabeprüfung hängt sich auf:",
    "code": "double gewicht = sc.nextDouble();\nwhile (gewicht <= 0);\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}",
    "q": "Warum hängt das Programm bei einer Eingabe von 0?",
    "a": "Das Semikolon nach `while (gewicht <= 0)` beendet die Schleife sofort – ihr Rumpf ist leer. Die Bedingung bleibt wahr, die Schleife läuft endlos. Ohne Semikolon gehört der Block zur Schleife."
   },
   "kern": [
    "while prüft vorher und läuft vielleicht gar nicht. do-while prüft nachher und läuft mindestens einmal.",
    "while ist kopfgesteuert (Prüfung vor dem Durchlauf), do-while fußgesteuert (mindestens ein Durchlauf). Im Rumpf muss sich die Bedingung ändern können, sonst entsteht eine Endlosschleife."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "switch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n        break;\n    default:\n        break;\n}",
    "q": "Was passiert bei art = \"S\"? Wozu dient break?",
    "a": "Bei \"S\" greift default, die Kosten bleiben gleich. break beendet den switch, damit Java nicht in den nächsten Fall weiterläuft."
   }
  },
  "12.1-E12b": {
   "neu": true,
   "tls": [
    "Das Autohaus Ruhrblick bestellt vier Kassensysteme. Jedes kommt in ein eigenes Paket. Letztes Mal hatte ein Paket kein Etikett. Herr Nowak möchte: Das Programm druckt genau so viele Etiketten, wie Pakete da sind.",
    "Das Autohaus Ruhrblick hat vier Kassensysteme bestellt, jedes kommt in ein eigenes Paket. Beim letzten Mal war ein Paket nicht beschriftet. Herr Nowak wünscht sich, dass das Programm für jede Sendung genau so viele Etiketten druckt, wie Pakete verschickt werden."
   ],
   "erkunden": [
    "Wie oft soll das Etikett gedruckt werden? Wissen Sie das vorher?",
    "Wie oft muss gedruckt werden, und steht diese Zahl schon vor dem Drucken fest?"
   ],
   "frage": [
    "Wie druckt ein Programm genau n Etiketten?",
    "Wie wiederholt man eine Anweisung genau so oft, wie es Pakete gibt?"
   ],
   "weg": [
    "Wir nutzen eine for-Schleife, die bis zur Anzahl zählt.",
    "Wir programmieren eine Zählschleife mit for, die von 1 bis zur Paketanzahl zählt."
   ],
   "ideen": [
    "mitzählen",
    "von 1 bis zur Anzahl",
    "die Anzahl als Parameter"
   ],
   "fehler": {
    "x": "Mit dieser Methode fehlt immer ein Etikett:",
    "code": "for (int i = 1; i < anzahl; i++)\n{\n    System.out.println(\"Paket \" + i + \" von \" + anzahl);\n}",
    "q": "Warum werden bei 4 Paketen nur 3 Etiketten gedruckt?",
    "a": "Bei i = 4 ist `i < 4` falsch, die Schleife endet vorher. Richtig: `i <= anzahl`."
   },
   "kern": [
    "Steht die Anzahl vorher fest, nimmt man for: Start, Bedingung, Schritt.",
    "Die Zählschleife for eignet sich, wenn die Anzahl der Durchläufe vorher feststeht; ihr Kopf enthält Start, Bedingung und Schritt."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "int wahl;\ndo\n{\n    wahl = sc.nextInt();\n}\nwhile (wahl != 0);",
    "q": "Wie oft läuft die Schleife mindestens? Wann endet sie?",
    "a": "Mindestens einmal, weil do-while erst am Ende prüft. Sie endet, wenn 0 eingegeben wird."
   }
  },
  "12.1-A3": {
   "neu": true,
   "tls": [
    "Heute ist Abnahme. Herr Nowak testet den Versandkostenrechner: Stimmen die Preise an jeder Grenze? Kommt das Menü immer wieder? Werden falsche Gewichte abgelehnt? Dann stellt er Fragen.",
    "Heute ist Abnahmetermin. Herr Nowak prüft mit seiner Checkliste, ob der Versandkostenrechner alles kann, was vereinbart war: richtige Preise an jeder Grenze, Express und Abholung, ein Menü bis „Ende“, die Prüfung ungültiger Gewichte und den Etikettendruck. Danach stellt er Rückfragen – und hat einen Änderungswunsch."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Piotr Nowak, Versand",
     "an": "Sie",
     "betreff": "Abnahme Versandkostenrechner",
     "text": [
      "Hallo,\n\nich teste heute:\n1. 2 kg Standard, 10 kg Express, 31,5 kg Standard, 40 kg Abholung.\n2. Ich tippe 0 kg ein. Das Programm muss neu fragen.\n3. Das Menü muss wiederkommen, bis ich 0 wähle.\n4. Für 2 Pakete will ich 2 Etiketten.\n\nViele Grüße\nPiotr Nowak",
      "Hallo,\n\nfür die Abnahme prüfe ich:\n1. die Grenzen: 2 kg Standard, 10 kg Express, 31,5 kg Standard, 40 kg Abholung,\n2. die Eingabe 0 kg – das Programm muss erneut fragen,\n3. das Menü – es muss wiederkommen, bis ich 0 wähle,\n4. den Etikettendruck für eine Sendung mit 2 Paketen.\n\nViele Grüße\nPiotr Nowak"
     ]
    }
   ],
   "erkunden": [
    "Welcher Testfall prüft welche Anforderung?",
    "Ordnen Sie jedem Testfall von Herrn Nowak die Anforderung zu, die er überprüft."
   ],
   "frage": [
    "Kann der Versandkostenrechner alles, was Herr Nowak will?",
    "Erfüllt der Versandkostenrechner alle Anforderungen von Herrn Nowak?"
   ],
   "weg": [
    "Wir testen mit Grenzwerten, sagen die Ausgabe voraus und erklären den Code.",
    "Wir testen gezielt mit Grenzwerten, sagen die Ausgabe von VersandTest voraus und übergeben das Produkt mit Erklärung."
   ],
   "ideen": [
    "jede Grenze testen",
    "vorher aufschreiben, was herauskommen muss",
    "Fachwörter benutzen"
   ],
   "fehler": {
    "x": "Bei der Abnahme kostet 10 kg Express plötzlich 19.5 Euro:",
    "code": "if (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (gewicht < 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= 31.5)\n{\n    kosten = 12.0;\n}",
    "q": "Wo steckt der Fehler?",
    "a": "`gewicht < 10` ist bei genau 10 kg falsch, darum greift die nächste Stufe (12.0 + 7.5 = 19.5). Richtig: `gewicht <= 10`."
   },
   "kern": [
    "Ein Programm ist fertig, wenn es alle Anforderungen erfüllt – auch an den Grenzen – und man den Code erklären kann.",
    "Bei der Abnahme wird das Produkt gegen die vereinbarten Anforderungen geprüft, besonders an den Grenzwerten; Verzweigungen und Schleifen werden fachgerecht erklärt."
   ],
   "praes": {
    "1": "A2",
    "2": "A4",
    "3": "A4"
   },
   "cdt": {
    "code": "for (int i = 1; i <= 3; i++)\n{\n    System.out.println(\"Paket \" + i);\n}",
    "q": "Was gibt die Schleife aus?",
    "a": "Paket 1, Paket 2, Paket 3 – je in einer Zeile."
   }
  },
  "12.1-E13": {
   "neu": true,
   "tls": [
    "Herr Lindner zeigt auf seine Liste: „Scantec steht hier zweimal. Einmal mit Bielefeld, einmal mit Gütersloh. Was stimmt denn jetzt?“ Der Lieferant ist umgezogen. Geändert wurde aber nur eine Zeile. Heute sorgen Sie dafür, dass so ein Widerspruch nicht mehr entstehen kann.",
    "Herr Lindner zeigt auf seine Bestandsliste: „Scantec steht hier zweimal – einmal mit Bielefeld, einmal mit Gütersloh. Was stimmt denn nun?“ Der Lieferant ist umgezogen, geändert wurde aber nur eine Zeile. Heute sorgen Sie dafür, dass so ein Widerspruch im Programm gar nicht erst entstehen kann."
   ],
   "erkunden": [
    "Suchen Sie in der Liste: Welche Angaben stehen mehrmals da? Wo widersprechen sie sich?",
    "Welche Lieferantendaten stehen in der Liste mehrfach, und wo widersprechen sie sich?"
   ],
   "frage": [
    "Wie sorgen wir dafür, dass eine neue Adresse nur an einer Stelle geändert werden muss?",
    "Wie bilden wir Artikel und Lieferanten so ab, dass eine Adressänderung nur an einer Stelle nötig ist?"
   ],
   "weg": [
    "Wir legen eine Klasse Lieferant an und geben jedem Artikel ein Attribut vom Typ Lieferant.",
    "Wir zeichnen die Assoziation im Klassendiagramm, legen die Klasse Lieferant an und geben dem Artikel ein Attribut `private Lieferant lieferant;`."
   ],
   "ideen": [
    "den Lieferanten nur einmal speichern",
    "im Artikel nur auf den Lieferanten zeigen",
    "eine Lieferantennummer statt der Daten"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied den Artikel erzeugt:",
    "code": "Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, \"Scantec GmbH\");",
    "q": "Java meldet „incompatible types: String cannot be converted to Lieferant“. Warum?",
    "a": "Der Konstruktor erwartet ein Lieferant-Objekt, keinen Text. Erst den Lieferanten erzeugen: `Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");`, dann `new Artikel(2001, \"Barcode-Scanner\", 8, l1)`."
   },
   "kern": [
    "Ein Artikel kennt seinen Lieferanten über ein Attribut vom Typ Lieferant.",
    "Eine Assoziation ist eine Beziehung zwischen Klassen: im Code ein Attribut vom Typ der anderen Klasse, im Diagramm eine Linie mit Multiplizitäten."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "for (int i = 1; i <= anzahl; i++)\n{\n    System.out.println(\"Paket \" + i + \" von \" + anzahl);\n}",
    "q": "Wie oft läuft die Schleife bei anzahl = 3? Welche Werte nimmt i an?",
    "a": "Dreimal; i ist 1, 2, 3 (danach 4, dann endet die Schleife)."
   }
  },
  "12.1-E21": {
   "neu": true,
   "tls": [
    "Herr Lindner fragt: „Wie viele Thermorollen gehen eigentlich pro Tag raus?“ Er hat die Warenausgänge von Montag bis Freitag notiert. Für jeden Tag eine eigene Variable? Für ein ganzes Jahr wären das über 250 Variablen. Das muss einfacher gehen.",
    "Herr Lindner möchte wissen, wie viele Thermorollen pro Tag das Lager verlassen, an welchem Tag am meisten los war und an wie vielen Tagen es mehr als 10 Stück waren. Er hat die Warenausgänge von Montag bis Freitag notiert – mit Ihrem bisherigen Wissen bräuchten Sie fünf Variablen, für ein ganzes Jahr über 250. Das muss einfacher gehen."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Warenausgänge Thermorollen, KW 50",
     "head": [
      "**Tag**",
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
     ],
     "rows": [
      [
       "**Stück**",
       "12",
       "7",
       "15",
       "4",
       "9"
      ]
     ]
    }
   ],
   "erkunden": [
    "Wie viele Werte sind es? Haben alle denselben Datentyp?",
    "Wie viele Werte sind es, und welchen Datentyp haben sie? Was ist für Herrn Lindners Fragen zu tun?"
   ],
   "frage": [
    "Wie speichert man viele Werte auf einmal?",
    "Wie speichert man viele gleichartige Werte, ohne für jeden eine eigene Variable anzulegen – und rechnet trotzdem mit allen?"
   ],
   "weg": [
    "Wir legen ein Array an und durchlaufen es mit for.",
    "Wir legen ein Array `int[]` an, greifen über den Index zu und berechnen mit `for` und `length` Summe, Durchschnitt, Maximum und Anzahl."
   ],
   "ideen": [
    "eine Reihe von Fächern mit Nummern",
    "alle Werte in einen Behälter",
    "eine Schleife über alle"
   ],
   "fehler": {
    "x": "Diese Schleife bricht mit einem Fehler ab:",
    "code": "int[] ausgaenge = {12, 7, 15, 4, 9};\nfor (int i = 0; i <= ausgaenge.length; i++)\n{\n    System.out.println(ausgaenge[i]);\n}",
    "q": "Welche Meldung erscheint, und warum?",
    "a": "ArrayIndexOutOfBoundsException: Bei `i <= length` greift die Schleife zuletzt auf ausgaenge[5] zu. Den Index 5 gibt es nicht. Richtig: `i < ausgaenge.length`."
   },
   "kern": [
    "Ein Array speichert viele Werte. Der Index beginnt bei 0.",
    "Ein Array speichert mehrere Werte desselben Typs; Zugriff über den Index ab 0, Durchlauf mit for von 0 bis length − 1."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "System.out.println(a1.getLieferant().getFirma());",
    "q": "Was passiert hier Schritt für Schritt?",
    "a": "a1.getLieferant() liefert das Lieferant-Objekt des Artikels, an dem getFirma() aufgerufen wird. Ausgegeben wird der Firmenname."
   }
  },
  "12.1-E15": {
   "neu": true,
   "tls": [
    "Jede Woche nimmt wheresoft neue Artikel ins Sortiment. Ein Array hat aber eine feste Länge. Herr Lindner sagt: „Ich weiß doch nicht, wie viele Artikel es nächstes Jahr sind!“ Heute bauen Sie ein Lager, in das beliebig viele Artikel passen.",
    "Jede Woche kommen neue Artikel ins Sortiment – ein Array mit fester Länge ist da schnell voll. „Ich weiß doch heute nicht, wie viele Artikel wir nächstes Jahr führen“, sagt Herr Lindner. Heute bauen Sie ein Lager, in das beliebig viele Artikel passen und das den Gesamtbestand ausrechnet."
   ],
   "erkunden": [
    "Was muss das Lager heute können? Wie rechnet man den Gesamtbestand aus?",
    "Welche Funktionen braucht das Lager heute? Wie ergibt sich der Gesamtbestand aus den einzelnen Artikeln?"
   ],
   "frage": [
    "Wie speichert man beliebig viele Artikel?",
    "Wie speichert ein Programm beliebig viele Artikel und rechnet mit allen?"
   ],
   "weg": [
    "Wir benutzen eine ArrayList und for-each.",
    "Wir legen die Klasse Lager mit einer `ArrayList<Artikel>` an und durchlaufen sie mit for-each."
   ],
   "ideen": [
    "eine Liste ohne feste Länge",
    "jeden neuen Artikel hinten anhängen",
    "alle Bestände addieren"
   ],
   "fehler": {
    "x": "Beim ersten `hinzufuegen` stürzt das Programm ab (NullPointerException):",
    "code": "private ArrayList<Artikel> artikelListe;\n\npublic Lager()\n{\n}",
    "q": "Was fehlt?",
    "a": "Die Liste wird nie erzeugt; `artikelListe` ist null. Im Konstruktor fehlt `artikelListe = new ArrayList<Artikel>();`."
   },
   "kern": [
    "Eine `ArrayList` wächst mit. Die `for-each`-Schleife geht jeden Artikel durch.",
    "Eine ArrayList speichert beliebig viele Objekte (add, size, get); for-each durchläuft alle Einträge ohne Index."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}",
    "q": "Warum beginnt summe bei 0, und warum steht < statt <=?",
    "a": "0 ist der neutrale Startwert für eine Summe. Mit <= würde auf ausgaenge[length] zugegriffen, den es nicht gibt."
   }
  },
  "12.1-E16": {
   "neu": true,
   "tls": [
    "Ein Lieferschein kommt: „5 × Artikel 2001“. Herr Lindner will den Warenausgang buchen. Das Lager muss den Artikel also finden. Und es soll eine Nachbestellliste machen, damit nie wieder ein Kunde auf einen Etikettendrucker wartet.",
    "Auf dem Lieferschein steht „5 × Artikel 2001“. Herr Lindner will den Warenausgang buchen – dafür muss das Lager den Artikel über seine Nummer **finden** und den Bestand **ändern**. Danach möchte er je Lieferant eine Nachbestellliste, damit nie wieder ein Kunde auf einen Etikettendrucker warten muss."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Lieferscheine vom 14.12.2026 (Auszug)",
     "head": [
      "**Lieferschein**",
      "**Art.-Nr.**",
      "**Menge**"
     ],
     "rows": [
      [
       "LS 4711",
       "2001",
       "5"
      ],
      [
       "LS 4712",
       "2099",
       "1"
      ]
     ]
    }
   ],
   "erkunden": [
    "Welcher Artikel gehört zum ersten Lieferschein? Was ist mit dem zweiten?",
    "Welcher Artikel gehört zu welchem Lieferschein? Was fällt bei Artikel 2099 auf?"
   ],
   "frage": [
    "Wie findet das Programm einen Artikel?",
    "Wie findet das Programm einen Artikel über seine Nummer – und was passiert, wenn es ihn nicht gibt?"
   ],
   "weg": [
    "Wir schreiben eine Suche und prüfen auf null.",
    "Wir schreiben `suche(int artikelnr)` mit for-each, `auslagern(int artikelnr, int menge)` mit null-Prüfung und eine gefilterte Nachbestellliste."
   ],
   "ideen": [
    "jeden Artikel ansehen, bis die Nummer passt",
    "melden, wenn es die Nummer nicht gibt",
    "nur knappe Artikel eines Lieferanten zeigen"
   ],
   "fehler": {
    "x": "Diese Suche findet nur den ersten Artikel:",
    "code": "for (Artikel a : artikelListe)\n{\n    if (a.getArtikelnr() == artikelnr)\n    {\n        return a;\n    }\n    return null;\n}",
    "q": "Warum?",
    "a": "`return null;` steht in der Schleife: Passt der erste Artikel nicht, endet die Methode sofort. Es gehört hinter die Schleife."
   },
   "kern": [
    "Suchen: jeden Artikel prüfen. Nichts gefunden: null.",
    "Lineare Suche prüft jedes Element; bei Treffer wird es zurückgegeben, sonst null. Vor der Benutzung prüft man auf null."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "cdt": {
    "code": "for (Artikel a : artikelListe)\n{\n    if (a.istKnapp())\n    {\n        anzahl = anzahl + 1;\n    }\n}",
    "q": "Was zählt diese Schleife?",
    "a": "Die Artikel, die knapp sind (weniger als 5 Stück). Für jeden knappen Artikel wird anzahl um 1 erhöht."
   }
  },
  "12.1-A4": {
   "neu": true,
   "tls": [
    "Heute prüft Herr Lindner die Lagerverwaltung. Er bucht Warenausgänge, vertippt sich absichtlich und will eine Nachbestellliste sehen.",
    "Heute ist Abnahme: Herr Lindner bucht Warenausgänge, vertippt sich absichtlich bei einer Nummer, lässt sich Gesamtbestand und Nachbestellliste zeigen – und hat danach einen Änderungswunsch."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Jonas Lindner, Lager und Einkauf",
     "an": "Sie",
     "betreff": "Abnahme Lagerverwaltung",
     "text": [
      "Hallo,\n\nich teste:\n1. Gesamtbestand der Artikel 2001, 2002, 2003: 51 Stück\n2. Warenausgang 5 × 2001 buchen: danach 46 Stück\n3. Warenausgang zu Artikel 2099: muss gemeldet werden\n4. Nachbestellliste Printwerk AG\n\nJonas Lindner",
      "Hallo,\n\nfür die Abnahme teste ich:\n1. den Gesamtbestand der Artikel 2001, 2002 und 2003 (erwartet: 51 Stück),\n2. das Buchen des Warenausgangs 5 × 2001 (danach erwartet: 46 Stück),\n3. einen Warenausgang zum nicht vorhandenen Artikel 2099 (muss gemeldet werden),\n4. die Nachbestellliste für Printwerk AG.\n\nViele Grüße\nJonas Lindner"
     ]
    }
   ],
   "erkunden": [
    "Was erwartet Herr Lindner bei jedem Test? Rechnen Sie vorher.",
    "Welche Ergebnisse erwartet Herr Lindner? Prüfen Sie seine Zahlen nach."
   ],
   "frage": [
    "Kann die Lagerverwaltung alles, was vereinbart war?",
    "Erfüllt die Lagerverwaltung alle vereinbarten Anforderungen – auch bei Tippfehlern?"
   ],
   "weg": [
    "Wir testen, rechnen nach und erklären den Code.",
    "Wir testen mit Herrn Lindners Fällen, rechnen nach, erklären den Code und setzen einen Änderungswunsch um."
   ],
   "ideen": [
    "jeden Testfall ausprobieren",
    "die Bestände nachrechnen"
   ],
   "fehler": {
    "x": "Ein Azubi erklärt: „Im Artikel ist der Lieferant gespeichert.“",
    "code": "private Lieferant lieferant;",
    "q": "Was ist an der Erklärung ungenau?",
    "a": "Gespeichert ist ein Verweis auf das Lieferant-Objekt, keine Kopie. Mehrere Artikel verweisen auf denselben Lieferanten – deshalb wirkt eine Änderung überall."
   },
   "kern": [
    "Die Lagerverwaltung verwaltet Artikel mit ihren Lieferanten.",
    "Die Lagerverwaltung verbindet Artikel über Assoziationen mit ihren Lieferanten und verwaltet sie in einer ArrayList mit Summe, Suche und Filter."
   ],
   "praes": {
    "1": "A3",
    "2": "A2",
    "3": "A2"
   },
   "cdt": {
    "code": "Artikel a = suche(artikelnr);\nif (a != null)\n{\n    a.auslagern(menge);\n}",
    "q": "Warum ist die if-Abfrage nötig?",
    "a": "suche liefert null, wenn es die Nummer nicht gibt. Ohne Prüfung käme es bei a.auslagern(menge) zu einer NullPointerException."
   }
  },
  "12.1-E14": {
   "neu": true,
   "tls": [
    "Frau Yıldız ist neu im Entwicklungsteam. Sie soll die Lagerverwaltung weiterentwickeln. „Was passiert eigentlich bei auslagern(2001, 5)?“, fragt sie. Sie zeichnen es ihr auf.",
    "Frau Yıldız ist neu im Entwicklungsteam und soll die Lagerverwaltung weiterentwickeln. „Was passiert eigentlich alles bei lager.auslagern(2001, 5)?“, fragt sie. Statt ihr den ganzen Code vorzulesen, wollen Sie ihr den Ablauf aufzeichnen – so, dass sie auf einen Blick sieht, wer wann wen aufruft."
   ],
   "erkunden": [
    "Welche Objekte machen bei auslagern(2001, 5) mit?",
    "Welche Objekte sind beteiligt, und welche Methoden rufen sie nacheinander auf?"
   ],
   "frage": [
    "Wie zeigt man, wer wann wen aufruft?",
    "Wie stellt man den Ablauf zwischen Objekten übersichtlich dar?"
   ],
   "weg": [
    "Wir lesen und ordnen Sequenzdiagramme.",
    "Wir lesen das Sequenzdiagramm zu auslagern(2001, 5), ordnen die Pfeile zu gesamtBestand() und übersetzen ein Diagramm in Code."
   ],
   "ideen": [
    "Pfeile zwischen Objekten",
    "oben die Objekte, nach unten die Zeit"
   ],
   "fehler": {
    "x": "So hat jemand das Diagramm begonnen:",
    "code": "Kasten oben: „Lager“ (nicht unterstrichen, ohne Objektnamen)",
    "q": "Was ist falsch?",
    "a": "Im Sequenzdiagramm stehen Objekte, keine Klassen: „lager : Lager“, unterstrichen."
   },
   "kern": [
    "Ein Sequenzdiagramm zeigt den Ablauf zwischen Objekten.",
    "Ein Sequenzdiagramm zeigt Objekte mit Lebenslinien und ihre Methodenaufrufe und Rückgaben in zeitlicher Reihenfolge."
   ],
   "praes": {
    "1": "A1",
    "2": "A3",
    "3": "A3"
   },
   "cdt": {
    "code": "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n}",
    "q": "Welche Methoden werden nacheinander aufgerufen?",
    "a": "Erst suche(artikelnr) beim Lager selbst (dabei getArtikelnr() bei den Artikeln), dann auslagern(menge) beim gefundenen Artikel."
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
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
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
    "x": "Java meldet: „Firmenkunde is not abstract and does not override abstract method berechneRabattProzent()“:",
    "code": "public class Firmenkunde extends Kunde\n{\n    public double berechneRabatt()\n    {\n        return 3;\n    }\n}",
    "q": "Was ist falsch?",
    "a": "Der Methodenname stimmt nicht mit der abstrakten Methode überein (berechneRabatt statt berechneRabattProzent). Die abstrakte Methode ist also nicht überschrieben."
   },
   "kern": [
    "Jede Unterklasse schreibt ihre eigene Rabattregel.",
    "Unterklassen überschreiben geerbte Methoden mit gleichem Kopf. Eine abstrakte Methode zwingt jede Unterklasse dazu. Beim Aufruf entscheidet das Objekt, welche Version läuft (Polymorphie).",
    "Überschreiben und abstrakte Methoden ermöglichen Polymorphie: Die Implementierung wird zur Laufzeit anhand der Objektklasse gewählt."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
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
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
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
    "x": "Java meldet „incompatible types: String cannot be converted to int“:",
    "code": "int teilnehmer = JOptionPane.showInputDialog(\"Wie viele?\");",
    "q": "Warum?",
    "a": "showInputDialog liefert immer Text. Richtig: `String eingabe = JOptionPane.showInputDialog(\"Wie viele?\"); int teilnehmer = Integer.parseInt(eingabe);` – mit try/catch."
   },
   "kern": [
    "JOptionPane zeigt Fenster. Eingaben kommen als Text.",
    "JOptionPane bietet Eingabe-, Auswahl- und Meldungsfenster. Eingaben kommen als Text (oder null) zurück und müssen umgewandelt und geprüft werden.",
    "Dialoge liefern String-Werte bzw. null; Konvertierung und Ausnahmebehandlung bleiben erforderlich."
   ],
   "praes": {
    "1": "A3",
    "2": "A3",
    "3": "A4"
   },
   "cdt": {
    "code": "try\n{\n    teilnehmer = Integer.parseInt(eingabe);\n    ok = true;\n}\ncatch (NumberFormatException e)\n{\n    System.out.println(\"Bitte eine ganze Zahl.\");\n}",
    "q": "Was passiert bei „3“, was bei „drei“?",
    "a": "Bei „3“: teilnehmer = 3, ok = true. Bei „drei“: Ausnahme, Hinweis wird ausgegeben, ok bleibt false."
   }
  },
  "12.2-E01": {
   "neu": true,
   "tls": [
    "Herr Schröder zeigt seine Auswertung: „Wir haben drei Fahrzeuge. Warum stehen hier vier?“ Der Transporter steht dreimal anders in der Liste. Heute finden Sie heraus, warum – und wie man es besser macht.",
    "Herr Schröder legt seine Novemberauswertung vor: „Wir haben drei Fahrzeuge – warum stehen hier vier?“ Der Transporter ist im Fahrtenbuch in drei Schreibweisen eingetragen. Heute untersuchen Sie, wie doppelt gespeicherte Angaben zu Widersprüchen führen, und zerlegen die Liste in Tabellen."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Auswertung November",
     "head": [
      "**Fahrzeug laut Liste**",
      "**km im November**"
     ],
     "rows": [
      [
       "K-WS 101 · VW ID.3",
       "84"
      ],
      [
       "K-WS 12 · Ford Transit",
       "112"
      ],
      [
       "K-WS 12 · Ford Transit Custom",
       "95"
      ],
      [
       "K-WS12 · Ford Transit",
       "60"
      ]
     ]
    }
   ],
   "erkunden": [
    "Suchen Sie im Fahrtenbuch: Welche Angaben stehen mehrmals da? Wo passen sie nicht zusammen?",
    "Welche Angaben stehen im Fahrtenbuch mehrfach, und an welchen Stellen widersprechen sie sich?"
   ],
   "frage": [
    "Warum stimmt die Auswertung nicht?",
    "Warum führen mehrfach gespeicherte Angaben zu Widersprüchen – und wie vermeidet man sie?"
   ],
   "weg": [
    "Wir finden die doppelten Angaben und verteilen die Liste auf drei Tabellen.",
    "Wir benennen Redundanz und Anomalien und zerlegen das Fahrtenbuch in die Tabellen fahrt, fahrzeug und mitarbeiter mit Schlüsseln."
   ],
   "ideen": [
    "jedes Fahrzeug nur einmal aufschreiben",
    "eine Nummer für jedes Fahrzeug",
    "eine Liste für Fahrzeuge, eine für Fahrten"
   ],
   "fehler": {
    "x": "Ein Teammitglied schlägt vor, das Fahrtenbuch so zu lassen und nur besser aufzupassen:",
    "code": "fahrt (fahrtnr, datum, kennzeichen, modell, name, abteilung, km)",
    "q": "Warum löst das das Problem nicht?",
    "a": "Kennzeichen, Modell, Name und Abteilung stehen weiter bei jeder Fahrt. Jede Änderung muss an vielen Stellen gemacht werden – vergisst man eine, widersprechen sich die Daten wieder (Änderungsanomalie)."
   },
   "kern": [
    "Steht eine Angabe mehrfach da, können sich die Daten widersprechen. Darum steht jede Angabe nur einmal in einer eigenen Tabelle.",
    "Redundanz (mehrfach gespeicherte Angaben) führt zu Anomalien und Inkonsistenz. Eine Datenbank verteilt die Angaben auf Tabellen und verbindet sie über Schlüssel."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A7"
   },
   "cdt": {
    "code": "Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nArtikel a2 = new Artikel(2004, \"Handscanner\", 12, l1);\nl1.setOrt(\"Gütersloh\");",
    "q": "Wie viele Stellen ändern sich durch setOrt? Was hat das mit dem Fahrtenbuch zu tun?",
    "a": "Nur eine – das Lieferant-Objekt l1. Beide Artikel verweisen darauf. Genau das will auch die Datenbank: Jede Angabe steht einmal, andere verweisen darauf."
   }
  },
  "12.2-E02": {
   "neu": true,
   "tls": [
    "Die Liste ist zerlegt. Herr Okafor sagt: „Bevor wir Tabellen bauen, zeichnen wir einen Plan.“ Auf dem Plan soll man sehen, welche Daten es gibt und wie sie zusammenhängen.",
    "Das Fahrtenbuch ist in Tabellen zerlegt – doch wie hängen sie zusammen? „Bevor wir eine einzige Tabelle anlegen, zeichnen wir einen Plan“, sagt Herr Okafor. Auf dem Plan soll das ganze Team sehen, welche Daten es gibt und wie Mitarbeiter, Fahrt und Fahrzeug zusammenhängen."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Herrn Okafor",
     "text": [
      "**Was wir wissen:**\n– Ein Mitarbeiter hat persnr, Name und Abteilung.\n– Eine Fahrt hat fahrtnr, Datum, km und Zweck.\n– Ein Mitarbeiter unternimmt viele Fahrten.\n– Jede Fahrt unternimmt genau ein Mitarbeiter.",
      "**Fachliche Regeln:**\n– Ein Mitarbeiter wird durch persnr, Name und Abteilung beschrieben.\n– Eine Fahrt hat fahrtnr, Datum, Kilometer und Zweck.\n– Ein Mitarbeiter kann beliebig viele Fahrten unternehmen.\n– Jede Fahrt wird von genau einem Mitarbeiter unternommen."
     ]
    }
   ],
   "erkunden": [
    "Welche Wörter in der Notiz sind „Dinge“? Welche sind Eigenschaften?",
    "Welche Begriffe der Notiz beschreiben Dinge, welche ihre Eigenschaften, welche eine Beziehung?"
   ],
   "frage": [
    "Wie zeichnet man den Plan einer Datenbank?",
    "Wie stellt man dar, welche Daten es gibt und wie sie zusammenhängen?"
   ],
   "weg": [
    "Wir zeichnen ein ER-Diagramm mit Rechtecken, Ellipsen und einer Raute.",
    "Wir zeichnen ein ER-Diagramm in vier Schritten und bestimmen die Kardinalität mit zwei Fragen."
   ],
   "ideen": [
    "Kästchen für die Dinge",
    "Linien zwischen den Kästchen",
    "an die Linie schreiben, wie viele"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Kardinalität eingetragen:",
    "code": "Mitarbeiter  n ── unternimmt ── 1  Fahrt",
    "q": "Was ist falsch?",
    "a": "Die Kardinalitäten sind vertauscht. Ein Mitarbeiter unternimmt viele Fahrten – das n gehört zu Fahrt. Jede Fahrt hat genau einen Mitarbeiter – die 1 gehört zu Mitarbeiter."
   },
   "kern": [
    "Ein ER-Diagramm zeigt Dinge, Eigenschaften und Beziehungen.",
    "Das ER-Diagramm zeigt Entitätstypen (Rechteck), Attribute (Ellipse) und Beziehungen (Raute) mit Kardinalitäten wie 1:n."
   ],
   "praes": {
    "1": "A3",
    "2": "A4",
    "3": "A6"
   },
   "cdt": {
    "code": "public class Artikel\n{\n    private int nummer;\n    private String bezeichnung;\n    private Lieferant lieferant;\n}",
    "q": "Was davon wäre im ER-Diagramm ein Entitätstyp, was ein Attribut, was eine Beziehung?",
    "a": "Artikel (und Lieferant) sind Entitätstypen, nummer und bezeichnung Attribute. Das Attribut lieferant ist die Beziehung zwischen Artikel und Lieferant."
   }
  },
  "12.2-E03": {
   "neu": true,
   "tls": [
    "Herr Schröder fragt: „Wer darf eigentlich welches Fahrzeug fahren?“ Sabine Krüger darf zwei Fahrzeuge fahren. Den Transporter dürfen zwei Personen fahren. Auch das soll in den Plan.",
    "„Wer darf eigentlich welches Fahrzeug fahren – und seit wann?“, fragt Herr Schröder. Sabine Krüger darf zwei Fahrzeuge fahren, den Transporter dürfen zwei Personen fahren. Mit 1:n lässt sich das nicht darstellen. Und auch das Datum „seit“ muss irgendwo in den Plan."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Fahrberechtigungen (von Hand notiert)",
     "head": [
      "**Mitarbeiter**",
      "**darf fahren**",
      "**seit**"
     ],
     "rows": [
      [
       "Sabine Krüger",
       "VW ID.3",
       "01.03.2025"
      ],
      [
       "Sabine Krüger",
       "Škoda Octavia",
       "01.03.2025"
      ],
      [
       "Murat Aydın",
       "Ford Transit",
       "15.06.2024"
      ],
      [
       "Lena Vogt",
       "VW ID.3",
       "01.09.2026"
      ],
      [
       "Paul Richter",
       "Ford Transit",
       "10.10.2026"
      ]
     ]
    }
   ],
   "erkunden": [
    "Wie viele Fahrzeuge darf eine Person fahren? Wie viele Personen ein Fahrzeug?",
    "Bestimmen Sie für Mitarbeiter und Fahrzeug beide Richtungen: Wie viele … je …? Wohin gehört das Datum „seit“?"
   ],
   "frage": [
    "Wie zeigt der Plan, wer welches Fahrzeug fahren darf – und seit wann?",
    "Wie stellt man im Plan dar, wer welches Fahrzeug fahren darf – und wohin gehört das Datum „seit“?"
   ],
   "weg": [
    "Wir bestimmen die Kardinalität mit zwei Fragen und hängen „seit“ an die Raute.",
    "Wir unterscheiden 1:1, 1:n und n:m mit zwei Fragen, zeichnen das Gesamtmodell des Fuhrparks und modellieren „seit“ als Beziehungsattribut."
   ],
   "ideen": [
    "in beide Richtungen „viele“",
    "das Datum gehört zu beiden zusammen",
    "eine eigene Liste der Berechtigungen"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied „seit“ modelliert:",
    "code": "Mitarbeiter (persnr, name, abteilung, seit)",
    "q": "Warum passt „seit“ hier nicht?",
    "a": "Sabine Krüger darf zwei Fahrzeuge fahren – eventuell seit verschiedenen Tagen. Beim Mitarbeiter ist aber nur ein Datum möglich. „seit“ hängt von Mitarbeiter **und** Fahrzeug ab und gehört an die Beziehung."
   },
   "kern": [
    "Es gibt 1:1, 1:n und n:m. Zwei Fragen zeigen, welche es ist.",
    "Die Kardinalität (1:1, 1:n, n:m) ergibt sich aus zwei Fragen in beide Richtungen. Angaben, die von beiden Seiten abhängen, sind Beziehungsattribute."
   ],
   "praes": {
    "1": "A2",
    "2": "A3",
    "3": "A6"
   },
   "cdt": {
    "code": "ArrayList<Artikel> liste = new ArrayList<Artikel>();\nliste.add(a1);\nliste.add(a2);",
    "q": "Ein Lager hat viele Artikel. Welche Kardinalität hätte Lager – Artikel, wenn jeder Artikel in genau einem Lager liegt?",
    "a": "1:n – ein Lager hat viele Artikel, jeder Artikel liegt in genau einem Lager. In Java steht dafür die ArrayList im Lager."
   }
  },
  "12.2-E04": {
   "neu": true,
   "tls": [
    "Das ER-Modell ist fertig. Aber die Datenbank kennt keine Rauten, nur Tabellen. Herr Okafor fragt: „Wo kommt ‚seit‘ hin?“ Heute machen Sie aus dem Plan Tabellen.",
    "Das ER-Modell des Fuhrparks steht. Eine Datenbank speichert aber keine Rechtecke und Rauten, sondern nur Tabellen. „Wo landet eigentlich ‚seit‘?“, fragt Herr Okafor. Heute machen Sie aus dem Plan Tabellen."
   ],
   "material": [],
   "erkunden": [
    "Welche Teile hat das ER-Modell? Was davon könnte eine Tabelle werden?",
    "Welche Elemente enthält das ER-Modell, und wie könnten sie in Tabellen abgebildet werden?"
   ],
   "frage": [
    "Wie wird aus dem ER-Modell eine Tabelle?",
    "Wie wird aus dem ER-Modell des Fuhrparks eine Datenbank aus Tabellen – und wo landet „seit“?"
   ],
   "weg": [
    "Wir wenden drei Regeln an: Entitätstyp, 1:n, n:m.",
    "Wir wenden drei Regeln an (Entitätstyp → Tabelle, 1:n → Fremdschlüssel auf der n-Seite, n:m → eigene Tabelle) und schlagen über Fremdschlüssel nach."
   ],
   "ideen": [
    "jedes Rechteck eine Tabelle",
    "die Nummer der anderen Tabelle mitspeichern",
    "für „darf fahren“ eine eigene Tabelle"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Beziehung Fahrt – Fahrzeug umgesetzt:",
    "code": "fahrzeug (fahrzeugnr, kennzeichen, modell, ↑fahrtnr)",
    "q": "Was ist falsch?",
    "a": "Der Fremdschlüssel steht auf der 1-Seite. Ein Fahrzeug hat viele Fahrten – in eine Spalte passt nur eine fahrtnr. Richtig: fahrzeugnr als Fremdschlüssel in fahrt."
   },
   "kern": [
    "Jeder Entitätstyp wird eine Tabelle. Bei 1:n geht der Fremdschlüssel zu den Vielen. n:m bekommt eine eigene Tabelle.",
    "Drei Regeln: Entitätstyp → Tabelle mit Primärschlüssel; 1:n → Fremdschlüssel auf der n-Seite; n:m → eigene Tabelle mit beiden Schlüsseln und den Beziehungsattributen."
   ],
   "praes": {
    "1": "A2",
    "2": "A3",
    "3": "A6"
   },
   "cdt": {
    "code": "Artikel a = lager.suche(2004);\nSystem.out.println(a.getLieferant().getOrt());",
    "q": "Über welchen Weg kommt das Programm an den Ort des Lieferanten?",
    "a": "suche liefert den Artikel, getLieferant() den verknüpften Lieferanten, getOrt() dessen Ort. In der Datenbank geht das genauso über den Fremdschlüssel."
   }
  },
  "12.2-E05": {
   "neu": true,
   "tls": [
    "Die Werkstatt schickt alle Aufträge in einer Liste. Der Ölwechsel steht zweimal mit Preis drin. Jetzt wird er teurer. Heute bringen Sie die Liste Schritt für Schritt in Ordnung.",
    "Die Kfz-Service Brandt GmbH schickt alle Werkstattaufträge in einer einzigen Liste – mehrere Leistungen in einem Feld, Preise und Fahrzeugdaten mehrfach. Ausgerechnet jetzt wird der Ölwechsel teurer. Heute bringen Sie die Liste Schritt für Schritt in Ordnung."
   ],
   "material": [
    {
     "typ": "tabelle",
     "titel": "Werkstattliste der Kfz-Service Brandt GmbH",
     "head": [
      "**auftragsnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**leistungen**"
     ],
     "rows": [
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)"
      ],
      [
       "7002",
       "20.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "L2 Inspektion 240.00 (1×)"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)"
      ]
     ]
    }
   ],
   "erkunden": [
    "Was ist an der Werkstattliste anders als an einer guten Tabelle?",
    "Welche Felder enthalten mehrere Werte, welche Angaben stehen mehrfach in der Liste?"
   ],
   "frage": [
    "Wie bringt man die Liste Schritt für Schritt in Ordnung?",
    "Wie prüft man eine Tabelle systematisch und zerlegt sie, bis keine vermeidbare Redundanz mehr bleibt?"
   ],
   "weg": [
    "Wir gehen drei Prüffragen durch: 1., 2. und 3. Normalform.",
    "Wir prüfen mit den Fragen der 1., 2. und 3. Normalform und zerlegen die Liste in auftrag, leistung, auftragsposition und fahrzeug."
   ],
   "ideen": [
    "eine Zeile pro Leistung",
    "Preise nur einmal speichern",
    "Fahrzeugdaten wieder in die Tabelle fahrzeug"
   ],
   "fehler": {
    "x": "So hat ein Teammitglied die Positionen gespeichert:",
    "code": "leistung (leistungsnr, bezeichnung, preis, menge)",
    "q": "Was ist falsch?",
    "a": "Die Menge hängt nicht nur von der Leistung ab, sondern auch vom Auftrag (Wie oft in **diesem** Auftrag?). Sie gehört in auftragsposition (↑auftragsnr, ↑leistungsnr, menge)."
   },
   "kern": [
    "1. NF: ein Wert pro Feld. 2. NF: alles hängt vom ganzen Schlüssel ab. 3. NF: nichts hängt von einem anderen Nicht-Schlüssel ab.",
    "Normalisierung: 1. NF – atomare Werte; 2. NF – volle Abhängigkeit vom Primärschlüssel; 3. NF – keine transitiven Abhängigkeiten."
   ],
   "praes": {
    "1": "A2",
    "2": "A4",
    "3": "A7"
   },
   "cdt": {
    "code": "fahrt (fahrtnr, datum, km, zweck, ↑persnr, ↑fahrzeugnr)",
    "q": "Welche Regel steckt hinter den zwei Fremdschlüsseln?",
    "a": "Regel 2: Mitarbeiter – Fahrt und Fahrzeug – Fahrt sind 1:n. Der Fremdschlüssel geht jeweils zu den Vielen, also in fahrt."
   }
  },
  "12.2-A5": {
   "neu": true,
   "tls": [
    "Abnahme: Frau Demir aus der Personalentwicklung plant die Schulungen in einer Liste. Sie entwerfen allein eine Datenbank dafür und erklären ihr, warum sie besser ist.",
    "Abnahme: Frau Demir aus der Personalentwicklung verwaltet die Schulungen bisher in einer Liste – mit allen bekannten Problemen. Sie entwerfen eigenständig die Schulungsdatenbank, vom ER-Modell bis zur 3. Normalform, und begründen ihr gegenüber Redundanzfreiheit und Konsistenz. In Reihe 6 wird diese Datenbank gebaut."
   ],
   "material": [],
   "erkunden": [
    "Was ist an Frau Demirs Liste schlecht?",
    "Welche Probleme der Liste kennen Sie schon aus dem Fahrtenbuch und der Werkstattliste?"
   ],
   "frage": [
    "Wie entwerfe ich allein eine Datenbank?",
    "Wie gehe ich beim Datenbankentwurf eigenständig von der Liste bis zur 3. Normalform vor?"
   ],
   "weg": [
    "Wir gehen die Schritte der Reihe durch und prüfen mit der Checkliste.",
    "Wir analysieren die Liste, erstellen das ER-Modell, leiten das Relationenmodell ab und prüfen es mit der Checkliste."
   ],
   "ideen": [
    "in den Schritten der Reihe vorgehen",
    "mit der Checkliste prüfen"
   ],
   "fehler": {
    "x": "Ein Entwurf:",
    "code": "kurs (kursnr, titel, beginn, tage, raumnr, teilnehmernr)",
    "q": "Was stimmt nicht?",
    "a": "Teilnehmer – Kurs ist n:m. Mit teilnehmernr in kurs kann ein Kurs nur einen Teilnehmer haben. Die Buchungen brauchen eine eigene Tabelle buchung (↑kursnr, ↑teilnehmernr, gebucht_am)."
   },
   "kern": [
    "Ein guter Entwurf speichert jede Angabe einmal.",
    "Ein Datenbankentwurf ist gut, wenn jede Angabe genau einmal gespeichert ist (redundanzfrei) und die Tabellen über Schlüssel widerspruchsfrei verbunden sind (konsistent)."
   ],
   "praes": {
    "1": "A2",
    "2": "A4",
    "3": "A6"
   }
  },
  "12.2-E07": {
   "neu": true,
   "tls": [
    "Herr Okafor zeigt das Relationenmodell der Schulungsdatenbank: „Der Plan steht. Aber die Datenbank ist noch leer.“ Heute legen Sie die Tabellen mit SQL an.",
    "Herr Okafor legt das abgenommene Relationenmodell der Schulungsdatenbank auf den Tisch: „Der Plan steht – aber die Datenbank ist noch leer. Und sie soll falsche Daten später selbst abweisen.“ Heute setzen Sie das Modell mit SQL um: Tabellen, Datentypen, Primär- und Fremdschlüssel."
   ],
   "material": [],
   "erkunden": [
    "Schauen Sie aufs Relationenmodell. Welche Tabelle hat keinen Fremdschlüssel?",
    "Welche Tabellen haben Fremdschlüssel, und was folgt daraus für die Reihenfolge?"
   ],
   "frage": [
    "Wie legt man die Tabellen mit SQL an?",
    "Wie wird aus dem Relationenmodell eine echte Datenbank, die falsche Daten selbst abweist?"
   ],
   "weg": [
    "Wir schreiben CREATE TABLE im SQL-Labor.",
    "Wir schreiben CREATE TABLE mit Datentypen, PRIMARY KEY, NOT NULL und FOREIGN KEY – in der richtigen Reihenfolge."
   ],
   "ideen": [
    "erst die Tabellen ohne Fremdschlüssel",
    "für jede Spalte einen Typ festlegen",
    "Schlüssel gleich mit anlegen"
   ],
   "fehler": {
    "x": "Das SQL-Labor meldet einen Fehler:",
    "code": "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);",
    "q": "Was fehlt?",
    "a": "Nach PRIMARY KEY in Zeile 2 fehlt das Komma. Spalten werden durch Kommas getrennt."
   },
   "kern": [
    "Mit CREATE TABLE legt man eine Tabelle an: Spalten, Datentypen und Schlüssel.",
    "CREATE TABLE legt Struktur, Datentypen und Integritätsbedingungen fest: PRIMARY KEY, NOT NULL und FOREIGN KEY … REFERENCES."
   ],
   "praes": {
    "1": "A2",
    "2": "A4",
    "3": "A7"
   },
   "cdt": {
    "code": "kurs (kursnr, titel, kategorie, beginn, tage, kosten, ↑raumnr)",
    "q": "Was bedeuten Unterstreichung und Pfeil?",
    "a": "kursnr ist der Primärschlüssel (unterstrichen), raumnr ein Fremdschlüssel auf die Tabelle raum (↑)."
   }
  },
  "12.2-E08": {
   "neu": true,
   "tls": [
    "Die Tabellen stehen. Jetzt kommt der Alltag: Jana Krause meldet sich an, ein Kurs zieht um, Paul Richter sagt ab. Heute pflegen Sie die Daten.",
    "Die Tabellen stehen und sind gefüllt – jetzt kommt der Alltag: Jana Krause meldet sich neu an, ein Kurs zieht in einen größeren Raum, Paul Richter storniert. Heute pflegen Sie die Daten – und zwar so, dass nichts Falsches mitgeändert wird."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Demir",
     "text": [
      "**Heute zu erledigen:**\n– Jana Krause (Personal) anmelden\n– Kurs 306 in Raum 2.14\n– Software-Kurse 10 % teurer\n– Absage Kevin Neumann, Kurs 305",
      "**Änderungen für heute:**\n– Neue Teilnehmerin Jana Krause (Personal), Buchung für Kurs 306\n– Kurs 306 zieht in den Schulungsraum 2.14\n– Alle Software-Kurse werden um 10 % teurer\n– Kevin Neumann storniert Kurs 305"
     ]
    }
   ],
   "erkunden": [
    "Was kommt dazu, was ändert sich, was fällt weg?",
    "Ordnen Sie Frau Demirs Notiz: Was wird eingefügt, was geändert, was gelöscht?"
   ],
   "frage": [
    "Wie ändert man Daten, ohne etwas kaputtzumachen?",
    "Wie pflegt man Datensätze gezielt, ohne versehentlich andere zu treffen?"
   ],
   "weg": [
    "Wir nutzen INSERT, UPDATE und DELETE – immer mit WHERE.",
    "Wir nutzen INSERT INTO, UPDATE … SET … WHERE und DELETE FROM … WHERE und prüfen die Bedingung vorher."
   ],
   "ideen": [
    "neue Zeile anhängen",
    "nur bestimmte Zeilen ändern",
    "vorher schauen, welche Zeilen betroffen sind"
   ],
   "fehler": {
    "x": "So wollte ein Teammitglied Paul Richters Absage eintragen:",
    "code": "DELETE FROM buchung\nWHERE kursnr = 307;",
    "q": "Was geht schief?",
    "a": "Es werden alle Buchungen für Kurs 307 gelöscht – auch die von Murat Aydın. Richtig: WHERE kursnr = 307 AND teilnehmernr = 204."
   },
   "kern": [
    "INSERT fügt ein, UPDATE ändert, DELETE löscht. WHERE bestimmt, welche Zeilen betroffen sind.",
    "INSERT INTO fügt Datensätze ein, UPDATE … SET ändert und DELETE FROM löscht – jeweils begrenzt durch die WHERE-Bedingung. Primär- und Fremdschlüssel verhindern fehlerhafte Daten."
   ],
   "praes": {
    "1": "A2",
    "2": "A5",
    "3": "A7"
   },
   "cdt": {
    "code": "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);",
    "q": "Was passiert, wenn man einen Raum ohne Bezeichnung einfügen will?",
    "a": "Die Datenbank lehnt ihn ab: bezeichnung ist NOT NULL, also ein Pflichtfeld."
   }
  },
  "12.2-E09": {
   "neu": true,
   "tls": [
    "Frau Demir hat Fragen: „Wer aus dem Vertrieb ist dabei? Welche Kurse dauern lange?“ Heute holen Sie die Antworten aus der Datenbank.",
    "Die Daten sind gepflegt – jetzt kommen Frau Demirs Fragen: „Wer aus dem Vertrieb ist als Teilnehmer erfasst? Welche Kurse dauern mindestens zwei Tage? Welche Kommunikationskurse sind günstig?“ Heute holen Sie genau die Antworten aus der Datenbank, die Frau Demir braucht."
   ],
   "material": [],
   "erkunden": [
    "Welche Tabelle, welche Spalten und welche Zeilen brauchen Sie für Frau Demirs erste Frage?",
    "Zerlegen Sie Frau Demirs Fragen: Welche Tabelle, welche Spalten, welche Bedingung?"
   ],
   "frage": [
    "Wie stellt man der Datenbank eine Frage?",
    "Wie formuliert man eine Abfrage, die genau die gewünschten Spalten und Zeilen liefert?"
   ],
   "weg": [
    "Wir schreiben SELECT … FROM … WHERE.",
    "Wir formulieren Abfragen mit SELECT (Projektion), FROM und WHERE (Selektion) und verknüpfen Bedingungen mit AND und OR."
   ],
   "ideen": [
    "nur die nötigen Spalten zeigen",
    "nur passende Zeilen zeigen",
    "zwei Bedingungen verbinden"
   ],
   "fehler": {
    "x": "Diese Abfrage liefert zu viel:",
    "code": "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR 'Sicherheit';",
    "q": "Was ist falsch?",
    "a": "Nach OR steht keine vollständige Bedingung. Richtig: WHERE kategorie = 'Recht' OR kategorie = 'Sicherheit'."
   },
   "kern": [
    "SELECT wählt Spalten, WHERE wählt Zeilen.",
    "Eine Abfrage wählt mit SELECT Spalten aus (Projektion) und mit WHERE Zeilen (Selektion); AND verlangt beide Bedingungen, OR mindestens eine."
   ],
   "praes": {
    "1": "A2",
    "2": "A5",
    "3": "A7"
   },
   "cdt": {
    "code": "UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';",
    "q": "Wie viele Zeilen ändert die Anweisung, und was steht danach bei Kurs 305?",
    "a": "2 Zeilen (301 und 305). Kurs 305 kostet danach 264,00 Euro."
   }
  },
  "12.2-E10": {
   "neu": true,
   "tls": [
    "Frau Demir will den Schulungsplan nach Datum sortiert. Und sie sucht einen Kurs mit „für“ im Titel. Heute sortieren und suchen Sie gezielt.",
    "Frau Demir möchte den Schulungsplan nach Beginn sortiert aushängen. Außerdem sucht sie einen Kurs, von dem sie nur noch weiß, dass „für“ im Titel steht – und sie will wissen, für welche Kurse noch kein Raum feststeht. Heute sortieren Sie Ergebnisse und suchen nach Mustern, Bereichen und leeren Feldern."
   ],
   "material": [],
   "erkunden": [
    "Welche Frage braucht eine Sortierung, welche eine Suche?",
    "Welche von Frau Demirs Fragen lässt sich mit = nicht beantworten? Warum?"
   ],
   "frage": [
    "Wie sortiert man und sucht nach Teilen eines Wortes?",
    "Wie sortiert man Ergebnisse und sucht nach Mustern, Bereichen und fehlenden Werten?"
   ],
   "weg": [
    "Wir nutzen ORDER BY, LIKE, BETWEEN und IS NULL.",
    "Wir nutzen ORDER BY, LIKE mit % und _, BETWEEN, DISTINCT und IS NULL."
   ],
   "ideen": [
    "nach Datum ordnen",
    "nur einen Teil des Titels suchen",
    "einen Zeitraum angeben"
   ],
   "fehler": {
    "x": "Diese Abfrage findet nichts:",
    "code": "SELECT titel\nFROM kurs\nWHERE raumnr = NULL;",
    "q": "Warum?",
    "a": "Ein Vergleich mit = NULL ist nie wahr. Leere Felder fragt man mit IS NULL ab: WHERE raumnr IS NULL."
   },
   "kern": [
    "ORDER BY sortiert, LIKE sucht Muster, BETWEEN sucht Bereiche, IS NULL findet leere Felder.",
    "ORDER BY sortiert (ASC/DESC), LIKE sucht mit % und _ nach Mustern, BETWEEN wählt Bereiche einschließlich der Grenzen, DISTINCT blendet Doppelte aus, IS NULL findet fehlende Werte."
   ],
   "praes": {
    "1": "A2",
    "2": "A4",
    "3": "A7"
   },
   "cdt": {
    "code": "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb' OR abteilung = 'Support';",
    "q": "Wie viele Zeilen liefert die Abfrage?",
    "a": "4 Zeilen: Sabine Krüger, Lena Vogt (Vertrieb), Murat Aydın, Paul Richter (Support)."
   }
  },
  "12.2-A6": {
   "neu": true,
   "tls": [
    "Abnahme: Herr Okafor will Testfälle sehen. Zu jeder Anforderung schreiben Sie einen SQL-Befehl und zeigen, dass er klappt.",
    "Abnahme: Bevor die Schulungsdatenbank in Betrieb geht, verlangt Herr Okafor Testfälle. Für jede Anforderung von Frau Demir formulieren Sie eine SQL-Anweisung, führen sie aus und erklären, warum das Ergebnis die Anforderung belegt."
   ],
   "material": [],
   "erkunden": [
    "Welche Anforderungen aus Frau Demirs Mail kennen Sie?",
    "Ordnen Sie jeder Anforderung aus Frau Demirs Mail einen SQL-Befehl zu."
   ],
   "frage": [
    "Wie zeige ich, dass die Datenbank funktioniert?",
    "Wie weist man mit Testfällen nach, dass eine Datenbank alle Anforderungen erfüllt?"
   ],
   "weg": [
    "Wir schreiben zu jeder Anforderung einen Testfall.",
    "Wir formulieren zu jeder Anforderung einen Testfall, führen ihn aus und vergleichen mit dem erwarteten Ergebnis."
   ],
   "ideen": [
    "jede Anforderung einmal ausprobieren",
    "vorher sagen, was herauskommen soll"
   ],
   "fehler": {
    "x": "Ein Testfall für „Absage eintragen“:",
    "code": "DELETE FROM buchung\nWHERE teilnehmernr = 207;",
    "q": "Warum ist der Testfall zu ungenau?",
    "a": "Er löscht alle Buchungen von Tobias Wagner, nicht nur die für einen Kurs. Es fehlt kursnr in der Bedingung."
   },
   "kern": [
    "Ein Testfall zeigt mit einem SQL-Befehl, dass eine Anforderung erfüllt ist.",
    "Ein Testfall verbindet Anforderung, SQL-Anweisung und erwartetes Ergebnis – erst wenn alle Testfälle bestehen, wird die Datenbank übergeben."
   ],
   "praes": {
    "1": "A3",
    "2": "A4",
    "3": "A6"
   }
  },
  "12.2-E11": {
   "neu": true,
   "tls": [
    "Herr Kaya braucht für den Bericht Zahlen: „Wie viele Tickets hatten wir? Wie lange hat das gedauert?“ Heute machen Sie aus vielen Zeilen eine Zahl.",
    "Die Geschäftsführung will keine langen Listen, sondern Kennzahlen: „Wie viele Tickets gab es im November? Wie viele Minuten hat das Team gebraucht? Was war das kürzeste und das längste Ticket?“ Heute lassen Sie die Datenbank diese Kennzahlen selbst ausrechnen."
   ],
   "material": [],
   "erkunden": [
    "Schauen Sie ins Datenblatt: Wie viele Tickets gibt es? Wie lange hat das längste gedauert?",
    "Ermitteln Sie zwei Kennzahlen von Hand aus dem Datenblatt. Wie lange brauchen Sie dafür?"
   ],
   "frage": [
    "Wie macht die Datenbank aus vielen Zeilen eine Zahl?",
    "Wie ermittelt man Kennzahlen wie Anzahl, Summe, Durchschnitt, Minimum und Maximum mit SQL?"
   ],
   "weg": [
    "Wir nutzen COUNT, SUM, AVG, MIN und MAX.",
    "Wir nutzen die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX, benennen Ergebnisse mit AS und wählen Zeilen vorher mit WHERE aus."
   ],
   "ideen": [
    "zählen",
    "zusammenrechnen",
    "den kleinsten und größten Wert suchen"
   ],
   "fehler": {
    "x": "Diese Abfrage soll die offenen Tickets zählen:",
    "code": "SELECT SUM(*)\nFROM ticket\nWHERE status = 'offen';",
    "q": "Was ist falsch?",
    "a": "SUM addiert die Werte einer Spalte. Zum Zählen von Zeilen braucht man COUNT(*)."
   },
   "kern": [
    "Aggregatfunktionen machen aus vielen Zeilen einen Wert: COUNT zählt, SUM addiert, AVG bildet den Durchschnitt, MIN und MAX finden den kleinsten und größten Wert.",
    "Aggregatfunktionen verdichten viele Zeilen zu einem Wert: COUNT, SUM, AVG, MIN und MAX. WHERE legt vorher fest, welche Zeilen einfließen; COUNT(spalte) überspringt NULL."
   ],
   "praes": {
    "1": "A2",
    "2": "A5",
    "3": "A7"
   },
   "cdt": {
    "code": "SELECT COUNT(*), COUNT(mitarbeiternr)\nFROM ticket;",
    "q": "Warum liefert die Abfrage 16 und 14?",
    "a": "COUNT(*) zählt alle 16 Zeilen. COUNT(mitarbeiternr) überspringt die zwei Tickets ohne Bearbeiter (NULL)."
   }
  },
  "12.2-E12": {
   "neu": true,
   "tls": [
    "Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets? Welche Kunden melden sich oft?“ Eine Zahl reicht nicht. Heute rechnen Sie für jede Gruppe.",
    "Eine Gesamtzahl reicht der Geschäftsführung nicht: „In welcher Kategorie entstehen die meisten Tickets? Welche Kunden melden sich besonders häufig? Wie ist das Team ausgelastet?“ Heute schlüsseln Sie die Kennzahlen nach Gruppen auf."
   ],
   "material": [],
   "erkunden": [
    "Sortieren Sie die Tickets im Datenblatt gedanklich nach Kategorie. Wie viele sind es je Kategorie?",
    "Zählen Sie die Tickets je Kategorie von Hand aus. Wie gehen Sie vor?"
   ],
   "frage": [
    "Wie bekommt man eine Zahl für jede Gruppe?",
    "Wie ermittelt man Kennzahlen je Gruppe und wählt nur bestimmte Gruppen aus?"
   ],
   "weg": [
    "Wir nutzen GROUP BY und HAVING.",
    "Wir gruppieren mit GROUP BY, berechnen Aggregatfunktionen je Gruppe, sortieren Gruppen und filtern sie mit HAVING."
   ],
   "ideen": [
    "Stapel bilden",
    "für jeden Stapel zählen",
    "nur große Stapel behalten"
   ],
   "fehler": {
    "x": "Diese Abfrage meldet einen Fehler:",
    "code": "SELECT kundennr, COUNT(*)\nFROM ticket\nWHERE COUNT(*) >= 3\nGROUP BY kundennr;",
    "q": "Was ist falsch?",
    "a": "Aggregatfunktionen gehören nicht ins WHERE. Bedingungen auf Gruppen stehen nach GROUP BY im HAVING: … GROUP BY kundennr HAVING COUNT(*) >= 3;"
   },
   "kern": [
    "GROUP BY bildet Gruppen mit gleichem Wert, die Funktion rechnet für jede Gruppe. HAVING filtert Gruppen, WHERE filtert Zeilen.",
    "GROUP BY fasst Zeilen mit gleichem Wert zu Gruppen zusammen; Aggregatfunktionen werden je Gruppe berechnet. WHERE filtert Zeilen vor, HAVING Gruppen nach dem Gruppieren."
   ],
   "praes": {
    "1": "A2",
    "2": "A6",
    "3": "A7"
   },
   "cdt": {
    "code": "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;",
    "q": "Was passiert, wenn GROUP BY fehlt?",
    "a": "Dann gibt es nur eine Gruppe: Die Abfrage liefert eine einzige Zeile mit 16 – die Aufschlüsselung je Kategorie fehlt."
   }
  },
  "12.2-E13": {
   "neu": true,
   "tls": [
    "Herr Kaya liest den Entwurf: „Kunde 503, Mitarbeiter 11 – wer ist das?“ Im Bericht sollen Namen stehen. Die Namen stehen aber in anderen Tabellen.",
    "Herr Kaya liest den ersten Entwurf und runzelt die Stirn: „Kunde 503, Mitarbeiter 11 – damit kann die Geschäftsführung nichts anfangen.“ Die Namen stehen in anderen Tabellen. Heute sorgen Sie dafür, dass der Bericht Namen statt Nummern zeigt."
   ],
   "material": [],
   "erkunden": [
    "Suchen Sie zu Ticket 1011 im Datenblatt die Firma. Welche Spalte hilft Ihnen?",
    "Ermitteln Sie zu Ticket 1011 Firma und Bearbeiter. Über welche Spalten finden Sie sie?"
   ],
   "frage": [
    "Wie bekommt man Namen aus einer anderen Tabelle dazu?",
    "Wie zeigt eine Abfrage Angaben aus mehreren Tabellen zugleich, zum Beispiel ein Ticket mit dem Namen der Firma?"
   ],
   "weg": [
    "Wir nutzen INNER JOIN … ON.",
    "Wir verbinden Tabellen mit INNER JOIN … ON über Fremd- und Primärschlüssel, nutzen Kurznamen und werten verbundene Daten mit WHERE und GROUP BY aus."
   ],
   "ideen": [
    "Nummer nachschlagen",
    "zwei Tabellen nebeneinanderlegen",
    "passende Zeilen zusammensetzen"
   ],
   "fehler": {
    "x": "Diese Abfrage liefert falsche Firmennamen:",
    "code": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.ticketnr = k.kundennr;",
    "q": "Was ist falsch?",
    "a": "Verbunden wird über den falschen Schlüssel. Der Fremdschlüssel in ticket heißt kundennr: ON t.kundennr = k.kundennr."
   },
   "kern": [
    "INNER JOIN verbindet zwei Tabellen. Nach ON steht: Fremdschlüssel = Primärschlüssel. Es erscheinen nur Zeilen mit Partner.",
    "INNER JOIN … ON verbindet Tabellen über die Gleichheit von Fremd- und Primärschlüssel und liefert nur Zeilen mit passendem Partner in beiden Tabellen."
   ],
   "praes": {
    "1": "A2",
    "2": "A5",
    "3": "A7"
   },
   "cdt": {
    "code": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr;",
    "q": "Wofür stehen t und k?",
    "a": "t und k sind Kurznamen (Aliase) für ticket und kunde. Sie sparen Schreibarbeit und machen gleichnamige Spalten eindeutig."
   }
  },
  "12.2-E14": {
   "neu": true,
   "tls": [
    "Herr Kaya fragt: „Welche Kunden haben sich nie gemeldet? Wer im Team hat noch nichts zu tun?“ Der INNER JOIN zeigt genau diese Fälle nicht.",
    "Die Geschäftsführung will auch wissen, wer in der Statistik fehlt: „Welche Kunden haben sich im November gar nicht gemeldet? Wer im Team hat noch kein Ticket? Welche Tickets sind niemandem zugeordnet?“ Der INNER JOIN verschweigt genau diese Fälle."
   ],
   "material": [],
   "erkunden": [
    "Welche Kundennummer aus kunde kommt in ticket nie vor?",
    "Vergleichen Sie kunde und ticket im Datenblatt: Welche Kunden und welche Mitarbeiter haben keinen Partner?"
   ],
   "frage": [
    "Wie zeigt man auch Zeilen ohne Partner?",
    "Wie verbindet man Tabellen so, dass auch Datensätze ohne Partner erhalten bleiben und gefunden werden können?"
   ],
   "weg": [
    "Wir nutzen LEFT JOIN und IS NULL.",
    "Wir nutzen LEFT JOIN, prüfen fehlende Partner mit IS NULL und zählen mit COUNT(spalte) auch Gruppen mit 0."
   ],
   "ideen": [
    "alle Kunden behalten",
    "leere Stellen markieren",
    "nach leeren Stellen suchen"
   ],
   "fehler": {
    "x": "Diese Abfrage soll die Kunden ohne Ticket finden, liefert aber nichts:",
    "code": "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr = NULL;",
    "q": "Was ist falsch?",
    "a": "Ein Vergleich mit = NULL ist nie wahr. Richtig ist WHERE t.ticketnr IS NULL."
   },
   "kern": [
    "LEFT JOIN behält alle Zeilen der linken Tabelle. Fehlt der Partner, steht NULL. Mit IS NULL findet man diese Zeilen.",
    "LEFT JOIN liefert alle Zeilen der linken Tabelle und füllt fehlende Partner mit NULL auf. IS NULL findet Datensätze ohne Partner; COUNT(spalte) zählt dabei korrekt 0."
   ],
   "praes": {
    "1": "A2",
    "2": "A6",
    "3": "A7"
   },
   "cdt": {
    "code": "SELECT k.firma, COUNT(t.ticketnr)\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma;",
    "q": "Was steht bei Optik Brenner – und warum?",
    "a": "0. Optik Brenner hat kein Ticket; der LEFT JOIN füllt ticketnr mit NULL auf, und COUNT(t.ticketnr) zählt NULL nicht."
   }
  },
  "12.2-A7": {
   "neu": true,
   "tls": [
    "Abnahme: Herr Kaya prüft den Bericht. Er hat die Zahlen von Hand nachgerechnet. Zu jeder Zahl zeigen Sie eine Abfrage.",
    "Abnahme: Bevor der Service-Monatsbericht an die Geschäftsführung geht, prüft Herr Kaya jede Zahl. Er hat die Werte für November von Hand nachgerechnet. Sie weisen mit Testfällen nach, dass Ihre Abfragen genau diese Werte liefern, und beantworten seine Rückfragen."
   ],
   "material": [],
   "erkunden": [
    "Welche Punkte aus Herrn Kayas Mail kennen Sie schon?",
    "Ordnen Sie jeder Anforderung aus Herrn Kayas Mail eine Abfrageart zu (Aggregat, GROUP BY, INNER JOIN, LEFT JOIN)."
   ],
   "frage": [
    "Wie zeige ich, dass die Zahlen im Bericht stimmen?",
    "Wie weist man mit Testfällen nach, dass alle Kennzahlen und Listen eines Berichts korrekt und vollständig sind?"
   ],
   "weg": [
    "Wir schreiben zu jeder Anforderung eine Abfrage und vergleichen mit Herrn Kayas Zahlen.",
    "Wir formulieren zu jeder Anforderung einen Testfall, führen ihn aus und vergleichen mit dem erwarteten Ergebnis."
   ],
   "ideen": [
    "jede Zahl mit einer Abfrage belegen",
    "vorher sagen, was herauskommen soll"
   ],
   "fehler": {
    "x": "Ein Testfall für „Tickets je Firma“:",
    "code": "SELECT k.firma, COUNT(*)\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.firma;",
    "q": "Warum ist der Bericht damit unvollständig?",
    "a": "Optik Brenner ohne Ticket fehlt. Für alle Firmen: FROM kunde k LEFT JOIN ticket t … und COUNT(t.ticketnr)."
   },
   "kern": [
    "Ein Testfall zeigt mit einer Abfrage, dass eine Zahl im Bericht stimmt.",
    "Ein Testfall verbindet Anforderung, Abfrage und erwartetes Ergebnis – erst wenn alle Testfälle bestehen, geht der Bericht an die Geschäftsführung."
   ],
   "praes": {
    "1": "A3",
    "2": "A4",
    "3": "A6"
   }
  },
  "12.1-E22": {
   "tls": [
    "Frau Demirs Team bucht jetzt mit Fenstern. Aber nach jeder Buchung ist das Programm zu Ende. Für die nächste Buchung muss man es neu starten. „Kann nicht alles in einem Fenster stehen, das offen bleibt? Mit einem Knopf zum Buchen?“ Heute bauen Sie so ein Fenster.",
    "Frau Demirs Team bucht jetzt mit Dialogfenstern – doch nach jeder Buchung ist das Programm beendet, und die Fenster kommen immer in derselben Reihenfolge. „Kann nicht alles in einem Fenster stehen, das offen bleibt – mit einer Schaltfläche zum Buchen und einer zum Leeren?“ Heute bauen Sie ein Fenster, das auf Klicks reagiert.",
    "Die Dialogfolge soll durch ein dauerhaft geöffnetes Fenster ersetzt werden, das auf Benutzeraktionen reagiert."
   ],
   "material": [
    {
     "typ": "notiz",
     "von": "Frau Demir",
     "text": [
      "**So soll das Buchungsfenster sein:**\n– Schulung aus einer Liste wählen\n– Teilnehmende eintippen\n– „Buchen“ zeigt den Gesamtpreis\n– „Leeren“ macht alles wieder leer\n– Das Fenster bleibt offen für die nächste Buchung.",
      "**Anforderungen an das Buchungsfenster:**\n– Schulung aus einer Auswahlliste wählen\n– Teilnehmerzahl in ein Feld eintippen\n– Schaltfläche „Buchen“: Gesamtpreis anzeigen, Tippfehler verständlich melden\n– Schaltfläche „Leeren“: alle Eingaben zurücksetzen\n– Das Fenster bleibt für die nächste Buchung geöffnet."
     ]
    }
   ],
   "erkunden": [
    "Was soll passieren, wenn man auf „Buchen“ klickt? Und bei „Leeren“?",
    "Beschreiben Sie für jede Schaltfläche, was nach dem Klick passieren soll.",
    "Spezifizieren Sie die Reaktion auf jede Benutzeraktion."
   ],
   "frage": [
    "Wie merkt das Programm, dass jemand auf „Buchen“ klickt?",
    "Wie erfährt ein Programm, dass jemand auf eine Schaltfläche klickt – und wie reagiert es darauf?",
    "Wie wird Ereignissteuerung umgesetzt?"
   ],
   "weg": [
    "Wir melden einen Zuhörer an: den ActionListener.",
    "Wir melden das Fenster mit `addActionListener(this)` als Zuhörer an. Bei jedem Klick ruft Java `actionPerformed(e)` auf, und `e.getSource()` verrät, welche Schaltfläche es war."
   ],
   "ideen": [
    "auf den Klick warten",
    "für jeden Knopf eine eigene Methode",
    "nachschauen, welcher Knopf es war"
   ],
   "fehler": {
    "x": "Ein Klick auf „Buchen“ bewirkt nichts. Java meldet keinen Fehler:",
    "code": "if (e.getSource() == \"Buchen\")\n{\n    buchenGeklickt();\n}",
    "q": "Warum?",
    "a": "`e.getSource()` liefert die Schaltfläche selbst, nicht ihre Aufschrift. Ein JButton-Objekt ist nie dasselbe wie der Text „Buchen“. Richtig: `if (e.getSource() == buchenKnopf)`."
   },
   "kern": [
    "Ein Klick ist ein Ereignis. Java ruft dann actionPerformed auf.",
    "Ein Klick löst ein Ereignis aus: Java ruft beim angemeldeten ActionListener `actionPerformed(e)` auf, und `e.getSource()` verrät, welche Schaltfläche es war. Das Programm wartet und reagiert – die Reihenfolge bestimmt die Person am Bildschirm.",
    "Ereignisgesteuerte Programme registrieren Listener; die Laufzeitumgebung ruft deren Behandlungsmethoden bei jedem Ereignis auf."
   ],
   "praes": {
    "1": "A3",
    "2": "A5",
    "3": "A5"
   },
   "cdt": {
    "code": "String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\nint teilnehmer = Integer.parseInt(eingabe);",
    "q": "Was liefert showInputDialog, und warum steht danach parseInt?",
    "a": "showInputDialog liefert immer einen Text (oder null bei „Abbrechen“). `Integer.parseInt` macht daraus eine ganze Zahl – bei „zwei“ gibt es eine NumberFormatException."
   }
  }
 }
};
