/* Erzeugt die Abnahme-Blätter 12.1-A1 … A4 und 12.2-A5 … A7 (Inhalte und Lehrkraft-Hinweise).
   Aufruf: node tools/make_abnahme.js */
const fs = require("fs"), path = require("path");
const OUT = path.join(__dirname, "..", "src", "data");
global.window = {};
require("../src/data/auto/12.2-E06.js");
const M06 = JSON.parse(JSON.stringify(window.CONTENT["12.2-E06"]));

const ABLAUF = [{ k: "E", l: "Code des Tages", m: 5 }, { k: "I", l: "Ablauf der Abnahme", m: 10 }, { k: "A", l: "Abnahme im Rollenspiel", m: 55 }, { k: "V", l: "Übergabe im Plenum", m: 12 }, { k: "R", l: "Mängelliste und Reflexion", m: 8 }];
function lk(ziel, stolper, extra) {
  return { ziel: ziel,
    ablauf: [
      { l: "Code des Tages", m: 5, so: "Partnerarbeit", x: "Ein früheres Thema wiederholen und erklären." },
      { l: "Ablauf der Abnahme", m: 10, so: "Plenum", x: "Checkliste „Fertig ist es, wenn …“ zeigen. Ablauf an die Tafel: testen – Mängel notieren – übergeben – Rückfragen beantworten – nachbessern. Klarstellen: Die Abnahme ist keine Klassenarbeit und gibt keine Note." },
      { l: "Abnahme im Rollenspiel", m: 55, so: "Partnerarbeit: Entwickler/in und Auftraggeber/in", x: "Aufgaben 1 bis 5. Nach jedem Abschnitt Rollen tauschen. Die Lehrkraft spielt bei zwei oder drei Paaren kurz den Auftraggeber und stellt eine Rückfrage aus Aufgabe 5." + (extra || "") },
      { l: "Übergabe im Plenum", m: 12, so: "Plenum", x: "Ein Paar übergibt sein Produkt am Beamer an den „Auftraggeber“ (Lehrkraft). Die anderen prüfen mit der Checkliste. Fehler der Stunde besprechen." },
      { l: "Mängelliste und Reflexion", m: 8, so: "Einzelarbeit", x: "Jede und jeder notiert, was bis zur nächsten Reihe nachgearbeitet wird. Exit-Ticket." }],
    kopien: "Keine. Wer mag, druckt die Checkliste über „Drucken“.",
    vorbereitung: "Beamer. Der Code des Produkts steht in ByteBach schon bereit (die Lernenden können auch ihren eigenen Stand nutzen).",
    stolpersteine: stolper, qa: [] };
}
const ENTWURF_ABL = [
  "**Testen:** Lesen Sie die Checkliste „Fertig ist es, wenn …“ vorher und haken Sie am Ende ab.",
  "**Entwerfen:** Erstellen Sie aus der Beschreibung Schritt für Schritt das ER-Modell und das Relationenmodell – genau wie in der Reihe.",
  "**Prüfen:** Kontrollieren Sie jede Tabelle mit den drei Normalformen.",
  "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Ihr Entwurf redundanzfrei und konsistent ist.",
  "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."];
function abl(java) {
  return { title: "So läuft die Abnahme",
    blocks: [
      { t: "p", x: "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten." },
      { t: "ol", items: java === "entwurf" ? ENTWURF_ABL : java ? [
        "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch. Notieren Sie, was fehlt.",
        "**Testlauf:** Sagen Sie vorher, was das Programm ausgibt, und rechnen Sie nach, ob es stimmt.",
        "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für die Buchhaltung.",
        "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
        "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie oder setzen Sie einen Änderungswunsch um."] : [
        "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch.",
        "**Ausführen und prüfen:** Jeder Testfall ist eine SQL-Anweisung. ▶ Prüfen zeigt, ob das Ergebnis stimmt.",
        "**Übergeben:** Erklären Sie Ihre Anweisungen dem Auftraggeber in ganzen Sätzen.",
        "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
        "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."] },
      { t: "box", kind: "tipp", x: "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft das Produkt gegen die vereinbarten Anforderungen und bestätigt die Übergabe im **Abnahmeprotokoll**. Offene Mängel werden mit einem Termin nachgebessert." },
      { t: "box", kind: "merke", x: "**Rollenspiel:** Eine Person ist Entwickler/in und stellt das Produkt vor. Die andere spielt den Auftraggeber, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen." }] };
}
function checkTask(list, nr, art) {
  return { id: "A" + nr, nr: String(nr), tier: "basis", title: "Testen mit der Checkliste", min: 8, vh: [4], afb: "I",
    x: "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.",
    items: [{ id: "a", type: "check", q: "Fertig ist es, wenn …", list: list }, { id: "b", type: "open", q: "Mängelliste: Was fehlt oder funktioniert noch nicht?", ph: "– …", core: false }],
    hints: art === "entwurf" ? ["Prüfen heißt: Jeden Punkt an Ihrem Entwurf nachweisen – zeigen Sie auf die Stelle, die ihn erfüllt.", "Gehen Sie die Situation Satz für Satz durch: Ist jedes wichtige Nomen ein Entitätstyp oder ein Attribut geworden?"]
      : art === "sql" ? ["Testen heißt: ausprobieren und Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.", "Führen Sie jede Anweisung im SQL-Labor aus und vergleichen Sie das Ergebnis mit dem Datenblatt."]
      : ["Testen heißt: ausprobieren und Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.", "Führen Sie das Testprogramm mit ▶ Ausführen aus. Unter dem Code sehen Sie dann alle Objekte mit ihren Attributwerten."],
    solution: [{ t: "p", x: "Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein." }] };
}
const BILDER_NEU = {"12.1-A1": {"id": "IMG-12.1-A1-01", "alt": "Eine Auszubildende zeigt einem Buchhalter mit Checkliste ihr Programm am Laptop.", "cap": "Abnahme: Der Auftraggeber prüft die Klasse Rechnung.", "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Besprechungsecke in einem kleinen Softwarehaus. Eine Auszubildende sitzt am Laptop und zeigt auf den Bildschirm. Auf dem Bildschirm ist abstrakt ein Bauplan (blaues Rasterblatt) zu sehen, aus dem drei gleich aufgebaute Karteikarten mit unterschiedlichen Farbstreifen entstehen (Bauplan und Exemplare). Neben ihr sitzt ein Buchhalter mittleren Alters mit Klemmbrett; auf seiner Checkliste sind Kästchen mit grünen Häkchen-Symbolen. Stimmung: konzentriert, freundlich, wie bei einer echten Übergabe an einen Kunden. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."}, "12.1-A2": {"id": "IMG-12.1-A2-01", "alt": "Ein Auszubildender erklärt einem Buchhalter eine Rechnungskarte mit Zahnrad und Vorhängeschloss.", "cap": "Abnahme: Rechnet die Rechnung richtig, und ist der Betrag geschützt?", "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Ein Auszubildender und ein Buchhalter stehen vor einem großen Bildschirm an der Wand. Darauf ist eine stilisierte Rechnungskarte zu sehen, an der ein kleines Zahnrad (sie rechnet selbst) und ein Vorhängeschloss (der Betrag ist geschützt) befestigt sind. Ein Pfeil führt in die Karte hinein und einer heraus. Der Buchhalter hält ein Klemmbrett mit Häkchen-Symbolen und hebt anerkennend den Daumen, der Auszubildende erklärt mit offener Handgeste. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."}, "12.1-A3": {"id": "IMG-12.1-A3-01", "alt": "Ein Buchhalter und eine Auszubildende testen ein Menü, das sich im Kreis wiederholt.", "cap": "Abnahme: Rabattstaffel und Menü werden mit Grenzwerten getestet.", "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Eine Auszubildende und ein Buchhalter sitzen nebeneinander am Bildschirm. Auf dem Bildschirm sind drei große runde Menü-Knöpfe mit Symbolen zu sehen: ein Preisschild, ein Kalender, eine Tür. Ein kreisförmiger Pfeil um die Knöpfe zeigt, dass das Menü immer wiederkommt. Vor dem Bildschirm liegt ein langes Lineal mit zwei farbigen Markierungen (Grenzen), an die die Auszubildende eine kleine Lupe hält. Der Buchhalter hakt auf seinem Klemmbrett etwas ab. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."}, "12.1-A4": {"id": "IMG-12.1-A4-01", "alt": "Eine Auszubildende findet mit einer Lupe eine Rechnung in einer langen Reihe von Rechnungskarten.", "cap": "Abnahme: Die Rechnungsliste summiert und findet jede Rechnung.", "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Über einen langen Schreibtisch läuft eine Reihe gleich aussehender Rechnungskarten, wie auf einem Förderband. Eine Auszubildende hält eine große Lupe über eine Karte, die dadurch hervorgehoben leuchtet. Am Ende der Reihe sammelt eine Ablageschale alle Karten zu einem ordentlichen Stapel (die Summe). Ein Buchhalter mit Klemmbrett steht daneben und lächelt zufrieden. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."}, "12.2-A6": {"id": "IMG-12.2-A6-01", "alt": "Ein Datenbankentwickler und ein Auszubildender prüfen eine Datenbank mit einer Checkliste.", "cap": "Abnahme: Jeder Testfall wird an der Datenbank geprüft.", "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In einem Büro mit Serverschrank im Hintergrund stehen ein Datenbankentwickler und ein Auszubildender vor einem großen Bildschirm. Darauf ist ein stilisierter Datenbank-Zylinder zu sehen, aus dem drei kleine Tabellen-Raster herausragen. Daneben schwebt eine Checkliste mit mehreren grünen Häkchen und einem roten Kreuz. Der Auszubildende tippt auf einer Tastatur, der Entwickler zeigt auf das rote Kreuz (ein Testfall muss noch nachgebessert werden). Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."}, "12.2-A7": {"id": "IMG-12.2-A7-01", "alt": "Eine Auszubildende stellt der Geschäftsführerin einen Bericht mit Diagrammen vor.", "cap": "Abnahme: Die Geschäftsführerin prüft den Monatsbericht.", "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Ein helles Chefbüro. Eine Geschäftsführerin sitzt am Schreibtisch und betrachtet aufmerksam einen ausgedruckten Bericht mit einem Balkendiagramm und einem Kreisdiagramm (ohne Beschriftung). Eine Auszubildende steht daneben und erklärt mit Handgeste. Hinter ihr ist auf einem Bildschirm ein Datenbank-Zylinder zu sehen, aus dem Pfeile in die Diagramme fließen. Stimmung: professionell, freundlich, ein wichtiger Termin. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."}};
const SKIP = ["12.1-A2", "12.1-A3", "12.1-A4", "12.2-A5", "12.2-A6", "12.2-A7"]; // werden in tools/reihen/*.js erzeugt
function write(id, content, lkData) {
  if (SKIP.indexOf(id) >= 0) return;
  if (BILDER_NEU[id]) content.bild = BILDER_NEU[id];
  fs.writeFileSync(path.join(OUT, id + ".js"), "/* " + id + " – Abnahme (erzeugt mit tools/make_abnahme.js) */\nwindow.CONTENT = window.CONTENT || {};\nwindow.CONTENT[\"" + id + "\"] = " + JSON.stringify(content, null, 1) + ";\n");
  fs.writeFileSync(path.join(OUT, id + ".lk.js"), "/* " + id + " – Hinweise für die Lehrkraft */\nwindow.LEHRKRAFT = window.LEHRKRAFT || {};\nwindow.LEHRKRAFT[\"" + id + "\"] = " + JSON.stringify(lkData, null, 1) + ";\n");
}
function quiz(list) { return list.map(q => ({ type: "mc", q: q[0], opts: q[1], a: [q[2]], expl: q[3] })); }
const REFL = { q: "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?", a: "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten." };

