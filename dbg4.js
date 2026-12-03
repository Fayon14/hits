const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args});
 const page=await browser.newPage();
 page.on('response',async r=>{if(r.url().includes('/api/login')){let b='';try{b=await r.text()}catch(e){};console.log('login resp',r.status(),b.slice(0,120))}});
 await page.goto('http://127.0.0.1:8799',{waitUntil:'networkidle2'});
 await sleep(600);
 await page.type('#un','shot11');await page.type('#pw','wwwwwwwwwwwwwwwwwwwwwwwwwwwwww');
 console.log('typed values:',await page.evaluate(()=>({un:document.querySelector('#un').value,pw:document.querySelector('#pw').value})));
 console.log('form parent:',await page.evaluate(()=>{const u=document.querySelector('#un');let f=u.closest('form');return f?{action:f.action,method:f.method,id:f.id}:'noform'}));
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/LOG IN/i.test(b.textContent.trim()));if(b)b.click()});
 await sleep(2000);
 console.log('after:',await page.evaluate(()=>({view:S&&S.view,me:S&&S.me&&S.me.name})));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
