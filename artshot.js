const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:['--no-sandbox','--disable-gpu']});
const p=await b.newPage();await p.setViewport({width:1300,height:1500,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push('PAGE: '+e.message));
await p.goto('file:///workspace/hits/arttest.html',{waitUntil:'networkidle0'});
await new Promise(r=>setTimeout(r,800));
console.log(await p.title(),'errors:',errs.length,errs.slice(0,5).join(' | '));
await p.screenshot({path:'artcheck4.png',fullPage:true});
await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
