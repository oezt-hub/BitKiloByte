/* ByteBach – Java-Blöcke (Stufe 2, 16.12.2026)
   Farbige Blöcke im eigenen Design, auf denen echter Java-Code steht.
   Klasse, Methoden und Kontrollstrukturen sind Klammer-Blöcke (C-Form) mit { oben und } unten.
   Regeln beim Ablegen: import nur ganz oben, Methoden und Attribute nur in der Klasse,
   Anweisungen nur in Methoden, Scanner nur in main, else nur direkt hinter if.
   Lücken wie new Rechnung(⟦⟧) nehmen Werte-Blöcke auf; Ablenker (fester Wert statt Eingabe) liegen bereit.
   Der Code ist die einzige Quelle: Die Blöcke werden aus dem Code gelesen und schreiben Code zurück.
   So zeigen Blöcke und Code immer dasselbe Programm, und gespeichert wird nur der Code.

   Nutzung:
     var model = JBLK.derive(loesung, { seed: "…" })     // Bausteine aus der Musterlösung (oder null)
     var inst = JBLK.mount(el, model, { code: "…", onChange: function (code) {} })
     inst.setCode(code)   → true, wenn der Code aus den Blöcken besteht (sonst Hinweis „von Hand geändert“)
     inst.feedback()      → Hinweise: offene Lücken, Ablenker, fehlende Blöcke */
