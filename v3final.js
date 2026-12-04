const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940,deviceScaleFactor:2}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await wait(1500);
 const ver=await p.evaluate(()=>document.title+' | '+fetch('/health').then(r=>r.text()));
 console.log('health:',await p.evaluate(async()=>(await fetch('/health')).text()));
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');
 await p.evaluate(()=>document.querySelector('#log').click());
 await wait(2600);
 await p.screenshot({path:'fx_counter.png'});
 // mail day if present
 const mail=await p.evaluate(()=>!!document.querySelector('#tearit'));
 if(mail){await p.evaluate(()=>document.querySelector('#tearit').click());await wait(1600);console.log('mail torn open');}
 let cred=await p.evaluate(()=>document.body.textContent.match(/¢(\d[\d,]*)/));
 console.log('credit after mail:',cred&&cred[1]);
 // buy fresh pack through the UI
 const rip=await p.evaluate(()=>{const btn=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='RIP ONE');if(!btn)return 'nobtn';if(btn.disabled)return 'disabled';btn.click();return 'clicked'});
 console.log('rip one:',rip);
 await wait(1500);
 await p.screenshot({path:'fx_pack.png'});
 await p.evaluate(()=>{const pk=document.querySelector('#pk');if(pk)pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});
 await wait(1400);
 await p.screenshot({path:'fx_reel.png'});
 await wait(2400);
 await p.screenshot({path:'fx_flip.png'});
 await p.evaluate(()=>{const s=document.querySelector('#ripskip');if(s)s.click()});
 await wait(2600);
 const bar=await p.evaluate(()=>{const d=document.querySelector('#donerip');return d?d.textContent.slice(0,120):'NOBAR'});
 console.log('end bar:',bar,'count:',await p.evaluate(()=>document.querySelectorAll('#donerip').length));
 await p.screenshot({path:'fx_end.png'});
 await p.evaluate(()=>{const d=document.querySelector('#donerip');if(d)d.click()});
 await wait(1500);
 // settings gear (admin entry visibility)
 await p.screenshot({path:'fx_after.png'});
 console.log('PAGE ERRORS:',errs.length?errs.join(' | '):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
