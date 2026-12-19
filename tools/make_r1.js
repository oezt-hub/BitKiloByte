/* Reihe 1: Die Aufgaben bauen Schritt für Schritt die Klasse Rechnung, die Herr Brandt am Ende abnimmt.
   Einheitliche Namen: Klasse Rechnung, Attribute nummer (int), kunde (String), netto (double), bezahlt (boolean).
   Texte in drei Sprachfassungen (L: einfach, standard, fachlich). Aufruf: node tools/make_r1.js */
const H = require("./lib_sheet.js");
const { L, T, mc, fld, opn, chk, ck, p, ul, ol, box, table, code, out, uml, sec, mq, LK, ablaufK } = H;
const W = (id, c, lk) => H.writeSheet(id, c, lk, "tools/make_r1.js");
const codeIt = (q, starter, checks, o) => Object.assign({ id: "c", type: "code", q: q, starter: starter, checks: checks }, o);
const KLASSE_ATTR = "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}";
const UML0 = uml("Rechnung", ["- nummer", "- kunde", "- netto", "- bezahlt"], [], { cap: "Klassendiagramm der Klasse Rechnung (Entwurf ohne Datentypen)" });
const UML2 = uml("Rechnung", ["- nummer : int", "- kunde : String", "- netto : double", "- bezahlt : boolean"], [], { cap: "Klassendiagramm mit Datentypen" });
const UML5 = uml("Rechnung", ["- nummer : int", "- kunde : String", "- netto : double", "- bezahlt : boolean"], ["+ Rechnung(nummer : int, kunde : String, netto : double)"], { cap: "Klassendiagramm mit Konstruktor" });

