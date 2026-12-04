const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:420,height:780}});
 const page=await browser.newPage();
 page.on('pageerror',e=>console.log('PAGEERROR:',e.message));
 const log=[];
 page.on('console',m=>{if(m.type()==='error')log.push(m.text())});
 await page.goto('file:///workspace/hits/game.html',{waitUntil:'networkidle2',timeout:45000});
 await new Promise(r=>setTimeout(r,800));
 await page.screenshot({path:'/workspace/hits/v3_title.png'});
 const un='smoketest_'+Math.floor(Math.random()*9999);
 await page.type('#un',un);
 await page.type('#pw','testsecret1234');
 await page.click('#reg');
 await page.waitForSelector('.v-counter.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,900));
 await page.screenshot({path:'/workspace/hits/v3_counter.png'});
 const mail=await page.$('#mail');
 if(mail){await mail.click();await new Promise(r=>setTimeout(r,700))}
 await page.click('#buypack');
 await page.waitForSelector('#rip.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,600));
 await page.click('#pk');
 await new Promise(r=>setTimeout(r,1300));
 await page.screenshot({path:'/workspace/hits/v3_fan.png'});
 for(let i=0;i<5;i++){
  const unflipped=await page.$$('.fan .fc:not(.flipped)');
  if(!unflipped.length)break;
  await unflipped[0].click();
  await new Promise(r=>setTimeout(r,500));
 }
 await new Promise(r=>setTimeout(r,1200));
 await page.screenshot({path:'/workspace/hits/v3_reveal.png'});
 const done=await page.$('#donerip');
 if(done){await done.click();await new Promise(r=>setTimeout(r,1000))}
 await page.click('#nav-binder').catch(()=>{});
 await new Promise(r=>setTimeout(r,1000));
 await page.screenshot({path:'/workspace/hits/v3_binder.png'});
 console.log('user:',un,'| console errors:',JSON.stringify(log));
 await browser.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
