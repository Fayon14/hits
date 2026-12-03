const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
const D='M34.0 77.7 L34.0 60.5 Q50 38.3 66.0 60.5 L66.0 77.7 L42.3 80.6 Q47.6 86.6 L53.0 80.6 Q58.3 86.6 L63.6 80.6 Q68.9 86.6 L34.0 77.7 Z';
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 let errs=0;
 p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Expected number'))errs++});
 await p.goto('about:blank');
 async function step(label,fn){
  const e0=errs;
  await p.evaluate(fn);
  await new Promise(r=>setTimeout(r,600));
  console.log(label,'→ errors:'+(errs-e0));
 }
 await step('A setAttribute wob d',()=>{const el=document.createElementNS('http://www.w3.org/2000/svg','path');document.body.appendChild(el);el.setAttribute('d','M34.0 77.7 L34.0 60.5 Q50 38.3 66.0 60.5 L66.0 77.7 L42.3 80.6 Q47.6 86.6 L53.0 80.6 Q58.3 86.6 L63.6 80.6 Q68.9 86.6 L34.0 77.7 Z')});
 await step('B innerHTML wob path',()=>{const d=document.createElement('div');document.body.appendChild(d);d.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140"><path d="M34.0 77.7 L34.0 60.5 Q50 38.3 66.0 60.5 L66.0 77.7 L42.3 80.6 Q47.6 86.6 L53.0 80.6 Q58.3 86.6 L63.6 80.6 Q68.9 86.6 L34.0 77.7 Z" fill="none"/></svg>'});
 await step('C innerHTML plain path',()=>{const d=document.createElement('div');document.body.appendChild(d);d.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140"><path d="M10 10 L90 10 L90 90 Z" fill="none"/></svg>'});
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