/* ---------------- 12.1-A1: Klasse Rechnung ---------------- */
const R1_KLASSE = "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n}";
write("12.1-A1", {
  situation: "Abnahme: Herr Brandt testet die Klasse Rechnung.",
  ziel: "Sie weisen nach, dass die Klasse Rechnung alles kann, was vereinbart war, und übergeben sie mit Erklärungen an Herrn Brandt.",
  ablauf: ABLAUF,
  ichkann: ["Ich kann eine Klasse mit Attributen und Konstruktor erklären.", "Ich kann erklären, wie aus einer Klasse Objekte entstehen.", "Ich kann die Ausgabe eines Programms mit Rechenweg bestimmen."],
  begriffe: ["Klasse", "Objekt", "Attribut", "Konstruktor", "Datentyp"],
  info: [abl(true), { title: "Das Produkt: Klasse Rechnung", blocks: [
    { t: "code", title: "Rechnung.java (Klasse mit Testprogramm)", code: R1_KLASSE, lines: true },
    { t: "p", x: "Ihr eigener Code darf anders aussehen. Erklären Sie dann Ihren Code, und nutzen Sie diesen hier zum Vergleichen." }] }],
  aufgaben: [
    checkTask(["Es gibt ein Klassendiagramm der Klasse Rechnung.", "Die Klasse speichert Nummer, Kunde, Nettobetrag und ob bezahlt ist – alle Attribute sind private.", "Der Konstruktor setzt alle Werte; eine neue Rechnung ist noch nicht bezahlt.", "Das Testprogramm (main) zeigt für jede Rechnung Nummer, Kunde, Netto und Brutto.", "Der Nettobetrag lässt sich über die Tastatur eingeben.", "Zwei Rechnungen sind zwei Objekte mit eigenen Werten (in der Objektansicht geprüft)."], 1),
    { id: "A2", nr: "2", tier: "basis", title: "Übergabe: den Code erklären", min: 12, vh: [4], afb: "I", pa: true,
      x: "Herr Brandt möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen. Nutzen Sie die Zeilennummern im Code oben.",
      items: [
        { id: "a", type: "open", lbl: "a", q: "Erklären Sie die Zeilen 3 bis 8: Klasse und Attribute (Sichtbarkeit, Datentyp, Name)." },
        { id: "b", type: "open", lbl: "b", q: "Erklären Sie den Konstruktor (Zeilen 10 bis 16). Wozu dient `this`?" },
        { id: "c", type: "open", lbl: "c", q: "Erklären Sie im Testprogramm (main) die Zeilen 20 bis 24." }],
      hints: ["Benutzen Sie die Fachbegriffe: Klasse, Attribut, Datentyp, private, Konstruktor, Parameter, Objekt.", "Satzanfänge: „In Zeile … wird … deklariert.“ – „Der Konstruktor bekommt … und speichert …“ – „Mit new wird …“"],
      solution: [{ t: "ul", items: ["a) Zeile 3 legt die öffentliche Klasse Rechnung an. Zeilen 5 bis 8 deklarieren vier private Attribute: nummer (ganze Zahl, int), kunde (Text, String), netto (Kommazahl, double), bezahlt (wahr/falsch, boolean). private heißt: nur innerhalb der Klasse sichtbar.", "b) Der Konstruktor heißt wie die Klasse und hat keinen Rückgabetyp. Er bekommt drei Parameter und speichert sie in den Attributen. `this.nummer` ist das Attribut des Objekts, `nummer` der Parameter. `bezahlt` wird immer auf `false` gesetzt.", "c) Zeile 20 erzeugt einen Scanner, der die Tastatur liest. Zeile 21 fordert zur Eingabe auf, Zeile 22 liest eine Kommazahl und speichert sie in eingabe. Zeilen 23 und 24 erzeugen mit new zwei Objekte der Klasse Rechnung; dabei wird jeweils der Konstruktor mit Nummer, Kunde und Nettobetrag aufgerufen. Jedes Objekt hat eigene Attributwerte."] }] },
    { id: "A3", nr: "3", tier: "standard", title: "Testlauf: Ausgabe vorhersagen und nachrechnen", min: 8, vh: [4], afb: "II",
      x: "Die Benutzerin tippt **100** ein. Notieren Sie nur die Zeilen, die das Programm ausgibt.",
      items: [{ id: "a", type: "predict", q: "Ausgabe:", lines: ["Nettobetrag:", "Rechnung 1001 an Bäckerei Schmitz", "Netto: 100.0 Euro", "Brutto: 119.0 Euro", "Rechnung 1002 an Zweirad Brenner", "Netto: 200.0 Euro", "Brutto: 238.0 Euro"] },
        { id: "b", type: "open", q: "Rechenweg für die beiden Bruttobeträge:", core: false }],
      hints: ["Zuerst erscheint die Aufforderung. Dann gibt main für jede der beiden Rechnungen drei Zeilen aus.", "Brutto = netto · 1.19. Java schreibt Kommazahlen mit Punkt und mindestens einer Nachkommastelle."],
      solution: [{ t: "out", x: "Nettobetrag:\nRechnung 1001 an Bäckerei Schmitz\nNetto: 100.0 Euro\nBrutto: 119.0 Euro\nRechnung 1002 an Zweirad Brenner\nNetto: 200.0 Euro\nBrutto: 238.0 Euro" }, { t: "p", x: "100.0 · 1.19 = 119.0 und 200.0 · 1.19 = 238.0." }] },
    { id: "A4", nr: "4", tier: "standard", title: "Kurzanleitung für den Auftraggeber", min: 5, vh: [5], afb: "II",
      items: [{ id: "a", type: "open", q: "Schreiben Sie für Herrn Brandt in zwei bis drei Sätzen, wann und wie er das Programm nutzt." }],
      hints: ["Denken Sie an Herrn Brandt aus der Buchhaltung."],
      solution: [{ t: "p", x: "Zum Beispiel: Herr Brandt aus der Buchhaltung erstellt nach einem Auftrag eine Rechnung. Er gibt den Nettobetrag ein, das Programm zeigt die Rechnung mit Bruttobetrag an. So entfallen Rechenfehler beim Bruttobetrag." }] },
    { id: "A5", nr: "5", tier: "standard", title: "Rückfragen von Herrn Brandt", min: 8, vh: [5], afb: "III",
      items: [
        { id: "a", type: "open", lbl: "a", q: "Warum sind die Attribute private?" },
        { id: "b", type: "open", lbl: "b", q: "Warum ist bezahlt kein Parameter des Konstruktors, sondern wird auf false gesetzt?" }],
      hints: ["Wer darf die Werte einer Rechnung ändern? Was könnte sonst passieren?", "Ist eine neu erstellte Rechnung schon bezahlt?"],
      solution: [{ t: "ul", items: ["a) Von außen soll niemand die Werte direkt ändern können, zum Beispiel einen negativen Betrag eintragen. Das nennt man Datenkapselung.", "b) Eine neue Rechnung ist nie schon bezahlt. Deshalb muss man den Wert nicht übergeben, und ein Fehler beim Aufruf ist ausgeschlossen."] }] },
    { id: "A6", nr: "6", tier: "experte", title: "Änderungswunsch: Rechnungsdatum", min: 10, vh: [3], afb: "II", pc: true,
      x: "Herr Brandt möchte zusätzlich das Rechnungsdatum (als Text, z. B. \"12.01.2027\") speichern und anzeigen.",
      items: [{ id: "c", type: "code", q: "Ergänzen Sie Attribut, Konstruktor und die Ausgabe im Testprogramm.", starter: R1_KLASSE, out: "Rechnung 1001 an Bäckerei Schmitz vom 12.01.2027\nNetto: 100.0 Euro\nBrutto: 119.0 Euro",
        checks: [
          { re: "private\\s+String\\s+datum\\s*;", ok: "Attribut datum", bad: "Deklarieren Sie: private String datum;" },
          { re: "Rechnung\\s*\\([^)]*String\\s+datum", ok: "Parameter datum im Konstruktor", bad: "Ergänzen Sie den Konstruktor um den Parameter String datum" },
          { re: "this\\.datum\\s*=\\s*datum", ok: "datum wird gespeichert", bad: "Speichern Sie: this.datum = datum;" },
          { re: "println\\s*\\([^;]*datum", ok: "datum wird angezeigt", bad: "Geben Sie das Datum in main aus: r1.datum" }] }],
      hints: ["Drei Stellen: Attribut, Konstruktor (Parameter und Zuweisung), Ausgabe.", "Die beiden Aufrufe mit new in main brauchen danach ein viertes Argument."],
      solution: [{ t: "p", x: "Attribut `private String datum;`, Konstruktor `public Rechnung(int nummer, String kunde, double netto, String datum)` mit `this.datum = datum;`, in main: `System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde + \" vom \" + r1.datum);`. Die Aufrufe mit new brauchen das Datum als viertes Argument." }] }],
  quiz: quiz([
    ["Was passiert bei `new Rechnung(1003, \"Kiosk Ecke\", 50.0)`?", ["Ein Objekt entsteht, der Konstruktor speichert die Werte.", "Eine neue Klasse wird angelegt.", "Die Rechnung wird sofort angezeigt.", "Die Klasse Rechnung wird geändert."], 0, "new erzeugt ein Objekt und ruft den Konstruktor auf. Angezeigt wird erst mit println."],
    ["Wozu dient `this.netto = netto;`?", ["Der Parameter wird im Attribut des Objekts gespeichert.", "netto wird verdoppelt.", "netto wird ausgegeben.", "Eine neue Variable wird angelegt."], 0, "this.netto ist das Attribut, netto der Parameter."],
    ["Welcher Datentyp passt zu bezahlt?", ["int", "double", "String", "boolean"], 3, "Ja oder nein: boolean."]]),
  reflexion: REFL
}, lk("Die Lernenden weisen nach, dass die Klasse Rechnung die vereinbarten Anforderungen erfüllt, und erklären den Code im Rahmen der Abnahme durch den Auftraggeber.", "Lernende lesen den Code vor, statt ihn zu erklären. Gegenmittel: Satzanfänge an die Tafel („In Zeile … wird …, weil …“). Brutto wird mit Komma statt Punkt notiert. this wird als „das hier“ umschrieben statt als Verweis auf das Objekt."));

