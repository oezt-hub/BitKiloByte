/* SCORM-1.2-Anbindung für Moodle (Lernpaket).
   Läuft die Seite in Moodle, speichert sie den Lernstand dort und meldet Blitzcheck-Ergebnis und Exit-Ticket.
   Außerhalb von Moodle (GitHub-Version) tut dieses Modul nichts.

   Speicher: SCORM 1.2 erlaubt im Feld cmi.suspend_data nur 4096 Zeichen (Moodle-Standard, ohne Admin-Änderung).
   Deshalb wird der Lernstand komprimiert (eigenes LZW-Verfahren, 6 Bit je Zeichen) und, falls nötig,
   in Stücken von 250 Zeichen auf cmi.objectives.N.id fortgesetzt (diese Felder liest Moodle beim nächsten Start wieder ein).
   Aufbau von cmi.suspend_data:  "Z1:" + Anzahl der Zusatzstücke + "~" + Anfang der komprimierten Daten */
(function (global) {
  "use strict";
  var api = null, active = false, finished = false, lastCommit = 0, commitTimer = null, dirty = false;
  var LIMIT = 4096, CHUNK = 250, MAXCHUNKS = 60;

  function findAPI(win) {
    var tries = 0;
    while (win && tries < 12) {
      if (win.API) return win.API;
      if (win.parent && win.parent !== win) win = win.parent; else break;
      tries++;
    }
    return null;
  }

  /* ---------- Komprimierung (LZW mit wachsender Codebreite, Ausgabe in 64 Zeichen) ---------- */
  var KS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", KV = {};
  for (var ki = 0; ki < KS.length; ki++) KV[KS.charAt(ki)] = ki;
  function lzc(s) {
    if (s == null || s === "") return "";
    var dict = Object.create(null), toCreate = Object.create(null), w = "", c, wc, i;
    var enlargeIn = 2, dictSize = 3, numBits = 2, out = [], val = 0, pos = 0;
    function bit(b) { val = (val << 1) | b; if (pos === 5) { out.push(KS.charAt(val)); val = 0; pos = 0; } else pos++; }
    function bits(n, value) { for (var k = 0; k < n; k++) { bit(value & 1); value >>= 1; } }
    function emitW() {
      if (toCreate[w]) {
        var code = w.charCodeAt(0);
        if (code < 256) { bits(numBits, 0); bits(8, code); } else { bits(numBits, 1); bits(16, code); }
        enlargeIn--; if (enlargeIn === 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
        delete toCreate[w];
      } else bits(numBits, dict[w]);
      enlargeIn--; if (enlargeIn === 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
    }
    for (i = 0; i < s.length; i++) {
      c = s.charAt(i);
      if (!(c in dict)) { dict[c] = dictSize++; toCreate[c] = true; }
      wc = w + c;
      if (wc in dict) w = wc;
      else { emitW(); dict[wc] = dictSize++; w = c; }
    }
    if (w !== "") emitW();
    bits(numBits, 2);
    for (;;) { val = val << 1; if (pos === 5) { out.push(KS.charAt(val)); break; } pos++; }
    return out.join("");
  }
  function lzd(z) {
    if (!z) return "";
    var len = z.length, idx = 0, cur = KV[z.charAt(0)], mask = 32;
    if (cur === undefined) return null;
    function rd(n) {
      var r = 0, p = 1;
      for (var k = 0; k < n; k++) {
        if (idx >= len) throw new Error("kurz");
        if (cur & mask) r |= p;
        p <<= 1; mask >>= 1;
        if (mask === 0) { mask = 32; idx++; cur = idx < len ? KV[z.charAt(idx)] : 0; if (cur === undefined) throw new Error("zeichen"); }
      }
      return r;
    }
    var dict = [0, 1, 2], dictSize = 4, numBits = 3, enlargeIn = 4, w, entry, c, res = [];
    var first = rd(2);
    if (first === 2) return "";
    c = String.fromCharCode(rd(first === 0 ? 8 : 16));
    dict[3] = c; w = c; res.push(c);
    for (;;) {
      var code = rd(numBits);
      if (code === 0 || code === 1) {
        dict[dictSize++] = String.fromCharCode(rd(code === 0 ? 8 : 16)); code = dictSize - 1; enlargeIn--;
      } else if (code === 2) return res.join("");
      if (enlargeIn === 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
      if (dict[code] !== undefined && code < dictSize) entry = dict[code];
      else if (code === dictSize) entry = w + w.charAt(0);
      else return null;
      res.push(entry);
      dict[dictSize++] = w + entry.charAt(0);
      enlargeIn--; w = entry;
      if (enlargeIn === 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
    }
  }

  function doCommit() {
    if (!active) return;
    clearTimeout(commitTimer); commitTimer = null;
    try { api.LMSCommit(""); } catch (e) { /* Netz weg: beim nächsten Mal */ }
    lastCommit = Date.now(); dirty = false;
  }

  var SCORM = {
    LIMIT: LIMIT,
    _lzc: lzc, _lzd: lzd,
    onFlush: null,          // wird vor dem Beenden aufgerufen (die App speichert dann ihren letzten Stand)
    init: function () {
      try { api = findAPI(window) || (window.opener ? findAPI(window.opener) : null); } catch (e) { api = null; }
      if (!api) return false;
      active = String(api.LMSInitialize("")) === "true";
      if (active) {
        var st = api.LMSGetValue("cmi.core.lesson_status");
        if (st === "not attempted" || st === "") api.LMSSetValue("cmi.core.lesson_status", "incomplete");
        api.LMSSetValue("cmi.core.exit", "suspend");
        doCommit();
        window.addEventListener("pagehide", SCORM.finish);
        window.addEventListener("beforeunload", SCORM.finish);
        document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") SCORM.flush(); });
      }
      return active;
    },
    active: function () { return active; },
    get: function (key) { return active ? api.LMSGetValue(key) : ""; },
    set: function (key, val) { if (!active) return false; return String(api.LMSSetValue(key, String(val))) === "true"; },
    commit: function () { doCommit(); },
    /* Sammelt Änderungen und überträgt höchstens alle 10 Sekunden an Moodle (jede Übertragung ist eine Serveranfrage) */
    commitSoon: function () {
      if (!active) return;
      dirty = true;
      var wait = 10000 - (Date.now() - lastCommit);
      if (wait <= 0) doCommit();
      else if (!commitTimer) commitTimer = setTimeout(doCommit, wait);
    },
    flush: function () { if (!active) return; if (typeof SCORM.onFlush === "function") { try { SCORM.onFlush(); } catch (e) { /* weiter */ } } if (dirty || commitTimer) doCommit(); },
    mode: function () { return SCORM.get("cmi.core.lesson_mode") || "normal"; },
    studentId: function () { return SCORM.get("cmi.core.student_id") || ""; },
    studentName: function () {
      // Moodle liefert "Nachname, Vorname"
      var n = SCORM.get("cmi.core.student_name") || "";
      var parts = n.split(",");
      return (parts.length > 1 ? parts[1] : parts[0]).trim();
    },
    loadState: function () {
      var raw = SCORM.get("cmi.suspend_data");
      if (!raw) return null;
      try {
        if (raw.indexOf("Z1:") === 0) {
          var t = raw.indexOf("~"), n = parseInt(raw.slice(3, t), 10) || 0, z = raw.slice(t + 1);
          for (var i = 0; i < n; i++) z += SCORM.get("cmi.objectives." + i + ".id") || "";
          var json = lzd(z);
          return json ? JSON.parse(json) : null;
        }
        return JSON.parse(raw);
      } catch (e) { return null; }
    },
    /* Speichert ein Objekt. Antwort: { ok, laenge, grenze } – ok:false, wenn es auch komprimiert nicht passt. */
    saveState: function (obj) {
      if (!active) return { ok: false, laenge: 0, grenze: 0 };
      var z = lzc(JSON.stringify(obj)), grenze = LIMIT - 6 + MAXCHUNKS * CHUNK;
      if (z.length > grenze) return { ok: false, laenge: z.length, grenze: grenze };
      var n = 0, head;
      for (;;) { head = "Z1:" + n + "~"; var rest = z.length - (LIMIT - head.length); var need = rest > 0 ? Math.ceil(rest / CHUNK) : 0; if (need <= n) break; n = need; }
      var cut = LIMIT - head.length, ok = SCORM.set("cmi.suspend_data", head + z.slice(0, cut));
      for (var i = 0; i < n && ok; i++) ok = SCORM.set("cmi.objectives." + i + ".id", z.slice(cut + i * CHUNK, cut + (i + 1) * CHUNK));
      SCORM.commitSoon();
      return { ok: ok, laenge: z.length, grenze: grenze };
    },
    /* Blitzcheck: bewusst KEINE Punkte an Moodle (sonst stünde das Übungsergebnis als Note im Bewertungsbuch).
       Das Ergebnis geht mit dem Exit-Ticket an Moodle und steht dort im Bericht „Interaktionen“. */
    report: function () { SCORM.commitSoon(); },
    /* Exit-Ticket: einzelne Antworten als Interaktionen (im Moodle-Bericht „Interaktionen“ lesbar), Status „abgeschlossen“ */
    exitTicket: function (felder) {
      if (!active) return false;
      var n = parseInt(SCORM.get("cmi.interactions._count"), 10) || 0, ok = true, d = new Date();
      var zeit = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2) + ":" + ("0" + d.getSeconds()).slice(-2);
      felder.forEach(function (f) {
        var txt = String(f[1] || "–").replace(/\s+/g, " ").trim().slice(0, 250) || "–";
        ok = SCORM.set("cmi.interactions." + n + ".id", f[0]) && ok;
        SCORM.set("cmi.interactions." + n + ".type", "fill-in");
        SCORM.set("cmi.interactions." + n + ".time", zeit);
        ok = SCORM.set("cmi.interactions." + n + ".student_response", txt) && ok;
        n++;
      });
      SCORM.set("cmi.core.lesson_status", "completed");
      doCommit();
      return ok;
    },
    comment: function () { /* frühere Fassung: cmi.comments wird in Moodle angehängt, nicht ersetzt – nicht mehr benutzt */ },
    finish: function () {
      if (!active || finished) return;
      SCORM.flush();
      finished = true;
      try { api.LMSSetValue("cmi.core.exit", "suspend"); api.LMSCommit(""); api.LMSFinish(""); } catch (e) { /* ignorieren */ }
    }
  };
  global.SCORM = SCORM;
})(window);
