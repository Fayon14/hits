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
 const api=async(u,m,bd)=>p.evaluate(async(u,m,bd,tok)=>{
  const r=await fetch(u,{method:m||'GET',headers:{'content-type':'application/json','authorization':'Bearer '+tok},body:bd?JSON.stringify(bd):undefined});return r.json();
 },u,m,bd,TOKEN);
 const buy=await api('/api/pack','POST',{t:'vault'});
 console.log('buy:',buy.error||('credit now '+buy.me.credit+', pulled '+buy.pulled.length));
 await p.reload();await wait(2500);
 // open the vault pack through the UI
 await p.evaluate(()=>{const el=document.querySelector('#buyvault');if(el)el.click()});
 await wait(1500);
 await p.evaluate(()=>{const pk=document.querySelector('#pk');if(pk)pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});
 await wait(1300);
 await p.screenshot({path:'v3_vault_reel.png'});
 await wait(2300);
 await p.screenshot({path:'v3_vault_flip.png'});
 await p.evaluate(()=>{const s=document.querySelector('#ripskip');if(s)s.click()});
 await wait(2500);
 const seq=await p.evaluate(()=>(window.RIP?RIP.seq.map(x=>{const d=S.byId[x.i];return (d?d.r:'?')+'-'+x.f}):'NORIP'));
 console.log('vault pulls:',JSON.stringify(seq));
 await p.screenshot({path:'v3_vault_end.png'});
 console.log('end bars:',await p.evaluate(()=>document.querySelectorAll('#donerip').length));
 await p.evaluate(()=>{const d=document.querySelector('#donerip');if(d)d.click()});
 await wait(1500);
 await p.screenshot({path:'v3_binder.png'});
 console.log('PAGE ERRORS:',errs.length?errs.join(' | '):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