/* ---------------- 12.1-A2: Die Rechnung rechnet ---------------- */
const R2_KLASSE = "public class Rechnung {\n    private int nummer;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, double netto) {\n        this.nummer = nummer;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public double getNetto() {\n        return netto;\n    }\n\n    public void setNetto(double netto) {\n        if (netto > 0) {\n            this.netto = netto;\n        }\n    }\n\n    public double berechneBrutto() {\n        return netto * 1.19;\n    }\n\n    public double berechneRabatt(double prozent) {\n        return netto * prozent / 100;\n    }\n\n    public void bezahlen() {\n        bezahlt = true;\n    }\n}";
const R2_MAIN = "public class Test {\n    public static void main(String[] args) {\n        Rechnung r = new Rechnung(1001, 200.0);\n        r.setNetto(-50.0);\n        System.out.println(\"Netto: \" + r.getNetto());\n        System.out.println(\"Brutto: \" + r.berechneBrutto());\n        r.setNetto(500.0);\n        System.out.println(\"Rabatt: \" + r.berechneRabatt(3.0));\n    }\n}";
write("12.1-A2", {
  situation: "Abnahme: Herr Brandt testet die rechnende Rechnung.",
  ziel: "Sie weisen nach, dass die Methoden der Klasse Rechnung richtig rechnen und den Betrag schützen, und übergeben ihn mit Erklärungen an Herrn Brandt.",
  ablauf: ABLAUF,
  ichkann: ["Ich kann Methoden mit und ohne Rückgabewert unterscheiden und erklären.", "Ich kann Parameter und Argumente an einem Aufruf zeigen.", "Ich kann erklären, warum ein Setter den Wert prüft."],
  begriffe: ["Methodenkopf", "Parameter", "Argument", "Rückgabewert", "Datenkapselung"],
  info: [abl(true), { title: "Das Produkt: Klasse Rechnung mit Methoden", blocks: [
    { t: "code", title: "Rechnung.java", code: R2_KLASSE, lines: true },
    { t: "code", title: "Test.java", code: R2_MAIN, lines: true }] }],
  aufgaben: [
    checkTask(["Wiederkehrende Ausgaben stehen in einer eigenen Methode.", "berechneBrutto() liefert den Bruttobetrag für jeden Nettobetrag.", "berechneRabatt(prozent) liefert den Rabatt für jeden Prozentsatz.", "Der Nettobetrag ist private und lässt sich nur über setNetto ändern.", "setNetto lehnt Beträge ab, die nicht größer als 0 sind.", "bezahlen() setzt die Rechnung auf bezahlt."], 1),
    { id: "A2", nr: "2", tier: "basis", title: "Übergabe: den Code erklären", min: 12, vh: [4], afb: "I", pa: true,
      x: "Herr Brandt möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen. Nutzen Sie die Zeilennummern.",
      items: [
        { id: "a", type: "open", lbl: "a", q: "Erklären Sie getNetto und setNetto (Zeilen 12 bis 20)." },
        { id: "b", type: "open", lbl: "b", q: "Vergleichen Sie die Methodenköpfe von berechneBrutto und bezahlen. Was bedeuten double und void?" },
        { id: "c", type: "open", lbl: "c", q: "Was ist bei `r.berechneRabatt(3.0)` der Parameter, was das Argument, was der Rückgabewert?" }],
      hints: ["Fachbegriffe: Getter, Setter, Rückgabetyp, Rückgabewert, Parameter, Argument, void.", "Satzanfang: „Die Methode … bekommt …, prüft …, und liefert …“"],
      solution: [{ t: "ul", items: ["a) getNetto ist ein Getter: Er liefert den Wert des privaten Attributs netto zurück. setNetto ist ein Setter: Er bekommt einen neuen Betrag als Parameter und speichert ihn nur, wenn er größer als 0 ist.", "b) berechneBrutto hat den Rückgabetyp double: Sie liefert eine Kommazahl zurück (return). bezahlen hat void: Sie gibt nichts zurück, sondern ändert nur das Attribut bezahlt.", "c) Parameter: `double prozent` im Methodenkopf. Argument: `3.0` beim Aufruf. Rückgabewert: `netto * prozent / 100`, hier 15.0."] }] },
    { id: "A3", nr: "3", tier: "standard", title: "Testlauf: Ausgabe vorhersagen und nachrechnen", min: 8, vh: [4], afb: "II",
      x: "Bestimmen Sie die Ausgabe von Test.java.",
      items: [{ id: "a", type: "predict", q: "Ausgabe:", lines: ["Netto: 200.0", "Brutto: 238.0", "Rabatt: 15.0"] }, { id: "b", type: "open", q: "Rechenweg, besonders zu Zeile 4:", core: false }],
      hints: ["Zeile 4: −50.0 ist nicht größer als 0. Was macht setNetto dann?", "Brutto: 200.0 · 1.19. Rabatt nach setNetto(500.0): 500.0 · 3.0 / 100."],
      solution: [{ t: "out", x: "Netto: 200.0\nBrutto: 238.0\nRabatt: 15.0" }, { t: "p", x: "setNetto(-50.0) ändert nichts, weil −50.0 nicht größer als 0 ist. 200.0 · 1.19 = 238.0. Danach netto = 500.0, also 500.0 · 3.0 / 100 = 15.0." }] },
    { id: "A4", nr: "4", tier: "standard", title: "Kurzanleitung für den Auftraggeber", min: 5, vh: [5], afb: "II",
      items: [{ id: "a", type: "open", q: "Schreiben Sie für Herrn Brandt in zwei bis drei Sätzen, wann und wie er berechneRabatt und setNetto nutzt." }],
      hints: ["Wann gibt die Buchhaltung Rabatt? Wann wird ein Betrag nachträglich geändert?"],
      solution: [{ t: "p", x: "Zum Beispiel: Ein Stammkunde bekommt 3 Prozent Rabatt. Herr Brandt ruft berechneRabatt(3.0) auf und sieht den Rabatt in Euro. Wurde der Auftrag erweitert, ändert er mit setNetto den Betrag; ein Tippfehler mit Minuszeichen wird dabei abgefangen." }] },
    { id: "A5", nr: "5", tier: "standard", title: "Rückfragen von Herrn Brandt", min: 8, vh: [5], afb: "III",
      items: [
        { id: "a", type: "open", lbl: "a", q: "Warum gibt es für netto einen Setter, für bezahlt aber nur die Methode bezahlen()?" },
        { id: "b", type: "open", lbl: "b", q: "Ein Kollege schlägt vor, netto public zu machen, dann bräuchte man keine Getter und Setter. Nehmen Sie Stellung." }],
      hints: ["Darf eine bezahlte Rechnung wieder unbezahlt werden?", "Was könnte bei public jeder in netto schreiben?"],
      solution: [{ t: "ul", items: ["a) Eine Rechnung soll nur bezahlt werden können, nicht wieder unbezahlt. Ein Setter würde beides erlauben. bezahlen() erlaubt nur die sinnvolle Änderung.", "b) Dagegen: Mit public könnte jeder einen negativen Betrag eintragen; die Prüfung im Setter wäre umgangen (Datenkapselung). Die paar Zeilen für Getter und Setter lohnen sich."] }] },
    { id: "A6", nr: "6", tier: "experte", title: "Änderungswunsch: Endbetrag", min: 10, vh: [3], afb: "II", pc: true,
      x: "Ergänzen Sie eine Methode `berechneEndbetrag(double prozent)`: Sie zieht den Rabatt vom Nettobetrag ab und gibt davon den Bruttobetrag zurück. Ergänzen Sie außerdem einen Getter für bezahlt.",
      items: [{ id: "c", type: "code", q: "Ihre Methoden:", starter: "    public double berechneEndbetrag(double prozent) {\n\n    }\n", out: "r.berechneEndbetrag(3.0) bei netto = 500.0 liefert 577.15",
        checks: [
          { re: "public\\s+double\\s+berechneEndbetrag\\s*\\(\\s*double\\s+\\w+\\s*\\)", ok: "Methodenkopf passt", bad: "Methodenkopf: public double berechneEndbetrag(double prozent)" },
          { re: "berechneRabatt\\s*\\(\\s*\\w+\\s*\\)", ok: "berechneRabatt wird wiederverwendet", bad: "Nutzen Sie berechneRabatt(prozent) statt neu zu rechnen" },
          { re: "return\\s+[^;]+;", ok: "return vorhanden", bad: "Die Methode braucht return" },
          { re: "public\\s+boolean\\s+(get|is)Bezahlt\\s*\\(\\s*\\)", ok: "Getter für bezahlt", bad: "Getter: public boolean getBezahlt()" }] }],
      hints: ["(netto − Rabatt) · 1.19", "`return (netto - berechneRabatt(prozent)) * 1.19;`"],
      solution: [{ t: "code", code: "public double berechneEndbetrag(double prozent) {\n    return (netto - berechneRabatt(prozent)) * 1.19;\n}\n\npublic boolean getBezahlt() {\n    return bezahlt;\n}" }] }],
  quiz: quiz([
    ["Was bedeutet `void` im Methodenkopf?", ["Die Methode gibt nichts zurück.", "Die Methode hat keine Parameter.", "Die Methode ist privat.", "Die Methode gibt 0 zurück."], 0, "void: kein Rückgabewert."],
    ["`r.setNetto(0.0);` – was passiert mit netto?", ["netto wird 0.0.", "netto bleibt unverändert.", "Das Programm stürzt ab.", "netto wird negativ."], 1, "0.0 ist nicht größer als 0, der Setter lehnt ab."],
    ["Was ist bei `berechneRabatt(3.0)` das Argument?", ["prozent", "3.0", "double", "der Rabatt"], 1, "Das Argument ist der Wert beim Aufruf."]]),
  reflexion: REFL
}, lk("Die Lernenden weisen nach, dass Methoden, Getter und Setter der Klasse Rechnung richtig arbeiten, und erklären sie im Rahmen der Abnahme durch den Auftraggeber.", "Rückgabewert und Ausgabe werden verwechselt („die Methode gibt 238 aus“). Bei setNetto(-50.0) wird erwartet, dass netto −50.0 wird. Parameter und Argument werden vertauscht."));

