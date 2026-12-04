const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 // wrong code, completely fresh session
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 const tok=await p.evaluate(()=>{try{return localStorage.getItem('hits_token')||Object.keys(localStorage).join(',')}catch(e){return 'ls-err'}});
 console.log('fresh page localStorage:',tok);
 await p.type('#un','prehashq');await p.type('#pw','wrongcode99');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,2000));
 const t3=await p.evaluate(()=>{const e=document.querySelector('#toast');return e?e.textContent:'no toast'});
 console.log('wrong code toast:',t3);
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
