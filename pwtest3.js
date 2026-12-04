const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 p.on('console',m=>{if(m.type()==='error')console.log('PAGEERR:',m.text().slice(0,120))});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 await p.type('#un','posthashz');await p.type('#pw','freshcode123');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,3000));
 const st=await p.evaluate(()=>({
  toast:(document.querySelector('#toast')||{}).textContent||'none',
  auth:!!localStorage.getItem('hits_auth'),
  text:document.body.innerText.slice(0,80).replace(/\n/g,' | ')
 }));
 console.log('after good login:',JSON.stringify(st));
 await p.screenshot({path:'/workspace/hits/pwtest3.png'});
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
