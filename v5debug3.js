const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:520,height:940}});
 const p=await b.newPage();
 p.on('pageerror',e=>console.log('PAGEERR:',e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 // login to the account made in the first v5shot run (8 packs bought, cards owned)
 await p.evaluate(()=>{const un=document.querySelector('#un'),pw=document.querySelector('#pw');un.value='';pw.value=''});
 await p.type('#un','v5dbg1');await p.type('#pw','v5pass123');
 await p.click('#log');
 await new Promise(r=>setTimeout(r,2500));
 const who=await p.evaluate(()=>document.body.innerText.slice(0,200).replace(/\n+/g,' | '));
 console.log('after login:',who.slice(0,120));
 await p.evaluate(()=>{const o=[...document.querySelectorAll('button')].find(b=>/binder/i.test(b.textContent.trim()));if(o)o.click()});
 await new Promise(r=>setTimeout(r,1500));
 const info=await p.evaluate(()=>{
  const card=document.querySelector('.card');if(!card)return 'no card';
  const q=s=>card.querySelector(s);
  const box=el=>{if(!el)return null;const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return {w:Math.round(r.width),h:Math.round(r.height),pos:cs.position,fs:cs.fontSize,top:cs.top,right:cs.right,bh:cs.maxHeight,ws:cs.whiteSpace,disp:cs.display}};
  return JSON.stringify({cardW:Math.round(card.getBoundingClientRect().width),cardH:Math.round(card.getBoundingClientRect().height),el:card.style.getPropertyValue('--el'),chp:box(q('.chp')),cabo:box(q('.cabo')),em:box(q('.cabo em')),bb:box(q('.cabo b')),span:box(q('.cabo span')),crow2:box(q('.crow2')),plate:box(q('.cplate')),cname:box(q('.cname'))},null,1);
 });
 console.log(info);
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
