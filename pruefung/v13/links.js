// PK=/tmp/pk node links.js – in jedem Paket (Basis/Standard/Experte) muss jeder Link auf eine Aufgabe dieser Lerneinheit sein Ziel finden.
// Zusätzlich: jede Aufgabe hat eine gültige Kennung (id = <Lerneinheit>-<Aufgabe>).
const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
const PK=process.env.PK||'/tmp/pk';
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']}); let bad=0, links=0;
 for(const p of fs.readdirSync(PK).filter(x=>new RegExp(process.env.ONLY||'.').test(x)).sort()){ const id=p.replace(/^WI-/,'');
  for(const n of [1,2,3]){
   const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
   await ctx.addInitScript(n=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}},n);
   const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
   await pg.goto('file://'+PK+'/'+p+'/index.html'); await pg.waitForTimeout(800);
   const bt=pg.locator(`[data-act=pref][data-k=n][data-v="${n}"]:visible`).first(); if(await bt.count()&&(await bt.getAttribute('aria-pressed'))!=='true'){await bt.click(); await pg.waitForTimeout(350);}
   const r=await pg.evaluate(id=>{document.querySelectorAll('details').forEach(d=>d.open=true);
     const own=h=>h.startsWith(id+'-');
     const hs=[...document.querySelectorAll('a[href^="#"],[data-to^="#"],[data-href^="#"]')].map(a=>(a.getAttribute('href')||a.dataset.to||a.dataset.href).slice(1)).filter(own);
     const miss=hs.filter(h=>!document.getElementById(h));
     const badId=[...document.querySelectorAll('.task[data-task]')].filter(t=>t.id!==id+'-'+t.dataset.task && !/^[A-Z]/.test(t.dataset.task)===false && !document.getElementById(id+'-'+t.dataset.task)).map(t=>t.dataset.task);
     return {n:hs.length, miss:[...new Set(miss)], badId};}, id);
   links+=r.n; if(r.miss.length||r.badId.length||errs.length){bad++; console.log(id,'Niveau',n,'fehlt:',r.miss.join(','),'Kennung:',r.badId.join(','),errs.slice(0,1).join(''));}
   await ctx.close(); }
 }
 console.log('Links geprüft:',links,' Auffällig:',bad); await b.close();})();
