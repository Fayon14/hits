const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args.concat(['--window-size=430,900'])});
 const page=await browser.newPage();await page.setViewport({width:430,height:900});
 const errs=[];page.on('pageerror',e=>errs.push('PAGEERR: '+e.message));
 page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await page.goto('http://127.0.0.1:8799',{waitUntil:'networkidle2'});
 await sleep(800);
 // register through the real UI
 await page.type('#un','shot9').catch(e=>console.log('type1 fail',e.message));
 await page.type('#pw','zzzzzzzz9').catch(e=>console.log('type2 fail',e.message));
 const clicked=await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/OPEN AN ACCOUNT/i.test(b.textContent));if(b){b.click();return 'ok'}return 'nobtn'});
 console.log('register click:',clicked);
 await sleep(1800);
 const state=await page.evaluate(()=>document.body.innerText.slice(0,80).replace(/\n/g,' | '));
 console.log('after register:',state);
 const fs=require('fs');
 fs.writeFileSync('/tmp/shot9_state.txt',state);
 // rip a fresh pack
 const t1=await page.evaluate(()=>{const b=document.querySelector('#buypack');if(b&&!b.disabled){b.click();return 'clicked'}return 'nobtn-or-disabled'});
 console.log('buypack:',t1);
 await sleep(450);await page.screenshot({path:'shot_rip_pack.png'});
 await sleep(250);await page.screenshot({path:'shot_rip_burst.png'});
 await sleep(1500);await page.screenshot({path:'shot_rip_fan.png'});
 const flipped=await page.evaluate(()=>{const f=document.querySelectorAll('#fan .fc');for(let i=0;i<Math.min(2,f.length);i++){f[i].dispatchEvent(new PointerEvent('click',{bubbles:true}))}return f.length});
 console.log('fan cards:',flipped);
 await sleep(700);await page.screenshot({path:'shot_rip_flip.png'});
 await page.evaluate(()=>{document.querySelectorAll('#fan .fc:not(.flipped)').forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})))});
 await sleep(1500);await page.screenshot({path:'shot_rip_end.png'});
 // crate
 await page.evaluate(()=>{const b=document.querySelector('#buycrate');if(b)b.click()});
 await sleep(600);await page.screenshot({path:'shot_crate_pack.png'});
 await sleep(1100);await page.screenshot({path:'shot_crate_fan.png'});
 await page.evaluate(()=>{document.querySelectorAll('#fan .fc:not(.flipped)').forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})))});
 await sleep(1500);await page.screenshot({path:'shot_crate_end.png'});
 console.log('errors:',JSON.stringify(errs.slice(0,8)));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