(function () {
  "use strict";
  var GAP = "\u27e6\u27e7"; // ⟦⟧
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hl(s) { return window.JLAB && window.JLAB.hl ? window.JLAB.hl(s) : esc(s); }
  // Ab 1650 px Breite vergrößert die Seite mit html { zoom }. Maus und getBoundingClientRect zählen in Bildschirm-Pixeln,
  // left/top eines festen Elements werden dagegen mit dem Zoom malgenommen – deshalb hier zurückrechnen.
  function zf() { var z = parseFloat(getComputedStyle(document.documentElement).zoom); return z > 0 && isFinite(z) ? z : 1; }
  function topInset() { var tb = document.querySelector(".topbar"); var r = tb && tb.getBoundingClientRect(); return r && r.bottom > 0 && r.bottom < window.innerHeight / 2 ? r.bottom : 0; }

  /* ---------- Zerlegen ---------- */
  // Zeichenklassen: c = Code, s = String/Zeichen, m = Kommentar
  function classes(code) {
    var out = new Array(code.length), i = 0, n = code.length;
    while (i < n) {
      var ch = code[i], nx = code[i + 1];
      if (ch === "/" && nx === "/") { while (i < n && code[i] !== "\n") out[i++] = "m"; continue; }
      if (ch === "/" && nx === "*") { var e = code.indexOf("*/", i + 2); e = e < 0 ? n : e + 2; while (i < e) out[i++] = "m"; continue; }
      if (ch === '"' || ch === "'") {
        var q = ch; out[i++] = "s";
        while (i < n && code[i] !== q && code[i] !== "\n") { if (code[i] === "\\") out[i++] = "s"; if (i < n) out[i++] = "s"; }
        if (i < n && code[i] === q) out[i++] = "s";
        continue;
      }
      out[i++] = "c";
    }
    return out;
  }
  // Leerraum außerhalb von Strings zusammenfassen
  function norm(t, cl) {
    var o = "", sp = false;
    for (var i = 0; i < t.length; i++) {
      if (cl[i] === "m") continue;
      if (cl[i] !== "s" && /\s/.test(t[i])) { sp = true; continue; }
      if (sp && o) o += " "; sp = false; o += t[i];
    }
    return o;
  }
  function normText(t) { return norm(t, classes(t)); }
  // Code in einen Baum: { t: Text, kids: [...] | null, foot: "" }
  // Version 12, Paket 4: Jeder Knoten kennt seine Zeile (ln) und die Zeile seiner schließenden Klammer (le)
  function parseTree(code) {
    var cl = classes(code), root = [], stack = [root], owners = [null], cur = "", curCl = [], par = 0, init = 0, i, line = 1, curLn = 0;
    function flush(asStmt) {
      var t = norm(cur, curCl), ln = curLn || line; cur = ""; curCl = []; curLn = 0;
      if (!t) return;
      var list = stack[stack.length - 1], prev = list[list.length - 1];
      if (/^while\s*\(.*\)\s*;$/.test(t) && prev && prev.kids && /^do$/.test(prev.t) && !prev.foot) { prev.foot = t; return; }
      if (asStmt) list.push({ t: t, kids: null, ln: ln });
      else return { t: t, ln: ln };
    }
    for (i = 0; i < code.length; i++) {
      var ch = code[i], k = cl[i];
      if (i && code[i - 1] === "\n") line++;
      if (k === "m") continue;
      if (!curLn && !/\s/.test(ch)) curLn = line;
      if (k === "c") {
        if (ch === "(") par++; else if (ch === ")") par = Math.max(0, par - 1);
        if (init) { cur += ch; curCl.push(k); if (ch === "{") init++; else if (ch === "}") init--; continue; }
        if (ch === "{" && par === 0) {
          if (/(=|\]|\breturn)\s*$/.test(cur)) { init = 1; cur += ch; curCl.push(k); continue; } // Array-Initialisierer
          var h = flush(false) || { t: "", ln: line }, node = { t: h.t, kids: [], ln: h.ln };
          stack[stack.length - 1].push(node); stack.push(node.kids); owners.push(node); continue;
        }
        if (ch === "}" && par === 0) { flush(true); if (stack.length > 1) { stack.pop(); owners.pop().le = line; } continue; }
        if (ch === ";" && par === 0) { cur += ch; curCl.push(k); flush(true); continue; }
        if (ch === ":" && par === 0 && /^\s*(case\b[\s\S]*|default\s*)$/.test(cur) && code[i + 1] !== ":") { cur += ch; curCl.push(k); flush(true); continue; }
      }
      cur += ch; curCl.push(k);
    }
    flush(true);
    return root;
  }
  var CTRL = /^(if|else|for|while|do|switch|try|catch|finally|synchronized)\b/;
  function isMethodHead(t) { return /\(/.test(t) && !CTRL.test(t) && !/=/.test(t.split("(")[0]); }
  function kindOf(node, ctx) {
    var t = node.t;
    if (ctx === "file") {
      if (/^import\s/.test(t)) return "import";
      if (node.kids && /\b(class|interface)\s+[A-Z]/.test(t)) return "class";
      return null;
    }
    if (ctx === "class") {
      if (node.kids) return isMethodHead(t) ? (/\bstatic\s+void\s+main\s*\(/.test(t) ? "main" : "method") : null;
      return "field";
    }
    if (node.kids) return /^else\b/.test(t) ? "else" : CTRL.test(t) ? "wrap" : null;
    return "stmt";
  }
  function bodyCtx(kind) { return kind === "class" ? "class" : "body"; }
  function rootCtxOf(tree) {
    if (tree.some(function (n) { return /^import\s/.test(n.t) || (n.kids && /\b(class|interface)\s+[A-Z]/.test(n.t)); })) return "file";
    if (tree.some(function (n) { return n.kids && isMethodHead(n.t); }) || tree.some(function (n) { return !n.kids && /^(private|public|protected)\s/.test(n.t); })) return "class";
    return "body";
  }
  function colorOf(k, t) {
    if (k === "stmt") {
      if (/System\.out\.|JOptionPane\.show(Message|Confirm)/.test(t)) return "out";
      if (/new\s+Scanner|\.next\w*\s*\(|showInputDialog/.test(t)) return "in";
      if (/\bnew\s+[A-Z]\w*\s*\(/.test(t)) return "obj";
      return "st";
    }
    return { "import": "imp", "class": "cls", "method": "met", "main": "main", "wrap": "ctl", "else": "ctl", "field": "fld", "val": "val" }[k] || "st";
  }

  /* ---------- Version 12, Paket 4: große Bausteine ----------
     Zusammengehörige Zeilen, die direkt untereinander stehen, werden ein Baustein:
     fld = Attribute, this = this-Zuweisungen, obj = Objekte erzeugen, out = Ausgaben.
     opts.einzeln: Arten, die einzeln bleiben (der Kern der Stunde). */
  var GRUPPEN = ["fld", "this", "obj", "out"];
  function groupKind(node, ctx) {
    if (node.kids || node.t.indexOf(GAP) >= 0) return null;
    var k = kindOf(node, ctx);
    if (k === "field") return "fld";
    if (k !== "stmt") return null;
    if (/^this\.\w+\s*=[^=]/.test(node.t)) return "this";
    var c = colorOf("stmt", node.t);
    return c === "obj" || c === "out" ? c : null;
  }
  function groupList(list, ctx, opts) {
    if (!opts || !opts.grob) return list;
    var ein = opts.einzeln || [], out = [], i = 0;
    while (i < list.length) {
      var g = groupKind(list[i], ctx), j = i + 1;
      if (g && ein.indexOf(g) < 0) while (j < list.length && groupKind(list[j], ctx) === g) j++;
      if (j - i >= 2) {
        var part = list.slice(i, j);
        out.push({ t: part.map(function (n) { return n.t; }).join("\n"), kids: null, multi: part.length, grp: g, ln: part[0].ln, lz: part[part.length - 1].ln });
      } else out.push(list[i]);
      i = j;
    }
    return out;
  }

  /* ---------- Kurzkommentar nach der öffnenden Klammer (Wunsch der Lehrkraft, 17.12.) ---------- */
  var MODS = /^(public|private|protected|static|final|abstract|synchronized)$/;
  function commentOf(b) {
    var t = String(b.t || "").split(GAP).join("x"), m;
    if (b.k === "class") { m = /\b(class|interface)\s+([A-Z]\w*)/.exec(t); return m ? (m[1] === "interface" ? "Das Interface " : "Die Klasse ") + m[2] : ""; }
    if (b.k === "main") return "Die Hauptmethode";
    if (b.k === "method") {
      var head = t.split("(")[0].trim().split(/\s+/), name = head[head.length - 1], typ = head.filter(function (w) { return !MODS.test(w); }).slice(0, -1).join(" ");
      var params = (/\(([^)]*)\)/.exec(t) || ["", ""])[1].trim();
      if (!typ) return "Der Konstruktor";
      if (/^(get|is)[A-Z]/.test(name) && !params && typ !== "void") return "Eine Getter-Methode";
      if (/^set[A-Z]/.test(name) && typ === "void") return "Eine Setter-Methode";
      return "Die Methode " + name + "()";
    }
    if (b.k === "else") return /^else\s+if\b/.test(t) ? "Sonst, wenn …" : "Sonst";
    if (b.k === "wrap") {
      if (/^if\b/.test(t)) return "Wenn …";
      if (/^for\s*\([^;]*:/.test(t)) return "Für jedes Element";
      if (/^for\b/.test(t)) return "Zählschleife";
      if (/^while\b/.test(t)) return "Solange …";
      if (/^do\b/.test(t)) return "Mindestens einmal";
      if (/^switch\b/.test(t)) return "Fallunterscheidung";
      if (/^try\b/.test(t)) return "Versuchen";
      if (/^catch\b/.test(t)) return "Fehler abfangen";
      if (/^finally\b/.test(t)) return "Zum Schluss";
    }
    return "";
  }

  /* ---------- Bausteine aus der Musterlösung ---------- */
  var FIRMEN = ['"Bäckerei Schmitz"', '"Café Morgenrot"', '"Autohaus Ruhrblick GmbH"', '"Blumenhaus Thelen"'];
  function rng(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
  function derive(code, opts) {
    opts = opts || {};
    if (!code || /⟦|___|…/.test(code)) return null;
    var tree = parseTree(code); if (!tree.length) return null;
    var rootCtx = rootCtxOf(tree), blocks = [], n = 0, bad = false, inMainAll = true, grouped = 0;
    // Wunsch der Lehrkraft (17.12.): nie zwei Klassen auf einmal aus Blöcken bauen – zu viele Teile
    if (tree.filter(function (nd) { return nd.kids && /\b(class|interface)\s+[A-Z]/.test(nd.t); }).length > 1) return null;
    function walk(list, ctx, inMain, parId) {
      groupList(list, ctx, opts).forEach(function (node, pos) {
        var k = kindOf({ t: node.t.split("\n")[0], kids: node.kids }, ctx); if (!k) { bad = true; return; }
        var b = { id: "b" + (n++), k: k, t: node.t, c: !!node.kids, foot: node.foot || "", par: parId, pos: pos };
        if (node.multi) { b.multi = node.multi; b.grp = node.grp; grouped++; }
        if (k === "stmt" && /new\s+Scanner\s*\(/.test(node.t)) { if (inMain) b.only = "main"; else inMainAll = false; }
        blocks.push(b);
        if (node.kids) walk(node.kids, bodyCtx(k), inMain || k === "main", b.id);
      });
    }
    walk(tree, rootCtx, false, "");
    if (opts.grob && !grouped) return null; // nichts zusammenzufassen: die großen Bausteine wären dieselben
    if (bad || blocks.length < 3 || blocks.length > 45) return null;
    // Lücken: Argumente in Aufrufen, die Variablen sind – bevorzugt Eingaben (Scanner, JOptionPane)
    var vars = {}, m, re = /\b(?:final\s+)?(String|int|double|boolean|char|long|float|[A-Z]\w*)\s+([a-z]\w*)\s*=\s*([^;]*);/g, flat = code.replace(/\/\/[^\n]*/g, "");
    while ((m = re.exec(flat))) vars[m[2]] = { type: m[1], input: /\.next\w*\s*\(|showInputDialog|parse\w+\s*\(/.test(m[3]) };
    var cand = [];
    blocks.forEach(function (b) {
      if (b.k !== "stmt") return;
      var cre = /(\bnew\s+[A-Z]\w*|\.\w+)\s*\(([^()]*)\)/g, cm;
      while ((cm = cre.exec(b.t))) {
        var args = cm[2].split(","), pos = cm.index + cm[0].length - 1 - cm[2].length;
        args.forEach(function (a, ai) {
          var name = a.trim(); if (!vars[name]) return;
          var off = pos + args.slice(0, ai).join(",").length + (ai ? 1 : 0) + a.indexOf(name);
          cand.push({ b: b, off: off, name: name, pr: (vars[name].input ? 4 : 0) + (/^new/.test(cm[1]) ? 2 : 0) + (/println|print|printf/.test(cm[1]) ? -3 : 0) });
        });
      }
    });
    cand.sort(function (p, q) { return q.pr - p.pr; });
    var take = [], perBlock = {};
    cand.forEach(function (c) { if (take.length >= (opts.maxGaps || 3) || c.pr < 0) return; perBlock[c.b.id] = perBlock[c.b.id] || 0; if (perBlock[c.b.id] >= 2) return; perBlock[c.b.id]++; take.push(c); });
    var vals = [], seen = {};
    // von hinten ersetzen, damit die Positionen stimmen
    take.sort(function (p, q) { return blocks.indexOf(p.b) - blocks.indexOf(q.b) || q.off - p.off; });
    take.forEach(function (c) {
      c.b.t = c.b.t.slice(0, c.off) + GAP + c.b.t.slice(c.off + c.name.length);
      c.b.ans = c.b.ans || []; c.b.ans.unshift(c.name);
      if (!seen[c.name]) { seen[c.name] = 1; vals.push({ id: "v-" + c.name, k: "val", t: c.name }); }
    });
    // Ablenker: fester Wert statt der Eingabe-Variable
    var R = rng(String(opts.seed || code.length)), lits = (flat.match(/"[^"\\\n]{3,40}"/g) || []).filter(function (s) { return !/[:?]\s*"$|Bitte|Geben|eingeben|\\n|%/.test(s); });
    take.forEach(function (c) {
      var v = vars[c.name]; if (!v.input || seen["d-" + c.name]) return; seen["d-" + c.name] = 1;
      var lit;
      if (v.type === "String") lit = lits.length ? lits[Math.floor(R() * lits.length)] : FIRMEN[Math.floor(R() * FIRMEN.length)];
      else if (/int|long/.test(v.type)) lit = String(10 + Math.floor(R() * 490));
      else if (/double|float/.test(v.type)) lit = (100 + Math.floor(R() * 900)) + ".0";
      if (!lit) return;
      vals.push({ id: "d-" + c.name, k: "val", t: lit, dis: true, fb: "Der feste Wert " + lit + " stimmt nur für einen einzigen Fall. Setzen Sie die Variable " + c.name + " ein – darin steht, was eingegeben wurde." });
    });
    return { blocks: blocks.concat(vals), rootCtx: rootCtx, seed: String(opts.seed || ""), scannerFree: !inMainAll, grob: !!opts.grob };
  }

  /* ---------- Code erzeugen und zurücklesen ---------- */
  function textOf(b, g) { var i = 0; return b.t.split(GAP).map(function (p, j) { return j ? (g && g[j - 1] ? g[j - 1] : "___") + p : p; }).join(""); }
  function gen(model, nodes) {
    var B = byId(model), lines = [];
    (function out(list, ind) {
      list.forEach(function (nd, i) {
        var b = B[nd.b], pad = new Array(ind * 4 + 1).join(" "), txt = textOf(b, nd.g.map(function (v) { return v ? B[v].t : null; }));
        var prevK = i ? B[list[i - 1].b].k : null;
        // Leerzeilen wie in BlueJ: zwischen Klassen und Methoden, nach den import-Zeilen und nach den Attributen
        if (i && (b.k === "class" || b.k === "method" || b.k === "main" || (prevK === "import" && b.k !== "import") || (prevK === "field" && b.k !== "field"))) lines.push("");
        txt.split("\n").forEach(function (l) { lines.push(pad + l); });
        if (b.c) { var cm = commentOf(b); lines.push(pad + "{" + (cm ? "   // " + cm : "")); out(nd.kids, ind + 1); lines.push(pad + "}" + (b.foot ? " " + b.foot : "")); }
      });
    })(nodes, 0);
    return lines.join("\n");
  }
  function byId(model) { var o = {}; model.blocks.forEach(function (b) { o[b.id] = b; }); return o; }
  function gapRe(b) {
    var parts = b.t.split(GAP).map(function (p) { return normText(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s*"); });
    return new RegExp("^" + parts.join("\\s*(.+?)\\s*") + "$");
  }
  // Code → Knoten; null, wenn eine Zeile zu keinem Block passt
  function fromCode(model, code) {
    if (!code || !code.trim()) return [];
    var tree = parseTree(code), used = {}, vals = {}, ok = true, uid = 0;
    model.blocks.forEach(function (b) { if (b.k === "val") vals[normText(b.t)] = b.id; });
    function match(node) {
      var t = node.t, best = null, g = [];
      model.blocks.some(function (b) {
        if (b.k === "val" || used[b.id] || b.c !== !!node.kids) return false;
        if (b.t.indexOf(GAP) < 0) { if (normText(b.t) === t && (b.foot || "") === (node.foot || "")) { best = b; return true; } return false; }
        var mm = gapRe(b).exec(t); if (!mm) return false;
        var gg = [];
        for (var j = 1; j < mm.length; j++) { var v = mm[j].trim(); if (v === "___") gg.push(null); else if (vals[normText(v)]) gg.push(vals[normText(v)]); else return false; }
        best = b; g = gg; return true;
      });
      if (!best) { ok = false; return null; }
      used[best.id] = 1;
      var nd = { u: "n" + (uid++), b: best.id, g: g, kids: [] };
      if (node.kids) nd.kids = matchList(node.kids);
      if (best.t.indexOf(GAP) >= 0 && !g.length) nd.g = best.t.split(GAP).slice(1).map(function () { return null; });
      return nd;
    }
    // große Bausteine: mehrere Zeilen hintereinander bilden einen Baustein
    function matchMulti(list, i) {
      var hit = null, g = [];
      model.blocks.some(function (b) {
        if (!b.multi || used[b.id] || i + b.multi > list.length) return false;
        var part = list.slice(i, i + b.multi); if (part.some(function (x) { return x.kids; })) return false;
        var t = part.map(function (x) { return x.t; }).join(" ");
        if (b.t.indexOf(GAP) < 0) { if (normText(b.t) === t) { hit = b; return true; } return false; }
        var mm = gapRe(b).exec(t); if (!mm) return false;
        var gg = [];
        for (var j = 1; j < mm.length; j++) { var v = mm[j].trim(); if (v === "___") gg.push(null); else if (vals[normText(v)]) gg.push(vals[normText(v)]); else return false; }
        hit = b; g = gg; return true;
      });
      if (!hit) return null;
      used[hit.id] = 1;
      var nd = { u: "n" + (uid++), b: hit.id, g: g, kids: [] };
      if (hit.t.indexOf(GAP) >= 0 && !g.length) nd.g = hit.t.split(GAP).slice(1).map(function () { return null; });
      return nd;
    }
    function matchList(list) {
      var out = [], i = 0;
      if (!model.blocks.some(function (b) { return b.multi; })) return list.map(match).filter(Boolean);
      while (i < list.length) {
        var m2 = matchMulti(list, i);
        if (m2) { out.push(m2); i += model.blocks.filter(function (b) { return b.id === m2.b; })[0].multi; continue; }
        var one = match(list[i]); if (one) out.push(one); i++;
      }
      return out;
    }
    var nodes = matchList(tree);
    return ok ? nodes : null;
  }

  /* ---------- Version 12, Paket 4: Zeilennummern, Fehler und Abweichungen ---------- */
  // Knoten der Blöcke → Zeilen im Code: { u: { a: erste Zeile, z: letzte Zeile, e: Zeile der schließenden Klammer } }
  function lineMap(model, nodes, code) {
    var B = byId(model), map = {}, tree; try { tree = parseTree(code || ""); } catch (e) { return map; }
    (function walk(list, tl) {
      var i = 0;
      list.forEach(function (nd) {
        var b = B[nd.b], n = b.multi || 1, first = tl[i], last = tl[i + n - 1]; if (!first || !last) return;
        map[nd.u] = { a: first.ln, z: last.ln, e: first.le || 0 };
        if (nd.kids && nd.kids.length && first.kids) walk(nd.kids, first.kids);
        i += n;
      });
    })(nodes, tree);
    return map;
  }
  // längste aufsteigende Teilfolge: diese Blöcke stehen in der richtigen Reihenfolge
  function lisKeep(seq) {
    var n = seq.length, len = [], prev = [], best = -1, keep = {};
    for (var i = 0; i < n; i++) { len[i] = 1; prev[i] = -1; for (var j = 0; j < i; j++) if (seq[j].pos < seq[i].pos && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; } if (best < 0 || len[i] > len[best]) best = i; }
    for (var k = best; k >= 0; k = prev[k]) keep[seq[k].u] = 1;
    return keep;
  }
  var FARBEN = {
    imp: ["import", "holt eine fertige Klasse von Java dazu, zum Beispiel den Scanner."],
    cls: ["Klasse", "der Bauplan. Alles andere steht darin."],
    fld: ["Attribut", "das merkt sich jedes Objekt dieser Klasse."],
    met: ["Methode", "das kann ein Objekt dieser Klasse."],
    main: ["main-Methode", "hier startet das Programm, wenn Sie ▶ Ausführen klicken."],
    ctl: ["Verzweigung oder Schleife", "steuert, welche Anweisungen wie oft laufen."],
    st: ["Anweisung", "rechnet, speichert oder ändert einen Wert."],
    obj: ["Objekt erzeugen", "new baut ein Objekt nach dem Bauplan einer Klasse."],
    "in": ["Eingabe", "liest, was eingetippt wird."],
    out: ["Ausgabe", "zeigt etwas im Terminal an."]
  };
  function legendRows(jb) {
    var by = {}, rows = [];
    Array.prototype.forEach.call(jb.querySelectorAll(".jb-blk"), function (b) {
      var m = /\bjb-(imp|cls|fld|met|main|ctl|st|obj|in|out)\b/.exec(b.className); if (!m) return;
      var c = b.querySelector(":scope > code, :scope > .jb-head > code"); (by[m[1]] = by[m[1]] || []).push(c ? c.textContent.trim() : "");
    });
    ["imp", "cls", "fld", "met", "main", "ctl", "st", "obj", "in", "out"].forEach(function (k) {
      var ts = by[k]; if (!ts) return;
      var name = FARBEN[k][0], text = FARBEN[k][1], all = ts.join("\n");
      // abhängig vom Programm erklärt
      if (k === "met") {
        var kon = ts.filter(function (t) { return /^(public\s+|private\s+|protected\s+)?[A-Z]\w*\s*\(/.test(t); }).length;
        if (kon === ts.length) { name = "Konstruktor"; text = "legt die Startwerte fest, wenn ein Objekt mit new erzeugt wird."; }
        else if (kon) { name = "Methode oder Konstruktor"; text = "Der Konstruktor legt die Startwerte fest, eine Methode sagt, was ein Objekt kann."; }
      }
      if (k === "ctl") {
        var arten = [];
        if (/^(if|else)\b/m.test(all)) arten.push("Verzweigung");
        if (/^(for|while|do)\b/m.test(all)) arten.push("Schleife");
        if (/^switch\b/m.test(all)) arten.push("Fallunterscheidung");
        if (/^(try|catch|finally)\b/m.test(all)) arten.push("Fehler abfangen");
        if (arten.length) name = arten.join(" und ");
        text = /^(try|catch)\b/m.test(all) && arten.length === 1 ? "versucht etwas und fängt den Fehler ab, wenn es schiefgeht." : arten.indexOf("Schleife") >= 0 && arten.length === 1 ? "wiederholt die Anweisungen darin." : arten.indexOf("Verzweigung") >= 0 && arten.length === 1 ? "führt Anweisungen nur aus, wenn die Bedingung stimmt." : text;
      }
      if (k === "st" && ts.every(function (t) { return /^this\.\w+\s*=/.test(t); })) { name = "Zuweisung"; text = "speichert einen Wert im Attribut des Objekts."; }
      if (k === "out" && /JOptionPane/.test(all)) text = /System\.out/.test(all) ? "zeigt etwas im Terminal oder in einem Fenster an." : "zeigt etwas in einem Fenster an.";
      if (k === "in" && /showInputDialog/.test(all)) text = /\.next/.test(all) ? "liest, was eingetippt wird – über die Tastatur oder in einem Fenster." : "fragt in einem Fenster nach einer Eingabe.";
      var ex = ts[0].split("\n")[0]; if (ex.length > 44) ex = ex.slice(0, 42) + " …";
      rows.push('<li><span class="jb-sw jb-' + k + '"></span><span><b>' + esc(name) + ":</b> " + esc(text) + (ex ? ' <span class="jb-lex">zum Beispiel <code>' + esc(ex) + "</code></span>" : "") + "</span></li>");
    });
    if (jb.querySelector(".jb-val")) rows.push('<li><span class="jb-sw jb-swval"></span><span><b>Wert:</b> gehört in eine Lücke ___ in einem Block.</span></li>');
    if (jb.querySelector(".jb-ln")) rows.push('<li><span class="jb-sw jb-swln">7</span><span><b>Graue Zahl:</b> die Zeile im Code. Fehlermeldungen nennen diese Zeile.</span></li>');
    rows.push('<li><span class="jb-sw jb-swerr"></span><span><b>Roter Rahmen:</b> In dieser Zeile meldet Java einen Fehler.</span></li>');
    if (jb.querySelector(".jb-pals") || jb.querySelector(".jb-dev")) rows.push('<li><span class="jb-sw jb-swdev"></span><span><b>Gestrichelter Rahmen:</b> Steht dieser Block an der richtigen Stelle? Er steht anders als in der Musterlösung.</span></li>');
    return rows.join("");
  }
  function toggleLegend(btn) {
    var jb = btn.closest(".jb"); if (!jb) return;
    var open = jb.querySelector(".jb-legend");
    closeLegends();
    if (open) return;
    var box = document.createElement("div"); box.className = "jb-legend"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Farben der Blöcke");
    box.innerHTML = '<div class="jb-lh"><b>🎨 Was die Farben bedeuten</b><button class="jb-lx" data-jb="legx" aria-label="Schließen">✕</button></div><ul>' + legendRows(jb) + "</ul>";
    var bar = jb.querySelector(".jb-bar"); jb.insertBefore(box, bar ? bar.nextSibling : jb.firstChild);
    btn.setAttribute("aria-expanded", "true");
  }
  function closeLegends() {
    Array.prototype.forEach.call(document.querySelectorAll(".jb-legend"), function (x) { x.remove(); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-jb="leg"][aria-expanded="true"]'), function (x) { x.setAttribute("aria-expanded", "false"); });
  }
  if (typeof document !== "undefined" && !window.__jbLegWired) {
    window.__jbLegWired = true;
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.closest) return;
      var leg = t.closest('[data-jb="leg"]'); if (leg) { e.preventDefault(); toggleLegend(leg); return; }
      if (t.closest('[data-jb="legx"]')) { closeLegends(); return; }
      var lv = t.closest('[data-jb="lvl"]');
      if (lv) { e.preventDefault(); if (lv.getAttribute("aria-pressed") !== "true") document.dispatchEvent(new CustomEvent("jb-level", { detail: lv.dataset.v })); return; }
      if (!t.closest(".jb-legend")) closeLegends();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.querySelector(".jb-legend")) closeLegends(); });
  }
  function levelHtml(on) {
    var lv = window.JBLK && window.JBLK.level === "grob" ? "grob" : "einzeln";
    if (!on) return "";
    return '<span class="jb-lv" role="group" aria-label="Größe der Bausteine"><span class="jb-lvl">Bausteine:</span><button data-jb="lvl" data-v="grob" aria-pressed="' + (lv === "grob") + '" title="Zusammengehörige Zeilen sind ein Baustein (zum Beispiel alle Attribute)">groß</button><button data-jb="lvl" data-v="einzeln" aria-pressed="' + (lv === "einzeln") + '" title="Jede Zeile ist ein eigener Baustein">einzeln</button></span>';
  }
  function legBtn() { return '<button class="btn small jb-legb" data-jb="leg" aria-expanded="false" title="Was bedeuten die Farben?">🎨 Farben</button>'; }
  function lnHtml(a, z) {
    if (!a) return "";
    var s = String(a); for (var i = a + 1; i <= (z || a); i++) s += "\n" + i;
    return '<span class="jb-ln" aria-hidden="true">' + s + "</span>";
  }

  /* ---------- Regeln ---------- */
  function Inst(el, model, opts) {
    this.el = el; this.m = model; this.o = opts || {}; this.B = byId(model); this.nodes = []; this.manual = false; this.uid = 0;
    this.lm = {}; this.err = null; this.dev = {};
    this.render(); this.setCode(this.o.code || "");
    this.wire();
  }
  Inst.prototype = {
    find: function (u, list, parent) {
      list = list || this.nodes;
      for (var i = 0; i < list.length; i++) {
        if (list[i].u === u) return { node: list[i], list: list, i: i, parent: parent || null };
        var r = this.find(u, list[i].kids, list[i]); if (r) return r;
      }
      return null;
    },
    pathList: function (path) { // "" = Wurzel, sonst u eines Klammer-Blocks
      if (!path) return { list: this.nodes, owner: null };
      var f = this.find(path); return f ? { list: f.node.kids, owner: f.node } : null;
    },
    ctxOf: function (owner) { return owner ? bodyCtx(this.B[owner.b].k) : this.m.rootCtx; },
    inMain: function (owner) { var u = owner && owner.u; while (u) { var f = this.find(u); if (!f) return false; if (this.B[f.node.b].k === "main") return true; u = f.parent && f.parent.u; } return false; },
    used: function () { var o = {}; (function w(l) { l.forEach(function (n) { o[n.b] = 1; w(n.kids); }); })(this.nodes); return o; },
    // darf Block b an Stelle i in path? → { ok, why }
    accepts: function (bid, path, i, movingU) {
      var b = this.B[bid], pl = this.pathList(path); if (!pl) return { ok: false };
      if (movingU && path) { var u = path; while (u) { if (u === movingU) return { ok: false, why: "Ein Block kann nicht in sich selbst liegen." }; var f = this.find(u); u = f && f.parent && f.parent.u; } }
      var ctx = this.ctxOf(pl.owner), list = pl.list.filter(function (n) { return n.u !== movingU; });
      if (movingU) { var at = pl.list.map(function (n) { return n.u; }).indexOf(movingU); if (at >= 0 && at < i) i--; }
      var K = this.B, kinds = list.map(function (n) { return K[n.b].k; }), firstNonImport = kinds.indexOf(kinds.filter(function (k) { return k !== "import"; })[0]);
      if (firstNonImport < 0) firstNonImport = list.length;
      switch (b.k) {
        case "import": if (ctx !== "file") return { ok: false, why: "import steht ganz oben in der Datei – vor der Klasse, nicht in ihr." };
          if (i > firstNonImport) return { ok: false, why: "import steht ganz oben – vor der Klasse." }; return { ok: true };
        case "class": if (ctx !== "file") return { ok: false, why: "Eine Klasse steht für sich – nicht in einer anderen Klasse oder Methode." };
          if (i < kinds.filter(function (k) { return k === "import"; }).length) return { ok: false, why: "Erst kommen die import-Zeilen, dann die Klasse." }; return { ok: true };
        case "method": case "main": if (ctx !== "class") return { ok: false, why: ctx === "file" ? "Methoden stehen in der Klasse – ziehen Sie erst die Klasse hierher." : "Methoden stehen direkt in der Klasse, nicht in einer anderen Methode." }; return { ok: true };
        case "field": if (ctx !== "class") return { ok: false, why: "Attribute stehen direkt in der Klasse, nicht in einer Methode." }; return { ok: true };
        default:
          if (ctx !== "body") return { ok: false, why: ctx === "class" ? "Anweisungen stehen in einer Methode, zum Beispiel in main." : "Anweisungen stehen in einer Methode: erst die Klasse, dann main, dann die Anweisungen." };
          if (b.only === "main" && !this.inMain(pl.owner)) return { ok: false, why: "Den Scanner legen Sie in main an – dort, wo die Eingaben gelesen werden." };
          if (b.k === "else") { var prev = list[i - 1], pt = prev && K[prev.b]; if (!pt || !/^(if|else\s+if)\b/.test(pt.t)) return { ok: false, why: "else gehört direkt hinter einen if-Block." }; }
          return { ok: true };
      }
    },
    /* ---------- Zustand ändern ---------- */
    detach: function (u) { var f = this.find(u); if (!f) return null; f.list.splice(f.i, 1); return f.node; },
    place: function (bid, u, path, i) {
      var nd = u ? this.find(u) : null, node;
      if (nd) { var pl0 = nd.list, at = nd.i; node = this.detach(u); if (pl0 === this.pathList(path).list && at < i) i--; }
      else { var b = this.B[bid]; node = { u: "n" + (++this.uid) + "x", b: bid, g: b.t.split(GAP).slice(1).map(function () { return null; }), kids: [] }; }
      var pl = this.pathList(path); pl.list.splice(Math.min(i, pl.list.length), 0, node);
      this.changed(node.u);
    },
    fill: function (u, gi, vid, fromU, fromGi) {
      if (fromU) { var f0 = this.find(fromU); if (f0) f0.node.g[fromGi] = null; }
      var f = this.find(u); if (!f) return; f.node.g[gi] = vid; this.changed(u, gi);
    },
    remove: function (u) { this.detach(u); this.changed(); },
    clearGap: function (u, gi) { var f = this.find(u); if (f) { f.node.g[gi] = null; this.changed(); } },
    changed: function (snapU, snapG) {
      this.manual = false; this.err = null; this.dev = {};
      var code = gen(this.m, this.nodes); this.code = code; this.lm = lineMap(this.m, this.nodes, code);
      this.render(snapU, snapG);
      if (this.o.onChange) this.o.onChange(code);
    },
    setCode: function (code) {
      var nodes = fromCode(this.m, code);
      this.err = null; this.dev = {};
      if (nodes === null) { this.manual = true; this.code = code; this.lm = {}; this.render(); return false; }
      this.nodes = nodes; this.manual = false; this.code = code; this.lm = lineMap(this.m, nodes, code); this.render(); return true;
    },
    reset: function () { this.nodes = []; this.changed(); if (this.o.onReset) this.o.onReset(); },
    // Fehler in Zeile line (0 = keiner): den Block dazu rot umranden
    markLine: function (line, msg) {
      if (!line) { if (this.err) { this.err = null; this.render(); } return null; }
      if (this.manual) return null;
      var self = this, leaf = null, head = null, inner = null;
      (function walk(list) {
        list.forEach(function (nd) {
          var m = self.lm[nd.u]; if (!m) return;
          if (!self.B[nd.b].c && line >= m.a && line <= m.z) leaf = nd;
          if (self.B[nd.b].c) {
            if (line === m.a || line === m.e) head = nd;
            else if (line > m.a && line < m.e) inner = nd;
          }
          walk(nd.kids);
        });
      })(this.nodes);
      var nd = leaf || head || inner; if (!nd) { if (this.err) { this.err = null; this.render(); } return null; }
      if (this.err && this.err.u === nd.u && this.err.line === line) return nd.u;
      this.err = { u: nd.u, line: line, msg: msg || "" }; this.render();
      var be = this.el.querySelector('.jb-ws .jb-blk[data-u="' + nd.u + '"]');
      if (be && be.getBoundingClientRect) { var r = be.getBoundingClientRect(); if (r.top < topInset() || r.bottom > window.innerHeight) be.scrollIntoView({ block: "center" }); }
      return nd.u;
    },
    // Blöcke, die anders stehen als in der Musterlösung (anderer Platz oder andere Reihenfolge)
    // nurOrt: nur Blöcke in einer anderen Methode oder Klasse (die Reihenfolge darf abweichen)
    deviations: function (nurOrt) {
      var self = this, B = this.B, dev = {}, same = {};
      this.m.blocks.forEach(function (b) { var k = normText(b.t); (same[k] = same[k] || []).push(b); });
      (function walk(list, parId) {
        var seq = [];
        list.forEach(function (nd) {
          var b = B[nd.b], twins = same[normText(b.t)] || [b];
          if (!twins.some(function (x) { return (x.par || "") === parId; })) dev[nd.u] = 1;
          else if (twins.length === 1 && /^(stmt|wrap|else)$/.test(b.k)) seq.push({ u: nd.u, pos: b.pos });
          walk(nd.kids, b.id);
        });
        if (!nurOrt) { var keep = lisKeep(seq); seq.forEach(function (x) { if (!keep[x.u]) dev[x.u] = 1; }); }
      })(this.nodes, "");
      return dev;
    },
    // stufe 0: keine Markierung, 1: nur anderer Ort, 2: auch andere Reihenfolge
    markDev: function (stufe) {
      if (this.manual) return 0;
      var d = stufe ? this.deviations(stufe === 1) : {}, n = Object.keys(d).length;
      if (n || Object.keys(this.dev).length) { this.dev = d; this.render(); }
      return n;
    },
    /* ---------- Anzeige ---------- */
    blockHtml: function (b, nd, inPal) {
      var self = this, col = colorOf(b.k, b.t), parts = b.t.split(GAP), body = "";
      parts.forEach(function (p, j) {
        if (j) {
          var v = nd && nd.g[j - 1], vb = v && self.B[v];
          body += '<span class="jb-gap' + (vb ? " full" : "") + (vb && vb.dis && self.marked ? " jb-badv" : "") + '" data-u="' + (nd ? nd.u : "") + '" data-gi="' + (j - 1) + '">' + (vb ? '<span class="jb-val jb-in" data-v="' + vb.id + '" data-u="' + nd.u + '" data-gi="' + (j - 1) + '" tabindex="0">' + hl(vb.t) + "</span>" : "<i>___</i>") + "</span>";
        }
        body += hl(p);
      });
      var lm = nd && this.lm[nd.u], mk = (nd && this.err && this.err.u === nd.u ? " jb-err" : "") + (nd && this.dev[nd.u] ? " jb-dev" : "") + (b.multi ? " jb-multi" : "");
      var attrs = ' data-b="' + b.id + '"' + (nd ? ' data-u="' + nd.u + '"' : "") + ' tabindex="0" role="button" aria-label="' + (b.multi ? "Baustein mit " + b.multi + " Zeilen: " : "Block: ") + esc(textOf(b)) + '"';
      if (!b.c) return '<div class="jb-blk jb-s jb-' + col + mk + (inPal ? " jb-pal" : "") + '"' + attrs + ">" + (lm ? lnHtml(lm.a, lm.z) : "") + "<code>" + body + "</code>" + (nd ? '<button class="jb-x" data-x="' + nd.u + '" title="Block zurücklegen" aria-label="Block zurücklegen">×</button>' : "") + "</div>";
      var inner = "";
      if (nd) inner = this.listHtml(nd.kids, nd.u);
      else inner = '<div class="jb-mini">…</div>';
      return '<div class="jb-blk jb-c jb-' + col + mk + (inPal ? " jb-pal" : "") + '"' + attrs + '><div class="jb-head">' + (lm ? lnHtml(lm.a) : "") + "<code>" + body + '</code> <b class="jb-br">{</b>' + (commentOf(b) ? ' <span class="jb-cm">// ' + esc(commentOf(b)) + "</span>" : "") + (nd ? '<button class="jb-x" data-x="' + nd.u + '" title="Block mit Inhalt zurücklegen" aria-label="Block zurücklegen">×</button>' : "") + '</div><div class="jb-body"' + (nd ? ' data-path="' + nd.u + '"' : "") + ">" + inner + '</div><div class="jb-foot">' + (lm && lm.e ? lnHtml(lm.e) : "") + '<b class="jb-br">}</b>' + (b.foot ? " <code>" + hl(b.foot) + "</code>" : "") + "</div></div>";
    },
    flagHtml: function (nd) {
      var h = "";
      if (this.err && this.err.u === nd.u) h += '<div class="jb-flag jb-flag-err" role="alert">⚠️ <b>Zeile ' + this.err.line + ":</b> " + esc(this.err.msg || "Hier meldet Java einen Fehler.") + "</div>";
      if (this.dev[nd.u]) h += '<div class="jb-flag jb-flag-dev">❓ Steht dieser Block an der richtigen Stelle?</div>';
      return h;
    },
    listHtml: function (list, path) {
      var self = this, h = '<button class="jb-slot" data-path="' + (path || "") + '" data-i="0" tabindex="-1" aria-label="hier einfügen"></button>';
      list.forEach(function (nd, i) { h += self.blockHtml(self.B[nd.b], nd, false) + self.flagHtml(nd) + '<button class="jb-slot" data-path="' + (path || "") + '" data-i="' + (i + 1) + '" tabindex="-1" aria-label="hier einfügen"></button>'; });
      if (!list.length) h = '<button class="jb-slot jb-empty" data-path="' + (path || "") + '" data-i="0" tabindex="-1">' + (path ? "hier Blöcke hineinziehen" : (this.m.rootCtx === "file" ? (this.m.blocks.some(function (b) { return b.k === "import"; }) ? "Ziehen Sie die Blöcke hierher – oben beginnen: import, dann die Klasse" : "Ziehen Sie die Blöcke hierher – oben beginnen: zuerst die Klasse") : "Ziehen Sie die Blöcke hierher")) + "</button>";
      return h;
    },
    render: function (snapU, snapG) {
      var self = this, used = this.used(), pal = { s: [], a: [], v: [] };
      this.m.blocks.forEach(function (b) {
        if (b.k === "val") { pal.v.push(b); return; }
        if (used[b.id]) return;
        (b.k === "import" || b.c ? pal.s : pal.a).push(b);
      });
      var R = rng(this.m.seed + "pal");
      function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
      var total = this.m.blocks.filter(function (b) { return b.k !== "val"; }).length, placed = Object.keys(used).length;
      var palH = (pal.s.length ? '<div class="jb-grp"><div class="jb-gt">Gerüst</div>' + shuf(pal.s).map(function (b) { return self.blockHtml(b, null, true); }).join("") + "</div>" : "") +
        (pal.a.length ? '<div class="jb-grp"><div class="jb-gt">Anweisungen</div>' + shuf(pal.a).map(function (b) { return self.blockHtml(b, null, true); }).join("") + "</div>" : "") +
        (pal.v.length ? '<div class="jb-grp"><div class="jb-gt">Werte für die Lücken</div><div class="jb-vals">' + shuf(pal.v).map(function (b) { return '<span class="jb-val jb-pal" data-v="' + b.id + '" tabindex="0" role="button">' + hl(b.t) + "</span>"; }).join("") + "</div></div>" : "") +
        (!pal.s.length && !pal.a.length ? '<div class="jb-done">✓ Alle Blöcke liegen im Programm.</div>' : "");
      this.el.innerHTML = '<div class="jb' + (this.manual ? " jb-man" : "") + '">' +
        '<div class="jb-bar"><span class="jb-count">' + placed + " von " + total + ' Blöcken eingesetzt</span><span class="jb-sp"></span><span class="jb-hint">Tipp: Block anklicken, dann die Stelle anklicken</span>' + levelHtml(this.o.levels) + legBtn() + '<button class="btn small" data-jb="reset" title="Alle Blöcke zurücklegen">↺ Neu beginnen</button></div>' +
        (this.o.note && !this.manual ? '<div class="jb-note">ℹ️ ' + esc(this.o.note) + "</div>" : "") +
        (this.manual ? '<div class="jb-mannote">✏️ Der Code wurde von Hand geändert und passt nicht mehr zu den Blöcken. Arbeiten Sie im Code weiter – oder beginnen Sie die Blöcke neu (Ihr Code wird dann ersetzt).</div>' : "") +
        '<div class="jb-cols"><div class="jb-pals" aria-label="Bausteine">' + palH + '</div><div class="jb-ws" aria-label="Ihr Programm"><div class="jb-wt">Ihr Programm</div><div class="jb-body jb-root" data-path="">' + (this.manual ? "" : this.listHtml(this.nodes, "")) + "</div></div></div>" +
        "</div>";
      this.el.style.setProperty("--jb-top", Math.round(topInset() / zf()) + "px"); // Bausteine kleben unter der Kopfzeile
      if (snapU) { var se = this.el.querySelector(snapG !== undefined ? '.jb-gap[data-u="' + snapU + '"][data-gi="' + snapG + '"]' : '.jb-blk[data-u="' + snapU + '"]'); if (se) { se.classList.add("jb-snap"); setTimeout(function () { se.classList.remove("jb-snap"); }, 500); } }
      if (this.pick) this.showTargets(this.pick);
    },
    /* ---------- Ziehen und Klicken ---------- */
    showTargets: function (p) {
      var self = this;
      this.el.querySelector(".jb").classList.add("jb-picking");
      if (p.v) { this.el.querySelectorAll(".jb-ws .jb-gap").forEach(function (g) { g.classList.add("jb-ok"); g.setAttribute("tabindex", "0"); }); return; }
      this.el.querySelectorAll(".jb-ws .jb-slot").forEach(function (s) {
        var a = self.accepts(p.b, s.dataset.path, +s.dataset.i, p.u);
        // Stellen direkt neben dem gezogenen Block bewirken nichts
        if (a.ok && p.u) { var f = self.find(p.u); if (f && (f.parent ? f.parent.u : "") === s.dataset.path && (+s.dataset.i === f.i || +s.dataset.i === f.i + 1)) a.ok = false; }
        s.classList.toggle("jb-ok", a.ok); s.setAttribute("tabindex", a.ok ? "0" : "-1");
      });
      var src = p.u ? this.el.querySelector('.jb-blk[data-u="' + p.u + '"]') : this.el.querySelector('.jb-pal[data-b="' + p.b + '"]');
      if (src) src.classList.add("jb-picked");
    },
    clearTargets: function () {
      var j = this.el.querySelector(".jb"); if (j) j.classList.remove("jb-picking");
      this.el.querySelectorAll(".jb-ok, .jb-hot, .jb-picked, .jb-drag").forEach(function (x) { x.classList.remove("jb-ok", "jb-hot", "jb-picked", "jb-drag"); });
      this.why(null);
    },
    // Warum passt der Block hier nicht? Steht über dem gezogenen Block (avoid) bzw. über der Stelle – nie darunter verdeckt
    why: function (txt, x, y, avoid) {
      var w = document.getElementById("jb-why");
      if (!txt) { if (w) w.hidden = true; var bar = this.el.querySelector(".jb-hint"); if (bar && bar.dataset.t) { bar.textContent = bar.dataset.t; bar.classList.remove("jb-hint-bad"); } return; }
      if (!w) { w = document.createElement("div"); w.id = "jb-why"; w.className = "jb-why"; w.setAttribute("role", "status"); document.body.appendChild(w); }
      w.textContent = "🚫 " + txt; w.hidden = false;
      // zusätzlich fest oben in der Leiste der Blöcke
      var hint = this.el.querySelector(".jb-hint"); if (hint) { if (!hint.dataset.t) hint.dataset.t = hint.textContent; hint.textContent = "🚫 " + txt; hint.classList.add("jb-hint-bad"); }
      var z = zf(), ww = w.offsetWidth * z, wh = w.offsetHeight * z, top0 = topInset() + 6, vw = window.innerWidth, vh = window.innerHeight;
      var a = avoid || { left: x - 10, right: x + 10, top: y - 10, bottom: y + 10 };
      var left = Math.max(8, Math.min(vw - ww - 8, a.left)), top = a.top - wh - 10;
      if (top < top0) top = a.bottom + 10;                                   // oben kein Platz: unter den Block
      if (top + wh > vh - 8) { top = Math.max(top0, Math.min(vh - wh - 8, y - wh / 2)); left = a.right + 12 + ww < vw ? a.right + 12 : Math.max(8, a.left - ww - 12); } // daneben
      w.style.left = (left / z) + "px"; w.style.top = (top / z) + "px";
    },
    drop: function (p, tgt) {
      if (!tgt) return;
      if (tgt.classList.contains("jb-gap")) { if (p.v) this.fill(tgt.dataset.u, +tgt.dataset.gi, p.v, p.fromU, p.fromGi); return; }
      if (tgt.classList.contains("jb-slot") && !p.v && this.accepts(p.b, tgt.dataset.path, +tgt.dataset.i, p.u).ok) this.place(p.b, p.u, tgt.dataset.path, +tgt.dataset.i);
    },
    nearest: function (x, y, p) {
      var best = null, bd = 1e9;
      if (p.v) {
        var under = document.elementFromPoint(x, y), g = under && under.closest && under.closest(".jb-gap.jb-ok"); if (g) return g;
        this.el.querySelectorAll(".jb-gap.jb-ok").forEach(function (s) { var r = s.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = s; } });
        return bd < 36 ? best : null;
      }
      var ws = this.el.querySelector(".jb-ws").getBoundingClientRect(); if (x < ws.left || x > ws.right || y < ws.top - 20 || y > ws.bottom + 20) return null;
      this.el.querySelectorAll(".jb-slot.jb-ok").forEach(function (s) {
        var r = s.getBoundingClientRect(), cy = (r.top + r.bottom) / 2, dx = x < r.left ? (r.left - x) * 1.5 : x > r.right ? (x - r.right) : 0, d = Math.abs(y - cy) + dx;
        if (d < bd) { bd = d; best = s; }
      });
      return bd < 70 ? best : null;
    },
    reasonAt: function (x, y, p) {
      if (p.v) return null;
      var under = document.elementFromPoint(x, y), body = under && under.closest && under.closest(".jb-ws .jb-body"); if (!body) return null;
      var a = this.accepts(p.b, body.dataset.path || "", 0, p.u);
      if (a.ok) { var list = (this.pathList(body.dataset.path || "") || { list: [] }).list; a = this.accepts(p.b, body.dataset.path || "", list.length, p.u); }
      return a.ok ? null : a.why;
    },
    wire: function () {
      var self = this, el = this.el, drag = null;
      function picked(t) {
        var v = t.closest(".jb-val"); if (v) return { v: v.dataset.v, fromU: v.classList.contains("jb-in") ? v.dataset.u : null, fromGi: v.classList.contains("jb-in") ? +v.dataset.gi : null, el: v };
        var b = t.closest(".jb-blk"); if (!b) return null;
        return { b: b.dataset.b, u: b.dataset.u || null, el: b };
      }
      el.addEventListener("click", function (e) {
        var t = e.target;
        if (t.closest("[data-jb=reset]")) { self.pick = null; self.reset(); return; }
        if (self.justDragged) { self.justDragged = false; return; }
        var x = t.closest(".jb-x"); if (x) { e.stopPropagation(); self.pick = null; self.remove(x.dataset.x); return; }
        if (self.manual) return;
        if (self.pick) {
          var tgt = t.closest(".jb-slot.jb-ok, .jb-gap.jb-ok");
          if (tgt) { var p = self.pick; self.pick = null; self.clearTargets(); self.drop(p, tgt); return; }
          if (t.closest(".jb-slot")) { var s = t.closest(".jb-slot"); var a = self.accepts(self.pick.b, s.dataset.path, +s.dataset.i, self.pick.u); if (!a.ok && a.why) { var r = s.getBoundingClientRect(); self.why(a.why, r.left + 20, r.top, { left: r.left + 20, right: r.left + 40, top: r.top, bottom: r.bottom }); setTimeout(function () { self.why(null); }, 2600); } return; }
        }
        var p2 = picked(t), q = self.pick;
        if (p2) {
          // derselbe Baustein noch einmal angeklickt: Auswahl aufheben (ein Wert in einer Lücke wird dabei herausgenommen)
          var same = q && (p2.u ? q.u === p2.u : p2.fromU ? q.fromU === p2.fromU && q.fromGi === p2.fromGi : p2.v ? q.v === p2.v && !q.fromU : q.b === p2.b && !q.u);
          self.pick = null; self.clearTargets();
          if (same) { if (p2.fromU) self.clearGap(p2.fromU, p2.fromGi); return; }
          delete p2.el; self.pick = p2; self.showTargets(p2); return;
        }
        self.pick = null; self.clearTargets();
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && self.pick) { self.pick = null; self.clearTargets(); return; }
        if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".jb-blk, .jb-val, .jb-slot, .jb-gap")) { e.preventDefault(); e.target.click(); }
        if ((e.key === "Delete" || e.key === "Backspace") && e.target.matches && e.target.matches(".jb-ws .jb-blk[data-u]")) { e.preventDefault(); self.remove(e.target.dataset.u); }
      });
      el.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 || self.manual || e.target.closest(".jb-x, [data-jb]")) return;
        var p = picked(e.target); if (!p) return;
        drag = { p: p, x0: e.clientX, y0: e.clientY, on: false };
      });
      document.addEventListener("pointermove", function (e) {
        if (!drag) return;
        if (!drag.on) {
          if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
          drag.on = true; self.pick = null; self.clearTargets();
          var src = drag.p.el, r = src.getBoundingClientRect();
          drag.ox = e.clientX - r.left; drag.oy = e.clientY - r.top;
          var g = src.cloneNode(true); g.classList.add("jb-ghost"); g.style.width = (Math.min(r.width, 520) / zf()) + "px"; document.body.appendChild(g); drag.g = g;
          drag.ox = Math.min(drag.ox, 40); drag.oy = Math.min(drag.oy, 16); // Geist hängt dicht an der Maus, auch bei großen Klammer-Blöcken
          var dp = { b: drag.p.b, u: drag.p.u, v: drag.p.v, fromU: drag.p.fromU, fromGi: drag.p.fromGi }; drag.dp = dp;
          self.showTargets(dp); src.classList.add("jb-drag");
        }
        e.preventDefault();
        drag.x = e.clientX; drag.y = e.clientY;
        track();
        // Mitscrollen: Maus nahe am oberen oder unteren Rand → die Seite (bzw. der Bausteine-Kasten) rollt von selbst
        if (!drag.raf) drag.raf = requestAnimationFrame(autoScroll);
      }, { passive: false });
      function track() {
        if (!drag || !drag.on) return;
        var z = zf();
        drag.g.style.left = ((drag.x - drag.ox) / z) + "px"; drag.g.style.top = ((drag.y - drag.oy) / z) + "px";
        var hot = self.nearest(drag.x, drag.y, drag.dp);
        if (hot !== drag.hot) { if (drag.hot) drag.hot.classList.remove("jb-hot"); if (hot) hot.classList.add("jb-hot"); drag.hot = hot; }
        self.why(hot ? null : self.reasonAt(drag.x, drag.y, drag.dp), drag.x, drag.y, drag.g.getBoundingClientRect());
      }
      function speed(d, zone) { return d >= zone ? 0 : Math.ceil(4 + 22 * (1 - Math.max(d, 0) / zone)); }
      function autoScroll() {
        if (!drag || !drag.on) { if (drag) drag.raf = 0; return; }
        drag.raf = 0;
        var y = drag.y, x = drag.x, moved = false, zone = 70, top = topInset();
        // erst der Bausteine-Kasten, wenn die Maus darin am Rand ist
        var pal = self.el.querySelector(".jb-pals"), pr = pal && pal.getBoundingClientRect();
        if (pr && x >= pr.left && x <= pr.right && y >= pr.top && y <= pr.bottom && pal.scrollHeight > pal.clientHeight + 2) {
          var up = speed(y - pr.top, 40), dn = speed(pr.bottom - y, 40);
          if (up && pal.scrollTop > 0) { pal.scrollTop -= up; moved = true; } else if (dn && pal.scrollTop + pal.clientHeight < pal.scrollHeight) { pal.scrollTop += dn; moved = true; }
        }
        if (!moved) {
          var su = speed(y - top, zone), sd = speed(window.innerHeight - y, zone), se = document.scrollingElement || document.documentElement;
          if (su && se.scrollTop > 0) { window.scrollBy(0, -su); moved = true; }
          else if (sd && se.scrollTop + window.innerHeight < se.scrollHeight - 1) { window.scrollBy(0, sd); moved = true; }
        }
        if (moved) track();
        drag.raf = requestAnimationFrame(autoScroll);
      }
      document.addEventListener("pointerup", function (e) {
        if (!drag) return;
        var d = drag; drag = null;
        if (d.raf) cancelAnimationFrame(d.raf);
        if (!d.on) return;
        self.justDragged = true; setTimeout(function () { self.justDragged = false; }, 0);
        if (d.g) d.g.remove();
        var hot = d.hot, dp = d.dp; self.clearTargets();
        if (hot) { self.drop(dp, hot); return; }
        // auf die Bausteine zurückgezogen: herausnehmen
        var pal = self.el.querySelector(".jb-pals").getBoundingClientRect();
        if (e.clientX >= pal.left && e.clientX <= pal.right && e.clientY >= pal.top && e.clientY <= pal.bottom) { if (dp.u) self.remove(dp.u); else if (dp.fromU) self.clearGap(dp.fromU, dp.fromGi); }
        else if (dp.fromU) self.clearGap(dp.fromU, dp.fromGi);
      });
    },
    /* ---------- Rückmeldung ---------- */
    feedback: function () {
      if (this.manual) return [];
      var self = this, out = [], used = this.used(), open = 0, dis = [];
      (function w(l) { l.forEach(function (n) { n.g.forEach(function (v) { if (!v) open++; else if (self.B[v].dis) dis.push(self.B[v]); }); w(n.kids); }); })(this.nodes);
      var missing = this.m.blocks.filter(function (b) { return b.k !== "val" && !used[b.id]; }).length;
      if (missing) out.push(missing > 1 ? "Es liegen noch " + missing + " Blöcke bei den Bausteinen – alle gehören ins Programm." : "Ein Block liegt noch bei den Bausteinen – er gehört ins Programm.");
      if (open) out.push(open === 1 ? "Eine Lücke ist noch leer." : open + " Lücken sind noch leer.");
      dis.forEach(function (b) { out.push(b.fb); });
      this.marked = true; this.render(); this.marked = false;
      return out;
    }
  };

  /* ---------- Version 12: vorgegebene Klassen als Blöcke nur zum Lesen ---------- */
  function viewHtml(code, opts) {
    opts = opts || {};
    if (!code || !code.trim() || /⟦|___/.test(code)) return null;
    var tree; try { tree = parseTree(code); } catch (e) { return null; }
    if (!tree.length) return null;
    var grob = opts.grob !== undefined ? opts.grob : (window.JBLK && window.JBLK.level === "grob"), canGroup = false;
    function one(node, ctx) {
      var k = kindOf({ t: node.t.split("\n")[0], kids: node.kids }, ctx); if (!k) k = node.kids ? "wrap" : "stmt";
      var col = colorOf(k, node.t.split("\n")[0]), b = { k: k, t: node.t };
      if (!node.kids) return '<div class="jb-blk jb-s jb-ro jb-' + col + (node.multi ? " jb-multi" : "") + '">' + lnHtml(node.ln, node.lz) + "<code>" + hl(node.t) + "</code></div>";
      var cm = commentOf(b);
      if (groupList(node.kids, bodyCtx(k), { grob: true }).length < node.kids.length) canGroup = true;
      var kids = grob ? groupList(node.kids, bodyCtx(k), { grob: true }) : node.kids;
      return '<div class="jb-blk jb-c jb-ro jb-' + col + '"><div class="jb-head">' + lnHtml(node.ln) + "<code>" + hl(node.t) + '</code> <b class="jb-br">{</b>' + (cm ? ' <span class="jb-cm">// ' + esc(cm) + "</span>" : "") +
        '</div><div class="jb-body">' + kids.map(function (x) { return one(x, bodyCtx(k)); }).join("") + '</div><div class="jb-foot">' + lnHtml(node.le) + '<b class="jb-br">}</b>' + (node.foot ? " <code>" + hl(node.foot) + "</code>" : "") + "</div></div>";
    }
    var ctx = rootCtxOf(tree), top = grob ? groupList(tree, ctx, { grob: true }) : tree;
    if (groupList(tree, ctx, { grob: true }).length < tree.length) canGroup = true;
    var h = top.map(function (n) { return one(n, ctx); }).join("");
    return '<div class="jb jb-view"><div class="jb-bar"><span class="jb-count">Vorgegeben – nur zum Lesen</span><span class="jb-sp"></span>' + levelHtml(canGroup && window.JBLK && window.JBLK.levelUi) + legBtn() + '</div><div class="jb-ws"><div class="jb-body jb-root">' + h + "</div></div></div>";
  }

  window.JBLK = {
    level: "einzeln", levelUi: false, GRUPPEN: GRUPPEN,
    viewHtml: viewHtml, viewable: function (code) { return !!viewHtml(code); },
    derive: derive, parseTree: parseTree, gen: gen, fromCode: fromCode, lineMap: lineMap,
    mount: function (el, model, opts) { var i = new Inst(el, model, opts); el.__jblk = i; return i; }
  };
})();
