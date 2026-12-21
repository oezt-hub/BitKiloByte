const {chromium}=require('playwright'); const API=require('./api.js');
(async()=>{ const [pk,w,h,sid,n,s]=process.argv.slice(2); const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const ctx=await b.newContext({viewport:{width:+w,height:+h}}); await ctx.addInitScript(API);
 await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
 const pg=await ctx.newPage(); await pg.goto('file://'+pk+'/'+(sid||'12.1-E05')+'/index.html'); await pg.waitForTimeout(1200);
 await require('./prefs.js')(pg, {n:+(n||1),s:+(s||1)});
 const all=await pg.locator('.term:visible').count(); let miss=[], off=[];
 for(let i=0;i<Math.min(all,40);i++){ const c=pg.locator('.term:visible').nth(i); await c.scrollIntoViewIfNeeded(); await c.hover(); await pg.waitForTimeout(80);
   const r=await pg.evaluate(el=>{const p=document.querySelector('.term-pop'); const a=el.getBoundingClientRect(); if(!p) return {term:el.dataset.term, pop:false}; const q=p.getBoundingClientRect(); return {term:el.dataset.term,pop:true, dy:Math.round(q.top-a.bottom), dx:Math.round(q.left-a.left), inView:q.top>=0&&q.bottom<=innerHeight}}, await c.elementHandle());
   if(!r.pop) miss.push(r.term); else if(!r.inView||Math.abs(r.dy)>30) off.push(r.term+' dy='+r.dy); await pg.mouse.move(1,1); }
 console.log(w, 'Begriffe:', all, 'ohne Erklärung:', [...new Set(miss)].join(', ')||'-', '| falsch platziert:', off.slice(0,5).join(', ')||'-', off.length); await b.close();})();
