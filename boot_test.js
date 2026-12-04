const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fs=require('fs');
(async()=>{
 const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:460,height:820}});
 const page=await browser.newPage();
 const errs=[];
 page.on('pageerror',e=>errs.push('PAGEERROR: '+e.message));
 await page.goto('file:///workspace/hits/game.html',{waitUntil:'networkidle2',timeout:30000});
 await wait(1200);
 const cards=JSON.parse(fs.readFileSync('cards1050.json','utf8'));
 const out=await page.evaluate((cards)=>{
  try{
   const pick=['fm01','fm16','bs01','ac05','di10','rs07'];
   const chosen=pick.map(id=>cards.find(c=>c.id===id)).filter(Boolean);
   const fin=['BASE','HOLO','GOLD','LIM'];
   let html='';
   chosen.forEach((c,i)=>{html+='<div class="art">'+cardArt(c,{f:fin[i%fin.length],n:1},null)+'</div>'});
   document.getElementById('app').innerHTML='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:10px;background:#F3EEE3">'+html+'</div>';
   return 'ok '+chosen.length+' of '+cards.length;
  }catch(e){return 'ERR '+e.message}
 },cards);
 await wait(900);
 await page.screenshot({path:'/workspace/hits/boot_cards.png'});
 console.log(out);
 console.log('errors:',errs.length?errs:'none');
 await browser.close();
})();
