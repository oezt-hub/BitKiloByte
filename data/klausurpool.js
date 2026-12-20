/* Klausur-Aufgabenpool für Stift und Papier (ohne Rechner, ohne Hilfsmittel).
   Jede Aufgabenart ist ein Generator: Er bekommt einen Zufallsgenerator und ein Szenario (Firma)
   und liefert Aufgabentext, Material, Antwortkasten, Musterlösung und Erwartungshorizont mit Teilpunkten.
   Bausteine (für Word und Vorschau): {t:"p",x}, {t:"b",x}, {t:"ul",items}, {t:"code",x}, {t:"uml",name,attrs,meths},
   {t:"tab",head,rows,w}, {t:"box",n}. In Texten: `Code` und **fett**. */
(function () {
  "use strict";
  /* ---------- Hilfen ---------- */
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  function int(R, a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function shuffle(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function some(R, a, n) { return shuffle(R, a).slice(0, n); }
  function jd(x) { x = Math.round(x * 10000) / 10000; return Number.isInteger(x) ? x.toFixed(1) : String(x); }
  function de(x, d) { return Number(x).toFixed(d == null ? 2 : d).replace(".", ","); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function lit(t, v) { return t === "String" ? '"' + v + '"' : t === "double" ? jd(v) : String(v); }
  function startwert(t) { return t === "String" ? '""' : t === "double" ? "0.0" : t === "boolean" ? "false" : "0"; }
  function umlA(a) { return "- " + a.n + ": " + a.t; }
  function getter(a) { return (a.t === "boolean" ? "is" : "get") + cap(a.n); }
  function ew(list) { return list.map(function (x) { return [x[0], x[1]]; }); }
  function sum(ew) { return ew.reduce(function (s, x) { return s + x[1]; }, 0); }
  function T(o) { o.pkt = sum(o.ew); return o; }

  /* ---------- Szenarien für Java (erfundene Firmen in NRW) ---------- */
  function A(n, t, txt, w) { return { n: n, t: t, txt: txt, w: w }; }
  var JAVA = [
    { firma: "Autohaus Ruhrblick GmbH", ort: "Dortmund", branche: "verkauft Gebrauchtwagen", cls: "Fahrzeug", plural: "Fahrzeuge", samm: "Fuhrpark", feld: "fahrzeuge",
      attrs: [A("fahrzeugNr", "int", "die Fahrzeugnummer", [4711, 4712, 4715]), A("marke", "String", "die Marke", ["VW", "Opel", "Ford"]), A("modell", "String", "das Modell", ["Golf", "Corsa", "Focus"]),
        A("kilometerstand", "int", "der Kilometerstand", [48500, 23000, 91200]), A("verkaufspreis", "double", "der Verkaufspreis in Euro", [18990.5, 12450.0, 8990.0]), A("istUnfallfrei", "boolean", "ob das Fahrzeug unfallfrei ist", [true, true, false])],
      meth: ["+ probefahrtVereinbaren(): void", "+ preisSenken(prozent: double): void"], zahl: 4, menge: 3, text: 1, bool: 5 },
    { firma: "RadWerk GmbH", ort: "Münster", branche: "verleiht Fahrräder und E-Bikes", cls: "Fahrrad", plural: "Fahrräder", samm: "Verleih", feld: "fahrraeder",
      attrs: [A("rahmenNr", "String", "die Rahmennummer", ["WTU-4471-K", "WTU-5520-M", "WTU-6012-S"]), A("marke", "String", "die Marke", ["Cube", "Gazelle", "Kalkhoff"]), A("gaenge", "int", "die Anzahl der Gänge", [21, 8, 11]),
        A("tagesmietpreis", "double", "der Tagesmietpreis in Euro", [24.5, 18.0, 29.5]), A("istVerfuegbar", "boolean", "ob das Fahrrad verfügbar ist", [true, false, true])],
      meth: ["+ ausleihen(): void", "+ zurueckgeben(): void"], zahl: 3, menge: 2, text: 1, bool: 4 },
    { firma: "Schreibwerk KG", ort: "Bochum", branche: "handelt mit Büro- und Schreibwaren", cls: "Artikel", plural: "Artikel", samm: "Sortiment", feld: "artikelliste",
      attrs: [A("artikelNr", "int", "die Artikelnummer", [301, 302, 305]), A("bezeichnung", "String", "die Bezeichnung", ["Kugelschreiber", "Collegeblock", "Textmarker"]), A("nettopreis", "double", "der Nettopreis in Euro", [1.25, 2.5, 0.75]),
        A("lagerbestand", "int", "der Lagerbestand in Stück", [480, 120, 900]), A("imSortiment", "boolean", "ob der Artikel im Sortiment ist", [true, true, false])],
      meth: ["+ nachbestellen(menge: int): void", "+ auslisten(): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Hotel Lindenhof", ort: "Hagen", branche: "vermietet Hotelzimmer", cls: "Zimmer", plural: "Zimmer", samm: "Hotel", feld: "zimmerliste",
      attrs: [A("zimmerNr", "int", "die Zimmernummer", [214, 108, 305]), A("kategorie", "String", "die Kategorie", ["Doppelzimmer", "Einzelzimmer", "Suite"]), A("preisProNacht", "double", "der Preis pro Nacht in Euro", [89.5, 59.0, 149.5]),
        A("anzahlBetten", "int", "die Anzahl der Betten", [2, 1, 3]), A("istBelegt", "boolean", "ob das Zimmer belegt ist", [false, true, false])],
      meth: ["+ einchecken(): void", "+ auschecken(): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Fitnessstudio PowerPark", ort: "Essen", branche: "betreibt ein Fitnessstudio", cls: "Mitglied", plural: "Mitglieder", samm: "Studio", feld: "mitglieder",
      attrs: [A("mitgliedsNr", "int", "die Mitgliedsnummer", [1088, 1093, 1120]), A("name", "String", "der Name", ["Lea Brandt", "Murat Yilmaz", "Jonas Peters"]), A("monatsbeitrag", "double", "der Monatsbeitrag in Euro", [29.5, 39.5, 24.75]),
        A("laufzeitMonate", "int", "die Vertragslaufzeit in Monaten", [12, 24, 6]), A("hatSauna", "boolean", "ob die Saunanutzung gebucht ist", [true, false, false])],
      meth: ["+ kuendigen(): void", "+ beitragErhoehen(betrag: double): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Bäckerei Kornfeld", ort: "Bielefeld", branche: "backt Brot und Brötchen", cls: "Backware", plural: "Backwaren", samm: "Theke", feld: "backwaren",
      attrs: [A("artikelNr", "int", "die Artikelnummer", [12, 15, 21]), A("name", "String", "der Name", ["Dinkelbrot", "Roggenbrot", "Laugenbrezel"]), A("preis", "double", "der Preis in Euro", [3.25, 2.75, 0.75]),
        A("gewichtGramm", "int", "das Gewicht in Gramm", [750, 1000, 80]), A("istVegan", "boolean", "ob die Backware vegan ist", [true, true, false])],
      meth: ["+ backen(menge: int): void", "+ preisAendern(neuerPreis: double): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Spedition Weserblick", ort: "Minden", branche: "transportiert Pakete und Paletten", cls: "Sendung", plural: "Sendungen", samm: "Lager", feld: "sendungen",
      attrs: [A("sendungsNr", "String", "die Sendungsnummer", ["WB-20931", "WB-20932", "WB-20940"]), A("zielort", "String", "der Zielort", ["Hannover", "Kassel", "Osnabrück"]), A("gewichtKg", "double", "das Gewicht in Kilogramm", [12.5, 3.75, 48.0]),
        A("anzahlPakete", "int", "die Anzahl der Pakete", [2, 1, 6]), A("istVersichert", "boolean", "ob die Sendung versichert ist", [false, true, true])],
      meth: ["+ zustellen(): void", "+ umleiten(neuerOrt: String): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Kino Lichtspielhaus", ort: "Aachen", branche: "zeigt Filme in vier Sälen", cls: "Vorstellung", plural: "Vorstellungen", samm: "Spielplan", feld: "vorstellungen",
      attrs: [A("saalNr", "int", "die Saalnummer", [2, 1, 4]), A("filmtitel", "String", "der Filmtitel", ["Die Wolkeninsel", "Nachtzug", "Kometenjagd"]), A("eintrittspreis", "double", "der Eintrittspreis in Euro", [9.5, 8.0, 11.5]),
        A("freiePlaetze", "int", "die Anzahl freier Plätze", [42, 0, 115]), A("ist3D", "boolean", "ob die Vorstellung in 3D läuft", [false, false, true])],
      meth: ["+ ticketVerkaufen(anzahl: int): void", "+ absagen(): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Bücherei Leseinsel", ort: "Paderborn", branche: "verleiht Bücher und Medien", cls: "Buch", plural: "Bücher", samm: "Bestand", feld: "buecher",
      attrs: [A("isbn", "String", "die ISBN", ["978-3-12-004421-8", "978-3-12-004530-7", "978-3-12-004612-0"]), A("titel", "String", "der Titel", ["Datenmeer", "Code im Nebel", "Das Rechenbuch"]), A("seitenzahl", "int", "die Seitenzahl", [312, 188, 256]),
        A("ausleihgebuehr", "double", "die Ausleihgebühr in Euro", [1.5, 0.5, 1.25]), A("istAusgeliehen", "boolean", "ob das Buch ausgeliehen ist", [true, false, false])],
      meth: ["+ ausleihen(): void", "+ zurueckgeben(): void"], zahl: 3, menge: 2, text: 1, bool: 4 },
    { firma: "Elektro Funke GmbH", ort: "Wuppertal", branche: "verkauft Haushaltsgeräte", cls: "Geraet", plural: "Geräte", samm: "Lager", feld: "geraete",
      attrs: [A("seriennummer", "String", "die Seriennummer", ["EF-77120", "EF-77131", "EF-77245"]), A("bezeichnung", "String", "die Bezeichnung", ["Waschmaschine", "Kühlschrank", "Wasserkocher"]), A("preis", "double", "der Preis in Euro", [549.0, 699.5, 34.75]),
        A("garantieMonate", "int", "die Garantie in Monaten", [24, 36, 12]), A("istReduziert", "boolean", "ob das Gerät reduziert ist", [false, true, false])],
      meth: ["+ reduzieren(prozent: double): void", "+ garantieVerlaengern(monate: int): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Gärtnerei Grünzeug", ort: "Krefeld", branche: "verkauft Pflanzen und Gartenbedarf", cls: "Pflanze", plural: "Pflanzen", samm: "Gewaechshaus", feld: "pflanzen",
      attrs: [A("pflanzenNr", "int", "die Pflanzennummer", [501, 517, 530]), A("name", "String", "der Name", ["Lavendel", "Rosmarin", "Olivenbaum"]), A("preis", "double", "der Preis in Euro", [4.75, 3.5, 49.0]),
        A("hoeheCm", "int", "die Höhe in Zentimetern", [30, 25, 120]), A("istWinterhart", "boolean", "ob die Pflanze winterhart ist", [true, true, false])],
      meth: ["+ giessen(): void", "+ umtopfen(): void"], zahl: 2, menge: 3, text: 1, bool: 4 },
    { firma: "Reisebüro Fernweh", ort: "Düsseldorf", branche: "vermittelt Pauschalreisen", cls: "Reise", plural: "Reisen", samm: "Katalog", feld: "reisen",
      attrs: [A("reiseNr", "int", "die Reisenummer", [8001, 8014, 8020]), A("ziel", "String", "das Reiseziel", ["Mallorca", "Kreta", "Madeira"]), A("preisProPerson", "double", "der Preis pro Person in Euro", [649.0, 799.5, 1149.0]),
        A("dauerTage", "int", "die Dauer in Tagen", [7, 10, 14]), A("istAllInclusive", "boolean", "ob die Reise All-inclusive ist", [true, false, false])],
      meth: ["+ buchen(personen: int): void", "+ stornieren(): void"], zahl: 2, menge: 3, text: 1, bool: 4 }
  ];
  JAVA.forEach(function (s) { s.obj = s.cls.charAt(0).toLowerCase() + s.cls.slice(1); s.kurz = "Die " + s.firma + " in " + s.ort + " " + s.branche + "."; if (/^(Spedition|Bäckerei|Gärtnerei|Bücherei)/.test(s.firma)) s.kurz = "Die " + s.firma + " in " + s.ort + " " + s.branche + "."; else if (/^(Hotel|Kino|Reisebüro|Fitnessstudio|Autohaus)/.test(s.firma)) s.kurz = "Das " + s.firma + " in " + s.ort + " " + s.branche + "."; });
  function wert(s, ai, oi) { return s.attrs[ai].w[oi]; }
  function umlOf(s, withGS) {
    var m = [];
    if (withGS !== false) { var z = s.attrs[s.zahl]; m.push("+ " + getter(z) + "(): " + z.t, "+ set" + cap(z.n) + "(" + z.n + ": " + z.t + "): void"); }
    return { t: "uml", name: s.cls, attrs: s.attrs.map(umlA), meths: s.meth.concat(m) };
  }
  function klasseCode(s, opts) {
    opts = opts || {};
    var L = ["public class " + s.cls, "{"];
    s.attrs.forEach(function (a) { L.push("    private " + a.t + " " + a.n + (opts.start ? " = " + (opts.start[a.n] != null ? opts.start[a.n] : startwert(a.t)) : "") + ";"); });
    if (opts.konstruktor) {
      L.push("", "    public " + s.cls + "(" + s.attrs.map(function (a) { return a.t + " " + a.n; }).join(", ") + ")", "    {");
      s.attrs.forEach(function (a) { L.push("        this." + a.n + " = " + a.n + ";"); });
      L.push("    }");
    }
    (opts.extra || []).forEach(function (l) { L.push(l); });
    L.push("}");
    return L.join("\n");
  }

  /* Partner-Klassen für Beziehungen und Generalisierung */
  var PARTNER = [
    { cls: "Kunde", attrs: [A("kundenNr", "int", "die Kundennummer", [101, 102]), A("name", "String", "der Name", ["Bäckerei Schmitz", "Zweirad Brenner"]), A("rabattProzent", "double", "der vereinbarte Rabatt in Prozent", [5.0, 2.5])] },
    { cls: "Mitarbeiter", attrs: [A("personalNr", "int", "die Personalnummer", [17, 23]), A("name", "String", "der Name", ["Svenja Koch", "Ali Demir"]), A("bonusProzent", "double", "der Bonus in Prozent", [3.0, 1.5])] }
  ];
  var VERERB = [
    { ober: "Fahrzeug", subs: [["PKW", A("anzahlTueren", "int", "die Anzahl der Türen", [5]), "Ein PKW hat außerdem eine Anzahl Türen."], ["Motorrad", A("hatBeiwagen", "boolean", "ob es einen Beiwagen hat", [false]), "Ein Motorrad speichert außerdem, ob es einen Beiwagen hat."]],
      gem: [A("kennzeichen", "String", "das Kennzeichen", ["DO-RB 2026"]), A("marke", "String", "die Marke", ["VW"]), A("preis", "double", "der Preis", [18990.5])], firma: "Autohaus Ruhrblick GmbH" },
    { ober: "Medium", subs: [["Buch", A("seitenzahl", "int", "die Seitenzahl", [312]), "Ein Buch hat außerdem eine Seitenzahl."], ["DVD", A("laufzeitMin", "int", "die Laufzeit in Minuten", [118]), "Eine DVD hat außerdem eine Laufzeit in Minuten."]],
      gem: [A("inventarNr", "int", "die Inventarnummer", [7001]), A("titel", "String", "der Titel", ["Datenmeer"]), A("leihgebuehr", "double", "die Leihgebühr", [1.5])], firma: "Bücherei Leseinsel" },
    { ober: "Konto", subs: [["Girokonto", A("dispoRahmen", "double", "der Dispositionsrahmen", [500.0]), "Ein Girokonto hat außerdem einen Dispositionsrahmen."], ["Sparkonto", A("zinssatz", "double", "den Zinssatz", [1.5]), "Ein Sparkonto hat außerdem einen Zinssatz."]],
      gem: [A("kontoNr", "String", "die Kontonummer", ["DE12 3704 0044 0532 0130 00"]), A("inhaber", "String", "den Inhaber", ["Lea Brandt"]), A("saldo", "double", "den Kontostand", [1250.0])], firma: "Sparkasse Rheinberg" },
    { ober: "Mitarbeiter", subs: [["Angestellter", A("gehalt", "double", "das Monatsgehalt", [3450.0]), "Angestellte haben außerdem ein Monatsgehalt."], ["Auszubildender", A("lehrjahr", "int", "das Lehrjahr", [2]), "Auszubildende haben außerdem ein Lehrjahr."]],
      gem: [A("personalNr", "int", "die Personalnummer", [17]), A("name", "String", "den Namen", ["Svenja Koch"]), A("abteilung", "String", "die Abteilung", ["Vertrieb"])], firma: "Schreibwerk KG" }
  ];

  var G = [];   // Aufgabenarten
  function def(o) { G.push(o); }

  /* ================= 12.1 Java ================= */
  def({ key: "uml-beschreiben", sheets: ["12.1-E01"], afb: "I", art: "Beschreiben", kind: "java", gen: function (R, s) {
    return T({ titel: "Aufbau eines UML-Klassendiagramms", vor: [umlOf(s)],
      a: "Beschreiben Sie den Aufbau eines UML-Klassendiagramms am Beispiel der Klasse " + s.cls + ". Benennen Sie dazu die drei Bereiche und erläutern Sie jeweils deren Inhalt. Erläutern Sie zudem die Bedeutung der Zeichen „-“ und „+“.", box: 13,
      lsg: [{ t: "ul", items: ["Oberer Bereich: der Klassenname (" + s.cls + "), Substantiv im Singular, großgeschrieben.", "Mittlerer Bereich: die Attribute mit Name und Datentyp, z. B. `" + umlA(s.attrs[0]) + "`.", "Unterer Bereich: die Methoden mit Parametern und Rückgabetyp, z. B. `" + s.meth[0] + "`.", "„-“ bedeutet private: nur innerhalb der Klasse sichtbar (Datenkapselung).", "„+“ bedeutet public: auch von anderen Klassen aus aufrufbar."] }],
      ew: [["Klassenname als oberer Bereich benannt und erläutert", 2], ["Attributbereich mit Name und Datentyp am Beispiel erläutert", 2], ["Methodenbereich mit Parametern und Rückgabetyp erläutert", 2], ["„-“ als private erläutert", 1.5], ["„+“ als public erläutert", 1.5]] });
  } });
  def({ key: "begriffe-oop", sheets: ["12.1-E01", "12.1-E05"], afb: "I", art: "Erläutern", kind: "java", gen: function (R, s) {
    var oi = int(R, 0, 2), a1 = s.attrs[1], a2 = s.attrs[s.zahl];
    return T({ titel: "Klasse, Objekt, Attribut, Attributwert", vor: [{ t: "p", x: "Im Bestand der " + s.firma + " ist unter anderem folgendes Objekt gespeichert: " + s.attrs.map(function (a, i) { return a.t === "boolean" ? a.n + ": " + (wert(s, i, oi) ? "ja" : "nein") : cap(a.txt.replace(/^(der|die|das) /, "")) + " " + (a.t === "double" ? de(wert(s, i, oi)) : wert(s, i, oi)); }).join(", ") + "." }],
      a: "Erläutern Sie die Begriffe Klasse, Objekt, Attribut und Attributwert. Ordnen Sie jedem Begriff ein konkretes Beispiel aus dem Fall der " + s.firma + " zu.", box: 14,
      lsg: [{ t: "ul", items: ["Klasse: Bauplan, der festlegt, welche Attribute und Methoden alle Objekte dieser Art haben. Beispiel: " + s.cls + ".", "Objekt: ein konkretes Exemplar, das nach dem Bauplan erzeugt wurde. Beispiel: " + s.obj + " mit " + a1.txt + " " + wert(s, 1, oi) + ".", "Attribut: eine Eigenschaft, die alle Objekte der Klasse haben. Beispiel: " + a2.n + ".", "Attributwert: der konkrete Wert eines Attributs bei einem Objekt. Beispiel: " + a2.n + " = " + lit(a2.t, wert(s, s.zahl, oi)) + "."] }],
      ew: [["Klasse erläutert", 1], ["Beispiel Klasse", 1], ["Objekt erläutert", 1], ["Beispiel Objekt", 1], ["Attribut erläutert", 1], ["Beispiel Attribut", 1], ["Attributwert erläutert", 1], ["Beispiel Attributwert", 1]] });
  } });
  function textBeschreibung(s, p) {
    var it = ["Für jedes Objekt der Art " + s.cls + " werden " + s.attrs.map(function (a) { return a.t === "boolean" ? "die Information, " + a.txt : a.txt + " (z. B. " + (a.t === "String" ? "„" + a.w[0] + "“" : a.t === "double" ? de(a.w[0]) : a.w[0]) + ")"; }).join(", ") + " gespeichert."];
    if (p) it.push("Zu jedem " + p.cls + " werden " + p.attrs.map(function (a) { return a.txt; }).join(", ") + " gespeichert.");
    return it;
  }
  def({ key: "klassen-finden", eigen: true, sheets: ["12.1-E01"], afb: "II", art: "Identifizieren", kind: "java", gen: function (R, s) {
    var p = pick(R, PARTNER);
    return T({ titel: "Klassen und Attribute identifizieren", vor: [{ t: "p", x: s.kurz + " Für die Verwaltung soll eine Software entwickelt werden. Folgende Informationen liegen vor:" }, { t: "ul", items: textBeschreibung(s, p) }],
      a: "Identifizieren Sie alle Klassen und notieren Sie jeweils die genannten Attribute.", box: 8,
      lsg: [{ t: "tab", head: ["Klasse", "Attribute"], rows: [[s.cls, s.attrs.map(function (a) { return a.n; }).join(", ")], [p.cls, p.attrs.map(function (a) { return a.n; }).join(", ")]], w: [2600, 7856] }],
      ew: [["Klasse " + s.cls + " erkannt", 1], ["Klasse " + p.cls + " erkannt", 1], ["Attribute von " + s.cls + " vollständig", 2], ["Attribute von " + p.cls + " vollständig", 2]] });
  } });
  def({ key: "uml-erstellen", eigen: true, sheets: ["12.1-E01", "12.1-E02"], afb: "II", art: "Modellieren", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl], u = umlOf(s);
    var e = [["Klassenname", 1]].concat(s.attrs.map(function (a) { return ["Attribut " + a.n + " mit Sichtbarkeit und Datentyp " + a.t, 1]; }), [["Methoden " + s.meth.map(function (m) { return m.split("(")[0].slice(2); }).join(", ") + " mit Parametern und Rückgabetyp", 2], ["Getter und Setter für " + z.n, 2], ["Richtige UML-Schreibweise (Doppelpunkt, Sichtbarkeitssymbole)", 1]]);
    return T({ titel: "UML-Klassendiagramm erstellen", vor: [{ t: "p", x: s.kurz + " Für die Verwaltung soll eine Software entwickelt werden:" }, { t: "ul", items: textBeschreibung(s).concat(["Die Objekte sollen " + s.meth.map(function (m) { return "`" + m.slice(2).split(":")[0].replace(/\(.*\)/, "()") + "`"; }).join(" und ") + " ausführen können" + ". Außerdem soll " + z.txt + " abgefragt (get) und neu festgelegt (set) werden können.", "Alle Attribute sind nur innerhalb der Klasse sichtbar."]) }],
      a: "Erstellen Sie für die Klasse " + s.cls + " ein vollständiges UML-Klassendiagramm mit Klassennamen, Attributen (inklusive Sichtbarkeit und Datentyp) sowie Methoden (inklusive Sichtbarkeit, Parametern und Rückgabetyp).", box: 22,
      lsg: [u], ew: e });
  } });
  def({ key: "objektkarte", sheets: ["12.1-E01", "12.1-E05"], afb: "II", art: "Darstellen", kind: "java", gen: function (R, s) {
    var oi = int(R, 0, 2), name = s.obj + (oi + 1);
    return T({ titel: "Objektkarte", vor: [umlOf(s, false), { t: "p", x: "Ein weiteres Objekt: " + s.attrs.map(function (a, i) { return a.txt.replace(/^ob /, "") + ": " + (a.t === "boolean" ? (wert(s, i, oi) ? "ja" : "nein") : a.t === "double" ? de(wert(s, i, oi)) : wert(s, i, oi)); }).join("; ") + "." }],
      a: "Stellen Sie dieses Objekt mit dem Namen `" + name + "` als Objektkarte (Objektdiagramm) dar.", box: 10,
      lsg: [{ t: "tab", head: [name + " : " + s.cls], rows: [[s.attrs.map(function (a, i) { return a.n + " = " + lit(a.t, wert(s, i, oi)); }).join("\n")]], w: [5200] }],
      ew: [["Kopf mit Objektname und Klasse, unterstrichen", 2]].concat([["Attributwerte vollständig", 2], ["Schreibweise der Werte (Text in Anführungszeichen, Punkt bei Kommazahlen, true/false)", 1]]) });
  } });
  var DT_POOL = [["anzahlTueren", "5", "int", "ganze Zahl, mit der gerechnet werden kann"], ["farbe", "„Tornadorot“", "String", "Text"], ["verbrauchLiter", "5.4", "double", "Kommazahl"],
    ["kennzeichen", "„DO-RB 2026“", "String", "Buchstaben und Ziffern gemischt"], ["istReserviert", "true", "boolean", "nur wahr oder falsch"], ["plzStandort", "„01067“", "String", "führende Null, es wird nicht gerechnet"],
    ["rabattProzent", "7.5", "double", "Kommazahl"], ["telefonnummer", "„0231 448812“", "String", "Leerzeichen und führende Null, keine Rechnung"], ["hausnummer", "„12a“", "String", "kann Buchstaben enthalten"],
    ["lagerbestand", "480", "int", "ganze Stückzahl"], ["gewichtKg", "12.5", "double", "Kommazahl"], ["istBezahlt", "false", "boolean", "nur wahr oder falsch"], ["kundennummer", "1088", "int", "ganze Zahl (Nummer zum Vergleichen und Zählen)"],
    ["iban", "„DE12 3704 …“", "String", "Buchstaben, Ziffern, Leerzeichen"], ["anzahlNaechte", "3", "int", "ganze Zahl"], ["temperatur", "-3.5", "double", "Kommazahl mit Vorzeichen"]];
  def({ key: "datentypen-tabelle", sheets: ["12.1-E02"], afb: "I", art: "Zuordnen und begründen", kind: "java", gen: function (R, s) {
    var rows = some(R, DT_POOL, 8);
    return T({ titel: "Datentypen bestimmen", vor: [{ t: "p", x: "Die " + s.firma + " möchte ihre Klasse um weitere Attribute ergänzen." }],
      a: "Tragen Sie in die Tabelle den jeweils passenden Datentyp (int, double, String oder boolean) ein und begründen Sie Ihre Wahl kurz.",
      nach: [{ t: "tab", head: ["Attribut", "Beispielwert", "Datentyp", "Begründung"], rows: rows.map(function (r) { return ["`" + r[0] + "`", r[1], "", ""]; }), w: [2300, 1900, 1700, 4556] }],
      lsg: [{ t: "tab", head: ["Attribut", "Beispielwert", "Datentyp", "Begründung"], rows: rows.map(function (r) { return ["`" + r[0] + "`", r[1], r[2], r[3]]; }), w: [2300, 1900, 1700, 4556] }],
      ew: rows.map(function (r) { return [r[0] + ": " + r[2] + " mit Begründung", 1]; }) });
  } });
  def({ key: "attribute-java", eigen: true, sheets: ["12.1-E02"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var st = {}; s.attrs.forEach(function (a) { st[a.n] = a.t === "boolean" ? "true" : startwert(a.t); });
    var bAttr = s.attrs[s.bool];
    return T({ titel: "Klasse mit Attributen in Java", vor: [{ t: "p", x: s.kurz + " Für die Verwaltung soll eine Java-Klasse programmiert werden:" }, { t: "ul", items: ["Die Klasse heißt " + s.cls + "."].concat(s.attrs.map(function (a) { return a.t === "boolean" ? "Es wird gespeichert, " + a.txt + ". Startwert: ja." : cap(a.txt) + " wird als " + ({ int: "ganze Zahl", double: "Kommazahl", String: "Text" })[a.t] + " gespeichert (Startwert " + ({ int: "0", double: "0.0", String: "leere Zeichenkette" })[a.t] + ")."; }), ["Alle Attribute dürfen nur innerhalb der eigenen Klasse sichtbar sein. Die Java-Namenskonventionen sind einzuhalten."]) }],
      a: "Programmieren Sie die Klasse " + s.cls + " in Java. Deklarieren Sie alle Attribute mit passendem Datentyp und initialisieren Sie sie mit den vorgegebenen Startwerten.", box: 16,
      lsg: [{ t: "code", x: klasseCode(s, { start: st }) }],
      ew: [["Klassenkopf und geschweifte Klammern", 1]].concat(s.attrs.map(function (a) { return [a.n + ": private, " + a.t + ", Startwert", 1]; }), [["Namenskonventionen (Klasse groß, Attribute klein, camelCase)", 1]]) });
  } });
  var DEKL_FEHLER = [["private string name = \"Lea\";", "private String name = \"Lea\";", "`String` wird großgeschrieben."], ["private int preis = 150,00;", "private double preis = 150.00;", "Kommazahlen: Datentyp double und Punkt statt Komma."],
    ["private boolean istAktiv = \"ja\";", "private boolean istAktiv = true;", "boolean kennt nur true und false."], ["private int Anzahl = 3;", "private int anzahl = 3;", "Attributnamen beginnen klein (Konvention)."],
    ["private double gewicht = 12.5", "private double gewicht = 12.5;", "Semikolon fehlt."], ["private String plz = 01067;", "private String plz = \"01067\";", "Text steht in Anführungszeichen."], ["private char kategorie = \"A\";", "private char kategorie = 'A';", "char-Werte stehen in einfachen Hochkommas."]];
  var DEKL_OK = ["private int menge = 0;", "private double rabatt = 2.5;", "private String ort = \"Essen\";", "private boolean istBezahlt = false;", "private int kundenNr = 1088;"];
  def({ key: "deklaration-fehler", sheets: ["12.1-E02"], afb: "II", art: "Fehler finden", kind: "java", gen: function (R, s) {
    var f = some(R, DEKL_FEHLER, 3), ok = some(R, DEKL_OK, 2), lines = shuffle(R, f.map(function (x) { return { c: x[0], f: x }; }).concat(ok.map(function (x) { return { c: x }; })));
    return T({ titel: "Deklarationen prüfen", vor: [{ t: "code", x: lines.map(function (l, i) { return (i + 1) + "  " + l.c; }).join("\n") }],
      a: "Ein Auszubildender der " + s.firma + " hat diese Attribute deklariert. Prüfen Sie jede Zeile. Geben Sie bei fehlerhaften Zeilen die korrigierte Zeile an und begründen Sie die Korrektur.", box: 11,
      lsg: [{ t: "tab", head: ["Zeile", "Bewertung", "Korrektur und Begründung"], rows: lines.map(function (l, i) { return [String(i + 1), l.f ? "fehlerhaft" : "korrekt", l.f ? "`" + l.f[1] + "` – " + l.f[2] : "–"]; }), w: [900, 1600, 7956] }],
      ew: lines.map(function (l, i) { return ["Zeile " + (i + 1) + (l.f ? ": Fehler erkannt, korrigiert, begründet" : ": als korrekt erkannt"), l.f ? 1.5 : 0.5]; }) });
  } });
  def({ key: "dateiname", sheets: ["12.1-E01", "12.1-E02"], afb: "I", art: "Erläutern", kind: "java", gen: function (R, s) {
    return T({ titel: "Dateiname und Konventionen", a: "Unter welchem Dateinamen muss die Klasse " + s.cls + " gespeichert werden? Erläutern Sie die zugrunde liegende Java-Konvention (Namensgebung der Klasse, Groß- und Kleinschreibung, Dateiendung).", box: 9,
      lsg: [{ t: "p", x: "Dateiname: `" + s.cls + ".java`. Eine öffentliche Klasse steht in einer Datei, die genau so heißt wie die Klasse. Java unterscheidet Groß- und Kleinschreibung, deshalb muss die Schreibweise exakt übereinstimmen. Klassennamen beginnen mit einem Großbuchstaben (Substantiv, Singular). Die Endung `.java` kennzeichnet den Quelltext; der Compiler erzeugt daraus `" + s.cls + ".class`." }],
      ew: [["Dateiname " + s.cls + ".java", 1], ["Dateiname = Klassenname", 1], ["Groß- und Kleinschreibung", 1], ["Endung .java (Quelltext)", 1]] });
  } });

  /* Konsolenausgabe bestimmen: Zeilen werden zusammen mit ihrer Ausgabe erzeugt */
  def({ key: "ausgabe-bestimmen", sheets: ["12.1-E03"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var kunde = pick(R, ["Bauer GmbH", "Kaya KG", "Lindner OHG", "Peters AG"]), m = int(R, 2, 6), p = pick(R, [4.5, 2.25, 3.5, 1.75, 12.5, 6.25]), g = int(R, 1, 3);
    var pool = [
      [['System.out.println("Bon für: " + kunde);'], ["Bon für: " + kunde]],
      [['System.out.print("Menge: ");', "System.out.println(menge);"], ["Menge: " + m]],
      [['System.out.print("Einzelpreis: " + einzelpreis);', 'System.out.println(" Euro");'], ["Einzelpreis: " + jd(p) + " Euro"]],
      [['System.out.println("Gesamt: " + (menge * einzelpreis) + " Euro");'], ["Gesamt: " + jd(m * p) + " Euro"]],
      [["System.out.println(einzelpreis * 2);"], [jd(p * 2)]],
      [['System.out.println("Stück inkl. Gratis: " + menge + gratis);'], ["Stück inkl. Gratis: " + m + "" + g]],
      [['System.out.println("Stück inkl. Gratis: " + (menge + gratis));'], ["Stück inkl. Gratis: " + (m + g)]],
      [['System.out.println("kunde");'], ["kunde"]],
      [['System.out.println("Rabatt: " + 10 + "%");'], ["Rabatt: 10%"]],
      [['System.out.println(menge + gratis + " Stück");'], [(m + g) + " Stück"]],
      [["System.out.println(menge / 2);"], [String(Math.floor(m / 2))]],
      [['System.out.println("Netto: " + einzelpreis * menge);'], ["Netto: " + jd(p * m)]],
      [['System.out.print("Vielen ");', 'System.out.print("Dank");', 'System.out.println("!");'], ["Vielen Dank!"]]
    ];
    var first = pool[0], last = pool[pool.length - 1], mid = some(R, pool.slice(1, -1), 7), chosen = [first].concat(mid, [last]);
    var code = ["public class Kassenbon", "{", "    public static void main(String[] args)", "    {", '        String kunde = "' + kunde + '";', "        int menge = " + m + ";", "        double einzelpreis = " + jd(p) + ";", "        int gratis = " + g + ";", ""];
    var out = [];
    chosen.forEach(function (c) { c[0].forEach(function (l) { code.push("        " + l); }); out = out.concat(c[1]); });
    code.push("    }", "}");
    return T({ titel: "Java-Quellcode zu Konsolenausgabe", vor: [{ t: "p", x: "Gegeben ist folgendes Programm eines Getränkegroßhandels:" }, { t: "code", x: code.join("\n") }],
      a: "Notieren Sie exakt (Zeile für Zeile) die Ausgabe, die das Programm auf der Konsole erzeugt.", box: out.length + 6,
      lsg: [{ t: "code", x: out.join("\n") }], ew: out.map(function (o, i) { return ["Zeile " + (i + 1) + ": " + o, 1]; }) });
  } });
  def({ key: "programm-zu-ausgabe", sheets: ["12.1-E03"], afb: "III", art: "Implementieren", kind: "java", gen: function (R, s) {
    var oi = int(R, 0, 2), t = s.attrs[s.text], z = s.attrs[s.zahl], n = s.attrs[s.menge];
    var vt = t.n, vz = z.n, vn = n.n, wz = wert(s, s.zahl, oi), wn = wert(s, s.menge, oi), wt = wert(s, s.text, oi);
    var out = [s.cls + ": " + wt, cap(z.n) + ": " + jd(wz), "Doppelt: " + jd(wz * 2), cap(n.n) + " + 1 = " + (wn + 1)];
    return T({ titel: "Programm zu einer Ausgabe schreiben", vor: [{ t: "p", x: "Das Programm soll genau diese Ausgabe erzeugen:" }, { t: "code", x: out.join("\n") }],
      a: "Schreiben Sie eine Klasse `Ausgabe` mit einer main-Methode. Deklarieren Sie darin die Variablen `" + vt + "`, `" + vz + "` und `" + vn + "` mit passendem Datentyp und den Werten aus der Ausgabe. Erzeugen Sie die Ausgabe mit `System.out.println`, wobei die Zahlen in den Zeilen 3 und 4 vom Programm berechnet werden.", box: 18,
      lsg: [{ t: "code", x: ["public class Ausgabe", "{", "    public static void main(String[] args)", "    {", "        String " + vt + ' = "' + wt + '";', "        double " + vz + " = " + jd(wz) + ";", "        int " + vn + " = " + wn + ";", '        System.out.println("' + s.cls + ': " + ' + vt + ");", '        System.out.println("' + cap(z.n) + ': " + ' + vz + ");", '        System.out.println("Doppelt: " + (' + vz + " * 2));", '        System.out.println("' + cap(n.n) + ' + 1 = " + (' + vn + " + 1));", "    }", "}"].join("\n") }],
      ew: [["Klasse und main-Methode korrekt", 2], ["Drei Variablen mit passendem Datentyp und Wert", 3], ["Ausgabe Zeilen 1 und 2", 2], ["Zeile 3 mit Berechnung", 1], ["Zeile 4: Klammern, damit gerechnet und nicht verkettet wird", 2]] });
  } });
  def({ key: "main-fehler", sheets: ["12.1-E03"], afb: "III", art: "Fehler finden", kind: "java", gen: function (R, s) {
    var t = s.attrs[s.text], w = wert(s, s.text, 0);
    var code = ["public class Start", "{", "    public void main(String[] args)", "    {", "        string " + t.n + ' = "' + w + '"', '        System.out.println("' + cap(t.n) + ': " + "' + t.n + '");', "    }", "}"];
    return T({ titel: "Fehler in der main-Methode", vor: [{ t: "p", x: "Ein Auszubildender der " + s.firma + " möchte folgendes Programm starten, erhält aber Fehlermeldungen bzw. eine falsche Ausgabe:" }, { t: "code", x: code.map(function (l, i) { return (i + 1 < 10 ? " " : "") + (i + 1) + "  " + l; }).join("\n") }],
      a: "Erläutern Sie die vier Fehler und notieren Sie das korrigierte Programm.", box: 18,
      lsg: [{ t: "ul", items: ["Zeile 3: `static` fehlt. Ohne `public static void main` kann das Programm nicht gestartet werden.", "Zeile 5: `String` muss großgeschrieben werden.", "Zeile 5: Das Semikolon am Ende fehlt.", "Zeile 6: `" + t.n + "` steht in Anführungszeichen, ausgegeben würde das Wort statt des Werts."] }, { t: "code", x: ["public class Start", "{", "    public static void main(String[] args)", "    {", "        String " + t.n + ' = "' + w + '";', '        System.out.println("' + cap(t.n) + ': " + ' + t.n + ");", "    }", "}"].join("\n") }],
      ew: [["static fehlt", 2], ["String großschreiben", 1.5], ["Semikolon fehlt", 1.5], ["Variable ohne Anführungszeichen", 2], ["Korrigiertes Programm vollständig", 1]] });
  } });
  def({ key: "scanner-luecken", sheets: ["12.1-E04"], afb: "I", art: "Ergänzen", kind: "java", gen: function (R, s) {
    var t = s.attrs[s.text], z = s.attrs[s.zahl], n = s.attrs[s.menge];
    var code = ["___________________________ // (1)", "", "public class Erfassung", "{", "    public static void main(String[] args)", "    {", "        Scanner eingabe = ______________________; // (2)",
      '        System.out.print("' + cap(t.n) + ': ");', "        String " + t.n + " = eingabe.___________; // (3)", '        System.out.print("' + cap(z.n) + ': ");', "        double " + z.n + " = eingabe.___________; // (4)",
      '        System.out.print("' + cap(n.n) + ': ");', "        int " + n.n + " = eingabe.___________; // (5)", "        eingabe.___________; // (6)", "    }", "}"];
    var lsg = ["import java.util.Scanner;", "new Scanner(System.in)", "nextLine()", "nextDouble()", "nextInt()", "close()"];
    return T({ titel: "Eingabe mit dem Scanner", vor: [{ t: "p", x: "Die " + s.firma + " möchte Daten über die Tastatur erfassen:" }, { t: "code", x: code.join("\n") }],
      a: "Ergänzen Sie die Lücken (1) bis (6).", box: 7,
      lsg: [{ t: "ul", items: lsg.map(function (x, i) { return "(" + (i + 1) + ") `" + x + "`"; }) }], ew: lsg.map(function (x, i) { return ["(" + (i + 1) + ") " + x, 1]; }) });
  } });
  def({ key: "eva-programm", sheets: ["12.1-E04", "12.1-E03"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl], n = pick(R, ["anzahl", "menge"]);
    return T({ titel: "Programm nach dem EVA-Prinzip", vor: [{ t: "p", x: "Die " + s.firma + " benötigt ein kleines Programm: Es fragt " + z.txt + " und eine Anzahl ab und gibt den Gesamtbetrag aus (Betrag mal Anzahl)." }],
      a: "Schreiben Sie die Klasse `Rechner` mit einer main-Methode, die beide Werte über die Tastatur einliest, den Gesamtbetrag berechnet und mit einem erklärenden Text ausgibt. Kennzeichnen Sie Eingabe, Verarbeitung und Ausgabe mit Kommentaren.", box: 20,
      lsg: [{ t: "code", x: ["import java.util.Scanner;", "", "public class Rechner", "{", "    public static void main(String[] args)", "    {", "        Scanner eingabe = new Scanner(System.in);", "        // Eingabe", '        System.out.print("' + cap(z.n) + ': ");', "        double " + z.n + " = eingabe.nextDouble();", '        System.out.print("Anzahl: ");', "        int " + n + " = eingabe.nextInt();", "        // Verarbeitung", "        double gesamt = " + z.n + " * " + n + ";", "        // Ausgabe", '        System.out.println("Gesamtbetrag: " + gesamt + " Euro");', "        eingabe.close();", "    }", "}"].join("\n") }],
      ew: [["import und Scanner-Objekt", 2], ["Eingabeaufforderungen", 1], ["Einlesen mit nextDouble und nextInt", 2], ["Berechnung mit passendem Datentyp", 1], ["Ausgabe mit Text", 1], ["EVA-Kommentare, close", 1], ["Klasse und main korrekt", 1]] });
  } });
  def({ key: "scanner-falle", sheets: ["12.1-E04"], afb: "III", art: "Erklären und beheben", kind: "java", gen: function (R, s) {
    var t = s.attrs[s.text], n = s.attrs[s.menge];
    return T({ titel: "Die Falle nach nextInt()", vor: [{ t: "code", x: ['System.out.print("' + cap(n.n) + ': ");', "int " + n.n + " = eingabe.nextInt();", 'System.out.print("' + cap(t.n) + ': ");', "String " + t.n + " = eingabe.nextLine();", 'System.out.println(' + t.n + ' + " (" + ' + n.n + ' + ")");'].join("\n") }, { t: "p", x: "Die Benutzerin tippt `3`, drückt Enter und möchte dann den Text eingeben. Das Programm gibt aber sofort „ (3)“ aus." }],
      a: "Erklären Sie die Ursache des Fehlers mithilfe des Eingabespeichers. Geben Sie eine Korrektur an.", box: 11,
      lsg: [{ t: "p", x: "Im Eingabespeicher steht nach der Eingabe `3⏎`. `nextInt()` liest nur die Zahl 3; der Zeilenumbruch bleibt im Speicher. Das folgende `nextLine()` liest alles bis zum nächsten Zeilenumbruch – also eine leere Zeichenkette – und wartet deshalb nicht auf eine Eingabe. Korrektur: Nach `nextInt()` einmal `eingabe.nextLine();` aufrufen, um den Rest der Zeile zu entfernen (oder alle Werte mit `nextLine()` lesen und umwandeln)." }],
      ew: [["nextInt liest nur die Zahl", 2], ["Zeilenumbruch bleibt im Eingabespeicher, nextLine liest leere Zeile", 2], ["Korrektur mit zusätzlichem nextLine()", 2]] });
  } });
  def({ key: "konstruktor", sheets: ["12.1-E05"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var o1 = 0, o2 = 1;
    return T({ titel: "Konstruktor und Objekte", vor: [umlOf(s, false)],
      a: "Ergänzen Sie die Klasse " + s.cls + " um einen Konstruktor, der alle Attribute über Parameter setzt. Erzeugen Sie anschließend in einer main-Methode zwei Objekte mit den Daten " + [o1, o2].map(function (o) { return "(" + s.attrs.map(function (a, i) { return lit(a.t, wert(s, i, o)); }).join(", ") + ")"; }).join(" und ") + ".", box: 20,
      lsg: [{ t: "code", x: ["public " + s.cls + "(" + s.attrs.map(function (a) { return a.t + " " + a.n; }).join(", ") + ")", "{"].concat(s.attrs.map(function (a) { return "    this." + a.n + " = " + a.n + ";"; }), ["}", "", "public static void main(String[] args)", "{"], [o1, o2].map(function (o) { return "    " + s.cls + " " + s.obj + (o + 1) + " = new " + s.cls + "(" + s.attrs.map(function (a, i) { return lit(a.t, wert(s, i, o)); }).join(", ") + ");"; }), ["}"]).join("\n") }],
      ew: [["Konstruktorkopf: public, Klassenname, kein Rückgabetyp", 2], ["Parameter mit Datentypen", 2], ["Zuweisungen mit this", 2], ["Objekte mit new und passenden Argumenten", 2], ["main-Methode", 1]] });
  } });
  def({ key: "konstruktor-fehler", sheets: ["12.1-E05"], afb: "III", art: "Fehler finden", kind: "java", gen: function (R, s) {
    var a = s.attrs[0], b = s.attrs[s.zahl];
    return T({ titel: "Ein Konstruktor, der nichts tut", vor: [{ t: "code", x: ["public void " + s.cls + "(" + a.t + " " + a.n + ", " + b.t + " " + b.n + ")", "{", "    " + a.n + " = " + a.n + ";", "    " + b.n + " = " + b.n + ";", "}"].join("\n") }, { t: "p", x: "Nach `new " + s.cls + "(" + lit(a.t, a.w[0]) + ", " + lit(b.t, b.w[0]) + ")` haben die Attribute des Objekts weiterhin ihre Startwerte." }],
      a: "Erläutern Sie die beiden Fehler und notieren Sie den korrigierten Konstruktor.", box: 12,
      lsg: [{ t: "p", x: "1. Ein Konstruktor hat keinen Rückgabetyp. Mit `void` ist es eine gewöhnliche Methode, die bei `new` nicht aufgerufen wird. 2. `" + a.n + " = " + a.n + ";` weist den Parameter sich selbst zu, weil der Parameter das Attribut verdeckt. Mit `this." + a.n + "` ist das Attribut des Objekts gemeint." }, { t: "code", x: ["public " + s.cls + "(" + a.t + " " + a.n + ", " + b.t + " " + b.n + ")", "{", "    this." + a.n + " = " + a.n + ";", "    this." + b.n + " = " + b.n + ";", "}"].join("\n") }],
      ew: [["void entfernt, Begründung", 2], ["Parameter verdeckt Attribut, Begründung", 2], ["Korrektur mit this", 2]] });
  } });
  def({ key: "ausgabe-methoden", sheets: ["12.1-E07"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var a = pick(R, ["Willkommen", "Hallo", "Guten Tag"]), f = s.firma;
    var code = ["public class Kasse", "{", "    public static void kopf()", "    {", '        System.out.println("' + f + '");', "        linie();", "    }", "    public static void linie()", "    {", '        System.out.println("----------");', "    }",
      "    public static void main(String[] args)", "    {", '        System.out.println("' + a + '");', "        kopf();", '        System.out.println("Bon 1");', "        linie();", "        kopf();", "    }", "}"];
    var out = [a, f, "----------", "Bon 1", "----------", f, "----------"];
    return T({ titel: "Ablauf mit Methodenaufrufen", vor: [{ t: "code", x: code.join("\n") }], a: "Notieren Sie die Ausgabe des Programms Zeile für Zeile. Erläutern Sie kurz, was beim Aufruf einer Methode geschieht.", box: 12,
      lsg: [{ t: "code", x: out.join("\n") }, { t: "p", x: "Beim Aufruf springt das Programm in die Methode, führt deren Anweisungen aus und kehrt danach an die Stelle hinter dem Aufruf zurück." }],
      ew: [["Ausgabe Zeilen 1–3", 2], ["Ausgabe Zeilen 4–5", 1], ["Ausgabe Zeilen 6–7", 1], ["Sprung und Rücksprung erläutert", 2]] });
  } });
  def({ key: "methode-param-return", sheets: ["12.1-E08"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl], pct = pick(R, [5, 10, 20, 25]);
    return T({ titel: "Methode mit Parametern und Rückgabewert", vor: [{ t: "p", x: "Die " + s.firma + " benötigt eine Methode `berechneGesamt`, die " + z.txt.replace(/ in Euro/, "") + " und eine Anzahl erhält und den Gesamtbetrag zurückgibt. Eine zweite Methode `berechneRabatt` erhält einen Betrag und gibt " + pct + " % davon als Rabatt zurück." }],
      a: "Schreiben Sie beide Methoden (static). Rufen Sie sie in einer main-Methode für " + jd(z.w[0]) + " Euro und 3 Stück auf, speichern Sie die Ergebnisse in Variablen und geben Sie Gesamtbetrag und Rabatt aus.", box: 20,
      lsg: [{ t: "code", x: ["public static double berechneGesamt(double " + z.n + ", int anzahl)", "{", "    return " + z.n + " * anzahl;", "}", "", "public static double berechneRabatt(double betrag)", "{", "    return betrag * " + pct + " / 100.0;", "}", "", "public static void main(String[] args)", "{", "    double gesamt = berechneGesamt(" + jd(z.w[0]) + ", 3);", "    double rabatt = berechneRabatt(gesamt);", '    System.out.println("Gesamt: " + gesamt);', '    System.out.println("Rabatt: " + rabatt);', "}"].join("\n") }],
      ew: [["Methodenkopf berechneGesamt mit zwei Parametern und Rückgabetyp double", 2], ["return in berechneGesamt", 1], ["Methodenkopf und return in berechneRabatt", 2], ["Aufrufe mit Argumenten, Ergebnisse gespeichert", 2], ["Ausgabe", 1]] });
  } });
  var MKOPF = [["prüft, ob ein Artikel noch vorrätig ist (Bestand größer als 0)", "public boolean istVorraetig()"], ["erhöht den Preis um einen übergebenen Prozentsatz", "public void preisErhoehen(double prozent)"],
    ["liefert den Bruttobetrag zu einem übergebenen Nettobetrag", "public double berechneBrutto(double netto)"], ["gibt die Kundennummer zurück", "public int getKundenNr()"], ["zählt, wie viele Tage zwischen zwei übergebenen Tageszahlen liegen", "public int tageZwischen(int von, int bis)"],
    ["gibt einen Begrüßungstext für einen übergebenen Namen zurück", "public String begruessung(String name)"], ["setzt den Status auf bezahlt", "public void alsBezahltMarkieren()"]];
  def({ key: "methodenkopf", sheets: ["12.1-E08"], afb: "II", art: "Modellieren", kind: "java", gen: function (R, s) {
    var rows = some(R, MKOPF, 4);
    return T({ titel: "Methodenköpfe festlegen", a: "Notieren Sie zu jeder Beschreibung einen passenden Methodenkopf (Sichtbarkeit public, Rückgabetyp, Name, Parameter mit Datentyp).",
      nach: [{ t: "tab", head: ["Die Methode …", "Methodenkopf"], rows: rows.map(function (r) { return [r[0], ""]; }), w: [4800, 5656] }],
      lsg: [{ t: "tab", head: ["Die Methode …", "Methodenkopf (Beispiel)"], rows: rows.map(function (r) { return [r[0], "`" + r[1] + "`"]; }), w: [4800, 5656] }],
      ew: rows.map(function (r) { return ["Rückgabetyp und Parameter passend: " + r[1], 1.5]; }) });
  } });
  def({ key: "param-argument", sheets: ["12.1-E08"], afb: "I", art: "Erläutern", kind: "java", gen: function (R, s) {
    return T({ titel: "Parameter, Argument, Rückgabewert", vor: [{ t: "code", x: ["public static double brutto(double netto)", "{", "    return netto * 1.19;", "}", "...", "double b = brutto(200.0);"].join("\n") }],
      a: "Erläutern Sie am Beispiel die Begriffe Parameter, Argument und Rückgabewert. Erläutern Sie außerdem, wann eine Methode den Rückgabetyp `void` hat.", box: 10,
      lsg: [{ t: "ul", items: ["Parameter: Variable im Methodenkopf, die einen Wert entgegennimmt – hier `double netto`.", "Argument: der konkrete Wert beim Aufruf – hier `200.0`.", "Rückgabewert: das Ergebnis, das mit `return` an den Aufrufer zurückgeht – hier `netto * 1.19`, gespeichert in `b`.", "`void`: Die Methode liefert keinen Wert zurück, sie führt nur Anweisungen aus (z. B. eine Ausgabe)."] }],
      ew: [["Parameter mit Beispiel", 1.5], ["Argument mit Beispiel", 1.5], ["Rückgabewert mit Beispiel", 1.5], ["void erläutert", 1.5]] });
  } });
  def({ key: "getter-setter", sheets: ["12.1-E09"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl], t = s.attrs[s.text];
    return T({ titel: "Getter und Setter", vor: [umlOf(s, false)],
      a: "Schreiben Sie für die Klasse " + s.cls + " einen Getter für `" + t.n + "` sowie Getter und Setter für `" + z.n + "`. Der Setter soll nur Werte größer als 0 übernehmen; sonst gibt er eine Fehlermeldung aus.", box: 20,
      lsg: [{ t: "code", x: ["public String " + getter(t) + "()", "{", "    return " + t.n + ";", "}", "", "public double " + getter(z) + "()", "{", "    return " + z.n + ";", "}", "", "public void set" + cap(z.n) + "(double " + z.n + ")", "{", "    if (" + z.n + " > 0)", "    {", "        this." + z.n + " = " + z.n + ";", "    }", "    else", "    {", '        System.out.println("Ungültiger Wert");', "    }", "}"].join("\n") }],
      ew: [["Getter für " + t.n + " (Rückgabetyp, return)", 2], ["Getter für " + z.n, 2], ["Setter: void, Parameter, this", 2], ["Prüfung > 0 mit Fehlermeldung", 2]] });
  } });
  def({ key: "kapselung", sheets: ["12.1-E09"], afb: "II", art: "Erläutern und begründen", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl];
    return T({ titel: "Datenkapselung", a: "Erläutern Sie das Prinzip der Datenkapselung am Beispiel des Attributs `" + z.n + "` der Klasse " + s.cls + ". Begründen Sie, warum ein Setter mit Prüfung besser ist als ein öffentliches Attribut.", box: 12,
      lsg: [{ t: "p", x: "Datenkapselung: Das Attribut `" + z.n + "` ist private und damit nur innerhalb der Klasse " + s.cls + " zugreifbar. Andere Klassen lesen es über den öffentlichen Getter und ändern es nur über den Setter. Begründung: Der Setter kann ungültige Werte (z. B. negative Beträge) abweisen; bei einem öffentlichen Attribut könnte jede Klasse beliebige Werte eintragen. Außerdem lässt sich die interne Speicherung später ändern, ohne dass andere Klassen angepasst werden müssen." }],
      ew: [["private: Zugriff nur in der Klasse", 2], ["Zugriff über Getter und Setter", 2], ["Begründung: Prüfung verhindert ungültige Zustände", 2]] });
  } });
  function staffel(R) { var g1 = pick(R, [500, 1000, 2000]), g2 = g1 * pick(R, [3, 5]), p1 = pick(R, [2, 3]), p2 = p1 + pick(R, [2, 3]); return { g1: g1, g2: g2, p1: p1, p2: p2 }; }
  def({ key: "bedingungen", sheets: ["12.1-E10", "12.1-E11"], afb: "I", art: "Auswerten", kind: "java", gen: function (R, s) {
    var b = pick(R, [750, 1200, 5000]), m = int(R, 2, 9), k = pick(R, ["Essen", "Bonn"]);
    var ex = [["betrag >= 1000", b >= 1000], ["menge == 5", m === 5], ["betrag > 500 && menge < 3", b > 500 && m < 3], ["betrag < 1000 || menge > 4", b < 1000 || m > 4], ["!(menge > 4)", !(m > 4)], ['ort.equals("Essen")', k === "Essen"], ["menge % 2 == 0", m % 2 === 0], ["betrag / 2 > 400 && !(ort.equals(\"Bonn\"))", b / 2 > 400 && k !== "Bonn"]];
    var rows = some(R, ex, 6);
    return T({ titel: "Bedingungen auswerten", vor: [{ t: "code", x: "double betrag = " + jd(b) + ";\nint menge = " + m + ";\nString ort = \"" + k + "\";" }],
      a: "Werten Sie die Bedingungen aus. Tragen Sie jeweils true oder false ein.", nach: [{ t: "tab", head: ["Bedingung", "Ergebnis"], rows: rows.map(function (r) { return ["`" + r[0] + "`", ""]; }), w: [7200, 3256] }],
      lsg: [{ t: "tab", head: ["Bedingung", "Ergebnis"], rows: rows.map(function (r) { return ["`" + r[0] + "`", String(r[1])]; }), w: [7200, 3256] }], ew: rows.map(function (r) { return [r[0] + " → " + r[1], 1]; }) });
  } });
  def({ key: "rabattstaffel", sheets: ["12.1-E10", "12.1-E11", "12.1-E08"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var st = staffel(R);
    return T({ titel: "Rabattstaffel programmieren", vor: [{ t: "p", x: "Die " + s.firma + " gewährt Rabatt nach folgender Staffel: ab " + st.g2 + " Euro " + st.p2 + " %, ab " + st.g1 + " Euro " + st.p1 + " %, darunter kein Rabatt." }],
      a: "Schreiben Sie eine Methode `berechneRabatt`, die einen Rechnungsbetrag erhält und den Rabatt in Euro zurückgibt. Verwenden Sie eine Mehrfachauswahl.", box: 18,
      lsg: [{ t: "code", x: ["public static double berechneRabatt(double betrag)", "{", "    if (betrag >= " + st.g2 + ")", "    {", "        return betrag * " + st.p2 + " / 100.0;", "    }", "    else if (betrag >= " + st.g1 + ")", "    {", "        return betrag * " + st.p1 + " / 100.0;", "    }", "    else", "    {", "        return 0;", "    }", "}"].join("\n") }],
      ew: [["Methodenkopf mit Parameter und Rückgabetyp", 2], ["Reihenfolge: größere Grenze zuerst", 2], ["Bedingungen mit >= korrekt", 2], ["Rabattberechnung in allen Zweigen", 2], ["Fall ohne Rabatt", 1]] });
  } });
  def({ key: "testfaelle", sheets: ["12.1-E11", "12.1-E10"], afb: "III", art: "Testen", kind: "java", gen: function (R, s) {
    var st = staffel(R);
    return T({ titel: "Testfälle mit Grenzwerten", vor: [{ t: "code", x: ["if (betrag >= " + st.g2 + ") { rabatt = " + st.p2 + "; }", "else if (betrag >= " + st.g1 + ") { rabatt = " + st.p1 + "; }", "else { rabatt = 0; }"].join("\n") }],
      a: "Planen Sie fünf Testfälle, mit denen die Rabattregel vollständig geprüft wird. Geben Sie jeweils den Betrag und den erwarteten Rabatt in Prozent an und begründen Sie die Auswahl.", box: 11,
      lsg: [{ t: "tab", head: ["Betrag", "erwarteter Rabatt", "Begründung"], rows: [[String(st.g1 - 1), "0 %", "knapp unter der ersten Grenze"], [String(st.g1), st.p1 + " %", "genau auf der Grenze (>=)"], [String(Math.round((st.g1 + st.g2) / 2)), st.p1 + " %", "mittlerer Bereich"], [String(st.g2), st.p2 + " %", "genau auf der oberen Grenze"], [String(st.g2 + 1000), st.p2 + " %", "deutlich darüber"]], w: [1800, 2200, 6456] }],
      ew: [["Je ein Testfall pro Bereich", 2], ["Grenzwerte genau auf den Grenzen", 2], ["Erwartete Ergebnisse korrekt", 1], ["Begründung", 1]] });
  } });
  def({ key: "elseif-fehler", sheets: ["12.1-E11"], afb: "III", art: "Fehler finden", kind: "java", gen: function (R, s) {
    var st = staffel(R);
    return T({ titel: "Eine Staffel, die nie greift", vor: [{ t: "code", x: ["if (betrag >= " + st.g1 + ")", "{", "    rabatt = " + st.p1 + ";", "}", "else if (betrag >= " + st.g2 + ")", "{", "    rabatt = " + st.p2 + ";", "}"].join("\n") }, { t: "p", x: "Ein Kunde mit " + (st.g2 + 500) + " Euro beschwert sich: Er hat nur " + st.p1 + " % Rabatt bekommen." }],
      a: "Erklären Sie, warum der höhere Rabatt nie gewährt wird, und korrigieren Sie den Code.", box: 11,
      lsg: [{ t: "p", x: "Bei else if wird nur die erste wahre Bedingung ausgeführt. Ein Betrag von " + (st.g2 + 500) + " Euro erfüllt bereits `betrag >= " + st.g1 + "`; der zweite Zweig wird gar nicht mehr geprüft. Die größere Grenze muss zuerst stehen:" }, { t: "code", x: ["if (betrag >= " + st.g2 + ")", "{", "    rabatt = " + st.p2 + ";", "}", "else if (betrag >= " + st.g1 + ")", "{", "    rabatt = " + st.p1 + ";", "}"].join("\n") }],
      ew: [["Erste wahre Bedingung gewinnt", 2], ["Bezug auf das Beispiel", 1], ["Korrigierte Reihenfolge", 2], ["Code vollständig", 1]] });
  } });
  def({ key: "struktogramm", sheets: ["12.1-E10"], afb: "II", art: "Darstellen", kind: "java", gen: function (R, s) {
    var g = pick(R, [50, 100, 150]), v = pick(R, [4.9, 5.9, 6.9]);
    var code = ["double versand;", "if (warenwert >= " + g + ")", "{", "    versand = 0;", '    System.out.println("Versandkostenfrei");', "}", "else", "{", "    versand = " + jd(v) + ";", "}", 'System.out.println("Versand: " + versand);'];
    return T({ titel: "Struktogramm", vor: [{ t: "code", x: code.join("\n") }], a: "Stellen Sie den Ablauf als Struktogramm (Nassi-Shneiderman) dar.", box: 14,
      lsg: [{ t: "nsd", body: ["double versand", { if: "warenwert >= " + g, then: ["versand = 0", "Ausgabe: Versandkostenfrei"], else: ["versand = " + jd(v)] }, "Ausgabe: Versand: versand"] }],
      ew: [["Verzweigungsblock mit Bedingung", 2], ["Ja-Zweig mit beiden Anweisungen", 1.5], ["Nein-Zweig", 1.5], ["Ausgabe danach, außerhalb der Verzweigung", 1]] });
  } });
  def({ key: "while-wertetabelle", sheets: ["12.1-E12"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var start = int(R, 1, 3), end = start + int(R, 3, 4), step = 1, f = pick(R, [2, 3, 5]);
    var i = start, sum = 0, rows = [["–", String(start), "0", "–"]];
    while (i <= end) { var cond = "true"; sum = sum + i * f; i = i + step; rows.push([String(rows.length), String(i), String(sum), cond]); }
    rows.push(["Prüfung", String(i), String(sum), "false"]);
    return T({ titel: "Wertetabelle zur Schleife", vor: [{ t: "code", x: ["int i = " + start + ";", "int summe = 0;", "while (i <= " + end + ")", "{", "    summe = summe + i * " + f + ";", "    i = i + 1;", "}", 'System.out.println("Summe: " + summe);'].join("\n") }],
      a: "Verfolgen Sie den Ablauf in einer Wertetabelle (Durchlauf, i, summe, Ergebnis der Bedingung). Geben Sie die Ausgabe an.", box: rows.length + 6,
      lsg: [{ t: "tab", head: ["Durchlauf", "i (nach dem Durchlauf)", "summe", "Bedingung vorher"], rows: rows, w: [1800, 3000, 2400, 3256] }, { t: "p", x: "Ausgabe: `Summe: " + sum + "`" }],
      ew: [["Startwerte", 1], ["Werte je Durchlauf korrekt", rows.length - 2 > 4 ? 4 : 3], ["Abbruch erkannt", 1], ["Ausgabe", 1]] });
  } });
  def({ key: "while-zu-for", sheets: ["12.1-E12b", "12.1-E12"], afb: "II", art: "Umformen", kind: "java", gen: function (R, s) {
    var n = int(R, 4, 8);
    return T({ titel: "while in for umschreiben", vor: [{ t: "code", x: ["int rate = 1;", "while (rate <= " + n + ")", "{", '    System.out.println("Rate " + rate + " von ' + n + '");', "    rate = rate + 1;", "}"].join("\n") }],
      a: "Schreiben Sie die Schleife als for-Schleife. Benennen Sie die drei Bestandteile im Schleifenkopf.", box: 9,
      lsg: [{ t: "code", x: ["for (int rate = 1; rate <= " + n + "; rate++)", "{", '    System.out.println("Rate " + rate + " von ' + n + '");', "}"].join("\n") }, { t: "p", x: "Startwert `int rate = 1`, Bedingung `rate <= " + n + "`, Veränderung `rate++`." }],
      ew: [["for-Kopf korrekt", 2], ["Rumpf übernommen", 1], ["Drei Bestandteile benannt", 2]] });
  } });
  def({ key: "schleife-ratenplan", sheets: ["12.1-E12", "12.1-E12b"], afb: "III", art: "Implementieren", kind: "java", gen: function (R, s) {
    var betrag = pick(R, [600, 900, 1200, 1500]), n = pick(R, [3, 4, 6]);
    return T({ titel: "Ratenplan", vor: [{ t: "p", x: "Die " + s.firma + " bietet Ratenzahlung an. Für einen Betrag von " + betrag + " Euro in " + n + " Raten soll ausgegeben werden:" }, { t: "code", x: Array.from({ length: n }, function (_, i) { return "Rate " + (i + 1) + " von " + n + ": " + jd(betrag / n) + " Euro"; }).concat(["Summe: " + jd(betrag) + " Euro"]).join("\n") }],
      a: "Schreiben Sie eine Methode `ratenplan(double betrag, int anzahl)`, die diese Ausgabe für beliebige Beträge und Ratenzahlen erzeugt. Die Summe soll in der Schleife aufaddiert werden.", box: 16,
      lsg: [{ t: "code", x: ["public static void ratenplan(double betrag, int anzahl)", "{", "    double rate = betrag / anzahl;", "    double summe = 0;", "    for (int i = 1; i <= anzahl; i++)", "    {", '        System.out.println("Rate " + i + " von " + anzahl + ": " + rate + " Euro");', "        summe = summe + rate;", "    }", '    System.out.println("Summe: " + summe + " Euro");', "}"].join("\n") }],
      ew: [["Methodenkopf mit zwei Parametern, void", 1], ["Ratenhöhe berechnet", 1], ["Schleife mit korrekten Grenzen", 2], ["Ausgabe je Rate", 2], ["Summe vor der Schleife 0, in der Schleife addiert, danach ausgegeben", 2]] });
  } });
  def({ key: "assoziation", sheets: ["12.1-E13"], afb: "III", art: "Implementieren", kind: "java", gen: function (R, s) {
    var p = PARTNER[0], c = pick(R, ["Rechnung", "Auftrag", "Bestellung"]);
    return T({ titel: "Zwei Klassen arbeiten zusammen", vor: [{ t: "p", x: "Eine " + c + " der " + s.firma + " kennt den " + p.cls + "n, an den sie geht (Assoziation " + c + " → " + p.cls + "). Die Klasse " + p.cls + " ist fertig:" }, { t: "uml", name: p.cls, attrs: p.attrs.map(umlA), meths: p.attrs.map(function (a) { return "+ " + getter(a) + "(): " + a.t; }) }, { t: "uml", name: c, attrs: ["- nummer: int", "- betrag: double", "- kunde: Kunde"], meths: ["+ " + c + "(nummer: int, betrag: double, kunde: Kunde)", "+ berechneZahlbetrag(): double", "+ anzeigen(): void"] }],
      a: "Implementieren Sie die Klasse " + c + ". `berechneZahlbetrag()` zieht den Rabatt des Kunden vom Betrag ab. `anzeigen()` gibt Nummer, Name des Kunden und Zahlbetrag aus. Erläutern Sie, warum die " + c + " den Rabatt beim Kunden erfragt, statt ihn selbst zu speichern.", box: 26,
      lsg: [{ t: "code", x: ["public class " + c, "{", "    private int nummer;", "    private double betrag;", "    private Kunde kunde;", "", "    public " + c + "(int nummer, double betrag, Kunde kunde)", "    {", "        this.nummer = nummer;", "        this.betrag = betrag;", "        this.kunde = kunde;", "    }", "", "    public double berechneZahlbetrag()", "    {", "        return betrag - betrag * kunde.getRabattProzent() / 100;", "    }", "", "    public void anzeigen()", "    {", '        System.out.println("Nr. " + nummer + " an " + kunde.getName() + ": " + berechneZahlbetrag() + " Euro");', "    }", "}"].join("\n") }, { t: "p", x: "Der Rabatt ist eine Eigenschaft des Kunden. Würde jede " + c + " ihn speichern, stünde er mehrfach im Programm (Redundanz); eine Änderung müsste an allen Stellen nachgezogen werden." }],
      ew: [["Attribut vom Typ Kunde", 2], ["Konstruktor mit this", 2], ["Botschaft getRabattProzent() an den Kunden", 2], ["Berechnung", 1], ["anzeigen mit getName() und Methodenaufruf", 2], ["Begründung (Redundanz)", 2]] });
  } });
  def({ key: "sequenz", sheets: ["12.1-E14", "12.1-E13"], afb: "II", art: "Darstellen", kind: "java", gen: function (R, s) {
    return T({ titel: "Sequenzdiagramm", vor: [{ t: "code", x: ["// in der Klasse Rechnung", "public void anzeigen()", "{", "    String n = kunde.getName();", "    double r = kunde.getRabattProzent();", '    System.out.println(n + ": " + berechneZahlbetrag());', "}", "", "// in main", "Kunde k1 = new Kunde(101, \"" + s.firma + "\", 5.0);", "Rechnung r1 = new Rechnung(1001, 400.0, k1);", "r1.anzeigen();"].join("\n") }],
      a: "Stellen Sie den Ablauf von `r1.anzeigen()` als Sequenzdiagramm dar (Objekte mit Lebenslinien, Botschaften, Rückgaben).", box: 18,
      lsg: [{ t: "tab", head: ["Nr.", "Von", "An", "Botschaft / Rückgabe"], rows: [["1", ":main", "r1:Rechnung", "anzeigen()"], ["2", "r1:Rechnung", "k1:Kunde", "getName()"], ["3", "k1:Kunde", "r1:Rechnung", "Rückgabe: \"" + s.firma + "\" (gestrichelt)"], ["4", "r1:Rechnung", "k1:Kunde", "getRabattProzent()"], ["5", "k1:Kunde", "r1:Rechnung", "Rückgabe: 5.0 (gestrichelt)"], ["6", "r1:Rechnung", "r1:Rechnung", "berechneZahlbetrag() (Selbstaufruf)"]], w: [800, 2300, 2300, 5056] }],
      ew: [["Drei Lebenslinien (main, r1, k1)", 1], ["Reihenfolge der Botschaften", 2], ["Rückgaben gestrichelt", 2], ["Selbstaufruf berechneZahlbetrag", 1]] });
  } });
  def({ key: "arraylist-verfolgen", sheets: ["12.1-E15"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var a = s.attrs[s.text].w;
    var steps = [['liste.add("' + a[0] + '");', [a[0]]], ['liste.add("' + a[1] + '");', [a[0], a[1]]], ['liste.add(0, "' + a[2] + '");', [a[2], a[0], a[1]]], ["liste.remove(1);", [a[2], a[1]]], ['liste.add("' + a[0] + '");', [a[2], a[1], a[0]]]];
    return T({ titel: "Eine Liste verfolgen", vor: [{ t: "code", x: ["ArrayList<String> liste = new ArrayList<>();"].concat(steps.map(function (x) { return x[0]; }), ["System.out.println(liste.get(1) + \" \" + liste.size());"]).join("\n") }],
      a: "Geben Sie nach jeder Anweisung den Inhalt der Liste an und notieren Sie die Ausgabe.", box: 10,
      lsg: [{ t: "tab", head: ["Anweisung", "Inhalt der Liste"], rows: steps.map(function (x) { return ["`" + x[0] + "`", "[" + x[1].join(", ") + "]"]; }), w: [4600, 5856] }, { t: "p", x: "Ausgabe: `" + a[1] + " 3`" }],
      ew: [["add am Ende", 1], ["add(0, …) am Anfang", 1.5], ["remove(1) entfernt das zweite Element", 1.5], ["Ausgabe mit get(1) und size()", 2]] });
  } });
  def({ key: "foreach-methode", sheets: ["12.1-E15", "12.1-E16"], afb: "III", art: "Implementieren", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl], b = s.attrs[s.bool], t = s.attrs[s.text];
    return T({ titel: "Methoden über eine Liste", vor: [{ t: "p", x: "Die Klasse " + s.samm + " verwaltet alle " + s.plural + " in einer Liste: `private ArrayList<" + s.cls + "> " + s.feld + ";` Die Klasse " + s.cls + " hat Getter für alle Attribute." }],
      a: "Schreiben Sie in der Klasse " + s.samm + " drei Methoden: a) `summe()` liefert die Summe von " + z.txt.replace(/ in Euro/, "") + " aller " + s.plural + ". b) `anzahl" + cap(b.n) + "()` zählt, wie viele " + s.plural + " die Bedingung „" + b.txt.replace(/^ob /, "") + "“ erfüllen. c) `suche(String " + t.n + ")` liefert das erste Objekt mit diesem Wert oder `null`.", box: 26,
      lsg: [{ t: "code", x: ["public double summe()", "{", "    double s = 0;", "    for (" + s.cls + " x : " + s.feld + ")", "    {", "        s = s + x." + getter(z) + "();", "    }", "    return s;", "}", "", "public int anzahl" + cap(b.n) + "()", "{", "    int n = 0;", "    for (" + s.cls + " x : " + s.feld + ")", "    {", "        if (x." + getter(b) + "())", "        {", "            n++;", "        }", "    }", "    return n;", "}", "", "public " + s.cls + " suche(String " + t.n + ")", "{", "    for (" + s.cls + " x : " + s.feld + ")", "    {", "        if (x." + getter(t) + "().equals(" + t.n + "))", "        {", "            return x;", "        }", "    }", "    return null;", "}"].join("\n") }],
      ew: [["a) Summe: Startwert, for-each, Getter, return", 3], ["b) Zählen mit Bedingung", 3], ["c) Suche mit equals", 2], ["c) return null erst nach der Schleife", 2]] });
  } });
  def({ key: "suche-fehler", sheets: ["12.1-E16"], afb: "III", art: "Fehler finden", kind: "java", gen: function (R, s) {
    var t = s.attrs[s.text];
    return T({ titel: "Eine Suche, die zu früh aufgibt", vor: [{ t: "code", x: ["public " + s.cls + " suche(String " + t.n + ")", "{", "    for (" + s.cls + " x : " + s.feld + ")", "    {", "        if (x." + getter(t) + "().equals(" + t.n + "))", "        {", "            return x;", "        }", "        else", "        {", "            return null;", "        }", "    }", "    return null;", "}"].join("\n") }, { t: "p", x: "Die Liste enthält drei Objekte; gesucht wird das dritte (" + t.w[2] + "). Die Methode liefert `null`." }],
      a: "Erklären Sie den Fehler am Beispiel und korrigieren Sie die Methode.", box: 11,
      lsg: [{ t: "p", x: "Schon beim ersten Objekt wird entschieden: Es passt nicht, also wird sofort `return null` ausgeführt und die Methode verlassen. Das zweite und dritte Objekt werden nie geprüft. Korrektur: den else-Zweig streichen; `return null;` steht nur nach der Schleife." }],
      ew: [["Erstes Objekt entscheidet, Methode endet", 2], ["Bezug auf das Beispiel", 2], ["Korrektur", 2]] });
  } });
  def({ key: "generalisierung", sheets: ["12.1-E17"], afb: "III", art: "Modellieren", kind: "java", gen: function (R, s) {
    var v = pick(R, VERERB);
    return T({ titel: "Generalisierung", vor: [{ t: "p", x: "Bei der " + v.firma + " gibt es zwei Klassen mit viel gleichem Code:" }, { t: "uml", name: v.subs[0][0], attrs: v.gem.concat([v.subs[0][1]]).map(umlA), meths: ["+ anzeigen(): void"] }, { t: "uml", name: v.subs[1][0], attrs: v.gem.concat([v.subs[1][1]]).map(umlA), meths: ["+ anzeigen(): void"] }],
      a: "Beseitigen Sie die Redundanz: Erstellen Sie ein UML-Klassendiagramm mit einer Oberklasse " + v.ober + " und den beiden Unterklassen. Begründen Sie, warum diese Lösung wartungsfreundlicher ist.", box: 22,
      lsg: [{ t: "uml", name: v.ober, attrs: v.gem.map(umlA).map(function (x) { return x.replace("- ", "# "); }), meths: ["+ anzeigen(): void"] }, { t: "p", x: v.subs[0][0] + " und " + v.subs[1][0] + " erben von " + v.ober + " (Pfeil mit hohler Dreiecksspitze zur Oberklasse). " + v.subs[0][0] + ": `" + umlA(v.subs[0][1]) + "`; " + v.subs[1][0] + ": `" + umlA(v.subs[1][1]) + "`. Gemeinsame Attribute und Methoden stehen nur einmal in der Oberklasse; Änderungen erfolgen an einer Stelle und gelten für beide Unterklassen. (Sichtbarkeit `#` protected oder `-` mit Gettern ist beides vertretbar.)" }],
      ew: [["Oberklasse mit gemeinsamen Attributen", 3], ["Unterklassen nur mit Besonderheiten", 2], ["Vererbungspfeil korrekt", 2], ["Begründung Wartbarkeit/Redundanz", 3]] });
  } });
  def({ key: "unterklasse-code", sheets: ["12.1-E17"], afb: "II", art: "Implementieren", kind: "java", gen: function (R, s) {
    var v = pick(R, VERERB), sub = v.subs[0], a = sub[1];
    return T({ titel: "Unterklasse mit extends", vor: [{ t: "p", x: "Die Oberklasse " + v.ober + " hat einen Konstruktor `" + v.ober + "(" + v.gem.map(function (g) { return g.t + " " + g.n; }).join(", ") + ")`. " + sub[2] }],
      a: "Programmieren Sie die Klasse " + sub[0] + " mit ihrem zusätzlichen Attribut und einem Konstruktor, der alle Werte entgegennimmt und den Konstruktor der Oberklasse nutzt.", box: 14,
      lsg: [{ t: "code", x: ["public class " + sub[0] + " extends " + v.ober, "{", "    private " + a.t + " " + a.n + ";", "", "    public " + sub[0] + "(" + v.gem.map(function (g) { return g.t + " " + g.n; }).concat([a.t + " " + a.n]).join(", ") + ")", "    {", "        super(" + v.gem.map(function (g) { return g.n; }).join(", ") + ");", "        this." + a.n + " = " + a.n + ";", "    }", "}"].join("\n") }],
      ew: [["extends", 1], ["zusätzliches Attribut", 1], ["Konstruktor mit allen Parametern", 2], ["super(…) als erste Anweisung", 2], ["this-Zuweisung", 1]] });
  } });
  def({ key: "ueberschreiben", sheets: ["12.1-E18"], afb: "II", art: "Erläutern", kind: "java", gen: function (R, s) {
    return T({ titel: "Überschreiben und abstrakte Klassen", a: "Erläutern Sie an einem Beispiel aus der Kundenverwaltung (Oberklasse Kunde, Unterklassen Firmenkunde und Privatkunde), was „Methoden überschreiben“ bedeutet. Erläutern Sie außerdem, warum die Klasse Kunde als abstrakt deklariert werden sollte und was das für `new Kunde(…)` bedeutet.", box: 13,
      lsg: [{ t: "p", x: "Überschreiben: Eine Unterklasse definiert eine geerbte Methode mit gleicher Signatur neu, z. B. `berechneRabatt(double betrag)` liefert bei Firmenkunden 5 %, bei Privatkunden 2 %. Beim Aufruf wird die Fassung der tatsächlichen Klasse des Objekts ausgeführt. Abstrakt: Es gibt keinen Kunden, der weder Firmen- noch Privatkunde ist; `abstract class Kunde` verhindert, dass solche Objekte entstehen. `new Kunde(…)` führt zu einem Übersetzungsfehler; Objekte entstehen nur aus den Unterklassen, können aber in einer Variablen oder Liste vom Typ Kunde gespeichert werden." }],
      ew: [["Überschreiben: gleiche Signatur, neue Umsetzung", 2], ["Beispiel", 1], ["Ausgeführt wird die Fassung der Objektklasse", 1], ["Abstrakt begründet", 1], ["new Kunde nicht möglich", 1]] });
  } });
  def({ key: "try-catch", sheets: ["12.1-E19"], afb: "III", art: "Implementieren", kind: "java", gen: function (R, s) {
    var n = s.attrs[s.menge];
    return T({ titel: "Eingabe absichern", vor: [{ t: "p", x: "Bei der Eingabe von " + n.txt + " tippen Mitarbeitende manchmal Buchstaben ein. Das Programm stürzt dann mit einer `InputMismatchException` ab." }],
      a: "Schreiben Sie eine Methode `int leseZahl(Scanner sc)`, die so lange nachfragt, bis eine ganze Zahl eingegeben wurde, und diese zurückgibt. Fangen Sie die Ausnahme ab und erläutern Sie, warum im catch-Block die falsche Eingabe aus dem Eingabespeicher entfernt werden muss.", box: 20,
      lsg: [{ t: "code", x: ["public static int leseZahl(Scanner sc)", "{", "    while (true)", "    {", "        try", "        {", '            System.out.print("' + cap(n.n) + ': ");', "            return sc.nextInt();", "        }", "        catch (InputMismatchException e)", "        {", '            System.out.println("Bitte eine ganze Zahl eingeben.");', "            sc.nextLine(); // falsche Eingabe entfernen", "        }", "    }", "}"].join("\n") }, { t: "p", x: "Ohne `sc.nextLine()` bleibt der Text im Eingabespeicher; `nextInt()` scheitert bei jedem Durchlauf erneut daran – eine Endlosschleife." }],
      ew: [["Schleife bis zur gültigen Eingabe", 2], ["try mit nextInt", 2], ["catch mit passender Ausnahme und Meldung", 2], ["Puffer leeren mit nextLine", 1], ["Erläuterung Endlosschleife", 1]] });
  } });
  def({ key: "gui-dialog", sheets: ["12.1-E20"], afb: "II", art: "Erläutern", kind: "java", gen: function (R, s) {
    var k = pick(R, [["Excel Grundlagen", "Kassensystem Start", "Datenschutz kompakt"], ["Lager kompakt", "Buchhaltung Start", "Präsentieren"]]);
    return T({ titel: "Dialogfenster", vor: [{ t: "code", x: ['String[] kurse = {"' + k.join('", "') + '"};', 'String kurs = (String) JOptionPane.showInputDialog(null, "Welche Schulung?", "Buchung",', "        JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);", 'String eingabe = JOptionPane.showInputDialog("Wie viele Teilnehmende?");', "int teilnehmer = Integer.parseInt(eingabe);", 'JOptionPane.showMessageDialog(null, "Gebucht: " + kurs + ", " + teilnehmer + " Personen");'].join("\n") }],
      a: "Erläutern Sie, was der Code nacheinander anzeigt. Erläutern Sie außerdem, warum für die Schulung eine Auswahlliste sinnvoller ist als ein Eingabefeld, warum `Integer.parseInt` nötig ist und was passiert, wenn bei der Teilnehmerzahl auf „Abbrechen“ geklickt wird.", box: 12,
      lsg: [{ t: "p", x: "Zuerst erscheint ein Fenster mit einer Auswahlliste der Schulungen (vorausgewählt: " + k[0] + "), dann ein Eingabefenster für die Teilnehmerzahl, zum Schluss ein Meldungsfenster mit der Buchung. Die Auswahlliste verhindert Tippfehler beim Kursnamen. `showInputDialog` liefert immer einen Text; zum Rechnen muss er mit `Integer.parseInt` in eine ganze Zahl umgewandelt werden. Bei „Abbrechen“ liefert `showInputDialog` null; `Integer.parseInt(null)` wirft eine NumberFormatException, das Programm bricht ab. Abhilfe: vorher `if (eingabe == null)` prüfen und Tippfehler mit try/catch abfangen." }],
      ew: [["Ablauf der drei Fenster", 2], ["Auswahlliste verhindert Tippfehler", 1], ["parseInt: Text → Zahl", 1], ["Abbrechen liefert null, Absturz ohne Prüfung", 2]] });
  } });
  def({ key: "gui-ereignis", sheets: ["12.1-E22"], afb: "II", art: "Erläutern", kind: "java", gen: function (R, s) {
    var v = pick(R, [["berechnenKnopf", "Berechnen", "betragFeld", "Zahlbetrag: ", "betrag - betrag * 5 / 100", "Double.parseDouble"], ["buchenKnopf", "Buchen", "anzahlFeld", "Gebucht: ", "anzahl * 340.0", "Integer.parseInt"]]);
    var typ = v[5] === "Double.parseDouble" ? "double" : "int", n = v[2].replace("Feld", "");
    return T({ titel: "Ereignissteuerung", vor: [{ t: "code", x: ["public class Fenster implements ActionListener", "{", "    // … im Konstruktor:", "    " + v[0] + ".addActionListener(this);", "", "    public void actionPerformed(ActionEvent e)", "    {", "        if (e.getSource() == " + v[0] + ")", "        {", "            try", "            {", "                " + typ + " " + n + " = " + v[5] + "(" + v[2] + ".getText());", '                meldung.setText("' + v[3] + '" + (' + v[4].replace("anzahl", n).replace(/betrag/g, n) + "));", "            }", "            catch (NumberFormatException ex)", "            {", '                meldung.setText("Bitte eine Zahl eingeben.");', "            }", "        }", "    }", "}"].join("\n") }],
      a: "Erläutern Sie das Prinzip der Ereignissteuerung am Beispiel: Was passiert vom Klick auf „" + v[1] + "“ bis zur Anzeige im Fenster? Erläutern Sie außerdem, wozu `addActionListener(this)` und `e.getSource()` dienen und was bei der Eingabe „zwölf“ passiert.", box: 13,
      lsg: [{ t: "p", x: "Das Programm läuft nicht einmal von oben nach unten durch, sondern wartet auf Ereignisse; die Reihenfolge bestimmt die Person am Bildschirm. Mit `implements ActionListener` wird die Klasse zum Zuhörer, `" + v[0] + ".addActionListener(this)` meldet das Objekt bei der Schaltfläche an. Beim Klick ruft Java `actionPerformed(e)` auf; `e.getSource()` liefert die Schaltfläche, an der das Ereignis passiert ist, so lässt sich „" + v[1] + "“ von anderen Schaltflächen unterscheiden. `getText()` liefert einen Text, `" + v[5] + "` wandelt ihn in eine Zahl um. Bei „zwölf“ wird eine NumberFormatException geworfen; der catch-Block zeigt „Bitte eine Zahl eingeben.“, das Fenster bleibt offen." }],
      ew: [["Programm wartet auf Ereignisse", 1], ["Zuhörer: implements und addActionListener(this)", 2], ["actionPerformed beim Klick, getSource unterscheidet Schaltflächen", 2], ["Umwandlung Text → Zahl", 1], ["NumberFormatException, catch-Block meldet", 1]] });
  } });

  /* Ergänzungen: Reproduktion und Problemlösen in Reihe 2 und 3 */
  def({ key: "methodenkopf-teile", sheets: ["12.1-E07", "12.1-E08"], afb: "I", art: "Benennen", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl], kopf = "public static double berechneBrutto(double netto)";
    var L = [["public", "Sichtbarkeit: von außen aufrufbar"], ["static", "Methode gehört zur Klasse, Aufruf ohne Objekt"], ["double (vor dem Namen)", "Rückgabetyp: liefert eine Kommazahl"], ["berechneBrutto", "Methodenname (Verb, klein, camelCase)"], ["(double netto)", "Parameterliste: ein Parameter vom Typ double"], ["{ … }", "Methodenrumpf mit den Anweisungen"]];
    return T({ titel: "Aufbau einer Methode", vor: [{ t: "code", x: kopf + "\n{\n    return netto * 1.19;\n}" }], a: "Benennen Sie die Bestandteile der Methode und erläutern Sie jeweils ihre Bedeutung.",
      nach: [{ t: "tab", head: ["Bestandteil", "Bezeichnung und Bedeutung"], rows: L.map(function (r) { return ["`" + r[0] + "`", ""]; }), w: [3200, 7256] }],
      lsg: [{ t: "tab", head: ["Bestandteil", "Bezeichnung und Bedeutung"], rows: L.map(function (r) { return ["`" + r[0] + "`", r[1]]; }), w: [3200, 7256] }], ew: L.map(function (r) { return [r[0], 1]; }) });
  } });
  def({ key: "methoden-zerlegen", sheets: ["12.1-E07"], afb: "III", art: "Strukturieren und begründen", kind: "java", gen: function (R, s) {
    var t = s.attrs[s.text], a = t.w;
    var code = ["public static void main(String[] args)", "{", '    System.out.println("' + s.firma + '");', '    System.out.println("====================");', '    System.out.println("' + cap(t.n) + ': ' + a[0] + '");', '    System.out.println("' + s.firma + '");', '    System.out.println("====================");', '    System.out.println("' + cap(t.n) + ': ' + a[1] + '");', '    System.out.println("' + s.firma + '");', '    System.out.println("====================");', '    System.out.println("' + cap(t.n) + ': ' + a[2] + '");', "}"];
    return T({ titel: "Doppelten Code in Methoden auslagern", vor: [{ t: "code", x: code.join("\n") }], a: "Beurteilen Sie den Programmaufbau. Strukturieren Sie das Programm um, indem Sie eine Methode `kopf()` schreiben und aufrufen. Begründen Sie zwei Vorteile Ihrer Lösung.", box: 18,
      lsg: [{ t: "code", x: ["public static void kopf()", "{", '    System.out.println("' + s.firma + '");', '    System.out.println("====================");', "}", "", "public static void main(String[] args)", "{", "    kopf();", '    System.out.println("' + cap(t.n) + ': ' + a[0] + '");', "    kopf();", '    System.out.println("' + cap(t.n) + ': ' + a[1] + '");', "    kopf();", '    System.out.println("' + cap(t.n) + ': ' + a[2] + '");', "}"].join("\n") }, { t: "p", x: "Vorteile: Der Kopf steht nur einmal im Code; eine Änderung (z. B. neue Firmierung) erfolgt an einer Stelle. Das Programm ist kürzer und lesbarer, die Methode lässt sich wiederverwenden und einzeln testen." }],
      ew: [["Beurteilung: Redundanz erkannt", 2], ["Methode kopf() korrekt", 2], ["Aufrufe in main", 2], ["Zwei begründete Vorteile", 2]] });
  } });
  def({ key: "methoden-fehler", sheets: ["12.1-E08"], afb: "III", art: "Fehler finden", kind: "java", gen: function (R, s) {
    var z = s.attrs[s.zahl];
    var code = ["public static void berechneRabatt(double betrag)", "{", "    double rabatt = betrag * 0.05;", "}", "", "public static void main(String[] args)", "{", "    double r = berechneRabatt(" + jd(z.w[0]) + ");", '    System.out.println("Rabatt: " + r);', "    berechneRabatt();", "}"];
    return T({ titel: "Fehler bei Parametern und Rückgabe", vor: [{ t: "code", x: code.map(function (l, i) { return (i + 1 < 10 ? " " : "") + (i + 1) + "  " + l; }).join("\n") }],
      a: "Das Programm lässt sich nicht übersetzen. Erläutern Sie die drei Fehler und notieren Sie die korrigierte Methode und den korrigierten Aufruf.", box: 15,
      lsg: [{ t: "ul", items: ["Zeile 1: Rückgabetyp `void`, obwohl ein Ergebnis geliefert werden soll → `double`.", "Zeile 3: Es fehlt `return rabatt;` – ohne return kommt das Ergebnis nicht beim Aufrufer an.", "Zeile 10: Aufruf ohne Argument; die Methode erwartet einen double-Wert."] }, { t: "code", x: ["public static double berechneRabatt(double betrag)", "{", "    double rabatt = betrag * 0.05;", "    return rabatt;", "}", "...", "double r = berechneRabatt(" + jd(z.w[0]) + ");"].join("\n") }],
      ew: [["void statt double erkannt", 2], ["fehlendes return erkannt", 2], ["Aufruf ohne Argument erkannt", 2], ["Korrektur", 2]] });
  } });
  def({ key: "schleifen-begriffe", sheets: ["12.1-E12", "12.1-E12b"], afb: "I", art: "Erläutern", kind: "java", gen: function (R, s) {
    return T({ titel: "Bestandteile einer Zählschleife", a: "Erläutern Sie die drei Bestandteile einer Zählschleife an einem selbst gewählten Beispiel mit while. Erläutern Sie, was eine Endlosschleife ist und wodurch sie entsteht.", box: 11,
      lsg: [{ t: "code", x: "int i = 1;            // Startwert\nwhile (i <= 5)        // Bedingung\n{\n    System.out.println(i);\n    i = i + 1;        // Veränderung\n}" }, { t: "p", x: "Startwert: Initialisierung der Zählvariablen. Bedingung: wird vor jedem Durchlauf geprüft; ist sie falsch, endet die Schleife. Veränderung: bringt die Zählvariable dem Ende näher. Endlosschleife: Die Bedingung wird nie falsch, meist weil die Veränderung fehlt oder in die falsche Richtung zählt." }],
      ew: [["Startwert", 1], ["Bedingung (vor jedem Durchlauf geprüft)", 1.5], ["Veränderung", 1], ["Beispiel", 1], ["Endlosschleife mit Ursache", 1.5]] });
  } });
  def({ key: "wie-oft", sheets: ["12.1-E12", "12.1-E12b"], afb: "I", art: "Bestimmen", kind: "java", gen: function (R, s) {
    var a = int(R, 2, 4), b = a + int(R, 3, 6), c = int(R, 5, 9);
    var L = [["for (int i = 0; i < " + c + "; i++)", c], ["for (int i = 1; i <= " + c + "; i++)", c], ["for (int i = " + a + "; i <= " + b + "; i++)", b - a + 1], ["for (int i = 0; i <= 10; i = i + 2)", 6], ["int i = 10; while (i > 0) { i = i - 3; }", 4], ["int i = " + c + "; while (i < " + c + ") { i++; }", 0]];
    var rows = some(R, L, 5);
    return T({ titel: "Wie oft läuft die Schleife?", a: "Geben Sie an, wie oft der Schleifenrumpf jeweils ausgeführt wird.", nach: [{ t: "tab", head: ["Schleife", "Anzahl"], rows: rows.map(function (r) { return ["`" + r[0] + "`", ""]; }), w: [8200, 2256] }],
      lsg: [{ t: "tab", head: ["Schleife", "Anzahl"], rows: rows.map(function (r) { return ["`" + r[0] + "`", String(r[1])]; }), w: [8200, 2256] }], ew: rows.map(function (r) { return [r[0] + " → " + r[1], 1]; }) });
  } });
  def({ key: "assoziation-begriffe", sheets: ["12.1-E13", "12.1-E15"], afb: "I", art: "Erläutern", kind: "java", gen: function (R, s) {
    return T({ titel: "Assoziation und Multiplizität", vor: [{ t: "code", x: "Rechnung ──────────────► Kunde\n           1           \n\nRechnung ──────────────► Rechnungsposition\n           1..*" }],
      a: "Erläutern Sie, was eine Assoziation im Klassendiagramm ausdrückt. Erläutern Sie die Angaben 1 und 1..* an den beiden Beispielen und beschreiben Sie, wie sie jeweils in Java umgesetzt werden.", box: 11,
      lsg: [{ t: "p", x: "Eine Assoziation zeigt, dass Objekte einer Klasse Objekte einer anderen Klasse kennen und ihnen Botschaften schicken können (Pfeil: Richtung, in der die Klasse die andere kennt). 1: Jede Rechnung kennt genau einen Kunden → Attribut `private Kunde kunde;`. 1..*: Eine Rechnung hat mindestens eine, beliebig viele Positionen → `private ArrayList<Rechnungsposition> positionen;`" }],
      ew: [["Assoziation erläutert", 2], ["1 mit Umsetzung als Attribut", 2], ["1..* mit Umsetzung als ArrayList", 2]] });
  } });
  def({ key: "arraylist-methoden", sheets: ["12.1-E15"], afb: "I", art: "Zuordnen", kind: "java", gen: function (R, s) {
    var L = [["liste.add(x)", "fügt x am Ende an"], ["liste.add(0, x)", "fügt x an Position 0 ein"], ["liste.get(i)", "liefert das Element an Position i"], ["liste.size()", "liefert die Anzahl der Elemente"], ["liste.remove(i)", "entfernt das Element an Position i"], ["liste.isEmpty()", "prüft, ob die Liste leer ist"]];
    var rows = some(R, L, 5);
    return T({ titel: "Methoden der ArrayList", a: "Beschreiben Sie, was die Methoden der ArrayList `" + s.feld + "` jeweils bewirken. Erläutern Sie, warum eine ArrayList für die " + s.plural + " besser geeignet ist als einzelne Attribute.", nach: [{ t: "tab", head: ["Aufruf", "Wirkung"], rows: rows.map(function (r) { return ["`" + r[0].replace("liste", s.feld) + "`", ""]; }), w: [3600, 6856] }], box: 5,
      lsg: [{ t: "tab", head: ["Aufruf", "Wirkung"], rows: rows.map(function (r) { return ["`" + r[0].replace("liste", s.feld) + "`", r[1]]; }), w: [3600, 6856] }, { t: "p", x: "Die Anzahl der " + s.plural + " ist vorher nicht bekannt; die Liste wächst mit, und alle Elemente lassen sich mit einer Schleife verarbeiten." }],
      ew: rows.map(function (r) { return [r[0], 1]; }).concat([["Begründung", 1]]) });
  } });

  /* ---------- Ergänzungen Dezember 2026: Arrays, switch-case, do-while ---------- */
  function dAttr(s) { return s.attrs.filter(function (a) { return a.t === "double"; })[0]; }
  def({ key: "array-ausgabe", sheets: ["12.1-E21"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var v = some(R, [120.0, 89.5, 1200.0, 45.0, 310.0, 560.0, 1500.0, 99.5], 4), g = pick(R, [100, 300, 500]), sum = 0, n = 0, rows = [];
    v.forEach(function (x, i) { sum += x; if (x > g) n++; rows.push([String(i), jd(x), jd(sum), String(n)]); });
    var code = ["double[] betraege = {" + v.map(jd).join(", ") + "};", "double summe = 0;", "int anzahl = 0;", "for (int i = 0; i < betraege.length; i++)", "{", "    summe = summe + betraege[i];", "    if (betraege[i] > " + g + ")", "    {", "        anzahl++;", "    }", "}", 'System.out.println("Summe: " + summe);', 'System.out.println("Über ' + g + ' Euro: " + anzahl);'].join("\n");
    return T({ titel: "Ein Array auswerten", vor: [{ t: "p", x: "Die " + s.firma + " wertet die Beträge der letzten Aufträge aus:" }, { t: "code", x: code }],
      a: "Bestimmen Sie die Ausgabe. Stellen Sie Ihren Rechenweg in einer Wertetabelle mit den Spalten i, betraege[i], summe und anzahl dar.", box: 12,
      lsg: [{ t: "tab", head: ["i", "betraege[i]", "summe", "anzahl"], rows: rows, w: [1500, 2900, 2900, 2156] }, { t: "p", x: "Ausgabe: `Summe: " + jd(sum) + "` und `Über " + g + " Euro: " + n + "`" }],
      ew: [["i und betraege[i] je Durchlauf", 2], ["summe je Durchlauf", 2], ["anzahl korrekt erhöht", 1], ["Ausgabe", 1]] });
  } });
  def({ key: "array-methoden", sheets: ["12.1-E21"], afb: "III", art: "Implementieren", kind: "java", gen: function (R, s) {
    var d = dAttr(s), w = pick(R, [["durchschnitt", "den Durchschnitt aller Werte"], ["maximum", "den größten Wert"]]);
    var body = w[0] === "durchschnitt" ? ["    double summe = 0;", "    for (int i = 0; i < werte.length; i++)", "    {", "        summe = summe + werte[i];", "    }", "    return summe / werte.length;"] : ["    double max = werte[0];", "    for (int i = 1; i < werte.length; i++)", "    {", "        if (werte[i] > max)", "        {", "            max = werte[i];", "        }", "    }", "    return max;"];
    return T({ titel: "Methode mit Array-Parameter", vor: [{ t: "p", x: "Die " + s.firma + " speichert " + d.txt + " mehrerer " + s.plural + " in einem Array `double[] werte`." }],
      a: "Schreiben Sie eine Methode `public static double " + w[0] + "(double[] werte)`, die " + w[1] + " zurückgibt. Erläutern Sie, warum die Schleife bis `werte.length` läuft und nicht bis zu einer festen Zahl.", box: 15,
      lsg: [{ t: "code", x: ["public static double " + w[0] + "(double[] werte)", "{"].concat(body, ["}"]).join("\n") }, { t: "p", x: "Mit `werte.length` funktioniert die Methode für Arrays jeder Länge; eine feste Zahl würde bei kürzeren Arrays abstürzen und bei längeren Werte auslassen." }],
      ew: [["Methodenkopf mit Array-Parameter und Rückgabetyp", 1], ["Hilfsvariable richtig initialisiert", 1], ["Schleife über alle Indizes", 2], ["Berechnung in der Schleife", 2], ["return", 1], ["Begründung length", 1]] });
  } });
  def({ key: "array-objekte", sheets: ["12.1-E21", "12.1-E15"], afb: "II", art: "Erläutern", kind: "java", gen: function (R, s) {
    var id = s.attrs[0], d = dAttr(s), ids = id.w.slice(0, 3), vs = d.w.slice(0, 3), k = int(R, 0, 2);
    var code = [id.t + "[] nummern = {" + ids.map(function (x) { return lit(id.t, x); }).join(", ") + "};", "double[] werte = {" + vs.map(jd).join(", ") + "};", s.cls + "[] liste = new " + s.cls + "[nummern.length];", "for (int i = 0; i < liste.length; i++)", "{", "    liste[i] = new " + s.cls + "(nummern[i], werte[i]);", "}", "System.out.println(liste[" + k + "].get" + cap(id.n) + '() + ": " + liste[' + k + "].get" + cap(d.n) + "());"].join("\n");
    return T({ titel: "Objekte in einer Schleife erzeugen", vor: [{ t: "p", x: "Die Klasse " + s.cls + " der " + s.firma + " hat den Konstruktor `" + s.cls + "(" + id.t + " " + id.n + ", double " + d.n + ")` und passende Getter." }, { t: "code", x: code }],
      a: "Erläutern Sie die Zeilen 3 bis 7. Bestimmen Sie die Ausgabe der letzten Zeile.", box: 11,
      lsg: [{ t: "ul", items: ["Zeile 3 legt ein Array für " + s.plural + " mit so vielen Plätzen an, wie es Nummern gibt. Die Plätze sind zunächst leer (null).", "Die Schleife läuft mit i von 0 bis length − 1.", "In jedem Durchlauf wird mit new ein Objekt erzeugt; der Konstruktor bekommt die Nummer und den Wert an derselben Position i. Das Objekt wird an Platz i gespeichert."] }, { t: "p", x: "Ausgabe: `" + ids[k] + ": " + jd(vs[k]) + "`" }],
      ew: [["Array von Objekten anlegen erläutert", 1.5], ["Schleifenkopf erläutert", 1.5], ["new und Konstruktor mit Index erläutert", 2], ["Ausgabe", 1]] });
  } });
  def({ key: "switch-ausgabe", sheets: ["12.1-E11"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var a = pick(R, [1, 3]), b = pick(R, [4, 7, 9]);
    var code = ["switch (auswahl)", "{", "    case 1:", '        System.out.println("' + s.plural + ' anzeigen");', "        break;", "    case 2:", '        System.out.println("Neue Daten erfassen");', "    case 3:", '        System.out.println("Speichern");', "        break;", "    default:", '        System.out.println("Ungültige Auswahl");', "}"].join("\n");
    function out(x) { return x === 1 ? [s.plural + " anzeigen"] : x === 2 ? ["Neue Daten erfassen", "Speichern"] : x === 3 ? ["Speichern"] : ["Ungültige Auswahl"]; }
    return T({ titel: "Mehrfachauswahl mit switch-case", vor: [{ t: "p", x: "Ausschnitt aus dem Menü der " + s.firma + ":" }, { t: "code", x: code }],
      a: "Bestimmen Sie die Ausgabe für `auswahl = " + a + "`, `auswahl = 2` und `auswahl = " + b + "`. Erläutern Sie die Wirkung von `break` und beurteilen Sie, ob das fehlende `break` in case 2 ein Fehler ist.", box: 11,
      lsg: [{ t: "ul", items: ["auswahl = " + a + ": " + out(a).join(" / "), "auswahl = 2: " + out(2).join(" / ") + " (kein break nach case 2, das Programm läuft in case 3 weiter)", "auswahl = " + b + ": " + out(b).join(" / "), "break beendet den switch. Fehlt es, werden die Anweisungen des nächsten Falls auch ausgeführt.", "Ob das ein Fehler ist, hängt von der Absicht ab: Soll nach dem Erfassen immer gespeichert werden, ist es gewollt; sonst fehlt ein break. Ohne Kommentar ist es schlechter Stil."] }],
      ew: [["Ausgabe für drei Werte", 3], ["Wirkung von break erläutert", 1.5], ["Beurteilung begründet", 1.5]] });
  } });
  def({ key: "switch-oder-if", sheets: ["12.1-E11"], afb: "III", art: "Stellung nehmen", kind: "java", gen: function (R, s) {
    var code = ["if (auswahl == 1)", "{", '    System.out.println("Anzeigen");', "}", "else if (auswahl == 2)", "{", '    System.out.println("Erfassen");', "}", "else", "{", '    System.out.println("Beenden");', "}"].join("\n");
    return T({ titel: "if-else oder switch-case?", vor: [{ t: "code", x: code }],
      a: "Schreiben Sie den Ausschnitt mit switch-case. Nehmen Sie Stellung: Wann ist switch-case besser geeignet, wann if-else? Nennen Sie ein Beispiel aus der " + s.firma + ", bei dem switch-case nicht möglich ist.", box: 14,
      lsg: [{ t: "code", x: ["switch (auswahl)", "{", "    case 1:", '        System.out.println("Anzeigen");', "        break;", "    case 2:", '        System.out.println("Erfassen");', "        break;", "    default:", '        System.out.println("Beenden");', "}"].join("\n") }, { t: "p", x: "switch-case ist übersichtlicher, wenn ein Wert mit mehreren festen Fällen verglichen wird (Menüauswahl). if-else ist nötig bei Bereichen und zusammengesetzten Bedingungen, z. B. Rabatt ab einem Mindestbetrag (`betrag >= 1000`)." }],
      ew: [["switch mit case, break, default", 3], ["Abwägung begründet", 2], ["Passendes Gegenbeispiel", 1]] });
  } });
  def({ key: "do-while", sheets: ["12.1-E12"], afb: "II", art: "Analysieren", kind: "java", gen: function (R, s) {
    var st = int(R, 1, 3), lim = int(R, 3, 6), n = 0, i = st; do { n++; i += 2; } while (i < lim);
    var code = ["int i = " + st + ";", "do", "{", '    System.out.println("Durchlauf mit i = " + i);', "    i = i + 2;", "}", "while (i < " + lim + ");"].join("\n");
    var L = []; i = st; do { L.push("Durchlauf mit i = " + i); i += 2; } while (i < lim);
    return T({ titel: "Die Schleife do-while", vor: [{ t: "code", x: code }],
      a: "Bestimmen Sie die Ausgabe. Erläutern Sie den Unterschied zu einer while-Schleife mit derselben Bedingung und geben Sie einen Startwert an, bei dem sich beide Schleifen unterschiedlich verhalten.", box: 11,
      lsg: [{ t: "code", x: L.join("\n") }, { t: "p", x: "do-while führt den Block zuerst aus und prüft danach; sie läuft mindestens einmal. while prüft vorher. Mit einem Startwert ab " + lim + " (z. B. `int i = " + (lim + 1) + ";`) läuft do-while einmal, while gar nicht." }],
      ew: [["Ausgabe", 2], ["Unterschied erläutert", 2], ["Passender Startwert", 1]] });
  } });

  /* ================= 12.2 Datenbanken ================= */
  /* Szenario: P (Personen) 1:n K (Vorgänge) n:1 I (Objekte). Kleine Tabellen, damit Ergebnisse von Hand bestimmbar sind. */
  var DB = [
    { firma: "Bücherei Leseinsel", ort: "Paderborn",
      P: { t: "leser", key: "lesernr", sing: "Leser", plur: "Leser", gen: "des Lesers", name: "name", cols: [["lesernr", "INTEGER"], ["name", "VARCHAR(40)"], ["ort", "VARCHAR(30)"]],
        rows: [[1, "Lea Brandt", "Paderborn"], [2, "Murat Yilmaz", "Salzkotten"], [3, "Jonas Peters", "Paderborn"], [4, "Svenja Koch", "Delbrück"], [5, "Ali Demir", "Paderborn"], [6, "Lina Becker", "Salzkotten"]] },
      I: { t: "buch", key: "buchnr", sing: "Buch", plur: "Bücher", label: "titel", kat: "genre", katTxt: "Genre", zahl: "gebuehr", zahlTxt: "Leihgebühr", cols: [["buchnr", "INTEGER"], ["titel", "VARCHAR(60)"], ["genre", "VARCHAR(20)"], ["gebuehr", "DECIMAL(5,2)"]],
        rows: [[11, "Datenmeer", "Krimi", 1.5], [12, "Code im Nebel", "Krimi", 1.0], [13, "Das Rechenbuch", "Sachbuch", 0.5], [14, "Sterne über Soest", "Roman", 1.0], [15, "Bits und Bäume", "Sachbuch", 0.5], [16, "Die letzte Zeile", "Roman", 1.5], [17, "Nachtschicht", "Krimi", 2.0]] },
      K: { t: "ausleihe", key: "ausleihnr", sing: "Ausleihe", plur: "Ausleihen", fkP: "lesernr", fkI: "buchnr", datum: "datum", n: "tage", nTxt: "Leihtage", cols: [["ausleihnr", "INTEGER"], ["lesernr", "INTEGER"], ["buchnr", "INTEGER"], ["datum", "DATE"], ["tage", "INTEGER"]],
        rows: [[101, 1, 11, "2027-03-02", 14], [102, 1, 13, "2027-03-02", 7], [103, 2, 12, "2027-03-04", 21], [104, 3, 11, "2027-03-09", 14], [105, 3, 14, "2027-03-09", 28], [106, 5, 16, "2027-03-11", 14], [107, 2, 15, "2027-03-15", 7], [108, 1, 17, "2027-03-16", 21], [109, 5, 11, "2027-03-18", 14]] },
      text: "Die Bücherei verwaltet ihre Leser mit Lesernummer, Name und Wohnort sowie ihre Bücher mit Buchnummer, Titel, Genre und Leihgebühr. Ein Leser kann im Laufe der Zeit viele Bücher ausleihen, und ein Buch wird von vielen Lesern ausgeliehen. Zu jeder Ausleihe werden eine Ausleihnummer, das Datum und die Anzahl der Leihtage gespeichert." },
    { firma: "Fitnessstudio PowerPark", ort: "Essen",
      P: { t: "mitglied", key: "mitgliednr", sing: "Mitglied", plur: "Mitglieder", gen: "des Mitglieds", name: "name", cols: [["mitgliednr", "INTEGER"], ["name", "VARCHAR(40)"], ["ort", "VARCHAR(30)"]],
        rows: [[1, "Nina Wolf", "Essen"], [2, "Tim Schulz", "Bochum"], [3, "Elif Arslan", "Essen"], [4, "Paul Krüger", "Mülheim"], [5, "Mia Hoffmann", "Essen"], [6, "Ben Richter", "Bochum"]] },
      I: { t: "kurs", key: "kursnr", sing: "Kurs", plur: "Kurse", label: "bezeichnung", kat: "bereich", katTxt: "Bereich", zahl: "preis", zahlTxt: "Preis", cols: [["kursnr", "INTEGER"], ["bezeichnung", "VARCHAR(40)"], ["bereich", "VARCHAR(20)"], ["preis", "DECIMAL(6,2)"]],
        rows: [[21, "Yoga am Morgen", "Entspannung", 8.0], [22, "Spinning", "Ausdauer", 6.5], [23, "Rückenfit", "Gesundheit", 7.5], [24, "Zirkeltraining", "Ausdauer", 6.5], [25, "Pilates", "Entspannung", 8.0], [26, "Boxfit", "Ausdauer", 9.0], [27, "Faszientraining", "Gesundheit", 7.0]] },
      K: { t: "buchung", key: "buchungnr", sing: "Buchung", plur: "Buchungen", fkP: "mitgliednr", fkI: "kursnr", datum: "datum", n: "einheiten", nTxt: "Einheiten", cols: [["buchungnr", "INTEGER"], ["mitgliednr", "INTEGER"], ["kursnr", "INTEGER"], ["datum", "DATE"], ["einheiten", "INTEGER"]],
        rows: [[301, 1, 21, "2027-04-05", 10], [302, 1, 23, "2027-04-05", 5], [303, 2, 22, "2027-04-06", 10], [304, 3, 21, "2027-04-08", 5], [305, 3, 26, "2027-04-08", 10], [306, 5, 25, "2027-04-12", 8], [307, 2, 24, "2027-04-13", 5], [308, 1, 26, "2027-04-14", 10], [309, 5, 21, "2027-04-19", 5]] },
      text: "Das Fitnessstudio verwaltet seine Mitglieder mit Mitgliedsnummer, Name und Wohnort sowie seine Kurse mit Kursnummer, Bezeichnung, Bereich und Preis pro Einheit. Ein Mitglied kann viele Kurse buchen, und ein Kurs wird von vielen Mitgliedern gebucht. Zu jeder Buchung werden eine Buchungsnummer, das Datum und die Anzahl der gebuchten Einheiten gespeichert." },
    { firma: "Gärtnerei Grünzeug", ort: "Krefeld",
      P: { t: "kunde", key: "kundennr", sing: "Kunde", plur: "Kunden", gen: "des Kunden", name: "name", cols: [["kundennr", "INTEGER"], ["name", "VARCHAR(40)"], ["ort", "VARCHAR(30)"]],
        rows: [[1, "Hotel Rheinblick", "Krefeld"], [2, "Café Linde", "Moers"], [3, "Praxis Dr. Ahrens", "Krefeld"], [4, "Kita Sonnenblume", "Meerbusch"], [5, "Bäckerei Kornfeld", "Krefeld"], [6, "Autohaus Ruhrblick", "Moers"]] },
      I: { t: "pflanze", key: "pflanzennr", sing: "Pflanze", plur: "Pflanzen", label: "bezeichnung", kat: "art", katTxt: "Pflanzenart", zahl: "preis", zahlTxt: "Preis", cols: [["pflanzennr", "INTEGER"], ["bezeichnung", "VARCHAR(40)"], ["art", "VARCHAR(20)"], ["preis", "DECIMAL(6,2)"]],
        rows: [[501, "Lavendel", "Kräuter", 4.75], [502, "Rosmarin", "Kräuter", 3.5], [503, "Olivenbaum", "Baum", 49.0], [504, "Hortensie", "Strauch", 12.5], [505, "Thymian", "Kräuter", 3.0], [506, "Zitronenbaum", "Baum", 39.0], [507, "Buchsbaum", "Strauch", 9.5]] },
      K: { t: "bestellung", key: "bestellnr", sing: "Bestellung", plur: "Bestellungen", fkP: "kundennr", fkI: "pflanzennr", datum: "datum", n: "menge", nTxt: "Menge", cols: [["bestellnr", "INTEGER"], ["kundennr", "INTEGER"], ["pflanzennr", "INTEGER"], ["datum", "DATE"], ["menge", "INTEGER"]],
        rows: [[801, 1, 504, "2027-05-03", 10], [802, 1, 501, "2027-05-03", 20], [803, 2, 503, "2027-05-04", 2], [804, 3, 506, "2027-05-06", 1], [805, 3, 502, "2027-05-06", 6], [806, 5, 501, "2027-05-10", 4], [807, 2, 505, "2027-05-11", 12], [808, 1, 503, "2027-05-12", 1], [809, 5, 504, "2027-05-14", 3]] },
      text: "Die Gärtnerei verwaltet ihre Kunden mit Kundennummer, Name und Ort sowie ihre Pflanzen mit Pflanzennummer, Bezeichnung, Art und Preis. Ein Kunde kann viele Pflanzen bestellen, und eine Pflanze wird von vielen Kunden bestellt. Zu jeder Bestellung werden eine Bestellnummer, das Datum und die Menge gespeichert." },
    { firma: "Reisebüro Fernweh", ort: "Düsseldorf",
      P: { t: "kunde", key: "kundennr", sing: "Kunde", plur: "Kunden", gen: "des Kunden", name: "name", cols: [["kundennr", "INTEGER"], ["name", "VARCHAR(40)"], ["ort", "VARCHAR(30)"]],
        rows: [[1, "Familie Neumann", "Düsseldorf"], [2, "Sandra Klein", "Neuss"], [3, "Kevin Lange", "Düsseldorf"], [4, "Tanja Busch", "Ratingen"], [5, "Familie Öztürk", "Neuss"], [6, "Marco Vogel", "Düsseldorf"]] },
      I: { t: "reise", key: "reisenr", sing: "Reise", plur: "Reisen", label: "ziel", kat: "land", katTxt: "Land", zahl: "preis", zahlTxt: "Preis pro Person", cols: [["reisenr", "INTEGER"], ["ziel", "VARCHAR(40)"], ["land", "VARCHAR(20)"], ["preis", "DECIMAL(7,2)"]],
        rows: [[8001, "Mallorca", "Spanien", 649.0], [8002, "Kreta", "Griechenland", 799.5], [8003, "Madeira", "Portugal", 1149.0], [8004, "Teneriffa", "Spanien", 899.0], [8005, "Rhodos", "Griechenland", 749.0], [8006, "Algarve", "Portugal", 699.0], [8007, "Ibiza", "Spanien", 579.0]] },
      K: { t: "buchung", key: "buchungsnr", sing: "Buchung", plur: "Buchungen", fkP: "kundennr", fkI: "reisenr", datum: "datum", n: "personen", nTxt: "Personen", cols: [["buchungsnr", "INTEGER"], ["kundennr", "INTEGER"], ["reisenr", "INTEGER"], ["datum", "DATE"], ["personen", "INTEGER"]],
        rows: [[1, 1, 8001, "2027-01-12", 4], [2, 2, 8002, "2027-01-15", 2], [3, 3, 8004, "2027-01-20", 1], [4, 1, 8005, "2027-02-02", 4], [5, 5, 8001, "2027-02-08", 5], [6, 2, 8006, "2027-02-10", 2], [7, 3, 8001, "2027-02-21", 2], [8, 5, 8002, "2027-03-01", 5], [9, 6, 8004, "2027-03-03", 1]] },
      text: "Das Reisebüro verwaltet seine Kunden mit Kundennummer, Name und Wohnort sowie seine Reisen mit Reisenummer, Ziel, Land und Preis pro Person. Ein Kunde kann viele Reisen buchen, und eine Reise wird von vielen Kunden gebucht. Zu jeder Buchung werden eine Buchungsnummer, das Datum und die Anzahl der Personen gespeichert." },
    { firma: "Getränkehandel Quelle", ort: "Hamm",
      P: { t: "kunde", key: "kundennr", sing: "Kunde", plur: "Kunden", gen: "des Kunden", name: "name", cols: [["kundennr", "INTEGER"], ["name", "VARCHAR(40)"], ["ort", "VARCHAR(30)"]],
        rows: [[1, "Gaststätte Zum Anker", "Hamm"], [2, "Sportverein Blau-Weiß", "Unna"], [3, "Kiosk Ecke", "Hamm"], [4, "Schützenverein Bönen", "Bönen"], [5, "Pizzeria Roma", "Hamm"], [6, "Jugendhaus Mitte", "Unna"]] },
      I: { t: "getraenk", key: "getraenknr", sing: "Getränk", plur: "Getränke", label: "bezeichnung", kat: "sorte", katTxt: "Sorte", zahl: "kistenpreis", zahlTxt: "Kistenpreis", cols: [["getraenknr", "INTEGER"], ["bezeichnung", "VARCHAR(40)"], ["sorte", "VARCHAR(20)"], ["kistenpreis", "DECIMAL(6,2)"]],
        rows: [[1, "Mineralwasser still", "Wasser", 5.5], [2, "Mineralwasser classic", "Wasser", 5.5], [3, "Apfelschorle", "Saft", 11.0], [4, "Orangensaft", "Saft", 14.5], [5, "Cola", "Limonade", 12.0], [6, "Zitronenlimonade", "Limonade", 10.5], [7, "Malzbier", "Limonade", 13.0]] },
      K: { t: "lieferung", key: "lieferungnr", sing: "Lieferung", plur: "Lieferungen", fkP: "kundennr", fkI: "getraenknr", datum: "datum", n: "kisten", nTxt: "Kisten", cols: [["lieferungnr", "INTEGER"], ["kundennr", "INTEGER"], ["getraenknr", "INTEGER"], ["datum", "DATE"], ["kisten", "INTEGER"]],
        rows: [[71, 1, 1, "2027-06-01", 10], [72, 1, 5, "2027-06-01", 6], [73, 2, 3, "2027-06-02", 15], [74, 3, 5, "2027-06-04", 4], [75, 3, 6, "2027-06-04", 4], [76, 5, 2, "2027-06-07", 8], [77, 2, 1, "2027-06-08", 20], [78, 1, 3, "2027-06-10", 5], [79, 5, 5, "2027-06-11", 6]] },
      text: "Der Getränkehandel verwaltet seine Kunden mit Kundennummer, Name und Ort sowie seine Getränke mit Getränkenummer, Bezeichnung, Sorte und Kistenpreis. Ein Kunde bekommt viele Getränke geliefert, und ein Getränk wird an viele Kunden geliefert. Zu jeder Lieferung werden eine Lieferungsnummer, das Datum und die Anzahl der Kisten gespeichert." }
  ];
  DB.forEach(function (d) { d.kurz = (/^(Fitnessstudio|Reisebüro)/.test(d.firma) ? "Das " : /^Getränke/.test(d.firma) ? "Der " : "Die ") + d.firma + " in " + d.ort + " arbeitet mit einer relationalen Datenbank."; });
  function sqlv(v) { return v === null ? "NULL" : typeof v === "number" ? jd(v).replace(/\.0$/, "") : "'" + String(v).replace(/'/g, "''") + "'"; }
  function script(d) {
    var out = [];
    [d.P, d.I].forEach(function (T) { out.push("CREATE TABLE " + T.t + " (" + T.cols.map(function (c, i) { return c[0] + " " + c[1] + (i === 0 ? " PRIMARY KEY" : ""); }).join(", ") + ");"); });
    out.push("CREATE TABLE " + d.K.t + " (" + d.K.cols.map(function (c, i) { return c[0] + " " + c[1] + (i === 0 ? " PRIMARY KEY" : ""); }).join(", ") + ", FOREIGN KEY (" + d.K.fkP + ") REFERENCES " + d.P.t + "(" + d.P.key + "), FOREIGN KEY (" + d.K.fkI + ") REFERENCES " + d.I.t + "(" + d.I.key + "));");
    [d.P, d.I, d.K].forEach(function (T) { T.rows.forEach(function (r) { out.push("INSERT INTO " + T.t + " VALUES (" + r.map(sqlv).join(", ") + ");"); }); });
    return out.join("\n");
  }
  function run(d, sql) {
    var M = window.MiniSQL; if (!M) return null;
    try { var db = M.DB.fromScript(script(d)), res = db.exec(sql), last = res[res.length - 1]; return last && last.type === "select" ? { head: last.columns, rows: last.rows.map(function (r) { return r.map(function (v) { return v === null ? "NULL" : M.fmt(v); }); }) } : null; }
    catch (e) { return { head: ["Fehler"], rows: [[e.message]] }; }
  }
  function dbTab(T) { return { t: "tab", titel: "Tabelle " + T.t, head: T.cols.map(function (c) { return c[0]; }), rows: T.rows.map(function (r) { return r.map(function (v) { return typeof v === "number" ? (Number.isInteger(v) ? String(v) : de(v)) : String(v); }); }) }; }
  function resTab(r) { return r ? { t: "tab", head: r.head, rows: r.rows.length ? r.rows : [r.head.map(function () { return "(keine Zeile)"; })] } : { t: "p", x: "(Ergebnis wird im Browser berechnet)" }; }
  function rm(d, mark) { var f = function (T, fks) { return T.t + " (" + T.cols.map(function (c, i) { return (i === 0 ? "<u>" + c[0] + "</u>" : (fks.indexOf(c[0]) >= 0 ? "↑" : "") + c[0]); }).join(", ") + ")"; }; return [f(d.P, []), f(d.I, []), f(d.K, [d.K.fkP, d.K.fkI])]; }
  function distinct(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function qVals(R, d) {
    var orte = distinct(d.P.rows.map(function (r) { return r[2]; })), kats = distinct(d.I.rows.map(function (r) { return r[2]; }));
    var preise = d.I.rows.map(function (r) { return r[3]; }).sort(function (a, b) { return a - b; });
    var buchst = distinct(d.P.rows.map(function (r) { return r[1].charAt(0); })).filter(function (c) { return d.P.rows.filter(function (r) { return r[1].charAt(0) === c; }).length >= 1; });
    return { ort: pick(R, orte), kat: pick(R, kats), grenze: preise[3], lo: preise[1], hi: preise[5], b: pick(R, buchst), pNr: pick(R, d.P.rows)[0], kNr: pick(R, d.K.rows)[0] };
  }
  /* Abfrage-Bausteine: [Frage, SQL, Thema] */
  function fragen(R, d, v) {
    var P = d.P, I = d.I, K = d.K;
    return {
      sel: [["Alle " + I.plur + " (" + I.label + ", " + I.zahl + ") der " + I.katTxt + " „" + v.kat + "“", "SELECT " + I.label + ", " + I.zahl + " FROM " + I.t + " WHERE " + I.kat + " = '" + v.kat + "';"],
        ["Name aller " + P.plur + " aus " + v.ort, "SELECT " + P.name + " FROM " + P.t + " WHERE ort = '" + v.ort + "';"],
        ["Alle " + I.plur + " mit einem " + I.zahlTxt + " über " + de(v.grenze) + " (" + I.label + " und " + I.zahl + ")", "SELECT " + I.label + ", " + I.zahl + " FROM " + I.t + " WHERE " + I.zahl + " > " + sqlv(v.grenze) + ";"],
        ["Alle " + K.plur + " mit mehr als " + K.rows[3][4] + " " + K.nTxt + " (" + K.key + ", " + K.datum + ")", "SELECT " + K.key + ", " + K.datum + " FROM " + K.t + " WHERE " + K.n + " > " + K.rows[3][4] + ";"]],
      sort: [["Alle " + I.plur + " mit " + I.label + " und " + I.zahl + ", nach " + I.zahlTxt + " absteigend sortiert", "SELECT " + I.label + ", " + I.zahl + " FROM " + I.t + " ORDER BY " + I.zahl + " DESC;"],
        ["Alle " + P.plur + ", deren Name mit „" + v.b + "“ beginnt", "SELECT " + P.name + " FROM " + P.t + " WHERE " + P.name + " LIKE '" + v.b + "%';"],
        ["Alle " + I.plur + " mit einem " + I.zahlTxt + " von " + de(v.lo) + " bis " + de(v.hi) + " (" + I.label + ")", "SELECT " + I.label + " FROM " + I.t + " WHERE " + I.zahl + " BETWEEN " + sqlv(v.lo) + " AND " + sqlv(v.hi) + ";"],
        ["Alle Orte, in denen " + P.plur + " wohnen bzw. sitzen, jeweils nur einmal, alphabetisch", "SELECT DISTINCT ort FROM " + P.t + " ORDER BY ort;"]],
      agg: [["Anzahl aller " + P.plur, "SELECT COUNT(*) FROM " + P.t + ";"], ["Durchschnittlicher " + I.zahlTxt + " aller " + I.plur, "SELECT AVG(" + I.zahl + ") FROM " + I.t + ";"],
        ["Höchster " + I.zahlTxt, "SELECT MAX(" + I.zahl + ") FROM " + I.t + ";"], ["Summe der " + K.nTxt + " aller " + K.plur, "SELECT SUM(" + K.n + ") FROM " + K.t + ";"],
        ["Anzahl der " + I.plur + " der " + I.katTxt + " „" + v.kat + "“", "SELECT COUNT(*) FROM " + I.t + " WHERE " + I.kat + " = '" + v.kat + "';"]],
      grp: [["Anzahl der " + I.plur + " je " + I.katTxt, "SELECT " + I.kat + ", COUNT(*) FROM " + I.t + " GROUP BY " + I.kat + ";"],
        ["Anzahl der " + K.plur + " je " + P.sing + "nummer", "SELECT " + K.fkP + ", COUNT(*) FROM " + K.t + " GROUP BY " + K.fkP + ";"],
        ["Summe der " + K.nTxt + " je " + I.sing + "nummer, nur wenn die Summe größer als " + K.rows[0][4] + " ist", "SELECT " + K.fkI + ", SUM(" + K.n + ") FROM " + K.t + " GROUP BY " + K.fkI + " HAVING SUM(" + K.n + ") > " + K.rows[0][4] + ";"],
        ["Durchschnittlicher " + I.zahlTxt + " je " + I.katTxt, "SELECT " + I.kat + ", AVG(" + I.zahl + ") FROM " + I.t + " GROUP BY " + I.kat + ";"]],
      join: [["Name " + P.gen + " und Datum jeder " + K.sing, "SELECT " + P.t + "." + P.name + ", " + K.t + "." + K.datum + " FROM " + P.t + " INNER JOIN " + K.t + " ON " + P.t + "." + P.key + " = " + K.t + "." + K.fkP + ";"],
        [cap(I.label) + " und " + K.nTxt + " aller " + K.plur + " vom " + K.rows[0][3].split("-").reverse().join("."), "SELECT " + I.t + "." + I.label + ", " + K.t + "." + K.n + " FROM " + I.t + " INNER JOIN " + K.t + " ON " + I.t + "." + I.key + " = " + K.t + "." + K.fkI + " WHERE " + K.t + "." + K.datum + " = '" + K.rows[0][3] + "';"],
        ["Name " + P.gen + ", " + I.label + " und Datum aller " + K.plur + " von " + P.plur + " aus " + v.ort, "SELECT " + P.t + "." + P.name + ", " + I.t + "." + I.label + ", " + K.t + "." + K.datum + " FROM " + P.t + " INNER JOIN " + K.t + " ON " + P.t + "." + P.key + " = " + K.t + "." + K.fkP + " INNER JOIN " + I.t + " ON " + I.t + "." + I.key + " = " + K.t + "." + K.fkI + " WHERE " + P.t + ".ort = '" + v.ort + "';"]],
      left: [["Alle " + P.plur + ", zu denen es keine " + K.sing + " gibt", "SELECT " + P.t + "." + P.name + " FROM " + P.t + " LEFT JOIN " + K.t + " ON " + P.t + "." + P.key + " = " + K.t + "." + K.fkP + " WHERE " + K.t + "." + K.key + " IS NULL;"],
        ["Alle " + I.plur + ", die noch nie in einer " + K.sing + " vorkamen", "SELECT " + I.t + "." + I.label + " FROM " + I.t + " LEFT JOIN " + K.t + " ON " + I.t + "." + I.key + " = " + K.t + "." + K.fkI + " WHERE " + K.t + "." + K.key + " IS NULL;"]]
    };
  }
  function sqlFmt(sql) { return sql.replace(/ (FROM|WHERE|GROUP BY|HAVING|ORDER BY|INNER JOIN|LEFT JOIN) /g, "\n$1 ").replace(/ ON /g, "\n  ON "); }
  function sqlTask(R, d, titel, a, liste, perQ, afb) {
    return T({ titel: titel, a: a, nach: [{ t: "ol", items: liste.map(function (q) { return q[0] + "."; }) }], box: liste.length * 5,
      lsg: liste.map(function (q, i) { return { t: "code", x: (i + 1) + ") " + sqlFmt(q[1]) }; }), ew: liste.map(function (q, i) { return [(i + 1) + ") " + q[1], perQ]; }) });
  }

  def({ key: "redundanz", sheets: ["12.2-E01"], afb: "II", art: "Analysieren", kind: "db", gen: function (R, d) {
    var rows = d.K.rows.slice(0, 6).map(function (k) { var p = d.P.rows.filter(function (r) { return r[0] === k[1]; })[0], i = d.I.rows.filter(function (r) { return r[0] === k[2]; })[0]; return [String(k[0]), p[1], p[2], i[1], de(i[3]), k[3].split("-").reverse().join(".")]; });
    var dup = rows.filter(function (r, i) { return rows.some(function (x, j) { return j !== i && x[1] === r[1]; }); })[0] || rows[0];
    return T({ titel: "Redundanz und Anomalien", vor: [{ t: "p", x: "Bisher führte die " + d.firma + " alle Daten in einer einzigen Liste:" }, { t: "tab", head: [d.K.key, "name", "ort", d.I.label, d.I.zahl, "datum"], rows: rows }],
      a: "Erläutern Sie am Beispiel der Liste, was Redundanz ist. Beschreiben Sie die drei Anomalien (Einfüge-, Änderungs- und Löschanomalie) jeweils mit einem konkreten Beispiel aus der Liste.", box: 15,
      lsg: [{ t: "ul", items: ["Redundanz: Dieselbe Information ist mehrfach gespeichert, z. B. Name und Ort von „" + dup[1] + "“ in mehreren Zeilen.", "Änderungsanomalie: Zieht „" + dup[1] + "“ um, muss der Ort in allen Zeilen geändert werden; wird eine Zeile vergessen, widersprechen sich die Daten.", "Einfügeanomalie: Ein neuer " + d.P.sing + " ohne " + d.K.sing + " lässt sich nicht eintragen, weil jede Zeile eine " + d.K.sing + " beschreibt.", "Löschanomalie: Wird die einzige " + d.K.sing + " eines " + d.P.sing + "s gelöscht, gehen auch seine Daten (Name, Ort) verloren."] }],
      ew: [["Redundanz mit Beispiel", 2], ["Änderungsanomalie mit Beispiel", 2], ["Einfügeanomalie mit Beispiel", 2], ["Löschanomalie mit Beispiel", 2]] });
  } });
  def({ key: "db-begriffe", sheets: ["12.2-E01"], afb: "I", art: "Erläutern", kind: "db", gen: function (R, d) {
    return T({ titel: "Grundbegriffe relationaler Datenbanken", vor: [dbTab(d.K)], a: "Erläutern Sie die Begriffe Tabelle, Datensatz, Attribut, Primärschlüssel und Fremdschlüssel. Geben Sie jeweils ein Beispiel aus der Tabelle " + d.K.t + " an.", box: 13,
      lsg: [{ t: "ul", items: ["Tabelle (Relation): Speicher für gleichartige Datensätze – hier `" + d.K.t + "`.", "Datensatz: eine Zeile, z. B. die " + d.K.sing + " " + d.K.rows[0][0] + ".", "Attribut: eine Spalte mit einer Eigenschaft, z. B. `" + d.K.datum + "`.", "Primärschlüssel: identifiziert jeden Datensatz eindeutig – hier `" + d.K.key + "`.", "Fremdschlüssel: verweist auf den Primärschlüssel einer anderen Tabelle – hier `" + d.K.fkP + "` → " + d.P.t + " (ebenso `" + d.K.fkI + "`)."] }],
      ew: [["Tabelle", 1], ["Datensatz", 1], ["Attribut", 1], ["Primärschlüssel", 1.5], ["Fremdschlüssel", 1.5]] });
  } });
  def({ key: "pk-beurteilen", sheets: ["12.2-E01"], afb: "III", art: "Beurteilen", kind: "db", gen: function (R, d) {
    return T({ titel: "Primärschlüssel beurteilen", a: "Ein Kollege schlägt vor, in der Tabelle " + d.P.t + " den Namen als Primärschlüssel zu verwenden, damit man keine Nummern braucht. Beurteilen Sie den Vorschlag anhand der Anforderungen an einen Primärschlüssel und machen Sie einen begründeten Gegenvorschlag.", box: 10,
      lsg: [{ t: "p", x: "Ein Primärschlüssel muss eindeutig, stets vorhanden und möglichst unveränderlich sein. Namen sind nicht eindeutig (zwei " + d.P.plur + " können gleich heißen) und können sich ändern (Heirat, Umfirmierung); jede Änderung müsste auch in allen Fremdschlüsseln nachgezogen werden. Gegenvorschlag: eine künstliche, fortlaufende Nummer `" + d.P.key + "` als Primärschlüssel." }],
      ew: [["Anforderungen genannt", 2], ["Name nicht eindeutig/veränderlich, Folgen für Fremdschlüssel", 2], ["Begründeter Gegenvorschlag", 1]] });
  } });
  def({ key: "er-erstellen", eigen: true, sheets: ["12.2-E02", "12.2-E03"], afb: "III", art: "Modellieren", kind: "db", gen: function (R, d) {
    return T({ titel: "ER-Modell erstellen", vor: [{ t: "p", x: d.text }], a: "Erstellen Sie ein ER-Diagramm mit Entitätstypen, Attributen (Schlüssel unterstrichen), Beziehung und Kardinalitäten.", box: 24,
      lsg: [{ t: "ul", items: ["Entitätstyp " + d.P.sing + ": " + d.P.cols.map(function (c, i) { return i === 0 ? c[0] + " (Schlüssel)" : c[0]; }).join(", "), "Entitätstyp " + d.I.sing + ": " + d.I.cols.map(function (c, i) { return i === 0 ? c[0] + " (Schlüssel)" : c[0]; }).join(", "), "Beziehung zwischen " + d.P.sing + " und " + d.I.sing + " mit Kardinalität n:m", "Beziehungsattribute: " + d.K.key + ", " + d.K.datum + ", " + d.K.n + "", "Alternativ: " + d.K.sing + " als eigener Entitätstyp mit " + d.P.sing + " 1:n " + d.K.sing + " und " + d.I.sing + " 1:n " + d.K.sing + "."] }],
      ew: [["Zwei Entitätstypen (Rechtecke)", 2], ["Attribute vollständig, Schlüssel unterstrichen", 3], ["Beziehung (Raute) mit Bezeichnung", 2], ["Kardinalität n:m korrekt", 2], ["Beziehungsattribute an der Beziehung", 3]] });
  } });
  var KARD = [["Kunde", "Bestellung", "1:n", "Ein Kunde gibt viele Bestellungen auf, eine Bestellung gehört zu genau einem Kunden."], ["Mitarbeiter", "Dienstwagen", "1:1", "Jeder Mitarbeiter fährt höchstens einen Dienstwagen, jeder Dienstwagen ist genau einem Mitarbeiter zugeordnet."],
    ["Schüler", "Kurs", "n:m", "Ein Schüler besucht viele Kurse, ein Kurs hat viele Schüler."], ["Abteilung", "Mitarbeiter", "1:n", "Eine Abteilung hat viele Mitarbeiter, ein Mitarbeiter gehört zu genau einer Abteilung."],
    ["Autor", "Buch", "n:m", "Ein Autor schreibt viele Bücher, ein Buch kann mehrere Autoren haben."], ["Kunde", "Kundenkarte", "1:1", "Jeder Kunde hat höchstens eine Kundenkarte, jede Karte gehört zu genau einem Kunden."],
    ["Arzt", "Patient", "n:m", "Ein Arzt behandelt viele Patienten, ein Patient wird von mehreren Ärzten behandelt."], ["Lieferant", "Artikel", "1:n", "Ein Lieferant liefert viele Artikel, jeder Artikel kommt von genau einem Lieferanten (Annahme)."]];
  def({ key: "kardinalitaeten", sheets: ["12.2-E03", "12.2-E02"], afb: "II", art: "Bestimmen und begründen", kind: "db", gen: function (R, d) {
    var rows = some(R, KARD, 4);
    return T({ titel: "Kardinalitäten bestimmen", a: "Bestimmen Sie für jedes Paar die Kardinalität (1:1, 1:n oder n:m) und begründen Sie sie mit den beiden Fragen „Wie viele … hat ein …?“.",
      nach: [{ t: "tab", head: ["Entitätstyp A", "Entitätstyp B", "Kardinalität", "Begründung"], rows: rows.map(function (r) { return [r[0], r[1], "", ""]; }), w: [1900, 1900, 1500, 5156] }],
      lsg: [{ t: "tab", head: ["A", "B", "Kardinalität", "Begründung"], rows: rows.map(function (r) { return [r[0], r[1], r[2], r[3]]; }), w: [1900, 1900, 1500, 5156] }], ew: rows.map(function (r) { return [r[0] + "–" + r[1] + ": " + r[2] + " mit Begründung", 2]; }) });
  } });
  def({ key: "relationenmodell", eigen: true, sheets: ["12.2-E04"], afb: "II", art: "Überführen", kind: "db", gen: function (R, d) {
    return T({ titel: "Relationenmodell ableiten", vor: [{ t: "p", x: "Gegeben ist das ER-Modell: " + d.P.sing + " (" + d.P.cols.map(function (c) { return c[0]; }).join(", ") + ") — n:m — " + d.I.sing + " (" + d.I.cols.map(function (c) { return c[0]; }).join(", ") + "); Beziehungsattribute: " + d.K.key + ", " + d.K.datum + ", " + d.K.n + "." }],
      a: "Überführen Sie das ER-Modell in ein Relationenmodell. Kennzeichnen Sie Primärschlüssel (unterstrichen) und Fremdschlüssel (↑). Nennen Sie die angewendeten Regeln.", box: 12,
      lsg: [{ t: "ul", items: rm(d).concat(["Regel 1: Jeder Entitätstyp wird eine Tabelle. Regel 3: Die n:m-Beziehung wird eine eigene Tabelle mit beiden Schlüsseln als Fremdschlüssel und den Beziehungsattributen."]) }],
      ew: [["Tabellen " + d.P.t + " und " + d.I.t + " mit Primärschlüsseln", 3], ["Tabelle " + d.K.t + " mit beiden Fremdschlüsseln", 3], ["Beziehungsattribute in " + d.K.t, 1], ["Regeln genannt", 2]] });
  } });
  def({ key: "rm-fehler", sheets: ["12.2-E04"], afb: "III", art: "Fehler finden", kind: "db", gen: function (R, d) {
    return T({ titel: "Fehler im Relationenmodell", vor: [{ t: "code", x: d.P.t + " (" + d.P.key + ", " + d.P.name + ", ort, ↑" + d.I.key + ")\n" + d.I.t + " (" + d.I.key + ", " + d.I.label + ", " + d.I.kat + ", " + d.I.zahl + ")" }],
      a: "Ein Mitschüler hat die n:m-Beziehung zwischen " + d.P.sing + " und " + d.I.sing + " so umgesetzt. Erläutern Sie das Problem und notieren Sie eine korrekte Lösung.", box: 10,
      lsg: [{ t: "p", x: "Mit einem einzigen Fremdschlüssel `" + d.I.key + "` in " + d.P.t + " kann jeder " + d.P.sing + " nur mit einem " + d.I.sing + " verbunden sein; für weitere müsste der " + d.P.sing + " mehrfach gespeichert werden (Redundanz). Eine n:m-Beziehung braucht eine eigene Tabelle:" }, { t: "ul", items: rm(d) }],
      ew: [["Problem erkannt: nur eine Verbindung möglich bzw. Redundanz", 2], ["Zuordnungstabelle mit beiden Fremdschlüsseln", 2], ["Fremdschlüssel aus " + d.P.t + " entfernt", 1]] });
  } });
  def({ key: "normalisieren", eigen: true, sheets: ["12.2-E05"], afb: "III", art: "Normalisieren", kind: "db", gen: function (R, d) {
    var rows = d.K.rows.slice(0, 5).map(function (k) { var p = d.P.rows.filter(function (r) { return r[0] === k[1]; })[0], i = d.I.rows.filter(function (r) { return r[0] === k[2]; })[0]; return [String(k[0]), String(p[0]), p[1] + ", " + p[2], String(i[0]), i[1], i[2], de(i[3]), String(k[4])]; });
    return T({ titel: "Normalisieren bis zur 3. Normalform", vor: [{ t: "p", x: "Ein Praktikant hat folgende Tabelle angelegt (Spalte „" + d.P.sing + "“ enthält Name und Ort):" }, { t: "tab", head: [d.K.key, d.P.key, d.P.sing, d.I.key, d.I.label, d.I.kat, d.I.zahl, d.K.n], rows: rows }],
      a: "Überführen Sie die Tabelle schrittweise in die 1., 2. und 3. Normalform. Geben Sie für jeden Schritt das Ergebnis als Relationenschema an und erläutern Sie, welche Regel jeweils verletzt war.", box: 24,
      lsg: [{ t: "ul", items: ["1NF: Jedes Feld enthält nur einen Wert – „" + d.P.sing + "“ wird in `" + d.P.name + "` und `ort` aufgeteilt.", "2NF/3NF: Name und Ort hängen nur von `" + d.P.key + "` ab, " + d.I.label + ", " + d.I.kat + " und " + d.I.zahl + " nur von `" + d.I.key + "` – nicht vom Schlüssel " + d.K.key + " (transitive Abhängigkeit über die Fremdschlüssel). Sie werden ausgelagert.", "Ergebnis (3NF):"].concat(rm(d)) }],
      ew: [["1NF: Aufteilung des zusammengesetzten Felds", 3], ["Abhängigkeiten erkannt und erläutert", 3], ["Tabellen " + d.P.t + " und " + d.I.t + " ausgelagert", 3], ["Fremdschlüssel in " + d.K.t + ", Schlüssel gekennzeichnet", 3]] });
  } });
  def({ key: "normalform-bestimmen", sheets: ["12.2-E05"], afb: "III", art: "Beurteilen", kind: "db", gen: function (R, d) {
    var ein = pick(R, [0, 1]);
    var tab = ein ? d.K.t + " (" + d.K.fkP + ", " + d.K.fkI + ", " + d.K.n + ", " + d.I.label + ")  – Primärschlüssel: (" + d.K.fkP + ", " + d.K.fkI + ")" : d.P.t + " (" + d.P.key + ", " + d.P.name + ", plz, ort)  – Primärschlüssel: " + d.P.key;
    return T({ titel: "Normalform bestimmen", vor: [{ t: "code", x: tab }], a: "Bestimmen Sie, in welcher Normalform die Relation höchstens ist. Begründen Sie Ihre Entscheidung und beschreiben Sie, wie die Relation in die 3. Normalform gebracht wird.", box: 10,
      lsg: [{ t: "p", x: ein ? "Höchstens 1NF: `" + d.I.label + "` hängt nur von `" + d.K.fkI + "`, also von einem Teil des zusammengesetzten Schlüssels ab (Verstoß gegen die 2NF). Lösung: `" + d.I.label + "` in die Tabelle " + d.I.t + " auslagern; in " + d.K.t + " bleiben (" + d.K.fkP + ", " + d.K.fkI + ", " + d.K.n + ")." : "2NF, aber nicht 3NF: Der Schlüssel ist einfach, also ist die 2NF erfüllt. `ort` hängt jedoch von `plz` ab, einem Nicht-Schlüsselattribut (transitive Abhängigkeit). Lösung: Tabelle `postleitzahl (plz, ort)` anlegen; in " + d.P.t + " bleibt `↑plz`." }],
      ew: [["Normalform korrekt bestimmt", 2], ["Begründung über die Abhängigkeit", 2], ["Zerlegung beschrieben", 2]] });
  } });
  def({ key: "create-database", sheets: ["12.2-E07"], afb: "I", art: "Wiedergeben", kind: "db", gen: function (R, d) {
    var name = d.firma.toLowerCase().replace(/[äöüß]/g, function (c) { return { "ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss" }[c]; }).replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
    return T({ titel: "Datenbank anlegen", vor: [{ t: "p", x: "Relationenmodell der " + d.firma + ":" }, { t: "ul", items: rm(d) }],
      a: "Notieren Sie die SQL-Anweisungen, mit denen die Datenbank `" + name + "` angelegt und ausgewählt wird. Geben Sie die Reihenfolge an, in der die drei Tabellen angelegt werden müssen, und begründen Sie sie.", box: 8,
      lsg: [{ t: "code", x: "CREATE DATABASE " + name + ";\nUSE " + name + ";" }, { t: "p", x: "Reihenfolge: zuerst " + d.P.t + " und " + d.I.t + ", dann " + d.K.t + ". Die Tabelle " + d.K.t + " enthält Fremdschlüssel, die auf die anderen beiden verweisen; diese müssen vorher existieren." }],
      ew: [["CREATE DATABASE", 1], ["USE", 1], ["Reihenfolge", 1], ["Begründung mit Fremdschlüsseln", 1]] });
  } });
  def({ key: "konsistenz", sheets: ["12.2-E01", "12.2-E05"], afb: "III", art: "Begründen", kind: "db", gen: function (R, d) {
    return T({ titel: "Redundanzfreiheit und Konsistenz", vor: [{ t: "p", x: "Relationenmodell der " + d.firma + ":" }, { t: "ul", items: rm(d) }],
      a: "Erläutern Sie die Begriffe Redundanz und Inkonsistenz an einem Beispiel aus der " + d.firma + ", wenn alle Daten in einer einzigen Liste stünden. Begründen Sie, dass das gegebene Datenmodell Redundanzfreiheit und Konsistenz gewährleistet.", box: 12,
      lsg: [{ t: "ul", items: ["Redundanz: In einer einzigen Liste stünden die Daten aus " + d.P.t + " bei jedem Datensatz von " + d.K.t + " erneut.", "Inkonsistenz: Ändert sich z. B. der Ort, und wird er nur in einem Teil der Zeilen geändert, widersprechen sich die Daten.", "Im Datenmodell stehen die Daten von " + d.P.t + " und " + d.I.t + " jeweils nur einmal; " + d.K.t + " verweist über Fremdschlüssel darauf. Eine Änderung erfolgt an genau einer Stelle, Widersprüche sind ausgeschlossen."] }],
      ew: [["Redundanz am Beispiel", 2], ["Inkonsistenz am Beispiel", 2], ["Begründung mit Fremdschlüsseln und einmaliger Speicherung", 3]] });
  } });
  def({ key: "create-table", sheets: ["12.2-E07"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var K = d.K, sql = "CREATE TABLE " + K.t + " (\n" + K.cols.map(function (c, i) { return "  " + c[0] + " " + c[1] + (i === 0 ? " PRIMARY KEY" : "") + (c[0] === K.fkP || c[0] === K.fkI ? " NOT NULL" : ""); }).join(",\n") + ",\n  FOREIGN KEY (" + K.fkP + ") REFERENCES " + d.P.t + "(" + d.P.key + "),\n  FOREIGN KEY (" + K.fkI + ") REFERENCES " + d.I.t + "(" + d.I.key + ")\n);";
    return T({ titel: "Tabelle mit CREATE TABLE anlegen", vor: [{ t: "p", x: "Relationenmodell der " + d.firma + ":" }, { t: "ul", items: rm(d) }], a: "Schreiben Sie die SQL-Anweisung, mit der die Tabelle " + K.t + " angelegt wird. Wählen Sie passende Datentypen und legen Sie Primär- und Fremdschlüssel fest. Begründen Sie, warum " + d.P.t + " und " + d.I.t + " vorher angelegt sein müssen.", box: 14,
      lsg: [{ t: "code", x: sql }, { t: "p", x: "Ein Fremdschlüssel kann nur auf eine Tabelle verweisen, die schon existiert." }],
      ew: [["CREATE TABLE mit Spalten und Datentypen", 3], ["PRIMARY KEY", 1], ["Zwei FOREIGN KEY mit REFERENCES", 2], ["Syntax (Klammern, Kommas, Semikolon)", 1], ["Begründung der Reihenfolge", 1]] });
  } });
  def({ key: "dml", sheets: ["12.2-E08"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), neu = d.P.rows.length + 1, neuOrt = pick(R, ["Hamm", "Soest", "Lippstadt", "Wesel"]), p = pick(R, d.P.rows), k = pick(R, d.K.rows);
    var L = [["Ein neuer " + d.P.sing + " „Kim Wagner“ aus " + neuOrt + " erhält die Nummer " + neu + ".", "INSERT INTO " + d.P.t + " (" + d.P.cols.map(function (c) { return c[0]; }).join(", ") + ") VALUES (" + neu + ", 'Kim Wagner', '" + neuOrt + "');"],
      [d.P.sing + " " + p[0] + " („" + p[1] + "“) ist nach " + neuOrt + " umgezogen.", "UPDATE " + d.P.t + " SET ort = '" + neuOrt + "' WHERE " + d.P.key + " = " + p[0] + ";"],
      ["Die " + d.K.sing + " " + k[0] + " wurde storniert und soll gelöscht werden.", "DELETE FROM " + d.K.t + " WHERE " + d.K.key + " = " + k[0] + ";"]];
    return T({ titel: "Daten pflegen", a: "Schreiben Sie zu jedem Fall die SQL-Anweisung.", nach: [{ t: "ol", items: L.map(function (x) { return x[0]; }) }], box: 10,
      lsg: L.map(function (x, i) { return { t: "code", x: (i + 1) + ") " + x[1] }; }), ew: [["INSERT mit Spaltenliste und Werten", 2], ["UPDATE mit SET und WHERE", 2.5], ["DELETE mit WHERE", 2], ["Texte in Hochkommas", 0.5]] });
  } });
  def({ key: "dml-ohne-where", sheets: ["12.2-E08"], afb: "III", art: "Beurteilen", kind: "db", gen: function (R, d) {
    var p = d.P.rows[0];
    return T({ titel: "Ein teurer Tippfehler", vor: [{ t: "code", x: "UPDATE " + d.P.t + " SET ort = 'Köln';" }], a: "Eine Kollegin wollte nur den Ort von „" + p[1] + "“ ändern. Beschreiben Sie die Wirkung der Anweisung, korrigieren Sie sie und beurteilen Sie, wie sich solche Fehler vermeiden lassen.", box: 9,
      lsg: [{ t: "p", x: "Ohne WHERE ändert UPDATE alle Datensätze: Alle " + d.P.rows.length + " " + d.P.plur + " hätten danach den Ort Köln. Korrektur: `UPDATE " + d.P.t + " SET ort = 'Köln' WHERE " + d.P.key + " = " + p[0] + ";` Vorbeugen: die Bedingung vorher mit `SELECT * FROM " + d.P.t + " WHERE " + d.P.key + " = " + p[0] + ";` prüfen, über den Primärschlüssel auswählen, Datensicherung." }],
      ew: [["Wirkung: alle Zeilen geändert", 2], ["Korrektur mit WHERE über den Schlüssel", 2], ["Begründete Maßnahme", 1]] });
  } });
  def({ key: "select-schreiben", sheets: ["12.2-E09", "12.2-E10"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), L = some(R, F.sel, 2).concat(some(R, F.sort, 2));
    return sqlTask(R, d, "Abfragen formulieren", "Formulieren Sie zu jeder Frage der Geschäftsführung eine SQL-Abfrage.", L, 2.5);
  } });
  def({ key: "sortieren-filtern", sheets: ["12.2-E10"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), L = some(R, F.sort, 3);
    return sqlTask(R, d, "Sortieren und filtern", "Formulieren Sie zu jeder Frage eine SQL-Abfrage. Achten Sie auf die Reihenfolge der Ergebnisse.", L, 2.5);
  } });
  def({ key: "ergebnis-bestimmen", sheets: ["12.2-E09", "12.2-E10"], afb: "II", art: "Analysieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), q = pick(R, F.sel.concat(F.sort.slice(0, 3))), r = run(d, q[1]);
    return T({ titel: "Ergebnis einer Abfrage bestimmen", vor: [{ t: "code", x: sqlFmt(q[1]) }], a: "Geben Sie das Ergebnis der Abfrage als Tabelle an. Beschreiben Sie in einem Satz, welche Frage die Abfrage beantwortet.", box: (r ? r.rows.length : 4) + 6,
      lsg: [resTab(r), { t: "p", x: "Frage: " + q[0] + "." }], ew: [["Spalten korrekt", 1], ["Zeilen vollständig und richtig" + (/ORDER BY/.test(q[1]) ? " (Reihenfolge)" : ""), 3], ["Frage beschrieben", 2]] });
  } });
  def({ key: "and-or", sheets: ["12.2-E09"], afb: "III", art: "Fehler finden", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), orte = distinct(d.P.rows.map(function (r) { return r[2]; })), o2 = orte.filter(function (o) { return o !== v.ort; })[0];
    var sql = "SELECT " + d.P.name + " FROM " + d.P.t + " WHERE ort = '" + v.ort + "' OR ort = '" + o2 + "' AND " + d.P.key + " > 3;", ok = "SELECT " + d.P.name + " FROM " + d.P.t + " WHERE (ort = '" + v.ort + "' OR ort = '" + o2 + "') AND " + d.P.key + " > 3;";
    var r1 = run(d, sql), r2 = run(d, ok);
    return T({ titel: "AND und OR", vor: [{ t: "p", x: "Gesucht sind alle " + d.P.plur + " aus " + v.ort + " oder " + o2 + " mit einer Nummer über 3." }, { t: "code", x: sqlFmt(sql) }, dbTab(d.P)],
      a: "Bestimmen Sie das Ergebnis dieser Abfrage. Erläutern Sie, warum sie die Frage nicht korrekt beantwortet, und korrigieren Sie sie.", box: 12,
      lsg: [resTab(r1), { t: "p", x: "AND bindet stärker als OR. Ausgewertet wird `ort = '" + v.ort + "' OR (ort = '" + o2 + "' AND " + d.P.key + " > 3)` – alle aus " + v.ort + " erscheinen unabhängig von der Nummer. Korrektur mit Klammern:" }, { t: "code", x: sqlFmt(ok) }, resTab(r2)],
      ew: [["Ergebnis bestimmt", 2], ["Vorrang von AND erläutert", 2], ["Korrektur mit Klammern", 2]] });
  } });
  def({ key: "aggregat", sheets: ["12.2-E11"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), L = some(R, F.agg, 3);
    return sqlTask(R, d, "Kennzahlen mit Aggregatfunktionen", "Formulieren Sie zu jeder Kennzahl eine SQL-Abfrage.", L, 2);
  } });
  def({ key: "groupby", sheets: ["12.2-E12"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), L = some(R, F.grp, 3);
    return sqlTask(R, d, "Gruppieren", "Formulieren Sie zu jeder Frage eine SQL-Abfrage mit Gruppierung.", L, 2.5);
  } });
  def({ key: "groupby-ergebnis", sheets: ["12.2-E12", "12.2-E11"], afb: "II", art: "Analysieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), q = pick(R, F.grp), r = run(d, q[1]);
    return T({ titel: "Ergebnis einer Gruppierung", vor: [{ t: "code", x: sqlFmt(q[1]) }], a: "Bestimmen Sie das Ergebnis der Abfrage und erläutern Sie, wie die Datenbank dabei vorgeht.", box: (r ? r.rows.length : 4) + 7,
      lsg: [resTab(r), { t: "p", x: "Die Zeilen werden nach dem Wert der GROUP-BY-Spalte zu Gruppen (Stapeln) zusammengefasst; für jede Gruppe wird die Aggregatfunktion berechnet" + (/HAVING/.test(q[1]) ? "; HAVING behält nur Gruppen, die die Bedingung erfüllen" : "") + "." }],
      ew: [["Gruppen korrekt", 2], ["Werte je Gruppe korrekt", 2], ["Vorgehen erläutert", 2]] });
  } });
  def({ key: "where-having", sheets: ["12.2-E12"], afb: "III", art: "Fehler finden", kind: "db", gen: function (R, d) {
    var bad = "SELECT " + d.K.fkP + ", COUNT(*) FROM " + d.K.t + " WHERE COUNT(*) > 1 GROUP BY " + d.K.fkP + ";", ok = "SELECT " + d.K.fkP + ", COUNT(*) FROM " + d.K.t + " GROUP BY " + d.K.fkP + " HAVING COUNT(*) > 1;";
    return T({ titel: "WHERE oder HAVING?", vor: [{ t: "p", x: "Gesucht sind alle " + d.P.plur + " (Nummer) mit mehr als einer " + d.K.sing + "." }, { t: "code", x: sqlFmt(bad) }],
      a: "Die Datenbank meldet einen Fehler. Erläutern Sie den Unterschied zwischen WHERE und HAVING und korrigieren Sie die Abfrage. Geben Sie das Ergebnis an.", box: 12,
      lsg: [{ t: "p", x: "WHERE filtert einzelne Zeilen vor der Gruppierung – zu diesem Zeitpunkt gibt es noch keine Anzahl je Gruppe. HAVING filtert nach der Gruppierung ganze Gruppen und darf Aggregatfunktionen enthalten." }, { t: "code", x: sqlFmt(ok) }, resTab(run(d, ok))],
      ew: [["WHERE: Zeilen vor der Gruppierung", 1.5], ["HAVING: Gruppen danach, Aggregate erlaubt", 1.5], ["Korrektur", 1.5], ["Ergebnis", 1.5]] });
  } });
  def({ key: "join-schreiben", sheets: ["12.2-E13"], afb: "II", art: "Implementieren", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), L = F.join.slice(0, 1).concat([F.join[2]]);
    return T({ titel: "Tabellen verbinden", a: "Formulieren Sie zu jeder Frage eine SQL-Abfrage mit INNER JOIN.", nach: [{ t: "ol", items: L.map(function (q) { return q[0] + "."; }) }], box: 12,
      lsg: L.map(function (q, i) { return { t: "code", x: (i + 1) + ") " + sqlFmt(q[1]) }; }), ew: [["1) Verbindungsbedingung Fremdschlüssel = Primärschlüssel", 2], ["1) Spalten mit Tabellennamen", 1], ["2) Drei Tabellen mit zwei JOIN-Bedingungen", 3], ["2) WHERE-Bedingung", 1], ["Syntax", 1]] });
  } });
  def({ key: "left-join", sheets: ["12.2-E14", "12.2-E13"], afb: "III", art: "Implementieren und erläutern", kind: "db", gen: function (R, d) {
    var v = qVals(R, d), F = fragen(R, d, v), q = pick(R, F.left), r = run(d, q[1]);
    return T({ titel: "Datensätze ohne Partner", a: "Für eine Werbeaktion werden gesucht: " + q[0] + ". Formulieren Sie die Abfrage, geben Sie das Ergebnis an und erläutern Sie, warum ein INNER JOIN hier nicht genügt.", box: 14,
      lsg: [{ t: "code", x: sqlFmt(q[1]) }, resTab(r), { t: "p", x: "Ein INNER JOIN liefert nur Zeilen mit Partner in beiden Tabellen; gesuchte Datensätze ohne " + d.K.sing + " fallen heraus. Der LEFT JOIN behält alle Zeilen der linken Tabelle und füllt fehlende Partner mit NULL, die man mit IS NULL findet." }],
      ew: [["LEFT JOIN mit richtiger Tabellenreihenfolge", 2], ["Bedingung IS NULL", 2], ["Ergebnis", 2], ["Erläuterung INNER vs. LEFT JOIN", 2]] });
  } });
  def({ key: "join-ergebnis", sheets: ["12.2-E13", "12.2-E14"], afb: "II", art: "Analysieren", kind: "db", gen: function (R, d) {
    var p = d.P, k = d.K, sql1 = "SELECT " + p.t + "." + p.name + ", " + k.t + "." + k.key + " FROM " + p.t + " INNER JOIN " + k.t + " ON " + p.t + "." + p.key + " = " + k.t + "." + k.fkP + " WHERE " + p.t + "." + p.key + " >= 4;", sql2 = sql1.replace("INNER JOIN", "LEFT JOIN");
    return T({ titel: "INNER JOIN und LEFT JOIN vergleichen", vor: [{ t: "code", x: "-- Abfrage A\n" + sqlFmt(sql1) + "\n\n-- Abfrage B\n" + sqlFmt(sql2) }], a: "Bestimmen Sie die Ergebnisse beider Abfragen und erläutern Sie den Unterschied.", box: 16,
      lsg: [{ t: "p", x: "Abfrage A:" }, resTab(run(d, sql1)), { t: "p", x: "Abfrage B:" }, resTab(run(d, sql2)), { t: "p", x: "Der LEFT JOIN enthält zusätzlich die " + p.plur + " ohne " + k.sing + "; bei ihnen steht in " + k.key + " NULL." }],
      ew: [["Ergebnis A", 2], ["Ergebnis B mit NULL-Zeilen", 2], ["Unterschied erläutert", 2]] });
  } });

  /* Reproduktion (AFB I) im Datenbankteil */
  def({ key: "er-symbole", sheets: ["12.2-E02"], afb: "I", art: "Benennen und beschreiben", kind: "db", gen: function (R, d) {
    var L = [["Rechteck", "Entitätstyp (z. B. " + d.P.sing + ")"], ["Raute", "Beziehung zwischen Entitätstypen"], ["Oval (Ellipse)", "Attribut"], ["unterstrichenes Attribut", "Schlüsselattribut (identifiziert eine Entität eindeutig)"], ["1, n, m an den Linien", "Kardinalität: wie viele Entitäten miteinander in Beziehung stehen"]];
    return T({ titel: "Bausteine des ER-Diagramms", a: "Beschreiben Sie, wofür die folgenden Elemente in einem ER-Diagramm stehen.", nach: [{ t: "tab", head: ["Element", "Bedeutung"], rows: L.map(function (r) { return [r[0], ""]; }), w: [3000, 7456] }],
      lsg: [{ t: "tab", head: ["Element", "Bedeutung"], rows: L, w: [3000, 7456] }], ew: L.map(function (r) { return [r[0] + ": " + r[1], 1]; }) });
  } });
  def({ key: "rm-regeln", sheets: ["12.2-E04"], afb: "I", art: "Wiedergeben", kind: "db", gen: function (R, d) {
    return T({ titel: "Regeln für das Relationenmodell", a: "Nennen Sie die drei Regeln, nach denen ein ER-Modell in ein Relationenmodell überführt wird, und erläutern Sie jeweils kurz, warum die Regel so lautet.", box: 11,
      lsg: [{ t: "ol", items: ["Jeder Entitätstyp wird eine Tabelle; der Schlüssel wird Primärschlüssel.", "Bei einer 1:n-Beziehung wandert der Primärschlüssel der 1-Seite als Fremdschlüssel in die Tabelle der n-Seite – dort steht pro Zeile genau ein Partner.", "Eine n:m-Beziehung wird eine eigene Tabelle mit beiden Primärschlüsseln als Fremdschlüssel (zusammen meist Primärschlüssel) und den Beziehungsattributen – sonst müssten Werte mehrfach in einem Feld stehen."] }],
      ew: [["Regel 1", 2], ["Regel 2 mit Begründung", 2], ["Regel 3 mit Begründung", 2]] });
  } });
  def({ key: "normalformen-nennen", sheets: ["12.2-E05"], afb: "I", art: "Wiedergeben", kind: "db", gen: function (R, d) {
    return T({ titel: "Die drei Normalformen", a: "Geben Sie die Bedingungen der 1., 2. und 3. Normalform an und nennen Sie das Ziel der Normalisierung.", box: 10,
      lsg: [{ t: "ul", items: ["1NF: Jedes Attribut enthält nur einen (atomaren) Wert, es gibt keine Wiederholungsgruppen.", "2NF: 1NF und jedes Nicht-Schlüsselattribut hängt vom ganzen Primärschlüssel ab (wichtig bei zusammengesetzten Schlüsseln).", "3NF: 2NF und kein Nicht-Schlüsselattribut hängt von einem anderen Nicht-Schlüsselattribut ab (keine transitive Abhängigkeit).", "Ziel: Redundanz und damit Anomalien vermeiden."] }],
      ew: [["1NF", 1.5], ["2NF", 1.5], ["3NF", 1.5], ["Ziel", 1.5]] });
  } });
  def({ key: "sql-datentypen", sheets: ["12.2-E07"], afb: "I", art: "Zuordnen und begründen", kind: "db", gen: function (R, d) {
    var L = some(R, [["Postleitzahl „59065“", "CHAR(5)", "immer genau fünf Zeichen, führende Null möglich"], ["Firmenname", "VARCHAR(60)", "Text mit wechselnder Länge"], ["Preis 12,50 €", "DECIMAL(8,2)", "Dezimalzahl mit zwei Nachkommastellen"], ["Kundennummer", "INTEGER", "ganze Zahl"],
      ["Bestelldatum", "DATE", "Datum (Jahr-Monat-Tag)"], ["Anzahl Kisten", "INTEGER", "ganze Zahl"], ["Telefonnummer „02381 44120“", "VARCHAR(20)", "Ziffern mit Leerzeichen, keine Rechnung"], ["bezahlt ja/nein", "BOOLEAN (oder CHAR(1))", "Wahrheitswert"]], 5);
    return T({ titel: "Datentypen in SQL", a: "Wählen Sie für jedes Attribut einen passenden SQL-Datentyp und begründen Sie kurz.", nach: [{ t: "tab", head: ["Attribut", "Datentyp", "Begründung"], rows: L.map(function (r) { return [r[0], "", ""]; }), w: [3300, 2400, 4756] }],
      lsg: [{ t: "tab", head: ["Attribut", "Datentyp", "Begründung"], rows: L, w: [3300, 2400, 4756] }], ew: L.map(function (r) { return [r[0] + ": " + r[1], 1]; }) });
  } });
  def({ key: "sql-zweck", sheets: ["12.2-E08", "12.2-E09"], afb: "I", art: "Zuordnen", kind: "db", gen: function (R, d) {
    var all = [["INSERT INTO", "fügt einen neuen Datensatz ein", "12.2-E08"], ["UPDATE … SET", "ändert Werte vorhandener Datensätze", "12.2-E08"], ["DELETE FROM", "löscht Datensätze", "12.2-E08"], ["WHERE", "wählt Zeilen nach einer Bedingung aus (Selektion)", "12.2-E08"],
      ["SELECT … FROM", "wählt Spalten aus einer Tabelle aus (Projektion)", "12.2-E09"], ["ORDER BY", "sortiert das Ergebnis", "12.2-E10"], ["LIKE", "sucht nach einem Textmuster mit % und _", "12.2-E10"], ["COUNT(*)", "zählt Zeilen", "12.2-E11"], ["GROUP BY", "fasst Zeilen mit gleichem Wert zu Gruppen zusammen", "12.2-E12"], ["INNER JOIN … ON", "verbindet Tabellen über eine Bedingung", "12.2-E13"]];
    var L = some(R, all.filter(function (x) { return x[2] <= "12.2-E09"; }), 5);
    return T({ titel: "SQL-Bausteine und ihr Zweck", a: "Beschreiben Sie den Zweck der folgenden SQL-Bausteine und geben Sie jeweils ein kurzes Beispiel aus der Datenbank der " + d.firma + " an.", nach: [{ t: "tab", head: ["Baustein", "Zweck und Beispiel"], rows: L.map(function (r) { return ["`" + r[0] + "`", ""]; }), w: [2600, 7856] }],
      lsg: [{ t: "tab", head: ["Baustein", "Zweck"], rows: L.map(function (r) { return ["`" + r[0] + "`", r[1]]; }), w: [2600, 7856] }], ew: L.map(function (r) { return [r[0] + ": Zweck und Beispiel", 1.2]; }) });
  } });
  def({ key: "aggregat-erlaeutern", sheets: ["12.2-E11"], afb: "I", art: "Erläutern", kind: "db", gen: function (R, d) {
    return T({ titel: "Aggregatfunktionen", a: "Erläutern Sie die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX jeweils mit einem Beispiel aus der Datenbank der " + d.firma + ". Erläutern Sie den Unterschied zwischen `COUNT(*)` und `COUNT(spalte)`.", box: 12,
      lsg: [{ t: "ul", items: ["COUNT zählt Zeilen, z. B. `SELECT COUNT(*) FROM " + d.P.t + ";`", "SUM summiert, z. B. `SUM(" + d.K.n + ")`", "AVG berechnet den Durchschnitt, z. B. `AVG(" + d.I.zahl + ")`", "MIN und MAX liefern den kleinsten und größten Wert, z. B. `MAX(" + d.I.zahl + ")`", "`COUNT(*)` zählt alle Zeilen, `COUNT(spalte)` nur Zeilen, in denen die Spalte nicht NULL ist."] }],
      ew: [["Je Funktion Bedeutung mit Beispiel", 5], ["COUNT(*) und COUNT(spalte)", 1]] });
  } });
  def({ key: "join-begriffe", sheets: ["12.2-E13"], afb: "I", art: "Erläutern", kind: "db", gen: function (R, d) {
    return T({ titel: "Warum Tabellen verbinden?", a: "Erläutern Sie, warum nach einer Normalisierung Tabellen in Abfragen wieder verbunden werden müssen. Erläutern Sie die Rolle von Primär- und Fremdschlüssel in der Verbindungsbedingung am Beispiel " + d.P.t + " und " + d.K.t + ".", box: 9,
      lsg: [{ t: "p", x: "Durch die Normalisierung stehen zusammengehörige Daten in verschiedenen Tabellen (z. B. Name in " + d.P.t + ", Datum in " + d.K.t + "). Für eine Auswertung mit beiden Angaben werden die Tabellen verbunden. Die Bedingung lautet Fremdschlüssel = Primärschlüssel: `" + d.K.t + "." + d.K.fkP + " = " + d.P.t + "." + d.P.key + "`. So wird jede Zeile aus " + d.K.t + " mit genau dem passenden " + d.P.sing + " kombiniert." }],
      ew: [["Grund: Daten auf Tabellen verteilt", 2], ["Fremdschlüssel = Primärschlüssel", 2], ["Beispiel", 1]] });
  } });

  /* ---------- Schnittstelle ---------- */
  window.KPOOL = { arten: G, java: JAVA, db: DB, script: script, run: run, dbTab: dbTab, rm: rm };
  function rng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  window.KPOOL.rng = rng; window.KPOOL.hash = hash;
  /* „Mehr üben“ auf den Blättern (Umfang ausführlich): Aufgaben im Klausurformat mit Musterlösung */
  var cache = {};
  function toBlocks(list) {
    return (list || []).map(function (b) {
      if (b.t === "p") return { t: "p", x: b.x.replace(/<\/?u>/g, "") };
      if (b.t === "b") return { t: "p", x: "**" + b.x + "**" };
      if (b.t === "ul" || b.t === "ol") return { t: b.t, items: b.items.map(function (x) { return String(x).replace(/<\/?u>/g, ""); }) };
      if (b.t === "code") return { t: "code", code: b.x };
      if (b.t === "uml") return { t: "table", head: [b.name], rows: [[b.attrs.join("\n")], [b.meths.join("\n")]], mono: [0] };
      if (b.t === "tab") return { t: "table", head: b.head, rows: b.rows.map(function (r) { return r.map(function (c) { return c === "" ? " " : c; }); }) };
      return null;
    }).filter(Boolean);
  }
  window.KUEBEN = function (id, n) {
    if (cache[id]) return cache[id];
    var arten = G.filter(function (g) { return g.sheets.indexOf(id) >= 0; }), R = rng(hash(id + "-ueben"));
    var out = shuffle(R, arten).slice(0, n).map(function (g, i) {
      var sc = g.kind === "db" ? pick(R, DB) : pick(R, JAVA), t = g.gen(R, sc);
      return { id: "U" + (i + 1), nr: "Ü" + (i + 1), title: t.titel, tier: "zusatz", afb: g.afb, min: Math.round(t.pkt * 1.35), x: t.a,
        blocks: toBlocks([{ t: "p", x: (sc.kurz || "") }].concat(g.kind === "db" && !/redundanz|normalisieren|er-erstellen|kardinal|pk-|relationen|rm-|begriffe/.test(g.key) ? [dbTab(sc.P), dbTab(sc.I), dbTab(sc.K)] : [], t.vor || [], t.nach || [])),
        items: [{ id: "a", type: "open", q: "Ihre Lösung (auf Papier oder hier):" }], hints: [], solution: toBlocks(t.lsg) };
    });
    cache[id] = out; return out;
  };
})();
