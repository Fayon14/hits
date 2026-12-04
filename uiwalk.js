const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const click=async(p,sel)=>{const ok=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 'missing:'+s;e.click();return null},sel);if(ok)throw new Error(ok)};
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:390,height:844}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGE:'+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE:'+m.text())});
 await p.goto('https://hits.fayon14.workers.dev',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,800));
 // register as a brand-new user through the UI
 await p.type('#un','uiwalk7');await p.type('#pw','freshpass88');
 await click(p,'#reg');await new Promise(r=>setTimeout(r,1800));
 const after=await p.evaluate(()=>({tag:document.querySelector('.tag')?document.querySelector('.tag').textContent:'?',view:document.querySelector('#app .v-counter')?'counter':'other'}));
 console.log('after register:',JSON.stringify(after));
 // buy a pack through the shop UI
 const packBtn=await p.evaluate(()=>{const els=[...document.querySelectorAll('button,.btn')].map(e=>e.textContent.trim());return els.filter(t=>/pack/i.test(t)).slice(0,4).join('|')||'none seen'});
 console.log('pack buttons:',packBtn);
 const clickedPack=await p.evaluate(()=>{const cands=[...document.querySelectorAll('#app button, #app .btn, #app .pcard, #app .pack')].filter(e=>/standard|pack/i.test(e.textContent||''));if(!cands.length)return 'no pack control';cands[0].click();return 'clicked '+cands[0].className+' "'+cands[0].textContent.trim().slice(0,30)+'"'});
 console.log(clickedPack);await new Promise(r=>setTimeout(r,1500));
 const tag1=await p.evaluate(()=>document.querySelector('.tag')?document.querySelector('.tag').textContent:'?');
 console.log('credit after buy:',tag1);
 // rip the pack (tap anywhere)
 await p.screenshot({path:'shot_walk_shop.png'});
 const rip=await p.evaluate(()=>{const pk=document.querySelector('#pk')||document.querySelector('#stg')||document.querySelector('#rhint');if(!pk)return 'no rip target';pk.click();return 'tapped '+pk.id});
 console.log(rip);await new Promise(r=>setTimeout(r,2200));
 await p.screenshot({path:'shot_walk_rip_mid.png'});
 await new Promise(r=>setTimeout(r,9000));
 // skip reveal if still going
 const skip=await p.evaluate(()=>{const s=document.querySelector('#skipReveal')||document.querySelector('#stg');if(s){s.click();return 'skipped via '+s.id}return 'no skip'});
 console.log(skip);await new Promise(r=>setTimeout(r,1200));
 // binder with the new cards
 const nav=await p.evaluate(()=>{const b=document.querySelector("[data-v='binder']");if(!b)return 'no binder nav';b.click();return 'binder'});
 console.log(nav);await new Promise(r=>setTimeout(r,1200));
 await p.screenshot({path:'shot_walk_binder.png'});
 const state=await p.evaluate(()=>{const w=document.querySelector('#worthline');const badges=[...document.querySelectorAll('.valbadge')].map(b=>b.textContent).slice(0,5);return JSON.stringify({worth:w?w.textContent:'?',badges:badges,slabs:document.querySelectorAll('.slab').length})});
 console.log('binder state:',state);
 // download link: click it for real
 const cdp=await p.createCDPSession();await cdp.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:'/workspace/hits/dlwalk'});
 const link=await p.evaluate(()=>{const a=document.querySelector("a[href='/download']")||[...document.querySelectorAll('a')].find(x=>/download/i.test(x.textContent));if(!a)return 'no download link';a.click();return 'clicked anchor "'+(a.textContent.trim().slice(0,40))+'" href='+a.getAttribute('href')});
 console.log('download:',link);
 await new Promise(r=>setTimeout(r,4000));
 const toast=await p.evaluate(()=>{const t=document.querySelector('#toast');return t?t.textContent:'none'});
 console.log('toast now:',toast);
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
