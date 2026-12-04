const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:820}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const st0=await p.evaluate(()=>({credit:S.me.credit,stats:S.me.stats||null}));
 console.log('login:',JSON.stringify(st0));
 // ledger visible?
 console.log('ledger:',await p.evaluate(()=>!!document.querySelector('.ledger')));
 await p.evaluate(()=>window.scrollTo(0,400));await new Promise(r=>setTimeout(r,300));
 await p.screenshot({path:'v40_ledger.png'});
 // buy + tear
 await p.evaluate(()=>{S.me.credit=Math.max(S.me.credit,120);S.me.stats=S.me.stats||{std:0,crate:0,vault:0,pulled:0};renderCounter()});
 await p.evaluate(()=>document.querySelector('#buypack').click());
 await p.waitForFunction(()=>document.querySelector('#rip').classList.contains('on'),{timeout:8000});
 await p.evaluate(()=>document.querySelector('#pk').click());
 await new Promise(r=>setTimeout(r,520)); // mid-tear
 await p.screenshot({path:'v40_tear_mid.png'});
 await new Promise(r=>setTimeout(r,1400));
 const st=await p.evaluate(()=>{const rvs=document.querySelector('#rvs');return{cells:rvs?rvs.children.length:0,cnt:document.querySelector('#revcount')?document.querySelector('#revcount').textContent:''}});
 console.log('reveal after tear:',JSON.stringify(st));
 await p.screenshot({path:'v40_after_tear.png'});
 await p.evaluate(()=>document.querySelector('#donerip').click());
 await new Promise(r=>setTimeout(r,500));
 // stats after pack (server truth)
 const me=await p.evaluate(async()=>{const r=await fetch('/api/me',{headers:{'authorization':'Bearer '+S.auth.token}});return (await r.json()).stats});
 console.log('server stats:',JSON.stringify(me));
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
