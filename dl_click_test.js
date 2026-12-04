const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
const fs=require('fs');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:420,height:780}});
 const page=await browser.newPage();
 page.on('pageerror',e=>console.log('PAGEERROR:',e.message));
 await page.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:45000});
 // live card render check
 const render=await page.evaluate(()=>{
  try{
   const c=SET.find(x=>x.id==='dn170');
   const svg=cardArt(c,{f:'GOLD',n:3},null);
   return 'cardArt ok len '+svg.length+' NaN:'+/NaN/.test(svg);
  }catch(e){return 'ERR '+e.message}
 });
 console.log('live render:',render);
 // download click test with CDP download handling
 const cdp=await page.createCDPSession();
 await cdp.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:'/workspace/hits/dl_out'});
 fs.mkdirSync('/workspace/hits/dl_out',{recursive:true});
 const un='dlclick_'+Math.floor(Math.random()*9999);
 await page.type('#un',un);await page.type('#pw','testsecret1234');await page.click('#reg');
 await page.waitForSelector('.v-counter.on',{timeout:20000});
 await wait(800);
 const gear=await page.$('#gear');if(gear){await gear.click();await wait(700)}
 const clicked=await page.evaluate(()=>{const a=[...document.querySelectorAll('a')].find(a=>/Download HITS/.test(a.textContent));if(!a)return 'no link';a.click();return 'clicked '+a.href});
 console.log(clicked);
 await wait(6000);
 const files=fs.readdirSync('/workspace/hits/dl_out');
 console.log('downloaded:',files);
 if(files.length){const sz=fs.statSync('/workspace/hits/dl_out/'+files[0]).size;console.log('size',sz)}
 await browser.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
