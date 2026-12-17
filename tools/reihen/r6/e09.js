/* Reihe 6, Lerneinheit E09: Fragen an die Datenbank – SELECT mit Projektion und Selektion */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, code, sec, mq, LK, ablaufK, gruppen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const sheet = {
    situation: "Frau Demir hat Fragen an ihre Daten.",
    ziel: L("Am Ende der Lerneinheit können Sie mit SELECT Fragen an die Datenbank stellen. Sie wählen Spalten und Zeilen aus.",
      "Am Ende der Lerneinheit können Sie Fragen der Fachabteilung mit SELECT beantworten: Spalten auswählen (Projektion), Zeilen mit WHERE filtern (Selektion) und Bedingungen mit AND und OR verknüpfen."),
    ichkann: ["Ich kann mit SELECT … FROM bestimmte Spalten anzeigen ([[Projektion]]).", "Ich kann mit WHERE bestimmte Zeilen auswählen ([[Selektion]]).", "Ich kann Bedingungen mit AND und OR verknüpfen."],
    begriffe: ["SQL", "Projektion", "Selektion", "Datensatz"],
    einstieg: [
      mc("a", "a", "Frau Demir fragt: „Wer aus dem Vertrieb macht eine Schulung?“ Welche Tabelle brauchen Sie zuerst?", ["teilnehmer", "raum", "kurs"], 0),
      opn("b", "b", L("Wie würden Sie die Frage ohne Datenbank beantworten? Beschreiben Sie Ihr Vorgehen.", "Beschreiben Sie, wie Sie die Frage mit der ausgedruckten Tabelle beantworten würden. Welche Spalten und welche Zeilen brauchen Sie?"))],
    einstiegLsg: [ul(["a) teilnehmer – dort steht die Abteilung.", "b) In der Liste nur die Zeilen mit Abteilung „Vertrieb“ markieren und davon nur Vor- und Nachname abschreiben. Genau das macht SELECT: Zeilen filtern und Spalten auswählen."])],
    info: [
      sec("Die Grundform: SELECT … FROM", [
        code("SELECT titel, beginn\nFROM kurs;", "Titel und Beginn aller Kurse"),
        ul([L("Nach SELECT stehen die Spalten, die Sie sehen wollen.", "Nach SELECT folgen die gewünschten Spalten, durch Kommas getrennt."), L("Nach FROM steht die Tabelle.", "Nach FROM folgt die Tabelle."), L("SELECT * zeigt alle Spalten.", "Mit * werden alle Spalten angezeigt.")]),
        box("merke", L("Spalten auswählen heißt **Projektion**.", "Die Auswahl von Spalten heißt **Projektion**."))]),
      sec("Zeilen auswählen: WHERE", [
        code("SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';", "Teilnehmer aus dem Vertrieb"),
        table(["**Vergleich**", "**Bedeutung**", "**Beispiel**"], [["=", "gleich", "kategorie = 'Software'"], ["<>", "ungleich", "abteilung <> 'Support'"], ["< , >", "kleiner, größer", "kosten < 100"], ["<= , >=", "kleiner gleich, größer gleich", "tage >= 2"]]),
        box("merke", L("Zeilen auswählen heißt **Selektion**.", "Die Auswahl von Zeilen mit einer Bedingung heißt **Selektion**.")),
        box("achtung", L("Text und Datum in einfache Anführungszeichen: 'Vertrieb', '2027-01-12'. Zahlen ohne.", "Texte und Datumswerte stehen in einfachen Anführungszeichen, Zahlen nicht."))]),
      sec("Bedingungen verknüpfen: AND und OR", [
        code("SELECT titel, kosten\nFROM kurs\nWHERE kategorie = 'Software' AND kosten < 200;", "AND: beide Bedingungen gelten"),
        code("SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit';", "OR: mindestens eine Bedingung gilt"),
        box("tipp", L("AND macht das Ergebnis kleiner, OR macht es größer.", "AND schränkt das Ergebnis ein, OR erweitert es."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "Projektion oder Selektion?", 4, { vh: [1], x: L("Wählt die Frage Spalten oder Zeilen aus? Sortieren Sie.", "Ordnen Sie zu: Geht es um eine Auswahl von Spalten (Projektion) oder von Zeilen (Selektion)?"), items: [
        gruppen("a", "a", "Ziehen Sie jede Karte in die passende Gruppe.", [
          ["Projektion (Spalten)", ["nur Titel und Beginn der Kurse zeigen", "von allen Teilnehmern nur Vor- und Nachname", "nur die Kosten der Kurse"]],
          ["Selektion (Zeilen)", ["nur Kurse der Kategorie Software", "nur Teilnehmer aus dem Vertrieb", "nur Kurse, die mehr als 100 Euro kosten"]]],
          { "nur Titel und Beginn der Kurse zeigen": "Hier werden Spalten ausgewählt.", "von allen Teilnehmern nur Vor- und Nachname": "Alle Zeilen, aber nur zwei Spalten.", "nur die Kosten der Kurse": "Eine Spalte – alle Zeilen.",
            "nur Kurse der Kategorie Software": "Hier werden Zeilen ausgewählt.", "nur Teilnehmer aus dem Vertrieb": "Nur bestimmte Zeilen.", "nur Kurse, die mehr als 100 Euro kosten": "Eine Bedingung filtert Zeilen." }, { code: false })],
        tips: ["Spalten = welche Angaben? Zeilen = welche Datensätze?", "Steht eine Bedingung wie „nur …, die …“ oder „aus …“ drin, ist es eine ___.", "Drei Karten nennen nur Spalten, drei Karten eine Bedingung."],
        solution: [ul(["Projektion: Titel und Beginn; Vor- und Nachname; Kosten", "Selektion: Kategorie Software; aus dem Vertrieb; mehr als 100 Euro"])] }),
      T("A2", 2, "basis", "Die Software-Kurse", 5, { vh: [3], x: L("Setzen Sie die Abfrage zusammen: Titel und Beginn aller Software-Kurse.", "Setzen Sie die Abfrage für Titel und Beginn aller Kurse der Kategorie Software zusammen. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Abfrage.", ["SELECT titel, beginn", "FROM kurs", "WHERE kategorie = 'Software';"],
          [{ x: "WHERE kategorie = Software;", why: "Software ist Text und braucht einfache Anführungszeichen." }], { label: "Ihre Abfrage", extra: { sql: true } })],
        tips: ["Die Reihenfolge ist immer SELECT – FROM – WHERE.", "Nach WHERE steht die Bedingung. Text steht in ___ Anführungszeichen.", "Der falsche Baustein hat kein Anführungszeichen um Software."],
        solution: [code("SELECT titel, beginn\nFROM kurs\nWHERE kategorie = 'Software';")] }),
      T("A3", 3, "standard", "Wer kommt aus dem Vertrieb?", 5, { vh: [3], x: L("Zeigen Sie Vor- und Nachname aller Teilnehmer aus dem Vertrieb.", "Frau Demir fragt: „Wer aus dem Vertrieb ist als Teilnehmer erfasst?“ Zeigen Sie Vor- und Nachnamen."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';")],
        tips: ["Welche Spalten (SELECT), welche Tabelle (FROM), welche Bedingung (WHERE)?", [p("Das Gerüst:"), code("SELECT ___, ___\nFROM ___\nWHERE abteilung = '___';")], "Fast fertig: SELECT vorname, nachname FROM teilnehmer WHERE abteilung = …"],
        solution: [code("SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';"), p("Ergebnis: Sabine Krüger und Lena Vogt.")] }),
      T("A4", 4, "standard", "Lange Kurse", 5, { vh: [3], x: L("Zeigen Sie Titel und Dauer aller Kurse, die mindestens zwei Tage dauern.", "Zeigen Sie Titel und Anzahl der Tage aller Kurse, die mindestens zwei Tage dauern."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT titel, tage\nFROM kurs\nWHERE tage >= 2;")],
        tips: ["„Mindestens zwei“ heißt: zwei oder mehr.", "Der Vergleich „größer oder gleich“ heißt ___.", "WHERE tage >= 2 – davor SELECT titel, tage FROM kurs."],
        solution: [code("SELECT titel, tage\nFROM kurs\nWHERE tage >= 2;"), p("Ergebnis: 4 Kurse (301, 304, 305, 307).")] }),
      T("A5", 5, "standard", "Bedingungen verknüpfen", 7, { vh: [3], x: L("Zwei Fragen von Frau Demir. Verknüpfen Sie die Bedingungen mit AND oder OR.", "Beantworten Sie Frau Demirs Fragen. Verknüpfen Sie die Bedingungen passend mit AND oder OR."), items: [
        sql("a", "a", "Titel und Kosten der Kommunikationskurse, die weniger als 140 Euro kosten:", "SELECT titel, kosten\nFROM kurs\nWHERE kategorie = 'Kommunikation' AND kosten < 140;"),
        sql("b", "b", "Titel aller Kurse der Kategorien Recht oder Sicherheit:", "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit';")],
        tips: ["a) Beide Bedingungen müssen gelten. b) Eine von beiden reicht.", "a) … WHERE kategorie = 'Kommunikation' ___ kosten < 140; b) … WHERE kategorie = 'Recht' ___ kategorie = 'Sicherheit';", "a) mit AND, b) mit OR. Bei b) muss „kategorie =“ zweimal dastehen."],
        solution: [code("SELECT titel, kosten\nFROM kurs\nWHERE kategorie = 'Kommunikation' AND kosten < 140;\n\nSELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit';"), p("a) 1 Zeile (Kundengespräche führen). b) 3 Zeilen (302, 304, 308).")] }),
      T("A6", 6, "standard", "Ergebnis vorhersagen", 4, { vh: [4], x: L("Wie viele Zeilen liefert jede Abfrage? Schauen Sie ins Datenblatt.", "Sagen Sie mithilfe des Datenblatts voraus, wie viele Zeilen jede Abfrage liefert."), items: [
        fld("a", "a", "SELECT * FROM buchung WHERE kursnr = 302;", { num: 4, ph: "Anzahl" }),
        fld("b", "b", "SELECT titel FROM kurs WHERE kosten > 150;", { num: 3, ph: "Anzahl", fb: [["^4$", "Größer als 150 – der Kurs mit genau 150 Euro gehört nicht dazu."]] }),
        why(mc("c", "c", "Welche Abfrage zeigt nur die Nachnamen aller Teilnehmer?", ["SELECT nachname FROM teilnehmer;", "SELECT * FROM teilnehmer WHERE nachname;", "SELECT teilnehmer FROM nachname;"], 0),
          { 1: "* zeigt alle Spalten, und WHERE braucht eine Bedingung.", 2: "Spalte und Tabelle sind vertauscht." })],
        tips: ["Zählen Sie im Datenblatt die passenden Zeilen.", "b) Kosten über 150: 180, 240 und ___. Genau 150 zählt nicht.", "a) Kurs 302 hat vier Buchungen. c) Erst die Spalte, dann die Tabelle."],
        solution: [ul(["a) 4", "b) 3 (180, 240, 200)", "c) SELECT nachname FROM teilnehmer;"])] }),
      T("A7", 7, "experte", "Die frühen Buchungen", 6, { vh: [3, 4], afb: "III", x: L("Frau Demir will wissen, welche Buchungen vor dem 1. Dezember 2026 eingegangen sind.", "Frau Demir möchte die Frühbucher belohnen. Zeigen Sie Kurs- und Teilnehmernummer aller Buchungen vor dem 1. Dezember 2026."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT kursnr, teilnehmernr\nFROM buchung\nWHERE gebucht_am < '2026-12-01';"),
        opn("b", "b", "Warum funktioniert der Vergleich mit < bei Datumswerten im Format 'JJJJ-MM-TT'?")],
        tips: ["„Vor dem 1. Dezember“ heißt: kleiner als '2026-12-01'.", "WHERE gebucht_am < '___'; – das Datum im Format Jahr-Monat-Tag.", "SELECT kursnr, teilnehmernr FROM buchung WHERE gebucht_am < '2026-12-01';"],
        solution: [code("SELECT kursnr, teilnehmernr\nFROM buchung\nWHERE gebucht_am < '2026-12-01';"), p("Ergebnis: 4 Buchungen. b) Weil Jahr, Monat und Tag von groß nach klein geordnet sind, entspricht die Reihenfolge der Zeichen genau der zeitlichen Reihenfolge.")] })],
    quiz: [
      mq("Was macht SELECT titel FROM kurs;?", ["zeigt die Titel aller Kurse", "löscht die Titel", "zeigt alle Spalten", "zeigt einen Kurs"], 0, "Projektion."),
      mq("Wie heißt die Auswahl von Zeilen?", ["Selektion", "Projektion", "Sortierung", "Normalisierung"], 0, "WHERE."),
      mq("Welche Bedingung findet Kurse mit mindestens 2 Tagen?", ["tage >= 2", "tage > 2", "tage = 2", "tage <= 2"], 0, "größer oder gleich."),
      mq("AND oder OR: Kurse aus Recht oder Sicherheit?", ["OR", "AND", "NOT", "BETWEEN"], 0, "Eine Bedingung reicht."),
      mq("Was ist falsch an WHERE abteilung = Vertrieb?", ["Die Anführungszeichen fehlen.", "Es muss == heißen.", "WHERE steht am Anfang.", "Nichts."], 0, "'Vertrieb'.")],
    reflexion: { q: "Erklären Sie mit eigenen Worten den Unterschied zwischen Projektion und Selektion.", a: "Projektion wählt Spalten aus (SELECT …), Selektion wählt Zeilen aus (WHERE …). Meist braucht man beides." }
  };
  const lk = LK("Die Lernenden beantworten Fragen der Personalentwicklung mit SELECT, unterscheiden Projektion und Selektion und verknüpfen Bedingungen mit AND und OR.",
    ablaufK(false, "Problem-Werkstatt: „Wer aus dem Vertrieb macht eine Schulung?“ – wie findet man das in der Tabelle?", "SELECT … FROM, Projektion, WHERE mit Vergleichsoperatoren, Selektion, AND und OR, Anführungszeichen bei Text und Datum.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7.", "Präsentation (Aufgabe 5 am Beamer), Fehler der Stunde (OR ohne zweites „kategorie =“), Kernsatz, Blitzcheck."),
    "Fehlende Anführungszeichen bei Text. > statt >= bei „mindestens“. OR-Bedingung verkürzt zu kategorie = 'Recht' OR 'Sicherheit'. Spalte und Tabelle vertauscht.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor). Keine Installation nötig." });
  return { id: "12.2-E09", sheet: sheet, lk: lk };
};
