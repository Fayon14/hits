const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();await p.setViewport({width:1000,height:780});
 const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
 // 1) title screen as a brand-new player sees it
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:45000});
 await p.screenshot({path:'walk_title.png'});
 // 2) register
 await p.type('#un','walkthru'+Math.floor(Math.random()*9999));
 await p.type('#pw','walkpass12345');
 await p.click('#reg');
 await p.waitForSelector('.v-counter.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,800));
 await p.screenshot({path:'walk_counter.png'});
 // 3) mail day + buy pack
 const mail=await p.$('#mail');if(mail){await mail.click();await new Promise(r=>setTimeout(r,700))}
 await p.click('#buypack');await p.waitForSelector('#rip.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,500));
 await p.screenshot({path:'walk_pack.png'});
 await p.click('#pk');await new Promise(r=>setTimeout(r,1300));
 await p.screenshot({path:'walk_fan.png'});
 // 4) flip all five
 for(let i=0;i<5;i++){const u=await p.$$('.fan .fc:not(.flipped)');if(!u.length)break;await u[0].click();await new Promise(r=>setTimeout(r,420))}
 await new Promise(r=>setTimeout(r,1200));
 await p.screenshot({path:'walk_reveal.png'});
 const d=await p.$('#donerip');if(d){await d.click();await new Promise(r=>setTimeout(r,900))}
 // 5) binder
 await p.evaluate(()=>show('binder'));await new Promise(r=>setTimeout(r,700));
 await p.screenshot({path:'walk_binder.png'});
 // 6) download route + local file connects to live API
 const dl=await p.evaluate(async()=>{const r=await fetch('/download');return {status:r.status,name:r.headers.get('content-disposition')}});
 console.log('download route:',JSON.stringify(dl));
 await b.close();
 console.log('console errors:',JSON.stringify(errs));
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
