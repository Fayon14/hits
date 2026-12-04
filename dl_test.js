const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:420,height:780}});
 const page=await browser.newPage();
 page.on('pageerror',e=>console.log('PAGEERROR:',e.message));
 const hits=[];
 page.on('response',r=>{if(r.url().includes('download'))hits.push(r.status()+' '+r.url())});
 await page.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:45000});
 const un='dltest_'+Math.floor(Math.random()*9999);
 await page.type('#un',un);await page.type('#pw','testsecret1234');await page.click('#reg');
 await page.waitForSelector('.v-counter.on',{timeout:20000});
 await wait(800);
 // open settings (gear)
 const gear=await page.$('#gear');
 if(gear){await gear.click();await wait(700)}
 // find the download link href
 const link=await page.evaluate(()=>{
  const a=[...document.querySelectorAll('a')].find(a=>/download/i.test(a.getAttribute('download')||'')||/Download HITS/.test(a.textContent));
  return a?{href:a.href,dl:a.getAttribute('download'),html:a.outerHTML.slice(0,200)}:'NO LINK FOUND';
 });
 console.log('link:',JSON.stringify(link));
 const resp=await page.evaluate(async()=>{
  const a=[...document.querySelectorAll('a')].find(a=>/Download HITS/.test(a.textContent));
  if(!a)return 'no link';
  const r=await fetch(a.href);
  return 'fetch '+r.status+' len '+(await r.text()).length;
 });
 console.log(resp);
 console.log('responses seen:',hits);
 await browser.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
