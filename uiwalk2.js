const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text())});
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 await p.type('#un','uiwalk7');await p.type('#pw','freshpass88');
 await click(p,'#log');await new Promise(r=>setTimeout(r,1800));
 console.log('logged in, credit:',await p.evaluate(()=>document.querySelector('.tag')?document.querySelector('.tag').textContent:'?'));
 // claim mail day via the package UI
 const mail=await p.evaluate(()=>{const m=document.querySelector('#mail');if(m){m.click();return 'claimed'}return 'no package (mailday already taken?)'});
 console.log('mail:',mail);await new Promise(r=>setTimeout(r,1200));
 console.log('credit after mail:',await p.evaluate(()=>document.querySelector('.tag').textContent));
 // buy a pack through the shop UI
 await click(p,'#buypack');await new Promise(r=>setTimeout(r,1600));
 console.log('credit after buy:',await p.evaluate(()=>document.querySelector('.tag').textContent));
 await p.screenshot({path:'shot_walk_rip1.png'});
 // rip: tap anywhere on the pack stage
 const rip=await p.evaluate(()=>{const pk=document.querySelector('#pk')||document.querySelector('#stg');if(!pk)return 'no rip target';pk.click();return 'tapped '+pk.id});
 console.log(rip);
 await new Promise(r=>setTimeout(r,2500));
 await p.screenshot({path:'shot_walk_rip2.png'});
 await new Promise(r=>setTimeout(r,11000));
 const skip=await p.evaluate(()=>{const s=document.querySelector('#skipReveal');if(s){s.click();return 'skip clicked'}const st=document.querySelector('#pstage');return st?'stage: '+st.textContent.slice(0,40):'no stage'});
 console.log(skip);await new Promise(r=>setTimeout(r,1000));
 await click(p,"[data-v='binder']");await new Promise(r=>setTimeout(r,1200));
 await p.screenshot({path:'shot_walk_binder2.png'});
 const state=await p.evaluate(()=>{const w=document.querySelector('#worthline');const badges=[...document.querySelectorAll('.valbadge')].map(b=>b.textContent);return JSON.stringify({worth:w?w.textContent:'?',n:S.col.cards.length,badges:badges.slice(0,5)})});
 console.log('binder state:',state);
 console.log('errors:',JSON.stringify(errs));
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
