const puppeteer=require('puppeteer-core');const chromium=require('@sparticuz/chromium');
const fs=require('fs');const path=require('path');
(async()=>{
 // emulate an Android phone the way Chrome on Android reports itself
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:'shell'});
 const p=await b.newPage();
 await p.setUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36');
 await p.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,800));
 await p.type('#un','uiwalk7');await p.type('#pw','freshpass88');
 await p.evaluate(()=>{document.querySelector('#log').click()});
 await new Promise(r=>setTimeout(r,1800));
 const cdp=await p.createCDPSession();
 fs.rmSync('/workspace/hits/dlui',{recursive:true,force:true});fs.mkdirSync('/workspace/hits/dlui');
 await cdp.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:'/workspace/hits/dlui',eventsEnabled:true});
 // open Take the game home and click the real link
 const opened=await p.evaluate(()=>{const d=[...document.querySelectorAll('details')].find(x=>/take the game home/i.test(x.textContent));if(!d)return 'no details';d.open=true;return 'opened'});
 console.log(opened);
 await new Promise(r=>setTimeout(r,500));
 await p.screenshot({path:'/workspace/hits/shot_dl_menu.png'});
  
 // click the real visible link
 const dlDone=new Promise(res=>{cdp.on('Browser.downloadProgress',e=>{if(e.state==='completed')res('completed')});});
 const clicked=await p.evaluate(()=>{const a=[...document.querySelectorAll("a[href*='/download']")].find(x=>x.textContent.includes('Download HITS'));if(!a)return 'missing';a.click();return 'clicked'});
 console.log(clicked);
 const res=await Promise.race([dlDone,new Promise(r=>setTimeout(()=>r('timeout'),15000))]);
 console.log('download event:',res);
 await new Promise(r=>setTimeout(r,1000));
 const files=fs.readdirSync('/workspace/hits/dlui');
 console.log('saved files:',JSON.stringify(files));
 if(files.length){const st=fs.statSync('/workspace/hits/dlui/'+files[0]);console.log('size:',st.size);}
 // also hit the direct URL the way typing it into Chrome does
 const p2=await b.newPage();try{
 const r2=await p2.goto('https://hits.fayon14.workers.dev/download',{waitUntil:'domcontentloaded'});
 console.log('direct /download:',r2.status(),r2.headers()['content-disposition']||'');}catch(e){console.log('direct /download navigation aborted (browser took it as a download):',e.message.split('\n')[0])}
 await b.close()})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
