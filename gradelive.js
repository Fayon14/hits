const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text())});
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 await p.evaluate(()=>localStorage.setItem('hits_auth',JSON.stringify({name:'grv27a',token:'uc3teyhdk2razsjgqfvtbdkcvmpp',sec:'x'})));
 await p.reload({waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 // mail day if due
 const md=await p.evaluate(async()=>{try{const j=await api('/api/mailday','POST');return JSON.stringify(j).slice(0,120)}catch(e){return 'ERR '+e.message}});
 console.log('mailday:',md);
 await click(p,"[data-v='binder']");await new Promise(r=>setTimeout(r,1000));
 await p.screenshot({path:'shot_v27_binder.png'});
 const worth=await p.evaluate(()=>{const w=document.querySelector('#worthline');return w?w.textContent:'no worthline'});
 console.log('binder worth:',worth);
 // value model spot check in page context
 const vals=await p.evaluate(()=>{const def=S.byId['bs03'];const out={};['BASE','FOIL','GOLD','LIM'].forEach(f=>{out[f]=cardValue(def,{i:def.id,f:f,n:1,g:0})});return JSON.stringify(out)});
 console.log('bs03 values:',vals);
 // grade an ungraded card
 const opened=await p.evaluate(()=>{const pks=document.querySelectorAll('.pocket');for(const pk of pks){const cd=pk.querySelector('.card');if(cd&&!pk.querySelector('.slab')){cd.click();return 'clicked '+cd.className}}return 'none'});
 console.log(opened);await new Promise(r=>setTimeout(r,900));
 await p.screenshot({path:'shot_v27_modal.png'});
 if(await p.evaluate(()=>!!document.querySelector('#grd'))){
  await click(p,'#grd');await new Promise(r=>setTimeout(r,1500));
  const st=await p.evaluate(()=>{const s=document.querySelector('#pstage');return s?s.textContent.slice(0,60):'no press modal'});
  console.log('press stage:',st);
  await p.screenshot({path:'shot_v27_press.png'});
  await new Promise(r=>setTimeout(r,16000));
  await p.screenshot({path:'shot_v27_graded.png'});
  const after=await p.evaluate(()=>{const s=document.querySelector('#pstage');const slab=document.querySelector('.pocket .slab b');const t=document.querySelector('.tag');return JSON.stringify({stage:s?s.textContent.slice(0,50):'gone',slab:slab?slab.textContent:null,credit:t?t.textContent:'?'})});
  console.log('after grade:',after);
 } else console.log('NO #grd button');
 console.log('errors:',JSON.stringify(errs));
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
