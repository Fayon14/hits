const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
 await p.goto('file:///workspace/hits/dl_hits.html',{waitUntil:'networkidle2',timeout:45000});
 await p.type('#un','filetest'+Math.floor(Math.random()*9999));
 await p.type('#pw','filepass12345');
 await p.click('#reg');
 await p.waitForSelector('.v-counter.on',{timeout:20000});
 const name=await p.evaluate(()=>document.querySelector('#uname')?.textContent||document.body.innerText.slice(0,80));
 await p.screenshot({path:'walk_file.png'});
 await b.close();
 console.log('registered via downloaded file, api hit OK; name view:',name.slice(0,60));
 console.log('page errors:',JSON.stringify(errs));
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
