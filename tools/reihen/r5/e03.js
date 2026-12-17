/* Reihe 5, Lerneinheit E03: Kardinalitäten 1:1, 1:n und n:m – Wer darf welches Fahrzeug fahren? */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, sec, mq, LK, ablaufK, zuordnen, gruppen } = H;
  const E = D.ENT;
  const at = (e, x, y) => Object.assign({}, e, { x: x, y: y });
  const sheet = {
    situation: "Wer darf eigentlich welches Fahrzeug fahren?",
    ziel: L("Am Ende der Lerneinheit können Sie die drei Kardinalitäten 1:1, 1:n und n:m unterscheiden. Sie zeichnen ein ER-Diagramm mit drei Entitätstypen.",
      "Am Ende der Lerneinheit können Sie die Kardinalitäten 1:1, 1:n und n:m mit zwei Fragen bestimmen und ein ER-Diagramm mit mehreren Entitätstypen, Beziehungen und einem Beziehungsattribut erstellen."),
    ichkann: ["Ich kann die [[Kardinalität|Kardinalitäten]] 1:1, 1:n und n:m an Beispielen unterscheiden.", "Ich kann zu einer Beziehung mit zwei Fragen die Kardinalität bestimmen.", "Ich kann erkennen, wann ein Attribut zur Beziehung gehört und nicht zu einem Entitätstyp."],
    begriffe: ["Kardinalität", "ER-Modell", "Entitätstyp"],
    einstieg: [
      mc("a", "a", "Murat Aydın fährt den Transporter. Darf er auch den VW ID.3 fahren?", ["Das kann man im Fahrtenbuch nicht sicher sehen.", "Nein, jeder darf nur ein Fahrzeug fahren.", "Ja, alle dürfen alles fahren."], 0),
      opn("b", "b", L("Herr Schröder will festhalten, wer welches Fahrzeug fahren darf. Wie viele Fahrzeuge darf eine Person fahren – und wie viele Personen ein Fahrzeug?",
        "Herr Schröder will festhalten, wer welches Fahrzeug fahren darf. Überlegen Sie: Wie viele Fahrzeuge darf eine Person fahren, wie viele Personen dürfen ein Fahrzeug fahren?"))],
    einstiegLsg: [ul(["a) Das Fahrtenbuch zeigt nur, wer schon gefahren ist – nicht, wer fahren darf.", "b) In beide Richtungen „viele“: Sabine Krüger darf zwei Fahrzeuge fahren, und der Transporter darf von zwei Personen gefahren werden. Das ist eine neue Art von Beziehung."])],
    info: [
      sec("Drei Arten von Beziehungen", [
        p(L("Beziehungen unterscheiden sich darin, **wie viele** Dinge auf jeder Seite beteiligt sind. Es gibt drei Arten:",
          "Beziehungen unterscheiden sich in ihrer **Kardinalität**: Sie gibt an, mit wie vielen Entitäten der anderen Seite eine Entität verbunden sein kann. Es gibt drei Grundformen.")),
        D.ER_11, D.ER_1N, D.ER_NM,
        table(["**Kardinalität**", "**gelesen**", "**Beispiel im Fuhrpark**"], [
          ["1:1", "eins zu eins", "Fahrzeug – Tankkarte"],
          ["1:n", "eins zu viele", "Fahrzeug – Fahrt, Mitarbeiter – Fahrt"],
          ["n:m", "viele zu viele", "Mitarbeiter – Fahrzeug (darf fahren)"]])]),
      sec("Zwei Fragen, drei Ergebnisse", [
        p(L("Sie stellen wie in E02 zwei Fragen. Die Antworten zeigen die Kardinalität:", "Die Kardinalität bestimmen Sie wie in E02 mit zwei Fragen. Die Kombination der Antworten ergibt die Kardinalität:")),
        table(["**Frage 1 (A → B)**", "**Frage 2 (B → A)**", "**Kardinalität**"], [
          ["genau eins", "genau eins", "**1:1**"],
          ["viele", "genau eins", "**1:n** (n bei B)"],
          ["viele", "viele", "**n:m**"]]),
        box("merke", L("Bei n:m steht auf beiden Seiten „viele“. Man schreibt n und m, weil die beiden Zahlen verschieden sein dürfen.",
          "Bei **n:m** lautet die Antwort in beide Richtungen „viele“. Man schreibt n und m statt n und n, weil die beiden Anzahlen unabhängig voneinander sind.")),
        box("tipp", L("Denken Sie an echte Beispiele aus den Daten: Darf Sabine Krüger zwei Fahrzeuge fahren? Darf der Transporter von zwei Personen gefahren werden? Ein einziges Gegenbeispiel reicht für „viele“.",
          "Prüfen Sie mit konkreten Daten: Ein einziges Beispiel, in dem eine Entität mit zwei anderen verbunden ist, genügt für „viele“."))]),
      sec("Wenn ein Attribut zur Beziehung gehört", [
        p(L("Herr Schröder will wissen, **seit wann** jemand ein Fahrzeug fahren darf. Wo gehört das Datum hin?",
          "Herr Schröder möchte speichern, **seit wann** eine Person ein Fahrzeug fahren darf. Wohin gehört dieses Datum?")),
        ul([L("Zum Mitarbeiter? Nein – Sabine Krüger darf den ID.3 und den Octavia seit verschiedenen Tagen fahren.", "Zum Mitarbeiter? Nein – Sabine Krüger kann für zwei Fahrzeuge verschiedene Daten haben."),
          L("Zum Fahrzeug? Nein – der Transporter hat für Murat Aydın und Paul Richter verschiedene Daten.", "Zum Fahrzeug? Nein – für den Transporter gelten bei Murat Aydın und Paul Richter verschiedene Daten."),
          L("Das Datum gehört zur **Kombination** aus Mitarbeiter und Fahrzeug, also zur Beziehung.", "Das Datum beschreibt die **Kombination** aus beiden – es ist ein **Beziehungsattribut**.")]),
        box("merke", L("Ein Beziehungsattribut zeichnet man als Ellipse an der Raute. Es kommt fast immer bei n:m vor.",
          "Ein **Beziehungsattribut** wird als Ellipse an die Raute gezeichnet. Typisch ist es bei n:m-Beziehungen."))]),
      sec("Das ganze Modell der Fuhrpark-Datenbank", [D.ER_GESAMT,
        p(L("Das ist der Plan, aus dem in E04 die Tabellen werden.", "Aus diesem ER-Modell entstehen in E04 die Tabellen der Datenbank."))])],
    aufgaben: [
      T("A1", 1, "basis", "Welche Kardinalität?", 4, { vh: [1], x: L("Lesen Sie jeden Satz. Ziehen Sie ihn zur passenden Kardinalität.", "Ordnen Sie jede Beschreibung der passenden Kardinalität zu."), items: [
        gruppen("a", "a", "Ziehen Sie jede Karte in die passende Gruppe.", [
          ["1:1", ["Jedes Fahrzeug hat genau eine Tankkarte. Jede Tankkarte gehört zu genau einem Fahrzeug.", "Jeder Mitarbeiter hat genau einen Firmenausweis. Jeder Ausweis gehört genau einem Mitarbeiter."]],
          ["1:n", ["Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter.", "Mit einem Fahrzeug finden viele Fahrten statt. Jede Fahrt nutzt genau ein Fahrzeug."]],
          ["n:m", ["Ein Mitarbeiter darf mehrere Fahrzeuge fahren. Ein Fahrzeug darf von mehreren Mitarbeitern gefahren werden.", "Ein Mitarbeiter besucht mehrere Schulungen. In einer Schulung sitzen mehrere Mitarbeiter."]]],
          { "Jedes Fahrzeug hat genau eine Tankkarte. Jede Tankkarte gehört zu genau einem Fahrzeug.": "In beide Richtungen „genau eins“ – das ist 1:1.",
            "Jeder Mitarbeiter hat genau einen Firmenausweis. Jeder Ausweis gehört genau einem Mitarbeiter.": "In beide Richtungen „genau eins“ – das ist 1:1.",
            "Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter.": "Einmal „viele“, einmal „genau eins“ – das ist 1:n.",
            "Mit einem Fahrzeug finden viele Fahrten statt. Jede Fahrt nutzt genau ein Fahrzeug.": "Einmal „viele“, einmal „genau eins“ – das ist 1:n.",
            "Ein Mitarbeiter darf mehrere Fahrzeuge fahren. Ein Fahrzeug darf von mehreren Mitarbeitern gefahren werden.": "In beide Richtungen „mehrere“ – das ist n:m.",
            "Ein Mitarbeiter besucht mehrere Schulungen. In einer Schulung sitzen mehrere Mitarbeiter.": "In beide Richtungen „mehrere“ – das ist n:m." }, { code: false })],
        tips: ["Achten Sie in jedem Satz auf die Wörter „genau ein“ und „viele“ oder „mehrere“.", "Zweimal „genau ein“ → 1:1. Einmal „viele“, einmal „genau ein“ → 1:n. Zweimal „viele“ → ___.", "Zweimal „viele“ oder „mehrere“ → n:m. Es gibt je zwei Karten pro Gruppe."],
        solution: [table(["**1:1**", "**1:n**", "**n:m**"], [["Fahrzeug – Tankkarte", "Mitarbeiter – Fahrt", "Mitarbeiter – Fahrzeug (darf fahren)"], ["Mitarbeiter – Ausweis", "Fahrzeug – Fahrt", "Mitarbeiter – Schulung"]])] }),
      T("A2", 2, "basis", "Die zwei Fragen bei „darf fahren“", 4, { vh: [2], x: L("Schauen Sie in die Liste der Fahrberechtigungen. Beantworten Sie die zwei Fragen.", "Bestimmen Sie mithilfe der Berechtigungsliste die Kardinalität von Mitarbeiter – darf fahren – Fahrzeug."),
        blocks: [p("**Fahrberechtigungen** (Tabelle berechtigung)"), D.T_BERECHTIGUNG], items: [
        fld("a", "a", "Wie viele Fahrzeuge darf Sabine Krüger (201) fahren?", { num: 2, ph: "Anzahl", fb: [["^1$", "Zählen Sie alle Zeilen mit persnr 201."]] }),
        fld("b", "b", "Wie viele Mitarbeiter dürfen das Fahrzeug 3 fahren?", { num: 2, ph: "Anzahl", fb: [["^1$", "Zählen Sie alle Zeilen mit fahrzeugnr 3."]] }),
        fld("c", "c", "Die Kardinalität von Mitarbeiter – darf fahren – Fahrzeug ist also …", { accept: ["n:m", "n : m", "m:n", "m : n", "n zu m"], ph: "z. B. 1:1", fb: [["1\\s*:\\s*n|n\\s*:\\s*1", "In beide Richtungen gibt es mehr als eins. Das ist keine 1:n-Beziehung."]] })],
        tips: ["Zählen Sie in der Tabelle die Zeilen mit der gesuchten Nummer.", "Sabine Krüger steht in ___ Zeilen. Fahrzeug 3 steht in ___ Zeilen. Sind beide Antworten „viele“?", "Beide Antworten sind 2, also „viele“. In beide Richtungen „viele“ heißt …"],
        solution: [ul(["a) 2 (Fahrzeug 1 und 2)", "b) 2 (Murat Aydın und Paul Richter)", "c) n:m – in beide Richtungen sind mehrere möglich."])] }),
      T("A3", 3, "standard", "Die Kardinalitäten eintragen", 6, { vh: [3], x: L("Die Beziehungen sind schon gezeichnet. Wählen Sie an jedem Ende die Kardinalität.", "Die Beziehungen der Fuhrpark-Datenbank sind vorgegeben. Ergänzen Sie an jeder Linie die Kardinalitäten."), items: [
        { id: "a", type: "er", h: 400, fest: true, ents: [at(E.M, 16, 22), at(E.Z, 84, 22), at(E.F, 50, 80)],
          want: [{ a: "M", b: "F", verb: "unternimmt", ca: "1", cb: "n", why: "Mitarbeiter – Fahrt: Ein Mitarbeiter unternimmt viele Fahrten (n bei Fahrt), jede Fahrt hat genau einen Mitarbeiter (1 bei Mitarbeiter)." },
            { a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1", why: "Fahrt – Fahrzeug: Jede Fahrt nutzt genau ein Fahrzeug (1 bei Fahrzeug), mit einem Fahrzeug gibt es viele Fahrten (n bei Fahrt)." },
            { a: "M", b: "Z", verb: "darf fahren", ca: "n", cb: "m", why: "Mitarbeiter – Fahrzeug: In beide Richtungen sind mehrere möglich. Das ist n:m." }] }],
        tips: ["Stellen Sie für jede Linie die zwei Fragen: „Wie viele … hat ein …?“", "Zwei Beziehungen sind 1:n, eine ist ___:___. Bei 1:n steht das n bei Fahrt.", "Mitarbeiter–Fahrt: 1 bei Mitarbeiter, n bei Fahrt. Fahrt–Fahrzeug: n bei Fahrt, 1 bei Fahrzeug. Bleibt „darf fahren“."],
        solution: [Object.assign({}, D.ER_GESAMT, { cap: "Lösung: Mitarbeiter 1:n Fahrt, Fahrt n:1 Fahrzeug, Mitarbeiter n:m Fahrzeug" })] }),
      T("A4", 4, "standard", "Wohin gehört das Attribut?", 5, { vh: [2, 3], x: L("Zu welchem Teil des Modells gehört jedes Attribut?", "Ordnen Sie jedes Attribut dem Entitätstyp oder der Beziehung zu, die es beschreibt."), items: [
        gruppen("a", "a", "Ziehen Sie jedes Attribut in die passende Gruppe.", [
          ["Mitarbeiter", ["abteilung", "telefon"]],
          ["Fahrzeug", ["kennzeichen", "erstzulassung"]],
          ["Beziehung „darf fahren“", ["seit", "eingewiesen_von"]]],
          { "abteilung": "Die Abteilung hängt nur vom Mitarbeiter ab.", "telefon": "Die Telefonnummer gehört zur Person.", "kennzeichen": "Das Kennzeichen gehört zum Fahrzeug.", "erstzulassung": "Die Erstzulassung gehört zum Fahrzeug.",
            "seit": "„seit“ hängt von beiden ab: Für jede Kombination aus Mitarbeiter und Fahrzeug gilt ein eigenes Datum.", "eingewiesen_von": "Die Einweisung gilt für eine Person an einem bestimmten Fahrzeug – also für die Kombination." }, { code: false })],
        tips: ["Fragen Sie bei jedem Attribut: Hängt der Wert nur von der Person ab, nur vom Fahrzeug oder von beiden zusammen?", "Zwei Attribute hängen von beiden zusammen ab – zum Beispiel „seit“. Sie gehören an die ___.", "„seit“ und „eingewiesen_von“ gehören zur Beziehung. Die anderen verteilen Sie auf Mitarbeiter und Fahrzeug."],
        solution: [ul(["Mitarbeiter: abteilung, telefon", "Fahrzeug: kennzeichen, erstzulassung", "Beziehung „darf fahren“: seit, eingewiesen_von – sie gelten für die Kombination aus Mitarbeiter und Fahrzeug."])] }),
      T("A5", 5, "standard", "Das Modell um die Tankkarte erweitern", 7, { vh: [3], x: L("Lesen Sie Herrn Schröders Wunsch. Legen Sie alle Beziehungen an.", "Erweitern Sie das Modell: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an."),
        blocks: [p(L("**Herr Schröder:** Jedes Fahrzeug bekommt genau eine Tankkarte. Eine Karte gehört zu genau einem Fahrzeug. Mit einem Fahrzeug gibt es viele Fahrten. Jede Fahrt nutzt genau ein Fahrzeug.",
          "**Herr Schröder:** Jedes Fahrzeug bekommt genau eine Tankkarte, und jede Karte gehört zu genau einem Fahrzeug. Wie bisher nutzt jede Fahrt genau ein Fahrzeug, mit einem Fahrzeug finden viele Fahrten statt. Die Tankkarte wird nicht einer Fahrt zugeordnet."))], items: [
        { id: "a", type: "er", h: 230, ents: [at(E.F, 15, 50), at(E.Z, 50, 50), at(E.K, 85, 50)], verbs: ["nutzt", "hat", "darf fahren", "bezahlt"],
          want: [{ a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1", why: "Fahrt – Fahrzeug: Jede Fahrt nutzt genau ein Fahrzeug, ein Fahrzeug hat viele Fahrten. Das n steht bei Fahrt." },
            { a: "Z", b: "K", verb: "hat", ca: "1", cb: "1", auch: ["bezahlt"], why: "Fahrzeug – Tankkarte: In beide Richtungen „genau eins“. Das ist 1:1." }],
          nein: { "F|K": "Die Tankkarte gehört zum Fahrzeug, nicht zur einzelnen Fahrt. Über das Fahrzeug weiß man trotzdem, welche Karte bei einer Fahrt dabei war." } },
        mc("b", "b", "Welche Kardinalität hat Fahrzeug – Tankkarte?", ["1:1", "1:n", "n:m"], 0)],
        tips: ["Es gibt zwei Beziehungen. Beide gehen vom Fahrzeug aus.", "Fahrt – Fahrzeug kennen Sie schon (1:n). Fahrzeug – Tankkarte: In beide Richtungen „genau ___“.", "Fahrt n – nutzt – 1 Fahrzeug. Fahrzeug 1 – hat – ? Tankkarte."],
        solution: [{ t: "er", h: 300, ents: [at(E.F, 15, 50), at(E.Z, 50, 50), at(E.K, 85, 50)], rels: [{ a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1" }, { a: "Z", b: "K", verb: "hat", ca: "1", cb: "1" }] }, p("b) 1:1")] }),
      T("A6", 6, "experte", "Eine Regel ändert alles", 7, { vh: [4], afb: "III", x: L("Die Firma ändert eine Regel. Was ändert sich im Modell?", "Untersuchen Sie, wie sich eine geänderte Geschäftsregel auf die Kardinalität auswirkt."), items: [
        opn("a", "a", L("Neue Regel: Jede Fahrt darf künftig von **zwei** Personen gemacht werden (Fahrer und Beifahrer, beide werden gespeichert). Welche Kardinalität hat Mitarbeiter – Fahrt jetzt? Begründen Sie mit den zwei Fragen.",
          "Neue Regel: Bei langen Fahrten werden Fahrer **und** Beifahrer gespeichert. Bestimmen Sie die neue Kardinalität von Mitarbeiter – Fahrt und begründen Sie mit den zwei Fragen.")),
        mc("b", "b", "Die Firma schafft die Tankkarten pro Fahrzeug ab. Es gibt nur noch eine Karte für den ganzen Fuhrpark. Was passiert mit der Beziehung Fahrzeug – Tankkarte?", ["Sie wird zu n:1: viele Fahrzeuge, eine Karte.", "Sie bleibt 1:1.", "Sie wird zu n:m."], 0)],
        tips: ["Stellen Sie die zwei Fragen neu: Wie viele Mitarbeiter hat eine Fahrt jetzt?", "Ein Mitarbeiter: viele Fahrten. Eine Fahrt: jetzt bis zu ___ Mitarbeiter – also mehr als einer.", "Beide Antworten sind „mehr als einer“. Die Beziehung wird damit zu …"],
        solution: [ul(["a) n:m. Ein Mitarbeiter unternimmt viele Fahrten, und eine Fahrt hat jetzt mehrere (bis zu zwei) Mitarbeiter. In beide Richtungen „viele“. Man könnte die Rolle (Fahrer/Beifahrer) als Beziehungsattribut speichern.", "b) n:1 – alle Fahrzeuge teilen sich eine Karte."])] })],
    quiz: [
      mq("Jedes Fahrzeug hat genau eine Tankkarte, jede Karte gehört zu genau einem Fahrzeug. Kardinalität?", ["1:1", "1:n", "n:m", "n:1"], 0, "Zweimal genau eins."),
      mq("Ein Mitarbeiter darf mehrere Fahrzeuge fahren, ein Fahrzeug mehrere Mitarbeiter. Kardinalität?", ["n:m", "1:n", "1:1", "0:1"], 0, "Zweimal viele."),
      mq("Wo zeichnet man ein Beziehungsattribut?", ["an der Raute", "am ersten Rechteck", "an der Linie", "gar nicht"], 0, "Es gehört zur Beziehung."),
      mq("„seit“ (Fahrberechtigung seit) gehört zu …", ["der Beziehung „darf fahren“", "Mitarbeiter", "Fahrzeug", "Fahrt"], 0, "Es hängt von beiden ab."),
      mq("Was reicht, um „viele“ zu zeigen?", ["ein Beispiel mit zwei verbundenen Entitäten", "dass es meistens so ist", "eine lange Liste", "ein Primärschlüssel"], 0, "Ein Gegenbeispiel genügt.")],
    reflexion: { q: "Wie erkennen Sie eine n:m-Beziehung, und warum braucht sie oft ein eigenes Attribut?", a: "Bei n:m ist die Antwort in beide Richtungen „viele“. Angaben, die von beiden Seiten zusammen abhängen (z. B. „seit“), gehören zur Beziehung selbst." }
  };
  const lk = LK("Die Lernenden unterscheiden die Kardinalitäten 1:1, 1:n und n:m, bestimmen sie mit zwei Fragen an Daten und ordnen Beziehungsattribute richtig zu.",
    ablaufK(false, "Problem-Werkstatt: Wer darf welches Fahrzeug fahren? Das Fahrtenbuch zeigt nur, wer schon gefahren ist.", "Drei Arten von Beziehungen, zwei Fragen mit drei Ergebnissen, Beziehungsattribut, Gesamtmodell der Fuhrpark-Datenbank.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 5 (Kardinalitäten im Diagramm, Attribute zuordnen, Modell erweitern). Experte: 6.", "Präsentation (Gesamtmodell am Beamer), Fehler der Stunde („seit“ beim Mitarbeiter), Kernsatz, Blitzcheck."),
    "n:m wird als 1:n gezeichnet, weil nur eine Richtung gefragt wird. Beziehungsattribut „seit“ beim Mitarbeiter oder beim Fahrzeug. 1:1 und 1:n verwechselt, weil „ein“ und „genau ein“ nicht unterschieden werden.",
    { vorbereitung: "Beamer. Kein Rechner nötig." });
  return { id: "12.2-E03", sheet: sheet, lk: lk };
};
