/* Reihe 5, Lerneinheit E02: Das ER-Modell – Entitätstypen, Attribute, Beziehungen (1:n) */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, sec, mq, LK, ablaufK, zuordnen, gruppen } = H;
  const E = D.ENT;
  const S = { id: "S", name: "Ladesäule", attrs: ["saeulennr*", "standort", "leistung_kw"] };
  const V = { id: "V", name: "Ladevorgang", attrs: ["vorgangsnr*", "datum", "kwh"] };
  const sheet = {
    situation: "Bevor die Datenbank gebaut wird, zeichnen wir einen Plan.",
    ziel: L("Am Ende der Lerneinheit können Sie ein ER-Diagramm lesen. Sie zeichnen selbst eins mit zwei Entitätstypen.",
      "Am Ende der Lerneinheit können Sie ein ER-Diagramm lesen und für eine einfache Situation mit zwei Entitätstypen und einer 1:n-Beziehung selbst erstellen."),
    ichkann: ["Ich kann [[Entitätstyp]], [[Entität]], Attribut und Beziehung im [[ER-Modell|ER-Diagramm]] unterscheiden.", "Ich kann die [[Kardinalität]] 1:n mit zwei Fragen bestimmen.", "Ich kann aus einem kurzen Text ein ER-Diagramm erstellen."],
    begriffe: ["ER-Modell", "Entitätstyp", "Entität", "Kardinalität", "Primärschlüssel"],
    einstieg: [
      mc("a", "a", "Was war in 12.1 ein Klassendiagramm?", ["ein Plan der Klassen mit Attributen und Methoden", "ein fertiges Programm", "eine Tabelle mit Daten"], 0),
      opn("b", "b", L("Herr Okafor sagt: „Erst der Plan, dann die Tabellen.“ Warum ist ein Plan sinnvoll?", "Herr Okafor besteht darauf, die Datenbank zuerst als Plan zu zeichnen. Nennen Sie einen Vorteil."))],
    einstiegLsg: [ul(["a) ein Plan der Klassen mit Attributen und Methoden", "b) Man sieht auf einen Blick, welche Daten es gibt und wie sie zusammenhängen. Fehler im Plan sind billiger zu beheben als in einer fertigen Datenbank."])],
    info: [
      sec("Die Bausteine des ER-Diagramms", [
        p(L("Ein **ER-Diagramm** ist der Plan einer Datenbank. ER heißt Entity-Relationship: Dinge und ihre Beziehungen.",
          "Ein **ER-Diagramm** (Entity-Relationship-Diagramm) ist der Bauplan einer Datenbank. Es zeigt, welche Dinge gespeichert werden, welche Eigenschaften sie haben und wie sie zusammenhängen.")),
        D.ER_E02,
        table(["**Zeichen**", "**Name**", "**Beispiel**"], [
          ["Rechteck", "Entitätstyp", "Mitarbeiter, Fahrt"],
          ["Ellipse", "Attribut", "name, km"],
          ["unterstrichenes Attribut", L("Schlüsselattribut (macht jede Entität eindeutig)", "Schlüsselattribut – identifiziert jede Entität eindeutig"), "persnr, fahrtnr"],
          ["Raute", "Beziehung", "unternimmt"],
          ["1 und n an der Linie", "Kardinalität", "Ein Mitarbeiter – viele Fahrten"]]),
        box("merke", L("**Entitätstyp** = die Art (Mitarbeiter). **Entität** = ein einzelnes Ding (Murat Aydın). Das ist wie Klasse und Objekt in Java.",
          "Ein **Entitätstyp** beschreibt eine Art von Dingen (Mitarbeiter), eine **Entität** ist ein einzelnes Ding davon (Murat Aydın). Das entspricht Klasse und Objekt in Java."))]),
      sec("Die Kardinalität 1:n bestimmen", [
        p(L("Stellen Sie zwei Fragen – eine in jede Richtung:", "Die Kardinalität bestimmen Sie mit zwei Fragen, eine in jede Richtung:")),
        ol([L("Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? → **viele** (n). Das n steht bei Fahrt.", "Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? → **viele**. Das **n** steht deshalb bei Fahrt."),
          L("Wie viele Mitarbeiter unternehmen **eine** Fahrt? → **genau einer** (1). Die 1 steht bei Mitarbeiter.", "Wie viele Mitarbeiter unternehmen **eine** Fahrt? → **genau einer**. Die **1** steht deshalb bei Mitarbeiter.")]),
        box("tipp", L("Die Antwort steht immer bei dem Ding, nach dem Sie gefragt haben: „Wie viele **Fahrten**?“ → das n steht bei Fahrt.", "Die Antwort einer Frage steht beim Entitätstyp, nach dem gefragt wurde: „Wie viele **Fahrten** je Mitarbeiter?“ → **n** bei Fahrt."))]),
      sec("In vier Schritten zum ER-Diagramm", [
        ol([L("Entitätstypen finden: Welche Dinge sollen gespeichert werden? (oft Nomen im Text)", "Entitätstypen finden: Welche Dinge sollen gespeichert werden? Hinweise geben die Nomen im Text."),
          L("Attribute sammeln und das Schlüsselattribut unterstreichen.", "Attribute sammeln und je Entitätstyp ein Schlüsselattribut festlegen (unterstrichen)."),
          L("Beziehungen finden (oft Verben im Text) und als Raute zeichnen.", "Beziehungen finden – Hinweise geben die Verben – und als Raute zwischen die Entitätstypen zeichnen."),
          L("Kardinalitäten mit den zwei Fragen bestimmen.", "Kardinalitäten mit den zwei Fragen bestimmen und an die Linien schreiben.")])]),
      sec("ER-Diagramm und Klassendiagramm im Vergleich", [
        table(["", "**Klassendiagramm (12.1)**", "**ER-Diagramm (12.2)**"], [["Wofür?", "Plan für Java-Klassen", "Plan für eine Datenbank"], ["Dinge", "Klasse", "Entitätstyp"], ["einzelnes Ding", "Objekt", "Entität"], ["Eigenschaften", "Attribute", "Attribute (Ellipsen)"], ["Methoden", "ja", "nein"], ["Wie viele?", "Multiplizität 1, *", "Kardinalität 1, n"]])])],
    aufgaben: [
      T("A1", 1, "basis", "Das Diagramm lesen", 4, { vh: [1], x: L("Schauen Sie auf das ER-Diagramm. Ziehen Sie zu jedem Zeichen die Bedeutung.", "Lesen Sie das ER-Diagramm Mitarbeiter – Fahrt. Ordnen Sie jedem Zeichen seine Bedeutung zu."), blocks: [D.ER_E02], items: [
        zuordnen("a", null, null, [
          ["Rechteck „Mitarbeiter“", "Entitätstyp", "Ein Rechteck steht für eine Art von Dingen, die gespeichert werden."],
          ["Ellipse „km“", "Attribut", "Ellipsen sind Eigenschaften."],
          ["unterstrichenes „persnr“", "Schlüsselattribut", "Unterstrichen wird das Attribut, das jede Entität eindeutig macht."],
          ["Raute „unternimmt“", "Beziehung", "Die Raute verbindet zwei Entitätstypen."],
          ["die 1 und das n", "Kardinalität", "Die Zahlen sagen, wie viele Entitäten beteiligt sind."]],
          [{ x: "Methode", why: "Methoden gibt es nur im Klassendiagramm. Ein ER-Diagramm hat keine." }])],
        tips: ["Schauen Sie in die Tabelle „Die Bausteine des ER-Diagramms“.", "Rechteck, Ellipse und Raute sind drei verschiedene Bausteine: Ding, Eigenschaft, Beziehung.", "Rechteck = Entitätstyp, Ellipse = Attribut. Was ist dann die Raute – und was ist an persnr besonders?"],
        solution: [ul(["Rechteck: Entitätstyp", "Ellipse: Attribut", "unterstrichenes persnr: Schlüsselattribut", "Raute: Beziehung", "1 und n: Kardinalität"])] }),
      T("A2", 2, "basis", "Entitätstyp oder Entität?", 4, { vh: [1], x: L("Ist das eine Art von Dingen oder ein einzelnes Ding?", "Sortieren Sie: Entitätstyp (Art) oder Entität (einzelnes Ding)?"), items: [
        gruppen("a", null, null, [["Entitätstyp", ["Mitarbeiter", "Fahrzeug", "Fahrt"]], ["Entität", ["Murat Aydın", "der Transporter mit der fahrzeugnr 3", "die Fahrt 503 am 11.11.2026"]]],
          { "Murat Aydın": "Murat Aydın ist ein einzelner Mitarbeiter – eine Entität.", "der Transporter mit der fahrzeugnr 3": "Das ist ein ganz bestimmtes Fahrzeug – eine Entität.", "die Fahrt 503 am 11.11.2026": "Das ist eine bestimmte Fahrt – eine Entität.", Mitarbeiter: "„Mitarbeiter“ meint alle Mitarbeiter – die Art.", Fahrzeug: "„Fahrzeug“ meint alle Fahrzeuge – die Art.", Fahrt: "„Fahrt“ meint alle Fahrten – die Art." }, { code: false })],
        tips: ["Denken Sie an Klasse und Objekt aus 12.1.", "Ein Entitätstyp ist allgemein (wie eine Klasse). Eine Entität ist konkret – mit Namen oder Nummer (wie ein Objekt).", "Mitarbeiter ist der Entitätstyp, Murat Aydın eine Entität. Wie ist es bei Fahrzeug und Fahrt?"],
        solution: [ul(["Entitätstyp: Mitarbeiter, Fahrzeug, Fahrt", "Entität: Murat Aydın, der Transporter mit der fahrzeugnr 3, die Fahrt 503"])] }),
      T("A3", 3, "basis", "Die zwei Fragen", 4, { vh: [2], x: L("Beantworten Sie die zwei Fragen zu Mitarbeiter und Fahrt.", "Bestimmen Sie die Kardinalität der Beziehung Mitarbeiter – Fahrt mit den zwei Fragen."), items: [
        fld("a", "a", "Wie viele Fahrten kann ein Mitarbeiter unternehmen?", { accept: ["viele", "mehrere", "n", "beliebig viele"], ph: "einer / viele" }),
        fld("b", "b", "Wie viele Mitarbeiter unternehmen eine Fahrt?", { accept: ["einer", "einen", "genau einer", "1", "eins", "ein"], ph: "einer / viele", fb: [["viel|mehr", "Schauen Sie ins Fahrtenbuch: Bei jeder Fahrt steht genau eine persnr."]] }),
        fld("c", "c", "Die Kardinalität heißt also …", { accept: ["1:n", "1 : n", "1 zu n"], ph: "z. B. 1:1", fb: [["n\\s*:\\s*1", "Lesen Sie von Mitarbeiter nach Fahrt: Ein Mitarbeiter – viele Fahrten. Das schreibt man 1:n."]] })],
        tips: ["Denken Sie an Murat Aydın: Fährt er nur einmal?", "Schauen Sie in die Tabelle fahrt: Wie viele persnr stehen bei einer Fahrt?", "a) viele. b) genau einer. Wie schreibt man das kurz?"],
        solution: [ul(["a) viele", "b) genau einer", "c) 1:n – die 1 steht bei Mitarbeiter, das n bei Fahrt."])] }),
      T("A4", 4, "standard", "Vom Text zum ER-Diagramm", 7, { vh: [3], x: L("Lesen Sie, was Herr Schröder sagt. Verbinden Sie Fahrt und Fahrzeug. Wählen Sie das Verb und die Kardinalitäten.", "Lesen Sie Herrn Schröders Beschreibung. Legen Sie die Beziehung zwischen Fahrt und Fahrzeug an und bestimmen Sie Verb und Kardinalitäten."),
        blocks: [p(L("**Herr Schröder:** „Für jede Fahrt nehmen wir genau ein Fahrzeug. Mit einem Fahrzeug machen wir viele Fahrten.“", "**Herr Schröder:** „Für jede Fahrt wird genau ein Fahrzeug genutzt. Mit einem Fahrzeug finden natürlich viele Fahrten statt.“"))], items: [
        { id: "a", type: "er", h: 210, ents: [Object.assign({}, E.F, { x: 22, y: 50 }), Object.assign({}, E.Z, { x: 78, y: 50 })], verbs: ["nutzt", "verkauft", "repariert"],
          want: [{ a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1", why: "Fragen Sie: Wie viele Fahrzeuge nutzt eine Fahrt? Genau eins – die 1 steht beim Fahrzeug. Wie viele Fahrten gibt es mit einem Fahrzeug? Viele – das n steht bei Fahrt." }] },
        Object.assign(mc("b", "b", "Welches Attribut ist das Schlüsselattribut von Fahrzeug?", ["fahrzeugnr", "kennzeichen", "modell"], 0), { why: { 1: "Das Kennzeichen kann sich ändern. Ein Schlüssel ändert sich nie.", 2: "Viele Fahrzeuge können dasselbe Modell haben." } })],
        tips: ["Erst die Beziehung anlegen: Fahrt anklicken, dann Fahrzeug. Dann zwei Fragen stellen – eine in jede Richtung.", "Wie viele Fahrzeuge je Fahrt? Wie viele Fahrten je Fahrzeug? Die Antwort steht bei dem Ding, nach dem Sie fragen.", "An Fahrzeug gehört die 1 (jede Fahrt nutzt genau ein Fahrzeug). Was gehört an Fahrt – und welches Verb passt zu „wird genutzt“?"],
        solution: [{ t: "er", h: 300, ents: [Object.assign({}, E.F, { x: 22, y: 50 }), Object.assign({}, E.Z, { x: 78, y: 50 })], rels: [{ a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1" }] }, p("b) fahrzeugnr")] }),
      T("A5", 5, "standard", "Richtig oder falsch?", 4, { vh: [4], x: L("Kreuzen Sie alle richtigen Sätze an.", "Kreuzen Sie alle richtigen Aussagen an."), items: [
        { id: "a", type: "mc", q: "Richtig ist:", opts: ["Ein Entitätstyp wird als Rechteck gezeichnet.", "Eine Entität ist eine Spalte der Tabelle.", "Das Schlüsselattribut wird unterstrichen.", "Die Kardinalität steht in der Raute.", "Ein ER-Diagramm enthält keine Methoden."], a: [0, 2, 4],
          why: { 1: "Eine Entität ist ein einzelnes Ding, zum Beispiel ein Mitarbeiter – später eine Zeile, keine Spalte.", 3: "In der Raute steht das Verb der Beziehung. Die Kardinalitäten stehen an den Enden der Linie." } }],
        tips: ["Prüfen Sie jeden Satz mit der Tabelle „Die Bausteine des ER-Diagramms“.", "Zwei Sätze sind falsch. Achten Sie auf „Spalte“ und auf „in der Raute“.", "Richtig sind der erste, der dritte und …?"],
        solution: [p("Richtig: Rechteck = Entitätstyp; Schlüsselattribut unterstrichen; keine Methoden. Falsch: Eine Entität ist ein einzelnes Ding (später eine Zeile). Die Kardinalität steht an den Enden der Linie, in der Raute steht das Verb.")] }),
      T("A6", 6, "experte", "Die Ladesäulen", 8, { vh: [3], afb: "III", x: L("Lesen Sie den Text. Legen Sie alle Beziehungen an.", "Modellieren Sie die Ladesäulen: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an."),
        blocks: [p(L("**Herr Schröder plant:** Auf dem Hof stehen zwei Ladesäulen für die E-Autos. An jeder Säule wird oft geladen. Jeder Ladevorgang ist an genau einer Säule. Bei jedem Ladevorgang wird genau ein Fahrzeug geladen. Ein Fahrzeug wird oft geladen.",
          "**Herr Schröder plant:** Auf dem Hof stehen zwei Ladesäulen für die E-Autos. An jeder Säule finden viele Ladevorgänge statt; jeder Ladevorgang findet an genau einer Säule statt. Bei jedem Ladevorgang wird genau ein Fahrzeug geladen, ein Fahrzeug wird aber oft geladen. Gespeichert werden Datum und geladene kWh."))], items: [
        { id: "a", type: "er", h: 220, ents: [Object.assign({}, S, { x: 15, y: 50 }), Object.assign({}, V, { x: 50, y: 50 }), Object.assign({}, E.Z, { x: 85, y: 50 })], verbs: ["findet statt an", "lädt", "repariert", "verkauft"],
          want: [{ a: "V", b: "S", verb: "findet statt an", ca: "n", cb: "1", why: "Ein Ladevorgang findet an genau einer Säule statt (1 bei Ladesäule). An einer Säule gibt es viele Ladevorgänge (n bei Ladevorgang)." },
            { a: "V", b: "Z", verb: "lädt", ca: "n", cb: "1", why: "Ein Ladevorgang lädt genau ein Fahrzeug (1 bei Fahrzeug). Ein Fahrzeug wird oft geladen (n bei Ladevorgang)." }],
          nein: { "S|Z": "Ladesäule und Fahrzeug hängen nur über den Ladevorgang zusammen. Eine direkte Beziehung würde dieselbe Information doppelt speichern." } },
        opn("b", "b", "Warum ist der Ladevorgang ein eigener Entitätstyp und nicht nur ein Attribut der Ladesäule?")],
        tips: ["Suchen Sie im Text die Verben. Welche zwei Dinge verbindet jedes Verb?", "Es gibt zwei Beziehungen, beide gehen vom Ladevorgang aus. Ladesäule und Fahrzeug sind nicht direkt verbunden.", "Ladevorgang – Ladesäule: Wie viele Säulen je Ladevorgang? Ladevorgang – Fahrzeug: Wie viele Fahrzeuge je Ladevorgang?"],
        solution: [{ t: "er", h: 330, ents: [Object.assign({}, S, { x: 15, y: 50 }), Object.assign({}, V, { x: 50, y: 50 }), Object.assign({}, E.Z, { x: 85, y: 50 })], rels: [{ a: "V", b: "S", verb: "findet statt an", ca: "n", cb: "1" }, { a: "V", b: "Z", verb: "lädt", ca: "n", cb: "1" }] },
          p("b) Ein Ladevorgang hat eigene Attribute (Datum, kWh), und es gibt viele davon je Säule. In ein Attribut der Säule passt nur ein Wert – die vielen Ladevorgänge brauchen einen eigenen Entitätstyp.")] })],
    quiz: [
      mq("Wie zeichnet man einen Entitätstyp?", ["als Rechteck", "als Ellipse", "als Raute", "als Pfeil"], 0, "Rechteck."),
      mq("Was ist „Murat Aydın“?", ["eine Entität", "ein Entitätstyp", "eine Beziehung", "eine Kardinalität"], 0, "Ein einzelnes Ding."),
      mq("Ein Mitarbeiter unternimmt viele Fahrten, jede Fahrt hat genau einen Mitarbeiter. Kardinalität?", ["1:n", "1:1", "n:m", "0:1"], 0, "einer – viele."),
      mq("Wo steht die Kardinalität?", ["an den Enden der Linie", "in der Raute", "in der Ellipse", "im Rechteck"], 0, "An den Linienenden."),
      mq("Was hat ein Klassendiagramm, ein ER-Diagramm aber nicht?", ["Methoden", "Attribute", "Beziehungen", "Namen"], 0, "Datenbanken speichern nur Daten.")],
    reflexion: { q: "Woran erkennen Sie in einem Text Entitätstypen und Beziehungen?", a: "Entitätstypen sind oft Nomen (Fahrzeug, Fahrt), Beziehungen oft Verben (nutzt, unternimmt). Die Kardinalität bestimmt man mit zwei Fragen in beide Richtungen." }
  };
  const lk = LK("Die Lernenden lesen und erstellen ER-Diagramme mit zwei Entitätstypen und bestimmen die Kardinalität 1:n mit zwei Fragen.",
    ablaufK(false, "Problem-Werkstatt: Wie plant man eine Datenbank, bevor man Tabellen anlegt?", "Bausteine des ER-Diagramms (Chen-Notation), Entitätstyp und Entität, Kardinalität mit zwei Fragen, vier Schritte, Vergleich mit dem Klassendiagramm.", "Basis: Aufgaben 1–3. Standard: 4 und 5 (Aufgabe 4: Beziehung im Diagramm anlegen). Experte: 6.", "Präsentation (Aufgabe 4 am Beamer), Fehler der Stunde (Kardinalität vertauscht), Kernsatz, Blitzcheck."),
    "Kardinalitäten vertauscht (1 und n an der falschen Seite) – immer die zwei Fragen stellen. Entität und Entitätstyp verwechselt. Beziehung als Attribut gezeichnet.",
    { vorbereitung: "Beamer. Kein Rechner nötig." });
  return { id: "12.2-E02", sheet: sheet, lk: lk };
};
