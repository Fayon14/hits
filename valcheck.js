const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,800));
 await p.type('#un','uiwalk7');await p.type('#pw','freshpass88');
 await click(p,'#log');await new Promise(r=>setTimeout(r,1800));
 await click(p,"[data-v='binder']");await new Promise(r=>setTimeout(r,1500));
 const cards=await p.evaluate(()=>{
  const out=[...document.querySelectorAll('.pocket, .binder-card, .cardel')].slice(0,12).map(e=>e.textContent.replace(/\s+/g,' ').trim().slice(0,60));
  const badges=[...document.querySelectorAll('.valbadge')].map(b=>b.textContent);
  const worth=document.querySelector('#worthline')?document.querySelector('#worthline').textContent:(document.querySelector('#bworth')?document.querySelector('#bworth').textContent:'?');
  // run the LIVE cardValue on representative samples
  const samp=[];
  const mk=(r,f,g,play)=>{const def={r:r,a:4,h:2,c:1,kw:''};const inst={f:f,g:g,n:500};try{return RAR[r]+' '+f+(g?' g'+g:'')+' = '+cardValue(def,inst)}catch(e){return 'ERR '+e.message}};
  samp.push(mk('C','BASE'));samp.push(mk('C','LIM',5));samp.push(mk('R','LIM',5));samp.push(mk('R','GOLD'));samp.push(mk('L','LIM'));samp.push(mk('L','GOLD',10));
  return JSON.stringify({worth:worth,badges:badges,samples:samp,ver:document.title});
 });
 console.log(cards);
 console.log('errors:',JSON.stringify(errs));
 await p.screenshot({path:'shot_val_binder.png'});
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
