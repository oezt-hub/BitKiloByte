/* Reihe 6, Lerneinheit E10: Sortieren und gezielt suchen – ORDER BY, LIKE, BETWEEN, DISTINCT, IS NULL */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, code, sec, mq, LK, ablaufK, zuordnen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const EXP = "SELECT titel, kategorie, kosten\nFROM kurs\nWHERE (kategorie = 'Software' OR kategorie = 'Kommunikation') AND kosten > 100\nORDER BY kosten DESC;";
  const sheet = {
    situation: "Frau Demir will den Schulungsplan sortiert – und sie sucht einen Kurs, dessen Namen sie nicht mehr genau weiß.",
    ziel: L("Am Ende der Lerneinheit können Sie Ergebnisse sortieren und nach Mustern und Bereichen suchen.",
      "Am Ende der Lerneinheit können Sie Abfrageergebnisse mit ORDER BY sortieren, mit LIKE nach Mustern und mit BETWEEN in Bereichen suchen, Doppelte mit DISTINCT ausblenden und leere Felder mit IS NULL finden."),
    ichkann: ["Ich kann Ergebnisse mit ORDER BY auf- und absteigend sortieren.", "Ich kann mit LIKE und den Platzhaltern % und _ nach Mustern suchen.", "Ich kann mit BETWEEN, DISTINCT und IS NULL gezielt auswählen."],
    begriffe: ["SQL", "Selektion", "Projektion"],
    einstieg: [
      mc("a", "a", "Frau Demir weiß nur noch: Im Kurstitel kommt „für“ vor. Was hilft?", ["eine Suche nach einem Muster", "eine Sortierung", "ein neuer Kurs"], 0),
      opn("b", "b", L("Der Schulungsplan soll nach dem Datum sortiert sein. Warum ist das für die Mitarbeitenden praktisch?", "Begründen Sie, warum ein nach Beginn sortierter Schulungsplan für die Mitarbeitenden hilfreicher ist als die Reihenfolge in der Tabelle."))],
    einstiegLsg: [ul(["a) eine Suche nach einem Muster (LIKE)", "b) Man sieht sofort, was als Nächstes kommt. Die Reihenfolge in der Tabelle ist zufällig – eine Datenbank garantiert ohne ORDER BY keine Reihenfolge."])],
    info: [
      sec("Sortieren: ORDER BY", [
        code("SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC;", "Die teuersten Kurse zuerst"),
        ul([L("ASC = aufsteigend (Standard), DESC = absteigend.", "ASC sortiert aufsteigend (Standard), DESC absteigend."), L("ORDER BY steht immer am Ende.", "ORDER BY steht immer am Ende der Abfrage, nach WHERE."), L("Mehrere Spalten: ORDER BY kategorie, kosten – erst nach Kategorie, dann nach Kosten.", "Mit mehreren Spalten (ORDER BY kategorie, kosten) wird zuerst nach der ersten, bei Gleichstand nach der zweiten sortiert.")])]),
      sec("Nach Mustern suchen: LIKE", [
        table(["**Platzhalter**", "**steht für**", "**Beispiel**", "**findet**"], [["%", L("beliebig viele Zeichen (auch keins)", "beliebig viele Zeichen, auch keines"), "titel LIKE '%für%'", "„Tabellenkalkulation für …“, „SQL für Einsteiger“"], ["_", L("genau ein Zeichen", "genau ein Zeichen"), "vorname LIKE '_e%'", "Lena, Kevin"]]),
        box("achtung", L("Mit = sucht man genau. Für Muster braucht man LIKE.", "Mit = wird exakt verglichen – die Platzhalter wirken nur mit LIKE."))]),
      sec("Bereiche: BETWEEN", [
        code("SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28';", "Alle Kurse im Februar"),
        p(L("BETWEEN a AND b schließt a und b mit ein.", "BETWEEN a AND b schließt beide Grenzen ein – es entspricht >= a AND <= b."))]),
      sec("Doppelte ausblenden und leere Felder finden", [
        code("SELECT DISTINCT kategorie\nFROM kurs;", "Jede Kategorie nur einmal"),
        code("SELECT titel\nFROM kurs\nWHERE raumnr IS NULL;", "Kurse, für die noch kein Raum feststeht"),
        box("merke", L("Ein leeres Feld heißt NULL. Man fragt es mit IS NULL ab, nicht mit = NULL.", "Ein fehlender Wert heißt **NULL**. Er wird mit IS NULL bzw. IS NOT NULL geprüft – ein Vergleich mit = NULL liefert nie ein Ergebnis."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "Was bedeutet das?", 4, { vh: [1], x: L("Ziehen Sie zu jedem Zeichen die Bedeutung.", "Ordnen Sie jedem Ausdruck seine Bedeutung zu."), items: [
        zuordnen("a", "a", "Ziehen Sie die Bedeutung neben den Ausdruck.", [
          ["%", "beliebig viele Zeichen", "% steht für beliebig viele Zeichen, auch für keins."],
          ["_", "genau ein Zeichen", "_ steht für genau ein Zeichen."],
          ["DESC", "absteigend sortieren", "DESC sortiert vom größten zum kleinsten Wert."],
          ["BETWEEN 1 AND 3", "1, 2 oder 3 – beide Grenzen gehören dazu", "BETWEEN schließt beide Grenzen ein."]],
          [{ x: "genau zwei Zeichen", why: "Für genau zwei Zeichen bräuchte man zwei Unterstriche: __." }])],
        tips: ["Zwei Ausdrücke sind Platzhalter für LIKE, einer sortiert, einer gibt einen Bereich an.", "% ist großzügig (beliebig viele), _ ist streng (genau ___).", "DESC = absteigend. Eine Karte bleibt übrig."],
        solution: [ul(["% → beliebig viele Zeichen", "_ → genau ein Zeichen", "DESC → absteigend", "BETWEEN 1 AND 3 → 1, 2, 3", "übrig: genau zwei Zeichen"])] }),
      T("A2", 2, "basis", "Die teuersten Kurse zuerst", 5, { vh: [3], x: L("Setzen Sie die Abfrage zusammen: Titel und Kosten, die teuersten zuerst.", "Setzen Sie die Abfrage zusammen, die Titel und Kosten aller Kurse absteigend nach Kosten zeigt. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Abfrage.", ["SELECT titel, kosten", "FROM kurs", "ORDER BY kosten DESC;"],
          [{ x: "ORDER kosten DESC;", why: "Es heißt immer ORDER BY." }], { label: "Ihre Abfrage", extra: { sql: true } })],
        tips: ["ORDER BY steht immer am Ende.", "Absteigend heißt ___.", "Der falsche Baustein: Nach ORDER fehlt das Wort BY."],
        solution: [code("SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC;")] }),
      T("A3", 3, "standard", "Der Schulungsplan", 5, { vh: [3], x: L("Zeigen Sie Titel und Beginn aller Kurse, sortiert nach dem Beginn.", "Erstellen Sie den Schulungsplan: Titel und Beginn aller Kurse, der früheste Kurs zuerst."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT titel, beginn\nFROM kurs\nORDER BY beginn;")],
        tips: ["Kein WHERE nötig – alle Kurse. Nur sortieren.", "SELECT titel, beginn FROM kurs ORDER BY ___;", "Aufsteigend ist Standard – ASC dürfen Sie schreiben, müssen aber nicht."],
        solution: [code("SELECT titel, beginn\nFROM kurs\nORDER BY beginn;")] }),
      T("A4", 4, "standard", "Mit Mustern suchen", 7, { vh: [3], x: L("Suchen Sie mit LIKE.", "Formulieren Sie die Suchen mit LIKE und passenden Platzhaltern."), items: [
        sql("a", "a", "Titel aller Kurse, in deren Titel „für“ vorkommt:", "SELECT titel\nFROM kurs\nWHERE titel LIKE '%für%';"),
        sql("b", "b", "Vor- und Nachname aller Teilnehmer, deren Vorname als zweiten Buchstaben ein e hat:", "SELECT vorname, nachname\nFROM teilnehmer\nWHERE vorname LIKE '_e%';")],
        tips: ["„kommt vor“ heißt: davor und danach dürfen beliebig viele Zeichen stehen.", "a) LIKE '%___%' b) LIKE '___e%' – für den ersten Buchstaben genau ein Platzhalter.", "a) LIKE '%für%'. b) Der erste Buchstabe ist beliebig: _ ; dann e; danach beliebig viele: %."],
        solution: [code("SELECT titel\nFROM kurs\nWHERE titel LIKE '%für%';\n\nSELECT vorname, nachname\nFROM teilnehmer\nWHERE vorname LIKE '_e%';"), p("a) 2 Kurse. b) Lena Vogt und Kevin Neumann.")] }),
      T("A5", 5, "standard", "Die Kurse im Februar", 5, { vh: [3], x: L("Zeigen Sie Titel und Beginn aller Kurse im Februar 2027, sortiert nach Beginn.", "Zeigen Sie Titel und Beginn aller Kurse, die im Februar 2027 beginnen – sortiert nach Beginn."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28'\nORDER BY beginn;")],
        tips: ["Ein Zeitraum mit Anfang und Ende – dafür gibt es BETWEEN.", "WHERE beginn BETWEEN '2027-02-01' AND '___' – und am Ende ORDER BY.", "Februar 2027 hat 28 Tage. ORDER BY beginn kommt nach dem WHERE."],
        solution: [code("SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28'\nORDER BY beginn;"), p("Ergebnis: 3 Kurse (304, 305, 306).")] }),
      T("A6", 6, "standard", "Kategorien und fehlende Räume", 6, { vh: [3, 4], x: L("Zwei kurze Abfragen und eine Frage.", "Beantworten Sie Frau Demirs Fragen mit DISTINCT und IS NULL."), items: [
        sql("a", "a", "Welche Kategorien gibt es? Jede nur einmal, alphabetisch sortiert:", "SELECT DISTINCT kategorie\nFROM kurs\nORDER BY kategorie;"),
        sql("b", "b", "Für welche Kurse steht noch kein Raum fest? Zeigen Sie den Titel:", "SELECT titel\nFROM kurs\nWHERE raumnr IS NULL;"),
        why(mc("c", "c", "Ein Kollege schreibt WHERE raumnr = NULL. Was passiert?", ["Die Abfrage liefert keine Zeile.", "Sie liefert den Brandschutzhelfer.", "Sie liefert alle Kurse."], 0),
          { 1: "Mit = NULL wird nie etwas gefunden. Leere Felder fragt man mit IS NULL ab.", 2: "Ein Vergleich mit NULL ist nie wahr – auch nicht für alle Zeilen." })],
        tips: ["a) Doppelte ausblenden mit DISTINCT. b) Leere Felder mit IS NULL.", "a) SELECT DISTINCT ___ FROM kurs ORDER BY ___; b) WHERE raumnr ___;", "b) WHERE raumnr IS NULL – nicht = NULL."],
        solution: [code("SELECT DISTINCT kategorie\nFROM kurs\nORDER BY kategorie;\n\nSELECT titel\nFROM kurs\nWHERE raumnr IS NULL;"), p("a) 5 Kategorien. b) Brandschutzhelfer. c) keine Zeile – ein Vergleich mit = NULL ist nie wahr.")] }),
      T("A7", 7, "experte", "Klammern bei AND und OR", 8, { vh: [3, 4], afb: "III", x: L("Zeigen Sie Titel, Kategorie und Kosten aller Software- und Kommunikationskurse über 100 Euro, die teuersten zuerst.", "Zeigen Sie Titel, Kategorie und Kosten aller Kurse der Kategorien Software oder Kommunikation, die mehr als 100 Euro kosten – absteigend nach Kosten."), items: [
        sql("a", "a", "Ihre Abfrage:", EXP),
        opn("b", "b", "Warum braucht diese Abfrage Klammern? Was würde ohne Klammern passieren?")],
        tips: ["Die Bedingung hat zwei Teile: die Kategorie (eine von zwei) und die Kosten.", [p("Das Gerüst:"), code("SELECT titel, kategorie, kosten\nFROM kurs\nWHERE (___ OR ___) AND kosten > 100\nORDER BY ___;")], "Fast fertig: WHERE (kategorie = 'Software' OR kategorie = 'Kommunikation') AND kosten > 100 – und absteigend sortieren."],
        solution: [code(EXP), p("Ergebnis: 4 Kurse (305, 301, 306, 303). b) AND bindet stärker als OR. Ohne Klammern hieße die Bedingung: Software ODER (Kommunikation UND über 100 Euro) – dann käme jeder Software-Kurs ins Ergebnis, egal wie teuer.")] })],
    quiz: [
      mq("Wie sortiert man absteigend?", ["ORDER BY … DESC", "ORDER BY … ASC", "SORT DOWN", "ORDER … BACK"], 0, "DESC."),
      mq("Was findet titel LIKE 'S%'?", ["Titel, die mit S beginnen", "Titel, die mit S enden", "Titel mit genau einem S", "nur den Titel S"], 0, "% = beliebig viele Zeichen."),
      mq("Gehören bei BETWEEN 1 AND 3 die Grenzen dazu?", ["ja, beide", "nein", "nur 1", "nur 3"], 0, "Beide eingeschlossen."),
      mq("Wie findet man leere Felder?", ["IS NULL", "= NULL", "= ''", "EMPTY"], 0, "IS NULL."),
      mq("Was macht DISTINCT?", ["blendet doppelte Zeilen aus", "sortiert", "löscht Zeilen", "zählt Zeilen"], 0, "Jede Zeile nur einmal.")],
    reflexion: { q: "Welcher der neuen Befehle wird Frau Demir im Alltag am meisten helfen? Begründen Sie.", a: "Individuell, z. B. ORDER BY für den Schulungsplan oder LIKE, wenn sie einen Kurstitel nicht genau kennt." }
  };
  const lk = LK("Die Lernenden sortieren Abfrageergebnisse, suchen mit LIKE nach Mustern, mit BETWEEN in Bereichen, blenden Doppelte aus und finden leere Felder mit IS NULL.",
    ablaufK(false, "Problem-Werkstatt: Frau Demir sucht einen Kurs, dessen Titel sie nicht mehr genau weiß.", "ORDER BY (ASC/DESC, mehrere Spalten), LIKE mit % und _, BETWEEN, DISTINCT, NULL und IS NULL.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7 (Klammern bei AND/OR).", "Präsentation (Aufgabe 4 am Beamer), Fehler der Stunde (= NULL statt IS NULL), Kernsatz, Blitzcheck."),
    "LIKE ohne Platzhalter oder = statt LIKE. ORDER BY vor WHERE. = NULL statt IS NULL. AND/OR ohne Klammern.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor). Keine Installation nötig." });
  return { id: "12.2-E10", sheet: sheet, lk: lk };
};
