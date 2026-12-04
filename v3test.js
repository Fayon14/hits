const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940,deviceScaleFactor:2}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await wait(1200);
 // register fresh account
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');
 await p.evaluate(()=>document.querySelector('#reg').click());
 await wait(2600);
 // counter screenshot
 await p.screenshot({path:'v3_counter.png'});
 // buy std pack -> rip stage
 await p.evaluate(()=>document.querySelector('#buypack').click());
 await wait(1500);
 await p.screenshot({path:'v3_pack.png'});
 // tap pack to rip
 await p.evaluate(()=>{const pk=document.querySelector('#pk');if(pk){pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}});
 await wait(1500);
 // reel should be gliding; capture mid-scroll
 const mid=await p.evaluate(()=>document.querySelector('#rst')?document.querySelector('#rst').style.transform:'NONE');
 console.log('strip transform mid:',mid);
 await p.screenshot({path:'v3_reel_mid.png'});
 // wait for first flip + a bit
 await wait(2500);
 await p.screenshot({path:'v3_reel_flip.png'});
 // skip rest
 await p.evaluate(()=>{const s=document.querySelector('#ripskip');if(s)s.click()});
 await wait(2000);
 await p.screenshot({path:'v3_reveal.png'});
 // end
 await p.evaluate(()=>{const d=document.querySelector('#donerip');if(d)d.click()});
 await wait(1600);
 // earn credit: restock then night via API
 const earned=await p.evaluate(async()=>{
  const j=async(u,m,b)=>{const r=await fetch(u,{method:m||'GET',headers:{'content-type':'application/json','authorization':'Bearer '+localStorage.getItem('hits_token')},body:b?JSON.stringify(b):undefined});return r.json()};
  const tokKey=Object.keys(localStorage).find(k=>/token|auth/i.test(k));
  const t=localStorage.getItem(tokKey);
  const api=async(u,m,b)=>{const r=await fetch(u,{method:m||'GET',headers:{'content-type':'application/json','authorization':'Bearer '+t},body:b?JSON.stringify(b):undefined});return r.json()};
  let out={tokKey,tokLen:t?t.length:0};
  await api('/api/job/start','POST',{id:'restock'});
  out.restockReady=Date.now()+35000;
  return out;
 });
 console.log('jobs:',JSON.stringify(earned));
 await wait(36000);
 await p.evaluate(async()=>{
  const t=localStorage.getItem(Object.keys(localStorage).find(k=>/token|auth/i.test(k)));
  const api=async(u,m,b)=>{const r=await fetch(u,{method:m||'GET',headers:{'content-type':'application/json','authorization':'Bearer '+t},body:b?JSON.stringify(b):undefined});return r.json()};
  window._j1=await api('/api/job/claim','POST',{});
  await api('/api/job/start','POST',{id:'night'});
 });
 await wait(46000);
 const after=await p.evaluate(async()=>{
  const t=localStorage.getItem(Object.keys(localStorage).find(k=>/token|auth/i.test(k)));
  const api=async(u,m,b)=>{const r=await fetch(u,{method:m||'GET',headers:{'content-type':'application/json','authorization':'Bearer '+t},body:b?JSON.stringify(b):undefined});return r.json()};
  const c=await api('/api/job/claim','POST',{});
  // reload state then buy vault
  location.reload();
  return c;
 });
 console.log('night claim:',JSON.stringify(after));
 await wait(3500);
 // login persisted? check credit + vault button
 const st=await p.evaluate(()=>({credit:window.S&&S.me?S.me.credit:'NOS',vaultBtn:!!document.querySelector('#buyvault')}));
 console.log('after jobs:',JSON.stringify(st));
 if(st.vaultBtn){
  const dis=await p.evaluate(()=>document.querySelector('#buyvault').disabled);
  console.log('vault disabled:',dis);
  if(!dis){
   await p.evaluate(()=>document.querySelector('#buyvault').click());
   await wait(1500);
   await p.evaluate(()=>{const pk=document.querySelector('#pk');if(pk)pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});
   await wait(1600);
   await p.screenshot({path:'v3_vault_reel.png'});
   await p.evaluate(()=>{const s=document.querySelector('#ripskip');if(s)s.click()});
   await wait(2200);
   const pulls=await p.evaluate(()=>(window.RIP&&RIP.seq?RIP.seq.map(x=>{const d=S.byId[x.i];return d.r+'/'+x.f}):'NORIP'));
   console.log('vault pulls:',JSON.stringify(pulls));
   await p.screenshot({path:'v3_vault_reveal.png'});
  }
 }
 // admin endpoint shape for non-admin
 const adm=await p.evaluate(async()=>{
  const t=localStorage.getItem(Object.keys(localStorage).find(k=>/token|auth/i.test(k)));
  const r=await fetch('/api/admin/panel',{headers:{'authorization':'Bearer '+t}});
  return r.status;
 });
 console.log('admin panel status (non-admin):',adm);
 console.log('PAGE ERRORS:',errs.length?errs.join(' | '):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
