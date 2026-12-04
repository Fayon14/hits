const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 // 1. REGISTER through the UI like a real player
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 await p.type('#un','uireghash1');await p.type('#pw','uipass2026');
 await p.evaluate(()=>{document.querySelector('#reg').click()});
 await new Promise(r=>setTimeout(r,3000));
 let st=await p.evaluate(()=>({toast:(document.querySelector('#toast')||{}).textContent||'none',auth:!!localStorage.getItem('hits_auth'),text:document.body.innerText.slice(0,60).replace(/\n/g,' | ')}));
 console.log('after REGISTER:',JSON.stringify(st));
 // 2. sign out state clean, LOGIN through the UI with the same credentials
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 await p.type('#un','uireghash1');await p.type('#pw','uipass2026');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,3000));
 st=await p.evaluate(()=>({toast:(document.querySelector('#toast')||{}).textContent||'none',auth:!!localStorage.getItem('hits_auth'),text:document.body.innerText.slice(0,60).replace(/\n/g,' | ')}));
 console.log('after LOGIN:',JSON.stringify(st));
 // 3. wrong code through the UI
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 await p.type('#un','uireghash1');await p.type('#pw','wrongpass99');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,2000));
 st=await p.evaluate(()=>({toast:(document.querySelector('#toast')||{}).textContent||'none'}));
 console.log('after WRONG code:',JSON.stringify(st));
 await p.screenshot({path:'/workspace/hits/pwtest4.png'});
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
