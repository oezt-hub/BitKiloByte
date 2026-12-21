// Sprachhilfe je Aufgabe (vereinfacht) über alle Pakete: node aidaudit.js
const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
const PK=process.env.PK||'/tmp/pk2';
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']}); const rows=[];
 for(const sid of fs.readdirSync(PK)){ const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); await pg.goto('file://'+PK+'/'+sid+'/index.html'); await pg.waitForTimeout(900);
  await require('./prefs.js')(pg,{s:1,n:3,u:2});
  const r=await pg.evaluate(()=>[...document.querySelectorAll('.task')].map(t=>{ const a=t.querySelector('.aid.einfach'); if(!a) return null;
    const kind=[t.querySelector('.jl-host,.cw')?'code':'', t.querySelector('.gapcode')?'luecke':'', t.querySelector('.dd-zone')?'bausteine':'', t.querySelector('.bugs')?'fehlersuche':'', t.querySelector('.mc')?'auswahl':'', t.querySelector('textarea.ans:not(.mono), input.ans')?'text':'', t.querySelector('.sql-in')?'sql':''].filter(Boolean).join('+');
    return {id:t.id, h:(t.querySelector('.task-head h4')||{}).textContent, kind, tips:[...a.querySelectorAll(':scope > div:not(.wchips)')].map(d=>d.textContent.replace(/Satzanfänge:.*/,'').trim())}; }).filter(Boolean));
  r.forEach(x=>rows.push(x)); await ctx.close(); }
 fs.writeFileSync('/tmp/aidaudit.json', JSON.stringify(rows,null,1));
 const combo={}; rows.forEach(x=>x.tips.forEach(tp=>{ const k=x.kind+' ⟶ '+tp; combo[k]=combo[k]||[]; combo[k].push(x.id); }));
 Object.entries(combo).sort().forEach(([k,v])=>console.log(String(v.length).padStart(3), k.slice(0,190), '  z.B.', v[0]));
 await b.close(); })();
