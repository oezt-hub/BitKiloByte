const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
const sets={B45:{n:1,s:1,u:1,d:45},B90:{n:1,s:1,u:2,d:90}};
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']}); const out={};
 const pk=fs.readdirSync(process.env.PK||'/tmp/pk').filter(x=>!/BlueJ/.test(x));
 for(const p of pk){ out[p]={}; for(const [nm,set] of Object.entries(sets)){
  const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); await pg.goto('file://'+(process.env.PK||'/tmp/pk')+'/'+p+'/index.html'); await pg.waitForTimeout(900);
  await pg.evaluate(()=>document.querySelector('[data-act=tourzu]')?.click());
  await require('./prefs.js')(pg, set);
  out[p][nm]=await pg.evaluate(s=>{const e=document.getElementById(s); if(!e) return null; const t=e.innerText.split('\n').map(x=>x.trim()).filter(Boolean);
    const r=[]; let tier=''; for(const l of t){ if(/^(Für später|⭐ Bonusaufgaben|Hier geht es zu den Bonus)/.test(l)) break; if(/^(BASIS|STANDARD|EXPERTE)$/.test(l)) tier=l[0]; const m=l.match(/^Aufgabe (\S+) – (.*)/); if(m) r.push(tier+':'+m[1]); if(/Zum Aufwärmen/.test(l)) r.push('[Aufw]'); } return r.join(' ');}, p+'-A');
  await ctx.close(); }
  console.log(p.padEnd(11), 'B45:', (out[p].B45||'').padEnd(30), 'B90:', out[p].B90); }
 fs.writeFileSync('pflicht.json',JSON.stringify(out,null,1)); await b.close();})();
