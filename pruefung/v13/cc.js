// Kontrast-Verstöße je Farbpaar zusammenfassen: node cc.js PAKET...
const {chromium}=require('playwright'); const API=require('./api.js'); const fs=require('fs');
const AXE=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{ const PK=process.env.PK||'/tmp/pk2'; const b=await chromium.launch({args:['--allow-file-access-from-files']}); const agg={};
 for(const p of process.argv.slice(2)){ const ctx=await b.newContext({viewport:{width:1536,height:864}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); await pg.goto('file://'+PK+'/'+p+'/index.html'); await pg.waitForTimeout(1500);
  if(process.env.PREFS) await require('./prefs.js')(pg, JSON.parse(process.env.PREFS));
  await pg.evaluate(()=>{document.querySelector('[data-act=tourzu]')?.click(); document.querySelectorAll('details').forEach(d=>d.open=true)}); await pg.waitForTimeout(400);
  await pg.addScriptTag({content:AXE});
  const r=await pg.evaluate(async()=>{const r=await axe.run(document,{runOnly:['color-contrast']}); return r.violations.flatMap(v=>v.nodes.map(n=>({t:n.target.join(' '),d:n.any[0]&&n.any[0].data})))});
  for(const x of r){ const k=x.d?(x.d.fgColor+' auf '+x.d.bgColor+' '+x.d.contrastRatio):'?'; agg[k]=agg[k]||{n:0,ex:[]}; agg[k].n++; if(agg[k].ex.length<3) agg[k].ex.push(p+' '+x.t.slice(0,110)); }
  await ctx.close(); }
 Object.entries(agg).sort((a,b)=>b[1].n-a[1].n).forEach(([k,v])=>console.log(v.n, k, '\n   '+v.ex.join('\n   '))); await b.close();})();
