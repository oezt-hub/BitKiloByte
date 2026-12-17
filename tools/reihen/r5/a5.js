/* Reihe 5, Abnahme A5: Frau Demir nimmt den Entwurf der Schulungsdatenbank ab */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, sec, mq, ABLAUF_A, ablA, lkA, checkTask, REFL_A, gruppen } = H;
  const at = (e, x, y) => Object.assign({}, e, { x: x, y: y });
  const KU = { id: "K", name: "Kurs", attrs: ["kursnr*", "titel", "beginn", "tage"] };
  const TN = { id: "T", name: "Teilnehmer", attrs: ["teilnehmernr*", "name", "abteilung"] };
  const RA = { id: "R", name: "Raum", attrs: ["raumnr*", "bezeichnung", "plaetze"] };
  const LISTE = table(["**kursnr**", "**titel**", "**beginn**", "**tage**", "**raum**", "**plätze**", "**teilnehmer**"], [
    ["301", "Tabellenkalkulation für Fortgeschrittene", "12.01.2027", "2", "2.14 Schulungsraum", "12", "201 Sabine Krüger (Vertrieb), 203 Lena Vogt (Vertrieb)"],
    ["302", "Datenschutz im Büro", "19.01.2027", "1", "1.05 Besprechungsraum", "8", "202 Murat Aydın (Support), 204 Paul Richter (Support), 201 Sabine Krüger (Vertrieb)"],
    ["303", "Kundengespräche führen", "26.01.2027", "1", "2.14 Schulungsraum", "12", "203 Lena Vogt (Vertrieb)"]]);
  const REL_S = [
    { n: "raum", a: ["raumnr", "bezeichnung", "plaetze"], pk: ["raumnr"] },
    { n: "kurs", a: ["kursnr", "titel", "beginn", "tage", "raumnr"], pk: ["kursnr"], fk: ["raumnr"] },
    { n: "teilnehmer", a: ["teilnehmernr", "name", "abteilung"], pk: ["teilnehmernr"] },
    { n: "buchung", a: ["kursnr", "teilnehmernr", "gebucht_am"], pk: ["kursnr", "teilnehmernr"], fk: ["kursnr", "teilnehmernr"] }];
  const ER_S = { t: "er", h: 330, ents: [at(RA, 15, 50), at(KU, 50, 50), at(TN, 85, 50)], rels: [{ a: "K", b: "R", verb: "findet statt in", ca: "n", cb: "1" }, { a: "T", b: "K", verb: "bucht", ca: "n", cb: "m", attrs: ["gebucht_am"] }], cap: "ER-Modell der Schulungsdatenbank" };
  const ct = checkTask(["Alle Probleme der Schulungsliste sind benannt (mehrere Werte in einem Feld, Redundanz).", "Das ER-Modell enthält Kurs, Teilnehmer und Raum mit Schlüsselattributen und Kardinalitäten.", "Das Beziehungsattribut gebucht_am hängt an der richtigen Beziehung.", "Das Relationenmodell hat vier Tabellen; Primärschlüssel unterstrichen, Fremdschlüssel mit ↑.", "Jede Tabelle ist in der 3. Normalform.", "Rückfragen zu Redundanzfreiheit und Konsistenz sind beantwortet."], 1);
  ct.x = L("Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihr Entwurf erfüllt.", "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was Ihr Entwurf nachweislich erfüllt.");
  delete ct.hints;
  ct.tips = ["Gehen Sie die Liste von oben nach unten durch – sie folgt den Schritten der Reihe.", "Zu jedem Punkt gehört eine Aufgabe dieser Abnahme. Haken Sie erst ab, wenn die Aufgabe geprüft ist.", "Was noch fehlt, schreiben Sie in die Mängelliste – mit dem Schritt, mit dem Sie es beheben."];
  const sheet = {
    situation: "Abnahme: Frau Demir braucht eine Datenbank für die Schulungen.",
    ziel: L("Sie entwerfen allein eine Datenbank für die Schulungen. Sie erklären Frau Demir, warum der Entwurf gut ist.", "Sie entwerfen eigenständig eine Datenbank aus einer Situationsbeschreibung – vom ER-Modell bis zu den Tabellen – und begründen gegenüber Frau Demir, warum der Entwurf redundanzfrei und konsistent ist."),
    ablauf: ABLAUF_A,
    ichkann: ["Ich kann aus einer Situation Entitätstypen, Attribute und Beziehungen finden.", "Ich kann ein ER-Modell mit den drei Regeln in Tabellen überführen.", "Ich kann begründen, warum ein Entwurf redundanzfrei und konsistent ist."],
    begriffe: ["Redundanz", "Konsistenz", "Primärschlüssel", "Fremdschlüssel", "Kardinalität", "Normalform"],
    info: [
      sec("So läuft die Abnahme", [
        p(L("Die Abnahme ist der Abschluss der Reihe. Sie prüfen Ihren Entwurf mit der Checkliste. Es gibt keine Note.", "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** Ihren Entwurf mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten.")),
        ol(["**Analysieren:** Lesen Sie Frau Demirs Liste und ihre Wünsche. Was läuft schief?", "**Entwerfen:** Zeichnen Sie das ER-Modell und machen Sie daraus Tabellen – genau wie in der Reihe.", "**Prüfen:** Kontrollieren Sie jede Tabelle mit den drei Prüffragen der Normalformen.", "**Rückfragen beantworten:** Frau Demir fragt nach, warum der Entwurf besser ist als ihre Liste.", "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."]),
        box("merke", "**Rollenspiel:** Eine Person stellt den Entwurf vor. Die andere spielt Frau Demir, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen.")]),
      sec("Der Auftrag von Frau Demir", [
        p(L("Frau Demir aus der Personalentwicklung plant die Schulungen bei wheresoft. Sie führt eine Liste:", "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Bisher führt sie diese Liste:")),
        LISTE,
        p(L("**Frau Demir:** „Jeder Kurs findet in genau einem Raum statt. In einem Raum finden viele Kurse statt. Jeder Teilnehmer kann viele Kurse buchen, und ein Kurs hat viele Teilnehmer. Ich will auch wissen, **wann** jemand gebucht hat.“",
          "**Frau Demir:** „Jeder Kurs findet in genau einem Raum statt; in einem Raum finden natürlich viele Kurse statt. Jeder Teilnehmer kann mehrere Kurse buchen, und ein Kurs hat mehrere Teilnehmer. Außerdem möchte ich wissen, **wann** jemand gebucht hat – dann sehe ich, wer zuerst dran war, wenn ein Kurs voll ist.“"))])],
    aufgaben: [
      ct,
      T("A2", 2, "basis", "Die Liste analysieren", 6, { vh: [1], x: L("Was ist an Frau Demirs Liste schlecht? Kreuzen Sie alle Probleme an.", "Analysieren Sie Frau Demirs Liste. Kreuzen Sie alle Probleme an."), items: [
        { id: "a", type: "mc", lbl: "a", q: "Richtig ist:", opts: ["In der Spalte teilnehmer stehen mehrere Werte in einem Feld.", "Raum 2.14 steht mit seinen Plätzen mehrfach in der Liste.", "Sabine Krüger und ihre Abteilung stehen mehrfach in der Liste.", "Die Liste hat zu wenige Spalten.", "Die Kursnummer ist als Primärschlüssel ungeeignet."], a: [0, 1, 2],
          why: { 3: "Es fehlen keine Spalten – im Gegenteil, eine Spalte enthält zu viel.", 4: "Jeder Kurs hat eine eigene Nummer. Sie eignet sich gut als Primärschlüssel für den Kurs." } },
        fld("b", "b", "Der Schulungsraum 2.14 bekommt neue Tische: 16 statt 12 Plätze. Wie viele Stellen muss Frau Demir in der Liste ändern?", { num: 2, ph: "Anzahl", fb: [["^1$", "Raum 2.14 kommt bei Kurs 301 und 303 vor."]] })],
        tips: ["Suchen Sie nach Feldern mit mehreren Angaben und nach Angaben, die mehrfach vorkommen.", "Drei Aussagen stimmen. Prüfen Sie Raum 2.14 und Sabine Krüger: Wie oft stehen sie in der Liste?", "Mehrere Werte in teilnehmer, Raum 2.14 doppelt, Sabine Krüger doppelt. Der Raum steht bei Kurs 301 und …"],
        solution: [ul(["a) mehrere Werte in teilnehmer, Raum 2.14 doppelt, Sabine Krüger doppelt", "b) 2 Stellen (Kurs 301 und 303) – vergisst man eine, ist die Liste inkonsistent."])] }),
      T("A3", 3, "standard", "Das ER-Modell entwerfen", 10, { vh: [3], x: L("Legen Sie alle Beziehungen mit Verb und Kardinalitäten an.", "Entwerfen Sie das ER-Modell: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an."), items: [
        { id: "a", type: "er", h: 230, ents: [at(RA, 15, 50), at(KU, 50, 50), at(TN, 85, 50)], verbs: ["findet statt in", "bucht", "leitet", "reinigt"],
          want: [{ a: "K", b: "R", verb: "findet statt in", ca: "n", cb: "1", why: "Kurs – Raum: Jeder Kurs findet in genau einem Raum statt (1 bei Raum), in einem Raum finden viele Kurse statt (n bei Kurs)." },
            { a: "T", b: "K", verb: "bucht", ca: "n", cb: "m", why: "Teilnehmer – Kurs: In beide Richtungen „mehrere“. Das ist n:m." }],
          nein: { "R|T": "Teilnehmer und Raum hängen nur über den Kurs zusammen. Eine direkte Beziehung würde dieselbe Information doppelt speichern." } },
        mc("b", "b", "Wo gehört das Attribut gebucht_am hin?", ["an die Beziehung „bucht“", "zum Teilnehmer", "zum Kurs"], 0)],
        tips: ["Suchen Sie in Frau Demirs Text die Verben. Welche zwei Dinge verbindet jedes Verb?", "Es gibt zwei Beziehungen. Eine ist 1:n, eine ist ___. Raum und Teilnehmer sind nicht direkt verbunden.", "Kurs n – findet statt in – 1 Raum. Teilnehmer – bucht – Kurs: Wie viele in jede Richtung?"],
        solution: [ER_S, p("b) an die Beziehung „bucht“ – das Datum gilt für die Kombination aus Teilnehmer und Kurs.")] }),
      T("A4", 4, "standard", "Die Tabellen festlegen", 10, { vh: [3], x: L("Machen Sie aus dem ER-Modell vier Tabellen. Markieren Sie Primär- und Fremdschlüssel.", "Überführen Sie das ER-Modell in das Relationenmodell. Legen Sie Primär- und Fremdschlüssel fest."),
        blocks: [ER_S], items: [
        { id: "a", type: "nf", attrs: ["raumnr", "bezeichnung", "plaetze", "kursnr", "titel", "beginn", "tage", "teilnehmernr", "name", "abteilung", "gebucht_am"], names: ["raum", "kurs", "teilnehmer", "buchung"],
          want: REL_S.map(t => ({ name: t.n, attrs: t.a, pk: t.pk, fk: t.fk || [] })),
          why: { "raumnr@kurs": "Regel 2: Ein Kurs findet in genau einem Raum statt. raumnr kommt als Fremdschlüssel in kurs.", "gebucht_am": "gebucht_am ist das Beziehungsattribut von „bucht“. Es gehört in die Tabelle buchung.",
            "kursnr@buchung": "Regel 3: buchung braucht die Schlüssel beider Seiten.", "teilnehmernr@buchung": "Regel 3: buchung braucht die Schlüssel beider Seiten.", "plaetze": "Die Platzzahl hängt nur vom Raum ab.", "abteilung": "Die Abteilung gehört zum Teilnehmer." } }],
        tips: ["Regel 1 für jeden Entitätstyp, dann Regel 2 für 1:n und Regel 3 für n:m.", "kurs bekommt einen Fremdschlüssel (↑___). buchung bekommt beide Schlüssel und gebucht_am.", "buchung (↑kursnr, ↑teilnehmernr, gebucht_am): beide Nummern zusammen sind der Primärschlüssel."],
        solution: [{ t: "rel", title: "Relationenmodell der Schulungsdatenbank", tabs: REL_S }] }),
      T("A5", 5, "standard", "Rückfragen von Frau Demir", 8, { vh: [5], afb: "III", x: L("Frau Demir fragt nach. Antworten Sie.", "Beantworten Sie Frau Demirs Rückfragen mit Fachbegriffen."), items: [
        fld("a", "a", "„Raum 2.14 hat jetzt 16 Plätze. Wie viele Zeilen muss ich in Ihren Tabellen ändern?“", { num: 1, ph: "Anzahl", fb: [["^2$", "In Ihren Tabellen stehen die Plätze nur noch in der Tabelle raum."]] }),
        opn("b", "b", "„Warum steht der Name von Sabine Krüger nicht mehr bei jeder Buchung?“"),
        opn("c", "c", "„Ist Ihr Entwurf wirklich in der 3. Normalform? Zeigen Sie es mir an der Tabelle kurs.“")],
        tips: ["Fachbegriffe: Redundanz, Konsistenz, Fremdschlüssel, Normalform.", "Zu b): In buchung steht nur die ___. Der Name steht einmal in teilnehmer.", "Zu c): Gehen Sie die drei Prüffragen durch. Hängt titel, beginn oder tage von raumnr ab?"],
        solution: [ul(["a) 1 Zeile (in raum) – vorher waren es 2.", "b) In buchung steht nur die teilnehmernr als Fremdschlüssel. Der Name steht einmal in teilnehmer. So gibt es keine Redundanz, und der Name kann sich nicht widersprechen (Konsistenz).", "c) 1. NF: jedes Feld ein Wert. 2. NF: Schlüssel einspaltig. 3. NF: titel, beginn und tage hängen nur von kursnr ab; die Raumdaten stehen nicht in kurs, nur ↑raumnr."])] }),
      T("A6", 6, "experte", "Änderungswunsch: Trainerinnen und Trainer", 8, { vh: [3, 5], afb: "III", x: L("Frau Demir will auch speichern, wer einen Kurs leitet. Erweitern Sie den Entwurf.", "Frau Demir möchte künftig auch die Trainerinnen und Trainer speichern. Erweitern Sie den Entwurf."), blocks: [
        p(L("**Frau Demir:** „Jeder Kurs hat genau eine Trainerin oder einen Trainer. Eine Trainerin leitet viele Kurse. Ich brauche Name und Firma.“", "**Frau Demir:** „Jeder Kurs wird von genau einer Trainerin oder einem Trainer geleitet; eine Person leitet aber viele Kurse. Speichern möchte ich Name und Firma, zum Beispiel ‚Schulung Weber GmbH‘.“"))], items: [
        mc("a", "a", "Welche Kardinalität hat Trainer – leitet – Kurs?", ["1:n", "n:m", "1:1"], 0),
        mc("b", "b", "Was ändert sich im Relationenmodell?", ["neue Tabelle trainer (trainernr, name, firma); kurs bekommt ↑trainernr", "neue Tabelle trainer mit ↑kursnr", "neue Tabelle leitet (↑trainernr, ↑kursnr)"], 0),
        opn("c", "c", "Begründen Sie Ihre Wahl in b) mit der passenden Regel.")],
        tips: ["Stellen Sie die zwei Fragen: Wie viele Trainer hat ein Kurs? Wie viele Kurse leitet ein Trainer?", "1:n mit dem n bei Kurs. Regel 2: Der Fremdschlüssel geht zu den ___.", "trainer bekommt eine eigene Tabelle (Regel 1). In kurs kommt ↑trainernr (Regel 2)."],
        solution: [ul(["a) 1:n (n bei Kurs)", "b) trainer (trainernr, name, firma); kurs (kursnr, titel, beginn, tage, ↑raumnr, ↑trainernr)", "c) Regel 1: Trainer ist ein neuer Entitätstyp, also eine eigene Tabelle. Regel 2: Bei 1:n kommt der Primärschlüssel der 1-Seite als Fremdschlüssel zur n-Seite – also trainernr in kurs. Eine eigene Tabelle (leitet) wäre nur bei n:m nötig."])] })],
    quiz: [
      mq("Wie wird eine n:m-Beziehung umgesetzt?", ["mit einer eigenen Tabelle mit beiden Schlüsseln", "mit einem Fremdschlüssel auf der n-Seite", "gar nicht", "mit zwei Primärschlüsseln in einer der Tabellen"], 0, "Regel 3."),
      mq("Wohin kommt bei 1:n der Fremdschlüssel?", ["auf die n-Seite", "auf die 1-Seite", "in beide Tabellen", "in eine neue Tabelle"], 0, "Regel 2."),
      mq("Was bedeutet Konsistenz?", ["Die Daten widersprechen sich nicht.", "Jede Angabe steht mehrfach da.", "Die Tabelle ist sortiert.", "Es gibt keinen Primärschlüssel."], 0, "Widerspruchsfrei.")],
    reflexion: REFL_A
  };
  const lk = lkA("Die Lernenden durchlaufen den Datenbankentwurf eigenständig (Liste analysieren → ER-Modell → Relationenmodell → Normalformen prüfen) und begründen Redundanzfreiheit und Konsistenz im Rahmen der Abnahme durch Frau Demir.",
    "n:m-Beziehung ohne eigene Tabelle. Beziehungsattribut gebucht_am beim Teilnehmer oder beim Kurs. Fremdschlüssel raumnr in raum statt in kurs. Direkte Beziehung Raum – Teilnehmer.",
    "Beamer. Kein Rechner nötig. Die Schulungsdatenbank wird in Reihe 6 mit SQL gebaut – der Entwurf ist die Grundlage dafür.");
  return { id: "12.2-A5", sheet: sheet, lk: lk };
};