/* ---------------- 12.1-A3: Rabattrechner mit Menü ---------------- */
const R3_CODE = "import java.util.Scanner;\n\npublic class Rabattrechner {\n\n    public static double berechneRabatt(double betrag) {\n        if (betrag >= 5000) {\n            return betrag * 5 / 100;\n        } else if (betrag >= 1000) {\n            return betrag * 3 / 100;\n        } else {\n            return 0;\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int auswahl;\n        do {\n            System.out.println(\"1 = Rabatt berechnen, 2 = Ratenplan, 0 = Beenden\");\n            auswahl = sc.nextInt();\n            switch (auswahl) {\n                case 1:\n                    System.out.println(\"Betrag:\");\n                    double betrag = sc.nextDouble();\n                    System.out.println(\"Rabatt: \" + berechneRabatt(betrag));\n                    break;\n                case 2:\n                    for (int rate = 1; rate <= 3; rate++) {\n                        System.out.println(\"Rate \" + rate + \": 100.0 Euro\");\n                    }\n                    break;\n                case 0:\n                    System.out.println(\"Programm beendet.\");\n                    break;\n                default:\n                    System.out.println(\"Ungültige Auswahl\");\n            }\n        } while (auswahl != 0);\n    }\n}";
const MENU = "1 = Rabatt berechnen, 2 = Ratenplan, 0 = Beenden";
write("12.1-A3", {
  situation: "Abnahme: Herr Brandt testet den Rabattrechner mit Menü.",
  ziel: "Sie weisen mit Testfällen nach, dass Rabattstaffel und Menü richtig arbeiten, und übergeben ihn mit Erklärungen an Herrn Brandt.",
  ablauf: ABLAUF,
  ichkann: ["Ich kann eine Verzweigung mit else if und switch-case erklären.", "Ich kann erklären, wie oft eine Schleife läuft.", "Ich kann Testfälle mit Grenzwerten planen."],
  begriffe: ["Verzweigung", "Schleife", "Zählschleife", "Testfall"],
  info: [abl(true), { title: "Das Produkt: Rabattrechner mit Menü", blocks: [{ t: "code", title: "Rabattrechner.java", code: R3_CODE, lines: true }] }],
  aufgaben: [
    { id: "A1", nr: "1", tier: "basis", title: "Testen mit Grenzwerten", min: 10, vh: [4], afb: "II",
      x: "Gute Tests prüfen die Grenzen. Tragen Sie den erwarteten Rabatt ein. Testen Sie danach mit dem Rabattrechner aus der Information.",
      items: [{ id: "a", type: "trace", head: ["Eingabe betrag", "erwarteter Rabatt"], rows: [["999.0", "0.0"], ["1000.0", "30.0"], ["4999.0", "149.97"], ["5000.0", "250.0"]] },
        { id: "b", type: "check", q: "Fertig ist es, wenn …", list: ["Ab 1000 Euro gibt es 3 Prozent, ab 5000 Euro 5 Prozent Rabatt.", "Das Menü reagiert mit switch-case auf 1, 2 und 0.", "Bei einer anderen Zahl erscheint „Ungültige Auswahl“.", "Das Menü erscheint wieder, bis 0 gewählt wird.", "Der Ratenplan zeigt drei Raten."] },
        { id: "c", type: "open", q: "Mängelliste:", core: false }],
      hints: ["999.0 ist knapp unter der Grenze, 1000.0 genau auf der Grenze. >= schließt die Grenze ein.", "4999.0 · 3 / 100 = 149.97"],
      solution: [{ t: "table", head: ["betrag", "Rabatt"], rows: [["999.0", "0.0"], ["1000.0", "30.0"], ["4999.0", "149.97"], ["5000.0", "250.0"]] }] },
    { id: "A2", nr: "2", tier: "basis", title: "Übergabe: den Code erklären", min: 12, vh: [4], afb: "I", pa: true,
      items: [
        { id: "a", type: "open", lbl: "a", q: "Erklären Sie die Methode berechneRabatt (Zeilen 5 bis 13)." },
        { id: "b", type: "open", lbl: "b", q: "Erklären Sie die Schleife do-while (Zeilen 18 und 38)." },
        { id: "c", type: "open", lbl: "c", q: "Erklären Sie switch-case mit break und default." }],
      hints: ["Fachbegriffe: Verzweigung, Bedingung, Rückgabewert, Schleife, Abbruchbedingung, Fall.", "Satzanfang: „Die Bedingung … wird zuerst geprüft. Ist sie wahr, …“"],
      solution: [{ t: "ul", items: ["a) Die Methode bekommt den Betrag als Parameter. Ist er mindestens 5000, liefert sie 5 Prozent davon zurück; sonst wird geprüft, ob er mindestens 1000 ist (3 Prozent); sonst 0.", "b) do-while führt den Block zuerst aus und prüft danach die Bedingung. Das Menü erscheint also mindestens einmal und so lange wieder, wie auswahl nicht 0 ist.", "c) switch springt zu dem case, der zum Wert von auswahl passt. break beendet den switch, sonst würde der nächste Fall auch ausgeführt. default greift, wenn kein case passt."] }] },
    { id: "A3", nr: "3", tier: "standard", title: "Testlauf: Ausgabe vorhersagen und nachrechnen", min: 10, vh: [4], afb: "II",
      x: "Die Benutzerin tippt nacheinander **1**, **2000**, **7** und **0** ein. Notieren Sie nur die Zeilen, die das Programm ausgibt.",
      items: [{ id: "a", type: "predict", q: "Ausgabe:", lines: [MENU, "Betrag:", "Rabatt: 60.0", MENU, "Ungültige Auswahl", MENU, "Programm beendet."] }, { id: "b", type: "open", q: "Rechenweg für den Rabatt:", core: false }],
      hints: ["Jeder Durchlauf beginnt mit der Menüzeile. Die 2000 ist der Betrag, nicht die nächste Auswahl.", "2000 ist mindestens 1000, aber nicht mindestens 5000: 2000 · 3 / 100."],
      solution: [{ t: "out", x: [MENU, "Betrag:", "Rabatt: 60.0", MENU, "Ungültige Auswahl", MENU, "Programm beendet."].join("\n") }, { t: "p", x: "2000.0 ≥ 1000, aber < 5000: 2000.0 · 3 / 100 = 60.0." }] },
    { id: "A4", nr: "4", tier: "standard", title: "Kurzanleitung für den Auftraggeber", min: 5, vh: [5], afb: "II",
      items: [{ id: "a", type: "open", q: "Schreiben Sie für Herrn Brandt in zwei bis drei Sätzen, wann und wie er den Rabattrechner nutzt." }],
      hints: ["Ein Kunde ruft an und fragt nach seinem Rabatt."],
      solution: [{ t: "p", x: "Zum Beispiel: Ein Kunde fragt am Telefon, wie viel Rabatt er bei einem Auftrag über 2000 Euro bekommt. Herr Brandt wählt 1, gibt den Betrag ein und nennt 60 Euro. Danach kann er weitere Beträge prüfen, ohne das Programm neu zu starten." }] },
    { id: "A5", nr: "5", tier: "standard", title: "Rückfragen von Herrn Brandt", min: 8, vh: [5], afb: "III",
      items: [
        { id: "a", type: "open", lbl: "a", q: "Warum steht im Menü switch-case und nicht if-else?" },
        { id: "b", type: "open", lbl: "b", q: "Warum steht in berechneRabatt die Prüfung auf 5000 vor der Prüfung auf 1000?" },
        { id: "c", type: "open", lbl: "c", q: "Warum do-while und nicht while?" }],
      hints: ["Was passiert bei 6000 Euro, wenn zuerst auf 1000 geprüft wird?", "Wie oft soll das Menü mindestens erscheinen?"],
      solution: [{ t: "ul", items: ["a) Es wird ein einziger Wert mit mehreren festen Fällen verglichen. Das ist mit switch übersichtlicher; if-else würde auch funktionieren.", "b) Bei 6000 wären beide Bedingungen wahr. Bei else if gilt nur der erste wahre Zweig. Stünde 1000 vorne, bekäme man nur 3 Prozent.", "c) Das Menü soll mindestens einmal erscheinen, bevor gefragt wird, ob das Programm endet. Bei while müsste auswahl vorher einen Startwert ungleich 0 bekommen."] }] },
    { id: "A6", nr: "6", tier: "experte", title: "Änderungswunsch: Ratenanzahl eingeben", min: 10, vh: [3], afb: "II", pc: true,
      x: "Im Ratenplan sollen Betrag und Anzahl der Raten eingegeben werden. Jede Rate ist Betrag geteilt durch Anzahl.",
      items: [{ id: "c", type: "code", q: "Ändern Sie case 2.", starter: "                case 2:\n\n                    break;", out: "Betrag:\n> 600\nAnzahl Raten:\n> 3\nRate 1: 200.0 Euro\nRate 2: 200.0 Euro\nRate 3: 200.0 Euro",
        checks: [
          { re: "nextInt\\s*\\(\\s*\\)", ok: "Anzahl wird eingelesen", bad: "Lesen Sie die Anzahl mit sc.nextInt() ein" },
          { re: "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1\\s*;\\s*\\w+\\s*<=\\s*\\w+", ok: "Schleife bis zur Anzahl", bad: "Schleife: for (int rate = 1; rate <= anzahl; rate++)" },
          { re: "/\\s*\\w+", ok: "Rate wird berechnet", bad: "Rate = betrag / anzahl" }] }],
      hints: ["Achtung: `betrag` ist schon in case 1 deklariert. Nehmen Sie hier einen anderen Namen, z. B. `summe`.", "`for (int rate = 1; rate <= anzahl; rate++)`"],
      solution: [{ t: "code", code: "case 2:\n    System.out.println(\"Betrag:\");\n    double summe = sc.nextDouble();\n    System.out.println(\"Anzahl Raten:\");\n    int anzahl = sc.nextInt();\n    for (int rate = 1; rate <= anzahl; rate++) {\n        System.out.println(\"Rate \" + rate + \": \" + (summe / anzahl) + \" Euro\");\n    }\n    break;" }] }],
  quiz: quiz([
    ["Wie oft läuft eine do-while-Schleife mindestens?", ["gar nicht", "einmal", "zweimal", "unendlich oft"], 1, "Erst ausführen, dann prüfen."],
    ["Was passiert, wenn in einem case das break fehlt?", ["Der nächste case wird auch ausgeführt.", "Das Programm stürzt ab.", "Der switch wird übersprungen.", "Es passiert nichts."], 0, "Ohne break „fällt“ das Programm in den nächsten Fall."],
    ["Welcher Rabatt gilt bei genau 5000.0?", ["0 Prozent", "3 Prozent", "5 Prozent", "8 Prozent"], 2, ">= 5000 ist wahr, der erste Zweig gilt."]]),
  reflexion: REFL
}, lk("Die Lernenden weisen mit Grenzwert-Testfällen nach, dass Rabattstaffel, switch-case-Menü und Schleifen richtig arbeiten, und erklären den Code im Rahmen der Abnahme durch den Auftraggeber.", "Die Eingabe 2000 wird für die nächste Menüauswahl gehalten. Grenzwerte (1000, 5000) werden falsch zugeordnet. Fehlendes break wird übersehen. In case 2 wird die Variable betrag ein zweites Mal deklariert (Compilerfehler)."));

