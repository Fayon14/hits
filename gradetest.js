const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:430,height:900}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text())});
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 // login as grtestx1 (has 1 graded card g=5.5, credit 80)
 const tok=process.env.GTOK;
 await p.evaluate(t=>localStorage.setItem('hits_auth',JSON.stringify({name:'grtestx1',token:t,sec:'x'})),tok);
 await p.reload({waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 // go to binder
 await click(p,"[data-v='binder']");await new Promise(r=>setTimeout(r,900));
 // click the graded card (first slot) to open modal
 const opened=await p.evaluate(()=>{const c=document.querySelector('.pocket .card, .pocket');if(!c)return 'no card node';c.click();return null});
 if(opened)throw new Error(opened);
 await new Promise(r=>setTimeout(r,900));
 await p.screenshot({path:'shot_grademodal.png'});
 // does the grade button exist and respond?
 const btn=await p.evaluate(()=>{const g=document.querySelector('#grd');return g?g.textContent:'NO #grd BUTTON'});
 console.log('grade button:',btn);
 if(btn!=='NO #grd BUTTON'){await click(p,'#grd');await new Promise(r=>setTimeout(r,1500));
  await p.screenshot({path:'shot_grading.png'});
  const st=await p.evaluate(()=>{const s=document.querySelector('#pstage');return s?s.textContent:'no pstage'});
  console.log('press stage:',st);
  await new Promise(r=>setTimeout(r,15000));
  await p.screenshot({path:'shot_graded.png'});
  const st2=await p.evaluate(()=>{const s=document.querySelector('#pstage');return s?s.textContent:'no pstage'});
  console.log('after press:',st2);}
 console.log('errors:',JSON.stringify(errs));
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
