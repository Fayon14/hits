const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();await p.setViewport({width:1000,height:780});
 const log=[];
 p.on('console',m=>{if(m.type()==='error')log.push(m.text())});
 await p.evaluateOnNewDocument(()=>{
  window.__paths=[];
  const obs=new MutationObserver(muts=>{
    for(const m of muts)for(const n of m.addedNodes){
      if(n.nodeType!==1)continue;
      const scope=n.tagName==='svg'?n:n;
      if(scope.querySelectorAll)scope.querySelectorAll('path').forEach(el=>{
        const d=el.getAttribute('d')||'';
        if(d.includes(' Q'))window.__paths.push(d);
      });
    }
  });
  const start=()=>{if(document.documentElement)obs.observe(document.documentElement,{childList:true,subtree:true});else setTimeout(start,10)};start();
 });
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await p.type('#un','diag'+Math.floor(Math.random()*99999));
 await p.type('#pw','diagpass1234');
 await p.click('#reg');
 await p.waitForSelector('.v-counter.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,600));
 const mail=await p.$('#mail'); if(mail){await mail.click();await new Promise(r=>setTimeout(r,500))}
 await p.click('#buypack');await p.waitForSelector('#rip.on',{timeout:20000});
 await p.click('#pk');await new Promise(r=>setTimeout(r,1300));
 for(let i=0;i<5;i++){const u=await p.$$('.fan .fc:not(.flipped)');if(!u.length)break;await u[0].click();await new Promise(r=>setTimeout(r,300))}
 await new Promise(r=>setTimeout(r,900));
 const res=await p.evaluate(()=>{
  const uniq=[...new Set(window.__paths)];
  const el=document.createElementNS('http://www.w3.org/2000/svg','path');
  document.body.appendChild(el);
  const bad=[];
  for(const d of uniq){el.setAttribute('d',d);let L=0;try{L=el.getTotalLength()}catch(e){L=-1}
    if(L<=0)bad.push(d)}
  el.remove();
  return {total:uniq.length,bad:bad.slice(0,5)};
 });
 console.log('collected Q-paths:',res.total,'chrome-rejected:',res.bad.length);
 res.bad.forEach(d=>console.log('BAD FULL D:',d));
 console.log('console errors:',log.length);
 if(log.length)console.log('sample:',log[0].slice(0,200));
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
