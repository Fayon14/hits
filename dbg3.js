const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args});
 const page=await browser.newPage();
 const hits=[];
 page.on('response',r=>{if(r.status()>=400)hits.push(r.status()+' '+r.url())});
 page.on('request',r=>{const u=r.url();if(u.includes('/api/'))hits.push('REQ '+r.method()+' '+u)});
 await page.goto('http://127.0.0.1:8799',{waitUntil:'networkidle2'});
 await sleep(600);
 await page.type('#un','shot10');await page.type('#pw','wwwwwwwwwwwwwwwwwwwwwwwwwwwwww');
 const btns=await page.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.textContent.trim().slice(0,20)));
 console.log('buttons:',JSON.stringify(btns));
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/LOG IN/i.test(b.textContent.trim()));if(b)b.click()});
 await sleep(2000);
 console.log('after login:',await page.evaluate(()=>({view:S&&S.view,me:S&&S.me&&S.me.name,credit:S&&S.me&&S.me.credit,htmlLen:document.body.innerHTML.length})));
 console.log('net:',JSON.stringify(hits));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
