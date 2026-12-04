const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:1240,height:900}});
 const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file:///workspace/hits/game.html',{waitUntil:'networkidle2',timeout:60000});
 await p.waitForFunction(()=>typeof cardArt==='function'&&typeof S!=='undefined',{timeout:20000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 // pick one def per (rarity, finish, family) combo
 await p.evaluate(()=>{
  const all=Object.values(S.byId);
  const picks=[];
  const want=[['C','BASE','FM'],['C','FOIL','DN'],['U','HOLO','RS'],['U','BASE','AC'],['R','BASE','BS'],['R','PRISM','DI'],['E','BASE','FM'],['E','GOLD','DN'],['L','LIM','RS'],['L','NEON','AC']];
  for(const [r,f,fa] of want){
   const d=all.find(x=>(x.r||'C')===r&&x.fa===fa);
   if(d)picks.push([d,f]);
  }
  window.__picks=picks.map(([d,f])=>({id:d.i,r:d.r,fa:d.fa,n:d.n}));
  const host=document.createElement('div');host.id='artgrid';
  host.style.cssText='position:fixed;inset:0;background:#20242B;z-index:99999;display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:12px;';
  host.innerHTML=picks.map(([d,f],i)=>{
   const inst={f,n:((d.si%250)+1),uid:i+1,g:0};
   return '<div style="position:relative">'+cardArt(d,inst)+'</div>';
  }).join('');
  document.body.appendChild(host);
 });
 await new Promise(r=>setTimeout(r,1400));
 await p.screenshot({path:'art5_grid.png'});
 console.log('picks:',JSON.stringify(await p.evaluate(()=>window.__picks)));
 console.log('ERRORS:',errs.length?errs.join('|'):'none');
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
