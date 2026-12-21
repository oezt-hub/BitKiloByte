/* ByteBach – Java-Labor (Stufe 2, 16.12.2026)
   Oberfläche zum Übersetzen und Ausführen von Java im Browser:
   Editor mit Zeilennummern und Haltepunkten, Terminal mit Tastatureingabe, Dialogfenster (JOptionPane),
   Schritt für Schritt mit Variablen und Objekten, Objekt-Werkbank und Direkteingabe wie in BlueJ.
   Nutzung: JLAB.mount(element, { files, active, onChange, bench, main, title }) */
(function () {
  "use strict";
  var J = window.JAVA;
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var LH = 20, PAD = 8;
  var KW = /\b(public|private|protected|static|final|abstract|class|interface|extends|implements|new|return|if|else|while|do|for|switch|case|default|break|continue|try|catch|finally|throw|throws|import|void|this|super|null|true|false|instanceof)\b/g;
  var TY = /\b(int|double|boolean|char|long|float|short|byte|String)\b/g;
  function hl(line) {
    var out = "", re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\/.*$|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[\s\S])/g, m;
    while ((m = re.exec(line))) {
      var t = m[0];
      if (/^"|^'/.test(t)) out += '<span class="jl-s">' + esc(t) + "</span>";
      else if (/^\/\//.test(t)) out += '<span class="jl-c">' + esc(t) + "</span>";
      else if (/^\d/.test(t)) out += '<span class="jl-n">' + esc(t) + "</span>";
      else if (KW.test(t)) { KW.lastIndex = 0; out += '<span class="jl-k">' + t + "</span>"; }
      else if (TY.test(t)) { TY.lastIndex = 0; out += '<span class="jl-t">' + t + "</span>"; }
      else out += esc(t);
      KW.lastIndex = 0; TY.lastIndex = 0;
    }
    return out;
  }
  var NIL = function () { };

  function Lab(root, opts) {
    this.root = root; this.o = opts || {};
    this.files = (opts.files || []).map(function (f) { return { name: f.name, code: f.code || "", ro: !!f.ro, hidden: !!f.hidden, note: f.note || "", wrap: f.wrap || null }; });
    this.cur = Math.max(0, Math.min(opts.active || 0, this.files.length - 1));
    while (this.files[this.cur] && this.files[this.cur].hidden && this.cur < this.files.length - 1) this.cur++;
    this.bp = {}; this.bench = []; this.benchM = null; this.benchKey = null; this.run = null; this.dbg = false; this.inspect = null;
    this.views = this.o.views || {};
    this.render();
  }
  Lab.prototype = {
    vis: function () { return this.files.filter(function (f) { return !f.hidden; }); },
    render: function () {
      var self = this, f = this.files[this.cur] || { code: "" };
      var tabs = this.files.map(function (x, i) {
        if (x.hidden) return "";
        return '<button class="jl-tab' + (i === self.cur ? " on" : "") + '" data-jl="tab" data-i="' + i + '">' + esc(x.name) + (x.ro ? ' <small>vorgegeben</small>' : "") + "</button>";
      }).join("");
      var hidden = this.files.filter(function (x) { return x.hidden; }).map(function (x) { return x.name.replace(/\.java$/, ""); });
      var tabsHtml = tabs + (hidden.length ? '<span class="jl-hid" title="Diese Klassen gehören zum Projekt, werden hier aber nicht angezeigt.">+ ' + esc(hidden.join(", ")) + "</span>" : "");
      if (this.built) {
        // nur Reiter und Editor tauschen – Terminal, Debugger und Werkbank bleiben erhalten
        this.root.querySelector(".jl-tabs").innerHTML = tabsHtml;
        var same = this._shown === f, foc = document.activeElement === this.ta, ss = this.ta.selectionStart, se = this.ta.selectionEnd, stp = this.ta.scrollTop;
        if (this.ta.value !== f.code) this.ta.value = f.code;
        this.ta.readOnly = !!f.ro || !!(this.run && this.dbg);
        if (same) { this.ta.scrollTop = stp; if (foc) { this.ta.selectionStart = ss; this.ta.selectionEnd = se; } } else { this.ta.scrollTop = 0; this.ta.scrollLeft = 0; }
        this._shown = f;
        this.paint(); this.applyView(); return;
      }
      var h = '<div class="jl-bar">' +
        '<button class="btn small primary" data-jl="run" title="Übersetzen und main ausführen (Strg + Enter)">▶ Ausführen</button>' +
        (this.o.debug !== false ? '<button class="btn small" data-jl="debug" title="Das Programm Zeile für Zeile ausführen und dabei Variablen beobachten">' + esc(this.o.debugLabel || "👣 Schritt für Schritt") + "</button>" : "") +
        '<span class="jl-dbgbtns" hidden><button class="btn small" data-jl="over" title="Nächste Zeile (Methoden werden ganz ausgeführt)">⤵ Nächste Zeile</button><button class="btn small" data-jl="into" title="In die aufgerufene Methode hineingehen">↘ Hinein</button><button class="btn small" data-jl="out" title="Bis zum Ende der aktuellen Methode">↗ Heraus</button><button class="btn small" data-jl="cont" title="Weiter bis zum nächsten Haltepunkt">⏭ Weiter</button><button class="btn small" data-jl="auto" title="Schritt für Schritt automatisch ablaufen lassen">⏵ Abspielen</button></span>' +
        '<button class="btn small" data-jl="stop" hidden>⏹ Stopp</button>' +
        (this.o.bench !== false ? '<button class="btn small" data-jl="bench" title="Objekte erzeugen und Methoden aufrufen wie in BlueJ">🧪 Objekt-Werkbank</button>' : "") +
        '<span class="jl-sp"></span><span class="jl-status" aria-live="polite"></span></div>';
      h += '<div class="jl-tabrow"><span class="jl-vw" role="group" aria-label="Ansicht" hidden><button data-jl="vw" data-v="b" title="Das Programm als Blöcke">🧩 Blöcke</button><button data-jl="vw" data-v="c" title="Das Programm als Java-Code">⌨️ Code</button></span><div class="jl-tabs">' + tabsHtml + '</div></div>';
      h += '<div class="jl-main"><div class="jl-left"><div class="jl-ed"><div class="jl-gut"><div class="jl-gin"></div></div><div class="jl-area"><div class="jl-hlw"><pre class="jl-hl"></pre></div><div class="jl-marks"></div><textarea class="jl-ta" aria-label="Java-Code" spellcheck="false" wrap="off" autocomplete="off" autocapitalize="off"' + (f.ro ? " readonly" : "") + "></textarea></div></div>" +
        '<div class="jl-bks" style="display:none"></div><div class="jl-msg" hidden></div></div><div class="jl-side" hidden></div></div>' +
        '<div class="jl-term"' + (this.o.termLazy ? " hidden" : "") + '><div class="jl-th"><b>Terminal</b><span class="jl-sp"></span><button class="jl-clr" data-jl="clear" title="Terminal leeren">leeren</button></div><pre class="jl-out"></pre>' +
        '<div class="jl-inrow" hidden><span>⌨️ Eingabe:</span><input class="jl-in" autocomplete="off" spellcheck="false" placeholder="tippen und Enter drücken"><button class="btn small" data-jl="send">⏎</button></div></div>' +
        '<div class="jl-winw" hidden></div><div class="jl-objv" hidden></div><div class="jl-benchw" hidden></div><div class="jl-dlgw" hidden></div>';
      this.root.classList.add("jl"); this.root.innerHTML = h;
      /* Version 14: Knopfleiste direkt unter dem Code, darunter gleich das Terminal mit der Ausgabe */
      var jb = this.root.querySelector(".jl-bar"), jt = this.root.querySelector(".jl-term");
      if (jb && jt) { jt.parentNode.insertBefore(jb, jt); jb.classList.add("jl-bar-unten"); }
      this.ta = this.root.querySelector(".jl-ta"); this.ta.value = f.code; this._shown = f;
      this.built = true; this.wire(); this.paint(); this.renderBench(); this.applyView();
    },
    // ---- Version 12: Ansicht je Reiter (Blöcke oder Code) ----
    viewOf: function (i) {
      var f = this.files[i]; if (!f || !this.o.canBlocks || !this.o.canBlocks(i, f)) return "c";
      return this.views[i] || (i ? this.views[0] : null) || this.o.defaultView || "c";
    },
    applyView: function () {
      var vw = this.root.querySelector(".jl-vw"), ed = this.root.querySelector(".jl-ed"), bks = this.root.querySelector(".jl-bks");
      if (!vw || !ed || !bks) return;
      var f = this.files[this.cur], can = !!(f && this.o.canBlocks && this.o.canBlocks(this.cur, f));
      var v = this.viewOf(this.cur); if (this.run && this.dbg) v = "c";
      vw.hidden = !can;
      vw.querySelectorAll("[data-v]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); });
      this.root.classList.toggle("jl-isblk", v === "b");
      if (v !== "b") { ed.style.display = ""; bks.style.display = "none"; return; }
      ed.style.display = "none"; bks.style.display = "";
      var el = bks.querySelector('[data-bk="' + this.cur + '"]');
      if (!el) { el = document.createElement("div"); el.setAttribute("data-bk", this.cur); bks.appendChild(el); }
      Array.prototype.forEach.call(bks.children, function (c) { c.hidden = c !== el; });
      if (this.o.blocks) this.o.blocks(this.cur, el, f.code, f);
    },
    a_vw: function (b) {
      this.sync();
      var v = b.dataset.v; this.views[this.cur] = v;
      if (this.o.onView) this.o.onView(this.cur, v);
      if (v === "c") { this.ta.value = this.files[this.cur].code; this.paint(); }
      this.applyView();
    },
    // Code eines Reiters von außen setzen (Blöcke, Antwortfeld); silent: kein onChange
    setCode: function (i, code, silent) {
      var f = this.files[i]; if (!f) return;
      if (f.code === code) return;
      f.code = code; this.cKey = null;
      if (i === this.cur && this.ta) { this.ta.value = code; this.paint(); }
      this.dirty();
      if (silent) { if (i === this.cur && this.viewOf(i) === "b") this.applyView(); }
      else if (this.o.onChange) this.o.onChange(f.name, code, f);
    },
    // vorgegebene Klassen neu laden (z. B. nach Änderungen in früheren Aufgaben)
    refreshFiles: function () {
      if (!this.o.refresh) return;
      var nf = this.o.refresh(this), self = this, changed = false; if (!nf) return;
      // eigene Datei: Name und Einpacken können sich ändern (z. B. erst leer, dann eine ganze Klasse)
      var f0 = nf[0], o0 = this.files[0];
      if (f0 && o0 && !f0.ro && (o0.name !== f0.name || JSON.stringify(o0.wrap || null) !== JSON.stringify(f0.wrap || null))) { o0.name = f0.name; o0.wrap = f0.wrap || null; changed = true; }
      var keep = {}; nf.forEach(function (x) { if (x.ro) keep[x.name] = 1; });
      var before = this.files.length;
      this.files = this.files.filter(function (f, i) { return i === 0 || !f.ro || keep[f.name]; });
      if (this.files.length !== before) { changed = true; if (this.cur >= this.files.length) this.cur = 0; }
      nf.forEach(function (x) {
        if (!x.ro) return;
        var f = self.files.filter(function (y) { return y.name === x.name; })[0];
        if (f) { if (f.ro && f.code !== x.code) { f.code = x.code; f.hidden = !!x.hidden; changed = true; } }
        else { self.files.push({ name: x.name, code: x.code, ro: true, hidden: !!x.hidden, note: x.note || "", wrap: null }); changed = true; }
      });
      if (changed) { this.cKey = null; this.render(); }
    },
    // ---- Version 12: Objektansicht nach dem Programmende (UML-Objektdiagramm) ----
    objView: function () {
      var w = this.root.querySelector(".jl-objv"); if (!w) return;
      var m = this.runM, kept = m && m.kept; w.hidden = true; w.innerHTML = "";
      if (!this.o.objView || !kept) return;
      var objs = [], names = [], self = this;
      function user(v) { return v && typeof v === "object" && !J.isS(v) && !v.arr && v.cls && m.cl[v.cls] && !m.cl[v.cls].pad; }
      function add(v, name) {
        if (!v || typeof v !== "object" || J.isS(v) || objs.length >= 16) return;
        if (v.arr) { v.a.forEach(function (x, i) { add(x, name + "[" + i + "]"); }); return; }
        if (v.cls === "ArrayList") { v.list.forEach(function (x, i) { add(x, name + ".get(" + i + ")"); }); return; }
        if (!user(v) || objs.indexOf(v) >= 0) return;
        objs.push(v); names.push(name);
      }
      Object.keys(kept.v).forEach(function (k) { add(kept.v[k], k); });
      for (var i = 0; i < objs.length && i < 16; i++) J.fieldsOf(m, objs[i]).forEach(function (f) { add(f.v, names[i] + "." + f.name); });
      if (!objs.length) return;
      function val(v, t) {
        if (v && typeof v === "object" && !J.isS(v)) {
          var k = objs.indexOf(v); if (k >= 0) return '<span class="jl-oref">→ ' + esc(names[k]) + "</span>";
          if (v.arr && v.a.length <= 12 && v.a.every(function (x) { return x === null || typeof x !== "object" || J.isS(x); })) return esc("{" + v.a.map(function (x) { return J.show(m, x, v.t.slice(0, -2)); }).join(", ") + "}");
          return esc(J.show(m, v, t));
        }
        return esc(J.show(m, v, t));
      }
      var cards = objs.map(function (o, i) {
        var fs = J.fieldsOf(m, o);
        return '<div class="jl-ob"><div class="jl-obh"><u>' + esc(names[i]) + " : " + esc(o.cls) + "</u></div><div class=\"jl-obf\">" +
          (fs.length ? fs.map(function (f) { return "<div>" + esc(f.name) + " = " + val(f.v, f.t) + "</div>"; }).join("") : '<div class="jl-dim">keine Attribute</div>') + "</div></div>";
      });
      var lists = Object.keys(kept.v).filter(function (k) { var v = kept.v[k]; return v && (v.cls === "ArrayList" || v.arr) && (v.list || v.a || []).some(user); });
      w.innerHTML = '<div class="jl-obt"><b>Objekte nach dem Programmende</b><span class="jl-dim">So sieht jedes Objekt aus, das Ihr Programm erzeugt hat: oben Name : Klasse, darunter die Attribute mit ihren Werten.' +
        (lists.length ? " Objekte aus Listen heißen nach ihrem Platz, z. B. " + esc(lists[0]) + ".get(0)." : "") + "</span></div>" +
        (objs.length > 6 ? '<details class="jl-obmore" open><summary>' + objs.length + " Objekte</summary>" : "") + '<div class="jl-obs">' + cards.join("") + "</div>" + (objs.length > 6 ? "</details>" : "");
      w.hidden = false;
    },
    wire: function () {
      var self = this, ta = this.ta;
      this.root.addEventListener("click", function (e) {
        var b = e.target.closest("[data-jl]"); if (!b || !self.root.contains(b)) return;
        var a = b.dataset.jl; e.preventDefault();
        if (a === "tab") { self.sync(); self.cur = +b.dataset.i; self.render(); if (self.run && self.dbg) self.showDebug(); return; }
        if (self["a_" + a]) self["a_" + a](b, e);
      });
      ta.addEventListener("input", function () { self.sync(); self.paint(); self.dirty(); });
      ta.addEventListener("scroll", function () { self.scrollSync(); });
      ta.addEventListener("keydown", function (e) { self.key(e); });
      this.root.querySelector(".jl-gut").addEventListener("click", function (e) {
        var r = e.target.closest("[data-ln]"); if (!r) return;
        var k = self.files[self.cur].name + ":" + r.dataset.ln; if (self.bp[k]) delete self.bp[k]; else self.bp[k] = 1; self.paint();
      });
      var inp = this.root.querySelector(".jl-in");
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); self.a_send(); } });
    },
    sync: function () { var f = this.files[this.cur]; if (f && !f.ro && this.ta) { if (f.code !== this.ta.value) { f.code = this.ta.value; if (this.o.onChange) this.o.onChange(f.name, f.code, f); } } },
    dirty: function () { if (this.benchM) { this.benchM = null; if (this.bench.length) { this.bench = []; this.renderBench(); this.status("Code geändert – die Objekte der Werkbank wurden entfernt (wie in BlueJ nach dem Übersetzen)."); } } this.clearMarks(); },
    key: function (e) {
      var ta = this.ta;
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.a_run(); return; }
      if (ta.readOnly) return;
      var s = ta.selectionStart, en = ta.selectionEnd, v = ta.value;
      if (e.key === "Tab") {
        e.preventDefault();
        if (e.shiftKey) { var ls = v.lastIndexOf("\n", s - 1) + 1; var m = /^ {1,4}/.exec(v.slice(ls)); if (m) { ta.value = v.slice(0, ls) + v.slice(ls + m[0].length); ta.selectionStart = ta.selectionEnd = Math.max(ls, s - m[0].length); } }
        else { ta.value = v.slice(0, s) + "    " + v.slice(en); ta.selectionStart = ta.selectionEnd = s + 4; }
        ta.dispatchEvent(new Event("input")); return;
      }
      if (e.key === "Enter") {
        var ls2 = v.lastIndexOf("\n", s - 1) + 1, line = v.slice(ls2, s), ind = (/^\s*/.exec(line) || [""])[0];
        if (/\{\s*$/.test(line)) ind += "    ";
        e.preventDefault(); ta.value = v.slice(0, s) + "\n" + ind + v.slice(en); ta.selectionStart = ta.selectionEnd = s + 1 + ind.length;
        ta.dispatchEvent(new Event("input")); return;
      }
      if (e.key === "}") {
        var ls3 = v.lastIndexOf("\n", s - 1) + 1, before = v.slice(ls3, s);
        if (/^\s{4,}$/.test(before)) { e.preventDefault(); ta.value = v.slice(0, s - 4) + "}" + v.slice(en); ta.selectionStart = ta.selectionEnd = s - 3; ta.dispatchEvent(new Event("input")); }
      }
    },
    paint: function () {
      var f = this.files[this.cur]; if (!f) return;
      var lines = this.ta.value.split("\n"), self = this, g = "";
      for (var i = 1; i <= lines.length; i++) g += '<div data-ln="' + i + '"' + (this.bp[f.name + ":" + i] ? ' class="bp"' : "") + ">" + i + "</div>";
      this.root.querySelector(".jl-gin").innerHTML = g;
      this.root.querySelector(".jl-hl").innerHTML = lines.map(hl).join("\n") + "\n";
      this.ta.style.height = Math.min(Math.max(9, lines.length + 1), 24) * LH + 2 * PAD + "px";
      this.scrollSync(); this.drawMarks();
    },
    scrollSync: function () {
      var st = this.ta.scrollTop, sl = this.ta.scrollLeft;
      this.root.querySelector(".jl-gin").style.transform = "translateY(" + (-st) + "px)";
      this.root.querySelector(".jl-hl").style.transform = "translate(" + (-sl) + "px," + (-st) + "px)";
      this.root.querySelector(".jl-marks").style.transform = "translateY(" + (-st) + "px)";
    },
    marks: null,
    setMark: function (file, line, kind, info) { this.marks = this.marks || {}; this.marks[kind] = { file: file, line: line, info: info || "" }; this.drawMarks(); },
    clearMarks: function (kind) { if (!this.marks) return; if (kind) delete this.marks[kind]; else this.marks = {}; this.drawMarks(); },
    drawMarks: function () {
      var el = this.root.querySelector(".jl-marks"), f = this.files[this.cur], h = "";
      if (!el || !f) return;
      var mk = this.marks || {};
      // 21.12.: Die Markierung der aktuellen Zeile bleibt dasselbe Element und gleitet zur nächsten Zeile
      var cur = el.querySelector(".jl-mk.cur"), c = mk.cur && mk.cur.file === f.name && mk.cur.line > 0 ? mk.cur : null;
      Object.keys(mk).forEach(function (k) { var m = mk[k]; if (k !== "cur" && m.file === f.name && m.line > 0) h += '<div class="jl-mk ' + k + '" style="top:' + (PAD + (m.line - 1) * LH) + 'px"></div>'; });
      el.innerHTML = h;
      if (c) { if (!cur) { cur = document.createElement("div"); cur.className = "jl-mk cur"; } cur.style.top = (PAD + (c.line - 1) * LH) + "px"; el.appendChild(cur); }
      if (this.o.onMarks) this.o.onMarks(mk); // Version 12, Paket 4: auch die Blöcke markieren
    },
    showFile: function (name) {
      for (var i = 0; i < this.files.length; i++) if (this.files[i].name === name) {
        if (this.files[i].hidden) return false;
        if (i !== this.cur) { this.sync(); this.cur = i; var keep = this.marks; this.render(); this.marks = keep; this.drawMarks(); }
        return true;
      }
      return false;
    },
    scrollTo: function (line) {
      var ta = this.ta, top = PAD + (line - 1) * LH;
      var host = this.root.querySelector(".jl-ed");
      if (top < ta.scrollTop || top > ta.scrollTop + host.clientHeight - 40) ta.scrollTop = Math.max(0, top - 60);
      this.scrollSync();
    },
    status: function (t) { var s = this.root.querySelector(".jl-status"); if (s) s.textContent = t || ""; },
    msg: function (html, kind) { var m = this.root.querySelector(".jl-msg"); if (!html) { m.hidden = true; m.innerHTML = ""; return; } m.hidden = false; m.className = "jl-msg " + (kind || ""); m.innerHTML = html; },
    // ---- Terminal ----
    out: function (s, kind) {
      // während eines Rechenschritts sammeln, danach in einem Rutsch anzeigen (schnell auch bei vielen Ausgaben)
      this.outRun = (this.outRun || 0) + s.length;
      var ob = this.ob || (this.ob = []), k = kind || "out";
      if (ob.length && ob[ob.length - 1][1] === k) ob[ob.length - 1][0] += s; else ob.push([s, k]);
      if (!this.inPump) this.flush();
    },
    flush: function () {
      var ob = this.ob; if (!ob || !ob.length) return; this.ob = [];
      var o = this.root.querySelector(".jl-out");
      ob.forEach(function (x) {
        var last = o.lastChild;
        if (last && last.nodeType === 1 && last.dataset.k === x[1]) last.textContent += x[0];
        else { var sp = document.createElement("span"); sp.dataset.k = x[1]; sp.className = "jl-o-" + x[1]; sp.textContent = x[0]; o.appendChild(sp); }
      });
      this.outLen = (this.outLen || 0) + ob.reduce(function (a, x) { return a + x[0].length; }, 0);
      if (this.outLen > 200000) { o.textContent = "… (ältere Ausgaben gekürzt)\n" + o.textContent.slice(-100000); this.outLen = o.textContent.length; }
      o.scrollTop = o.scrollHeight;
    },
    a_clear: function () { this.root.querySelector(".jl-out").innerHTML = ""; this.outLen = 0; },
    // ---- Übersetzen ----
    wrapFiles: function () {
      // Dateien mit wrap (nur main-Rumpf bzw. nur Methoden) werden für den Übersetzer eingepackt
      var self = this, out = [], offs = {};
      this.files.forEach(function (f) {
        if (f.wrap && f.wrap.kind === "main") {
          var pre = "import java.util.*;\nimport javax.swing.*;\npublic class " + f.wrap.cls + "\n{\n    public static void main(String[] args)\n    {\n";
          offs[f.name] = { file: f.name, off: 6 };
          out.push({ name: f.name, code: pre + f.code + "\n    }\n}\n" });
        } else if (f.wrap && f.wrap.kind === "into") {
          // Methoden in eine vorhandene Klasse einsetzen (vor der letzten Klammer); gleichnamige Methoden ersetzen
          var host = null; self.files.forEach(function (x) { if (x.name === f.wrap.file) host = x; });
          if (!host) { out.push({ name: f.name, code: f.code }); return; }
          var hc = host.code, cut = hc.lastIndexOf("}");
          var names = []; f.code.replace(/\b(\w+)\s*\([^)]*\)\s*(throws[^{]*)?\{/g, function (m0, n) { if (!/^(if|for|while|switch|catch)$/.test(n)) names.push(n); return m0; });
          names.forEach(function (n) { hc = removeMethod(hc, n); });
          cut = hc.lastIndexOf("}");
          var before = hc.slice(0, cut), lineOff = before.split("\n").length - 1;
          offs[host.name + "#into"] = { file: f.name, off: lineOff, host: host.name };
          host._merged = before + "\n" + f.code + "\n}\n";
        } else out.push({ name: f.name, code: f.code });
      });
      out = out.map(function (x) { var hf = self.files.filter(function (y) { return y.name === x.name; })[0]; if (hf && hf._merged) { var c = hf._merged; delete hf._merged; return { name: x.name, code: c }; } return x; });
      this.offs = offs;
      return out;
    },
    mapLine: function (file, line) {
      // Zeile im eingepackten Code -> Zeile in der sichtbaren Datei
      var o = this.offs || {};
      if (o[file] && !o[file].host) return { file: file, line: Math.max(1, line - o[file].off) };
      if (o[file + "#into"]) { var x = o[file + "#into"]; if (line > x.off) { var n = this.files.filter(function (f) { return f.name === x.file; })[0]; var ln = line - x.off - 1; if (n && ln >= 1 && ln <= n.code.split("\n").length) return { file: x.file, line: ln }; } }
      return { file: file, line: line };
    },
    compile: function () {
      this.sync();
      var files = this.wrapFiles(), key = JSON.stringify(files);
      if (this.cKey === key && this.cRes) return this.cRes;
      var r;
      try { r = J.compile(files); } catch (e) { r = { ok: false, errors: [{ file: files[0] && files[0].name, line: 1, col: 1, msg: "Interner Fehler im Übersetzer", de: String(e && e.message) }] }; if (window.console) console.error(e); }
      this.cKey = key; this.cRes = r; return r;
    },
    showErrors: function (r) {
      var self = this, e = r.errors[0], pos = this.mapLine(e.file, e.line);
      var shown = this.showFile(pos.file);
      this.setMark(pos.file, pos.line, "err", e.de || e.msg.split("\n")[0]); if (shown) this.scrollTo(pos.line);
      var more = r.errors.slice(1, 6).map(function (x) { var p = self.mapLine(x.file, x.line); return "<li>" + esc(p.file) + ", Zeile " + p.line + ": <code>" + esc(x.msg.split("\n")[0]) + "</code> – " + esc(x.de) + "</li>"; }).join("");
      // Version 13: zuerst die deutsche Erklärung, dann die Meldung von Java (in der vereinfachten Sprache zugeklappt)
      this.msg('<div class="jl-e1"><b>❌ Fehler beim Übersetzen</b> · ' + esc(pos.file) + ", Zeile " + pos.line + "</div>" + (e.de ? '<div class="jl-de">💡 ' + esc(e.de) + "</div>" : "") + jmsg13(e.msg, !e.de) +
        (more ? '<details class="jl-more"><summary>Weitere Meldungen (' + (r.errors.length - 1) + ")</summary><ul>" + more + "</ul></details>" : ""), "bad");
      this.status("Übersetzen fehlgeschlagen");
    },
    warnHtml: function (r) {
      var self = this;
      if (!r.warnings || !r.warnings.length) return "";
      return '<div class="jl-warn">' + r.warnings.slice(0, 3).map(function (w) { var p = self.mapLine(w.file, w.line); return "⚠️ Hinweis (" + esc(p.file) + ", Zeile " + p.line + "): " + esc(w.de); }).join("<br>") + "</div>";
    },
    pickMain: function (prog) {
      var ms = prog.mains; if (!ms.length) return null;
      if (this.o.main && ms.indexOf(this.o.main) >= 0) return this.o.main;
      var cf = this.files[this.cur]; var own = cf && /class\s+(\w+)/.exec(cf.wrap ? "class " + (cf.wrap.cls || "") : cf.code);
      if (own && ms.indexOf(own[1]) >= 0) return own[1];
      var vis = this.vis().map(function (f) { var m = /class\s+(\w+)/.exec(f.code); return m && m[1]; });
      for (var i = vis.length - 1; i >= 0; i--) if (ms.indexOf(vis[i]) >= 0) return vis[i];
      return ms[0];
    },
    // ---- Ausführen ----
    a_run: function () { this.start(false); },
    a_debug: function () { this.start(true); },
    start: function (dbg) {
      if (this.run) this.a_stop(true);
      this.guiClose(true);
      this.refreshFiles();
      var term = this.root.querySelector(".jl-term"); if (term) term.hidden = false;
      var ov = this.root.querySelector(".jl-objv"); if (ov) { ov.hidden = true; ov.innerHTML = ""; }
      this.clearMarks(); this.msg(null);
      var r = this.compile();
      if (!r.ok) { this.showErrors(r); return; }
      var main = this.pickMain(r.prog);
      if (!main) {
        if (this.o.bench === false) {
          this.msg(this.o.noMainHtml || "<b>✓ Übersetzt – ohne Fehler.</b> Ausgeführt wird immer die Methode <code>main</code>. Hier gibt es keine main-Methode, deshalb läuft noch nichts." + this.warnHtml(r), "ok");
          if (this.o.termLazy) { var tm = this.root.querySelector(".jl-term"); if (tm && !this.root.querySelector(".jl-out").textContent) tm.hidden = true; }
          this.status("Übersetzt"); return;
        }
        this.msg("<b>✓ Übersetzt.</b> Es gibt keine Klasse mit <code>public static void main(String[] args)</code>. Zum Ausprobieren öffnen Sie die 🧪 Objekt-Werkbank: Dort erzeugen Sie Objekte und rufen Methoden auf." + this.warnHtml(r), "ok");
        this.openBench(true); this.status("Übersetzt"); return;
      }
      this.msg(r.warnings.length ? this.warnHtml(r) : null);
      var self = this;
      var m = J.machine(r.prog, { out: function (s, k) { self.out(s, k); }, gui: function (f, mm) { self.guiDraw(mm); } });
      this.run = J.runMain(m, main, { breakpoints: this.bpMap(r) });
      this.runM = m; this.dbg = dbg; this.mainName = main; this.outRun = 0; this.outWarned = false;
      this.prevSnap = null; this.newStep = true; this.capHtml = '';
      this.out("", "sys"); var o = this.root.querySelector(".jl-out"); if (o.textContent) this.out("\n", "sys");
      this.out("▶ " + main + ".main()\n", "sys");
      this.ui(true);
      if (dbg) this.pump("into"); else this.pump("run");
    },
    bpMap: function (r) {
      // Haltepunkte auf eingepackte Zeilen umrechnen
      var map = {}, self = this, o = this.offs || {};
      Object.keys(this.bp).forEach(function (k) {
        var i = k.lastIndexOf(":"), file = k.slice(0, i), line = +k.slice(i + 1);
        if (o[file] && !o[file].host) { map[file + ":" + (line + o[file].off)] = 1; return; }
        var into = Object.keys(o).filter(function (x) { return o[x].host && o[x].file === file; })[0];
        if (into) { map[o[into].host + ":" + (line + o[into].off + 1)] = 1; return; }
        map[k] = 1;
      });
      return map;
    },
    ui: function (running) {
      var q = this.root.querySelector.bind(this.root);
      q('[data-jl="stop"]').hidden = !running;
      q(".jl-dbgbtns").hidden = !(running && this.dbg);
      q('[data-jl="run"]').disabled = false;
      this.ta.readOnly = running && this.dbg ? true : !!(this.files[this.cur] && this.files[this.cur].ro);
      this.root.classList.toggle("jl-running", !!running);
      if (!running || !this.dbg) { q(".jl-side").hidden = !this.benchOpen; if (!this.benchOpen) q(".jl-side").innerHTML = ""; }
    },
    pump: function (mode) {
      var self = this, run = this.run; if (!run) return;
      // in Zeitscheiben rechnen, damit die Seite bedienbar bleibt
      var t0 = Date.now(), st;
      this.inPump = true;
      try { do { st = run.go(mode, 4000); } while (st === "ready" && run === this.run && Date.now() - t0 < 15 && this.outRun <= 100000); }
      finally { this.inPump = false; this.flush(); }
      if (run !== this.run) return;
      if (st === "ready" && this.outRun > 100000 && !this.outWarned) {
        this.outWarned = true; this.status("gibt sehr viel aus");
        this.msg('<b>⏳ Das Programm gibt sehr viel aus.</b> Vielleicht eine Endlosschleife? Prüfen Sie, ob sich die Bedingung der Schleife ändert. <button class="btn small" data-jl="cont">weiterlaufen lassen</button> <button class="btn small" data-jl="stop">stoppen</button>', "warn");
        this.dbg = true; this.ui(true); this.showDebug(); return;
      }
      if (st === "ready") { this.status("läuft …"); this.timer = setTimeout(function () { self.pump(mode === "run" ? "run" : mode); }, 0); return; }
      if (st === "input") { this.status("wartet auf Eingabe"); var row = this.root.querySelector(".jl-inrow"); row.hidden = false; var inp = row.querySelector("input"); setTimeout(function () { inp.focus(); }, 0); this.pendMode = mode; if (this.dbg) this.showDebug(); return; }
      if (st === "dialog") { this.status("Dialogfenster offen"); this.pendMode = mode; this.dialog(run.dlg); return; }
      if (st === "sleep") { this.timer = setTimeout(function () { run.state = "ready"; self.pump(mode); }, Math.min(3000, run.sleepMs || 0)); return; }
      // Schritte in unsichtbaren Klassen (Musterlösung im Hintergrund) nicht anzeigen: gleich wieder heraus
      if (st === "paused" && run.why === "step" && this.inHidden()) { this.timer = setTimeout(function () { self.pump("out"); }, 0); return; }
      if (st === "paused") {
        if (run.why === "limit") {
          this.status("läuft sehr lange");
          this.msg('<b>⏳ Das Programm läuft schon sehr lange.</b> Vielleicht eine Endlosschleife? Prüfen Sie, ob sich die Bedingung der Schleife ändert. <button class="btn small" data-jl="cont">weiterlaufen lassen</button> <button class="btn small" data-jl="stop">stoppen</button>', "warn");
          this.dbg = true; this.ui(true); this.showDebug(); return;
        }
        this.dbg = true; this.newStep = true; this.ui(true); this.showDebug(); this.status(run.why === "bp" ? "Haltepunkt erreicht" : "angehalten – nächste Zeile ist markiert");
        if (this.autoT) { var me = this; clearTimeout(this.autoT); this.autoT = setTimeout(function () { me.autoT = null; if (me.run && me.dbg) { me.autoT = -1; me.step("into"); } }, me.autoMs()); }
        return;
      }
      if (st === "done") { this.finish("✓ Programm beendet."); return; }
      if (st === "error") {
        this.out(run.text + "\n", "err");
        var pos = this.mapLine(run.errFile, run.errLine);
        if (pos.line) { this.showFile(pos.file); this.setMark(pos.file, pos.line, "err", run.hint || "Hier bricht das Programm mit einer Ausnahme ab."); this.scrollTo(pos.line); }
        this.msg('<b>❌ Ausnahme beim Ausführen</b>' + (pos.line ? " in " + esc(pos.file) + ", Zeile " + pos.line : "") + (run.hint ? '<div class="jl-de">💡 ' + esc(run.hint) + "</div>" : "") + jmsg13(run.text.split("\n")[0].replace(/^Exception in thread "[^"]*" /, ""), !run.hint), "bad");
        this.finish(null);
      }
    },
    finish: function (note) {
      if (note) this.out(note + "\n", "sys");
      this.root.querySelector(".jl-inrow").hidden = true;
      this.autoStop();
      var wasDbg = this.dbg;
      this.run = null; this.dbg = false; this.ui(false); this.clearMarks("cur");
      if (note) this.objView();
      if (wasDbg) this.applyView();
      this.status(note ? "beendet" : "abgebrochen");
      if (this.o.onRun) this.o.onRun(this.root.querySelector(".jl-out").textContent);
    },
    a_send: function () {
      var inp = this.root.querySelector(".jl-in"), v = inp.value;
      if (!this.run || this.run.state !== "input") return;
      inp.value = ""; this.out(v + "\n", "in"); this.root.querySelector(".jl-inrow").hidden = true;
      this.run.input(v + "\n");
      this.pump(this.pendMode === "run" ? "run" : this.pendMode || "run");
    },
    a_stop: function (silent) {
      if (this.timer) clearTimeout(this.timer);
      var hadWin = this.guiOpen();
      if (this.run) { this.run.stop(); this.run = null; if (silent !== true) this.out("⏹ gestoppt\n", "sys"); }
      else if (hadWin && silent !== true) this.out("⏹ Fenster geschlossen, Programm beendet\n", "sys");
      this.guiClose(true);
      this.root.querySelector(".jl-inrow").hidden = true; this.closeDialog();
      this.autoStop();
      var wasDbg = this.dbg;
      this.dbg = false; this.ui(false); this.clearMarks("cur"); this.status("gestoppt");
      if (wasDbg) this.applyView();
    },
    a_over: function () { this.step("over"); }, a_into: function () { this.step("into"); }, a_out: function () { this.step("out"); },
    a_cont: function () { if (!this.run) return; this.msg(null); this.pump("run"); },
    step: function (mode) { if (!this.run || this.run.state === "input" || this.run.state === "dialog") return; this.pump(mode); },
    // ---- Debugger-Ansicht ----
    inHidden: function () {
      var st = this.run && this.run.m.stack, top = st && st[st.length - 1]; if (!top) return false;
      var pos = this.mapLine(top.file, top.line), f = this.files.filter(function (x) { return x.name === pos.file; })[0];
      return !!(f && f.hidden);
    },
    showDebug: function () {
      var run = this.run; if (!run) return;
      if (this.root.classList.contains("jl-isblk")) this.applyView();
      var m = run.m, st = m.stack, top = st[st.length - 1], self = this;
      if (top) {
        var pos = this.mapLine(top.file, top.line);
        if (this.showFile(pos.file)) { this.setMark(pos.file, pos.line, "cur"); this.scrollTo(pos.line); }
        else this.setMark(pos.file, pos.line, "cur");
      }
      var fi = this.frameSel !== undefined && this.frameSel < st.length ? this.frameSel : st.length - 1;
      var calls = st.slice().reverse().map(function (fr, i) {
        var idx = st.length - 1 - i, p = self.mapLine(fr.file, fr.line);
        if (fr.name === "<clinit>" || fr.name === "<init>") return "";
        return '<li><button class="' + (idx === fi ? "on" : "") + '" data-jl="frame" data-i="' + idx + '">' + esc(fr.cls === fr.name ? "new " + fr.cls : fr.cls + "." + fr.name) + "() <small>Zeile " + p.line + "</small></button></li>";
      }).join("");
      var vars = run.vars(fi), fr = st[fi];
      var vh = vars.length ? vars.map(function (v) { return "<tr><td>" + esc(v.t) + "</td><td><b>" + esc(v.name) + "</b></td><td>" + self.valHtml(m, v.v, v.t) + "</td></tr>"; }).join("") : '<tr><td colspan="3" class="jl-dim">keine</td></tr>';
      var th = "";
      if (fr && fr.self) th = '<div class="jl-pk"><b>Attribute von this</b> <small>(' + esc(fr.self.cls) + ")</small><table>" + J.fieldsOf(m, fr.self).map(function (x) { return "<tr><td>" + (x.priv ? "🔒 " : "") + esc(x.t) + "</td><td>" + esc(x.name) + "</td><td>" + self.valHtml(m, x.v, x.t) + "</td></tr>"; }).join("") + "</table></div>";
      var ins = this.inspect ? this.inspHtml(m, this.inspect) : "";
      var side = this.root.querySelector(".jl-side");
      side.hidden = false;
      if (this.newStep) { this.newStep = false; var sn = this.snap(); this.capHtml = this.explain(this.prevSnap, sn); this.prevSnap = sn; }
      side.innerHTML = '<div class="jl-cap" aria-live="polite">' + this.capHtml + "</div>" + this.memHtml(m) + '<div class="jl-pk"><b>Aufrufe</b><ul class="jl-calls">' + calls + "</ul></div>" +
        '<div class="jl-pk"><b>Lokale Variablen</b><table>' + vh + "</table></div>" + th + ins +
        '<p class="jl-dim">Klick auf die Zeilennummer setzt einen Haltepunkt (●).</p>';
    },
    // ---- Schritt-Modus mit Erklärsätzen und Objektkarten (21.12.2026) ----
    autoMs: function () { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 2600 : 1700; },
    autoStop: function () { if (this.autoT && this.autoT !== -1) clearTimeout(this.autoT); this.autoT = null; var b = this.root.querySelector('[data-jl="auto"]'); if (b) b.textContent = "⏵ Abspielen"; },
    a_auto: function () {
      if (!this.run) return;
      if (this.autoT) { this.autoStop(); return; }
      var b = this.root.querySelector('[data-jl="auto"]'); if (b) b.textContent = "⏸ Anhalten";
      this.autoT = -1; this.step("into");
    },
    lineText: function (pos) {
      if (!pos || !pos.line) return "";
      var f = this.files.filter(function (x) { return x.name === pos.file; })[0];
      return f ? (f.code.split("\n")[pos.line - 1] || "") : "";
    },
    // alle erreichbaren eigenen Objekte mit einem Namen aus Sicht des Programms
    memObjs: function (m) {
      var run = this.run, st = m.stack, objs = [], names = [];
      function user(v) { return v && typeof v === "object" && !J.isS(v) && !v.arr && v.cls && m.cl[v.cls] && !m.cl[v.cls].pad; }
      function add(v, name) {
        if (!v || typeof v !== "object" || J.isS(v) || objs.length >= 12) return;
        if (v.arr) { v.a.forEach(function (x, i) { add(x, name + "[" + i + "]"); }); return; }
        if (v.cls === "ArrayList" && v.list) { v.list.forEach(function (x, i) { add(x, name + ".get(" + i + ")"); }); return; }
        if (!user(v) || objs.indexOf(v) >= 0) return;
        objs.push(v); names.push(name);
      }
      for (var i = 0; i < st.length; i++) {
        if (st[i].name === "<clinit>") continue;
        run.vars(i).forEach(function (v) { add(v.v, v.name); });
        if (st[i].self) add(st[i].self, i === st.length - 1 ? "this" : "(neues Objekt)");
      }
      for (var k = 0; k < objs.length; k++) J.fieldsOf(m, objs[k]).forEach(function (f) { add(f.v, names[k] + "." + f.name); });
      return { objs: objs, names: names };
    },
    snap: function () {
      var run = this.run, m = run.m, st = m.stack, top = st[st.length - 1], self = this;
      var s = { frame: top, depth: st.length, fn: top ? top.name : "", cls: top ? top.cls : "", ctor: !!(top && (top.name === top.cls || top.name === "<init>")), vars: {}, flds: {}, objs: [], names: [],
        out: (this.root.querySelector(".jl-out") || { textContent: "" }).textContent, pos: top ? this.mapLine(top.file, top.line) : null, selfName: "" };
      if (top) run.vars(st.length - 1).forEach(function (v) { s.vars[v.name] = J.show(m, v.v, v.t); });
      s.selfF = {}; if (top && top.self) J.fieldsOf(m, top.self).forEach(function (f) { s.selfF[f.name] = J.show(m, f.v, f.t); });
      var mo = this.memObjs(m); s.objs = mo.objs; s.names = mo.names;
      mo.objs.forEach(function (o, i) { J.fieldsOf(m, o).forEach(function (f) { s.flds[i + "|" + f.name] = { o: o, f: f.name, v: J.show(m, f.v, f.t) }; }); });
      if (top && top.self) { var i = mo.objs.indexOf(top.self); s.selfName = i >= 0 ? mo.names[i] : ""; }
      s.text = this.lineText(s.pos);
      var cf = st.length > 1 ? st[st.length - 2] : null; s.callLine = cf ? this.mapLine(cf.file, cf.line).line : 0;
      s.superCall = !!(cf && top && top.self && cf.self === top.self && s.ctor && (cf.name === cf.cls || cf.name === "<init>"));
      s.selfCls = top && top.self ? top.self.cls : "";
      return s;
    },
    // Wie heißt ein Objekt aus Sicht von main? (nicht „this“)
    oName: function (sn, o) {
      var best = "";
      sn.objs.forEach(function (x, i) { if (x === o && (!best || best === "this" || best.charAt(0) === "(")) best = sn.names[i]; });
      return best && best !== "this" && best.charAt(0) !== "(" ? best : "";
    },
    explain: function (a, b) {
      var L = [], self = this;
      function q(v) { return "<code>" + esc(v) + "</code>"; }
      if (!a) {
        L.push("<b>Das Programm startet in " + q(b.fn + "()") + ".</b> Die markierte Zeile führt Java als Nächstes aus.");
      } else {
        var ln = a.pos && a.pos.line ? "Zeile " + a.pos.line : "Die Zeile";
        var swap = b.depth === a.depth && b.frame !== a.frame;
        if (swap) L.push("<b>" + (a.ctor ? "Der Konstruktor ist fertig." : "Die Methode " + q(a.fn + "()") + " ist fertig.") + "</b>");
        if (b.depth > a.depth || swap) {
          if (b.callLine) ln = "Zeile " + b.callLine; else if (swap) ln = "";
          if (b.ctor && b.superCall) L.push("<b>" + (ln ? ln + ": " : "") + "super(…) ruft den Konstruktor der Oberklasse " + esc(b.cls) + " auf.</b> Er füllt die geerbten Attribute desselben Objekts.");
          else if (b.ctor) L.push("<b>" + (ln ? ln + ": " : "") + "Ein neues Objekt der Klasse " + esc(b.cls) + " entsteht.</b> Java führt jetzt den Konstruktor aus.");
          else {
            var on = b.selfName && b.selfName !== "this" && b.selfName.charAt(0) !== "(" ? b.selfName : "";
            L.push("<b>" + (ln ? ln + ": " : "") + "Java springt in die Methode " + q(b.fn + "()") + (on ? " von " + q(on) + (b.selfCls ? " (Klasse " + esc(b.selfCls) + ")" : "") : "") + ".</b>" +
              (b.selfCls && b.cls && b.selfCls !== b.cls ? " Die Methode steht nicht in " + esc(b.selfCls) + ", sie ist von der Oberklasse " + esc(b.cls) + " geerbt." : ""));
          }
          var ps = Object.keys(b.vars).map(function (k) { return q(k + " = " + b.vars[k]); });
          if (ps.length) L.push("Die Parameter bekommen ihre Werte: " + ps.join(", ") + ".");
        } else if (b.depth < a.depth) {
          L.push("<b>" + (a.ctor ? "Der Konstruktor ist fertig." : "Die Methode " + q(a.fn + "()") + " ist fertig.") + "</b> Java kehrt zurück nach " + q(b.fn + "()") + ".");
        } else {
          var nv = [], cv = [];
          Object.keys(b.vars).forEach(function (k) {
            if (!(k in a.vars)) nv.push(q(k + " = " + b.vars[k]));
            else if (a.vars[k] !== b.vars[k]) cv.push(q(k) + " ändert sich von " + q(a.vars[k]) + " auf " + q(b.vars[k]));
          });
          var bt = (b.text || "").trim(), cond = null, cl = 0, lines = [];
          if (a.pos && b.pos && a.pos.file === b.pos.file && b.pos.line > a.pos.line) {
            lines = (self.files.filter(function (x) { return x.name === a.pos.file; })[0] || { code: "" }).code.split("\n");
            for (var li = a.pos.line; li < b.pos.line && !cond; li++) { var cm = /^\s*(}\s*)?(if|else\s+if|while|for)\b/.exec(lines[li - 1] || ""); if (cm) { cond = cm; cl = li; } }
          }
          if (cond) {
            ln = "Zeile " + cl;
            var gap = lines.slice(cl, b.pos.line - 1).every(function (x) { return /^\s*(\{\s*)?$/.test(x); });
            var hasElse = lines.slice(cl, b.pos.line - 1).some(function (x) { return /^\s*(}\s*)?else\b(?!\s+if)/.test(x); });
            // Bedingung mit eingesetzten Werten zeigen, z. B. anzahl <= punkte → 300 <= 120
            var dw = /\)\s*;\s*$/.test(lines[cl - 1] || ""), ct = (lines[cl - 1] || "").replace(/^[^(]*\(/, "").replace(/\)\s*[{;]?\s*$/, "");
            if (/^(for)\b/.test((lines[cl - 1] || "").trim())) ct = (ct.split(";")[1] || "").trim();
            var mp = Object.assign({}, a.selfF || {}, a.vars), sub = ct.replace(/\b[A-Za-z_]\w*\b(?!\s*\()/g, function (w) { return Object.prototype.hasOwnProperty.call(mp, w) ? mp[w] : w; });
            var open = sub.replace(/"[^"]*"/g, "").match(/\b[A-Za-z_]\w*\b(?!\s*\()/g) || [];
            open = open.filter(function (w) { return !/^(true|false|null|length|equals)$/.test(w) && ct.indexOf(w) >= 0; });
            var withVals = ct && sub !== ct && !open.length ? " " + q(ct.trim()) + " → " + q(sub.trim()) + "." : "";
            if (dw) gap = false;
            var loop = cond[2] !== "if" && cond[2] !== "else if" && !/^else\s+if/.test(cond[2]);
            if (b.pos.line > a.pos.line && gap) L.push("<b>" + ln + ": Die Bedingung ist wahr.</b>" + withVals + " " + (loop ? "Die Schleife läuft (noch einmal) durch." : "Java führt den Block darunter aus."));
            else if (b.pos.line > a.pos.line) L.push("<b>" + ln + ": Die Bedingung ist falsch.</b>" + withVals + " " + (loop ? "Die Schleife ist zu Ende, Java macht danach weiter." : hasElse ? "Java springt in den else-Teil." : "Java überspringt den Block."));
          } else if (a.pos && b.pos && a.pos.file === b.pos.file && b.pos.line < a.pos.line && /^(while|for)\b/.test(bt)) {
            L.push("<b>Ende des Schleifenblocks:</b> Java springt zurück zum Schleifenkopf und prüft die Bedingung erneut.");
          }
          if (!cond && a.pos && b.pos && a.pos.file === b.pos.file && b.pos.line > a.pos.line + 1 && /^\s*(}\s*)?catch\b/m.test((self.files.filter(function (x) { return x.name === a.pos.file; })[0] || { code: "" }).code.split("\n").slice(a.pos.line, b.pos.line).join("\n")))
            L.push("<b>" + ln + ": Hier ist ein Fehler passiert (eine Ausnahme).</b> Java springt sofort in den catch-Block.");
          if (nv.length) L.push((L.length ? "" : "<b>" + ln + ":</b> ") + "Neue Variable: " + nv.join(", ") + ".");
          cv.forEach(function (x) { L.push((L.length ? "" : "<b>" + ln + ":</b> ") + x + "."); });
        }
        // Attribute und neue Objekte
        Object.keys(b.flds).forEach(function (k) {
          var x = b.flds[k], old = null;
          Object.keys(a.flds).forEach(function (j) { var y = a.flds[j]; if (y.o === x.o && y.f === x.f) old = y; });
          var nm = self.oName(b, x.o) || "this";
          if (!old) return;
          if (old.v !== x.v) L.push("Das Attribut " + q(nm + "." + x.f) + " ändert sich von " + q(old.v) + " auf " + q(x.v) + ".");
        });
        b.objs.forEach(function (o, i) { if (a.objs.indexOf(o) < 0 && b.names[i] !== "this" && b.names[i].charAt(0) !== "(") L.push("Im Speicher liegt jetzt das Objekt " + q(b.names[i] + " : " + o.cls) + "."); });
        if (b.out.length > a.out.length) {
          var add = b.out.slice(a.out.length).replace(/\s+$/, "");
          if (add && add.indexOf("▶") !== 0) L.push("Im Terminal erscheint: „" + esc(add.length > 70 ? add.slice(0, 70) + " …" : add) + "“.");
        }
        if (!L.length) L.push("<b>" + ln + " ist ausgeführt.</b>");
      }
      var nx = this.nextHint(b.text || "");
      if (nx) L.push('<span class="jl-nx">Als Nächstes: ' + nx + "</span>");
      return L.map(function (x) { return "<p>" + x + "</p>"; }).join("");
    },
    nextHint: function (t) {
      t = t.trim(); var m;
      function q(v) { return "<code>" + esc(v) + "</code>"; }
      if (!t || t === "{" || t === "}") return "";
      if ((m = /\bnew\s+([A-Z]\w*)\s*\(/.exec(t)) && !/^(ArrayList|Scanner|Random|String|StringBuilder)$/.test(m[1])) return "Ein neues Objekt der Klasse " + esc(m[1]) + " wird erzeugt.";
      if (/^(}\s*)?(if|else\s+if)\b/.test(t)) return "Java prüft die Bedingung.";
      if (/^(while|for)\b/.test(t)) return "Java prüft die Bedingung der Schleife.";
      if (/^return\s*;/.test(t)) return "Die Methode endet.";
      if (/^return\b/.test(t)) return "Die Methode gibt einen Wert zurück.";
      if (/System\.out\.print/.test(t)) return "Java schreibt etwas ins Terminal.";
      if ((m = /\b([a-z]\w*)\.([a-z]\w*)\s*\(/.exec(t)) && !/^(System|Math|JOptionPane|Integer|Double|String)$/.test(m[1]) && m[1] !== "this") return "Java ruft die Methode " + q(m[2] + "()") + " von " + q(m[1]) + " auf. Mit ↘ Hinein sehen Sie, was darin passiert.";
      if ((m = /^(?:[\w<>\[\]]+\s+)?(this\.)?(\w+)\s*([+\-*\/]?=|\+\+|--)/.exec(t)) && !/^(public|private|protected|class)$/.test(m[2])) return q((m[1] || "") + m[2]) + " bekommt einen Wert.";
      return "";
    },
    memHtml: function (m) {
      var mo = this.memObjs(m), a = this.prevMem || {}, now = {}, self = this;
      if (!mo.objs.length) { this.prevMem = now; return ""; }
      var cards = mo.objs.map(function (o, i) {
        var nm = mo.names[i], fs = J.fieldsOf(m, o), top = m.stack[m.stack.length - 1], isThis = top && top.self === o;
        return '<div class="jl-ob' + (isThis ? " on" : "") + '"><div class="jl-obh"><u>' + esc(nm) + " : " + esc(o.cls) + "</u></div><div class=\"jl-obf\">" +
          (fs.length ? fs.map(function (f) {
            var ids = self.ids || (self.ids = new WeakMap()), v = J.show(m, f.v, f.t), key = ids.get(o);
            if (!key) { self.oSeq = (self.oSeq || 0) + 1; key = "o" + self.oSeq; ids.set(o, key); }
            key += "." + f.name; now[key] = v;
            return '<div' + (key in a && a[key] !== v ? ' class="neu"' : "") + ">" + (f.priv ? "🔒 " : "") + esc(f.name) + " = " + esc(v) + "</div>";
          }).join("") : '<div class="jl-dim">keine Attribute</div>') + "</div></div>";
      }).join("");
      this.prevMem = now;
      return '<div class="jl-pk jl-mem"><b>Objekte im Speicher</b>' + cards + "</div>";
    },
    a_frame: function (b) { this.frameSel = +b.dataset.i; this.showDebug(); },
    valHtml: function (m, v, t) {
      if (v && typeof v === "object" && !(v instanceof String)) {
        var lbl = J.show(m, v, t);
        if (v.arr && v.a.length <= 12 && v.a.every(function (x) { return x === null || typeof x !== "object" || x instanceof String; })) lbl = "{" + v.a.map(function (x) { return J.show(m, x, v.t.slice(0, -2)); }).join(", ") + "}";
        this.objs = this.objs || []; var k = this.objs.indexOf(v); if (k < 0) { this.objs.push(v); k = this.objs.length - 1; }
        return '<button class="jl-obj" data-jl="insp" data-o="' + k + '" title="Objekt ansehen">' + esc(lbl) + " ↗</button>";
      }
      return "<code>" + esc(J.show(m, v, t)) + "</code>";
    },
    a_insp: function (b) { this.inspect = this.objs[+b.dataset.o]; if (this.run && this.dbg) this.showDebug(); else this.renderBench(); },
    a_inspx: function () { this.inspect = null; if (this.run && this.dbg) this.showDebug(); else this.renderBench(); },
    inspHtml: function (m, o) {
      var self = this, rows;
      if (o.arr) rows = o.a.map(function (x, i) { return "<tr><td>[" + i + "]</td><td>" + self.valHtml(m, x, o.t.slice(0, -2)) + "</td></tr>"; }).join("");
      else rows = J.fieldsOf(m, o).map(function (x) { return "<tr><td>" + (x.priv ? "🔒 " : "") + esc(x.t) + " " + esc(x.name) + "</td><td>" + self.valHtml(m, x.v, x.t) + "</td></tr>"; }).join("");
      return '<div class="jl-pk jl-insp"><b>🔎 Objekt: ' + esc(o.arr ? o.t : o.cls) + '</b> <button class="jl-x" data-jl="inspx" title="schließen">✕</button><table>' + (rows || '<tr><td class="jl-dim">keine Attribute</td></tr>') + "</table></div>";
    },
    // ---- Dialogfenster (JOptionPane) ----
    dialog: function (d) {
      var w = this.root.querySelector(".jl-dlgw"), self = this;
      var icon = { 0: "⛔", 1: "ℹ️", 2: "⚠️", 3: "❓", "-1": "" }[d.type] || "ℹ️";
      var body = '<div class="jl-dmsg">' + esc(d.msg) + "</div>", btns;
      if (d.kind === "showInputDialog") {
        body += d.options ? '<select class="jl-din">' + d.options.map(function (o) { return "<option" + (o === d.initial ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>" : '<input class="jl-din" autocomplete="off">';
        btns = '<button class="btn small primary" data-v="ok">OK</button><button class="btn small" data-v="cancel">Abbrechen</button>';
      } else if (d.kind === "showConfirmDialog") {
        var o = d.opt === undefined ? 1 : d.opt;
        btns = o === 2 ? '<button class="btn small primary" data-v="0">OK</button><button class="btn small" data-v="2">Abbrechen</button>' :
          o === 0 ? '<button class="btn small primary" data-v="0">Ja</button><button class="btn small" data-v="1">Nein</button>' :
          o === -1 ? '<button class="btn small primary" data-v="0">OK</button>' :
          '<button class="btn small primary" data-v="0">Ja</button><button class="btn small" data-v="1">Nein</button><button class="btn small" data-v="2">Abbrechen</button>';
      } else btns = '<button class="btn small primary" data-v="ok">OK</button>';
      w.hidden = false;
      w.innerHTML = '<div class="jl-dlg" role="dialog" aria-modal="true"><div class="jl-dt"><span>☕ ' + esc(d.title) + '</span><button data-v="close" title="Fenster schließen">✕</button></div><div class="jl-db"><span class="jl-di">' + icon + "</span><div>" + body + '</div></div><div class="jl-dbt">' + btns + "</div></div>";
      var inp = w.querySelector(".jl-din"); setTimeout(function () { (inp || w.querySelector(".btn.primary")).focus(); }, 0);
      w.onclick = function (e) {
        var b = e.target.closest("[data-v]"); if (!b) return;
        var v = b.dataset.v, val;
        if (d.kind === "showInputDialog") val = v === "ok" ? inp.value : null;
        else if (d.kind === "showConfirmDialog") val = v === "close" ? -1 : +v;
        self.out("[" + d.title + "] " + d.msg + (d.kind === "showMessageDialog" ? "" : " → " + (val === null ? "Abbrechen" : d.kind === "showConfirmDialog" ? ["Ja/OK", "Nein", "Abbrechen"][val] || "geschlossen" : val)) + "\n", "dlg");
        self.closeDialog(); self.run.answer(val); self.pump(self.pendMode || "run");
      };
      if (inp) inp.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); w.querySelector('[data-v="ok"]').click(); } };
    },
    closeDialog: function () { var w = this.root.querySelector(".jl-dlgw"); if (w) { w.hidden = true; w.innerHTML = ""; } },

    // ---- Objekt-Werkbank und Direkteingabe ----
    a_bench: function () { this.openBench(!this.benchOpen); },
    openBench: function (on) { this.benchOpen = on; var w = this.root.querySelector(".jl-benchw"); w.hidden = !on; this.renderBench(); var b = this.root.querySelector('[data-jl="bench"]'); if (b) b.setAttribute("aria-pressed", on); },
    benchProg: function () {
      var r = this.compile();
      if (!r.ok) { this.showErrors(r); return null; }
      if (this.benchKey !== this.cKey || !this.benchM) {
        var self = this; this.benchKey = this.cKey;
        this.benchM = J.machine(r.prog, { out: function (s, k) { self.out(s, k); } });
        if (this.bench.length) this.bench = [];
      }
      return r.prog;
    },
    renderBench: function () {
      var w = this.root.querySelector(".jl-benchw"); if (!w || w.hidden) return;
      var r = this.compile(), self = this;
      if (!r.ok) { w.innerHTML = '<div class="jl-bh"><b>🧪 Objekt-Werkbank</b></div><p class="jl-dim">Zuerst müssen alle Klassen fehlerfrei übersetzt werden. <button class="btn small" data-jl="run">Übersetzen</button></p>'; return; }
      var cls = Object.keys(r.prog.classes).filter(function (n) { return !r.prog.classes[n].pad; });
      var h = '<div class="jl-bh"><b>🧪 Objekt-Werkbank</b><span class="jl-dim">Klasse anklicken → Objekt erzeugen. Objekt anklicken → Methode aufrufen.</span></div><div class="jl-cls">' +
        cls.map(function (n) { var c = r.prog.classes[n]; return '<button class="jl-cbox' + (c.abstract ? " abs" : "") + '" data-jl="cmenu" data-c="' + esc(n) + '">' + (c.iface ? "«interface»<br>" : c.abstract ? "«abstract»<br>" : "") + "<b>" + esc(n) + "</b>" + (c.sup ? "<small>erbt von " + esc(c.sup) + "</small>" : "") + "</button>"; }).join("") + "</div>";
      h += '<div class="jl-objs">' + (this.bench.length ? this.bench.map(function (b, i) { return '<button class="jl-obox" data-jl="omenu" data-i="' + i + '"><b>' + esc(b.name) + "</b>: " + esc(b.t) + "</button>"; }).join("") : '<span class="jl-dim">Noch keine Objekte. Erzeugen Sie eins über eine Klasse.</span>') + "</div>";
      h += '<div class="jl-menu" hidden></div>';
      h += '<div class="jl-pad"><label>Direkteingabe <input class="jl-padin" placeholder="z. B. ' + esc(this.bench[0] ? this.bench[0].name + ".berechneKosten()" : "3 * 4.5") + '" autocomplete="off" spellcheck="false"></label><button class="btn small" data-jl="padrun">⏎</button></div><pre class="jl-padout"></pre>';
      if (this.inspect && !(this.run && this.dbg)) h += this.inspHtml(this.benchM || J.machine(r.prog, {}), this.inspect);
      w.innerHTML = h;
      var pin = w.querySelector(".jl-padin");
      pin.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); self.a_padrun(); } };
      if (this.padLog) w.querySelector(".jl-padout").innerHTML = this.padLog;
    },
    benchVars: function () { var v = {}; this.bench.forEach(function (b) { v[b.name] = { v: b.v, t: b.t }; }); return v; },
    a_cmenu: function (b) {
      var prog = this.benchProg(); if (!prog) return;
      var n = b.dataset.c, c = prog.classes[n], items = [];
      if (!c.abstract) (c.ctors.length ? c.ctors : [{ params: [], ptypes: [] }]).forEach(function (k, i) { items.push({ label: "new " + n + "(" + k.params.map(function (p, j) { return k.ptypes[j] + " " + p.name; }).join(", ") + ")", act: "new", c: n, k: i }); });
      c.methods.forEach(function (m) { if (m.mods.static && m.body) items.push({ label: (m.rt === "void" ? "void" : m.rt) + " " + m.name + "(" + m.params.map(function (p, j) { return m.ptypes[j] + " " + p.name; }).join(", ") + ")", act: "static", c: n, m: m.name, ps: m.params.map(function (p, j) { return { t: m.ptypes[j], n: p.name }; }) }); });
      if (!items.length) items.push({ label: c.abstract ? "Von einer abstrakten Klasse gibt es keine Objekte." : "keine Aktionen", act: "none" });
      this.menu(b, items, function (it) {
        if (it.act === "new") { var k = (c.ctors[it.k] || { params: [], ptypes: [] }); this.form("Neues Objekt: " + it.label, k.params.map(function (p, j) { return { t: k.ptypes[j], n: p.name }; }), true, J.objName({ cls: n }) + (this.bench.filter(function (x) { return x.t === n; }).length + 1), function (vals, name) { this.padExec("new " + n + "(" + vals.join(", ") + ")", name); }); }
        if (it.act === "static") this.form(n + "." + it.m + "(…)", it.ps, false, null, function (vals) { this.padExec(n + "." + it.m + "(" + vals.join(", ") + ")"); });
      });
    },
    a_omenu: function (b) {
      var prog = this.benchProg(); if (!prog) return;
      var o = this.bench[+b.dataset.i]; if (!o) return;
      var items = [], seen = {}, self = this, chain = this.benchM.clsChain(o.t);
      chain.forEach(function (cn) {
        var c = prog.classes[cn]; if (!c) return;
        c.methods.forEach(function (m) {
          var key = m.name + "(" + m.ptypes.join(",") + ")"; if (seen[key] || m.mods.static || !m.body) return; seen[key] = 1;
          items.push({ label: (m.rt === "void" ? "void" : m.rt) + " " + m.name + "(" + m.params.map(function (p, j) { return m.ptypes[j] + " " + p.name; }).join(", ") + ")" + (cn !== o.t ? "  · geerbt von " + cn : "") + (m.mods.private ? "  · private" : ""), act: m.mods.private ? "priv" : "call", m: m.name, ps: m.params.map(function (p, j) { return { t: m.ptypes[j], n: p.name }; }) });
        });
      });
      items.push({ label: "🔎 Inspizieren", act: "insp" }, { label: "✕ Entfernen", act: "del" });
      this.menu(b, items, function (it) {
        if (it.act === "call") this.form(o.name + "." + it.m + "(…)", it.ps, false, null, function (vals) { this.padExec(o.name + "." + it.m + "(" + vals.join(", ") + ")"); });
        if (it.act === "priv") this.padLog = (this.padLog || "") + '<span class="jl-o-err">' + esc(it.m) + " ist private und von außen nicht aufrufbar.</span>\n";
        if (it.act === "insp") { this.inspect = o.v; this.renderBench(); }
        if (it.act === "del") { this.bench.splice(this.bench.indexOf(o), 1); this.renderBench(); }
      });
    },
    menu: function (anchor, items, cb) {
      var mn = this.root.querySelector(".jl-menu"), self = this;
      mn.hidden = false;
      mn.innerHTML = items.map(function (it, i) { return '<button data-mi="' + i + '"' + (it.act === "none" ? " disabled" : "") + ">" + esc(it.label) + "</button>"; }).join("") + '<button data-mi="-1" class="jl-dim">abbrechen</button>';
      var r = anchor.getBoundingClientRect(), pr = this.root.querySelector(".jl-benchw").getBoundingClientRect();
      mn.style.left = Math.max(0, r.left - pr.left) + "px"; mn.style.top = (r.bottom - pr.top + 4) + "px";
      mn.onclick = function (e) { var b = e.target.closest("[data-mi]"); if (!b) return; mn.hidden = true; var i = +b.dataset.mi; if (i >= 0) cb.call(self, items[i]); };
    },
    form: function (title, ps, named, defName, cb) {
      var self = this;
      if (!ps.length && !named) { cb.call(this, []); return; }
      var w = this.root.querySelector(".jl-dlgw");
      w.hidden = false;
      w.innerHTML = '<div class="jl-dlg"><div class="jl-dt"><span>🧪 ' + esc(title) + '</span><button data-v="x">✕</button></div><div class="jl-db jl-form">' +
        (named ? '<label>Name des Objekts <input data-f="name" value="' + esc(defName) + '"></label>' : "") +
        ps.map(function (p, i) { return "<label>" + esc(p.t) + " " + esc(p.n) + ' <input data-f="' + i + '" placeholder="' + esc(p.t === "String" ? "\"Text in Anführungszeichen\"" : p.t === "double" ? "z. B. 2.5" : p.t === "int" ? "z. B. 3" : p.t === "boolean" ? "true oder false" : p.t === "char" ? "'S'" : "Wert") + '"></label>'; }).join("") +
        '<p class="jl-dim">Werte schreiben Sie wie in Java: Text in Anführungszeichen, Kommazahlen mit Punkt.</p></div><div class="jl-dbt"><button class="btn small primary" data-v="ok">OK</button><button class="btn small" data-v="x">Abbrechen</button></div></div>';
      var first = w.querySelector("input"); if (first) setTimeout(function () { first.focus(); first.select(); }, 0);
      w.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); w.querySelector('[data-v="ok"]').click(); } };
      w.onclick = function (e) {
        var b = e.target.closest("[data-v]"); if (!b) return;
        if (b.dataset.v === "x") { self.closeDialog(); return; }
        var vals = ps.map(function (p, i) {
          var v = w.querySelector('[data-f="' + i + '"]').value.trim();
          if (p.t === "String" && v && !/^"/.test(v) && !/^[a-z_]\w*$/i.test(v)) v = '"' + v.replace(/"/g, '\\"') + '"';
          if (p.t === "String" && v && /^[A-ZÄÖÜ]/.test(v) && !/^"/.test(v)) v = '"' + v + '"';
          if ((p.t === "double" || p.t === "float") && /^-?\d+,\d+$/.test(v)) v = v.replace(",", ".");
          return v || (p.t === "String" ? '""' : p.t === "boolean" ? "false" : /^(int|double|long|float|short|byte)$/.test(p.t) ? "0" : p.t === "char" ? "' '" : "null");
        });
        var name = named ? (w.querySelector('[data-f="name"]').value.trim() || defName) : null;
        if (named && !/^[a-zA-Z_]\w*$/.test(name)) { alertIn(w, "Der Name muss mit einem Buchstaben beginnen und darf keine Leerzeichen enthalten."); return; }
        if (named && self.bench.some(function (x) { return x.name === name; })) { alertIn(w, "Diesen Namen gibt es schon auf der Werkbank."); return; }
        self.closeDialog(); cb.call(self, vals, name);
      };
    },
    a_padrun: function () {
      var inp = this.root.querySelector(".jl-padin"); if (!inp) return;
      var code = inp.value.trim(); if (!code) return;
      inp.value = ""; this.padExec(code);
    },
    padExec: function (code, name) {
      var prog = this.benchProg(); if (!prog) return;
      var self = this, log = '<span class="jl-o-in">› ' + esc(code) + "</span>\n";
      var res = J.pad(prog, code, this.benchVars(), this.benchM, {});
      if (!res.ok) { var e = res.errors[0]; this.padLog = (this.padLog || "") + log + '<span class="jl-o-err">' + esc(e.msg.split("\n")[0]) + "</span>\n" + (e.de ? '<span class="jl-dim">💡 ' + esc(e.de) + "</span>\n" : ""); this.renderBench(); return; }
      var run = res.run, guard = 0;
      var finish = function () {
        if (run.state === "error") { self.padLog = (self.padLog || "") + log + '<span class="jl-o-err">' + esc(run.text.replace('Exception in thread "main" ', "").split("\n")[0]) + "</span>\n" + (run.hint ? '<span class="jl-dim">💡 ' + esc(run.hint) + "</span>\n" : ""); self.renderBench(); return; }
        var r = run.result || {};
        if (res.isExpr) {
          var v = r.v, t = r.t;
          if (name && v && typeof v === "object" && !(v instanceof String)) { self.bench.push({ name: name, v: v, t: t }); log += '<span class="jl-dim">→ Objekt ' + esc(name) + " liegt auf der Werkbank</span>\n"; }
          else if (t === "void") log += '<span class="jl-dim">✓ ausgeführt (void)</span>\n';
          else {
            log += "⇒ <b>" + esc(J.show(self.benchM, v, t)) + "</b> <span class=\"jl-dim\">(" + esc(t) + ")</span>\n";
            if (v && typeof v === "object" && !(v instanceof String) && !v.arr) { var nm = J.objName(v) + (self.bench.length + 1); self.bench.push({ name: nm, v: v, t: v.cls }); log += '<span class="jl-dim">→ als ' + esc(nm) + " auf die Werkbank gelegt</span>\n"; }
          }
        } else Object.keys(r.vars || {}).forEach(function (k) { var x = r.vars[k]; self.bench = self.bench.filter(function (b) { return b.name !== k; }); self.bench.push({ name: k, v: x.v, t: x.t }); log += '<span class="jl-dim">→ ' + esc(k) + " = " + esc(J.show(self.benchM, x.v, x.t)) + "</span>\n"; });
        self.padLog = (self.padLog || "") + log; self.renderBench();
      };
      var loop = function () {
        var st = run.go("run", 20000);
        if (st === "ready" && guard++ < 200) { setTimeout(loop, 0); return; }
        if (st === "input") { self.status("wartet auf Eingabe im Terminal"); var row = self.root.querySelector(".jl-inrow"); row.hidden = false; row.querySelector("input").focus(); self.run = run; self.pendMode = "run"; self.padWait = function () { self.run = null; finish(); }; return; }
        if (st === "dialog") { self.run = run; self.pendMode = "run"; self.dialog(run.dlg); self.padWait = function () { self.run = null; finish(); }; return; }
        if (st === "paused" && run.why === "limit") { run.state = "error"; run.text = "Endlosschleife? Abgebrochen."; }
        finish();
      };
      loop();
    }
  };
  // Meldung von Java (englisch): offen, wenn es keine deutsche Erklärung gibt; in der vereinfachten Sprache sonst zugeklappt
  function jmsg13(msg, offen) {
    var pre = '<pre class="jl-jmsg">' + esc(msg) + "</pre>";
    if (offen || !(window.JLAB && window.JLAB.einfach)) return '<div class="jl-jk">Meldung von Java:</div>' + pre;
    return '<details class="jl-orig"><summary>Meldung von Java (englisch)</summary>' + pre + "</details>";
  }
  function removeMethod(code, name) {
    var re = new RegExp("(\\n[ \\t]*(?:(?:public|private|protected|static|final)\\s+)*[\\w<>\\[\\],]+\\s+" + name + "\\s*\\([^)]*\\)\\s*(?:throws[^{]*)?\\{)"), m = re.exec(code);
    if (!m) return code;
    var i = m.index + m[0].length, d = 1;
    while (i < code.length && d > 0) { if (code[i] === "{") d++; else if (code[i] === "}") d--; i++; }
    return code.slice(0, m.index) + "\n" + code.slice(i);
  }
  // ---- Quelltext zerlegen und zusammenführen (für Projektstände aus mehreren Code-Stücken) ----
  // Strings, Zeichen und Kommentare durch Leerzeichen ersetzen (gleiche Länge), damit Klammern sicher zählen
  function mask(code) {
    return code.replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, function (m) { return m.replace(/[^\n]/g, " "); });
  }
  function closeOf(mk, open) { var d = 0; for (var i = open; i < mk.length; i++) { if (mk[i] === "{") d++; else if (mk[i] === "}") { d--; if (!d) return i; } } return -1; }
  // oberste Ebene: import-Zeilen, Klassen und der Rest (z. B. einzelne Methoden oder Anweisungen)
  function splitClasses(code) {
    var mk = mask(code), out = { imports: [], classes: [], rest: "" }, i = 0, depth = 0, rest = [];
    var decl = /^(?:(?:public|private|protected|abstract|final|static)\s+)*(?:class|interface)\s+([A-Z]\w*)[^{]*\{/;
    while (i < code.length) {
      if (depth === 0 && (i === 0 || /[\s;}]/.test(mk[i - 1])) && /\S/.test(mk[i])) {
        var tail = mk.slice(i), m = decl.exec(tail), im = /^import\s+[\w.*]+\s*;/.exec(tail);
        if (im) { out.imports.push(code.substr(i, im[0].length)); i += im[0].length; continue; }
        if (m) {
          var end = closeOf(mk, i + m[0].length - 1); if (end < 0) end = code.length - 1;
          var ls = code.lastIndexOf("\n", i) + 1;
          out.classes.push({ name: m[1], code: code.slice(ls, end + 1) });
          i = end + 1; continue;
        }
      }
      if (mk[i] === "{") depth++; else if (mk[i] === "}") depth--;
      rest.push(code[i]); i++;
    }
    out.rest = rest.join("");
    return out;
  }
  // Namen der Methoden und Konstruktoren, die ein Code-Stück definiert
  function methodNames(code) {
    var mk = mask(code), names = [], re = /(?:^|[;}\s])(?:(?:public|private|protected|static|final|abstract)\s+)*(?:([\w<>\[\],]+)\s+)?(\w+)\s*\([^)]*\)\s*(?:throws\s+[\w,\s]+)?\{/g, m, d = 0, last = 0;
    while ((m = re.exec(mk))) {
      // nur auf oberster Ebene des Stücks
      for (; last < m.index; last++) { if (mk[last] === "{") d++; else if (mk[last] === "}") d--; }
      if (d === 0 && !/^(if|for|while|switch|catch|synchronized|else|return|new)$/.test(m[2]) && (!m[1] || !/^(new|return|else)$/.test(m[1]))) names.push(m[2]);
    }
    return names;
  }
  // ---- Version 12: Mitglieder einer Klasse (Attribute, Methoden, Konstruktoren) auf oberster Ebene ----
  function members(code) {
    var mk = mask(code), open = mk.indexOf("{"), close = open < 0 ? -1 : closeOf(mk, open), out = [];
    if (open < 0 || close < 0) return { list: out, open: open, close: close };
    var i = open + 1, d = 0, start = i;
    for (; i < close; i++) {
      var ch = mk[i];
      if (ch === "{") d++;
      else if (ch === "}") { d--; if (d === 0) { out.push({ s: start, e: i + 1 }); start = i + 1; } }
      else if (ch === ";" && d === 0) { out.push({ s: start, e: i + 1 }); start = i + 1; }
    }
    out.forEach(function (r) {
      var m = mk.slice(r.s, r.e), mm = /(\w+)\s*\([^)]*\)\s*(?:throws[^{]*)?\{/.exec(m), head = m.split(/[{=;]/)[0];
      if (mm && !/=/.test(head)) { r.kind = "m"; r.name = mm[1]; }
      else { var fm = /(\w+)\s*(?:=|;)/.exec(m.replace(/^\s*@\w+/, "")); r.kind = "f"; r.name = fm ? fm[1] : ""; r.isField = /\S/.test(m) && !!fm; }
      r.text = code.slice(r.s, r.e);
    });
    return { list: out.filter(function (r) { return r.name && (r.kind === "m" || r.isField); }), open: open, close: close };
  }
  // Neue Fassung einer Klasse übernehmen, aber Attribute und Methoden der alten Fassung behalten,
  // die in der neuen fehlen (so wie Lernende ihre Klasse in BlueJ Schritt für Schritt erweitern).
  function mergeClass(oldCode, newCode) {
    var o = members(oldCode), n = members(newCode); if (n.open < 0 || o.open < 0) return newCode;
    var have = {}; n.list.forEach(function (r) { have[r.kind + ":" + r.name] = 1; });
    var miss = o.list.filter(function (r) { return !have[r.kind + ":" + r.name]; });
    if (!miss.length) return newCode;
    var fields = miss.filter(function (r) { return r.kind === "f"; }), meths = miss.filter(function (r) { return r.kind === "m"; });
    var code = newCode;
    if (meths.length) {
      var cut = members(code).close;
      code = code.slice(0, cut).replace(/\s+$/, "") + "\n" + meths.map(function (r) { return "\n" + r.text.replace(/^\s*\n/, "").replace(/\s+$/, ""); }).join("\n") + "\n}" + code.slice(cut + 1);
    }
    if (fields.length) {
      var nn = members(code), lastF = nn.list.filter(function (r) { return r.kind === "f"; }).pop(), at = lastF ? lastF.e : nn.open + 1;
      code = code.slice(0, at) + fields.map(function (r) { return "\n" + r.text.replace(/^\s*\n/, "").replace(/\s+$/, ""); }).join("") + (lastF ? "" : "\n") + code.slice(at);
    }
    return code;
  }
  // Methoden-Stück in eine Klasse einsetzen; gleichnamige Methoden werden ersetzt
  // Einrückung nach Klammertiefe neu setzen (4 Leerzeichen je Ebene, wie in BlueJ)
  function reindent(code, base) {
    var mk = mask(code).split("\n"), src = code.split("\n"), d = base || 0;
    return src.map(function (line, i) {
      var t = line.trim(), mt = mk[i].trim(); if (!t) return "";
      var lead = /^\}/.test(mt) ? 1 : 0, ind = Math.max(0, d - lead);
      d += (mt.match(/\{/g) || []).length - (mt.match(/\}/g) || []).length;
      return new Array(ind * 4 + 1).join(" ") + t;
    }).join("\n");
  }
  function mergeInto(classCode, snip) {
    var hc = classCode; methodNames(snip).forEach(function (n) { hc = removeMethod(hc, n); });
    var cut = hc.lastIndexOf("}");
    var out = hc.slice(0, cut).replace(/\s+$/, "") + "\n\n" + reindent(snip.replace(/^\n+|\s+$/g, ""), 1) + "\n}\n";
    return out.replace(/\n[ \t]*\n([ \t]*\n)+/g, "\n\n");
  }
  // Version 12: Methoden eines Stücks an ihrer Stelle in der Klasse ersetzen (für den Lösungsvergleich: gleiche Reihenfolge wie im Code-Fenster).
  // Nicht vorhandene Methoden kommen wie bei mergeInto ans Ende.
  function methodSpan(code, name) {
    var mk = mask(code), re = new RegExp("(^|\\n)([ \\t]*)(?:(?:public|private|protected|static|final|abstract)\\s+)*[\\w<>\\[\\],]+\\s+" + name + "\\s*\\([^)]*\\)\\s*(?:throws[^{]*)?\\{"), m = re.exec(mk);
    if (!m) return null;
    var open = m.index + m[0].length - 1, e = closeOf(mk, open);
    return e < 0 ? null : { s: m.index + m[1].length, e: e + 1, ind: m[2] };
  }
  function replaceInPlace(classCode, snip) {
    var hc = classCode, add = [];
    methodNames(snip).forEach(function (n) {
      var a = methodSpan(snip, n); if (!a) return;
      var txt = snip.slice(a.s, a.e), b = methodSpan(hc, n);
      if (!b) { add.push(txt); return; }
      hc = hc.slice(0, b.s) + reindent(txt, Math.round(b.ind.replace(/\t/g, "    ").length / 4)) + hc.slice(b.e);
    });
    return add.length ? mergeInto(hc, add.join("\n\n")) : hc;
  }
  // Zu welcher Klasse gehört ein Methoden-Stück? Konstruktorname, sonst die meisten benutzten Attribute und Methoden
  function hostFor(snip, classes) {
    var names = Object.keys(classes), best = null, bestN = 0, mk = mask(snip);
    methodNames(snip).forEach(function (n) { if (!best && names.indexOf(n) >= 0) best = n; });
    if (best) return best;
    // Parameter und lokale Variablen verdecken Attribute gleichen Namens
    var own = {}, dm, dre = /\b[\w<>\[\]]+\s+(\w+)\s*(?=[=;,)]|:)/g;
    while ((dm = dre.exec(mk))) if (!/^(return|new|else|throw|case|instanceof)$/.test(mk.slice(dm.index).split(/\s/)[0])) own[dm[1]] = 1;
    var defined = methodNames(snip);
    names.forEach(function (n) {
      var code = mask(classes[n]), fields = [], meths = [], re = /(?:private|protected|public)\s+(?:static\s+)?(?:final\s+)?[\w<>\[\],]+\s+(\w+)\s*[;=]/g, m;
      while ((m = re.exec(code))) fields.push(m[1]);
      methodNames(classes[n].replace(/^[\s\S]*?\{/, "").replace(/\}\s*$/, "")).forEach(function (x) { if (defined.indexOf(x) < 0) meths.push(x); });
      var cnt = 0;
      fields.forEach(function (f) { if (new RegExp("this\\s*\\.\\s*" + f + "\\b").test(mk) || (!own[f] && new RegExp("(^|[^.\\w])" + f + "\\b").test(mk))) cnt += 2; });
      meths.forEach(function (x) { if (new RegExp("(^|[^.\\w])" + x + "\\s*\\(").test(mk)) cnt += 1; });
      if (/static\s+void\s+main/.test(code)) cnt -= 5;
      if (cnt > bestN) { bestN = cnt; best = n; }
    });
    return best;
  }
  /* ---------- Version 12: Fenster (Swing) und Klicks ----------
     Das Programm meldet jede Änderung über io.gui; gezeichnet wird das ganze Fenster neu (Fokus und Cursor bleiben).
     Nach main bleibt das Fenster offen. Ein Klick startet actionPerformed als eigenen Ablauf (JAVA.fire). */
  function wTxt(v) { return v === null || v === undefined ? "null" : J.isS(v) ? J.sv(v) : typeof v === "object" ? (v.cls || "Objekt") : String(v); }
  Lab.prototype.guiOpen = function () { var m = this.guiM; return !!(m && (m.frames || []).some(function (f) { return f.g && f.g.vis; })); };
  Lab.prototype.guiClose = function (silent) {
    var w = this.root.querySelector(".jl-winw"); if (w) { w.hidden = true; w.innerHTML = ""; }
    if (this.guiM) { (this.guiM.frames || []).forEach(function (f) { if (f.g) f.g.vis = false; }); this.guiM.frames = []; }
    this.guiM = null; this.root.classList.remove("jl-haswin");
    if (!this.run) this.ui(false);
  };
  Lab.prototype.guiDraw = function (m) {
    var w = this.root.querySelector(".jl-winw"); if (!w) return;
    this.guiM = m;
    var frames = (m.frames || []).filter(function (f) { return f.g && f.g.vis; }), self = this;
    if (!frames.length) { w.hidden = true; w.innerHTML = ""; this.root.classList.remove("jl-haswin"); return; }
    var ae = document.activeElement, foc = ae && w.contains(ae) && ae.dataset ? ae.dataset.oid : null, ss = null, se = null;
    if (foc && ae.tagName === "INPUT") { ss = ae.selectionStart; se = ae.selectionEnd; }
    w.hidden = false; this.root.classList.add("jl-haswin");
    w.innerHTML = frames.map(function (f) { return self.guiFrame(f); }).join("");
    if (foc) { var el = w.querySelector('[data-oid="' + foc + '"]'); if (el) { el.focus(); if (ss !== null && el.setSelectionRange) try { el.setSelectionRange(ss, se); } catch (e) { /* */ } } }
    if (!this.guiWired) {
      this.guiWired = true;
      w.addEventListener("input", function (e) { var el = e.target.closest(".jw-f"); if (!el || !self.guiM) return; var o = self.guiM.guiObjs && self.guiM.guiObjs[el.dataset.oid]; if (o) o.g.text = el.value; });
      w.addEventListener("change", function (e) {
        var el = e.target.closest(".jw-c"); if (!el || !self.guiM) return; var o = self.guiM.guiObjs && self.guiM.guiObjs[el.dataset.oid]; if (!o) return;
        o.g.sel = el.selectedIndex; if (o.g.ls.length) self.guiFire(o);
      });
      w.addEventListener("keydown", function (e) {
        // Enter im Textfeld löst wie in Java die ActionListener des Feldes aus
        var el = e.target.closest(".jw-f"); if (!el || e.key !== "Enter" || !self.guiM) return; var o = self.guiM.guiObjs && self.guiM.guiObjs[el.dataset.oid];
        if (o && o.g.ls.length) { e.preventDefault(); o.g.text = el.value; self.guiFire(o); }
      });
    }
  };
  Lab.prototype.guiFrame = function (f) {
    var g = f.g, W = g.w > 0 ? Math.min(g.w, 960) : 0, H = g.h > 0 ? g.h : 0;
    return '<div class="jw" style="' + (W && !g.packed ? "width:" + W + "px" : "") + '"><div class="jw-t"><span class="jw-ic" aria-hidden="true">☕</span><span class="jw-tt">' + esc(g.title) + '</span><span class="jw-sp"></span>' +
      '<span class="jw-bt" aria-hidden="true">–</span><span class="jw-bt" aria-hidden="true">☐</span><button class="jw-x" data-jl="wclose" data-oid="' + f.id + '" title="Fenster schließen">✕</button></div>' +
      '<div class="jw-body"' + (H && !g.packed ? ' style="height:' + Math.max(40, H - 34) + 'px"' : "") + ">" + this.guiBox(f) + "</div></div>";
  };
  Lab.prototype.guiBox = function (c) {
    var g = c.g, self = this, lay = g.lay && g.lay.lay ? g.lay.lay : null;
    var kids = g.kids.filter(function (k) { return k.g && k.g.vis; });
    var kind = lay ? lay.k : g.kind === "JFrame" ? "border" : "flow";
    if (kind === "border") {
      // ohne setLayout legt ein JFrame jeden Teil in die Mitte: sichtbar bleibt nur der zuletzt hinzugefügte (wie in Java)
      var last = kids[kids.length - 1];
      return '<div class="jw-lay jw-border">' + (last ? this.guiComp(last, true) : "") + "</div>";
    }
    if (kind === "grid") {
      var n = Math.max(1, kids.length), rows = lay.rows > 0 ? lay.rows : Math.ceil(n / Math.max(1, lay.cols)), cols = lay.rows > 0 ? Math.ceil(n / lay.rows) : lay.cols;
      return '<div class="jw-lay jw-grid" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr));grid-template-rows:repeat(' + rows + ',minmax(0,1fr));gap:' + (lay.vg || 0) + "px " + (lay.hg || 0) + 'px">' +
        kids.map(function (k) { return self.guiComp(k, true); }).join("") + "</div>";
    }
    return '<div class="jw-lay jw-flow">' + kids.map(function (k) { return self.guiComp(k, false); }).join("") + "</div>";
  };
  Lab.prototype.guiComp = function (o, fill) {
    var g = o.g, id = o.id, dis = g.en ? "" : " disabled";
    switch (g.kind) {
      case "JLabel": return '<span class="jw-l' + (fill ? " fill" : "") + '" data-oid="' + id + '">' + (g.text ? esc(g.text) : "") + "</span>";
      case "JTextField": return '<input class="jw-f' + (fill ? " fill" : "") + '" data-oid="' + id + '" value="' + esc(g.text) + '"' + (g.edit ? "" : " readonly") + dis + (!fill ? ' style="width:' + (g.cols > 0 ? g.cols * 11 + 12 : 40) + 'px"' : "") + ' autocomplete="off" spellcheck="false">';
      case "JButton": return '<button class="jw-b' + (fill ? " fill" : "") + '" data-jl="wclick" data-oid="' + id + '"' + dis + ">" + esc(g.text || " ") + "</button>";
      case "JComboBox": return '<select class="jw-c' + (fill ? " fill" : "") + '" data-oid="' + id + '"' + dis + ">" + g.items.map(function (x, i) { return "<option" + (i === g.sel ? " selected" : "") + ">" + esc(wTxt(x)) + "</option>"; }).join("") + "</select>";
      default: return '<div class="jw-p' + (fill ? " fill" : "") + '" data-oid="' + id + '">' + this.guiBox(o) + "</div>";
    }
  };
  Lab.prototype.guiFire = function (o) {
    if (this.run) { this.status("Das Programm ist noch beschäftigt – einen Moment."); return; }
    var m = this.guiM; if (!m || !o) return;
    this.clearMarks("err"); this.msg(null);
    this.run = J.fire(m, o); this.runM = m; this.dbg = false; this.outRun = 0; this.outWarned = false;
    this.ui(true); this.status("reagiert auf den Klick …");
    this.pump("run");
  };
  Lab.prototype.a_wclick = function (b) { var m = this.guiM; if (!m || !m.guiObjs) return; var o = m.guiObjs[b.dataset.oid]; if (o && o.g.en) this.guiFire(o); };
  Lab.prototype.a_wclose = function () {
    var m = this.guiM; if (!m) return;
    if (this.run) { this.run.stop(); this.run = null; }
    this.out("✕ Fenster geschlossen – das Programm ist beendet.\n", "sys");
    this.guiClose(true); this.closeDialog(); this.root.querySelector(".jl-inrow").hidden = true; this.ui(false); this.status("beendet");
  };
  // Nach main oder nach einem Klick: Fenster offen? Dann wartet das Programm auf den nächsten Klick.
  var origFinish = Lab.prototype.finish;
  Lab.prototype.finish = function (note) {
    var m = this.runM, open = m && !m.exited && this.guiOpen(), ev = this.run && this.run.opts && this.run.opts.thread === "AWT-EventQueue-0";
    if (m && m.exited && this.guiM) { this.guiClose(true); return origFinish.call(this, note); }
    if (!open) return origFinish.call(this, ev && note ? "✓ Programm beendet." : note);
    var wasMain = !ev && note;
    origFinish.call(this, null);
    if (wasMain) this.out("✓ main ist fertig. Das Fenster bleibt offen und wartet auf Ihre Klicks.\n", "sys");
    this.ui(false); this.status("Fenster offen – wartet auf Klicks");
    if (this.o.onRun) this.o.onRun(this.root.querySelector(".jl-out").textContent);
  };
  var origUi = Lab.prototype.ui;
  Lab.prototype.ui = function (running) {
    origUi.call(this, running);
    var st = this.root.querySelector('[data-jl="stop"]'); if (st && !running && this.guiOpen()) st.hidden = false;
  };
  function alertIn(w, t) { var p = w.querySelector(".jl-form .jl-dim"); if (p) { p.textContent = "⚠️ " + t; p.style.color = "#b42318"; } }
  // Eingaben bei wartender Direkteingabe weiterreichen
  var origPump = Lab.prototype.pump;
  Lab.prototype.pump = function (mode) {
    if (this.padWait && this.run) { var run = this.run, st = run.go("run", 20000), self = this; if (st === "ready") { setTimeout(function () { self.pump(mode); }, 0); return; } if (st === "input") { var row = this.root.querySelector(".jl-inrow"); row.hidden = false; row.querySelector("input").focus(); return; } if (st === "dialog") { this.dialog(run.dlg); return; } var f = this.padWait; this.padWait = null; f(); return; }
    return origPump.call(this, mode);
  };

  window.JLAB = {
    mount: function (el, opts) { var lab = new Lab(el, opts || {}); el.__jlab = lab; return lab; },
    hl: hl, mask: mask, removeMethod: removeMethod, members: members, mergeClass: mergeClass, reindent: reindent, splitClasses: splitClasses, methodNames: methodNames, mergeInto: mergeInto, replaceInPlace: replaceInPlace, hostFor: hostFor,
    // 21.12.2026: Ein Beispielprogramm ohne sichtbare Oberfläche Schritt für Schritt ausführen und jeden Halt festhalten.
    // Ergebnis passt zur Schritt-Animation (kind "java"): files, steps [{ f, l, xh, objs, outs }]
    trace: function (files, main, max) {
      var div = document.createElement("div"), lab = new Lab(div, { files: files.map(function (f) { return { name: f.name, code: f.code, ro: true }; }), main: main, bench: false, objView: false });
      var carry = "", steps = [], m, guard = 0, inp = (arguments[3] || []).slice(); max = max || 60;
      lab.start(true);
      while (lab.run && guard++ < 400 && steps.length < max) {
        if (lab.run.state === "input" && inp.length) { div.querySelector(".jl-in").value = inp.shift(); lab.newStep = true; lab.a_send(); continue; }
        if (lab.run.state === "input" || lab.run.state === "dialog") break;
        m = lab.run.m; var top = m.stack[m.stack.length - 1]; if (!top) { lab.step("into"); continue; }
        var pos = lab.mapLine(top.file, top.line), fi = -1;
        files.forEach(function (f, i) { if (f.name === pos.file) fi = i; });
        // Halt auf dem Methodenkopf überspringen: Die Erklärung „springt in …“ wandert zum ersten Befehl der Methode
        var lt = lab.lineText(pos).trim();
        if (/\)\s*\{?\s*$/.test(lt) && !/;/.test(lt) && !/^(}\s*)?(if|else|while|for|switch|catch|do)\b/.test(lt) && /^(public|private|protected|static|abstract|final|\w)/.test(lt) && steps.length) {
          carry = (carry || "") + lab.capHtml.replace(/<p><span class="jl-nx">[\s\S]*?<\/span><\/p>/g, "");
          lab.step("into"); continue;
        }
        if (carry) { lab.capHtml = carry + lab.capHtml.replace(/<p><b>Zeile \d+ ist ausgeführt\.<\/b><\/p>/, ""); carry = ""; }
        var mo = lab.memObjs(m), old = steps.length ? steps[steps.length - 1].objs : [];
        var val = function (v, t) {
          if (v && typeof v === "object" && !J.isS(v)) {
            var k = mo.objs.indexOf(v); if (k >= 0) return "→ " + mo.names[k];
            if (v.cls === "ArrayList" && v.list) return "[" + v.list.map(function (x) { return val(x, ""); }).join(", ") + "]";
            if (v.arr && v.a.length <= 12) return "{" + v.a.map(function (x) { return val(x, v.t.slice(0, -2)); }).join(", ") + "}";
          }
          return J.show(m, v, t);
        };
        var vars = top.name === "<clinit>" ? [] : lab.run.vars(m.stack.length - 1).map(function (v) { return [v.name, val(v.v, v.t)]; });
        var pv = steps.length ? steps[steps.length - 1] : null;
        var objs = mo.objs.map(function (o, i) {
          var at = J.fieldsOf(m, o).map(function (f) { return [f.name, val(f.v, f.t)]; });
          var prev = old.filter(function (x) { return x.ref === o; })[0];
          return { ref: o, name: mo.names[i], cls: o.cls, attrs: at, on: top.self === o, neu: !prev, ch: prev ? at.filter(function (a, k) { return !prev.attrs[k] || prev.attrs[k][1] !== a[1]; }).map(function (a) { return a[0]; }) : [] };
        });
        var outs = (div.querySelector(".jl-out").textContent || "").split("\n").filter(function (x) { return x && x.indexOf("▶ ") !== 0 && x.indexOf("✓ ") !== 0; });
        var fn = top.cls === top.name || top.name === "<init>" ? "Konstruktor " + top.cls : top.name + "()";
        if (fi >= 0) steps.push({ f: fi, l: pos.line - 1, xh: lab.capHtml.replace(/ Mit ↘ Hinein sehen Sie, was darin passiert\./g, ""), objs: objs, outs: outs, fn: fn, vars: vars,
          vch: pv && pv.fn === fn ? vars.filter(function (v) { var o = pv.vars.filter(function (x) { return x[0] === v[0]; })[0]; return !o || o[1] !== v[1]; }).map(function (v) { return v[0]; }) : [] });
        lab.step("into");
      }
      var outsEnd = (div.querySelector(".jl-out").textContent || "").split("\n").filter(function (x) { return x && x.indexOf("▶ ") !== 0 && x.indexOf("✓ ") !== 0; });
      if (lab.run) lab.a_stop(true);
      else if (steps.length) { var L = steps[steps.length - 1]; steps.push({ f: L.f, l: -1, xh: "<p><b>Das Programm ist fertig.</b></p>", objs: L.objs.map(function (o) { return Object.assign({}, o, { on: false, neu: false, ch: [] }); }), outs: outsEnd }); }
      steps.forEach(function (s) { s.objs.forEach(function (o) { delete o.ref; }); if (!s.vars) { s.vars = []; s.vch = []; } });
      return { steps: steps };
    },
    // ohne Oberfläche übersetzen (z. B. um zu prüfen, ob ein Beispiel lauffähig ist)
    compileFiles: function (files) {
      var o = { files: files.map(function (f) { return { name: f.name, code: f.code || "", wrap: f.wrap || null }; }) };
      try { return J.compile(Lab.prototype.wrapFiles.call(o)); } catch (e) { return { ok: false, errors: [] }; }
    }
  };
})();
