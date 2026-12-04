const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 const title=await p.title();
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const chips=await p.evaluate(()=>document.querySelector('.chiprow')?document.querySelector('.chiprow').textContent:'');
 console.log('title:',title);
 console.log('binder chips:',JSON.stringify(chips));
 console.log('ledger:',await p.evaluate(()=>!!document.querySelector('.ledger')));
 // rip a fresh pack
 // raise server-side credit via mail day + restock jobs before buying
 await p.evaluate(async()=>{
  try{const r=await fetch('/api/mailday',{method:'POST',headers:{'authorization':'Bearer '+S.auth.token}});const j=await r.json();if(j.me)S.me=j.me}catch(e){}
  for(let i=0;i<6;i++){
   try{const r=await fetch('/api/job/claim',{method:'POST',headers:{'authorization':'Bearer '+S.auth.token}});const j=await r.json();if(j.me)S.me=j.me;if(S.me.credit>=120)break}catch(e){}
  }
  renderCounter();
 });
 const cred=await p.evaluate(()=>S.me.credit);
 console.log('server credit before buy:',cred);
 await p.waitForFunction(()=>!document.querySelector('.toast'),{timeout:9000}).catch(()=>{});
 await p.evaluate(()=>{const t=document.querySelector('.toast');if(t&&t.remove)t.remove()});
 await p.evaluate(()=>document.querySelector('#buypack').click());
 await p.waitForFunction(()=>document.querySelector('#rip').classList.contains('on'),{timeout:8000});
 await new Promise(r=>setTimeout(r,150));
 await p.screenshot({path:'v40l_pack.png'});
 await p.evaluate(()=>document.querySelector('#pk').click());
 await new Promise(r=>setTimeout(r,460));
 await p.screenshot({path:'v40l_tear.png'});
 await new Promise(r=>setTimeout(r,1300));
 await p.screenshot({path:'v40l_reveal.png'});
 const st=await p.evaluate(()=>({cnt:document.querySelector('#revcount')?document.querySelector('#revcount').textContent:'',cells:(document.querySelector('#rvs')||{children:[]}).children.length}));
 console.log('reveal:',JSON.stringify(st));
 // flip one card to see art close up
 await p.evaluate(()=>{const c=document.querySelector('#rvs').children[0];if(c)c.dispatchEvent(new MouseEvent('click',{bubbles:true}))});
 await new Promise(r=>setTimeout(r,600));
 await p.screenshot({path:'v40l_card.png'});
 // binder view via nav
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/to the binder/i.test(x.textContent));if(b)b.click()});
 await new Promise(r=>setTimeout(r,1100));
 await p.screenshot({path:'v40l_binder.png'});
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
