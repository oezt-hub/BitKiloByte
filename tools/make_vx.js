/* Sammelt die vereinfachten Texte (tools/vereinfacht/<Blatt>.js → { Pfad: Text }) in src/data/sprache/vx.js.
   Prüft, dass jeder Pfad im Blatt existiert. */
const fs = require("fs"), path = require("path");
global.window = {};
const DATA = path.join(__dirname, "..", "src", "data"), DIR = path.join(__dirname, "vereinfacht");
require(path.join(DATA, "ergaenzung.js"));
const VX = {}; let n = 0, bad = [];
fs.readdirSync(DIR).filter(f => /^12\..*\.js$/.test(f)).sort().forEach(f => {
  const id = f.replace(/\.js$/, ""), m = require(path.join(DIR, f));
  const src = [path.join(DATA, id + ".js"), path.join(DATA, "auto", id + ".js")].find(x => fs.existsSync(x));
  require(src); const c = window.CONTENT[id];
  Object.keys(m).forEach(p => {
    const erg = p.indexOf("erg.") === 0; let o = erg ? (window.ERGAENZUNG || {})[id] : c;
    (erg ? p.slice(4) : p).split(".").forEach(k => { o = o == null ? undefined : o[k]; });
    if (typeof o !== "string" && !(o && typeof o === "object" && (o.s != null || o.e != null))) bad.push(id + ": " + p);
  });
  VX[id] = m; n += Object.keys(m).length;
});
fs.writeFileSync(path.join(DATA, "sprache", "vx.js"), "/* Vereinfachte Sprache: einfache Fassungen je Blatt, Pfad im Blatt → Text. Erzeugt mit tools/make_vx.js */\nwindow.VX = " + JSON.stringify(VX) + ";\n");
console.log("Vereinfachte Texte:", n, "in", Object.keys(VX).length, "Blättern", bad.length ? "\nPFAD FEHLT: " + bad.join("\n  ") : "");
if (bad.length) process.exitCode = 1;
