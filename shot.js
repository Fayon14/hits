const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:430,height:900}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text())});
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 const S='vs'+Math.floor(Math.random()*90000);
 await p.type('#un',S);await p.type('#pw','secretpass99');
 await click(p,'#reg');
 try{await p.waitForSelector('#app .v-counter',{timeout:15000})}catch(e){
  const toast=await p.evaluate(()=>{const t=document.querySelector('#toast');return t?t.textContent:'(none)'});
  throw new Error('register failed, toast: '+toast)}
 await new Promise(r=>setTimeout(r,900));
 await p.screenshot({path:'shot_counter.png'});
 console.log('counter ok');
  await click(p,'#buypack');
 await p.waitForSelector('#rip.on',{timeout:9000});
 await new Promise(r=>setTimeout(r,700));
 await p.screenshot({path:'shot_pack.png'});
 await click(p,'#stg');
 try{await p.waitForSelector('#fan',{timeout:9000})}catch(e){console.log('fan never appeared')}
 await p.waitForFunction(()=>document.querySelectorAll('#fan .fc').length>=5,{timeout:9000}).catch(()=>console.log('no cards in fan'));
 await new Promise(r=>setTimeout(r,2400));
 await p.screenshot({path:'shot_rip_mid.png'});
 console.log('rip mid ok');
 for(let i=0;i<2;i++){await p.evaluate(()=>{const f=document.querySelector('#rip .fan')||document.querySelector('#fan');const c=[...f.querySelectorAll('.fc')].find(x=>!x.classList.contains('flipped'));if(c)c.click()});await new Promise(r=>setTimeout(r,700))}
 await p.screenshot({path:'shot_rip_stack.png'});
 console.log('rip stack ok');
 for(let i=0;i<3;i++){await p.evaluate(()=>{const f=document.querySelector('#rip .fan')||document.querySelector('#fan');const c=[...f.querySelectorAll('.fc')].find(x=>!x.classList.contains('flipped'));if(c)c.click()});await new Promise(r=>setTimeout(r,700))}
 await new Promise(r=>setTimeout(r,1500));
 await click(p,'[data-v="binder"]');await new Promise(r=>setTimeout(r,800));
 await p.screenshot({path:'shot_binder.png'});
 await click(p,'[data-v="work"]');await new Promise(r=>setTimeout(r,1000));
 await click(p,'[data-job="sort"]');await new Promise(r=>setTimeout(r,1300));
 await p.screenshot({path:'shot_work.png'});
 await click(p,'[data-v="market"]');await new Promise(r=>setTimeout(r,1300));
 await p.screenshot({path:'shot_market.png'});
 console.log('errors:',JSON.stringify(errs));
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
