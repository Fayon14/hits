const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:1000,height:780}});
 const page=await browser.newPage();
 page.on('pageerror',e=>console.log('PAGEERROR:',e.message));
 const log=[];
 page.on('console',m=>{if(m.type()==='error')log.push(m.text())});
 await page.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:45000});
 await page.screenshot({path:'/workspace/hits/shot_title.png'});
 // register
 await page.type('#un','smoketest_'+Math.floor(Math.random()*9999));
 await page.type('#pw','testsecret1234');
 await page.click('#reg');
 await page.waitForSelector('.v-counter.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,700));
 await page.screenshot({path:'/workspace/hits/shot_counter.png'});
 // buy pack (mail day gives credit; if mail package present, tear it first)
 const mail=await page.$('#mail');
 if(mail){await mail.click();await new Promise(r=>setTimeout(r,600))}
 await page.click('#buypack');
 await page.waitForSelector('#rip.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,500));
 await page.screenshot({path:'/workspace/hits/shot_pack.png'});
 await page.click('#pk');
 await new Promise(r=>setTimeout(r,1200));
 await page.screenshot({path:'/workspace/hits/shot_fan.png'});
 // flip all five cards
 for(let i=0;i<5;i++){
  const unflipped=await page.$$('.fan .fc:not(.flipped)');
  if(!unflipped.length)break;
  await unflipped[0].click();
  await new Promise(r=>setTimeout(r,450));
 }
 await new Promise(r=>setTimeout(r,1100));
 await page.screenshot({path:'/workspace/hits/shot_reveal.png'});
 const done=await page.$('#donerip');
 if(done){await done.click();await new Promise(r=>setTimeout(r,900))}
 await page.screenshot({path:'/workspace/hits/shot_binder.png'});
 console.log('console errors:',JSON.stringify(log));
 await browser.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
