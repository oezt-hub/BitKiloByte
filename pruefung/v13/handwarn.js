const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']}); const res=[]; let total=0;
 for(const p of fs.readdirSync(process.env.PK||'/tmp/pk').filter(x=>x.startsWith('12.1')&&!/BlueJ/.test(x))){
  const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); await pg.goto('file://'+(process.env.PK||'/tmp/pk')+'/'+p+'/index.html'); await pg.waitForTimeout(900);
  await pg.evaluate(()=>{document.querySelector('[data-act=tourzu]')?.click(); document.querySelectorAll('details').forEach(d=>d.open=true)}); await pg.waitForTimeout(300);
  const r=await pg.evaluate(async()=>{ const out=[]; const btns=[...document.querySelectorAll('button')].filter(x=>/Blöcke/.test(x.innerText)&&x.offsetParent);
    for(const bt of btns){ const host=bt.closest('.jl-host')||bt.closest('[id]'); const task=bt.closest('[id*="-A"],[id*="-B"],[id]'); bt.click(); await new Promise(r=>setTimeout(r,250));
      const w=[...host.querySelectorAll('*')].some(x=>x.children.length===0&&x.offsetParent&&/von Hand geändert/.test(x.textContent));
      out.push([task?task.id:'?', w]); } return out; });
  total+=r.length; r.filter(x=>x[1]).forEach(x=>res.push(x[0])); await ctx.close(); }
 console.log('Block-Aufgaben:', total, 'mit Warnung beim Start:', res.length, res.join(' ')); await b.close();})();
