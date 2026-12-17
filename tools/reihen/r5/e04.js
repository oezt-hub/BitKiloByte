/* Reihe 5, Lerneinheit E04: Vom ER-Modell zum Relationenmodell – die Tabellen der Fuhrpark-Datenbank */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, sec, mq, LK, ablaufK, zuordnen, gruppen } = H;
  const E = D.ENT;
  const at = (e, x, y) => Object.assign({}, e, { x: x, y: y });
  const ATTRS = ["persnr", "name", "abteilung", "fahrzeugnr", "kennzeichen", "modell", "fahrtnr", "datum", "km", "zweck", "seit"];
  const WARUM = {
    "seit": "„seit“ ist das Beziehungsattribut von „darf fahren“. Es gehört in die Tabelle der n:m-Beziehung, also in berechtigung.",
    "persnr@fahrt": "Regel 2: Eine Fahrt hat genau einen Mitarbeiter. Die persnr kommt als Fremdschlüssel in die Tabelle fahrt (die n-Seite).",
    "fahrzeugnr@fahrt": "Regel 2: Eine Fahrt nutzt genau ein Fahrzeug. Die fahrzeugnr kommt als Fremdschlüssel in die Tabelle fahrt.",
    "persnr@berechtigung": "Regel 3: Die Tabelle berechtigung braucht die Schlüssel beider Seiten – auch persnr.",
    "fahrzeugnr@berechtigung": "Regel 3: Die Tabelle berechtigung braucht die Schlüssel beider Seiten – auch fahrzeugnr.",
    "name": "Der Name gehört nur zum Mitarbeiter. In anderen Tabellen reicht die persnr.",
    "kennzeichen": "Das Kennzeichen gehört nur zum Fahrzeug. In anderen Tabellen reicht die fahrzeugnr.",
    "modell": "Das Modell gehört nur zum Fahrzeug.",
    "abteilung": "Die Abteilung gehört nur zum Mitarbeiter.",
    "km": "Die Kilometer gehören zur einzelnen Fahrt.", "zweck": "Der Zweck gehört zur einzelnen Fahrt.", "datum": "Das Datum gehört zur einzelnen Fahrt." };
  const S = { id: "S", name: "Ladesäule", attrs: ["saeulennr*", "standort", "leistung_kw"] };
  const V = { id: "V", name: "Ladevorgang", attrs: ["vorgangsnr*", "datum", "kwh"] };
  const ER_LADE = { t: "er", h: 300, ents: [at(S, 15, 50), at(V, 50, 50), at(E.Z, 85, 50)], rels: [{ a: "V", b: "S", verb: "findet statt an", ca: "n", cb: "1" }, { a: "V", b: "Z", verb: "lädt", ca: "n", cb: "1" }], cap: "Das Ladesäulen-Modell aus E02" };
  const sheet = {
    situation: "Die Datenbank kennt keine Rauten – nur Tabellen.",
    ziel: L("Am Ende der Lerneinheit können Sie ein ER-Modell mit drei Regeln in Tabellen umwandeln.",
      "Am Ende der Lerneinheit können Sie ein ER-Modell mit drei Regeln in ein Relationenmodell überführen und Primär- und Fremdschlüssel begründet festlegen."),
    ichkann: ["Ich kann aus jedem [[Entitätstyp]] eine Tabelle mit [[Primärschlüssel]] machen.", "Ich kann bei 1:n den [[Fremdschlüssel]] auf die richtige Seite setzen.", "Ich kann eine n:m-Beziehung mit einer eigenen Tabelle auflösen."],
    begriffe: ["Relationenmodell", "Primärschlüssel", "Fremdschlüssel", "Kardinalität"],
    einstieg: [
      mc("a", "a", "Was speichert eine Datenbank am Ende wirklich?", ["Tabellen mit Zeilen und Spalten", "Rechtecke und Rauten", "Java-Objekte"], 0),
      opn("b", "b", L("In der Raute „darf fahren“ steht „seit“. Wo soll dieses Datum in einer Tabelle stehen?", "Das Beziehungsattribut „seit“ hängt an der Raute „darf fahren“. In welcher Tabelle könnte es gespeichert werden?"))],
    einstiegLsg: [ul(["a) Tabellen mit Zeilen und Spalten. Das ER-Modell ist nur der Plan.", "b) Weder in mitarbeiter noch in fahrzeug passt es. Es braucht eine eigene Tabelle für die Beziehung – genau darum geht es heute."])],
    info: [
      sec("Das Relationenmodell", [
        p(L("Im **Relationenmodell** schreibt man jede Tabelle in einer Zeile: Name und Spalten. Der Primärschlüssel ist unterstrichen, ein Fremdschlüssel hat einen Pfeil ↑.",
          "Das **Relationenmodell** beschreibt jede Tabelle (Relation) in einer Zeile: Tabellenname und Attribute. Der **Primärschlüssel** wird unterstrichen, ein **Fremdschlüssel** mit ↑ markiert.")),
        D.rel(["mitarbeiter", "fahrzeug"], "Zwei Tabellen der Fuhrpark-Datenbank"),
        box("merke", L("Ein **Fremdschlüssel** ist der Primärschlüssel einer anderen Tabelle. Er verbindet die Tabellen.",
          "Ein **Fremdschlüssel** ist ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. So werden Tabellen verbunden, ohne Daten doppelt zu speichern."))]),
      sec("Drei Regeln vom ER-Modell zu den Tabellen", [
        table(["**Regel**", "**Was im ER-Modell steht**", "**Was im Relationenmodell entsteht**"], [
          ["1", "ein Entitätstyp", L("eine eigene Tabelle. Das Schlüsselattribut wird Primärschlüssel.", "eine eigene Tabelle; das Schlüsselattribut wird Primärschlüssel")],
          ["2", "eine 1:n-Beziehung", L("Der Primärschlüssel der 1-Seite kommt als Fremdschlüssel in die Tabelle der n-Seite.", "Der Primärschlüssel der 1-Seite wird Fremdschlüssel in der Tabelle der n-Seite.")],
          ["3", "eine n:m-Beziehung", L("eine neue Tabelle mit beiden Primärschlüsseln. Zusammen sind sie der Primärschlüssel. Beziehungsattribute kommen dazu.", "eine eigene Tabelle mit den Primärschlüsseln beider Seiten als Fremdschlüssel; zusammen bilden sie den Primärschlüssel. Beziehungsattribute kommen in diese Tabelle.")]]),
        box("tipp", L("Bei 1:n wandert der Schlüssel immer zum n. Merksatz: „Der Fremdschlüssel geht zu den Vielen.“",
          "Merksatz für Regel 2: „Der Fremdschlüssel geht zu den Vielen.“ Eine Fahrt kennt ihr Fahrzeug – ein Fahrzeug müsste sonst eine Liste aller Fahrten speichern.")),
        box("profi", L("Bei 1:1 (Fahrzeug – Tankkarte) kommt der Fremdschlüssel in eine der beiden Tabellen, meist in die, die später dazukommt: tankkarte (kartennr, anbieter, ↑fahrzeugnr).",
          "Bei 1:1 wird der Fremdschlüssel in eine der beiden Tabellen aufgenommen, üblicherweise in die abhängige: tankkarte (kartennr, anbieter, ↑fahrzeugnr)."), { title: "Und bei 1:1?" })]),
      sec("Die Fuhrpark-Datenbank als Tabellen", [D.ER_GESAMT, D.rel(null, "Relationenmodell der Fuhrpark-Datenbank"),
        p(L("Die Tabellen fahrt und berechtigung mit Daten:", "Ausschnitt aus den Tabellen fahrt und berechtigung:")), D.T_FAHRT, D.T_BERECHTIGUNG]),
      sec("Mit Fremdschlüsseln nachschlagen", [
        ol([L("In fahrt steht bei Fahrt 502: fahrzeugnr 3.", "Fahrt 502 hat den Fremdschlüssel fahrzeugnr = 3."),
          L("In fahrzeug sucht man die Zeile mit fahrzeugnr 3: K-WS 12, Ford Transit.", "In der Tabelle fahrzeug liefert der Primärschlüssel 3 das Fahrzeug K-WS 12, Ford Transit."),
          L("Das Kennzeichen steht nur einmal in der Datenbank. Es kann sich nicht mehr widersprechen.", "Das Kennzeichen ist nur einmal gespeichert – Widersprüche wie im Fahrtenbuch sind ausgeschlossen.")])])],
    aufgaben: [
      T("A1", 1, "basis", "Welche Regel passt?", 4, { vh: [1], x: L("Was passiert mit jedem Teil des ER-Modells? Ziehen Sie die passende Folge daneben.", "Ordnen Sie jedem Teil des ER-Modells zu, was daraus im Relationenmodell wird."), items: [
        zuordnen("a", "a", "Ziehen Sie die passende Karte neben jeden Teil.", [
          ["Entitätstyp Fahrzeug", "eigene Tabelle fahrzeug mit Primärschlüssel fahrzeugnr", "Regel 1: Jeder Entitätstyp wird eine Tabelle."],
          ["1:n-Beziehung Fahrt – Fahrzeug", "fahrzeugnr kommt als Fremdschlüssel in die Tabelle fahrt", "Regel 2: Der Fremdschlüssel geht zu den Vielen – zur Fahrt."],
          ["n:m-Beziehung Mitarbeiter – Fahrzeug", "neue Tabelle berechtigung mit persnr und fahrzeugnr", "Regel 3: n:m braucht eine eigene Tabelle."],
          ["Beziehungsattribut seit", "kommt in die Tabelle berechtigung", "Das Beziehungsattribut gehört in die Tabelle der Beziehung."]],
          [{ x: "fahrtnr kommt als Fremdschlüssel in die Tabelle fahrzeug", why: "Falsche Richtung: Ein Fahrzeug hat viele Fahrten. Der Fremdschlüssel geht zu den Vielen, also in fahrt." }])],
        tips: ["Schauen Sie in der Tabelle mit den drei Regeln nach.", "Regel 1 = Entitätstyp, Regel 2 = 1:n, Regel 3 = ___. Eine Karte ist falsch und bleibt übrig.", "Die übrige Karte setzt den Fremdschlüssel auf die 1-Seite – das ist falsch herum."],
        solution: [ul(["Entitätstyp → eigene Tabelle", "1:n → fahrzeugnr als Fremdschlüssel in fahrt", "n:m → Tabelle berechtigung", "seit → in berechtigung", "Übrig: „fahrtnr in fahrzeug“ – falsche Richtung"])] }),
      T("A2", 2, "basis", "Mit Fremdschlüsseln nachschlagen", 5, { vh: [2], x: L("Schlagen Sie in den Tabellen nach.", "Beantworten Sie die Fragen, indem Sie über die Fremdschlüssel in den Tabellen nachschlagen."),
        blocks: [D.T_FAHRT, D.T_FAHRZEUG, D.T_MITARBEITER], items: [
        fld("a", "a", "Wer ist Fahrt 503 gefahren?", { accept: ["Lena Vogt", "Vogt", "Frau Vogt"], ph: "Name", fb: [["203", "Das ist die persnr. Schauen Sie damit in der Tabelle mitarbeiter nach."]] }),
        fld("b", "b", "Welches Kennzeichen hatte das Fahrzeug bei Fahrt 503?", { accept: ["K-WS 101", "KWS 101", "K-WS101", "K WS 101"], ph: "Kennzeichen", fb: [["^1$", "1 ist die fahrzeugnr. Schauen Sie damit in der Tabelle fahrzeug nach."]] }),
        fld("c", "c", "Wie viele Kilometer ist Murat Aydın im Ausschnitt insgesamt gefahren?", { num: 207, ph: "km", fb: [["^112$|^95$", "Murat Aydın (202) hat zwei Fahrten. Addieren Sie beide."]] })],
        tips: ["Suchen Sie zuerst die Fahrt in der Tabelle fahrt. Die Fremdschlüssel führen Sie weiter.", "Fahrt 503: persnr ___ und fahrzeugnr ___. Mit diesen Nummern suchen Sie in mitarbeiter und fahrzeug.", "Fahrt 503 hat persnr 203 und fahrzeugnr 1. Murat Aydın hat die persnr 202 – suchen Sie alle Fahrten mit 202."],
        solution: [ul(["a) Lena Vogt (persnr 203)", "b) K-WS 101 (fahrzeugnr 1)", "c) 207 km (Fahrten 502 und 504: 112 + 95)"])] }),
      T("A3", 3, "standard", "Das ER-Modell in Tabellen überführen", 9, { vh: [3], x: L("Machen Sie aus dem ER-Modell vier Tabellen. Markieren Sie Primär- und Fremdschlüssel.", "Überführen Sie das ER-Modell in das Relationenmodell: Verteilen Sie die Attribute auf die vier Tabellen und legen Sie Primär- und Fremdschlüssel fest."),
        blocks: [D.ER_GESAMT], items: [
        { id: "a", type: "nf", attrs: ATTRS, names: ["mitarbeiter", "fahrzeug", "fahrt", "berechtigung"], want: D.want(D.REL), why: WARUM }],
        tips: ["Regel 1 zuerst: Jeder Entitätstyp bekommt seine Attribute und seinen Primärschlüssel. Danach die Beziehungen.", "fahrt bekommt zwei Fremdschlüssel (Regel 2). berechtigung bekommt ___ und ___ und das Attribut seit (Regel 3).", "berechtigung (persnr, fahrzeugnr, seit): Beide Nummern sind zusammen der Primärschlüssel und jeweils Fremdschlüssel. Was fehlt noch in fahrt?"],
        solution: [D.rel(null, "Lösung")] }),
      T("A4", 4, "standard", "Fehler im Relationenmodell finden", 6, { vh: [4], x: L("Ein Praktikant hat das Relationenmodell aufgeschrieben. Klicken Sie die falschen Zeilen an.", "Prüfen Sie das Relationenmodell des Praktikanten. Markieren Sie die fehlerhaften Zeilen."), items: [
        { id: "a", type: "bugs", lines: ["mitarbeiter (persnr, name, abteilung)", "fahrzeug (fahrzeugnr, kennzeichen, modell, ↑fahrtnr)", "fahrt (fahrtnr, datum, km, zweck, ↑persnr)", "berechtigung (↑persnr, seit)", "tankkarte (kartennr, anbieter, ↑fahrzeugnr)"],
          errors: { "2": "fahrtnr gehört nicht in fahrzeug. Ein Fahrzeug hat viele Fahrten – der Fremdschlüssel geht zu den Vielen, also fahrzeugnr in fahrt.", "3": "In fahrt fehlt ↑fahrzeugnr. Jede Fahrt nutzt genau ein Fahrzeug.", "4": "In berechtigung fehlt ↑fahrzeugnr. Die Tabelle einer n:m-Beziehung braucht die Schlüssel beider Seiten." } }],
        tips: ["Prüfen Sie jede Zeile mit den drei Regeln. Eine Zeile mit einer 1:1-Beziehung ist richtig.", "Drei Zeilen sind falsch. Achten Sie besonders auf die Fremdschlüssel in fahrzeug, fahrt und ___.", "Zeile 1 und 5 sind richtig. Bei 2, 3 und 4 sitzt je ein Fremdschlüssel falsch oder fehlt."],
        solution: [ul(["Zeile 2: ↑fahrtnr gehört nicht in fahrzeug.", "Zeile 3: ↑fahrzeugnr fehlt in fahrt.", "Zeile 4: ↑fahrzeugnr fehlt in berechtigung.", "Zeile 1 und 5 sind richtig (tankkarte: 1:1, Fremdschlüssel in einer der beiden Tabellen)."])] }),
      T("A5", 5, "standard", "Eine neue Fahrt eintragen", 5, { vh: [3], x: L("Lena Vogt (persnr 203) fährt am 25.11.2026 mit dem VW ID.3 (fahrzeugnr 1) 52 km zum Kunden Elektro Arslan. Was steht in der neuen Zeile?", "Lena Vogt (persnr 203) fährt am 25.11.2026 mit dem VW ID.3 (fahrzeugnr 1) 52 km zur Elektro Arslan KG. Füllen Sie die neue Zeile der Tabelle fahrt aus (fahrtnr 506)."), items: [
        fld("a", "a", "persnr in der neuen Zeile", { num: 203, ph: "Zahl", fb: [["Vogt|Lena", "In der Tabelle fahrt steht nur der Fremdschlüssel, nicht der Name."]] }),
        fld("b", "b", "fahrzeugnr in der neuen Zeile", { num: 1, ph: "Zahl", fb: [["K-?WS|ID", "In der Tabelle fahrt steht nur der Fremdschlüssel fahrzeugnr, nicht Kennzeichen oder Modell."]] }),
        mc("c", "c", "In wie vielen Tabellen muss für diese Fahrt etwas eingetragen werden?", ["nur in fahrt", "in fahrt und fahrzeug", "in fahrt, fahrzeug und mitarbeiter"], 0),
        opn("d", "d", "Warum ist das besser als im alten Fahrtenbuch?")],
        tips: ["In die Tabelle fahrt kommen nur die Daten der Fahrt und zwei Nummern.", "Die neue Zeile: 506, 25.11.2026, 52, Kunde Elektro Arslan, ___, ___.", "Fremdschlüssel sind Nummern: persnr von Lena Vogt und fahrzeugnr des ID.3 – beides steht in der Aufgabe."],
        solution: [ul(["a) 203", "b) 1", "c) nur in fahrt – Fahrzeug und Mitarbeiter gibt es schon.", "d) Name, Kennzeichen und Modell werden nicht noch einmal geschrieben. Es kann keine neue Schreibweise entstehen."])] }),
      T("A6", 6, "experte", "Die Ladesäulen als Tabellen", 8, { vh: [3, 4], afb: "III", x: L("Machen Sie aus dem Ladesäulen-Modell Tabellen. Geben Sie den Tabellen selbst Namen.", "Überführen Sie das Ladesäulen-Modell aus E02 in ein Relationenmodell. Benennen Sie die Tabellen selbst."),
        blocks: [ER_LADE], items: [
        { id: "a", type: "nf", attrs: ["saeulennr", "standort", "leistung_kw", "vorgangsnr", "datum", "kwh", "fahrzeugnr", "kennzeichen", "modell"], tabs: 2,
          want: [{ name: "ladesaeule", attrs: ["saeulennr", "standort", "leistung_kw"], pk: ["saeulennr"], fk: [] }, { name: "ladevorgang", attrs: ["vorgangsnr", "datum", "kwh", "saeulennr", "fahrzeugnr"], pk: ["vorgangsnr"], fk: ["saeulennr", "fahrzeugnr"] }, { name: "fahrzeug", attrs: ["fahrzeugnr", "kennzeichen", "modell"], pk: ["fahrzeugnr"], fk: [] }],
          why: { "saeulennr@ladevorgang": "Ein Ladevorgang findet an genau einer Säule statt: saeulennr kommt als Fremdschlüssel in ladevorgang.", "fahrzeugnr@ladevorgang": "Ein Ladevorgang lädt genau ein Fahrzeug: fahrzeugnr kommt als Fremdschlüssel in ladevorgang." } },
        opn("b", "b", "Warum braucht dieses Modell keine vierte Tabelle?")],
        tips: ["Regel 1: drei Entitätstypen, drei Tabellen. Dann die zwei 1:n-Beziehungen.", "Beide Beziehungen haben das n beim Ladevorgang. Also bekommt ladevorgang ___ Fremdschlüssel.", "ladevorgang (vorgangsnr, datum, kwh, ↑saeulennr, ↑fahrzeugnr) – die anderen zwei Tabellen haben keinen Fremdschlüssel."],
        solution: [{ t: "rel", title: "Lösung", tabs: [{ n: "ladesaeule", a: ["saeulennr", "standort", "leistung_kw"], pk: ["saeulennr"] }, { n: "ladevorgang", a: ["vorgangsnr", "datum", "kwh", "saeulennr", "fahrzeugnr"], pk: ["vorgangsnr"], fk: ["saeulennr", "fahrzeugnr"] }, { n: "fahrzeug", a: ["fahrzeugnr", "kennzeichen", "modell"], pk: ["fahrzeugnr"] }] },
          p("b) Es gibt nur 1:n-Beziehungen. Sie werden mit Fremdschlüsseln umgesetzt (Regel 2). Eine eigene Tabelle braucht nur eine n:m-Beziehung.")] })],
    quiz: [
      mq("Was wird aus jedem Entitätstyp?", ["eine Tabelle", "ein Fremdschlüssel", "eine Zeile", "eine Raute"], 0, "Regel 1."),
      mq("Wohin kommt bei 1:n der Fremdschlüssel?", ["in die Tabelle der n-Seite", "in die Tabelle der 1-Seite", "in beide Tabellen", "in eine neue Tabelle"], 0, "Zu den Vielen."),
      mq("Wie wird n:m umgesetzt?", ["mit einer eigenen Tabelle mit beiden Schlüsseln", "mit einem Fremdschlüssel auf einer Seite", "gar nicht", "mit zwei Primärschlüsseln in einer Tabelle"], 0, "Regel 3."),
      mq("Wie markiert man einen Fremdschlüssel im Relationenmodell?", ["mit ↑", "unterstrichen", "fett", "kursiv"], 0, "Pfeil nach oben."),
      mq("Wo steht „seit“ im Relationenmodell?", ["in berechtigung", "in mitarbeiter", "in fahrzeug", "in fahrt"], 0, "Beziehungsattribut → Tabelle der Beziehung.")],
    reflexion: { q: "Erklären Sie einer Mitschülerin, warum der Fremdschlüssel bei 1:n auf die n-Seite kommt.", a: "Jede Fahrt hat genau ein Fahrzeug – das passt in eine Spalte. Ein Fahrzeug hat viele Fahrten – die passen nicht in eine Spalte. Deshalb merkt sich die Fahrt ihr Fahrzeug." }
  };
  const lk = LK("Die Lernenden überführen ein ER-Modell mit den drei Regeln in ein Relationenmodell, setzen Primär- und Fremdschlüssel begründet und nutzen Fremdschlüssel zum Nachschlagen.",
    ablaufK(false, "Problem-Werkstatt: Die Datenbank kennt keine Rauten. Wo kommt „seit“ hin?", "Relationenmodell und Schreibweise, drei Regeln (Entitätstyp, 1:n, n:m), 1:1 als Profi-Wissen, Nachschlagen über Fremdschlüssel.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 5 (Tabellen aufteilen, Fehler finden, neue Fahrt). Experte: 6.", "Präsentation (Aufgabe 3 am Beamer), Fehler der Stunde (Fremdschlüssel auf der 1-Seite), Kernsatz, Blitzcheck."),
    "Fremdschlüssel auf der 1-Seite (fahrtnr in fahrzeug). n:m-Tabelle mit nur einem Schlüssel. Beziehungsattribut in einer der Entitätstabellen. Name oder Kennzeichen zusätzlich in fahrt.",
    { vorbereitung: "Beamer. Kein Rechner nötig." });
  return { id: "12.2-E04", sheet: sheet, lk: lk };
};
