const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940}});
 const p=await b.newPage();
 p.on('pageerror',e=>console.log('PAGEERR:',e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 await p.type('#un','v5check427');await p.type('#pw','v5pass123');
 const hasLog=await p.$('#log');
 if(hasLog)await p.click('#log');else await p.click('#reg');
 await new Promise(r=>setTimeout(r,2000));
 // open binder
 await p.evaluate(()=>{const o=[...document.querySelectorAll('button')].find(b=>/binder/i.test(b.textContent));if(o)o.click()});
 await new Promise(r=>setTimeout(r,1200));
 const info=await p.evaluate(()=>{
  const card=document.querySelector('.card');if(!card)return 'no card';
  const q=s=>card.querySelector(s);
  const box=el=>{if(!el)return null;const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return {w:Math.round(r.width),h:Math.round(r.height),pos:cs.position,disp:cs.display,fs:cs.fontSize,fam:cs.fontFamily.slice(0,20),top:cs.top,right:cs.right,bh:cs.maxHeight,ws:cs.whiteSpace,vis:cs.visibility,ov:cs.overflow}};
  const elv=card.style.getPropertyValue('--el');
  return JSON.stringify({cardW:Math.round(card.getBoundingClientRect().width),cardH:Math.round(card.getBoundingClientRect().height),el:elv,chp:box(q('.chp')),cabo:box(q('.cabo')),em:box(q('.cabo em')),span:box(q('.cabo span')),b:box(q('.cabo b')),crow2:box(q('.crow2')),plate:box(q('.cplate')),name:box(q('.cname'))},null,1);
 });
 console.log(info);
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
