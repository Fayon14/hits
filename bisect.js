const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 let errs=0;
 p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Expected number'))errs++});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 const parts=await p.evaluate(async()=>{
  const set=(await (await fetch('/api/cards')).json()).cards;
  const byId={};set.forEach(c=>byId[c.id]=c);
  const svg=cardArt(byId['fm03'],{n:224,f:'LIM',g:0},{});
  const div=document.createElement('div');div.innerHTML=svg;
  const svgEl=div.querySelector('svg');
  return [...svgEl.childNodes].map(n=>n.nodeType===1?n.outerHTML:('#'+n.nodeType));
 });
 console.log('parts:',parts.length);
 for(let i=0;i<parts.length;i++){
  const e0=errs;
  await p.evaluate((html)=>{
   const d=document.createElement('div');
   d.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140">'+html+'</svg>';
   d.remove();
  },parts[i]);
  await new Promise(r=>setTimeout(r,250));
  console.log('part',i,'errors:'+(errs-e0),parts[i].slice(0,110).replace(/\n/g,' '));
 }
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
