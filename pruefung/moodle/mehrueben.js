// „Mehr üben“ in allen gebauten Paketen: Übungen da, „Neue Übungen“ und „Prüfen“ laufen, keine Fehler.
// Aufruf: node pruefung/moodle/mehrueben.js <Ordner mit entpackten Paketen, je Paket ein Unterordner> [Ordner der Durchklick-Fassung]
const { chromium } = require('playwright'),fs=require('fs');const API=require('../v13/api.js');
const path=require('path'),PK=path.resolve(process.argv[2]),KL=process.argv[3]&&path.resolve(process.argv[3]),mode=KL?'klick':'moodle';
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const ids=fs.readdirSync(PK).filter(x=>mode!=='klick'||x!=='12.1-BlueJ-Ecke');const jobs=ids.slice();let ok=0,tasks=0,feed=0,bad=0;
async function run(){let id;while(id=jobs.shift()){const c=await b.newContext({viewport:{width:1366,height:800}}),er=[];if(mode!=='klick')await c.addInitScript(API);await c.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));p.on('requestfailed',r=>er.push('fehlt '+r.url().split('/').slice(-2).join('/')));
await p.goto(mode==='klick'?'file://'+KL+'/index.html?u=3#'+id:'file://'+PK+'/'+id+'/index.html?u=3');await p.waitForTimeout(900);
const one=()=>p.evaluate(()=>{const cards=[...document.querySelectorAll('[id*="-U1"],[id*="-U2"],[id*="-U3"],[id*="-U4"]')].filter(e=>/-U\d$/.test(e.id));return {head:!!document.querySelector('[data-act="uneu"]'),n:cards.length,t:cards.map(x=>x.textContent).join('|')}});
const a=await one();let r='';
if(id!=='12.1-BlueJ-Ecke'){ if(!a.head||!a.n)r='kein Mehr üben '+JSON.stringify({h:a.head,n:a.n,hash:await p.evaluate(()=>location.hash)});else{
 await p.evaluate(()=>document.querySelector('[data-act="uneu"]').click());await p.waitForTimeout(300);const d=await one();if(!d.n)r='nach Neu leer';if(d.t===a.t)r+=' unverändert';tasks+=a.n+d.n;
 const k=await p.evaluate(()=>{let k=0;[...document.querySelectorAll('button')].filter(x=>/Prüfen/.test(x.textContent)&&x.closest('[id*="-U"]')).length;for(let i=1;i<4;i++){const e=[...document.querySelectorAll('[id$="-U'+i+'"]')][0];if(!e)continue;const q=[...e.querySelectorAll('button')].find(x=>/Prüfen/.test(x.textContent));if(q){q.click();k++}}return k});feed+=k;await p.waitForTimeout(200);if(!k)r+=' kein Prüfen-Knopf'}}
if(r||er.length){bad++;console.log(id,r,er.slice(0,3).join(' | '))}else ok++;await c.close()}}
await Promise.all([run(),run(),run()]);console.log(mode,'ok',ok,'Befunde',bad,'Übungen',tasks,'geprüft',feed);await b.close()})();
