/* Didaktische Ebene: Haupt-Lernsituationen der Reihen, Teil-Lernsituationen, Code des Tages, Fehler der Stunde.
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
    "Sie machen eine Ausbildung bei der wheresoft GmbH in Köln. Ihr Beruf heißt Kauffrau oder Kaufmann für Digitalisierungsmanagement. Die wheresoft GmbH hat 18 Mitarbeiterinnen und Mitarbeiter. Sie macht Programme für Kassen und Lager. Ihre Kunden sind kleine Firmen, zum Beispiel Bäckereien und Fahrradläden. wheresoft verkauft auch Geräte, Schulungen und Wartung.\n\nHerr Brandt arbeitet in der Buchhaltung. Er schreibt alle Rechnungen. Er tippt jede Rechnung in ein Textprogramm. Den Betrag mit Steuer rechnet er mit dem Taschenrechner aus. Diesen Betrag nennt man **Brutto**. Im letzten Monat gab es Fehler: Drei Bruttobeträge waren falsch. Bei Rechnung 1007 hat der Kunde deshalb 10 Euro zu wenig bezahlt. Herr Brandt musste ihn um mehr Geld bitten. Das war ihm sehr unangenehm.\n\nDie Chefin, Frau Lindner, hat entschieden: wheresoft baut ein eigenes Rechnungsprogramm in Java. Der erste Baustein ist eine Klasse für Rechnungen. Ihre Ausbilderin Frau Petersen gibt Ihnen diesen Auftrag. Sie arbeiten mit dem Programm BlueJ. Am Ende prüft Herr Brandt Ihre Arbeit. Das nennt man **Abnahme**.",
    "Sie sind seit zwei Wochen Auszubildende bzw. Auszubildender zur Kauffrau oder zum Kaufmann für Digitalisierungsmanagement bei der wheresoft GmbH in Köln. Das Unternehmen hat 18 Beschäftigte und entwickelt Kassen- und Lagersoftware für kleine Betriebe in NRW, etwa Bäckereien, Fahrradläden und Getränkemärkte. Dazu verkauft es Geräte, Schulungen und Wartungsverträge.\n\nAlle Rechnungen schreibt bisher Herr Brandt aus der Buchhaltung. Er tippt sie in eine Textverarbeitung und rechnet den **Bruttobetrag**, also den Betrag mit 19 % Umsatzsteuer, mit dem Taschenrechner aus. Im letzten Monat ging das mehrfach schief: Drei Bruttobeträge waren falsch. Bei Rechnung 1007 hat der Kunde deshalb 10 Euro zu wenig überwiesen, und Herr Brandt musste nachfordern – für ihn eine unangenehme Situation.\n\nDie Geschäftsführerin, Frau Lindner, hat entschieden, dass wheresoft ein eigenes Rechnungsprogramm in Java bekommt. Ihre Ausbilderin, Frau Petersen aus der Entwicklung, überträgt Ihnen den ersten Baustein: die Klasse Rechnung. Sie arbeiten mit der Entwicklungsumgebung BlueJ. Am Ende der Reihe nimmt Herr Brandt die Klasse ab, das heißt, er prüft, ob alles so funktioniert wie vereinbart.",
    "Sie befinden sich im ersten Ausbildungsjahr zur Kauffrau bzw. zum Kaufmann für Digitalisierungsmanagement bei der wheresoft GmbH, einem Softwarehaus mit 18 Beschäftigten in Köln. Das Unternehmen entwickelt Kassen- und Warenwirtschaftslösungen für kleine Betriebe in NRW und vertreibt ergänzend Hardware, Schulungen und Wartungsverträge.\n\nDie Fakturierung erfolgt bislang manuell: Herr Brandt aus der Buchhaltung erstellt jede Rechnung in einer Textverarbeitung und ermittelt den **Bruttobetrag** (Nettobetrag zuzüglich 19 % Umsatzsteuer) mit dem Taschenrechner. Im Vormonat führte dies zu drei fehlerhaften Bruttobeträgen; bei Rechnung 1007 überwies der Kunde daraufhin 10 Euro zu wenig, sodass eine Nachforderung nötig wurde.\n\nDie Geschäftsführerin, Frau Lindner, hat die Entwicklung eines eigenen Rechnungsprogramms in Java beschlossen. Ihre Ausbilderin, Frau Petersen aus der Entwicklung, beauftragt Sie mit dem ersten Baustein: der Modellierung und Implementierung der Klasse Rechnung in BlueJ. Zum Abschluss der Reihe nimmt Herr Brandt die Klasse als Auftraggeber ab."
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
     "t": "Es gibt ein Klassendiagramm und die Klasse Rechnung in BlueJ."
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
  "12.1-E01": {
   "tls": [
    "Montagmorgen in der Entwicklung. Frau Petersen legt Ihnen drei Rechnungen hin: an die Bäckerei Sonnenschein, an Zweirad Kettenblatt und an das Blumenhaus Tulpe. „Wir brauchen ein Programm für alle unsere Rechnungen“, sagt sie. „Heute sind es drei. Nächstes Jahr sind es Hunderte. Und jede sieht etwas anders aus.“ Bevor jemand Code schreibt, soll das Team klären: Wie beschreibt man eine Rechnung im Programm? Die Beschreibung soll das ganze Team lesen können.",
    "Montagmorgen in der Entwicklung: Frau Petersen legt Ihnen drei Rechnungen aus dem letzten Monat auf den Tisch – an die Bäckerei Sonnenschein, an Zweirad Kettenblatt und an das Blumenhaus Tulpe. „Wir brauchen ein Programm, das alle unsere Rechnungen verwalten kann“, sagt sie. „Heute sind es drei, nächstes Jahr Hunderte – und jede sieht ein bisschen anders aus.“ Bevor eine Zeile Code entsteht, soll das Team klären, wie man eine Rechnung im Programm beschreibt, und zwar so, dass alle im Team diese Beschreibung lesen können."
   ],
   "frage": [
    "Das Programm soll viele Rechnungen kennen. Wie beschreiben wir eine Rechnung so, dass die Beschreibung für alle Rechnungen passt?",
    "Das Programm soll alle Rechnungen verwalten – heute drei, bald Hunderte. Wie beschreiben wir eine Rechnung so, dass die Beschreibung für alle passt?"
   ],
   "ideen": [
    "eine Vorlage oder ein Formular zeichnen",
    "eine Liste der Angaben, die jede Rechnung hat",
    "aufschreiben, was eine Rechnung können soll (drucken, bezahlen)"
   ],
   "weg": [
    "Wir zeichnen einen Bauplan (UML) und legen die Klasse in BlueJ an.",
    "Wir halten den Bauplan im UML-Klassendiagramm fest und legen die Klasse Rechnung in BlueJ an."
   ],
   "fehler": {
    "x": "So hat ein Teammitglied das Klassendiagramm gezeichnet:",
    "code": "",
    "uml": {
     "name": "Rechnung",
     "attrs": [
      "- 1001",
      "- Bäckerei Sonnenschein",
      "- Brutto Betrag"
     ],
     "meths": []
    },
    "q": "Was ist an den Attributen falsch? Nennen Sie zwei Fehler.",
    "a": "Im Diagramm stehen Werte einer einzelnen Rechnung (1001, Bäckerei Sonnenschein) statt der Attributnamen nummer und kunde. „Brutto Betrag“ enthält ein Leerzeichen und wird außerdem berechnet – es gehört nicht in den Bauplan. Richtig: nummer, kunde, netto, bezahlt."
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
     "kunde": "Bäckerei Sonnenschein, Köln",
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
     "kunde": "Zweirad Kettenblatt, Dortmund",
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
     "kunde": "Blumenhaus Tulpe, Bonn",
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
   "ideen": [
    "für jede Angabe einen Platz mit Namen",
    "Zahlen anders speichern als Text",
    "„bezahlt“ als Ja oder Nein"
   ],
   "weg": [
    "Jede Angabe wird ein Attribut mit Datentyp.",
    "Jede Angabe wird ein Attribut mit passendem Datentyp: int, double, String oder boolean."
   ],
   "fehler": {
    "x": "Diese Attribute hat jemand in die Klasse Rechnung geschrieben:",
    "code": "private int nummer = 1001;\nprivate string kunde = \"Bäckerei Sonnenschein\";\nprivate int netto = 238,50;\nprivate boolean bezahlt = \"nein\";",
    "q": "Drei Zeilen meldet BlueJ als Fehler. Welche, und warum?",
    "a": "`string` muss großgeschrieben werden (`String`). `238,50` ist keine Zahl im Code: Kommazahlen schreibt man mit Punkt, und der Nettobetrag braucht `double`. `bezahlt` ist ein boolean und kennt nur `true` oder `false`, keinen Text."
   },
   "kern": [
    "Jede Angabe ist ein Attribut: private, Datentyp, Name.",
    "Jede Angabe wird ein Attribut aus Sichtbarkeit, Datentyp und Name: `private int nummer`, `private String kunde`, `private double netto`, `private boolean bezahlt`.",
    "Attribute werden mit Sichtbarkeit, Datentyp und Bezeichner deklariert; der Datentyp legt Wertebereich und zulässige Operationen fest."
   ],
   "praes": "A5",
   "material": [
    {
     "typ": "notiz",
     "von": "Herrn Brandt",
     "text": [
      "**Was eine Rechnung speichern muss:**\n– Rechnungsnummer: immer eine ganze Zahl, z. B. 1001\n– Kunde: der Name der Firma, z. B. Bäckerei Sonnenschein\n– Nettobetrag: mit Cent, z. B. 238,50 €\n– bezahlt: ja oder nein\n\nBitte nichts vergessen! – Brandt"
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
   "ideen": [
    "ein Startpunkt für das Programm",
    "ein Befehl, der Text auf den Bildschirm schreibt",
    "brutto = netto mal 1,19"
   ],
   "weg": [
    "Wir schreiben eine main-Methode mit println.",
    "Wir schreiben eine main-Methode und geben mit `System.out.println` aus."
   ],
   "fehler": {
    "x": "Das Programm soll „Brutto: 178.5“ ausgeben:",
    "code": "double netto = 150.0;\nSystem.out.println(\"Brutto: \" + netto + netto * 0.19);",
    "q": "Was wird tatsächlich ausgegeben? Warum?",
    "a": "Ausgabe: `Brutto: 150.028.5`. Java liest von links nach rechts: Zuerst wird `\"Brutto: \"` mit `150.0` zu einem Text verbunden, dann wird `28.5` angehängt. Mit Klammern rechnet Java zuerst: `\"Brutto: \" + (netto + netto * 0.19)` oder `\"Brutto: \" + netto * 1.19`."
   },
   "kern": [
    "Das Programm startet in `main`. `println` zeigt Text und Werte an.",
    "Ein Programm startet in der main-Methode. `println` gibt aus: Text in Anführungszeichen, Variablen ohne. Den Bruttobetrag rechnet das Programm selbst: `netto * 1.19`.",
    "Die main-Methode ist der Einstiegspunkt; Ausgaben erfolgen über System.out.println, Berechnungen über Variablen und Ausdrücke, deren Auswertungsreihenfolge Klammern steuern."
   ],
   "praes": "A6",
   "material": [
    {
     "typ": "terminal",
     "titel": "Skizze von Herrn Brandt: So soll die Anzeige aussehen",
     "x": "Rechnung 1001 an Bäckerei Sonnenschein\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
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
      "x": "Die Klasse in BlueJ anklicken, dann sieht man die Rechnung.",
      "k": [
       "Im Objektinspektor sieht man nur die Werte. Keine schöne Anzeige und kein Brutto.",
       "Im Objektinspektor sieht man nur die Werte – keine Anzeige für Herrn Brandt und kein Brutto."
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
    "q": "Erklären Sie jede Zeile: Sichtbarkeit, Datentyp, Name. Welche Werte stehen im Objektinspektor, wenn nichts zugewiesen ist?",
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
   "ideen": [
    "das Programm fragt nach und wartet",
    "die Tastatur auslesen",
    "die Eingabe in einer Variablen speichern"
   ],
   "weg": [
    "Wir lesen mit dem Scanner ein. Die Zeilen dafür kopieren Sie aus der Vorlage.",
    "Wir lesen die Eingabe mit dem Scanner ein. Die vier Zeilen dafür übernehmen Sie aus der Vorlage, Sie müssen sie nicht auswendig können."
   ],
   "fehler": {
    "x": "BlueJ meldet bei diesem Programm „cannot find symbol – class Scanner“:",
    "code": "public class Rechnung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        double netto = sc.nextDouble();\n    }\n}",
    "q": "Was fehlt?",
    "a": "Ganz oben fehlt `import java.util.Scanner;`. Ohne diese Zeile kennt Java die Klasse Scanner nicht."
   },
   "kern": [
    "Der Scanner liest Eingaben: nextInt für ganze Zahlen, nextDouble für Kommazahlen, nextLine für Text.",
    "Eingaben laufen nach dem EVA-Prinzip. Der Scanner braucht import, ein Scanner-Objekt und die passende Methode: nextInt, nextDouble oder nextLine.",
    "Benutzereingaben werden zur Laufzeit über ein Scanner-Objekt auf System.in eingelesen; die Methode richtet sich nach dem Datentyp (nextInt, nextDouble, nextLine)."
   ],
   "praes": "A5",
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
   "ideen": [
    "für jede Rechnung ein eigenes Exemplar anlegen",
    "die Daten gleich beim Anlegen mitgeben",
    "eine Methode, die eine neue Rechnung baut"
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
   "praes": "A6",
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
       "Bäckerei Sonnenschein",
       "1.030,00 €",
       "ja"
      ],
      [
       "1002",
       "Zweirad Kettenblatt",
       "637,50 €",
       "ja"
      ],
      [
       "1003",
       "Blumenhaus Tulpe",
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
      "Ein Kollege hat in BlueJ eine Rechnung angelegt. Im Objektinspektor steht: nummer = 0, kunde = null, netto = 0.0. Was ist passiert?",
      "Ein Kollege hat in BlueJ eine Rechnung angelegt. Der Objektinspektor zeigt: nummer = 0, kunde = null, netto = 0.0. Was ist passiert?"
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
       "Das ist die Idee der Stunde: der **Konstruktor**. `new Rechnung(1003, \"Blumenhaus Tulpe\", 708.0)` macht ein **Objekt** mit seinen Werten.",
       "Das ist die Idee der Stunde: der **Konstruktor**. Mit `new Rechnung(1003, \"Blumenhaus Tulpe\", 708.0)` entsteht ein **Objekt** – gleich mit seinen Werten."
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
      "Hallo,\n\nheute komme ich zur Abnahme. Ich teste diese Punkte:\n\n1. Ich lege eine Rechnung an. Im Objektinspektor schaue ich nach: Stimmen alle Werte? Ist die Rechnung noch nicht bezahlt?\n2. Ich tippe 100 Euro netto ein. Brutto müssen 119 Euro herauskommen.\n3. Ich lege zwei Rechnungen an. Jede muss ihre eigenen Werte behalten.\n\nBitte schreiben Sie auch eine kurze Anleitung für die Buchhaltung.\n\nGruß\nThomas Brandt",
      "Hallo,\n\nwie vereinbart komme ich heute zur Abnahme. Ich teste Folgendes:\n\n1. Ich lege eine Rechnung an und schaue im Objektinspektor nach, ob alle Werte stimmen und die Rechnung noch nicht bezahlt ist.\n2. Ich gebe 100 Euro netto ein. Als Brutto müssen 119 Euro herauskommen.\n3. Ich lege zwei Rechnungen an. Jede muss ihre eigenen Werte behalten.\n\nBitte bereiten Sie außerdem eine kurze Anleitung vor, damit wir in der Buchhaltung wissen, wie wir das Programm benutzen.\n\nGruß\nThomas Brandt"
     ]
    }
   ],
   "erkunden": [
    "Welche Wünsche aus dem Auftrag vom Anfang der Reihe will Herr Brandt prüfen? Was können Sie schon sicher?",
    "Welche Anforderungen aus dem Auftrag vom Anfang der Reihe prüft Herr Brandt? Bei welchem Punkt sind Sie sich noch unsicher?",
    "Welche Anforderungen deckt sein Testplan ab, und wo sehen Sie noch Risiken?"
   ],
   "cdt": {
    "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 1030.0);",
    "q": "Was passiert bei dieser Zeile?",
    "a": "Mit `new` entsteht ein neues Objekt der Klasse Rechnung. Der Konstruktor bekommt Nummer, Kunde und Nettobetrag, speichert sie in den Attributen und setzt bezahlt auf false. `r1` verweist auf das Objekt."
   }
  },
  "12.1-E07": {
   "tls": [
    "Frau Petersen legt Beleg 1019 auf den Tisch. „Jede Zeile hat Herr Brandt von Hand geschrieben“, sagt sie. „Mal mit ‚Stück‘, mal mit ‚x‘. Und einmal mit der Menge −2.“ Im Testprogramm ist es nicht besser: Für jede Position steht dort eine eigene lange Ausgabe. Jede sieht etwas anders aus. Herr Brandt wünscht sich: Jede Position erscheint immer im gleichen Format. Egal, wer das Programm schreibt.",
    "Frau Petersen legt Beleg 1019 auf den Tisch: „Jede Zeile hat Herr Brandt von Hand geschrieben – mal mit ‚Stück‘, mal mit ‚x‘, und einmal mit der Menge −2.“ Im Testprogramm sieht es nicht besser aus: Für jede Position steht dort eine eigene, lange Ausgabezeile, und jede ist etwas anders aufgebaut. Herr Brandt wünscht sich, dass jede Position immer im gleichen Format erscheint – ganz egal, wer das Programm gerade schreibt."
   ],
   "frage": [
    "Herr Brandt will jede Position immer gleich angezeigt bekommen. Wie schaffen wir das, ohne die Anzeige jedes Mal neu zu schreiben?",
    "Herr Brandt will jede Position immer im gleichen Format sehen. Wie sorgen wir dafür, ohne die Anzeige für jede Position neu zu schreiben?"
   ],
   "ideen": [
    "eine Vorlage für die Zeile",
    "ein Befehl, den jede Position kennt",
    "die Zeile einmal programmieren, oft benutzen"
   ],
   "weg": [
    "Wir schreiben die Methode anzeigen() und rufen sie am Objekt auf.",
    "Wir schreiben die Methode anzeigen() in der Klasse Position und rufen sie im Testprogramm an jedem Objekt auf: p1.anzeigen();"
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
   "erkunden": [
    "Schauen Sie auf Beleg 1019. Was steht in jeder Zeile? Was ist bei jeder Zeile gleich?",
    "Welche Angaben hat jede Position auf Beleg 1019? Was ist in jeder Zeile gleich aufgebaut?",
    "Welche Struktur haben die Positionszeilen von Beleg 1019?"
   ],
   "pw": {
    "stolper": {
     "q": [
      "Im Testprogramm stehen zwei Ausgaben: `\"3 Stück Barcode-Scanner, je 129.5\"` und `\"Etikettendrucker 1x à 249.0 EUR\"`. Was fällt auf?",
      "Im Testprogramm stehen die Ausgaben `\"3 Stück Barcode-Scanner, je 129.5\"` und `\"Etikettendrucker 1x à 249.0 EUR\"`. Was fällt auf?"
     ],
     "opts": [
      "Beide Zeilen sind gleich aufgebaut.",
      [
       "Jede Zeile sieht anders aus. Jede wurde einzeln getippt.",
       "Jede Zeile hat ein anderes Format – und jede wurde einzeln getippt."
      ],
      "Die Preise sind falsch.",
      "Java gibt nur die erste Zeile aus."
     ],
     "ok": 1,
     "fb": [
      "Jede Zeile wurde von Hand getippt. Darum sieht jede anders aus. Bei 20 Positionen gibt es 20 Chancen für Fehler – wie die −2 auf Beleg 1019.",
      "Jede Zeile wurde von Hand getippt und ist anders aufgebaut. Bei 20 Positionen gibt es 20 Gelegenheiten für Fehler – wie die −2 auf Beleg 1019."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man müsste … nur einmal …, sodass …"
    ],
    "anstoss": [
     [
      "Wer kennt Menge, Artikel und Preis einer Position am besten?",
      "Wer „weiß“ am besten, welche Menge, welcher Artikel und welcher Preis zu einer Position gehören?"
     ],
     [
      "Wie oft möchten Sie das Format „3 x Barcode-Scanner zu je 129.5 Euro“ aufschreiben: einmal oder für jede Position neu?",
      "Wie oft möchten Sie das Format „3 x Barcode-Scanner zu je 129.5 Euro“ aufschreiben – einmal oder für jede Position neu?"
     ]
    ],
    "ideen": [
     {
      "x": "Jede Ausgabe im Testprogramm weiter von Hand schreiben, nur sorgfältiger.",
      "k": [
       "Bleibt fehleranfällig. Jede Zeile wird einzeln getippt. Das Format kann trotzdem anders sein.",
       "Bleibt fehleranfällig: Jede Zeile wird einzeln getippt, das Format kann trotzdem abweichen."
      ]
     },
     {
      "x": [
       "Das Format einmal festlegen, in der Klasse Position. Dann kann jede Position sich selbst anzeigen.",
       "Das Anzeige-Format einmal festlegen – in der Klasse Position. Dann kann sich jede Position selbst anzeigen."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **Methode** `anzeigen()` in der Klasse. Jedes Objekt ruft sie auf: `p1.anzeigen();`",
       "Das ist die Idee der Stunde: eine **Methode** `anzeigen()` in der Klasse. Jedes Objekt ruft sie auf: `p1.anzeigen();`"
      ]
     },
     {
      "x": "Eine Word-Vorlage für Positionen anlegen.",
      "k": [
       "Hilft beim Drucken. Im Programm fehlt die Anzeige aber weiter.",
       "Hilft beim Drucken, aber nicht im Programm – dort fehlt die Anzeige weiterhin."
      ]
     },
     {
      "x": "Ein Attribut `anzeige` anlegen, in dem der fertige Text steht.",
      "k": [
       "Dann muss man den Text wieder von Hand schreiben. Und ändert sich die Menge, stimmt der Text nicht mehr.",
       "Dann muss man den Text beim Anlegen wieder von Hand schreiben – und ändert sich die Menge, stimmt er nicht mehr."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Das Format einmal in der Klasse festlegen“ heißt in Java **Methode**. Eine Methode ist eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal: `public void anzeigen()`. Dann ruft man sie an jedem Objekt auf: `p1.anzeigen();`",
     "Ihre Idee „das Format einmal in der Klasse festlegen“ heißt in Java **Methode**: eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal (`public void anzeigen()`) und ruft sie an jedem Objekt auf: `p1.anzeigen();`"
    ]
   },
   "cdt": {
    "code": "public Rechnung(int nummer, String kunde, double netto)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = netto;\n    this.bezahlt = false;\n}",
    "q": "Woran erkennen Sie, dass das ein Konstruktor ist? Was macht `this.netto = netto;`?",
    "a": "Er heißt wie die Klasse und hat keinen Rückgabetyp. `this.netto = netto;` speichert den Parameter netto im Attribut netto des neuen Objekts."
   }
  },
  "12.1-E08": {
   "tls": [
    "Die Positionen zeigen sich jetzt alle gleich an. Aber Herr Brandt rechnet die Beträge noch mit dem Taschenrechner aus. Er schreibt: „Kann die Position nicht selbst ausrechnen, was sie netto und brutto kostet? Und wie viel Rabatt es bei 2, 3 oder 5 Prozent gibt?“ Mal braucht er die Zahlen für die Rechnung. Mal will er Positionen vergleichen. Nur anzeigen reicht ihm nicht.",
    "Die Positionen zeigen sich jetzt einheitlich an – doch Herr Brandt rechnet die Beträge weiterhin mit dem Taschenrechner aus. In seiner Nachricht bittet er: „Kann die Position nicht selbst ausrechnen, was sie netto und brutto kostet? Und wie viel Rabatt es bei 2, 3 oder 5 Prozent gibt?“ Mal braucht er die Zahlen für die Rechnungssumme, mal für einen Vergleich – nur anzeigen reicht ihm nicht."
   ],
   "frage": [
    "Herr Brandt will mit den Beträgen weiterrechnen. Und er will den Rabatt mal für 2 %, mal für 5 % wissen. Wie bekommt er die Zahlen aus der Position? Und wie sagt er ihr den Prozentsatz?",
    "Herr Brandt will mit den Beträgen der Position weiterrechnen und den Rabatt mal für 2 %, mal für 5 % wissen. Wie bekommt er die Zahlen aus der Position heraus – und wie sagt er ihr, welcher Prozentsatz gilt?"
   ],
   "ideen": [
    "die Methode rechnet und gibt das Ergebnis zurück",
    "beim Aufruf den Prozentsatz mitgeben",
    "Brutto aus Netto berechnen"
   ],
   "weg": [
    "Wir schreiben Methoden mit return und mit Parametern.",
    "Wir schreiben Methoden mit Rückgabetyp und `return` (Netto, Brutto) und eine Methode mit Parameter (Rabatt)."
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
   "pw": {
    "stolper": {
     "q": [
      "`anzeigen()` schreibt „Netto: 388.5“ ins Terminal. Herr Brandt will alle Positionen einer Rechnung zusammenzählen. Geht das mit `anzeigen()`?",
      "Die Methode `anzeigen()` druckt „Netto: 388.5“ ins Terminal. Herr Brandt will die Beträge aller Positionen einer Rechnung zusammenzählen. Klappt das mit `anzeigen()`?"
     ],
     "opts": [
      "Ja, die Zahl steht ja im Terminal.",
      [
       "Nein. Mit einem Text im Terminal kann das Programm nicht weiterrechnen.",
       "Nein – mit einem gedruckten Text kann das Programm nicht weiterrechnen."
      ],
      "Ja, wenn man `anzeigen()` zweimal aufruft.",
      "Nein, weil 388.5 falsch ist."
     ],
     "ok": 1,
     "fb": [
      "Was im Terminal steht, sieht nur der Mensch. Das Programm kann damit nicht rechnen. Die Position müsste die Zahl dem Programm geben.",
      "Was im Terminal steht, sieht nur der Mensch – das Programm kann damit nicht weiterrechnen. Die Position müsste die Zahl an das Programm herausgeben."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Die Position müsste …, sodass …"
    ],
    "anstoss": [
     [
      "An der Kasse fragen Sie: „Was kostet das?“ Dann bekommen Sie eine Antwort zurück. Was ist hier die Frage? Was ist die Antwort?",
      "Wenn Sie an der Kasse fragen „Was kostet das?“, bekommen Sie eine Antwort zurück. Was wäre hier die Frage, was die Antwort?"
     ],
     [
      "Der Rabatt ist mal 2 %, mal 5 %. Woher weiß die Position, welcher Wert gerade gilt?",
      "Der Rabatt ist mal 2 %, mal 5 %. Woher soll die Position wissen, welcher Prozentsatz gerade gilt?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jeden Prozentsatz eine eigene Methode: rabatt2(), rabatt3(), rabatt5().",
      "k": [
       "Geht. Aber für 4 % braucht man wieder eine neue Methode. Besser: den Prozentsatz beim Aufruf mitgeben – als **Parameter**.",
       "Funktioniert, aber für 4 % braucht man wieder eine neue Methode. Besser: den Prozentsatz beim Aufruf mitgeben – als **Parameter**."
      ]
     },
     {
      "x": [
       "Die Position rechnet und gibt die Zahl an das Programm zurück. Den Prozentsatz bekommt sie beim Aufruf gesagt.",
       "Die Position rechnet und gibt die Zahl an das Programm zurück. Den Prozentsatz bekommt sie beim Aufruf mitgeteilt."
      ],
      "k": [
       "Das ist die Idee der Stunde: Methoden mit **Rückgabewert** (`return`) und mit **Parameter**: `p1.berechneRabatt(3)`.",
       "Das ist die Idee der Stunde: Methoden mit **Rückgabewert** (`return`) und mit **Parameter**: `p1.berechneRabatt(3)`."
      ]
     },
     {
      "x": "Die Ergebnisse im Terminal ablesen und abtippen.",
      "k": [
       "Dann tippt wieder ein Mensch ab. Genau da entstehen Fehler.",
       "Dann tippt wieder ein Mensch ab – genau dort entstehen die Fehler."
      ]
     },
     {
      "x": "Netto, Brutto und Rabatt als Attribute speichern.",
      "k": [
       "Ändert sich die Menge, stimmen die gespeicherten Beträge nicht mehr. Was man ausrechnen kann, rechnet man aus.",
       "Ändert sich die Menge, stimmen die gespeicherten Beträge nicht mehr. Berechnete Werte speichert man nicht – man berechnet sie bei Bedarf."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Eine Methode mit **Rückgabetyp** gibt mit `return` ein Ergebnis zurück: `double netto = p1.berechneNetto();`. Werte, die man beim Aufruf mitgibt, heißen **Parameter**: `p1.berechneRabatt(3)`.",
     "Ihre Idee „die Position gibt die Zahl zurück und bekommt den Prozentsatz mitgeteilt“: Eine Methode mit **Rückgabetyp** liefert mit `return` ein Ergebnis an den Aufrufer (`double netto = p1.berechneNetto();`). Werte, die man beim Aufruf mitgibt, heißen **Parameter**: `p1.berechneRabatt(3)`."
    ]
   },
   "cdt": {
    "code": "public void anzeigen()\n{\n    System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n}",
    "q": "Was bedeutet void? Was gibt `p.anzeigen();` für 10 Etikettenrollen zu je 4,50 € aus?",
    "a": "void: Die Methode gibt nichts zurück. Ausgabe: `10 x Etikettenrolle zu je 4.5 Euro`."
   }
  },
  "12.1-E09": {
   "tls": [
    "Herr Brandt testet die Klasse Position. Ein Kunde will nur noch 2 statt 3 Scanner. Herr Brandt schreibt in sein Testprogramm `p1.menge = 2;`. BlueJ meldet einen Fehler. Am Telefon sagt er: „Ich muss die Menge doch ändern können! Aber bitte so, dass nie wieder eine −2 hineinrutscht.“ Frau Petersen sagt: „Die Menge darf nicht für jeden offen sein. Sonst haben wir die nächste −2.“",
    "Herr Brandt testet die Klasse Position. Ein Kunde reduziert seine Bestellung von 3 auf 2 Scanner. Herr Brandt schreibt in sein Testprogramm `p1.menge = 2;` – und BlueJ meldet einen Fehler. Am Telefon sagt er: „Ich muss die Menge doch ändern können! Aber bitte so, dass nie wieder eine −2 hineinrutscht.“ Frau Petersen ergänzt: „Und die Menge darf nicht wieder offen für jeden sein – sonst haben wir die nächste −2.“"
   ],
   "frage": [
    "Die Menge muss man ändern können. Aber −2 darf nie wieder hineinkommen. Wie geht beides?",
    "Die Menge muss sich ändern lassen – aber eine −2 darf nie wieder hineinkommen. Wie geht beides gleichzeitig?"
   ],
   "ideen": [
    "eine Methode, die die Menge ändert und vorher prüft",
    "eine Methode, die die Menge nur verrät",
    "private lassen, aber eine Tür mit Kontrolle einbauen"
   ],
   "weg": [
    "Wir schreiben Getter zum Lesen und Setter mit Prüfung zum Ändern.",
    "Wir schreiben Getter zum Lesen und Setter zum Ändern, die mit `if` prüfen, ob der Wert sinnvoll ist: Datenkapselung."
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
   "pw": {
    "stolper": {
     "q": [
      "BlueJ meldet: „menge has private access in Position“. Was bedeutet das?",
      "BlueJ meldet: „menge has private access in Position“. Was bedeutet das?"
     ],
     "opts": [
      "Die Klasse Position ist kaputt.",
      [
       "Von außen darf niemand direkt an `menge`. Das Attribut ist geschützt.",
       "Von außen darf niemand direkt an `menge` – das Attribut ist geschützt."
      ],
      "Die Menge ist zu groß.",
      "Man muss BlueJ neu starten."
     ],
     "ok": 1,
     "fb": [
      "`private` heißt: Nur die Klasse selbst darf das Attribut direkt lesen und ändern. Das ist gut. Sonst könnte jeder `p1.menge = -2;` schreiben. Aber wie ändert man die Menge dann erlaubt?",
      "`private` heißt: Nur die Klasse selbst darf das Attribut direkt lesen und ändern. Dieser Schutz ist gut – sonst könnte jeder `p1.menge = -2;` schreiben. Nur: Wie ändert man die Menge dann auf erlaubtem Weg?"
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Die Menge bleibt …, aber …"
    ],
    "anstoss": [
     [
      "Wie kommt man in ein Gebäude mit Pförtner? Wer entscheidet, ob man hineindarf?",
      "Wie kommt man in ein Gebäude mit Pförtner hinein – und wer entscheidet, ob man hineindarf?"
     ],
     [
      "Was müsste man prüfen, bevor eine neue Menge gespeichert wird?",
      "Was müsste geprüft werden, bevor eine neue Menge gespeichert wird?"
     ]
    ],
    "ideen": [
     {
      "x": "`private` einfach entfernen. Dann geht `p1.menge = 2;`.",
      "k": [
       "Dann geht aber auch wieder `p1.menge = -2;`. Der Schutz wäre weg.",
       "Dann geht aber auch wieder `p1.menge = -2;` – der Schutz wäre weg."
      ]
     },
     {
      "x": [
       "Die Menge bleibt geschützt. Eine Methode ändert sie. Vorher prüft sie, ob der neue Wert sinnvoll ist.",
       "Die Menge bleibt geschützt. Eine Methode ändert sie – und prüft vorher, ob der neue Wert sinnvoll ist."
      ],
      "k": [
       "Das ist die Idee der Stunde: ein **Setter** mit Prüfung (`setMenge`). Dazu ein **Getter** zum Lesen (`getMenge`). Das nennt man **Datenkapselung**.",
       "Das ist die Idee der Stunde: ein **Setter** mit Prüfung (`setMenge`), dazu ein **Getter** zum Lesen (`getMenge`). Das nennt man **Datenkapselung**."
      ]
     },
     {
      "x": "Für jede Änderung eine neue Position anlegen.",
      "k": [
       "Geht, ist aber umständlich. Und eine neue Position könnte man wieder mit −2 anlegen.",
       "Geht, ist aber umständlich – und eine neue Position könnte man wieder mit −2 anlegen."
      ]
     },
     {
      "x": "Im Testprogramm vor jeder Änderung von Hand prüfen.",
      "k": [
       "Dann muss jedes Programm selbst daran denken. Einer vergisst es bestimmt.",
       "Dann muss jedes Programm, das die Position benutzt, selbst daran denken – irgendwer vergisst es bestimmt."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Geschützt lassen, aber eine Tür mit Kontrolle einbauen“ heißt **Datenkapselung**. Die Attribute bleiben `private`. Ein **Getter** (`getMenge()`) gibt den Wert heraus. Ein **Setter** (`setMenge(int menge)`) ändert ihn – aber nur, wenn eine `if`-Prüfung den Wert erlaubt.",
     "Ihre Idee „geschützt lassen, aber eine Tür mit Kontrolle einbauen“ heißt **Datenkapselung**: Die Attribute bleiben `private`. Ein **Getter** (`getMenge()`) gibt den Wert heraus, ein **Setter** (`setMenge(int menge)`) ändert ihn – aber nur, wenn eine `if`-Prüfung den Wert erlaubt."
    ]
   },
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
   "frage": [
    "Kann die Klasse Position alles, was vereinbart war?",
    "Erfüllt die Klasse Position alle vereinbarten Anforderungen?",
    "Erfüllt das Produkt die Anforderungen des Auftraggebers?"
   ],
   "ideen": [
    "jeden Punkt der E-Mail ausprobieren",
    "die Beträge von Hand nachrechnen"
   ],
   "weg": [
    "Wir testen mit der Checkliste und erklären den Code.",
    "Wir testen mit der Checkliste, rechnen die Testfälle nach, erklären den Code und setzen einen Änderungswunsch um."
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
   "cdt": {
    "code": "public void setMenge(int menge)\n{\n    if (menge > 0)\n    {\n        this.menge = menge;\n    }\n}",
    "q": "Was passiert bei `p1.setMenge(0);`?",
    "a": "Nichts wird gespeichert, weil 0 nicht größer als 0 ist. Die alte Menge bleibt erhalten."
   }
  },
  "12.1-E10": {
   "tls": [
    "Frau Seidel zeigt Ihnen das Angebot an das Café Morgenrot: genau 1000 Euro netto, Rabatt 0 Euro. „Ich habe ‚ab 1000‘ als ‚über 1000‘ gelesen“, sagt sie. Der Angebotsrechner soll diese Regel künftig selbst richtig anwenden: Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen. Auch genau an der Grenze soll er richtig liegen.",
    "Frau Seidel zeigt Ihnen das Angebot an das Café Morgenrot: genau 1000 Euro netto, Rabatt 0 Euro. „Ich habe ‚ab 1000‘ als ‚über 1000‘ gelesen“, gibt sie zu. Künftig soll der Angebotsrechner die erste Regel der Staffel selbst anwenden: Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen – und zwar auch genau an der Grenze richtig."
   ],
   "frage": [
    "Ab 1000 Euro gibt es 3 % Rabatt. Sonst gibt es keinen. Wie macht der Angebotsrechner das selbst richtig – auch bei genau 1000 Euro?",
    "Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen. Wie sorgt der Angebotsrechner selbst dafür, dass jeder Betrag richtig behandelt wird – auch genau 1000 Euro?"
   ],
   "ideen": [
    "wenn … dann …, sonst …",
    "eine Bedingung prüfen",
    "genau 1000 testen"
   ],
   "weg": [
    "Wir schreiben eine Verzweigung mit if und else und testen an der Grenze.",
    "Wir programmieren die Regel mit `if` und `else`, zeichnen ein Struktogramm und testen mit 999,99 €, 1000 € und 1000,01 €."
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
   "pw": {
    "stolper": {
     "q": [
      "Das Café Morgenrot bestellt für genau 1.000,00 € netto. Ab 1000 € gibt es 3 % Rabatt. Wie hoch ist der richtige Endbetrag netto?",
      "Das Café Morgenrot bestellt für genau 1.000,00 € netto, ab 1000 € gibt es 3 % Rabatt. Wie hoch wäre der richtige Endbetrag netto gewesen?"
     ],
     "opts": [
      "1.000,00 €",
      "970,00 €",
      "1.030,00 €",
      "997,00 €"
     ],
     "ok": 1,
     "fb": [
      "„Ab 1000“ heißt: 1000 gehört schon dazu. 3 % von 1000 € sind 30 €. Also 970 €. Genau an dieser Grenze muss das Programm richtig entscheiden.",
      "„Ab 1000“ heißt: 1000 gehört schon dazu. 3 % von 1000 € sind 30 €, also 970 €. Genau an dieser Grenze muss das Programm richtig entscheiden."
     ]
    },
    "start": [
     "Wenn …, dann …, sonst …",
     "Ich würde …, damit …"
    ],
    "anstoss": [
     [
      "Wie sagen Sie einer neuen Kollegin die Regel in einem Satz? Beginnen Sie mit „Wenn …“.",
      "Wie erklären Sie einer neuen Kollegin die Regel in einem einzigen Satz? Beginnen Sie mit „Wenn …“."
     ],
     [
      "Mit welchen Beträgen würden Sie testen, ob die Regel genau an der Grenze stimmt?",
      "Mit welchen Beträgen würden Sie prüfen, ob die Regel genau an der Grenze stimmt?"
     ]
    ],
    "ideen": [
     {
      "x": "Frau Seidel bekommt einen Zettel mit der Regel an den Bildschirm.",
      "k": [
       "Hilft. Aber ein Mensch kann sich immer noch verlesen – genau das ist passiert.",
       "Hilft, aber ein Mensch kann sich immer noch verlesen – genau das ist passiert."
      ]
     },
     {
      "x": [
       "Das Programm prüft den Betrag: Wenn er mindestens 1000 ist, zieht es 3 % ab. Sonst nicht.",
       "Das Programm prüft den Betrag: Wenn er mindestens 1000 ist, zieht es 3 % ab, sonst nicht."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **Verzweigung** mit `if (netto >= 1000) … else …`. Das `>=` sorgt dafür, dass genau 1000 dazugehört.",
       "Das ist die Idee der Stunde: eine **Verzweigung** mit `if (netto >= 1000) … else …`. Das `>=` sorgt dafür, dass genau 1000 dazugehört."
      ]
     },
     {
      "x": "Immer 3 % Rabatt geben, dann gibt es keinen Ärger.",
      "k": [
       "Dann verschenkt die wheresoft GmbH bei jedem kleinen Angebot Geld.",
       "Dann verschenkt die wheresoft GmbH bei jedem kleinen Angebot Geld."
      ]
     },
     {
      "x": "Das Programm prüft, ob der Betrag über 1000 ist.",
      "k": [
       "Fast. Aber „über 1000“ ist `> 1000`. Dann bekommt genau 1000 keinen Rabatt. Das war Frau Seidels Fehler.",
       "Fast – aber „über 1000“ ist `> 1000`. Dann bekäme genau 1000 Euro keinen Rabatt. Das war Frau Seidels Fehler."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Wenn der Betrag mindestens 1000 ist, dann …, sonst …“ heißt in Java **Verzweigung**: `if (netto >= 1000) { … } else { … }`. Die Bedingung in der Klammer ist wahr oder falsch. Im **Struktogramm** zeichnet man sie mit zwei Zweigen. Man testet genau an der Grenze: 999,99 €, 1000 € und 1000,01 €.",
     "Ihre Idee „wenn der Betrag mindestens 1000 ist, dann …, sonst …“ heißt in Java **Verzweigung**: `if (netto >= 1000) { … } else { … }`. Die Bedingung in der Klammer ist wahr oder falsch; im **Struktogramm** zeichnet man sie mit zwei Zweigen. Getestet wird genau an der Grenze: 999,99 €, 1000 € und 1000,01 €."
    ]
   },
   "cdt": {
    "code": "public void setMenge(int menge)\n{\n    if (menge > 0)\n    {\n        this.menge = menge;\n    }\n}",
    "q": "Was passiert bei setMenge(0) und bei setMenge(5)?",
    "a": "Bei 0 ist die Bedingung falsch – nichts wird gespeichert. Bei 5 ist sie wahr – die Menge wird 5."
   }
  },
  "12.1-E11": {
   "tls": [
    "Die Regel aus der letzten Stunde funktioniert. Aber die Rabattstaffel hat mehr als zwei Stufen. Und die Kundengruppen fehlen noch. Genau das war das Problem bei Zweirad Kettenblatt: Als Stammkunde hätte es einen Prozentpunkt mehr bekommen müssen. Frau Seidel seufzt: „Es gibt eben nicht nur ‚Rabatt oder kein Rabatt‘.“",
    "Die Regel aus der letzten Stunde funktioniert – aber die Rabattstaffel hat mehr als zwei Stufen, und die Kundengruppen fehlen noch. Genau das wurde Zweirad Kettenblatt zum Verhängnis: Als Stammkunde hätte es einen Prozentpunkt mehr bekommen müssen. Frau Seidel seufzt: „Es gibt eben nicht nur ‚Rabatt oder kein Rabatt‘.“"
   ],
   "frage": [
    "Die Staffel hat vier Stufen. Dazu kommen drei Kundengruppen. Wie findet der Angebotsrechner immer den richtigen Rabatt?",
    "Die Staffel hat vier Stufen, dazu kommen drei Kundengruppen. Wie findet der Angebotsrechner für jeden Betrag und jede Gruppe den richtigen Rabatt?"
   ],
   "ideen": [
    "mehrere if hintereinander",
    "von der größten Grenze aus prüfen",
    "für jede Gruppe einen Fall"
   ],
   "weg": [
    "Wir benutzen else if für die Staffel und switch für die Gruppe.",
    "Wir programmieren die Staffel mit `else if` (Reihenfolge beachten!) und den Gruppenzuschlag mit `switch-case`."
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
   "pw": {
    "stolper": {
     "q": [
      "Zweirad Kettenblatt ist Stammkunde (S). Es bestellt für 1.200 € netto. Welcher Rabatt ist richtig? Schauen Sie in die Staffel.",
      "Der Stammkunde Zweirad Kettenblatt (Gruppe S) bestellt für 1.200 € netto. Welcher Rabatt wäre laut Staffel richtig gewesen?"
     ],
     "opts": [
      "3 %",
      "4 %",
      "5 %",
      "1 %"
     ],
     "ok": 1,
     "fb": [
      "Ab 1000 € gilt die Stufe 3 %. Stammkunden bekommen 1 Prozentpunkt dazu: 4 %. Der Rechner muss also zwei Dinge prüfen: die Stufe und die Kundengruppe. Der Fehler hat den Kunden 12 € gekostet.",
      "Ab 1000 € gilt die Stufe 3 %, Stammkunden bekommen 1 Prozentpunkt dazu: 4 %. Der Rechner muss also zwei Dinge prüfen – die Stufe nach dem Betrag und die Kundengruppe. Der Fehler hat den Kunden 12 € gekostet."
     ]
    },
    "start": [
     "Zuerst würde ich …, dann …",
     "Ich würde …, damit …"
    ],
    "anstoss": [
     [
      "Sie wenden die Staffel von Hand an. Prüfen Sie zuerst „ab 500“ oder zuerst „ab 5000“? Was passiert bei 6000 € in beiden Fällen?",
      "Wenn Sie die Staffel von Hand anwenden: Prüfen Sie zuerst „ab 500“ oder zuerst „ab 5000“? Was passiert bei 6000 € in beiden Fällen?"
     ],
     [
      "Die Kundengruppe ist N, S oder G. Wie legen Sie für jeden Buchstaben fest, was passiert?",
      "Die Kundengruppe ist N, S oder G. Wie würden Sie für jeden Buchstaben festlegen, was passiert?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jede Stufe ein eigenes, unabhängiges „Wenn“.",
      "k": [
       "Dann passen bei 6000 € mehrere Stufen. Welcher Rabatt gilt dann? Es darf immer nur eine Stufe gelten.",
       "Dann passen bei 6000 € gleich mehrere Stufen – welcher Rabatt gilt dann? Die Stufen müssen sich gegenseitig ausschließen."
      ]
     },
     {
      "x": [
       "Von der höchsten Grenze nach unten prüfen: ab 5000, sonst ab 1000, sonst ab 500, sonst 0 %. Danach je nach Gruppe etwas dazurechnen.",
       "Von der höchsten Grenze nach unten prüfen: zuerst ab 5000, sonst ab 1000, sonst ab 500, sonst 0 %. Danach je nach Gruppe etwas dazurechnen."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **Mehrfachverzweigung** mit `if … else if … else` in der richtigen Reihenfolge. Für die Gruppen N, S, G passt `switch-case`.",
       "Das ist die Idee der Stunde: eine **Mehrfachverzweigung** mit `if … else if … else` – in der richtigen Reihenfolge. Für die Gruppen N, S und G passt `switch-case`."
      ]
     },
     {
      "x": "Die Rabattstaffel ausdrucken und neben den Bildschirm legen.",
      "k": [
       "So ist es heute schon. Genau damit sind die Fehler passiert.",
       "Das ist der heutige Stand – und genau damit sind die Fehler passiert."
      ]
     },
     {
      "x": "Von der niedrigsten Grenze nach oben prüfen: zuerst ab 500, sonst ab 1000 …",
      "k": [
       "Klingt logisch, ist aber falsch: Bei 1200 € passt schon „ab 500“. Der Rest wird nicht mehr geprüft. Ergebnis: 2 % statt 3 %.",
       "Klingt logisch, ist aber falsch: Bei 1200 € passt schon „ab 500“, der Rest wird nicht mehr geprüft – Ergebnis 2 % statt 3 %."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Von oben nach unten prüfen, der erste Treffer gilt“ heißt in Java **Mehrfachverzweigung**: `if (netto >= 5000) … else if (netto >= 1000) … else if (netto >= 500) … else …`. Für die Kundengruppen N, S und G gibt es `switch (gruppe)` mit einem `case` für jede Gruppe.",
     "Ihre Idee „von oben nach unten prüfen, der erste Treffer gilt“ heißt in Java **Mehrfachverzweigung**: `if (netto >= 5000) … else if (netto >= 1000) … else if (netto >= 500) … else …`. Für die Kundengruppen N, S und G gibt es `switch (gruppe)` mit einem `case` je Gruppe."
    ]
   },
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
   "frage": [
    "Frau Seidel will nicht für jedes Angebot neu starten. Und −50 soll nicht durchkommen. Wie wiederholt das Programm etwas, solange es nötig ist?",
    "Frau Seidel will nicht für jedes Angebot neu starten, und −50 soll gar nicht erst durchkommen. Wie bringen wir das Programm dazu, Dinge so lange zu wiederholen, wie es nötig ist?"
   ],
   "ideen": [
    "so lange, bis 0 kommt",
    "noch mal fragen, solange falsch",
    "zählen und addieren"
   ],
   "weg": [
    "Wir benutzen do-while für das Menü und while für die Prüfung.",
    "Wir bauen das Menü mit `do-while` (läuft mindestens einmal) und prüfen die Eingabe mit `while` (läuft nur bei Fehlern)."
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
   "pw": {
    "stolper": {
     "q": [
      "Frau Seidel tippt −50 ein. Das Programm rechnet ein Angebot über −50 € aus. Was müsste stattdessen passieren?",
      "Frau Seidel tippt −50 ein, und das Programm berechnet ein Angebot über −50 €. Was müsste stattdessen passieren?"
     ],
     "opts": [
      "Das Programm beendet sich.",
      [
       "Das Programm sagt Bescheid und fragt noch einmal. So lange, bis der Betrag stimmt.",
       "Das Programm meldet den Fehler und fragt erneut – so lange, bis der Betrag stimmt."
      ],
      "Das Programm rechnet mit 50 € weiter.",
      "Das Programm fragt genau einmal nach."
     ],
     "ok": 1,
     "fb": [
      "Einmal nachfragen reicht nicht. Wer zweimal falsch tippt, kommt sonst wieder durch. Das Programm muss fragen, **solange** die Eingabe falsch ist.",
      "Einmal nachfragen reicht nicht: Wer zweimal falsch tippt, käme wieder durch. Das Programm muss fragen, **solange** die Eingabe falsch ist."
     ]
    },
    "start": [
     "Das Programm soll …, solange …",
     "Ich würde …, damit …"
    ],
    "anstoss": [
     [
      "Wie läuft eine PIN-Abfrage am Handy? Wann hört sie auf zu fragen?",
      "Wie läuft eine PIN-Abfrage am Handy ab – und wann hört sie auf zu fragen?"
     ],
     [
      "Das Menü soll mindestens einmal kommen. Die Nachfrage nach dem Betrag nur, wenn er falsch ist. Was ist der Unterschied?",
      "Das Menü soll mindestens einmal erscheinen, die Nachfrage nach dem Betrag nur, wenn er falsch ist. Worin liegt der Unterschied?"
     ]
    ],
    "ideen": [
     {
      "x": "Den Code für ein Angebot zwanzigmal untereinander kopieren.",
      "k": [
       "Beim 21. Angebot ist Schluss. Und man weiß vorher nicht, wie viele Angebote es werden.",
       "Und beim 21. Angebot ist Schluss. Außerdem weiß man vorher nicht, wie viele Angebote es werden."
      ]
     },
     {
      "x": [
       "Das Programm wiederholt das Menü, bis 0 kommt. Und es fragt den Betrag neu ab, solange er falsch ist.",
       "Das Programm wiederholt das Menü, bis 0 kommt, und fragt den Betrag neu ab, solange er falsch ist."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Schleifen**. Das Menü mit `do … while (wahl != 0)`. Die Prüfung der Eingabe mit `while (netto <= 0)`.",
       "Das ist die Idee der Stunde: **Schleifen** – das Menü mit `do … while (wahl != 0)` (läuft mindestens einmal), die Eingabeprüfung mit `while (netto <= 0)` (läuft nur bei Fehlern)."
      ]
     },
     {
      "x": "Bei falscher Eingabe beendet sich das Programm.",
      "k": [
       "Dann muss Frau Seidel wieder neu starten. Genau das wollte sie nicht mehr.",
       "Dann muss Frau Seidel wieder neu starten – genau das wollte sie loswerden."
      ]
     },
     {
      "x": "Mit `if` prüfen und einmal neu fragen.",
      "k": [
       "Hilft beim ersten Fehler. Tippt sie zweimal falsch, kommt der falsche Wert trotzdem durch.",
       "Hilft beim ersten Fehler. Tippt sie zweimal falsch, kommt der falsche Wert trotzdem durch."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Wiederholen, solange es nötig ist“ heißt **Schleife**. `while (Bedingung)` prüft zuerst und wiederholt, solange die Bedingung wahr ist. Das passt für die Nachfrage bei falscher Eingabe. `do … while` läuft mindestens einmal und prüft danach. Das passt für das Menü.",
     "Ihre Idee „wiederholen, solange es nötig ist“ heißt **Schleife**. `while (Bedingung)` prüft zuerst und wiederholt, solange die Bedingung wahr ist – passend für die Nachfrage bei falscher Eingabe. `do … while` läuft mindestens einmal und prüft danach – passend für das Menü."
    ]
   },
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
   "frage": [
    "Frau Seidel braucht Ratenpläne für 6, 12 oder 24 Monate. Wie macht der Angebotsrechner den Plan für jede Zahl von Monaten?",
    "Frau Seidel braucht Ratenpläne für 6, 12 oder 24 Monate. Wie erstellt der Angebotsrechner den Plan für jede beliebige Zahl von Monaten?"
   ],
   "ideen": [
    "von 1 bis 6 zählen",
    "die Rate einmal ausrechnen",
    "die Zahl der Monate mitgeben"
   ],
   "weg": [
    "Wir benutzen die Zählschleife for.",
    "Wir schreiben die Methode `zeigeRatenplan(int monate)` mit einer `for`-Schleife und bauen das Menü auf `switch` um."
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
   "pw": {
    "stolper": {
     "q": [
      "Der Endbetrag ist 1.152 €. Die Bäckerei zahlt in 6 Monaten. Wie hoch ist eine Rate? Was ändert sich von Zeile zu Zeile?",
      "Der Endbetrag ist 1.152 €, die Bäckerei zahlt in 6 Monaten. Wie hoch ist eine Rate – und was ändert sich von Zeile zu Zeile im Plan?"
     ],
     "opts": [
      [
       "192 € – nur die Monatsnummer zählt hoch.",
       "192 € – nur die Monatsnummer zählt hoch."
      ],
      "192 € – die Rate wird jeden Monat kleiner.",
      "1.152 € in jedem Monat.",
      "115,20 € – die Monatsnummer bleibt gleich."
     ],
     "ok": 0,
     "fb": [
      "1.152 € : 6 = 192 €. In jeder Zeile steht dieselbe Rate. Nur der Monat zählt hoch: 1, 2, 3 … 6. Und vorher steht fest, wie viele Zeilen es werden.",
      "1.152 € : 6 = 192 €. In jeder Zeile steht dieselbe Rate, nur der Monat zählt hoch: 1, 2, 3 … 6 – und vorher steht fest, wie viele Zeilen es werden."
     ]
    },
    "start": [
     "Ich würde …, bis …",
     "Zuerst …, dann …"
    ],
    "anstoss": [
     [
      "Wie zählen Sie die Monate von Hand ab? Wo fangen Sie an? Wo hören Sie auf? Wie kommen Sie zum nächsten?",
      "Wie zählen Sie die Monate von Hand ab: Wo fangen Sie an, wo hören Sie auf, und wie kommen Sie zum nächsten?"
     ],
     [
      "Woher weiß das Programm, wie viele Monate es diesmal sind?",
      "Woher weiß das Programm, wie viele Monate es diesmal sind?"
     ]
    ],
    "ideen": [
     {
      "x": "Sechs Zeilen `System.out.println(…)` untereinander schreiben.",
      "k": [
       "Klappt nur für 6 Monate. Für 12 oder 24 müsste man den Code ändern.",
       "Klappt nur für 6 Monate – für 12 oder 24 müsste man den Code ändern."
      ]
     },
     {
      "x": [
       "Die Rate einmal ausrechnen. Dann von Monat 1 bis zur gewünschten Zahl hochzählen und jede Zeile ausgeben.",
       "Die Rate einmal ausrechnen, dann von Monat 1 bis zur gewünschten Monatszahl hochzählen und jede Zeile ausgeben."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **Zählschleife** `for (int monat = 1; monat <= monate; monat++)` in der Methode `zeigeRatenplan(int monate)`.",
       "Das ist die Idee der Stunde: eine **Zählschleife** `for (int monat = 1; monat <= monate; monat++)` in der Methode `zeigeRatenplan(int monate)`."
      ]
     },
     {
      "x": "Eine `while`-Schleife, die läuft, bis Frau Seidel stopp sagt.",
      "k": [
       "Hier weiß man vorher genau, wie oft. Dafür gibt es eine passendere Schleife mit eingebautem Zähler.",
       "Hier weiß man vorher genau, wie oft – dafür gibt es eine passendere Schleife mit eingebautem Zähler."
      ]
     },
     {
      "x": "Den Ratenplan in der Tabellenkalkulation machen.",
      "k": [
       "Geht. Aber dann ist er nicht im Angebotsrechner. Frau Seidel müsste zwischen Programmen wechseln.",
       "Geht, aber dann ist er nicht im Angebotsrechner – Frau Seidel müsste zwischen Programmen wechseln."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Von 1 bis zur Monatszahl hochzählen“ heißt **for-Schleife**: `for (int monat = 1; monat <= monate; monat++) { … }`. Start, Bedingung und Schritt stehen in einer Zeile. Das passt, wenn vorher feststeht, wie oft. Die Monatszahl bekommt die Methode als Parameter.",
     "Ihre Idee „von 1 bis zur Monatszahl hochzählen“ heißt **for-Schleife**: `for (int monat = 1; monat <= monate; monat++) { … }`. Start, Bedingung und Schritt stehen in einer Zeile – ideal, wenn vorher feststeht, wie oft wiederholt wird. Die Monatszahl bekommt die Methode als Parameter."
    ]
   },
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
   "frage": [
    "Rechnet der Angebotsrechner an allen Grenzen richtig?",
    "Erfüllt der Angebotsrechner alle Regeln – auch an den Grenzen und bei falschen Eingaben?",
    "Erfüllt das Produkt die Anforderungen, insbesondere an Grenzwerten und bei Fehleingaben?"
   ],
   "ideen": [
    "jede Grenze testen",
    "absichtlich falsch eingeben"
   ],
   "weg": [
    "Wir testen mit Grenzwerten und erklären den Code.",
    "Wir stellen Soll-Werte auf, testen das Programm, erklären die Kontrollstrukturen und setzen einen Änderungswunsch um."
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
   "cdt": {
    "code": "for (int monat = 1; monat <= monate; monat++)\n{\n    System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n}",
    "q": "Wie viele Zeilen erscheinen bei monate = 4?",
    "a": "Vier: Monat 1 bis Monat 4."
   }
  },
  "12.1-E13": {
   "tls": [
    "Frau Krüger zeigt auf ihre Liste: „Zweirad Kettenblatt steht hier zweimal. Einmal mit Dortmund, einmal mit Bochum. Was stimmt denn nun?“ Der Kunde ist umgezogen. Geändert wurde aber nur eine Zeile. Frau Krüger sagt: „So etwas darf nicht mehr passieren.“",
    "Frau Krüger zeigt auf ihre Liste: „Zweirad Kettenblatt steht hier zweimal – einmal mit Dortmund, einmal mit Bochum. Was stimmt denn nun?“ Der Kunde ist umgezogen, geändert wurde aber nur eine Zeile. „So etwas darf uns nicht mehr passieren“, sagt Frau Krüger."
   ],
   "frage": [
    "Zweirad Kettenblatt steht mit jeder Rechnung neu in der Liste. Mal mit Dortmund, mal mit Bochum. Wie weiß jede Rechnung, zu welchem Kunden sie gehört – ohne die Kundendaten mehrfach zu speichern?",
    "Zweirad Kettenblatt steht mit jeder Rechnung neu in der Liste – einmal mit Dortmund, einmal mit Bochum. Wie kann jede Rechnung wissen, zu welchem Kunden sie gehört, ohne dass die Kundendaten mehrfach gespeichert werden?"
   ],
   "ideen": [
    "den Kunden nur einmal speichern",
    "in der Rechnung nur auf den Kunden zeigen",
    "eine Kundennummer statt der Daten"
   ],
   "weg": [
    "Wir legen eine Klasse Kunde an und geben jeder Rechnung ein Attribut vom Typ Kunde.",
    "Wir zeichnen die Assoziation im Klassendiagramm, legen die Klasse Kunde an und geben der Rechnung ein Attribut `private Kunde kunde;`."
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
   "erkunden": [
    "Suchen Sie in der Liste: Welche Angaben stehen mehrmals da? Wo widersprechen sie sich?",
    "Welche Kundendaten stehen in der Liste mehrfach, und wo widersprechen sie sich?",
    "Identifizieren Sie Redundanzen und Inkonsistenzen in der Liste."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Zweirad Kettenblatt ist nach Bochum gezogen. In der Liste steht der Kunde bei 4 Rechnungen. Wie viele Stellen muss man ändern? Was passiert, wenn man eine vergisst?",
      "Zweirad Kettenblatt ist nach Bochum gezogen und steht in Frau Krügers Liste bei 4 Rechnungen. Wie viele Stellen muss man ändern – und was passiert, wenn man eine vergisst?"
     ],
     "opts": [
      "Eine Stelle. Alles gut.",
      [
       "Vier Stellen. Vergisst man eine, steht der Kunde mit zwei Orten in der Liste.",
       "Vier Stellen – vergisst man eine, steht der Kunde mit zwei Orten in der Liste."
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
     "Jeder Kunde …, und jede Rechnung …"
    ],
    "anstoss": [
     [
      "In Ihrem Handy steht jeder Kontakt einmal. Wie „weiß“ eine Nachricht, von wem sie kommt?",
      "In Ihrem Handy steht jeder Kontakt genau einmal. Wie „weiß“ eine Nachricht trotzdem, von wem sie kommt?"
     ],
     [
      "Was muss die Rechnung über den Kunden speichern: seine ganzen Daten? Oder nur, wer er ist?",
      "Was müsste die Rechnung über den Kunden speichern – seine ganzen Daten oder nur, wer er ist?"
     ]
    ],
    "ideen": [
     {
      "x": "Bei jeder Rechnung die Kundendaten weiter abtippen, aber besser aufpassen.",
      "k": [
       "Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden.",
       "Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden."
      ]
     },
     {
      "x": [
       "Jeden Kunden nur einmal als eigenes Objekt anlegen. Jede Rechnung merkt sich nur, welcher Kunde gemeint ist.",
       "Jeden Kunden nur einmal als eigenes Objekt anlegen. Jede Rechnung merkt sich nur, welcher Kunde gemeint ist."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **Assoziation**. Die Rechnung bekommt das Attribut `private Kunde kunde;`. Das ist ein **Verweis** auf das eine Kunden-Objekt.",
       "Das ist die Idee der Stunde: eine **Assoziation**. Die Rechnung bekommt das Attribut `private Kunde kunde;` – einen **Verweis** auf das eine Kunden-Objekt."
      ]
     },
     {
      "x": "Die Kundendaten ganz weglassen.",
      "k": [
       "Dann weiß niemand mehr, wohin die Rechnung geht.",
       "Dann weiß niemand mehr, an wen die Rechnung geht."
      ]
     },
     {
      "x": "Bei einem Umzug alle Rechnungen löschen und neu schreiben.",
      "k": [
       "Viel Arbeit. Und alte Rechnungen soll man in der Buchhaltung nicht nachträglich verändern.",
       "Viel Arbeit – und alte Rechnungen soll man in der Buchhaltung nicht nachträglich verändern."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Jeden Kunden einmal, die Rechnung zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Die Rechnung bekommt ein Attribut vom Typ `Kunde`: `private Kunde kunde;`. Zieht der Kunde um, ändert man den Ort einmal im Kunden-Objekt. Alle Rechnungen sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen.",
     "Ihre Idee „jeden Kunden einmal, die Rechnung zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Die Rechnung bekommt ein Attribut vom Typ `Kunde` (`private Kunde kunde;`). Ändert sich der Ort, ändert man ihn einmal im Kunden-Objekt – alle Rechnungen sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen."
    ]
   },
   "cdt": {
    "code": "for (int monat = 1; monat <= monate; monat++)\n{\n    System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n}",
    "q": "Wie oft läuft die Schleife bei monate = 3? Welche Werte nimmt monat an?",
    "a": "Dreimal; monat ist 1, 2, 3 (danach 4, dann endet die Schleife)."
   }
  },
  "12.1-E21": {
   "tls": [
    "Frau Krüger möchte drei Dinge wissen: Wie viel schuldet Zweirad Kettenblatt insgesamt? Welcher Betrag ist der höchste? Wie viele Rechnungen liegen über 500 Euro? Der Kunde hat vier offene Rechnungen. Mit Ihrem bisherigen Wissen bräuchten Sie vier Variablen. Frau Krüger lacht: „Und bei 100 Rechnungen dann 100 Variablen?“",
    "Frau Krüger möchte wissen, wie viel Zweirad Kettenblatt insgesamt schuldet, welcher Betrag der höchste ist und wie viele Rechnungen über 500 Euro liegen. Der Kunde hat vier offene Rechnungen – mit Ihrem bisherigen Wissen bräuchten Sie vier Variablen. Frau Krüger lacht: „Und bei 100 Rechnungen dann 100 Variablen?“"
   ],
   "frage": [
    "Frau Krüger will die Summe, den höchsten Betrag und die Anzahl über 500 Euro wissen. Wie speichern wir viele Beträge so, dass das Programm mit allen rechnen kann?",
    "Frau Krüger will Summe, höchsten Betrag und die Anzahl der Rechnungen über 500 Euro wissen. Wie speichern wir viele Beträge so, dass das Programm mit allen auf einmal rechnen kann?"
   ],
   "ideen": [
    "eine Liste mit Nummern",
    "alle Beträge in einen Topf",
    "eine Schleife über alle"
   ],
   "weg": [
    "Wir legen ein Array an und durchlaufen es mit for.",
    "Wir legen ein Array `double[]` an, greifen über den Index zu und berechnen mit `for` und `length` Summe, Maximum und Anzahl."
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
   "pw": {
    "stolper": {
     "q": [
      "Für die vier Beträge bräuchte man bisher vier Variablen: betrag1 bis betrag4. Morgen kommt eine fünfte Rechnung dazu. Was passiert?",
      "Mit dem bisherigen Wissen bräuchte man für die vier Beträge vier Variablen: betrag1 bis betrag4. Was passiert, wenn morgen eine fünfte Rechnung dazukommt?"
     ],
     "opts": [
      "Nichts, vier reichen.",
      [
       "Man muss eine neue Variable anlegen und den Code an vielen Stellen ändern.",
       "Man muss eine neue Variable anlegen und den Code an mehreren Stellen ergänzen."
      ],
      "Java legt die Variable selbst an.",
      "Die fünfte Rechnung wird nicht beachtet."
     ],
     "ok": 1,
     "fb": [
      "Für jede neue Rechnung müsste man das Programm ändern. Bei 100 Rechnungen wären es 100 Variablen.",
      "Für jede neue Rechnung müsste man das Programm an mehreren Stellen ändern – bei 100 Rechnungen wären es 100 Variablen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Alle Beträge …, dann …"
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
      "x": "Für jeden Betrag eine eigene Variable.",
      "k": [
       "Klappt nur, solange es wenige und immer gleich viele Beträge sind.",
       "Klappt nur, solange die Zahl der Beträge klein und fest ist – und jeder Betrag muss einzeln im Code stehen."
      ]
     },
     {
      "x": [
       "Alle Beträge in nummerierte Fächer legen. Dann Fach für Fach durchgehen.",
       "Alle Beträge in eine nummerierte Reihe von Fächern legen und dann Fach für Fach durchgehen."
      ],
      "k": [
       "Das ist die Idee der Stunde: ein **Array** (`double[] betraege`). Man greift über den **Index** zu: `betraege[0]`. Eine `for`-Schleife geht bis `betraege.length`.",
       "Das ist die Idee der Stunde: ein **Array** (`double[] betraege`), Zugriff über den **Index** (`betraege[0]`) und eine `for`-Schleife bis `betraege.length`."
      ]
     },
     {
      "x": "Die Beträge in einen langen Text schreiben: \"462.32;308.21;…\"",
      "k": [
       "Mit Text kann das Programm nicht rechnen. Man müsste ihn erst wieder zerlegen.",
       "Mit Text kann das Programm nicht rechnen – man müsste ihn erst wieder zerlegen."
      ]
     },
     {
      "x": "Die Summe vorher mit dem Taschenrechner ausrechnen und nur sie speichern.",
      "k": [
       "Dann kennt das Programm weder den höchsten Betrag noch die Anzahl über 500 €.",
       "Dann kennt das Programm weder den höchsten Betrag noch die Anzahl über 500 €."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `double[] betraege = {462.32, 308.21, 129.50, 899.00};`. Jedes Fach hat einen **Index**. Er beginnt bei 0. Mit `for (int i = 0; i < betraege.length; i++)` geht das Programm alle Fächer durch. So rechnet es Summe, Maximum und Anzahl aus.",
     "Ihre Idee „nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `double[] betraege = {462.32, 308.21, 129.50, 899.00};`. Jedes Fach hat einen **Index**, beginnend bei 0. Mit `for (int i = 0; i < betraege.length; i++)` geht das Programm alle Fächer durch und berechnet Summe, Maximum und Anzahl."
    ]
   },
   "cdt": {
    "code": "System.out.println(r.getKunde().getFirma());",
    "q": "Was passiert hier Schritt für Schritt?",
    "a": "r.getKunde() liefert das Kunde-Objekt der Rechnung, an dem getFirma() aufgerufen wird. Ausgegeben wird der Firmenname."
   }
  },
  "12.1-E15": {
   "tls": [
    "Jeden Tag kommen neue Rechnungen dazu. Ein Array hat eine feste Länge. Es ist schnell voll. „Ich weiß heute doch nicht, wie viele Rechnungen wir im Dezember schreiben“, sagt Frau Krüger. „Und wie viel noch offen ist, will ich auch wissen.“",
    "Jeden Tag kommen neue Rechnungen hinzu – ein Array mit fester Länge ist da schnell voll. „Ich weiß doch heute nicht, wie viele Rechnungen wir im Dezember schreiben“, sagt Frau Krüger. „Und ausrechnen, wie viel noch offen ist, möchte ich auch.“"
   ],
   "frage": [
    "Niemand weiß vorher, wie viele Rechnungen es werden. Wie speichert das Rechnungsbuch beliebig viele Rechnungen? Und wie rechnet es mit allen?",
    "Niemand weiß vorher, wie viele Rechnungen es werden. Wie speichert das Rechnungsbuch beliebig viele Rechnungen – und rechnet trotzdem mit allen?"
   ],
   "ideen": [
    "eine Liste ohne feste Länge",
    "jede neue Rechnung hinten anhängen",
    "nur offene addieren"
   ],
   "weg": [
    "Wir benutzen eine ArrayList und for-each.",
    "Wir legen die Klasse Rechnungsbuch mit einer `ArrayList<Rechnung>` an und durchlaufen sie mit for-each."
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
   "erkunden": [
    "Was muss das Rechnungsbuch alles können? Welche Rechnungen zählen zur offenen Summe?",
    "Welche Funktionen braucht das Rechnungsbuch heute? Welche Rechnungen gehören zur offenen Summe?",
    "Leiten Sie die heutigen Anforderungen aus Frau Krügers Mail ab."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Das Array hat Platz für 10 Rechnungen: `new Rechnung[10]`. Heute kommt die elfte. Was passiert?",
      "Das Array hat Platz für 10 Rechnungen (`new Rechnung[10]`). Heute kommt die elfte dazu. Was passiert?"
     ],
     "opts": [
      "Das Array wird von selbst größer.",
      [
       "Es ist voll. Die elfte passt nicht hinein. Das Programm bricht mit einem Fehler ab.",
       "Es ist voll – die elfte passt nicht hinein, das Programm bricht mit einem Fehler ab."
      ],
      "Die erste Rechnung wird überschrieben.",
      "Java legt ein zweites Array an."
     ],
     "ok": 1,
     "fb": [
      "Ein Array hat eine feste Länge. Ist es voll, passt nichts mehr hinein. Das Programm meldet einen Fehler.",
      "Ein Array hat eine feste Länge. Ist es voll, passt nichts mehr hinein – das Programm meldet einen Fehler (ArrayIndexOutOfBoundsException)."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man bräuchte …, die …"
    ],
    "anstoss": [
     [
      "Eine Einkaufsliste auf Papier: Muss man vorher wissen, wie lang sie wird?",
      "Wie ist es bei einer Einkaufsliste auf Papier: Muss man vorher wissen, wie lang sie wird?"
     ],
     [
      "Welche Rechnungen gehören zur offenen Summe: alle oder nur bestimmte?",
      "Welche Rechnungen gehören zur offenen Summe – alle oder nur bestimmte?"
     ]
    ],
    "ideen": [
     {
      "x": "Ein sehr großes Array anlegen, zum Beispiel für 10.000 Rechnungen.",
      "k": [
       "Verschwendet Platz. Und irgendwann ist auch das voll.",
       "Verschwendet Platz – und irgendwann ist auch das voll. Man weiß nie sicher, wie groß es sein muss."
      ]
     },
     {
      "x": [
       "Eine Liste nehmen, die mitwächst. Jede neue Rechnung kommt hinten dazu. Für die Summe nur die offenen zusammenzählen.",
       "Eine Liste nehmen, die mitwächst: Jede neue Rechnung wird hinten angehängt. Für die Summe nur die offenen zusammenzählen."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **ArrayList** (`ArrayList<Rechnung>`). `add()` hängt an. Eine **for-each-Schleife** geht alle durch. `if (!r.isBezahlt())` nimmt nur die offenen.",
       "Das ist die Idee der Stunde: eine **ArrayList** (`ArrayList<Rechnung>`). `add()` hängt an, eine **for-each-Schleife** geht alle durch, `if (!r.isBezahlt())` filtert die offenen."
      ]
     },
     {
      "x": "Jeden Monat ein neues Array anlegen.",
      "k": [
       "Dann liegen die Rechnungen in vielen Arrays. Die Summe über alle wird mühsam.",
       "Dann sind die Rechnungen auf viele Arrays verteilt – die Summe über alle wird mühsam."
      ]
     },
     {
      "x": "Alle Rechnungen zusammenzählen, egal ob bezahlt.",
      "k": [
       "Dann stimmt die offene Summe nicht. Bezahlte Rechnungen gehören nicht dazu.",
       "Dann stimmt die offene Summe nicht – bezahlte Rechnungen gehören nicht hinein."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Eine Liste, die mitwächst“ heißt in Java **ArrayList**: `ArrayList<Rechnung> rechnungen = new ArrayList<Rechnung>();`. Mit `add(r)` kommt eine Rechnung dazu. `size()` sagt, wie viele es sind. Mit `for (Rechnung r : rechnungen)` geht das Programm alle durch. Es addiert nur die offenen.",
     "Ihre Idee „eine Liste, die mitwächst“ heißt in Java **ArrayList**: `ArrayList<Rechnung> rechnungen = new ArrayList<Rechnung>();`. Mit `add(r)` kommt eine Rechnung hinzu, `size()` sagt, wie viele es sind. Mit `for (Rechnung r : rechnungen)` geht das Programm alle durch – und addiert nur die offenen."
    ]
   },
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
   "frage": [
    "Auf dem Kontoauszug stehen RE 1032 und RE 1099. Wie findet das Rechnungsbuch eine Rechnung über ihre Nummer? Und was passiert, wenn es die Nummer nicht gibt?",
    "Auf dem Kontoauszug stehen RE 1032 und RE 1099. Wie findet das Rechnungsbuch eine Rechnung über ihre Nummer – und was soll passieren, wenn es die Nummer gar nicht gibt?"
   ],
   "ideen": [
    "jede Rechnung ansehen, bis die Nummer passt",
    "melden, wenn es die Nummer nicht gibt",
    "nur offene eines Kunden zeigen"
   ],
   "weg": [
    "Wir schreiben eine Suche und prüfen auf null.",
    "Wir schreiben `suche(int nummer)` mit for-each, `bezahlen(int nummer)` mit null-Prüfung und eine gefilterte Mahnliste."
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
   "pw": {
    "stolper": {
     "q": [
      "Im Rechnungsbuch stehen die Rechnungen 1031, 1032 und 1034. Auf dem Kontoauszug steht „RE 1099 Kiosk Ecke“. Was ist hier los?",
      "Im Rechnungsbuch stehen die Rechnungen 1031, 1032 und 1034. Auf dem Kontoauszug steht „RE 1099 Kiosk Ecke“. Was ist hier los?"
     ],
     "opts": [
      "Die Rechnung 1099 ist bezahlt.",
      [
       "Zu 1099 gibt es keine Rechnung im Buch. Die Zahlung passt zu keiner Rechnung.",
       "Zu 1099 gibt es keine Rechnung im Buch – die Zahlung lässt sich nicht zuordnen."
      ],
      "1099 ist dieselbe wie 1032.",
      "Das Rechnungsbuch ist kaputt."
     ],
     "ok": 1,
     "fb": [
      "Eine Zahlung ohne passende Rechnung. Vielleicht ein Tippfehler. Das Programm darf dann nicht abstürzen. Es muss Bescheid sagen.",
      "Eine Zahlung ohne passende Rechnung – vielleicht ein Tippfehler im Verwendungszweck. Das Programm darf dann nicht abstürzen, sondern muss Bescheid sagen."
     ]
    },
    "start": [
     "Ich würde …, bis …",
     "Das Programm müsste …, und wenn …"
    ],
    "anstoss": [
     [
      "Wie suchen Sie in einem Stapel Papierrechnungen eine bestimmte Nummer?",
      "Wie suchen Sie in einem Stapel Papierrechnungen nach einer bestimmten Nummer?"
     ],
     [
      "Was soll Frau Krüger sehen, wenn die Nummer nicht im Buch steht?",
      "Was soll Frau Krüger sehen, wenn die Nummer nicht im Buch steht?"
     ]
    ],
    "ideen": [
     {
      "x": "Frau Krüger sucht die Rechnung von Hand in der Liste.",
      "k": [
       "Bei vielen Rechnungen dauert das. Und genau dabei passieren Verwechslungen.",
       "Bei Hunderten von Rechnungen dauert das – und genau dabei passieren Verwechslungen."
      ]
     },
     {
      "x": [
       "Das Programm geht die Rechnungen eine nach der anderen durch, bis die Nummer passt. Findet es keine, meldet es das.",
       "Das Programm geht die Rechnungen eine nach der anderen durch, bis die Nummer passt. Findet es keine, meldet es das."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **lineare Suche** mit for-each. `suche(int nummer)` gibt die Rechnung zurück – oder `null`, wenn es sie nicht gibt.",
       "Das ist die Idee der Stunde: eine **lineare Suche** mit for-each. `suche(int nummer)` gibt die Rechnung zurück – oder `null`, wenn es sie nicht gibt. `bezahlen()` prüft auf `null` und meldet den Fehler."
      ]
     },
     {
      "x": "Die Rechnungsnummer als Platz in der Liste nehmen: `rechnungen.get(1032)`.",
      "k": [
       "Die Liste hat keine 1032 Plätze. Der Index ist der Platz in der Liste, nicht die Rechnungsnummer. Das Programm stürzt ab.",
       "Die Liste hat keine 1032 Plätze – der Index ist die Position in der Liste, nicht die Rechnungsnummer. Das Programm würde abstürzen."
      ]
     },
     {
      "x": "Einfach die erste offene Rechnung als bezahlt markieren.",
      "k": [
       "Dann wird die falsche Rechnung bezahlt. Und der Kunde wird später zu Unrecht gemahnt.",
       "Dann wird die falsche Rechnung bezahlt – und der Kunde später zu Unrecht gemahnt."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Eine nach der anderen ansehen, bis die Nummer passt“ heißt **lineare Suche**: `for (Rechnung r : rechnungen) { if (r.getNummer() == nummer) return r; }`. Nach der Schleife steht `return null;`. `null` heißt: kein Objekt. Wer das Ergebnis benutzt, prüft zuerst `if (r != null)`.",
     "Ihre Idee „eine nach der anderen ansehen, bis die Nummer passt“ heißt **lineare Suche**: `for (Rechnung r : rechnungen) { if (r.getNummer() == nummer) return r; }` und nach der Schleife `return null;`. `null` heißt „kein Objekt“. Wer das Ergebnis benutzt, prüft zuerst `if (r != null)` – sonst stürzt das Programm ab."
    ]
   },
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
   "frage": [
    "Kann das Rechnungsbuch alles, was vereinbart war?",
    "Erfüllt das Rechnungsbuch alle vereinbarten Anforderungen – auch bei Tippfehlern?",
    "Erfüllt das Produkt die Anforderungen einschließlich der Fehlerfälle?"
   ],
   "ideen": [
    "jeden Testfall ausprobieren",
    "die Summen nachrechnen"
   ],
   "weg": [
    "Wir testen, rechnen nach und erklären den Code.",
    "Wir testen mit Frau Krügers Fällen, rechnen nach, erklären den Code und setzen einen Änderungswunsch um."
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
   "cdt": {
    "code": "Rechnung r = suche(nummer);\nif (r != null)\n{\n    r.bezahlen();\n}",
    "q": "Warum ist die if-Abfrage nötig?",
    "a": "suche liefert null, wenn es die Nummer nicht gibt. Ohne Prüfung käme es bei r.bezahlen() zu einer NullPointerException."
   }
  },
  "12.1-E14": {
   "tls": [
    "Frau Neumann ist neu im Entwicklungsteam. Sie soll das Rechnungsbuch weiterentwickeln. „Was passiert eigentlich alles bei `rb.bezahlen(1032)`?“, fragt sie. Den ganzen Code wollen Sie ihr nicht vorlesen. Sie soll den Ablauf auf einen Blick sehen.",
    "Frau Neumann ist neu im Entwicklungsteam und soll das Rechnungsbuch weiterentwickeln. „Was passiert eigentlich alles bei `rb.bezahlen(1032)`?“, fragt sie. Den ganzen Code wollen Sie ihr nicht vorlesen – sie soll den Ablauf auf einen Blick sehen."
   ],
   "frage": [
    "Frau Neumann fragt: Was passiert alles bei `rb.bezahlen(1032)`? Wie zeigen wir ihr den Ablauf zwischen den Objekten auf einen Blick?",
    "Frau Neumann fragt, was bei `rb.bezahlen(1032)` alles passiert. Wie zeigen wir ihr den Ablauf zwischen den Objekten auf einen Blick – ohne den ganzen Code vorzulesen?"
   ],
   "ideen": [
    "Pfeile zwischen Objekten",
    "oben die Objekte, nach unten die Zeit"
   ],
   "weg": [
    "Wir lesen und zeichnen Sequenzdiagramme.",
    "Wir lesen das Sequenzdiagramm zu bezahlen(1032), zeichnen eines zu summeOffen() und übersetzen ein Diagramm in Code."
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
   "erkunden": [
    "Welche Objekte machen bei bezahlen(1032) mit?",
    "Welche Objekte sind beteiligt, und welche Methoden rufen sie nacheinander auf?",
    "Ermitteln Sie die beteiligten Objekte und die Aufruffolge."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Bei `rb.bezahlen(1032)` passiert einiges. Welche Objekte sind beteiligt?",
      "Bei `rb.bezahlen(1032)` passiert einiges. Welche Objekte sind beteiligt?"
     ],
     "opts": [
      "nur das Rechnungsbuch",
      "das Testprogramm, das Rechnungsbuch und die Rechnung 1032",
      "nur die Rechnung 1032",
      "alle Kunden"
     ],
     "ok": 1,
     "fb": [
      "Das Testprogramm ruft `bezahlen` am Rechnungsbuch auf. Das Rechnungsbuch sucht die Rechnung. Dann ruft es an ihr `bezahlen()` auf. Drei Objekte sprechen nacheinander miteinander.",
      "Das Testprogramm ruft `bezahlen` am Rechnungsbuch auf, das Rechnungsbuch sucht die Rechnung und ruft an ihr `bezahlen()` auf – drei Objekte reden nacheinander miteinander."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man könnte zeichnen, …"
    ],
    "anstoss": [
     [
      "Wie zeigt ein Comic, wer wann mit wem spricht?",
      "Wie zeigt ein Comic, wer wann mit wem spricht?"
     ],
     [
      "Was ist für Frau Neumann wichtiger: jede Zeile Code? Oder wer wen in welcher Reihenfolge aufruft?",
      "Was ist für Frau Neumann wichtiger: jede Codezeile – oder wer wen in welcher Reihenfolge aufruft?"
     ]
    ],
    "ideen": [
     {
      "x": "Frau Neumann den ganzen Code ausdrucken.",
      "k": [
       "Sie sieht jede Zeile. Aber nicht auf einen Blick, wer wen aufruft.",
       "Sie sieht jede Zeile, aber nicht auf einen Blick, wer wen aufruft."
      ]
     },
     {
      "x": [
       "Die Objekte nebeneinander zeichnen. Pfeile zeigen, wer wen in welcher Reihenfolge aufruft – von oben nach unten.",
       "Die Objekte nebeneinander zeichnen und mit Pfeilen zeigen, wer wen in welcher Reihenfolge aufruft – von oben nach unten."
      ],
      "k": [
       "Das ist die Idee der Stunde: ein **Sequenzdiagramm**. Oben stehen die Objekte. Nach unten läuft die Zeit. Pfeile sind Methodenaufrufe. Gestrichelte Pfeile sind Rückgaben.",
       "Das ist die Idee der Stunde: ein **Sequenzdiagramm**. Oben die Objekte, nach unten läuft die Zeit, Pfeile sind Methodenaufrufe, gestrichelte Pfeile die Rückgaben."
      ]
     },
     {
      "x": "Das Klassendiagramm zeigen.",
      "k": [
       "Es zeigt, welche Klassen es gibt. Aber nicht, was nacheinander passiert.",
       "Es zeigt, welche Klassen es gibt und wie sie zusammenhängen – aber nicht, was nacheinander passiert."
      ]
     },
     {
      "x": "Den Ablauf als Text aufschreiben.",
      "k": [
       "Geht. Aber bei mehreren Objekten wird es schnell unübersichtlich.",
       "Geht, wird aber bei mehreren Objekten schnell unübersichtlich."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Objekte nebeneinander, Pfeile von oben nach unten“ heißt **Sequenzdiagramm** (UML). Jedes Objekt hat eine Lebenslinie nach unten. Ein Pfeil ist ein Methodenaufruf. Ein gestrichelter Pfeil ist die Rückgabe.",
     "Ihre Idee „Objekte nebeneinander, Pfeile von oben nach unten“ heißt **Sequenzdiagramm** (UML). Jedes Objekt hat eine Lebenslinie nach unten, ein Pfeil ist ein Methodenaufruf, ein gestrichelter Pfeil die Rückgabe. So sieht man auf einen Blick, wer wen in welcher Reihenfolge aufruft."
    ]
   },
   "cdt": {
    "code": "public void bezahlen(int nummer)\n{\n    Rechnung r = suche(nummer);\n    if (r != null)\n    {\n        r.bezahlen();\n    }\n}",
    "q": "Welche Methoden werden nacheinander aufgerufen?",
    "a": "Erst suche(nummer) beim Rechnungsbuch selbst (dabei getNummer() bei den Rechnungen), dann bezahlen() bei der gefundenen Rechnung."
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
   "praes": "A6",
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
   "praes": "A6",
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
  "12.2-E01": {
   "tls": [
    "Herr Okafor zeigt Ihnen die Liste der Buchhaltung. „Schauen Sie mal auf die Bäckerei Sonnenschein“, sagt er. In zwei Zeilen steht Köln, in der dritten Bonn. Welche Angabe stimmt? Und wie verhindern wir, dass so etwas wieder passiert?",
    "Herr Okafor legt Ihnen einen Ausdruck der Rechnungsliste hin: „Schauen Sie sich die Bäckerei Sonnenschein an.“ In zwei Zeilen steht Köln, in der dritten Bonn. Welche Angabe stimmt? Und vor allem: Wie verhindern wir, dass so etwas noch einmal passiert?"
   ],
   "frage": [
    "In der Liste widersprechen sich die Daten der Bäckerei. Wie speichern wir die Daten so, dass jede Angabe nur einmal vorkommt?",
    "In der Rechnungsliste widersprechen sich die Daten der Bäckerei. Wie speichern wir die Daten so, dass jede Angabe nur einmal vorkommt und sich nichts mehr widersprechen kann?"
   ],
   "ideen": [
    "Kundendaten nur einmal speichern",
    "mehrere getrennte Listen",
    "die Listen über eine Nummer verbinden"
   ],
   "weg": [
    "Wir suchen doppelte Daten und teilen die Liste in Tabellen.",
    "Wir finden Redundanz und ihre Folgen (Anomalien) und zerlegen die Liste in Tabellen, die über Schlüssel verbunden sind."
   ],
   "fehler": {
    "x": "Ein Kollege schlägt vor:",
    "code": "kunde (firma, ort)\nPrimärschlüssel: firma",
    "q": "Warum ist der Firmenname kein guter Primärschlüssel?",
    "a": "Ein Primärschlüssel muss eindeutig sein und darf sich nicht ändern. Zwei Kunden können gleich heißen, und Firmennamen ändern sich. Besser ist eine eigene Kundennummer: `kundennr`."
   },
   "kern": [
    "Doppelte Daten führen zu Widersprüchen. Darum teilt man die Liste in Tabellen.",
    "Redundanz (doppelte Daten) führt bei Änderungen zu Inkonsistenz. Zerlegt man die Liste in Tabellen mit Primär- und Fremdschlüsseln, steht jede Angabe nur einmal.",
    "Redundanz verursacht Anomalien und Inkonsistenzen; die Zerlegung in über Schlüssel verknüpfte Relationen beseitigt sie."
   ],
   "praes": "A4",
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
   "pw": {
    "stolper": {
     "q": [
      "Die Bäckerei Sonnenschein steht dreimal in der Liste. Sie zieht nach Bonn. An wie vielen Stellen muss man den Ort ändern?",
      "Die Bäckerei Sonnenschein steht dreimal in der Liste und zieht nach Bonn. An wie vielen Stellen muss der Ort geändert werden?"
     ],
     "opts": [
      "an einer",
      "an drei",
      "an keiner",
      "an zehn"
     ],
     "ok": 1,
     "fb": [
      "Dreimal gespeichert heißt: dreimal ändern. Vergisst man eine Zeile, widersprechen sich die Daten. Genau das ist passiert.",
      "Dreimal gespeichert heißt: dreimal ändern. Vergisst man eine Zeile, widersprechen sich die Daten – genau das ist passiert."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man müsste … aufteilen, sodass …"
    ],
    "anstoss": [
     [
      "Wie oft steht in Ihrem Handy die Nummer Ihrer besten Freundin? Einmal? Oder bei jeder Nachricht neu?",
      "Wie oft ist in Ihrem Handy die Nummer Ihrer besten Freundin gespeichert – einmal oder bei jeder Nachricht neu?"
     ],
     [
      "Welche Angaben gehören eigentlich zum Kunden? Welche zur Rechnung? Welche zum Artikel?",
      "Welche Angaben in der Liste gehören eigentlich zum Kunden, welche zur Rechnung, welche zum Artikel?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Liste behalten und bei Änderungen besser aufpassen.",
      "k": [
       "Das Problem bleibt: Jede Angabe steht mehrmals da. Jede Änderung muss man mehrmals machen.",
       "Das Problem bleibt: Jede Angabe steht mehrfach da, jede Änderung muss mehrfach gemacht werden."
      ]
     },
     {
      "x": [
       "Die Liste aufteilen: Kunden, Rechnungen und Artikel bekommen je eine eigene Tabelle. Jeder Kunde steht nur einmal da. Die Rechnung merkt sich nur seine Nummer.",
       "Die Liste aufteilen: Kunden, Rechnungen und Artikel bekommen je eine eigene Tabelle. Jeder Kunde steht nur einmal da, die Rechnung merkt sich nur seine Nummer."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Tabellen** mit **Primärschlüssel** (zum Beispiel kundennr) und **Fremdschlüssel** (kundennr in der Tabelle rechnung).",
       "Das ist die Idee der Stunde: **Tabellen** mit **Primärschlüssel** (zum Beispiel kundennr) und **Fremdschlüssel** (kundennr in der Tabelle rechnung). So steht jede Angabe nur einmal."
      ]
     },
     {
      "x": "Für jeden Kunden eine eigene Datei anlegen.",
      "k": [
       "Dann liegen die Rechnungen in vielen Dateien. Auswertungen über alle Kunden werden schwer.",
       "Dann sind die Rechnungen auf viele Dateien verteilt – Auswertungen über alle Kunden werden schwierig."
      ]
     },
     {
      "x": "Die alten Zeilen löschen und nur die neueste behalten.",
      "k": [
       "Dann gehen Rechnungen verloren. Die Buchhaltung braucht aber alle.",
       "Dann gehen Rechnungen verloren – die Buchhaltung braucht aber alle."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Doppelt gespeicherte Daten heißen **Redundanz**. Sie führen zu Widersprüchen (**Inkonsistenz**). Die Lösung sind **Tabellen**: Jede Zeile hat einen **Primärschlüssel**, der sie eindeutig macht. Ein **Fremdschlüssel** zeigt auf eine Zeile in einer anderen Tabelle.",
     "Ihre Idee „aufteilen, jede Angabe nur einmal, die Rechnung merkt sich nur die Kundennummer“: Doppelt gespeicherte Daten heißen **Redundanz** und führen zu Widersprüchen (**Inkonsistenz**). Die Lösung sind **Tabellen** (Relationen): Jede Zeile wird über einen **Primärschlüssel** eindeutig erkannt, ein **Fremdschlüssel** verweist auf eine Zeile einer anderen Tabelle."
    ]
   },
   "cdt": {
    "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n}",
    "q": "Welche Daten speichert diese Klasse? Welches Attribut identifiziert einen Kunden eindeutig?",
    "a": "Kundennummer, Firma und Ort. Eindeutig ist die Kundennummer – in der Datenbank heißt das später Primärschlüssel."
   }
  },
  "12.2-E02": {
   "tls": [
    "Die Liste ist zerlegt. Aber wie hängen die Teile zusammen? Herr Okafor will: Das ganze Team versteht den Aufbau, bevor jemand eine Tabelle anlegt. „Ich will auf einem Blatt sehen, welche Dinge wir speichern, welche Angaben sie haben und wie sie zusammenhängen.“",
    "Die Liste ist zerlegt – aber wie hängen die Teile zusammen? Herr Okafor möchte, dass das ganze Team den Aufbau versteht, bevor irgendjemand eine Tabelle anlegt: „Ich will auf einem einzigen Blatt sehen, welche Dinge wir speichern, welche Angaben sie haben und wie sie zusammenhängen.“"
   ],
   "frage": [
    "Bevor gebaut wird, soll das Team den Aufbau verstehen. Wie zeigen wir auf einen Blick: Welche Dinge speichern wir? Welche Angaben haben sie? Wie hängen sie zusammen?",
    "Bevor gebaut wird, soll das ganze Team den Aufbau der Datenbank auf einen Blick verstehen. Wie stellen wir dar, welche Dinge wir speichern, welche Angaben sie haben und wie sie zusammenhängen?"
   ],
   "ideen": [
    "eine Zeichnung wie das Klassendiagramm",
    "Kästen für Kunde und Rechnung",
    "eine Linie zwischen ihnen"
   ],
   "weg": [
    "Wir zeichnen ein ER-Diagramm mit Rechtecken, Ovalen und einer Raute.",
    "Wir zeichnen ein ER-Diagramm in vier Schritten und bestimmen die Kardinalität mit zwei Fragen."
   ],
   "fehler": {
    "x": "Im ER-Diagramm eines Mitschülers steht:",
    "code": "Kunde (n) ──── erhält ──── (1) Rechnung",
    "q": "Stimmt die Kardinalität? Prüfen Sie mit den zwei Fragen.",
    "a": "Nein, sie ist vertauscht. Ein Kunde erhält viele Rechnungen, eine Rechnung geht an genau einen Kunden. Richtig: Kunde (1) ── erhält ── (n) Rechnung."
   },
   "kern": [
    "Ein ER-Diagramm zeigt Dinge, Eigenschaften und Beziehungen.",
    "Das ER-Diagramm zeigt Entitätstypen (Rechteck), Attribute (Oval) und Beziehungen (Raute) mit Kardinalitäten wie 1:n.",
    "Das ER-Modell beschreibt Entitätstypen, Attribute, Beziehungstypen und Kardinalitäten implementierungsunabhängig."
   ],
   "praes": "A4",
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
   "pw": {
    "stolper": {
     "q": [
      "Lesen Sie Herrn Okafors Notiz. Wie viele Rechnungen kann ein Kunde haben? Und wie viele Kunden hat eine Rechnung?",
      "Lesen Sie Herrn Okafors Notiz. Wie viele Rechnungen kann ein Kunde haben – und wie viele Kunden eine Rechnung?"
     ],
     "opts": [
      "Ein Kunde genau eine Rechnung, eine Rechnung genau einen Kunden.",
      "Ein Kunde beliebig viele Rechnungen, eine Rechnung genau einen Kunden.",
      "Ein Kunde keine Rechnung, eine Rechnung viele Kunden.",
      "Beides beliebig viele."
     ],
     "ok": 1,
     "fb": [
      "Ein Kunde kann viele Rechnungen bekommen. Aber jede Rechnung gehört zu genau einem Kunden. Genau das muss der Plan zeigen.",
      "Ein Kunde kann viele Rechnungen bekommen, aber jede Rechnung gehört zu genau einem Kunden. Diese „wie viele zu wie vielen“-Frage muss der Plan zeigen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Man könnte zeichnen: …"
    ],
    "anstoss": [
     [
      "Wie zeichnet man einen Stammbaum oder ein Organigramm? Mit Kästen und Linien?",
      "Wie zeichnet man einen Stammbaum oder ein Organigramm – womit stellt man Personen dar, womit ihre Verbindungen?"
     ],
     [
      "Welche Wörter in der Notiz sind „Dinge“? Welche beschreiben die Dinge? Welche verbinden sie?",
      "Welche Wörter in der Notiz sind „Dinge“, welche beschreiben sie, und welche verbinden sie miteinander?"
     ]
    ],
    "ideen": [
     {
      "x": "Alles in einem langen Text beschreiben.",
      "k": [
       "Geht. Aber niemand sieht auf einen Blick, wie die Teile zusammenhängen.",
       "Geht, aber niemand sieht auf einen Blick, wie die Teile zusammenhängen."
      ]
     },
     {
      "x": [
       "Eine Zeichnung: Kästen für die Dinge, daran ihre Angaben, Linien für die Zusammenhänge. An die Linie schreibt man „1“ und „viele“.",
       "Eine Zeichnung: Kästen für die Dinge, daran ihre Angaben, Linien für die Zusammenhänge – mit „1“ und „viele“ an der Linie."
      ],
      "k": [
       "Das ist die Idee der Stunde: das **ER-Diagramm**. Rechtecke = **Entitätstypen**, Ovale = **Attribute**, Raute = **Beziehung**, dazu 1:n.",
       "Das ist die Idee der Stunde: das **ER-Diagramm**. Rechtecke = **Entitätstypen**, Ovale = **Attribute**, Raute = **Beziehung**, dazu die **Kardinalität** 1:n."
      ]
     },
     {
      "x": "Gleich die Tabellen in der Datenbank anlegen und ausprobieren.",
      "k": [
       "Fehler im Aufbau merkt man dann erst spät. Dann muss man Tabellen wieder umbauen.",
       "Fehler im Aufbau merkt man dann erst spät – und muss Tabellen wieder umbauen."
      ]
     },
     {
      "x": "Eine einzige Tabelle mit allen Spalten aufmalen.",
      "k": [
       "Das wäre wieder die alte Liste mit allen Doppelungen.",
       "Das wäre wieder die alte Liste mit allen Doppelungen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Kästen, Angaben, Linien mit 1 und viele“ heißt **ER-Diagramm**. Rechteck = **Entitätstyp** (Kunde, Rechnung). Oval = **Attribut**. Raute = **Beziehung**. An der Linie steht die **Kardinalität**: 1 Kunde – n Rechnungen (1:n). Der Schlüssel wird unterstrichen.",
     "Ihre Idee „Kästen, Angaben, Linien mit 1 und viele“ heißt **ER-Diagramm** (Entity-Relationship). Rechteck = **Entitätstyp** (Kunde, Rechnung), Oval = **Attribut**, Raute = **Beziehung**, an der Linie die **Kardinalität**: 1 Kunde – n Rechnungen (1:n). Der Schlüssel wird unterstrichen."
    ]
   },
   "cdt": {
    "code": "rechnungsnr | firma                 | ort\n1001        | Bäckerei Sonnenschein | Köln\n1003        | Bäckerei Sonnenschein | Bonn",
    "q": "Was ist hier das Problem? Nennen Sie die Fachbegriffe.",
    "a": "Derselbe Kunde steht zweimal da (Redundanz), und die Orte widersprechen sich (Inkonsistenz)."
   }
  },
  "12.2-E03": {
   "tls": [
    "Herr Okafor zeigt auf Rechnung 1001. Darauf stehen zwei Artikel. Und den Barcode-Scanner gibt es auf vielen Rechnungen. „Wie zeichnen wir das?“, fragt er. Heute lernen Sie die Beziehung n:m kennen.",
    "Herr Okafor zeigt auf Rechnung 1001: Kassensystem und Schulung stehen darauf. Gleichzeitig taucht der Barcode-Scanner auf vielen verschiedenen Rechnungen auf. „Wie bilden wir das im Modell ab – und wo speichern wir, wie viele Stück verkauft wurden?“ Heute vervollständigen Sie das ER-Modell der wheresoft GmbH.",
    "Rechnung und Artikel stehen in einer n:m-Beziehung; die Menge ist ein Attribut der Beziehung. Heute wird das ER-Modell vervollständigt."
   ],
   "frage": [
    "Auf einer Rechnung stehen mehrere Artikel. Ein Artikel steht auf vielen Rechnungen. Wie zeigt das der Plan? Und wo steht, wie viele Stück verkauft wurden?",
    "Auf einer Rechnung stehen mehrere Artikel, und ein Artikel steht auf vielen Rechnungen. Wie bilden wir das im Plan ab – und wo hält der Plan fest, wie viele Stück verkauft wurden?"
   ],
   "ideen": [
    "auf beiden Seiten „viele“",
    "die Menge gehört zur Verbindung",
    "eine Zwischentabelle"
   ],
   "weg": [
    "Wir lernen 1:1, 1:n und n:m und schreiben die Menge an die Beziehung.",
    "Wir unterscheiden 1:1, 1:n und n:m, setzen die Menge als Attribut an die Beziehung und vervollständigen das ER-Modell."
   ],
   "fehler": {
    "x": "Im Modell eines Teams steht:",
    "code": "Artikel (artikelnr, bezeichnung, preis, menge)",
    "q": "Warum ist die Menge hier falsch?",
    "a": "Die Menge hängt davon ab, auf welcher Rechnung der Artikel steht: Auf Rechnung 1001 sind es 2 Stück, auf 1003 vielleicht 5. Sie ist ein Attribut der Beziehung „Rechnung enthält Artikel“, nicht des Artikels."
   },
   "kern": [
    "Rechnung und Artikel: viele zu viele (n:m). Die Menge gehört zur Beziehung.",
    "Zwischen Rechnung und Artikel besteht eine n:m-Beziehung. Die Menge ist ein Attribut der Beziehung, weil sie weder nur zur Rechnung noch nur zum Artikel gehört.",
    "n:m-Beziehungen verknüpfen beliebig viele Entitäten beider Seiten; Attribute, die von beiden abhängen, sind Beziehungsattribute."
   ],
   "praes": "A3",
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
   "pw": {
    "stolper": {
     "q": [
      "Rechnung 1002 enthält 3 Barcode-Scanner. Wozu gehört die Angabe „3 Stück“?",
      "Rechnung 1002 enthält 3 Barcode-Scanner. Wozu gehört die Angabe „3 Stück“?"
     ],
     "opts": [
      "nur zum Artikel Barcode-Scanner",
      "nur zur Rechnung 1002",
      "zur Verbindung von Rechnung 1002 und Barcode-Scanner",
      "zum Kunden"
     ],
     "ok": 2,
     "fb": [
      "Die 3 gilt nur für den Scanner auf genau dieser Rechnung. Auf Rechnung 1004 ist es 1 Stück. Die Menge gehört also zu beiden zusammen.",
      "Die 3 gilt nur für den Scanner auf genau dieser Rechnung – auf Rechnung 1004 ist es 1 Stück. Die Menge gehört also zu beiden zusammen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Die Menge gehört …, weil …"
    ],
    "anstoss": [
     [
      "Ein Stundenplan: Eine Klasse hat viele Lehrkräfte. Eine Lehrkraft hat viele Klassen. Wo steht, welches Fach?",
      "Denken Sie an einen Stundenplan: Eine Klasse hat viele Lehrkräfte, eine Lehrkraft viele Klassen. Wo steht dann, welches Fach unterrichtet wird?"
     ],
     [
      "Wie viele Artikel kann eine Rechnung haben? Auf wie vielen Rechnungen kann ein Artikel stehen?",
      "Wie viele Artikel kann eine Rechnung haben – und auf wie vielen Rechnungen kann ein Artikel stehen?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Menge als Angabe des Artikels speichern.",
      "k": [
       "Dann hätte der Scanner überall dieselbe Menge. Auf 1002 sind es aber 3, auf 1004 nur 1.",
       "Dann hätte der Barcode-Scanner überall dieselbe Menge – auf 1002 sind es aber 3, auf 1004 nur 1."
      ]
     },
     {
      "x": [
       "Rechnung und Artikel als „viele zu viele“ verbinden. Die Menge kommt an diese Verbindung.",
       "Die Verbindung zwischen Rechnung und Artikel als „viele zu viele“ zeichnen und die Menge an diese Verbindung schreiben."
      ],
      "k": [
       "Das ist die Idee der Stunde: eine **n:m-Beziehung** mit dem **Beziehungsattribut** menge.",
       "Das ist die Idee der Stunde: eine **n:m-Beziehung** mit dem **Beziehungsattribut** menge."
      ]
     },
     {
      "x": "In der Rechnung Spalten artikel1, artikel2, artikel3 vorsehen.",
      "k": [
       "Was ist bei vier Artikeln? Und viele Felder bleiben leer.",
       "Und bei vier Artikeln? Außerdem bleiben viele Felder leer."
      ]
     },
     {
      "x": "Die Menge als Angabe der Rechnung speichern.",
      "k": [
       "Eine Rechnung hat mehrere Artikel mit verschiedenen Mengen. Eine Zahl reicht nicht.",
       "Eine Rechnung hat mehrere Artikel mit verschiedenen Mengen – eine einzige Zahl reicht nicht."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "„Viele zu viele, die Menge an die Verbindung“ heißt **n:m-Beziehung** mit **Beziehungsattribut**. Eine Rechnung enthält n Artikel. Ein Artikel steht auf m Rechnungen. Die Menge hängt von beiden ab. Darum steht sie an der Raute.",
     "Ihre Idee „viele zu viele, die Menge an die Verbindung“ heißt **n:m-Beziehung** mit **Beziehungsattribut**: Eine Rechnung enthält n Artikel, ein Artikel steht auf m Rechnungen. Die Menge hängt von beiden ab und steht deshalb an der Raute."
    ]
   },
   "cdt": {
    "code": "Kunde (1) ─── erhält ─── (n) Rechnung",
    "q": "Lesen Sie die Kardinalität in beide Richtungen.",
    "a": "Ein Kunde erhält viele Rechnungen. Eine Rechnung geht an genau einen Kunden."
   }
  },
  "12.2-E04": {
   "tls": [
    "Das ER-Modell ist fertig. Aber ein Datenbanksystem kennt keine Rauten und Ovale. Es kennt nur Tabellen. „Wie wird aus unserer Zeichnung eine Datenbank?“, fragt Herr Okafor. „Jede Linie im Bild soll auch in den Tabellen erhalten bleiben.“",
    "Das ER-Modell ist fertig – doch ein Datenbanksystem kennt keine Rauten und Ovale, sondern nur **Tabellen**. „Wie wird aus unserer Zeichnung eine Datenbank?“, fragt Herr Okafor. „Und zwar so, dass jede Linie im Bild auch in den Tabellen erhalten bleibt.“"
   ],
   "frage": [
    "Eine Datenbank kennt nur Tabellen. Wie werden aus der Zeichnung Tabellen? Und kein Zusammenhang darf verloren gehen.",
    "Ein Datenbanksystem kennt nur Tabellen. Wie wird aus Rechtecken, Ovalen und Rauten ein Satz von Tabellen – ohne dass ein Zusammenhang verloren geht?"
   ],
   "ideen": [
    "jeder Kasten wird eine Tabelle",
    "die Linien werden Schlüssel",
    "für n:m eine eigene Tabelle"
   ],
   "weg": [
    "Wir benutzen drei Regeln.",
    "Wir wenden drei Regeln an: Entitätstyp → Tabelle, 1:n → Fremdschlüssel auf der n-Seite, n:m → eigene Tabelle."
   ],
   "fehler": {
    "x": "Ein Mitschüler hat übersetzt:",
    "code": "kunde (kundennr, firma, ort, ↑rechnungsnr)\nrechnung (rechnungsnr, datum, status)",
    "q": "Was ist falsch?",
    "a": "Bei 1:n wandert der Schlüssel zur n-Seite. Ein Kunde hat viele Rechnungen, also gehört `↑kundennr` in die Tabelle rechnung, nicht `rechnungsnr` in die Tabelle kunde."
   },
   "kern": [
    "Jedes Ding wird eine Tabelle. Bei 1:n kommt ein Fremdschlüssel dazu. n:m wird eine eigene Tabelle.",
    "Regel 1: Jeder Entitätstyp wird eine Tabelle. Regel 2: Bei 1:n wandert der Primärschlüssel der 1-Seite als Fremdschlüssel zur n-Seite. Regel 3: Eine n:m-Beziehung wird eine eigene Tabelle mit zusammengesetztem Schlüssel.",
    "Abbildungsregeln: Entitätstypen werden Relationen; 1:n über Fremdschlüssel auf der n-Seite; n:m über eine Zwischenrelation mit zusammengesetztem Primärschlüssel."
   ],
   "praes": "A4",
   "erkunden": [
    "Was wird aus einem Rechteck? Was wird aus der Raute zwischen Rechnung und Artikel?",
    "Überlegen Sie: Was wird aus einem Entitätstyp, was aus einer 1:n-, was aus einer n:m-Beziehung?",
    "Formulieren Sie Hypothesen zur Abbildung von Entitätstypen sowie 1:n- und n:m-Beziehungen."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Rechnung und Artikel sind n:m verbunden. Ein Kollege schreibt die artikelnr in die Tabelle rechnung. Was passiert bei Rechnung 1001 mit drei Artikeln?",
      "Rechnung und Artikel stehen in einer n:m-Beziehung. Ein Kollege speichert die artikelnr in der Tabelle rechnung. Was passiert bei Rechnung 1001 mit drei Artikeln?"
     ],
     "opts": [
      "Alles passt in eine Zeile.",
      [
       "Es passt nur ein Artikel pro Rechnung. Oder die Rechnung steht dreimal da.",
       "Es passt nur ein Artikel pro Rechnung – oder die Rechnung steht dreimal da."
      ],
      "Der Artikel wird gelöscht.",
      "Die Datenbank erweitert die Spalte selbst."
     ],
     "ok": 1,
     "fb": [
      "In ein Feld passt nur ein Wert. Für drei Artikel braucht man drei Zeilen. Dann steht die Rechnung wieder mehrmals da. Für n:m reicht ein Fremdschlüssel nicht.",
      "In ein Feld passt nur ein Wert. Für drei Artikel bräuchte man drei Zeilen – dann stünde die Rechnung wieder mehrfach da. Für n:m reicht ein Fremdschlüssel nicht."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Aus jedem … wird …"
    ],
    "anstoss": [
     [
      "Bei 1:n: Wo merkt man sich die Verbindung besser? Beim einen Kunden oder bei jeder seiner Rechnungen?",
      "Bei 1:n: Wo merkt man sich die Verbindung besser – beim einen Kunden oder bei jeder seiner Rechnungen?"
     ],
     [
      "Die Verbindung hat selbst eine Angabe: die Menge. Wo könnte sie wohnen?",
      "Wenn eine Verbindung selbst eine Angabe hat (die Menge): Wo könnte sie „wohnen“?"
     ]
    ],
    "ideen": [
     {
      "x": "Alles wieder in eine Tabelle schreiben.",
      "k": [
       "Dann sind die Doppelungen zurück. Genau die wollten wir loswerden.",
       "Dann ist die Redundanz zurück – genau die wollten wir loswerden."
      ]
     },
     {
      "x": [
       "Aus jedem Rechteck eine Tabelle machen. Bei 1:n die Nummer der 1-Seite in die n-Seite schreiben. Für n:m eine eigene Tabelle dazwischen anlegen.",
       "Aus jedem Rechteck eine Tabelle machen; bei 1:n die Nummer der 1-Seite in die n-Seite schreiben; für n:m eine eigene Tabelle dazwischen anlegen."
      ],
      "k": [
       "Das ist die Idee der Stunde: die drei **Abbildungsregeln** ins **Relationenmodell**, mit **Fremdschlüsseln** und der Zwischentabelle rechnungsposition.",
       "Das ist die Idee der Stunde: die drei **Abbildungsregeln** ins **Relationenmodell**, mit **Fremdschlüsseln** und der Zwischentabelle rechnungsposition."
      ]
     },
     {
      "x": "Bei 1:n die Rechnungsnummern beim Kunden speichern.",
      "k": [
       "Ein Kunde hat viele Rechnungen. Mehrere Nummern passen nicht in ein Feld. Der Fremdschlüssel gehört auf die n-Seite.",
       "Ein Kunde hat viele Rechnungen – mehrere Nummern passen nicht in ein Feld. Der Fremdschlüssel gehört auf die n-Seite."
      ]
     },
     {
      "x": "Für jede Beziehung immer eine eigene Tabelle.",
      "k": [
       "Bei 1:n ist das nicht nötig. Ein Fremdschlüssel reicht. Eigene Tabellen braucht man für n:m.",
       "Bei 1:n ist das unnötig – ein Fremdschlüssel reicht. Eigene Tabellen braucht man für n:m."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Aus Ihrer Idee werden drei Regeln: 1. Jeder **Entitätstyp** wird eine Tabelle. 2. Bei **1:n** kommt der Schlüssel der 1-Seite als **Fremdschlüssel** in die n-Seite (kundennr in rechnung). 3. Eine **n:m**-Beziehung wird eine eigene Tabelle (rechnungsposition). Ihr Schlüssel besteht aus beiden Fremdschlüsseln. Die Menge kommt mit hinein.",
     "Ihre Idee wird zu drei Regeln: 1. Jeder **Entitätstyp** wird eine Tabelle. 2. Bei **1:n** wandert der Primärschlüssel der 1-Seite als **Fremdschlüssel** in die n-Seite (kundennr in rechnung). 3. Eine **n:m**-Beziehung wird eine eigene Tabelle (rechnungsposition) mit **zusammengesetztem Primärschlüssel** aus beiden Fremdschlüsseln – das Beziehungsattribut menge kommt mit hinein."
    ]
   },
   "cdt": {
    "code": "Rechnung (n) ─── enthält ─── (m) Artikel\nBeziehungsattribut: menge",
    "q": "Warum ist die Menge ein Attribut der Beziehung?",
    "a": "Die Menge hängt davon ab, welcher Artikel auf welcher Rechnung steht. Sie gehört weder nur zur Rechnung noch nur zum Artikel."
   }
  },
  "12.2-E05": {
   "tls": [
    "Ein Praktikant hat alle Rechnungsdaten in eine einzige große Tabelle geschrieben. „Dann sieht man alles auf einen Blick“, sagt er. In der Spalte artikel stehen ganze Sätze. Herr Okafor schüttelt den Kopf: „So kommt mir keine Tabelle in die Datenbank. Wir prüfen sie Schritt für Schritt.“",
    "Ein Praktikant hat alle Rechnungsdaten in eine einzige große Tabelle geschrieben – „damit man alles auf einen Blick sieht“. In der Spalte artikel stehen ganze Sätze. Herr Okafor schüttelt den Kopf: „So kommt mir keine Tabelle in die Datenbank. Wir prüfen sie Schritt für Schritt.“"
   ],
   "frage": [
    "Die Tabelle des Praktikanten sieht übersichtlich aus. Aber taugt sie für die Datenbank? Wie prüft man eine Tabelle Schritt für Schritt? Und wie macht man sie besser?",
    "Die Tabelle des Praktikanten sieht übersichtlich aus – aber taugt sie für die Datenbank? Wie prüft man eine Tabelle Schritt für Schritt, und wie bringt man sie in Ordnung?"
   ],
   "ideen": [
    "eine Checkliste",
    "nachsehen, ob etwas doppelt vorkommt",
    "fragen, wovon eine Spalte abhängt"
   ],
   "weg": [
    "Wir prüfen die Tabelle mit drei Normalformen.",
    "Wir prüfen die Tabelle Stufe für Stufe: 1NF (ein Wert pro Feld), 2NF (alles hängt vom ganzen Schlüssel ab), 3NF (nichts hängt von einem Nichtschlüssel ab)."
   ],
   "fehler": {
    "x": "Ein Team behauptet, diese Tabelle sei in der 3. Normalform:",
    "code": "rechnungsposition (rechnungsnr, artikelnr, menge, bezeichnung, preis)\nPrimärschlüssel: (rechnungsnr, artikelnr)",
    "q": "Welche Normalform ist verletzt?",
    "a": "Die 2. Normalform: `bezeichnung` und `preis` hängen nur von `artikelnr` ab, also nur von einem Teil des Schlüssels. Sie gehören in die Tabelle artikel."
   },
   "kern": [
    "1NF: ein Wert pro Feld. 2NF: alles hängt vom ganzen Schlüssel ab. 3NF: nichts hängt von einem Nichtschlüssel ab.",
    "Normalisierung beseitigt Redundanz: 1NF verlangt atomare Werte, 2NF volle Abhängigkeit vom Schlüssel, 3NF keine transitiven Abhängigkeiten.",
    "Die Normalformen 1NF bis 3NF sichern atomare Attribute, volle funktionale Abhängigkeit vom Primärschlüssel und das Fehlen transitiver Abhängigkeiten."
   ],
   "praes": "A5",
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
   "pw": {
    "stolper": {
     "q": [
      "In der Spalte artikel steht: „3 Kassensystem Start 350.00 (1 Stück), 4 Schulung (1 Tag) 680.00 (2 Stück)“. Herr Okafor will wissen: Wie viele Schulungstage wurden verkauft? Was ist das Problem?",
      "In der Spalte artikel steht „3 Kassensystem Start 350.00 (1 Stück), 4 Schulung (1 Tag) 680.00 (2 Stück)“. Herr Okafor will wissen, wie viele Schulungstage insgesamt verkauft wurden. Was ist das Problem?"
     ],
     "opts": [
      "Keins. Man zählt die Zahlen in Klammern.",
      [
       "In einem Feld stecken viele Angaben. Die Datenbank kann die Menge nicht einzeln auswerten.",
       "In einem Feld stecken mehrere Angaben – die Datenbank kann die Menge nicht einzeln auswerten."
      ],
      "Die Preise sind falsch.",
      "Die Tabelle hat zu wenige Zeilen."
     ],
     "ok": 1,
     "fb": [
      "Ein Feld mit vielen Angaben kann man nicht sortieren, filtern oder zusammenzählen. Jede Angabe braucht ihr eigenes Feld.",
      "Ein Feld mit vielen Angaben kann man weder sortieren noch filtern noch zusammenzählen. Jede Angabe braucht ihr eigenes Feld."
     ]
    },
    "start": [
     "Ich würde zuerst prüfen, ob …",
     "Man müsste …, damit …"
    ],
    "anstoss": [
     [
      "Welche Angaben hängen nur vom Kunden ab? Stehen sie trotzdem bei jeder Rechnung?",
      "Welche Angaben in der Tabelle hängen nur vom Kunden ab – und stehen trotzdem bei jeder Rechnung?"
     ],
     [
      "Was müsste man ändern, wenn der Preis der Schulung sich ändert?",
      "Was müsste man alles ändern, wenn sich der Preis der Schulung ändert?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Tabelle lassen und bei Auswertungen von Hand zählen.",
      "k": [
       "Dann rechnet wieder ein Mensch. Und die Doppelungen bleiben.",
       "Dann rechnet wieder ein Mensch – und die Doppelungen bleiben."
      ]
     },
     {
      "x": [
       "In drei Schritten prüfen: Steht in jedem Feld nur ein Wert? Hängt jede Spalte vom ganzen Schlüssel ab? Hängt eine Spalte nur an einer anderen Spalte, die kein Schlüssel ist? Dann passend aufteilen.",
       "In drei Schritten prüfen: Steht in jedem Feld nur ein Wert? Hängt jede Spalte vom ganzen Schlüssel ab? Hängt eine Spalte nur von einer anderen Nicht-Schlüssel-Spalte ab? Dann passend aufteilen."
      ],
      "k": [
       "Das ist die Idee der Stunde: die **Normalformen** 1NF, 2NF und 3NF als Prüfschritte.",
       "Das ist die Idee der Stunde: die **Normalformen** 1NF, 2NF und 3NF als Prüfschritte."
      ]
     },
     {
      "x": "Die Spalte artikel einfach löschen.",
      "k": [
       "Dann fehlen die Artikel ganz. Die Rechnung hätte keinen Inhalt mehr.",
       "Dann fehlen die Artikel ganz – die Rechnung hätte keinen Inhalt mehr."
      ]
     },
     {
      "x": "Für jeden Artikel eine neue Spalte anlegen: artikel1, artikel2 …",
      "k": [
       "Wie viele Spalten braucht man? Viele bleiben leer. Auswertungen werden umständlich.",
       "Wie viele Spalten braucht man? Viele bleiben leer, und Auswertungen werden umständlich."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Prüfschritte heißen **Normalformen**. **1NF**: In jedem Feld steht genau ein Wert. **2NF**: Jede Spalte hängt vom ganzen Schlüssel ab. **3NF**: Keine Spalte hängt nur an einer anderen Spalte, die kein Schlüssel ist (zum Beispiel der Ort an der PLZ). Verstößt eine Tabelle dagegen, teilt man sie auf.",
     "Ihre Prüfschritte heißen **Normalformen**: **1NF** – jedes Feld enthält genau einen Wert (atomar). **2NF** – jede Nichtschlüsselspalte hängt vom ganzen Schlüssel ab, nicht nur von einem Teil. **3NF** – keine Nichtschlüsselspalte hängt von einer anderen Nichtschlüsselspalte ab (zum Beispiel der Ort von der PLZ). Wer gegen eine Regel verstößt, teilt die Tabelle auf."
    ]
   },
   "cdt": {
    "code": "rechnung (rechnungsnr, datum, ↑kundennr)",
    "q": "Was ist Primärschlüssel, was Fremdschlüssel? Woher kommt der Fremdschlüssel?",
    "a": "Primärschlüssel: `rechnungsnr` (unterstrichen). Fremdschlüssel: `kundennr` (Pfeil); er verweist auf die Tabelle kunde (Regel: bei 1:n wandert der Schlüssel zur n-Seite)."
   }
  },
  "12.2-A5": {
   "tls": [
    "Heute ist Abnahme. Die Schulungsabteilung braucht eine Datenbank. Sie bekommen die Beschreibung und machen den Entwurf allein. Herr Okafor prüft ihn mit seiner Liste.",
    "Heute ist Abnahme: Frau Demir aus der Schulungsabteilung braucht eine Datenbank für Schulungen, Termine und Teilnehmende. Sie erhalten ihre Beschreibung und erstellen den Entwurf selbstständig – vom ER-Modell bis zu den Tabellen in der dritten Normalform. Herr Okafor prüft ihn mit seiner Checkliste und stellt Rückfragen.",
    "Abnahme: Für die Schulungsverwaltung ist eigenständig ein vollständiger Datenbankentwurf (ER-Modell, Relationenmodell, 3NF) zu erstellen und gegenüber dem Auftraggeber zu begründen."
   ],
   "frage": [
    "Schaffen Sie den Entwurf allein?",
    "Schaffen Sie den ganzen Entwurf allein aus einer Situationsbeschreibung?",
    "Lässt sich der Entwurfsprozess eigenständig anwenden?"
   ],
   "ideen": [
    "in fünf Schritten vorgehen wie gelernt",
    "mit der Checkliste prüfen"
   ],
   "weg": [
    "Wir planen in fünf Schritten und prüfen mit der Checkliste.",
    "Wir gehen die fünf Schritte des Entwurfs und prüfen das Ergebnis mit der Checkliste."
   ],
   "fehler": {
    "x": "Ein Entwurf:",
    "code": "kunde (kundennr, firma, terminnr, teilnehmerzahl)",
    "q": "Was ist hier falsch?",
    "a": "Die Beziehung Kunde–Termin ist n:m. Sie braucht eine eigene Tabelle buchung (↑terminnr, ↑kundennr, teilnehmerzahl). In kunde könnte nur ein Termin stehen."
   },
   "kern": [
    "Ein guter Entwurf speichert jede Angabe nur einmal. So können sich die Daten nicht widersprechen.",
    "Ein normalisierter Entwurf ist redundanzfrei; deshalb bleiben die Daten auch nach Änderungen konsistent."
   ],
   "praes": "A4",
   "cdt": {
    "code": "position (rechnungsnr, artikelnr, menge, bezeichnung)",
    "q": "Ist die Tabelle in der 2. Normalform? Begründen Sie.",
    "a": "Nein. `bezeichnung` hängt nur von `artikelnr` ab, also nur von einem Teil des Schlüssels. Sie gehört in die Tabelle artikel."
   }
  },
  "12.2-E07": {
   "tls": [
    "Jetzt wird gebaut. Sie öffnen das SQL-Labor. Das Relationenmodell liegt neben Ihnen. Herr Okafor sagt: „Die Datenbank muss falsche Daten selbst abweisen. Eine Rechnung für einen Kunden, den es nicht gibt, darf gar nicht erst hinein.“",
    "Jetzt wird gebaut: Sie öffnen das SQL-Labor im Browser, das Relationenmodell liegt neben Ihnen. Herr Okafor stellt eine Bedingung: „Die Datenbank muss falsche Daten selbst abweisen. Eine Rechnung für einen Kunden, den es gar nicht gibt, darf nicht hineinkommen – egal, wer gerade tippt.“"
   ],
   "frage": [
    "Das Relationenmodell steht auf Papier. Wie wird daraus eine echte Datenbank? Sie soll falsche Einträge gar nicht erst annehmen.",
    "Das Relationenmodell steht auf Papier. Wie entsteht daraus eine echte Datenbank, die falsche Einträge – etwa eine Rechnung für einen Kunden, den es nicht gibt – gar nicht erst annimmt?"
   ],
   "ideen": [
    "dem Datenbanksystem Befehle geben",
    "für jede Tabelle einen Befehl",
    "Datentypen festlegen"
   ],
   "weg": [
    "Wir schreiben CREATE-Befehle im SQL-Labor.",
    "Wir schreiben `CREATE DATABASE` und `CREATE TABLE` mit Datentypen, Primär- und Fremdschlüsseln – in der richtigen Reihenfolge."
   ],
   "fehler": {
    "x": "Diese Anweisung meldet einen Syntaxfehler:",
    "code": "CREATE TABLE kunde (\n  kundennr INTEGER PRIMARY KEY,\n  firma VARCHAR(60),\n  ort VARCHAR(40),\n);",
    "q": "Wo steckt der Fehler?",
    "a": "Nach der letzten Spalte `ort VARCHAR(40)` darf kein Komma stehen."
   },
   "kern": [
    "CREATE TABLE legt eine Tabelle an. Schlüssel nicht vergessen.",
    "Mit CREATE TABLE legt man Tabellen mit Datentypen an; PRIMARY KEY und FOREIGN KEY sichern die Beziehungen. Tabellen, auf die verwiesen wird, kommen zuerst.",
    "DDL-Anweisungen definieren das Schema; Integritätsbedingungen (PRIMARY KEY, FOREIGN KEY) sichern Entitäts- und referenzielle Integrität."
   ],
   "praes": "A4",
   "erkunden": [
    "Schauen Sie auf das Relationenmodell. Welche Tabelle muss zuerst angelegt werden? Warum?",
    "In welcher Reihenfolge müssen die vier Tabellen angelegt werden? Begründen Sie mit den Fremdschlüsseln.",
    "Leiten Sie aus den Fremdschlüsselbeziehungen die Reihenfolge der Tabellenerstellung ab."
   ],
   "pw": {
    "stolper": {
     "q": [
      "In welcher Reihenfolge legt man die Tabellen an? Jeder Fremdschlüssel soll auf eine Tabelle zeigen, die es schon gibt.",
      "In welcher Reihenfolge müssen die Tabellen angelegt werden, damit jeder Fremdschlüssel auf eine Tabelle zeigt, die es schon gibt?"
     ],
     "opts": [
      "rechnungsposition, rechnung, kunde, artikel",
      "zuerst kunde und artikel, dann rechnung, dann rechnungsposition",
      "egal, die Datenbank sortiert selbst",
      "rechnung zuerst"
     ],
     "ok": 1,
     "fb": [
      "Ein Fremdschlüssel zeigt auf eine andere Tabelle. Die muss es schon geben. Also: zuerst kunde und artikel. Dann rechnung (zeigt auf kunde). Zuletzt rechnungsposition (zeigt auf rechnung und artikel).",
      "Ein Fremdschlüssel verweist auf eine andere Tabelle – die muss es schon geben. Also zuerst kunde und artikel, dann rechnung (verweist auf kunde), zuletzt rechnungsposition (verweist auf rechnung und artikel)."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Für jede Tabelle …"
    ],
    "anstoss": [
     [
      "Was muss die Datenbank über jede Spalte wissen? Den Namen? Die Art der Werte?",
      "Was muss die Datenbank über jede Spalte wissen – nur den Namen oder auch die Art der Werte?"
     ],
     [
      "Wie erfährt die Datenbank: kundennr in rechnung muss auf einen echten Kunden zeigen?",
      "Wie erfährt die Datenbank, dass kundennr in rechnung auf einen echten Kunden zeigen muss?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Tabellen in der Tabellenkalkulation anlegen.",
      "k": [
       "Dort prüft niemand die Schlüssel. Eine Rechnung für Kunde 999 wäre möglich.",
       "Dort prüft niemand die Schlüssel – eine Rechnung für Kunde 999 wäre möglich."
      ]
     },
     {
      "x": [
       "Jede Tabelle mit einem Befehl anlegen: Spalten mit Datentyp, dazu Primär- und Fremdschlüssel. In der richtigen Reihenfolge.",
       "Jede Tabelle mit einem Befehl anlegen: Spalten mit Datentyp, dazu Primär- und Fremdschlüssel – in der richtigen Reihenfolge."
      ],
      "k": [
       "Das ist die Idee der Stunde: SQL mit `CREATE DATABASE` und `CREATE TABLE … PRIMARY KEY … FOREIGN KEY … REFERENCES …`.",
       "Das ist die Idee der Stunde: **SQL-DDL** mit `CREATE DATABASE` und `CREATE TABLE … PRIMARY KEY … FOREIGN KEY … REFERENCES …`."
      ]
     },
     {
      "x": "Erst Daten eintragen, die Schlüssel später ergänzen.",
      "k": [
       "Dann können vorher schon falsche Daten hineinkommen.",
       "Dann können vorher schon falsche Daten hineinrutschen."
      ]
     },
     {
      "x": "Alle Spalten als Text anlegen. Das passt immer.",
      "k": [
       "Dann kann die Datenbank nicht rechnen. Und sie prüft nicht, ob ein Preis eine Zahl ist.",
       "Dann kann die Datenbank weder rechnen noch prüfen, ob ein Preis eine Zahl ist."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Idee heißt **CREATE TABLE**: `CREATE TABLE kunde (kundennr INT PRIMARY KEY, firma VARCHAR(50), …);`. Jede Spalte bekommt einen **Datentyp**. Der **PRIMARY KEY** macht jede Zeile eindeutig. `FOREIGN KEY (kundennr) REFERENCES kunde(kundennr)` sorgt dafür: Es gibt nur Verweise auf echte Kunden.",
     "Ihre Idee heißt **CREATE TABLE**: `CREATE TABLE kunde (kundennr INT PRIMARY KEY, firma VARCHAR(50), …);`. Jede Spalte bekommt einen **Datentyp**, der **PRIMARY KEY** macht jede Zeile eindeutig, und `FOREIGN KEY (kundennr) REFERENCES kunde(kundennr)` sorgt dafür, dass nur Verweise auf echte Kunden möglich sind."
    ]
   },
   "cdt": {
    "code": "kunde (kundennr, firma, ort)\nrechnung (rechnungsnr, datum, ↑kundennr)",
    "q": "Welche Tabelle muss zuerst angelegt werden? Warum?",
    "a": "Zuerst kunde. Der Fremdschlüssel in rechnung verweist auf kunde; die Tabelle muss also schon existieren."
   }
  },
  "12.2-E08": {
   "tls": [
    "Die Tabellen sind leer. Heute füllen Sie sie. Ein neuer Kunde kommt dazu. Ein Kunde zieht um. Eine Rechnung wird storniert. Herr Okafor sagt: „Vorsicht! In der Datenbank gibt es keine Rückgängig-Taste.“",
    "Die Tabellen stehen, sind aber noch leer. Heute kommt Leben hinein: Ein neuer Kunde wird erfasst, ein anderer zieht um, eine Rechnung wird storniert. Herr Okafor mahnt zur Vorsicht: „In der Datenbank gibt es keine Rückgängig-Taste.“"
   ],
   "frage": [
    "Ein neuer Kunde, ein Umzug, ein Storno: Wie tragen wir Daten ein? Wie ändern und löschen wir sie – ohne aus Versehen zu viel zu treffen?",
    "Ein neuer Kunde, ein Umzug, ein Storno: Wie tragen wir Daten ein, ändern und löschen sie – ohne aus Versehen zu viel zu treffen?"
   ],
   "ideen": [
    "genau sagen, welcher Datensatz gemeint ist",
    "über die Kundennummer auswählen",
    "erst prüfen, dann ändern"
   ],
   "weg": [
    "Wir benutzen INSERT, UPDATE und DELETE.",
    "Wir nutzen INSERT, UPDATE und DELETE – UPDATE und DELETE immer mit WHERE – und beobachten, wie die Schlüssel Fehler verhindern."
   ],
   "fehler": {
    "x": "Die Bäckerei Sonnenschein ist nach Essen gezogen. Eine Kollegin schreibt:",
    "code": "UPDATE kunde SET ort = 'Essen';",
    "q": "Was passiert?",
    "a": "Ohne WHERE ändert UPDATE alle Zeilen: Jetzt sitzen alle Kunden in Essen. Richtig: `UPDATE kunde SET ort = 'Essen' WHERE kundennr = 101;`"
   },
   "kern": [
    "INSERT fügt ein, UPDATE ändert, DELETE löscht. Immer mit WHERE.",
    "INSERT fügt Zeilen ein, UPDATE ändert und DELETE löscht sie; ohne WHERE betreffen UPDATE und DELETE alle Zeilen. Schlüssel lehnen doppelte oder verwaiste Einträge ab.",
    "DML-Anweisungen verändern den Datenbestand; WHERE begrenzt die betroffenen Tupel, Integritätsbedingungen verhindern inkonsistente Zustände."
   ],
   "praes": "A4",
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
   "pw": {
    "stolper": {
     "q": [
      "Ein Kollege will den Umzug der Bäckerei eintragen. Er sagt der Datenbank nur: „Setze den Ort auf Bonn.“ Was passiert?",
      "Ein Kollege will den Umzug der Bäckerei eintragen und sagt der Datenbank nur: „Setze den Ort auf Bonn.“ Was passiert?"
     ],
     "opts": [
      "Nur die Bäckerei wohnt jetzt in Bonn.",
      [
       "Alle Kunden wohnen jetzt in Bonn. Es fehlte, welcher Kunde gemeint ist.",
       "Alle Kunden wohnen jetzt in Bonn – es fehlte, welcher Kunde gemeint ist."
      ],
      "Nichts.",
      "Die Datenbank fragt nach."
     ],
     "ok": 1,
     "fb": [
      "Sagt man nicht, welche Zeile gemeint ist, ändert die Datenbank alle Zeilen. Beim Ändern und Löschen muss man immer genau sagen, welche Zeilen betroffen sind.",
      "Ohne Angabe, welche Zeile gemeint ist, ändert die Datenbank alle Zeilen. Bei jedem Ändern und Löschen muss man genau sagen, welche Zeilen betroffen sind."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Beim Ändern muss man …"
    ],
    "anstoss": [
     [
      "Wie schreibt man einen Brief, damit er genau bei einer Person ankommt?",
      "Wie adressiert man einen Brief, damit er genau bei einer einzigen Person ankommt?"
     ],
     [
      "Woran erkennt die Datenbank eindeutig die Bäckerei Sonnenschein?",
      "Woran erkennt die Datenbank eindeutig die Bäckerei Sonnenschein?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Daten direkt in der Tabellenansicht überschreiben.",
      "k": [
       "Geht bei einer Zeile. Bei vielen Änderungen ist es langsam, und man kann sich verklicken.",
       "Geht bei einer Zeile – bei vielen Änderungen ist es langsam, und man kann sich verklicken."
      ]
     },
     {
      "x": [
       "Drei Befehle: neue Zeilen einfügen, bestimmte Zeilen ändern, bestimmte Zeilen löschen. Beim Ändern und Löschen immer genau sagen, welche – zum Beispiel über die Kundennummer.",
       "Drei verschiedene Befehle: neue Zeilen einfügen, bestimmte Zeilen ändern, bestimmte Zeilen löschen – beim Ändern und Löschen immer genau angeben, welche (zum Beispiel über die Kundennummer)."
      ],
      "k": [
       "Das ist die Idee der Stunde: **INSERT INTO**, **UPDATE … SET … WHERE** und **DELETE FROM … WHERE**. Das `WHERE` begrenzt die Zeilen.",
       "Das ist die Idee der Stunde: **INSERT INTO**, **UPDATE … SET … WHERE** und **DELETE FROM … WHERE**. Das `WHERE` begrenzt die betroffenen Zeilen."
      ]
     },
     {
      "x": "Bei einer Änderung die ganze Tabelle löschen und neu anlegen.",
      "k": [
       "Viel zu riskant. Dabei gehen leicht Daten verloren.",
       "Viel zu riskant – dabei gehen leicht Daten verloren."
      ]
     },
     {
      "x": "Beim Storno nur die Rechnung löschen. Ihre Positionen bleiben stehen.",
      "k": [
       "Dann zeigen Positionen auf eine Rechnung, die es nicht mehr gibt. Ist die Prüfung der Fremdschlüssel an, lehnt die Datenbank das ab. Darum: erst die Positionen, dann die Rechnung.",
       "Dann zeigen Positionen auf eine Rechnung, die es nicht mehr gibt. Ist die Fremdschlüsselprüfung eingeschaltet, lehnt die Datenbank das sogar ab. Darum: erst die Positionen, dann die Rechnung löschen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "`INSERT INTO kunde VALUES (…)` fügt ein. `UPDATE kunde SET ort = 'Bonn' WHERE kundennr = 101` ändert. `DELETE FROM rechnung WHERE rechnungsnr = 1009` löscht. Ohne `WHERE` trifft UPDATE oder DELETE **alle** Zeilen.",
     "Ihre Idee heißt **Datenmanipulation** (DML): `INSERT INTO kunde VALUES (…)` fügt ein, `UPDATE kunde SET ort = 'Bonn' WHERE kundennr = 101` ändert, `DELETE FROM rechnung WHERE rechnungsnr = 1009` löscht. Ohne `WHERE` trifft UPDATE oder DELETE **alle** Zeilen."
    ]
   },
   "cdt": {
    "code": "CREATE TABLE kunde (\n  kundennr INTEGER PRIMARY KEY,\n  firma VARCHAR(60),\n  ort VARCHAR(40)\n);",
    "q": "Erklären Sie jede Zeile.",
    "a": "Tabelle kunde wird angelegt. `kundennr` ist eine ganze Zahl und Primärschlüssel, `firma` und `ort` sind Texte mit höchstens 60 bzw. 40 Zeichen."
   }
  },
  "12.2-E09": {
   "tls": [
    "Die Datenbank ist gefüllt. Jetzt kommen Fragen. Der Vertrieb fragt: „Welche Kunden sitzen in Köln?“ Die Buchhaltung fragt: „Welche Rechnungen sind offen?“ Der Einkauf sucht Artikel unter 200 Euro. Jede Abteilung will nur sehen, was sie braucht.",
    "Die Datenbank ist gefüllt – und die Abteilungen haben Fragen: Der Vertrieb möchte wissen, welche Kunden in Köln sitzen. Die Buchhaltung braucht alle offenen Rechnungen. Der Einkauf sucht Artikel unter 200 Euro. Jede Abteilung will genau das sehen, was sie braucht – nicht mehr."
   ],
   "frage": [
    "Der Vertrieb braucht die Kunden in Köln. Die Buchhaltung braucht die offenen Rechnungen. Wie holen wir genau die Spalten und Zeilen, die jemand braucht?",
    "Der Vertrieb braucht die Kölner Kunden, die Buchhaltung die offenen Rechnungen, der Einkauf die günstigen Artikel. Wie holen wir aus der Datenbank genau die Spalten und Zeilen, die jemand braucht?"
   ],
   "ideen": [
    "sagen, welche Spalten man will",
    "eine Bedingung für die Zeilen",
    "Bedingungen mit „und“ verbinden"
   ],
   "weg": [
    "Wir schreiben SELECT … FROM … WHERE.",
    "Wir wählen Spalten aus (Projektion: SELECT) und Zeilen (Selektion: WHERE, auch mit AND und OR)."
   ],
   "fehler": {
    "x": "Diese Abfrage liefert eine Fehlermeldung:",
    "code": "SELECT firma FROM kunde WHERE ort = Köln;",
    "q": "Was fehlt?",
    "a": "Texte stehen in SQL in einfachen Hochkommas: `WHERE ort = 'Köln'`. Ohne sie hält die Datenbank Köln für einen Spaltennamen."
   },
   "kern": [
    "SELECT wählt Spalten, WHERE wählt Zeilen.",
    "SELECT wählt Spalten aus (Projektion), WHERE wählt Zeilen aus (Selektion); AND und OR verknüpfen Bedingungen.",
    "Projektion und Selektion sind die Grundoperationen der Abfrage; logische Operatoren verknüpfen Selektionsbedingungen."
   ],
   "praes": "A6",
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
   "pw": {
    "stolper": {
     "q": [
      "Der Vertrieb bekommt die ganze Kundentabelle: alle Spalten, alle Orte. Was ist das Problem?",
      "Der Vertrieb bekommt die komplette Kundentabelle mit allen Spalten und allen Orten. Was ist das Problem?"
     ],
     "opts": [
      "Keins.",
      [
       "Er muss sich die Kunden in Köln und die nötigen Spalten selbst heraussuchen.",
       "Er muss sich die Kölner Kunden und die nötigen Spalten selbst heraussuchen."
      ],
      "Die Tabelle ist falsch.",
      "Der Vertrieb darf keine Kunden sehen."
     ],
     "ok": 1,
     "fb": [
      "Wer alles bekommt, muss selbst suchen. Besser: Die Datenbank gibt nur die gewünschten Spalten (Firma, PLZ). Und nur die passenden Zeilen (Ort = Köln).",
      "Wer alles bekommt, muss selbst suchen. Besser: Die Datenbank liefert nur die gewünschten Spalten (Firma, PLZ) und nur die passenden Zeilen (Ort = Köln)."
     ]
    },
    "start": [
     "Ich würde der Datenbank sagen: …",
     "Man müsste festlegen, welche … und welche …"
    ],
    "anstoss": [
     [
      "Im Online-Shop filtern Sie. Was wählen Sie aus: welche Angaben man sieht? Oder welche Produkte?",
      "Wenn Sie im Online-Shop filtern: Wählen Sie aus, welche Angaben angezeigt werden, oder welche Produkte?"
     ],
     [
      "Welche Spalten braucht der Vertrieb? Und welche Zeilen?",
      "Welche Spalten braucht der Vertrieb – und welche Zeilen?"
     ]
    ],
    "ideen": [
     {
      "x": "Die ganze Tabelle exportieren und in der Tabellenkalkulation filtern.",
      "k": [
       "Geht, ist aber umständlich. Und die Daten sind sofort alt, wenn sich etwas ändert.",
       "Geht, aber umständlich – und die Daten sind sofort veraltet, wenn sich in der Datenbank etwas ändert."
      ]
     },
     {
      "x": [
       "Der Datenbank sagen: diese Spalten will ich. Und diese Bedingung müssen die Zeilen erfüllen.",
       "Der Datenbank sagen, welche Spalten man will und welche Bedingung die Zeilen erfüllen müssen."
      ],
      "k": [
       "Das ist die Idee der Stunde: `SELECT firma, plz FROM kunde WHERE ort = 'Köln';` – Spalten auswählen (**Projektion**) und Zeilen auswählen (**Selektion**).",
       "Das ist die Idee der Stunde: `SELECT firma, plz FROM kunde WHERE ort = 'Köln';` – **Projektion** (Spalten) und **Selektion** (Zeilen)."
      ]
     },
     {
      "x": "Für jede Abteilung eine eigene Kopie der Tabelle anlegen.",
      "k": [
       "Dann gibt es wieder Doppelungen. Und Widersprüche, sobald sich etwas ändert.",
       "Dann gibt es wieder Doppelungen – und Widersprüche, sobald sich etwas ändert."
      ]
     },
     {
      "x": "Die Zeilen von Hand abschreiben.",
      "k": [
       "Langsam und fehleranfällig. Genau das soll die Datenbank übernehmen.",
       "Langsam und fehleranfällig – genau das soll die Datenbank übernehmen."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Idee heißt **Abfrage**. `SELECT` wählt die Spalten (**Projektion**). `FROM` nennt die Tabelle. `WHERE` wählt die Zeilen (**Selektion**). Mehrere Bedingungen verbindet man mit `AND` und `OR`: `WHERE ort = 'Köln' OR ort = 'Bonn'`.",
     "Ihre Idee heißt **Abfrage**: `SELECT` wählt die Spalten (**Projektion**), `FROM` die Tabelle, `WHERE` die Zeilen (**Selektion**). Mehrere Bedingungen verbindet man mit `AND` und `OR`, zum Beispiel `WHERE ort = 'Köln' OR ort = 'Bonn'`."
    ]
   },
   "cdt": {
    "code": "INSERT INTO kunde VALUES (108, 'Kiosk Ecke', 'Hamm');",
    "q": "Was bewirkt der Befehl?",
    "a": "Ein neuer Datensatz wird in die Tabelle kunde eingefügt: Kundennummer 108, Firma Kiosk Ecke, Ort Hamm."
   }
  },
  "12.2-E10": {
   "tls": [
    "Die Abfragen klappen. Aber der Vertrieb will die Liste sortiert. Und er sucht alle Kunden, deren Name mit „B“ anfängt. Heute sortieren und suchen Sie.",
    "Die Abfragen funktionieren – doch die Abteilungen werden anspruchsvoller: Der Vertrieb möchte die Artikel nach Preis sortiert, sucht alle Kunden, deren Firmenname mit „B“ beginnt, und braucht eine Liste aller Orte ohne Doppelte. Heute sortieren Sie und suchen gezielt.",
    "Abfrageergebnisse sind zu sortieren, Duplikate zu entfernen und Datensätze über Muster, Bereiche und Wertlisten zu selektieren."
   ],
   "frage": [
    "Der Vertrieb will die Artikel nach Preis sortiert. Er sucht alle Kunden mit „B“ am Anfang. Und jeden Ort nur einmal. Wie sagen wir das der Datenbank?",
    "Der Vertrieb will die Artikel nach Preis sortiert, alle Kunden mit „B“ am Anfang und jeden Ort nur einmal. Wie sagen wir der Datenbank, in welcher Reihenfolge und nach welchem Muster sie suchen soll?"
   ],
   "ideen": [
    "eine Sortierreihenfolge angeben",
    "nach einem Anfangsbuchstaben suchen",
    "von … bis"
   ],
   "weg": [
    "Wir benutzen ORDER BY, DISTINCT, LIKE, BETWEEN und IN.",
    "Wir sortieren mit ORDER BY, blenden Doppelte mit DISTINCT aus und suchen mit LIKE, BETWEEN und IN."
   ],
   "fehler": {
    "x": "Gesucht sind alle Kunden, deren Name mit B beginnt:",
    "code": "SELECT firma FROM kunde WHERE firma LIKE 'B';",
    "q": "Warum ist das Ergebnis leer?",
    "a": "Ohne Platzhalter sucht LIKE genau den Text „B“. Richtig: `LIKE 'B%'`. `%` steht für beliebig viele Zeichen."
   },
   "kern": [
    "ORDER BY sortiert, LIKE sucht nach Mustern.",
    "ORDER BY sortiert (ASC/DESC), DISTINCT entfernt Doppelte, LIKE sucht nach Mustern mit % und _, BETWEEN und IN wählen Bereiche und Listen.",
    "Sortierung, Duplikatelimination und mustergestützte Selektion erweitern die Grundabfrage."
   ],
   "praes": "A6",
   "erkunden": [
    "Was soll sortiert werden? Wonach soll gesucht werden?",
    "Welche Wünsche betreffen die Reihenfolge, welche das Suchen nach Mustern oder Bereichen?",
    "Ordnen Sie die Wünsche den Abfragekonstrukten zu."
   ],
   "pw": {
    "stolper": {
     "q": [
      "`SELECT ort FROM kunde;` gibt eine Liste zurück. Köln kommt darin mehrmals vor. Die Orte stehen durcheinander. Was stört den Vertrieb?",
      "Die Abfrage `SELECT ort FROM kunde;` liefert eine Liste, in der Köln mehrmals vorkommt und die Orte durcheinanderstehen. Was stört den Vertrieb daran?"
     ],
     "opts": [
      "Nichts.",
      [
       "Orte stehen mehrmals da. Und sie sind nicht geordnet.",
       "Orte stehen mehrfach da und ungeordnet."
      ],
      "Es fehlen Spalten.",
      "Die Orte sind falsch geschrieben."
     ],
     "ok": 1,
     "fb": [
      "Jeder Kunde liefert seinen Ort. Darum kommt Köln mehrmals vor. Die Reihenfolge ist zufällig. Der Vertrieb will jeden Ort einmal, nach dem Alphabet.",
      "Jeder Kunde liefert seinen Ort – Köln kommt also mehrfach vor, und die Reihenfolge ist zufällig. Der Vertrieb will jeden Ort einmal, alphabetisch."
     ]
    },
    "start": [
     "Ich würde der Datenbank sagen: …",
     "Man müsste …, sodass …"
    ],
    "anstoss": [
     [
      "Wie finden Sie im Telefonbuch alle Namen, die mit „B“ anfangen?",
      "Wie suchen Sie im Telefonbuch alle Namen, die mit „B“ anfangen?"
     ],
     [
      "Was ist der Unterschied: „Preis zwischen 100 und 200“ und „Preis genau 100 oder genau 200“?",
      "Was ist der Unterschied zwischen „Preis zwischen 100 und 200“ und „Preis genau 100 oder genau 200“?"
     ]
    ],
    "ideen": [
     {
      "x": "Das Ergebnis in die Tabellenkalkulation kopieren und dort sortieren.",
      "k": [
       "Geht. Aber bei jeder neuen Abfrage wieder. Die Datenbank kann das selbst.",
       "Geht, aber bei jeder neuen Abfrage wieder – die Datenbank kann das selbst."
      ]
     },
     {
      "x": [
       "Der Datenbank sagen: Sortiere nach Preis. Zeige jeden Ort nur einmal. Suche nach einem Muster wie „fängt mit B an“.",
       "Der Datenbank sagen: sortiere nach Preis, zeige jeden Ort nur einmal, suche nach einem Muster wie „fängt mit B an“."
      ],
      "k": [
       "Das ist die Idee der Stunde: `ORDER BY preis`, `SELECT DISTINCT ort`, `WHERE firma LIKE 'B%'`. Dazu kommen `BETWEEN` und `IN`.",
       "Das ist die Idee der Stunde: `ORDER BY preis`, `SELECT DISTINCT ort`, `WHERE firma LIKE 'B%'` – dazu `BETWEEN` und `IN`."
      ]
     },
     {
      "x": "Für die Suche alle Firmennamen einzeln mit = vergleichen.",
      "k": [
       "Man müsste alle Namen kennen. Bei neuen Kunden ändert man die Abfrage.",
       "Man müsste alle Namen kennen – und bei neuen Kunden die Abfrage ändern."
      ]
     },
     {
      "x": "Die Tabelle dauerhaft nach Preis sortiert speichern.",
      "k": [
       "Eine Tabelle hat keine feste Reihenfolge. Sortiert wird bei der Abfrage.",
       "Eine Tabelle hat keine feste Reihenfolge – sortiert wird bei der Abfrage."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Wünsche heißen in SQL: `ORDER BY preis ASC` oder `DESC` sortiert. `SELECT DISTINCT ort` zeigt Doppelte nur einmal. `LIKE 'B%'` sucht nach einem Muster (% = beliebig viele Zeichen, _ = genau eins). `BETWEEN 100 AND 200` wählt einen Bereich. `IN ('Köln', 'Bonn')` wählt aus einer Liste.",
     "Ihre Wünsche heißen in SQL: `ORDER BY preis ASC/DESC` sortiert, `SELECT DISTINCT ort` blendet Doppelte aus, `LIKE 'B%'` sucht nach einem Muster (% = beliebig viele Zeichen, _ = genau eins), `BETWEEN 100 AND 200` wählt einen Bereich, `IN ('Köln', 'Bonn')` eine Liste."
    ]
   },
   "cdt": {
    "code": "SELECT firma FROM kunde WHERE ort = 'Köln';",
    "q": "Was liefert die Abfrage? Wo sind Projektion und Selektion?",
    "a": "Die Firmennamen aller Kunden aus Köln. Projektion: nur die Spalte firma. Selektion: nur Zeilen mit ort = 'Köln'."
   }
  },
  "12.2-A6": {
   "tls": [
    "Heute ist Abnahme. Herr Okafor will Testfälle sehen. Zu jeder Anforderung schreiben Sie einen SQL-Befehl. Stimmt das Ergebnis, ist der Test bestanden.",
    "Heute ist Abnahme: Bevor die Datenbank in Betrieb geht, will Herr Okafor sehen, dass sie funktioniert. Zu jeder Anforderung formulieren Sie einen Testfall als SQL-Anweisung und prüfen das Ergebnis. Danach erklären Sie ihm Ihre Anweisungen und beantworten seine Rückfragen.",
    "Abnahme: Die Funktionsfähigkeit der Datenbank wird über SQL-Testfälle nachgewiesen und erläutert."
   ],
   "frage": [
    "Funktioniert die Datenbank?",
    "Besteht die Datenbank alle Testfälle?",
    "Erfüllt die Datenbank die vereinbarten Anforderungen?"
   ],
   "ideen": [
    "für jede Anforderung eine SQL-Anweisung",
    "Ergebnis mit dem Datenblatt vergleichen"
   ],
   "weg": [
    "Wir schreiben Testfälle in SQL.",
    "Wir schreiben zu jedem Testfall den SQL-Befehl und prüfen das Ergebnis."
   ],
   "fehler": {
    "x": "Ein Testfall:",
    "code": "UPDATE kunde SET ort = 'Bonn';",
    "q": "Was passiert?",
    "a": "Ohne WHERE bekommen alle Kunden den Ort Bonn. Richtig: UPDATE kunde SET ort = 'Bonn' WHERE kundennr = 101;"
   },
   "kern": [
    "Jede Anforderung lässt sich mit einer SQL-Anweisung testen. Bei UPDATE und DELETE gehört immer ein WHERE dazu.",
    "Testfälle werden als SQL-Anweisungen formuliert; ändernde Anweisungen brauchen eine präzise WHERE-Bedingung."
   ],
   "praes": "A3",
   "cdt": {
    "code": "SELECT bezeichnung, preis FROM artikel ORDER BY preis DESC;",
    "q": "Was liefert die Abfrage, in welcher Reihenfolge?",
    "a": "Bezeichnung und Preis aller Artikel, vom teuersten zum billigsten."
   }
  },
  "12.2-E11": {
   "tls": [
    "Frau Lindner will keine langen Listen. Sie will Zahlen: „Wie viele Kunden haben wir? Was kostet unser teuerster Artikel? Wie viele Rechnungen sind offen?“",
    "Frau Lindner legt ihre Notiz auf den Tisch: „Ich brauche keine Listen, ich brauche Zahlen.“ Wie viele Kunden hat wheresoft? Was kostet der teuerste Artikel, was der günstigste? Wie viele Rechnungen sind offen? Bisher liefert jede Abfrage nur lange Listen."
   ],
   "frage": [
    "Frau Lindner will Zahlen statt Listen: Wie viele Kunden? Wie viele offene Rechnungen? Welcher Artikel ist am teuersten? Wie wird aus vielen Zeilen eine einzige Zahl?",
    "Frau Lindner will keine langen Listen, sondern Zahlen: wie viele Kunden, wie viele offene Rechnungen, welcher Artikel ist am teuersten. Wie bekommen wir aus vielen Zeilen eine einzige Kennzahl?"
   ],
   "ideen": [
    "zählen",
    "zusammenrechnen",
    "den größten Wert suchen"
   ],
   "weg": [
    "Wir benutzen COUNT, SUM, AVG, MIN und MAX.",
    "Wir nutzen die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX – auch zusammen mit WHERE."
   ],
   "fehler": {
    "x": "Diese Abfrage soll die Anzahl der Kunden liefern:",
    "code": "SELECT firma, COUNT(*) FROM kunde;",
    "q": "Warum ist die Spalte firma hier sinnlos?",
    "a": "COUNT(*) fasst alle Zeilen zu einer einzigen Zahl zusammen. Zu welcher Firma soll diese eine Zeile gehören? Standard-SQL meldet einen Fehler, manche Systeme zeigen eine zufällige Firma. Richtig: `SELECT COUNT(*) FROM kunde;`"
   },
   "kern": [
    "COUNT zählt, SUM addiert, AVG bildet den Durchschnitt.",
    "Aggregatfunktionen verdichten viele Zeilen zu einem Wert: COUNT zählt, SUM summiert, AVG mittelt, MIN und MAX finden Extremwerte. WHERE wählt vorher die Zeilen aus.",
    "Aggregatfunktionen fassen eine Tupelmenge zu einem Skalar zusammen; die Selektion erfolgt vor der Aggregation."
   ],
   "praes": "A6",
   "erkunden": [
    "Welche Fragen von Frau Lindner kann man mit einer einzigen Zahl beantworten?",
    "Welche Fragen lassen sich mit einer einzelnen Zahl beantworten? Muss man dafür zählen, addieren oder vergleichen?",
    "Ordnen Sie den Fragen geeignete Aggregatfunktionen zu."
   ],
   "pw": {
    "stolper": {
     "q": [
      "`SELECT * FROM kunde;` zeigt Frau Lindner eine lange Liste. Sie wollte aber nur wissen: Wie viele Kunden gibt es? Was ist das Problem?",
      "Die Abfrage `SELECT * FROM kunde;` zeigt Frau Lindner eine lange Liste. Sie wollte aber nur wissen, wie viele Kunden es gibt. Was ist das Problem?"
     ],
     "opts": [
      "Keins. Sie kann ja zählen.",
      [
       "Sie muss selbst zählen. Bei 7 geht das. Bei 7000 nicht.",
       "Sie muss selbst zählen – bei 7 geht das, bei 7000 nicht."
      ],
      "Die Kunden sind falsch.",
      "SELECT kann nicht zählen."
     ],
     "ok": 1,
     "fb": [
      "Eine Liste beantwortet die Frage nicht. Sie schiebt die Arbeit zum Menschen. Die Datenbank soll die Zahl selbst liefern.",
      "Eine Liste beantwortet die Frage nicht – sie verlagert die Arbeit auf den Menschen. Die Datenbank soll die Zahl selbst liefern."
     ]
    },
    "start": [
     "Ich würde der Datenbank sagen: …",
     "Die Datenbank müsste …"
    ],
    "anstoss": [
     [
      "Auf dem Kassenbon steht unten eine Summe. Wie wird aus vielen Preisen eine Zahl?",
      "Wie fasst die Summe auf einem Kassenbon viele Einzelpreise zu einer Zahl zusammen?"
     ],
     [
      "Welche Fragen beantwortet man durch Zählen? Welche durch Addieren? Welche durch Vergleichen?",
      "Welche Fragen lassen sich durch Zählen, welche durch Addieren, welche durch Vergleichen beantworten?"
     ]
    ],
    "ideen": [
     {
      "x": "Die Liste ausdrucken und Frau Lindner zählen lassen.",
      "k": [
       "Genau das will sie nicht. Und bei vielen Daten passieren Fehler.",
       "Genau das will sie nicht – und bei vielen Daten ist es fehleranfällig."
      ]
     },
     {
      "x": [
       "Der Datenbank sagen: Zähle, addiere, bilde den Durchschnitt, finde den größten oder kleinsten Wert. Nur über die Zeilen, die passen.",
       "Der Datenbank sagen: zähle, addiere, bilde den Durchschnitt, finde den größten oder kleinsten Wert – nur über die Zeilen, die passen."
      ],
      "k": [
       "Das ist die Idee der Stunde: **Aggregatfunktionen** `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`. Mit `WHERE` schränkt man vorher ein.",
       "Das ist die Idee der Stunde: **Aggregatfunktionen** `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`, mit `WHERE` vorher eingeschränkt."
      ]
     },
     {
      "x": "Die Kennzahlen jeden Monat in eine eigene Tabelle eintragen.",
      "k": [
       "Sobald sich Daten ändern, stimmen sie nicht mehr. Man muss sie immer neu ausrechnen.",
       "Dann stimmen sie nicht mehr, sobald sich Daten ändern – sie müssen immer neu berechnet werden."
      ]
     },
     {
      "x": "Nach Preis sortieren und den obersten Artikel ablesen.",
      "k": [
       "Für den teuersten Artikel klappt das. Für „wie viele“ oder den Durchschnitt nicht.",
       "Für den teuersten Artikel klappt das – für „wie viele“ oder den Durchschnitt nicht."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Idee heißt **Aggregatfunktion**. `SELECT COUNT(*) FROM kunde;` zählt. `SUM`, `AVG`, `MAX` und `MIN` rechnen über eine Spalte. Mit `WHERE` wählt man vorher, welche Zeilen mitzählen: `SELECT COUNT(*) FROM rechnung WHERE status = 'offen';`",
     "Ihre Idee heißt **Aggregatfunktion**: `SELECT COUNT(*) FROM kunde;` zählt, `SUM`, `AVG`, `MAX` und `MIN` rechnen über eine Spalte. Mit `WHERE` wählt man vorher aus, welche Zeilen mitzählen: `SELECT COUNT(*) FROM rechnung WHERE status = 'offen';`"
    ]
   },
   "cdt": {
    "code": "DELETE FROM kunde WHERE kundennr = 107;",
    "q": "Was bewirkt der Befehl, und was wäre ohne WHERE?",
    "a": "Der Kunde 107 wird gelöscht – auf ihn verweist keine Rechnung. Ohne WHERE beträfe der Befehl alle Kunden: Ist die Fremdschlüsselprüfung eingeschaltet, lehnt das Datenbanksystem den ganzen Befehl ab, weil Rechnungen auf Kunden verweisen. Ist sie aus (Standard im SQL-Labor), sind alle Kunden gelöscht – und die Rechnungen verweisen ins Leere."
   }
  },
  "12.2-E12": {
   "tls": [
    "Die Kennzahlen gefallen Frau Lindner. Aber eine Zahl für alle reicht ihr nicht: „Wie viele Rechnungen hat **jeder** Kunde? Wie viele Artikel haben wir je Kategorie?“ Und: „Ich will nur die Kunden sehen, die mehr als zwei Rechnungen haben.“",
    "Die Kennzahlen gefallen Frau Lindner – aber eine Zahl für alle reicht ihr nicht: „Wie viele Rechnungen hat **jeder** Kunde? Wie viele Artikel haben wir je Kategorie?“ Und dann noch: „Zeigen Sie mir nur die Kunden, die mehr als zwei Rechnungen haben.“"
   ],
   "frage": [
    "Frau Lindner will eine Zahl je Kunde: Wie viele Rechnungen hat jeder? Wie rechnen wir für jeden Kunden getrennt – in einer Abfrage?",
    "Frau Lindner will nicht eine Zahl für alle, sondern eine Zahl je Kunde. Wie berechnen wir Kennzahlen getrennt für jeden Kunden – in einer einzigen Abfrage?"
   ],
   "ideen": [
    "Stapel bilden und jeden Stapel zählen",
    "nach Kategorie sortieren und zählen"
   ],
   "weg": [
    "Wir benutzen GROUP BY und HAVING.",
    "Wir bilden Gruppen mit GROUP BY, rechnen je Gruppe und filtern Gruppen mit HAVING."
   ],
   "fehler": {
    "x": "Gesucht sind Kunden mit mehr als einer Rechnung:",
    "code": "SELECT kundennr, COUNT(*)\nFROM rechnung\nWHERE COUNT(*) > 1\nGROUP BY kundennr;",
    "q": "Warum ist das falsch?",
    "a": "WHERE filtert einzelne Zeilen vor der Gruppierung, da gibt es noch kein COUNT. Bedingungen an Gruppen stehen hinter GROUP BY mit HAVING: `GROUP BY kundennr HAVING COUNT(*) > 1`."
   },
   "kern": [
    "GROUP BY bildet Gruppen. HAVING filtert Gruppen.",
    "GROUP BY bildet Stapel gleicher Werte; jede Aggregatfunktion rechnet je Stapel. WHERE filtert Zeilen vor dem Gruppieren, HAVING filtert Gruppen danach.",
    "Gruppierung partitioniert die Tupel; HAVING selektiert auf aggregierter Ebene, WHERE auf Tupelebene."
   ],
   "praes": "A6",
   "erkunden": [
    "Bilden Sie von Hand Stapel: Welche Rechnungen gehören zu Kunde 101?",
    "Sortieren Sie die Rechnungen gedanklich in Stapel je Kunde. Wie viele liegen auf jedem Stapel?",
    "Partitionieren Sie die Rechnungen nach Kunde und zählen Sie je Partition."
   ],
   "pw": {
    "stolper": {
     "q": [
      "`SELECT COUNT(*) FROM rechnung WHERE kundennr = 101;` zählt die Rechnungen eines Kunden. Was müsste man für alle Kunden tun?",
      "Mit `SELECT COUNT(*) FROM rechnung WHERE kundennr = 101;` zählt man die Rechnungen eines Kunden. Was müsste man für alle Kunden tun?"
     ],
     "opts": [
      "Eine Abfrage reicht schon.",
      [
       "Für jeden Kunden eine eigene Abfrage schreiben. Bei vielen Kunden geht das nicht.",
       "Für jeden Kunden eine eigene Abfrage schreiben – bei vielen Kunden unmöglich."
      ],
      "Die Rechnungen von Hand zählen.",
      "COUNT(*) zählt automatisch je Kunde."
     ],
     "ok": 1,
     "fb": [
      "Eine Abfrage pro Kunde: Bei 100 Kunden sind das 100 Abfragen. Die Datenbank müsste die Rechnungen selbst nach Kunden aufteilen. Dann zählt sie jeden Stapel.",
      "Eine Abfrage pro Kunde – bei 100 Kunden 100 Abfragen. Die Datenbank müsste die Rechnungen selbst nach Kunden aufteilen und dann je Stapel zählen."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Die Datenbank müsste zuerst …, dann …"
    ],
    "anstoss": [
     [
      "Wie sortieren Sie Wäsche? Erst Stapel nach Farbe. Dann zählen Sie jeden Stapel?",
      "Wie sortieren Sie Wäsche: erst Stapel nach Farbe bilden, dann jeden Stapel zählen?"
     ],
     [
      "Was ist der Unterschied: „nur Rechnungen ab 2027“ (vorher filtern) und „nur Kunden mit mehr als 2 Rechnungen“ (nachher filtern)?",
      "Was ist der Unterschied zwischen „nur Rechnungen ab 2027“ (vorher filtern) und „nur Kunden mit mehr als 2 Rechnungen“ (nachher filtern)?"
     ]
    ],
    "ideen": [
     {
      "x": "Für jeden Kunden eine eigene Abfrage.",
      "k": [
       "Klappt bei wenigen Kunden. Aber jeder neue Kunde braucht eine neue Abfrage.",
       "Klappt bei wenigen Kunden – aber jeder neue Kunde braucht eine neue Abfrage."
      ]
     },
     {
      "x": [
       "Die Rechnungen nach Kunde in Stapel aufteilen lassen. Für jeden Stapel zählen. Auf Wunsch nur Stapel mit mehr als zwei Rechnungen zeigen.",
       "Die Rechnungen nach Kunde in Stapel aufteilen lassen und für jeden Stapel zählen – auf Wunsch nur Stapel mit mehr als zwei Rechnungen zeigen."
      ],
      "k": [
       "Das ist die Idee der Stunde: `GROUP BY kundennr` bildet Gruppen. `COUNT(*)` rechnet je Gruppe. `HAVING COUNT(*) > 2` filtert Gruppen.",
       "Das ist die Idee der Stunde: `GROUP BY kundennr` bildet Gruppen, `COUNT(*)` rechnet je Gruppe, `HAVING COUNT(*) > 2` filtert Gruppen."
      ]
     },
     {
      "x": "Nach kundennr sortieren und von Hand zählen.",
      "k": [
       "Sortieren hilft beim Zählen. Aber zählen muss wieder ein Mensch.",
       "Sortieren hilft beim Zählen – aber zählen muss wieder ein Mensch."
      ]
     },
     {
      "x": "Mit `WHERE COUNT(*) > 2` filtern.",
      "k": [
       "`WHERE` filtert einzelne Zeilen, bevor gezählt wird. Es kennt die Anzahl noch nicht. Gruppen filtert man danach.",
       "`WHERE` filtert einzelne Zeilen, bevor gezählt wird – es kennt die Anzahl noch nicht. Gruppen filtert man danach."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Idee heißt **Gruppierung**: `SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;` macht einen Stapel je Kunde und zählt jeden Stapel. `WHERE` filtert vorher einzelne Zeilen. `HAVING` filtert danach ganze Gruppen: `HAVING COUNT(*) > 2`.",
     "Ihre Idee heißt **Gruppierung**: `SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;` bildet einen Stapel je Kunde und zählt je Stapel. `WHERE` filtert vorher einzelne Zeilen, `HAVING` filtert danach ganze Gruppen: `HAVING COUNT(*) > 2`."
    ]
   },
   "cdt": {
    "code": "SELECT COUNT(*) FROM kunde WHERE ort = 'Köln';",
    "q": "Was liefert die Abfrage?",
    "a": "Eine einzige Zahl: die Anzahl der Kunden aus Köln."
   }
  },
  "12.2-E13": {
   "tls": [
    "Frau Lindner schaut auf die offenen Rechnungen. Da steht nur „Kunde 104“. „Wer ist das?“, fragt sie. „Ich will den Firmennamen sehen!“ Der Name steht aber in der Tabelle kunde. Die Rechnung steht in der Tabelle rechnung.",
    "Frau Lindner schaut auf die Liste der offenen Rechnungen und stutzt: Dort steht nur „Kunde 104“. „Wer ist das? Ich will den Firmennamen sehen!“ Der Name steht aber in der Tabelle kunde, die Rechnung in der Tabelle rechnung."
   ],
   "frage": [
    "Rechnungsnummer und Firmenname stehen in zwei Tabellen. Wie kommt beides in ein Ergebnis? Und zu jeder Rechnung genau der richtige Kunde?",
    "Rechnungsnummer und Firmenname stehen in zwei verschiedenen Tabellen. Wie bekommen wir beides in ein Ergebnis – und zwar zu jeder Rechnung genau den richtigen Kunden?"
   ],
   "ideen": [
    "über die Kundennummer verbinden",
    "zu jeder Rechnung den passenden Kunden suchen"
   ],
   "weg": [
    "Wir benutzen INNER JOIN mit ON.",
    "Wir verbinden Tabellen mit INNER JOIN … ON über Fremdschlüssel und Primärschlüssel – auch drei Tabellen."
   ],
   "fehler": {
    "x": "Diese Abfrage meldet „ambiguous column name“:",
    "code": "SELECT firma, rechnungsnr\nFROM kunde INNER JOIN rechnung\nON kundennr = kundennr;",
    "q": "Was ist mehrdeutig?",
    "a": "Die Spalte kundennr gibt es in beiden Tabellen. Die Datenbank weiß nicht, welche gemeint ist. Richtig: `ON kunde.kundennr = rechnung.kundennr`."
   },
   "kern": [
    "INNER JOIN verbindet Tabellen über den Schlüssel.",
    "INNER JOIN verbindet Zeilen zweier Tabellen, deren Schlüssel übereinstimmen (ON fremdschlüssel = primärschlüssel); Zeilen ohne Partner fallen heraus.",
    "Der Inner Join liefert die Tupelpaare, die die Verbundbedingung erfüllen; nicht passende Tupel entfallen."
   ],
   "praes": "A6",
   "erkunden": [
    "In welcher Tabelle steht der Name zu Kunde 104? Über welche Spalte findet man ihn?",
    "In welchen Tabellen stehen Rechnungsnummer und Firmenname? Über welche Spalte gehören sie zusammen?",
    "Identifizieren Sie die Verbindungsbedingung zwischen rechnung und kunde."
   ],
   "pw": {
    "stolper": {
     "q": [
      "In der Tabelle rechnung steht bei 1005 nur `kundennr = 104`. Wo steht der Firmenname? Woran erkennt man, welcher Kunde gemeint ist?",
      "In der Tabelle rechnung steht bei 1005 nur `kundennr = 104`. Wo steht der Firmenname – und woran erkennt man, welcher Kunde gemeint ist?"
     ],
     "opts": [
      "In der Tabelle rechnung, Spalte firma.",
      [
       "In der Tabelle kunde. In der Zeile mit kundennr 104.",
       "In der Tabelle kunde – in der Zeile mit kundennr 104."
      ],
      "In der Tabelle artikel.",
      "Nirgends."
     ],
     "ok": 1,
     "fb": [
      "Die Rechnung kennt nur die Kundennummer (Fremdschlüssel). Den Namen findet man in der Tabelle kunde. In der Zeile mit derselben Nummer (Primärschlüssel).",
      "Die Rechnung kennt nur die Kundennummer (Fremdschlüssel). Den Namen findet man in der Tabelle kunde, in der Zeile mit derselben Nummer (Primärschlüssel)."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Die Datenbank müsste jede Rechnung mit …"
    ],
    "anstoss": [
     [
      "Wie finden Sie zu einer Bestellnummer auf dem Paket den Absender? Über welche Angabe?",
      "Wie finden Sie zu einer Bestellnummer auf einem Paket den Absender – über welche Angabe?"
     ],
     [
      "Welche Spalte steht in beiden Tabellen?",
      "Welche Spalte steht in beiden Tabellen?"
     ]
    ],
    "ideen": [
     {
      "x": "Den Firmennamen zusätzlich in die Tabelle rechnung schreiben.",
      "k": [
       "Dann sind die Doppelungen zurück. Beim nächsten Umzug widersprechen sich die Daten.",
       "Dann ist die Redundanz zurück – beim nächsten Umzug widersprechen sich die Daten."
      ]
     },
     {
      "x": [
       "Beide Tabellen verbinden lassen: Jede Rechnung kommt mit der Kundenzeile zusammen, deren Nummer passt.",
       "Beide Tabellen zusammenführen lassen: Jede Rechnung wird mit der Kundenzeile verbunden, deren Nummer passt."
      ],
      "k": [
       "Das ist die Idee der Stunde: `INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr`.",
       "Das ist die Idee der Stunde: `INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr`."
      ]
     },
     {
      "x": "Zwei Abfragen machen und die Ergebnisse nebeneinanderlegen.",
      "k": [
       "Dann muss ein Mensch die Zeilen zuordnen. Genau dabei passieren Fehler.",
       "Dann muss ein Mensch die Zeilen zuordnen – genau dabei passieren Fehler."
      ]
     },
     {
      "x": "Beide Tabellen einfach in FROM nennen: `FROM rechnung, kunde`.",
      "k": [
       "Ohne Bedingung verbindet die Datenbank jede Rechnung mit jedem Kunden. Lauter falsche Paare.",
       "Ohne Bedingung verbindet die Datenbank jede Rechnung mit jedem Kunden – lauter falsche Paare."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Idee heißt **INNER JOIN**: `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;`. Nach `ON` steht, welche Spalten zusammenpassen müssen: **Fremdschlüssel** und **Primärschlüssel**. Zeilen ohne Partner fallen weg.",
     "Ihre Idee heißt **INNER JOIN**: `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;`. Die Bedingung nach `ON` verbindet **Fremdschlüssel** und **Primärschlüssel**; Zeilen ohne passenden Partner fallen heraus. Mit einem zweiten JOIN kommen auch Positionen und Artikel dazu."
    ]
   },
   "cdt": {
    "code": "SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;",
    "q": "Was liefert die Abfrage?",
    "a": "Für jede Kundennummer eine Zeile mit der Anzahl ihrer Rechnungen."
   }
  },
  "12.2-E14": {
   "tls": [
    "Der Vertrieb plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben. Und Frau Lindner will wissen: Welche Artikel verkauft niemand? Aber der INNER JOIN zeigt nur Kunden mit Rechnung. Genau die Gesuchten fehlen.",
    "Der Vertrieb plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben – und Frau Lindner will wissen, welche Artikel Ladenhüter sind. Doch der INNER JOIN zeigt nur Kunden mit Rechnung; genau die Gesuchten fehlen."
   ],
   "frage": [
    "Gesucht sind Kunden ohne Rechnung. Aber der INNER JOIN zeigt nur Kunden mit Rechnung. Wie finden wir die Kunden ohne Partner in der anderen Tabelle?",
    "Gesucht sind Kunden, die noch nie gekauft haben – doch der INNER JOIN zeigt nur Kunden mit Rechnung. Wie finden wir genau die, die keinen Partner in der anderen Tabelle haben?"
   ],
   "ideen": [
    "alle Kunden zeigen, auch ohne Rechnung",
    "dann die ohne Rechnung herausfiltern"
   ],
   "weg": [
    "Wir benutzen LEFT JOIN und IS NULL.",
    "Wir verbinden mit LEFT JOIN, sodass alle Kunden bleiben, und finden die ohne Partner mit IS NULL."
   ],
   "fehler": {
    "x": "Gesucht sind Kunden ohne Rechnung:",
    "code": "SELECT firma\nFROM kunde LEFT JOIN rechnung\n  ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr = NULL;",
    "q": "Warum ist das Ergebnis leer?",
    "a": "Mit `= NULL` ist nichts gleich, auch NULL nicht. Leere Felder prüft man mit `IS NULL`: `WHERE rechnung.rechnungsnr IS NULL`."
   },
   "kern": [
    "LEFT JOIN behält alle Zeilen der linken Tabelle.",
    "Beim LEFT JOIN bleiben alle Zeilen der linken Tabelle erhalten; fehlt ein Partner, steht NULL. Mit WHERE … IS NULL findet man die Zeilen ohne Partner.",
    "Der Left Outer Join erhält alle Tupel der linken Relation; fehlende Partner werden mit NULL aufgefüllt und über IS NULL selektierbar."
   ],
   "praes": "A6",
   "erkunden": [
    "Welche Kunden fehlen im Ergebnis des INNER JOIN? Warum?",
    "Welche Kunden tauchen im INNER JOIN nicht auf, und warum?",
    "Analysieren Sie, welche Tupel der Inner Join verwirft."
   ],
   "pw": {
    "stolper": {
     "q": [
      "Der INNER JOIN von kunde und rechnung zeigt keinen Kunden ohne Rechnung. Warum?",
      "Der INNER JOIN von kunde und rechnung zeigt keinen einzigen Kunden ohne Rechnung. Warum?"
     ],
     "opts": [
      "Es gibt keine Kunden ohne Rechnung.",
      [
       "Der INNER JOIN zeigt nur Paare. Ein Kunde ohne Rechnung hat keinen Partner. Er fällt weg.",
       "Der INNER JOIN zeigt nur Paare – ein Kunde ohne Rechnung hat keinen Partner und fällt heraus."
      ],
      "Die Abfrage ist kaputt.",
      "Kunden ohne Rechnung werden gelöscht."
     ],
     "ok": 1,
     "fb": [
      "Beim INNER JOIN bleiben nur Zeilen, die einen Partner finden. Kunde 107 hat keine Rechnung. Also fällt er weg – obwohl genau er gesucht ist.",
      "Beim INNER JOIN bleiben nur Zeilen, die einen Partner finden. Kunde 107 hat keine Rechnung – also fällt er weg, obwohl genau er gesucht ist."
     ]
    },
    "start": [
     "Ich würde …, damit …",
     "Alle Kunden müssten …, und dann …"
    ],
    "anstoss": [
     [
      "Sie vergleichen die Klassenliste mit den abgegebenen Hausaufgaben. Wie fallen auch die auf, die nichts abgegeben haben?",
      "Wie vergleichen Sie eine Klassenliste mit den abgegebenen Hausaufgaben so, dass auch die auffallen, die nichts abgegeben haben?"
     ],
     [
      "Was müsste neben einem Kunden ohne Rechnung stehen, damit man ihn erkennt?",
      "Was müsste neben einem Kunden ohne Rechnung stehen, damit man ihn erkennt?"
     ]
    ],
    "ideen": [
     {
      "x": "Alle Kunden auflisten und die mit Rechnung von Hand durchstreichen.",
      "k": [
       "Geht bei sieben Kunden. Bei hunderten nicht.",
       "Geht bei sieben Kunden – bei Hunderten nicht."
      ]
     },
     {
      "x": [
       "Alle Kunden behalten, auch ohne passende Rechnung. Dann nur die nehmen, bei denen der Rechnungsteil leer ist.",
       "Alle Kunden behalten, auch ohne passende Rechnung, und dann nur die herausfiltern, bei denen der Rechnungsteil leer ist."
      ],
      "k": [
       "Das ist die Idee der Stunde: `LEFT JOIN` behält alle Zeilen der linken Tabelle. Fehlt ein Partner, steht `NULL`. Mit `WHERE rechnung.rechnungsnr IS NULL` bleiben die Kunden ohne Rechnung.",
       "Das ist die Idee der Stunde: `LEFT JOIN` behält alle Zeilen der linken Tabelle; fehlt ein Partner, steht `NULL`. Mit `WHERE rechnung.rechnungsnr IS NULL` bleiben genau die Kunden ohne Rechnung."
      ]
     },
     {
      "x": "Mit `WHERE rechnung.kundennr = NULL` filtern.",
      "k": [
       "Mit `=` kann man NULL nicht vergleichen. Dafür gibt es `IS NULL`. Und beim INNER JOIN sind die Zeilen sowieso schon weg.",
       "Mit `=` kann man NULL nicht vergleichen – dafür gibt es `IS NULL`. Und beim INNER JOIN sind die Zeilen ohnehin schon weg."
      ]
     },
     {
      "x": "Kunden ohne Rechnung in eine eigene Tabelle eintragen.",
      "k": [
       "Dann muss jemand die Tabelle pflegen. Sie ist sofort veraltet.",
       "Dann muss jemand die Tabelle pflegen – und sie ist sofort veraltet."
      ]
     }
    ],
    "passt": 1,
    "bruecke": [
     "Ihre Idee heißt **LEFT JOIN**: `SELECT kunde.firma FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr WHERE rechnung.rechnungsnr IS NULL;`. Der LEFT JOIN behält alle Zeilen der linken Tabelle. Fehlt der Partner, stehen **NULL**-Werte da. Mit `IS NULL` findet man sie.",
     "Ihre Idee heißt **LEFT JOIN**: `SELECT kunde.firma FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr WHERE rechnung.rechnungsnr IS NULL;`. Der LEFT JOIN behält alle Zeilen der linken Tabelle; wo der Partner fehlt, stehen **NULL**-Werte. Mit `IS NULL` findet man sie."
    ]
   },
   "cdt": {
    "code": "SELECT kunde.firma, rechnung.datum\nFROM kunde INNER JOIN rechnung\n  ON kunde.kundennr = rechnung.kundennr;",
    "q": "Erklären Sie die Verbindungsbedingung.",
    "a": "Jede Rechnung wird mit dem Kunden verbunden, dessen Primärschlüssel `kundennr` dem Fremdschlüssel in der Rechnung entspricht."
   }
  },
  "12.2-A7": {
   "tls": [
    "Heute ist Abnahme. Frau Lindner prüft den Monatsbericht. Stimmen die Zahlen? Sie erklären ihr jede Abfrage.",
    "Heute ist Abnahme: Frau Lindner prüft den Monatsbericht. Sie vergleicht Ihre Zahlen mit Stichproben, fragt nach, wie jede Kennzahl entsteht, und hat zum Schluss noch einen zusätzlichen Wunsch.",
    "Abnahme des Monatsberichts: Korrektheitsnachweis, Erläuterung der Abfragen und Umsetzung eines Änderungswunsches."
   ],
   "frage": [
    "Stimmt der Bericht?",
    "Stimmt der Monatsbericht, und können Sie jede Abfrage erklären?",
    "Erfüllt der Bericht die vereinbarten Anforderungen?"
   ],
   "ideen": [
    "für jede Kennzahl eine Abfrage",
    "Ergebnisse mit dem Datenblatt prüfen"
   ],
   "weg": [
    "Wir prüfen die Abfragen und erklären sie.",
    "Wir prüfen jede Abfrage des Berichts und erklären sie Frau Lindner."
   ],
   "fehler": {
    "x": "Kennzahl 4 aus einem Bericht:",
    "code": "SELECT kunde.firma\nFROM kunde INNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;",
    "q": "Warum ist das Ergebnis leer?",
    "a": "INNER JOIN zeigt nur Kunden mit Rechnung. Bei ihnen ist rechnungsnr nie NULL. Richtig ist LEFT JOIN: Er behält alle Kunden und setzt bei fehlender Rechnung NULL."
   },
   "kern": [
    "Kennzahlen entstehen mit COUNT, SUM und GROUP BY. JOIN verbindet Tabellen über Primär- und Fremdschlüssel.",
    "Aggregatfunktionen mit GROUP BY verdichten Daten; INNER JOIN verbindet passende Datensätze, LEFT JOIN behält auch Datensätze ohne Partner."
   ],
   "praes": "A3",
   "cdt": {
    "code": "SELECT kunde.firma\nFROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;",
    "q": "Was liefert die Abfrage?",
    "a": "Alle Kunden, zu denen es keine Rechnung gibt; beim LEFT JOIN stehen bei ihnen NULL-Werte, die IS NULL findet."
   }
  }
 }
};
