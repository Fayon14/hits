const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();await p.setViewport({width:1000,height:780});
 let errs=0;const frag=[];
 p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Expected number')){errs++;frag.push(m.text())}});
 for(let run=1;run<=10;run++){
  await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
  await p.type('#un','lp'+run+Math.floor(Math.random()*999));
  await p.type('#pw','lppass12345');
  await p.click('#reg');
  await p.waitForSelector('.v-counter.on',{timeout:20000});
  await new Promise(r=>setTimeout(r,400));
  const mail=await p.$('#mail'); if(mail){await mail.click();await new Promise(r=>setTimeout(r,400))}
  const packs=2;
  for(let pk=0;pk<packs;pk++){
   const has=await p.evaluate(()=>!!document.querySelector('#buypack')&&document.querySelector('#buypack').disabled!==true);
   if(!has)break;
   await p.click('#buypack');await p.waitForSelector('#rip.on',{timeout:20000});
   await p.click('#pk');await new Promise(r=>setTimeout(r,1300));
   for(let i=0;i<5;i++){const u=await p.$$('.fan .fc:not(.flipped)');if(!u.length)break;await u[0].click();await new Promise(r=>setTimeout(r,300))}
   await new Promise(r=>setTimeout(r,900));
   // in-page check: any path with zero geometry?
   const zero=await p.evaluate(()=>{
    const out=[];
    document.querySelectorAll('#stg path, .card path').forEach(el=>{
     let L=0;try{L=el.getTotalLength()}catch(e){L=-1}
     if(L<=0)out.push({d:el.getAttribute('d'),svg:el.closest('svg').outerHTML.slice(0,400)});
    });
    return out;
   });
   if(zero.length||frag.length){
    console.log('RUN',run,'pack',pk,'zero-geom paths:',zero.length,'errors so far:',errs);
    zero.forEach(z=>console.log('ZERO D:',z.d,'||SVG:',z.svg));
    frag.forEach(f=>console.log('FRAG:',f.slice(0,150)));
    await b.close();process.exit(0);
   }
   const d=await p.$('#donerip');if(d){await d.click();await new Promise(r=>setTimeout(r,700))}
  }
 }
 console.log('no failure in 10 runs; total errors:',errs);
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
