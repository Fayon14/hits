const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();await p.setViewport({width:1000,height:780});
 let errFired=null;
 p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Expected number')&&!errFired){errFired=m.text()}});
 await p.evaluateOnNewDocument(()=>{
  window.__rec=[];
  function test(d){const el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',d);let L=0;try{L=el.getTotalLength()}catch(e){L=-1}return L}
  const start=()=>{ if(!document.documentElement){setTimeout(start,5);return}
   const obs=new MutationObserver(muts=>{
    const now=performance.now();
    for(const m of muts)for(const n of m.addedNodes){
     if(n.nodeType!==1)continue;
     const scopes=[];if(n.tagName==='svg')scopes.push(n);if(n.querySelectorAll)scopes.push(...n.querySelectorAll('svg'));
     for(const s of scopes)s.querySelectorAll('path').forEach(el=>{
      const d=el.getAttribute('d')||'';
      window.__rec.push({t:now,d:d,L:test(d)});
     });
     if(window.__rec.length>400)window.__rec.splice(0,window.__rec.length-400);
    }
   });
   obs.observe(document.documentElement,{childList:true,subtree:true});
  };start();
 });
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await p.type('#un','cz'+Math.floor(Math.random()*99999));
 await p.type('#pw','czpass12345');
 await p.click('#reg');
 await p.waitForSelector('.v-counter.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,400));
 const mail=await p.$('#mail'); if(mail){await mail.click();await new Promise(r=>setTimeout(r,400))}
 for(let attempt=0;attempt<8&&!errFired;attempt++){
  const ok=await p.evaluate(()=>{const bp=document.querySelector('#buypack');return bp&&bp.disabled!==true});
  if(!ok)break;
  await p.click('#buypack');await p.waitForSelector('#rip.on',{timeout:20000});
  await p.click('#pk');await new Promise(r=>setTimeout(r,1300));
  for(let i=0;i<5;i++){const u=await p.$$('.fan .fc:not(.flipped)');if(!u.length)break;await u[0].click();await new Promise(r=>setTimeout(r,280))}
  await new Promise(r=>setTimeout(r,900));
  const d=await p.$('#donerip');if(d){await d.click();await new Promise(r=>setTimeout(r,600))}
 }
 if(errFired){
  console.log('ERROR:',errFired.slice(0,180));
  const rec=await p.evaluate(()=>window.__rec);
  // match fragment numbers
  const frag=errFired.match(/"([^"]+)"/)[1].replace(/…/g,'');
  const core=frag.split(' ').slice(0,4).join(' ');
  const hits=rec.filter(r=>r.d.includes(core));
  console.log('matching recorded paths:',hits.length);
  hits.slice(0,3).forEach(h=>console.log('L='+h.L,'D='+h.d));
 }else console.log('no error fired this run');
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
