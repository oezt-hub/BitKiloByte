/* Erzeugt die Word-Arbeitsblätter (ohne Lösungen) aus den Inhalten der Plattform.
   Aufruf: node tools/make_word.js [Blatt-IDs]  → src/downloads/<Blatt>.docx und src/downloads/liste.json
   Sprachfassung „standard“, Umfang „standard“, alle Aufgaben aller Niveaus (gekennzeichnet), keine Lösungen.
   UML-Klassendiagramme, Struktogramme, Sequenzdiagramme, Abbildungen und Belege werden mit der Plattform selbst
   gezeichnet (tools/word_diagrams.py, braucht dist/github) und als Bild eingefügt – auf Papier sehen sie genauso aus. */
const fs = require("fs"), path = require("path"), cp = require("child_process"), crypto = require("crypto");
const X = require("docx");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat, HeadingLevel, ImageRun, Footer, Header, PageNumber, TabStopType } = X;
const ROOT = path.join(__dirname, ".."), SRC = path.join(ROOT, "src"), DATA = path.join(SRC, "data"), OUT = path.join(SRC, "downloads"), TMP = "/tmp/bb-word";
fs.mkdirSync(TMP, { recursive: true });

global.window = {};
["course.js", "plan.js", "didaktik.js", "figs.js", "ergaenzung.js"].forEach(f => require(path.join(DATA, f)));
const C = window.COURSE, P = window.PLAN, DK = window.DIDAKTIK, FIGS = window.FIGS || {};
const ids = []; const reiheOf = {};
C.halbjahre.forEach(h => h.reihen.forEach(r => r.blaetter.forEach((b, i) => { ids.push(b); reiheOf[b] = { h, r, k: i + 1 }; })));
ids.forEach(id => { const f = [path.join(DATA, id + ".js"), path.join(DATA, "auto", id + ".js")].find(x => fs.existsSync(x)); if (f) require(f); });
const CONTENT = window.CONTENT;

