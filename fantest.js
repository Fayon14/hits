const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const tap=async p=>{await p.evaluate(()=>{const st=document.querySelector('#stg');if(!st)return 'missing';
 const r=st.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
 const e=document.elementFromPoint(x,y);if(!e)return 'nopoint';
 ['pointerdown','pointerup','mousedown','mouseup','click','touchstart','touchend'].forEach(t=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:x,clientY:y,pointerId:1})));return null}).then(r=>{if(r)throw new Error(r)})};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:430,height:900}});
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 const S='ft'+Math.floor(Math.random()*90000);
 await p.type('#un',S);await p.type('#pw','secretpass99');
 await p.click('#reg');await p.waitForSelector('#app .v-counter',{timeout:15000});
 await new Promise(r=>setTimeout(r,600));await p.click('#buypack');
 await p.waitForSelector('#rip.on',{timeout:9000});await new Promise(r=>setTimeout(r,700));
 await tap(p);
 for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,1000));
  const st=await p.evaluate(()=>({fan:!!document.querySelector('#fan'),fcs:document.querySelectorAll('.fc').length,riphint:(document.querySelector('#riphint')||{}).textContent||'',cls:(document.querySelector('#rip')||{}).className}));
  if(st.fan||st.fcs){console.log('fan appeared after',i+1,'s, cards:',st.fcs);break}
  if(i===5){await p.screenshot({path:'shot_tap6.png'})}}
 await new Promise(r=>setTimeout(r,2200));
 await p.screenshot({path:'shot_fan.png'});
 const fin=await p.evaluate(()=>({fcs:document.querySelectorAll('.fc').length,flipped:document.querySelectorAll('.fc.flipped').length}));
 console.log('final:',JSON.stringify(fin),'errors:',JSON.stringify(errs));
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
