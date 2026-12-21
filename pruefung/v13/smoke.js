// node smoke.js [w h] – alle Pakete laden, JS-Fehler sammeln
const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
(async()=>{ const PK=process.env.PK||'/tmp/pk2'; const [w,h]=[+(process.argv[2]||1536),+(process.argv[3]||864)];
 const b=await chromium.launch({args:['--allow-file-access-from-files']}); let bad=0;
 for(const p of fs.readdirSync(PK)){ const ctx=await b.newContext({viewport:{width:w,height:h}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
  await pg.goto('file://'+PK+'/'+p+'/index.html'); await pg.waitForTimeout(1300);
  const info=await pg.evaluate(()=>({tasks:document.querySelectorAll('.task').length, h:document.getElementById('topbar')?.offsetHeight, nrs:[...document.querySelectorAll('section[id$="-A"] .task-head h4')].map(x=>(x.textContent.match(/Aufgabe (\S+)/)||[])[1]).join(',')}));
  if(errs.length) bad++; console.log(p.padEnd(18), JSON.stringify(info), errs.slice(0,3).join(' | ')); await ctx.close(); }
 console.log('Pakete mit Fehlern:', bad); await b.close();})();
