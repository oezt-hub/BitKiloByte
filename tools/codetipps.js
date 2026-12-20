/* Hinweise ohne Code für „🔍 Code prüfen“ (seit 20.12.2026).
   Fehlt eine Stelle, zeigt die Prüfung zuerst nur diesen Hinweis. Die fertige Zeile (Feld bad der Prüfung)
   erscheint erst, wenn die Stelle nach einer Änderung am Code beim nächsten Prüfen immer noch fehlt.
   Aufbau: Lerneinheit → Aufgabe → ok-Text der Prüfung → [vereinfacht, standard]. Anrede: Sie.
   Eingespielt mit: node tools/make_codetipps.js (nach make_r1, make_reihen und make_abnahme).
   Prüfungen ohne Eintrag zeigen ihren bad-Text wie bisher sofort; das gilt für Texte, die schon ohne Code auskommen. */
module.exports = {
 "12.1-A1": {
  "A6": {
   "Attribut datum": ["Für das Datum fehlt ein Attribut. Das Datum ist ein Text. Schreiben Sie es so wie die anderen Attribute.",
    "Für das Datum fehlt ein eigenes Attribut. Es speichert einen Text und ist wie die anderen Attribute privat."],
   "Parameter datum im Konstruktor": ["Der Konstruktor bekommt das Datum noch nicht. Schreiben Sie in die Klammer einen Wert mehr dazu.",
    "Der Konstruktor bekommt das Datum noch nicht mit. Ergänzen Sie in der Klammer einen weiteren Parameter für das Datum."],
   "datum wird gespeichert": ["Der Konstruktor speichert das Datum noch nicht. Machen Sie es wie bei den anderen Attributen.",
    "Der Konstruktor speichert den Parameter noch nicht im Attribut. Gehen Sie vor wie bei nummer, kunde und netto."],
   "datum wird angezeigt": ["Das Datum wird noch nicht angezeigt. Ergänzen Sie in main eine Ausgabe.",
    "Das Testprogramm zeigt das Datum noch nicht an. Ergänzen Sie in main eine Ausgabe dafür."]
  }
 },
 "12.1-A2": {
  "A6": {
   "Methodenkopf mit String": ["Der Kopf der Methode stimmt noch nicht. Die Methode heißt getStufe. Sie gibt einen Text zurück.",
    "Der Methodenkopf passt noch nicht. Die Methode ist öffentlich, heißt getStufe, hat keine Parameter und gibt einen Text zurück."],
   "Grenze 1000 mit >=": ["Prüfen Sie: Hat das Konto 1000 Punkte oder mehr? Auch genau 1000 Punkte sind schon „Gold“.",
    "Die Grenze fehlt oder passt nicht. Prüfen Sie, ob das Konto mindestens 1000 Punkte hat. Genau 1000 Punkte sind schon „Gold“."],
   "liefert Gold": ["Ab 1000 Punkten soll die Methode den Text Gold zurückgeben. Das fehlt noch.",
    "Für Konten ab der Grenze gibt die Methode den Text Gold noch nicht zurück."],
   "liefert Basis": ["In allen anderen Fällen soll die Methode den Text Basis zurückgeben. Das fehlt noch.",
    "Für alle anderen Konten gibt die Methode den Text Basis noch nicht zurück."]
  }
 },
 "12.1-A3": {
  "A6": {
   "Attribut insel": ["Es fehlt das Attribut insel. Es speichert nur ja oder nein, also true oder false.",
    "Das Attribut insel fehlt. Es ist privat und speichert nur ja oder nein."],
   "Prüfung auf insel": ["Der Zuschlag hängt noch nicht von insel ab. Prüfen Sie mit if: Geht die Sendung auf eine Insel? Bei Abholung gibt es keinen Zuschlag.",
    "Der Zuschlag hängt noch nicht von insel ab. Prüfen Sie in einer Bedingung, ob die Sendung auf eine Insel geht und keine Abholung ist."],
   "Zuschlag 15 Euro": ["Zählen Sie die 15 Euro zu den Kosten dazu.",
    "Die 15 Euro Zuschlag werden noch nicht zu den Kosten addiert."]
  }
 },
 "12.1-A4": {
  "A6": {
   "Methodenkopf richtig": ["Der Kopf der Methode stimmt noch nicht. Sie gibt eine ganze Zahl zurück. Sie bekommt den Namen der Firma als Text.",
    "Der Methodenkopf passt noch nicht. Die Methode ist öffentlich, gibt eine ganze Zahl zurück und bekommt den Namen der Firma als Text."],
   "Summe beginnt bei 0": ["Legen Sie vor der Schleife eine Summe an. Sie beginnt bei 0.",
    "Es fehlt eine Variable für die Summe. Sie ist eine ganze Zahl und beginnt vor der Schleife bei 0."],
   "Firma mit equals verglichen": ["Vergleichen Sie den Namen der Firma mit dem gesuchten Namen. Bei Texten nehmen Sie equals, nicht ==.",
    "Vergleichen Sie die Firma des Lieferanten mit dem gesuchten Namen. Texte vergleichen Sie mit equals, nicht mit ==."],
   "Bestände addiert": ["Zählen Sie den Bestand des Artikels zur Summe dazu. Den Bestand bekommen Sie mit einem Getter.",
    "Der Bestand des passenden Artikels wird noch nicht zur Summe addiert. Den Bestand liefert ein Getter des Artikels."]
  }
 },
 "12.1-E01": {
  "A4": {
   "Klassenkopf richtig": ["Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Rechnung, mit großem R.",
    "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Rechnung, mit großem R."]
  },
  "A7": {
   "Klassenkopf richtig": ["Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Kunde, mit großem K.",
    "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Kunde, mit großem K."]
  }
 },
 "12.1-E02": {
  "A3": {
   "nummer: int": ["Es fehlt das Attribut nummer. Es ist privat. Es speichert eine ganze Zahl.",
    "Das Attribut nummer fehlt oder stimmt nicht. Es ist privat und speichert eine ganze Zahl."],
   "kunde: String": ["Es fehlt das Attribut kunde. Es ist privat. Es speichert einen Text.",
    "Das Attribut kunde fehlt oder stimmt nicht. Es ist privat und speichert einen Text."],
   "netto: double": ["Es fehlt das Attribut netto. Es ist privat. Es speichert eine Kommazahl.",
    "Das Attribut netto fehlt oder stimmt nicht. Es ist privat und speichert eine Kommazahl."],
   "bezahlt: boolean": ["Es fehlt das Attribut bezahlt. Es ist privat. Es speichert nur ja oder nein.",
    "Das Attribut bezahlt fehlt oder stimmt nicht. Es ist privat und speichert nur ja oder nein."]
  }
 },
 "12.1-E03": {
  "A3": {
   "main-Methode richtig": ["Der Kopf der main-Methode stimmt noch nicht. Schreiben Sie ihn genau so wie in der Information.",
    "Der Kopf der main-Methode fehlt oder passt nicht. Übernehmen Sie ihn Zeichen für Zeichen aus der Information."],
   "Brutto wird berechnet": ["Rechnen Sie das Brutto aus: Netto mal 1,19. In Java steht statt Komma ein Punkt.",
    "Das Brutto wird noch nicht berechnet. Brutto ist der Nettobetrag mal 1,19. In Java schreiben Sie Kommazahlen mit Punkt."]
  },
  "A6": {
   "Umsatzsteuer berechnet": ["Rechnen Sie die Umsatzsteuer aus. Sie ist 19 % vom Netto.",
    "Die Umsatzsteuer wird noch nicht berechnet. Sie beträgt 19 % vom Nettobetrag."],
   "auf Cent gerundet": ["Das Brutto ist noch nicht auf Cent gerundet. Wie das geht, steht in der Information bei Math.round.",
    "Der Bruttobetrag ist noch nicht auf Cent gerundet. Die Information zeigt, wie Sie mit Math.round auf zwei Nachkommastellen runden."]
  },
  "A8": {
   "2 % Skonto": ["Rechnen Sie das Skonto aus. Es ist 2 % vom Brutto.",
    "Das Skonto wird noch nicht berechnet. Es beträgt 2 % vom Bruttobetrag."]
  }
 },
 "12.1-E04": {
  "A5": {
   "Rechnungszeile wird ausgegeben": ["Die Zeile mit der Rechnung fehlt noch. Sie beginnt mit dem Wort Rechnung. Dann kommen Nummer und Kunde.",
    "Die Rechnungszeile wird noch nicht ausgegeben. Sie beginnt mit dem Wort Rechnung, danach folgen Nummer und Kunde wie in der Skizze."]
  }
 },
 "12.1-E05": {
  "A3": {
   "Konstruktorkopf richtig": ["Der Kopf des Konstruktors stimmt noch nicht. Er heißt wie die Klasse. Er bekommt Nummer, Kunde und Netto, in dieser Reihenfolge.",
    "Der Konstruktorkopf passt noch nicht. Der Konstruktor heißt wie die Klasse, hat keinen Rückgabetyp und bekommt Nummer, Kunde und Nettobetrag in dieser Reihenfolge."],
   "this.nummer gesetzt": ["Speichern Sie die Nummer im Attribut. Das Attribut erkennen Sie an this.",
    "Die Nummer wird noch nicht im Attribut gespeichert. Mit this unterscheiden Sie das Attribut vom gleichnamigen Parameter."],
   "bezahlt = false": ["Eine neue Rechnung ist noch nicht bezahlt. Setzen Sie bezahlt im Konstruktor auf false.",
    "Eine neue Rechnung ist noch nicht bezahlt. Setzen Sie das Attribut bezahlt im Konstruktor auf false."]
  },
  "A6": {
   "Brutto aus dem Objekt berechnet": ["Rechnen Sie das Brutto mit dem Netto aus dem Objekt aus. Schreiben Sie dafür den Namen des Objekts, einen Punkt und das Attribut.",
    "Berechnen Sie das Brutto aus dem Nettobetrag, der im Objekt gespeichert ist. Den Wert erreichen Sie über den Namen des Objekts und einen Punkt."]
  }
 },
 "12.1-E07": {
  "A4": {
   "Klasse Bonuskonto": ["Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Bonuskonto.",
    "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Bonuskonto."],
   "Konstruktor richtig": ["Der Konstruktor stimmt noch nicht. Er heißt wie die Klasse. Er bekommt erst den Kunden als Text, dann die Punkte als ganze Zahl.",
    "Der Konstruktor passt noch nicht. Er heißt wie die Klasse und bekommt zuerst den Kunden als Text, dann die Punkte als ganze Zahl."],
   "Methode anzeigen()": ["Die Methode anzeigen fehlt oder ihr Kopf stimmt nicht. Sie ist öffentlich. Sie gibt nichts zurück und bekommt nichts.",
    "Die Methode anzeigen fehlt oder ihr Kopf passt nicht. Sie ist öffentlich, gibt nichts zurück und hat keine Parameter."],
   "Ausgabe beginnt mit dem Kunden": ["Die Ausgabe soll mit dem Kunden beginnen. Dann kommen ein Doppelpunkt, die Punkte und das Wort Punkte.",
    "Die Ausgabe in anzeigen beginnt noch nicht mit dem Kunden. Danach folgen ein Doppelpunkt, die Punktzahl und das Wort Punkte."]
  },
  "A6": {
   "Bonus am Objekt gebucht": ["Der Bonus wird noch nicht gebucht. Rufen Sie die Methode für den Bonus am richtigen Konto auf.",
    "Der Willkommensbonus wird noch nicht gebucht. Rufen Sie die Methode an dem Konto auf, das den Bonus bekommen soll."],
   "drei Konten angezeigt": ["Noch nicht alle drei Konten werden angezeigt. Jedes Konto braucht einen Aufruf von anzeigen.",
    "Es werden noch nicht alle drei Konten angezeigt. Rufen Sie anzeigen an jedem Konto einmal auf."]
  },
  "A8": {
   "Methodenkopf richtig": ["Die Methode anzeigenKurz fehlt oder ihr Kopf stimmt nicht. Sie ist öffentlich. Sie gibt nichts zurück und bekommt nichts.",
    "Die Methode anzeigenKurz fehlt oder ihr Kopf passt nicht. Sie ist öffentlich, gibt nichts zurück und hat keine Parameter."],
   "Ausgabe richtig": ["Die Ausgabe stimmt noch nicht. Sie zeigt nur die Punkte und dahinter ein Leerzeichen und P. mit Punkt, zum Beispiel 340 P.",
    "Die Ausgabe passt noch nicht. Sie zeigt nur die Punktzahl, dahinter ein Leerzeichen und P. mit Punkt, zum Beispiel 340 P."]
  }
 },
 "12.1-E08": {
  "A4": {
   "gutschreiben(int …)": ["Der Kopf von gutschreiben stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt die Anzahl der Punkte als ganze Zahl.",
    "Der Kopf von gutschreiben passt noch nicht. Die Methode gibt nichts zurück und bekommt die Anzahl der Punkte als ganze Zahl."],
   "Punkte werden addiert": ["Die Punkte werden noch nicht mehr. Der neue Stand ist der alte Stand plus die Anzahl.",
    "In gutschreiben werden die Punkte noch nicht erhöht. Der neue Punktestand ist der alte plus die Anzahl."],
   "berechneWert() mit Rückgabetyp double": ["Der Kopf von berechneWert stimmt noch nicht. Die Methode gibt eine Kommazahl zurück. Sie bekommt nichts.",
    "Der Kopf von berechneWert passt noch nicht. Die Methode gibt eine Kommazahl zurück und hat keine Parameter."],
   "return mit 10.0": ["Der Wert stimmt noch nicht. 10 Punkte sind 1 Euro. Teilen Sie durch eine Kommazahl, sonst fallen die Cent weg.",
    "berechneWert liefert noch nicht den richtigen Wert. 10 Punkte sind 1 Euro wert. Teilen Sie durch eine Kommazahl, sonst schneidet Java die Nachkommastellen ab."]
  },
  "A6": {
   "Konto mit 340 Punkten": ["Das Konto von Zweirad Brenner mit 340 Punkten fehlt noch. Schreiben Sie den Namen genau so.",
    "Das Konto für Zweirad Brenner mit 340 Punkten wird noch nicht erzeugt. Achten Sie auf die genaue Schreibweise des Namens."],
   "200 Punkte gutgeschrieben": ["Die 200 Punkte für die Schulung fehlen noch. Rufen Sie die passende Methode am Konto auf.",
    "Die 200 Punkte für die Schulung werden noch nicht gutgeschrieben. Rufen Sie dafür die passende Methode am Konto auf."],
   "100 Punkte eingelöst": ["Die 100 Punkte werden noch nicht eingelöst. Rufen Sie die passende Methode am Konto auf.",
    "Die 100 Punkte werden noch nicht eingelöst. Rufen Sie dafür die passende Methode am Konto auf."],
   "Wert berechnet": ["Der Wert wird noch nicht berechnet. Rufen Sie berechneWert am Konto auf.",
    "Der Wert des Kontos wird noch nicht berechnet. Speichern Sie das Ergebnis von berechneWert in einer Variablen und geben Sie es aus."]
  },
  "A7": {
   "Methodenkopf mit boolean und Parameter": ["Der Kopf von reichtFuer stimmt noch nicht. Die Methode gibt true oder false zurück. Sie bekommt die Anzahl als ganze Zahl.",
    "Der Kopf von reichtFuer passt noch nicht. Die Methode liefert true oder false und bekommt die benötigte Anzahl Punkte als ganze Zahl."],
   "Vergleich mit >=": ["Geben Sie direkt den Vergleich zurück: Hat das Konto genug Punkte? Genau gleich viele Punkte reichen auch.",
    "Das Ergebnis passt noch nicht. Geben Sie direkt das Ergebnis des Vergleichs zurück: Hat das Konto mindestens so viele Punkte wie verlangt?"]
  },
  "A8": {
   "zwei Parameter": ["Der Kopf von uebertragen stimmt noch nicht. Die Methode bekommt erst das Zielkonto, dann die Anzahl.",
    "Der Kopf von uebertragen passt noch nicht. Die Methode bekommt zuerst das Zielkonto, ein Objekt der Klasse Bonuskonto, und dann die Anzahl."],
   "Zielkonto bekommt die Punkte": ["Das Zielkonto bekommt die Punkte noch nicht. Rufen Sie am Zielkonto die Methode zum Gutschreiben auf.",
    "Das Zielkonto bekommt die Punkte noch nicht. Rufen Sie am Zielkonto die Methode auf, die Punkte gutschreibt."],
   "Punkte werden hier abgezogen": ["Die Punkte werden auf diesem Konto noch nicht abgezogen. Nutzen Sie die Methode zum Einlösen.",
    "Die Punkte werden auf diesem Konto noch nicht abgezogen. Nutzen Sie die vorhandene Methode zum Einlösen."]
  }
 },
 "12.1-E09": {
  "A4": {
   "kunde ist private": ["Das Attribut kunde ist noch nicht geschützt. Machen Sie es privat.",
    "Das Attribut kunde ist noch nicht geschützt. Machen Sie es privat, damit nur die Klasse selbst es ändern kann."],
   "punkte ist private": ["Das Attribut punkte ist noch nicht geschützt. Machen Sie es privat.",
    "Das Attribut punkte ist noch nicht geschützt. Machen Sie es privat, damit nur die Klasse selbst es ändern kann."],
   "Getter getPunkte()": ["Der Getter für die Punkte fehlt oder sein Kopf stimmt nicht. Er heißt getPunkte. Er gibt eine ganze Zahl zurück.",
    "Der Getter für die Punkte fehlt oder sein Kopf passt nicht. Er heißt getPunkte, ist öffentlich und gibt eine ganze Zahl zurück."],
   "Getter getKunde()": ["Der Getter für den Kunden fehlt oder sein Kopf stimmt nicht. Er heißt getKunde. Er gibt einen Text zurück.",
    "Der Getter für den Kunden fehlt oder sein Kopf passt nicht. Er heißt getKunde, ist öffentlich und gibt einen Text zurück."],
   "Prüfung in einloesen": ["einloesen prüft noch nicht, ob genug Punkte da sind. Ziehen Sie nur ab, wenn das Konto genug Punkte hat.",
    "einloesen prüft noch nicht, ob genug Punkte da sind. Ziehen Sie nur ab, wenn die Anzahl höchstens so groß ist wie der Punktestand."]
  },
  "A6": {
   "Setter setKunde": ["Der Setter fehlt oder sein Kopf stimmt nicht. Er heißt setKunde. Er gibt nichts zurück. Er bekommt den neuen Namen als Text.",
    "Der Setter fehlt oder sein Kopf passt nicht. Er heißt setKunde, gibt nichts zurück und bekommt den neuen Namen als Text."],
   "this.kunde = kunde;": ["Der Setter speichert den neuen Namen noch nicht. Das Attribut erkennen Sie an this.",
    "Der Setter speichert den neuen Namen noch nicht im Attribut. Mit this unterscheiden Sie Attribut und Parameter."],
   "Buchungen in der richtigen Reihenfolge": ["Die Buchungen fehlen oder die Reihenfolge stimmt nicht. Erst einlösen, dann gutschreiben, dann wieder einlösen. Die Zahlen stehen in der Aufgabe.",
    "Die Buchungen fehlen oder stehen in der falschen Reihenfolge. Spielen Sie den Fall genau wie in der Aufgabe durch: erst einlösen, dann gutschreiben, dann wieder einlösen."]
  },
  "A7": {
   "beide Bedingungen mit &&": ["Die Bedingung lässt noch negative Zahlen durch. Zwei Dinge müssen gelten: Die Anzahl ist größer als 0. Und das Konto hat genug Punkte.",
    "Die Bedingung wehrt negative Anzahlen noch nicht ab. Verbinden Sie zwei Bedingungen mit „und“: Die Anzahl ist größer als 0 und höchstens so groß wie der Punktestand."]
  }
 },
 "12.1-E10": {
  "A3": {
   "Klasse Sendung": ["Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Sendung.",
    "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Sendung."],
   "Methode berechneKosten()": ["Die Methode berechneKosten fehlt oder ihr Kopf stimmt nicht. Sie gibt eine Kommazahl zurück. Sie bekommt nichts.",
    "Die Methode berechneKosten fehlt oder ihr Kopf passt nicht. Sie ist öffentlich, gibt eine Kommazahl zurück und hat keine Parameter."],
   "Bedingung gewicht <= 2": ["Die Bedingung stimmt noch nicht. Bis 2 kg gilt der günstige Preis. Auch genau 2 kg sind noch günstig.",
    "Die Bedingung für leichte Sendungen fehlt oder passt nicht. Bis einschließlich 2 kg gilt der günstige Preis."],
   "else-Zweig": ["Es fehlt der Fall „sonst“: Alle schwereren Sendungen kosten 7,50 Euro.",
    "Der Fall für alle schwereren Sendungen fehlt noch. Sonst kostet der Versand 7,50 Euro."]
  },
  "A6": {
   "alle drei angezeigt": ["Noch nicht alle drei Sendungen werden angezeigt. Jede Sendung braucht einen Aufruf von anzeigen.",
    "Es werden noch nicht alle drei Sendungen angezeigt. Rufen Sie anzeigen an jeder Sendung einmal auf."]
  },
  "A7": {
   "Methodenkopf mit boolean": ["Der Kopf von istSperrgut stimmt noch nicht. Die Methode gibt true oder false zurück. Sie bekommt nichts.",
    "Der Kopf von istSperrgut passt noch nicht. Die Methode liefert true oder false und hat keine Parameter."],
   "Grenze 31.5 mit >": ["Die Grenze stimmt noch nicht. Sperrgut ist schwerer als 31,5 kg. Genau 31,5 kg ist noch kein Sperrgut.",
    "Die Grenze fehlt oder passt nicht. Sperrgut ist alles, was schwerer als 31,5 kg ist. Genau 31,5 kg ist noch kein Sperrgut."]
  }
 },
 "12.1-E11": {
  "A3": {
   "erste Stufe bis 2 kg": ["Die erste Stufe fehlt oder stimmt nicht. Sie gilt bis 2 kg, auch für genau 2 kg.",
    "Die erste Stufe fehlt oder passt nicht. Sie gilt bis einschließlich 2 kg."],
   "zweite Stufe bis 10 kg": ["Die zweite Stufe fehlt oder stimmt nicht. Sie gilt bis 10 kg, auch für genau 10 kg. Hängen Sie sie mit else if an die erste Stufe an.",
    "Die zweite Stufe fehlt oder passt nicht. Sie gilt bis einschließlich 10 kg und schließt mit else if an die erste Stufe an."],
   "dritte Stufe bis 31.5 kg": ["Die dritte Stufe fehlt oder stimmt nicht. Sie gilt bis 31,5 kg, auch für genau 31,5 kg.",
    "Die dritte Stufe fehlt oder passt nicht. Sie gilt bis einschließlich 31,5 kg und schließt ebenfalls mit else if an."],
   "Spedition 45.0": ["Die letzte Stufe fehlt. Alles über 31,5 kg geht per Spedition. Den Preis finden Sie in der Preisstaffel.",
    "Die letzte Stufe fehlt: Alles über 31,5 kg geht per Spedition. Den Preis dafür finden Sie in der Preisstaffel."],
   "kosten wird zurückgegeben": ["Die Methode gibt den Preis am Ende noch nicht zurück.",
    "Am Ende gibt die Methode den gespeicherten Preis noch nicht zurück."]
  },
  "A6": {
   "Attribut art": ["Es fehlt das Attribut art. Es ist privat. Es speichert die Versandart als Text.",
    "Das Attribut art fehlt. Es ist privat und speichert die Versandart als Text."],
   "Konstruktor mit drei Parametern": ["Der Konstruktor bekommt die Versandart noch nicht. Er braucht drei Werte: Empfänger, Gewicht und Art.",
    "Der Konstruktor bekommt die Versandart noch nicht mit. Er braucht drei Parameter: Empfänger, Gewicht und Art, in dieser Reihenfolge."],
   "switch über art": ["Es fehlt der switch für die Versandart.",
    "Die Fallunterscheidung nach der Versandart fehlt. Der switch entscheidet anhand des Attributs für die Versandart."],
   "Express mit break": ["Der Fall Express fehlt oder hat am Ende kein break. Bei Express kommen 7,50 Euro dazu.",
    "Der Fall Express fehlt oder endet nicht mit break. Bei Express kommen 7,50 Euro zu den Kosten dazu."],
   "Abholung": ["Der Fall Abholung fehlt. Bei Abholung kostet der Versand nichts.",
    "Der Fall Abholung fehlt. Bei Abholung kostet der Versand nichts."],
   "Testfall Express": ["Der Testfall fehlt: Zweirad Brenner, 8 kg, Express. Achten Sie auf die Reihenfolge der Werte.",
    "Der Testfall fehlt: Zweirad Brenner, 8 kg, Express. Achten Sie auf die Reihenfolge der Werte im Konstruktor."]
  },
  "A7": {
   "Methodenkopf": ["Der Kopf von pruefeVersandart stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt nichts.",
    "Der Kopf von pruefeVersandart passt noch nicht. Die Methode gibt nichts zurück und hat keine Parameter."],
   "Text mit equals verglichen": ["Die Versandart wird noch nicht richtig verglichen. Bei Texten nehmen Sie equals, nicht ==. Express hat das Kürzel E.",
    "Die Versandart wird noch nicht richtig verglichen. Texte vergleichen Sie mit equals, nicht mit ==. Express hat das Kürzel E."],
   "Grenze 31.5": ["Die Grenze stimmt noch nicht. Gemeint ist: schwerer als 31,5 kg.",
    "Die Grenze fehlt oder passt nicht. Gemeint ist: schwerer als 31,5 kg."]
  }
 },
 "12.1-E12": {
  "A3": {
   "Scanner importiert": ["Der import für den Scanner fehlt. Er steht ganz oben, vor der Klasse.",
    "Der Scanner ist noch nicht importiert. Die import-Zeile steht ganz oben, vor der Klasse."],
   "do-Schleife": ["Die Schleife für das Menü fehlt. Das Menü soll mindestens einmal kommen. Dafür gibt es die do-while-Schleife.",
    "Die Menüschleife fehlt. Das Menü soll mindestens einmal erscheinen. Dafür brauchen Sie eine Schleife mit der Prüfung am Ende."],
   "Fußbedingung mit Semikolon": ["Die Bedingung am Ende der Menüschleife fehlt oder stimmt nicht. Das Menü läuft, bis jemand 0 wählt. Hinter der Bedingung steht ein Semikolon.",
    "Die Bedingung am Ende der Menüschleife fehlt oder passt nicht. Das Menü läuft, solange nicht 0 gewählt wurde. Vergessen Sie das Semikolon hinter der Bedingung nicht."],
   "Eingabeprüfung mit while": ["Die Prüfung der Eingabe fehlt. Ist das Gewicht 0 oder kleiner, fragt das Programm noch einmal.",
    "Die Eingabeprüfung fehlt. Solange das Gewicht 0 oder kleiner ist, fragt das Programm erneut nach."],
   "Sendung wird erzeugt": ["Aus den Eingaben wird noch keine Sendung erzeugt.",
    "Aus den Eingaben wird noch kein Objekt der Klasse Sendung erzeugt."]
  },
  "A6": {
   "Zähler anzahl startet bei 0": ["Der Zähler anzahl fehlt. Legen Sie ihn vor der Schleife an. Er ist eine ganze Zahl und beginnt bei 0.",
    "Der Zähler anzahl fehlt. Legen Sie ihn vor der Schleife als ganze Zahl mit dem Startwert 0 an."],
   "summe startet bei 0": ["Die Summe fehlt. Legen Sie sie vor der Schleife an. Sie ist eine Kommazahl und beginnt bei 0.",
    "Die Summe fehlt. Legen Sie sie vor der Schleife als Kommazahl mit dem Startwert 0 an."],
   "Zähler wird erhöht": ["Der Zähler wird noch nicht größer. Nach jeder Sendung kommt 1 dazu.",
    "Der Zähler wird noch nicht erhöht. Nach jeder berechneten Sendung kommt 1 dazu."],
   "Kosten werden addiert": ["Die Kosten werden noch nicht addiert. Nach jeder Sendung kommen ihre Kosten zur Summe dazu.",
    "Die Kosten werden noch nicht addiert. Nach jeder Sendung kommen ihre Kosten zur Summe dazu."],
   "Bilanz wird ausgegeben": ["Die Tagesbilanz fehlt noch. Nach der Schleife kommt eine Zeile wie im Beispiel der Aufgabe.",
    "Die Tagesbilanz wird noch nicht ausgegeben. Nach der Schleife erscheint eine Zeile wie im Beispiel der Aufgabe."]
  },
  "A7": {
   "Zähler versuche": ["Der Zähler versuche fehlt. Legen Sie ihn vor der Schleife an.",
    "Der Zähler versuche fehlt. Legen Sie ihn vor der Schleife als ganze Zahl an."],
   "zwei Bedingungen mit &&": ["Die Schleife prüft noch nicht beides. Sie läuft nur, solange die Eingabe falsch ist und noch Versuche übrig sind.",
    "Die Schleifenbedingung prüft noch nicht beides. Wiederholen Sie nur, solange die Eingabe ungültig ist und noch Versuche übrig sind."],
   "Zähler wird erhöht": ["Der Zähler wird in der Schleife noch nicht größer.",
    "Der Zähler versuche wird in der Schleife noch nicht erhöht."],
   "Meldung": ["Die Meldung nach drei Fehlversuchen fehlt noch. Den Text finden Sie in der Aufgabe.",
    "Nach drei ungültigen Eingaben fehlt noch die Meldung aus der Aufgabe."]
  }
 },
 "12.1-E12b": {
  "A3": {
   "Methodenkopf mit Parameter": ["Der Kopf von druckeEtiketten stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt die Anzahl der Pakete als ganze Zahl.",
    "Der Kopf von druckeEtiketten passt noch nicht. Die Methode gibt nichts zurück und bekommt die Anzahl der Pakete als ganze Zahl."],
   "for-Kopf richtig": ["Der Kopf der for-Schleife stimmt noch nicht. Der Zähler i läuft von 1 bis anzahl. Auch anzahl selbst gehört dazu.",
    "Der Kopf der for-Schleife passt noch nicht. Die Zählvariable i läuft von 1 bis einschließlich anzahl."],
   "Ausgabe mit Zähler": ["Die Ausgabe stimmt noch nicht. Jede Zeile beginnt mit dem Wort Paket und der Nummer aus dem Zähler.",
    "Die Ausgabe passt noch nicht. Jede Zeile beginnt mit dem Wort Paket und der Nummer aus der Zählvariablen."]
  },
  "A6": {
   "for von 1 bis 12": ["Die Schleife fehlt oder läuft nicht von 1 bis 12. Auch 12 gehört dazu.",
    "Die Schleife fehlt oder läuft nicht von 1 bis einschließlich 12."],
   "Sendung im Rumpf mit dem Zähler erzeugt": ["In der Schleife wird noch keine Sendung erzeugt. Nehmen Sie den Zähler als Gewicht und die Versandart Standard.",
    "Im Schleifenrumpf wird noch keine Sendung mit dem aktuellen Gewicht erzeugt. Nehmen Sie die Zählvariable als Gewicht und den Standardversand."],
   "Kosten berechnet": ["Die Kosten der Sendung werden noch nicht berechnet.",
    "Die Kosten der Sendung werden noch nicht berechnet. Fragen Sie die Sendung danach."],
   "Ausgabeformat": ["Die Ausgabe stimmt noch nicht. Jede Zeile sieht so aus wie in der Aufgabe: Gewicht, kg, Doppelpunkt, Preis, Euro.",
    "Das Ausgabeformat passt noch nicht. Jede Zeile sieht aus wie in der Aufgabe: Gewicht, kg, Doppelpunkt, Preis, Euro."]
  },
  "A7": {
   "Methodenkopf mit int": ["Der Kopf von berechnePaketanzahl stimmt noch nicht. Die Methode gibt eine ganze Zahl zurück. Sie bekommt nichts.",
    "Der Kopf von berechnePaketanzahl passt noch nicht. Die Methode gibt eine ganze Zahl zurück und hat keine Parameter."],
   "Ergebnis zurückgeben": ["Die Methode gibt die gezählten Pakete noch nicht zurück.",
    "Am Ende gibt die Methode die gezählten Pakete noch nicht zurück."]
  }
 },
 "12.1-E13": {
  "A3": {
   "Attribut vom Typ Lieferant": ["Das Attribut für den Lieferanten fehlt. Sein Typ ist die Klasse Lieferant.",
    "Das Attribut für den Lieferanten fehlt. Es ist privat, und sein Datentyp ist die Klasse Lieferant."],
   "Konstruktor mit Lieferant": ["Der Konstruktor stimmt noch nicht. Er bekommt vier Werte: Nummer, Bezeichnung, Bestand und als Letztes den Lieferanten.",
    "Der Konstruktor passt noch nicht. Er bekommt vier Werte: Artikelnummer, Bezeichnung, Bestand und als vierten das Lieferant-Objekt."],
   "Lieferant gespeichert": ["Der Konstruktor speichert den Lieferanten noch nicht im Attribut.",
    "Der Konstruktor speichert den Lieferanten noch nicht im Attribut. Gehen Sie vor wie bei den anderen Attributen."],
   "anzeigen() fragt den Lieferanten": ["anzeigen zeigt den Lieferanten noch nicht. Fragen Sie das Lieferant-Objekt mit seinem Getter nach der Firma.",
    "anzeigen zeigt den Lieferanten noch nicht. Fragen Sie das Lieferant-Objekt über seinen Getter nach der Firma."]
  }
 },
 "12.1-E15": {
  "A3": {
   "ArrayList importiert": ["Der import für die ArrayList fehlt. Er steht ganz oben, vor der Klasse.",
    "Die ArrayList ist noch nicht importiert. Die import-Zeile steht ganz oben, vor der Klasse."],
   "Liste als Attribut": ["Das Attribut für die Liste fehlt. Es ist privat. Es ist eine ArrayList für Artikel.",
    "Das Attribut für die Liste fehlt. Es ist privat und eine ArrayList, die Artikel aufnimmt."],
   "Liste im Konstruktor angelegt": ["Der Konstruktor legt die Liste noch nicht an. Ohne neue Liste kann das Lager nichts speichern.",
    "Der Konstruktor legt die Liste noch nicht an. Ohne eine neue, leere Liste kann das Lager nichts speichern."],
   "for-each über die Artikel": ["Die for-each-Schleife über alle Artikel fehlt oder stimmt nicht.",
    "Die for-each-Schleife über alle Artikel der Liste fehlt oder passt nicht."],
   "gesamtBestand()": ["Die Methode gesamtBestand fehlt oder ihr Kopf stimmt nicht. Sie gibt eine ganze Zahl zurück. Sie bekommt nichts.",
    "Die Methode gesamtBestand fehlt oder ihr Kopf passt nicht. Sie gibt eine ganze Zahl zurück und hat keine Parameter."]
  },
  "A6": {
   "Methodenkopf richtig": ["Der Kopf von zaehleKnappe stimmt noch nicht. Die Methode gibt eine ganze Zahl zurück. Sie bekommt nichts.",
    "Der Kopf von zaehleKnappe passt noch nicht. Die Methode gibt eine ganze Zahl zurück und hat keine Parameter."],
   "Zähler beginnt bei 0": ["Der Zähler fehlt. Legen Sie ihn vor der Schleife an. Er beginnt bei 0.",
    "Der Zähler fehlt. Legen Sie ihn vor der Schleife als ganze Zahl mit dem Startwert 0 an."],
   "for-each über die Artikel": ["Die for-each-Schleife über alle Artikel fehlt oder stimmt nicht.",
    "Die for-each-Schleife über alle Artikel der Liste fehlt oder passt nicht."],
   "istKnapp() gefragt": ["Die Schleife fragt noch nicht, ob der Artikel knapp ist. Dafür hat der Artikel die Methode istKnapp.",
    "Die Schleife fragt den Artikel noch nicht, ob er knapp ist. Nutzen Sie dafür seine Methode istKnapp."],
   "Anzahl zurückgegeben": ["Die Methode gibt den Zähler am Ende noch nicht zurück.",
    "Am Ende gibt die Methode den Zähler noch nicht zurück."]
  }
 },
 "12.1-E16": {
  "A3": {
   "suche liefert einen Artikel": ["Der Kopf von suche stimmt noch nicht. Die Methode gibt einen Artikel zurück. Sie bekommt die Artikelnummer als ganze Zahl.",
    "Der Kopf von suche passt noch nicht. Die Methode liefert einen Artikel und bekommt die Artikelnummer als ganze Zahl."],
   "return null, wenn nichts gefunden": ["Es fehlt der Fall „nichts gefunden“. Passt nach der Schleife kein Artikel, gibt suche null zurück.",
    "Es fehlt der Fall „nichts gefunden“. Steht nach der Schleife fest, dass kein Artikel passt, liefert suche null."],
   "auslagern mit Nummer und Menge": ["Der Kopf von auslagern stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt Nummer und Menge als ganze Zahlen.",
    "Der Kopf von auslagern passt noch nicht. Die Methode gibt nichts zurück und bekommt Artikelnummer und Menge als ganze Zahlen."],
   "Prüfung auf null": ["auslagern prüft noch nicht, ob suche einen Artikel gefunden hat.",
    "auslagern prüft noch nicht, ob suche überhaupt einen Artikel gefunden hat."]
  },
  "A6": {
   "Methodenkopf richtig": ["Der Kopf von knappeVonLieferant stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt den Namen der Firma als Text.",
    "Der Kopf von knappeVonLieferant passt noch nicht. Die Methode gibt nichts zurück und bekommt den Namen der Firma als Text."],
   "for-each über die Artikel": ["Die for-each-Schleife über alle Artikel fehlt oder stimmt nicht.",
    "Die for-each-Schleife über alle Artikel der Liste fehlt oder passt nicht."],
   "nur knappe Artikel": ["Es werden noch nicht nur die knappen Artikel ausgewählt. Fragen Sie jeden Artikel, ob er knapp ist.",
    "Es werden noch nicht nur die knappen Artikel ausgewählt. Fragen Sie jeden Artikel, ob er knapp ist."],
   "Firma mit equals verglichen": ["Die Firma wird noch nicht richtig verglichen. Fragen Sie den Artikel nach dem Lieferanten und den Lieferanten nach der Firma. Vergleichen Sie mit equals.",
    "Die Firma wird noch nicht richtig verglichen. Fragen Sie den Artikel nach seinem Lieferanten, den Lieferanten nach der Firma, und vergleichen Sie mit equals."]
  },
  "A7": {
   "Methodenkopf richtig": ["Der Kopf von entfernen stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt die Artikelnummer als ganze Zahl.",
    "Der Kopf von entfernen passt noch nicht. Die Methode gibt nichts zurück und bekommt die Artikelnummer als ganze Zahl."],
   "nutzt suche": ["entfernen nutzt suche noch nicht. Lassen Sie suche den Artikel zur Nummer finden.",
    "entfernen nutzt suche noch nicht. Lassen Sie suche den Artikel zur Nummer finden, wie bei auslagern."],
   "aus der Liste entfernt": ["Der Artikel wird noch nicht aus der Liste entfernt. Die ArrayList hat dafür eine eigene Methode.",
    "Der gefundene Artikel wird noch nicht aus der Liste entfernt. Die ArrayList hat dafür eine eigene Methode."],
   "Prüfung auf null": ["entfernen prüft noch nicht, ob suche einen Artikel gefunden hat. Bei einer unbekannten Nummer kommt eine Meldung.",
    "entfernen prüft noch nicht, ob suche einen Artikel gefunden hat. Für eine unbekannte Nummer soll eine Meldung erscheinen."]
  },
  "A8": {
   "Methodenkopf unverändert": ["Der Kopf von hinzufuegen soll so bleiben, wie er war. Die Methode gibt nichts zurück. Sie bekommt einen Artikel.",
    "Der Kopf von hinzufuegen soll unverändert bleiben: Die Methode gibt nichts zurück und bekommt einen Artikel."],
   "sucht die Nummer des neuen Artikels": ["hinzufuegen sucht die Nummer des neuen Artikels noch nicht. Geben Sie suche die Nummer des neuen Artikels.",
    "hinzufuegen sucht die Nummer des neuen Artikels noch nicht. Geben Sie suche die Artikelnummer des neuen Artikels mit."],
   "Prüfung auf null": ["Es fehlt die Prüfung, ob suche nichts gefunden hat. Nur dann ist die Nummer noch frei.",
    "Es fehlt die Prüfung, ob suche nichts gefunden hat. Nur dann ist die Nummer noch frei."],
   "nur dann hinzufügen": ["Der Artikel kommt noch nicht in die Liste, wenn die Nummer frei ist.",
    "Der Artikel wird noch nicht in die Liste aufgenommen, wenn die Nummer frei ist."]
  }
 },
 "12.1-E17": {
  "A3": {
   "extends Kunde": ["Der Kopf der Klasse stimmt noch nicht. Privatkunde erbt von Kunde, genau wie Firmenkunde.",
    "Der Klassenkopf passt noch nicht. Privatkunde erbt von Kunde, genau wie Firmenkunde."],
   "super(…) mit drei Werten": ["Der Konstruktor gibt die drei gemeinsamen Werte noch nicht an Kunde weiter. Schauen Sie in Firmenkunde nach.",
    "Der Konstruktor gibt die drei gemeinsamen Werte noch nicht an die Oberklasse weiter. Schauen Sie in Firmenkunde nach, wie das geht."],
   "eigenes Attribut": ["Das eigene Attribut ersteBestellung fehlt. Es ist privat. Es speichert nur ja oder nein.",
    "Das eigene Attribut ersteBestellung fehlt. Es ist privat und speichert nur ja oder nein."]
  },
  "A6": {
   "Firmenkunde erzeugt": ["Der Firmenkunde 601 wird noch nicht erzeugt.",
    "Der Firmenkunde 601 wird noch nicht erzeugt. Die Daten stehen in der Aufgabe und im Material."]
  }
 },
 "12.1-E18": {
  "A3": {
   "gleicher Methodenkopf": ["Der Kopf muss genau so sein wie in Kunde. Die Methode ist öffentlich. Sie gibt eine Kommazahl zurück und bekommt nichts.",
    "Der Methodenkopf muss genau so lauten wie in der Oberklasse Kunde: öffentlich, Rückgabe als Kommazahl, keine Parameter."],
   "Regel für die erste Bestellung": ["Die Regel für die erste Bestellung fehlt. Fragen Sie das Attribut ersteBestellung mit if ab.",
    "Die Regel für die erste Bestellung fehlt. Fragen Sie das Attribut ersteBestellung in einer Bedingung ab."]
  },
  "A6": {
   "Liste vom Typ Kunde": ["Die Liste fehlt oder hat den falschen Typ. Sie muss Kunden aufnehmen. Dann passen Firmen- und Privatkunden hinein.",
    "Die Liste fehlt oder hat den falschen Typ. Sie muss Kunden aufnehmen, damit Firmen- und Privatkunden hineinpassen."],
   "for-each über Kunde": ["Die for-each-Schleife über alle Kunden fehlt. Der Typ in der Schleife ist Kunde.",
    "Die for-each-Schleife über alle Kunden fehlt. Die Schleifenvariable hat den Typ der Oberklasse."],
   "Preis für 680": ["Der Preis der Schulung wird noch nicht berechnet. Fragen Sie jeden Kunden nach seinem Preis für 680 Euro.",
    "Der Preis der Schulung wird noch nicht berechnet. Fragen Sie jeden Kunden nach seinem Preis für 680 Euro."]
  }
 },
 "12.1-E19": {
  "A3": {
   "try-Block": ["Der try-Block fehlt. Die Umwandlung der Eingabe gehört hinein.",
    "Der try-Block fehlt. Die Umwandlung der Eingabe gehört in einen try-Block."],
   "catch für NumberFormatException": ["Der catch-Block fehlt oder fängt den falschen Fehler. Den Namen des Fehlers finden Sie in der Information.",
    "Der catch-Block für den Umwandlungsfehler fehlt oder fängt die falsche Ausnahme ab. Die Information nennt den Namen der Ausnahme."],
   "Integer.parseInt": ["Die Eingabe wird noch nicht in eine ganze Zahl umgewandelt.",
    "Die Eingabe wird noch nicht in eine ganze Zahl umgewandelt. Die Information zeigt, mit welcher Methode das geht."],
   "Wiederholung bis ok": ["Die Wiederholung fehlt. Das Programm fragt so lange, bis eine gültige Zahl kommt.",
    "Die Wiederholung fehlt. Die Abfrage läuft so lange, bis eine gültige Zahl eingegeben wurde."]
  },
  "A6": {
   "Double.parseDouble": ["Der Preis wird noch nicht in eine Kommazahl umgewandelt. Die Methode dafür steht in der Aufgabe.",
    "Der Preis wird noch nicht in eine Kommazahl umgewandelt. Die passende Methode steht in der Aufgabe."]
  }
 },
 "12.1-E20": {
  "A2": {
   "import": ["Der import für die Fenster fehlt. Er steht ganz oben, vor der Klasse.",
    "Der import für die Fenster fehlt. Die import-Zeile steht ganz oben, vor der Klasse."],
   "Eingabefenster": ["Das Fenster, das nach dem Namen fragt, fehlt noch.",
    "Das Eingabefenster, das nach dem Namen fragt, fehlt noch."],
   "Meldungsfenster": ["Das Fenster mit der Begrüßung fehlt oder stimmt nicht. Der erste Wert in der Klammer ist null.",
    "Das Meldungsfenster mit der Begrüßung fehlt oder passt nicht. Der erste Wert in der Klammer ist null."]
  },
  "A3": {
   "Auswahlliste mit kurse": ["Das Fenster zeigt die Kurse noch nicht als Liste zum Auswählen. Geben Sie dem Fenster das Array kurse mit.",
    "Das Eingabefenster zeigt die Kurse noch nicht als Auswahlliste. Geben Sie ihm das Array kurse mit."],
   "gewählten Kurs gesucht": ["Der gewählte Kurs wird noch nicht im Array gesucht. Vergleichen Sie jeden Eintrag mit der Auswahl. Bei Texten nehmen Sie equals.",
    "Der gewählte Kurs wird noch nicht im Array gesucht. Vergleichen Sie jeden Eintrag mit der Auswahl, bei Texten mit equals."],
   "Eingabefehler abgefangen": ["Ein Tippfehler bei der Teilnehmerzahl wird noch nicht abgefangen.",
    "Ein Eingabefehler bei der Teilnehmerzahl wird noch nicht abgefangen. Gehen Sie vor wie in E19."]
  },
  "A6": {
   "Bestätigungsfenster": ["Das Fenster zum Bestätigen fehlt. Es fragt vor der Erfolgsmeldung: Jetzt verbindlich buchen?",
    "Das Bestätigungsfenster fehlt. Es fragt vor der Erfolgsmeldung, ob verbindlich gebucht werden soll, und liefert die Antwort als Zahl."],
   "Ja-Antwort geprüft": ["Die Antwort wird noch nicht geprüft. Vergleichen Sie sie mit dem Wert für „Ja“ aus JOptionPane.",
    "Die Antwort wird noch nicht geprüft. Vergleichen Sie sie mit der Konstanten für „Ja“ aus JOptionPane."]
  }
 },
 "12.1-E21": {
  "A6": {
   "Schleife über alle Tage": ["Die Schleife über alle Tage fehlt oder stimmt nicht. Sie beginnt bei 0. Sie läuft, solange der Zähler kleiner als die Länge des Arrays ist.",
    "Die Schleife über alle Tage fehlt oder passt nicht. Sie beginnt beim Index 0 und läuft, solange der Index kleiner als die Länge des Arrays ist."],
   "Summe gebildet": ["Die Werte werden noch nicht addiert. In jeder Runde kommt der Wert des Tages zur Summe dazu.",
    "Die Werte werden noch nicht addiert. In jedem Durchlauf kommt der Wert des Tages zur Summe dazu."],
   "Maximum beginnt beim ersten Wert": ["Das Maximum beginnt noch nicht beim ersten Wert im Array.",
    "Das Maximum beginnt noch nicht beim ersten Wert des Arrays. So stimmt es auch, wenn alle Werte klein sind."],
   "Tage über 10 gezählt": ["Die Tage mit mehr als 10 Stück werden noch nicht gezählt. Prüfen Sie in der Schleife jeden Tag.",
    "Die Tage mit mehr als 10 Stück werden noch nicht gezählt. Prüfen Sie in der Schleife jeden Tageswert."]
  },
  "A7": {
   "Artikel eingetragen": ["Die Artikel stehen noch nicht im Array. Jeder Platz bekommt mit new einen eigenen Artikel.",
    "Die Artikel werden noch nicht in das Array eingetragen. Jeder Platz bekommt mit new einen eigenen Artikel."],
   "nur knappe Artikel": ["Die Schleife fragt die Artikel im Array noch nicht, ob sie knapp sind.",
    "Die Schleife fragt die Artikel im Array noch nicht, ob sie knapp sind. Nutzen Sie dafür istKnapp."]
  }
 },
 "12.1-E22": {
  "A3": {
   "Eingabefeld geleert": ["Das Feld für die Anzahl wird noch nicht leer. Setzen Sie seinen Text auf einen leeren Text.",
    "Das Eingabefeld für die Anzahl wird noch nicht geleert. Setzen Sie seinen Text auf einen leeren Text."],
   "Meldung geleert": ["Die Meldung wird noch nicht leer. Machen Sie es wie beim Eingabefeld.",
    "Die Meldung wird noch nicht geleert. Gehen Sie vor wie beim Eingabefeld."],
   "erster Kurs gewählt": ["Die Liste springt noch nicht auf den ersten Kurs zurück. Der erste Eintrag hat die Nummer 0.",
    "Die Auswahlliste springt noch nicht auf den ersten Kurs zurück. Der erste Eintrag hat die Nummer 0."]
  },
  "A5": {
   "gewählten Kurs geholt": ["Die Nummer des gewählten Kurses wird noch nicht aus der Liste geholt.",
    "Die Nummer des gewählten Kurses wird noch nicht aus der Auswahlliste geholt."],
   "Text in eine Zahl umgewandelt": ["Der Text aus dem Feld wird noch nicht in eine ganze Zahl umgewandelt.",
    "Der Text aus dem Eingabefeld wird noch nicht in eine ganze Zahl umgewandelt."],
   "Tippfehler abgefangen": ["Ein Tippfehler bei der Anzahl wird noch nicht abgefangen. Machen Sie es wie in E19 mit try und catch.",
    "Ein Tippfehler bei der Anzahl wird noch nicht abgefangen. Gehen Sie vor wie in E19 mit try und catch."],
   "Ergebnis angezeigt": ["Das Ergebnis steht noch nicht in der Meldung.",
    "Das Ergebnis wird noch nicht in der Meldung angezeigt."]
  },
  "A7": {
   "Attribut tagessumme": ["Das Attribut tagessumme fehlt. Es ist privat. Es speichert eine Kommazahl und beginnt bei 0.",
    "Das Attribut tagessumme fehlt. Es ist privat, speichert eine Kommazahl und beginnt bei 0."],
   "JLabel summeAnzeige": ["Das JLabel summeAnzeige wird noch nicht erzeugt.",
    "Das JLabel summeAnzeige wird noch nicht erzeugt. Am Anfang zeigt es 0.0 Euro."],
   "fünf Zeilen im Raster": ["Das Raster hat noch keine fünf Zeilen. Für die neue Zeile braucht es eine Zeile mehr.",
    "Das Raster hat noch keine fünf Zeilen. Für die neue Zeile braucht das GridLayout eine Zeile mehr."]
  }
 }
};
