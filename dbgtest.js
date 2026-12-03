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
 await sleep(1500);
 const dbg=await page.evaluate(async()=>{
  const stored=localStorage.getItem('hits_auth');
  const t=JSON.parse(stored).token;
  const r=await fetch('/api/me',{headers:{authorization:'Bearer '+t}});
  return{stored:stored.slice(0,80),status:r.status,body:await r.text()};
 });
 console.log(JSON.stringify(dbg));
 console.log('errors:',JSON.stringify(errs.slice(0,6)));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
