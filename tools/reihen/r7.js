/* Reihe 7 (12.2): Der Service-Monatsbericht – SQL: Aggregatfunktionen, GROUP BY/HAVING, INNER JOIN, LEFT JOIN
   (Auftraggeber: Herr Kaya, Leitung Kundenservice; Empfänger: die Geschäftsführung; fachliche Begleitung: Herr Okafor, Datenbankentwicklung)
   Neues Szenario seit 17.12.2026: Jede Lerneinheit bringt Relationenmodell und Daten selbst mit (Datenblatt) – nichts aus Reihe 6 vorausgesetzt.
   Eigene Startdatenbank: window.SQL_DBS["12.2-R7"] in src/data/sql_start.js. Jede Aufgabe hat drei Tipps. Die Lerneinheiten stehen in tools/reihen/r7/.
   Das alte Szenario (Kennzahlen für die Geschäftsführung) liegt eingeklappt in r7_alt.js.txt. */
const fs = require("fs"), path = require("path");
module.exports = function (H) {
  const D = require("./r7/daten.js")(H);
  const sheets = {};
  ["e11", "e12", "e13", "e14", "a7"].forEach(f => {
    if (!fs.existsSync(path.join(__dirname, "r7", f + ".js"))) return;
    const r = require("./r7/" + f + ".js")(H, D);
    sheets[r.id] = [r.sheet, r.lk];
  });
  const DD = fs.existsSync(path.join(__dirname, "r7", "didaktik.js")) ? require("./r7/didaktik.js")(H, D) : { haupt: null, blatt: {} };
  return { rid: "12.2-R7", haupt: DD.haupt, sheets: sheets, blatt: DD.blatt };
};
