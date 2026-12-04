const fs=require('fs');
const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
let src=fs.readFileSync('art_v3.js','utf8');
const mulberry=a=>{return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>15,1|a);t=t+(t^t>>13)|0;return((t^t>>>14)>>>0)/4294967296}};
const fn=new Function('mulberry',src+'\nreturn cardArt;')(mulberry);
const cards=JSON.parse(fs.readFileSync('cards1050.json','utf8'));
const sample=[];
for(let i=0;i<cards.length;i+=7)sample.push(cards[i]);
const fins=['BASE','FOIL','HOLO','PRISM','GOLD','SKETCH','NEON','LIM'];
let cells='';
for(let i=0;i<sample.length&&i<144;i++){
 const c=sample[i];const fin=fins[i%fins.length];
 const svg=fn(c,{f:fin,n:(i%250)+1},null);
 cells+='<div class="c">'+svg+'<div class="lbl">'+c.id+' '+c.n+' '+c.r+' '+fin+'</div></div>';
}
(async()=>{
 const html='<!doctype html><html><body style="margin:0;background:#141210"><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;padding:6px">'+
  cells.replace(/<svg /g,'<svg style="width:100%;height:auto;display:block" ')+'</div><style>.c{position:relative}.lbl{position:absolute;bottom:2px;left:2px;font:6px monospace;color:#fff;background:#000a;padding:1px 2px;z-index:9}</style></body></html>';
 fs.writeFileSync('sheet3.html',html);
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell',defaultViewport:{width:1600,height:2200}});
 const p=await b.newPage();
 await p.goto('file:///workspace/hits/sheet3.html',{waitUntil:'networkidle0'});
 await new Promise(r=>setTimeout(r,2500));
 await p.screenshot({path:'sheet3.png',fullPage:true});
 console.log('rendered',sample.length);
 await b.close();
})();
