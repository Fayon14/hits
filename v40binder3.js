const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:860}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 const found=await p.evaluate(()=>{
  const list=S.col.cards.filter(c=>S.byId[c.i]&&S.byId[c.i].si>1050);
  const out=[];
  for(const inst of list){
   const def=S.byId[inst.i];
   if(out.length>=4)break;
   detailModal(inst);
   const m=document.querySelector('#modal');
   const h3=m.querySelector('.box h3');
   const ab=m.querySelector('.box .small.dim');
   const pen=m.querySelector('.box .pen');
   out.push({name:h3?h3.textContent:'',si:def.si,r:def.r,kw:def.kw,ab:ab?ab.textContent:'',fl:pen?pen.textContent:''});
   m.classList.remove('on');
  }
  return out;
 });
 console.log(JSON.stringify(found,null,1));
 // screenshot two of them
 for(let k=0;k<2;k++){
  await p.evaluate((k)=>{
   const list=S.col.cards.filter(c=>S.byId[c.i]&&S.byId[c.i].si>1050);
   detailModal(list[k]);
  },k);
  await new Promise(r=>setTimeout(r,500));
  await p.screenshot({path:'v40nc'+(k+1)+'.png'});
  await p.evaluate(()=>{const m=document.querySelector('#modal');m.classList.remove('on')});
 }
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
