const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const inv=await p.evaluate(()=>S.col.cards.map(c=>({i:c.i,n:S.byId[c.i].n,r:S.byId[c.i].r||'C',f:c.f,si:S.byId[c.i].si})));
 const pick=(pred)=>inv.find(pred);
 const shots=[['v41_a.png',pick(c=>c.r==='L'||c.r==='E')||inv[0]],['v41_b.png',pick(c=>c.r==='C'&&(c.f==='BASE'||c.f==='FOIL'))||inv[1]],['v41_c.png',pick(c=>c.r==='R'||c.f==='PRISM'||c.f==='GOLD')||inv[2]]];
 for(const [file,inst] of shots){
  if(!inst)continue;
  await p.evaluate(i=>{const c=S.col.cards.find(x=>x.i===i);detailModal(c)},inst.i);
  await new Promise(r=>setTimeout(r,650));
  await p.screenshot({path:file});
  await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on')});
  await new Promise(r=>setTimeout(r,250));
  console.log(file, JSON.stringify(inst));
 }
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
