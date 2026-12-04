const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,defaultViewport:{width:940,height:820}});
 const p=await b.newPage();
 p.on('pageerror',e=>console.log('PAGEERR:',e.message));
 p.on('response',r=>{if(r.url().includes('/api/pack'))console.log('pack api:',r.status())});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:60000});
 await p.type('#un','v3chk2');await p.type('#pw','v3pass123');await p.click('#log');
 await p.waitForFunction(()=>S.me&&S.me.name==='v3chk2',{timeout:30000});
 await new Promise(r=>setTimeout(r,800));
 const info=await p.evaluate(()=>{const el=document.querySelector('#buypack');const r=el.getBoundingClientRect();return{onclick:typeof el.onclick,disabled:el.disabled,rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],topAtCenter:(function(){const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e?e.tagName+'.'+e.className+'#'+(e.id||'-'):'none'})(),ripping:S.ripping}});
 console.log(JSON.stringify(info));
 await p.click('#buypack').catch(e=>console.log('click err',e.message));
 await new Promise(r=>setTimeout(r,1200));
 console.log('rip on:',await p.evaluate(()=>document.querySelector('#rip').classList.contains('on')));
 await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
