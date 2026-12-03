const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 p.on('console',m=>{if(m.type()==='error')console.log('PAGE ERR:',m.text().slice(0,220))});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 const res=await p.evaluate(async()=>{
  const set=(await (await fetch('/api/cards')).json()).cards;
  const byId={};set.forEach(c=>byId[c.id]=c);
  const svg=cardArt(byId['fm03'],{n:224,f:'LIM',g:0},{});
  const div=document.createElement('div');document.body.appendChild(div);
  div.innerHTML='<div class="art">'+svg+'</div>';
  const dom= [...div.querySelectorAll('path')].map(el=>el.getAttribute('d'));
  div.remove();
  return {svg:svg, dom:dom};
 });
 // string d's vs dom d's
 const strDs=[...res.svg.matchAll(/\bd="([^"]+)"/g)].map(m=>m[1]);
 console.log('string paths:',strDs.length,'dom paths:',res.dom.length);
 for(let i=0;i<Math.max(strDs.length,res.dom.length);i++){
  const a=strDs[i]||'(none)', c=res.dom[i]||'(none)';
  if(a!==c)console.log('DIFF at',i,'\n STR:',a.slice(0,180),'\n DOM:',c.slice(0,180));
 }
 console.log('done diff');
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
