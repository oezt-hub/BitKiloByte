/* Reihe 4, Lerneinheit E14 (Vertiefung, Reserve): Abläufe im Sequenzdiagramm */
module.exports = function (H, C) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, code, sec, mq, LK, ablaufK, zuordnen, gruppen, puzzle, dgaps } = H;
  const SEQ_SUM = { t: "seq", objs: ["main", "lager : Lager", "a1 : Artikel", "a2 : Artikel"], msgs: [{ a: 0, b: 1, m: "gesamtBestand()" }, { a: 1, b: 2, m: "getBestand()" }, { a: 2, b: 1, m: "8", ret: true }, { a: 1, b: 3, m: "getBestand()" }, { a: 3, b: 1, m: "3", ret: true }, { a: 1, b: 0, m: "11", ret: true }], cap: "lager.gesamtBestand() mit zwei Artikeln" };
  const SEQ_ENTF = { t: "seq", objs: ["main", "lager : Lager", "a : Artikel"], msgs: [{ a: 0, b: 1, m: "entfernen(2003)" }, { a: 1, b: 1, m: "suche(2003)" }, { a: 1, b: 2, m: "getArtikelnr()" }, { a: 2, b: 1, m: "2003", ret: true }, { a: 1, b: 1, m: "remove(a)" }, { a: 1, b: 0, m: "", ret: true }], cap: "lager.entfernen(2003) (vereinfacht: nur der gefundene Artikel)" };
  const sheet = {
    situation: "Eine neue Kollegin will verstehen, was bei auslagern(2001, 5) passiert.",
    ziel: { e: "Am Ende der Lerneinheit können Sie ein Sequenzdiagramm lesen und einen einfachen Ablauf selbst aufzeichnen.", s: "Am Ende der Lerneinheit können Sie Abläufe zwischen Objekten als UML-Sequenzdiagramm lesen, zeichnen und mit dem Code vergleichen." },
    ichkann: ["Ich kann Lebenslinie, Aufruf und Rückgabe in einem [[Sequenzdiagramm]] erkennen.", "Ich kann zu einem Methodenaufruf die Pfeile in der richtigen Reihenfolge angeben.", "Ich kann aus einem Sequenzdiagramm den Ablauf im Code finden."],
    begriffe: ["Sequenzdiagramm", "Objekt", "Methode", "Assoziation"],
    einstieg: [
      mc("a", "a", "Welche Methode ruft `auslagern(int artikelnr, int menge)` im Lager zuerst auf?", ["suche(artikelnr)", "gesamtBestand()", "anzeigen()"], 0),
      opn("b", "b", "Frau Yıldız ist neu im Team. Sie fragt: „Wer redet hier eigentlich mit wem?“ Wie könnte man ihr das ohne Code zeigen?")],
    einstiegLsg: [ul(["a) suche(artikelnr)", "b) Mit einer Zeichnung: Objekte nebeneinander, Pfeile für die Aufrufe in der zeitlichen Reihenfolge – ein Sequenzdiagramm."])],
    info: [
      sec("Das Klassendiagramm zeigt den Bauplan, das Sequenzdiagramm den Ablauf", [
        p(L("Das **Klassendiagramm** zeigt, welche Klassen es gibt. Das **Sequenzdiagramm** zeigt, wer wann wen aufruft.", "Das **Klassendiagramm** zeigt den Bauplan: Welche Klassen gibt es, und wie hängen sie zusammen? Das **Sequenzdiagramm** zeigt den Ablauf: Welches Objekt ruft wann welche Methode bei welchem anderen Objekt auf?")),
        C.SEQ,
        table(["**Element**", "**Bedeutung**"], [["Kasten oben, unterstrichen", "ein Objekt (Name : Klasse)"], ["gestrichelte senkrechte Linie", "Lebenslinie: Die Zeit läuft nach unten."], ["Pfeil mit gefüllter Spitze", "Methodenaufruf (mit Argumenten)"], ["gestrichelter Pfeil", "Rückgabe (mit Rückgabewert, falls vorhanden)"], ["Pfeil zurück auf dasselbe Objekt", "Das Objekt ruft eine eigene Methode auf."]])]),
      sec("Vom Code zum Diagramm", [
        code("public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n    …\n}", "in Lager"),
        ol([L("Objekte oben nebeneinander aufschreiben.", "Beteiligte Objekte oben nebeneinander notieren – zuerst der Aufrufer."), L("Jeden Aufruf als Pfeil eintragen, von oben nach unten.", "Jeden Methodenaufruf als Pfeil vom Aufrufer zum Empfänger eintragen – in der Reihenfolge der Ausführung."), L("Rückgaben gestrichelt zurück.", "Rückgaben als gestrichelte Pfeile zurück, mit dem Wert.")]),
        box("merke", L("Klassendiagramm = Bauplan. Sequenzdiagramm = Ablauf.", "Klassendiagramm = **wer** es gibt (Struktur). Sequenzdiagramm = **wer wann mit wem** redet (Ablauf)."))])],
    aufgaben: [
      T("A1", 1, "basis", "Das Diagramm lesen", 5, { vh: [1], x: L("Schauen Sie auf das Sequenzdiagramm zu auslagern(2001, 5).", "Lesen Sie das Sequenzdiagramm zu `lager.auslagern(2001, 5)`."), blocks: [C.SEQ], items: [
        fld("a", "a", "Wie viele Objekte sind beteiligt?", { num: 3 }),
        mc("b", "b", "Welcher Pfeil kommt zuerst?", ["auslagern(2001, 5) von main an lager", "getArtikelnr() von lager an a", "auslagern(5) von lager an a"], 0),
        mc("c", "c", "Was gibt getArtikelnr() zurück?", ["2001", "5", "nichts"], 0)],
        tips: ["Die Zeit läuft von oben nach unten. Die Objekte stehen oben in den Kästen.", "Oben stehen main, lager und a. Der oberste Pfeil kommt von main.", "getArtikelnr() liefert die Nummer des Artikels. Sie steht am gestrichelten Pfeil zurück."],
        solution: [p("a) drei (main, lager, a) b) auslagern(2001, 5) von main an lager c) 2001")] }),
      T("A2", 2, "basis", "Die Zeichen im Diagramm", 4, { vh: [1], x: L("Ziehen Sie jede Bedeutung zum passenden Zeichen.", "Ordnen Sie jedem Element des Sequenzdiagramms seine Bedeutung zu."), items: [
        zuordnen("a", null, null, [["Kasten oben, unterstrichen", "ein Objekt (Name : Klasse)"], ["gestrichelte senkrechte Linie", "Lebenslinie: Die Zeit läuft nach unten."], ["Pfeil mit gefüllter Spitze", "ein Methodenaufruf"], ["gestrichelter Pfeil zurück", "eine Rückgabe"]],
          [{ x: "eine Vererbung", why: "Vererbung zeigt das Klassendiagramm. Das Sequenzdiagramm zeigt Aufrufe und Rückgaben." }])],
        tips: ["Schauen Sie in die Tabelle in der Information.", "Oben stehen die Objekte. Nach unten laufen die Lebenslinien. Welche Pfeile gibt es?", "Durchgezogener Pfeil = Aufruf. Gestrichelter Pfeil zurück = Rückgabe."],
        solution: [ul(["Kasten oben: ein Objekt", "gestrichelte senkrechte Linie: Lebenslinie", "Pfeil mit gefüllter Spitze: Methodenaufruf", "gestrichelter Pfeil zurück: Rückgabe"])] }),
      T("A3", 3, "standard", "Die Pfeile zu gesamtBestand() ordnen", 8, { vh: [3], x: L("Im Lager sind zwei Artikel: a1 (8 Stück) und a2 (3 Stück). Bringen Sie die Pfeile in die richtige Reihenfolge. Zwei Pfeile passen nicht.", "Das Lager enthält zwei Artikel, a1 (8 Stück) und a2 (3 Stück). Ordnen Sie die Pfeile zu `lager.gesamtBestand()` von oben nach unten. Zwei Pfeile sind Ablenker."), items: [
        puzzle("a", null, null, ["main → lager: gesamtBestand()", "lager → a1: getBestand()", "a1 → lager: Rückgabe 8", "lager → a2: getBestand()", "a2 → lager: Rückgabe 3", "lager → main: Rückgabe 11"],
          [{ x: "main → a1: getBestand()", why: "main fragt nur das Lager. Die Artikel fragt das Lager selbst." }, { x: "a1 → a2: getBestand()", why: "Die Artikel reden nicht miteinander. Das Lager fragt jeden Artikel einzeln." }],
          { label: "Pfeile von oben nach unten", ordWhy: "Die Zeit läuft nach unten: erst der Aufruf, dann die Antwort, dann der nächste Artikel, zum Schluss die Summe an main." })],
        tips: ["Zuerst ruft main das Lager auf. Ganz am Ende gibt das Lager die Summe an main zurück.", "Dazwischen fragt das Lager nacheinander jeden Artikel nach seinem Bestand. Auf jeden Aufruf folgt die Antwort.", "Reihenfolge: main → lager: gesamtBestand(), lager → a1: getBestand(), a1 → lager: Rückgabe 8, … Wie geht es mit a2 weiter?"],
        solution: [SEQ_SUM] }),
      T("A4", 4, "standard", "Vom Diagramm zum Code", 6, { vh: [3], x: L("Ergänzen Sie den Code, der zum Diagramm passt. Zwei Bausteine passen nicht.", "Ergänzen Sie den Code der Methode `entfernen`, sodass er zum Diagramm passt. Zwei Bausteine sind Ablenker."), blocks: [SEQ_ENTF], items: [
        dgaps("a", null, null, "public void entfernen(int artikelnr)\n{\n    Artikel a = ⟦⟧(artikelnr);\n    if (a != null)\n    {\n        artikelListe.⟦⟧(a);\n    }\n}", ["suche", "remove"],
          [{ x: "add", why: "add hängt einen Artikel an. Im Diagramm wird er entfernt: remove(a)." }, { x: "getArtikelnr", why: "getArtikelnr() ruft das Lager in der Suche am Artikel auf. Hier steht der Aufruf, den das Lager an sich selbst schickt." }])],
        tips: ["Lesen Sie die Pfeile, die vom Lager zu sich selbst zurückführen.", "Der erste Pfeil zurück auf das Lager heißt suche(2003). Wie heißt der zweite?", "Erste Lücke: suche. Zweite Lücke: Die Methode der Liste, die einen Eintrag entfernt."],
        solution: [code("public void entfernen(int artikelnr)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        artikelListe.remove(a);\n    }\n}")] }),
      T("A5", 5, "experte", "Klassendiagramm oder Sequenzdiagramm?", 5, { vh: [5], x: L("Welches Diagramm beantwortet die Frage? Ziehen Sie jede Frage in die richtige Gruppe.", "Welches Diagramm beantwortet die Frage besser? Sortieren Sie die Fragen."), items: [
        gruppen("a", null, null, [["Klassendiagramm", ["Welche Attribute hat ein Artikel?", "Wie viele Lieferanten hat ein Artikel?", "Welche Methoden hat das Lager?"]], ["Sequenzdiagramm", ["In welcher Reihenfolge laufen die Aufrufe bei auslagern?", "Wen fragt das Lager bei gesamtBestand()?", "Was gibt suche an auslagern zurück?"]]],
          { "Welche Attribute hat ein Artikel?": "Attribute stehen im Klassendiagramm (Bauplan).", "Wie viele Lieferanten hat ein Artikel?": "Multiplizitäten stehen am Klassendiagramm.", "Welche Methoden hat das Lager?": "Methoden stehen im unteren Teil der Klasse im Klassendiagramm.", "In welcher Reihenfolge laufen die Aufrufe bei auslagern?": "Reihenfolge = Ablauf = Sequenzdiagramm.", "Wen fragt das Lager bei gesamtBestand()?": "Wer wen aufruft, zeigen die Pfeile im Sequenzdiagramm.", "Was gibt suche an auslagern zurück?": "Rückgaben sind gestrichelte Pfeile im Sequenzdiagramm." }),
        opn("b", "b", "Formulieren Sie eine Regel: Wann nehmen Sie welches Diagramm?", { core: false })],
        tips: ["Fragen Sie: Geht es um den Bauplan (was gibt es?) oder um den Ablauf (wer ruft wann wen auf?)", "Attribute, Methoden und Multiplizitäten gehören zum Bauplan. Reihenfolge und Rückgaben gehören zum Ablauf.", "Klassendiagramm: Attribute, Anzahl der Lieferanten, Methoden. Der Rest gehört zum Sequenzdiagramm."],
        solution: [p("Klassendiagramm: Attribute, Multiplizität, Methoden. Sequenzdiagramm: Reihenfolge der Aufrufe, wer wen fragt, Rückgaben."), p("b) Klassendiagramm für die Struktur („Was gibt es?“), Sequenzdiagramm für den zeitlichen Ablauf („Wer ruft wann wen auf?“).")] })],
    quiz: [
      mq("Was zeigt ein Sequenzdiagramm?", ["den zeitlichen Ablauf von Methodenaufrufen", "die Attribute einer Klasse", "die Datenbanktabellen", "das Struktogramm einer Methode"], 0, "Ablauf zwischen Objekten."),
      mq("Was bedeutet ein gestrichelter Pfeil?", ["Rückgabe", "Aufruf", "Vererbung", "Fehler"], 0, "Antwortnachricht."),
      mq("In welche Richtung läuft die Zeit?", ["von oben nach unten", "von links nach rechts", "von unten nach oben", "gar nicht"], 0, "Lebenslinie.")],
    reflexion: { q: "Für wen ist ein Sequenzdiagramm im Betrieb besonders nützlich?", a: "Für neue Teammitglieder und für die Fehlersuche: Man sieht, welches Objekt was tut, ohne den ganzen Code zu lesen." }
  };
  const lk = LK("Die Lernenden lesen, ordnen und überführen UML-Sequenzdiagramme zu Abläufen in der Lagerverwaltung (Vertiefung, Reserve).",
    ablaufK(false, "Frau Yıldız' Frage: Wer redet mit wem bei auslagern(2001, 5)?", "Elemente des Sequenzdiagramms, Code → Diagramm in drei Schritten, Abgrenzung zum Klassendiagramm.", "Aufgaben 1–5; Aufgabe 3 zusätzlich auf Papier zeichnen.", "Diagramme vergleichen, Blitzcheck, Exit-Ticket."),
    "Klassen statt Objekte oben eingetragen. Rückgaben vergessen. Reihenfolge der Aufrufe vertauscht (Zeit läuft nach unten). main fragt die Artikel direkt.", { vorbereitung: "Beamer; Papier für Skizzen." });
  return { id: "12.1-E14", sheet: sheet, lk: lk };
};
