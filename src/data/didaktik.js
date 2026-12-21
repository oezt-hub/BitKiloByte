/* Didaktische Ebene: Gesamthandlungen der Reihen, Teilhandlungen der Stunde, Code des Tages, Fehler der Stunde.
   Erzeugt mit tools/merge_didaktik.js. Anrede: Sie. Rolle: Auszubildende/r bei der wheresoft GmbH. */
window.DIDAKTIK = {
 "rolle": {
  "12.1": "Sie sind Auszubildende oder Auszubildender bei der wheresoft GmbH, einem kleinen Softwarehaus. Ihre Ausbilderin ist Frau Petersen aus der Entwicklung.",
  "12.2": "Sie sind Auszubildende oder Auszubildender bei der wheresoft GmbH. In diesem Halbjahr arbeiten Sie in der Datenbankentwicklung bei Herrn Okafor."
 },
 "haupt": {
  "12.1-R1": {
   "titel": "Rechnungen als Objekte",
   "auftraggeber": "Buchhaltung (Herr Brandt)",
   "produkt": "Klasse Rechnung mit Testprogramm",
   "kurz": [
    "Die Buchhaltung macht Fehler bei den Rechnungen. Sie bauen eine Java-Klasse Rechnung. Sie speichert Rechnungen, zeigt sie an und rechnet das Brutto selbst.",
    "Die Buchhaltung schreibt Rechnungen von Hand und verrechnet sich dabei. Ziel der Reihe: eine Java-Klasse Rechnung, die Rechnungen speichert, anzeigt und den Bruttobetrag selbst berechnet.",
    "Die manuelle Fakturierung ist fehleranfällig. Ziel der Reihe ist eine Java-Klasse Rechnung, die Rechnungsdaten speichert, ausgibt und den Bruttobetrag berechnet."
   ],
   "lage": [
    "Sie machen eine Ausbildung bei der wheresoft GmbH in Köln. Ihr Beruf heißt Kauffrau oder Kaufmann für Digitalisierungsmanagement. Die wheresoft GmbH hat 18 Mitarbeiterinnen und Mitarbeiter. Sie macht Programme für Kassen und Lager. Ihre Kunden sind kleine Firmen, zum Beispiel Bäckereien und Fahrradläden. wheresoft verkauft auch Geräte, Schulungen und Wartung.\n\nHerr Brandt arbeitet in der Buchhaltung. Er schreibt alle Rechnungen. Er tippt jede Rechnung in ein Textprogramm. Den Betrag mit Steuer rechnet er mit dem Taschenrechner aus. Diesen Betrag nennt man **Brutto**. Im letzten Monat gab es Fehler: Drei Bruttobeträge waren falsch. Bei Rechnung 1007 hat der Kunde deshalb 10 Euro zu wenig bezahlt. Herr Brandt musste ihn um mehr Geld bitten. Das war ihm sehr unangenehm.\n\nDie Chefin, Frau Lindner, hat entschieden: wheresoft baut ein eigenes Rechnungsprogramm in Java. Der erste Baustein ist eine Klasse für Rechnungen. Ihre Ausbilderin Frau Petersen gibt Ihnen diesen Auftrag. Sie programmieren direkt in ByteBach. Am Ende prüft Herr Brandt Ihre Arbeit. Das nennt man **Abnahme**.",
    "Sie sind seit zwei Wochen Auszubildende bzw. Auszubildender zur Kauffrau oder zum Kaufmann für Digitalisierungsmanagement bei der wheresoft GmbH in Köln. Das Unternehmen hat 18 Beschäftigte und entwickelt Kassen- und Lagersoftware für kleine Betriebe in NRW, etwa Bäckereien, Fahrradläden und Getränkemärkte. Dazu verkauft es Geräte, Schulungen und Wartungsverträge.\n\nAlle Rechnungen schreibt bisher Herr Brandt aus der Buchhaltung. Er tippt sie in eine Textverarbeitung und rechnet den **Bruttobetrag**, also den Betrag mit 19 % Umsatzsteuer, mit dem Taschenrechner aus. Im letzten Monat ging das mehrfach schief: Drei Bruttobeträge waren falsch. Bei Rechnung 1007 hat der Kunde deshalb 10 Euro zu wenig überwiesen, und Herr Brandt musste nachfordern – für ihn eine unangenehme Situation.\n\nDie Geschäftsführerin, Frau Lindner, hat entschieden, dass wheresoft ein eigenes Rechnungsprogramm in Java bekommt. Ihre Ausbilderin, Frau Petersen aus der Entwicklung, überträgt Ihnen den ersten Baustein: die Klasse Rechnung. Sie programmieren direkt in ByteBach im Browser. Am Ende der Reihe nimmt Herr Brandt die Klasse ab, das heißt, er prüft, ob alles so funktioniert wie vereinbart.",
    "Sie befinden sich im ersten Ausbildungsjahr zur Kauffrau bzw. zum Kaufmann für Digitalisierungsmanagement bei der wheresoft GmbH, einem Softwarehaus mit 18 Beschäftigten in Köln. Das Unternehmen entwickelt Kassen- und Warenwirtschaftslösungen für kleine Betriebe in NRW und vertreibt ergänzend Hardware, Schulungen und Wartungsverträge.\n\nDie Fakturierung erfolgt bislang manuell: Herr Brandt aus der Buchhaltung erstellt jede Rechnung in einer Textverarbeitung und ermittelt den **Bruttobetrag** (Nettobetrag zuzüglich 19 % Umsatzsteuer) mit dem Taschenrechner. Im Vormonat führte dies zu drei fehlerhaften Bruttobeträgen; bei Rechnung 1007 überwies der Kunde daraufhin 10 Euro zu wenig, sodass eine Nachforderung nötig wurde.\n\nDie Geschäftsführerin, Frau Lindner, hat die Entwicklung eines eigenen Rechnungsprogramms in Java beschlossen. Ihre Ausbilderin, Frau Petersen aus der Entwicklung, beauftragt Sie mit dem ersten Baustein: der Modellierung und Implementierung der Klasse Rechnung in Java. Zum Abschluss der Reihe nimmt Herr Brandt die Klasse als Auftraggeber ab."
   ],
   "material": [
    {
     "typ": "mail",
     "von": "Sabine Petersen, Entwicklung",
     "an": "Sie",
     "betreff": "Ihr erster Auftrag: die Klasse Rechnung",
     "text": [
      "Hallo,\n\nSie bauen jetzt den ersten Teil von unserem Rechnungsprogramm. Herr Brandt braucht Folgendes:\n\n1. Jede Rechnung speichert: Nummer, Kunde, Nettobetrag und ob sie bezahlt ist.\n2. Eine neue Rechnung ist noch nicht bezahlt.\n3. Das Programm zeigt eine Rechnung an: Nummer, Kunde, Netto und Brutto. Das Brutto rechnet das Programm selbst. Dafür kommen 19 % Steuer dazu.\n4. Herr Brandt tippt den Nettobetrag selbst ein.\n5. Man kann mehrere Rechnungen anlegen. Jede Rechnung hat ihre eigenen Werte.\n\nIm Anhang ist eine falsche Rechnung vom letzten Monat. So ein Fehler soll nicht mehr passieren.\n\nViele Grüße\nSabine Petersen",
      "Guten Morgen,\n\nwie besprochen übernehmen Sie den ersten Baustein für unser neues Rechnungsprogramm. Herr Brandt hat mir aufgeschrieben, was er braucht:\n\n1. Für jede Rechnung werden gespeichert: Rechnungsnummer, Kunde, Nettobetrag und ob die Rechnung schon bezahlt ist.\n2. Eine neue Rechnung ist zunächst noch nicht bezahlt.\n3. Das Programm zeigt eine Rechnung an: Nummer, Kunde, Netto und Brutto. Das Brutto rechnet das Programm selbst aus (19 % Umsatzsteuer).\n4. Den Nettobetrag gibt Herr Brandt über die Tastatur ein.\n5. Man kann mehrere Rechnungen anlegen, und jede behält ihre eigenen Werte.\n\nIm Anhang finden Sie eine der fehlerhaften Rechnungen aus dem letzten Monat. Genau so etwas soll nicht mehr passieren.\n\nViele Grüße\nSabine Petersen"
     ]
    },
    {
     "typ": "beleg",
     "titel": "Anhang: fehlerhafte Rechnung vom letzten Monat",
     "nr": 1007,
     "datum": "18.11.2026",
     "kunde": "Getränke Quelle, Essen",
     "pos": [
      [
       "Lagerverwaltung Basic",
       1,
       490
      ],
      [
       "Barcode-Scanner",
       2,
       129.5
      ],
      [
       "Etikettendrucker",
       1,
       249
      ]
     ],
     "falsch": "1.177,62 €",
     "bezahlt": false,
     "notiz": "Kunde hat 1.177,62 € überwiesen – 10 € fehlen! Nachforderung … (Brandt)"
    }
   ],
   "problem": [
    "Wie speichert ein Programm Rechnungen und rechnet das Brutto ohne Fehler aus?",
    "Wie kann ein Programm Rechnungen so speichern und anzeigen, dass beim Bruttobetrag keine Fehler mehr passieren?",
    "Wie lassen sich Rechnungsdaten objektorientiert so abbilden, dass Speicherung, Ausgabe und Bruttoberechnung fehlerfrei erfolgen?"
   ],
   "auftrag": [
    "Sie bauen die Klasse Rechnung in fünf Schritten: Bauplan, Attribute, Anzeige, Eingabe, Objekte. Dann prüft Herr Brandt die Klasse.",
    "Entwickeln Sie die Klasse Rechnung Schritt für Schritt: Bauplan (UML), Attribute, Anzeige, Eingabe über die Tastatur und Objekte. Zum Schluss übergeben Sie die Klasse mit einem Testprogramm an Herrn Brandt.",
    "Modellieren und implementieren Sie die Klasse Rechnung (UML-Klassendiagramm, Attribute, Programmstart und Ausgabe, Eingabe zur Laufzeit, Konstruktor) und übergeben Sie sie mit einem Testprogramm zur Abnahme."
   ],
   "fertig": [
    {
     "id": "12.1-E01",
     "t": "Es gibt ein Klassendiagramm und die Klasse Rechnung als Java-Code."
    },
    {
     "id": "12.1-E02",
     "t": "Die Klasse speichert Nummer, Kunde, Nettobetrag und ob bezahlt ist."
    },
    {
     "id": "12.1-E03",
     "t": "Ein Programm zeigt eine Rechnung mit Netto und Brutto an."
    },
    {
     "id": "12.1-E04",
     "t": "Herr Brandt kann den Nettobetrag selbst eintippen."
    },
    {
     "id": "12.1-E05",
     "t": "Mehrere Rechnungen sind eigene Objekte mit eigenen Werten."
    },
    {
     "id": "12.1-A1",
     "t": "Herr Brandt hat die Klasse abgenommen und das Abnahmeprotokoll unterschrieben."
    }
   ]
  },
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
    "Entwickeln Sie die Klasse Bonuskonto in drei Schritten: eine Methode zum Anzeigen, Methoden mit Parameter und Rückgabewert zum Buchen und Bewerten, Datenkapselung zum Schützen. Zum Schluss übergeben Sie die Klasse mit Testprogramm an Frau Roth."
   ],
   "fertig": [
    {
     "id": "12.1-E07",
     "t": "Jedes Konto zeigt sich mit anzeigen() selbst an."
    },
    {
     "id": "12.1-E08",
     "t": "Punkte werden mit Parameter gebucht, der Wert in Euro wird zurückgegeben."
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
    "Entwickeln Sie den Versandkostenrechner in vier Schritten: Verzweigung (if/else), Preisstaffel und Versandart (else if, switch), Menü und Eingabeprüfung (do-while, while), Etiketten (for). Zum Schluss übergeben Sie das Produkt an Herrn Nowak."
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
    "Die wheresoft GmbH verkauft Kassensysteme und das Zubehör dazu: Barcode-Scanner, Etikettendrucker, Thermorollen für Kassenbons. Herr Lindner leitet das Lager und den Einkauf. Er führt eine Bestandsliste. In jeder Zeile stehen die Artikelnummer, der Artikel, der Bestand und der Lieferant mit Ort.\n\nLetzte Woche ging einiges schief. Ein Kunde wartete drei Tage auf einen Etikettendrucker. Niemand hatte gemerkt, dass nur noch wenige da waren. Und eine Nachbestellung bei Scantec ging an die alte Adresse. Der Lieferant war umgezogen. Herr Lindner hatte den Ort aber nur in einer Zeile geändert.\n\nFrau Petersen aus der Entwicklung sagt: „Wir bauen eine **Lagerverwaltung** in Java. Jeder Artikel kennt seinen Lieferanten. Das Lager kann beliebig viele Artikel speichern. Und es sagt uns rechtzeitig, was knapp wird.“",
    "Die wheresoft GmbH verkauft Kassensysteme und das passende Zubehör – Barcode-Scanner, Etikettendrucker, Thermorollen für Kassenbons. Herr Lindner leitet Lager und Einkauf. Den Bestand führt er in einer **Bestandsliste**: In jeder Zeile stehen Artikelnummer, Artikel, Bestand und Lieferant mit Ort.\n\nIn der letzten Woche ist einiges schiefgegangen: Ein Kunde wartete drei Tage auf einen Etikettendrucker, weil niemand bemerkt hatte, dass der Bestand fast aufgebraucht war. Außerdem ging eine Nachbestellung bei Scantec an die alte Adresse – der Lieferant war umgezogen, der Ort aber nur in einer von zwei Zeilen geändert worden.\n\nFrau Petersen aus der Entwicklung schlägt eine **Lagerverwaltung** in Java vor: Jeder Artikel kennt seinen Lieferanten, das Lager nimmt beliebig viele Artikel auf, bucht Warenausgänge und zeigt rechtzeitig, was nachbestellt werden muss."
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
    "Sie bauen die Lagerverwaltung in vier Schritten: Artikel und Lieferant verbinden, viele Werte speichern, Lager anlegen, suchen und filtern. Dann prüft Herr Lindner sie.",
    "Entwickeln Sie die Lagerverwaltung in vier Schritten: Assoziation Artikel → Lieferant, Arrays für die Wochenauswertung, ArrayList für das Lager, Suchen und Filtern. Zum Schluss nimmt Herr Lindner sie ab."
   ],
   "fertig": [
    {
     "id": "12.1-E13",
     "t": "Jeder Artikel kennt seinen Lieferanten."
    },
    {
     "id": "12.1-E21",
     "t": "Die Warenausgänge der Woche lassen sich im Array auswerten."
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
   "produkt": "Robuste Schulungsbuchung mit einem Buchungsfenster",
   "kurz": [
    "Die Schulungsbuchung stürzt bei Tippfehlern ab. Sie machen sie robust und bauen ein Fenster, das auf Klicks reagiert.",
    "Ziel der Reihe: eine Schulungsbuchung, die Tippfehler abfängt statt abzustürzen und über ein Fenster mit Auswahlliste und Schaltflächen bedient wird.",
    "Ziel der Reihe ist eine fehlertolerante Buchungsanwendung mit Ausnahmebehandlung, grafischen Dialogen und einer ereignisgesteuerten Oberfläche."
   ],
   "lage": [
    "Frau Demir leitet die Schulungen bei wheresoft. Ihr Team nimmt Buchungen am Telefon an und tippt sie in ein kleines Programm. Das Programm fragt: „Wie viele Teilnehmende?“\n\nGestern hat eine Kollegin „drei“ statt 3 eingetippt. Das Programm ist abgestürzt. Die Buchung war weg. Der Kunde musste warten.\n\nFrau Demir wünscht sich: Das Programm soll bei Tippfehlern nicht abstürzen. Und es soll Fenster haben, wie andere Programme auch. Am liebsten ein Fenster, das offen bleibt, mit einem Knopf zum Buchen.",
    "Frau Demir leitet den Bereich Schulungen. Ihr Team nimmt Anmeldungen telefonisch entgegen und erfasst sie in einem kleinen Java-Programm, das im Terminal nach Schulung und Teilnehmerzahl fragt.\n\nGestern hat eine Kollegin bei der Teilnehmerzahl „drei“ statt 3 eingetippt – das Programm ist abgestürzt, die Eingaben waren verloren, und der Kunde am Telefon musste warten.\n\nFrau Demir wünscht sich zweierlei: Das Programm soll Tippfehler abfangen, statt abzustürzen, und es soll mit Fenstern und einer Auswahlliste bedient werden können – am besten in einem Buchungsfenster, das offen bleibt und auf Klicks reagiert.",
    "Die terminalbasierte Schulungsbuchung bricht bei ungültigen Eingaben mit einer Ausnahme ab. Gefordert sind eine Ausnahmebehandlung mit erneuter Abfrage, eine Bedienung über Dialogfenster und schließlich eine ereignisgesteuerte Oberfläche."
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
    "Sie fangen Fehler mit try und catch ab. Dann bauen Sie Fenster und zum Schluss ein Fenster mit Schaltflächen.",
    "Machen Sie die Buchung mit try/catch robust, bauen Sie eine Fensterversion mit Auswahlliste und zum Schluss ein Buchungsfenster, das auf Klicks reagiert.",
    "Implementieren Sie Ausnahmebehandlung, eine dialogbasierte und abschließend eine ereignisgesteuerte Benutzeroberfläche."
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
    "Sie planen die Fuhrpark-Datenbank in fünf Schritten: Liste zerlegen, ER-Diagramm zeichnen, Kardinalitäten bestimmen, Tabellen festlegen, normalisieren. Danach entwerfen Sie allein eine Datenbank für Frau Demir.",
    "Entwerfen Sie die Fuhrpark-Datenbank in fünf Schritten: Redundanz erkennen und Liste zerlegen, ER-Modell erstellen, Kardinalitäten 1:1, 1:n, n:m bestimmen, Relationenmodell ableiten, bis zur 3. Normalform normalisieren. In der Abnahme entwerfen Sie eigenständig die Schulungsdatenbank für Frau Demir."
   ],
   "fertig": [
    {
     "id": "12.2-E01",
     "t": "Die Probleme des Fahrtenbuchs sind benannt; die Liste ist in Tabellen zerlegt."
    },
    {
     "id": "12.2-E02",
     "t": "Mitarbeiter, Fahrt und Fahrzeug stehen im ER-Diagramm."
    },
    {
     "id": "12.2-E03",
     "t": "Alle Beziehungen haben die richtige Kardinalität, auch „darf fahren“."
    },
    {
     "id": "12.2-E04",
     "t": "Das Relationenmodell mit Primär- und Fremdschlüsseln steht."
    },
    {
     "id": "12.2-E05",
     "t": "Die Werkstattliste ist in der 3. Normalform."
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
    "Setzen Sie die Schulungsdatenbank in vier Schritten um: CREATE TABLE mit Schlüsseln, Datenpflege mit INSERT/UPDATE/DELETE, Abfragen mit SELECT und WHERE, Sortieren und Suchen mit ORDER BY, LIKE und BETWEEN. In der Abnahme weisen Sie die Funktionsfähigkeit mit Testfällen nach."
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
    "Erstellen Sie den Bericht in vier Schritten: Kennzahlen mit Aggregatfunktionen, Aufschlüsselungen mit GROUP BY und HAVING, Listen mit INNER JOIN, vollständige Listen mit LEFT JOIN und IS NULL. In der Abnahme weisen Sie die Richtigkeit mit Testfällen nach."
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
  "12.1-E01": {
   "tls": [
    "Montagmorgen in der Entwicklung. Frau Petersen legt Ihnen drei Rechnungen hin: an die Bäckerei Schmitz, an Zweirad Brenner und an das Blumenhaus Thelen. „Wir brauchen ein Programm für alle unsere Rechnungen“, sagt sie. „Heute sind es drei. Nächstes Jahr sind es Hunderte. Und jede sieht etwas anders aus.“ Bevor jemand Code schreibt, soll das Team klären: Wie beschreibt man eine Rechnung im Programm? Die Beschreibung soll das ganze Team lesen können.",
    "Montagmorgen in der Entwicklung: Frau Petersen legt Ihnen drei Rechnungen aus dem letzten Monat auf den Tisch – an die Bäckerei Schmitz, an Zweirad Brenner und an das Blumenhaus Thelen. „Wir brauchen ein Programm, das alle unsere Rechnungen verwalten kann“, sagt sie. „Heute sind es drei, nächstes Jahr Hunderte – und jede sieht ein bisschen anders aus.“ Bevor eine Zeile Code entsteht, soll das Team klären, wie man eine Rechnung im Programm beschreibt, und zwar so, dass alle im Team diese Beschreibung lesen können."
   ],
   "frage": [
    "Das Programm soll viele Rechnungen kennen. Wie beschreiben wir eine Rechnung so, dass die Beschreibung für alle Rechnungen passt?",
    "Das Programm soll alle Rechnungen verwalten – heute drei, bald Hunderte. Wie beschreiben wir eine Rechnung so, dass die Beschreibung für alle passt?"
   ],
   "weg": [
    "Wir zeichnen einen Bauplan (UML) und legen die Klasse in ByteBach an.",
    "Wir halten den Bauplan im UML-Klassendiagramm fest und legen die Klasse Rechnung in ByteBach an."
   ],
   "fehler": {
    "x": "So hat ein Teammitglied das Klassendiagramm gezeichnet:",
    "code": "",
    "uml": {
     "name": "Rechnung",
     "attrs": [
      "- 1001",
      "- Bäckerei Schmitz",
      "- Brutto Betrag"
     ],
     "meths": []
    },
    "q": "Was ist an den Attributen falsch? Nennen Sie zwei Fehler.",
    "a": "Im Diagramm stehen Werte einer einzelnen Rechnung (1001, Bäckerei Schmitz) statt der Attributnamen nummer und kunde. „Brutto Betrag“ enthält ein Leerzeichen und wird außerdem berechnet – es gehört nicht in den Bauplan. Richtig: nummer, kunde, netto, bezahlt."
   },
   "kern": [
    "Die Klasse Rechnung ist der Bauplan. Jede einzelne Rechnung ist ein Objekt nach diesem Plan.",
    "Die Klasse Rechnung ist der Bauplan mit den Attributen nummer, kunde, netto und bezahlt. Jede einzelne Rechnung ist ein Objekt nach diesem Bauplan.",
    "Eine Klasse modelliert die gemeinsame Struktur (Attribute) und das Verhalten (Methoden) gleichartiger Objekte; das UML-Klassendiagramm dokumentiert sie implementierungsunabhängig."
   ],
   "praes": "A3",
   "material": [
    {
     "typ": "beleg",
     "titel": "Drei Rechnungen aus dem November",
     "nr": 1001,
     "datum": "03.11.2026",
     "kunde": "Bäckerei Schmitz, Köln",
     "pos": [
      [
       "Kassensystem Start",
       1,
       350
      ],
      [
       "Schulung (1 Tag)",
       1,
       680
      ]
     ],
     "bezahlt": true
    },
    {
     "typ": "beleg",
     "nr": 1002,
     "datum": "10.11.2026",
     "kunde": "Zweirad Brenner, Dortmund",
     "pos": [
      [
       "Barcode-Scanner",
       3,
       129.5
      ],
      [
       "Etikettendrucker",
       1,
       249
      ]
     ],
     "bezahlt": true
    },
    {
     "typ": "beleg",
     "nr": 1003,
     "datum": "17.11.2026",
     "kunde": "Blumenhaus Thelen, Bonn",
     "pos": [
      [
       "Wartungsvertrag (1 Monat)",
       12,
       59
      ]
     ],
     "bezahlt": false
    }
   ],
   "erkunden": [
    "Vergleichen Sie die drei Rechnungen. Was steht auf jeder Rechnung? Was ist auf jeder Rechnung anders?",
    "Vergleichen Sie die drei Rechnungen: Welche Angaben stehen auf allen drei? Und welche Werte sind jeweils verschieden?",
    "Vergleichen Sie die drei Belege: Welche Merkmale sind allen gemeinsam, und worin unterscheiden sich ihre Werte?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Schauen Sie die drei Rechnungen an. Was steht auf allen drei – nur mit anderen Werten?",
      "Vergleichen Sie die drei Rechnungen. Was steht auf allen drei – nur jeweils mit einem anderen Wert?"
     ],
     "opts": [
      "eine Rechnungsnummer",
      "der Artikel „Barcode-Scanner“",
      "der Ort Köln",
      "der Betrag 350 €"
     ],
     "ok": 0,
     "fb": [
      "Jede Rechnung hat eine Nummer (1001, 1002, 1003). Die Werte sind verschieden. Barcode-Scanner, Köln und 350 € stehen nur auf einer Rechnung.",
      "Auf allen drei steht eine Rechnungsnummer, nur mit anderen Werten (1001, 1002, 1003). Barcode-Scanner, Köln oder 350 € stehen dagegen nur auf einer einzigen Rechnung."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man könnte …, sodass …"
    ],
    "anstoss": [
     [
      "Denken Sie an ein Formular, zum Beispiel eine Überweisung: Was ist schon gedruckt? Was schreibt man jedes Mal neu?",
      "Denken Sie an ein Formular, zum Beispiel einen Überweisungsträger: Was ist darauf schon vorgedruckt, und was füllt man jedes Mal neu aus?"
     ],
     [
      "Was müsste auf einer Vorlage für alle Rechnungen stehen? Was nicht?",
      "Was müsste auf so einer „Vorlage“ für alle Rechnungen stehen – und was gehört nicht darauf?"
     ]
    ],
    "ideen": [
     {
      "x": "Jede Rechnung genau so ins Programm abtippen, wie sie ist.",
      "k": [
       "Klappt bei drei Rechnungen. Bei Hunderten nicht. Und jede neue Rechnung heißt: Das Programm ändern.",
       "Klappt bei drei Rechnungen, aber nicht bei Hunderten – und jede neue Rechnung hieße: das Programm ändern."
      ]
     },
     {
      "x": [
       "Eine Vorlage festlegen: Welche Angaben hat jede Rechnung? Die Werte kommen später dazu.",
       "Eine Vorlage festlegen: Welche Angaben hat jede Rechnung? Die einzelnen Werte kommen später dazu."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **Klasse** als Bauplan. Die Angaben heißen **Attribute**.",
       "Das ist die Idee der Stunde: eine **Klasse** als Bauplan. Die Angaben heißen **Attribute**, aufgezeichnet wird der Bauplan als **UML-Klassendiagramm**."
      ]
     },
     {
      "x": "Die Rechnungen als Fotos im Programm speichern.",
      "k": [
       "Fotos kann man ansehen. Aber das Programm kann damit nicht rechnen oder sortieren.",
       "Fotos kann man ansehen, aber das Programm kann damit weder rechnen noch sortieren."
      ]
     },
     {
      "x": "Nur eine Liste mit den Beträgen anlegen.",
      "k": [
       "Dann fehlen Nummer, Kunde und ob bezahlt ist. Das braucht die Buchhaltung aber.",
       "Dann fehlen Nummer, Kunde und Zahlungsstand – genau die braucht die Buchhaltung aber."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Eine Vorlage für alle Rechnungen heißt in der Informatik **Klasse**. Die Angaben auf der Vorlage heißen **Attribute**. Man zeichnet die Klasse als **UML-Klassendiagramm**. So kann das ganze Team sie lesen.",
     "Ihre Idee „eine Vorlage, auf der steht, welche Angaben jede Rechnung hat“ heißt in der Informatik **Klasse**. Die Angaben heißen **Attribute**. Den Bauplan zeichnet man als **UML-Klassendiagramm** – so kann ihn das ganze Team lesen."
    ]
   }
  },
  "12.1-E02": {
   "tls": [
    "Frau Petersen findet Ihr Klassendiagramm gut. Jetzt soll es genau werden. Herr Brandt hat eine Notiz geschrieben. Darin steht, was die Klasse speichern muss. Für den Computer gibt es verschiedene Arten von Werten: ganze Zahlen, Kommazahlen, Text und ja oder nein. Mit Zahlen kann der Computer rechnen. Mit Text kann er nicht rechnen. Sie wählen für jede Angabe die passende Art. Diese Art heißt **Datentyp**. Ist der Datentyp falsch, rechnet das Programm später nicht richtig.",
    "Ihr Klassendiagramm kommt bei Frau Petersen gut an. „Jetzt wird es genau“, sagt sie und leitet Ihnen eine Notiz von Herrn Brandt weiter. Darin steht, welche Angaben die Klasse speichern muss und wie diese Angaben aussehen. Für den Computer ist das ein wichtiger Unterschied: Mit einer ganzen Zahl oder einer Kommazahl kann er rechnen, mit einem Text nicht, und manche Angaben kennen nur „ja“ oder „nein“. Wählen Sie für jede Angabe den passenden **Datentyp** und legen Sie die Attribute in der Klasse an – sonst rechnet das Programm später falsch oder gar nicht.",
    "Frau Petersen bestätigt Ihren Entwurf und leitet Ihnen eine Notiz von Herrn Brandt weiter, die die zu speichernden Angaben samt Beispielwerten aufführt. Für die Implementierung ist jedem Attribut ein geeigneter **Datentyp** zuzuordnen: Ganzzahlen und Gleitkommazahlen erlauben Berechnungen, Zeichenketten speichern Text, Wahrheitswerte bilden zweiwertige Zustände ab. Eine unpassende Wahl führt bei späteren Berechnungen zu Fehlern. Ihr Auftrag: die Attribute mit Datentyp und Sichtbarkeit in der Klasse Rechnung deklarieren."
   ],
   "frage": [
    "Herr Brandt will mit den Beträgen rechnen. Wie muss die Klasse die vier Angaben speichern, damit das Programm richtig damit arbeitet?",
    "Herr Brandt will mit den Beträgen rechnen. Wie muss die Klasse die vier Angaben speichern, damit das Programm richtig mit ihnen umgehen kann?"
   ],
   "weg": [
    "Jede Angabe wird ein Attribut mit Datentyp.",
    "Jede Angabe wird ein Attribut mit passendem Datentyp: int, double, String oder boolean."
   ],
   "fehler": {
    "x": "Diese Attribute hat jemand in die Klasse Rechnung geschrieben:",
    "code": "private int nummer = 1001;\nprivate string kunde = \"Bäckerei Schmitz\";\nprivate int netto = 238,50;\nprivate boolean bezahlt = \"nein\";",
    "q": "Drei Zeilen meldet Java als Fehler. Welche, und warum?",
    "a": "`string` muss großgeschrieben werden (`String`). `238,50` ist keine Zahl im Code: Kommazahlen schreibt man mit Punkt, und der Nettobetrag braucht `double`. `bezahlt` ist ein boolean und kennt nur `true` oder `false`, keinen Text."
   },
   "kern": [
    "Jede Angabe ist ein Attribut: private, Datentyp, Name.",
    "Jede Angabe wird ein Attribut aus Sichtbarkeit, Datentyp und Name: `private int nummer`, `private String kunde`, `private double netto`, `private boolean bezahlt`.",
    "Attribute werden mit Sichtbarkeit, Datentyp und Bezeichner deklariert; der Datentyp legt Wertebereich und zulässige Operationen fest."
   ],
   "praes": {
    "1": "A3",
    "2": "A5",
    "3": "A5"
   },
   "material": [
    {
     "typ": "notiz",
     "von": "Herrn Brandt",
     "text": [
      "**Was eine Rechnung speichern muss:**\n– Rechnungsnummer: immer eine ganze Zahl, z. B. 1001\n– Kunde: der Name der Firma, z. B. Bäckerei Schmitz\n– Nettobetrag: mit Cent, z. B. 238,50 €\n– bezahlt: ja oder nein\n\nBitte nichts vergessen! – Brandt"
     ]
    }
   ],
   "erkunden": [
    "Schauen Sie sich die vier Angaben an. Mit welchen Angaben muss das Programm rechnen? Welche sind Text? Welche Angabe kennt nur ja oder nein?",
    "Ordnen Sie die vier Angaben: Mit welchen muss das Programm rechnen? Welche sind Text? Welche kennen nur zwei Zustände?",
    "Klassifizieren Sie die vier Angaben: Welche sind numerisch (ganzzahlig oder mit Nachkommastellen), welche textuell, welche zweiwertig?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Ein Programm speichert den Betrag als Text: „238,50 €“. Jetzt soll es das Brutto ausrechnen. Was passiert?",
      "Ein Programm speichert den Nettobetrag als Text „238,50 €“. Was passiert, wenn es daraus das Brutto ausrechnen soll?"
     ],
     "opts": [
      "Es rechnet 238,50 · 1,19 richtig aus.",
      [
       "Es kann nicht rechnen. „238,50 €“ sind für den Computer nur Zeichen.",
       "Es kann nicht rechnen – „238,50 €“ ist für den Computer nur eine Folge von Zeichen."
      ],
      "Es rundet auf 238 €.",
      "Es rechnet, aber nur ohne das €-Zeichen."
     ],
     "ok": 1,
     "fb": [
      "Mit Text kann der Computer nicht rechnen. „238,50 €“ sind für ihn Zeichen wie Buchstaben. Zahlen muss man als Zahlen speichern.",
      "Mit Text kann der Computer nicht rechnen – „238,50 €“ sind für ihn Zeichen wie Buchstaben. Wer rechnen will, muss Zahlen als Zahlen speichern."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man müsste …, weil …"
    ],
    "anstoss": [
     [
      "Welche der vier Angaben braucht man zum Rechnen? Welche liest nur ein Mensch?",
      "Welche der vier Angaben braucht das Programm zum Rechnen, welche liest nur ein Mensch?"
     ],
     [
      "Wie viele mögliche Werte hat „bezahlt“?",
      "Wie viele verschiedene Werte kann die Angabe „bezahlt“ überhaupt haben?"
     ]
    ],
    "ideen": [
     {
      "x": "Alles als Text speichern – Text kann alles aufnehmen.",
      "k": [
       "Klingt praktisch. Aber mit Text kann man nicht rechnen. Der Betrag braucht einen Zahl-Typ: **double**.",
       "Klingt praktisch, aber mit Text kann man nicht rechnen. Der Nettobetrag braucht einen Zahl-Datentyp (**double**)."
      ]
     },
     {
      "x": [
       "Für jede Angabe die passende Art wählen: ganze Zahl, Kommazahl, Text oder ja/nein.",
       "Für jede Angabe die passende Art wählen: ganze Zahl, Kommazahl, Text oder ja/nein."
      ],
      "k": [
       "Das ist die Idee der Stunde: Jede Angabe wird ein **Attribut** mit einem **Datentyp**.",
       "Das ist die Idee der Stunde: Jede Angabe wird ein **Attribut** mit passendem **Datentyp**: int, double, String, boolean."
      ]
     },
     {
      "x": "Alles als Kommazahl speichern, dann kann man immer rechnen.",
      "k": [
       "Den Kundennamen kann man nicht als Zahl speichern. Und „Rechnung 1001,0“ wäre seltsam.",
       "Den Kundennamen kann man nicht als Zahl speichern – und eine Rechnungsnummer 1001,0 wäre seltsam."
      ]
     },
     {
      "x": "„bezahlt“ als Text „ja“ oder „nein“ speichern.",
      "k": [
       "Geht, aber es passieren Fehler: „Ja“, „ja“, „jo“ … Für ja/nein gibt es einen eigenen Typ: **boolean**.",
       "Geht, ist aber fehleranfällig („Ja“, „ja“, „jo“ …). Für genau zwei Zustände gibt es einen eigenen Datentyp: **boolean** mit true und false."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "In Java wird jede Angabe ein **Attribut** mit einem **Datentyp**. Ganze Zahl: `int`. Kommazahl: `double`. Text: `String`. Ja oder nein: `boolean`.",
     "Ihre Idee „für jede Angabe die passende Art wählen“ heißt in Java: Jede Angabe wird ein **Attribut** mit einem **Datentyp** – ganze Zahlen `int`, Kommazahlen `double`, Text `String`, ja/nein `boolean`."
    ]
   },
   "cdt": {
    "code": "public class Rechnung\n{\n}",
    "q": "Wie muss die Datei heißen? Was fehlt der Klasse noch?",
    "a": "Die Datei heißt `Rechnung.java`. Die Klasse ist ein leerer Bauplan: Es fehlen die Attribute nummer, kunde, netto und bezahlt."
   }
  },
  "12.1-E03": {
   "tls": [
    "Die Klasse speichert jetzt alle Angaben. Aber Herr Brandt sieht nichts davon. Er kommt in die Entwicklung und fragt: „Wo ist denn meine Rechnung?“ Er hat aufgemalt, wie die Anzeige aussehen soll. Das Brutto ist ihm besonders wichtig. Dort hat er bisher die meisten Fehler gemacht. Ein Java-Programm braucht einen festen Startpunkt. Von dort aus soll es die Rechnung anzeigen. Das Brutto soll das Programm selbst ausrechnen.",
    "Die Klasse kann jetzt alle Angaben speichern – nur sieht Herr Brandt davon nichts. „Und wo ist meine Rechnung?“, fragt er, als er in die Entwicklung kommt. Er hat skizziert, wie die Anzeige aussehen soll. Am wichtigsten ist ihm der Bruttobetrag, denn genau dort sind bisher die meisten Fehler passiert. Damit ein Java-Programm überhaupt startet, braucht es einen festen Startpunkt. Von dort aus soll das Programm die Rechnung im Terminal anzeigen und den Bruttobetrag selbst ausrechnen.",
    "Die Attribute sind implementiert, eine Ausgabe fehlt jedoch. Herr Brandt legt eine Skizze der gewünschten Bildschirmanzeige vor; besonderen Wert legt er auf den automatisch berechneten Bruttobetrag, da hier bislang die meisten Fehler entstanden. Für die Ausführung benötigt das Programm einen definierten Einstiegspunkt, die main-Methode. Ihr Auftrag: ein ausführbares Programm schreiben, das die Rechnung im Terminal ausgibt und den Bruttobetrag berechnet."
   ],
   "frage": [
    "Herr Brandt sieht von der Klasse noch nichts. Wie bringen wir das Programm dazu, zu starten, die Rechnung zu zeigen und das Brutto selbst auszurechnen?",
    "Herr Brandt sieht von der Klasse bisher nichts. Wie bringen wir das Programm dazu, zu starten, die Rechnung anzuzeigen und den Bruttobetrag selbst auszurechnen?"
   ],
   "weg": [
    "Wir schreiben eine main-Methode mit println.",
    "Wir schreiben eine main-Methode und geben mit `System.out.println` aus."
   ],
   "fehler": {
    "x": "Ein Teammitglied wollte das Brutto direkt in der Ausgabe ausrechnen. Das Programm zeigt „Brutto: 200.038.0“ statt „Brutto: 238.0“:",
    "code": "double netto = 200.0;\ndouble steuer = netto * 0.19;\nSystem.out.println(\"Brutto: \" + netto + steuer);",
    "q": "Warum erscheint 200.038.0? Wie muss die Zeile richtig lauten?",
    "a": "Java liest die Zeile von links nach rechts. Nach dem Text `\"Brutto: \"` bedeutet `+` „anhängen“: Erst wird 200.0 als Text angehängt, dann 38.0. Java rechnet hier also nicht, sondern hängt die Zahlen aneinander. Richtig ist, die Rechnung in Klammern zu setzen: `System.out.println(\"Brutto: \" + (netto + steuer));`. Dann rechnet Java zuerst 200.0 + 38.0 = 238.0 und hängt erst das Ergebnis an."
   },
   "kern": [
    "Das Programm startet in `main`. `println` zeigt Text und Werte an.",
    "Ein Programm startet in der main-Methode. `println` gibt aus: Text in Anführungszeichen, Variablen ohne. Den Bruttobetrag rechnet das Programm selbst: `netto * 1.19`.",
    "Die main-Methode ist der Einstiegspunkt; Ausgaben erfolgen über System.out.println, Berechnungen über Variablen und Ausdrücke, deren Auswertungsreihenfolge Klammern steuern."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "material": [
    {
     "typ": "terminal",
     "titel": "Skizze von Herrn Brandt: So soll die Anzeige aussehen",
     "x": "Rechnung 1001 an Bäckerei Schmitz\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
    }
   ],
   "erkunden": [
    "Welche Zeile muss das Programm selbst ausrechnen? Rechnen Sie diese Zeile mit der Hand nach.",
    "Welche Zeile der Anzeige muss das Programm selbst berechnen? Wie rechnen Sie diesen Wert von Hand aus?",
    "Welcher Wert der Ausgabe ist zu berechnen, und nach welcher Formel?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "In der Skizze steht: Netto 200 Euro, Brutto 238 Euro. Wie kommt man auf 238?",
      "In Herrn Brandts Skizze stehen 200 Euro netto und „Brutto: 238.0 Euro“. Wie kommt man auf 238?"
     ],
     "opts": [
      "200 + 19",
      "200 · 1,19",
      "200 · 0,19",
      "200 + 38 Euro Versand"
     ],
     "ok": 1,
     "fb": [
      "Brutto = Netto · 1,19. Das sind 19 % Umsatzsteuer dazu. 200 · 0,19 = 38 ist nur die Steuer. Diese Rechnung soll das Programm selbst machen.",
      "Brutto = Netto · 1,19 (19 % Umsatzsteuer). 200 · 0,19 = 38 ist nur die Steuer selbst. Genau diese Rechnung soll künftig das Programm übernehmen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Zuerst …, dann …"
    ],
    "anstoss": [
     [
      "Ein Programm ist wie ein Rezept: Wo fängt man beim Lesen an?",
      "Ein Programm ist wie ein Rezept: Irgendwo muss man mit dem Lesen anfangen. Wo?"
     ],
     [
      "Was soll in der Skizze Zeile für Zeile auf dem Bildschirm stehen?",
      "Was soll laut Skizze Zeile für Zeile auf dem Bildschirm erscheinen – und welche Zeile muss gerechnet werden?"
     ]
    ],
    "ideen": [
     {
      "x": "Das Brutto vorher mit dem Taschenrechner ausrechnen und ins Programm schreiben.",
      "k": [
       "Dann rechnet wieder ein Mensch. Genau da passieren die Fehler. Das Programm soll rechnen: `netto * 1.19`.",
       "Dann rechnet wieder ein Mensch – genau dort passieren die Fehler. Das Programm soll selbst rechnen: `netto * 1.19`."
      ]
     },
     {
      "x": [
       "Dem Programm sagen, wo es anfängt. Dann gibt es Zeile für Zeile aus und rechnet das Brutto selbst.",
       "Dem Programm sagen, wo es anfangen soll, und es dann Zeile für Zeile ausgeben lassen – das Brutto rechnet es selbst."
      ],
      "k": [
       "Das ist die Idee der Stunde: Der Startpunkt heißt **main-Methode**. Die Ausgabe macht `System.out.println`.",
       "Das ist die Idee der Stunde: Der Startpunkt heißt **main-Methode**, die Ausgabe macht `System.out.println`, die Rechnung `netto * 1.19`."
      ]
     },
     {
      "x": "Das Programm ausführen, dann sieht man die Rechnung in der Objektansicht.",
      "k": [
       "In der Objektansicht sieht man nur die Werte. Keine schöne Anzeige und kein Brutto.",
       "In der Objektansicht sieht man nur die Werte – keine Anzeige für Herrn Brandt und kein Brutto."
      ]
     },
     {
      "x": "Die Rechnung in Word schreiben und ausdrucken.",
      "k": [
       "Dann braucht man kein Programm. Und Word rechnet das Brutto nicht.",
       "Dann wäre das Programm überflüssig – und Word rechnet das Brutto nicht von selbst."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Der feste Startpunkt heißt **main-Methode**. Mit `System.out.println(…)` erscheint eine Zeile im **Terminal**. Das Brutto rechnet das Programm selbst: `netto * 1.19`.",
     "Ihre Idee „sagen, wo das Programm anfängt, und dann Zeile für Zeile ausgeben“: Der feste Startpunkt heißt **main-Methode**. Mit `System.out.println(…)` erscheint eine Zeile im **Terminal**. Und das Brutto rechnet das Programm selbst mit `netto * 1.19`."
    ]
   },
   "cdt": {
    "code": "private int nummer;\nprivate String kunde;\nprivate double netto;\nprivate boolean bezahlt;",
    "q": "Erklären Sie jede Zeile: Sichtbarkeit, Datentyp, Name. Welche Werte zeigt die Objektansicht, wenn nichts zugewiesen ist?",
    "a": "Alle Attribute sind `private`. nummer ist eine ganze Zahl (int), kunde ein Text (String), netto eine Kommazahl (double), bezahlt ja/nein (boolean). Startwerte ohne Zuweisung: 0, null, 0.0, false."
   }
  },
  "12.1-E04": {
   "tls": [
    "Herr Brandt testet das Programm. Er ist zufrieden. Aber dann kommt die nächste Rechnung. Er schreibt eine E-Mail: Für jede neue Rechnung muss jemand den Betrag im Code ändern. Das geht so nicht. Herr Brandt will das Programm starten und den Betrag selbst eintippen. Dann will er sofort das Brutto sehen. Ein Programm kann Eingaben von der Tastatur lesen. Dafür braucht es ein Werkzeug. Java bringt dieses Werkzeug schon mit. Die Zeilen dafür müssen Sie nicht auswendig können. Sie sollen aber verstehen, was jede Zeile macht.",
    "Herr Brandt hat das Programm getestet und ist zufrieden – bis zur nächsten Rechnung. In einer E-Mail beschwert er sich: Für jeden neuen Betrag muss jemand aus der Entwicklung den Code ändern. Er möchte das Programm einfach starten, den Nettobetrag eintippen und sofort das Brutto sehen. Damit ein Programm während des Laufens etwas von der Tastatur lesen kann, braucht es ein Werkzeug, das Java schon mitbringt. Die Zeilen dafür müssen Sie nicht auswendig können, aber Sie sollten verstehen, was jede Zeile tut.",
    "Herr Brandt bemängelt per E-Mail, dass der Nettobetrag fest im Quelltext steht und für jede Rechnung eine Codeänderung nötig ist. Gefordert ist eine Eingabe zur Laufzeit: Der Nettobetrag soll über die Tastatur erfasst und der Bruttobetrag unmittelbar ausgegeben werden. Java stellt dafür die Klasse Scanner bereit. Ihr Auftrag: die Eingabe mit dem Scanner umsetzen und die Funktion der benötigten Anweisungen erläutern."
   ],
   "frage": [
    "Herr Brandt will den Betrag selbst eintippen. Wie kommt die Zahl in das Programm, während es läuft?",
    "Herr Brandt will jeden Betrag selbst eintippen. Wie kommt eine Zahl, die er tippt, in das laufende Programm?"
   ],
   "weg": [
    "Wir lesen mit dem Scanner ein. Die Zeilen dafür kopieren Sie aus der Vorlage.",
    "Wir lesen die Eingabe mit dem Scanner ein. Die vier Zeilen dafür übernehmen Sie aus der Vorlage, Sie müssen sie nicht auswendig können."
   ],
   "fehler": {
    "x": "Java meldet bei diesem Programm „cannot find symbol – class Scanner“:",
    "code": "public class Rechnung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        double netto = sc.nextDouble();\n    }\n}",
    "q": "Was fehlt?",
    "a": "Ganz oben fehlt `import java.util.Scanner;`. Ohne diese Zeile kennt Java die Klasse Scanner nicht."
   },
   "kern": [
    "Der Scanner liest Eingaben: nextInt für ganze Zahlen, nextDouble für Kommazahlen, nextLine für Text.",
    "Eingaben laufen nach dem EVA-Prinzip. Der Scanner braucht import, ein Scanner-Objekt und die passende Methode: nextInt, nextDouble oder nextLine.",
    "Benutzereingaben werden zur Laufzeit über ein Scanner-Objekt auf System.in eingelesen; die Methode richtet sich nach dem Datentyp (nextInt, nextDouble, nextLine)."
   ],
   "praes": {
    "1": "A3",
    "2": "A5",
    "3": "A5"
   },
   "material": [
    {
     "typ": "mail",
     "von": "Thomas Brandt, Buchhaltung",
     "an": "Sie",
     "betreff": "Betrag ändern?",
     "text": [
      "Hallo,\n\ndas Programm rechnet richtig. Danke! Aber ich habe eine Frage. Heute habe ich eine Rechnung über 350 Euro netto. Im Programm steht immer 200 Euro. Muss ich jedes Mal jemanden aus der Entwicklung fragen? Dann ändert er den Betrag im Code. Das dauert zu lange.\n\nKann ich den Betrag nicht selbst eintippen?\n\nGruß\nThomas Brandt",
      "Hallo,\n\ndas Programm rechnet richtig, danke! Aber eine Frage: Heute habe ich eine Rechnung über 350 Euro netto. Im Programm steht immer 200 Euro. Muss ich jetzt jedes Mal jemanden aus der Entwicklung bitten, den Betrag im Code zu ändern? Das dauert viel zu lange.\n\nKann ich den Betrag nicht einfach selbst eintippen?\n\nGruß\nThomas Brandt"
     ]
    },
    {
     "typ": "code",
     "titel": "Ausschnitt aus dem bisherigen Programm",
     "code": "double netto = 200.0;   // steht fest im Code\ndouble brutto = netto * 1.19;\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");"
    }
   ],
   "erkunden": [
    "Welche Zeile im Code muss man bisher für jede neue Rechnung ändern? Warum ist das für Herrn Brandt schlecht?",
    "Welche Zeile müsste man bisher für jede neue Rechnung ändern? Was ist daran für Herrn Brandt unpraktisch?",
    "Welche Anweisung legt den Wert fest, und welche Nachteile hat das im Betrieb?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Im Code steht: `double netto = 200.0;` Herr Brandt hat heute eine Rechnung über 350 Euro. Was muss er bisher tun?",
      "Im Code steht bisher `double netto = 200.0;`. Herr Brandt hat heute eine Rechnung über 350 Euro netto. Was muss er bisher tun?"
     ],
     "opts": [
      "Nichts – das Programm fragt ihn.",
      [
       "Jemanden aus der Entwicklung bitten, die Zahl im Code zu ändern.",
       "Jemanden aus der Entwicklung bitten, die Zahl im Code zu ändern und neu zu starten."
      ],
      "Die Zahl in die Skizze schreiben.",
      "350 ins Terminal tippen, obwohl nichts gefragt wird."
     ],
     "ok": 1,
     "fb": [
      "Genau das ist das Problem: Der Betrag steht fest im Code. Für jede neue Rechnung muss jemand den Code ändern.",
      "Genau das ist das Problem: Der Betrag steht fest im Code. Für jede neue Rechnung muss jemand den Code ändern – das ist langsam und fehleranfällig."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Das Programm müsste …, sodass …"
    ],
    "anstoss": [
     [
      "Wie ist es am Geldautomaten: Wer fragt? Wer tippt? Was passiert mit der Eingabe?",
      "Wie läuft es am Geldautomaten: Wer fragt, wer tippt, und was passiert danach mit der Eingabe?"
     ],
     [
      "Wo muss die getippte Zahl landen, damit man danach mit ihr rechnen kann?",
      "Wo muss die eingetippte Zahl im Programm landen, damit man danach mit ihr rechnen kann?"
     ]
    ],
    "ideen": [
     {
      "x": [
       "Das Programm fragt nach dem Betrag, wartet und merkt sich die Zahl.",
       "Das Programm fragt nach dem Betrag, wartet und merkt sich die eingetippte Zahl."
      ],
      "k": [
       "Das ist die Idee der Stunde: Der **Scanner** liest die Tastatur. `nextDouble()` holt die Zahl in eine **Variable**.",
       "Das ist die Idee der Stunde: Mit dem **Scanner** liest das Programm die Tastatur, `nextDouble()` holt die Zahl in eine **Variable**."
      ]
     },
     {
      "x": "Für jeden typischen Betrag ein eigenes Programm schreiben.",
      "k": [
       "Es gibt unendlich viele Beträge. Das klappt nie.",
       "Es gibt unendlich viele mögliche Beträge – das klappt nie."
      ]
     },
     {
      "x": "Herr Brandt lernt, den Code selbst zu ändern.",
      "k": [
       "Er ist Buchhalter, kein Entwickler. Und jede Änderung im Code kann Fehler bringen.",
       "Er ist Buchhalter, kein Entwickler – und jede Änderung im Code ist eine neue Fehlerquelle."
      ]
     },
     {
      "x": "Alle Beträge vorher in eine Liste im Code schreiben.",
      "k": [
       "Neue Rechnungen kennt man vorher nicht. Die Liste wäre nie aktuell.",
       "Künftige Rechnungen kennt man vorher nicht – die Liste wäre nie aktuell."
      ]
     }
    ],
    "passt": 0,
    "bruecke": [
     "Java hat dafür ein Werkzeug: den **Scanner**. Er liest die Tastatur. `nextDouble()` wartet auf eine Kommazahl. Die Zahl landet in einer **Variablen**. Mit ihr rechnet das Programm weiter.",
     "Ihre Idee „das Programm fragt, wartet und merkt sich die Zahl“: Java bringt dafür ein Werkzeug mit, den **Scanner**. Er liest die Tastatur; `nextDouble()` wartet auf eine Kommazahl, die dann in einer **Variablen** landet – mit ihr rechnet das Programm weiter."
    ]
   },
   "cdt": {
    "code": "double netto = 200.0;\ndouble brutto = netto * 1.19;\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");",
    "q": "Was wird ausgegeben? Erklären Sie den Rechenweg.",
    "a": "Ausgabe: `Brutto: 238.0 Euro`. 200.0 · 1.19 = 238.0; danach werden Text, Wert und „ Euro“ aneinandergehängt."
   }
  },
  "12.1-E05": {
   "tls": [
    "Herr Brandt kann jetzt Beträge eintippen. Aber das Programm kennt immer nur eine Rechnung. Im November hat die wheresoft GmbH 23 Rechnungen geschrieben. Jede hat eine eigene Nummer, einen eigenen Kunden und einen eigenen Betrag. Frau Petersen zeigt Ihnen einen Auszug aus der Liste. „Aus unserem Bauplan sollen jetzt echte Rechnungen werden“, sagt sie. „Letzte Woche fehlte im Test bei einer Rechnung die Nummer. Das darf in der Buchhaltung nicht passieren.“",
    "Herr Brandt kann jetzt Beträge eintippen, doch das Programm kennt immer nur eine einzige Rechnung. Im November hat die wheresoft GmbH 23 Rechnungen geschrieben – jede mit eigener Nummer, eigenem Kunden und eigenem Betrag. Frau Petersen zeigt Ihnen einen Auszug aus der Liste. „Aus unserem Bauplan sollen jetzt echte Rechnungen entstehen“, sagt sie. „Letzte Woche fehlte im Test bei einer Rechnung die Nummer – so etwas darf in der Buchhaltung nicht passieren.“"
   ],
   "frage": [
    "Im November gab es 23 Rechnungen. Wie entstehen aus dem Bauplan viele echte Rechnungen – jede mit ihren eigenen Werten?",
    "Im November gab es 23 Rechnungen. Wie entstehen aus unserem Bauplan viele echte Rechnungen – jede mit ihren eigenen Werten, ohne dass etwas vergessen wird?"
   ],
   "weg": [
    "Wir schreiben einen Konstruktor und erzeugen Objekte mit new.",
    "Wir schreiben einen Konstruktor und erzeugen Rechnungen mit `new`."
   ],
   "fehler": {
    "x": "Mit diesem Konstruktor bleiben alle Rechnungen leer:",
    "code": "public void Rechnung(int nummer, String kunde, double netto)\n{\n    nummer = nummer;\n    kunde = kunde;\n    netto = netto;\n}",
    "q": "Finden Sie die zwei Fehler.",
    "a": "Ein Konstruktor hat keinen Rückgabetyp; mit `void` ist es eine gewöhnliche Methode. Außerdem fehlt `this`: `nummer = nummer;` weist den Parameter sich selbst zu. Richtig: `this.nummer = nummer;`."
   },
   "kern": [
    "Ein Konstruktor füllt eine neue Rechnung. `new` erzeugt sie.",
    "Der Konstruktor heißt wie die Klasse, hat keinen Rückgabetyp und setzt die Attribute. `new Rechnung(…)` erzeugt ein Objekt; `this.netto` meint das Attribut des Objekts.",
    "Ein parametrisierter Konstruktor initialisiert den Zustand eines Objekts bei der Instanziierung mit new; this referenziert das aktuelle Objekt."
   ],
   "praes": {
    "1": "A3",
    "2": "A6",
    "3": "A6"
   },
   "material": [
    {
     "typ": "tabelle",
     "titel": "Rechnungen November 2026 (Auszug aus der Liste von Herrn Brandt)",
     "head": [
      "**Rechnungsnr.**",
      "**Kunde**",
      "**Netto**",
      "**bezahlt**"
     ],
     "rows": [
      [
       "1001",
       "Bäckerei Schmitz",
       "1.030,00 €",
       "ja"
      ],
      [
       "1002",
       "Zweirad Brenner",
       "637,50 €",
       "ja"
      ],
      [
       "1003",
       "Blumenhaus Thelen",
       "708,00 €",
       "nein"
      ]
     ]
    }
   ],
   "erkunden": [
    "Was ist bei den drei Rechnungen gleich? Was ist verschieden? Wie oft braucht man den Bauplan?",
    "Was haben die drei Rechnungen gemeinsam, was ist verschieden? Wie oft müsste man den Bauplan „benutzen“?",
    "Welche Struktur teilen die drei Rechnungen, welche Werte unterscheiden sie, und wie viele Exemplare sind zu erzeugen?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Ein Kollege hat eine Rechnung angelegt. In der Objektansicht steht: nummer = 0, kunde = null, netto = 0.0. Was ist passiert?",
      "Ein Kollege hat eine Rechnung angelegt. Die Objektansicht zeigt: nummer = 0, kunde = null, netto = 0.0. Was ist passiert?"
     ],
     "opts": [
      "Das Programm ist kaputt.",
      [
       "Er hat die Werte nicht eingetragen. Die Rechnung ist leer.",
       "Er hat vergessen, die Werte einzutragen – die Rechnung ist leer."
      ],
      "Die Rechnung wurde gelöscht.",
      "Der Bauplan ist falsch."
     ],
     "ok": 1,
     "fb": [
      "Eine neue Rechnung ist am Anfang leer: 0, null, 0.0. Wer das Eintragen vergisst, hat eine leere Rechnung. Genau das darf nicht passieren.",
      "Eine neu angelegte Rechnung ist zunächst leer (0, null, 0.0). Wer das Eintragen vergisst, bekommt eine leere Rechnung – genau das darf in der Buchhaltung nicht passieren."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man müsste …, sodass …"
    ],
    "anstoss": [
     [
      "Wie ist es bei einem Online-Formular: Kann man „Absenden“ klicken, wenn Pflichtfelder leer sind?",
      "Wie ist es bei einem Online-Formular: Kann man auf „Absenden“ klicken, solange Pflichtfelder leer sind?"
     ],
     [
      "Wann ist der beste Moment für Nummer, Kunde und Betrag: vor, beim oder nach dem Anlegen?",
      "Wann wäre der beste Moment, um Nummer, Kunde und Betrag festzulegen – vor, beim oder nach dem Anlegen der Rechnung?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jede Rechnung eine eigene Klasse schreiben (Rechnung1001, Rechnung1002 …).",
      "k": [
       "23 Klassen mit fast gleichem Code. Und jeden Monat neue. Doppelter Code bringt Fehler.",
       "23 Klassen mit fast gleichem Code – und jeden Monat neue. Doppelter Code ist eine Fehlerquelle."
      ]
     },
     {
      "x": "Eine Rechnung anlegen und danach jeden Wert einzeln eintragen.",
      "k": [
       "Das geht. Aber man kann etwas vergessen – wie im Test.",
       "Funktioniert – aber man kann etwas vergessen, genau wie im Test."
      ]
     },
     {
      "x": [
       "Beim Anlegen die Werte gleich mitgeben. Ohne Werte kein Anlegen.",
       "Beim Anlegen die Werte gleich mitgeben – ohne Werte kein Anlegen."
      ],
      "k": [
       "Das ist die Idee der Stunde: der **Konstruktor**. `new Rechnung(1003, \"Blumenhaus Thelen\", 708.0)` macht ein **Objekt** mit seinen Werten.",
       "Das ist die Idee der Stunde: der **Konstruktor**. Mit `new Rechnung(1003, \"Blumenhaus Thelen\", 708.0)` entsteht ein **Objekt** – gleich mit seinen Werten."
      ]
     },
     {
      "x": "Alle 23 Rechnungen in einem einzigen großen Objekt speichern.",
      "k": [
       "Dann ist eine Rechnung keine Rechnung mehr. Wie man viele Objekte zusammen verwaltet, lernen Sie in Reihe 4.",
       "Dann wäre eine Rechnung keine eigene Rechnung mehr. Wie man viele Objekte gemeinsam verwaltet, lernen Sie in Reihe 4."
      ]
     }
    ],
    "passt": 2,
    "bruecke": [
     "„Beim Anlegen die Werte gleich mitgeben“ heißt in Java **Konstruktor**. Mit `new` entsteht nach dem Bauplan (der **Klasse**) ein **Objekt**. Der Konstruktor sorgt dafür: Jedes Objekt hat von Anfang an seine Werte.",
     "Ihre Idee „beim Anlegen die Werte gleich mitgeben“ heißt in Java **Konstruktor**. Mit `new` entsteht nach dem Bauplan (der **Klasse**) ein **Objekt**. Der Konstruktor sorgt dafür, dass jedes Objekt von Anfang an seine eigenen Werte hat."
    ]
   },
   "cdt": {
    "code": "Scanner sc = new Scanner(System.in);\nSystem.out.println(\"Nettobetrag in Euro:\");\ndouble netto = sc.nextDouble();",
    "q": "Was passiert in jeder Zeile?",
    "a": "1: Ein Scanner wird erzeugt, der die Tastatur liest. 2: Eine Aufforderung erscheint. 3: Die eingetippte Kommazahl wird gelesen und in `netto` gespeichert."
   }
  },
  "12.1-A1": {
   "tls": [
    "Heute ist die Abnahme. Herr Brandt kommt mit einer Checkliste in die Entwicklung. Er will selbst prüfen, ob die Klasse Rechnung alles kann. Das war vereinbart: Werte speichern, Brutto richtig rechnen, Betrag eintippen, mehrere Rechnungen. Wenn alles klappt, unterschreibt er das Abnahmeprotokoll. Er wünscht sich noch etwas: Auch eine Kollegin soll das Programm später verstehen. Was noch nicht klappt, schreiben Sie als Mangel auf. Dann verbessern Sie es.",
    "Heute ist Abnahmetermin. Herr Brandt kommt mit seiner Checkliste in die Entwicklung und will sich selbst davon überzeugen, dass die Klasse Rechnung alles kann, was im Auftrag vereinbart war: Werte speichern, den Bruttobetrag richtig berechnen, den Nettobetrag über die Tastatur einlesen und mehrere Rechnungen gleichzeitig verwalten. Erst wenn alles funktioniert, unterschreibt er das Abnahmeprotokoll. Außerdem möchte er, dass auch eine Kollegin das Programm später verstehen und pflegen kann. Was noch nicht klappt, notieren Sie als Mangel und bessern es nach.",
    "Zum Abschluss der Reihe erfolgt die Abnahme durch den Auftraggeber. Herr Brandt prüft anhand seiner Checkliste, ob die Klasse Rechnung die vereinbarten Anforderungen erfüllt (Speicherung, Bruttoberechnung, Eingabe zur Laufzeit, mehrere Objekte), und bestätigt dies im Abnahmeprotokoll. Zudem fordert er eine verständliche Übergabe, damit Dritte die Klasse warten können. Festgestellte Mängel sind zu dokumentieren und zu beheben."
   ],
   "frage": [
    "Ist die Klasse fertig?",
    "Erfüllt die Klasse Rechnung alles, was vereinbart war?",
    "Erfüllt das Produkt die vereinbarten Anforderungen?"
   ],
   "ideen": [
    "alles testen, was vereinbart war",
    "den Code Zeile für Zeile erklären"
   ],
   "weg": [
    "Wir testen mit der Checkliste und erklären den Code.",
    "Wir testen mit der Checkliste „Fertig ist es, wenn …“, notieren Mängel und übergeben den Code mit Erklärungen an Herrn Brandt."
   ],
   "fehler": {
    "x": "Bei der Übergabe erklärt ein Azubi Zeile 12:",
    "code": "this.nummer = nummer;",
    "q": "„Hier wird nummer gleich nummer gesetzt.“ Was fehlt an dieser Erklärung?",
    "a": "Es fehlt der Unterschied: this.nummer ist das Attribut des Objekts, nummer der Parameter des Konstruktors. Die Zeile speichert den übergebenen Wert im neuen Objekt."
   },
   "kern": [
    "Die Klasse Rechnung ist ein Bauplan. Mit new entstehen Objekte, der Konstruktor speichert ihre Werte.",
    "Die Klasse Rechnung ist der Bauplan mit privaten Attributen; mit new entstehen Objekte, deren Werte der Konstruktor setzt."
   ],
   "praes": "A2",
   "material": [
    {
     "typ": "mail",
     "von": "Thomas Brandt, Buchhaltung",
     "an": "Sie",
     "betreff": "Abnahme der Klasse Rechnung – heute",
     "text": [
      "Hallo,\n\nheute komme ich zur Abnahme. Ich teste diese Punkte:\n\n1. Ich lege eine Rechnung an. In der Objektansicht schaue ich nach: Stimmen alle Werte? Ist die Rechnung noch nicht bezahlt?\n2. Ich tippe 100 Euro netto ein. Brutto müssen 119 Euro herauskommen.\n3. Ich lege zwei Rechnungen an. Jede muss ihre eigenen Werte behalten.\n\nBitte schreiben Sie auch eine kurze Anleitung für die Buchhaltung.\n\nGruß\nThomas Brandt",
      "Hallo,\n\nwie vereinbart komme ich heute zur Abnahme. Ich teste Folgendes:\n\n1. Ich lege eine Rechnung an und schaue in der Objektansicht nach, ob alle Werte stimmen und die Rechnung noch nicht bezahlt ist.\n2. Ich gebe 100 Euro netto ein. Als Brutto müssen 119 Euro herauskommen.\n3. Ich lege zwei Rechnungen an. Jede muss ihre eigenen Werte behalten.\n\nBitte bereiten Sie außerdem eine kurze Anleitung vor, damit wir in der Buchhaltung wissen, wie wir das Programm benutzen.\n\nGruß\nThomas Brandt"
     ]
    }
   ],
   "erkunden": [
    "Welche Wünsche aus dem Auftrag vom Anfang der Reihe will Herr Brandt prüfen? Was können Sie schon sicher?",
    "Welche Anforderungen aus dem Auftrag vom Anfang der Reihe prüft Herr Brandt? Bei welchem Punkt sind Sie sich noch unsicher?",
    "Welche Anforderungen deckt sein Testplan ab, und wo sehen Sie noch Risiken?"
   ],
   "cdt": {
    "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);",
    "q": "Was passiert bei dieser Zeile?",
    "a": "Mit `new` entsteht ein neues Objekt der Klasse Rechnung. Der Konstruktor bekommt Nummer, Kunde und Nettobetrag, speichert sie in den Attributen und setzt bezahlt auf false. `r1` verweist auf das Objekt."
   }
  },
  "12.1-E07": {
   "tls": [
    "Frau Roth zeigt ihre Kontenliste: „Jede Zeile schreibe ich selbst. Einmal so, einmal anders. Und einmal stand da 430 statt 340.“ Heute bekommt das Bonuskonto eine erste Fähigkeit: Es soll sich selbst anzeigen. Immer gleich. Dafür schreiben Sie eine **Methode**.",
    "Frau Roth legt ihre Kontenübersicht auf den Tisch: „Jede Zeile tippe ich von Hand – mal mit ‚Punkte‘, mal mit ‚P.‘, und einmal stand da 430 statt 340.“ Heute bekommt die Klasse Bonuskonto ihre erste Fähigkeit: Jedes Konto soll sich selbst anzeigen, immer im gleichen Format. Fähigkeiten eines Objekts programmiert man als **Methoden**."
   ],
   "frage": [
    "Wie zeigt sich ein Bonuskonto selbst an?",
    "Wie bringt man einem Bonuskonto bei, sich selbst immer gleich anzuzeigen?"
   ],
   "ideen": [
    "eine Vorlage für die Zeile",
    "ein Befehl, den jedes Konto kennt",
    "die Zeile einmal programmieren, oft benutzen"
   ],
   "weg": [
    "Wir schreiben die Methode anzeigen() und rufen sie am Objekt auf.",
    "Wir schreiben die Methode anzeigen() in der Klasse Bonuskonto und rufen sie im Testprogramm an jedem Objekt auf: k1.anzeigen();"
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
   "erkunden": [
    "Schauen Sie auf die Kontenliste. Was steht in jeder Zeile? Was ist bei jeder Zeile gleich?",
    "Welche Angaben hat jede Zeile der Kontenliste? Was ist in jeder Zeile gleich aufgebaut?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "In Frau Roths Liste stehen zwei Zeilen: `Zweirad Brenner – 340 P.` und `Café Morgenrot: 120 Punkte`. Was fällt auf?",
      "In Frau Roths Kontenliste stehen die Zeilen `Zweirad Brenner – 340 P.` und `Café Morgenrot: 120 Punkte`. Was fällt auf?"
     ],
     "opts": [
      "Beide Zeilen sind gleich aufgebaut.",
      [
       "Jede Zeile sieht anders aus. Jede wurde einzeln getippt.",
       "Jede Zeile hat ein anderes Format – und jede wurde einzeln getippt."
      ],
      "Café Morgenrot hat zu wenig Punkte.",
      "Die Liste ist richtig, nur unschön."
     ],
     "ok": 1,
     "fb": [
      "Jede Zeile wurde von Hand getippt. Darum sieht jede anders aus. Bei 200 Kunden gibt es 200 Chancen für Fehler – wie 430 statt 340.",
      "Jede Zeile wurde von Hand getippt und ist anders aufgebaut. Bei 200 Kunden gibt es 200 Gelegenheiten für Tippfehler – wie 430 statt 340."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man müsste … nur einmal …, sodass …"
    ],
    "anstoss": [
     [
      "Wer kennt Kunde und Punkte eines Kontos am besten?",
      "Wer „weiß“ am besten, welcher Kunde und welcher Punktestand zu einem Konto gehören?"
     ],
     [
      "Wie oft möchten Sie das Format „Zweirad Brenner: 340 Punkte“ aufschreiben: einmal oder für jedes Konto neu?",
      "Wie oft möchten Sie das Format „Zweirad Brenner: 340 Punkte“ festlegen – einmal oder für jedes Konto neu?"
     ]
    ],
    "ideen": [
     {
      "x": "Jede Zeile weiter von Hand tippen, nur sorgfältiger.",
      "k": [
       "Bleibt fehleranfällig. Jede Zeile wird einzeln getippt.",
       "Bleibt fehleranfällig: Jede Zeile wird weiter einzeln getippt, das Format kann trotzdem abweichen."
      ]
     },
     {
      "x": [
       "Das Format einmal in der Klasse Bonuskonto festlegen. Dann zeigt sich jedes Konto selbst an.",
       "Das Anzeige-Format einmal in der Klasse Bonuskonto festlegen – dann kann sich jedes Konto selbst anzeigen."
      ],
      "k": [
       "Genau. Einmal schreiben, für jedes Konto benutzen.",
       "Genau: einmal festlegen, an jedem Konto benutzen. Eine Änderung am Format macht man nur an einer Stelle."
      ]
     },
     {
      "x": "Eine Tabellenvorlage mit fester Spaltenbreite anlegen.",
      "k": [
       "Hilft beim Aussehen, aber die Zahlen tippt man weiter selbst ab.",
       "Verbessert das Aussehen, doch die Werte werden weiter von Hand übertragen – der Tippfehler bleibt möglich."
      ]
     },
     {
      "x": "Ein Attribut `anzeige` anlegen, in dem der fertige Text steht.",
      "k": [
       "Dann muss man den Text bei jeder Buchung neu schreiben. Er stimmt schnell nicht mehr.",
       "Der Text müsste bei jeder Buchung neu gesetzt werden und passt schnell nicht mehr zu den Punkten."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Das Format einmal in der Klasse festlegen“ heißt in Java **Methode**. Eine Methode ist eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal: `public void anzeigen()`. Dann ruft man sie an jedem Objekt auf: `k1.anzeigen();`",
     "Ihre Idee „das Format einmal in der Klasse festlegen“ heißt in Java **Methode**: eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal (`public void anzeigen()`) und ruft sie an jedem Objekt auf: `k1.anzeigen();`"
    ]
   },
   "cdt": {
    "code": "public Bonuskonto(String kunde, int punkte)\n{\n    this.kunde = kunde;\n    this.punkte = punkte;\n}",
    "q": "Woran erkennen Sie, dass das ein Konstruktor ist? Was macht `this.punkte = punkte;`?",
    "a": "Er heißt wie die Klasse und hat keinen Rückgabetyp. `this.punkte = punkte;` speichert den Parameter punkte im Attribut punkte des neuen Objekts."
   }
  },
  "12.1-E08": {
   "tls": [
    "Die Konten zeigen sich jetzt selbst an. Aber Frau Roth rechnet noch mit dem Taschenrechner. Sie schreibt: „Ich muss mal 200 Punkte buchen, mal 25. Und Kunden fragen: Was sind meine Punkte in Euro wert?“ Dafür braucht die Methode einen **Wert von außen**. Und sie muss ein **Ergebnis** liefern.",
    "Die Konten zeigen sich jetzt einheitlich an – doch Frau Roth bucht weiterhin mit dem Taschenrechner. Sie schreibt: „Ich muss mal 200 Punkte gutschreiben, mal 25, mal 100 einlösen. Und Kunden fragen ständig, was ihre Punkte in Euro wert sind.“ Dafür muss eine Methode einen **Wert von außen bekommen** – und eine andere ein **Ergebnis zurückliefern**."
   ],
   "frage": [
    "Wie bekommt eine Methode einen Wert, und wie liefert sie ein Ergebnis?",
    "Wie gibt man einer Methode einen Wert mit, und wie liefert sie ein Ergebnis zurück?"
   ],
   "ideen": [
    "beim Aufruf die Anzahl mitgeben",
    "die Methode rechnet und gibt das Ergebnis zurück",
    "den Wert aus den Punkten berechnen"
   ],
   "weg": [
    "Wir schreiben Methoden mit Parametern und mit return.",
    "Wir schreiben eine Methode mit Parameter (gutschreiben) und eine mit Rückgabetyp und `return` (berechneWert)."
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
   "pw": {
    "stolper": {
     "q": [
      "Die Methode `willkommensbonusGeben()` bucht immer 50 Punkte. Frau Roth will Zweirad Brenner 200 Punkte geben. Was tun?",
      "`willkommensbonusGeben()` bucht immer genau 50 Punkte. Frau Roth möchte Zweirad Brenner 200 Punkte gutschreiben. Was ist das Problem?"
     ],
     "opts": [
      "Viermal willkommensbonusGeben() aufrufen.",
      "Eine neue Methode `zweihundertGeben()` schreiben.",
      [
       "Die Methode muss die Anzahl jedes Mal mitbekommen.",
       "Die Methode muss die Anzahl beim Aufruf mitbekommen – jedes Mal eine andere."
      ],
      "Das Konto neu anlegen."
     ],
     "ok": 2,
     "fb": [
      "Für jede Anzahl eine eigene Methode? Bei 25, 30, 200 … geht das nicht. Die Anzahl muss beim Aufruf mitkommen.",
      "Für jede Anzahl eine eigene Methode zu schreiben, ist unmöglich (25, 30, 200 …). Die Anzahl muss beim Aufruf übergeben werden."
     ]
    },
    "start": [
     "Ich würde der Methode …, damit …",
     "Beim Aufruf müsste man … mitgeben, sodass …"
    ],
    "anstoss": [
     [
      "Wo sagen Sie Java beim Aufruf, wie viele Punkte es sein sollen?",
      "An welcher Stelle des Aufrufs `k1.gutschreiben(…)` könnte die Anzahl stehen?"
     ],
     [
      "Kunden fragen: Was sind meine Punkte wert? Wer soll die Antwort ausrechnen?",
      "Kunden fragen nach dem Wert ihrer Punkte. Wer sollte das ausrechnen – und wie kommt das Ergebnis zurück ins Testprogramm?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jede Anzahl eine eigene Methode schreiben.",
      "k": [
       "Viel zu viele Methoden. Bei 37 Punkten fehlt wieder eine.",
       "Unendlich viele Methoden – für jede neue Anzahl fehlt wieder eine."
      ]
     },
     {
      "x": [
       "Beim Aufruf die Anzahl in die Klammern schreiben: `k1.gutschreiben(200);`",
       "Die Anzahl beim Aufruf in den Klammern mitgeben: `k1.gutschreiben(200);`"
      ],
      "k": [
       "Genau. Die Methode bekommt die Zahl mit und rechnet damit.",
       "Genau: Die Methode bekommt den Wert mit und arbeitet damit. Eine Methode für alle Anzahlen."
      ]
     },
     {
      "x": "Das Attribut punkte von außen direkt erhöhen.",
      "k": [
       "Geht, ist aber gefährlich. Niemand prüft, was dort hineingeschrieben wird.",
       "Funktioniert technisch, aber niemand kontrolliert die Werte – genau so entstand das Minus-Konto."
      ]
     },
     {
      "x": "Den Wert in Euro im Testprogramm mit dem Taschenrechner ausrechnen.",
      "k": [
       "Dann rechnet jeder anders. Das Konto kennt seine Punkte selbst am besten.",
       "Dann rechnet jede Stelle anders. Die Rechnung gehört in die Klasse, die die Punkte kennt."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Den Wert in den Klammern nennt man **Argument** (200). In der Methode kommt er im **Parameter** an: `gutschreiben(int anzahl)`. Für das Ergebnis gibt es `return`: `berechneWert()` liefert den Wert in Euro zurück.",
     "Der Wert in den Klammern heißt **Argument** (200); in der Methode kommt er im **Parameter** an: `gutschreiben(int anzahl)`. Für Ergebnisse gibt es den **Rückgabewert**: `berechneWert()` liefert den Wert in Euro mit `return` zurück."
    ]
   },
   "cdt": {
    "code": "public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}",
    "q": "Was bedeutet void? Was gibt `k.anzeigen();` für Café Morgenrot mit 120 Punkten aus?",
    "a": "void: Die Methode gibt nichts zurück. Ausgabe: `Café Morgenrot: 120 Punkte`."
   }
  },
  "12.1-E09": {
   "tls": [
    "Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst. Jetzt steht das Konto bei −180. Frau Roth ruft an: „Das darf nie wieder passieren! Und niemand soll einfach eine Zahl in ein Konto schreiben können.“ Heute schützen Sie die Punkte. Nur Methoden dürfen sie ändern, und die prüfen den Wert.",
    "Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst – das Konto steht bei −180. Frau Roth ist verärgert: „Das darf nie wieder passieren. Und niemand soll den Punktestand einfach überschreiben können!“ Heute schützen Sie die Attribute: Nur Methoden der Klasse dürfen sie ändern – und diese Methoden prüfen jeden Wert."
   ],
   "frage": [
    "Wie schützen wir die Punkte vor falschen Werten?",
    "Wie verhindern wir, dass jemand die Punkte direkt ändert oder zu viel einlöst?"
   ],
   "ideen": [
    "Attribute verstecken",
    "vor dem Abziehen nachsehen, ob genug da ist",
    "nur bestimmte Methoden dürfen ändern"
   ],
   "weg": [
    "Wir machen die Attribute private und prüfen in einloesen mit if.",
    "Wir kapseln die Attribute mit private, schreiben Getter und prüfen in einloesen und im Setter jeden Wert."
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
   "pw": {
    "stolper": {
     "q": [
      "Im Testprogramm steht `k3.punkte = 0;`. Damit wurde das Minus „repariert“. Was ist das Problem?",
      "Frau Roth hat das Minus mit `k3.punkte = 0;` „repariert“. Was ist daran problematisch?"
     ],
     "opts": [
      "Nichts, jetzt stimmt das Konto wieder.",
      [
       "Jeder kann so jede Zahl hineinschreiben. Niemand prüft das.",
       "Jeder kann den Punktestand so beliebig überschreiben – ohne Buchung und ohne Prüfung."
      ],
      "0 ist zu wenig, es müssten 120 sein.",
      "Java verbietet Zuweisungen in main."
     ],
     "ok": 1,
     "fb": [
      "Wer `k3.punkte = …` schreiben darf, kann jede Zahl setzen: −180, 0 oder 99999. Die Klasse merkt davon nichts.",
      "Solange `punkte` von außen zugänglich ist, kann jede Zahl gesetzt werden – −180, 0 oder 99999. Die Klasse kann nichts prüfen."
     ]
    },
    "start": [
     "Ich würde …, damit niemand …",
     "Die Klasse müsste … selbst prüfen, sodass …"
    ],
    "anstoss": [
     [
      "Wer soll entscheiden dürfen, ob eine Einlösung erlaubt ist?",
      "Wer sollte entscheiden, ob eine Einlösung erlaubt ist – das Testprogramm oder das Konto selbst?"
     ],
     [
      "Wie kann man eine Tür so bauen, dass nur ein Weg hineinführt?",
      "Wie lässt sich erzwingen, dass Änderungen nur über einen kontrollierten Weg laufen?"
     ]
    ],
    "ideen": [
     {
      "x": "Im Testprogramm vor jedem Einlösen von Hand nachrechnen.",
      "k": [
       "Das vergisst man leicht. Jedes Testprogramm müsste es neu machen.",
       "Leicht zu vergessen – und jedes Programm, das die Klasse nutzt, müsste es wiederholen."
      ]
     },
     {
      "x": [
       "Die Punkte verstecken. Ändern geht nur über Methoden, die prüfen.",
       "Die Punkte von außen unzugänglich machen; ändern geht nur über Methoden, die jeden Wert prüfen."
      ],
      "k": [
       "Genau. Das Konto passt selbst auf seine Punkte auf.",
       "Genau: Das Konto schützt seine Daten selbst. Jede Änderung läuft über eine prüfende Methode."
      ]
     },
     {
      "x": "Eine Warnung in die Kontenliste schreiben: „Bitte nicht ins Minus!“",
      "k": [
       "Eine Warnung hält niemanden auf.",
       "Ein Hinweis verhindert nichts – das Programm muss es technisch ausschließen."
      ]
     },
     {
      "x": "Nach jeder Buchung prüfen, ob das Konto im Minus ist, und dann auf 0 setzen.",
      "k": [
       "Dann sind die Punkte erst falsch und werden dann falsch repariert.",
       "Dann wäre der Fehler schon passiert – und 0 ist auch nicht der richtige Stand."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Verstecken heißt in Java **private**. Von außen geht es nur über Methoden: Ein **Getter** liest den Wert, `einloesen` prüft vorher mit **if**. Das nennt man **Datenkapselung**.",
     "„Verstecken“ heißt in Java `private`. Zugriff von außen gibt es nur über Methoden: Ein **Getter** liefert den Wert, `einloesen` prüft vorher mit `if`, ob genug Punkte da sind. Dieses Prinzip heißt **Datenkapselung**."
    ]
   },
   "cdt": {
    "code": "public double berechneWert()\n{\n    return punkte / 10.0;\n}",
    "q": "Was liefert die Methode bei 345 Punkten? Was würde `punkte / 10` liefern?",
    "a": "34.5 – mit `punkte / 10` käme 34 heraus, weil Java zwei ganze Zahlen ganzzahlig teilt."
   }
  },
  "12.1-A2": {
   "tls": [
    "Heute ist Abnahme. Frau Roth kommt mit ihrer Liste. Sie prüft: Zeigt sich das Konto an? Bucht es richtig? Lehnt es zu hohe Einlösungen ab? Wenn alles stimmt, unterschreibt sie.",
    "Heute ist Abnahmetermin. Frau Roth prüft mit ihrer Checkliste, ob die Klasse Bonuskonto alles kann, was vereinbart war: einheitlich anzeigen, Punkte buchen, den Wert berechnen und zu hohe Einlösungen ablehnen. Danach stellt sie Rückfragen – und hat einen Änderungswunsch."
   ],
   "frage": [
    "Kann die Klasse Bonuskonto alles, was Frau Roth will?",
    "Erfüllt die Klasse Bonuskonto alle Anforderungen von Frau Roth?"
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
   "kern": [
    "Eine Klasse ist fertig, wenn sie alle Anforderungen erfüllt und man ihren Code erklären kann.",
    "Bei der Abnahme wird das Produkt gegen die vereinbarten Anforderungen geprüft; der Code muss für andere verständlich erklärt werden können."
   ],
   "praes": "A2",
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
   "cdt": {
    "code": "public void einloesen(int anzahl)\n{\n    if (anzahl <= punkte)\n    {\n        punkte = punkte - anzahl;\n    }\n}",
    "q": "Was passiert bei `k.einloesen(300);` mit 120 Punkten?",
    "a": "Nichts wird abgezogen, weil 300 nicht kleiner oder gleich 120 ist. Der Stand bleibt 120."
   }
  },
  "12.1-E10": {
   "tls": [
    "Café Morgenrot ruft an: „Unser Päckchen wog genau 2 kg. Warum haben wir 7,50 Euro bezahlt?“ Herr Nowak schaut in die Preisliste: Bis 2 kg kostet es 4,50 Euro. Er hat sich vertan. Heute bauen Sie die erste Regel: Bis 2 kg 4,50 Euro, sonst 7,50 Euro. Dafür muss das Programm **entscheiden**.",
    "Das Café Morgenrot reklamiert: „Unser Päckchen wog genau 2,0 kg – warum wurden 7,50 Euro berechnet?“ Laut Preisliste kostet eine Sendung bis 2 kg nur 4,50 Euro. Herr Nowak hat sich an der Grenze vertan. Heute programmieren Sie die erste Regel: bis 2 kg 4,50 Euro, sonst 7,50 Euro. Dafür muss das Programm zwischen zwei Fällen **entscheiden**."
   ],
   "frage": [
    "Wie entscheidet ein Programm zwischen zwei Preisen?",
    "Wie lässt man ein Programm abhängig vom Gewicht zwischen zwei Preisen entscheiden – auch genau an der Grenze?"
   ],
   "ideen": [
    "wenn … dann … sonst",
    "eine Bedingung mit dem Gewicht",
    "genau an der Grenze testen"
   ],
   "weg": [
    "Wir schreiben eine Verzweigung mit if und else und testen die Grenze.",
    "Wir programmieren eine Verzweigung mit if und else in berechneKosten() und testen gezielt den Grenzwert."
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
   "pw": {
    "stolper": {
     "q": [
      "Das Päckchen ans Café Morgenrot wog genau 2,0 kg. Laut Liste: bis 2 kg 4,50 €, sonst 7,50 €. Was hätte es kosten müssen?",
      "Das Päckchen an das Café Morgenrot wog genau 2,0 kg. Laut Preisliste kosten Sendungen bis 2 kg 4,50 €, schwerere 7,50 €. Welcher Betrag wäre richtig gewesen?"
     ],
     "opts": [
      [
       "4,50 €, weil „bis 2 kg“ die 2 kg mit einschließt.",
       "4,50 € – „bis 2 kg“ schließt 2,0 kg mit ein."
      ],
      "7,50 €, weil 2 kg schon zu schwer ist.",
      "6,00 €, der Mittelwert.",
      "Das kann man nicht sagen."
     ],
     "ok": 0,
     "fb": [
      "Genau an der Grenze passieren die meisten Fehler. „Bis 2 kg“ heißt: 2 kg zählen noch dazu.",
      "An Grenzen entstehen die meisten Fehler. „Bis 2 kg“ heißt „höchstens 2 kg“ – 2,0 kg gehören noch zum günstigen Preis."
     ]
    },
    "start": [
     "Wenn …, dann …, sonst …",
     "Das Programm müsste prüfen, ob …, und dann …"
    ],
    "anstoss": [
     [
      "Welche Frage muss das Programm zu jeder Sendung stellen?",
      "Welche Ja-nein-Frage muss das Programm zu jeder Sendung beantworten?"
     ],
     [
      "Wie formulieren Sie „bis 2 kg“ als Vergleich?",
      "Wie lässt sich „bis 2 kg“ als Vergleich mit dem Gewicht ausdrücken?"
     ]
    ],
    "ideen": [
     {
      "x": "Herr Nowak soll sich die Grenze besser merken.",
      "k": [
       "Bleibt fehleranfällig. Bei vielen Sendungen vertut man sich wieder.",
       "Bleibt fehleranfällig – bei vielen Sendungen am Tag passiert der Fehler wieder."
      ]
     },
     {
      "x": [
       "Das Programm prüft: Ist das Gewicht höchstens 2 kg? Wenn ja, 4,50 €, sonst 7,50 €.",
       "Das Programm prüft eine Bedingung: Gewicht höchstens 2 kg? Wenn ja 4,50 €, sonst 7,50 €."
      ],
      "k": [
       "Genau. Eine Frage, zwei Antworten.",
       "Genau: eine Bedingung, zwei mögliche Wege."
      ]
     },
     {
      "x": "Für jedes mögliche Gewicht den Preis einzeln eintragen.",
      "k": [
       "Es gibt unendlich viele Gewichte, zum Beispiel 1,37 kg.",
       "Gewichte sind Kommazahlen – es gibt unendlich viele davon."
      ]
     },
     {
      "x": "Immer 7,50 € nehmen, dann ist es nie zu wenig.",
      "k": [
       "Dann zahlen Kunden zu viel. Das gibt Ärger.",
       "Dann zahlen Kunden zu viel – das führt zu Reklamationen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Wenn …, dann …, sonst …“ heißt in Java **if** und **else**: `if (gewicht <= 2) { … } else { … }`. Das nennt man **Verzweigung**.",
     "„Wenn – dann – sonst“ heißt in Java `if` und `else`: `if (gewicht <= 2) { … } else { … }`. Diese Kontrollstruktur heißt **Verzweigung**."
    ]
   },
   "cdt": {
    "code": "public String getEmpfaenger()\n{\n    return empfaenger;\n}",
    "q": "Was liefert die Methode? Woran erkennen Sie das?",
    "a": "Einen Text (String), nämlich den Wert des Attributs empfaenger. Das zeigen der Rückgabetyp String und return."
   }
  },
  "12.1-E11": {
   "tls": [
    "Die Regel für 2 kg stimmt jetzt. Aber Herrn Nowaks Preisliste hat vier Stufen. Und dazu kommen Express und Abholung. Zweirad Brenner schickt 8 kg Express. Was kostet das? Heute bauen Sie die ganze Preisliste ein.",
    "Die Grenze bei 2 kg stimmt jetzt – doch Herrn Nowaks Preisliste hat vier Gewichtsstufen, und dazu kommen die Versandarten Express und Abholung. Zweirad Brenner möchte 8 kg per Express verschicken. Heute bilden Sie die vollständige Preisliste im Programm ab."
   ],
   "frage": [
    "Wie bringt man vier Preisstufen und drei Versandarten ins Programm?",
    "Wie lassen sich mehr als zwei Fälle übersichtlich programmieren – für Gewichtsbereiche und für feste Versandarten?"
   ],
   "ideen": [
    "mehrere if hintereinander",
    "von der kleinsten Grenze aufwärts prüfen",
    "für jede Versandart einen Fall"
   ],
   "weg": [
    "Wir nutzen else if für die Stufen und switch für die Versandart.",
    "Wir programmieren die Staffel mit else if und die Versandart mit switch-case und testen jede Grenze."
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
   "pw": {
    "stolper": {
     "q": [
      "Ein Teammitglied prüft zuerst `gewicht <= 31.5`, dann `gewicht <= 10`, dann `gewicht <= 2`. Was kostet 1 kg?",
      "Ein Teammitglied prüft die Stufen in der Reihenfolge `<= 31.5`, `<= 10`, `<= 2`. Welchen Preis bekommt eine Sendung mit 1 kg?"
     ],
     "opts": [
      "4,50 €",
      "7,50 €",
      [
       "12,00 €, weil schon die erste Bedingung stimmt.",
       "12,00 € – schon die erste Bedingung ist wahr."
      ],
      "gar keinen"
     ],
     "ok": 2,
     "fb": [
      "1 ist kleiner als 31,5. Darum greift schon die erste Stufe. Die Reihenfolge ist wichtig.",
      "1 <= 31,5 ist bereits wahr, alle weiteren Stufen werden übersprungen. Die Reihenfolge der Bedingungen entscheidet."
     ]
    },
    "start": [
     "Zuerst prüft man …, dann …",
     "Für die Versandart könnte man …"
    ],
    "anstoss": [
     [
      "Mit welcher Grenze sollte man anfangen?",
      "Mit welcher Grenze sollte die Prüfung beginnen, damit jede Sendung in der richtigen Stufe landet?"
     ],
     [
      "Bei der Versandart gibt es nur S, E und A. Braucht man dafür Vergleiche wie „kleiner als“?",
      "Die Versandart hat genau drei feste Werte. Braucht man dafür Bereichsvergleiche?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jede Stufe ein eigenes if, ohne else.",
      "k": [
       "Dann werden mehrere ifs wahr. Der letzte Preis überschreibt die anderen.",
       "Dann können mehrere Bedingungen wahr sein, und der zuletzt gesetzte Preis gewinnt."
      ]
     },
     {
      "x": [
       "Die Stufen von unten nach oben prüfen. Die erste wahre zählt. Die Versandart danach getrennt behandeln.",
       "Die Stufen von der kleinsten Grenze an prüfen – die erste wahre zählt – und die Versandart danach getrennt behandeln."
      ],
      "k": [
       "Genau. Erst das Gewicht, dann die Versandart.",
       "Genau: erst die Staffel, dann der Zuschlag für die Versandart."
      ]
     },
     {
      "x": "Für jede Kombination aus Gewicht und Versandart eine eigene Methode.",
      "k": [
       "Das wären 12 Methoden. Zu viel.",
       "Das wären zwölf Methoden – unübersichtlich und fehleranfällig."
      ]
     },
     {
      "x": "Herr Nowak rechnet den Express-Zuschlag selbst dazu.",
      "k": [
       "Genau das hat er schon einmal vergessen.",
       "Genau das wurde schon einmal vergessen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Stufen prüft man mit **else if**: Die erste wahre Bedingung entscheidet. Für feste Werte wie S, E, A gibt es **switch-case**.",
     "Für Stufen nutzt man `else if` – die erste wahre Bedingung entscheidet. Für einen Wert mit festen Möglichkeiten (S, E, A) ist `switch-case` übersichtlicher."
    ]
   },
   "cdt": {
    "code": "if (gewicht <= 2)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}",
    "q": "Was liefert der Code bei 2.0 kg und bei 2.1 kg?",
    "a": "4.5 bei 2.0 kg (2.0 <= 2 ist wahr), 7.5 bei 2.1 kg."
   }
  },
  "12.1-E12": {
   "tls": [
    "Herr Nowak muss das Programm für jede Sendung neu starten. Das nervt. Und als er aus Versehen 0 kg eintippt, rechnet das Programm trotzdem. Heute soll das Programm sich **wiederholen**: Das Menü kommt wieder, bis er „Ende“ wählt. Falsche Gewichte fragt es neu ab.",
    "Herr Nowak muss das Programm für jede Sendung neu starten – an einem Tag mit 40 Sendungen ist das mühsam. Außerdem hat er versehentlich 0 kg eingetippt, und das Programm hat trotzdem gerechnet. Heute lernt das Programm, sich zu **wiederholen**: Das Menü erscheint, bis „Ende“ gewählt wird, und ungültige Gewichte werden erneut abgefragt."
   ],
   "frage": [
    "Wie wiederholt ein Programm etwas, bis eine Bedingung erfüllt ist?",
    "Wie lässt man ein Programm Anweisungen wiederholen, bis eine Bedingung erfüllt ist – mindestens einmal oder nur bei Bedarf?"
   ],
   "ideen": [
    "das Menü immer wieder anzeigen",
    "so lange fragen, bis die Eingabe stimmt",
    "eine Zahl für „Ende“"
   ],
   "weg": [
    "Wir bauen ein Menü mit do-while und eine Prüfung mit while.",
    "Wir programmieren das Menü mit do-while (fußgesteuert) und die Eingabeprüfung mit while (kopfgesteuert)."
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
   "erkunden": [
    "Was soll immer wieder passieren? Wann soll es aufhören?",
    "Welche Teile des Programms sollen sich wiederholen, und woran erkennt das Programm, wann es aufhören soll?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Herr Nowak tippt aus Versehen 0 kg. Das Programm rechnet 4,50 €. Was ist das Problem?",
      "Herr Nowak gibt versehentlich 0 kg ein, das Programm berechnet 4,50 €. Worin liegt das Problem?"
     ],
     "opts": [
      "Der Preis ist falsch, es müssten 7,50 € sein.",
      [
       "Das Programm prüft die Eingabe nicht und fragt nicht nach.",
       "Das Programm prüft die Eingabe nicht und fragt nicht erneut nach."
      ],
      "0 kg gibt es nicht, also ist alles in Ordnung.",
      "Das Menü fehlt."
     ],
     "ok": 1,
     "fb": [
      "0 kg ist ein Tippfehler. Das Programm sollte so lange fragen, bis das Gewicht stimmt.",
      "0 kg ist offensichtlich ein Eingabefehler. Das Programm sollte so lange nachfragen, bis ein gültiges Gewicht eingegeben wurde."
     ]
    },
    "start": [
     "Das Programm soll so lange …, bis …",
     "Solange …, soll das Programm …"
    ],
    "anstoss": [
     [
      "Wie oft muss das Programm nachfragen? Wissen Sie das vorher?",
      "Wie oft muss das Programm nachfragen – und steht das vorher fest?"
     ],
     [
      "Soll das Menü auch dann einmal erscheinen, wenn Herr Nowak gleich aufhören will?",
      "Muss das Menü mindestens einmal erscheinen?"
     ]
    ],
    "ideen": [
     {
      "x": "Einmal nachfragen mit if.",
      "k": [
       "Wer zweimal falsch tippt, kommt trotzdem durch.",
       "Bei zwei Fehleingaben hintereinander kommt der Fehler trotzdem durch."
      ]
     },
     {
      "x": [
       "Wiederholen, solange die Eingabe falsch ist. Das Menü wiederholen, bis „Ende“ gewählt wird.",
       "Nachfragen wiederholen, solange die Eingabe ungültig ist – und das Menü wiederholen, bis „Ende“ gewählt wird."
      ],
      "k": [
       "Genau. Beides ist eine Wiederholung mit Bedingung.",
       "Genau: In beiden Fällen wird wiederholt, solange eine Bedingung gilt."
      ]
     },
     {
      "x": "Den Code für 40 Sendungen 40-mal untereinander schreiben.",
      "k": [
       "Und bei 41 Sendungen? Das passt nie.",
       "Und bei 41 Sendungen? Die Anzahl ist vorher nicht bekannt."
      ]
     },
     {
      "x": "Herr Nowak soll vorsichtiger tippen.",
      "k": [
       "Tippfehler passieren immer. Das Programm muss sie abfangen.",
       "Tippfehler lassen sich nie ganz vermeiden – das Programm muss sie abfangen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„So lange wiederholen, wie …“ heißt in Java **while**. Soll es mindestens einmal laufen, nimmt man **do-while**.",
     "„Wiederholen, solange eine Bedingung gilt“ heißt in Java `while`. Soll der Rumpf mindestens einmal laufen – wie beim Menü –, nimmt man `do-while`."
    ]
   },
   "cdt": {
    "code": "switch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n        break;\n    default:\n        break;\n}",
    "q": "Was passiert bei art = \"S\"? Wozu dient break?",
    "a": "Bei \"S\" greift default, die Kosten bleiben gleich. break beendet den switch, damit Java nicht in den nächsten Fall weiterläuft."
   }
  },
  "12.1-E12b": {
   "tls": [
    "Das Autohaus Ruhrblick bestellt vier Kassensysteme. Jedes kommt in ein eigenes Paket. Letztes Mal hatte ein Paket kein Etikett. Herr Nowak möchte: Das Programm druckt genau so viele Etiketten, wie Pakete da sind.",
    "Das Autohaus Ruhrblick hat vier Kassensysteme bestellt, jedes kommt in ein eigenes Paket. Beim letzten Mal war ein Paket nicht beschriftet. Herr Nowak wünscht sich, dass das Programm für jede Sendung genau so viele Etiketten druckt, wie Pakete verschickt werden."
   ],
   "frage": [
    "Wie druckt ein Programm genau n Etiketten?",
    "Wie wiederholt man eine Anweisung genau so oft, wie es Pakete gibt?"
   ],
   "ideen": [
    "mitzählen",
    "von 1 bis zur Anzahl",
    "die Anzahl als Parameter"
   ],
   "weg": [
    "Wir nutzen eine for-Schleife, die bis zur Anzahl zählt.",
    "Wir programmieren eine Zählschleife mit for, die von 1 bis zur Paketanzahl zählt."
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
   "erkunden": [
    "Wie oft soll das Etikett gedruckt werden? Wissen Sie das vorher?",
    "Wie oft muss gedruckt werden, und steht diese Zahl schon vor dem Drucken fest?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Vier Pakete, Herr Nowak schreibt die Etiketten von Hand. Was kann passieren?",
      "Herr Nowak beschriftet vier Pakete von Hand. Was kann dabei passieren?"
     ],
     "opts": [
      "Nichts, vier Etiketten sind wenig.",
      [
       "Er verzählt sich oder vergisst ein Etikett.",
       "Er verzählt sich, vergisst ein Etikett oder schreibt eine Nummer doppelt."
      ],
      "Die Pakete werden zu schwer.",
      "Das Programm stürzt ab."
     ],
     "ok": 1,
     "fb": [
      "Genau das ist beim Autohaus Ruhrblick passiert. Ein Programm verzählt sich nicht.",
      "Genau das ist beim Autohaus Ruhrblick passiert. Ein Programm, das mitzählt, macht diesen Fehler nicht."
     ]
    },
    "start": [
     "Das Programm zählt von … bis … und …",
     "Für jede Zahl von 1 bis … soll …"
    ],
    "anstoss": [
     [
      "Wissen Sie vorher, wie oft gedruckt wird?",
      "Steht vor dem Drucken fest, wie viele Etiketten gebraucht werden?"
     ],
     [
      "Was ändert sich von Etikett zu Etikett?",
      "Welcher Teil des Etiketts ändert sich von Paket zu Paket?"
     ]
    ],
    "ideen": [
     {
      "x": "Vier println-Zeilen untereinander schreiben.",
      "k": [
       "Klappt nur bei genau vier Paketen.",
       "Funktioniert nur bei genau vier Paketen."
      ]
     },
     {
      "x": [
       "Von 1 bis zur Anzahl zählen und bei jeder Zahl ein Etikett drucken.",
       "Von 1 bis zur Paketanzahl zählen und bei jedem Schritt ein Etikett drucken."
      ],
      "k": [
       "Genau. Die Anzahl steht vorher fest.",
       "Genau: Die Anzahl steht vorher fest, ein Zähler läuft mit."
      ]
     },
     {
      "x": "Ein Menü: Herr Nowak drückt für jedes Etikett eine Taste.",
      "k": [
       "Dann muss er wieder selbst zählen.",
       "Dann zählt wieder Herr Nowak – und kann sich verzählen."
      ]
     },
     {
      "x": "Nur ein Etikett drucken und „4 Pakete“ draufschreiben.",
      "k": [
       "Dann fehlen auf drei Paketen die Etiketten.",
       "Dann sind drei Pakete unbeschriftet."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Wenn man vorher weiß, wie oft, nimmt man die Zählschleife **for**: `for (int i = 1; i <= anzahl; i++)`.",
     "Steht die Anzahl der Wiederholungen vorher fest, nutzt man die Zählschleife `for`: `for (int i = 1; i <= anzahl; i++)` – Start, Bedingung, Schritt."
    ]
   },
   "cdt": {
    "code": "int wahl;\ndo\n{\n    wahl = sc.nextInt();\n}\nwhile (wahl != 0);",
    "q": "Wie oft läuft die Schleife mindestens? Wann endet sie?",
    "a": "Mindestens einmal, weil do-while erst am Ende prüft. Sie endet, wenn 0 eingegeben wird."
   }
  },
  "12.1-A3": {
   "tls": [
    "Heute ist Abnahme. Herr Nowak testet den Versandkostenrechner: Stimmen die Preise an jeder Grenze? Kommt das Menü immer wieder? Werden falsche Gewichte abgelehnt? Dann stellt er Fragen.",
    "Heute ist Abnahmetermin. Herr Nowak prüft mit seiner Checkliste, ob der Versandkostenrechner alles kann, was vereinbart war: richtige Preise an jeder Grenze, Express und Abholung, ein Menü bis „Ende“, die Prüfung ungültiger Gewichte und den Etikettendruck. Danach stellt er Rückfragen – und hat einen Änderungswunsch."
   ],
   "frage": [
    "Kann der Versandkostenrechner alles, was Herr Nowak will?",
    "Erfüllt der Versandkostenrechner alle Anforderungen von Herrn Nowak?"
   ],
   "ideen": [
    "jede Grenze testen",
    "vorher aufschreiben, was herauskommen muss",
    "Fachwörter benutzen"
   ],
   "weg": [
    "Wir testen mit Grenzwerten, sagen die Ausgabe voraus und erklären den Code.",
    "Wir testen gezielt mit Grenzwerten, sagen die Ausgabe von VersandTest voraus und übergeben das Produkt mit Erklärung."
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
   "cdt": {
    "code": "for (int i = 1; i <= 3; i++)\n{\n    System.out.println(\"Paket \" + i);\n}",
    "q": "Was gibt die Schleife aus?",
    "a": "Paket 1, Paket 2, Paket 3 – je in einer Zeile."
   }
  },
  "12.1-E13": {
   "tls": [
    "Herr Lindner zeigt auf seine Liste: „Scantec steht hier zweimal. Einmal mit Bielefeld, einmal mit Gütersloh. Was stimmt denn jetzt?“ Heute bekommt jeder Artikel einen Verweis auf seinen Lieferanten. Die Lieferantendaten gibt es dann nur noch einmal.",
    "Herr Lindner zeigt auf seine Bestandsliste: „Scantec steht hier zweimal – einmal mit Bielefeld, einmal mit Gütersloh. Was stimmt denn nun?“ Der Lieferant ist umgezogen, geändert wurde aber nur eine Zeile. Heute sorgen Sie dafür, dass die Lieferantendaten nur noch **einmal** existieren und jeder Artikel auf seinen Lieferanten **verweist**."
   ],
   "frage": [
    "Wie kennt ein Artikel seinen Lieferanten?",
    "Wie kann ein Artikel seinen Lieferanten kennen, ohne dessen Daten zu kopieren?"
   ],
   "ideen": [
    "den Lieferanten nur einmal speichern",
    "im Artikel nur auf den Lieferanten zeigen",
    "eine Lieferantennummer statt der Daten"
   ],
   "weg": [
    "Wir legen eine Klasse Lieferant an und geben jedem Artikel ein Attribut vom Typ Lieferant.",
    "Wir zeichnen die Assoziation im Klassendiagramm, legen die Klasse Lieferant an und geben dem Artikel ein Attribut `private Lieferant lieferant;`."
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
   "erkunden": [
    "Suchen Sie in der Liste: Welche Angaben stehen mehrmals da? Wo widersprechen sie sich?",
    "Welche Lieferantendaten stehen in der Liste mehrfach, und wo widersprechen sie sich?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Scantec ist nach Gütersloh gezogen. In der Liste steht Scantec bei 4 Artikeln. Wie viele Stellen muss man ändern? Was passiert, wenn man eine vergisst?",
      "Scantec ist nach Gütersloh gezogen und steht in Herrn Lindners Liste bei 4 Artikeln. Wie viele Stellen muss man ändern – und was passiert, wenn man eine vergisst?"
     ],
     "opts": [
      "Eine Stelle. Alles gut.",
      [
       "Vier Stellen. Vergisst man eine, steht Scantec mit zwei Orten in der Liste.",
       "Vier Stellen – vergisst man eine, steht Scantec mit zwei Orten in der Liste."
      ],
      "Keine. Der Ort ist egal.",
      "Vier Stellen, aber Java korrigiert Fehler selbst."
     ],
     "ok": 1,
     "fb": [
      "Wer dieselben Daten mehrmals speichert, muss jede Änderung mehrmals machen. Vergisst man eine Stelle, widersprechen sich die Daten. Genau das ist passiert.",
      "Wer dieselben Daten mehrfach speichert, muss jede Änderung mehrfach machen. Vergisst man eine Stelle, widersprechen sich die Daten – genau das ist passiert."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Jeder Lieferant …, und jeder Artikel …"
    ],
    "anstoss": [
     [
      "In Ihrem Handy steht jeder Kontakt einmal. Wie „weiß“ eine Nachricht, von wem sie kommt?",
      "In Ihrem Handy steht jeder Kontakt genau einmal. Wie „weiß“ eine Nachricht trotzdem, von wem sie kommt?"
     ],
     [
      "Was muss der Artikel über den Lieferanten speichern: seine ganzen Daten? Oder nur, wer er ist?",
      "Was müsste der Artikel über den Lieferanten speichern – seine ganzen Daten oder nur, wer er ist?"
     ]
    ],
    "ideen": [
     {
      "x": "Bei jedem Artikel die Lieferantendaten weiter abtippen, aber besser aufpassen.",
      "k": [
       "Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden.",
       "Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden."
      ]
     },
     {
      "x": [
       "Jeden Lieferanten nur einmal als eigenes Objekt anlegen. Jeder Artikel merkt sich nur, welcher Lieferant gemeint ist.",
       "Jeden Lieferanten nur einmal als eigenes Objekt anlegen. Jeder Artikel merkt sich nur, welcher Lieferant gemeint ist."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: eine **Assoziation**. Der Artikel bekommt das Attribut `private Lieferant lieferant;`. Das ist ein **Verweis** auf das eine Lieferant-Objekt.",
       "Das ist die Idee der Lerneinheit: eine **Assoziation**. Der Artikel bekommt das Attribut `private Lieferant lieferant;` – einen **Verweis** auf das eine Lieferant-Objekt."
      ]
     },
     {
      "x": "Die Lieferantendaten ganz weglassen.",
      "k": [
       "Dann weiß niemand mehr, wo man nachbestellen muss.",
       "Dann weiß niemand mehr, bei wem nachbestellt werden muss."
      ]
     },
     {
      "x": "Bei einem Umzug alle Artikel löschen und neu anlegen.",
      "k": [
       "Viel Arbeit. Und dabei können Bestände verloren gehen.",
       "Viel Arbeit – und dabei können Bestände verloren gehen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Jeden Lieferanten einmal, der Artikel zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Der Artikel bekommt ein Attribut vom Typ `Lieferant`: `private Lieferant lieferant;`. Zieht der Lieferant um, ändert man den Ort einmal im Lieferant-Objekt. Alle Artikel sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen.",
     "Ihre Idee „jeden Lieferanten einmal, der Artikel zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Der Artikel bekommt ein Attribut vom Typ `Lieferant` (`private Lieferant lieferant;`). Ändert sich der Ort, ändert man ihn einmal im Lieferant-Objekt – alle Artikel sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen."
    ]
   },
   "cdt": {
    "code": "for (int i = 1; i <= anzahl; i++)\n{\n    System.out.println(\"Paket \" + i + \" von \" + anzahl);\n}",
    "q": "Wie oft läuft die Schleife bei anzahl = 3? Welche Werte nimmt i an?",
    "a": "Dreimal; i ist 1, 2, 3 (danach 4, dann endet die Schleife)."
   }
  },
  "12.1-E21": {
   "tls": [
    "Herr Lindner fragt: „Wie viele Thermorollen gehen eigentlich pro Tag raus?“ Er hat die Warenausgänge von Montag bis Freitag notiert. Für jeden Tag eine eigene Variable? Für ein ganzes Jahr wären das über 250 Variablen. Heute lernen Sie das **Array** kennen: viele Werte in einer Variablen.",
    "Herr Lindner möchte wissen, wie viele Thermorollen pro Tag das Lager verlassen, an welchem Tag am meisten los war und an wie vielen Tagen es mehr als 10 Stück waren. Er hat die Warenausgänge von Montag bis Freitag notiert – mit Ihrem bisherigen Wissen bräuchten Sie fünf Variablen, für ein ganzes Jahr über 250. Heute lernen Sie das **Array** kennen."
   ],
   "frage": [
    "Wie speichert man viele Werte auf einmal?",
    "Wie speichert man viele gleichartige Werte in einer Variablen und rechnet mit allen?"
   ],
   "ideen": [
    "eine Reihe von Fächern mit Nummern",
    "alle Werte in einen Behälter",
    "eine Schleife über alle"
   ],
   "weg": [
    "Wir legen ein Array an und durchlaufen es mit for.",
    "Wir legen ein Array `int[]` an, greifen über den Index zu und berechnen mit `for` und `length` Summe, Durchschnitt, Maximum und Anzahl."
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
   "pw": {
    "stolper": {
     "q": [
      "Für die fünf Tage bräuchte man bisher fünf Variablen: montag bis freitag. Herr Lindner will jetzt den ganzen Monat auswerten. Was passiert?",
      "Mit dem bisherigen Wissen bräuchte man für die fünf Tage fünf Variablen: montag bis freitag. Was passiert, wenn Herr Lindner den ganzen Monat auswerten will?"
     ],
     "opts": [
      "Nichts, fünf reichen.",
      [
       "Man muss viele neue Variablen anlegen und den Code an vielen Stellen ändern.",
       "Man muss viele neue Variablen anlegen und den Code an mehreren Stellen ergänzen."
      ],
      "Java legt die Variablen selbst an.",
      "Die anderen Tage werden nicht beachtet."
     ],
     "ok": 1,
     "fb": [
      "Für jeden weiteren Tag müsste man das Programm ändern. Für ein Jahr wären es über 250 Variablen.",
      "Für jeden weiteren Tag müsste man das Programm an mehreren Stellen ändern – für ein Jahr wären es über 250 Variablen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Alle Tageswerte …, dann …"
    ],
    "anstoss": [
     [
      "Denken Sie an eine Tablettenbox: viele Fächer, durchnummeriert, alle gleich.",
      "Denken Sie an eine Tablettenbox für die Woche: viele gleiche Fächer, durchnummeriert."
     ],
     [
      "Wie zählen Sie eine lange Liste von Hand zusammen? Zeile für Zeile?",
      "Wie gehen Sie vor, wenn Sie eine lange Liste von Hand zusammenzählen?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jeden Tag eine eigene Variable.",
      "k": [
       "Klappt nur, solange es wenige und immer gleich viele Werte sind.",
       "Klappt nur, solange die Zahl der Werte klein und fest ist – und jeder Wert muss einzeln im Code stehen."
      ]
     },
     {
      "x": [
       "Alle Werte in nummerierte Fächer legen. Dann Fach für Fach durchgehen.",
       "Alle Werte in eine nummerierte Reihe von Fächern legen und dann Fach für Fach durchgehen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: ein **Array** (`int[] ausgaenge`). Man greift über den **Index** zu: `ausgaenge[0]`. Eine `for`-Schleife geht bis `ausgaenge.length`.",
       "Das ist die Idee der Lerneinheit: ein **Array** (`int[] ausgaenge`), Zugriff über den **Index** (`ausgaenge[0]`) und eine `for`-Schleife bis `ausgaenge.length`."
      ]
     },
     {
      "x": "Die Werte in einen langen Text schreiben: \"12;7;15;…\"",
      "k": [
       "Mit Text kann das Programm nicht rechnen. Man müsste ihn erst wieder zerlegen.",
       "Mit Text kann das Programm nicht rechnen – man müsste ihn erst wieder zerlegen."
      ]
     },
     {
      "x": "Die Summe vorher mit dem Taschenrechner ausrechnen und nur sie speichern.",
      "k": [
       "Dann kennt das Programm weder den stärksten Tag noch die Anzahl der Tage über 10 Stück.",
       "Dann kennt das Programm weder den stärksten Tag noch die Anzahl der Tage über 10 Stück."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `int[] ausgaenge = {12, 7, 15, 4, 9};`. Jedes Fach hat einen **Index**. Er beginnt bei 0. Mit `for (int i = 0; i < ausgaenge.length; i++)` geht das Programm alle Fächer durch. So rechnet es Summe, Maximum und Anzahl aus.",
     "Ihre Idee „nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `int[] ausgaenge = {12, 7, 15, 4, 9};`. Jedes Fach hat einen **Index**, beginnend bei 0. Mit `for (int i = 0; i < ausgaenge.length; i++)` durchläuft das Programm alle Fächer und berechnet Summe, Maximum und Anzahl."
    ]
   },
   "cdt": {
    "code": "System.out.println(a1.getLieferant().getFirma());",
    "q": "Was passiert hier Schritt für Schritt?",
    "a": "a1.getLieferant() liefert das Lieferant-Objekt des Artikels, an dem getFirma() aufgerufen wird. Ausgegeben wird der Firmenname."
   }
  },
  "12.1-E15": {
   "tls": [
    "Jede Woche nimmt wheresoft neue Artikel ins Sortiment. Ein Array hat aber eine feste Länge. Herr Lindner sagt: „Ich weiß doch nicht, wie viele Artikel es nächstes Jahr sind!“ Heute bekommt das Lager eine Liste, die mitwächst.",
    "Jede Woche kommen neue Artikel ins Sortiment – ein Array mit fester Länge ist da schnell voll. „Ich weiß doch heute nicht, wie viele Artikel wir nächstes Jahr führen“, sagt Herr Lindner. Heute bekommt das Lager eine **Liste, die mitwächst**, und kann den Gesamtbestand ausrechnen."
   ],
   "frage": [
    "Wie speichert man beliebig viele Artikel?",
    "Wie speichert ein Programm beliebig viele Artikel und rechnet mit allen?"
   ],
   "ideen": [
    "eine Liste ohne feste Länge",
    "jeden neuen Artikel hinten anhängen",
    "alle Bestände addieren"
   ],
   "weg": [
    "Wir benutzen eine ArrayList und for-each.",
    "Wir legen die Klasse Lager mit einer `ArrayList<Artikel>` an und durchlaufen sie mit for-each."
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
   "erkunden": [
    "Was muss das Lager heute können? Wie rechnet man den Gesamtbestand aus?",
    "Welche Funktionen braucht das Lager heute? Wie ergibt sich der Gesamtbestand aus den einzelnen Artikeln?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Das Lager speichert die Artikel in `new Artikel[3]`. Jetzt kommt ein vierter Artikel ins Sortiment. Was passiert?",
      "Das Lager speichert seine Artikel in einem Array `new Artikel[3]`. Was passiert, wenn ein vierter Artikel ins Sortiment kommt?"
     ],
     "opts": [
      "Das Array wird automatisch größer.",
      [
       "Es ist kein Platz mehr. Man bräuchte ein neues, größeres Array.",
       "Es ist kein Platz mehr – man müsste ein neues, größeres Array anlegen und alles umkopieren."
      ],
      "Der erste Artikel wird überschrieben.",
      "Java speichert den vierten Artikel woanders."
     ],
     "ok": 1,
     "fb": [
      "Ein Array hat eine feste Länge. Für ein Sortiment, das wächst, passt das nicht.",
      "Ein Array hat eine feste Länge, die beim Anlegen feststeht. Für ein wachsendes Sortiment ist das unpraktisch."
     ]
    },
    "start": [
     "Wir bräuchten eine Liste, die …",
     "Das Lager sollte …, damit …"
    ],
    "anstoss": [
     [
      "Denken Sie an einen Einkaufszettel: Was tun Sie, wenn Ihnen noch etwas einfällt?",
      "Denken Sie an einen Einkaufszettel: Was tun Sie, wenn Ihnen unterwegs noch etwas einfällt?"
     ],
     [
      "Wie rechnen Sie aus, wie viele Stück insgesamt im Lager liegen?",
      "Wie ergibt sich der Gesamtbestand aus den einzelnen Artikeln?"
     ]
    ],
    "ideen": [
     {
      "x": "Gleich ein Array mit 1000 Plätzen anlegen.",
      "k": [
       "Dann sind fast alle Plätze leer. Und irgendwann reicht auch 1000 nicht.",
       "Dann bleibt der meiste Platz leer – und irgendwann reichen auch 1000 Plätze nicht."
      ]
     },
     {
      "x": [
       "Eine Liste, an die man hinten neue Artikel anhängt. Sie wird so lang, wie man braucht.",
       "Eine Liste, an die man neue Artikel hinten anhängt und die so lang wird, wie nötig."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: die **ArrayList**. Mit `add` hängt man an, mit `size()` fragt man die Länge, und `for-each` geht alle Artikel durch.",
       "Das ist die Idee der Lerneinheit: die **ArrayList**. `add` hängt an, `size()` liefert die Anzahl, und die `for-each`-Schleife durchläuft alle Artikel."
      ]
     },
     {
      "x": "Für jeden neuen Artikel ein neues Programm schreiben.",
      "k": [
       "Dann müsste man ständig programmieren. Das Lager soll das selbst können.",
       "Dann müsste man bei jeder Änderung programmieren – das Lager soll das selbst können."
      ]
     },
     {
      "x": "Nur die zehn wichtigsten Artikel speichern.",
      "k": [
       "Dann fehlen alle anderen. Herr Lindner braucht den ganzen Bestand.",
       "Dann fehlen alle anderen Artikel – Herr Lindner braucht den ganzen Bestand."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Eine Liste, die mitwächst“ heißt **ArrayList**: `ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();`. Mit `artikelListe.add(a)` kommt ein Artikel dazu. Mit `for (Artikel a : artikelListe)` geht das Programm jeden Artikel durch und addiert zum Beispiel die Bestände.",
     "Ihre Idee „eine Liste, die mitwächst“ heißt **ArrayList**: `ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();`. `artikelListe.add(a)` hängt einen Artikel an, und `for (Artikel a : artikelListe)` durchläuft alle Artikel – zum Beispiel, um den Gesamtbestand zu berechnen."
    ]
   },
   "cdt": {
    "code": "int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}",
    "q": "Warum beginnt summe bei 0, und warum steht < statt <=?",
    "a": "0 ist der neutrale Startwert für eine Summe. Mit <= würde auf ausgaenge[length] zugegriffen, den es nicht gibt."
   }
  },
  "12.1-E16": {
   "tls": [
    "Ein Lieferschein kommt: „5 × Artikel 2001“. Herr Lindner will den Warenausgang buchen. Das Lager muss den Artikel also finden. Und es soll eine Nachbestellliste machen, damit nie wieder ein Kunde auf einen Etikettendrucker wartet.",
    "Auf dem Lieferschein steht „5 × Artikel 2001“. Herr Lindner will den Warenausgang buchen – dafür muss das Lager den Artikel über seine Nummer **finden** und den Bestand **ändern**. Danach möchte er je Lieferant eine Nachbestellliste, damit nie wieder ein Kunde auf einen Etikettendrucker warten muss."
   ],
   "frage": [
    "Wie findet das Programm einen Artikel?",
    "Wie findet das Programm einen Artikel über seine Nummer – und was passiert, wenn es ihn nicht gibt?"
   ],
   "ideen": [
    "jeden Artikel ansehen, bis die Nummer passt",
    "melden, wenn es die Nummer nicht gibt",
    "nur knappe Artikel eines Lieferanten zeigen"
   ],
   "weg": [
    "Wir schreiben eine Suche und prüfen auf null.",
    "Wir schreiben `suche(int artikelnr)` mit for-each, `auslagern(int artikelnr, int menge)` mit null-Prüfung und eine gefilterte Nachbestellliste."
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
   "pw": {
    "stolper": {
     "q": [
      "Auf einem Lieferschein steht Artikel 2099. Den gibt es im Lager nicht. Was soll das Programm tun?",
      "Auf einem Lieferschein steht Artikel 2099 – den gibt es im Lager nicht. Wie sollte das Programm reagieren?"
     ],
     "opts": [
      "Beim ersten Artikel auslagern.",
      "Einfach abstürzen.",
      [
       "Melden, dass es den Artikel nicht gibt, und nichts buchen.",
       "Melden, dass es die Nummer nicht gibt, und nichts buchen."
      ],
      "Einen neuen Artikel 2099 anlegen."
     ],
     "ok": 2,
     "fb": [
      "Bei einem Tippfehler soll das Programm Bescheid geben. Es darf nicht den falschen Artikel ändern und nicht abstürzen.",
      "Bei einem Tippfehler soll das Programm Bescheid geben – es darf weder den falschen Artikel ändern noch abstürzen."
     ]
    },
    "start": [
     "Das Programm geht …, bis …",
     "Wenn es den Artikel nicht findet, …"
    ],
    "anstoss": [
     [
      "Wie suchen Sie im Regal einen Karton mit einer bestimmten Nummer?",
      "Wie gehen Sie vor, wenn Sie im Regal einen Karton mit einer bestimmten Nummer suchen?"
     ],
     [
      "Woran merken Sie, dass es den Karton gar nicht gibt?",
      "Wann wissen Sie sicher, dass es den Karton gar nicht gibt?"
     ]
    ],
    "ideen": [
     {
      "x": "Den Artikel an Position 2099 in der Liste nehmen.",
      "k": [
       "Die Artikelnummer ist keine Position. So viele Artikel gibt es gar nicht.",
       "Die Artikelnummer ist keine Position in der Liste – so viele Artikel gibt es gar nicht."
      ]
     },
     {
      "x": [
       "Jeden Artikel der Reihe nach ansehen, bis die Nummer passt. Am Ende melden, wenn keiner gepasst hat.",
       "Jeden Artikel der Reihe nach prüfen, bis die Nummer passt – und erst am Ende melden, wenn keiner gepasst hat."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: die **lineare Suche**. Passt die Nummer, gibt `return a;` den Artikel zurück. Passt keiner, liefert die Methode `null`.",
       "Das ist die Idee der Lerneinheit: die **lineare Suche**. Bei einem Treffer gibt `return a;` den Artikel zurück; passt keiner, liefert die Methode nach der Schleife `null`."
      ]
     },
     {
      "x": "Herr Lindner soll sich nie vertippen.",
      "k": [
       "Fehler passieren immer. Das Programm muss damit umgehen.",
       "Tippfehler lassen sich nicht vermeiden – das Programm muss damit umgehen können."
      ]
     },
     {
      "x": "Nur den ersten Artikel prüfen.",
      "k": [
       "Dann findet man nur Artikel 2001. Alle anderen nicht.",
       "Dann findet das Programm nur den ersten Artikel, alle anderen nicht."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Der Reihe nach ansehen, bis die Nummer passt“ heißt **lineare Suche**. Die Methode `suche(int artikelnr)` geht mit for-each durch die Liste. Passt die Nummer, gibt sie den Artikel zurück. Sonst liefert sie `null`. Wer das Ergebnis benutzt, prüft vorher: `if (a != null)`.",
     "Ihre Idee „der Reihe nach prüfen, bis die Nummer passt“ heißt **lineare Suche**: `suche(int artikelnr)` durchläuft die Liste mit for-each, gibt bei einem Treffer den Artikel zurück und sonst `null`. Wer das Ergebnis benutzt, prüft vorher mit `if (a != null)`."
    ]
   },
   "cdt": {
    "code": "for (Artikel a : artikelListe)\n{\n    if (a.istKnapp())\n    {\n        anzahl = anzahl + 1;\n    }\n}",
    "q": "Was zählt diese Schleife?",
    "a": "Die Artikel, die knapp sind (weniger als 5 Stück). Für jeden knappen Artikel wird anzahl um 1 erhöht."
   }
  },
  "12.1-A4": {
   "tls": [
    "Heute prüft Herr Lindner die Lagerverwaltung. Er bucht Warenausgänge, vertippt sich absichtlich und will eine Nachbestellliste sehen.",
    "Heute ist Abnahme: Herr Lindner bucht Warenausgänge, vertippt sich absichtlich bei einer Nummer, lässt sich Gesamtbestand und Nachbestellliste zeigen – und hat danach einen Änderungswunsch."
   ],
   "frage": [
    "Kann die Lagerverwaltung alles, was vereinbart war?",
    "Erfüllt die Lagerverwaltung alle vereinbarten Anforderungen – auch bei Tippfehlern?"
   ],
   "ideen": [
    "jeden Testfall ausprobieren",
    "die Bestände nachrechnen"
   ],
   "weg": [
    "Wir testen, rechnen nach und erklären den Code.",
    "Wir testen mit Herrn Lindners Fällen, rechnen nach, erklären den Code und setzen einen Änderungswunsch um."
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
   "cdt": {
    "code": "Artikel a = suche(artikelnr);\nif (a != null)\n{\n    a.auslagern(menge);\n}",
    "q": "Warum ist die if-Abfrage nötig?",
    "a": "suche liefert null, wenn es die Nummer nicht gibt. Ohne Prüfung käme es bei a.auslagern(menge) zu einer NullPointerException."
   }
  },
  "12.1-E14": {
   "tls": [
    "Frau Yıldız ist neu im Entwicklungsteam. Sie soll die Lagerverwaltung weiterentwickeln. „Was passiert eigentlich bei auslagern(2001, 5)?“, fragt sie. Sie zeichnen es ihr auf.",
    "Frau Yıldız ist neu im Entwicklungsteam und soll die Lagerverwaltung weiterentwickeln. „Was passiert eigentlich alles bei lager.auslagern(2001, 5)?“, fragt sie. Statt ihr den ganzen Code zu erklären, zeichnen Sie den Ablauf als **Sequenzdiagramm**."
   ],
   "frage": [
    "Wie zeigt man, wer wann wen aufruft?",
    "Wie stellt man den Ablauf zwischen Objekten übersichtlich dar?"
   ],
   "ideen": [
    "Pfeile zwischen Objekten",
    "oben die Objekte, nach unten die Zeit"
   ],
   "weg": [
    "Wir lesen und ordnen Sequenzdiagramme.",
    "Wir lesen das Sequenzdiagramm zu auslagern(2001, 5), ordnen die Pfeile zu gesamtBestand() und übersetzen ein Diagramm in Code."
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
   "erkunden": [
    "Welche Objekte machen bei auslagern(2001, 5) mit?",
    "Welche Objekte sind beteiligt, und welche Methoden rufen sie nacheinander auf?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Frau Yıldız liest den Code von auslagern. Sie fragt: „Wer ruft hier wen auf?“ Was hilft ihr am schnellsten?",
      "Frau Yıldız liest den Code von auslagern und fragt: „Wer ruft hier eigentlich wen auf – und in welcher Reihenfolge?“ Was hilft ihr am schnellsten?"
     ],
     "opts": [
      "Noch einmal den ganzen Code lesen.",
      "Das Klassendiagramm.",
      [
       "Eine Zeichnung: Objekte nebeneinander, Pfeile für die Aufrufe von oben nach unten.",
       "Eine Zeichnung mit den beteiligten Objekten nebeneinander und den Aufrufen als Pfeile in zeitlicher Reihenfolge."
      ],
      "Die Ausgabe im Terminal."
     ],
     "ok": 2,
     "fb": [
      "Das Klassendiagramm zeigt nur, was es gibt. Wer wann wen aufruft, zeigt eine Zeichnung des Ablaufs.",
      "Das Klassendiagramm zeigt die Struktur, nicht den Ablauf. Die Reihenfolge der Aufrufe zeigt eine Zeichnung des Ablaufs."
     ]
    },
    "start": [
     "Oben stehen …, und die Pfeile …",
     "Zuerst ruft …, dann …"
    ],
    "anstoss": [
     [
      "Wie würden Sie einen Staffellauf aufzeichnen: Wer gibt wann an wen weiter?",
      "Wie würden Sie einen Staffellauf zeichnen, damit man sieht, wer wann an wen übergibt?"
     ],
     [
      "Was soll in der Zeichnung oben stehen, was nach unten laufen?",
      "Was steht in der Zeichnung oben, und was zeigt die Richtung nach unten?"
     ]
    ],
    "ideen": [
     {
      "x": "Den Code ausdrucken und bunt markieren.",
      "k": [
       "Hilft ein bisschen. Aber die Reihenfolge sieht man nicht auf einen Blick.",
       "Hilft etwas – die Reihenfolge zwischen den Objekten sieht man aber nicht auf einen Blick."
      ]
     },
     {
      "x": [
       "Die Objekte oben nebeneinander. Jeder Aufruf ist ein Pfeil, von oben nach unten in der Reihenfolge.",
       "Die Objekte oben nebeneinander, jeder Aufruf als Pfeil – von oben nach unten in zeitlicher Reihenfolge."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: das **Sequenzdiagramm**.",
       "Das ist die Idee der Lerneinheit: das **Sequenzdiagramm** der UML."
      ]
     },
     {
      "x": "Nur die Ausgabe ansehen.",
      "k": [
       "Die Ausgabe zeigt das Ergebnis, nicht den Weg dahin.",
       "Die Ausgabe zeigt das Ergebnis, nicht, welche Objekte daran beteiligt waren."
      ]
     },
     {
      "x": "Das Klassendiagramm noch größer zeichnen.",
      "k": [
       "Das Klassendiagramm zeigt keine Reihenfolge.",
       "Auch ein größeres Klassendiagramm zeigt keine zeitliche Reihenfolge."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Objekte nebeneinander, Pfeile von oben nach unten“ heißt **Sequenzdiagramm**. Oben stehen die Objekte, zum Beispiel `lager : Lager`. Nach unten läuft die Zeit. Ein Pfeil ist ein Methodenaufruf, ein gestrichelter Pfeil zurück ist die Rückgabe.",
     "Ihre Idee heißt **Sequenzdiagramm**: Oben stehen die beteiligten Objekte (`lager : Lager`), nach unten läuft die Zeit. Durchgezogene Pfeile sind Methodenaufrufe, gestrichelte Pfeile zurück die Rückgaben."
    ]
   },
   "cdt": {
    "code": "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n}",
    "q": "Welche Methoden werden nacheinander aufgerufen?",
    "a": "Erst suche(artikelnr) beim Lager selbst (dabei getArtikelnr() bei den Artikeln), dann auslagern(menge) beim gefundenen Artikel."
   }
  },
  "12.1-E17": {
   "tls": [
    "Frau Seidel möchte: In der Anzeige soll zuerst die Kundennummer stehen. Ein Kollege ändert die Klasse Firmenkunde. Privatkunde vergisst er. Seitdem sehen die Anzeigen verschieden aus. „Die beiden Klassen sind doch fast gleich“, sagt er. „Warum muss ich alles doppelt ändern?“",
    "Frau Seidel möchte, dass in der Anzeige zuerst die Kundennummer steht. Ein Kollege ändert die Klasse Firmenkunde – und vergisst Privatkunde. Seitdem sehen die Anzeigen unterschiedlich aus. „Die beiden Klassen sind doch zu 80 Prozent gleich“, sagt er. „Warum muss ich alles doppelt ändern?“"
   ],
   "frage": [
    "Firmenkunde und Privatkunde haben fast denselben Code. Wie schreiben wir das Gleiche nur einmal? Und wie behält jede Kundenart ihre Besonderheit?",
    "Firmenkunde und Privatkunde haben großteils denselben Code. Wie schreiben wir das Gemeinsame nur einmal – und behalten trotzdem, was jede Kundenart besonders macht?"
   ],
   "ideen": [
    "eine gemeinsame Vorlage",
    "das Gleiche in eine eigene Klasse",
    "nur das Besondere extra"
   ],
   "weg": [
    "Wir bauen eine Oberklasse und erben mit extends.",
    "Wir schreiben die Oberklasse Kunde und lassen Firmenkunde und Privatkunde mit `extends` von ihr erben."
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
   "erkunden": [
    "Markieren Sie im Material: Was ist in beiden Klassen gleich?",
    "Welche Zeilen sind in beiden Klassen gleich, welche verschieden?",
    "Identifizieren Sie gemeinsame und spezifische Merkmale beider Klassen."
   ],
   "pw": {
    "stolper": {
     "q": [
      "In beiden Klassen stehen `kundennr`, `name`, `ort` und `anzeigen()`. Ein Kollege ändert `anzeigen()` nur in Firmenkunde. Was passiert?",
      "In beiden Klassen stehen `kundennr`, `name`, `ort` und `anzeigen()`. Ein Kollege ändert `anzeigen()` nur in Firmenkunde. Was passiert?"
     ],
     "opts": [
      "Beide Anzeigen ändern sich.",
      [
       "Nur Firmenkunden werden anders angezeigt. Die Anzeigen passen nicht mehr zusammen.",
       "Nur die Firmenkunden werden anders angezeigt – die Anzeigen passen nicht mehr zusammen."
      ],
      "Java meldet einen Fehler.",
      "Privatkunde übernimmt die Änderung beim nächsten Start."
     ],
     "ok": 1,
     "fb": [
      "Doppelter Code muss doppelt geändert werden. Vergisst man eine Stelle, passt nichts mehr zusammen. Genau das ist passiert.",
      "Doppelter Code muss doppelt geändert werden. Vergisst man eine Stelle, passen die Teile nicht mehr zusammen – genau das ist passiert."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Das Gleiche …, und das Besondere …"
    ],
    "anstoss": [
     [
      "Was haben ein Firmenkunde und ein Privatkunde gemeinsam? Was hat nur einer von beiden?",
      "Was haben ein Firmenkunde und ein Privatkunde gemeinsam – und was hat nur einer von beiden?"
     ],
     [
      "Hund und Katze sind beide Tiere. Was haben sie dadurch gemeinsam?",
      "Hund und Katze sind beide Säugetiere. Was haben sie dadurch automatisch gemeinsam?"
     ]
    ],
    "ideen": [
     {
      "x": "Beide Klassen behalten. Bei jeder Änderung eine Checkliste abhaken.",
      "k": [
       "Hilft etwas. Aber der doppelte Code bleibt. Jede Änderung ist doppelte Arbeit.",
       "Hilft etwas – aber der doppelte Code bleibt, und jede Änderung bleibt doppelte Arbeit."
      ]
     },
     {
      "x": [
       "Das Gleiche in eine eigene Klasse schreiben. Firmenkunde und Privatkunde übernehmen es. Sie ergänzen nur ihr Besonderes.",
       "Das Gemeinsame in eine eigene Klasse schreiben. Firmenkunde und Privatkunde übernehmen es und ergänzen nur ihr Besonderes."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Vererbung**. Die **Oberklasse** `Kunde` hat das Gemeinsame. Die **Unterklassen** erben es mit `extends`. Sie ergänzen zum Beispiel `ustId`.",
       "Das ist die Idee der Stunde: **Vererbung**. Die **Oberklasse** `Kunde` enthält das Gemeinsame, die **Unterklassen** erben es mit `extends` und ergänzen zum Beispiel `ustId`."
      ]
     },
     {
      "x": "Eine einzige Klasse für alle Kunden mit allen Attributen beider Arten.",
      "k": [
       "Dann hätte jeder Privatkunde ein leeres Feld für die Umsatzsteuer-ID. Und Sonderregeln werden unübersichtlich.",
       "Dann hätte jeder Privatkunde ein leeres Feld für die Umsatzsteuer-ID – und Sonderregeln würden unübersichtlich."
      ]
     },
     {
      "x": "Privatkunde löschen und alle als Firmenkunden führen.",
      "k": [
       "Dann fehlen die Besonderheiten der Privatkunden, zum Beispiel die Regel für die erste Bestellung.",
       "Dann fehlen den Privatkunden ihre Besonderheiten – zum Beispiel die Regel für die erste Bestellung."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Das Gleiche einmal, das Besondere extra“ heißt **Vererbung**: `public class Firmenkunde extends Kunde`. Die **Oberklasse** `Kunde` hat, was alle haben. Die **Unterklassen** erben es und ergänzen nur ihr Besonderes. `super(…)` ruft den Konstruktor der Oberklasse auf.",
     "Ihre Idee „das Gemeinsame einmal, das Besondere extra“ heißt **Vererbung**: `public class Firmenkunde extends Kunde`. Die **Oberklasse** `Kunde` enthält, was alle haben; die **Unterklassen** erben es und ergänzen nur ihr Besonderes. `super(…)` ruft den Konstruktor der Oberklasse auf. Im Klassendiagramm zeigt ein Pfeil mit leerem Dreieck auf die Oberklasse."
    ]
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
   "frage": [
    "Firmenkunden bekommen 3 %. Privatkunden bekommen bei der ersten Bestellung 5 %. Wie fragt Frau Seidel alle Kunden mit derselben Methode – und jeder bekommt seinen richtigen Rabatt?",
    "Firmenkunden bekommen 3 %, Privatkunden bei der ersten Bestellung 5 %. Wie fragt Frau Seidel für alle Kunden einer Liste mit derselben Methode den Rabatt ab – und jeder bekommt trotzdem seinen richtigen?"
   ],
   "ideen": [
    "dieselbe Methode, verschiedene Regeln",
    "jede Klasse rechnet selbst"
   ],
   "weg": [
    "Wir überschreiben die Methode in jeder Unterklasse.",
    "Wir überschreiben `berechneRabattProzent()` in jeder Unterklasse und machen Kunde abstrakt."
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
   "erkunden": [
    "Wie viel zahlt jeder Kunde für die Schulung für 680 Euro?",
    "Welche Preise ergeben sich für die Schulung über 680 € bei den drei Testkunden?",
    "Ermitteln Sie die Sollpreise für die drei Testkunden."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Die Schulung kostet 680 €. Ein Firmenkunde bekommt 3 % Rabatt. Was zahlt er?",
      "Die Schulung kostet 680 €, ein Firmenkunde bekommt 3 % Rabatt. Was zahlt er?"
     ],
     "opts": [
      "680,00 €",
      "659,60 €",
      "646,00 €",
      "700,40 €"
     ],
     "ok": 1,
     "fb": [
      "3 % von 680 € sind 20,40 €. Also 659,60 €. Ein Privatkunde mit erster Bestellung zahlt 646,00 € (5 %). Dieselbe Frage – zwei verschiedene Regeln.",
      "3 % von 680 € sind 20,40 €, also 659,60 €. Ein Privatkunde mit erster Bestellung zahlt 646,00 € (5 %). Dieselbe Frage – zwei verschiedene Regeln."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Jede Kundenart …"
    ],
    "anstoss": [
     [
      "Im Restaurant fragen Sie: „Was kostet das Menü?“ Für ein Kind kostet es vielleicht weniger. Wer kennt die Regel?",
      "Im Restaurant fragen alle „Was kostet das Menü?“ – für Kinder oder Stammgäste gilt vielleicht ein anderer Preis. Wer kennt jeweils die Regel?"
     ],
     [
      "Wo soll die Rabatt-Regel stehen: im Programm, das fragt? Oder bei der Kundenart selbst?",
      "Wo sollte die Rabatt-Regel stehen – im Programm, das fragt, oder bei der Kundenart selbst?"
     ]
    ],
    "ideen": [
     {
      "x": "Im Programm mit `if` fragen, welche Kundenart es ist. Dann rechnen.",
      "k": [
       "Geht. Aber bei jeder neuen Kundenart muss man alle diese Stellen suchen und ändern.",
       "Geht, aber bei jeder neuen Kundenart muss man alle diese `if`-Stellen suchen und ändern."
      ]
     },
     {
      "x": [
       "Jede Kundenart hat dieselbe Methode für den Rabatt. Aber jede rechnet mit ihrer eigenen Regel.",
       "Jede Kundenart hat dieselbe Methode für den Rabatt – aber jede rechnet nach ihrer eigenen Regel."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Überschreiben**. Jede Unterklasse schreibt `berechneRabattProzent()` neu (`@Override`). Java nimmt beim Aufruf die passende Version: **Polymorphie**.",
       "Das ist die Idee der Stunde: **Überschreiben**. Jede Unterklasse schreibt `berechneRabattProzent()` neu (`@Override`). Beim Aufruf entscheidet Java, welche Version passt: **Polymorphie**."
      ]
     },
     {
      "x": "Zwei Listen führen: eine für Firmenkunden, eine für Privatkunden.",
      "k": [
       "Dann muss man alles doppelt durchgehen. Und bei einer dritten Kundenart braucht man eine dritte Liste.",
       "Dann muss man alles doppelt durchgehen – und bei einer dritten Kundenart eine dritte Liste anlegen."
      ]
     },
     {
      "x": "Allen Kunden 4 % geben. Das ist der Durchschnitt.",
      "k": [
       "Dann stimmt der Preis für niemanden. Und die Regeln des Vertriebs sind verletzt.",
       "Dann stimmen die Preise für niemanden – und die Vertriebsregeln sind verletzt."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Dieselbe Methode, jede Kundenart mit eigener Regel“ heißt **Überschreiben**: Die Unterklasse schreibt eine geerbte Methode neu (`@Override`). Ruft man `k.berechneRabattProzent()` auf, nimmt Java die Version der echten Kundenart. Das heißt **Polymorphie**. Soll es „einfach nur Kunde“ nicht geben, macht man die Oberklasse **abstrakt**.",
     "Ihre Idee „dieselbe Methode, jede Kundenart mit eigener Regel“ heißt **Überschreiben**: Die Unterklasse schreibt eine geerbte Methode neu (`@Override`). Ruft man `k.berechneRabattProzent()` an einem Kunden aus der Liste auf, nimmt Java automatisch die Version der echten Kundenart – das nennt man **Polymorphie**. Soll es „einfach nur Kunde“ nicht geben, macht man die Oberklasse **abstrakt**."
    ]
   },
   "cdt": {
    "code": "public class Firmenkunde extends Kunde\n{\n    public Firmenkunde(int kundennr, String name, String ort, String ustId)\n    {\n        super(kundennr, name, ort);\n        this.ustId = ustId;\n    }\n}",
    "q": "Was macht super(…)?",
    "a": "Es ruft den Konstruktor der Oberklasse Kunde auf, der kundennr, name und ort setzt."
   }
  },
  "12.1-E19": {
   "tls": [
    "Sie testen das alte Buchungsprogramm. Sie tippen „drei“ ein. Das Programm bricht mit einer roten Meldung ab. Frau Demir sagt: „Das darf bei unseren Kolleginnen nicht passieren. Die tippen auch mal ‚drei‘.“",
    "Sie testen das alte Buchungsprogramm und tippen „drei“ ein – das Programm bricht mit einer roten Meldung ab. Frau Demir schüttelt den Kopf: „Das darf bei unseren Kolleginnen nicht passieren. Die tippen auch mal ‚drei‘.“"
   ],
   "frage": [
    "Wer „drei“ statt 3 eintippt, bringt das Programm zum Absturz. Wie bleibt das Programm stabil? Und wie hilft es der Person, es richtig zu machen?",
    "Wer „drei“ statt 3 eintippt, bringt das Buchungsprogramm zum Absturz. Wie bleibt das Programm bei so einem Fehler stabil – und hilft der Person, es richtig zu machen?"
   ],
   "ideen": [
    "den Fehler abfangen",
    "noch mal fragen",
    "vorher prüfen, ob es eine Zahl ist"
   ],
   "weg": [
    "Wir benutzen try und catch.",
    "Wir fangen die Ausnahme mit `try` und `catch` ab und wiederholen die Frage mit einer do-while-Schleife."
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
   "erkunden": [
    "Lesen Sie die rote Meldung. Welches Wort darin kennen Sie?",
    "Lesen Sie die Fehlermeldung genau: Welche Ausnahme ist aufgetreten, und bei welcher Eingabe?",
    "Analysieren Sie die Fehlermeldung (Ausnahmeklasse, Ursache)."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Das Programm fragt nach der Teilnehmerzahl. Welche Eingabe bringt es zum Absturz?",
      "Das Programm erwartet die Teilnehmerzahl. Welche Eingabe bringt es zum Absturz?"
     ],
     "opts": [
      "3",
      "„drei“",
      "12",
      "1"
     ],
     "ok": 1,
     "fb": [
      "`Integer.parseInt(\"drei\")` kann aus Buchstaben keine Zahl machen. Java meldet eine **NumberFormatException**. Ohne Schutz bricht das Programm ab.",
      "`Integer.parseInt(\"drei\")` kann aus Buchstaben keine Zahl machen. Java wirft eine **NumberFormatException** – und ohne Vorkehrung bricht das Programm ab."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Wenn …, dann soll das Programm …"
    ],
    "anstoss": [
     [
      "Was macht ein Navi, wenn Sie falsch abbiegen? Hört es auf? Oder rechnet es neu?",
      "Was macht ein Navi, wenn Sie falsch abbiegen – bricht es ab oder rechnet es neu?"
     ],
     [
      "An welcher Stelle passiert der Fehler? Was soll dort stattdessen passieren?",
      "An welcher Stelle im Programm passiert der Fehler – und was soll stattdessen passieren?"
     ]
    ],
    "ideen": [
     {
      "x": "Ganz groß über das Eingabefeld schreiben: „Bitte nur Ziffern!“",
      "k": [
       "Hilft vielleicht. Aber wer sich vertippt, bringt das Programm trotzdem zum Absturz.",
       "Hilft vielleicht – aber wer sich vertippt, bringt das Programm trotzdem zum Absturz."
      ]
     },
     {
      "x": [
       "Die gefährliche Stelle absichern: Klappt die Umwandlung nicht, fängt das Programm den Fehler auf. Es gibt einen Hinweis und fragt neu.",
       "Die gefährliche Stelle absichern: Klappt die Umwandlung nicht, fängt das Programm den Fehler auf, gibt einen Hinweis und fragt neu."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Ausnahmebehandlung** mit `try { … } catch (NumberFormatException e) { … }`. Dazu eine Schleife, die fragt, bis die Eingabe stimmt.",
       "Das ist die Idee der Stunde: **Ausnahmebehandlung** mit `try { … } catch (NumberFormatException e) { … }`, dazu eine Schleife, die so lange fragt, bis die Eingabe stimmt."
      ]
     },
     {
      "x": "Das Programm nach dem Absturz einfach neu starten.",
      "k": [
       "Dann sind alle Eingaben weg. Und beim nächsten Tippfehler passiert es wieder.",
       "Dann sind alle Eingaben weg – und beim nächsten Tippfehler passiert es wieder."
      ]
     },
     {
      "x": "Vor der Umwandlung jedes Zeichen selbst prüfen: Ist es eine Ziffer?",
      "k": [
       "Geht, ist aber viel Code. Und leicht falsch (Minus? Leerzeichen?). Java hat dafür einen eingebauten Weg.",
       "Geht, ist aber viel Code und leicht fehlerhaft (Minuszeichen? Leerzeichen?). Java bietet dafür einen eingebauten Weg."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Die gefährliche Stelle absichern und bei Fehlern neu fragen“ heißt **Ausnahmebehandlung**. Was schiefgehen kann, steht in `try { … }`. Passiert eine **Exception**, springt Java in `catch (NumberFormatException e) { … }`. Das Programm läuft weiter. Eine `do-while`-Schleife fragt, bis die Eingabe stimmt.",
     "Ihre Idee „die gefährliche Stelle absichern und bei Fehlern neu fragen“ heißt **Ausnahmebehandlung**: Was schiefgehen kann, steht in `try { … }`. Tritt eine **Exception** auf, springt Java in `catch (NumberFormatException e) { … }` – das Programm läuft weiter. Mit einer `do-while`-Schleife fragt es, bis die Eingabe stimmt."
    ]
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
   "frage": [
    "Frau Demirs Team will Fenster statt Terminal. Den Kurs soll man aus einer Liste wählen. Wie fragt das Programm in Fenstern? Und was wählt man besser aus, statt es zu tippen?",
    "Frau Demirs Team will Fenster statt Terminal – mit einer Liste, aus der man den Kurs auswählt. Wie fragt das Programm Angaben in Fenstern ab, und welche Angaben wählt man besser aus, statt sie zu tippen?"
   ],
   "ideen": [
    "ein Fenster mit Eingabefeld",
    "eine Liste zum Anklicken",
    "eine Meldung am Ende"
   ],
   "weg": [
    "Wir benutzen JOptionPane.",
    "Wir nutzen die Klasse `JOptionPane` für Eingabe-, Auswahl- und Meldungsfenster."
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
   "praes": "A3",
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
   "pw": {
    "stolper": {
     "q": [
      "Im Terminal tippen Kolleginnen den Kurs ein: „Excel Grundlage“, „excel grundlagen“, „Excel-Grundlagen“. Was ist das Problem?",
      "Im Terminal tippen Kolleginnen den Kurs ein: „Excel Grundlage“, „excel grundlagen“, „Excel-Grundlagen“. Was ist das Problem?"
     ],
     "opts": [
      "Keins. Das Programm versteht alles.",
      [
       "Jede Schreibweise ist anders. Das Programm erkennt den Kurs nicht sicher.",
       "Jede Schreibweise ist anders – das Programm erkennt den Kurs nicht sicher."
      ],
      "Der Kurs ist zu teuer.",
      "Das Terminal kann keine Umlaute."
     ],
     "ok": 1,
     "fb": [
      "Freie Eingabe heißt: viele Schreibweisen, viele Fehler. Gibt es nur wenige feste Möglichkeiten, ist eine Auswahl sicherer als Tippen.",
      "Freie Eingabe heißt: viele Schreibweisen, viele Fehler. Wo es nur wenige feste Möglichkeiten gibt, ist eine Auswahl sicherer als Tippen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Für … ein Fenster, und für …"
    ],
    "anstoss": [
     [
      "Wie wählen Sie in einer App Ihre Kleidergröße? Tippen Sie „M“? Oder klicken Sie?",
      "Wie wählen Sie in einer Shopping-App Ihre Kleidergröße – tippen Sie „M“ ein oder klicken Sie?"
     ],
     [
      "Welche Angaben gibt es nur in wenigen festen Varianten: Kurs, Teilnehmerzahl, Firmenname?",
      "Welche der Angaben – Kurs, Teilnehmerzahl, Firmenname – gibt es nur in wenigen festen Varianten?"
     ]
    ],
    "ideen": [
     {
      "x": "Im Terminal bleiben und eine Liste mit den genauen Kursnamen danebenlegen.",
      "k": [
       "Tippfehler bleiben möglich. Und das Team wollte ja weg vom Terminal.",
       "Tippfehler bleiben möglich – und das Team wollte ja gerade weg vom Terminal."
      ]
     },
     {
      "x": [
       "Fenster nutzen: den Kurs aus einer Liste wählen. Die Teilnehmerzahl in ein Feld tippen. Am Ende eine Meldung mit dem Preis.",
       "Fenster nutzen: den Kurs aus einer Liste auswählen, die Teilnehmerzahl in ein Feld tippen, am Ende eine Meldung mit dem Preis."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Dialogfenster** mit `JOptionPane`. `showInputDialog` für Eingaben, auch mit Auswahlliste. `showMessageDialog` für Meldungen.",
       "Das ist die Idee der Stunde: **Dialogfenster** mit `JOptionPane` – `showInputDialog` für Eingaben (auch mit Auswahlliste) und `showMessageDialog` für Meldungen."
      ]
     },
     {
      "x": "Für jeden Kurs ein eigenes Programm schreiben.",
      "k": [
       "Drei Programme statt einem. Bei jedem neuen Kurs noch eins.",
       "Drei Programme statt einem – und bei jedem neuen Kurs ein weiteres."
      ]
     },
     {
      "x": "Alle Angaben aus Listen wählen, auch die Teilnehmerzahl.",
      "k": [
       "Bei Zahlen bis 100 wäre die Liste riesig. Zahlen tippt man besser ein – und sichert sie mit try-catch ab.",
       "Bei Zahlen bis 100 wäre die Liste riesig – Zahlen tippt man besser ein und sichert Tippfehler mit try-catch ab."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Auswählen statt tippen, Meldung im Fenster“ heißt in Java **Dialogfenster** mit `JOptionPane`. `showInputDialog(…)` fragt eine Eingabe ab. Mit einem Array von Kursen wird daraus eine Auswahlliste. `showMessageDialog(…)` zeigt das Ergebnis.",
     "Ihre Idee „auswählen statt tippen, Meldung im Fenster“ heißt in Java **Dialogfenster** mit `JOptionPane`: `showInputDialog(…)` fragt eine Eingabe ab – mit einem Array von Kursen sogar als Auswahlliste – und `showMessageDialog(…)` zeigt das Ergebnis. Die Teilnehmerzahl sichern Sie weiter mit try-catch ab."
    ]
   },
   "cdt": {
    "code": "try\n{\n    teilnehmer = Integer.parseInt(eingabe);\n    ok = true;\n}\ncatch (NumberFormatException e)\n{\n    System.out.println(\"Bitte eine ganze Zahl.\");\n}",
    "q": "Was passiert bei „3“, was bei „drei“?",
    "a": "Bei „3“: teilnehmer = 3, ok = true. Bei „drei“: Ausnahme, Hinweis wird ausgegeben, ok bleibt false."
   }
  },
  "12.1-E22": {
   "tls": [
    "Frau Demirs Team bucht jetzt mit Fenstern. Aber nach jeder Buchung ist das Programm zu Ende. Für die nächste Buchung muss man es neu starten. „Kann nicht alles in einem Fenster stehen, das offen bleibt? Mit einem Knopf zum Buchen?“ Heute bauen Sie so ein Fenster.",
    "Frau Demirs Team bucht jetzt mit Dialogfenstern – doch nach jeder Buchung ist das Programm beendet, und die Fenster kommen immer in derselben Reihenfolge. „Kann nicht alles in einem Fenster stehen, das offen bleibt – mit einer Schaltfläche zum Buchen und einer zum Leeren?“ Heute bauen Sie ein Fenster, das auf Klicks reagiert.",
    "Die Dialogfolge soll durch ein dauerhaft geöffnetes Fenster ersetzt werden, das auf Benutzeraktionen reagiert."
   ],
   "frage": [
    "Frau Demirs Team bucht mit Fenstern. Aber nach jeder Buchung ist das Programm zu Ende. Wie bleibt ein Fenster offen und reagiert erst, wenn jemand auf „Buchen“ klickt?",
    "Frau Demirs Team bucht mit Dialogfenstern – doch nach jeder Buchung ist das Programm beendet. Wie bleibt ein Fenster offen und reagiert genau dann, wenn jemand auf „Buchen“ oder „Leeren“ klickt?"
   ],
   "ideen": [
    "auf den Klick warten",
    "für jeden Knopf eine eigene Methode",
    "nachschauen, welcher Knopf es war"
   ],
   "weg": [
    "Wir melden einen Zuhörer an: den ActionListener.",
    "Wir melden das Fenster mit `addActionListener(this)` als Zuhörer an. Bei jedem Klick ruft Java `actionPerformed(e)` auf, und `e.getSource()` verrät, welche Schaltfläche es war."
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
   "pw": {
    "stolper": {
     "q": [
      "Eine Kollegin bucht mit dem Programm aus E20. Dann ruft der nächste Kunde an. Was muss sie tun?",
      "Eine Kollegin hat gerade mit dem Programm aus E20 gebucht, da ruft der nächste Kunde an. Was muss sie tun?"
     ],
     "opts": [
      "Nichts. Das Programm fragt von selbst weiter.",
      [
       "Das Programm neu starten und alle Fenster wieder der Reihe nach durchklicken.",
       "Das Programm neu starten und alle Dialoge wieder in derselben Reihenfolge durchklicken."
      ],
      "Im letzten Fenster auf „OK“ klicken, dann geht es weiter.",
      "Den Computer neu starten."
     ],
     "ok": 1,
     "fb": [
      "Bei Dialogfenstern bestimmt das Programm die Reihenfolge. Nach der letzten Meldung ist main fertig. Für jede Buchung beginnt alles von vorn.",
      "Bei Dialogfenstern bestimmt das Programm die Reihenfolge, und nach der letzten Meldung ist main fertig. Für jede weitere Buchung beginnt alles von vorn."
     ]
    },
    "start": [
     "Das Fenster soll …, und wenn jemand klickt, …",
     "Ich würde ein Fenster bauen, das …, und bei einem Klick auf … soll …"
    ],
    "anstoss": [
     [
      "Wer bestimmt in einer App auf Ihrem Handy, was als Nächstes passiert: die App oder Sie?",
      "Wer bestimmt in einer App auf Ihrem Handy, was als Nächstes passiert – die App oder Sie?"
     ],
     [
      "Woher weiß das Programm, dass jemand geklickt hat? Muss es ständig nachschauen? Oder kann es Bescheid bekommen?",
      "Woher weiß das Programm, dass jemand geklickt hat – muss es ständig nachschauen, oder kann es Bescheid bekommen?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Dialoge aus E20 in eine Schleife packen, damit sie immer wieder kommen.",
      "k": [
       "Dann bucht man mehrmals. Aber die Reihenfolge bleibt fest. Und man kann vor dem Abschicken nichts mehr ändern.",
       "Dann lässt sich mehrmals buchen – aber die Reihenfolge bleibt fest, und vor dem Abschicken kann man nichts mehr korrigieren."
      ]
     },
     {
      "x": [
       "Ein Fenster mit Liste, Feld und zwei Knöpfen bauen. Bei einem Klick wird das Programm benachrichtigt und rechnet.",
       "Ein Fenster mit Auswahlliste, Eingabefeld und den Schaltflächen „Buchen“ und „Leeren“ bauen. Bei einem Klick wird das Programm benachrichtigt und reagiert."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Ereignissteuerung**. Das Fenster bleibt offen. Ein Klick ist ein Ereignis, und Java ruft dann eine Methode auf.",
       "Das ist die Idee der Stunde: **Ereignissteuerung**. Das Fenster bleibt offen; jeder Klick ist ein Ereignis, auf das das Programm mit einer Methode reagiert."
      ]
     },
     {
      "x": "Das Programm fragt jede Sekunde nach, ob jemand geklickt hat.",
      "k": [
       "Das geht, ist aber umständlich. Java kann das besser: Es sagt dem Programm Bescheid, wenn geklickt wurde.",
       "Das ginge, wäre aber umständlich und verschwendet Rechenzeit. Java meldet einen Klick von selbst – man muss nur zuhören."
      ]
     },
     {
      "x": "Alles im Terminal lassen und nach jeder Buchung fragen: „Noch eine? (j/n)“",
      "k": [
       "Dann bucht man mehrmals. Aber das Team wollte ja weg vom Terminal.",
       "Damit sind mehrere Buchungen möglich – aber das Team wollte ja gerade weg vom Terminal."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Benachrichtigt werden, wenn jemand klickt“ heißt in Java **Ereignissteuerung**. Die Klasse wird mit `implements ActionListener` zum Zuhörer. `buchenKnopf.addActionListener(this)` meldet sie an. Bei jedem Klick ruft Java `actionPerformed(e)` auf. `e.getSource()` verrät, welcher Knopf es war.",
     "Ihre Idee „benachrichtigt werden, wenn jemand klickt“ heißt in Java **Ereignissteuerung**: Mit `implements ActionListener` wird die Klasse zum Zuhörer, `buchenKnopf.addActionListener(this)` meldet sie an, und bei jedem Klick ruft Java `actionPerformed(e)` auf. Mit `e.getSource()` finden Sie heraus, welche Schaltfläche es war. Tippfehler fangen Sie weiter mit try-catch ab."
    ]
   },
   "cdt": {
    "code": "String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\nint teilnehmer = Integer.parseInt(eingabe);",
    "q": "Was liefert showInputDialog, und warum steht danach parseInt?",
    "a": "showInputDialog liefert immer einen Text (oder null bei „Abbrechen“). `Integer.parseInt` macht daraus eine ganze Zahl – bei „zwei“ gibt es eine NumberFormatException."
   }
  },
  "12.2-E01": {
   "tls": [
    "Herr Schröder zeigt seine Auswertung: „Wir haben drei Fahrzeuge. Warum stehen hier vier?“ Der Transporter steht dreimal anders in der Liste. Heute finden Sie heraus, warum – und wie man es besser macht.",
    "Herr Schröder legt seine Novemberauswertung vor: „Wir haben drei Fahrzeuge – warum stehen hier vier?“ Der Transporter ist im Fahrtenbuch in drei Schreibweisen eingetragen. Heute untersuchen Sie, wie doppelt gespeicherte Angaben zu Widersprüchen führen, und zerlegen die Liste in Tabellen."
   ],
   "frage": [
    "Warum stimmt die Auswertung nicht?",
    "Warum führen mehrfach gespeicherte Angaben zu Widersprüchen – und wie vermeidet man sie?"
   ],
   "ideen": [
    "jedes Fahrzeug nur einmal aufschreiben",
    "eine Nummer für jedes Fahrzeug",
    "eine Liste für Fahrzeuge, eine für Fahrten"
   ],
   "weg": [
    "Wir finden die doppelten Angaben und verteilen die Liste auf drei Tabellen.",
    "Wir benennen Redundanz und Anomalien und zerlegen das Fahrtenbuch in die Tabellen fahrt, fahrzeug und mitarbeiter mit Schlüsseln."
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
   "pw": {
    "stolper": {
     "q": [
      "Herr Schröder hat drei Fahrzeuge. Seine Auswertung zeigt aber vier. Woran liegt das?",
      "Die wheresoft GmbH hat drei Fahrzeuge, Herrn Schröders Auswertung zählt aber vier. Woran liegt das?"
     ],
     "opts": [
      "Die Tabellenkalkulation rechnet falsch.",
      [
       "Der Transporter steht in verschiedenen Schreibweisen in der Liste. Jede Schreibweise zählt als eigenes Fahrzeug.",
       "Der Transporter ist in verschiedenen Schreibweisen eingetragen – jede Schreibweise zählt als eigenes Fahrzeug."
      ],
      "Es wurde heimlich ein Fahrzeug gekauft.",
      "Ein Fahrzeug fährt doppelt so viel."
     ],
     "ok": 1,
     "fb": [
      "Die Fahrzeugdaten werden bei jeder Fahrt neu abgetippt. Dabei entstehen verschiedene Schreibweisen. Für die Auswertung sind das verschiedene Fahrzeuge.",
      "Die Fahrzeugdaten werden bei jeder Fahrt neu eingetragen. Dabei entstehen abweichende Schreibweisen – und für die Auswertung sind das verschiedene Fahrzeuge."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Jedes Fahrzeug …, und jede Fahrt …"
    ],
    "anstoss": [
     [
      "In Ihrem Handy steht jeder Kontakt einmal. Im Chat steht nur, von wem eine Nachricht kommt.",
      "In Ihrem Handy ist jeder Kontakt genau einmal gespeichert. Ein Chat speichert nur, von wem eine Nachricht kommt – nicht jedes Mal die ganze Adresse."
     ],
     [
      "Was muss eine Fahrt über das Fahrzeug wissen: alle Daten oder nur, welches es war?",
      "Was muss eine Fahrt über das Fahrzeug speichern – alle Daten oder nur, welches Fahrzeug gemeint ist?"
     ]
    ],
    "ideen": [
     {
      "x": "Bei jeder Fahrt besser aufpassen und die Fahrzeugdaten richtig abtippen.",
      "k": [
       "Das Problem bleibt: Bei jeder Fahrt kann man sich wieder vertippen.",
       "Das Problem bleibt: Bei jeder neuen Fahrt kann wieder eine abweichende Schreibweise entstehen."
      ]
     },
     {
      "x": [
       "Jedes Fahrzeug nur einmal in einer eigenen Liste mit Nummer speichern. Bei der Fahrt steht nur noch die Nummer.",
       "Jedes Fahrzeug nur einmal mit einer Nummer in einer eigenen Liste speichern; bei der Fahrt steht nur noch diese Nummer."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: Die Liste wird in **Tabellen** zerlegt. Die Fahrt merkt sich nur die **fahrzeugnr**. Kennzeichen und Modell stehen nur einmal in der Tabelle fahrzeug.",
       "Das ist die Idee der Lerneinheit: Die Liste wird in **Tabellen** zerlegt. Die Fahrt speichert nur die **fahrzeugnr**; Kennzeichen und Modell stehen genau einmal in der Tabelle fahrzeug."
      ]
     },
     {
      "x": "Das Kennzeichen ganz weglassen.",
      "k": [
       "Dann weiß niemand mehr, welches Fahrzeug gefahren ist.",
       "Dann ist nicht mehr nachvollziehbar, welches Fahrzeug gefahren ist."
      ]
     },
     {
      "x": "Für jedes Fahrzeug eine eigene Datei mit allen Fahrten.",
      "k": [
       "Dann stehen die Personen wieder in jeder Datei. Und eine Auswertung über alle Fahrzeuge wird schwer.",
       "Dann stehen die Personendaten wieder mehrfach, und eine Auswertung über alle Fahrzeuge wird aufwendig."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Jedes Fahrzeug einmal, die Fahrt merkt sich nur die Nummer“ ist der Kern einer **Datenbank**. Die Angaben stehen in **Tabellen**. Jede Zeile hat einen **Primärschlüssel**, zum Beispiel die fahrzeugnr. Doppelt gespeicherte Angaben heißen **Redundanz**. Sie führen zu Widersprüchen.",
     "Ihre Idee „jedes Fahrzeug einmal, die Fahrt merkt sich nur die Nummer“ ist der Kern einer **relationalen Datenbank**: Die Angaben stehen in **Tabellen**, jede Zeile wird durch einen **Primärschlüssel** (z. B. fahrzeugnr) eindeutig. Mehrfach gespeicherte Angaben heißen **Redundanz** – sie führen zu Anomalien und Widersprüchen (Inkonsistenz)."
    ]
   },
   "cdt": {
    "code": "Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nArtikel a2 = new Artikel(2004, \"Handscanner\", 12, l1);\nl1.setOrt(\"Gütersloh\");",
    "q": "Wie viele Stellen ändern sich durch setOrt? Was hat das mit dem Fahrtenbuch zu tun?",
    "a": "Nur eine – das Lieferant-Objekt l1. Beide Artikel verweisen darauf. Genau das will auch die Datenbank: Jede Angabe steht einmal, andere verweisen darauf."
   }
  },
  "12.2-E02": {
   "tls": [
    "Die Liste ist zerlegt. Herr Okafor sagt: „Bevor wir Tabellen bauen, zeichnen wir einen Plan.“ Der Plan heißt ER-Diagramm. Heute zeichnen Sie Mitarbeiter, Fahrt und Fahrzeug.",
    "Das Fahrtenbuch ist in Tabellen zerlegt – doch wie hängen sie zusammen? „Bevor wir eine einzige Tabelle anlegen, zeichnen wir einen Plan“, sagt Herr Okafor. Dieser Plan heißt **ER-Diagramm**. Heute modellieren Sie Mitarbeiter, Fahrt und Fahrzeug und bestimmen die Kardinalität 1:n."
   ],
   "frage": [
    "Wie zeichnet man den Plan einer Datenbank?",
    "Wie stellt man dar, welche Daten es gibt und wie sie zusammenhängen?"
   ],
   "ideen": [
    "Kästchen für die Dinge",
    "Linien zwischen den Kästchen",
    "an die Linie schreiben, wie viele"
   ],
   "weg": [
    "Wir zeichnen ein ER-Diagramm mit Rechtecken, Ellipsen und einer Raute.",
    "Wir zeichnen ein ER-Diagramm in vier Schritten und bestimmen die Kardinalität mit zwei Fragen."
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
   "pw": {
    "stolper": {
     "q": [
      "Herr Okafor will erst einen Plan zeichnen. Ein Kollege sagt: „Wir legen einfach los.“ Was ist das Risiko?",
      "Herr Okafor möchte die Datenbank zuerst als Plan zeichnen. Ein Kollege will sofort Tabellen anlegen. Was ist das Risiko?"
     ],
     "opts": [
      "Es gibt keins. Tabellen kann man jederzeit ändern.",
      [
       "Man merkt erst spät, dass etwas fehlt oder falsch zusammenhängt. Dann sind schon Daten drin.",
       "Fehler im Aufbau fallen erst auf, wenn schon Daten gespeichert sind – dann wird das Ändern aufwendig."
      ],
      "Ohne Plan ist die Datenbank langsamer.",
      "Ohne Plan darf man keine Datenbank anlegen."
     ],
     "ok": 1,
     "fb": [
      "Wie beim Hausbau: Ein Fehler im Plan kostet einen Radiergummi. Ein Fehler im fertigen Haus kostet viel mehr.",
      "Wie beim Hausbau: Ein Fehler im Plan kostet einen Radiergummi, ein Fehler im fertigen Haus eine Baustelle."
     ]
    },
    "start": [
     "Ich würde zuerst …, dann …",
     "Auf dem Plan steht …"
    ],
    "anstoss": [
     [
      "In 12.1 haben Sie vor dem Programmieren ein Klassendiagramm gezeichnet. Was stand darauf?",
      "In 12.1 stand vor dem Programmieren das Klassendiagramm. Welche Bausteine hatte es?"
     ],
     [
      "Welche Nomen und welche Verben kommen in Herrn Okafors Notiz vor?",
      "Achten Sie in Herrn Okafors Notiz auf Nomen und Verben."
     ]
    ],
    "ideen": [
     {
      "x": "Eine Liste aller Spalten untereinander schreiben.",
      "k": [
       "Dann sieht man nicht, was zusammengehört und wie die Dinge verbunden sind.",
       "Eine Spaltenliste zeigt weder, was zusammengehört, noch wie die Dinge verbunden sind."
      ]
     },
     {
      "x": [
       "Die Dinge als Kästen zeichnen, ihre Eigenschaften daran schreiben und die Kästen mit Linien verbinden.",
       "Die Dinge als Kästen zeichnen, ihre Eigenschaften anhängen und die Kästen mit beschrifteten Linien verbinden."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: ein **ER-Diagramm**. Rechtecke für Entitätstypen, Ellipsen für Attribute, Rauten für Beziehungen.",
       "Das ist die Idee der Lerneinheit: ein **ER-Diagramm** mit Rechtecken (Entitätstypen), Ellipsen (Attribute) und Rauten (Beziehungen) samt Kardinalitäten."
      ]
     },
     {
      "x": "Gleich ein paar Beispieldaten eintippen.",
      "k": [
       "Beispieldaten helfen beim Prüfen. Einen Plan ersetzen sie nicht.",
       "Beispieldaten helfen beim Prüfen, ersetzen aber keinen Plan."
      ]
     },
     {
      "x": "Den Plan als Fließtext schreiben.",
      "k": [
       "Ein Text ist schwer zu überblicken. Ein Bild zeigt die Zusammenhänge schneller.",
       "Ein Fließtext ist schwer zu überblicken; eine Grafik zeigt Zusammenhänge auf einen Blick."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Kästen für Dinge, Linien für Beziehungen“ heißt **ER-Diagramm**. Ein **Entitätstyp** ist ein Rechteck, ein **Attribut** eine Ellipse, eine **Beziehung** eine Raute. An die Linien schreibt man, wie viele: die **Kardinalität**, zum Beispiel 1 und n.",
     "Ihre Idee „Kästen für die Dinge, Linien für die Beziehungen“ heißt **ER-Diagramm** (Entity-Relationship). **Entitätstypen** sind Rechtecke, **Attribute** Ellipsen, **Beziehungen** Rauten. An den Linienenden steht die **Kardinalität**, etwa 1 und n."
    ]
   },
   "cdt": {
    "code": "public class Artikel\n{\n    private int nummer;\n    private String bezeichnung;\n    private Lieferant lieferant;\n}",
    "q": "Was davon wäre im ER-Diagramm ein Entitätstyp, was ein Attribut, was eine Beziehung?",
    "a": "Artikel (und Lieferant) sind Entitätstypen, nummer und bezeichnung Attribute. Das Attribut lieferant ist die Beziehung zwischen Artikel und Lieferant."
   }
  },
  "12.2-E03": {
   "tls": [
    "Herr Schröder fragt: „Wer darf eigentlich welches Fahrzeug fahren?“ Sabine Krüger darf zwei Fahrzeuge fahren. Den Transporter dürfen zwei Personen fahren. Heute lernen Sie die Beziehung n:m kennen.",
    "„Wer darf eigentlich welches Fahrzeug fahren – und seit wann?“, fragt Herr Schröder. Sabine Krüger darf zwei Fahrzeuge fahren, den Transporter dürfen zwei Personen fahren. Mit 1:n lässt sich das nicht darstellen. Heute unterscheiden Sie 1:1, 1:n und n:m und lernen das Beziehungsattribut kennen."
   ],
   "frage": [
    "Wie zeichnet man „viele zu viele“?",
    "Wie modelliert man eine Beziehung, bei der in beide Richtungen „viele“ gilt – und wohin gehört eine Angabe, die von beiden abhängt?"
   ],
   "ideen": [
    "in beide Richtungen „viele“",
    "das Datum gehört zu beiden zusammen",
    "eine eigene Liste der Berechtigungen"
   ],
   "weg": [
    "Wir bestimmen die Kardinalität mit zwei Fragen und hängen „seit“ an die Raute.",
    "Wir unterscheiden 1:1, 1:n und n:m mit zwei Fragen, zeichnen das Gesamtmodell des Fuhrparks und modellieren „seit“ als Beziehungsattribut."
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
   "pw": {
    "stolper": {
     "q": [
      "Sabine Krüger darf zwei Fahrzeuge fahren. Den Transporter dürfen zwei Personen fahren. Passt das in 1:n?",
      "Sabine Krüger darf zwei Fahrzeuge fahren, und den Transporter dürfen zwei Personen fahren. Lässt sich das als 1:n darstellen?"
     ],
     "opts": [
      "Ja, mit dem n beim Fahrzeug.",
      "Ja, mit dem n beim Mitarbeiter.",
      [
       "Nein. In beide Richtungen gibt es „viele“.",
       "Nein – in beide Richtungen gilt „viele“."
      ],
      "Nein, das lässt sich gar nicht speichern."
     ],
     "ok": 2,
     "fb": [
      "Bei 1:n ist eine Seite immer „genau eins“. Hier ist es in beide Richtungen „viele“.",
      "Bei 1:n ist eine Seite immer „genau eins“. Hier gilt in beide Richtungen „viele“ – das ist eine neue Art von Beziehung."
     ]
    },
    "start": [
     "Ich würde …, weil …",
     "In beide Richtungen …"
    ],
    "anstoss": [
     [
      "Denken Sie an Schüler und Kurse in der Schule. Wie viele in jede Richtung?",
      "Denken Sie an Lernende und Kurse: Wie viele Kurse hat eine Person, wie viele Personen ein Kurs?"
     ],
     [
      "Das Datum „seit“: Gehört es zur Person, zum Fahrzeug – oder zu beiden zusammen?",
      "Wovon hängt das Datum „seit“ ab – von der Person, vom Fahrzeug oder von beiden zusammen?"
     ]
    ],
    "ideen": [
     {
      "x": "Zwei 1:n-Beziehungen zeichnen, eine in jede Richtung.",
      "k": [
       "Dann steht dieselbe Information zweimal da. Das ist schon wieder Redundanz.",
       "Dann wäre dieselbe Information doppelt modelliert – wieder Redundanz."
      ]
     },
     {
      "x": [
       "Eine Beziehung mit „viele“ auf beiden Seiten. Das Datum hängt an der Beziehung.",
       "Eine Beziehung mit „viele“ auf beiden Seiten zeichnen und das Datum an die Beziehung hängen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: eine **n:m-Beziehung** mit dem **Beziehungsattribut** „seit“.",
       "Das ist die Idee der Lerneinheit: eine **n:m-Beziehung** mit dem **Beziehungsattribut** „seit“."
      ]
     },
     {
      "x": "Beim Mitarbeiter eine Spalte „darf fahren“ mit allen Fahrzeugen.",
      "k": [
       "Dann stehen mehrere Werte in einem Feld. Damit kann eine Datenbank nicht arbeiten.",
       "Dann stünden mehrere Werte in einem Feld – damit kann eine Datenbank weder suchen noch zählen."
      ]
     },
     {
      "x": "„seit“ beim Fahrzeug speichern.",
      "k": [
       "Murat Aydın und Paul Richter dürfen den Transporter seit verschiedenen Tagen fahren. Beim Fahrzeug passt nur ein Datum.",
       "Für den Transporter gelten bei Murat Aydın und Paul Richter verschiedene Daten – beim Fahrzeug ist aber nur eines möglich."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Viele auf beiden Seiten“ heißt **n:m**. Es gibt drei Arten: **1:1**, **1:n** und **n:m**. Eine Angabe, die zu beiden Seiten zusammen gehört, ist ein **Beziehungsattribut**. Man zeichnet es an die Raute.",
     "Ihre Idee „viele auf beiden Seiten“ heißt **n:m-Beziehung**. Zusammen mit **1:1** und **1:n** gibt es drei Grundformen der Kardinalität. Eine Angabe, die von beiden Seiten gemeinsam abhängt, ist ein **Beziehungsattribut** und wird an die Raute gezeichnet."
    ]
   },
   "cdt": {
    "code": "ArrayList<Artikel> liste = new ArrayList<Artikel>();\nliste.add(a1);\nliste.add(a2);",
    "q": "Ein Lager hat viele Artikel. Welche Kardinalität hätte Lager – Artikel, wenn jeder Artikel in genau einem Lager liegt?",
    "a": "1:n – ein Lager hat viele Artikel, jeder Artikel liegt in genau einem Lager. In Java steht dafür die ArrayList im Lager."
   }
  },
  "12.2-E04": {
   "tls": [
    "Das ER-Modell ist fertig. Aber die Datenbank kennt keine Rauten, nur Tabellen. Herr Okafor fragt: „Wo kommt ‚seit‘ hin?“ Heute machen Sie aus dem Plan Tabellen.",
    "Das ER-Modell des Fuhrparks steht. Eine Datenbank speichert aber keine Rechtecke und Rauten, sondern nur Tabellen. „Wo landet eigentlich ‚seit‘?“, fragt Herr Okafor. Heute überführen Sie das ER-Modell mit drei Regeln in ein Relationenmodell."
   ],
   "frage": [
    "Wie wird aus dem ER-Modell eine Tabelle?",
    "Nach welchen Regeln wird ein ER-Modell in Tabellen mit Primär- und Fremdschlüsseln überführt?"
   ],
   "ideen": [
    "jedes Rechteck eine Tabelle",
    "die Nummer der anderen Tabelle mitspeichern",
    "für „darf fahren“ eine eigene Tabelle"
   ],
   "weg": [
    "Wir wenden drei Regeln an: Entitätstyp, 1:n, n:m.",
    "Wir wenden drei Regeln an (Entitätstyp → Tabelle, 1:n → Fremdschlüssel auf der n-Seite, n:m → eigene Tabelle) und schlagen über Fremdschlüssel nach."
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
   "material": [],
   "erkunden": [
    "Welche Teile hat das ER-Modell? Was davon könnte eine Tabelle werden?",
    "Welche Elemente enthält das ER-Modell, und wie könnten sie in Tabellen abgebildet werden?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Die Datenbank kennt nur Tabellen. Wohin kommt das Datum „seit“ aus der Raute „darf fahren“?",
      "Eine Datenbank speichert nur Tabellen. Wohin kommt das Beziehungsattribut „seit“ aus der Raute „darf fahren“?"
     ],
     "opts": [
      "In die Tabelle mitarbeiter.",
      "In die Tabelle fahrzeug.",
      [
       "In eine eigene Tabelle für die Beziehung.",
       "In eine eigene Tabelle für die Beziehung."
      ],
      "Es fällt weg."
     ],
     "ok": 2,
     "fb": [
      "„seit“ hängt von Mitarbeiter und Fahrzeug zusammen ab. Es braucht eine eigene Tabelle mit beiden Nummern.",
      "„seit“ hängt von Mitarbeiter und Fahrzeug gemeinsam ab. Dafür braucht es eine eigene Tabelle, in der beide Nummern stehen."
     ]
    },
    "start": [
     "Aus jedem … wird …",
     "Die Fahrt merkt sich …"
    ],
    "anstoss": [
     [
      "In E01 hat die Fahrt die fahrzeugnr bekommen. Warum gerade die Fahrt und nicht das Fahrzeug?",
      "In E01 hat die Tabelle fahrt die fahrzeugnr erhalten. Warum die Fahrt – und nicht umgekehrt?"
     ],
     [
      "Wie viele Fahrzeugnummern passen in eine Spalte einer Zeile?",
      "Wie viele Werte passen in ein Feld einer Zeile?"
     ]
    ],
    "ideen": [
     {
      "x": "Alles in eine große Tabelle.",
      "k": [
       "Das ist wieder das Fahrtenbuch – mit allen Problemen.",
       "Das wäre wieder das Fahrtenbuch – mit Redundanz und Anomalien."
      ]
     },
     {
      "x": [
       "Jedes Rechteck wird eine Tabelle. Die Nummer der anderen Seite kommt dorthin, wo es viele gibt. Für n:m gibt es eine eigene Tabelle.",
       "Jedes Rechteck wird eine Tabelle; die Nummer der anderen Seite kommt auf die Seite mit „viele“; für n:m entsteht eine eigene Tabelle."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: die **drei Regeln** vom ER-Modell zum **Relationenmodell**.",
       "Das ist die Idee der Lerneinheit: die **drei Regeln** vom ER-Modell zum **Relationenmodell**."
      ]
     },
     {
      "x": "Beim Fahrzeug eine Spalte mit allen Fahrtnummern.",
      "k": [
       "Dann stehen viele Werte in einem Feld. Das klappt nicht.",
       "Dann stünden viele Werte in einem Feld – das widerspricht dem Tabellenprinzip."
      ]
     },
     {
      "x": "Die Rauten als eigene Spalten speichern.",
      "k": [
       "Eine Raute ist keine Angabe, sondern eine Verbindung. Verbunden wird über Nummern.",
       "Eine Raute ist keine Angabe, sondern eine Verbindung – umgesetzt wird sie über Schlüssel."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Die Tabellenschreibweise heißt **Relationenmodell**. Drei Regeln: Jeder Entitätstyp wird eine Tabelle. Bei 1:n kommt der **Fremdschlüssel** auf die n-Seite. Bei n:m gibt es eine eigene Tabelle mit beiden Schlüsseln.",
     "Ihre Regeln heißen in der Fachsprache: Überführung in das **Relationenmodell**. (1) Entitätstyp → Tabelle mit Primärschlüssel. (2) 1:n → **Fremdschlüssel** auf der n-Seite. (3) n:m → eigene Tabelle mit beiden Schlüsseln als zusammengesetztem Primärschlüssel und den Beziehungsattributen."
    ]
   },
   "cdt": {
    "code": "Artikel a = lager.suche(2004);\nSystem.out.println(a.getLieferant().getOrt());",
    "q": "Über welchen Weg kommt das Programm an den Ort des Lieferanten?",
    "a": "suche liefert den Artikel, getLieferant() den verknüpften Lieferanten, getOrt() dessen Ort. In der Datenbank geht das genauso über den Fremdschlüssel."
   }
  },
  "12.2-E05": {
   "tls": [
    "Die Werkstatt schickt alle Aufträge in einer Liste. Der Ölwechsel steht zweimal mit Preis drin. Jetzt wird er teurer. Heute bringen Sie die Liste Schritt für Schritt in Ordnung.",
    "Die Kfz-Service Brandt GmbH schickt alle Werkstattaufträge in einer einzigen Liste – mehrere Leistungen in einem Feld, Preise und Fahrzeugdaten mehrfach. Ausgerechnet jetzt wird der Ölwechsel teurer. Heute normalisieren Sie die Liste schrittweise bis zur 3. Normalform."
   ],
   "frage": [
    "Wie bringt man die Liste Schritt für Schritt in Ordnung?",
    "Wie prüft man eine Tabelle systematisch und zerlegt sie, bis keine vermeidbare Redundanz mehr bleibt?"
   ],
   "ideen": [
    "eine Zeile pro Leistung",
    "Preise nur einmal speichern",
    "Fahrzeugdaten wieder in die Tabelle fahrzeug"
   ],
   "weg": [
    "Wir gehen drei Prüffragen durch: 1., 2. und 3. Normalform.",
    "Wir prüfen mit den Fragen der 1., 2. und 3. Normalform und zerlegen die Liste in auftrag, leistung, auftragsposition und fahrzeug."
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
   "pw": {
    "stolper": {
     "q": [
      "Der Ölwechsel wird teurer. In der Werkstattliste steht er zweimal mit Preis. Was kann passieren?",
      "Der Ölwechsel wird teurer und steht in der Werkstattliste zweimal mit Preis. Was kann passieren?"
     ],
     "opts": [
      "Nichts, man ändert einfach beide.",
      [
       "Ändert man nur eine Stelle, hat der Ölwechsel zwei Preise.",
       "Wird nur eine Stelle geändert, hat der Ölwechsel zwei verschiedene Preise."
      ],
      "Die Liste rechnet den Preis selbst um.",
      "Der alte Preis gilt weiter."
     ],
     "ok": 1,
     "fb": [
      "Das ist eine Änderungsanomalie. Die Daten widersprechen sich, wie beim Transporter im Fahrtenbuch.",
      "Das ist eine Änderungsanomalie – die Daten widersprechen sich, genau wie beim Transporter im Fahrtenbuch."
     ]
    },
    "start": [
     "Zuerst würde ich …, dann …",
     "Jede Leistung …"
    ],
    "anstoss": [
     [
      "Was ist an dem Feld „leistungen“ anders als an den anderen Feldern?",
      "Wodurch unterscheidet sich das Feld „leistungen“ von den übrigen Feldern?"
     ],
     [
      "Hängt der Preis vom Auftrag ab oder von der Leistung?",
      "Wovon hängt der Preis ab – vom Auftrag oder von der Leistung?"
     ]
    ],
    "ideen": [
     {
      "x": "Den Preis immer mit dem Taschenrechner nachprüfen.",
      "k": [
       "Das verhindert keinen Widerspruch. Die Angabe steht weiter doppelt da.",
       "Das beseitigt die Redundanz nicht – die Angabe steht weiter doppelt da."
      ]
     },
     {
      "x": [
       "Erst jede Leistung in eine eigene Zeile. Dann alles, was nur zur Leistung gehört, in eine eigene Tabelle. Dann das Gleiche für Auftrag und Fahrzeug.",
       "Erst jede Leistung auf eine eigene Zeile; dann alles, was nur von der Leistung abhängt, auslagern; danach dasselbe für Auftrag und Fahrzeug."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **Normalisieren** in drei Schritten – 1., 2. und 3. **Normalform**.",
       "Das ist die Idee der Lerneinheit: **Normalisierung** in drei Schritten – 1., 2. und 3. **Normalform**."
      ]
     },
     {
      "x": "Die Liste nach Leistungen sortieren.",
      "k": [
       "Sortieren ändert nichts an doppelten Angaben.",
       "Die Reihenfolge ändert nichts an der Redundanz."
      ]
     },
     {
      "x": "Die Leistungen weglassen.",
      "k": [
       "Dann weiß niemand, was die Werkstatt gemacht hat und was es kostet.",
       "Dann sind Leistungen und Kosten nicht mehr nachvollziehbar."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Schritt für Schritt aufräumen heißt **Normalisieren**. **1. NF:** ein Wert pro Feld. **2. NF:** alles hängt vom ganzen Schlüssel ab. **3. NF:** nichts hängt von einem anderen Nicht-Schlüssel ab.",
     "Ihr schrittweises Vorgehen heißt **Normalisierung**: **1. NF** – atomare Werte; **2. NF** – jedes Attribut hängt vom ganzen Primärschlüssel ab; **3. NF** – kein Attribut hängt von einem anderen Nicht-Schlüssel-Attribut ab."
    ]
   },
   "cdt": {
    "code": "fahrt (fahrtnr, datum, km, zweck, ↑persnr, ↑fahrzeugnr)",
    "q": "Welche Regel steckt hinter den zwei Fremdschlüsseln?",
    "a": "Regel 2: Mitarbeiter – Fahrt und Fahrzeug – Fahrt sind 1:n. Der Fremdschlüssel geht jeweils zu den Vielen, also in fahrt."
   }
  },
  "12.2-A5": {
   "tls": [
    "Abnahme: Frau Demir aus der Personalentwicklung plant die Schulungen in einer Liste. Sie entwerfen allein eine Datenbank dafür und erklären ihr, warum sie besser ist.",
    "Abnahme: Frau Demir aus der Personalentwicklung verwaltet die Schulungen bisher in einer Liste – mit allen bekannten Problemen. Sie entwerfen eigenständig die Schulungsdatenbank, vom ER-Modell bis zur 3. Normalform, und begründen ihr gegenüber Redundanzfreiheit und Konsistenz. In Reihe 6 wird diese Datenbank gebaut."
   ],
   "frage": [
    "Wie entwerfe ich allein eine Datenbank?",
    "Wie gehe ich beim Datenbankentwurf eigenständig von der Liste bis zur 3. Normalform vor?"
   ],
   "ideen": [
    "in den Schritten der Reihe vorgehen",
    "mit der Checkliste prüfen"
   ],
   "weg": [
    "Wir gehen die Schritte der Reihe durch und prüfen mit der Checkliste.",
    "Wir analysieren die Liste, erstellen das ER-Modell, leiten das Relationenmodell ab und prüfen es mit der Checkliste."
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
   },
   "material": [],
   "erkunden": [
    "Was ist an Frau Demirs Liste schlecht?",
    "Welche Probleme der Liste kennen Sie schon aus dem Fahrtenbuch und der Werkstattliste?"
   ]
  },
  "12.2-E07": {
   "tls": [
    "Herr Okafor zeigt das Relationenmodell der Schulungsdatenbank: „Der Plan steht. Aber die Datenbank ist noch leer.“ Heute legen Sie die Tabellen mit SQL an.",
    "Herr Okafor legt das abgenommene Relationenmodell der Schulungsdatenbank auf den Tisch: „Der Plan steht – aber die Datenbank ist noch leer. Und sie soll falsche Daten später selbst abweisen.“ Heute setzen Sie das Modell mit SQL um: Tabellen, Datentypen, Primär- und Fremdschlüssel."
   ],
   "frage": [
    "Wie legt man die Tabellen mit SQL an?",
    "Wie setzt man ein Relationenmodell mit CREATE TABLE samt Schlüsseln um?"
   ],
   "ideen": [
    "erst die Tabellen ohne Fremdschlüssel",
    "für jede Spalte einen Typ festlegen",
    "Schlüssel gleich mit anlegen"
   ],
   "weg": [
    "Wir schreiben CREATE TABLE im SQL-Labor.",
    "Wir schreiben CREATE TABLE mit Datentypen, PRIMARY KEY, NOT NULL und FOREIGN KEY – in der richtigen Reihenfolge."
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
   "material": [],
   "erkunden": [
    "Schauen Sie aufs Relationenmodell. Welche Tabelle hat keinen Fremdschlüssel?",
    "Welche Tabellen haben Fremdschlüssel, und was folgt daraus für die Reihenfolge?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Herr Okafor will, dass die Datenbank falsche Daten selbst abweist. Zum Beispiel eine Buchung für einen Kurs, den es nicht gibt. Wie geht das?",
      "Die Datenbank soll falsche Daten selbst abweisen – etwa eine Buchung für einen Kurs, den es nicht gibt. Wie kann das gelingen?"
     ],
     "opts": [
      "Gar nicht, man muss eben aufpassen.",
      [
       "Beim Anlegen der Tabellen sagt man der Datenbank, welche Spalte auf welche Tabelle zeigt.",
       "Beim Anlegen der Tabellen legt man fest, welche Spalte auf welche Tabelle verweist."
      ],
      "Man schreibt eine Warnung in die Tabelle.",
      "Man löscht falsche Daten jeden Abend."
     ],
     "ok": 1,
     "fb": [
      "Wenn die Datenbank die Verbindungen kennt, kann sie prüfen, ob es den Kurs gibt.",
      "Kennt die Datenbank die Verbindungen zwischen den Tabellen, kann sie bei jeder Eingabe prüfen, ob der Kurs existiert."
     ]
    },
    "start": [
     "Ich würde zuerst …, weil …",
     "Die Tabelle … braucht …"
    ],
    "anstoss": [
     [
      "Im Relationenmodell sind manche Spalten unterstrichen, andere haben einen Pfeil. Was sagen die?",
      "Was bedeuten Unterstreichung und Pfeil im Relationenmodell – und wie könnte die Datenbank das erfahren?"
     ],
     [
      "Kann man eine Buchung für Kurs 301 eintragen, wenn es Kurs 301 noch gar nicht gibt?",
      "Was müsste existieren, bevor eine Buchung für Kurs 301 sinnvoll ist?"
     ]
    ],
    "ideen": [
     {
      "x": "Alles in eine Tabelle schreiben.",
      "k": [
       "Dann sind die Probleme aus der Liste wieder da.",
       "Dann kehren Redundanz und Widersprüche zurück."
      ]
     },
     {
      "x": [
       "Die Tabellen nach dem Plan anlegen. Dabei Schlüssel festlegen. Die Tabellen ohne Pfeil zuerst.",
       "Die Tabellen nach dem Relationenmodell anlegen, Schlüssel gleich mit festlegen und mit den Tabellen ohne Fremdschlüssel beginnen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **CREATE TABLE** mit **PRIMARY KEY** und **FOREIGN KEY**.",
       "Das ist die Idee der Lerneinheit: **CREATE TABLE** mit **PRIMARY KEY**, **NOT NULL** und **FOREIGN KEY … REFERENCES**."
      ]
     },
     {
      "x": "Erst Daten eintippen, Tabellen später.",
      "k": [
       "Ohne Tabelle gibt es keinen Ort für die Daten.",
       "Ohne Tabelle hat die Datenbank keinen Ort, an dem sie Daten speichern könnte."
      ]
     },
     {
      "x": "Die Buchungen zuerst anlegen, weil sie am wichtigsten sind.",
      "k": [
       "buchung zeigt auf kurs und teilnehmer. Die müssen vorher da sein.",
       "buchung verweist auf kurs und teilnehmer – diese Tabellen müssen vorher existieren."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Tabellen legt man in **SQL** mit **CREATE TABLE** an. Jede Spalte bekommt einen **Datentyp**. **PRIMARY KEY** macht eine Spalte eindeutig, **FOREIGN KEY … REFERENCES** verbindet zwei Tabellen.",
     "In **SQL** legt man Tabellen mit **CREATE TABLE** an. Jede Spalte erhält einen **Datentyp**; **PRIMARY KEY** sichert die Eindeutigkeit, **NOT NULL** verlangt einen Wert und **FOREIGN KEY … REFERENCES** sorgt dafür, dass nur auf vorhandene Datensätze verwiesen wird."
    ]
   },
   "cdt": {
    "code": "kurs (kursnr, titel, kategorie, beginn, tage, kosten, ↑raumnr)",
    "q": "Was bedeuten Unterstreichung und Pfeil?",
    "a": "kursnr ist der Primärschlüssel (unterstrichen), raumnr ein Fremdschlüssel auf die Tabelle raum (↑)."
   }
  },
  "12.2-E08": {
   "tls": [
    "Die Tabellen stehen. Jetzt kommt der Alltag: Jana Krause meldet sich an, ein Kurs zieht um, Paul Richter sagt ab. Heute pflegen Sie die Daten.",
    "Die Tabellen stehen und sind gefüllt – jetzt kommt der Alltag: Jana Krause meldet sich neu an, ein Kurs zieht in einen größeren Raum, Paul Richter storniert. Heute pflegen Sie die Daten mit INSERT, UPDATE und DELETE – und zwar so, dass nichts Falsches mitgeändert wird."
   ],
   "frage": [
    "Wie ändert man Daten, ohne etwas kaputtzumachen?",
    "Wie pflegt man Datensätze gezielt, ohne versehentlich andere zu treffen?"
   ],
   "ideen": [
    "neue Zeile anhängen",
    "nur bestimmte Zeilen ändern",
    "vorher schauen, welche Zeilen betroffen sind"
   ],
   "weg": [
    "Wir nutzen INSERT, UPDATE und DELETE – immer mit WHERE.",
    "Wir nutzen INSERT INTO, UPDATE … SET … WHERE und DELETE FROM … WHERE und prüfen die Bedingung vorher."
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
   "pw": {
    "stolper": {
     "q": [
      "Paul Richter sagt Kurs 307 ab. Ein Kollege löscht „alles mit Kurs 307“. Was passiert?",
      "Paul Richter storniert Kurs 307. Ein Kollege löscht „alle Buchungen mit Kurs 307“. Was passiert?"
     ],
     "opts": [
      "Nur Paul Richters Buchung ist weg.",
      [
       "Auch Murat Aydıns Buchung ist weg.",
       "Auch die Buchung von Murat Aydın verschwindet."
      ],
      "Der Kurs 307 ist weg.",
      "Nichts, die Datenbank fragt nach."
     ],
     "ok": 1,
     "fb": [
      "Für Kurs 307 gibt es zwei Buchungen. „Alles mit Kurs 307“ trifft beide.",
      "Für Kurs 307 gibt es zwei Buchungen – eine Bedingung nur auf kursnr trifft beide."
     ]
    },
    "start": [
     "Ich würde genau sagen, …",
     "Gelöscht werden darf nur …"
    ],
    "anstoss": [
     [
      "Was macht eine Buchung eindeutig? Schauen Sie auf den Primärschlüssel.",
      "Welche Angaben machen genau eine Buchung eindeutig?"
     ],
     [
      "Wie würden Sie vorher prüfen, welche Zeilen betroffen sind?",
      "Wie könnte man vor dem Löschen kontrollieren, welche Zeilen getroffen werden?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Tabelle buchung neu anlegen und alles neu eintippen.",
      "k": [
       "Viel Arbeit – und dabei passieren neue Fehler.",
       "Aufwendig und fehleranfällig."
      ]
     },
     {
      "x": [
       "Genau sagen, welche Zeile gemeint ist: Kurs 307 und Teilnehmer 204. Nur diese löschen.",
       "Mit einer genauen Bedingung festlegen, welche Zeile gemeint ist – Kurs 307 und Teilnehmer 204 – und nur diese löschen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **DELETE … WHERE** mit einer genauen Bedingung. Genauso gibt es **INSERT** und **UPDATE**.",
       "Das ist die Idee der Lerneinheit: **DELETE FROM … WHERE** mit einer eindeutigen Bedingung; dazu kommen **INSERT INTO** und **UPDATE … SET … WHERE**."
      ]
     },
     {
      "x": "Die Buchung stehen lassen und „storniert“ dazuschreiben.",
      "k": [
       "Dafür bräuchte die Tabelle eine eigene Spalte. Die gibt es nicht.",
       "Dafür bräuchte buchung eine Statusspalte – im Modell ist sie nicht vorgesehen."
      ]
     },
     {
      "x": "Paul Richter ganz löschen.",
      "k": [
       "Dann fehlen auch seine anderen Buchungen und er selbst.",
       "Dann verschwinden auch seine übrigen Buchungen und seine Stammdaten."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Daten pflegt man mit drei Befehlen: **INSERT** fügt ein, **UPDATE** ändert, **DELETE** löscht. **WHERE** sagt genau, welche Zeilen gemeint sind.",
     "Datensätze pflegt man mit **INSERT INTO** (einfügen), **UPDATE … SET** (ändern) und **DELETE FROM** (löschen). Die **WHERE**-Bedingung legt fest, welche Zeilen betroffen sind – ohne sie trifft es alle."
    ]
   },
   "cdt": {
    "code": "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);",
    "q": "Was passiert, wenn man einen Raum ohne Bezeichnung einfügen will?",
    "a": "Die Datenbank lehnt ihn ab: bezeichnung ist NOT NULL, also ein Pflichtfeld."
   }
  },
  "12.2-E09": {
   "tls": [
    "Frau Demir hat Fragen: „Wer aus dem Vertrieb ist dabei? Welche Kurse dauern lange?“ Heute stellen Sie der Datenbank Fragen mit SELECT.",
    "Die Daten sind gepflegt – jetzt kommen Frau Demirs Fragen: „Wer aus dem Vertrieb ist als Teilnehmer erfasst? Welche Kurse dauern mindestens zwei Tage? Welche Kommunikationskurse sind günstig?“ Heute beantworten Sie solche Fragen mit SELECT: Spalten auswählen und Zeilen filtern."
   ],
   "frage": [
    "Wie stellt man der Datenbank eine Frage?",
    "Wie formuliert man eine Abfrage, die genau die gewünschten Spalten und Zeilen liefert?"
   ],
   "ideen": [
    "nur die nötigen Spalten zeigen",
    "nur passende Zeilen zeigen",
    "zwei Bedingungen verbinden"
   ],
   "weg": [
    "Wir schreiben SELECT … FROM … WHERE.",
    "Wir formulieren Abfragen mit SELECT (Projektion), FROM und WHERE (Selektion) und verknüpfen Bedingungen mit AND und OR."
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
   "material": [],
   "erkunden": [
    "Welche Tabelle, welche Spalten und welche Zeilen brauchen Sie für Frau Demirs erste Frage?",
    "Zerlegen Sie Frau Demirs Fragen: Welche Tabelle, welche Spalten, welche Bedingung?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Frau Demir fragt: „Wer aus dem Vertrieb ist dabei?“ Ein Kollege druckt die ganze Tabelle aus. Was ist das Problem?",
      "Auf Frau Demirs Frage „Wer aus dem Vertrieb ist dabei?“ druckt ein Kollege die komplette Tabelle teilnehmer aus. Was ist das Problem?"
     ],
     "opts": [
      "Keins, da steht doch alles drin.",
      [
       "Sie muss selbst suchen. Bei vielen Zeilen dauert das und man übersieht etwas.",
       "Sie muss selbst suchen – bei vielen Datensätzen ist das langsam und fehleranfällig."
      ],
      "Die Tabelle ist geheim.",
      "Der Drucker ist zu langsam."
     ],
     "ok": 1,
     "fb": [
      "Die Datenbank kann das Suchen übernehmen – schneller und ohne etwas zu übersehen.",
      "Das Suchen und Auswählen kann die Datenbank übernehmen – schneller und zuverlässiger."
     ]
    },
    "start": [
     "Die Datenbank soll mir nur … zeigen.",
     "Ich brauche die Spalten … und nur die Zeilen, in denen …"
    ],
    "anstoss": [
     [
      "Was brauchen Sie: alle Spalten oder nur einige? Alle Zeilen oder nur einige?",
      "Welche Spalten und welche Zeilen braucht Frau Demir wirklich?"
     ],
     [
      "Wie würden Sie es mit einem Textmarker auf dem Ausdruck machen?",
      "Wie würden Sie mit einem Textmarker auf dem Ausdruck vorgehen?"
     ]
    ],
    "ideen": [
     {
      "x": "Die ganze Tabelle zeigen und selbst suchen.",
      "k": [
       "Geht bei 10 Zeilen, nicht bei 1000.",
       "Das funktioniert bei wenigen Zeilen, nicht bei großen Datenbeständen."
      ]
     },
     {
      "x": [
       "Der Datenbank sagen: nur Vor- und Nachname, nur Zeilen mit Abteilung Vertrieb.",
       "Der Datenbank sagen, welche Spalten (Vor- und Nachname) und welche Zeilen (Abteilung Vertrieb) gewünscht sind."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **SELECT** wählt Spalten (**Projektion**), **WHERE** wählt Zeilen (**Selektion**).",
       "Das ist die Idee der Lerneinheit: **SELECT** wählt Spalten aus (**Projektion**), **WHERE** filtert Zeilen (**Selektion**)."
      ]
     },
     {
      "x": "Eine neue Tabelle nur für den Vertrieb anlegen.",
      "k": [
       "Dann stehen die Daten doppelt da – Redundanz.",
       "Das erzeugt Redundanz – die Daten stünden doppelt."
      ]
     },
     {
      "x": "Die anderen Abteilungen löschen.",
      "k": [
       "Dann sind die Daten weg.",
       "Dann gehen Daten verloren."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Fragen an die Datenbank heißen **Abfragen**: **SELECT** sagt, welche Spalten, **FROM** welche Tabelle, **WHERE** welche Zeilen.",
     "Fragen an die Datenbank formuliert man als **Abfrage**: SELECT (Spalten, **Projektion**) – FROM (Tabelle) – WHERE (Bedingung, **Selektion**). Bedingungen lassen sich mit AND und OR verknüpfen."
    ]
   },
   "cdt": {
    "code": "UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';",
    "q": "Wie viele Zeilen ändert die Anweisung, und was steht danach bei Kurs 305?",
    "a": "2 Zeilen (301 und 305). Kurs 305 kostet danach 264,00 Euro."
   }
  },
  "12.2-E10": {
   "tls": [
    "Frau Demir will den Schulungsplan nach Datum sortiert. Und sie sucht einen Kurs mit „für“ im Titel. Heute sortieren und suchen Sie gezielt.",
    "Frau Demir möchte den Schulungsplan nach Beginn sortiert aushängen. Außerdem sucht sie einen Kurs, von dem sie nur noch weiß, dass „für“ im Titel steht – und sie will wissen, für welche Kurse noch kein Raum feststeht. Heute sortieren Sie Ergebnisse und suchen nach Mustern, Bereichen und leeren Feldern."
   ],
   "frage": [
    "Wie sortiert man und sucht nach Teilen eines Wortes?",
    "Wie sortiert man Ergebnisse und sucht nach Mustern, Bereichen und fehlenden Werten?"
   ],
   "ideen": [
    "nach Datum ordnen",
    "nur einen Teil des Titels suchen",
    "einen Zeitraum angeben"
   ],
   "weg": [
    "Wir nutzen ORDER BY, LIKE, BETWEEN und IS NULL.",
    "Wir nutzen ORDER BY, LIKE mit % und _, BETWEEN, DISTINCT und IS NULL."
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
   "material": [],
   "erkunden": [
    "Welche Frage braucht eine Sortierung, welche eine Suche?",
    "Welche von Frau Demirs Fragen lässt sich mit = nicht beantworten? Warum?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Frau Demir weiß nur: Im Titel kommt „für“ vor. Ein Kollege schreibt WHERE titel = 'für'. Was kommt heraus?",
      "Frau Demir erinnert sich nur, dass „für“ im Kurstitel vorkommt. Ein Kollege schreibt WHERE titel = 'für'. Was liefert die Abfrage?"
     ],
     "opts": [
      "Alle Kurse mit „für“ im Titel.",
      [
       "Nichts. Kein Titel heißt genau „für“.",
       "Keine Zeile – kein Titel lautet exakt „für“."
      ],
      "Einen Fehler.",
      "Alle Kurse."
     ],
     "ok": 1,
     "fb": [
      "Mit = muss der Titel genau „für“ heißen. Gesucht ist aber ein Teil des Titels.",
      "Das Gleichheitszeichen vergleicht exakt. Gesucht ist ein Muster – ein Teil des Titels."
     ]
    },
    "start": [
     "Ich brauche eine Suche, die …",
     "Der Plan soll …"
    ],
    "anstoss": [
     [
      "Wie suchen Sie im Handy nach einem Kontakt, wenn Sie nur einen Teil des Namens wissen?",
      "Wie funktioniert die Suche im Handy, wenn Sie nur einen Teil eines Namens kennen?"
     ],
     [
      "In welcher Reihenfolge stehen die Kurse in der Tabelle? Ist das die Reihenfolge, die Frau Demir braucht?",
      "Nach welchem Merkmal sind die Kurse in der Tabelle geordnet – und wonach sollte der Plan geordnet sein?"
     ]
    ],
    "ideen": [
     {
      "x": "Alle Titel anzeigen und selbst lesen.",
      "k": [
       "Klappt bei wenigen Kursen, nicht bei vielen.",
       "Bei großen Datenbeständen nicht praktikabel."
      ]
     },
     {
      "x": [
       "Nach einem Muster suchen: „irgendwas, dann für, dann irgendwas“. Und den Plan nach Datum ordnen.",
       "Nach einem Muster suchen („beliebig – für – beliebig“) und den Plan nach dem Beginn ordnen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **LIKE '%für%'** und **ORDER BY beginn**.",
       "Das ist die Idee der Lerneinheit: **LIKE** mit Platzhaltern (`'%für%'`) und **ORDER BY**."
      ]
     },
     {
      "x": "Den Kurs umbenennen, damit er genau „für“ heißt.",
      "k": [
       "Dann stimmt der Titel nicht mehr.",
       "Damit würden die Daten verfälscht."
      ]
     },
     {
      "x": "Die Kurse von Hand nach Datum in die Tabelle eintragen.",
      "k": [
       "Eine Datenbank speichert ohne feste Reihenfolge. Sortiert wird bei der Abfrage.",
       "Eine Datenbank garantiert keine Speicherreihenfolge – sortiert wird bei der Abfrage."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "**ORDER BY** sortiert das Ergebnis. **LIKE** sucht Muster: % steht für beliebig viele Zeichen, _ für genau eins. Dazu kommen **BETWEEN** für Bereiche und **IS NULL** für leere Felder.",
     "**ORDER BY** sortiert das Ergebnis auf- oder absteigend. **LIKE** sucht nach Mustern (% beliebig viele Zeichen, _ genau ein Zeichen). **BETWEEN** wählt Bereiche, **DISTINCT** blendet Doppelte aus, **IS NULL** findet fehlende Werte."
    ]
   },
   "cdt": {
    "code": "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb' OR abteilung = 'Support';",
    "q": "Wie viele Zeilen liefert die Abfrage?",
    "a": "4 Zeilen: Sabine Krüger, Lena Vogt (Vertrieb), Murat Aydın, Paul Richter (Support)."
   }
  },
  "12.2-A6": {
   "tls": [
    "Abnahme: Herr Okafor will Testfälle sehen. Zu jeder Anforderung schreiben Sie einen SQL-Befehl und zeigen, dass er klappt.",
    "Abnahme: Bevor die Schulungsdatenbank in Betrieb geht, verlangt Herr Okafor Testfälle. Für jede Anforderung von Frau Demir formulieren Sie eine SQL-Anweisung, führen sie aus und erklären, warum das Ergebnis die Anforderung belegt."
   ],
   "frage": [
    "Wie zeige ich, dass die Datenbank funktioniert?",
    "Wie weist man mit Testfällen nach, dass eine Datenbank alle Anforderungen erfüllt?"
   ],
   "ideen": [
    "jede Anforderung einmal ausprobieren",
    "vorher sagen, was herauskommen soll"
   ],
   "weg": [
    "Wir schreiben zu jeder Anforderung einen Testfall.",
    "Wir formulieren zu jeder Anforderung einen Testfall, führen ihn aus und vergleichen mit dem erwarteten Ergebnis."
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
   },
   "material": [],
   "erkunden": [
    "Welche Anforderungen aus Frau Demirs Mail kennen Sie?",
    "Ordnen Sie jeder Anforderung aus Frau Demirs Mail einen SQL-Befehl zu."
   ]
  },
  "12.2-E11": {
   "tls": [
    "Herr Kaya braucht für den Bericht Zahlen: „Wie viele Tickets hatten wir? Wie lange hat das gedauert?“ Heute machen Sie aus vielen Zeilen eine Zahl.",
    "Die Geschäftsführung will keine langen Listen, sondern Kennzahlen: „Wie viele Tickets gab es im November? Wie viele Minuten hat das Team gebraucht? Was war das kürzeste und das längste Ticket?“ Heute ermitteln Sie solche Kennzahlen mit Aggregatfunktionen."
   ],
   "frage": [
    "Wie macht die Datenbank aus vielen Zeilen eine Zahl?",
    "Wie ermittelt man Kennzahlen wie Anzahl, Summe, Durchschnitt, Minimum und Maximum mit SQL?"
   ],
   "ideen": [
    "zählen",
    "zusammenrechnen",
    "den kleinsten und größten Wert suchen"
   ],
   "weg": [
    "Wir nutzen COUNT, SUM, AVG, MIN und MAX.",
    "Wir nutzen die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX, benennen Ergebnisse mit AS und wählen Zeilen vorher mit WHERE aus."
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
   "material": [],
   "erkunden": [
    "Schauen Sie ins Datenblatt: Wie viele Tickets gibt es? Wie lange hat das längste gedauert?",
    "Ermitteln Sie zwei Kennzahlen von Hand aus dem Datenblatt. Wie lange brauchen Sie dafür?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Die Geschäftsführung will wissen: „Wie viele Minuten hat der Kundenservice im November gearbeitet?“ Herr Kaya druckt alle 16 Tickets aus. Was ist das Problem?",
      "Die Geschäftsführung fragt: „Wie viele Minuten hat der Kundenservice im November aufgewendet?“ Herr Kaya druckt dafür alle 16 Tickets aus. Wo liegt das Problem?"
     ],
     "opts": [
      "Es gibt kein Problem.",
      [
       "Die Liste beantwortet die Frage nicht. Man muss noch alles von Hand addieren.",
       "Die Liste beantwortet die Frage nicht – die Minuten müssen noch von Hand addiert werden."
      ],
      "Die Tabelle ist falsch.",
      "Die Geschäftsführung kann keine Listen lesen."
     ],
     "ok": 1,
     "fb": [
      "Gefragt ist eine Zahl. Eine Liste muss man erst zusammenrechnen.",
      "Gefragt ist eine einzige Kennzahl. Die Liste muss erst verdichtet werden – von Hand ist das mühsam und fehleranfällig."
     ]
    },
    "start": [
     "Die Datenbank müsste …",
     "Statt einer Liste brauche ich …"
    ],
    "anstoss": [
     [
      "Was machen Sie mit den Zahlen in der Spalte dauer_min, um die Gesamtzeit zu bekommen?",
      "Welche Rechenoperation führt von der Spalte dauer_min zur Gesamtzeit?"
     ],
     [
      "Welche anderen Fragen könnte die Geschäftsführung noch stellen, die eine einzige Zahl als Antwort haben?",
      "Welche weiteren Kennzahlen lassen sich aus der Tabelle ticket als einzelne Zahl gewinnen?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Tickets mit ORDER BY sortieren.",
      "k": [
       "Dann ist die Liste ordentlicher, aber immer noch eine Liste.",
       "Sortieren ändert die Reihenfolge, verdichtet aber nichts."
      ]
     },
     {
      "x": [
       "Die Datenbank soll die Minuten selbst zusammenzählen.",
       "Die Datenbank soll die Werte der Spalte selbst zu einer Zahl zusammenfassen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **Aggregatfunktionen** wie **SUM** und **COUNT**.",
       "Das ist die Idee der Lerneinheit: **Aggregatfunktionen** wie **COUNT**, **SUM**, **AVG**, **MIN** und **MAX**."
      ]
     },
     {
      "x": "Mit WHERE nur ein Ticket auswählen.",
      "k": [
       "Dann fehlen die anderen 15 Tickets.",
       "Dann fließt nur ein Ticket in die Antwort ein."
      ]
     },
     {
      "x": "Die Minuten in Excel abtippen.",
      "k": [
       "Das geht, dauert aber und Tippfehler sind möglich.",
       "Das ist möglich, aber doppelte Arbeit und fehleranfällig – die Daten sind ja schon in der Datenbank."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Eine **Aggregatfunktion** macht aus vielen Zeilen eine Zahl: **COUNT** zählt, **SUM** addiert, **AVG** bildet den Durchschnitt, **MIN** und **MAX** finden den kleinsten und größten Wert.",
     "**Aggregatfunktionen** verdichten viele Zeilen zu einem Wert: **COUNT** zählt Zeilen, **SUM** addiert, **AVG** bildet den Durchschnitt, **MIN** und **MAX** liefern Extremwerte. Mit **WHERE** legt man vorher fest, welche Zeilen einfließen."
    ]
   },
   "cdt": {
    "code": "SELECT COUNT(*), COUNT(mitarbeiternr)\nFROM ticket;",
    "q": "Warum liefert die Abfrage 16 und 14?",
    "a": "COUNT(*) zählt alle 16 Zeilen. COUNT(mitarbeiternr) überspringt die zwei Tickets ohne Bearbeiter (NULL)."
   }
  },
  "12.2-E12": {
   "tls": [
    "Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets? Welche Kunden melden sich oft?“ Eine Zahl reicht nicht. Heute rechnen Sie für jede Gruppe.",
    "Eine Gesamtzahl reicht der Geschäftsführung nicht: „In welcher Kategorie entstehen die meisten Tickets? Welche Kunden melden sich besonders häufig? Wie ist das Team ausgelastet?“ Heute schlüsseln Sie die Kennzahlen mit GROUP BY auf und filtern Gruppen mit HAVING."
   ],
   "frage": [
    "Wie bekommt man eine Zahl für jede Gruppe?",
    "Wie ermittelt man Kennzahlen je Gruppe und wählt nur bestimmte Gruppen aus?"
   ],
   "ideen": [
    "Stapel bilden",
    "für jeden Stapel zählen",
    "nur große Stapel behalten"
   ],
   "weg": [
    "Wir nutzen GROUP BY und HAVING.",
    "Wir gruppieren mit GROUP BY, berechnen Aggregatfunktionen je Gruppe, sortieren Gruppen und filtern sie mit HAVING."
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
   "material": [],
   "erkunden": [
    "Sortieren Sie die Tickets im Datenblatt gedanklich nach Kategorie. Wie viele sind es je Kategorie?",
    "Zählen Sie die Tickets je Kategorie von Hand aus. Wie gehen Sie vor?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets?“ Ein Kollege schreibt SELECT COUNT(*) FROM ticket; und bekommt 16. Reicht das?",
      "Auf die Frage „In welcher Kategorie entstehen die meisten Tickets?“ liefert ein Kollege SELECT COUNT(*) FROM ticket; mit dem Ergebnis 16. Ist die Frage damit beantwortet?"
     ],
     "opts": [
      "Ja, 16 ist die Antwort.",
      [
       "Nein. Man braucht eine Zahl für jede Kategorie.",
       "Nein – gebraucht wird je Kategorie eine eigene Zahl."
      ],
      "Nein, man muss SUM nehmen.",
      "Ja, wenn man WHERE ergänzt."
     ],
     "ok": 1,
     "fb": [
      "16 ist die Zahl für alle zusammen. Gefragt ist ein Vergleich der Kategorien.",
      "16 ist die Gesamtzahl. Für einen Vergleich braucht man für jede Kategorie eine eigene Anzahl."
     ]
    },
    "start": [
     "Ich würde die Tickets erst …",
     "Für jede Kategorie …"
    ],
    "anstoss": [
     [
      "Wie oft müssten Sie die Abfrage mit WHERE kategorie = … schreiben? Geht das kürzer?",
      "Wie viele Abfragen mit WHERE kategorie = … wären nötig – und was passiert, wenn eine neue Kategorie dazukommt?"
     ],
     [
      "Stellen Sie sich vor, Sie sortieren ausgedruckte Tickets auf Stapel. Was machen Sie danach mit jedem Stapel?",
      "Wie würden Sie vorgehen, wenn Sie die ausgedruckten Tickets nach Kategorie auf Stapel legen?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jede Kategorie eine eigene Abfrage mit WHERE.",
      "k": [
       "Das geht, ist aber viel Arbeit. Bei einer neuen Kategorie fehlt sie.",
       "Das funktioniert, ist aber umständlich – und neue Kategorien würden übersehen."
      ]
     },
     {
      "x": [
       "Die Tickets nach Kategorie auf Stapel legen und jeden Stapel zählen.",
       "Die Tickets nach Kategorie zu Gruppen zusammenfassen und je Gruppe zählen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **GROUP BY** bildet die Stapel.",
       "Das ist die Idee der Lerneinheit: **GROUP BY** bildet die Gruppen, **HAVING** filtert sie."
      ]
     },
     {
      "x": "Nach Kategorie sortieren und dann zählen.",
      "k": [
       "Sortieren hilft beim Zählen von Hand, aber die Datenbank zählt so nicht je Gruppe.",
       "Sortieren ordnet nur – die Anzahl je Kategorie entsteht dadurch nicht."
      ]
     },
     {
      "x": "SUM statt COUNT nehmen.",
      "k": [
       "SUM addiert Minuten. Gefragt ist eine Anzahl je Kategorie.",
       "SUM liefert eine Summe, aber weiterhin nur eine Zahl für alle Tickets."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "**GROUP BY** bildet Gruppen mit gleichem Wert. Die Aggregatfunktion rechnet dann für jede Gruppe. **HAVING** wählt Gruppen aus – **WHERE** wählt Zeilen aus.",
     "**GROUP BY** fasst Zeilen mit gleichem Wert zu Gruppen zusammen; Aggregatfunktionen werden je Gruppe berechnet. **WHERE** filtert Zeilen vor dem Gruppieren, **HAVING** filtert Gruppen danach."
    ]
   },
   "cdt": {
    "code": "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;",
    "q": "Was passiert, wenn GROUP BY fehlt?",
    "a": "Dann gibt es nur eine Gruppe: Die Abfrage liefert eine einzige Zeile mit 16 – die Aufschlüsselung je Kategorie fehlt."
   }
  },
  "12.2-E13": {
   "tls": [
    "Herr Kaya liest den Entwurf: „Kunde 503, Mitarbeiter 11 – wer ist das?“ Im Bericht sollen Namen stehen. Heute verbinden Sie Tabellen.",
    "Herr Kaya liest den ersten Entwurf und runzelt die Stirn: „Kunde 503, Mitarbeiter 11 – damit kann die Geschäftsführung nichts anfangen.“ Die Namen stehen in anderen Tabellen. Heute verbinden Sie die Tabellen mit INNER JOIN, damit der Bericht Namen statt Nummern zeigt."
   ],
   "frage": [
    "Wie bekommt man Namen aus einer anderen Tabelle dazu?",
    "Wie verbindet man Tabellen über Schlüssel, damit Abfragen Daten aus mehreren Tabellen zeigen?"
   ],
   "ideen": [
    "Nummer nachschlagen",
    "zwei Tabellen nebeneinanderlegen",
    "passende Zeilen zusammensetzen"
   ],
   "weg": [
    "Wir nutzen INNER JOIN … ON.",
    "Wir verbinden Tabellen mit INNER JOIN … ON über Fremd- und Primärschlüssel, nutzen Kurznamen und werten verbundene Daten mit WHERE und GROUP BY aus."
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
   "material": [],
   "erkunden": [
    "Suchen Sie zu Ticket 1011 im Datenblatt die Firma. Welche Spalte hilft Ihnen?",
    "Ermitteln Sie zu Ticket 1011 Firma und Bearbeiter. Über welche Spalten finden Sie sie?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Im Bericht steht: „Ticket 1011, Kunde 503, offen“. Die Geschäftsführung fragt: „Wer ist 503?“ Was fehlt?",
      "Im Berichtsentwurf steht: „Ticket 1011 – Kunde 503 – offen“. Die Geschäftsführung fragt: „Wer ist Kunde 503?“ Was fehlt dem Bericht?"
     ],
     "opts": [
      "Nichts, die Nummer reicht.",
      [
       "Der Firmenname. Er steht in einer anderen Tabelle.",
       "Der Firmenname – er steht in der Tabelle kunde, nicht in ticket."
      ],
      "Das Datum.",
      "Eine Sortierung."
     ],
     "ok": 1,
     "fb": [
      "Die Nummer verweist auf die Tabelle kunde. Dort steht der Name.",
      "kundennr ist ein Fremdschlüssel; der Name steht im verknüpften Datensatz der Tabelle kunde."
     ]
    },
    "start": [
     "Ich würde die Nummer …",
     "Die zwei Tabellen …"
    ],
    "anstoss": [
     [
      "Wie finden Sie von Hand den Namen zu Kunde 503?",
      "Welche Spalte verbindet ticket und kunde?"
     ],
     [
      "Was müsste die Datenbank für jedes Ticket tun, damit der Name daneben steht?",
      "Wie könnte die Datenbank zu jeder Ticketzeile automatisch die passende Kundenzeile finden?"
     ]
    ],
    "ideen": [
     {
      "x": "Den Firmennamen zusätzlich in die Tabelle ticket schreiben.",
      "k": [
       "Dann steht der Name oft doppelt – das ist Redundanz.",
       "Das erzeugt Redundanz: Ändert sich der Name, muss er in vielen Tickets geändert werden."
      ]
     },
     {
      "x": [
       "Die Datenbank soll ticket und kunde über die Kundennummer zusammensetzen.",
       "Die Tabellen ticket und kunde über kundennr verbinden und passende Zeilen zusammensetzen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **INNER JOIN … ON**.",
       "Das ist die Idee der Lerneinheit: **INNER JOIN … ON** über Fremd- und Primärschlüssel."
      ]
     },
     {
      "x": "Zwei Abfragen nacheinander und die Ergebnisse vergleichen.",
      "k": [
       "Das geht von Hand, aber die Datenbank kann es in einer Abfrage.",
       "Das ist umständlich – die Verbindung lässt sich in einer einzigen Abfrage herstellen."
      ]
     },
     {
      "x": "Eine Liste aller Kunden an den Bericht heften.",
      "k": [
       "Dann muss die Geschäftsführung selbst nachschlagen.",
       "Dann bleibt das Nachschlagen bei der Leserin – der Bericht wird unpraktisch."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "**INNER JOIN** verbindet zwei Tabellen. Nach **ON** steht, welche Spalten zusammenpassen: Fremdschlüssel = Primärschlüssel.",
     "**INNER JOIN … ON** verbindet Tabellen über die Gleichheit von **Fremdschlüssel** und **Primärschlüssel**. Das Ergebnis enthält nur Zeilen, die in beiden Tabellen einen Partner haben."
    ]
   },
   "cdt": {
    "code": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr;",
    "q": "Wofür stehen t und k?",
    "a": "t und k sind Kurznamen (Aliase) für ticket und kunde. Sie sparen Schreibarbeit und machen gleichnamige Spalten eindeutig."
   }
  },
  "12.2-E14": {
   "tls": [
    "Herr Kaya fragt: „Welche Kunden haben sich nie gemeldet? Wer im Team hat noch nichts zu tun?“ Der INNER JOIN zeigt das nicht. Heute lernen Sie den LEFT JOIN.",
    "Die Geschäftsführung will auch wissen, wer in der Statistik fehlt: „Welche Kunden haben sich im November gar nicht gemeldet? Wer im Team hat noch kein Ticket? Welche Tickets sind niemandem zugeordnet?“ Der INNER JOIN verschweigt genau diese Fälle. Heute nutzen Sie LEFT JOIN und IS NULL."
   ],
   "frage": [
    "Wie zeigt man auch Zeilen ohne Partner?",
    "Wie verbindet man Tabellen so, dass auch Datensätze ohne Partner erhalten bleiben und gefunden werden können?"
   ],
   "ideen": [
    "alle Kunden behalten",
    "leere Stellen markieren",
    "nach leeren Stellen suchen"
   ],
   "weg": [
    "Wir nutzen LEFT JOIN und IS NULL.",
    "Wir nutzen LEFT JOIN, prüfen fehlende Partner mit IS NULL und zählen mit COUNT(spalte) auch Gruppen mit 0."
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
   "material": [],
   "erkunden": [
    "Welche Kundennummer aus kunde kommt in ticket nie vor?",
    "Vergleichen Sie kunde und ticket im Datenblatt: Welche Kunden und welche Mitarbeiter haben keinen Partner?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Die Liste „Tickets je Firma“ hat 6 Zeilen. Es gibt aber 7 Kunden. Herr Kaya fragt: „Wo ist Optik Brenner?“ Was ist passiert?",
      "Die Liste „Tickets je Firma“ hat sechs Zeilen, die Kundentabelle aber sieben Einträge. Herr Kaya fragt: „Wo ist Optik Brenner?“ Was ist passiert?"
     ],
     "opts": [
      "Optik Brenner wurde gelöscht.",
      [
       "Optik Brenner hat kein Ticket. Der INNER JOIN zeigt die Firma deshalb nicht.",
       "Optik Brenner hat kein Ticket – ohne Partner lässt der INNER JOIN die Firma weg."
      ],
      "Die Abfrage hat einen Tippfehler.",
      "Die Firma ist zu neu."
     ],
     "ok": 1,
     "fb": [
      "Die Firma ist da, aber sie hat keinen Partner in ticket.",
      "Die Firma existiert, findet aber keinen passenden Datensatz in ticket und fällt deshalb heraus."
     ]
    },
    "start": [
     "Der INNER JOIN …",
     "Damit Optik Brenner erscheint, …"
    ],
    "anstoss": [
     [
      "Welche Tabelle soll vollständig im Ergebnis bleiben?",
      "Welche Tabelle muss vollständig im Ergebnis erhalten bleiben?"
     ],
     [
      "Was könnte die Datenbank bei Optik Brenner in die Spalte ticketnr schreiben?",
      "Wie könnte man im Ergebnis kennzeichnen, dass zu einer Firma kein Ticket existiert?"
     ]
    ],
    "ideen": [
     {
      "x": "Für Optik Brenner ein Test-Ticket anlegen.",
      "k": [
       "Dann stimmt der Bericht nicht mehr.",
       "Das verfälscht die Daten und damit den Bericht."
      ]
     },
     {
      "x": [
       "Alle Kunden behalten und bei fehlendem Ticket eine Lücke lassen.",
       "Alle Kunden behalten und fehlende Tickets mit einem leeren Wert kennzeichnen."
      ],
      "k": [
       "Das ist die Idee der Lerneinheit: **LEFT JOIN** – die Lücke heißt **NULL**.",
       "Das ist die Idee der Lerneinheit: **LEFT JOIN** füllt fehlende Partner mit **NULL** auf, **IS NULL** findet sie."
      ]
     },
     {
      "x": "Optik Brenner von Hand in den Bericht schreiben.",
      "k": [
       "Nächsten Monat fehlt dann vielleicht eine andere Firma.",
       "Das muss man jeden Monat wiederholen – und übersieht leicht andere Fälle."
      ]
     },
     {
      "x": "Die Tabellen im INNER JOIN tauschen.",
      "k": [
       "Beim INNER JOIN ist die Reihenfolge egal – Optik Brenner fehlt weiter.",
       "Beim INNER JOIN ändert das Tauschen nichts am Ergebnis."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "**LEFT JOIN** behält alle Zeilen der linken Tabelle. Fehlt der Partner, steht **NULL**. Mit **IS NULL** findet man genau diese Zeilen.",
     "**LEFT JOIN** liefert alle Zeilen der linken Tabelle und füllt fehlende Partner mit **NULL** auf. **IS NULL** findet Datensätze ohne Partner; **COUNT(spalte)** zählt dabei korrekt 0."
    ]
   },
   "cdt": {
    "code": "SELECT k.firma, COUNT(t.ticketnr)\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma;",
    "q": "Was steht bei Optik Brenner – und warum?",
    "a": "0. Optik Brenner hat kein Ticket; der LEFT JOIN füllt ticketnr mit NULL auf, und COUNT(t.ticketnr) zählt NULL nicht."
   }
  },
  "12.2-A7": {
   "tls": [
    "Abnahme: Herr Kaya prüft den Bericht. Er hat die Zahlen von Hand nachgerechnet. Zu jeder Zahl zeigen Sie eine Abfrage.",
    "Abnahme: Bevor der Service-Monatsbericht an die Geschäftsführung geht, prüft Herr Kaya jede Zahl. Er hat die Werte für November von Hand nachgerechnet. Sie weisen mit Testfällen nach, dass Ihre Abfragen genau diese Werte liefern, und beantworten seine Rückfragen."
   ],
   "frage": [
    "Wie zeige ich, dass die Zahlen im Bericht stimmen?",
    "Wie weist man mit Testfällen nach, dass alle Kennzahlen und Listen eines Berichts korrekt und vollständig sind?"
   ],
   "ideen": [
    "jede Zahl mit einer Abfrage belegen",
    "vorher sagen, was herauskommen soll"
   ],
   "weg": [
    "Wir schreiben zu jeder Anforderung eine Abfrage und vergleichen mit Herrn Kayas Zahlen.",
    "Wir formulieren zu jeder Anforderung einen Testfall, führen ihn aus und vergleichen mit dem erwarteten Ergebnis."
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
   },
   "material": [],
   "erkunden": [
    "Welche Punkte aus Herrn Kayas Mail kennen Sie schon?",
    "Ordnen Sie jeder Anforderung aus Herrn Kayas Mail eine Abfrageart zu (Aggregat, GROUP BY, INNER JOIN, LEFT JOIN)."
   ]
  }
 }
};
