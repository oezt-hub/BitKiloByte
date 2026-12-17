/* Reihe 5 (12.2): Die Fuhrpark-Datenbank – Redundanz, ER-Modell, Kardinalitäten, Relationenmodell, Normalisierung
   (Auftraggeber: Herr Schröder, Verwaltung und Fuhrpark; fachliche Begleitung: Herr Okafor, Datenbankentwicklung)
   Neues Szenario seit 17.12.2026: setzt nichts aus 12.1 voraus. Jede Aufgabe hat drei Tipps (Richtung, Gerüst, Fast-Lösung).
   Neue Aufgabentypen: ER-Modell verbinden (type "er") und Tabellen aufteilen (type "nf"). Die Lerneinheiten stehen in tools/reihen/r5/. */
const fs = require("fs"), path = require("path");
module.exports = function (H) {
  const D = require("./r5/daten.js")(H);
  const sheets = {};
  ["e01", "e02", "e03", "e04", "e05", "a5"].forEach(f => {
    if (!fs.existsSync(path.join(__dirname, "r5", f + ".js"))) return;
    const r = require("./r5/" + f + ".js")(H, D);
    sheets[r.id] = [r.sheet, r.lk];
  });
  const DD = fs.existsSync(path.join(__dirname, "r5", "didaktik.js")) ? require("./r5/didaktik.js")(H, D) : { haupt: null, blatt: {} };
  return { rid: "12.2-R5", haupt: DD.haupt, sheets: sheets, blatt: DD.blatt };
};