/* ---------------- 12.1-A4: Rechnungsliste ---------------- */
const R4_LISTE = "import java.util.ArrayList;\n\npublic class Rechnungsliste {\n    private ArrayList<Rechnung> liste;\n\n    public Rechnungsliste() {\n        liste = new ArrayList<>();\n    }\n\n    public void hinzufuegen(Rechnung r) {\n        liste.add(r);\n    }\n\n    public double berechneSumme() {\n        double summe = 0;\n        for (Rechnung r : liste) {\n            summe = summe + r.getNetto();\n        }\n        return summe;\n    }\n\n    public Rechnung suche(int nummer) {\n        for (Rechnung r : liste) {\n            if (r.getNummer() == nummer) {\n                return r;\n            }\n        }\n        return null;\n    }\n}";
const R4_MAIN = "public class Test {\n    public static void main(String[] args) {\n        Rechnungsliste rl = new Rechnungsliste();\n        double[] betraege = {250.0, 1200.0, 80.0};\n        for (int i = 0; i < betraege.length; i++) {\n            rl.hinzufuegen(new Rechnung(1001 + i, betraege[i]));\n        }\n        System.out.println(\"Summe: \" + rl.berechneSumme());\n        Rechnung r = rl.suche(1002);\n        if (r != null) {\n            System.out.println(\"Gefunden: \" + r.getNetto());\n        }\n        if (rl.suche(1009) == null) {\n            System.out.println(\"1009 nicht gefunden\");\n        }\n    }\n}";
write("12.1-A4", {
  situation: "Abnahme: Herr Brandt testet die Rechnungsliste.",
  ziel: "Sie weisen nach, dass die Rechnungsliste summiert und sucht, und übergeben ihn mit Erklärungen an Herrn Brandt.",
  ablauf: ABLAUF,
  ichkann: ["Ich kann erklären, wie ein Array mit for und eine ArrayList mit for-each durchlaufen wird.", "Ich kann eine Suche in einer Liste erklären.", "Ich kann begründen, wann ein Array und wann eine ArrayList passt."],
  begriffe: ["Array", "ArrayList", "Schleife", "Objekt"],
  info: [abl(true), { title: "Das Produkt: Rechnungsliste", blocks: [
    { t: "code", title: "Rechnungsliste.java", code: R4_LISTE, lines: true },
    { t: "code", title: "Test.java", code: R4_MAIN, lines: true },
    { t: "p", x: "Die Klasse Rechnung hat einen Konstruktor `Rechnung(int nummer, double netto)` und die Getter `getNummer()` und `getNetto()`." }] }],
  aufgaben: [
    checkTask(["Eine Rechnung kennt ihren Kunden (Klasse Kunde, Attribut kunde in Rechnung).", "Mehrere Beträge stehen in einem Array und werden mit for ausgewertet.", "Rechnungen stehen in einer ArrayList, neue kommen mit add dazu.", "berechneSumme liefert die Summe aller Nettobeträge.", "suche findet eine Rechnung über ihre Nummer und liefert null, wenn es sie nicht gibt."], 1),
    { id: "A2", nr: "2", tier: "basis", title: "Übergabe: den Code erklären", min: 12, vh: [4], afb: "I", pa: true,
      items: [
        { id: "a", type: "open", lbl: "a", q: "Erklären Sie in Test.java die Zeilen 4 bis 7." },
        { id: "b", type: "open", lbl: "b", q: "Erklären Sie berechneSumme (Zeilen 14 bis 20)." },
        { id: "c", type: "open", lbl: "c", q: "Erklären Sie die Methode suche. Was bedeutet `return null`?" }],
      hints: ["Fachbegriffe: Array, Index, length, Schleife, Objekt erzeugen (new), ArrayList, for-each, Rückgabewert.", "Satzanfang: „Die Schleife läuft von … bis …, dabei …“"],
      solution: [{ t: "ul", items: ["a) Zeile 4 legt ein Array mit drei Beträgen an. Die for-Schleife läuft mit i von 0 bis length − 1. In jedem Durchlauf wird mit new eine Rechnung mit der Nummer 1001 + i und dem Betrag betraege[i] erzeugt und der Liste hinzugefügt.", "b) summe startet bei 0. Die for-each-Schleife nimmt jede Rechnung der Liste einmal und addiert ihren Nettobetrag. Am Ende wird die Summe zurückgegeben.", "c) Die Schleife vergleicht die Nummer jeder Rechnung mit der gesuchten. Passt sie, wird die Rechnung sofort zurückgegeben. Wird keine gefunden, liefert die Methode null: „kein Objekt“."] }] },
    { id: "A3", nr: "3", tier: "standard", title: "Testlauf: Ausgabe vorhersagen und nachrechnen", min: 8, vh: [4], afb: "II",
      items: [{ id: "a", type: "predict", q: "Was gibt Test.java aus?", lines: ["Summe: 1530.0", "Gefunden: 1200.0", "1009 nicht gefunden"] }, { id: "b", type: "open", q: "Rechenweg:", core: false }],
      hints: ["Es entstehen die Rechnungen 1001, 1002 und 1003.", "250.0 + 1200.0 + 80.0"],
      solution: [{ t: "out", x: "Summe: 1530.0\nGefunden: 1200.0\n1009 nicht gefunden" }, { t: "p", x: "250.0 + 1200.0 + 80.0 = 1530.0. Rechnung 1002 hat 1200.0. 1009 gibt es nicht, suche liefert null." }] },
    { id: "A4", nr: "4", tier: "standard", title: "Kurzanleitung für den Auftraggeber", min: 5, vh: [5], afb: "II",
      items: [{ id: "a", type: "open", q: "Schreiben Sie für Herrn Brandt in zwei bis drei Sätzen, wann und wie er berechneSumme und suche nutzt." }],
      hints: ["Monatsabschluss, Rückfrage eines Kunden."],
      solution: [{ t: "p", x: "Zum Beispiel: Am Monatsende ermittelt Herr Brandt mit berechneSumme den Umsatz aller Rechnungen. Ruft ein Kunde mit einer Rechnungsnummer an, findet er die Rechnung mit suche." }] },
    { id: "A5", nr: "5", tier: "standard", title: "Rückfragen von Herrn Brandt", min: 8, vh: [5], afb: "III",
      items: [
        { id: "a", type: "open", lbl: "a", q: "In Test.java stehen die Beträge in einem Array, in Rechnungsliste die Rechnungen in einer ArrayList. Begründen Sie beide Entscheidungen." },
        { id: "b", type: "open", lbl: "b", q: "Wäre in suche eine for-Schleife mit Index auch möglich? Was spricht für for-each?" }],
      hints: ["Steht die Anzahl fest? Kommen neue dazu?", "Braucht die Suche den Index?"],
      solution: [{ t: "ul", items: ["a) Die drei Testbeträge stehen fest, ein Array mit fester Länge passt. Rechnungen kommen ständig dazu, die ArrayList wächst mit.", "b) Ja: `for (int i = 0; i < liste.size(); i++)` mit `liste.get(i)`. for-each ist kürzer und vermeidet Fehler beim Index, weil die Suche den Index nicht braucht."] }] },
    { id: "A6", nr: "6", tier: "experte", title: "Änderungswunsch: größte Rechnung", min: 10, vh: [3], afb: "II", pc: true,
      x: "Ergänzen Sie in Rechnungsliste eine Methode `groessteRechnung()`, die die Rechnung mit dem größten Nettobetrag zurückgibt (oder null bei leerer Liste).",
      items: [{ id: "c", type: "code", q: "Ihre Methode:", starter: "    public Rechnung groessteRechnung() {\n\n    }\n", out: "groessteRechnung() liefert im Test die Rechnung 1002",
        checks: [
          { re: "public\\s+Rechnung\\s+groessteRechnung\\s*\\(\\s*\\)", ok: "Methodenkopf passt", bad: "Methodenkopf: public Rechnung groessteRechnung()" },
          { re: "for\\s*\\(", ok: "Schleife vorhanden", bad: "Gehen Sie die Liste mit einer Schleife durch" },
          { re: "getNetto\\s*\\(\\s*\\)\\s*>", ok: "Vergleich der Beträge", bad: "Vergleichen Sie r.getNetto() > max.getNetto()" },
          { re: "return\\s+\\w+\\s*;", ok: "return vorhanden", bad: "Geben Sie die gefundene Rechnung zurück" }] }],
      hints: ["Merken Sie sich die bisher größte Rechnung in einer Variablen `max` (Start: null).", "In der Schleife: `if (max == null || r.getNetto() > max.getNetto()) { max = r; }`"],
      solution: [{ t: "code", code: "public Rechnung groessteRechnung() {\n    Rechnung max = null;\n    for (Rechnung r : liste) {\n        if (max == null || r.getNetto() > max.getNetto()) {\n            max = r;\n        }\n    }\n    return max;\n}" }] }],
  quiz: quiz([
    ["Wie fügt man einer ArrayList ein Element hinzu?", ["liste.add(r);", "liste[0] = r;", "liste.length = r;", "add(liste, r);"], 0, "ArrayList: add."],
    ["Was liefert `liste.size()` nach drei add-Aufrufen?", ["2", "3", "4", "0"], 1, "size ist die Anzahl der Elemente."],
    ["Was spricht für eine ArrayList statt eines Arrays?", ["Sie wächst mit.", "Sie ist immer schneller.", "Sie kann nur Zahlen speichern.", "Sie braucht keinen Datentyp."], 0, "Die Länge eines Arrays ist fest, eine ArrayList wächst."]]),
  reflexion: REFL
}, lk("Die Lernenden weisen nach, dass die Rechnungsliste summiert und sucht, und erklären Array, for-Schleife mit new, ArrayList und Suche im Rahmen der Abnahme durch den Auftraggeber.", "Index und Rechnungsnummer werden verwechselt (suche(1002) liefert nicht liste.get(1002)). return null wird als Absturz gedeutet. Array und ArrayList werden in der Stellungnahme nur beschrieben, nicht begründet."));