/* ===================== M01 ===================== */
W("12.1-E01", {
  situation: "Frau Petersen legt Ihnen drei Rechnungen vor.",
  ziel: { e: "Am Ende der Stunde können Sie einen Bauplan für Rechnungen zeichnen und die Klasse Rechnung in BlueJ anlegen.", s: "Am Ende der Stunde können Sie ein UML-Klassendiagramm lesen und zeichnen und die Klasse Rechnung als Grundgerüst in BlueJ anlegen.", f: "Am Ende der Stunde können Sie eine Klasse im UML-Klassendiagramm modellieren und das Klassengerüst in BlueJ implementieren." },
  ichkann: ["Ich kann [[Klasse]], [[Objekt]] und [[Attribut]] an einer Rechnung erklären.", "Ich kann ein UML-Klassendiagramm lesen und zeichnen.", "Ich kann eine Klasse in BlueJ anlegen und übersetzen."],
  begriffe: ["Klasse", "Objekt", "Attribut", "Methode"],
  einstieg: [
    mc("a", "a", L("Eine Architektin zeichnet einen Bauplan. Wie viele Häuser kann man nach einem Bauplan bauen?", "Eine Architektin zeichnet zuerst einen Bauplan. Wie viele Häuser lassen sich nach einem Bauplan bauen?", "Wie viele Gebäude lassen sich nach einem einzigen Bauplan errichten?"), ["nur ein einziges", "beliebig viele gleich aufgebaute", "gar keins, ein Plan ist nur Papier"], 1),
    opn("b", "b", "Nennen Sie drei Angaben, die auf jeder der drei Rechnungen oben stehen.")],
  einstiegLsg: [ul(["a) Beliebig viele gleich aufgebaute Häuser.", "b) Zum Beispiel: Rechnungsnummer, Datum, Kunde, Nettobetrag, Bruttobetrag, ob bezahlt ist."])],
  info: [
    sec("Klasse und Objekt", [
      p(L("Alle Rechnungen von wheresoft sind gleich aufgebaut. Jede hat eine Nummer, einen Kunden, einen Nettobetrag und ist bezahlt oder nicht. Nur die **Werte** sind verschieden.",
        "Alle Rechnungen der wheresoft GmbH sind gleich aufgebaut: Jede hat eine Nummer, einen Kunden, einen Nettobetrag und einen Zahlungsstatus. Nur die **Werte** sind verschieden.",
        "Alle Rechnungen der wheresoft GmbH weisen dieselbe Struktur auf (Nummer, Kunde, Nettobetrag, Zahlungsstatus); sie unterscheiden sich nur in ihren **Attributwerten**.")),
      table(["**Begriff**", "**Bedeutung**", "**an der Rechnung 1001**"], [
        ["Klasse", "der Bauplan", "Rechnung"], ["Objekt", "ein Exemplar nach dem Bauplan", "die Rechnung 1001 an die Bäckerei Schmitz"],
        ["Attribut", "eine Eigenschaft im Bauplan", "kunde"], ["Attributwert", "der Wert bei einem Objekt", "\"Bäckerei Schmitz\""],
        ["Methode", "eine Fähigkeit", "später: den Bruttobetrag berechnen"]]),
      box("merke", L("Die **Klasse** ist der Bauplan. Ein **Objekt** ist ein Exemplar nach dem Bauplan. Aus einer Klasse kann man viele Objekte machen.",
        "Die **Klasse** ist der Bauplan, ein **Objekt** ist ein Exemplar nach diesem Bauplan. Aus einer Klasse lassen sich beliebig viele Objekte erzeugen.",
        "Eine **Klasse** beschreibt Struktur (Attribute) und Verhalten (Methoden) gleichartiger Objekte; ein **Objekt** ist eine Instanz der Klasse mit eigenem Zustand.")),
      box("profi", L("Auf jeder echten Rechnung müssen bestimmte Angaben stehen, zum Beispiel eine Rechnungsnummer, die es nur einmal gibt, die Steuernummer und das Lieferdatum. Unsere Klasse speichert zuerst nur einen Teil davon.",
        "Das Umsatzsteuergesetz (§ 14 UStG) schreibt Pflichtangaben für Rechnungen vor, unter anderem eine **einmalig vergebene Rechnungsnummer**, die Steuernummer, das Lieferdatum, Netto, Steuersatz und Steuerbetrag. Unsere Klasse bildet zunächst nur einen Teil davon ab.",
        "§ 14 Abs. 4 UStG nennt die Pflichtangaben einer Rechnung, u. a. eine fortlaufende, **einmalig vergebene Rechnungsnummer**, Steuernummer oder USt-IdNr., Leistungszeitpunkt, Entgelt sowie Steuersatz und Steuerbetrag. Das Modell der Reihe beschränkt sich bewusst auf vier Attribute."), { title: "Aus der Buchhaltung" })]),
    sec("Das UML-Klassendiagramm", [
      p(L("Vor dem Programmieren zeichnet man den Bauplan. Das Bild heißt **UML-Klassendiagramm**. Alle im Team können es lesen. Es ist ein Kasten mit drei Teilen:",
        "Bevor programmiert wird, zeichnet man den Bauplan als **UML-Klassendiagramm**. So kann ihn jede und jeder im Team lesen. Das Diagramm ist ein Kasten mit drei Teilen:",
        "Vor der Implementierung wird die Klasse in der **UML** (Unified Modeling Language) als Klassendiagramm modelliert. Es besteht aus drei Abschnitten:")),
      UML0,
      ul([L("**Oben** steht der Klassenname. Er ist ein Nomen, steht in der Einzahl und beginnt groß.", "**Oben** steht der Klassenname: ein Substantiv in der Einzahl, großgeschrieben.", "**Oben:** Klassenname (Substantiv, Singular, UpperCamelCase)."),
        L("**In der Mitte** stehen die Attribute. Sie beginnen klein. Sie haben keine Leerzeichen und keine Umlaute.", "**In der Mitte** stehen die Attribute: kleingeschrieben, ohne Leerzeichen und Umlaute.", "**Mitte:** Attribute (lowerCamelCase, ohne Leer- und Sonderzeichen)."),
        L("**Unten** stehen die Methoden. Die kommen später dazu.", "**Unten** stehen die Methoden. Die Klasse Rechnung bekommt sie später.", "**Unten:** Methoden; sie folgen später."),
        L("Das **Minus** heißt „privat“: Nur die Klasse selbst darf den Wert direkt lesen und ändern.", "Das **Minuszeichen** bedeutet „privat“: Nur die Klasse selbst darf das Attribut direkt lesen und ändern.", "Das **Minus** kennzeichnet die Sichtbarkeit private: Zugriff (lesend und schreibend) nur innerhalb der Klasse.")]),
      box("tipp", L("So finden Sie Attribute: Suchen Sie im Auftrag nach Nomen, die **jede** Rechnung hat. Was man ausrechnen kann, zum Beispiel das Brutto, wird **kein** Attribut.",
        "So finden Sie Attribute: Suchen Sie in der Beschreibung des Auftraggebers nach Substantiven, die eine Eigenschaft **jeder** Rechnung sind. Was sich aus anderen Angaben berechnen lässt (zum Beispiel der Bruttobetrag), wird **kein** Attribut.",
        "Attribute ergeben sich aus Substantiven der Anforderungsbeschreibung, die eine Eigenschaft jedes Objekts darstellen. Abgeleitete Größen (z. B. der Bruttobetrag) werden nicht gespeichert, sondern berechnet – sonst drohen Widersprüche."))]),
    sec("Vom Diagramm zum Java-Code", [
      code("public class Rechnung\n{\n    // Die Attribute ergänzen Sie in der nächsten Stunde.\n}", "Rechnung.java"),
      ul([L("`public class` und dann der Name, genau wie im Diagramm.", "`public class` und danach der Klassenname, genau wie im Diagramm.", "Klassenkopf: `public class Rechnung` – identisch mit dem Klassennamen im Diagramm."),
        L("Alles, was zur Klasse gehört, steht zwischen `{` und `}`.", "Alles, was zur Klasse gehört, steht zwischen den geschweiften Klammern `{` und `}`.", "Der Klassenrumpf wird durch `{` und `}` begrenzt."),
        L("Die Datei heißt wie die Klasse: `Rechnung.java`. Das macht BlueJ selbst.", "Die Datei heißt wie die Klasse: `Rechnung.java`. BlueJ legt sie automatisch richtig an.", "Eine öffentliche Klasse steht in einer gleichnamigen Datei (`Rechnung.java`)."),
        L("Text hinter `//` ist ein Kommentar. Java liest ihn nicht.", "Text hinter `//` ist ein Kommentar. Java ignoriert ihn.", "`//` leitet einen Zeilenkommentar ein.")]),
      box("achtung", L("Java achtet auf große und kleine Buchstaben: `class` klein, `Rechnung` groß.", "Java unterscheidet Groß- und Kleinschreibung: `class` klein, `Rechnung` groß.", "Java ist case-sensitive: Schlüsselwörter klein (`class`), Klassennamen groß (`Rechnung`)."))]),
    sec("So geht es in BlueJ", [
      ol(["**Projekt → Neues Projekt**: Name `wheresoft-rechnung`. In diesem Projekt bauen Sie die ganze Reihe weiter.", "**Neue Klasse**: Name `Rechnung`, Art „Klasse“.", "Doppelklick auf die Klasse öffnet den Editor. Löschen Sie die Vorlage bis auf das Grundgerüst.", "**Übersetzen**: Unten steht „Klasse übersetzt – keine Syntaxfehler“.", "Speichern Sie das Projekt dort, wo Sie es nächste Stunde wiederfinden."])])],
  aufgaben: [
    T("A1", 1, "basis", "Begriffe an den Rechnungen", 5, { vh: [1], x: L("Schauen Sie auf die drei Rechnungen oben. Was ist was?", "Schauen Sie auf die drei Rechnungen im Einstieg. Was ist was?", "Ordnen Sie die Begriffe den Beispielen aus den drei Rechnungen zu."), items: [
      mc("a", "a", "Rechnung als allgemeiner Bauplan für alle Rechnungen", ["Klasse", "Objekt", "Attribut", "Attributwert"], 0),
      mc("b", "b", "die Rechnung 1002 an Zweirad Brenner", ["Klasse", "Objekt", "Attribut", "Attributwert"], 1),
      mc("c", "c", "kunde", ["Klasse", "Objekt", "Attribut", "Attributwert"], 2),
      mc("d", "d", "„Blumenhaus Thelen“", ["Klasse", "Objekt", "Attribut", "Attributwert"], 3)],
      hints: ["Der Bauplan gilt für alle Rechnungen, ein Objekt ist genau eine Rechnung.", "Ein Attribut ist der Name einer Eigenschaft, ein Attributwert steht bei einer bestimmten Rechnung."],
      solution: [p("a) Klasse b) Objekt c) Attribut d) Attributwert")] }),
    T("A2", 2, "basis", "Herrn Brandts Anforderungen lesen", 6, { vh: [1], produkt: true, x: L("Lesen Sie die E-Mail von Frau Petersen. Sie steht oben in der Gesamthandlung.", "Lesen Sie die E-Mail von Frau Petersen in der Gesamthandlung (oben aufklappen).", "Werten Sie die E-Mail von Frau Petersen in der Gesamthandlung aus."), items: [
      fld("a", "a", "Welche vier Angaben muss jede Rechnung speichern?", { kw: [["nummer"], ["kunde"], ["netto", "betrag"], ["bezahlt"]], ph: "Nummer, …", wrong: "Es fehlt noch eine Angabe. Schauen Sie in Punkt 1 der E-Mail." }),
      mc("b", "b", "Welche Angabe rechnet das Programm selbst aus?", ["den Bruttobetrag", "die Rechnungsnummer", "den Kunden", "den Nettobetrag"], 0),
      mc("c", "c", "Warum wird der Bruttobetrag nicht als eigenes Attribut gespeichert?", ["Er lässt sich jederzeit aus dem Nettobetrag berechnen. Zwei gespeicherte Beträge könnten sich widersprechen.", "Weil Java keine Kommazahlen speichern kann.", "Weil der Kunde den Bruttobetrag nicht sehen darf."], 0)],
      hints: ["Punkt 1 der E-Mail zählt die Angaben auf.", "Denken Sie an die fehlerhafte Rechnung 1007: Dort stand ein falscher Bruttobetrag neben einem richtigen Nettobetrag."],
      solution: [p("a) Rechnungsnummer, Kunde, Nettobetrag, bezahlt. b) Den Bruttobetrag. c) Er lässt sich aus dem Nettobetrag berechnen (netto · 1,19). Würde man ihn zusätzlich speichern, könnten sich beide Beträge widersprechen – genau der Fehler bei Rechnung 1007.")] }),
    T("A3", 3, "basis", "Das Klassendiagramm der Rechnung", 6, { vh: [3], produkt: true, x: L("Zeichnen Sie das Klassendiagramm der Klasse Rechnung auf Papier. Es hat vier Attribute. Haken Sie danach ab.", "Zeichnen Sie das Klassendiagramm der Klasse Rechnung mit den vier Attributen auf Papier. Haken Sie danach ab.", "Modellieren Sie die Klasse Rechnung mit ihren vier Attributen als UML-Klassendiagramm (auf Papier) und prüfen Sie es mit der Liste."), items: [
      chk("a", "Mein Diagramm hat …", ["oben den Klassennamen, großgeschrieben", "in der Mitte vier Attribute, kleingeschrieben, ohne Leerzeichen", "vor jedem Attribut ein Minuszeichen", "unten einen (noch leeren) Teil für Methoden"])],
      hints: ["Nehmen Sie die vier Angaben aus Aufgabe 2.", "Namen ohne Umlaute und Leerzeichen: nummer, kunde, netto, bezahlt."],
      solution: [UML0] }),
    T("A4", 4, "standard", "Die Klasse Rechnung in BlueJ", 8, { vh: [3], pc: true, produkt: true, x: L("Legen Sie in BlueJ das Projekt `wheresoft-rechnung` an. Legen Sie darin die Klasse `Rechnung` an. Löschen Sie die Vorlage bis auf das Grundgerüst. Übersetzen Sie.", "Legen Sie in BlueJ das Projekt `wheresoft-rechnung` und darin die Klasse `Rechnung` an. Löschen Sie die Vorlage bis auf das Grundgerüst und übersetzen Sie.", "Implementieren Sie das Klassengerüst `Rechnung` im neuen BlueJ-Projekt `wheresoft-rechnung` und übersetzen Sie es fehlerfrei."), items: [
      codeIt("Ihr Grundgerüst (zum Prüfen hier einfügen):", "", [ck("public\\s+class\\s+Rechnung\\b", "Klassenkopf richtig", "Klassenkopf: public class Rechnung"), ck("\\{[\\s\\S]*\\}", "geschweifte Klammern vorhanden", "Die Klasse braucht { und }")]),
      Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "Die Klasse `Rechnung` wird ohne Fehler übersetzt.", "compile": true}] })],
      hints: ["Menü Projekt → Neues Projekt, dann „Neue Klasse“.", "Übrig bleiben nur zwei Zeilen und die schließende Klammer: public class Rechnung, {, }."],
      solution: [code("public class Rechnung\n{\n}")] }),
    T("A5", 5, "standard", "Fehlersuche im Grundgerüst", 6, { vh: [4], x: L("Ein Praktikant hat das Grundgerüst getippt. Klicken Sie die falschen Zeilen an.", "Ein Praktikant hat das Grundgerüst getippt. Klicken Sie die Zeilen mit Fehlern an.", "Identifizieren Sie die fehlerhaften Zeilen."), items: [
      { id: "a", type: "bugs", lines: ["public Class Rechnung", "(", "    // Attribute folgen", "}"], errors: { "1": "class wird kleingeschrieben", "2": "geschweifte Klammer { statt runder" } },
      mc("b", "b", "Die Datei heißt `Rechnungen.java`, die Klasse heißt `Rechnung`. Was passiert?", ["BlueJ meldet einen Fehler: Klassenname und Dateiname müssen gleich sein.", "Nichts, der Dateiname ist egal.", "Java benennt die Klasse automatisch um."], 0)],
      hints: ["Vergleichen Sie jedes Zeichen mit dem Gerüst in der Information.", "Achten Sie auf Groß- und Kleinschreibung und auf die Art der Klammer."],
      solution: [p("Zeile 1: `class` klein. Zeile 2: `{` statt `(`. b) Klassenname und Dateiname müssen übereinstimmen.")] }),
    T("A6", 6, "standard", "Was gehört in den Bauplan?", 6, { vh: [2], x: L("Herr Brandt schlägt mehr Angaben vor. Entscheiden Sie für jede Angabe.", "Herr Brandt schlägt weitere Angaben vor. Entscheiden Sie für jede Angabe.", "Entscheiden Sie für jeden Vorschlag von Herrn Brandt, ob er als Attribut modelliert wird."), items: [
      mc("a", "a", "das Rechnungsdatum", ["Attribut der Rechnung", "wird berechnet, kein Attribut", "gehört nicht zur Rechnung"], 0),
      mc("b", "b", "der Bruttobetrag", ["Attribut der Rechnung", "wird berechnet, kein Attribut", "gehört nicht zur Rechnung"], 1),
      mc("c", "c", "die Lieblingsfarbe des Kunden", ["Attribut der Rechnung", "wird berechnet, kein Attribut", "gehört nicht zur Rechnung"], 2),
      mc("d", "d", "die Umsatzsteuer in Euro", ["Attribut der Rechnung", "wird berechnet, kein Attribut", "gehört nicht zur Rechnung"], 1)],
      hints: ["Fragen Sie: Steht die Angabe auf jeder Rechnung? Lässt sie sich aus anderen Angaben ausrechnen?"],
      solution: [p("a) Attribut (es fehlt in unserem ersten Entwurf noch – das holen Sie bei der Abnahme als Änderungswunsch nach). b) wird berechnet (netto · 1,19). c) gehört nicht zur Rechnung. d) wird berechnet (netto · 0,19).")] }),
    T("A7", 7, "experte", "Übertragen: die Klasse Kunde", 8, { vh: [3], pc: true, x: L("Die Buchhaltung braucht später Kundendaten: Kundennummer, Firma, Ort und ob jemand Stammkunde ist. Zeichnen Sie das Klassendiagramm `Kunde`. Legen Sie die Klasse im selben Projekt an.", "Für den Versand braucht die Buchhaltung später Kundendaten: Kundennummer, Firma, Ort und ob jemand Stammkunde ist. Zeichnen Sie das Klassendiagramm der Klasse `Kunde` und legen Sie die Klasse im selben Projekt an.", "Modellieren Sie aus der Anforderung (Kundennummer, Firma, Ort, Stammkunde ja/nein) die Klasse `Kunde` und implementieren Sie das Klassengerüst."), items: [
      opn("a", null, "Ihr Klassendiagramm (Attribute):"),
      codeIt("Ihr Grundgerüst:", "", [ck("public\\s+class\\s+Kunde\\b", "Klassenkopf richtig", "Klassenkopf: public class Kunde")])],
      hints: ["Attribute zum Beispiel: kundennummer, firma, ort, stammkunde."],
      solution: [uml("Kunde", ["- kundennummer", "- firma", "- ort", "- stammkunde"], [])] }),
    T("A8", 8, "experte", "Selbst modellieren: das Angebot", 8, { vh: [2, 3], x: L("Vor einer Rechnung schreibt wheresoft ein Angebot. Darauf stehen: Angebotsnummer, Kunde, Betrag, Datum, bis wann es gilt, und ob der Kunde es angenommen hat.", "Bevor eine Rechnung entsteht, schreibt wheresoft ein Angebot. Darauf stehen die Angebotsnummer, der Kunde, der Betrag, das Datum, bis zu dem das Angebot gilt, und ob der Kunde es angenommen hat.", "Modellieren Sie die Klasse Angebot (Angebotsnummer, Kunde, Betrag, Gültigkeitsdatum, Annahmestatus) einschließlich sinnvoller Methoden."), items: [
      opn("a", "a", "Zeichnen Sie das Klassendiagramm der Klasse Angebot."), opn("b", "b", "Welche zwei Fähigkeiten (Methoden) könnte ein Angebot haben?")],
      hints: ["Verben deuten auf Methoden hin: annehmen, in eine Rechnung umwandeln …"],
      solution: [uml("Angebot", ["- angebotsnummer", "- kunde", "- betrag", "- gueltigBis", "- angenommen"], ["+ annehmen()", "+ inRechnungUmwandeln()"])] })],
  quiz: [
    mq("Was ist ein Objekt?", ["der Bauplan", "ein Exemplar nach dem Bauplan", "eine Eigenschaft", "ein Kommentar"], 1, "Die Klasse ist der Bauplan, das Objekt ein Exemplar."),
    mq("Was bedeutet das Minuszeichen vor einem Attribut im Klassendiagramm?", ["privat: nur die Klasse selbst darf es direkt lesen und ändern", "das Attribut ist negativ", "das Attribut wird gelöscht", "das Attribut ist optional"], 0, "Minus steht für private."),
    mq("Wie muss die Datei der Klasse Rechnung heißen?", ["rechnung.java", "Rechnung.java", "Rechnung.txt", "Klasse.java"], 1, "Dateiname = Klassenname mit .java."),
    mq("Warum ist der Bruttobetrag kein Attribut?", ["Er wird aus dem Nettobetrag berechnet.", "Er ist zu groß.", "Er ist Text.", "Er ändert sich nie."], 0, "Was sich berechnen lässt, wird nicht doppelt gespeichert.")],
  reflexion: { q: "Woran erkennen Sie in einer Beschreibung, was ein Attribut wird und was eine Methode?", a: "Substantive, die eine Eigenschaft jedes Objekts beschreiben, werden Attribute. Tätigkeiten (Verben) werden Methoden." }
}, LK("Die Lernenden modellieren die Klasse Rechnung aus den Anforderungen des Auftraggebers im UML-Klassendiagramm und legen das Klassengerüst in BlueJ an.",
  ablaufK(true, "Erste Stunde der Reihe: Gesamthandlung gemeinsam lesen. Fehlerhafte Rechnung 1007 besprechen. Dann die drei Rechnungen vergleichen: Was steht auf allen?",
    "Klasse – Objekt – Attribut an den Rechnungen. Klassendiagramm gemeinsam an der Tafel entwickeln.", "Aufgaben 1–6. Aufgabe 4 am Rechner: Projekt wheresoft-rechnung anlegen und speichern – darauf baut die Reihe auf.",
    "Aufgabe 3 vorstellen (Klassendiagramm), Aufgabe 6 begründen lassen, Fehler der Stunde (Werte statt Attribute im Diagramm), Kernsatz, Blitzcheck, Exit-Ticket."),
  "Werte statt Attribute im Diagramm („Bäckerei Schmitz“ statt kunde). Bruttobetrag als Attribut. Umlaute und Leerzeichen in Namen. Projekt nicht gespeichert – dann fehlt es in Stunde 2.",
  { vorbereitung: "BlueJ auf den Schulrechnern, Beamer. Die Lernenden arbeiten die ganze Reihe im selben BlueJ-Projekt „wheresoft-rechnung“ (auf dem Netzlaufwerk oder USB-Stick speichern)." }));

