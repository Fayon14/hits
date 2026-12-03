const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args});
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:8799',{waitUntil:'networkidle2'});
 await sleep(600);
 const d=await page.evaluate(async()=>{
  const r=await fetch('/api/cards');const j=await r.json();
  return{apiCards:j.cards.length,ver:j.ver};
 });
 console.log(JSON.stringify(d));
 // now login and check S.cards
 await page.type('#un','shot9');await page.type('#pw','zzzzzzzz9');
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/LOG IN/i.test(b.textContent.trim()));if(b)b.click()});
 await sleep(1800);
 const d2=await page.evaluate(()=>({cards:window.S?S.cards.length:'noS',view:S.view}));
 console.log(JSON.stringify(d2));
 const html=await page.content();
 console.log('html has ripskip:',html.includes('ripskip'),'crate:',html.includes('buycrate'));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
