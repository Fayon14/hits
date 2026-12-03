const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args.concat(['--window-size=430,900'])});
 const page=await browser.newPage();await page.setViewport({width:430,height:900});
 const errs=[];page.on('pageerror',e=>errs.push('PAGEERR: '+e.message));
 page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await page.goto('http://localhost:8788',{waitUntil:'networkidle2'});
 await sleep(700);
 await page.type('#un','v2test'+Date.now()%10000);await page.type('#pw','v2secret');
 await page.evaluate(()=>{const r=document.querySelector('#reg');if(r){r.click()}else{const b=[...document.querySelectorAll('button')].find(b=>/REGISTER/i.test(b.textContent.trim()));if(b)b.click()}});
 await sleep(2500);
 const stat=await page.evaluate(()=>[...document.querySelectorAll('.statline span')].map(s=>s.textContent).join(' | '));
 console.log('statline:',stat);
 const total=await page.evaluate(()=>window.S&&S.cards?S.cards.length:'?');
 console.log('cards loaded:',total);
 // buy 4 packs + 1 crate
 for(let i=0;i<1;i++){
  await page.evaluate(()=>{const b=document.querySelector('#buypack');if(b)b.click()});
  await sleep(350);
  await page.evaluate(()=>{const pk=document.querySelector('#pk');if(pk){pk.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));pk.dispatchEvent(new PointerEvent('click',{bubbles:true}))}});
  await sleep(1600);
  await page.evaluate(()=>{document.querySelectorAll('#fan .fc:not(.flipped)').forEach(el=>el.dispatchEvent(new PointerEvent('click',{bubbles:true})))});
  await sleep(1300);
  await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/collect|keep|done/i.test(b.textContent));if(b)b.click()});
  await sleep(700);
 }
 const stat2=await page.evaluate(()=>[...document.querySelectorAll('.statline span')].map(s=>s.textContent).join(' | '));
 console.log('statline after packs:',stat2);
 await page.screenshot({path:'v2_1_counter.png'});
 // binder with rarity chips + sort
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/BINDER/i.test(b.textContent));if(b)b.click()});
 await sleep(1200);
 await page.screenshot({path:'v2_2_binder.png'});
 // go to binder page 2
 await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/^2$|next|→/i.test(b.textContent));if(b)b.click()});
 await sleep(700);
 await page.screenshot({path:'v2_3_binder2.png'});
 // contact sheet: 48 sampled cards via cardEl
 await page.evaluate(()=>{
  const wrap=document.createElement('div');wrap.id='csheet';wrap.style.cssText='position:fixed;inset:0;background:#F3EEE3;z-index:99999;overflow:auto;padding:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px';
  const pick=[];const fams=['FM','BS','AC','DI','RS','DN'];
  const rarities=['C','U','R','E','L'];const fins=['BASE','FOIL','HOLO','GOLD','LIM','NEON','PRISM','SKETCH'];
  let k=0;
  for(let i=0;i<48;i++){
   const def=S.cards[(i*7+Math.floor(i/6)*37)%S.cards.length];
   pick.push(def);
  }
  pick.forEach((def,idx)=>{
   const inst={i:def.id,f:fins[idx%fins.length],n:(idx*13)%400+1,uid:'t'+idx,g:0};
   const d=document.createElement('div');
   try{d.innerHTML=cardEl(inst,def,{}).outerHTML||''}catch(e){d.textContent='ERR '+e.message}
   wrap.appendChild(d);
  });
  document.body.appendChild(wrap);
 });
 await sleep(900);
 await page.screenshot({path:'v2_4_sheet1.png'});
 const sheet=await page.evaluate(()=>{const el=document.querySelector('#csheet');el.scrollTop=el.scrollHeight*0.33;return true});
 await sleep(400);await page.screenshot({path:'v2_5_sheet2.png'});
 await page.evaluate(()=>{const el=document.querySelector('#csheet');el.scrollTop=el.scrollHeight*0.66;return true});
 await sleep(400);await page.screenshot({path:'v2_6_sheet3.png'});
 console.log('errors:',JSON.stringify(errs.slice(0,10)));
 await browser.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
