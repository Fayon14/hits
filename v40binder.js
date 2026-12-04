const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 await p.evaluate(()=>{const bb=[...document.querySelectorAll('#nav button')].find(x=>/binder/i.test(x.textContent));if(bb)bb.click();return !!bb});
 await p.waitForFunction(()=>document.querySelector('.v-binder')&&document.querySelector('.v-binder').innerHTML.length>200,{timeout:8000});
 const total=await p.evaluate(()=>{const list=S.col.cards.filter(c=>S.byId[c.i]&&S.byId[c.i].si>1050);return{collected:S.col.cards.length,newOnes:list.length}});
 console.log('binder:',JSON.stringify(total));
 // click pockets, read detail, capture new-card details
 const res=await p.evaluate(async()=>{
  const pockets=[...document.querySelectorAll('.grid9 .pocket')];
  const out=[];
  for(let i=0;i<pockets.length&&out.length<4;i++){
   pockets[i].dispatchEvent(new MouseEvent('click',{bubbles:true}));
   await new Promise(r=>setTimeout(r,420));
   const det=document.querySelector('.cdetail')||document.querySelector('#app .v-binder .detail')||document.querySelector('[class*=detail]');
   if(!det)continue;
   const txt=(det.innerText||'').replace(/\n+/g,' | ').slice(0,260);
   // find the card name from detail text and look up si
   const nm=(det.querySelector('h3,h2,.cname')||{}).textContent||'';
   const def=Object.values(S.byId).find(d=>d.n===nm.trim());
   if(def&&def.si>1050)out.push({si:def.si,txt:txt});
   const close=[...document.querySelectorAll('button')].find(x=>/back|close/i.test(x.textContent));
   if(close)close.click();
   await new Promise(r=>setTimeout(r,220));
  }
  return out;
 });
 console.log(JSON.stringify(res,null,1).slice(0,1600));
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
