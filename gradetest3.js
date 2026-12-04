const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text())});
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 await p.evaluate(t=>localStorage.setItem('hits_auth',JSON.stringify({name:'grtestx1',token:t,sec:'x'})),process.env.GTOK);
 await p.reload({waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1500));
 await click(p,"[data-v='binder']");await new Promise(r=>setTimeout(r,900));
 // click an UNGRADED card (second pocket)
 const opened=await p.evaluate(()=>{const pks=document.querySelectorAll('.pocket');for(const pk of pks){const cd=pk.querySelector('.card');if(cd&&!pk.querySelector('.slab')){cd.click();return 'clicked ungraded '+cd.className}}const sl=document.querySelector('.pocket .slab');if(sl){sl.click();return 'clicked graded'}return 'none'});
 console.log(opened);
 await new Promise(r=>setTimeout(r,900));
 await p.screenshot({path:'shot_grademodal.png'});
 const vis=await p.evaluate(()=>{const g=document.querySelector('#grd');if(!g)return 'no grd';const r=g.getBoundingClientRect();return 'grd at '+Math.round(r.x)+','+Math.round(r.y)+' size '+Math.round(r.width)+'x'+Math.round(r.height)+' inview:'+(r.y>=0&&r.y<844)});
 console.log('button:',vis);
 if(await p.evaluate(()=>!!document.querySelector('#grd'))){
  await click(p,'#grd');await new Promise(r=>setTimeout(r,1200));
  await p.screenshot({path:'shot_press.png'});
  const st=await p.evaluate(()=>{const s=document.querySelector('#pstage');return s?s.textContent:'no press modal'});
  console.log('press stage:',st);
  await new Promise(r=>setTimeout(r,15000));
  await p.screenshot({path:'shot_graded_done.png'});
  const st2=await p.evaluate(()=>{const s=document.querySelector('#pstage');return s?s.textContent:'gone'});
  const cred=await p.evaluate(()=>{const t=document.querySelector('.tag');return t?t.textContent:'?'});
  console.log('after:',st2,'credit tag:',cred);
 }
 console.log('errors:',JSON.stringify(errs));
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