/* ---------------- 12.2-A5: Schulungsdatenbank entwerfen ---------------- */
const a5 = M06; delete a5.auto; delete a5.bezug;
a5.situation = "Abnahme: Sie entwerfen die Datenbank der Schulungsabteilung allein.";
a5.ziel = "Sie entwerfen eine Datenbank allein aus einer Situationsbeschreibung, vom ER-Modell bis zu den Tabellen, und prüfen den Entwurf auf Redundanzfreiheit und Konsistenz.";
a5.ablauf = ABLAUF;
a5.ichkann = ["Ich kann aus einer Situation Entitätstypen, Attribute und Beziehungen finden.", "Ich kann ein ER-Modell mit den drei Regeln in Tabellen überführen.", "Ich kann begründen, warum ein Entwurf redundanzfrei und konsistent ist."];
a5.begriffe = ["Redundanz", "Primärschlüssel", "Fremdschlüssel", "Kardinalität", "Normalform"];
a5.info.unshift(abl("entwurf"));
const vhA5 = { A1: [1], A2: [2], A3: [3], A4: [3], A5: [3], A6: [4], A7: [5] };
a5.aufgaben.forEach(t => { t.vh = vhA5[t.id] || [3]; });
const minA5 = { A1: [6, "I"], A2: [8, "I"], A3: [12, "II"], A4: [10, "II"], A5: [8, "II"], A6: [8, "III"], A7: [10, "III"] };
a5.aufgaben.forEach(t => { const m = minA5[t.id]; if (m) { t.min = m[0]; t.afb = m[1]; } });
a5.aufgaben.push({ id: "A8", nr: "8", tier: "standard", title: "Rückfrage von Herrn Okafor: Ist der Entwurf redundanzfrei?", min: 8, vh: [5], afb: "III",
  items: [{ id: "a", type: "open", lbl: "a", q: "Zeigen Sie an Ihrem Entwurf: Warum steht jede Angabe nur einmal (Redundanzfreiheit)?" }, { id: "b", type: "open", lbl: "b", q: "Ein Kurs bekommt einen neuen Tagespreis. Warum können sich die Daten jetzt nicht mehr widersprechen (Konsistenz)?" }],
  hints: ["Wo steht der Tagespreis in der Liste, wo in Ihren Tabellen?", "Wie viele Zeilen müssen Sie bei einer Preisänderung jetzt ändern?"],
  solution: [{ t: "ul", items: ["a) Kursdaten stehen nur in kurs, Kundendaten nur in kunde. Termin und Buchung verweisen über Fremdschlüssel darauf, statt die Angaben zu wiederholen.", "b) Der Tagespreis steht nur in einer Zeile der Tabelle kurs. Eine Änderung an dieser Stelle gilt für alle Termine. Es gibt keine zweite Stelle, die man vergessen könnte."] }] });
