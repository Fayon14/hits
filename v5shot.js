const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940}});
 const p=await b.newPage();
 p.on('pageerror',e=>console.log('PAGEERR:',e.message));
 await p.setViewport({width:520,height:940,deviceScaleFactor:2});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:45000});
 await new Promise(r=>setTimeout(r,1500));
 const name='v5check'+Math.floor(Math.random()*900+100);
 await p.type('#un',name);await p.type('#pw','v5pass123');
 await p.click('#reg');await new Promise(r=>setTimeout(r,2500));
 // go to counter (shop) and buy packs
 const navBtns=await p.evaluate(()=>[...document.querySelectorAll('nav button, .nav button, [id*=nav] button, button')].map(b=>b.textContent.trim()));
 console.log('buttons:',navBtns.slice(0,20).join(' | '));
 // click nav item for counter
 for(const t of ['counter','shop','Counter','Shop']){const el=await p.evaluateHandle(t2=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim().toLowerCase().includes(t2)),t);const e=el._remoteObject&&el._remoteObject.objectId;if(e){await p.evaluate(x=>{const o=[...document.querySelectorAll('button')].find(b=>b.textContent.trim().toLowerCase().includes(x));if(o)o.click()},'counter');break}}
 await new Promise(r=>setTimeout(r,1200));
 await p.screenshot({path:'v5_counter.png'});
 // buy packs: click every button containing '¢' or 'pack'
 for(let i=0;i<8;i++){
  const ok=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/(rip|crack|tear)/i.test(x.textContent));if(b){b.click();return b.textContent.trim()}return null});
  if(!ok)break;
  console.log('bought:',ok);
  await new Promise(r=>setTimeout(r,2000));
  // tap to skip reveal
  await p.evaluate(()=>{const t=document.querySelector('#stg,#pk');if(t)t.click();document.body.click()});
  await new Promise(r=>setTimeout(r,2500));
 }
 await p.screenshot({path:'v5_reveal.png'});
 // binder
 await p.evaluate(()=>{const o=[...document.querySelectorAll('button')].find(b=>/binder/i.test(b.textContent));if(o)o.click()});
 await new Promise(r=>setTimeout(r,1800));
 await p.screenshot({path:'v5_binder.png'});
 // tap a card for big detail
 await p.evaluate(()=>{const c=document.querySelector('.binder .card,.bindergrid .card, .card');if(c)c.click()});
 await new Promise(r=>setTimeout(r,1400));
 await p.screenshot({path:'v5_detail.png'});
 console.log('done');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
