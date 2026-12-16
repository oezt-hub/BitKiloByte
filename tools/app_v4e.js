  /* ---------- Version 4: Pflichtaufgaben nach Zeitbudget (Komplexität senken) ---------- */
  function taskPlan(sh) {
    var n = S.p.n, u = S.p.u, id = sh._id, pr = dk(id).praes, A = sh.aufgaben || [];
    var budget = Math.round((D45() ? 17 : mins(id, sh, "A")) * (u === 1 ? 0.75 : 0.85));
    var pf = [], bonus = [], warm = [], later = [], used = 0;
    var main = A.filter(function (t) { return t.tier !== "zusatz" && !(u === 1 && t.core === false && t.id !== pr); });
    A.forEach(function (t) { if (t.tier === "zusatz" && u === 3) bonus.push(t); });
    function tier(t) { return t.tier || "basis"; }
    // Reihenfolge der Auswahl: Präsentationsaufgabe zuerst, dann nach Niveau
    var prio = n === 1 ? ["basis", "standard"] : n === 2 ? ["standard", "basis"] : ["experte", "standard"];
    var pick = [];
    main.forEach(function (t) { if (t.id === pr && prio.indexOf(tier(t)) >= 0) pick.push(t); });
    prio.forEach(function (tr) { main.forEach(function (t) { if (tier(t) === tr && pick.indexOf(t) < 0) pick.push(t); }); });
    var chosen = [];
    pick.forEach(function (t) { var m = t.min || 8; if (!chosen.length || used + m <= budget || t.id === pr) { chosen.push(t); used += m; } });
    main.forEach(function (t) {
      if (chosen.indexOf(t) >= 0) { pf.push(t); return; }
      var tr = tier(t);
      if ((n === 2 && tr === "basis") || (n === 3 && tr === "basis")) { warm.push(t); return; }
      if (D45() && prio.indexOf(tr) >= 0) { later.push(t); return; }
      bonus.push(t);
    });
    return { pflicht: pf, bonus: bonus, warm: warm, later: later };
  }
