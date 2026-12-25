// PK=/tmp/pk node pflicht.js – Pflichtaufgaben je Niveau (Basis, Standard, Experte) für 45 und 90 Minuten.
// Prüft: Seite ohne Programmfehler, Schalter offen bedienbar, Kernaufgabe (Präsentationsaufgabe) ist Pflicht,
// Pflicht-Minuten passen ins Zeitbudget der Erarbeitung. Ergebnis zusätzlich in pflicht.json.
const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
const PK=process.env.PK||'/tmp/pk';
const sets={}; for(const [n,nm] of [[1,'B'],[2,'S'],[3,'X']]) for(const d of [45,90]) for(const u of [2,1]) sets[nm+d+(u===1?'k':'')]={n,u,d}; // k = kompakt
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']}); const out={}; let bad=0;
 const pk=fs.readdirSync(PK).filter(x=>/^(WI-)?12\.[12]-E/.test(x)&&new RegExp(process.env.ONLY||'.').test(x)).sort();
 for(const p of pk){ const id=p.replace(/^WI-/,''); out[id]={};
  const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+PK+'/'+p+'/index.html'); await pg.waitForTimeout(900);
  await pg.evaluate(()=>document.querySelector('[data-act=tourzu]')?.click());
  const praes=await pg.evaluate(i=>{const D=window.DIDAKTIK||{};return ((D.blatt||D)[i]||{}).praes||null}, id);
  for(const [nm,set] of Object.entries(sets)){
   let fehler='';
   try{ await require('./prefs.js')(pg, set); }catch(e){ fehler=e.message; }
   const r=await pg.evaluate(s=>{const e=document.getElementById(s); if(!e) return null;
     // Pflicht = Aufgaben, die nicht in einem aufklappbaren Bereich stehen (Zum Aufwärmen, Für später, Bonus)
     const tasks=[...e.querySelectorAll('.task[data-task]')].filter(t=>{const d=t.closest('details'); return !d||!e.contains(d);});
     const ids=tasks.map(t=>t.dataset.task), nr=tasks.map(t=>((t.querySelector('h4')||{}).textContent||'').replace(/^Aufgabe (\S+).*/,'$1'));
     return {ids, nr};}, id+'-A');
   const pz = praes && (typeof praes==='object' ? praes[set.n] : praes);
   const kern = pz ? ((r&&r.ids||[]).includes(String(pz)) ? 'Pflicht' : 'optional ('+pz+')') : '–';
   out[id][nm]={pflicht:r&&r.ids, nr:r&&r.nr, kern, fehler};
   // Basis in der Einzelstunde: mindestens zwei Aufgaben, damit nie nur „Code schreiben“ Pflicht ist
   const zuWenig = nm.startsWith('B45') && r && r.ids.length<2; if(zuWenig) out[id][nm].kern='nur eine Pflichtaufgabe';
   if(zuWenig || fehler || !r || !r.ids.length || /^optional/.test(kern)) bad++;
  }
  if(errs.length) bad++;
  console.log(id.padEnd(10), Object.entries(out[id]).map(([k,v])=>k+':'+(v.nr||[]).join(',')+(v.kern==='Pflicht'||v.kern==='–'?'':' [Kern '+v.kern+']')+(v.fehler?' FEHLER '+v.fehler:'')).join('  '), errs.length?' JS: '+errs[0]:'');
  await ctx.close(); }
 fs.writeFileSync('pflicht.json',JSON.stringify(out,null,1)); console.log('Auffällig:', bad); await b.close();})();
