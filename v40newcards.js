const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 // top up credit from mail day + jobs, then rip two fresh packs
 for(let pack=0;pack<2;pack++){
  await p.evaluate(async()=>{
   try{const r=await fetch('/api/mailday',{method:'POST',headers:{'authorization':'Bearer '+S.auth.token}});const j=await r.json();if(j.me)S.me=j.me}catch(e){}
   for(let i=0;i<6;i++){try{const r=await fetch('/api/job/claim',{method:'POST',headers:{'authorization':'Bearer '+S.auth.token}});const j=await r.json();if(j.me)S.me=j.me;if(S.me.credit>=120)break}catch(e){}}
   renderCounter();
  });
  const cred=await p.evaluate(()=>S.me.credit);
  if(cred<100){console.log('credit too low:',cred);break}
  await p.waitForFunction(()=>!document.querySelector('.toast'),{timeout:9000}).catch(()=>{});
  await p.evaluate(()=>{const t=document.querySelector('.toast');if(t&&t.remove)t.remove()});
  await p.evaluate(()=>document.querySelector('#buypack').click());
  await p.waitForFunction(()=>document.querySelector('#rip').classList.contains('on'),{timeout:8000});
  await p.evaluate(()=>document.querySelector('#pk').click());
  await new Promise(r=>setTimeout(r,1700));
  // flip through the five revealed cards, capture name/ability of each
  const cards=await p.evaluate(async()=>{
   const out=[];
   const rvs=document.querySelector('#rvs');
   for(let i=0;i<rvs.children.length;i++){
    rvs.children[i].dispatchEvent(new MouseEvent('click',{bubbles:true}));
    await new Promise(r=>setTimeout(r,450));
    const el=document.querySelector('#rvs').children[i];
    const t=(el.innerText||'').replace(/\n+/g,' | ');
    out.push(t.slice(0,220));
   }
   return out;
  });
  console.log('pack',pack+1,'cards:');
  cards.forEach(c=>console.log(' -',c));
  if(pack===0){
   // screenshot the first two flipped faces
   await p.evaluate(()=>{const r=document.querySelector('#rvs');r.children[0].dispatchEvent(new MouseEvent('click',{bubbles:true}))});
   await new Promise(r=>setTimeout(r,450));
   await p.screenshot({path:'v40nc1.png'});
   await p.evaluate(()=>{const r=document.querySelector('#rvs');r.children[2].dispatchEvent(new MouseEvent('click',{bubbles:true}))});
   await new Promise(r=>setTimeout(r,450));
   await p.screenshot({path:'v40nc2.png'});
  }
  await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/to the binder/i.test(x.textContent));if(b)b.click()});
  await new Promise(r=>setTimeout(r,900));
 }
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
