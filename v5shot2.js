const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940,deviceScaleFactor:2}});
 const p=await b.newPage();
 p.on('pageerror',e=>console.log('PAGEERR:',e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 await p.type('#un','v5dbg1');await p.type('#pw','v5pass123');
 await p.click('#log');
 await new Promise(r=>setTimeout(r,2500));
 await p.evaluate(()=>{const o=[...document.querySelectorAll('button')].find(b=>/^binder$/i.test(b.textContent.trim()));if(o)o.click()});
 await new Promise(r=>setTimeout(r,1800));
 await p.screenshot({path:'v5_b2.png'});
 // open card detail (big view)
 await p.evaluate(()=>{const c=document.querySelector('.card:not(.mini)');if(c)c.click()});
 await new Promise(r=>setTimeout(r,1500));
 await p.screenshot({path:'v5_big.png'});
 await b.close();console.log('done');
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
