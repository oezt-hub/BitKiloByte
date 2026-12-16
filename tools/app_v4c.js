  /* ---------- Version 4: Ergänzungen zu übernommenen Blättern ---------- */
  function applyErg(id, sh) {
    var e = (window.ERGAENZUNG || {})[id]; if (!e || sh._erg) return; sh._erg = 1;
    (e.info || []).forEach(function (x) { sh.info = sh.info || []; var i = typeof x.after === "number" ? Math.min(x.after + 1, sh.info.length) : sh.info.length; sh.info.splice(i, 0, x.sec); });
    (e.aufgaben || []).forEach(function (x) {
      sh.aufgaben = sh.aufgaben || []; var i = sh.aufgaben.length;
      if (x.first) i = 0; else sh.aufgaben.forEach(function (t, j) { if (t.id === x.after) i = j + 1; });
      sh.aufgaben.splice(i, 0, x.task);
    });
    (e.quiz || []).forEach(function (q) { sh.quiz = sh.quiz || []; sh.quiz.push(q); });
  }
  function applyDK(id, sh) {
    applyErg(id, sh);
    var d = dk(id); sh._id = id; if (d.tls) sh.situation = tri(d.tls);
    (sh.aufgaben || []).forEach(function (t) { if (!(t.hints || []).length) t.hints = autoHints(id, sh, t); });
  }
