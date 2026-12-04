const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const ex=await chromium.executablePath();
 const b=await puppeteer.launch({executablePath:ex,args:chromium.args,headless:true,defaultViewport:{width:940,height:820}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERR: '+e.message));
 p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const credit=await p.evaluate(()=>S.me.credit);
 console.log('login ok, credit',credit);
 if(credit<220){
  await p.evaluate(async()=>{await fetch('/api/job/start',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+S.auth.token},body:JSON.stringify({id:'restock'})})});
  await new Promise(r=>setTimeout(r,37500));
  const c2=await p.evaluate(async()=>{const r=await fetch('/api/job/claim',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+S.auth.token},body:'{}'});const j=await r.json();return j.me?j.me.credit:JSON.stringify(j)});
  console.log('after restock claim:',c2);
 }
 // counter
 const hasBrowse=await p.evaluate(()=>!!$('#pkbrowse'));
 console.log('browse btn:',hasBrowse);
 await p.screenshot({path:'v31_counter.png'});
 // pack browser
 await p.click('#pkbrowse');await p.waitForSelector('.pbcell',{timeout:8000});
 await new Promise(r=>setTimeout(r,600));
 let st=await p.evaluate(()=>{const r=document.querySelector('.pbrow');return{cells:r.children.length,hot:[].map.call(r.children,c=>c.classList.contains('hot')),scroll:r.scrollLeft}});
 console.log('browser:',JSON.stringify(st));
 await p.screenshot({path:'v31_browser.png'});
 // scroll right via mouse wheel-ish: scrollBy then settle
 await p.evaluate(()=>{const r=document.querySelector('.pbrow');const c=r.children[1];r.scrollTo({left:c.offsetLeft-(r.clientWidth-c.offsetWidth)/2,behavior:'auto'})});
 await new Promise(r=>setTimeout(r,700));
 st=await p.evaluate(()=>{const r=document.querySelector('.pbrow');return{hot:[].map.call(r.children,c=>c.classList.contains('hot')),scroll:r.scrollLeft}});
 console.log('after scroll:',JSON.stringify(st));
 await p.screenshot({path:'v31_browser2.png'});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#pbclose');await new Promise(r=>setTimeout(r,300));
 const closed=await p.evaluate(()=>!$('#rip').classList.contains('on'));
 console.log('closed:',closed);
 // rip fresh pack
 p.on('response',r=>{if(r.url().includes('/api/pack'))console.log('pack api:',r.status())});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#buypack');
 try{await p.waitForFunction(()=>document.querySelector('#rip')&&document.querySelector('#rip').classList.contains('on'),{timeout:8000})}
 catch(e){const t=await p.evaluate(()=>({rip:document.querySelector('#rip')?document.querySelector('#rip').className:'none',toast:(document.querySelector('.toast')||{}).textContent||'',dis:document.querySelector('#buypack')?document.querySelector('#buypack').disabled:null}));console.log('NO RIP:',JSON.stringify(t));throw e}
 await p.evaluate(sel=>document.querySelector(sel).click(),'#pk');await new Promise(r=>setTimeout(r,1800));
 st=await p.evaluate(()=>{const rvs=$('#rvs');return{cells:rvs.children.length,flipped:[].map.call(rvs.children,c=>c.classList.contains('flipped')),hot:[].map.call(rvs.children,c=>c.classList.contains('hot')),cnt:$('#revcount')?$('#revcount').textContent:'',bar:!!$('#donerip'),hint:$('#rhint').textContent}});
 console.log('reveal:',JSON.stringify(st));
 await p.screenshot({path:'v31_reveal1.png'});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#rvn');await new Promise(r=>setTimeout(r,900));
 st=await p.evaluate(()=>{const rvs=$('#rvs');return{flipped:[].map.call(rvs.children,c=>c.classList.contains('flipped')),cnt:$('#revcount').textContent,scroll:Math.round(rvs.scrollLeft)}});
 console.log('after next:',JSON.stringify(st));
 await p.screenshot({path:'v31_reveal2.png'});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#rvn');await p.evaluate(sel=>document.querySelector(sel).click(),'#rvn');await new Promise(r=>setTimeout(r,900));
 await p.screenshot({path:'v31_reveal3.png'});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#donerip');await new Promise(r=>setTimeout(r,500));
 console.log('binder shown:',await p.evaluate(()=>S.view));
 // skip path
 await p.evaluate(()=>show('counter'));await new Promise(r=>setTimeout(r,300));
 await p.evaluate(sel=>document.querySelector(sel).click(),'#buypack');await p.waitForFunction(()=>$('#rip').classList.contains('on'),{timeout:8000});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#ripskip');await new Promise(r=>setTimeout(r,700));
 st=await p.evaluate(()=>{const rvs=$('#rvs');return{flipped:[].map.call(rvs.children,c=>c.classList.contains('flipped')),cnt:$('#revcount')?$('#revcount').textContent:'',bars:document.querySelectorAll('#donerip').length,hot:[].map.call(rvs.children,c=>c.classList.contains('hot'))}});
 console.log('skip reveal:',JSON.stringify(st));
 await p.screenshot({path:'v31_skip.png'});
 await p.evaluate(sel=>document.querySelector(sel).click(),'#donerip');await new Promise(r=>setTimeout(r,300));
 // admin UI (fake endpoints)
 await p.evaluate(()=>{
  const users=[{name:'stewiefeh',credit:1234,cards:24,lim:2,luck:1,pitL:0,pitN:0},{name:'v3chk2',credit:555,cards:25,lim:1,luck:1.2,pitL:0,pitN:0}];
  window.__adm=users;
  const of=window.fetch.bind(window);
  window.fetch=(u,o)=>{const s=String(u&&u.url||u);
   if(s.indexOf('/api/admin/panel')>=0)return Promise.resolve(new Response(JSON.stringify({users:__adm,totals:{users:2,cards:49,credit:1789,lims:3}}),{headers:{'content-type':'application/json'}}));
   if(s.indexOf('/api/admin/user')>=0){const nm=decodeURIComponent(s.split('name=')[1]||'');const u=__adm.find(x=>x.name===nm)||__adm[0];
    return Promise.resolve(new Response(JSON.stringify({col:{cards:__adm.find(x=>x.name===nm)?__adm.find(x=>x.name===nm)._c||[]:[]}}),{headers:{'content-type':'application/json'}}));}
   if(s.indexOf('/api/admin/edit')>=0){const body=o&&o.body?JSON.parse(o.body):{};const t=__adm.find(x=>x.name===body.name);if(t){if(body.credit!=null)t.credit=body.credit;if(body.luck!=null)t.luck=body.luck;if(body.add){t._c=(t._c||[]).concat([{uid:Date.now(),i:'new-card',f:body.add.f||'BASE',n:7}]);t.cards=(t.cards||0)+1}}
    return Promise.resolve(new Response(JSON.stringify({ok:true}),{headers:{'content-type':'application/json'}}));}
   return of(u,o)};
  S.me.admin=true;renderNav();show('admin');
 });
 await p.waitForSelector('.adrow',{timeout:8000});
 await new Promise(r=>setTimeout(r,400));
 await p.evaluate(()=>{document.querySelector('.adrow[data-n="v3chk2"]').click()});
 await new Promise(r=>setTimeout(r,600));
 st=await p.evaluate(()=>{const pan=document.querySelector('.adpanel');const row=document.querySelector('.adrow[data-n="v3chk2"]');return{hasPanel:!!pan,underRow:pan?pan.previousElementSibling===row:false,inRow:!!(row&&row.contains(pan)),note:pan?pan.querySelector('#adnote').textContent:'',cards:pan?pan.querySelector('#adcards').textContent.trim().slice(0,60):''}});
 console.log('admin panel:',JSON.stringify(st));
 await p.screenshot({path:'v31_admin.png'});
 // set credit via fake edit
 await p.evaluate(()=>{const pan=document.querySelector('.adpanel');pan.querySelector('#adc').value='777';pan.querySelector('#adcs').click()});
 await new Promise(r=>setTimeout(r,700));
 st=await p.evaluate(()=>{const row=document.querySelector('.adrow[data-n="v3chk2"]');const pan=document.querySelector('.adpanel');return{credit:row.children[1].textContent,note:pan.querySelector('#adnote').textContent}});
 console.log('after credit set:',JSON.stringify(st));
 // grant card
 await p.evaluate(()=>{const pan=document.querySelector('.adpanel');pan.querySelector('#adgr').click()});
 await new Promise(r=>setTimeout(r,700));
 st=await p.evaluate(()=>{const row=document.querySelector('.adrow[data-n="v3chk2"]');const pan=document.querySelector('.adpanel');return{cards:row.children[2].textContent,cardsLine:pan.querySelector('#adcards').textContent.trim().slice(0,80)}});
 console.log('after grant:',JSON.stringify(st));
 // close then reopen other row
 await p.evaluate(()=>{document.querySelector('#adclose').click()});
 await new Promise(r=>setTimeout(r,200));
 st=await p.evaluate(()=>({panels:document.querySelectorAll('.adpanel').length,open:document.querySelectorAll('.adrow.open').length}));
 console.log('closed:',JSON.stringify(st));
 console.log('ERRORS:',errs.length?errs.join(' | '):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
