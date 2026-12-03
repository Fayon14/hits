const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const fs=require('fs');const TOK=JSON.parse(fs.readFileSync('/tmp/shot7.json','utf8'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args.concat(['--window-size=430,900'])});
 const page=await browser.newPage();await page.setViewport({width:430,height:900});
 const errs=[];page.on('pageerror',e=>errs.push('PAGEERR: '+e.message));
 page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await page.evaluateOnNewDocument(t=>{localStorage.setItem('hits_auth',JSON.stringify({name:'shot7',token:t,sec:'x'}))},TOK.tok);
 await page.goto('http://127.0.0.1:8799',{waitUntil:'networkidle2'});
 await sleep(1200);
 const credit=await page.evaluate(()=>document.querySelector('.credits')?document.querySelector('.credits').textContent:document.body.innerText.slice(0,120));
 console.log('loaded. credit line:',String(credit).replace(/\n/g,' | ').slice(0,150));
 await page.screenshot({path:'shot_pack_before.png'});
 // tap rip one
 const t1=await page.evaluate(()=>{const b=document.querySelector('#buypack');if(!b)return 'nobtn';b.click();return 'clicked'});
 console.log('buypack:',t1);
 await sleep(500);await page.screenshot({path:'shot_rip_pack.png'});
 await sleep(200); // 700ms total: rip should be bursting
 await page.screenshot({path:'shot_rip_burst.png'});
 await sleep(1400); // fan out done
 await page.screenshot({path:'shot_rip_fan.png'});
 // flip first two cards
 const flipped=await page.evaluate(()=>{const f=document.querySelectorAll('#fan .fc');let n=0;for(let i=0;i<Math.min(2,f.length);i++){const el=f[i];const ev=new PointerEvent('click',{bubbles:true});el.dispatchEvent(ev);n++}return n});
 console.log('flipped:',flipped);
 await sleep(700);await page.screenshot({path:'shot_rip_flip.png'});
 // flip the rest
 const flipped2=await page.evaluate(()=>{const f=document.querySelectorAll('#fan .fc:not(.flipped)');f.forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})));return f.length});
 console.log('flipped rest:',flipped2);
 await sleep(1400);await page.screenshot({path:'shot_rip_end.png'});
 // crate
 await page.evaluate(()=>{const b=document.querySelector('#buycrate');if(b)b.click()});
 await sleep(500);await page.screenshot({path:'shot_crate_pack.png'});
 await sleep(900);await page.screenshot({path:'shot_crate_fan.png'});
 console.log('errors:',JSON.stringify(errs.slice(0,8)));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
