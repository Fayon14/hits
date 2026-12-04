const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940,deviceScaleFactor:2}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await wait(1200);
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');
 await p.evaluate(()=>document.querySelector('#log').click());
 await wait(2600);
 const TOKEN=await p.evaluate(()=>{const a=JSON.parse(localStorage.getItem('hits_auth')||'{}');return a.token||''});
 console.log('token len',TOKEN.length);
 const api=async(u,m,bd)=>p.evaluate(async(u,m,bd,tok)=>{
  const r=await fetch(u,{method:m||'GET',headers:{'content-type':'application/json','authorization':'Bearer '+tok},body:bd?JSON.stringify(bd):undefined});return r.json();
 },u,m,bd,TOKEN);
 let j=await api('/api/jobs');console.log('jobs ok:',!!j.jobs);
 await api('/api/job/start','POST',{id:'restock'});
 await wait(36500);
 j=await api('/api/job/claim','POST',{});console.log('restock claim:',JSON.stringify(j.me?{credit:j.me.credit}:j));
 await api('/api/job/start','POST',{id:'night'});
 await wait(46500);
 j=await api('/api/job/claim','POST',{});console.log('night claim:',JSON.stringify(j.me?{credit:j.me.credit}:j));
 await p.reload();await wait(2500);
 const st=await p.evaluate(()=>({credit:window.S&&S.me?S.me.credit:'NOS',vault:!!document.querySelector('#buyvault')}));
 console.log('state:',JSON.stringify(st));
 if(st.vault&&st.credit>=450){
  await p.evaluate(()=>document.querySelector('#buyvault').click());
  await wait(1400);
  await p.evaluate(()=>{const pk=document.querySelector('#pk');if(pk)pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});
  await wait(1500);
  await p.screenshot({path:'v3_vault_reel.png'});
  await wait(2200);
  await p.screenshot({path:'v3_vault_flip.png'});
  await p.evaluate(()=>{const s=document.querySelector('#ripskip');if(s)s.click()});
  await wait(2400);
  const pulls=await p.evaluate(()=>(window.RIP&&RIP.seq?RIP.seq.map(x=>{const d=S.byId[x.i];return (d?d.r:'?')+'/'+x.f}):'NORIP'));
  console.log('vault pulls:',JSON.stringify(pulls));
  await p.screenshot({path:'v3_vault_end.png'});
  const bars=await p.evaluate(()=>document.querySelectorAll('#donerip').length);
  console.log('end bars:',bars);
  await p.evaluate(()=>{const d=document.querySelector('#donerip');if(d)d.click()});
  await wait(1500);
  await p.screenshot({path:'v3_binder.png'});
 }
 console.log('PAGE ERRORS:',errs.length?errs.join(' | '):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