a5.aufgaben.unshift(checkTask(["Alle Probleme der Liste sind benannt (Redundanz, mehrere Angaben in einem Feld).", "Das ER-Diagramm enthält alle Entitätstypen, Attribute, Schlüsselattribute und Kardinalitäten.", "Das Relationenmodell nennt alle Tabellen; Primärschlüssel unterstrichen, Fremdschlüssel mit Pfeil.", "Für jede Tabelle ist die Regel genannt, nach der sie entstanden ist.", "Alle Tabellen sind in der 3. Normalform."], 0, "entwurf"));
a5.aufgaben[0].id = "A0"; a5.aufgaben[0].nr = "0"; a5.aufgaben[0].title = "Checkliste für die Abnahme"; a5.aufgaben[0].x = "Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihr Entwurf erfüllt.";
a5.quiz = quiz([
  ["Wie wird eine n:m-Beziehung umgesetzt?", ["Mit einer eigenen Tabelle mit beiden Schlüsseln.", "Mit einem Fremdschlüssel auf der n-Seite.", "Gar nicht.", "Mit zwei Primärschlüsseln in einer der Tabellen."], 0, "Regel 3: eigene Tabelle, zusammengesetzter Primärschlüssel aus beiden Fremdschlüsseln."],
  ["Wohin kommt bei 1:n der Fremdschlüssel?", ["auf die 1-Seite", "auf die n-Seite", "in beide Tabellen", "in eine neue Tabelle"], 1, "Regel 2: zur n-Seite."],
  ["Was bedeutet Konsistenz?", ["Die Daten widersprechen sich nicht.", "Jede Angabe steht mehrfach da.", "Die Tabelle ist sortiert.", "Es gibt keinen Primärschlüssel."], 0, "Konsistent heißt widerspruchsfrei."]]);
a5.reflexion = REFL;
write("12.2-A5", a5, lk("Die Lernenden durchlaufen den Datenbankentwurf eigenständig (Situation → ER-Modell → Relationenmodell → Normalformen) und begründen Redundanzfreiheit und Konsistenz im Rahmen der Abnahme durch den Auftraggeber.", "n:m-Beziehung ohne eigene Tabelle. Beziehungsattribut teilnehmerzahl bei Kunde oder Termin. Fremdschlüssel auf der 1-Seite.", " Nach Aufgabe 3 das ER-Diagramm als Hilfekarte ausgeben, damit niemand mit einem falschen Modell weiterarbeitet."));

/* ---------------- 12.2-A6: Testfälle für die Datenbank ---------------- */
const RM = { t: "code", title: "Relationenmodell der Datenbank wheresoft", code: "kunde (kundennr, firma, plz, ort)\nartikel (artikelnr, bezeichnung, kategorie, preis)\nrechnung (rechnungsnr, datum, status, ↑kundennr)\nrechnungsposition (↑rechnungsnr, ↑artikelnr, menge)" };
write("12.2-A6", {
  situation: "Abnahme: Herr Okafor will Testfälle sehen.",
  ziel: "Sie formulieren für jeden Testfall die passende SQL-Anweisung, führen sie aus und erklären sie.",
  ablauf: ABLAUF,
  ichkann: ["Ich kann eine Tabelle mit Primär- und Fremdschlüssel anlegen.", "Ich kann Datensätze einfügen, ändern und löschen.", "Ich kann Abfragen mit WHERE und ORDER BY formulieren."],
  begriffe: ["Primärschlüssel", "Fremdschlüssel", "Datensatz"],
  info: [abl(false), { title: "Die Datenbank wheresoft", blocks: [RM, { t: "p", x: "Primärschlüssel stehen vorne (im Heft unterstreichen), ↑ markiert einen Fremdschlüssel. Die Daten kennen Sie vom Datenblatt. Jede Aufgabe startet mit dem ursprünglichen Datenbestand." }] }],
  aufgaben: [
    checkTask(["Die Datenbank und eine neue Tabelle lassen sich mit SQL anlegen.", "Neue Datensätze lassen sich einfügen.", "Datensätze lassen sich gezielt ändern und löschen, ohne andere zu treffen.", "Abfragen zeigen genau die gewünschten Spalten und Zeilen, sortiert und gefiltert."], 1, "sql"),
    { id: "A2", nr: "2", tier: "basis", title: "Testfall: Tabelle anlegen", min: 8, vh: [3], afb: "I",
      x: "Die wheresoft GmbH speichert künftig ihre Lieferanten: Lieferantennummer (ganze Zahl, Primärschlüssel), Firma (Text bis 60 Zeichen, Pflicht) und Ort (Text bis 40 Zeichen).",
      items: [{ id: "a", type: "sql", q: "Legen Sie die Tabelle lieferant an.", solution: "CREATE TABLE lieferant (\n  lieferantnr INTEGER PRIMARY KEY,\n  firma VARCHAR(60) NOT NULL,\n  ort VARCHAR(40)\n);" }],
      hints: ["CREATE TABLE name ( spalte DATENTYP, … );", "Primärschlüssel: `lieferantnr INTEGER PRIMARY KEY`, Pflichtfeld: `NOT NULL`."],
      solution: [{ t: "code", code: "CREATE TABLE lieferant (\n  lieferantnr INTEGER PRIMARY KEY,\n  firma VARCHAR(60) NOT NULL,\n  ort VARCHAR(40)\n);" }] },
    { id: "A3", nr: "3", tier: "basis", title: "Testfälle: einfügen, ändern, löschen", min: 12, vh: [3], afb: "I",
      items: [
        { id: "a", type: "sql", lbl: "a", q: "Neuer Kunde: 108, Kiosk Ecke, 59065 Hamm.", solution: "INSERT INTO kunde VALUES (108, 'Kiosk Ecke', '59065', 'Hamm');" },
        { id: "b", type: "sql", lbl: "b", q: "Die Bäckerei Schmitz (101) zieht nach 53113 Bonn.", solution: "UPDATE kunde SET plz = '53113', ort = 'Bonn' WHERE kundennr = 101;" },
        { id: "c", type: "sql", lbl: "c", q: "Rechnung 1010 wird storniert. Löschen Sie zuerst ihre Positionen, dann die Rechnung.", solution: "DELETE FROM rechnungsposition WHERE rechnungsnr = 1010;\nDELETE FROM rechnung WHERE rechnungsnr = 1010;" }],
      hints: ["INSERT INTO tabelle VALUES (…); – Texte in einfachen Anführungszeichen.", "Bei UPDATE und DELETE nie das WHERE vergessen, sonst trifft es alle Zeilen."],
      solution: [{ t: "code", code: "INSERT INTO kunde VALUES (108, 'Kiosk Ecke', '59065', 'Hamm');\nUPDATE kunde SET plz = '53113', ort = 'Bonn' WHERE kundennr = 101;\nDELETE FROM rechnungsposition WHERE rechnungsnr = 1010;\nDELETE FROM rechnung WHERE rechnungsnr = 1010;" }] },
    { id: "A4", nr: "4", tier: "standard", title: "Testfälle: Abfragen", min: 12, vh: [3], afb: "II",
      items: [
        { id: "a", type: "sql", lbl: "a", q: "Firma und Ort aller Kunden aus Köln.", solution: "SELECT firma, ort FROM kunde WHERE ort = 'Köln';" },
        { id: "b", type: "sql", lbl: "b", q: "Bezeichnung und Preis aller Artikel unter 200 Euro, vom billigsten zum teuersten.", solution: "SELECT bezeichnung, preis FROM artikel WHERE preis < 200 ORDER BY preis;" },
        { id: "c", type: "sql", lbl: "c", q: "Alle offenen Rechnungen (alle Spalten), die neueste zuerst.", solution: "SELECT * FROM rechnung WHERE status = 'offen' ORDER BY datum DESC;" }],
      hints: ["SELECT Spalten FROM Tabelle WHERE Bedingung ORDER BY Spalte;", "Absteigend sortieren: DESC."],
      solution: [{ t: "code", code: "SELECT firma, ort FROM kunde WHERE ort = 'Köln';\nSELECT bezeichnung, preis FROM artikel WHERE preis < 200 ORDER BY preis;\nSELECT * FROM rechnung WHERE status = 'offen' ORDER BY datum DESC;" }] },
    { id: "A5", nr: "5", tier: "standard", title: "Rückfragen von Herrn Okafor", min: 10, vh: [5], afb: "III", pa: true,
      items: [
        { id: "a", type: "open", lbl: "a", q: "Erklären Sie Ihrer Partnerin oder Ihrem Partner die Anweisung aus Aufgabe 3 b Wort für Wort." },
        { id: "b", type: "open", lbl: "b", q: "Warum müssen in Aufgabe 3 c zuerst die Positionen gelöscht werden?" },
        { id: "c", type: "open", lbl: "c", q: "Ein Kollege schreibt `DELETE FROM rechnung;`. Nehmen Sie Stellung." }],
      hints: ["Worauf verweist der Fremdschlüssel rechnungsnr in rechnungsposition?", "Was fehlt dem Befehl des Kollegen?"],
      solution: [{ t: "ul", items: ["a) UPDATE ändert Datensätze in der Tabelle kunde. SET legt die neuen Werte für plz und ort fest. WHERE kundennr = 101 sorgt dafür, dass nur die Bäckerei Schmitz geändert wird.", "b) Die Positionen verweisen über den Fremdschlüssel auf die Rechnung. Würde man die Rechnung zuerst löschen, zeigten die Positionen ins Leere; die Datenbank verweigert das (referenzielle Integrität).", "c) Ohne WHERE werden alle Rechnungen gelöscht. Das ist fast nie gewollt; richtig wäre eine Bedingung, z. B. WHERE rechnungsnr = 1010."] }] },
    { id: "A6", nr: "6", tier: "experte", title: "Testfall mit zwei Bedingungen", min: 6, vh: [3], afb: "II",
      items: [{ id: "a", type: "sql", q: "Bezeichnung aller Hardware-Artikel, die mehr als 150 Euro kosten.", solution: "SELECT bezeichnung FROM artikel WHERE kategorie = 'Hardware' AND preis > 150;" }],
      hints: ["Zwei Bedingungen verbinden Sie mit AND."],
      solution: [{ t: "code", code: "SELECT bezeichnung FROM artikel WHERE kategorie = 'Hardware' AND preis > 150;" }] }],
  quiz: quiz([
    ["Was passiert bei `DELETE FROM kunde;` ohne WHERE?", ["Alle Kunden werden gelöscht.", "Nichts.", "Nur der erste Kunde wird gelöscht.", "Die Tabelle wird umbenannt."], 0, "Ohne WHERE gilt der Befehl für alle Zeilen."],
    ["Welche Anweisung ändert vorhandene Daten?", ["INSERT", "UPDATE", "SELECT", "CREATE"], 1, "UPDATE … SET … WHERE …"],
    ["Was bewirkt ORDER BY preis DESC?", ["sortiert vom teuersten zum billigsten", "sortiert vom billigsten zum teuersten", "zeigt nur den teuersten", "löscht den Preis"], 0, "DESC: absteigend."]]),
  reflexion: REFL
}, lk("Die Lernenden formulieren SQL-Anweisungen zu Testfällen (DDL, DML, Abfragen), prüfen sie automatisch gegen den Datenbestand und erklären sie im Rahmen der Abnahme durch den Auftraggeber.", "WHERE bei UPDATE/DELETE vergessen. Löschreihenfolge bei Fremdschlüsseln. Texte ohne Anführungszeichen. ORDER BY vor WHERE."));

