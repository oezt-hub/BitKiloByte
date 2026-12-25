// PK=/tmp/pk2 node codeansicht.js [Niveau 1-3] – jede Code-Aufgabe mit Blöcken von der Startansicht auf „Code“ umschalten und
// prüfen: 1. Musterlösung getippt → „Alles richtig“, 2. halber Code → nicht richtig, 3. leere Blockansicht → Blöcke werden angemahnt.
// Anlass (25.12.2026): Richtiger Code wurde abgelehnt, weil die ausgeblendeten Blöcke mitgeprüft wurden. run_solve.js setzt das
// Antwortfeld direkt und umgeht den Wechsel der Ansicht, deshalb fiel es dort nicht auf.
const {chromium}=require('playwright'); const API=require('./api.js'); const setPrefs=require('./prefs.js'); const fs=require('fs');
const PK=process.env.PK||'/tmp/pk2', n=+(process.argv[2]||2);
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']}); const out=[]; let bad=0;
 const q=fs.readdirSync(PK).filter(x=>/^12\.1-[EA]\d/.test(x)).sort();
 const lauf=async id=>{ const ctx=await b.newContext({viewport:{width:1536,height:864}}); ctx.setDefaultTimeout(4000); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); pg.on('pageerror',e=>{bad++; out.push(id+' JS '+e.message)});
  await pg.goto('file://'+PK+'/'+id+'/index.html'); await pg.waitForTimeout(700); await setPrefs(pg,{n});
  await pg.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true)); await pg.waitForTimeout(400);
  const T=await pg.evaluate(id=>window.CONTENT[id].aufgaben.map(t=>{ const it=(t.items||[]).find(x=>x.type==='code'); if(!it) return null;
    const cs=(t.solution||[]).filter?t.solution.filter(b=>b.t==='code'):[], v=cs.filter(b=>/vollständig/.test(b.title||''));
    return [t.id, typeof it.solution==='string'?it.solution:(v.length?v:cs).map(b=>b.code).join('\n\n')]; }).filter(Boolean),id);
  for(const [tid,sol] of T){ const t=pg.locator(`.task[data-task="${tid}"]`).first(); if(!sol||!await t.count()) continue;
   const cb=t.locator('.jl-vw [data-v="c"]:visible'); if(!await cb.count()) continue;
   const bl=(await cb.getAttribute('aria-pressed'))!=='true';
   const pruefe=async()=>{ await t.locator('.cw13-check').click(); await pg.waitForTimeout(600);
     // Eingabedialoge und wartende Programme beenden
     const st=t.locator('[data-jl="stop"]:visible'); if(await st.count()) await st.first().click().catch(()=>{});
     const x=await t.locator('.console-slot').innerText(); return {ok:/Alles richtig/.test(x), bm:/bei den Bausteinen/.test(x), x}; };
   // Nach einem Übersetzungsfehler zeigt der Editor die betroffene, evtl. vorgegebene Datei: vor dem Tippen zurück zur ersten Datei
   const eigen=async()=>{ await t.evaluate(e=>{const x=e.querySelector('.jl-tab'); if(x) x.click();}); if(await cb.count()) await cb.click(); };
   try{ let r3=null; if(bl) r3=await pruefe();
    await cb.click(); await pg.waitForTimeout(100); const ta=t.locator('.jl-ta');
    await eigen(); await ta.fill(sol.slice(0,Math.floor(sol.length/2))); const r2=await pruefe();
    await eigen(); await ta.fill(sol); const r1=await pruefe();
    const f=[]; if(!r1.ok) f.push('Musterlösung abgelehnt: '+(r1.x.match(/✗ [^\n]*/g)||[]).slice(0,3).join(' / ')); if(r1.bm||r2.bm) f.push('Blockmeldung in der Code-Ansicht'); if(r2.ok) f.push('halber Code gilt als richtig'); if(r3&&r3.ok) f.push('leere Blöcke gelten als richtig');
    if(f.length) bad++; out.push(id+' '+tid+' Start='+(bl?'Blöcke':'Code')+' '+(f.length?'FEHLER '+f.join('; '):'ok'));
   }catch(e){ bad++; out.push(id+' '+tid+' ABBRUCH '+e.message.split('\n')[0].slice(0,100)); } }
  await ctx.close(); };
 await Promise.all([1,2,3,4].map(async()=>{ while(q.length) await lauf(q.shift()); }));
 console.log(out.sort().join('\n')); console.log('Niveau',n,'Aufgaben:',out.length,'Auffällig:',bad); await b.close(); })();
