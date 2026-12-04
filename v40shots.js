const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const names=await p.evaluate(()=>S.col.cards.filter(c=>S.byId[c.i]&&S.byId[c.i].si>1050).slice(0,6).map(c=>({n:S.byId[c.i].n,si:S.byId[c.i].si,r:S.byId[c.i].r,f:c.f,g:c.g})));
 console.log(JSON.stringify(names));
 for(let k=0;k<2;k++){
  await p.evaluate(k=>{detailModal(S.col.cards.filter(c=>S.byId[c.i]&&S.byId[c.i].si>1050)[k])},k);
  await new Promise(r=>setTimeout(r,600));
  await p.screenshot({path:'v40nc'+(k+1)+'.png'});
  await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on')});
  await new Promise(r=>setTimeout(r,200));
 }
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
