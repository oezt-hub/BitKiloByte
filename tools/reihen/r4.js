/* Reihe 4: Die Lagerverwaltung – Artikel, Lieferanten und Lager (Auftraggeber: Herr Lindner, Lager und Einkauf)
   Neues Szenario seit 16.12.2026: setzt keine Dateien aus früheren Reihen voraus.
   Inhalte: Assoziation (Artikel kennt Lieferant), Arrays (Warenausgänge der Woche), ArrayList und for-each (Lager),
   Suchen, Aktualisieren, Filtern (Nachbestellliste), Abnahme, Sequenzdiagramm als Vertiefung.
   Jede Aufgabe hat drei Tipps (Richtung, Gerüst, Fast-Lösung). Die Lerneinheiten stehen in tools/reihen/r4/. */
module.exports = function (H) {
  const C = Object.assign({}, require("./r4/code.js"));
  const { umlN } = H;
  C.UL = { name: "Lieferant", attrs: ["- nummer : int", "- firma : String", "- ort : String"], meths: ["+ Lieferant(nummer : int, firma : String, ort : String)", "+ getFirma() : String", "+ getOrt() : String", "+ setOrt(ort : String) : void"] };
  C.UA = { name: "Artikel", attrs: ["- artikelnr : int", "- bezeichnung : String", "- bestand : int", "- lieferant : Lieferant"], meths: ["+ Artikel(artikelnr : int, bezeichnung : String, bestand : int, lieferant : Lieferant)", "+ getArtikelnr() : int", "+ getBestand() : int", "+ getLieferant() : Lieferant", "+ istKnapp() : boolean", "+ auslagern(menge : int) : void", "+ anzeigen() : void"] };
  C.UG15 = { name: "Lager", attrs: ["- artikelListe : ArrayList<Artikel>"], meths: ["+ Lager()", "+ hinzufuegen(a : Artikel) : void", "+ getAnzahl() : int", "+ alleAnzeigen() : void", "+ gesamtBestand() : int"] };
  C.UG = { name: "Lager", attrs: ["- artikelListe : ArrayList<Artikel>"], meths: ["+ Lager()", "+ hinzufuegen(a : Artikel) : void", "+ getAnzahl() : int", "+ alleAnzeigen() : void", "+ gesamtBestand() : int", "+ suche(artikelnr : int) : Artikel", "+ auslagern(artikelnr : int, menge : int) : void", "+ knappeVonLieferant(firma : String) : void"] };
  C.ASSOC_AL = { a: 0, b: 1, type: "assoc", dir: true, la: "*", lb: "1", label: "kommt von" };
  C.UML13 = umlN([C.UA, C.UL], [C.ASSOC_AL], "Assoziation: Jeder Artikel kennt genau einen Lieferanten; ein Lieferant kann viele Artikel liefern.");
  C.UML15 = umlN([C.UG15, C.UA], [{ a: 0, b: 1, type: "assoc", dir: true, la: "1", lb: "*", label: "verwaltet" }], "Ein Lager verwaltet viele Artikel.");
  C.UMLF = umlN([C.UG, C.UA, C.UL], [{ a: 0, b: 1, type: "assoc", dir: true, la: "1", lb: "*", label: "verwaltet" }, { a: 1, b: 2, type: "assoc", dir: true, la: "*", lb: "1", label: "kommt von" }], "Die fertige Lagerverwaltung");
  C.SEQ = { t: "seq", objs: ["main", "lager : Lager", "a : Artikel"], msgs: [{ a: 0, b: 1, m: "auslagern(2001, 5)" }, { a: 1, b: 1, m: "suche(2001)" }, { a: 1, b: 2, m: "getArtikelnr()" }, { a: 2, b: 1, m: "2001", ret: true }, { a: 1, b: 2, m: "auslagern(5)" }, { a: 2, b: 1, m: "", ret: true }, { a: 1, b: 0, m: "", ret: true }], cap: "Was passiert bei lager.auslagern(2001, 5)? (vereinfacht: nur der gefundene Artikel)" };
  C.MAIN = "public static void main(String[] args)\n{";
  C.CLASS_TEST = (kids) => ({ cls: "klasse", head: "public class LagerTest\n{", foot: "}", kids: [{ cls: "methode", head: C.MAIN, foot: "}", kids: kids }] });

  const sheets = {};
  ["e13", "e21", "e15", "e16", "a4", "e14"].forEach(f => {
    const r = require("./r4/" + f + ".js")(H, C);
    sheets[r.id] = [r.sheet, r.lk];
  });
  const D = require("./r4/didaktik.js")(H, C);
  return { rid: "12.1-R4", haupt: D.haupt, sheets: sheets, blatt: D.blatt };
};