/* ---------------- 12.2-A7: Monatsbericht ---------------- */
write("12.2-A7", {
  situation: "Abnahme: Frau Lindner prüft den Monatsbericht.",
  ziel: "Sie erstellen die Abfragen des Monatsberichts, prüfen ihre Ergebnisse und erklären jede Abfrage der Geschäftsführerin.",
  ablauf: ABLAUF,
  ichkann: ["Ich kann Kennzahlen mit COUNT, SUM und GROUP BY berechnen.", "Ich kann zwei Tabellen mit INNER JOIN verbinden.", "Ich kann mit LEFT JOIN Datensätze ohne Partner finden."],
  begriffe: ["Datensatz", "Fremdschlüssel"],
  info: [abl(false), { title: "Der Monatsbericht", blocks: [RM, { t: "p", x: "Frau Lindner möchte vier Kennzahlen. Jede Kennzahl ist eine Abfrage. ▶ Prüfen zeigt, ob Ihr Ergebnis stimmt." }] }],
  aufgaben: [
    checkTask(["Die Anzahl offener Rechnungen wird berechnet.", "Die Anzahl der Rechnungen je Kunde wird angezeigt.", "Offene Rechnungen erscheinen mit dem Namen der Firma.", "Kunden ohne Rechnung werden gefunden.", "Jede Abfrage lässt sich in ganzen Sätzen erklären."], 1, "sql"),
    { id: "A2", nr: "2", tier: "basis", title: "Kennzahlen 1 und 2", min: 10, vh: [3], afb: "I",
      items: [
        { id: "a", type: "sql", lbl: "a", q: "Kennzahl 1: Wie viele Rechnungen sind offen?", solution: "SELECT COUNT(*) FROM rechnung WHERE status = 'offen';" },
        { id: "b", type: "sql", lbl: "b", q: "Kennzahl 2: Wie viele Rechnungen hat jeder Kunde? (kundennr und Anzahl)", solution: "SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;" }],
      hints: ["COUNT(*) zählt Zeilen.", "Für eine Zahl je Kunde: GROUP BY kundennr."],
      solution: [{ t: "code", code: "SELECT COUNT(*) FROM rechnung WHERE status = 'offen';\nSELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;" }] },
    { id: "A3", nr: "3", tier: "standard", title: "Kennzahlen 3 und 4", min: 14, vh: [3], afb: "II",
      items: [
        { id: "a", type: "sql", lbl: "a", q: "Kennzahl 3: Rechnungsnummer und Firma aller offenen Rechnungen.", solution: "SELECT rechnung.rechnungsnr, kunde.firma\nFROM kunde INNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.status = 'offen';" },
        { id: "b", type: "sql", lbl: "b", q: "Kennzahl 4: Firmen, die noch nie eine Rechnung bekommen haben.", solution: "SELECT kunde.firma\nFROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;" }],
      hints: ["Verbindungsbedingung: Primärschlüssel = Fremdschlüssel.", "Kunden ohne Partner: LEFT JOIN und IS NULL."],
      solution: [{ t: "code", code: "SELECT rechnung.rechnungsnr, kunde.firma\nFROM kunde INNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.status = 'offen';\n\nSELECT kunde.firma\nFROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;" }] },
    { id: "A4", nr: "4", tier: "standard", title: "Den Bericht erklären", min: 10, vh: [4], afb: "II", pa: true,
      items: [
        { id: "a", type: "open", lbl: "a", q: "Erklären Sie Kennzahl 2 Zeile für Zeile, so als säße Frau Lindner vor Ihnen." },
        { id: "b", type: "open", lbl: "b", q: "Erklären Sie die Verbindungsbedingung in Kennzahl 3." }],
      hints: ["Ohne Fachchinesisch beginnen, dann die Fachbegriffe nennen: Gruppe, Aggregatfunktion, Verbund.", "Welche Spalte ist Primärschlüssel, welche Fremdschlüssel?"],
      solution: [{ t: "ul", items: ["a) Die Abfrage nimmt alle Rechnungen, bildet für jede Kundennummer eine Gruppe und zählt in jeder Gruppe die Zeilen. Ergebnis: je Kunde eine Zeile mit der Anzahl seiner Rechnungen.", "b) Jede Rechnung wird mit dem Kunden verbunden, dessen Primärschlüssel kundennr dem Fremdschlüssel kundennr der Rechnung entspricht."] }] },
    { id: "A5", nr: "5", tier: "standard", title: "Rückfragen von Frau Lindner", min: 8, vh: [5], afb: "III",
      items: [
        { id: "a", type: "open", lbl: "a", q: "Warum findet Kennzahl 4 die Kunden nicht mit INNER JOIN?" },
        { id: "b", type: "open", lbl: "b", q: "Frau Lindner fragt: „Warum steht der Firmenname nicht einfach in der Tabelle rechnung?“ Antworten Sie ihr." }],
      hints: ["Was macht INNER JOIN mit Kunden ohne Rechnung?", "Denken Sie an Redundanz und Konsistenz."],
      solution: [{ t: "ul", items: ["a) INNER JOIN zeigt nur Paare, die zusammenpassen. Kunden ohne Rechnung haben keinen Partner und fallen weg. LEFT JOIN behält alle Kunden und setzt bei fehlender Rechnung NULL.", "b) Dann stünde der Name bei jeder Rechnung erneut (Redundanz). Ändert sich der Name, müsste man ihn überall ändern; vergisst man eine Stelle, widersprechen sich die Daten (Inkonsistenz)."] }] },
    { id: "A6", nr: "6", tier: "experte", title: "Umsatz je Rechnung", min: 10, vh: [3], afb: "III",
      items: [{ id: "a", type: "sql", q: "Rechnungsnummer und Umsatz (Menge mal Preis, summiert) je Rechnung.", solution: "SELECT rechnungsposition.rechnungsnr, SUM(rechnungsposition.menge * artikel.preis)\nFROM rechnungsposition INNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;" }],
      hints: ["Menge steht in rechnungsposition, Preis in artikel.", "SUM(menge * preis) mit GROUP BY rechnungsnr."],
      solution: [{ t: "code", code: "SELECT rechnungsposition.rechnungsnr, SUM(rechnungsposition.menge * artikel.preis)\nFROM rechnungsposition INNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;" }] }],
  quiz: quiz([
    ["Was liefert `SELECT COUNT(*) FROM kunde;`?", ["eine Zahl: die Anzahl der Kunden", "alle Kunden", "die Summe der Kundennummern", "den ersten Kunden"], 0, "COUNT zählt Zeilen."],
    ["Wozu dient GROUP BY?", ["Kennzahlen je Gruppe berechnen", "Tabellen verbinden", "Zeilen löschen", "sortieren"], 0, "GROUP BY bildet Gruppen, Aggregatfunktionen rechnen je Gruppe."],
    ["Welche Kunden zeigt ein INNER JOIN von kunde und rechnung?", ["nur Kunden mit mindestens einer Rechnung", "alle Kunden", "nur Kunden ohne Rechnung", "keine"], 0, "INNER JOIN zeigt nur passende Paare."]]),
  reflexion: REFL
}, lk("Die Lernenden erstellen die Abfragen des Monatsberichts (Aggregation, Gruppierung, INNER und LEFT JOIN), prüfen sie automatisch und erklären sie adressatengerecht.", "GROUP BY ohne die Gruppenspalte im SELECT. Verbindungsbedingung fehlt (Kreuzprodukt). IS NULL wird als = NULL geschrieben."));
console.log("Abnahme-Blätter geschrieben.");
