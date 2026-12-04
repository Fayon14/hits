const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 await p.evaluate(()=>{const bb=[...document.querySelectorAll('#nav button')].find(x=>/binder/i.test(x.textContent));if(bb)bb.click()});
 await p.waitForFunction(()=>document.querySelector('.grid9')&&document.querySelector('.grid9').children.length>0,{timeout:8000});
 const found=await p.evaluate(async()=>{
  const out=[];
  const pockets=[...document.querySelectorAll('.grid9 .pocket')];
  for(let i=0;i<pockets.length&&out.length<3;i++){
   pockets[i].dispatchEvent(new MouseEvent('click',{bubbles:true}));
   await new Promise(r=>setTimeout(r,420));
   const m=document.querySelector('#modal');
   if(!m||!m.classList.contains('on'))continue;
   const h3=m.querySelector('.box h3');
   const nm=h3?h3.textContent.trim():'';
   const def=Object.values(S.byId).find(d=>d.n===nm);
   if(def&&def.si>1050){
    const ab=m.querySelector('.box .small.dim');
    const pen=m.querySelector('.box .pen');
    out.push({name:nm,si:def.si,r:def.r,kw:def.kw,ab:ab?ab.textContent:'',fl:pen?pen.textContent:''});
    if(out.length===1){p.screenshot?0:0}
   }
   const x=m.querySelector('.x');if(x)x.click();
   await new Promise(r=>setTimeout(r,220));
  }
  return out;
 });
 console.log(JSON.stringify(found,null,1));
 // screenshot two new-card modals for a look at the art
 for(let k=0;k<2;k++){
  await p.evaluate((k)=>{
   const pockets=[...document.querySelectorAll('.grid9 .pocket')];
   for(const pk of pockets){
    pk.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    return new Promise(res=>{setTimeout(()=>{
     const m=document.querySelector('#modal');
     const h3=m&&m.querySelector('.box h3');
     const nm=h3?h3.textContent.trim():'';
     const def=Object.values(S.byId).find(d=>d.n===nm);
     if(def&&def.si>1050){window.__nm=nm;res(true)}
     const x=m.querySelector('.x');if(x)x.click();
     setTimeout(()=>res(false),150);
    },420)});
   }
  },k);
 }
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
