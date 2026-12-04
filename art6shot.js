const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:980,height:680}});
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('file:///workspace/hits/arttest6.html',{waitUntil:'networkidle0',timeout:30000});
 await new Promise(r=>setTimeout(r,1200));
 const n=await p.evaluate(()=>document.querySelectorAll('.c svg').length);
 await p.screenshot({path:'art6_grid.png'});
 console.log('cards:',n,'ERRORS:',errs.length?errs.slice(0,4).join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
