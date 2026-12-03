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
  const out=[];
  for(const n of [224,241]){
   const svg=cardArt(byId['fm03'],{n:n,f:'LIM',g:0},{});
   const ds=[...svg.matchAll(/\bd="([^"]+)"/g)].map(m=>m[1]);
   const wob=ds.filter(d=>(d.match(/Q/g)||[]).length>=3);
   const div=document.createElement('div');document.body.appendChild(div);
   div.innerHTML='<div class="art">'+svg+'</div>';
   const Ls=[...div.querySelectorAll('path')].map(el=>{let L=0;try{L=el.getTotalLength()}catch(e){L=-1}return L});
   out.push({n:n,wob:wob,Ls:Ls});
   div.remove();
  }
  return out;
 });
 res.forEach(r=>{console.log('n='+r.n,'path lengths:',JSON.stringify(r.Ls));r.wob.forEach(d=>console.log('WOB D:',d))});
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
