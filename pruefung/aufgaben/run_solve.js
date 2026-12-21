// node run_solve.js <Ordner mit entpackten Paketen> 12.1-E07,12.1-E08|alle right|wrong [Niveau 1-3]
// Node-Fassung von run_solve.py (Version 14): nutzt solve.js und den Knopf „Ausführen und prüfen“.
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
const API=fs.readFileSync(path.join(__dirname,'..','stud_all.py'),'utf8').split('API = """')[1].split('"""')[0];
const SOLVE=fs.readFileSync(path.join(__dirname,'solve.js'),'utf8');
(async()=>{ const [base, ids0, mode, niv]=process.argv.slice(2);
 const ids = ids0==='alle' ? fs.readdirSync(base).filter(x=>/^12\.[12]-E/.test(x)).sort() : ids0.split(',');
 const b=await chromium.launch({args:['--allow-file-access-from-files']}); let bad=0;
 for(const sid of ids){ const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
  await ctx.addInitScript(n=>{try{localStorage.setItem('bytebach-tour-gesehen','1'); if(n) localStorage.setItem('__niv',n)}catch(e){}}, niv||'');
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e).slice(0,200)));
  await pg.goto('file://'+base+'/'+sid+'/index.html'); await pg.waitForTimeout(900);
  if(niv){ const bt=pg.locator(`[data-act=pref][data-k=n][data-v="${niv}"]:visible`).first(); if(await bt.count()) { await bt.click(); await pg.waitForTimeout(400); } }
  let res; try{ res=await pg.evaluate(`(${SOLVE})(${JSON.stringify({sid,mode})})`); }catch(e){ res='ABBRUCH '+e.message; bad++; }
  if(errs.length) bad++;
  console.log('=====',sid,mode,niv||''); console.log(res); console.log('ERRS',JSON.stringify(errs)); await ctx.close(); }
 console.log('Pakete mit Programmfehlern oder Abbruch:',bad); await b.close(); })();
