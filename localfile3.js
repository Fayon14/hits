const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 // TEST 1: connections blocked (what Stephen sees) -> expect the new clear toast
 await p.setRequestInterception(true);
 p.on('request',r=>{if(/hits\.fayon14\.workers\.dev\/api\//.test(r.url()))r.abort();else r.continue()});
 await p.goto('file:///workspace/hits/dlnew.html',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 await p.type('#un','locfile2');await p.type('#pw','testpass44');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,2000));
 const t1=await p.evaluate(()=>{const t=document.querySelector('#toast');return t?t.textContent:'no toast'});
 console.log('BLOCKED-connection toast:',JSON.stringify(t1));
 await b.close();
 // TEST 2: normal network from file:// -> expect the request to reach the server
 const b2=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p2=await b2.newPage();
 await p2.goto('file:///workspace/hits/dlnew.html',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 await p2.type('#un','locfile2');await p2.type('#pw','testpass44');
 await p2.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,2500));
 const t2=await p2.evaluate(()=>{const t=document.querySelector('#toast');return t?t.textContent:'no toast'});
 console.log('NORMAL-connection toast:',JSON.stringify(t2));
 await b2.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
