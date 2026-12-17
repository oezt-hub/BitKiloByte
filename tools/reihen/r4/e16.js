/* Reihe 4, Lerneinheit E16: Suchen, Aktualisieren und Filtern – Warenausgang buchen, Nachbestellliste */
module.exports = function (H, C) {
  const { L, T, mc, fld, opn, chk, ck, p, ul, box, code, sec, mq, LK, ablaufK, puzzle, schachteln, codeFb } = H;
  const SUCHE = C.LAGER_SUCHE.split("\n\n    public void auslagern")[0].trim().replace(/\n    /g, "\n");
  const AUSL = "public void auslagern" + C.LAGER_SUCHE.split("public void auslagern")[1].split("\n\n    public void knappe")[0].replace(/\n    /g, "\n");
  const KNAPPE = "public void knappeVonLieferant" + C.LAGER_SUCHE.split("public void knappeVonLieferant")[1].trim().replace(/\n    /g, "\n");
  const ENTF = "public void entfernen(int artikelnr)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        artikelListe.remove(a);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}";
  const HINZU = "public void hinzufuegen(Artikel a)\n{\n    if (suche(a.getArtikelnr()) == null)\n    {\n        artikelListe.add(a);\n    }\n    else\n    {\n        System.out.println(\"Artikelnummer \" + a.getArtikelnr() + \" gibt es schon.\");\n    }\n}";
  const sheet = {
    situation: "Ein Lieferschein kommt: 5 Barcode-Scanner gehen raus.",
    ziel: { e: "Am Ende der Lerneinheit findet Ihr Lager einen Artikel über seine Nummer und bucht den Warenausgang.", s: "Am Ende der Lerneinheit können Sie in einer Liste nach einem Artikel suchen, ihn aktualisieren, mit null umgehen und eine gefilterte Nachbestellliste ausgeben." },
    ichkann: ["Ich kann einen Artikel in einer Liste über seine Nummer suchen.", "Ich kann mit `null` prüfen, ob etwas gefunden wurde.", "Ich kann alle knappen Artikel eines Lieferanten ausgeben."],
    begriffe: ["ArrayList", "for-each", "Assoziation"],
    einstieg: [
      mc("a", "a", "Was liefert `a.getLieferant().getFirma()`?", ["den Firmennamen des Lieferanten von Artikel a", "die Artikelnummer", "das Lieferant-Objekt", "nichts, weil getFirma() void ist"], 0),
      opn("b", "b", L("Herr Lindner sucht im Regal den Karton mit der Nummer 2002. Wie geht er vor? Was macht er, wenn es die Nummer gar nicht gibt?", "Herr Lindner sucht im Regal den Karton mit der Artikelnummer 2002. Beschreiben Sie sein Vorgehen – auch für den Fall, dass es die Nummer gar nicht gibt."))],
    einstiegLsg: [ul(["a) den Firmennamen des Lieferanten von Artikel a", "b) Er schaut einen Karton nach dem anderen an, bis die Nummer passt. Ist er am Ende angekommen, ohne sie zu finden, gibt es den Artikel nicht."])],
    info: [
      sec("Einen Artikel über seine Nummer finden", [
        code(SUCHE, "in Lager"),
        ul([L("Die Schleife schaut jeden Artikel an. Passt die Nummer, gibt `return a;` ihn sofort zurück. Die Methode ist dann fertig.", "Die Schleife prüft jeden Artikel. Passt die Nummer, gibt `return a;` den Artikel sofort zurück – die Methode endet damit."),
          L("Hat kein Artikel gepasst, kommt `return null;` nach der Schleife. `null` heißt: **kein Objekt**.", "Erst wenn **alle** Artikel geprüft sind und keiner passt, folgt nach der Schleife `return null;`. `null` bedeutet: Hier ist **kein Objekt**.")]),
        box("merke", L("Suchen: jeden Artikel prüfen. Nichts gefunden: null.", "**Lineare Suche:** jedes Element der Reihe nach prüfen. Bei einem Treffer wird es zurückgegeben, sonst nach der Schleife `null`."))]),
      sec("Finden und ändern: den Warenausgang buchen", [
        code(AUSL, "in Lager"),
        p(L("Erst wird gesucht. Nur wenn etwas gefunden wurde (`a != null`), wird ausgelagert. Sonst kommt eine Meldung.", "Erst wird der Artikel gesucht. Nur wenn die Suche etwas gefunden hat (`a != null`), wird der Bestand verringert – sonst meldet das Lager die unbekannte Nummer.")),
        box("achtung", L("Ohne die Prüfung stürzt das Programm bei einer falschen Nummer ab (**NullPointerException**).", "Ohne die Prüfung auf null würde bei einer unbekannten Nummer `null.auslagern(menge)` aufgerufen – das Programm bricht mit einer **NullPointerException** ab."))]),
      sec("Filtern: die Nachbestellliste", [
        code(KNAPPE, "in Lager"),
        ul([L("`&&` heißt „und“: Der Artikel muss knapp sein **und** vom richtigen Lieferanten kommen.", "`&&` verknüpft zwei Bedingungen: Der Artikel muss knapp sein **und** vom gesuchten Lieferanten kommen."),
          L("Texte vergleicht man mit `equals`, nicht mit `==`.", "Texte (Strings) vergleicht man mit `equals`, nicht mit `==`. `==` prüft nur, ob es dasselbe Objekt ist.")])]),
      sec("Testen", [code(C.TEST, "LagerTest.java", C.TEST_OUT), C.UMLF])],
    aufgaben: [
      T("A1", 1, "basis", "Wie läuft die Suche?", 4, { vh: [1], x: L("Im Lager stehen die Artikel 2001, 2002 und 2003 – in dieser Reihenfolge.", "Das Lager enthält die Artikel 2001, 2002 und 2003 in dieser Reihenfolge. Verfolgen Sie die Suche."), items: [
        fld("a", "a", "Wie viele Artikel prüft `suche(2002)`?", { num: 2 }),
        fld("b", "b", "Wie viele Artikel prüft `suche(2099)`?", { num: 3 }),
        Object.assign(mc("c", "c", "Was liefert `suche(2099)`?", ["null", "0", "den letzten Artikel, 2003", "eine Fehlermeldung"], 0), { why: [null, "Die Methode liefert einen Artikel oder null – keine Zahl.", "Der letzte Artikel hat nicht die Nummer 2099. Wird nichts gefunden, kommt null.", "suche gibt selbst nichts aus. Sie liefert null zurück."] })],
        tips: ["Die Schleife beginnt beim ersten Artikel. Bei einem Treffer endet die Methode sofort.", "suche(2002): 2001 passt nicht, 2002 passt – Schluss. suche(2099): Passt einer der drei?", "Bei 2099 werden alle drei Artikel geprüft. Danach steht `return null;`."],
        solution: [p("a) 2 (2001, dann 2002 – Treffer) b) 3 (alle) c) null")] }),
      T("A2", 2, "basis", "Die Suche zusammensetzen", 5, { vh: [3], x: L("Bauen Sie die Methode `suche`. Drei Bausteine passen nicht.", "Setzen Sie die Methode `suche` aus den Bausteinen zusammen. Drei Bausteine sind Ablenker."), items: [
        puzzle("a", null, null, ["    for (Artikel a : artikelListe)", "    {", "        if (a.getArtikelnr() == artikelnr)", "        {", "            return a;", "        }", "    }", "    return null;"],
          [{ x: "        if (a.getArtikelnr() = artikelnr)", why: "`=` speichert einen Wert. Zum Vergleichen braucht man `==`." },
           { x: "    for (Artikel a ; artikelListe)", why: "In der for-each-Schleife steht ein Doppelpunkt: `for (Artikel a : artikelListe)`." },
           { x: "            return artikelnr;", why: "Die Methode liefert den Artikel, nicht seine Nummer. Der Rückgabetyp ist `Artikel`." }],
          { label: "Methode in der Klasse Lager", head: "public Artikel suche(int artikelnr)\n{", foot: "}", ordWhy: "`return null;` steht nach der Schleife – erst wenn alle Artikel geprüft sind." })],
        tips: ["Außen die for-each-Schleife, darin die Prüfung. `return null;` kommt ganz am Ende.", [p("Das Gerüst:"), code("for (Artikel a : artikelListe)\n{\n    if (___)\n    {\n        return ___;\n    }\n}\nreturn ___;")], [p("Fast fertig. Welche Bedingung prüft die Nummer?"), code("if (a.getArtikelnr() ___ artikelnr)")]],
        solution: [code(SUCHE)] }),
      T("A3", 3, "basis", "Suchen und auslagern in BlueJ", 10, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie `suche` und `auslagern` in Ihr Lager. Testen Sie: auslagern(2001, 5), dann gesamtBestand(). Probieren Sie auch die Nummer 2099.", "Ergänzen Sie in der Klasse Lager die Methoden `suche` und `auslagern` aus der Information. Testen Sie in BlueJ: `auslagern(2001, 5)`, danach `gesamtBestand()` – und eine unbekannte Nummer wie 2099."), items: [
        codeFb("Ihre Methoden:", "", [ck("public\\s+Artikel\\s+suche\\s*\\(\\s*int\\s+\\w+\\s*\\)", "suche liefert einen Artikel", "public Artikel suche(int artikelnr)"), ck("return\\s+null\\s*;", "return null, wenn nichts gefunden", "return null; nach der Schleife"), ck("public\\s+void\\s+auslagern\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)", "auslagern mit Nummer und Menge", "public void auslagern(int artikelnr, int menge)"), ck("!=\\s*null", "Prüfung auf null", "if (a != null)")],
          [["getArtikelnr\\s*\\(\\s*\\)\\s*=\\s*[^=]", "Zum Vergleichen braucht man `==`."], ["suche\\s*\\([^)]*\\)\\s*\\.\\s*auslagern", "Prüfen Sie erst, ob suche etwas gefunden hat. Sonst stürzt das Programm bei einer falschen Nummer ab."]]),
        chk("d", "In BlueJ getestet:", ["auslagern(2001, 5): Bestand von 2001 ist danach 3", "gesamtBestand() liefert danach 46", "auslagern(2099, 1) meldet: Artikel 2099 nicht gefunden."])],
        tips: ["Beide Methoden stehen in der Information. suche kommt vor auslagern, weil auslagern suche benutzt.",
          [p("Das Gerüst von auslagern:"), code("public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = ___;\n    if (___)\n    {\n        a.auslagern(menge);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}")],
          [p("Fast fertig. Erst suchen, dann prüfen:"), code("Artikel a = suche(artikelnr);\nif (a ___ null)")]],
        tip3s: [p("suche durchläuft die Liste und liefert den Artikel oder null. auslagern sucht zuerst und lagert nur aus, wenn etwas gefunden wurde.")],
        solution: [code(SUCHE + "\n\n" + AUSL, "in Lager")] }),
      T("A4", 4, "standard", "Was passiert wann?", 5, { vh: [3], x: L("Ziehen Sie die Anweisungen an die richtige Stelle in `auslagern`. Zwei Bausteine passen nicht.", "Ordnen Sie die Anweisungen der richtigen Stelle in `auslagern` zu. Zwei Bausteine gehören nirgends hin."), items: [
        schachteln("a", null, null, { cls: "methode", head: "public void auslagern(int artikelnr, int menge)\n{", foot: "}", kids: [{ zone: "vor" }, { cls: "wenn", head: "if (a != null)\n{", foot: "}", kids: [{ zone: "dann" }] }, { cls: "wenn sonst", head: "else\n{", foot: "}", kids: [{ zone: "sonst" }] }] },
          [{ id: "vor", label: "zuerst", want: ["Artikel a = suche(artikelnr);"], ph: "hierher ziehen" }, { id: "dann", label: "wenn der Artikel gefunden wurde", want: ["a.auslagern(menge);"], ph: "hierher ziehen" }, { id: "sonst", label: "sonst", want: ["System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");"], ph: "hierher ziehen" }],
          [{ id: "c1", x: "Artikel a = suche(artikelnr);", fb: { dann: "Erst muss gesucht werden. Sonst gibt es a im if noch gar nicht.", sonst: "Erst muss gesucht werden, bevor man prüfen kann." } },
           { id: "c2", x: "a.auslagern(menge);", fb: { sonst: "Im else-Zweig ist a null. Dann kann man nicht auslagern.", vor: "Vorher muss geprüft werden, ob a gefunden wurde." } },
           { id: "c3", x: "System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");", fb: { dann: "Wenn der Artikel gefunden wurde, ist die Meldung falsch." } },
           { id: "d1", x: "a.auslagern(artikelnr);", why: "Ausgelagert wird die Menge, nicht die Artikelnummer." },
           { id: "d2", x: "suche(artikelnr).auslagern(menge);", why: "Gibt es den Artikel nicht, liefert suche null – dann bricht das Programm mit einer NullPointerException ab." }])],
        tips: ["Zuerst muss das Lager den Artikel finden. Dann entscheidet das if, ob ausgelagert werden kann.", "Die erste Anweisung speichert das Ergebnis der Suche in a. Was passiert, wenn a nicht null ist?", "Oben: `Artikel a = suche(artikelnr);` Im if-Zweig: `a.auslagern(menge);` Was bleibt für den else-Zweig?"],
        solution: [code(AUSL)] }),
      T("A5", 5, "standard", "Fehlersuche", 7, { vh: [4], x: L("Klicken Sie die Zeilen mit Fehlern an.", "Finden Sie die vier Fehler."), items: [
        { id: "a", type: "bugs", lines: ["public Artikel suche(int artikelnr)", "{", "    for (Artikel a : artikelListe)", "    {", "        if (a.getArtikelnr() = artikelnr)", "        {", "            return a;", "        }", "        return null;", "    }", "}", "// in auslagern:", "suche(artikelnr).auslagern(menge);", "// in knappeVonLieferant:", "if (a.istKnapp() && a.getLieferant().getFirma() == firma)"],
          errors: { "5": "Zum Vergleichen braucht man ==.", "9": "return null; steht in der Schleife. Dann wird nur der erste Artikel geprüft. Es gehört nach die Schleife.", "13": "Ohne Prüfung auf null stürzt das Programm bei einer unbekannten Nummer ab. Erst suchen, dann if (a != null).", "15": "Texte vergleicht man mit equals: a.getLieferant().getFirma().equals(firma)" } },
        opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
        tips: ["Prüfen Sie: Vergleich, Stelle von `return null;`, Umgang mit null und den Vergleich von Texten.", "Ein Fehler steckt in der if-Bedingung der Suche. Wie viele Artikel prüft die Schleife, wenn `return null;` in der Schleife steht?", "Fehler in den Zeilen 5 und 9. In Zeile 13 fehlt die Prüfung auf null, in Zeile 15 werden Texte mit == verglichen."],
        solution: [ul(["Zeile 5: `==`", "Zeile 9: `return null;` nach die Schleife", "Zeile 13: `Artikel a = suche(artikelnr); if (a != null) { a.auslagern(menge); }`", "Zeile 15: `a.getLieferant().getFirma().equals(firma)`"])] }),
      T("A6", 6, "standard", "Die Nachbestellliste", 10, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie `knappeVonLieferant(String firma)`. Sie zeigt alle knappen Artikel eines Lieferanten. Testen Sie mit „Printwerk AG“.", "Herr Lindner bestellt bei jedem Lieferanten einmal pro Woche nach. Schreiben Sie die Methode `knappeVonLieferant(String firma)`, die alle knappen Artikel dieses Lieferanten anzeigt. Testen Sie mit „Printwerk AG“ und „Scantec GmbH“."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+void\\s+knappeVonLieferant\\s*\\(\\s*String\\s+\\w+\\s*\\)", "Methodenkopf richtig", "public void knappeVonLieferant(String firma)"), ck("for\\s*\\(\\s*Artikel\\s+\\w+\\s*:\\s*\\w+\\s*\\)", "for-each über die Artikel", "for (Artikel a : artikelListe)"), ck("\\.istKnapp\\s*\\(\\s*\\)", "nur knappe Artikel", "a.istKnapp()"), ck("getLieferant\\s*\\(\\s*\\)\\s*\\.\\s*getFirma\\s*\\(\\s*\\)\\s*\\.\\s*equals\\s*\\(", "Firma mit equals verglichen", "a.getLieferant().getFirma().equals(firma)")],
          [["getFirma\\s*\\(\\s*\\)\\s*==", "Texte vergleicht man mit equals: a.getLieferant().getFirma().equals(firma)"], ["a\\.getFirma\\s*\\(", "Der Artikel kennt die Firma nicht selbst. Fragen Sie seinen Lieferanten: a.getLieferant().getFirma()"], ["\\|\\|", "Mit || reicht eine Bedingung. Der Artikel muss aber knapp sein und vom Lieferanten kommen: &&."]])],
        tips: ["Das ist ein Filter: jeden Artikel prüfen und nur die passenden anzeigen. Zwei Bedingungen müssen gleichzeitig stimmen.",
          [p("Das Gerüst:"), code("public void knappeVonLieferant(String firma)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (___ && ___)\n        {\n            a.anzeigen();\n        }\n    }\n}")],
          [p("Fast fertig. Die zweite Bedingung fragt den Lieferanten:"), code("if (a.istKnapp() && a.getLieferant().getFirma().___(firma))")]],
        tip3s: [p("Prüfen Sie in der for-each-Schleife, ob der Artikel knapp ist und ob die Firma seines Lieferanten zum Parameter passt. Nur dann anzeigen.")],
        solution: [code(KNAPPE), p("Test mit LagerTest (nach auslagern(2001, 5)): „Printwerk AG“ zeigt 2002 Etikettendrucker, „Scantec GmbH“ zeigt 2001 Barcode-Scanner mit 3 Stück.")] }),
      T("A7", 7, "experte", "Einen Artikel auslisten", 8, { vh: [3], pc: true, x: L("Ein Artikel wird nicht mehr verkauft. Schreiben Sie `entfernen(int artikelnr)`. Sie nimmt den Artikel aus der Liste.", "Ein Artikel wird aus dem Sortiment genommen. Schreiben Sie die Methode `entfernen(int artikelnr)`, die den Artikel aus der Liste entfernt und eine unbekannte Nummer meldet."), items: [
        codeFb("Ihre Methode:", "", [ck("public\\s+void\\s+entfernen\\s*\\(\\s*int\\s+\\w+\\s*\\)", "Methodenkopf richtig", "public void entfernen(int artikelnr)"), ck("suche\\s*\\(\\s*\\w+\\s*\\)", "nutzt suche", "Artikel a = suche(artikelnr);"), ck("\\w+\\.remove\\s*\\(\\s*\\w+\\s*\\)", "aus der Liste entfernt", "artikelListe.remove(a);"), ck("!=\\s*null|==\\s*null", "Prüfung auf null", "if (a != null)")],
          [["remove\\s*\\(\\s*artikelnr\\s*\\)", "remove(artikelnr) würde die Position 2001 entfernen wollen, nicht den Artikel. Übergeben Sie das gefundene Objekt: artikelListe.remove(a)."]])],
        tips: ["Nutzen Sie suche – wie bei auslagern. Statt auszulagern, entfernen Sie den Artikel aus der Liste.", [p("Das Gerüst:"), code("public void entfernen(int artikelnr)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        ___;\n    }\n    else\n    {\n        ___;\n    }\n}")], [p("Fast fertig. Welche Methode der ArrayList entfernt das Objekt a?"), code("artikelListe.___(a);")]],
        solution: [code(ENTF)] }),
      T("A8", 8, "experte", "Doppelte Artikelnummern verhindern", 8, { vh: [3, 5], pc: true, x: L("Jede Artikelnummer darf es nur einmal geben. Ändern Sie `hinzufuegen`: Gibt es die Nummer schon, kommt eine Meldung.", "Jede Artikelnummer darf im Lager nur einmal vorkommen. Ändern Sie `hinzufuegen` so, dass ein Artikel mit einer vorhandenen Nummer nicht aufgenommen wird, und geben Sie eine Meldung aus."), items: [
        codeFb("Ihre Methode hinzufuegen:", "", [ck("public\\s+void\\s+hinzufuegen\\s*\\(\\s*Artikel\\s+\\w+\\s*\\)", "Methodenkopf unverändert", "public void hinzufuegen(Artikel a)"), ck("suche\\s*\\(\\s*\\w+\\.getArtikelnr\\s*\\(\\s*\\)\\s*\\)", "sucht die Nummer des neuen Artikels", "suche(a.getArtikelnr())"), ck("==\\s*null|!=\\s*null", "Prüfung auf null", "if (suche(a.getArtikelnr()) == null)"), ck("\\.add\\s*\\(\\s*\\w+\\s*\\)", "nur dann hinzufügen", "artikelListe.add(a);")],
          [["suche\\s*\\(\\s*a\\s*\\)", "suche erwartet eine Nummer, keinen Artikel: suche(a.getArtikelnr())."]]),
        opn("b", "b", "Warum ist es wichtig, dass eine Artikelnummer nur einmal vorkommt?", { core: false })],
        tips: ["Vor dem Hinzufügen fragen Sie: Findet suche schon einen Artikel mit dieser Nummer?", [p("Das Gerüst:"), code("public void hinzufuegen(Artikel a)\n{\n    if (suche(___) == null)\n    {\n        artikelListe.add(a);\n    }\n    else\n    {\n        System.out.println(___);\n    }\n}")], [p("Fast fertig. Die Nummer des neuen Artikels:"), code("if (suche(a.___()) == null)")]],
        solution: [code(HINZU), p("b) suche liefert immer nur den ersten Treffer. Gäbe es eine Nummer zweimal, würde ein Warenausgang beim falschen Artikel gebucht – der Bestand des anderen stimmt dann nicht mehr.")] })],
    quiz: [
      mq("Was liefert `suche`, wenn es die Nummer nicht gibt?", ["null", "0", "den ersten Artikel", "eine leere Liste"], 0, "null = kein Objekt."),
      mq("Wo steht `return null;` in der Suche?", ["nach der Schleife", "in der Schleife", "vor der Schleife", "gar nicht"], 0, "Erst alles prüfen."),
      mq("Wie vergleicht man zwei Texte?", ["firma.equals(\"Printwerk AG\")", "firma == \"Printwerk AG\"", "firma = \"Printwerk AG\"", "equals(firma, \"Printwerk AG\")"], 0, "Strings mit equals."),
      mq("Was passiert bei `suche(2099).auslagern(1)`, wenn es 2099 nicht gibt?", ["NullPointerException", "Es passiert nichts.", "Der Bestand wird 0.", "Java legt 2099 an."], 0, "Man ruft eine Methode an null auf.")],
    reflexion: { q: "Warum muss man nach einer Suche immer an den Fall „nicht gefunden“ denken?", a: "Weil suche dann null liefert. Ruft man an null eine Methode auf, stürzt das Programm ab. Außerdem soll der Benutzer erfahren, dass er sich vertippt hat." }
  };
  const lk = LK("Die Lernenden implementieren lineare Suche, Aktualisierung und gefilterte Ausgabe im Lager und behandeln den Fall null.",
    ablaufK(false, "Lieferschein: 5 × Artikel 2001 und 1 × Artikel 2099. Wie findet das Programm den Artikel – und was, wenn es ihn nicht gibt?", "Lineare Suche mit vorzeitigem return, null prüfen, auslagern(nummer, menge), Filter mit && und equals (Nachbestellliste).", "Basis: Aufgaben 1–3 (Suche verfolgen, Puzzle, BlueJ). Standard: 4–6. Experte: 7 und 8.", "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (return null in der Schleife), Kernsatz, Blitzcheck, Exit-Ticket."),
    "return null in der Schleife. = statt ==. Ergebnis von suche ohne null-Prüfung benutzt. Strings mit == verglichen. remove(artikelnr) statt remove(a).",
    { vorbereitung: "BlueJ, Beamer. Projekt „wheresoft-lager“ aus E15 weiterverwenden; wer es nicht hat, übernimmt die Klassen aus der Information von E15." });
  return { id: "12.1-E16", sheet: sheet, lk: lk };
};
