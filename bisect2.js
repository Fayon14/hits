const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 let errs=0;
 p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Expected number'))errs++});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 const res=await p.evaluate(async()=>{
  const set=(await (await fetch('/api/cards')).json()).cards;
  const byId={};set.forEach(c=>byId[c.id]=c);
  const svg=cardArt(byId['fm03'],{n:224,f:'LIM',g:0},{});
  const div=document.createElement('div');div.innerHTML=svg;
  // find the wob paths (>=3 Q)
  const out=[];
  div.querySelectorAll('path').forEach((el,i)=>{
    const d=el.getAttribute('d')||'';
    if((d.match(/Q/g)||[]).length>=3)out.push({i:i,d:d,codes:[...d.slice(d.indexOf('Q58.3')-2,d.indexOf('Q58.3')+12)].map(c=>c.charCodeAt(0))});
  });
  return out;
 });
 res.forEach(r=>console.log('path',r.i,'D:',r.d,'\n  codes around Q58.3:',JSON.stringify(r.codes)));
 // now insert the wob path alone
 for(const r of [{d:'M34.0 77.7 L34.0 60.5 Q50 38.3 66.0 60.5 L66.0 77.7 L42.3 80.6 Q47.6 86.6 L53.0 80.6 Q58.3 86.6 L63.6 80.6 Q68.9 86.6 L34.0 77.7 Z'}]){
  const e0=errs;
  await p.evaluate((d)=>{
   const d2=document.createElement('div');
   d2.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140"><path d="'+d+'" fill="none"/></svg>';
   d2.remove();
  },r.d);
  await new Promise(r=>setTimeout(r,300));
  console.log('wob path alone → errors:'+(errs-e0));
 }
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
