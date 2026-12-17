/* Reihe 5, Lerneinheit E01: Redundanz und Konsistenz – das Fahrtenbuch wird zerlegt */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, box, table, sec, mq, LK, ablaufK, zuordnen, gruppen } = H;
  const WARUM = {
    kennzeichen: "Das Kennzeichen gehört zum Fahrzeug. In der Fahrt reicht die fahrzeugnr – das Kennzeichen steht dann nur einmal in der Tabelle fahrzeug.",
    modell: "Das Modell gehört zum Fahrzeug, nicht zur einzelnen Fahrt. Genau hier sind die Schreibweisen auseinandergelaufen.",
    name: "Der Name gehört zum Mitarbeiter. In der Fahrt reicht die persnr.",
    abteilung: "Die Abteilung gehört zum Mitarbeiter, nicht zur Fahrt.",
    "datum@fahrzeug": "Das Datum ist bei jeder Fahrt anders – es gehört zur Fahrt.", "km@fahrzeug": "Die Kilometer gehören zu einer einzelnen Fahrt.", "zweck@fahrzeug": "Der Zweck gehört zu einer einzelnen Fahrt.",
    "datum@mitarbeiter": "Das Datum ist bei jeder Fahrt anders – es gehört zur Fahrt.", "km@mitarbeiter": "Die Kilometer gehören zu einer einzelnen Fahrt.", "zweck@mitarbeiter": "Der Zweck gehört zu einer einzelnen Fahrt.",
    "fahrtnr@fahrzeug": "Die fahrtnr gehört in die Tabelle fahrt. Ein Fahrzeug hat viele Fahrten – in ein Feld passt nur eine Nummer.",
    "fahrtnr@mitarbeiter": "Die fahrtnr gehört in die Tabelle fahrt. Ein Mitarbeiter hat viele Fahrten – in ein Feld passt nur eine Nummer.",
    "persnr@fahrzeug": "Ein Fahrzeug wird von verschiedenen Personen gefahren. Wer gefahren ist, steht in der Fahrt.",
    "fahrzeugnr@mitarbeiter": "Ein Mitarbeiter fährt verschiedene Fahrzeuge. Welches Fahrzeug genutzt wurde, steht in der Fahrt."
  };
  const sheet = {
    situation: "Im Fahrtenbuch steht ein Transporter dreimal anders.",
    ziel: L("Am Ende der Lerneinheit können Sie zeigen, warum doppelte Daten zu Fehlern führen. Sie teilen eine Liste in Tabellen mit Schlüsseln auf.",
      "Am Ende der Lerneinheit können Sie erklären, was Redundanz ist und welche Fehler (Anomalien) sie verursacht. Sie zerlegen eine Liste in Tabellen und zeigen Tabelle, Datensatz, Attribut, Primärschlüssel und Fremdschlüssel am Beispiel."),
    ichkann: ["Ich kann [[Redundanz]] in einer Liste finden und erklären, wie daraus [[Inkonsistenz]] entsteht.", "Ich kann die drei [[Anomalie|Anomalien]] an einem Beispiel unterscheiden.", "Ich kann eine Liste in Tabellen mit [[Primärschlüssel]] und [[Fremdschlüssel]] zerlegen."],
    begriffe: ["Redundanz", "Inkonsistenz", "Anomalie", "Tabelle", "Datensatz", "Primärschlüssel", "Fremdschlüssel"],
    einstieg: [
      mc("a", "a", "In 12.1 hatte jedes Objekt Attribute. Was ist ein Attribut?", ["eine Eigenschaft, die jedes Objekt der Klasse hat", "eine Methode, die etwas ausgibt", "eine ganze Liste von Objekten"], 0),
      opn("b", "b", L("Schauen Sie auf Herrn Schröders Auswertung. Er hat drei Fahrzeuge. Warum stehen dort vier?", "Herr Schröder hat drei Fahrzeuge, seine Auswertung zeigt aber vier. Vermuten Sie: Woran liegt das?"))],
    einstiegLsg: [ul(["a) eine Eigenschaft, die jedes Objekt der Klasse hat (zum Beispiel name oder ort)", "b) Der Transporter (Fahrzeug 3) ist in drei verschiedenen Schreibweisen eingetragen. Die Tabellenkalkulation hält sie für verschiedene Fahrzeuge."])],
    info: [
      sec("Das Fahrtenbuch von Herrn Schröder", [
        p(L("Herr Schröder trägt jede Dienstfahrt in eine große Liste ein. In jeder Zeile stehen die Fahrt, das Fahrzeug und die Person.",
          "Herr Schröder aus der Verwaltung führt das Fahrtenbuch der wheresoft GmbH als **eine große Liste** in der Tabellenkalkulation. Jede Zeile enthält eine Fahrt – und dazu jedes Mal wieder das Fahrzeug und die Person, die gefahren ist.")),
        D.FAHRTENBUCH,
        p(L("Am Monatsende will er wissen: Wie viele Kilometer ist jedes Fahrzeug gefahren? Seine Auswertung zeigt vier Fahrzeuge. Er hat aber nur drei.",
          "Am Monatsende wertet er aus, wie viele Kilometer jedes Fahrzeug gefahren ist. Das Ergebnis zeigt **vier** Fahrzeuge – die wheresoft GmbH hat aber nur drei:")),
        D.AUSWERTUNG]),
      sec("Redundanz und ihre Folgen", [
        p(L("Das Fahrzeug 3 steht in drei Zeilen. Jedes Mal wurden Kennzeichen und Modell neu getippt. Das nennt man **Redundanz**: Dieselbe Angabe steht mehrmals da.",
          "Kennzeichen und Modell des Fahrzeugs 3 stehen in drei Zeilen – jedes Mal neu getippt. Dieselbe Angabe mehrfach zu speichern, heißt **Redundanz**.")),
        p(L("Einmal wurde „Ford Transit Custom“ getippt, einmal „K-WS12“ ohne Leerzeichen. Jetzt passen die Daten nicht mehr zusammen. Das heißt **Inkonsistenz**.",
          "Einmal steht „Ford Transit Custom“, einmal „K-WS12“ ohne Leerzeichen. Die Daten widersprechen sich – sie sind **inkonsistent**. Redundanz führt früher oder später zu Inkonsistenz.")),
        table(["**Anomalie**", "**Was passiert?**", "**Beispiel im Fahrtenbuch**"], [
          ["Änderungsanomalie", L("Man muss viele Zeilen ändern. Vergisst man eine, widersprechen sich die Daten.", "Eine Änderung muss in vielen Zeilen gemacht werden; vergisst man eine, entsteht Inkonsistenz."), "Der Transporter bekommt ein neues Kennzeichen: alle Zeilen mit Fahrzeug 3 ändern."],
          ["Einfügeanomalie", L("Man kann etwas erst eintragen, wenn es auch etwas anderes gibt.", "Neue Daten lassen sich nur zusammen mit anderen Daten eintragen."), "Ein neues E-Auto ist da. Es steht erst in der Liste, wenn jemand damit gefahren ist."],
          ["Löschanomalie", L("Man löscht etwas und verliert dabei andere Daten.", "Beim Löschen gehen Daten verloren, die man noch braucht."), "Fahrt 505 wird gelöscht. Danach weiß niemand mehr, dass Paul Richter im Support arbeitet."]])]),
      sec("Die Lösung: mehrere Tabellen", [
        p(L("Jedes Fahrzeug und jede Person stehen nur noch **einmal** da. Die Fahrt merkt sich nur die Nummern.",
          "Die Liste wird in drei Tabellen zerlegt. Jedes Fahrzeug und jeder Mitarbeiter steht nur noch **einmal** da. Die Tabelle fahrt speichert nur noch die **Nummern** von Fahrzeug und Person.")),
        D.rel(["mitarbeiter", "fahrzeug", "fahrt"], "Die drei Tabellen (Primärschlüssel unterstrichen, Fremdschlüssel mit ↑)"),
        p("**Tabelle fahrzeug**"), D.T_FAHRZEUG,
        p("**Tabelle mitarbeiter**"), D.T_MITARBEITER,
        p("**Tabelle fahrt**"), D.T_FAHRT,
        box("merke", L("Ändert sich das Kennzeichen, ändert man **eine** Zeile in fahrzeug. Alle Fahrten zeigen dann das neue Kennzeichen.", "Ändert sich das Kennzeichen, ändert man genau **eine** Zeile in der Tabelle fahrzeug. Alle Fahrten verweisen über die fahrzeugnr darauf – Widersprüche sind nicht mehr möglich."))]),
      sec("Die Grundbegriffe", [
        table(["**Begriff**", "**Bedeutung**", "**Beispiel**"], [
          ["Tabelle", L("eine Sammlung gleichartiger Daten", "speichert gleichartige Datensätze"), "fahrzeug"],
          ["Datensatz", L("eine Zeile", "eine Zeile der Tabelle"), "3 · K-WS 12 · Ford Transit"],
          ["Attribut", L("eine Spalte", "eine Spalte der Tabelle (eine Eigenschaft)"), "modell"],
          ["Primärschlüssel", L("macht jede Zeile eindeutig", "identifiziert jeden Datensatz eindeutig; ändert sich nie"), "fahrzeugnr in fahrzeug"],
          ["Fremdschlüssel", L("zeigt auf eine Zeile in einer anderen Tabelle", "verweist auf den Primärschlüssel einer anderen Tabelle"), "fahrzeugnr in fahrt"]]),
        box("tipp", L("Das Kennzeichen ist kein guter Primärschlüssel. Es kann sich ändern, zum Beispiel nach einem Umzug.", "Warum nicht das Kennzeichen als Primärschlüssel? Es kann sich ändern – etwa wenn der Fuhrpark umzieht. Ein Primärschlüssel muss eindeutig sein und darf sich **nie** ändern. Deshalb vergibt Herr Schröder eine fahrzeugnr."))]),
      sec("Das kennen Sie schon aus 12.1", [
        p(L("In Java hatte ein Artikel ein Attribut `lieferant`. Es zeigte auf ein Lieferant-Objekt. In der Datenbank macht das der **Fremdschlüssel**.", "In der Lagerverwaltung (12.1) hatte jeder Artikel ein Attribut `lieferant`, das auf ein Lieferant-Objekt verwies – die Lieferantendaten gab es nur einmal. In der Datenbank übernimmt diese Aufgabe der **Fremdschlüssel**: Die Fahrt verweist mit der fahrzeugnr auf genau ein Fahrzeug."))])],
    aufgaben: [
      T("A1", 1, "basis", "Wohin gehört die Angabe?", 4, { vh: [1], x: L("Ziehen Sie jede Spalte des Fahrtenbuchs zu dem, was sie beschreibt.", "Ordnen Sie die Spalten des Fahrtenbuchs zu: Beschreiben sie das Fahrzeug, die Person oder die einzelne Fahrt?"), items: [
        gruppen("a", null, null, [["Fahrzeug", ["kennzeichen", "modell"]], ["Mitarbeiter", ["name", "abteilung"]], ["Fahrt", ["datum", "km", "zweck"]]],
          { kennzeichen: "Das Kennzeichen ändert sich nicht von Fahrt zu Fahrt. Es beschreibt das Fahrzeug.", modell: "Das Modell beschreibt das Fahrzeug.", name: "Der Name beschreibt die Person.", abteilung: "Die Abteilung beschreibt die Person.", datum: "Das Datum ist bei jeder Fahrt anders.", km: "Die Kilometer sind bei jeder Fahrt anders.", zweck: "Der Zweck ist bei jeder Fahrt anders." }, { code: false })],
        tips: ["Fragen Sie bei jeder Spalte: Ist der Wert bei jeder Fahrt anders – oder bleibt er gleich, solange es um dasselbe Fahrzeug oder dieselbe Person geht?",
          "Was bei jeder Fahrt anders ist, gehört zur Fahrt. Was beim Fahrzeug 3 immer gleich sein sollte, gehört zum Fahrzeug.",
          "Zur Fahrt: datum, km, zweck. Zum Fahrzeug: kennzeichen, modell. Wohin gehören name und abteilung?"],
        solution: [ul(["Fahrzeug: kennzeichen, modell", "Mitarbeiter: name, abteilung", "Fahrt: datum, km, zweck"])] }),
      T("A2", 2, "basis", "Redundanz finden", 4, { vh: [1], x: L("Schauen Sie ins Fahrtenbuch in der Information.", "Untersuchen Sie das Fahrtenbuch in der Information."), items: [
        fld("a", "a", L("Wie oft stehen Kennzeichen und Modell des Fahrzeugs 3 im Ausschnitt?", "Wie oft sind Kennzeichen und Modell des Fahrzeugs 3 im Ausschnitt gespeichert?"), { num: 3, ph: "Anzahl" }),
        fld("b", "b", L("Wie viele verschiedene Schreibweisen gibt es für das Fahrzeug 3?", "Wie viele verschiedene Schreibweisen (Kennzeichen und Modell zusammen) gibt es für das Fahrzeug 3?"), { num: 3, ph: "Anzahl", fb: [["^\\s*2\\s*$", "Vergleichen Sie Zeile 502, 504 und 505 Zeichen für Zeichen – auch die Leerzeichen."], ["^\\s*1\\s*$", "Schauen Sie genau hin: Modell und Kennzeichen sind nicht überall gleich geschrieben."]] }),
        Object.assign(mc("c", "c", "Warum zeigt die Auswertung vier Fahrzeuge?", ["Das Fahrzeug 3 ist in drei Schreibweisen eingetragen.", "Herr Schröder hat ein viertes Fahrzeug gekauft.", "Die Tabellenkalkulation rechnet falsch."], 0), { why: { 1: "Laut Herrn Schröder gibt es nur drei Fahrzeuge. Schauen Sie auf die Schreibweisen.", 2: "Die Tabellenkalkulation rechnet richtig – sie hält nur verschiedene Schreibweisen für verschiedene Fahrzeuge." } })],
        tips: ["Suchen Sie alle Zeilen mit der fahrzeugnr 3.", "Es sind die Fahrten 502, 504 und 505. Vergleichen Sie dort Kennzeichen und Modell genau.", "502: K-WS 12 · Ford Transit. 504: K-WS 12 · Ford Transit Custom. Und 505?"],
        solution: [ul(["a) dreimal (Fahrten 502, 504, 505)", "b) drei: „K-WS 12 · Ford Transit“, „K-WS 12 · Ford Transit Custom“, „K-WS12 · Ford Transit“", "c) Das Fahrzeug 3 ist in drei Schreibweisen eingetragen. Die Auswertung zählt jede Schreibweise als eigenes Fahrzeug."])] }),
      T("A3", 3, "basis", "Begriffe am Beispiel", 5, { vh: [1], x: L("Ziehen Sie zu jedem Begriff das passende Beispiel aus den neuen Tabellen.", "Ordnen Sie jedem Fachbegriff ein Beispiel aus den drei neuen Tabellen zu."), items: [
        zuordnen("a", null, null, [
          ["Tabelle", "fahrzeug mit allen Fahrzeugen", "Eine Tabelle sammelt alle gleichartigen Datensätze – hier alle Fahrzeuge."],
          ["Datensatz", "3 · K-WS 12 · Ford Transit", "Ein Datensatz ist eine ganze Zeile."],
          ["Attribut", "die Spalte modell", "Ein Attribut ist eine Spalte."],
          ["Primärschlüssel", "fahrzeugnr in der Tabelle fahrzeug", "Der Primärschlüssel macht jede Zeile seiner eigenen Tabelle eindeutig."],
          ["Fremdschlüssel", "fahrzeugnr in der Tabelle fahrt", "Ein Fremdschlüssel steht in einer anderen Tabelle und verweist auf den Primärschlüssel."]],
          [{ x: "Ford Transit und Ford Transit Custom", why: "Das ist ein Beispiel für Inkonsistenz – kein Teil einer Tabelle." }])],
        tips: ["Ein Datensatz ist waagerecht, ein Attribut senkrecht.", "Die fahrzeugnr kommt zweimal vor: in fahrzeug und in fahrt. In welcher Tabelle macht sie die Zeile eindeutig?", "In fahrzeug ist die fahrzeugnr der Primärschlüssel. In fahrt verweist sie nur auf ein Fahrzeug. Wie heißt das?"],
        solution: [ul(["Tabelle: fahrzeug mit allen Fahrzeugen", "Datensatz: 3 · K-WS 12 · Ford Transit", "Attribut: die Spalte modell", "Primärschlüssel: fahrzeugnr in der Tabelle fahrzeug", "Fremdschlüssel: fahrzeugnr in der Tabelle fahrt"])] }),
      T("A4", 4, "standard", "Welche Anomalie?", 5, { vh: [2], x: L("Welcher Fehler droht? Wählen Sie.", "Bestimmen Sie, welche Anomalie im Fahrtenbuch jeweils droht."), items: [
        Object.assign(mc("a", "a", "Der Transporter bekommt das Kennzeichen BN-WS 12. Herr Schröder muss 40 Zeilen ändern.", ["Änderungsanomalie", "Einfügeanomalie", "Löschanomalie"], 0), { why: { 1: "Eingefügt wird hier nichts. Es wird etwas Vorhandenes geändert.", 2: "Gelöscht wird nichts." } }),
        Object.assign(mc("b", "b", "Ein neues E-Auto ist da. Es kann erst eingetragen werden, wenn jemand damit gefahren ist.", ["Änderungsanomalie", "Einfügeanomalie", "Löschanomalie"], 1), { why: { 0: "Es wird nichts geändert. Es soll etwas Neues hinein.", 2: "Es wird nichts gelöscht. Es soll etwas Neues hinein." } }),
        Object.assign(mc("c", "c", "Fahrt 505 wird gelöscht. Danach weiß niemand mehr, dass Paul Richter im Support arbeitet.", ["Änderungsanomalie", "Einfügeanomalie", "Löschanomalie"], 2), { why: { 0: "Es wird nichts geändert – es geht etwas verloren.", 1: "Es wird nichts eingefügt – es geht etwas verloren." } })],
        tips: ["Fragen Sie: Wird etwas geändert, eingefügt oder gelöscht?", "Der Name der Anomalie sagt, wobei der Fehler passiert: beim Ändern, beim Einfügen oder beim Löschen.", "a) passiert beim Ändern, c) beim Löschen. Und b)?"],
        solution: [ul(["a) Änderungsanomalie", "b) Einfügeanomalie", "c) Löschanomalie"])] }),
      T("A5", 5, "standard", "Ein guter Primärschlüssel", 5, { vh: [3], x: L("Welche Spalte ist der beste Primärschlüssel für die Tabelle fahrzeug?", "Entscheiden Sie, welches Attribut sich als Primärschlüssel der Tabelle fahrzeug eignet, und begründen Sie."), items: [
        Object.assign(mc("a", "a", "Primärschlüssel der Tabelle fahrzeug:", ["fahrzeugnr", "kennzeichen", "modell"], 0), { why: { 1: "Das Kennzeichen kann sich ändern – zum Beispiel, wenn der Fuhrpark nach Bonn umzieht. Ein Primärschlüssel darf sich nie ändern.", 2: "Mehrere Fahrzeuge können dasselbe Modell haben. Das Modell ist nicht eindeutig." } }),
        opn("b", "b", "Begründen Sie Ihre Wahl mit zwei Eigenschaften eines Primärschlüssels.")],
        tips: ["Ein Primärschlüssel muss zwei Dinge erfüllen. Denken Sie an „eindeutig“ und an „ändert sich nie“.", "Prüfen Sie jede Spalte: Können zwei Fahrzeuge denselben Wert haben? Kann sich der Wert ändern?", "modell ist nicht eindeutig. kennzeichen ist eindeutig, aber …?"],
        solution: [ul(["a) fahrzeugnr", "b) Sie ist eindeutig (keine zwei Fahrzeuge haben dieselbe Nummer) und ändert sich nie. Das Kennzeichen kann sich ändern, das Modell ist nicht eindeutig."])] }),
      T("A6", 6, "standard", "Die Liste zerlegen", 10, { vh: [3], produkt: true, x: L("Verteilen Sie die Spalten des Fahrtenbuchs auf drei Tabellen. Markieren Sie die Schlüssel.", "Zerlegen Sie das Fahrtenbuch in die Tabellen fahrt, fahrzeug und mitarbeiter. Markieren Sie Primärschlüssel (🔑) und Fremdschlüssel (↑)."), items: [
        { id: "a", type: "nf", attrs: ["fahrtnr", "datum", "km", "zweck", "fahrzeugnr", "kennzeichen", "modell", "persnr", "name", "abteilung"], names: ["fahrt", "fahrzeug", "mitarbeiter"],
          want: D.want([{ n: "fahrt", a: ["fahrtnr", "datum", "km", "zweck", "persnr", "fahrzeugnr"], pk: ["fahrtnr"], fk: ["persnr", "fahrzeugnr"] }, { n: "fahrzeug", a: ["fahrzeugnr", "kennzeichen", "modell"], pk: ["fahrzeugnr"] }, { n: "mitarbeiter", a: ["persnr", "name", "abteilung"], pk: ["persnr"] }]),
          why: WARUM }],
        tips: ["Jede Angabe soll nur noch einmal gespeichert werden. Die Fahrt merkt sich nur, wer gefahren ist und mit welchem Fahrzeug – als Nummer.",
          "fahrzeug bekommt fahrzeugnr, kennzeichen, modell. mitarbeiter bekommt persnr, name, abteilung. Was bleibt für fahrt – und welche zwei Nummern braucht sie zusätzlich?",
          "fahrt: fahrtnr, datum, km, zweck, persnr, fahrzeugnr. Primärschlüssel sind fahrtnr, fahrzeugnr und persnr in ihren eigenen Tabellen. Welche zwei Spalten in fahrt sind Fremdschlüssel?"],
        solution: [D.rel(["mitarbeiter", "fahrzeug", "fahrt"], "Die drei Tabellen")] }),
      T("A7", 7, "experte", "Die Auswertung prüfen", 6, { vh: [4], afb: "III", x: L("Rechnen Sie nach und begründen Sie.", "Prüfen Sie, ob Herrn Schröders Auswertung nach der Zerlegung stimmt."), items: [
        fld("a", "a", "Wie viele Kilometer ist das Fahrzeug 3 im Ausschnitt insgesamt gefahren?", { num: 267, ph: "km", fb: [["^\\s*(112|207|172)\\s*$", "Zählen Sie alle Fahrten mit der fahrzeugnr 3 – egal, wie das Modell geschrieben ist."]] }),
        opn("b", "b", "Begründen Sie, warum die Auswertung nach der Zerlegung stimmt – auch wenn jemand beim Eintragen einer Fahrt einen Tippfehler macht.")],
        tips: ["Welche Fahrten gehören zum Fahrzeug 3? Schauen Sie in die Tabelle fahrt, Spalte fahrzeugnr.", "Es sind die Fahrten 502, 504 und 505. Addieren Sie die km.", "112 + 95 + 60 = ? Für b): Was tippt man bei einer neuen Fahrt noch ein – das Modell oder nur die fahrzeugnr?"],
        solution: [ul(["a) 112 + 95 + 60 = 267 km", "b) Die Fahrt speichert nur noch die fahrzeugnr. Kennzeichen und Modell stehen einmal in der Tabelle fahrzeug. Die Auswertung zählt nach der fahrzeugnr – verschiedene Schreibweisen sind gar nicht mehr möglich. Ein Tippfehler bei der Nummer fällt auf, weil es die Nummer in fahrzeug nicht gibt."])] })],
    quiz: [
      mq("Was ist Redundanz?", ["Dieselbe Angabe ist mehrfach gespeichert.", "Eine Angabe fehlt.", "Eine Tabelle hat keinen Schlüssel.", "Die Daten sind sortiert."], 0, "Mehrfach gespeichert = redundant."),
      mq("Ein Fahrzeug steht mit zwei verschiedenen Modellnamen in der Liste. Wie heißt das?", ["Inkonsistenz", "Primärschlüssel", "Datensatz", "Projektion"], 0, "Die Daten widersprechen sich."),
      mq("Fahrt 505 wird gelöscht – und mit ihr die einzige Angabe zu Paul Richters Abteilung. Welche Anomalie?", ["Löschanomalie", "Änderungsanomalie", "Einfügeanomalie", "keine"], 0, "Beim Löschen gehen andere Daten verloren."),
      mq("Was ist die fahrzeugnr in der Tabelle fahrt?", ["ein Fremdschlüssel", "der Primärschlüssel von fahrt", "ein Datensatz", "eine Tabelle"], 0, "Sie verweist auf die Tabelle fahrzeug."),
      mq("Warum ist das Kennzeichen kein guter Primärschlüssel?", ["Es kann sich ändern.", "Es ist zu kurz.", "Es enthält Buchstaben.", "Es ist nicht eindeutig."], 0, "Ein Primärschlüssel ändert sich nie.")],
    reflexion: { q: "Warum kann die Auswertung nach der Zerlegung nicht mehr vier Fahrzeuge zeigen?", a: "Kennzeichen und Modell stehen nur noch einmal in der Tabelle fahrzeug. Die Fahrten speichern nur die fahrzeugnr – verschiedene Schreibweisen desselben Fahrzeugs gibt es nicht mehr." }
  };
  const lk = LK("Die Lernenden erkennen Redundanz und ihre Folgen (Inkonsistenz, Anomalien) am Fahrtenbuch und zerlegen die Liste in Tabellen mit Primär- und Fremdschlüsseln.",
    ablaufK(true, "Erste Lerneinheit der Reihe und des Halbjahrs 12.2: Haupt-Lernsituation gemeinsam lesen – Herrn Schröders Fahrtenbuch und die Auswertung mit vier statt drei Fahrzeugen.", "Redundanz, Inkonsistenz, drei Anomalien; Zerlegung in fahrzeug, mitarbeiter, fahrt; Grundbegriffe Tabelle, Datensatz, Attribut, Primär- und Fremdschlüssel.", "Basis: Aufgaben 1–3. Standard: 4–6 (Aufgabe 6 ist der erste Baustein des Produkts). Experte: 7.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde, Kernsatz, Blitzcheck, Exit-Ticket."),
    "Kennzeichen als Primärschlüssel gewählt (kann sich ändern). Fremdschlüssel in die falsche Tabelle gelegt (fahrtnr in fahrzeug). Anomalien verwechselt – auf das Verb achten: ändern, einfügen, löschen.",
    { vorbereitung: "Beamer. Kein Rechner nötig; die Aufgaben laufen in ByteBach." });
  return { id: "12.2-E01", sheet: sheet, lk: lk };
};