/* ===================== M02 ===================== */
W("12.1-E02", {
  situation: "Herr Brandt schickt eine Notiz.",
  ziel: { e: "Am Ende der Stunde können Sie für jede Angabe der Rechnung den passenden Datentyp wählen und die Attribute anlegen.", s: "Am Ende der Stunde können Sie die vier Attribute der Klasse Rechnung mit dem passenden Datentyp deklarieren, im Klassendiagramm ergänzen und im Objektinspektor prüfen.", f: "Am Ende der Stunde können Sie Attribute mit Sichtbarkeit, Datentyp und Bezeichner deklarieren, im Klassendiagramm notieren und ihre Standardwerte erläutern." },
  ichkann: ["Ich kann für eine Angabe den passenden [[Datentyp]] wählen: int, double, String oder boolean.", "Ich kann ein [[Attribut]] mit private, Datentyp und Namen deklarieren und im Klassendiagramm notieren.", "Ich kann im Objektinspektor die Attributwerte eines Objekts ansehen."],
  begriffe: ["Datentyp", "Attribut", "Klasse", "Objekt"],
  einstieg: [
    fld("a", "a", "Wie heißen die drei Teile eines UML-Klassendiagramms?", { kw: [["name"], ["attribut"], ["methode"]], ph: "Klassenname, …" }),
    mc("b", "b", "Was bedeutet das Minuszeichen vor einem Attribut?", ["privat: nur die Klasse selbst darf es direkt lesen und ändern", "das Attribut ist negativ", "das Attribut ist gelöscht"], 0)],
  einstiegLsg: [ul(["a) Klassenname, Attribute, Methoden.", "b) privat (private)."])],
  info: [
    sec("Die vier wichtigsten Datentypen", [
      table(["**Datentyp**", "**speichert**", "**Beispiel aus der Rechnung**"], [
        ["`int`", "ganze Zahlen", "nummer: `1001`"], ["`double`", "Kommazahlen (im Code mit Punkt)", "netto: `238.5`"],
        ["`String`", "Text (in Anführungszeichen)", "kunde: `\"Bäckerei Schmitz\"`"], ["`boolean`", "wahr oder falsch", "bezahlt: `false`"]]),
      box("merke", L("Mit `int` und `double` kann Java **rechnen**, mit `String` nicht. Kommazahlen schreibt man im Code mit **Punkt**: `238.5`. `String` beginnt mit großem S.",
        "Mit `int` und `double` kann Java **rechnen**, mit `String` nicht. Kommazahlen schreibt man im Code mit **Punkt**: `238.5`. `String` beginnt mit großem S.",
        "`int`, `double` und `boolean` sind **primitive Datentypen**; mit `int` und `double` sind Rechenoperationen möglich. Gleitkommaliterale stehen mit Dezimalpunkt (`238.5`).")),
      box("profi", L("`String` ist selbst eine Klasse. Darum schreibt man es groß.", "`String` ist kein einfacher Datentyp, sondern selbst eine **Klasse** – deshalb das große S. Ein Text ist also ein Objekt.", "`String` ist ein **Referenzdatentyp** (eine Klasse der Java-Bibliothek). Eine String-Variable verweist auf ein Objekt; ohne Objekt hat sie den Wert `null`."), { title: "Warum String groß?" })]),
    sec("Ein Attribut deklarieren", [
      code(KLASSE_ATTR, "Rechnung.java"),
      ul([L("`private`: Nur die Klasse selbst darf den Wert direkt lesen und ändern. Im Diagramm steht dafür „-“.", "`private`: Nur die Klasse selbst darf das Attribut direkt lesen und ändern (im Diagramm „-“).", "`private` beschränkt den Zugriff auf die eigene Klasse (UML: „-“)."),
        L("Dann kommt der **Datentyp**, dann der **Name**.", "Danach folgt der **Datentyp**, dann der **Name**.", "Es folgen **Datentyp** und **Bezeichner**."),
        L("Am Ende jeder Zeile steht ein **Semikolon** `;`.", "Jede Zeile endet mit einem **Semikolon** `;`.", "Jede Deklaration endet mit `;`.")]),
      p(L("Im Klassendiagramm schreibt man den Datentyp hinter den Namen, mit Doppelpunkt:", "Im Klassendiagramm steht der Datentyp hinter dem Namen, getrennt durch einen Doppelpunkt:", "In der UML wird der Datentyp nach dem Bezeichner notiert (`name : Typ`):")),
      UML2]),
    sec("Gute Namen für Attribute", [
      ul(["klein beginnen: `netto`, nicht `Netto`", "zusammengesetzte Namen mit großem Buchstaben in der Mitte: `rabattProzent`", "keine Leerzeichen, Umlaute oder Sonderzeichen", "sprechend: `netto` statt `x`"])]),
    sec("Startwerte und der Objektinspektor", [
      p(L("Bekommt ein Attribut keinen Wert, hat es einen **Standardwert**: `int` 0, `double` 0.0, `boolean` false, `String` null. `null` heißt: noch kein Text.",
        "Ein Attribut ohne Zuweisung hat einen **Standardwert**: `int` 0, `double` 0.0, `boolean` false, `String` null (noch kein Text).",
        "Attribute ohne explizite Initialisierung erhalten **Standardwerte**: `0`, `0.0`, `false` bzw. `null` bei Referenztypen.")),
      box("tipp", "In BlueJ: Rechtsklick auf die Klasse → `new Rechnung()` → OK. Unten erscheint ein rotes Objekt. Doppelklick darauf öffnet den **Objektinspektor**: Dort sehen Sie jedes Attribut mit seinem Wert.")])],
  aufgaben: [
    T("A1", 1, "basis", "Den passenden Datentyp wählen", 5, { vh: [2], x: L("Welcher Datentyp passt zu den Angaben aus der Notiz von Herrn Brandt?", "Welcher Datentyp passt zu den Angaben aus Herrn Brandts Notiz?", "Ordnen Sie jeder Angabe aus Herrn Brandts Notiz den geeigneten Datentyp zu."), items: [
      mc("a", "a", "Rechnungsnummer 1001", ["int", "double", "String", "boolean"], 0), mc("b", "b", "Kunde „Bäckerei Schmitz“", ["int", "double", "String", "boolean"], 2),
      mc("c", "c", "Nettobetrag 238,50 €", ["int", "double", "String", "boolean"], 1), mc("d", "d", "bezahlt: nein", ["int", "double", "String", "boolean"], 3)],
      hints: ["Fragen Sie: ganze Zahl? Kommazahl? Text? Nur ja oder nein?"], solution: [p("a) int b) String c) double d) boolean")] }),
    T("A2", 2, "basis", "Lückencode: die Attribute der Rechnung", 5, { vh: [3], produkt: true, x: L("Füllen Sie die Lücken.", "Ergänzen Sie die Lücken.", "Vervollständigen Sie die Deklarationen."), items: [
      { id: "a", type: "gaps", code: "public class Rechnung\n{\n    private ⟦⟧ nummer;\n    private ⟦⟧ kunde;\n    private double ⟦⟧;\n    ⟦⟧ boolean bezahlt;\n}", gaps: [["int"], ["String"], ["netto"], ["private"]] }],
      hints: ["Nehmen Sie die Datentypen aus Aufgabe 1.", "Jede Zeile beginnt mit private."], solution: [code(KLASSE_ATTR)] }),
    T("A3", 3, "basis", "Die Attribute in BlueJ", 8, { vh: [3, 4], pc: true, produkt: true, x: L("Öffnen Sie Ihr Projekt `wheresoft-rechnung`. Schreiben Sie die vier Attribute in die Klasse `Rechnung`. Übersetzen Sie. Machen Sie dann mit Rechtsklick ein Objekt und öffnen Sie den Objektinspektor.", "Öffnen Sie Ihr Projekt `wheresoft-rechnung`. Ergänzen Sie in der Klasse `Rechnung` die vier Attribute und übersetzen Sie. Erzeugen Sie dann per Rechtsklick ein Objekt und öffnen Sie den Objektinspektor.", "Deklarieren Sie die vier Attribute in der Klasse `Rechnung`, übersetzen Sie und prüfen Sie die Standardwerte eines Objekts im Objektinspektor."), items: [
      codeIt("Ihre Klasse (zum Prüfen hier einfügen):", "public class Rechnung\n{\n\n}", [
        ck("private\\s+int\\s+nummer\\s*;", "nummer: int", "Es fehlt: private int nummer;"), ck("private\\s+String\\s+kunde\\s*;", "kunde: String", "Es fehlt: private String kunde;"),
        ck("private\\s+double\\s+netto\\s*;", "netto: double", "Es fehlt: private double netto;"), ck("private\\s+boolean\\s+bezahlt\\s*;", "bezahlt: boolean", "Es fehlt: private boolean bezahlt;")]),
      fld("b", "b", "Welchen Wert zeigt der Objektinspektor bei bezahlt, ohne dass Sie etwas eingetragen haben?", { accept: ["false"] })],
      hints: ["Die vier Zeilen stehen zwischen { und }.", "Ein boolean ohne Zuweisung ist false."], solution: [code(KLASSE_ATTR), p("b) false")] }),
    T("A4", 4, "standard", "Das Klassendiagramm ergänzen", 5, { vh: [3], produkt: true, x: L("Schreiben Sie in Ihr Klassendiagramm aus Stunde 1 die Datentypen dazu.", "Ergänzen Sie Ihr Klassendiagramm aus Stunde 1 um die Datentypen.", "Vervollständigen Sie Ihr Klassendiagramm um die Datentypen in UML-Notation."), items: [
      fld("a", "a", "Wie lautet die Zeile für den Nettobetrag im Klassendiagramm?", { accept: ["- netto : double", "-netto:double", "- netto: double", "-netto : double"], ph: "- …" }),
      chk("b", "Mein Diagramm hat …", ["vor jedem Attribut ein Minus", "hinter jedem Namen einen Doppelpunkt und den Datentyp"])],
      hints: ["Form: Minus, Name, Doppelpunkt, Datentyp."], solution: [UML2] }),
    T("A5", 5, "standard", "Fehlersuche", 7, { vh: [4], x: L("Ein Praktikant hat die Klasse Rechnung geschrieben. BlueJ meldet Fehler. Klicken Sie die falschen Zeilen an.", "Ein Praktikant hat die Klasse Rechnung geschrieben. BlueJ meldet Fehler. Klicken Sie die Zeilen mit Fehlern an.", "Identifizieren und korrigieren Sie die Fehler in der Klasse des Praktikanten."), items: [
      { id: "a", type: "bugs", lines: ["public class Rechnung", "{", "    private int nummer", "    private string kunde;", "    private double netto = 238,50;", "    private boolean bezahlt = \"nein\";", "}"], errors: { "3": "Semikolon fehlt", "4": "String großschreiben", "5": "Punkt statt Komma: 238.50", "6": "boolean ist true oder false, kein Text" } },
      opn("b", null, "Notieren Sie für jeden Fehler die Korrektur.", { core: false })],
      hints: ["Prüfen Sie jede Zeile: Semikolon? Großschreibung? Punkt oder Komma?", "Ein boolean kennt nur true und false."],
      solution: [ul(["Zeile 3: `private int nummer;`", "Zeile 4: `String`", "Zeile 5: `238.50`", "Zeile 6: `false`"])] }),
    T("A6", 6, "standard", "Eine neue Rechnung ist nicht bezahlt", 5, { vh: [2], produkt: true, x: L("Herr Brandt sagt: „Eine neue Rechnung ist erst einmal nicht bezahlt.“", "Herr Brandt verlangt: „Eine neue Rechnung ist zunächst noch nicht bezahlt.“", "Anforderung 2: Eine neu angelegte Rechnung gilt als nicht bezahlt."), items: [
      mc("a", "a", "Welche Zeile erfüllt diese Anforderung?", ["`private boolean bezahlt = false;`", "`private boolean bezahlt = true;`", "`private String bezahlt = \"nein\";`"], 0),
      fld("b", "b", "Welchen Wert hätte bezahlt ganz ohne Zuweisung?", { accept: ["false"] })],
      hints: ["false heißt „nicht bezahlt“."], solution: [p("a) `private boolean bezahlt = false;` b) Auch false – trotzdem macht die Zuweisung die Absicht für alle sichtbar.")] }),
    T("A7", 7, "experte", "Java rechnet anders als gedacht", 8, { vh: [1], pc: true, x: L("Öffnen Sie in BlueJ unter **Ansicht** die **Direkteingabe**. Tippen Sie die Rechnungen ein. Schreiben Sie das Ergebnis auf.", "Öffnen Sie in BlueJ unter **Ansicht** die **Direkteingabe**. Tippen Sie die Ausdrücke ein und notieren Sie das Ergebnis.", "Werten Sie die Ausdrücke in der BlueJ-Direkteingabe (Menü **Ansicht**) aus und erklären Sie die Ergebnisse."), items: [
      fld("a", "a", "`7 / 2`", { accept: ["3"] }), fld("b", "b", "`7.0 / 2`", { accept: ["3.5"] }),
      fld("c", "c", "`\"Netto: \" + 100 + 19`", { accept: ["Netto: 10019", "\"Netto: 10019\""] }),
      opn("d", "d", "Erklären Sie die Ergebnisse a und c.")],
      hints: ["Teilt man zwei ganze Zahlen, bleibt eine ganze Zahl übrig.", "Steht links ein Text, hängt + die Zahlen als Text an."], solution: [p("a) 3: int geteilt durch int ergibt int, der Rest fällt weg (Ganzzahldivision). b) 3.5 c) Netto: 10019 – nach dem Text werden 100 und 19 als Text angehängt.")] }),
    T("A8", 8, "experte", "Entscheiden und begründen", 6, { vh: [5], x: L("Welcher Datentyp passt? Begründen Sie.", "Welcher Datentyp passt? Begründen Sie.", "Wählen Sie jeweils einen Datentyp und begründen Sie fachlich."), items: [
      opn("a", "a", "Postleitzahl 04109"), opn("b", "b", "Telefonnummer 0221 123456"), opn("c", "c", "Menge Kaffee: 2,5 kg")],
      hints: ["Rechnet man mit einer Postleitzahl? Was passiert mit der führenden Null bei int?"], solution: [p("a) String: Mit Postleitzahlen rechnet man nicht, und die führende 0 ginge bei int verloren. b) String: Leerzeichen und führende 0. c) double: Kommazahl, mit der gerechnet wird.")] })],
  quiz: [
    mq("Welcher Datentyp passt zum Nettobetrag 238,50 €?", ["int", "double", "String", "boolean"], 1, "Kommazahl: double."),
    mq("Welche Zeile ist richtig?", ["`private double netto;`", "`private Double netto`", "`double private netto;`", "`private netto double;`"], 0, "Sichtbarkeit, Datentyp, Name, Semikolon."),
    mq("Wie steht der Nettobetrag im Klassendiagramm?", ["- netto : double", "double netto", "+ netto = 0.0", "netto (double)"], 0, "UML: Sichtbarkeit, Name, Doppelpunkt, Datentyp."),
    mq("Wie schreibt man 238,50 im Code?", ["238,50", "238.50", "\"238,50\"", "238_50"], 1, "Im Code mit Punkt.")],
  reflexion: { q: "Warum ist es wichtig, für den Nettobetrag double und nicht String zu wählen?", a: "Mit double kann das Programm rechnen, zum Beispiel den Bruttobetrag. Mit Text ginge das nicht." }
}, LK("Die Lernenden deklarieren die Attribute der Klasse Rechnung mit passendem Datentyp, ergänzen das Klassendiagramm und prüfen die Attribute im Objektinspektor.",
  ablaufK(false, "Notiz von Herrn Brandt: Angaben nach Zahl, Kommazahl, Text, ja/nein sortieren.", "Datentypen-Tabelle, Deklaration an der Klasse Rechnung, Datentypen im Klassendiagramm, Objektinspektor am Beamer vorführen.", "Aufgaben 1–6; Aufgabe 3 am Rechner im Projekt wheresoft-rechnung.", "Aufgabe 5 vorstellen, Fehler der Stunde (Betrag als String), Blitzcheck, Exit-Ticket."),
  "string klein. Komma statt Punkt im Code. Betrag als String. Attribute außerhalb der Klammern. Projekt aus Stunde 1 nicht gefunden – Musterlösung von A4 bereithalten."));

