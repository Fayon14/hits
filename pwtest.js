const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 const t=await p.evaluate(()=>{const i=document.querySelector('#pw');return i?i.type:'no field'});
 console.log('secret field type:',t);
 await p.type('#un','posthashz');await p.type('#pw','freshcode123');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,3000));
 const view=await p.evaluate(()=>{const v=document.querySelector('#app');return v?v.className.split(' ')[1]||v.className:'?'});
 const credit=await p.evaluate(()=>{const e=document.querySelector('.tag');return e?e.textContent:'?'});
 console.log('after login view:',view,'| credit:',credit);
 await p.screenshot({path:'/workspace/hits/pwtest.png'});
 // legacy account through the UI too
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 await p.type('#un','prehashq');await p.type('#pw','legacycode88');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,3000));
 const view2=await p.evaluate(()=>{const v=document.querySelector('#app');return v?v.className.split(' ')[1]||v.className:'?'});
 console.log('legacy login view:',view2);
 // wrong code through the UI
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 await p.type('#un','prehashq');await p.type('#pw','wrongcode99');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,2000));
 const t3=await p.evaluate(()=>{const e=document.querySelector('#toast');return e?e.textContent:'no toast'});
 console.log('wrong code toast:',t3);
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
