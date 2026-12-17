/* Reihe 6 (12.2): Die Schulungsdatenbank – SQL: CREATE, INSERT/UPDATE/DELETE, SELECT mit WHERE, ORDER BY, LIKE, BETWEEN
   (Auftraggeberin: Frau Demir, Personalentwicklung; fachliche Begleitung: Herr Okafor, Datenbankentwicklung)
   Neues Szenario seit 17.12.2026: Jede Lerneinheit bringt Relationenmodell und Daten selbst mit (Datenblatt) – nichts aus A5 vorausgesetzt.
   Eigene Startdatenbank: window.SQL_DBS["12.2-R6"] in src/data/sql_start.js. Jede Aufgabe hat drei Tipps. Die Lerneinheiten stehen in tools/reihen/r6/. */
const fs = require("fs"), path = require("path");
module.exports = function (H) {
  const D = require("./r6/daten.js")(H);
  const sheets = {};
  ["e07", "e08", "e09", "e10", "a6"].forEach(f => {
    if (!fs.existsSync(path.join(__dirname, "r6", f + ".js"))) return;
    const r = require("./r6/" + f + ".js")(H, D);
    sheets[r.id] = [r.sheet, r.lk];
  });
  const DD = fs.existsSync(path.join(__dirname, "r6", "didaktik.js")) ? require("./r6/didaktik.js")(H, D) : { haupt: null, blatt: {} };
  return { rid: "12.2-R6", haupt: DD.haupt, sheets: sheets, blatt: DD.blatt };
};