/* ---------- Hilfen ---------- */
const W = 9638; // Textbreite A4 bei 2 cm Rand (DXA)
const FONT = "Arial", MONO = "Consolas";
const NIV = { n: 2, u: 2, s: 2 }; // Standard
function pick(v) { if (v && typeof v === "object" && !Array.isArray(v)) return v.s != null ? v.s : v.e; if (Array.isArray(v)) return v[1] != null ? v[1] : v[0]; return v; }
function clean(s) { return String(s == null ? "" : s).replace(/Klicken Sie (.+?) an\./g, "Markieren Sie $1.").replace(/ Nutzen Sie die Pfeile\./g, "").replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/ \(oben aufklappen\)/g, " (am Anfang dieses Blatts)").replace(/ \(zum Prüfen hier einfügen\)/g, "").replace(/ {5,}/g, m => " " + "_".repeat(Math.min(22, Math.max(8, Math.round(m.length / 2)))) + " "); }
function visible(b) { return !(b.n && b.n.indexOf(NIV.n) < 0) && !(b.u && NIV.u < b.u) && !(b.s && b.s.indexOf(NIV.s) < 0); }
function runs(text, o) {
  o = o || {}; const out = [], s = clean(pick(text));
  s.split(/(\*\*[^*]+\*\*|`[^`]+`)/).forEach(part => {
    if (!part) return;
    if (/^\*\*[^*]+\*\*$/.test(part)) out.push(new TextRun({ text: part.slice(2, -2), bold: true, font: FONT, size: o.size || 22, color: o.color, italics: o.italics }));
    else if (/^`[^`]+`$/.test(part)) out.push(new TextRun({ text: part.slice(1, -1), font: MONO, size: (o.size || 22) - 2, color: o.color }));
    else out.push(new TextRun({ text: part, bold: o.bold, italics: o.italics, font: FONT, size: o.size || 22, color: o.color }));
  });
  return out;
}
function P_(text, o) { o = o || {}; return new Paragraph({ children: runs(text, o), spacing: { before: o.before || 0, after: o.after == null ? 100 : o.after }, keepNext: o.keepNext, indent: o.indent, alignment: o.align }); }
function paras(text, o) { return String(clean(pick(text)) || "").split(/\n\s*\n/).filter(x => x.trim()).map(x => P_(x.replace(/\n/g, " "), o)); }
function lineParas(text, o) { return String(clean(pick(text)) || "").split("\n").map(x => x.trim() ? P_(x, Object.assign({ after: 40 }, o)) : new Paragraph({ children: [], spacing: { before: 0, after: 0, line: 160 } })); }
function H2(t) { return new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(t, { size: 26 }) }); }
function H3(t) { return new Paragraph({ heading: HeadingLevel.HEADING_3, children: runs(t, { size: 23 }) }); }
function lines(n, keepAll) { const a = []; for (let i = 0; i < n; i++) a.push(new Paragraph({ children: [new TextRun({ text: " ", font: FONT })], spacing: { before: 0, after: 0, line: 400 }, keepNext: keepAll || i < n - 1, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "9AA3AF", space: 1 }, between: { style: BorderStyle.SINGLE, size: 4, color: "9AA3AF", space: 1 } } })); return a; }
function drawBox(cm, label) {
  const b = { style: BorderStyle.SINGLE, size: 6, color: "9AA3AF" };
  return [new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ cantSplit: true, height: { value: Math.round(cm * 567), rule: X.HeightRule.ATLEAST }, children: [new TableCell({ width: { size: W, type: WidthType.DXA }, borders: { top: b, bottom: b, left: b, right: b }, margins: { top: 60, left: 100 },
    children: [new Paragraph({ children: [new TextRun({ text: label || "", font: FONT, size: 16, color: "9AA3AF" })] })] })] })] }), new Paragraph({ children: [], spacing: { after: 120 } })];
}
function codeParas(code, shade, keepLast) {
  return String(code == null ? "" : code).split("\n").map((l, i, arr) => new Paragraph({ children: [new TextRun({ text: l.replace(/\t/g, "    ") || " ", font: MONO, size: 18 })], spacing: { before: i ? 0 : 60, after: i === arr.length - 1 ? 120 : 0, line: 252 }, shading: { type: ShadingType.CLEAR, color: "auto", fill: shade || "F3F4F6" }, indent: { left: 113, right: 113 }, keepLines: true, keepNext: arr.length <= 22 ? (keepLast || i < arr.length - 1) : (i < 3 || (i >= arr.length - 4 && (keepLast || i < arr.length - 1))) }));
}
function box(label, text, fill, keepNext) {
  return new Paragraph({ children: [new TextRun({ text: label + " ", bold: true, font: FONT, size: 22 })].concat(runs(text)), shading: { type: ShadingType.CLEAR, color: "auto", fill: fill || "EEF2FF" }, spacing: { before: 80, after: 140 }, keepNext: !!keepNext, indent: { left: 113, right: 113 }, border: { left: { style: BorderStyle.SINGLE, size: 18, color: "2B3A8F", space: 6 } } });
}
const border = { style: BorderStyle.SINGLE, size: 4, color: "9AA3AF" }, borders = { top: border, bottom: border, left: border, right: border };
function table(head, rows, opt) {
  opt = opt || {}; const n = Math.max(head ? head.length : 0, ...rows.map(r => r.length)); const cw = opt.widths || autoWidths(head, rows, n);
  const tw = cw.reduce((a, b) => a + b, 0);
  const cell = (t, i, hd, empty) => new TableCell({ width: { size: cw[i], type: WidthType.DXA }, borders, margins: { top: 60, bottom: 60, left: 100, right: 100 }, shading: hd ? { type: ShadingType.CLEAR, color: "auto", fill: "E5E7EB" } : undefined,
    children: [new Paragraph({ children: empty ? [new TextRun({ text: " ", font: FONT })] : runs(String(t == null ? "" : pick(t)).replace(/\*\*/g, ""), { bold: hd, size: 20 }), spacing: { before: 0, after: 0, line: empty ? 360 : 240 } })] });
  const R = [];
  if (head) R.push(new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, i, true)) }));
  rows.forEach(r => R.push(new TableRow({ cantSplit: true, children: Array.from({ length: n }, (_, i) => r[i] === null ? cell("", i, false, true) : cell(r[i], i, false)) })));
  return [new Table({ width: { size: tw, type: WidthType.DXA }, columnWidths: cw, rows: R }), new Paragraph({ children: [], spacing: { after: 100 } })];
}
/* Spaltenbreiten nach Inhalt: längstes Wort passt, lange Texte bekommen mehr Platz */
function autoWidths(head, rows, n) {
  const plain = t => String(t == null ? "" : pick(t)).replace(/\*\*|`/g, "");
  const CH = 118, PAD = 240, minW = [], pref = [];
  for (let i = 0; i < n; i++) {
    const cells = [head ? head[i] : ""].concat(rows.map(r => r[i])).map(plain);
    const hw = head ? Math.ceil(Math.max(0, ...plain(head[i]).split(/\s+/).map(x => x.length)) * 1.15) : 0; // Kopfzeile ist fett und braucht mehr Platz
    const word = Math.max(3, hw, ...cells.map(c => Math.max(0, ...c.split(/\s+/).map(x => x.length))));
    const len = Math.max(...cells.map(c => c.length));
    minW.push(word * CH + PAD); pref.push(Math.max(word * CH + PAD, Math.min(len, 60) * CH + PAD));
  }
  const sm = minW.reduce((a, b) => a + b, 0), sp = pref.reduce((a, b) => a + b, 0);
  let cw;
  if (sp <= W) cw = pref.map(x => x + (W - sp) * x / sp);
  else if (sm <= W) { const extra = W - sm, d = pref.map((x, i) => x - minW[i]), sd = d.reduce((a, b) => a + b, 0) || 1; cw = minW.map((x, i) => x + extra * d[i] / sd); }
  else cw = minW.map(x => x * W / sm);
  cw = cw.map(Math.floor); cw[n - 1] += W - cw.reduce((a, b) => a + b, 0);
  return cw;
}
/* Rahmen mit Kopfzeile, z. B. für E-Mail, Notiz, Lernsituation */
function frame(label, children, fill, head) {
  const cellB = { style: BorderStyle.SINGLE, size: 6, color: "9AA3AF" }, bs = { top: cellB, bottom: cellB, left: cellB, right: cellB };
  const rows = [new TableRow({ cantSplit: true, children: [new TableCell({ width: { size: W, type: WidthType.DXA }, borders: bs, shading: { type: ShadingType.CLEAR, color: "auto", fill: head || "E5E7EB" }, margins: { top: 50, bottom: 50, left: 140, right: 140 },
    children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, font: FONT, size: 18, color: "374151" })], spacing: { after: 0 } })] })] })];
  rows.push(new TableRow({ children: [new TableCell({ width: { size: W, type: WidthType.DXA }, borders: bs, shading: fill ? { type: ShadingType.CLEAR, color: "auto", fill } : undefined, margins: { top: 100, bottom: 80, left: 140, right: 140 }, children: children.length ? children : [new Paragraph({ children: [] })] })] }));
  return [new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows }), new Paragraph({ children: [], spacing: { after: 140 } })];
}
function pngSize(file) { const b = fs.readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }
function image(file, widthCm, cap) {
  try {
    const buf = fs.readFileSync(file), dim = pngSize(file);
    const w = Math.round(widthCm * 37.8), h = Math.round(w * dim[1] / dim[0]);
    const out = [new Paragraph({ children: [new ImageRun({ type: "png", data: buf, transformation: { width: w, height: h }, altText: { title: cap || "Abbildung", description: cap || "Abbildung", name: path.basename(file) } })], alignment: AlignmentType.CENTER, spacing: { before: 80, after: cap ? 40 : 120 }, keepNext: !!cap })];
    if (cap) out.push(P_(cap, { italics: true, size: 18, align: AlignmentType.CENTER, after: 160 }));
    return out;
  } catch (e) { return cap ? [P_("(Abbildung: " + cap + ")", { italics: true })] : []; }
}
/* Grafiken aus der Plattform: kind = uml | nsd | seq | svg | beleg */
let MISSING = {};
function diag(kind, obj) {
  const key = crypto.createHash("sha1").update(kind + JSON.stringify(obj)).digest("hex").slice(0, 16);
  const f = path.join(TMP, "diag-" + key + ".png");
  if (fs.existsSync(f)) return f;
  MISSING[key] = { key, kind, obj }; return null;
}
function diagImage(kind, obj, cap, maxCm) {
  const f = diag(kind, obj); if (!f) return [];
  const cssW = pngSize(f)[0] / 2; // gerendert mit Faktor 2
  return image(f, Math.min(maxCm || 16.5, Math.max(5, cssW / 45)), cap ? clean(pick(cap)) : null);
}
function webpPng(imgId) {
  const src = fs.readdirSync(path.join(SRC, "img")).find(f => f.startsWith(imgId + ".")); if (!src) return null;
  const f = path.join(TMP, imgId + ".png");
  if (!fs.existsSync(f)) cp.execFileSync("python3", ["-c", "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB');im.thumbnail((900,900));im.save(sys.argv[2])", path.join(SRC, "img", src), f]);
  return f;
}

/* ---------- Inhalt aufbereiten (wie in der Plattform) ---------- */
function prepare(id) {
  const sh = JSON.parse(JSON.stringify(CONTENT[id]));
  const e = (window.ERGAENZUNG || {})[id], figs = JSON.parse(JSON.stringify(FIGS[id] || []));
  sh.fig = sh.fig || {};
  if (sh.eigen) { figs.forEach(f => { sh.fig[f.key] = f.svg; }); } // eigene Blätter: Abbildungen stehen schon an ihrer Stelle, keine alten Ergänzungen
  else {
    if (e) {
      (e.info || []).forEach(x => { const i = typeof x.after === "number" ? Math.min(x.after + 1, sh.info.length) : sh.info.length; sh.info.splice(i, 0, x.sec); figs.forEach(f => { if ((f.after || 0) >= i) f.after = (f.after || 0) + 1; }); });
      (e.aufgaben || []).forEach(x => { let i = sh.aufgaben.length; if (x.first) i = 0; else sh.aufgaben.forEach((t, j) => { if (t.id === x.after) i = j + 1; }); sh.aufgaben.splice(i, 0, x.task); });
      (e.quiz || []).forEach(q => { sh.quiz = sh.quiz || []; sh.quiz.push(q); });
    }
    figs.forEach(f => { sh.fig[f.key] = f.svg; const sec = sh.info[Math.min(f.after || 0, sh.info.length - 1)]; if (sec) { const b = { t: "fig", key: f.key, cap: f.cap }; if (f.pos === "start") sec.blocks.unshift(b); else sec.blocks.push(b); } });
  }
  const d = DK.blatt[id] || {}; if (d.tls) sh.situation = d.tls;
  return sh;
}
const VHN = ["", "Informieren", "Entscheiden", "Ausführen", "Kontrollieren", "Bewerten"];
function phase(t) {
  if (t.vh) return t.vh[0];
  const ti = pick(t.title) + " " + (pick(t.x) || ""), ty = (t.items || []).map(i => i.type), has = x => ty.indexOf(x) >= 0;
  if (/bewert|vergleich|begründ|stellung|beurteil|vorteil|reflex|empfehl/i.test(ti)) return 5;
  if (has("bugs") || /fehler|test|prüf|kontroll|korrig/i.test(ti)) return 4;
  if (has("predict") || has("trace") || /verfolg|vorhersag|lesen|untersuch|analys|nachvollzieh|wertetabelle/i.test(ti)) return 1;
  if (has("code") || has("gaps") || has("sql") || /schreib|implement|programmier|ergänz|anlegen|erstell|zeichn|überführ|formulier/i.test(ti)) return 3;
  if (has("mc") || has("match") || has("parsons") || /welche|zuordn|wähl|ordnen/i.test(ti)) return 2;
  return 3;
}
function isCodeSheet(id) { return /^12\.1-(M(0[3-9]|1\d|2\d)|A)|^12\.2-(M(0[7-9]|1\d)|A[67])/.test(id); }
function rollenPaar(id) { return C.blaetter[id].art === "A" ? "Entwickler/in – Auftraggeber/in" : isCodeSheet(id) ? "Fahrer/in – Lotse/Lotsin" : "Erklärer/in – Prüfer/in"; }

/* ---------- Material der Lernsituationen ---------- */
function material(m) {
  switch (m.typ) {
    case "mail": return frame("E-Mail", [P_("**Von:** " + (m.von || ""), { size: 20, after: 0 }), P_("**An:** " + (m.an || "Sie"), { size: 20, after: 0 }), P_("**Betreff:** " + (m.betreff || ""), { size: 20, after: 120 })].concat(lineParas(m.text)));
    case "notiz": return frame("Notiz" + (m.von ? " von " + m.von : ""), lineParas(m.text), "FFFBEB", "FDE68A");
    case "tabelle": return [P_(m.titel || "", { bold: true, size: 20, after: 60, keepNext: true })].concat(table(m.head, m.rows));
    case "terminal": return [P_(m.titel || "Terminal", { bold: true, size: 20, after: 0, keepNext: true })].concat(codeParas(m.x, "E8F5E9"));
    case "code": return [P_(m.titel || "Code", { bold: true, size: 20, after: 0, keepNext: true })].concat(codeParas(m.code || m.x));
    case "beleg": return (m.titel ? [P_(m.titel, { bold: true, size: 20, after: 0, keepNext: true })] : []).concat(diagImage("beleg", m, null, 13.5));
    default: return m.x ? [P_(m.x)] : [];
  }
}

/* ---------- Blöcke und Aufgaben ---------- */
let SH = {}, CUR_T = {}, ANHANG = [];
function blocks(id, list) {
  const out = [];
  (list || []).filter(b => b && visible(b)).forEach(b => {
    switch (b.t) {
      case "p": out.push(P_(b.x)); break;
      case "ul": case "ol": { const inst = b.t === "ol" ? ++olCount : 0; (b.items || []).forEach(x => out.push(new Paragraph({ numbering: { reference: b.t === "ol" ? "zahlen" : "punkte", level: 0, instance: inst }, children: runs(typeof x === "object" && x.x ? x.x : x), spacing: { after: 60 } }))); out.push(new Paragraph({ children: [], spacing: { after: 60 } })); break; }
      case "code": if (b.title) out.push(P_(b.title, { bold: true, size: 18, after: 0, keepNext: true })); out.push(...codeParas(b.lines ? String(b.code || b.x).split("\n").map((l, i) => String(i + 1).padStart(2, " ") + "  " + l).join("\n") : (b.code || b.x))); if (b.out) { out.push(P_("Ausgabe im Terminal:", { size: 18, bold: true, after: 0, keepNext: true })); out.push(...codeParas(b.out, "E8F5E9")); } break;
      case "out": out.push(P_("Ausgabe im Terminal:", { size: 18, bold: true, after: 0, keepNext: true })); out.push(...codeParas(b.x, "E8F5E9")); break;
      case "table": out.push(...table(b.head, b.rows)); break;
      case "box": {
        const lbl = b.title ? clean(pick(b.title)).replace(/:?$/, ":") : (b.kind === "bluej" && /^12\.2/.test(id || "") ? "Im SQL-Labor:" : ({ merke: "Merke:", tipp: "Tipp:", achtung: "Achtung:", info: "Info:", wort: "Wortspeicher:", profi: "Profi-Wissen:", bluej: "BlueJ:", schritt: "Schritt für Schritt:" }[b.kind] || "Hinweis:"));
        const fill = { merke: "FFF7D6", achtung: "FDE8E8", tipp: "E8F1FF", profi: "F3E8FF", bluej: "EEF2F7", schritt: "EEF7EE" }[b.kind];
        out.push(box(lbl, b.x || "", fill, !!(b.items && b.items.length)));
        // Aufzählungen im Kasten (z. B. die Klickschritte in BlueJ) – bisher fehlten sie auf Papier
        const inst = b.ordered ? ++olCount : 0, selbstNummeriert = (b.items || []).every(it => /^\s*\d+\.\s/.test(clean(pick(typeof it === "object" && it.x ? it.x : it))));
        (b.items || []).forEach((it, k, arr) => out.push(new Paragraph({ children: runs(typeof it === "object" && it.x ? it.x : it), shading: { type: ShadingType.CLEAR, color: "auto", fill: fill || "EEF2FF" },
          indent: { left: 113 + 340, right: 113, hanging: 260 }, spacing: { before: 0, after: k === arr.length - 1 ? 140 : 40 }, keepNext: k < arr.length - 1,
          numbering: selbstNummeriert ? undefined : { reference: b.ordered ? "zahlen" : "punkte", level: 0, instance: inst } })));
        break; }
      case "uml": case "nsd": case "seq": out.push(...diagImage(b.t, b, b.cap)); break;
      case "fig": { const svg = SH.fig && SH.fig[b.key]; if (svg) out.push(...diagImage("svg", svg, b.cap)); break; }
      case "pic": { const f = path.join(SRC, b.src || ""); if (fs.existsSync(f)) out.push(...image(f, 14, b.cap ? pick(b.cap) : null)); break; }
      case "img": break;
      case "ask": out.push(...lines(3)); break;
      default: if (b.x) out.push(P_(b.x));
    }
  });
  return out;
}
let olCount = 0;
function item(id, it) {
  const out = [], pre = it.lbl ? it.lbl + ") " : "";
  const q = it.q ? P_(pre + pick(it.q), { keepNext: true, after: 60 }) : null;
  switch (it.type) {
    case "show": if (q) out.push(q); out.push(...blocks(id, it.blocks)); break;
    case "field": out.push(q, ...lines(1)); break;
    case "open": { if (q) out.push(q); if (/ {5,}/.test(pick(it.q) || "")) { out.push(new Paragraph({ children: [], spacing: { after: 80 } })); break; } const qt = clean(pick(it.q) || ""), tx = clean(pick(CUR_T.x) || "") + " " + clean(pick(CUR_T.title) || "");
      const draw = /^(zeichnen|skizzieren)\b/i.test(qt) || (!qt && /^(zeichnen|skizzieren) sie/i.test(clean(pick(CUR_T.x) || ""))) || /(klassendiagramm|struktogramm|er-diagramm|er-modell|sequenzdiagramm|zeichnung)[^.?!]*:\s*$/i.test(qt) || (/zeichn|skizz/i.test(tx) && /lösung|zeichnung|diagramm|entwurf/i.test(qt));
      const many = /relationenmodell|kurzschreibweise|alle tabellen|create table|anleitung|programm/i.test(qt + " " + tx) && !qt;
      out.push(...(draw ? drawBox(/sequenz|struktogramm|er-/i.test(qt + tx) ? 9 : 6.5, "Zeichenfläche") : lines(many ? 6 : it.ph && /Zeile/.test(it.ph) ? 4 : 3))); break; }
    case "mc": out.push(q); it.opts.forEach(o => out.push(new Paragraph({ children: [new TextRun({ text: "☐  ", font: FONT, size: 22 })].concat(runs(o)), indent: { left: 340 }, spacing: { after: 40 }, keepNext: true }))); out.push(new Paragraph({ children: [], spacing: { after: 80 } })); break;
    case "predict": out.push(q || P_(pre + "Ausgabe:", { keepNext: true })); out.push(...lines(it.lines.length + 1)); break;
    case "trace": if (q) out.push(q); out.push(...table(it.head, it.rows.map(r => r.map((c, i) => i === 0 || String(c).charAt(0) === "=" ? String(c).replace(/^=/, "") : null)))); break;
    case "gaps": if (q) out.push(q); out.push(...codeParas(it.code.replace(/⟦⟧/g, "__________"))); break;
    case "bugs": { const qt = it.q ? clean(pick(it.q)) : "", ctx = qt + " " + clean(pick(CUR_T.x) || "");
      const add = (/markier|zeilen mit fehlern|falschen zeilen/i.test(ctx) ? "" : "Markieren Sie die Zeilen mit Fehlern. ") + (/korrig|korrektur|berichtig|verbesser/i.test(ctx) ? "" : "Schreiben Sie die Korrektur daneben.");
      out.push(P_(pre + [qt, add].filter(Boolean).join(" ").trim(), { keepNext: true, after: 60 })); } out.push(...codeParas(it.lines.map((l, i) => String(i + 1).padStart(2, " ") + "  " + l).join("\n"))); break;
    case "code": if (q) out.push(q); if (it.starter) { out.push(P_("Vorlage:", { size: 18, bold: true, after: 0, keepNext: true })); out.push(...codeParas(it.starter)); } if (it.out) { out.push(P_("So soll die Ausgabe aussehen:", { size: 18, bold: true, after: 0, keepNext: true })); out.push(...codeParas(it.out, "E8F5E9")); } out.push(P_("Schreiben Sie den Code in BlueJ. Notizen:", { size: 20, italics: true, after: 0, keepNext: true })); out.push(...lines(3)); break;
    case "parsons": { out.push(P_(pre + (it.q ? pick(it.q) + " " : "") + "Nummerieren Sie die Zeilen in der richtigen Reihenfolge.", { keepNext: true })); let s = 7; const sh = it.lines.map((l, i) => ({ l, k: (s = (s * 9301 + 49297) % 233280) })).sort((a, b) => a.k - b.k); out.push(...table(["Nr.", "Zeile"], sh.map(x => [null, "`" + x.l + "`"]), { widths: [900, W - 900] })); break; }
    case "check": if (q) out.push(q); it.list.forEach(x => out.push(new Paragraph({ children: [new TextRun({ text: "☐  ", font: FONT })].concat(runs(x)), indent: { left: 340 }, spacing: { after: 40 } }))); out.push(new Paragraph({ children: [], spacing: { after: 60 } })); break;
    case "match": out.push(q); out.push(...table(["", it.opts.join(" / ")], it.rows.map(r => [r.x, null]), { widths: [Math.round(W * 0.7), W - Math.round(W * 0.7)] })); break;
    case "sql": out.push(q); out.push(...lines(Math.max(3, (it.solution || "").split("\n").length + 1))); break;
    default: if (q) out.push(q); out.push(...lines(2));
  }
  return out.filter(Boolean);
}
const TIER = { basis: "Basis", standard: "Standard", experte: "Experte", zusatz: "Zusatz" };
function task(id, t) {
  const out = []; CUR_T = t;
  const head = "Aufgabe " + t.nr + " – " + clean(pick(t.title));
  const meta = [TIER[t.tier || "basis"], t.min ? "ca. " + t.min + " Min." : "", "Phase: " + VHN[phase(t)], t.afb ? "AFB " + t.afb : "", t.pa ? "Partnerarbeit" : "", t.pc ? "am Rechner" : ""].filter(Boolean).join(" · ");
  out.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: runs(head, { size: 23, bold: true }), keepNext: true, spacing: { before: 220, after: 20 } }));
  out.push(P_(meta, { size: 18, color: "4B5563", after: 80, keepNext: true }));
  if (t.x) out.push(P_(t.x, { keepNext: true }));
  if (t.blocks) out.push(...blocks(id, t.blocks));
  (t.items || []).filter(it => visible(it) && !(it.n && it.n.indexOf(2) < 0)).forEach(it => out.push(...item(id, it)));
  return out;
}

/* ---------- Lernsituationen ---------- */
function stand(rid, id) {
  const f = (DK.haupt[rid] || {}).fertig || []; const i = f.findIndex(x => x.id === id);
  return { k: i >= 0 ? i + 1 : 0, n: f.length, prev: i > 0 ? f[i - 1] : null, cur: i >= 0 ? f[i] : null, next: i >= 0 ? f[i + 1] : null, list: f };
}
function hauptVoll(id, ro, ls) {
  const out = [], st = stand(ro.r.id, id);
  out.push(H3("Haupt-Lernsituation der Reihe: " + (ls.titel || ro.r.titel)));
  out.push(P_("Auftraggeber: " + (ls.auftraggeber || "–") + " · Am Ende der Reihe übergeben Sie: **" + (ls.produkt || "") + "**", { size: 20, color: "374151" }));
  out.push(...paras(ls.lage));
  (ls.material || []).forEach(m => out.push(...material(m)));
  if (ls.problem) out.push(box("Das Hauptproblem:", pick(ls.problem), "FFF7D6"));
  if (ls.auftrag) out.push(P_("**Ihr Auftrag:** " + clean(pick(ls.auftrag))));
  if (st.list.length) {
    out.push(P_("**Fertig ist es, wenn …** (Haken Sie im Lauf der Reihe ab.)", { before: 80, after: 40, keepNext: true }));
    st.list.forEach((f, i) => out.push(new Paragraph({ children: [new TextRun({ text: "☐  ", font: FONT })].concat(runs("**" + f.id.split("-")[1] + "** " + f.t, { size: 20 })), indent: { left: 340 }, spacing: { after: 30 }, keepNext: i < st.list.length - 1 })));
    out.push(new Paragraph({ children: [], spacing: { after: 120 } }));
  }
  return out;
}
function hauptKurz(id, ro, ls) {
  const st = stand(ro.r.id, id), first = ro.r.blaetter[0];
  const ch = [P_("**" + (ls.titel || ro.r.titel) + "** · Auftraggeber: " + (ls.auftraggeber || "–"), { size: 20, after: 40 })];
  ch.push(P_(pick(ls.kurz) || "", { size: 20, after: 60 }));
  if (st.prev) ch.push(P_("✓ **Geschafft:** " + st.prev.t, { size: 20, after: 20, color: "1F7A4D" }));
  if (st.cur) ch.push(P_("→ **Heute (Schritt " + st.k + " von " + st.n + "):** " + st.cur.t, { size: 20, after: 20 }));
  if (st.next) ch.push(P_("○ **Danach:** " + st.next.t, { size: 20, after: 20, color: "4B5563" }));
  ch.push(P_("Die ganze Lernsituation steht auf dem ersten Blatt der Reihe (" + first + ").", { size: 18, italics: true, color: "6B7280", after: 0 }));
  return frame("Haupt-Lernsituation · " + (ro.r.optional ? "Zusatzreihe" : "Reihe " + ro.r.nr), ch, "F9FAFB");
}

/* ---------- Problem-Werkstatt auf Papier (wie in der Plattform: erst eigene Idee, dann vergleichen) ---------- */
function stepHead(nr, titel, info, brk) {
  return new Paragraph({ pageBreakBefore: !!brk, keepNext: true, spacing: { before: brk ? 0 : 200, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "E5B7A6", space: 2 } },
    children: [new TextRun({ text: "Schritt " + nr + " · " + titel, bold: true, font: FONT, size: 23, color: "9A3412" }), new TextRun({ text: "   " + info, font: FONT, size: 18, color: "6B7280" })] });
}
function werkstatt(pw) {
  const L = ["A", "B", "C", "D", "E"], o = [];
  o.push(P_("**Problem-Werkstatt.** Zuerst denken Sie allein nach. Dann vergleichen Sie mit anderen Ideen. Danach einigen Sie sich zu zweit. Im Plenum lösen Sie gemeinsam auf. Fachwörter brauchen Sie noch nicht – Ihre eigenen Worte reichen.", { size: 20, italics: true, color: "4B5563", keepNext: true, after: 60 }));
  // 1 Hinschauen
  o.push(stepHead(1, "Hinschauen", "allein · 1 Min."));
  const st = runs(pick(pw.stolper.q), { bold: true });
  pw.stolper.opts.forEach(x => { st.push(new TextRun({ break: 1, text: "", font: FONT })); st.push(new TextRun({ text: "☐  ", font: FONT, size: 22 })); st.push(...runs(x)); });
  o.push(new Paragraph({ children: st, keepLines: true, spacing: { before: 0, after: 80, line: 300 } }));
  // 2 Eigene Idee
  o.push(stepHead(2, "Ihre Idee", "allein · 2 Min."));
  o.push(P_("Wie würden Sie das Problem lösen? Schreiben Sie Ihre Idee in ein bis zwei Sätzen auf.", { keepNext: true, after: 40 }));
  o.push(P_("Satzanfang: " + (pw.start || []).map(x => "„" + clean(pick(x)) + "“").join(" oder "), { size: 20, color: "4B5563", keepNext: true, after: 40 }));
  o.push(...lines(3, true));
  o.push(P_("Wie sicher sind Sie?   ☐ sicher   ☐ ziemlich   ☐ unsicher", { before: 80, size: 20 }));
  if ((pw.anstoss || []).length) o.push(P_("Keine Idee? Denkanstoß: " + pw.anstoss.map(x => clean(pick(x))).join(" – "), { size: 18, italics: true, color: "6B7280" }));
  // 3 Vergleichen: die fremden Ideen stehen im Anhang (letzte Seite), damit sie die eigene Idee nicht vorwegnehmen
  o.push(stepHead(3, "Vergleichen", "allein · 1 Min."));
  o.push(P_("**Erst wenn Ihre Idee aufgeschrieben ist:** Schlagen Sie die letzte Seite auf (Anhang). Dort stehen Ideen anderer Azubis der wheresoft GmbH. Kreuzen Sie an: Welche ist Ihrer Idee am ähnlichsten? Und welche hat einen Haken?", { keepNext: true }));
  o.push(P_("Der Haken bei Idee ____: Das Problem dabei ist, dass …", { keepNext: true, after: 0 })); o.push(...lines(2));
  ANHANG = [new Paragraph({ heading: HeadingLevel.HEADING_2, pageBreakBefore: true, children: runs("Anhang zur Problem-Werkstatt: Ideen anderer Azubis", { size: 26 }) }),
    P_("Lesen Sie diese Seite erst, wenn Ihre eigene Idee in Schritt 2 steht. Kreuzen Sie dann an: Welche Idee ist Ihrer am ähnlichsten? Welche hat einen Haken? Den Haken beschreiben Sie in Schritt 3.", { keepNext: true }),
    ...table(["Idee", "ähnlich wie meine", "hat einen Haken"], pw.ideen.map((x, i) => [L[i] + ": " + clean(pick(x.x)), "☐", "☐"]).concat([["Meine Idee ist ganz anders.", "☐", ""]]), { widths: [W - 2 * 1500, 1500, 1500] })];
  // 4 Zu zweit
  o.push(stepHead(4, "Zu zweit", "Partnerarbeit · 2 Min."));
  o.push(P_("Zeigen Sie sich gegenseitig Ihre Idee und Ihre Markierungen. Einigen Sie sich auf die beste Idee – das darf auch eine eigene sein – und auf einen Grund.", { keepNext: true }));
  o.push(P_("Unsere Wahl:   " + pw.ideen.map((x, i) => "☐ Idee " + L[i]).join("   ") + "   ☐ eine eigene Idee", { size: 20, keepNext: true }));
  o.push(P_("Unser Grund: weil …", { keepNext: true, after: 0 })); o.push(...lines(2));
  // 5 Plenum
  o.push(stepHead(5, "Plenum", "ganze Klasse"));
  o.push(P_("Ihre Lehrkraft sammelt die Ideen der Klasse, Sie stimmen ab. Dann wird aufgelöst, was aus den Ideen in der Fachsprache wird.", { keepNext: true }));
  o.push(P_("Das nehme ich aus dem Plenum mit (Fachbegriff und ein Satz):", { keepNext: true, after: 0 })); o.push(...lines(2));
  return o;
}

/* ---------- Ein Blatt ---------- */
function sheetDoc(id) {
  const sh = prepare(id), meta = C.blaetter[id], ro = reiheOf[id], d = DK.blatt[id] || {}, ls = DK.haupt[ro.r.id] || {};
  SH = sh; ANHANG = [];
  const nDS = ro.r.blaetter.filter(b => b !== "12.1-M14").length;
  const C_ = [];
  // Kopf
  C_.push(new Paragraph({ children: [new TextRun({ text: id + " · " + meta.titel, bold: true, font: FONT, size: 34 })], spacing: { after: 40 } }));
  C_.push(P_((ro.r.optional ? (/^Wenn Zeit bleibt/.test(ro.r.titel) ? "" : "Wenn Zeit bleibt: ") : "Reihe " + ro.r.nr + ": ") + ro.r.titel + " · " + ({ K: "Kern", V: "Vertiefung", A: "Abnahme" }[meta.art] || "") + (id === "12.1-M14" ? " · nach Bedarf, wenn Zeit bleibt" : ro.k ? " · Doppelstunde " + Math.min(ro.k, nDS) + " von " + nDS : ""), { size: 20, color: "4B5563", after: 200 }));
  // Einstieg
  C_.push(H2("Einstieg: Situation und Problem"));
  if (ls.titel) { if (ro.k === 1) C_.push(...hauptVoll(id, ro, ls)); else C_.push(...hauptKurz(id, ro, ls)); }
  if (sh.situation) { if (ro.k === 1 && ls.titel) C_.push(H3("Teil-Lernsituation der Stunde")); C_.push(...paras(sh.situation).map((p, i) => p)); }
  if (sh.bild) { const f = webpPng(sh.bild.id); if (f) C_.push(...image(f, 8, null)); }
  (d.material || []).forEach(m => C_.push(...material(m)));
  if (d.erkunden && !(d.pw && d.frage && meta.art !== "A")) { C_.push(P_("**Schauen Sie genau hin:** " + clean(pick(d.erkunden)), { keepNext: true, after: 40 })); C_.push(...lines(2)); C_.push(new Paragraph({ children: [], spacing: { after: 80 } })); }
  if (d.frage && d.pw && meta.art !== "A") {
    C_.push(box("Problem:", pick(d.frage), "FFF7D6", true));
    C_.push(...werkstatt(d.pw));
    if (d.weg) C_.push(P_("**So gehen wir heute vor:** " + clean(pick(d.weg)), { before: 160 }));
  } else if (d.frage) {
    C_.push(box("Problem:", pick(d.frage), "FFF7D6", true));
    C_.push(P_("1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln", { size: 18, italics: true, color: "4B5563", after: 60, keepNext: true }));
    C_.push(P_("Unsere Lösungsidee:", { bold: true, after: 0, keepNext: true })); C_.push(...lines(2));
    if (d.weg) C_.push(P_("**So gehen wir heute vor:** " + clean(pick(d.weg)), { before: 160 }));
  }
  if (sh.ziel) C_.push(P_("**Ziel der Stunde:** " + clean(pick(sh.ziel)), { before: d.weg ? 0 : 120 }));
  // Anknüpfen
  CUR_T = {};
  const ein = sh.einstieg || [];
  if (d.cdt || ein.length || (sh.ichkann || []).length) {
    C_.push(H2("Anknüpfen: Was wissen Sie schon?"));
    if (d.cdt) { C_.push(P_("**Code des Tages** (5 Minuten, ein früheres Thema)", { keepNext: true, after: 40 })); C_.push(...codeParas(d.cdt.code, null, true)); C_.push(P_(clean(pick(d.cdt.q)) + " Erklären Sie es Ihrer Sitznachbarin oder Ihrem Sitznachbarn in ganzen Sätzen.", { keepNext: true })); C_.push(...lines(2)); }
    if (ein.length) { C_.push(P_("**Vorwissen für heute**", { before: 120, keepNext: true, after: 40 })); ein.filter(visible).forEach(it => C_.push(...item(id, it))); }
    if ((sh.ichkann || []).length) { C_.push(P_("**Wo stehen Sie?** Kreuzen Sie an (1 = noch gar nicht, 4 = sicher). Am Ende der Stunde noch einmal.", { before: 120, keepNext: true })); C_.push(...table(["Ich kann …", "1", "2", "3", "4"], sh.ichkann.map(x => [clean(pick(x)), "☐", "☐", "☐", "☐"]), { widths: [W - 4 * 700, 700, 700, 700, 700] })); }
  }
  // Information
  if ((sh.info || []).length) {
    C_.push(H2("Information"));
    sh.info.forEach((sec, i) => { C_.push(H3((i + 1) + ". " + clean(pick(sec.title)))); C_.push(...blocks(id, sec.blocks)); });
  }
  // Aufgaben
  if ((sh.aufgaben || []).length) {
    C_.push(H2("Erarbeitung: Aufgaben"));
    C_.push(P_("Basis: Das muss jede und jeder können. · Standard: das Ziel der Stunde. · Experte: für alle, die mehr wollen. Ihre Lehrkraft sagt Ihnen, welche Aufgaben heute Pflicht sind. Arbeitsform: Partnerarbeit mit Rollen (" + rollenPaar(id) + "), Rollen nach jeder Aufgabe tauschen.", { size: 20, italics: true }));
    sh.aufgaben.forEach(t => C_.push(...task(id, t)));
  }
  // Fehler der Stunde
  if (d.fehler) {
    C_.push(H2("Fehler der Stunde")); C_.push(P_(d.fehler.x, { keepNext: true }));
    if (d.fehler.uml) C_.push(...diagImage("uml", Object.assign({ t: "uml" }, d.fehler.uml), null)); else C_.push(...codeParas(d.fehler.code, null, true));
    C_.push(P_(d.fehler.q, { keepNext: true })); C_.push(...lines(3));
  }
  // Sicherung
  C_.push(H2("Sicherung: zurück zum Problem"));
  if (d.frage) { C_.push(box("Problem:", pick(d.frage), "FFF7D6", true)); C_.push(P_("Beantworten Sie die Problemfrage jetzt in einem oder zwei Sätzen:", { keepNext: true })); C_.push(...lines(3)); }
  if (d.pw && meta.art !== "A") { C_.push(P_("**Rückblick auf Ihre Idee:** Lesen Sie Ihre Idee aus der Problem-Werkstatt (Schritt 2). Was war daran schon richtig? Was fehlte noch?", { before: 120, keepNext: true })); C_.push(...lines(2)); }
  if (d.kern) { C_.push(P_("**Kernsatz der Stunde:** Halten Sie das Wichtigste in einem Satz fest. Vergleichen Sie ihn danach mit dem Kernsatz der Klasse.", { before: 120, keepNext: true })); C_.push(...lines(2)); }
  CUR_T = {};
  const quiz = sh.quiz || [];
  if (quiz.length) { C_.push(P_("**Blitzcheck**", { before: 160, keepNext: true })); quiz.forEach((q, i) => C_.push(...item(id, Object.assign({}, q, { lbl: String(i + 1) })))); }
  // Reflexion
  C_.push(H2("Reflexion und Exit-Ticket"));
  if (sh.reflexion && sh.reflexion.q) { C_.push(P_(sh.reflexion.q, { keepNext: true })); C_.push(...lines(3, true)); }
  C_.push(P_("**Wie habe ich gearbeitet?**", { before: 120, keepNext: true, after: 60 }));
  C_.push(...table(["Aussage", "stimmt", "teils", "stimmt nicht"], [["Ich habe das Ziel der Stunde erreicht.", "☐", "☐", "☐"], ["Ich habe Hilfen genutzt, bevor ich aufgegeben habe.", "☐", "☐", "☐"], ["Wir haben die Rollen gewechselt und uns gegenseitig geholfen.", "☐", "☐", "☐"]], { widths: [W - 3 * 1100, 1100, 1100, 1100] }));
  C_.push(P_("Schauen Sie noch einmal auf „Wo stehen Sie?“: Was hat sich verändert? Was üben Sie noch?", { size: 20, italics: true }));
  if (ANHANG.length) C_.push(...ANHANG);
  return new Document({
    creator: "ByteBach", title: id + " " + meta.titel, description: "Arbeitsblatt ohne Lösungen",
    styles: { default: { document: { run: { font: FONT, size: 22 } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 32, bold: true, color: "1F2A37" }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "2B3A8F" }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true, outlineLevel: 1, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "2B3A8F", space: 2 } } } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 23, bold: true, color: "1F2A37" }, paragraph: { spacing: { before: 180, after: 60 }, keepNext: true, outlineLevel: 2 } }] },
    numbering: { config: [
      { reference: "punkte", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } } } }] },
      { reference: "zahlen", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 300 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134, header: 567, footer: 567 } } },
      headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: "Berufskolleg Bachstraße · Wirtschaftsinformatik · WG12", font: FONT, size: 18, color: "4B5563" }), new TextRun({ children: [new X.Tab(), "Name: ____________________  Datum: __________"], font: FONT, size: 18, color: "4B5563" })], tabStops: [{ type: TabStopType.RIGHT, position: W }], border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "9AA3AF", space: 2 } } })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: "ByteBach · " + id + " · wheresoft GmbH (Beispielfirma)", font: FONT, size: 16, color: "6B7280" }), new TextRun({ children: [new X.Tab(), "Seite ", PageNumber.CURRENT, " von ", PageNumber.TOTAL_PAGES], font: FONT, size: 16, color: "6B7280" })], tabStops: [{ type: TabStopType.RIGHT, position: W }] })] }) },
      children: C_ }]
  });
}

(async () => {
  const only = process.argv.slice(2);
  const todo = ids.filter(id => CONTENT[id] && (!only.length || only.indexOf(id) >= 0));
  // 1. Durchlauf: fehlende Grafiken sammeln und mit der Plattform zeichnen lassen
  MISSING = {}; todo.forEach(id => sheetDoc(id));
  const miss = Object.values(MISSING);
  if (miss.length) {
    const f = path.join(TMP, "diag-missing.json"); fs.writeFileSync(f, JSON.stringify(miss));
    console.log("Grafiken zeichnen:", miss.length);
    cp.execFileSync("python3", [path.join(__dirname, "word_diagrams.py"), f], { stdio: "inherit" });
    MISSING = {};
  }
  // 2. Durchlauf: Dokumente schreiben
  const old = fs.existsSync(path.join(OUT, "liste.json")) ? JSON.parse(fs.readFileSync(path.join(OUT, "liste.json"), "utf8")) : {};
  Object.keys(old).forEach(k => { if (ids.indexOf(k) < 0 && fs.existsSync(path.join(OUT, old[k].datei))) fs.unlinkSync(path.join(OUT, old[k].datei)); });
  const liste = {};
  for (const id of ids) {
    if (!CONTENT[id]) continue;
    const f = id + ".docx";
    if (todo.indexOf(id) >= 0) { olCount = 0; fs.writeFileSync(path.join(OUT, f), await Packer.toBuffer(sheetDoc(id))); }
    liste[id] = { datei: f, titel: C.blaetter[id].titel };
  }
  const still = Object.keys(MISSING);
  if (still.length) { console.error("FEHLENDE GRAFIKEN:", still.length, Object.values(MISSING).map(m => m.kind).join(",")); process.exitCode = 1; }
  // Ordner-Einträge aus den ZIP-Containern entfernen (Word lehnt solche Dateien beim gemeinsamen Bearbeiten in der Cloud teils ab)
  cp.execFileSync("python3", ["-c", "import sys,zipfile,os\nfor f in sys.argv[1:]:\n  z=zipfile.ZipFile(f); items=[(i,z.read(i.filename)) for i in z.infolist() if not i.filename.endswith('/')]; z.close()\n  t=f+'.tmp'\n  with zipfile.ZipFile(t,'w',zipfile.ZIP_DEFLATED) as o:\n    for i,d in items: o.writestr(i,d)\n  os.replace(t,f)"].concat(todo.map(id => path.join(OUT, id + ".docx"))));
  fs.writeFileSync(path.join(OUT, "liste.json"), JSON.stringify(liste, null, 1));
  console.log("Word-Blätter:", todo.length, "geschrieben,", Object.keys(liste).length, "in der Liste");
})();
