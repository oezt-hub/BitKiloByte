// Führt die neuen Lernsituationen (didaktik_neu.js) mit den bisherigen Feldern (fehler, kern, ideen, praes) zusammen.
const fs = require("fs");
global.window = {};
require("../quellen/didaktik_v3_backup.js"); const ALT = window.DIDAKTIK;
require("./didaktik_neu.js"); const NEU = window.DIDAKTIK_NEU;
require("./didaktik_r1.js"); const RX = window.DIDAKTIK_R || { haupt: {}, blatt: {} };
try { require("./didaktik_gen.js"); } catch (e) { /* noch keine erzeugten Reihen */ }
const GX = window.DIDAKTIK_G || { haupt: {}, blatt: {} };
// Problem-Werkstatt und überarbeitete Problemphase (tools/werkstatt/*.js): höchste Priorität
const WX = {}; fs.readdirSync(__dirname + "/werkstatt").filter(f => /\.js$/.test(f)).sort().forEach(f => Object.assign(WX, require("./werkstatt/" + f)));
require("../src/data/course.js"); const C = window.COURSE;
const ids = []; C.halbjahre.forEach(h => h.reihen.forEach(r => r.blaetter.forEach(b => ids.push(b))));
const blatt = {};
ids.forEach(id => {
  // neu: true – Lerneinheit mit neuem Szenario (seit 16.12.2026): keine Felder aus älteren Fassungen übernehmen
  const fresh = !!(GX.blatt[id] && GX.blatt[id].neu);
  const a = fresh ? {} : (ALT.blatt[id] || {}), n = fresh ? Object.assign({}, GX.blatt[id], WX[id] || {}) : Object.assign({}, (NEU.extra || {})[id] || {}, NEU.blatt[id] || {}, RX.blatt[id] || {}, GX.blatt[id] || {}, WX[id] || {}), o = {};
  ["tls", "frage", "ideen", "weg", "fehler", "kern", "praes", "material", "erkunden", "pw"].forEach(k => { if (n[k] != null) o[k] = n[k]; else if (a[k] != null) o[k] = a[k]; });
  if (GX.blatt[id] && GX.blatt[id].cdt) o.cdt = GX.blatt[id].cdt; else if (fresh) { /* kein alter Code des Tages */ } else if (RX.blatt[id] && RX.blatt[id].cdt) o.cdt = RX.blatt[id].cdt; else if (NEU.cdt[id]) o.cdt = NEU.cdt[id];
  blatt[id] = o;
});
const out = { rolle: NEU.rolle, haupt: Object.assign({}, NEU.haupt, RX.haupt, GX.haupt), blatt };
const txt = "/* Didaktische Ebene: Haupt-Lernsituationen der Reihen, Teil-Lernsituationen, Code des Tages, Fehler der Stunde.\n   Erzeugt mit tools/merge_didaktik.js. Anrede: Sie. Rolle: Auszubildende/r bei der wheresoft GmbH. */\nwindow.DIDAKTIK = " + JSON.stringify(out, null, 1) + ";\n";
fs.writeFileSync(__dirname + "/../src/data/didaktik.js", txt);
const fehlt = ids.filter(id => !blatt[id].tls);
console.log("Blätter:", ids.length, "ohne tls:", fehlt.join(",") || "–", "ohne fehler:", ids.filter(id => !blatt[id].fehler).join(","), "ohne kern:", ids.filter(id => !blatt[id].kern).join(","), "ohne cdt:", ids.filter(id => !blatt[id].cdt).join(","));
