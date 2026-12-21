// node hdr.js pkdir sid w h [shotname]
const {chromium}=require('playwright'); const API=require('./api.js');
(async()=>{ const [pk,sid,w,h,shot]=process.argv.slice(2); const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const ctx=await b.newContext({viewport:{width:+w,height:+h}}); await ctx.addInitScript(API);
 await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+pk+'/'+sid+'/index.html'); await pg.waitForTimeout(1200);
 const r=await pg.evaluate(()=>{const tb=document.getElementById('topbar'); const rows=[...tb.children].map(c=>c.className.split(' ')[0]+':'+Math.round(c.getBoundingClientRect().height)); const sec=document.querySelector('section.block'); return {tb:Math.round(tb.getBoundingClientRect().height), rows, secW: sec?Math.round(sec.getBoundingClientRect().width):0, zoom:getComputedStyle(document.documentElement).zoom}});
 console.log(w+'x'+h, JSON.stringify(r), errs.join('|')||'');
 if(shot){ await pg.screenshot({path:'shots/'+shot+'.png'}); }
 await b.close();})();