/* ===================== M03 ===================== */
const M03_PROG = "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        int nummer = 1001;\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}";
W("12.1-E03", {
  situation: "Herr Brandt will seine Rechnung sehen.",
  ziel: { e: "Am Ende der Stunde können Sie ein Programm starten, das eine Rechnung anzeigt und das Brutto selbst ausrechnet.", s: "Am Ende der Stunde können Sie ein Java-Programm mit der main-Methode starten, eine Rechnung im Terminal ausgeben und den Bruttobetrag berechnen und auf Cent runden lassen.", f: "Am Ende der Stunde können Sie die main-Methode als Einstiegspunkt implementieren, Konsolenausgaben erzeugen, Berechnungen mit lokalen Variablen durchführen und von Attributen abgrenzen." },
  ichkann: ["Ich kann die [[main-Methode]] als Startpunkt schreiben und in BlueJ starten.", "Ich kann Texte und Werte mit `System.out.println` ausgeben.", "Ich kann mit Variablen rechnen und den Ablauf in einer [[Wertetabelle]] verfolgen."],
  begriffe: ["main-Methode", "Variable", "Wertetabelle", "Attribut"],
  einstieg: [
    mc("a", "a", "Welcher Datentyp passt zum Nettobetrag 200.0?", ["int", "double", "String", "boolean"], 1),
    fld("b", "b", "Wie viel Euro brutto sind 200 Euro netto bei 19 % Umsatzsteuer?", { num: 238 })],
  einstiegLsg: [ul(["a) double", "b) 200 · 1,19 = 238 Euro"])],
  info: [
    sec("Die main-Methode ist der Startpunkt", [
      code("public static void main(String[] args)\n{\n    // hier startet das Programm\n}"),
      p(L("Diese Zeile schreiben Sie immer genau so. Sie steht in der Klasse Rechnung unter den Attributen. Java führt alles in den Klammern von oben nach unten aus.",
        "Diese Zeile schreiben Sie immer genau so. Sie steht in der Klasse Rechnung unter den Attributen. Alles zwischen ihren Klammern wird von oben nach unten ausgeführt.",
        "Die main-Methode ist der Einstiegspunkt jedes Java-Programms. Ihre Anweisungen werden sequenziell ausgeführt.")),
      box("merke", L("Ohne `main` startet kein Java-Programm. Sie müssen die Zeile nicht ganz verstehen. Sie müssen sie nur genau abschreiben.", "Ohne `main` startet kein Java-Programm. Die Zeile muss man nicht verstehen, um sie zu benutzen – nur genau abschreiben.", "Ohne `main` ist ein Java-Programm nicht startbar. `static` bedeutet: Die Methode gehört zur Klasse und läuft, ohne dass schon ein Objekt existiert."))]),
    sec("Texte und Werte ausgeben", [
      code("System.out.println(\"Rechnung an Bäckerei Schmitz\");\nSystem.out.println(\"Netto: \" + 200.0 + \" Euro\");", null, "Rechnung an Bäckerei Schmitz\nNetto: 200.0 Euro"),
      ul([L("`System.out.println(…)` zeigt etwas an. Danach geht es in einer neuen Zeile weiter.", "`System.out.println(…)` gibt aus und springt danach in die nächste Zeile.", "`System.out.println(…)` gibt aus und beendet die Zeile."),
        L("Text steht in Anführungszeichen. Mit `+` hängt man Text und Werte zusammen.", "Text steht in Anführungszeichen. Mit `+` hängt man Text und Werte aneinander.", "Stringliterale stehen in Anführungszeichen; `+` verkettet Strings mit Werten."),
        L("Java zeigt Kommazahlen mit Punkt: `200.0`.", "Java zeigt Kommazahlen immer mit Punkt und mindestens einer Nachkommastelle: `200.0`.", "Gleitkommazahlen werden mit Punkt und mindestens einer Nachkommastelle ausgegeben.")])]),
    sec("Variablen: sich Werte merken und rechnen", [
      code("int nummer = 1001;\nString kunde = \"Bäckerei Schmitz\";\ndouble netto = 200.0;\ndouble brutto = netto * 1.19;"),
      ul([L("Eine **Variable** ist ein Speicherplatz mit Datentyp und Namen.", "Eine **Variable** ist ein Speicherplatz mit Datentyp und Namen, zum Beispiel `double netto`.", "Eine **lokale Variable** wird in einer Methode deklariert und ist nur dort gültig."),
        L("`=` heißt: Der Wert rechts wird links gespeichert.", "`=` bedeutet: Der Wert rechts wird in der Variablen links gespeichert.", "`=` ist der Zuweisungsoperator, kein Vergleich."),
        L("`netto * 1.19` rechnet das Brutto aus: Netto plus 19 % Steuer.", "`netto * 1.19` rechnet den Bruttobetrag aus: Netto plus 19 % Umsatzsteuer.", "`netto * 1.19` berechnet den Bruttobetrag (Netto zuzüglich 19 % USt).")]),
      table(["", "**Attribut** (Stunde 2)", "**lokale Variable** (heute in main)"], [
        ["steht …", "in der Klasse, außerhalb von Methoden", "in einer Methode, zum Beispiel in main"],
        ["gehört …", "zu jedem Objekt", "nur zu dieser Methode"],
        ["Startwert", "Standardwert 0, 0.0, false oder null", "keiner – muss vor der Benutzung einen Wert bekommen"],
        ["mit private?", "ja", "nein"]]),
      box("achtung", L("In `main` können Sie die Attribute noch nicht benutzen. Dafür braucht man ein Objekt. Das kommt in Stunde 5. Darum gibt es heute in `main` eigene Variablen mit denselben Namen.",
        "In `main` können Sie die Attribute noch nicht benutzen, denn dafür braucht man ein Objekt (Stunde 5). Deshalb arbeitet `main` heute mit eigenen lokalen Variablen, die zufällig genauso heißen. Schreiben Sie in main nur `System.out.println(netto);` ohne eigene Variable, meldet BlueJ: „non-static variable netto cannot be referenced from a static context“.",
        "Die statische Methode `main` kann ohne Objekt nicht auf Attribute zugreifen („non-static variable … cannot be referenced from a static context“). Die gleichnamigen lokalen Variablen in main sind eigenständige Speicherplätze."))]),
    sec("Herrn Brandts Anzeige als Programm", [
      code(M03_PROG, "Rechnung.java", "Rechnung 1001 an Bäckerei Schmitz\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"),
      box("tipp", "In BlueJ starten: Rechtsklick auf die Klasse → `void main(String[] args)` → OK. Das Terminal öffnet sich.")]),
    sec("Auf Cent runden", [
      p(L("Bei 637,50 € netto rechnet Java 758.625. Eine Rechnung braucht aber Cent. So rundet man auf zwei Stellen:", "Bei 637,50 € netto rechnet Java 758.625 aus. Auf einer Rechnung braucht man aber ganze Cent. So rundet das Programm kaufmännisch auf zwei Nachkommastellen:", "Kaufmännisches Runden auf zwei Nachkommastellen:")),
      code("double brutto = Math.round(netto * 1.19 * 100) / 100.0;", null),
      ul([L("Mal 100 macht aus Euro Cent: 75862.5.", "`* 100` rechnet in Cent um: 75862.5", "Multiplikation mit 100 verschiebt die Kommastelle."), L("`Math.round` rundet auf eine ganze Zahl: 75863.", "`Math.round` rundet auf eine ganze Zahl: 75863", "`Math.round` rundet kaufmännisch auf eine Ganzzahl."), L("Geteilt durch 100.0 gibt wieder Euro: 758.63.", "`/ 100.0` macht daraus wieder Euro: 758.63", "Die Division durch `100.0` (double!) stellt die Größenordnung wieder her.")]),
      box("profi", L("Kommazahlen sind im Computer nicht ganz genau. Banken rechnen deshalb in Cent oder mit einer besonderen Klasse.", "`double` ist nicht ganz genau: 120,50 € netto ergeben intern 143.39499999…, gerundet also 143.39 statt 143.40. Echte Buchhaltungsprogramme rechnen deshalb in Cent (ganze Zahlen) oder mit der Klasse `BigDecimal`.", "Gleitkommazahlen bilden viele Dezimalbrüche nur näherungsweise ab (120,50 · 1,19 = 143,39499…). Finanzsoftware verwendet daher Ganzzahlen in Cent oder `BigDecimal`."), { title: "Warum Banken nicht mit double rechnen" })]),
    sec("Die Wertetabelle", [
      p(L("In einer Wertetabelle schreiben Sie nach jeder Zeile auf, welchen Wert jede Variable hat. So finden Sie Fehler.", "In einer Wertetabelle notieren Sie nach jeder Zeile, welchen Wert jede Variable hat. So finden Sie Rechenfehler.", "Eine Wertetabelle (Trace-Tabelle) dokumentiert die Variablenbelegung nach jeder Anweisung.")),
      table(["**nach Zeile**", "**netto**", "**brutto**"], [["`double netto = 200.0;`", "200.0", "–"], ["`double brutto = netto * 1.19;`", "200.0", "238.0"]])])],
  aufgaben: [
    T("A1", 1, "basis", "Ausgabe vorhersagen", 4, { vh: [1], x: L("Was steht danach im Terminal? Schreiben Sie jede Zeile genau so, wie Java sie zeigt.", "Was erscheint im Terminal? Schreiben Sie jede Zeile genau so, wie Java sie ausgibt.", "Bestimmen Sie die Konsolenausgabe zeichengenau."), blocks: [code("double netto = 300.0;\ndouble brutto = netto * 1.19;\nSystem.out.println(\"Netto: \" + netto + \" Euro\");\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");")], items: [{ id: "a", type: "predict", q: "Ausgabe:", lines: ["Netto: 300.0 Euro", "Brutto: 357.0 Euro"] }],
      hints: ["300 · 1,19 = 357.", "Java schreibt 357.0, also mit Punkt und einer Nachkommastelle."], solution: [out("Netto: 300.0 Euro\nBrutto: 357.0 Euro")] }),
    T("A2", 2, "basis", "Zeilen sortieren", 5, { vh: [2], items: [{ id: "p", type: "parsons", q: L("Bringen Sie die Zeilen in die richtige Reihenfolge.", "Bringen Sie die Zeilen der main-Methode in die richtige Reihenfolge.", "Ordnen Sie die Anweisungen der main-Methode korrekt an."), lines: ["public static void main(String[] args)", "{", "    double netto = 200.0;", "    double brutto = netto * 1.19;", "    System.out.println(\"Brutto: \" + brutto + \" Euro\");", "}"] }],
      hints: ["Erst den Wert festlegen, dann rechnen, dann ausgeben."], solution: [code("public static void main(String[] args)\n{\n    double netto = 200.0;\n    double brutto = netto * 1.19;\n    System.out.println(\"Brutto: \" + brutto + \" Euro\");\n}")] }),
    T("A3", 3, "basis", "Herrn Brandts Anzeige programmieren", 10, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie die main-Methode aus der Information in Ihre Klasse `Rechnung`. Starten Sie das Programm. Ist die Anzeige wie in Herrn Brandts Skizze?", "Ergänzen Sie Ihre Klasse `Rechnung` um die main-Methode aus der Information. Starten Sie das Programm und vergleichen Sie die Ausgabe mit Herrn Brandts Skizze.", "Implementieren Sie die main-Methode gemäß Herrn Brandts Skizze und verifizieren Sie die Ausgabe."), items: [
      codeIt("Ihre Klasse:", KLASSE_ATTR, [
        ck("public\\s+static\\s+void\\s+main\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*\\w+\\s*\\)", "main-Methode richtig", "Kopf: public static void main(String[] args)"),
        ck("netto\\s*\\*\\s*1\\.19", "Brutto wird berechnet", "Berechnen Sie: double brutto = netto * 1.19;"),
        ck("println\\s*\\(\\s*\"Brutto", "Brutto wird ausgegeben", "Geben Sie das Brutto aus.")], { out: "Rechnung 1001 an Bäckerei Schmitz\nNetto: 200.0 Euro\nBrutto: 238.0 Euro" })],
      hints: ["Die main-Methode steht unter den Attributen, aber noch vor der letzten Klammer der Klasse.", "Drei Ausgabezeilen: Rechnung … an …, Netto, Brutto."], solution: [code(M03_PROG)] }),
    T("A4", 4, "standard", "Wertetabelle", 6, { vh: [1], x: L("Gehen Sie Zeile für Zeile durch. Füllen Sie die Tabelle aus. Ein Strich heißt: Die Variable gibt es noch nicht.", "Verfolgen Sie die Zeilen und füllen Sie die Tabelle aus. Ein Strich heißt: Die Variable gibt es noch nicht.", "Erstellen Sie die Wertetabelle („–“: noch nicht deklariert)."), blocks: [code("double netto = 500.0;\ndouble ust = netto * 0.19;\ndouble brutto = netto + ust;\nnetto = 600.0;")], items: [
      { id: "a", type: "trace", head: ["nach Zeile", "netto", "ust", "brutto"], rows: [["1", "500.0", "–", "–"], ["2", "500.0", "95.0", "–"], ["3", "500.0", "95.0", "595.0"], ["4", "600.0", "95.0", "595.0"]] },
      opn("b", null, "Warum ändert sich brutto in Zeile 4 nicht?", { core: false })],
      hints: ["500 · 0,19 = 95.", "Eine Variable ändert sich nur, wenn ihr links vom = ein neuer Wert zugewiesen wird."], solution: [p("Zeile 4 ändert nur `netto`. `brutto` wurde in Zeile 3 einmal ausgerechnet und bleibt 595.0, bis man es neu berechnet.")] }),
    T("A5", 5, "standard", "Fehlersuche", 7, { vh: [4], x: L("Klicken Sie die falschen Zeilen an.", "Klicken Sie die Zeilen mit Fehlern an.", "Identifizieren Sie die fünf Fehler."), items: [
      { id: "a", type: "bugs", lines: ["public static void main(string[] args)", "{", "    double netto = 200.0", "    double brutto = netto * 1,19;", "    System.out.println(\"Brutto: \" + Brutto + \" Euro\");", "    system.out.println(\"Danke!\");", "}"], errors: { "1": "String groß", "3": "Semikolon fehlt", "4": "Punkt statt Komma", "5": "brutto klein", "6": "System groß" } },
      opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
      hints: ["Fünf Fehler: Achten Sie auf Groß- und Kleinschreibung, Semikolon und Komma."], solution: [ul(["Zeile 1: `String`", "Zeile 3: `;` am Ende", "Zeile 4: `1.19`", "Zeile 5: `brutto`", "Zeile 6: `System`"])] }),
    T("A6", 6, "standard", "Die Anzeige für Rechnung 1002 mit Cent", 9, { vh: [3], pc: true, produkt: true, x: L("Herr Brandt testet die Rechnung 1002 an Zweirad Brenner. Sie hat 637,50 Euro netto. Ändern Sie Ihr Programm. Zeigen Sie auch die Umsatzsteuer. Runden Sie das Brutto auf Cent.", "Herr Brandt testet mit Rechnung 1002 an Zweirad Brenner über 637,50 Euro netto. Ändern Sie Ihr Programm, ergänzen Sie eine Zeile mit der Umsatzsteuer und runden Sie den Bruttobetrag auf Cent.", "Passen Sie das Programm an Rechnung 1002 (Zweirad Brenner, 637,50 € netto) an, geben Sie die Umsatzsteuer aus und runden Sie den Bruttobetrag kaufmännisch auf Cent."), items: [
      codeIt("Ihre main-Methode:", "", [
        ck("1002", "Nummer 1002", "Setzen Sie nummer auf 1002."), ck("637\\.5", "Nettobetrag 637.5", "Im Code mit Punkt: 637.5"),
        ck("\\*\\s*0\\.19", "Umsatzsteuer berechnet", "Umsatzsteuer: netto * 0.19"), ck("Math\\.round\\s*\\(", "auf Cent gerundet", "Runden Sie: Math.round(… * 100) / 100.0")], { out: "Rechnung 1002 an Zweirad Brenner\nNetto: 637.5 Euro\nUmsatzsteuer: 121.125 Euro\nBrutto: 758.63 Euro" }),
      opn("b", null, "Herr Brandt fragt: „Warum steht bei der Umsatzsteuer 121.125?“ Was antworten Sie?", { core: false })],
      hints: ["Neue Variable: double ust = netto * 0.19;", "Runden: double brutto = Math.round(netto * 1.19 * 100) / 100.0;"], solution: [code("int nummer = 1002;\nString kunde = \"Zweirad Brenner\";\ndouble netto = 637.5;\ndouble ust = netto * 0.19;\ndouble brutto = Math.round(netto * 1.19 * 100) / 100.0;\nSystem.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\nSystem.out.println(\"Netto: \" + netto + \" Euro\");\nSystem.out.println(\"Umsatzsteuer: \" + ust + \" Euro\");\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");"), p("b) Java rechnet genau und rundet nicht von selbst. Die Umsatzsteuer müsste man genauso mit Math.round auf Cent runden (121.13).")] }),
    T("A7", 7, "experte", "Genau hinsehen", 5, { vh: [1], x: L("Was steht im Terminal?", "Bestimmen Sie die Ausgabe.", "Bestimmen Sie die Ausgabe und erklären Sie die Auswertungsreihenfolge."), blocks: [code("System.out.println(\"Summe: \" + 2 + 3);\nSystem.out.println(\"Summe: \" + (2 + 3));\nSystem.out.println(2 + 3 + \" Euro\");")], items: [
      { id: "a", type: "predict", q: "Ausgabe:", lines: ["Summe: 23", "Summe: 5", "5 Euro"] }, opn("b", null, "Erklären Sie den Unterschied zwischen Zeile 1 und 2.", { core: false })],
      hints: ["Java arbeitet von links nach rechts. Steht links schon Text, wird angehängt."], solution: [p("Zeile 1: Erst entsteht \"Summe: 2\", dann wird 3 angehängt. Zeile 2: Die Klammer wird zuerst gerechnet. Zeile 3: Links stehen zwei Zahlen, also wird zuerst gerechnet.")] }),
    T("A8", 8, "experte", "Skonto berechnen", 8, { vh: [3], pc: true, x: L("Zahlt ein Kunde in 10 Tagen, darf er 2 % Skonto vom Brutto abziehen. Zeigen Sie Skonto und Zahlbetrag an. Testen Sie mit 1000 Euro netto.", "Zahlt ein Kunde innerhalb von 10 Tagen, darf er 2 % Skonto vom Bruttobetrag abziehen. Ergänzen Sie die Anzeige um Skonto und Zahlbetrag. Testen Sie mit 1000 Euro netto.", "Erweitern Sie die Ausgabe um 2 % Skonto (vom Bruttobetrag, Zahlung binnen 10 Tagen) und den Zahlbetrag. Testfall: 1000 € netto."), items: [
      codeIt("Ihre Ergänzung:", "", [ck("\\*\\s*0\\.02", "2 % Skonto", "Skonto: brutto * 0.02")], { out: "Brutto: 1190.0 Euro\nSkonto: 23.8 Euro\nZahlbetrag: 1166.2 Euro" })],
      hints: ["double skonto = brutto * 0.02; double zahlbetrag = brutto - skonto;"], solution: [code("double skonto = brutto * 0.02;\ndouble zahlbetrag = brutto - skonto;\nSystem.out.println(\"Skonto: \" + skonto + \" Euro\");\nSystem.out.println(\"Zahlbetrag: \" + zahlbetrag + \" Euro\");")] })],
  quiz: [
    mq("Wo startet ein Java-Programm?", ["in der main-Methode", "in der ersten Zeile der Datei", "beim ersten Attribut", "in BlueJ"], 0, "Startpunkt ist main."),
    mq("Was gibt `System.out.println(\"Netto: \" + 200.0);` aus?", ["Netto: 200.0", "Netto: 200", "\"Netto: \" + 200.0", "200.0"], 0, "Text und Wert werden aneinandergehängt."),
    mq("Welchen Startwert hat eine lokale Variable in main, der man nichts zuweist?", ["keinen – BlueJ meldet einen Fehler, wenn man sie benutzt", "0", "null", "false"], 0, "Standardwerte gibt es nur bei Attributen."),
    mq("Was bedeutet `=` in `double brutto = netto * 1.19;`?", ["Der Wert rechts wird links gespeichert.", "Beide Seiten sind gleich.", "Java prüft, ob es stimmt.", "Es ist ein Vergleich."], 0, "= ist eine Zuweisung.")],
  reflexion: { q: "Welcher Fehler aus der Fehlersuche passiert Ihnen am ehesten, und woran erkennen Sie ihn an der Meldung von BlueJ?", a: "Individuell. Zum Beispiel: fehlendes Semikolon – BlueJ meldet „';' expected“ in dieser oder der Zeile davor." }
}, LK("Die Lernenden implementieren die main-Methode, erzeugen die Rechnungsanzeige nach der Skizze des Auftraggebers, berechnen den Bruttobetrag mit lokalen Variablen und runden auf Cent.",
  ablaufK(false, "Skizze von Herrn Brandt: Welche Zeile muss das Programm rechnen? Von Hand nachrechnen.", "main, println, Variablen; Tabelle Attribut vs. lokale Variable besprechen; Programm am Beamer starten; Runden auf Cent zeigen.", "Aufgaben 1–6; Aufgabe 3 und 6 am Rechner im Projekt wheresoft-rechnung.", "Aufgabe 6 vorstellen (Runden), Fehler der Stunde, Blitzcheck, Exit-Ticket."),
  "main außerhalb der Klasse. string/system klein. Komma in 1,19. Brutto-Text in Anführungszeichen statt Rechnung. In main Attribute benutzen ohne lokale Variable („non-static variable … static context“) – Tabelle Attribut/lokale Variable zeigen. `/ 100` statt `/ 100.0` beim Runden ergibt eine ganze Zahl."));

/* ===================== M04 ===================== */
const M04_PROG = "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        double brutto = Math.round(netto * 1.19 * 100) / 100.0;\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}";
W("12.1-E04", {
  situation: "Herr Brandt will den Betrag selbst eintippen.",
  ziel: { e: "Am Ende der Stunde kann Herr Brandt den Nettobetrag selbst eintippen. Sie können erklären, wie das funktioniert.", s: "Am Ende der Stunde können Sie den Nettobetrag mit dem Scanner über die Tastatur einlesen und damit weiterrechnen.", f: "Am Ende der Stunde können Sie Benutzereingaben zur Laufzeit mit der Klasse Scanner einlesen und nach dem EVA-Prinzip verarbeiten." },
  ichkann: ["Ich kann erklären, was die vier Scanner-Zeilen tun.", "Ich kann ganze Zahlen, Kommazahlen und Texte einlesen.", "Ich kann ein Programm nach dem EVA-Prinzip aufbauen."],
  begriffe: ["Variable", "Datentyp", "main-Methode"],
  einstieg: [
    { id: "s1", type: "show", blocks: [code("System.out.print(\"Netto: \");\nSystem.out.println(200.0);")] },
    { id: "a", type: "predict", lbl: "a", q: "Was erscheint im Terminal?", lines: ["Netto: 200.0"] },
    mc("b", "b", "Wie starten Sie in BlueJ die main-Methode?", ["Rechtsklick auf die Klasse → void main(String[] args)", "Doppelklick auf die Klasse", "Übersetzen"], 0)],
  einstiegLsg: [ul(["a) `Netto: 200.0` in einer Zeile – print springt nicht in die nächste Zeile.", "b) Rechtsklick auf die Klasse → void main(String[] args)."])],
  info: [
    sec("Das EVA-Prinzip", [
      p(L("Fast jedes Programm arbeitet in drei Schritten:", "Fast jedes Programm arbeitet in drei Schritten:", "Programme folgen dem EVA-Prinzip:")),
      table(["**Schritt**", "**bei Herrn Brandt**"], [["**E**ingabe", "Er tippt den Nettobetrag ein."], ["**V**erarbeitung", "Das Programm rechnet das Brutto aus und rundet auf Cent."], ["**A**usgabe", "Das Programm zeigt Netto und Brutto an."]])]),
    sec("Der Scanner in vier Schritten", [
      ol([L("Ganz oben in die Datei: `import java.util.Scanner;` – so holt man das Werkzeug.", "Ganz oben in der Datei: `import java.util.Scanner;` – das Werkzeug holen.", "`import java.util.Scanner;` macht die Bibliotheksklasse bekannt."),
        L("In main: `Scanner sc = new Scanner(System.in);` – ein Scanner für die Tastatur.", "In main: `Scanner sc = new Scanner(System.in);` – einen Scanner für die Tastatur erzeugen.", "`Scanner sc = new Scanner(System.in);` erzeugt ein Scanner-Objekt für die Standardeingabe."),
        L("Eine Frage anzeigen: `System.out.println(\"Nettobetrag in Euro:\");`", "Eine Aufforderung ausgeben: `System.out.println(\"Nettobetrag in Euro:\");`", "Eingabeaufforderung ausgeben."),
        L("Einlesen und speichern: `double netto = sc.nextDouble();`", "Einlesen und speichern: `double netto = sc.nextDouble();`", "Wert einlesen und einer Variablen passenden Typs zuweisen: `double netto = sc.nextDouble();`")]),
      table(["**Methode**", "**liest**", "**Beispiel**"], [["`nextInt()`", "eine ganze Zahl", "Rechnungsnummer"], ["`nextDouble()`", "eine Kommazahl", "Nettobetrag"], ["`nextLine()`", "eine ganze Zeile Text", "Kunde"]]),
      box("merke", L("Die Scanner-Zeilen müssen Sie nicht auswendig können. Sie sollen aber sagen können, was jede Zeile macht.", "Die Scanner-Zeilen müssen Sie nicht auswendig können. Sie sollen aber erklären können, was jede Zeile tut.", "Die Scanner-Anweisungen müssen nicht auswendig gelernt, aber erläutert werden können."))]),
    sec("Herrn Brandts Wunsch als Programm", [code(M04_PROG, "Rechnung.java", "Nettobetrag in Euro:\n> 350,0\nNetto: 350.0 Euro\nBrutto: 416.5 Euro")]),
    sec("Zwei Stolperfallen", [
      box("achtung", L("**Komma oder Punkt?** Ist der Rechner auf Deutsch eingestellt, tippt man beim Eingeben `350,5`. Im Code steht aber immer der Punkt: `1.19`.", "**Komma bei der Eingabe:** Ist der Rechner auf Deutsch eingestellt (Ländereinstellung), tippt man `350,5` ein. Im Code steht dagegen immer der Punkt: `1.19`.", "**Dezimaltrennzeichen:** `nextDouble()` richtet sich nach der Ländereinstellung des Systems (deutsch: Komma). Im Quelltext gilt immer der Punkt.")),
      box("achtung", L("**nextLine nach nextInt:** Nach `nextInt()` bleibt das Enter übrig. Dann liest `nextLine()` eine leere Zeile. Hilfe: einmal `sc.nextLine();` dazwischen schreiben.", "**nextLine nach nextInt:** Nach `nextInt()` bleibt der Zeilenwechsel liegen. Ein folgendes `nextLine()` liest dann eine leere Zeile. Abhilfe: einmal `sc.nextLine();` dazwischen schreiben.", "**nextLine nach nextInt:** `nextInt()` konsumiert den Zeilenumbruch nicht; ein anschließendes `nextLine()` liefert daher einen Leerstring. Ein zusätzliches `sc.nextLine();` verwirft den Rest der Zeile."))])],
  aufgaben: [
    T("A1", 1, "basis", "Die passende Methode wählen", 4, { vh: [2], x: L("Mit welcher Methode liest man die Eingabe richtig ein?", "Welche Scanner-Methode liest die Eingabe richtig ein?", "Wählen Sie die passende Scanner-Methode."), items: [
      mc("a", "a", "Nettobetrag 350,50", ["nextInt()", "nextDouble()", "nextLine()"], 1), mc("b", "b", "Rechnungsnummer 1004", ["nextInt()", "nextDouble()", "nextLine()"], 0),
      mc("c", "c", "Kunde „Blumenhaus Thelen“", ["nextInt()", "nextDouble()", "nextLine()"], 2), mc("d", "d", "Menge 3", ["nextInt()", "nextDouble()", "nextLine()"], 0)],
      hints: ["Ganze Zahl: nextInt, Kommazahl: nextDouble, Text: nextLine."], solution: [p("a) nextDouble() b) nextInt() c) nextLine() d) nextInt()")] }),
    T("A2", 2, "basis", "Lückencode", 5, { vh: [3], produkt: true, x: L("Füllen Sie die Lücken.", "Ergänzen Sie die Lücken.", "Vervollständigen Sie den Code."), items: [
      { id: "a", type: "gaps", code: "import java.util.⟦⟧;\n…\nScanner sc = new Scanner(⟦⟧);\nSystem.out.println(\"Nettobetrag in Euro:\");\ndouble netto = sc.⟦⟧();\ndouble brutto = netto * ⟦⟧;", gaps: [["Scanner"], ["System.in"], ["nextDouble"], ["1.19"]] }],
      hints: ["Schauen Sie in „Der Scanner in vier Schritten“."], solution: [code("import java.util.Scanner;\nScanner sc = new Scanner(System.in);\ndouble netto = sc.nextDouble();\ndouble brutto = netto * 1.19;")] }),
    T("A3", 3, "basis", "Das Programm testen", 8, { vh: [3, 4], pc: true, produkt: true, x: L("Schreiben Sie das Programm aus der Information in Ihre Klasse `Rechnung`. Testen Sie es mit den Beträgen von Herrn Brandt.", "Übernehmen Sie das Programm aus der Information in Ihre Klasse `Rechnung`. Testen Sie es mit den Beträgen von Herrn Brandt.", "Implementieren Sie das Programm aus der Information und testen Sie es mit den Testfällen."), items: [
      fld("a", "a", "Eingabe 100 → Brutto?", { num: 119 }), fld("b", "b", "Eingabe 350 → Brutto?", { num: 416.5 }),
      chk("c", "Erledigt:", ["Programm übersetzt und gestartet", "bei der Eingabe das Komma benutzt (zum Beispiel 350,5)"])],
      hints: ["Starten mit Rechtsklick auf die Klasse → void main.", "Tippen Sie die Zahl ins Terminal und drücken Sie Enter."], solution: [p("a) 119.0 b) 416.5")] }),
    T("A4", 4, "standard", "Zeilen sortieren", 5, { vh: [2], items: [{ id: "p", type: "parsons", q: L("Bringen Sie die Zeilen in die richtige Reihenfolge.", "Bringen Sie die Zeilen in die richtige Reihenfolge.", "Ordnen Sie die Anweisungen korrekt an."), lines: ["import java.util.Scanner;", "public class Rechnung", "{", "    public static void main(String[] args)", "    {", "        Scanner sc = new Scanner(System.in);", "        System.out.println(\"Nettobetrag in Euro:\");", "        double netto = sc.nextDouble();", "        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");", "    }", "}"] }],
      hints: ["import steht vor der Klasse. Erst den Scanner erzeugen, dann auffordern, dann einlesen."], solution: [code("import java.util.Scanner;\npublic class Rechnung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");\n    }\n}")] }),
    T("A5", 5, "standard", "Die ganze Rechnung eingeben", 12, { vh: [3], pc: true, produkt: true, x: L("Herr Brandt will auch die Nummer und den Kunden eintippen. Das Programm fragt nacheinander: Nummer, Kunde, Nettobetrag. Dann zeigt es die Rechnung wie in seiner Skizze.", "Herr Brandt möchte auch Rechnungsnummer und Kunde eintippen. Erweitern Sie Ihr Programm: Es fragt nacheinander nach Nummer, Kunde und Nettobetrag und zeigt dann die Rechnung wie in seiner Skizze.", "Erweitern Sie das Programm um die Eingabe von Rechnungsnummer und Kunde (Reihenfolge: Nummer, Kunde, Netto) und die vollständige Ausgabe."), items: [
      codeIt("Ihre main-Methode:", "", [
        ck("nextInt\\s*\\(\\s*\\)", "Nummer mit nextInt", "Lesen Sie die Nummer mit nextInt() ein."), ck("nextLine\\s*\\(\\s*\\)", "Kunde mit nextLine", "Lesen Sie den Kunden mit nextLine() ein."),
        ck("nextDouble\\s*\\(\\s*\\)", "Netto mit nextDouble", "Lesen Sie den Nettobetrag mit nextDouble() ein."), ck("println\\s*\\(\\s*\"Rechnung \"\\s*\\+", "Rechnungszeile wird ausgegeben", "Geben Sie aus: \"Rechnung \" + nummer + \" an \" + kunde")],
        { out: "Rechnungsnummer:\n> 1004\nKunde:\n> Getränke Quelle\nNettobetrag in Euro:\n> 300\nRechnung 1004 an Getränke Quelle\nNetto: 300.0 Euro\nBrutto: 357.0 Euro" })],
      hints: ["Lesen Sie die Stolperfalle „nextLine nach nextInt“.", "Nach int nummer = sc.nextInt(); einmal sc.nextLine(); schreiben, dann String kunde = sc.nextLine();"],
      solution: [code("Scanner sc = new Scanner(System.in);\nSystem.out.println(\"Rechnungsnummer:\");\nint nummer = sc.nextInt();\nsc.nextLine();\nSystem.out.println(\"Kunde:\");\nString kunde = sc.nextLine();\nSystem.out.println(\"Nettobetrag in Euro:\");\ndouble netto = sc.nextDouble();\ndouble brutto = Math.round(netto * 1.19 * 100) / 100.0;\nSystem.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\nSystem.out.println(\"Netto: \" + netto + \" Euro\");\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");")] }),
    T("A6", 6, "standard", "Fehlersuche", 6, { vh: [4], x: L("Klicken Sie die falschen Zeilen an.", "Klicken Sie die Zeilen mit Fehlern an.", "Identifizieren Sie die Fehler."), items: [
      { id: "a", type: "bugs", lines: ["public class Rechnung", "{", "    public static void main(String[] args)", "    {", "        Scanner sc = new Scanner();", "        System.out.println(\"Nettobetrag:\");", "        int netto = sc.nextDouble();", "        System.out.println(\"Brutto: \" + netto * 1.19);", "    }", "}"], errors: { "1": "import java.util.Scanner; fehlt davor", "5": "System.in fehlt in den Klammern", "7": "netto muss double sein" } },
      opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
      hints: ["Was muss vor der Klasse stehen, damit Java den Scanner kennt?", "Welcher Datentyp passt zu nextDouble()?"], solution: [ul(["vor Zeile 1: `import java.util.Scanner;`", "Zeile 5: `new Scanner(System.in)`", "Zeile 7: `double netto = sc.nextDouble();`"])] }),
    T("A7", 7, "experte", "Eine Rechnungsposition berechnen", 10, { vh: [3], pc: true, x: L("Herr Brandt will einzelne Posten prüfen. Das Programm liest Artikel (Text), Menge (ganze Zahl) und Einzelpreis (Kommazahl). Es zeigt den Betrag netto und brutto.", "Herr Brandt will einzelne Positionen prüfen. Schreiben Sie ein Programm, das Artikel (Text), Menge (ganze Zahl) und Einzelpreis (Kommazahl) einliest und den Positionsbetrag netto und brutto ausgibt.", "Implementieren Sie die Berechnung einer Rechnungsposition (Eingabe: Artikel, Menge, Einzelpreis; Ausgabe: Positionsbetrag netto und brutto, auf Cent gerundet)."), items: [
      codeIt("Ihr Programm:", "", [ck("nextLine[\\s\\S]*nextInt[\\s\\S]*nextDouble", "drei Eingaben in der richtigen Reihenfolge", "Lesen Sie Artikel, Menge und Einzelpreis ein.")], { out: "Artikel:\n> Barcode-Scanner\nMenge:\n> 3\nEinzelpreis:\n> 129,5\nBarcode-Scanner: 388.5 Euro netto, 462.32 Euro brutto" })],
      hints: ["Hier steht nextLine zuerst – die Stolperfalle tritt nicht auf."], solution: [code("System.out.println(\"Artikel:\");\nString artikel = sc.nextLine();\nSystem.out.println(\"Menge:\");\nint menge = sc.nextInt();\nSystem.out.println(\"Einzelpreis:\");\ndouble preis = sc.nextDouble();\ndouble positionNetto = menge * preis;\ndouble positionBrutto = Math.round(positionNetto * 1.19 * 100) / 100.0;\nSystem.out.println(artikel + \": \" + positionNetto + \" Euro netto, \" + positionBrutto + \" Euro brutto\");")] }),
    T("A8", 8, "experte", "Das Programm absichtlich zum Absturz bringen", 5, { vh: [4], pc: true, x: L("Starten Sie Ihr Programm. Tippen Sie beim Nettobetrag das Wort `zwölf` ein.", "Starten Sie Ihr Programm und tippen Sie beim Nettobetrag das Wort `zwölf` ein.", "Testen Sie das Programm mit der ungültigen Eingabe `zwölf`."), items: [
      fld("a", "a", "Wie heißt der Fehler, den BlueJ meldet?", { kw: [["inputmismatch"]] }), opn("b", "b", "Warum stürzt das Programm ab? Was müsste es stattdessen tun?")],
      hints: ["Nutzen Sie den Übersetzer für Fehlermeldungen unter dem Codefeld."], solution: [p("a) InputMismatchException. b) nextDouble() erwartet eine Zahl. Das Programm sollte die falsche Eingabe abfangen und erneut fragen – das lernen Sie, wenn am Ende des Halbjahres Zeit bleibt.")] })],
  quiz: [
    mq("Was macht `import java.util.Scanner;`?", ["Es holt das Werkzeug Scanner ins Programm.", "Es liest eine Zahl ein.", "Es startet das Programm.", "Es gibt etwas aus."], 0, "import macht den Scanner bekannt."),
    mq("Welche Methode liest den Nettobetrag ein?", ["nextInt()", "nextDouble()", "nextLine()", "println()"], 1, "Kommazahl: nextDouble()."),
    mq("Wie tippt man auf einem deutsch eingestellten Rechner 350,5 ein?", ["350,5", "350.5", "\"350,5\"", "350_5"], 0, "Bei der Eingabe mit Komma, im Code mit Punkt."),
    mq("Wofür steht das V im EVA-Prinzip?", ["Verarbeitung", "Variable", "Vorlage", "Version"], 0, "Eingabe – Verarbeitung – Ausgabe.")],
  reflexion: { q: "Was ist für Herrn Brandt jetzt besser als vorher? Erklären Sie es ihm in einem Satz ohne Fachwörter.", a: "Er kann jeden Betrag selbst eintippen und sieht sofort das richtige Brutto, ohne dass jemand das Programm ändern muss." }
}, LK("Die Lernenden lesen Eingaben zur Laufzeit mit dem Scanner ein und erweitern das Rechnungsprogramm nach dem EVA-Prinzip.",
  ablaufK(false, "E-Mail „Betrag ändern?“ und Code-Ausschnitt: Welche Zeile müsste man ändern?", "EVA, Scanner in vier Schritten, Programm am Beamer mit Eingabe 350 starten, Stolperfallen zeigen.", "Aufgaben 1–6; 3 und 5 am Rechner im Projekt wheresoft-rechnung.", "Aufgabe 5 vorstellen (nextLine-Falle), Fehler der Stunde, Blitzcheck, Exit-Ticket."),
  "Vorab auf einem Schulrechner testen, ob nextDouble() Komma oder Punkt erwartet (hängt an der Ländereinstellung des Rechners). import vergessen. Falsches Dezimalzeichen bei der Eingabe (InputMismatchException). nextLine nach nextInt liest leere Zeile. int netto = sc.nextDouble()."));

/* ===================== M05 ===================== */
const M05_KON = "public Rechnung(int nummer, String kunde, double netto)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = netto;\n    this.bezahlt = false;\n}";
const M05_PROG = "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n}";
const M05_OUT = "Nettobetrag:\n> 100\nRechnung 1001 an Bäckerei Schmitz\nNetto: 100.0 Euro\nBrutto: 119.0 Euro\nRechnung 1002 an Zweirad Brenner\nNetto: 200.0 Euro\nBrutto: 238.0 Euro";
W("12.1-E05", {
  situation: "Aus dem Bauplan sollen echte Rechnungen werden.",
  ziel: { e: "Am Ende der Stunde können Sie mehrere Rechnungen nach dem Bauplan erzeugen. Jede Rechnung bekommt gleich ihre eigenen Werte.", s: "Am Ende der Stunde können Sie einen Konstruktor schreiben und mehrere Rechnungen als Objekte mit eigenen Werten erzeugen – per Mausklick in BlueJ und im Programm.", f: "Am Ende der Stunde können Sie einen parametrisierten Konstruktor implementieren, im Klassendiagramm notieren und mehrere Objekte mit individuellen Attributwerten instanziieren." },
  ichkann: ["Ich kann erklären, was ein [[Konstruktor]] macht.", "Ich kann Objekte mit `new` erzeugen.", "Ich kann erklären, warum zwei Objekte eigene Attributwerte haben."],
  begriffe: ["Konstruktor", "Objekt", "Klasse", "Attribut"],
  einstieg: [
    mc("a", "a", "Wie viele Objekte lassen sich aus einer Klasse erzeugen?", ["genau eins", "beliebig viele", "höchstens vier"], 1),
    fld("b", "b", "Wie heißen die vier Attribute der Klasse Rechnung?", { kw: [["nummer"], ["kunde"], ["netto"], ["bezahlt"]], ph: "nummer, …" })],
  einstiegLsg: [ul(["a) beliebig viele", "b) nummer, kunde, netto, bezahlt"])],
  info: [
    sec("Vom Bauplan zum Objekt", [
      p(L("Bis jetzt kennt das Programm nur einzelne Variablen. Jetzt entstehen nach dem Bauplan `Rechnung` echte **Objekte**. Jedes hat eigene Werte:", "Bisher kennt das Programm nur einzelne Variablen. Jetzt sollen nach dem Bauplan `Rechnung` echte **Objekte** entstehen – jedes mit eigenen Werten:", "Nun werden Instanzen der Klasse `Rechnung` erzeugt, jede mit eigenem Zustand:")),
      table(["**Attribut**", "**Objekt r1**", "**Objekt r2**"], [["nummer", "1001", "1002"], ["kunde", "\"Bäckerei Schmitz\"", "\"Zweirad Brenner\""], ["netto", "1030.0", "637.5"], ["bezahlt", "false", "false"]]),
      p(L("In Herrn Brandts Liste sind 1001 und 1002 schon bezahlt. Eine neue Rechnung ist aber erst einmal offen. Die Zahlung trägt man später ein.", "In Herrn Brandts Liste sind 1001 und 1002 inzwischen bezahlt. Neu angelegt ist aber jede Rechnung zunächst offen – den Zahlungseingang trägt man später ein.", "Der Zahlungsstatus der Liste ist der spätere Stand; bei der Erzeugung gilt jede Rechnung als offen."))]),
    sec("Der Konstruktor", [
      code(M05_KON, "in der Klasse Rechnung, unter den Attributen"),
      ul([L("Der **Konstruktor** heißt genau wie die Klasse. Vor dem Namen steht kein Rückgabetyp, auch kein void.", "Der **Konstruktor** heißt genauso wie die Klasse und hat **keinen** Rückgabetyp (auch kein void).", "Der **Konstruktor** trägt den Klassennamen und besitzt keinen Rückgabetyp."),
        L("Java ruft ihn bei jedem `new` auf. Er setzt die Startwerte.", "Er wird bei jedem `new` aufgerufen und setzt die Startwerte.", "Er wird bei der Instanziierung mit `new` aufgerufen und initialisiert die Attribute."),
        L("Die **Parameter** in der Klammer bringen die Werte mit.", "Die **Parameter** in der Klammer bringen die Werte mit.", "Die **Parameter** übergeben die Initialwerte."),
        L("`this.nummer` ist das Attribut. `nummer` ist der Parameter.", "`this.nummer` ist das Attribut des Objekts, `nummer` der Parameter.", "`this` referenziert das aktuelle Objekt; `this.nummer` unterscheidet das Attribut vom gleichnamigen Parameter."),
        L("`bezahlt` wird immer auf false gesetzt. So will es Herr Brandt.", "`bezahlt` wird immer auf false gesetzt – so verlangt es Herr Brandt.", "`bezahlt` wird anforderungsgemäß mit false initialisiert.")]),
      p(L("Im Klassendiagramm steht der Konstruktor unten bei den Methoden:", "Im Klassendiagramm steht der Konstruktor im unteren Teil bei den Methoden, mit Plus (öffentlich):", "UML-Notation des Konstruktors im Methodenabschnitt (öffentlich: +):")),
      UML5,
      box("merke", L("Ein Konstruktor sorgt dafür, dass jede Rechnung gleich alle Werte hat. Niemand kann mehr eine Nummer oder einen Betrag vergessen.", "Ein Konstruktor sorgt dafür, dass jede Rechnung schon beim Erzeugen vollständig ist. Niemand kann mehr vergessen, eine Nummer oder einen Betrag einzutragen.", "Der Konstruktor garantiert einen gültigen Anfangszustand jedes Objekts.")),
      box("achtung", L("Sobald Sie einen eigenen Konstruktor schreiben, gibt es `new Rechnung()` ohne Werte nicht mehr.", "Sobald es einen eigenen Konstruktor gibt, legt Java keinen **Standardkonstruktor** `new Rechnung()` mehr an. Beim Rechtsklick sehen Sie nur noch den neuen.", "Mit einem selbst definierten Konstruktor entfällt der implizite **Standardkonstruktor**."))]),
    sec("Objekte erzeugen mit new", [
      code("Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);\nSystem.out.println(r1.kunde + \": \" + r1.netto + \" Euro\");\nSystem.out.println(r2.kunde + \": \" + r2.netto + \" Euro\");", "in main", "Bäckerei Schmitz: 1030.0 Euro\nZweirad Brenner: 637.5 Euro"),
      ul([L("`new Rechnung(…)` macht ein neues Objekt und ruft den Konstruktor auf.", "`new Rechnung(…)` erzeugt ein Objekt und ruft den Konstruktor auf.", "`new` instanziiert ein Objekt und ruft den Konstruktor auf."),
        L("Die Werte stehen in derselben Reihenfolge wie die Parameter: Nummer, Kunde, Netto.", "Die Argumente stehen in derselben Reihenfolge wie die Parameter: Nummer, Kunde, Netto.", "Argumente werden positionsgleich an die Parameter übergeben."),
        L("Mit `r1.netto` liest man das Attribut von r1. Das geht hier, weil main in der Klasse Rechnung steht.", "Mit `r1.netto` liest man das Attribut eines bestimmten Objekts. Das geht hier, weil main in der Klasse Rechnung steht. Andere Klassen dürfen das wegen `private` nicht.", "Der Zugriff `r1.netto` ist nur innerhalb der Klasse zulässig (private); fremde Klassen benötigen dafür später Getter.")])]),
    sec("Objekte in BlueJ per Mausklick", [
      box("tipp", "Rechtsklick auf die Klasse → `new Rechnung(int nummer, String kunde, double netto)` → Werte eintragen (Text in Anführungszeichen) → OK. Das Objekt erscheint unten rot. Doppelklick öffnet den Objektinspektor."),
      ul(["Häufige Fehler: `new` vergessen, Argumente in falscher Reihenfolge, `void` vor dem Konstruktor, `this` vergessen."])])],
  aufgaben: [
    T("A1", 1, "basis", "Begriffe zum Konstruktor", 4, { vh: [1], x: L("Ergänzen Sie die Sätze.", "Ergänzen Sie die Sätze.", "Vervollständigen Sie die Definitionen."), items: [
      fld("a", "a", "Der Bauplan heißt …", { accept: ["Klasse", "die Klasse"] }), fld("b", "b", "Mit dem Schlüsselwort … entsteht ein neues Objekt.", { accept: ["new"] }),
      fld("c", "c", "Die Methode, die beim Erzeugen die Startwerte setzt, heißt …", { accept: ["Konstruktor", "der Konstruktor"] })],
      hints: ["Alle drei Wörter stehen in der Information fett gedruckt."], solution: [p("a) Klasse b) new c) Konstruktor")] }),
    T("A2", 2, "basis", "Objektkarte ausfüllen", 5, { vh: [1], x: L("Im Programm steht: `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Thelen\", 708.0);` Welche Werte hat r3?", "Im Programm steht: `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Thelen\", 708.0);` Welche Werte hat das Objekt r3?", "Bestimmen Sie den Zustand des Objekts r3 nach `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Thelen\", 708.0);`."), items: [
      fld("a", "a", "`nummer` =", { num: 1003 }), fld("b", "b", "`kunde` =", { accept: ["Blumenhaus Thelen", "\"Blumenhaus Thelen\""] }),
      fld("c", "c", "`netto` =", { num: 708 }), fld("d", "d", "`bezahlt` =", { accept: ["false"] })],
      hints: ["Die Argumente kommen der Reihe nach in die Parameter.", "bezahlt steht nicht in der Klammer – was macht der Konstruktor damit?"], solution: [p("nummer 1003, kunde \"Blumenhaus Thelen\", netto 708.0, bezahlt false")] }),
    T("A3", 3, "basis", "Der Konstruktor in BlueJ", 10, { vh: [3, 4], pc: true, produkt: true, x: L("Schreiben Sie den Konstruktor in Ihre Klasse `Rechnung`. Machen Sie mit Rechtsklick die Rechnungen 1001 und 1002 aus Herrn Brandts Liste. Vergleichen Sie im Objektinspektor.", "Ergänzen Sie Ihre Klasse `Rechnung` um den Konstruktor. Erzeugen Sie per Rechtsklick die Rechnungen 1001 und 1002 aus Herrn Brandts Liste und vergleichen Sie im Objektinspektor.", "Implementieren Sie den Konstruktor, instanziieren Sie die Rechnungen 1001 und 1002 interaktiv und vergleichen Sie ihren Zustand im Objektinspektor."), items: [
      codeIt("Ihr Konstruktor:", "", [
        ck("public\\s+Rechnung\\s*\\(\\s*int\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)", "Konstruktorkopf richtig", "Kopf: public Rechnung(int nummer, String kunde, double netto)"),
        ck("this\\.nummer\\s*=", "this.nummer gesetzt", "this.nummer = nummer;"), ck("this\\.bezahlt\\s*=\\s*false", "bezahlt = false", "this.bezahlt = false;")]),
      Object.assign({ id: "d", type: "probe", q: "ByteBach testet Ihren Code:" }, { tests: [{"t": "Rechnung 1001 (Bäckerei Schmitz, 1030.0 Euro) lässt sich erzeugen.", "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);", "objs": {"r1": {"nummer": 1001, "kunde": "Bäckerei Schmitz", "netto": 1030}}}, {"t": "Rechnung 1002 (Zweirad Brenner, 637.5 Euro) hat ihre eigenen Werte.", "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);", "objs": {"r1": {"nummer": 1001}, "r2": {"nummer": 1002, "kunde": "Zweirad Brenner", "netto": 637.5}}}, {"t": "Eine neue Rechnung ist noch nicht bezahlt (`bezahlt` ist `false`).", "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);", "objs": {"r1": {"bezahlt": false}}}] }),
      chk("e", "Außerdem erledigt:", ["Klassendiagramm um den Konstruktor ergänzt"])],
      hints: ["Der Konstruktor steht unter den Attributen und vor main.", "Text beim Erzeugen in Anführungszeichen: \"Bäckerei Schmitz\"."], solution: [code(M05_KON), UML5] }),
    T("A4", 4, "standard", "Fehlersuche", 6, { vh: [4], x: L("Klicken Sie die falschen Zeilen an.", "Klicken Sie die Zeilen mit Fehlern an.", "Identifizieren Sie die vier Fehler."), items: [
      { id: "a", type: "bugs", lines: ["public void Rechnung(int nummer, String kunde, double netto)", "{", "    nummer = nummer;", "    this.kunde = kunde;", "    this.netto = netto;", "    this.bezahlt = \"nein\";", "}", "Rechnung r1 = Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);"], errors: { "1": "kein void beim Konstruktor", "3": "this fehlt", "6": "false statt Text", "8": "new fehlt" } },
      opn("b", null, "Notieren Sie die Korrekturen.", { core: false })],
      hints: ["Vier Fehler: Kopf, Zuweisung, Datentyp, Erzeugen."], solution: [ul(["Zeile 1: ohne `void`", "Zeile 3: `this.nummer = nummer;`", "Zeile 6: `this.bezahlt = false;`", "Zeile 8: `new Rechnung(…)`"])] }),
    T("A5", 5, "standard", "Ausgabe vorhersagen", 5, { vh: [1], x: L("Was steht im Terminal?", "Bestimmen Sie die Ausgabe.", "Bestimmen Sie die Ausgabe und begründen Sie sie."), blocks: [code("Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);\nr2.netto = 700.0;\nSystem.out.println(r1.netto);\nSystem.out.println(r2.netto);\nSystem.out.println(r1.bezahlt);")], items: [{ id: "a", type: "predict", q: "Ausgabe:", lines: ["1030.0", "700.0", "false"] }],
      hints: ["Zeile 3 ändert nur das Objekt r2."], solution: [out("1030.0\n700.0\nfalse"), p("Jedes Objekt hat eigene Attributwerte. Die Änderung an r2 betrifft r1 nicht.")] }),
    T("A6", 6, "standard", "Das Testprogramm für Herrn Brandt", 12, { vh: [3], pc: true, produkt: true, x: L("Schreiben Sie die main-Methode so, wie Herr Brandt testen will: Sie liest einen Nettobetrag ein. Damit macht sie die Rechnung 1001 an die Bäckerei Schmitz. Dazu macht sie die Rechnung 1002 an Zweirad Brenner über 200 Euro. Für beide zeigt sie Nummer, Kunde, Netto und Brutto (auf Cent gerundet).", "Schreiben Sie die main-Methode so, wie Herr Brandt testen will: Sie liest einen Nettobetrag ein und erzeugt damit die Rechnung 1001 an die Bäckerei Schmitz. Außerdem erzeugt sie die Rechnung 1002 an Zweirad Brenner über 200 Euro. Für beide zeigt sie Nummer, Kunde, Netto und Brutto (auf Cent gerundet) an.", "Implementieren Sie das Testprogramm für die Abnahme: Eingabe eines Nettobetrags, Instanziierung der Rechnungen 1001 (Bäckerei Schmitz, eingegebener Betrag) und 1002 (Zweirad Brenner, 200 €), Ausgabe aller Daten inklusive gerundetem Bruttobetrag."), items: [
      codeIt("Ihre Klasse Rechnung:", "", [
        ck("nextDouble\\s*\\(\\s*\\)", "Nettobetrag wird eingelesen", "Lesen Sie den Nettobetrag mit nextDouble() ein."),
        ck("new\\s+Rechnung\\s*\\([^)]*\\)[\\s\\S]*new\\s+Rechnung\\s*\\(", "zwei Rechnungen erzeugt", "Erzeugen Sie zwei Rechnungen mit new."),
        ck("\\.netto\\s*\\*\\s*1\\.19", "Brutto aus dem Objekt berechnet", "Brutto: r1.netto * 1.19")], { out: M05_OUT })],
      hints: ["Kombinieren Sie das Scanner-Programm aus Stunde 4 mit dem Konstruktor.", "Für die Ausgabe: r1.nummer, r1.kunde, r1.netto."], solution: [code(M05_PROG, "Rechnung.java", M05_OUT)] }),
    T("A7", 7, "experte", "Ein zweiter Konstruktor (Überladen)", 7, { vh: [3], x: L("Manchmal ist der Betrag noch nicht klar. Schreiben Sie einen zweiten Konstruktor. Er bekommt nur Nummer und Kunde und setzt netto auf 0.0.", "Manchmal steht der Betrag einer Rechnung noch nicht fest. Ergänzen Sie einen zweiten Konstruktor, der nur Nummer und Kunde bekommt und netto auf 0.0 setzt.", "Überladen Sie den Konstruktor: Eine zweite Variante erhält nur Nummer und Kunde und initialisiert netto mit 0.0."), items: [
      opn("a", "a", "Ihr zweiter Konstruktor:"), opn("b", "b", "Woran erkennt Java, welcher Konstruktor gemeint ist?")],
      hints: ["Zwei Konstruktoren dürfen gleich heißen, wenn ihre Parameter verschieden sind. Das nennt man **Überladen**."], solution: [code("public Rechnung(int nummer, String kunde)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = 0.0;\n    this.bezahlt = false;\n}"), p("b) An der Anzahl, der Reihenfolge und den Datentypen der Argumente (Signatur). Mehrere Konstruktoren mit verschiedenen Parameterlisten nennt man **überladen**.")] }),
    T("A8", 8, "experte", "Was passiert ohne this?", 5, { vh: [5], x: L("Lesen Sie den Konstruktor.", "Untersuchen Sie diesen Konstruktor.", "Analysieren Sie den Konstruktor."), blocks: [code("public Rechnung(int nummer, String kunde, double netto)\n{\n    nummer = nummer;\n    kunde = kunde;\n    netto = netto;\n}")], items: [
      opn("a", "a", "Welche Werte zeigt der Objektinspektor nach `new Rechnung(1001, \"Kiosk Ecke\", 50.0)`?"), opn("b", "b", "Erklären Sie, warum.")],
      hints: ["Ohne this meint Java mit nummer den Parameter, nicht das Attribut."], solution: [p("a) nummer 0, kunde null, netto 0.0, bezahlt false. b) Ohne this wird der Parameter sich selbst zugewiesen (er verdeckt das Attribut); die Attribute behalten ihre Standardwerte.")] })],
  quiz: [
    mq("Wie heißt der Konstruktor der Klasse Rechnung?", ["Rechnung", "new", "konstruktor", "main"], 0, "Gleicher Name wie die Klasse."),
    mq("Was steht vor dem Namen eines Konstruktors?", ["nur public", "public void", "public static", "public int"], 0, "Ein Konstruktor hat keinen Rückgabetyp."),
    mq("Was macht `new Rechnung(1004, \"Getränke Quelle\", 300.0)`?", ["Es erzeugt ein neues Objekt mit diesen Werten.", "Es ändert die Klasse.", "Es gibt die Rechnung aus.", "Es löscht Rechnung 1004."], 0, "new erzeugt ein Objekt und ruft den Konstruktor auf."),
    mq("Wozu dient `this.netto = netto;`?", ["Der Parameter wird im Attribut gespeichert.", "netto wird verdoppelt.", "netto wird ausgegeben.", "Es ist ein Vergleich."], 0, "this.netto ist das Attribut.")],
  reflexion: { q: "Herr Brandt fragt: „Warum ist es mit dem Konstruktor sicherer als vorher?“ Antworten Sie ihm.", a: "Weil jede Rechnung schon beim Erzeugen alle Werte bekommt und automatisch als nicht bezahlt startet. Man kann nichts mehr vergessen." }
}, LK("Die Lernenden implementieren den Konstruktor der Klasse Rechnung, notieren ihn im Klassendiagramm, erzeugen mehrere Objekte und schreiben das Testprogramm, das Herr Brandt bei der Abnahme nutzt.",
  ablaufK(false, "Rechnungsliste November: Was ist gleich, was verschieden?", "Konstruktor, new, Konstruktor im Klassendiagramm, Objekte per Mausklick, Objektinspektor am Beamer.", "Aufgaben 1–6; 3 und 6 am Rechner. Aufgabe 6 ist das Testprogramm für die Abnahme.", "Aufgabe 6 vorstellen, Fehler der Stunde (this vergessen), Blitzcheck, Exit-Ticket. Hinweis auf die Abnahme in der nächsten Stunde."),
  "void vor dem Konstruktor. this vergessen (Werte bleiben 0/null). new vergessen. Argumente in falscher Reihenfolge. Text beim Erzeugen per Mausklick ohne Anführungszeichen. „Wo ist new Rechnung()?“ – der Standardkonstruktor entfällt."));
console.log("Reihe 1 geschrieben.");
