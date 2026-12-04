const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));
 p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text().slice(0,160))});
 p.on('requestfailed',r=>errs.push('REQFAIL:'+r.url().slice(0,90)+' :: '+(r.failure()&&r.failure().errorText)));
 await p.goto('file:///workspace/hits/hits_current.html',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 // what did the client resolve API to?
 const api=await p.evaluate(async()=>{try{return await APIS}catch(e){return 'APIS ERR'}});
 console.log('resolved API:',JSON.stringify(api));
 await p.type('#un','locfile1');await p.type('#pw','testpass44');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,2500));
 const toast=await p.evaluate(()=>{const t=document.querySelector('#toast');return t?t.textContent:'no toast'});
 const tag=await p.evaluate(()=>{const t=document.querySelector('.tag');return t?t.textContent:'?'});
 console.log('toast:',toast,'| credit tag:',tag);
 console.log('errors:',JSON.stringify(errs.slice(0,8)));
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
