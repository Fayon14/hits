const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:820}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 let credit=await p.evaluate(()=>S.me.credit);
 if(credit<220){await p.evaluate(async()=>{await fetch('/api/job/start',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+S.auth.token},body:JSON.stringify({id:'restock'})})});await new Promise(r=>setTimeout(r,37500));credit=await p.evaluate(async()=>{const r=await fetch('/api/job/claim',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+S.auth.token},body:'{}'});const j=await r.json();if(j.me){S.me=j.me;S.col=j.me.col;renderTop();renderCounter();return j.me.credit}return 0});}
 console.log('credit',credit);
 await p.evaluate(()=>document.querySelector('#buypack').click());
 await p.waitForFunction(()=>document.querySelector('#rip').classList.contains('on'),{timeout:8000});
 await p.evaluate(()=>document.querySelector('#pk').click());
 await new Promise(r=>setTimeout(r,1800));
 await p.evaluate(()=>document.querySelector('#rvn').click());
 await new Promise(r=>setTimeout(r,900));
 const st=await p.evaluate(()=>{const rvs=document.querySelector('#rvs');return{flipped:[].map.call(rvs.children,c=>c.classList.contains('flipped')),cnt:document.querySelector('#revcount').textContent}});
 console.log('after next:',JSON.stringify(st));
 await p.screenshot({path:'v31_reveal_next.png'});
 await p.evaluate(()=>document.querySelector('#rvn').click());
 await new Promise(r=>setTimeout(r,900));
 const st2=await p.evaluate(()=>{const rvs=document.querySelector('#rvs');return{flipped:[].map.call(rvs.children,c=>c.classList.contains('flipped')),cnt:document.querySelector('#revcount').textContent}});
 console.log('after next2:',JSON.stringify(st2));
 await p.screenshot({path:'v31_reveal_next2.png'});
 // swipe back left
 await p.evaluate(()=>document.querySelector('#rvp').click());
 await new Promise(r=>setTimeout(r,900));
 console.log('after prev:',await p.evaluate(()=>document.querySelector('#revcount').textContent));
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
