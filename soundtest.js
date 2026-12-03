const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 await p.evaluateOnNewDocument(()=>{
  window.__snd={ctx:0,osc:0,buf:0,gain:0};
  const RealAC=window.AudioContext||window.webkitAudioContext;
  function FakeAC(){window.__snd.ctx++;this.destination={};this.currentTime=0;this.sampleRate=44100;this.state='running';
   this.createOscillator=()=>{window.__snd.osc++;return{type:'',frequency:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){return this},start(){},stop(){}}};
   this.createGain=()=>{window.__snd.gain++;return{gain:{value:1,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){return this}}};
   this.createBuffer=()=>({getChannelData:()=>new Float32Array(4410)});
   this.createBufferSource=()=>{window.__snd.buf++;return{buffer:null,connect(){return this},start(){},stop(){}}};
   this.createBiquadFilter=()=>({type:'',frequency:{value:0},Q:{value:0},connect(){return this}});
   this.createDynamicsCompressor=()=>({connect(){return this}});
   this.resume=async()=>{};}
  window.AudioContext=FakeAC;window.webkitAudioContext=FakeAC;
 });
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://hits.fayon14.workers.dev/',{waitUntil:'networkidle2',timeout:45000});
 await p.type('#un','sndtest'+Math.floor(Math.random()*99999));
 await p.type('#pw','soundpass123');
 await p.click('#reg');
 await p.waitForSelector('.v-counter.on',{timeout:20000});
 await new Promise(r=>setTimeout(r,600));
 const mail=await p.$('#mail');if(mail){await mail.click();await new Promise(r=>setTimeout(r,500))}
 await p.click('#buypack');await p.waitForSelector('#rip.on',{timeout:20000});
 await p.click('#pk');await new Promise(r=>setTimeout(r,1600));
 for(let i=0;i<5;i++){const u=await p.$$('.fan .fc:not(.flipped)');if(!u.length)break;await u[0].click();await new Promise(r=>setTimeout(r,350))}
 await new Promise(r=>setTimeout(r,800));
 const s=await p.evaluate(()=>window.__snd);
 const hasEngine=await p.evaluate(()=>typeof window.tone==='function'||typeof window.noise==='function'||!!document.querySelector('script')&&/tone|noise/i.test(document.body.innerText.length+''));
 await b.close();
 console.log('audio events during register/mail/rip/flip:',JSON.stringify(s));
 console.log('page errors:',JSON.stringify(errs));
 console.log(s.osc>0||s.buf>0?'SOUND ENGINE FIRED':'NO AUDIO ACTIVITY');
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
