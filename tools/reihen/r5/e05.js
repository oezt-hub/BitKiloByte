/* Reihe 5, Lerneinheit E05: Normalisierung bis zur 3. Normalform – die Werkstattliste */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, sec, mq, LK, ablaufK, zuordnen, gruppen } = H;
  const WL = table(D.WL_HEAD, D.WL_ROWS), WL1 = table(D.WL1_HEAD, D.WL1_ROWS);
  const A9 = ["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell", "leistungsnr", "bezeichnung", "preis", "menge"];
  const why = (m, o) => Object.assign(m, { why: o });
  const R2 = [
    { n: "auftrag", a: ["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell"], pk: ["auftragsnr"] },
    { n: "leistung", a: ["leistungsnr", "bezeichnung", "preis"], pk: ["leistungsnr"] },
    { n: "auftragsposition", a: ["auftragsnr", "leistungsnr", "menge"], pk: ["auftragsnr", "leistungsnr"], fk: ["auftragsnr", "leistungsnr"] }];
  const WARUM2 = {
    "menge": "Die Menge hängt vom ganzen Schlüssel ab: Wie oft wurde **diese** Leistung in **diesem** Auftrag erbracht? Sie gehört in auftragsposition.",
    "bezeichnung": "Die Bezeichnung hängt nur von der leistungsnr ab, nicht vom Auftrag. Sie gehört in leistung.",
    "preis": "Der Preis hängt nur von der leistungsnr ab. Er gehört in leistung.",
    "datum": "Das Datum hängt nur von der auftragsnr ab. Es gehört in auftrag.",
    "kennzeichen": "Das Kennzeichen hängt in diesem Schritt am Auftrag. (Im nächsten Schritt, der 3. NF, wandert es weiter.)",
    "modell": "Das Modell hängt in diesem Schritt am Auftrag. (Im nächsten Schritt wandert es weiter.)",
    "fahrzeugnr": "Jeder Auftrag gilt für genau ein Fahrzeug: fahrzeugnr gehört in auftrag.",
    "auftragsnr@auftragsposition": "auftragsposition braucht beide Nummern: auftragsnr und leistungsnr sind zusammen der Primärschlüssel.",
    "leistungsnr@auftragsposition": "auftragsposition braucht beide Nummern: auftragsnr und leistungsnr sind zusammen der Primärschlüssel." };
  const sheet = {
    situation: "Die Werkstatt schickt alle Aufträge in einer einzigen Liste.",
    ziel: L("Am Ende der Lerneinheit können Sie eine Liste Schritt für Schritt in die 3. Normalform bringen.",
      "Am Ende der Lerneinheit können Sie eine Tabelle auf die 1., 2. und 3. Normalform prüfen und sie schrittweise in redundanzfreie Tabellen zerlegen."),
    ichkann: ["Ich kann prüfen, ob jedes Feld nur einen Wert hat (1. [[Normalform]]).", "Ich kann erkennen, ob ein Attribut nur von einem Teil des Schlüssels abhängt (2. Normalform).", "Ich kann Abhängigkeiten zwischen Nicht-Schlüssel-Attributen auflösen (3. Normalform)."],
    begriffe: ["Normalform", "Redundanz", "Primärschlüssel", "Fremdschlüssel", "Anomalie"],
    einstieg: [
      mc("a", "a", "Die Werkstatt erhöht den Preis für den Ölwechsel. Wie viele Stellen müssen in der Werkstattliste geändert werden?", ["zwei", "eine", "keine"], 0),
      opn("b", "b", L("Was könnte passieren, wenn jemand nur eine der beiden Stellen ändert?", "Beschreiben Sie, was passiert, wenn bei der Preisänderung nur eine Stelle geändert wird."))],
    einstiegLsg: [ul(["a) zwei – der Ölwechsel kommt in Auftrag 7001 und 7003 vor.", "b) Dann hat der Ölwechsel zwei verschiedene Preise. Die Daten sind inkonsistent – wie beim Transporter im Fahrtenbuch."])],
    info: [
      sec("Die Werkstattliste", [
        p(L("Die Kfz-Service Brandt GmbH wartet die Fahrzeuge. Sie schickt Herrn Schröder diese Liste:", "Die Fahrzeuge werden von der Kfz-Service Brandt GmbH gewartet. Herr Schröder erhält von dort diese Auftragsliste:")),
        WL,
        p(L("In der Spalte leistungen stehen mehrere Angaben in einem Feld. Damit kann eine Datenbank nicht rechnen.", "In der Spalte leistungen stehen mehrere Leistungen mit Nummer, Bezeichnung, Preis und Menge in einem Feld. Eine Datenbank kann damit weder suchen noch rechnen.")),
        box("merke", L("**Normalisieren** heißt: eine Tabelle in mehreren Schritten so zerlegen, dass jede Angabe nur einmal gespeichert ist.",
          "**Normalisierung** zerlegt Tabellen schrittweise nach festen Regeln (Normalformen), bis keine vermeidbare Redundanz mehr übrig ist."))]),
      sec("1. Normalform: ein Wert pro Feld", [
        p(L("Jedes Feld enthält genau einen Wert. Für jede Leistung gibt es eine eigene Zeile.", "Eine Tabelle ist in der **1. Normalform**, wenn jedes Feld genau einen (atomaren) Wert enthält. Mehrere Leistungen werden auf eigene Zeilen verteilt.")),
        WL1,
        p(L("Jetzt ist **auftragsnr + leistungsnr** der Primärschlüssel: Nur beide zusammen machen eine Zeile eindeutig.", "Primärschlüssel ist nun die Kombination **(auftragsnr, leistungsnr)** – erst beide Werte zusammen bestimmen eine Zeile eindeutig.")),
        box("achtung", L("Die 1. NF hat die Redundanz noch größer gemacht: Datum, Kennzeichen und Modell stehen jetzt mehrfach da.", "Die 1. NF beseitigt Mehrfachwerte, erhöht aber die Redundanz: Datum, Kennzeichen und Modell wiederholen sich."))]),
      sec("2. Normalform: alles hängt vom ganzen Schlüssel ab", [
        p(L("Jedes andere Attribut muss vom **ganzen** Schlüssel abhängen. Prüfen Sie:", "Eine Tabelle ist in der **2. Normalform**, wenn sie in der 1. NF ist und jedes Nicht-Schlüssel-Attribut vom **gesamten** Primärschlüssel abhängt. Prüfung:")),
        table(["**Attribut**", "**hängt ab von**", "**neue Tabelle**"], [["datum, fahrzeugnr, kennzeichen, modell", "nur auftragsnr", "auftrag"], ["bezeichnung, preis", "nur leistungsnr", "leistung"], ["menge", "auftragsnr **und** leistungsnr", "auftragsposition"]]),
        { t: "rel", title: "Ergebnis in der 2. Normalform", tabs: R2 }]),
      sec("3. Normalform: keine Abhängigkeit über Umwege", [
        p(L("Kein Attribut darf von einem anderen Nicht-Schlüssel-Attribut abhängen. In auftrag hängen kennzeichen und modell an der fahrzeugnr – nicht am Auftrag.",
          "Eine Tabelle ist in der **3. Normalform**, wenn sie in der 2. NF ist und kein Nicht-Schlüssel-Attribut von einem anderen Nicht-Schlüssel-Attribut abhängt (keine transitive Abhängigkeit). In auftrag bestimmt fahrzeugnr das Kennzeichen und das Modell.")),
        p(L("Lösung: kennzeichen und modell kommen in eine eigene Tabelle fahrzeug. In auftrag bleibt fahrzeugnr als Fremdschlüssel.", "Lösung: kennzeichen und modell wandern in die Tabelle fahrzeug; auftrag verweist mit dem Fremdschlüssel fahrzeugnr darauf.")),
        { t: "rel", title: "Ergebnis in der 3. Normalform", tabs: D.REL_W }]),
      sec("Drei Prüffragen", [
        table(["**Normalform**", "**Prüffrage**", "**Wenn nein …**"], [
          ["1. NF", "Steht in jedem Feld genau ein Wert?", "Mehrfachwerte auf eigene Zeilen verteilen"],
          ["2. NF", "Hängt jedes Attribut vom ganzen Schlüssel ab?", "Teile, die nur von einem Schlüsselteil abhängen, auslagern"],
          ["3. NF", "Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?", "dieses Attribut mit seinem „Bestimmer“ auslagern"]]),
        box("tipp", L("Die 2. NF kann nur verletzt sein, wenn der Primärschlüssel aus mehreren Spalten besteht.", "Ist der Primärschlüssel einspaltig, ist eine Tabelle in 1. NF automatisch auch in 2. NF."))])],
    aufgaben: [
      T("A1", 1, "basis", "Ein Wert pro Feld?", 4, { vh: [1], x: L("Steht in dem Feld genau ein Wert? Sortieren Sie.", "Prüfen Sie für jeden Feldinhalt, ob er atomar ist (1. NF)."), items: [
        gruppen("a", "a", "Ziehen Sie jeden Feldinhalt in die passende Gruppe.", [
          ["genau ein Wert", ["K-WS 12", "12.11.2026", "Ölwechsel", "89.00"]],
          ["mehrere Werte", ["L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)", "Vertrieb, Support", "K-WS 101 und K-WS 102"]]],
          { "K-WS 12": "Ein Kennzeichen ist ein Wert.", "12.11.2026": "Ein Datum ist ein Wert.", "Ölwechsel": "Eine Bezeichnung ist ein Wert.", "89.00": "Ein Preis ist ein Wert.",
            "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)": "Hier stecken zwei Leistungen mit je vier Angaben in einem Feld.", "Vertrieb, Support": "Zwei Abteilungen in einem Feld.", "K-WS 101 und K-WS 102": "Zwei Kennzeichen in einem Feld." }, { code: false })],
        tips: ["Achten Sie auf Kommas, „und“ oder Klammern im Feld.", "Drei Feldinhalte enthalten mehrere Werte – erkennbar an Komma oder „___“.", "Kennzeichen, Datum, Bezeichnung und Preis allein sind je ein Wert."],
        solution: [ul(["genau ein Wert: K-WS 12, 12.11.2026, Ölwechsel, 89.00", "mehrere Werte: die Leistungsliste, „Vertrieb, Support“, „K-WS 101 und K-WS 102“"])] }),
      T("A2", 2, "basis", "Prüffrage und Normalform", 4, { vh: [2], x: L("Welche Prüffrage gehört zu welcher Normalform?", "Ordnen Sie jeder Normalform ihre Prüffrage zu."), items: [
        zuordnen("a", "a", "Ziehen Sie die Prüffrage zur Normalform.", [
          ["1. Normalform", "Steht in jedem Feld genau ein Wert?", "Die 1. NF verbietet Mehrfachwerte."],
          ["2. Normalform", "Hängt jedes Attribut vom ganzen Schlüssel ab?", "Die 2. NF prüft Abhängigkeiten von einem Teil des Schlüssels."],
          ["3. Normalform", "Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?", "Die 3. NF verbietet Abhängigkeiten über Umwege."]],
          [{ x: "Ist die Tabelle alphabetisch sortiert?", why: "Die Reihenfolge der Zeilen spielt für die Normalformen keine Rolle." }])],
        tips: ["Die Normalformen bauen aufeinander auf: Werte – Schlüssel – andere Attribute.", "Die 1. NF fragt nach den Werten, die 2. NF nach dem ___ Schlüssel.", "Eine Karte passt zu keiner Normalform. Die 3. NF fragt nach Abhängigkeiten zwischen Nicht-Schlüssel-Attributen."],
        solution: [ul(["1. NF: Steht in jedem Feld genau ein Wert?", "2. NF: Hängt jedes Attribut vom ganzen Schlüssel ab?", "3. NF: Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?", "Übrig: Sortierung spielt keine Rolle."])] }),
      T("A3", 3, "standard", "Welche Normalform?", 5, { vh: [2, 4], x: L("Beantworten Sie die Fragen zu den Tabellen.", "Bestimmen Sie, welche Normalform die Tabellen erfüllen, und begründen Sie mit den Prüffragen."), items: [
        why(mc("a", "a", "Die Liste nach der 1. NF (auftragsnr, leistungsnr, …): Warum ist sie **nicht** in der 2. NF?", ["bezeichnung und preis hängen nur von der leistungsnr ab", "in einem Feld stehen mehrere Werte", "es gibt keinen Primärschlüssel"], 0),
          { 1: "Mehrfachwerte gibt es nach der 1. NF nicht mehr.", 2: "Der Primärschlüssel ist (auftragsnr, leistungsnr)." }),
        why(mc("b", "b", "auftrag (auftragsnr, datum, fahrzeugnr, kennzeichen, modell): In welcher Normalform ist diese Tabelle höchstens?", ["2. NF", "3. NF", "1. NF"], 0),
          { 1: "kennzeichen und modell hängen von fahrzeugnr ab – einem Nicht-Schlüssel-Attribut. Das verletzt die 3. NF.", 2: "Der Schlüssel ist einspaltig. Dann ist eine Tabelle in 1. NF auch in 2. NF." }),
        why(mc("c", "c", "leistung (leistungsnr, bezeichnung, preis): In welcher Normalform ist diese Tabelle?", ["3. NF", "2. NF", "1. NF"], 0),
          { 1: "Prüfen Sie weiter: Hängt preis von bezeichnung ab? Nein – beide hängen nur von leistungsnr ab. Also 3. NF.", 2: "Jedes Feld hat einen Wert, der Schlüssel ist einspaltig – sie ist mindestens in 2. NF." })],
        tips: ["Gehen Sie die drei Prüffragen der Reihe nach durch.", "b) Der Schlüssel ist einspaltig, also ist 2. NF erfüllt. Aber: Was bestimmt kennzeichen und modell – der Auftrag oder die ___?", "c) Bezeichnung und Preis hängen beide direkt von der leistungsnr ab – kein Umweg."],
        solution: [ul(["a) bezeichnung und preis hängen nur von leistungsnr ab – also nur von einem Teil des Schlüssels.", "b) 2. NF – kennzeichen und modell hängen von fahrzeugnr ab (transitive Abhängigkeit).", "c) 3. NF"])] }),
      T("A4", 4, "standard", "In die 2. Normalform zerlegen", 8, { vh: [3], x: L("Verteilen Sie die Spalten der Liste auf drei Tabellen. Markieren Sie die Schlüssel.", "Zerlegen Sie die Liste in der 1. NF in drei Tabellen in der 2. NF. Legen Sie Primär- und Fremdschlüssel fest."),
        blocks: [WL1], items: [
        { id: "a", type: "nf", attrs: A9, names: ["auftrag", "leistung", "auftragsposition"], want: R2.map(t => ({ name: t.n, attrs: t.a, pk: t.pk, fk: t.fk || [] })), why: WARUM2 }],
        tips: ["Fragen Sie bei jeder Spalte: Hängt sie von der auftragsnr ab, von der leistungsnr oder von beiden?", "auftrag bekommt alles, was nur vom Auftrag abhängt. leistung bekommt bezeichnung und preis. auftragsposition bekommt ___ und beide Nummern.", "auftragsposition (auftragsnr, leistungsnr, menge): beide Nummern sind zusammen der Primärschlüssel und jeweils Fremdschlüssel."],
        solution: [{ t: "rel", title: "Lösung (2. NF)", tabs: R2 }] }),
      T("A5", 5, "standard", "In die 3. Normalform bringen", 6, { vh: [3], x: L("Die Tabelle auftrag ist noch nicht in der 3. NF. Teilen Sie sie in zwei Tabellen.", "Bringen Sie die Tabelle auftrag in die 3. NF: Lösen Sie die transitive Abhängigkeit auf."),
        blocks: [{ t: "rel", tabs: [R2[0]] }], items: [
        { id: "a", type: "nf", attrs: ["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell"], names: ["auftrag", "fahrzeug"],
          want: [{ name: "auftrag", attrs: ["auftragsnr", "datum", "fahrzeugnr"], pk: ["auftragsnr"], fk: ["fahrzeugnr"] }, { name: "fahrzeug", attrs: ["fahrzeugnr", "kennzeichen", "modell"], pk: ["fahrzeugnr"], fk: [] }],
          why: { "kennzeichen": "Das Kennzeichen hängt von der fahrzeugnr ab, nicht vom Auftrag. Es gehört in fahrzeug.", "modell": "Das Modell hängt von der fahrzeugnr ab. Es gehört in fahrzeug.", "fahrzeugnr@auftrag": "auftrag braucht fahrzeugnr als Fremdschlüssel, sonst weiß man nicht mehr, welches Fahrzeug gewartet wurde." } }],
        tips: ["Welches Attribut bestimmt kennzeichen und modell?", "fahrzeugnr bestimmt kennzeichen und modell. Diese drei kommen in die Tabelle ___.", "In auftrag bleibt fahrzeugnr stehen – als Fremdschlüssel."],
        solution: [{ t: "rel", title: "Lösung (3. NF)", tabs: [D.REL_W[1], D.REL_W[0]] }] }),
      T("A6", 6, "standard", "Der Ölwechsel wird teurer", 4, { vh: [4], x: L("Der Ölwechsel kostet jetzt 95.00 Euro. Wie viele Zeilen müssen geändert werden?", "Der Preis für den Ölwechsel steigt auf 95.00 Euro. Vergleichen Sie den Änderungsaufwand vor und nach der Normalisierung."), items: [
        fld("a", "a", "Zeilen, die in der Liste nach der 1. NF geändert werden müssen", { num: 2, ph: "Anzahl", fb: [["^1$", "Schauen Sie in die Liste: Der Ölwechsel kommt in zwei Aufträgen vor."]] }),
        fld("b", "b", "Zeilen, die in den Tabellen in der 3. NF geändert werden müssen", { num: 1, ph: "Anzahl", fb: [["^2$", "Der Preis steht jetzt nur noch in der Tabelle leistung – in einer Zeile."]] }),
        opn("c", "c", "Wie heißt die Anomalie, die durch die Normalisierung verhindert wird? Erklären Sie sie in einem Satz.")],
        tips: ["Zählen Sie, wie oft der Ölwechsel (L1) in den Tabellen vorkommt.", "In der Liste steht L1 in ___ Zeilen, in der Tabelle leistung in ___ Zeile.", "Wenn man nur eine von zwei Stellen ändert, widersprechen sich die Daten. Das ist eine Änderungs-…"],
        solution: [ul(["a) 2 (Auftrag 7001 und 7003)", "b) 1 (Tabelle leistung, Zeile L1)", "c) Änderungsanomalie: Wird nur eine von mehreren Stellen geändert, widersprechen sich die Daten."])] }),
      T("A7", 7, "experte", "Die ganze Liste in einem Zug", 8, { vh: [3, 4], afb: "III", x: L("Zerlegen Sie die Liste direkt in Tabellen in der 3. NF. Geben Sie den Tabellen selbst Namen.", "Überführen Sie die Werkstattliste direkt in die 3. NF. Benennen Sie die Tabellen selbst und begründen Sie eine Entscheidung."),
        blocks: [WL1], items: [
        { id: "a", type: "nf", attrs: A9, tabs: 2, max: 5, want: D.want(D.REL_W), why: Object.assign({}, WARUM2, { "kennzeichen": "Das Kennzeichen hängt von der fahrzeugnr ab. In der 3. NF steht es in einer eigenen Tabelle fahrzeug.", "modell": "Das Modell hängt von der fahrzeugnr ab. In der 3. NF steht es in einer eigenen Tabelle fahrzeug." }) },
        opn("b", "b", "Herr Schröder fragt: „Die Tabelle fahrzeug gibt es doch schon in der Fuhrpark-Datenbank. Was machen wir damit?“ Antworten Sie ihm.")],
        tips: ["Sie brauchen vier Tabellen: zwei für Dinge, eine für den Auftrag, eine für die Positionen.", "fahrzeug, leistung, auftrag (mit ↑fahrzeugnr) und auftragsposition mit ___ und ___.", "auftragsposition (↑auftragsnr, ↑leistungsnr, menge) – Rest wie in Aufgabe 4 und 5."],
        solution: [{ t: "rel", title: "Lösung (3. NF)", tabs: D.REL_W }, p("b) Die Tabelle fahrzeug wird nicht doppelt angelegt. Die Werkstatt-Tabellen verweisen mit dem Fremdschlüssel fahrzeugnr auf die vorhandene Tabelle – so bleibt jedes Fahrzeug nur einmal gespeichert.")] })],
    quiz: [
      mq("Was verlangt die 1. Normalform?", ["genau einen Wert pro Feld", "einen einspaltigen Schlüssel", "keine Fremdschlüssel", "sortierte Zeilen"], 0, "Atomare Werte."),
      mq("Wann kann die 2. NF verletzt sein?", ["wenn der Schlüssel aus mehreren Spalten besteht", "immer", "nur bei Texten", "wenn es Fremdschlüssel gibt"], 0, "Nur dann gibt es Schlüsselteile."),
      mq("auftrag (auftragsnr, datum, fahrzeugnr, kennzeichen) verletzt …", ["die 3. NF", "die 1. NF", "die 2. NF", "keine Normalform"], 0, "kennzeichen hängt von fahrzeugnr ab."),
      mq("Was verhindert die Normalisierung?", ["Anomalien beim Ändern, Einfügen und Löschen", "schnelle Abfragen", "Fremdschlüssel", "Primärschlüssel"], 0, "Redundanz führt zu Anomalien."),
      mq("Wo steht nach der 3. NF der Preis einer Leistung?", ["nur in leistung", "in auftragsposition", "in auftrag", "überall"], 0, "Einmal.")],
    reflexion: { q: "Vergleichen Sie: Fahrtenbuch zerlegen (E01) und Werkstattliste normalisieren (heute). Was ist gleich, was kommt neu hinzu?", a: "Gleich: Redundanz erkennen und Angaben auf Tabellen verteilen. Neu: feste Prüffragen (1. bis 3. NF) und zusammengesetzte Schlüssel, mit denen man den Entwurf Schritt für Schritt prüfen kann." }
  };
  const lk = LK("Die Lernenden prüfen Tabellen mit den Prüffragen der 1. bis 3. Normalform und zerlegen eine Auftragsliste schrittweise in redundanzfreie Tabellen.",
    ablaufK(false, "Problem-Werkstatt: Die Werkstatt schickt alle Aufträge in einer Liste. Der Ölwechsel wird teurer – wo ändern?", "Werkstattliste, 1. NF (atomare Werte, zusammengesetzter Schlüssel), 2. NF (voll funktionale Abhängigkeit), 3. NF (transitive Abhängigkeit), drei Prüffragen.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6 (Normalform bestimmen, zerlegen in 2. und 3. NF, Änderungsanomalie). Experte: 7.", "Präsentation (Aufgabe 4 am Beamer), Fehler der Stunde (menge in leistung), Kernsatz, Blitzcheck."),
    "menge wird zur Leistung gelegt statt zur Auftragsposition. In der 3. NF fehlt der Fremdschlüssel fahrzeugnr in auftrag. 2. NF und 3. NF werden verwechselt – die Prüffragen helfen.",
    { vorbereitung: "Beamer. Kein Rechner nötig." });
  return { id: "12.2-E05", sheet: sheet, lk: lk };
};
