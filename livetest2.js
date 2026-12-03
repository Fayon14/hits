const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args.concat(['--window-size=430,900'])});
 const page=await browser.newPage();await page.setViewport({width:430,height:900});
 const errs=[];page.on('pageerror',e=>errs.push('PAGEERR: '+e.message));
 page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await page.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 await sleep(600);
 await page.type('#un','fotest');await page.type('#pw','fotest-secret-1');
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/LOG IN/i.test(b.textContent.trim()));if(b)b.click()});
 await sleep(2500);
 // 1) is any element containing 'Admin Desk' actually VISIBLE?
 const adm=await page.evaluate(()=>{
   const out=[];
   document.querySelectorAll('*').forEach(el=>{
     if(el.children.length===0 && el.textContent.trim().includes('Admin Desk')){
       out.push({tag:el.tagName, visible:!!(el.offsetParent||el.getClientRects().length), disp:getComputedStyle(el).display});
     }});
   return out;});
 console.log('admin elements:',JSON.stringify(adm));
 // 2) rip a pack fully: buy, rip, flip all, click TO THE BINDER, then statline
 await page.evaluate(()=>{const b=document.querySelector('#buypack');if(b)b.click()});
 await sleep(400);
 await page.evaluate(()=>{const pk=document.querySelector('#pk');if(pk){pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));pk.dispatchEvent(new PointerEvent('click',{bubbles:true}))}});
 await sleep(2200);
 await page.evaluate(()=>{document.querySelectorAll('#fan .fc:not(.flipped)').forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})))});
 await sleep(1800);
 const endText=await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/TO THE BINDER/i.test(b.textContent));if(b){const t=b.closest('#rip')||document.body;return (b.textContent+' | present')}return 'no binder button'});
 console.log('end screen:',endText);
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/TO THE BINDER/i.test(b.textContent));if(b)b.click()});
 await sleep(2000);
 const stat=await page.evaluate(()=>[...document.querySelectorAll('.statline span')].map(s=>s.textContent).join(' | '));
 console.log('statline after full rip:',stat);
 console.log('errors:',JSON.stringify(errs.slice(0,8)));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
