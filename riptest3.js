const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args.concat(['--window-size=430,900'])});
 const page=await browser.newPage();await page.setViewport({width:430,height:900});
 const errs=[];page.on('pageerror',e=>errs.push('PAGEERR: '+e.message));
 page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await page.goto('http://127.0.0.1:8799',{waitUntil:'networkidle2'});
 await sleep(600);
 // login through the real UI (shot9 exists)
 await page.type('#un','shot9');
 await page.type('#pw','zzzzzzzz9');
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/^LOG IN|LOG IN$/i.test(b.textContent.trim()));if(b)b.click();return !!b}).then(r=>console.log('login click:',r));
 await sleep(1800);
 const stat=await page.evaluate(()=>{const el=[...document.querySelectorAll('.statline span')].map(s=>s.textContent).join(' | ');return el});
 console.log('statline:',stat);
 // tap rip
 await page.evaluate(()=>{const b=document.querySelector('#buypack');if(b)b.click()});
 await sleep(400);
 await page.screenshot({path:'s1_pack.png'});
 // tap the pack
 const tap=await page.evaluate(()=>{const pk=document.querySelector('#pk');if(!pk)return 'nopack';const el=document.elementFromPoint(215,430)||pk;el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));pk.dispatchEvent(new PointerEvent('click',{bubbles:true}));return 'tapped'});
 console.log('pack tap:',tap);
 await sleep(300);await page.screenshot({path:'s2_shake.png'});
 await sleep(400);await page.screenshot({path:'s3_burst.png'});
 await sleep(700);await page.screenshot({path:'s4_fan.png'});
 await sleep(600);
 const n=await page.evaluate(()=>document.querySelectorAll('#fan .fc').length);
 console.log('fan cards:',n);
 await page.evaluate(()=>{const f=document.querySelectorAll('#fan .fc');for(let i=0;i<Math.min(2,f.length);i++)f[i].dispatchEvent(new PointerEvent('click',{bubbles:true}))});
 await sleep(700);await page.screenshot({path:'s5_flip.png'});
 await page.evaluate(()=>{document.querySelectorAll('#fan .fc:not(.flipped)').forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})))});
 await sleep(1500);await page.screenshot({path:'s6_end.png'});
 // crate pack
 await page.evaluate(()=>{const b=document.querySelector('#buycrate');if(b)b.click()});
 await sleep(400);await page.screenshot({path:'s7_crate.png'});
 await page.evaluate(()=>{const pk=document.querySelector('#pk');if(pk){pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));pk.dispatchEvent(new PointerEvent('click',{bubbles:true}))}});
 await sleep(2000);await page.screenshot({path:'s8_crate_fan.png'});
 await page.evaluate(()=>{document.querySelectorAll('#fan .fc:not(.flipped)').forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})))});
 await sleep(1400);await page.screenshot({path:'s9_crate_end.png'});
 console.log('errors:',JSON.stringify(errs.slice(0,8)));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
