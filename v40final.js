const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const n=await p.evaluate(()=>Object.keys(S.byId).length);
 console.log('cards loaded:',n);
 // ledger + one full rip on live site
 console.log('ledger:',await p.evaluate(()=>!!document.querySelector('.ledger')));
 await p.evaluate(()=>{S.me.credit=Math.max(S.me.credit,200)});
 await p.evaluate(()=>renderCounter());
 await p.evaluate(()=>document.querySelector('#buypack').click());
 await p.waitForFunction(()=>document.querySelector('#rip').classList.contains('on'),{timeout:8000});
 await new Promise(r=>setTimeout(r,200));
 await p.screenshot({path:'v40f_pack.png'});
 await p.evaluate(()=>document.querySelector('#pk').click());
 await new Promise(r=>setTimeout(r,500));
 await p.screenshot({path:'v40f_tear.png'});
 await new Promise(r=>setTimeout(r,1300));
 await p.screenshot({path:'v40f_reveal.png'});
 const st=await p.evaluate(()=>({cnt:document.querySelector('#revcount')?document.querySelector('#revcount').textContent:'',cells:(document.querySelector('#rvs')||{children:[]}).children.length}));
 console.log('reveal:',JSON.stringify(st));
 await p.evaluate(()=>document.querySelector('#donerip')?document.querySelector('#donerip').click():null);
 await new Promise(r=>setTimeout(r,600));
 // binder: find a new card (si>1050) and open its detail
 await p.evaluate(()=>{const btns=[...document.querySelectorAll('#nav button')];const bb=btns.find(x=>x.textContent.toLowerCase().includes('binder'));if(bb)bb.click()});
 await new Promise(r=>setTimeout(r,800));
 await p.screenshot({path:'v40f_binder.png'});
 // render three brand-new cards large via cardArt
 const art=await p.evaluate(()=>{const ids=Object.values(S.byId).filter(d=>d.si>1040).slice(0,3).map(d=>d.id);return ids});
 console.log('new ids shown:',JSON.stringify(art));
 await p.evaluate((ids)=>{window.__art=ids.map(id=>cardArt(S.byId[id],{f:'BASE',n:1},{})).join('|').length},art);
 console.log('artgen ok:',await p.evaluate(()=>window.__art>5000));
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
