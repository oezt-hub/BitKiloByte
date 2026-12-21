/* Reihe 4: Gesamthandlung und Teilhandlungen der Stunde (Lagerverwaltung, Herr Lindner). Texte als [einfach, standard]. */
module.exports = function (H, C) {
  const haupt = {
    titel: "Die Lagerverwaltung", auftraggeber: "Lager und Einkauf (Herr Lindner)", produkt: "Lagerverwaltung mit Artikeln, Lieferanten und Nachbestellliste",
    kurz: ["Herr Lindner führt die Bestandsliste des Lagers von Hand. Dabei gehen Dinge schief. Sie bauen eine Lagerverwaltung.", "Herr Lindner aus Lager und Einkauf führt die Bestandsliste bisher von Hand. Ziel der Reihe: eine Lagerverwaltung, die beliebig viele Artikel mit ihren Lieferanten verwaltet, Warenausgänge bucht und rechtzeitig zeigt, was nachbestellt werden muss."],
    lage: [
      "Die wheresoft GmbH verkauft Kassensysteme und das Zubehör dazu: Barcode-Scanner, Etikettendrucker, Thermorollen für Kassenbons. Herr Lindner leitet das Lager und den Einkauf. Er führt eine Bestandsliste. In jeder Zeile stehen die Artikelnummer, der Artikel, der Bestand und der Lieferant mit Ort.\n\nLetzte Woche ging einiges schief. Ein Kunde wartete drei Tage auf einen Etikettendrucker. Niemand hatte gemerkt, dass nur noch wenige da waren. Und eine Nachbestellung bei Scantec ging an die alte Adresse. Der Lieferant war umgezogen. Herr Lindner hatte den Ort aber nur in einer Zeile geändert.\n\nFrau Petersen aus der Entwicklung sagt: „Wir bauen eine **Lagerverwaltung** in Java. Eine neue Lieferantenadresse ändern wir dann nur noch an einer Stelle. Das Lager kann beliebig viele Artikel speichern. Und es sagt uns rechtzeitig, was knapp wird.“",
      "Die wheresoft GmbH verkauft Kassensysteme und das passende Zubehör – Barcode-Scanner, Etikettendrucker, Thermorollen für Kassenbons. Herr Lindner leitet Lager und Einkauf. Den Bestand führt er in einer **Bestandsliste**: In jeder Zeile stehen Artikelnummer, Artikel, Bestand und Lieferant mit Ort.\n\nIn der letzten Woche ist einiges schiefgegangen: Ein Kunde wartete drei Tage auf einen Etikettendrucker, weil niemand bemerkt hatte, dass der Bestand fast aufgebraucht war. Außerdem ging eine Nachbestellung bei Scantec an die alte Adresse – der Lieferant war umgezogen, der Ort aber nur in einer von zwei Zeilen geändert worden.\n\nFrau Petersen aus der Entwicklung schlägt eine **Lagerverwaltung** in Java vor: Lieferantendaten ändert man nur noch an einer Stelle, das Lager nimmt beliebig viele Artikel auf, bucht Warenausgänge und zeigt rechtzeitig, was nachbestellt werden muss."],
    material: [
      { typ: "tabelle", titel: "Bestandsliste Dezember 2026 (Auszug, von Hand geführt)", head: ["**Art.-Nr.**", "**Artikel**", "**Bestand**", "**Lieferant**", "**Ort**"], rows: [["2001", "Barcode-Scanner", "8", "Scantec GmbH", "Bielefeld"], ["2002", "Etikettendrucker", "3", "Printwerk AG", "Essen"], ["2003", "Thermorollen", "40", "Printwerk AG", "Essen"], ["2004", "Handscanner", "12", "Scantec GmbH", "Gütersloh ✗ (nur hier geändert!)"], ["2005", "Kassenschublade", "6", "Kassenbau Rhein KG", "Köln"]] },
      { typ: "mail", von: "Jonas Lindner, Lager und Einkauf", an: "Sie", betreff: "Lagerverwaltung – was wir brauchen", text: [
        "Hallo,\n\ndas brauchen wir:\n\n1. Jeder Artikel kennt seinen Lieferanten. Lieferantendaten gibt es nur einmal.\n2. Eine Wochenauswertung: Wie viele Thermorollen gehen pro Tag raus?\n3. Das Lager speichert beliebig viele Artikel und sagt mir den Gesamtbestand.\n4. Ich gebe Artikelnummer und Menge ein, und der Warenausgang wird gebucht. Eine falsche Nummer wird gemeldet.\n5. Es zeigt mir die knappen Artikel eines Lieferanten (weniger als 5 Stück). Dann kann ich nachbestellen.\n\nViele Grüße\nJonas Lindner",
        "Hallo,\n\nfür die Lagerverwaltung brauchen wir Folgendes:\n\n1. Jeder Artikel kennt seinen Lieferanten; Lieferantendaten werden nur einmal gespeichert.\n2. Eine Wochenauswertung der Warenausgänge (Summe, Durchschnitt, stärkster Tag).\n3. Das Lager nimmt beliebig viele Artikel auf und nennt den Gesamtbestand.\n4. Nach Eingabe von Artikelnummer und Menge wird der Warenausgang gebucht; eine unbekannte Nummer wird gemeldet.\n5. Es zeigt die knappen Artikel eines Lieferanten (Meldebestand: weniger als 5 Stück) als Nachbestellliste.\n\nViele Grüße\nJonas Lindner"] }],
    problem: ["Wie verwaltet ein Programm viele Artikel mit ihren Lieferanten?", "Wie kann ein Programm viele Artikel samt Lieferanten verwalten, Warenausgänge buchen und rechtzeitig zeigen, was nachbestellt werden muss?"],
    auftrag: ["Sie bauen die Lagerverwaltung in vier Schritten: Lieferantendaten nur einmal speichern, Warenausgänge einer Woche auswerten, ein Lager anlegen, Artikel finden und eine Nachbestellliste erstellen. Dann prüft Herr Lindner sie.", "Entwickeln Sie die Lagerverwaltung in vier Schritten: Lieferantendaten nur einmal speichern, die Warenausgänge einer Woche auswerten, ein Lager für beliebig viele Artikel anlegen, Artikel finden und eine Nachbestellliste erstellen. Zum Schluss nimmt Herr Lindner sie ab."],
    fertig: [
      { id: "12.1-E13", t: "Lieferantendaten stehen nur noch einmal im Programm." },
      { id: "12.1-E21", t: "Die Warenausgänge der Woche lassen sich auswerten." },
      { id: "12.1-E15", t: "Das Lager sammelt Artikel und nennt den Gesamtbestand." },
      { id: "12.1-E16", t: "Warenausgänge werden über die Nummer gebucht; die Nachbestellliste stimmt." },
      { id: "12.1-A4", t: "Herr Lindner hat die Lagerverwaltung abgenommen." },
      { id: "12.1-E14", t: "Der Ablauf beim Auslagern ist für neue Kolleginnen und Kollegen aufgezeichnet (Vertiefung)." }]
  };
  const blatt = {};
  blatt["12.1-E13"] = {
    neu: true,
    tls: ["Herr Lindner zeigt auf seine Liste: „Scantec steht hier zweimal. Einmal mit Bielefeld, einmal mit Gütersloh. Was stimmt denn jetzt?“ Der Lieferant ist umgezogen. Geändert wurde aber nur eine Zeile. Heute sorgen Sie dafür, dass so ein Widerspruch nicht mehr entstehen kann.",
      "Herr Lindner zeigt auf seine Bestandsliste: „Scantec steht hier zweimal – einmal mit Bielefeld, einmal mit Gütersloh. Was stimmt denn nun?“ Der Lieferant ist umgezogen, geändert wurde aber nur eine Zeile. Heute sorgen Sie dafür, dass so ein Widerspruch im Programm gar nicht erst entstehen kann."],
    erkunden: ["Suchen Sie in der Liste: Welche Angaben stehen mehrmals da? Wo widersprechen sie sich?", "Welche Lieferantendaten stehen in der Liste mehrfach, und wo widersprechen sie sich?"],
    frage: ["Wie sorgen wir dafür, dass eine neue Adresse nur an einer Stelle geändert werden muss?", "Wie bilden wir Artikel und Lieferanten so ab, dass eine Adressänderung nur an einer Stelle nötig ist?"],
    weg: ["Wir legen eine Klasse Lieferant an und geben jedem Artikel ein Attribut vom Typ Lieferant.", "Wir zeichnen die Assoziation im Klassendiagramm, legen die Klasse Lieferant an und geben dem Artikel ein Attribut `private Lieferant lieferant;`."],
    ideen: ["den Lieferanten nur einmal speichern", "im Artikel nur auf den Lieferanten zeigen", "eine Lieferantennummer statt der Daten"],
    fehler: { x: "So hat ein Teammitglied den Artikel erzeugt:", code: "Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, \"Scantec GmbH\");", q: "Java meldet „incompatible types: String cannot be converted to Lieferant“. Warum?", a: "Der Konstruktor erwartet ein Lieferant-Objekt, keinen Text. Erst den Lieferanten erzeugen: `Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");`, dann `new Artikel(2001, \"Barcode-Scanner\", 8, l1)`." },
    kern: ["Ein Artikel kennt seinen Lieferanten über ein Attribut vom Typ Lieferant.", "Eine Assoziation ist eine Beziehung zwischen Klassen: im Code ein Attribut vom Typ der anderen Klasse, im Diagramm eine Linie mit Multiplizitäten."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "for (int i = 1; i <= anzahl; i++)\n{\n    System.out.println(\"Paket \" + i + \" von \" + anzahl);\n}", q: "Wie oft läuft die Schleife bei anzahl = 3? Welche Werte nimmt i an?", a: "Dreimal; i ist 1, 2, 3 (danach 4, dann endet die Schleife)." }
  };
  blatt["12.1-E21"] = {
    neu: true,
    tls: ["Herr Lindner fragt: „Wie viele Thermorollen gehen eigentlich pro Tag raus?“ Er hat die Warenausgänge von Montag bis Freitag notiert. Für jeden Tag eine eigene Variable? Für ein ganzes Jahr wären das über 250 Variablen. Das muss einfacher gehen.",
      "Herr Lindner möchte wissen, wie viele Thermorollen pro Tag das Lager verlassen, an welchem Tag am meisten los war und an wie vielen Tagen es mehr als 10 Stück waren. Er hat die Warenausgänge von Montag bis Freitag notiert – mit Ihrem bisherigen Wissen bräuchten Sie fünf Variablen, für ein ganzes Jahr über 250. Das muss einfacher gehen."],
    material: [{ typ: "tabelle", titel: "Warenausgänge Thermorollen, KW 50", head: ["**Tag**", "Mo", "Di", "Mi", "Do", "Fr"], rows: [["**Stück**", "12", "7", "15", "4", "9"]] }],
    erkunden: ["Wie viele Werte sind es? Haben alle denselben Datentyp?", "Wie viele Werte sind es, und welchen Datentyp haben sie? Was ist für Herrn Lindners Fragen zu tun?"],
    frage: ["Wie speichert man viele Werte auf einmal?", "Wie speichert man viele gleichartige Werte, ohne für jeden eine eigene Variable anzulegen – und rechnet trotzdem mit allen?"],
    weg: ["Wir legen ein Array an und durchlaufen es mit for.", "Wir legen ein Array `int[]` an, greifen über den Index zu und berechnen mit `for` und `length` Summe, Durchschnitt, Maximum und Anzahl."],
    ideen: ["eine Reihe von Fächern mit Nummern", "alle Werte in einen Behälter", "eine Schleife über alle"],
    fehler: { x: "Diese Schleife bricht mit einem Fehler ab:", code: "int[] ausgaenge = {12, 7, 15, 4, 9};\nfor (int i = 0; i <= ausgaenge.length; i++)\n{\n    System.out.println(ausgaenge[i]);\n}", q: "Welche Meldung erscheint, und warum?", a: "ArrayIndexOutOfBoundsException: Bei `i <= length` greift die Schleife zuletzt auf ausgaenge[5] zu. Den Index 5 gibt es nicht. Richtig: `i < ausgaenge.length`." },
    kern: ["Ein Array speichert viele Werte. Der Index beginnt bei 0.", "Ein Array speichert mehrere Werte desselben Typs; Zugriff über den Index ab 0, Durchlauf mit for von 0 bis length − 1."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "System.out.println(a1.getLieferant().getFirma());", q: "Was passiert hier Schritt für Schritt?", a: "a1.getLieferant() liefert das Lieferant-Objekt des Artikels, an dem getFirma() aufgerufen wird. Ausgegeben wird der Firmenname." }
  };
  blatt["12.1-E15"] = {
    neu: true,
    tls: ["Jede Woche nimmt wheresoft neue Artikel ins Sortiment. Ein Array hat aber eine feste Länge. Herr Lindner sagt: „Ich weiß doch nicht, wie viele Artikel es nächstes Jahr sind!“ Heute bauen Sie ein Lager, in das beliebig viele Artikel passen.",
      "Jede Woche kommen neue Artikel ins Sortiment – ein Array mit fester Länge ist da schnell voll. „Ich weiß doch heute nicht, wie viele Artikel wir nächstes Jahr führen“, sagt Herr Lindner. Heute bauen Sie ein Lager, in das beliebig viele Artikel passen und das den Gesamtbestand ausrechnet."],
    erkunden: ["Was muss das Lager heute können? Wie rechnet man den Gesamtbestand aus?", "Welche Funktionen braucht das Lager heute? Wie ergibt sich der Gesamtbestand aus den einzelnen Artikeln?"],
    frage: ["Wie speichert man beliebig viele Artikel?", "Wie speichert ein Programm beliebig viele Artikel und rechnet mit allen?"],
    weg: ["Wir benutzen eine ArrayList und for-each.", "Wir legen die Klasse Lager mit einer `ArrayList<Artikel>` an und durchlaufen sie mit for-each."],
    ideen: ["eine Liste ohne feste Länge", "jeden neuen Artikel hinten anhängen", "alle Bestände addieren"],
    fehler: { x: "Beim ersten `hinzufuegen` stürzt das Programm ab (NullPointerException):", code: "private ArrayList<Artikel> artikelListe;\n\npublic Lager()\n{\n}", q: "Was fehlt?", a: "Die Liste wird nie erzeugt; `artikelListe` ist null. Im Konstruktor fehlt `artikelListe = new ArrayList<Artikel>();`." },
    kern: ["Eine `ArrayList` wächst mit. Die `for-each`-Schleife geht jeden Artikel durch.", "Eine ArrayList speichert beliebig viele Objekte (add, size, get); for-each durchläuft alle Einträge ohne Index."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}", q: "Warum beginnt summe bei 0, und warum steht < statt <=?", a: "0 ist der neutrale Startwert für eine Summe. Mit <= würde auf ausgaenge[length] zugegriffen, den es nicht gibt." }
  };
  blatt["12.1-E16"] = {
    neu: true,
    tls: ["Ein Lieferschein kommt: „5 × Artikel 2001“. Herr Lindner will den Warenausgang buchen. Das Lager muss den Artikel also finden. Und es soll eine Nachbestellliste machen, damit nie wieder ein Kunde auf einen Etikettendrucker wartet.",
      "Auf dem Lieferschein steht „5 × Artikel 2001“. Herr Lindner will den Warenausgang buchen – dafür muss das Lager den Artikel über seine Nummer **finden** und den Bestand **ändern**. Danach möchte er je Lieferant eine Nachbestellliste, damit nie wieder ein Kunde auf einen Etikettendrucker warten muss."],
    material: [{ typ: "tabelle", titel: "Lieferscheine vom 14.12.2026 (Auszug)", head: ["**Lieferschein**", "**Art.-Nr.**", "**Menge**"], rows: [["LS 4711", "2001", "5"], ["LS 4712", "2099", "1"]] }],
    erkunden: ["Welcher Artikel gehört zum ersten Lieferschein? Was ist mit dem zweiten?", "Welcher Artikel gehört zu welchem Lieferschein? Was fällt bei Artikel 2099 auf?"],
    frage: ["Wie findet das Programm einen Artikel?", "Wie findet das Programm einen Artikel über seine Nummer – und was passiert, wenn es ihn nicht gibt?"],
    weg: ["Wir schreiben eine Suche und prüfen auf null.", "Wir schreiben `suche(int artikelnr)` mit for-each, `auslagern(int artikelnr, int menge)` mit null-Prüfung und eine gefilterte Nachbestellliste."],
    ideen: ["jeden Artikel ansehen, bis die Nummer passt", "melden, wenn es die Nummer nicht gibt", "nur knappe Artikel eines Lieferanten zeigen"],
    fehler: { x: "Diese Suche findet nur den ersten Artikel:", code: "for (Artikel a : artikelListe)\n{\n    if (a.getArtikelnr() == artikelnr)\n    {\n        return a;\n    }\n    return null;\n}", q: "Warum?", a: "`return null;` steht in der Schleife: Passt der erste Artikel nicht, endet die Methode sofort. Es gehört hinter die Schleife." },
    kern: ["Suchen: jeden Artikel prüfen. Nichts gefunden: null.", "Lineare Suche prüft jedes Element; bei Treffer wird es zurückgegeben, sonst null. Vor der Benutzung prüft man auf null."],
    praes: { 1: "A3", 2: "A6", 3: "A6" },
    cdt: { code: "for (Artikel a : artikelListe)\n{\n    if (a.istKnapp())\n    {\n        anzahl = anzahl + 1;\n    }\n}", q: "Was zählt diese Schleife?", a: "Die Artikel, die knapp sind (weniger als 5 Stück). Für jeden knappen Artikel wird anzahl um 1 erhöht." }
  };
  blatt["12.1-A4"] = {
    neu: true,
    tls: ["Heute prüft Herr Lindner die Lagerverwaltung. Er bucht Warenausgänge, vertippt sich absichtlich und will eine Nachbestellliste sehen.", "Heute ist Abnahme: Herr Lindner bucht Warenausgänge, vertippt sich absichtlich bei einer Nummer, lässt sich Gesamtbestand und Nachbestellliste zeigen – und hat danach einen Änderungswunsch."],
    material: [{ typ: "mail", von: "Jonas Lindner, Lager und Einkauf", an: "Sie", betreff: "Abnahme Lagerverwaltung", text: ["Hallo,\n\nich teste:\n1. Gesamtbestand der Artikel 2001, 2002, 2003: 51 Stück\n2. Warenausgang 5 × 2001 buchen: danach 46 Stück\n3. Warenausgang zu Artikel 2099: muss gemeldet werden\n4. Nachbestellliste Printwerk AG\n\nJonas Lindner", "Hallo,\n\nfür die Abnahme teste ich:\n1. den Gesamtbestand der Artikel 2001, 2002 und 2003 (erwartet: 51 Stück),\n2. das Buchen des Warenausgangs 5 × 2001 (danach erwartet: 46 Stück),\n3. einen Warenausgang zum nicht vorhandenen Artikel 2099 (muss gemeldet werden),\n4. die Nachbestellliste für Printwerk AG.\n\nViele Grüße\nJonas Lindner"] }],
    erkunden: ["Was erwartet Herr Lindner bei jedem Test? Rechnen Sie vorher.", "Welche Ergebnisse erwartet Herr Lindner? Prüfen Sie seine Zahlen nach."],
    frage: ["Kann die Lagerverwaltung alles, was vereinbart war?", "Erfüllt die Lagerverwaltung alle vereinbarten Anforderungen – auch bei Tippfehlern?"],
    weg: ["Wir testen, rechnen nach und erklären den Code.", "Wir testen mit Herrn Lindners Fällen, rechnen nach, erklären den Code und setzen einen Änderungswunsch um."],
    ideen: ["jeden Testfall ausprobieren", "die Bestände nachrechnen"],
    fehler: { x: "Ein Azubi erklärt: „Im Artikel ist der Lieferant gespeichert.“", code: "private Lieferant lieferant;", q: "Was ist an der Erklärung ungenau?", a: "Gespeichert ist ein Verweis auf das Lieferant-Objekt, keine Kopie. Mehrere Artikel verweisen auf denselben Lieferanten – deshalb wirkt eine Änderung überall." },
    kern: ["Die Lagerverwaltung verwaltet Artikel mit ihren Lieferanten.", "Die Lagerverwaltung verbindet Artikel über Assoziationen mit ihren Lieferanten und verwaltet sie in einer ArrayList mit Summe, Suche und Filter."],
    praes: { 1: "A3", 2: "A2", 3: "A2" }, // Basis präsentiert eine Basis-Aufgabe (21.12.2026)
    cdt: { code: "Artikel a = suche(artikelnr);\nif (a != null)\n{\n    a.auslagern(menge);\n}", q: "Warum ist die if-Abfrage nötig?", a: "suche liefert null, wenn es die Nummer nicht gibt. Ohne Prüfung käme es bei a.auslagern(menge) zu einer NullPointerException." }
  };
  blatt["12.1-E14"] = {
    neu: true,
    tls: ["Frau Yıldız ist neu im Entwicklungsteam. Sie soll die Lagerverwaltung weiterentwickeln. „Was passiert eigentlich bei auslagern(2001, 5)?“, fragt sie. Sie zeichnen es ihr auf.", "Frau Yıldız ist neu im Entwicklungsteam und soll die Lagerverwaltung weiterentwickeln. „Was passiert eigentlich alles bei lager.auslagern(2001, 5)?“, fragt sie. Statt ihr den ganzen Code vorzulesen, wollen Sie ihr den Ablauf aufzeichnen – so, dass sie auf einen Blick sieht, wer wann wen aufruft."],
    erkunden: ["Welche Objekte machen bei auslagern(2001, 5) mit?", "Welche Objekte sind beteiligt, und welche Methoden rufen sie nacheinander auf?"],
    frage: ["Wie zeigt man, wer wann wen aufruft?", "Wie stellt man den Ablauf zwischen Objekten übersichtlich dar?"],
    weg: ["Wir lesen und ordnen Sequenzdiagramme.", "Wir lesen das Sequenzdiagramm zu auslagern(2001, 5), ordnen die Pfeile zu gesamtBestand() und übersetzen ein Diagramm in Code."],
    ideen: ["Pfeile zwischen Objekten", "oben die Objekte, nach unten die Zeit"],
    fehler: { x: "So hat jemand das Diagramm begonnen:", code: "Kasten oben: „Lager“ (nicht unterstrichen, ohne Objektnamen)", q: "Was ist falsch?", a: "Im Sequenzdiagramm stehen Objekte, keine Klassen: „lager : Lager“, unterstrichen." },
    kern: ["Ein Sequenzdiagramm zeigt den Ablauf zwischen Objekten.", "Ein Sequenzdiagramm zeigt Objekte mit Lebenslinien und ihre Methodenaufrufe und Rückgaben in zeitlicher Reihenfolge."],
    praes: { 1: "A1", 2: "A3", 3: "A3" }, // Basis präsentiert eine Basis-Aufgabe (21.12.2026)
    cdt: { code: "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n}", q: "Welche Methoden werden nacheinander aufgerufen?", a: "Erst suche(artikelnr) beim Lager selbst (dabei getArtikelnr() bei den Artikeln), dann auslagern(menge) beim gefundenen Artikel." }
  };
  return { haupt: haupt, blatt: blatt };
};
