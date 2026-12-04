
'use strict';
/* ============ HITS · the pack game · client ============ */
const LIVE='https://hits.fayon14.workers.dev';
let API=LIVE;
const APIS=(async()=>{try{const o=location.origin;
 if(o&&o.indexOf('http')===0&&o.indexOf('workers.dev')<0){
  try{const r=await fetch(o+'/health');if(r&&r.ok)API='';else API=LIVE}catch(e){API=LIVE}
 }else API=LIVE;
}catch(e){API=LIVE}return API})();
const FAC={FM:{n:'Flea Market',c:'#8C5A2B'},BS:{n:'Board Shop',c:'#4A6B8A'},AC:{n:'Arcade',c:'#7A3E8A'},DI:{n:'Drive-In',c:'#8A3E4A'},RS:{n:'Record Shop',c:'#A3661F'},DN:{n:'Night Diner',c:'#3E8E8B'}};
const FINS=['BASE','FOIL','HOLO','PRISM','GOLD','SKETCH','NEON','LIM'];
const FINLBL={BASE:'Base',FOIL:'Foil',HOLO:'Holo',PRISM:'Prism',GOLD:'Gold',SKETCH:'Sketch',NEON:'Neon',LIM:'Limited'};
const FINMAX={BASE:999,FOIL:250,HOLO:100,PRISM:150,GOLD:99,SKETCH:60,NEON:35,LIM:50};
const PACKCOST=100,CRATECOST=250,MAILPAY=75,DECKSIZE=12;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'\u00A2'+n.toLocaleString('en-US');
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function todayUTC(){return new Date().toISOString().slice(0,10)}
function toast(msg,ms){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),ms||2400)}
const memStore={};
const Store={ok:(function(){try{localStorage.setItem('__t','1');localStorage.removeItem('__t');return true}catch(e){return false}})(),
 get(k){try{const v=localStorage.getItem(k);if(v!=null)return JSON.parse(v)}catch(e){}return memStore[k]!==undefined?memStore[k]:null},
 set(k,v){memStore[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* ---- state ---- */
const S={auth:null,me:null,cards:[],byId:{},col:{cards:[],deck:[]},view:'counter',fa:'ALL',fin:'ALL',page:0,deckDraft:null,ripping:false};
/* ---- api ---- */
let inflight=0;
async function api(path,method,body){
 await APIS;
 if(method&&method!=='GET'&&inflight){toast('Hang on, one at a time.');throw new Error('busy')}
 if(method&&method!=='GET')inflight++;
 try{
  const o={method:method||'GET',headers:{}};
  if(S.auth&&S.auth.token)o.headers['Authorization']='Bearer '+S.auth.token;
  if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}
  let r;try{r=await fetch(API+path,o)}catch(e){toast('No connection. Reopen when you have internet.');throw e}
  if(r.status===401){logout(true);throw new Error('session expired')}
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||('error '+r.status));
  return j;
 }finally{if(method&&method!=='GET')inflight--}
}
function logout(silent){S.auth=null;Store.set('hits_auth',null);S.me=null;S._cShown=null;S.col={cards:[],deck:[]};renderNav();show('title');if(!silent)toast('Signed out. Your binder is safe on the server.')}
/* ---- hashing for the secret (login screen only) ---- */
async function sha(str){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
/* ---- card DOM ---- */
function cardEl(inst,def,opts){
 opts=opts||{};
 const d=document.createElement('div');
 d.className='card f-'+inst.f+(opts.big?' big':'')+(opts.mini?' mini':'');
 if(opts.tilt)d.style.setProperty('--r',((Math.random()*6-3).toFixed(1))+'deg'),d.style.transform='rotate('+d.style.getPropertyValue('--r')+')';
 d.innerHTML='<div class="art">'+cardArt(def,inst,opts)+'</div>'
  +'<div class="cplate"><div class="cname'+(def.n.length>15?' sn':'')+'">'+esc(def.n)+'</div><div class="ckw">'+esc(def.ab)+'</div>'
  +'<div class="cstats">'+(def.a+gbonus(inst.g))+'<span style="opacity:.6">/</span>'+(def.h+gbonus(inst.g))+'</div>'
  +'<div class="cserial">#'+String(inst.n).padStart(3,'0')+'/'+FINMAX[inst.f]+'</div></div>'
  +'<div class="ccost">'+def.c+'</div>'
  +(inst.f!=='BASE'?'<div class="cfin">'+FINLBL[inst.f]+'</div>':'')
  +'<div class="crar r-'+(def.r||'C')+'">'+(def.r||'C')+'</div>';
 if(!inst.g){if(opts.tap)d.addEventListener('click',opts.tap);return d;}
 const s=document.createElement('div');s.className='slab';
 const lab=document.createElement('div');lab.className='slablab';
 lab.innerHTML='<i></i><b>PSA '+inst.g.toFixed(1)+'</b><span>'+esc(def.n)+' #'+String(inst.n).padStart(3,'0')+'/'+FINMAX[inst.f]+'</span>';
 s.appendChild(lab);s.appendChild(d);
 if(opts.tap)s.addEventListener('click',opts.tap);
 return s;
}
function ownedCount(cid){return S.col.cards.filter(c=>c.i===cid).length}
function dupeCount(inst){return S.col.cards.filter(c=>c.i===inst.i&&c.uid!==inst.uid).length}
/* ---- economy: live shop values ---- */
async function loadEcon(force){if(!S.econ||force||Date.now()-S.econ.at>90000){try{const e=await api('/api/econ');e.at=Date.now();S.econ=e}catch(e){}}return S.econ}
const FINMULT={BASE:1,FOIL:1.7,HOLO:2.6,PRISM:3.1,GOLD:3.8,SKETCH:3.4,NEON:4.4,LIM:6};
const RARN={C:'Common',U:'Uncommon',R:'Rare',E:'Epic',L:'Legendary'};
const RARB={C:18,U:42,R:105,E:240,L:560};
const KWV={AAA:7,Appraise:6,Array:10,Backorder:4,Bail:7,Bottomless:6,Bowl:8,Buzz:7,Canopy:8,Channel:8,Charge:8,Chill:7,Circling:8,Clip:6,'Coin Fed':5,'Cold Reach':9,Combo:9,'Crown Slide':11,'Deep Bins':9,Demo:6,'Double Stitch':8,Drain:9,Echo:8,Excavate:10,Exchange:5,'Feed Me':8,'Final Call':8,Flavor:5,Illusion:8,Flicker:8,'Floor Test':7,Forecast:7,Fortress:10,Freeze:9,'Full Throw':9,Gaze:8,Grail:8,Grail40:8,Graveyard:11,Grind:7,Guard:8,Haggle:6,Harmony:9,Haunt:10,'Last Call':9,Layers:8,Legacy:11,'Line Cut':7,Lock:8,Lucky:8,'Mark Up':5,Maze:10,Mint:10,'Not For Sale':8,Parry:10,Patience:6,Pickpocket:7,Pivot:8,Refill:5,Rewind:7,Rollers:7,Rollover:8,Rush:9,Scratch:8,'Set Up':9,Shriek:7,Slap:6,Slick:7,'Snap Shut':8,Snipe:9,Special:7,Squeal:6,'Static Field':9,Sturdy:8,Supersize:11,Swarm:11,Swirl:7,Tilt:8,Tithe:5,Vacuum:11,Vend:8,VendH:8,Vortex:11,Warp:12};
function gmult(g){if(!g)return 1;const T={10:2.6,9.5:1.9,9:1.4,8.5:1.15,8:.95,7.5:.8,7:.65,6.5:.55,6:.45,5.5:.38,5:.3,4:.24,3:.2,2:.16,1:.12};return T[g]||1.15}
function gbonus(g){return !g?0:(g>=10?2:g>=9?1:0)}
function cardValue(def,inst){if(!def)return 5;const base=RARB[def.r||'C'];const play=Math.min(1.6,Math.max(.75,.75+(def.a*2.2+def.h*1.8+def.c*1.4)/40+(KWV[def.kw]||6)/45));let sb=1;if(inst.n<=10)sb=1.75;else if(inst.n<=50)sb=1.4;else if(inst.n<=150)sb=1.15;const gm=gmult(inst.g);const live=(S.econ&&S.econ.p&&S.econ.p[def.id])||null;const dem=live?Math.max(.85,Math.min(1.25,live/(base*FINMULT[inst.f]*play*sb))) :1;return Math.max(5,Math.round(base*FINMULT[inst.f]*play*sb*gm*dem/5)*5)}
function priceOf(inst){if(!S.econ||!S.econ.p||!S.econ.p[inst.i])return null;return Math.max(5,Math.round(S.econ.p[inst.i]*FINMULT[inst.f]/5)*5)}
function moverLabel(id,dir){const d=(S.econ&&S.econ.d[id])||0;return esc(S.byId[id]?S.byId[id].n:id)+' '+(dir>0?'\u25B2':'\u25BC')+Math.abs(d)+'%'}
/* ---- top bar + nav ---- */
function renderTop(){
 const prev=$('#app .top');if(prev)prev.remove();
 const el=$('#app');const top=document.createElement('div');top.className='top';
 top.innerHTML='<div class="logo" id="lg">HIT<i>S</i></div><div class="sp"></div>'
  +(S.me?'<div class="tag" title="store credit"></div><button class="gearbtn" id="gear" aria-label="settings">\u2699</button>':'');
 el.prepend(top);
 if(S.me)setCredit(S.me.credit);
 $('#lg').onclick=()=>show(S.me?'counter':'title');
 const g=$('#gear');if(g)g.onclick=settingsModal;
}
function setCredit(n){
 const el=$('#app .tag');
 if(!el){S._cShown=n;return}
 const from=(S._cShown==null)?n:S._cShown;
 S._cShown=n;
 if(from===n){el.textContent=money(n);return}
 const t0=performance.now(),dur=Math.min(950,320+Math.abs(n-from)*5);
 el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump');
 const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
  el.textContent=money(Math.round(from+(n-from)*e));
  if(p<1)requestAnimationFrame(step);else el.textContent=money(n)};
 requestAnimationFrame(step);
}
function renderNav(){
 const nav=$('#nav');
 if(!S.me){nav.hidden=true;return}
 nav.hidden=false;
 const items=[['counter','COUNTER'],['binder','BINDER'],['deck','DECK'],['trades','TRADES'],['work','WORK'],['market','MARKET']];if(S.me&&S.me.admin)items.push(['admin','ADMIN']);items.push(['duel','DUEL']);
 nav.innerHTML=items.map(x=>'<button data-v="'+x[0]+'" class="'+(S.view===x[0]?'on':'')+'"><span class="lab">'+x[1]+'</span>'+(x[0]==='duel'?'<span class="soon">soon</span>':'')+'</button>').join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.v));
}
function ensureView(v){
 let el=$('#app .v-'+v);
 if(!el)el=hView(v,'');
 if(v==='title')renderTitle();
 else if(S.me){if(v==='counter')renderCounter();else if(v==='binder')renderBinder();else if(v==='deck')renderDeck();else if(v==='trades')renderTrades();else if(v==='duel')renderDuel();else if(v==='work')renderJobs();else if(v==='market')renderMarket();else if(v==='admin')renderAdmin();}
 return el;
}
function show(v){
 S.view=v;
 document.querySelectorAll('.view').forEach(e=>e.classList.remove('on'));
 renderNav();
 const target=ensureView(v);
 target.classList.add('on');
 target.classList.remove('vin');void target.offsetWidth;target.classList.add('vin');
 window.scrollTo(0,0);
}
/* ---- boot ---- */
async function boot(){
 S.auth=Store.get('hits_auth');
 $('#app').innerHTML='';
 if(S.auth&&S.auth.token){
  renderTop();
  const loading=hView('loading','<h2>Opening the shop...</h2>');
  try{
   const[me,set]=await Promise.all([api('/api/me'),api('/api/cards')]);
   S.me=me;S.cards=set.cards;S.cards.forEach(c=>S.byId[c.id]=c);
   S.col=me.col;
   if(Store.ok)Store.set('hits_cache_col',S.col);
   renderViews();renderTop();show(me.mailDue?'counter':'counter');
   if(me.mailDue)toast('Mail day! A package is waiting on the counter.');
  }catch(e){
   loading.innerHTML='<h2>Could not reach the shop</h2><p class="small dim">'+esc(e.message)+'</p><p class="small">Your collection lives on the server. Check your internet and reopen.</p>';
  }
 }else{renderTop();show('title')}
}
function hView(cls,inner){const d=document.createElement('div');d.className='view v-'+cls+(cls==='title'?' on':'');d.innerHTML=inner;$('#app').appendChild(d);return d}
/* ============ SOUND: the HITS foley kit ============
 Everything here is built from shaped noise and hand-tuned envelopes, made to
 read as physical objects: foil, cardboard, a rubber stamp, a cash register.
 No stock "beep" sounds anywhere. */
const SFX=(function(){
 let ctx=null,noiseBuf=null,master=null;
 let on=Store.get('hits_sound');if(on===null)on=true;
 function ac(){
  if(!ctx){
   ctx=new(window.AudioContext||window.webkitAudioContext)();
   master=ctx.createGain();master.gain.value=.85;master.connect(ctx.destination);
   const len=ctx.sampleRate*2;noiseBuf=ctx.createBuffer(1,len,ctx.sampleRate);
   const d=noiseBuf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  }
  if(ctx.state==='suspended')ctx.resume();
  return ctx;
 }
 function noise(t0,dur,gain,fLo,fHi,q,decay){
  const c=ac(),s=c.createBufferSource();s.buffer=noiseBuf;s.loop=true;
  const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=(fLo+fHi)/2;bp.Q.value=q||1;
  const g=c.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(gain,t0+.012);
  g.gain.exponentialRampToValueAtTime(.0001,t0+decay);
  const freqRamp=Math.max(40,fLo);
  bp.frequency.setValueAtTime(fLo,t0);bp.frequency.exponentialRampToValueAtTime(Math.max(40,fHi),t0+decay*.7);
  s.connect(bp);bp.connect(g);g.connect(master);s.start(t0);s.stop(t0+decay+.05);
 }
 function tone(t0,freq,dur,gain,type,slide){
  const c=ac(),o=c.createOscillator();o.type=type||'sine';o.frequency.setValueAtTime(freq,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t0+dur);
  const g=c.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(gain,t0+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+dur+.05);
 }
 const S={
  enabled(){return on},
  toggle(){on=!on;Store.set('hits_sound',on);return on},
  unlock(){try{ac()}catch(e){}},
  click(){const t=ac().currentTime;noise(t,.05,.25,900,2600,2,.05)},
  tear(){const t=ac().currentTime;for(let i=0;i<9;i++){const dt=i*.055+Math.random()*.02;noise(t+dt,.09,.34-i*.02,1200+Math.random()*900,3400+Math.random()*2200,1.6,.09)}noise(t+.02,.5,.16,300,900,.8,.5)},
  flip(){const t=ac().currentTime;noise(t,.06,.2,1800,5200,2,.06);tone(t+.03,660,.09,.14,'triangle',880)},
  foil(){const t=ac().currentTime;noise(t,.35,.22,2600,7000,.7,.35);noise(t+.05,.2,.15,4000,9000,1,.2)},
  stamp(){const t=ac().currentTime;tone(t,120,.14,.5,'sine',52);noise(t,.07,.3,180,700,1,.07);noise(t+.14,.12,.12,500,1800,1,.12)},
  coin(){const t=ac().currentTime;tone(t,920,.09,.22,'square');tone(t+.09,1240,.14,.2,'square');tone(t+.2,1560,.18,.16,'square')},
  mail(){const t=ac().currentTime;tone(t,140,.09,.45,'sine',90);noise(t,.06,.2,400,1400,1,.06);tone(t+.16,120,.12,.5,'sine',70);noise(t+.4,.5,.2,600,2400,.8,.5)},
  drawer(){const t=ac().currentTime;tone(t,1318,.5,.12,'sine');tone(t+.02,1975,.4,.08,'sine');noise(t+.1,.16,.5,200,800,.7,.12);noise(t+.3,.12,.3,1000,3000,1.4,.1)},
  clock(){const t=ac().currentTime;tone(t,180,.07,.4,'square');noise(t+.04,.05,.35,1800,5200,2,.05);tone(t+.12,120,.1,.45,'sine',60)},
  glow(){const t=ac().currentTime;[880,1108,1318,1660,2093].forEach((f,i)=>tone(t+i*.07,f,.5,.09,'sine'))},
  fanfare(){const t=ac().currentTime;[523,659,784,1046,784,1046].forEach((f,i)=>{tone(t+i*.13,f,.22,.2,'triangle');tone(t+i*.13,f/2,.22,.12,'sine')});noise(t+.8,.7,.2,2000,8000,.7,.7)},
  whoosh(){const t=ac().currentTime;noise(t,.4,.3,200,3600,.6,.4)},
 };
 return S;
})();
document.addEventListener('pointerdown',()=>SFX.unlock(),{once:true});
/* ============ CARD ART v3: illustration-grade procedural card art ============ */
function h2r(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function mixc(h,t,a){const A=h2r(h),B=h2r(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')}
const SH=(h,a)=>mixc(h,'#241a10',a), LI=(h,a)=>mixc(h,'#fffdf4',a);
const FPAL={FM:[['#EADCBF','#8C5A2B','#C94F38'],['#E8D9C4','#A3661F','#3E8E8B'],['#EFE3CB','#C94F38','#4A6B8A']],
 BS:[['#D9E1E6','#4A6B8A','#C94F38'],['#DCE3DE','#3E8E8B','#8A3E4A'],['#E3E4D8','#7A6A3E','#4A6B8A']],
 AC:[['#E4D7EA','#7A3E8A','#3E8E8B'],['#E7D8E0','#8A3E6A','#4A6B8A'],['#DDE0EA','#3E5E8A','#C94F38']],
 DI:[['#E7D5D3','#8A3E4A','#3E8E8B'],['#E9D9CE','#A34E2B','#7A3E8A'],['#EBD8D8','#6A3E4A','#C94F38']],
 RS:[['#F1E2CE','#A3661F','#8A3E4A'],['#EDE0D0','#8A5E2B','#3E8E8B'],['#F0DCC8','#C97438','#4A6B8A']],
 DN:[['#E3ECE4','#3E8E8B','#C94F38'],['#E8EBDB','#7A8A3E','#8A3E4A'],['#E6EAE0','#5A8A5E','#A3661F']]};
const RARC={C:'#1E1B16',U:'#3E8E8B',R:'#3E5E8A',E:'#7A3E8A',L:'#B98A2F'};
/* ---- face parts ---- */
function eye3(x,y,r,kind,ink,ac){
 x=+x.toFixed(1);y=+y.toFixed(1);r=+r.toFixed(2);
 const s='stroke="'+ink+'"';
 if(kind===0)return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*.5).toFixed(2)+'" fill="'+ink+'"/><circle cx="'+(x-r*.18).toFixed(1)+'" cy="'+(y-r*.18).toFixed(1)+'" r="'+(r*.16).toFixed(2)+'" fill="#fff" opacity=".9"/>';
 if(kind===1)return '<circle cx="'+x+'" cy="'+y+'" r="'+r.toFixed(2)+'" fill="#FFFDF4" '+s+' stroke-width="'+(r*.3).toFixed(2)+'"/><circle cx="'+x+'" cy="'+(y+r*.08).toFixed(1)+'" r="'+(r*.44).toFixed(2)+'" fill="'+ink+'"/><circle cx="'+(x-r*.14).toFixed(1)+'" cy="'+(y-r*.14).toFixed(1)+'" r="'+(r*.15).toFixed(2)+'" fill="#fff"/>';
 if(kind===2)return '<path d="M'+(x-r*.7).toFixed(1)+' '+y+' Q'+x+' '+(y+r*.65).toFixed(1)+' '+(x+r*.7).toFixed(1)+' '+y+'" fill="none" stroke="'+ink+'" stroke-width="'+(r*.32).toFixed(2)+'" stroke-linecap="round"/>';
 if(kind===3)return '<path d="M'+x+' '+(y-r*.8).toFixed(1)+' L'+(x+r*.2).toFixed(1)+' '+(y-r*.18).toFixed(1)+' L'+(x+r*.85).toFixed(1)+' '+(y-r*.3).toFixed(1)+' L'+(x+r*.42).toFixed(1)+' '+(y+r*.3).toFixed(1)+' L'+x+' '+(y+r*.75).toFixed(1)+' L'+(x-r*.42).toFixed(1)+' '+(y+r*.3).toFixed(1)+' L'+(x-r*.85).toFixed(1)+' '+(y-r*.3).toFixed(1)+' L'+(x-r*.2).toFixed(1)+' '+(y-r*.18).toFixed(1)+' Z" fill="'+(ac||ink)+'" '+s+' stroke-width="'+(r*.2).toFixed(2)+'"/>';
 if(kind===4){const ir=ac||'#3E8E8B';return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(r*.62).toFixed(2)+'" ry="'+(r*.85).toFixed(2)+'" fill="#FFFDF4" '+s+' stroke-width="'+(r*.24).toFixed(2)+'"/><ellipse cx="'+x+'" cy="'+(y+r*.1).toFixed(1)+'" rx="'+(r*.4).toFixed(2)+'" ry="'+(r*.58).toFixed(2)+'" fill="'+ir+'"/><circle cx="'+x+'" cy="'+(y+r*.16).toFixed(1)+'" r="'+(r*.2).toFixed(2)+'" fill="'+ink+'"/><circle cx="'+(x-r*.15).toFixed(1)+'" cy="'+(y-r*.18).toFixed(1)+'" r="'+(r*.16).toFixed(2)+'" fill="#fff"/><path d="M'+(x-r*.62).toFixed(1)+' '+(y-r*.5).toFixed(1)+' Q'+x+' '+(y-r*1.05).toFixed(1)+' '+(x+r*.62).toFixed(1)+' '+(y-r*.5).toFixed(1)+'" fill="none" stroke="'+ink+'" stroke-width="'+(r*.26).toFixed(2)+'" stroke-linecap="round"/>'}
 if(kind===5)return '<path d="M'+(x-r*.65).toFixed(1)+' '+(y-r*.15).toFixed(1)+' Q'+x+' '+(y+r*.45).toFixed(1)+' '+(x+r*.65).toFixed(1)+' '+(y-r*.15).toFixed(1)+'" fill="none" stroke="'+ink+'" stroke-width="'+(r*.3).toFixed(2)+'" stroke-linecap="round"/><path d="M'+(x-r*.6).toFixed(1)+' '+(y-r*.45).toFixed(1)+' L'+(x+r*.6).toFixed(1)+' '+(y-r*.45).toFixed(1)+'" stroke="'+ink+'" stroke-width="'+(r*.18).toFixed(2)+'" stroke-linecap="round"/>';
 if(kind===6)return '<circle cx="'+x+'" cy="'+y+'" r="'+r.toFixed(2)+'" fill="#FFFDF4" '+s+' stroke-width="'+(r*.28).toFixed(2)+'"/><circle cx="'+x+'" cy="'+(y+r*.12).toFixed(1)+'" r="'+(r*.4).toFixed(2)+'" fill="'+ink+'"/><path d="M'+(x-r*.85).toFixed(1)+' '+(y-r*.75).toFixed(1)+' L'+(x+r*.4).toFixed(1)+' '+(y-r*.35).toFixed(1)+'" stroke="'+ink+'" stroke-width="'+(r*.3).toFixed(2)+'" stroke-linecap="round"/>';
 return '<circle cx="'+x+'" cy="'+y+'" r="'+r.toFixed(2)+'" fill="#FFFDF4" '+s+' stroke-width="'+(r*.3).toFixed(2)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.5).toFixed(2)+'" fill="'+ink+'"/><circle cx="'+(x-r*.16).toFixed(1)+'" cy="'+(y-r*.2).toFixed(1)+'" r="'+(r*.18).toFixed(2)+'" fill="#fff"/>';
}
function mouth3(x,y,w,kind,ink){
 x=+x.toFixed(1);y=+y.toFixed(1);w=+w.toFixed(2);
 const sw=(w*.13+.5).toFixed(2);
 if(kind===0)return '<path d="M'+(x-w/2).toFixed(1)+' '+y+' Q'+x+' '+(y+w*.5).toFixed(1)+' '+(x+w/2).toFixed(1)+' '+y+'" fill="none" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linecap="round"/>';
 if(kind===1)return '<line x1="'+(x-w/2).toFixed(1)+'" y1="'+y+'" x2="'+(x+w/2).toFixed(1)+'" y2="'+y+'" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linecap="round"/>';
 if(kind===2)return '<ellipse cx="'+x+'" cy="'+(y+w*.25).toFixed(1)+'" rx="'+(w*.32).toFixed(2)+'" ry="'+(w*.4).toFixed(2)+'" fill="'+ink+'"/><ellipse cx="'+x+'" cy="'+(y+w*.5).toFixed(1)+'" rx="'+(w*.18).toFixed(2)+'" ry="'+(w*.14).toFixed(2)+'" fill="#C96A5E"/>';
 if(kind===3)return '<path d="M'+(x-w/2).toFixed(1)+' '+(y-w*.12).toFixed(1)+' L'+(x+w/2).toFixed(1)+' '+(y-w*.12).toFixed(1)+' L'+(x+w*.3).toFixed(1)+' '+(y+w*.42).toFixed(1)+' L'+(x+w*.12).toFixed(1)+' '+y+' L'+(x-w*.12).toFixed(1)+' '+(y+w*.42).toFixed(1)+' L'+(x-w*.3).toFixed(1)+' '+y+' Z" fill="#FFFDF4" stroke="'+ink+'" stroke-width="'+(w*.09+.3).toFixed(2)+'"/><path d="M'+(x-w*.3).toFixed(1)+' '+(y-w*.12).toFixed(1)+' L'+(x-w*.18).toFixed(1)+' '+(y+w*.2).toFixed(1)+' L'+(x-w*.06).toFixed(1)+' '+(y-w*.12).toFixed(1)+' Z" fill="'+ink+'"/><path d="M'+(x+w*.3).toFixed(1)+' '+(y-w*.12).toFixed(1)+' L'+(x+w*.18).toFixed(1)+' '+(y+w*.2).toFixed(1)+' L'+(x+w*.06).toFixed(1)+' '+(y-w*.12).toFixed(1)+' Z" fill="'+ink+'"/>';
 if(kind===4)return '<path d="M'+(x-w/2).toFixed(1)+' '+y+' L'+(x-w/3).toFixed(1)+' '+(y-w*.34).toFixed(1)+' L'+(x-w/6).toFixed(1)+' '+y+' L'+x+' '+(y-w*.34).toFixed(1)+' L'+(x+w/6).toFixed(1)+' '+y+' L'+(x+w/3).toFixed(1)+' '+(y-w*.34).toFixed(1)+' L'+(x+w/2).toFixed(1)+' '+y+'" fill="none" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
 if(kind===5)return '<path d="M'+(x-w/2).toFixed(1)+' '+y+' Q'+x+' '+(y-w*.45).toFixed(1)+' '+(x+w/2).toFixed(1)+' '+y+'" fill="none" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linecap="round"/>';
 return '<ellipse cx="'+x+'" cy="'+(y+w*.2).toFixed(1)+'" rx="'+(w*.36).toFixed(2)+'" ry="'+(w*.44).toFixed(2)+'" fill="'+ink+'"/>';
}
/* ---- shaded shape builder: fill, clipped light/shade, texture, outline on top ---- */
function shaded(id,shapeF,col,tex,ink){
 const t=tex?'<g clip-path="url(#'+id+')">'+tex+'</g>':'';
 return '<clipPath id="'+id+'">'+shapeF('#000')+'</clipPath>'
  +shapeF(col)
  +'<g clip-path="url(#'+id+')">'
   +'<g opacity=".5" transform="translate(0 '+(7).toFixed(1)+')">'+shapeF(SH(col,.3))+'</g>'
   +'<g opacity=".55" transform="translate(-4 -5)">'+shapeF(LI(col,.28))+'</g>'
   +t
  +'</g>'
  +shapeF('none').replace('fill="none"','fill="none" stroke="'+ink+'" stroke-width="1.7"');
}
function patternSvg3(id,cx,cy,rx,ry,kind,col,R){
 cx=+cx;cy=+cy;rx=+rx;ry=+ry;if(!kind)return '';
 let o='';
 if(kind===1){for(let i=0;i<7;i++){const a=R()*6.28,d=R()*.85;o+='<circle cx="'+(cx+Math.cos(a)*rx*d).toFixed(1)+'" cy="'+(cy+Math.sin(a)*ry*d).toFixed(1)+'" r="'+(1.2+R()*1.6).toFixed(1)+'" fill="'+col+'" opacity=".6"/>'}}
 else if(kind===2){for(let i=-3;i<=3;i++){o+='<rect x="'+(cx-rx-2)+'" y="'+(cy+i*ry/3.5-1)+'" width="'+(rx*2+4)+'" height="2" fill="'+col+'" opacity=".5" transform="rotate(-4 '+cx+' '+cy+')"/>'}}
 else if(kind===3){for(let i=0;i<8;i++){const a=R()*6.28,d=Math.sqrt(R())*.9;o+='<path d="M'+(cx+Math.cos(a)*rx*d).toFixed(1)+' '+(cy+Math.sin(a)*ry*d).toFixed(1)+' l3 -3 l3 3 l-3 3 Z" fill="'+col+'" opacity=".55" transform="rotate('+(R()*40-20).toFixed(0)+' '+(cx+Math.cos(a)*rx*d).toFixed(1)+' '+(cy+Math.sin(a)*ry*d).toFixed(1)+')"/>'}}
 else if(kind===4){for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if((i+j+4)%2)continue;o+='<circle cx="'+(cx+i*rx/2.4).toFixed(1)+'" cy="'+(cy+j*ry/2.4).toFixed(1)+'" r="1.1" fill="'+col+'" opacity=".5"/>'}}
 else {for(let i=0;i<6;i++){const x=cx+(R()*1.5-.75)*rx,y=cy+(R()*1.5-.75)*ry,s=1+R()*1.4;o+='<path d="M'+x.toFixed(1)+' '+(y-s).toFixed(1)+' L'+(x+s*.32).toFixed(1)+' '+(y-s*.32).toFixed(1)+' L'+x.toFixed(1)+' '+y+' L'+(x+s*.32).toFixed(1)+' '+(y+s*.32).toFixed(1)+' L'+x.toFixed(1)+' '+(y+s).toFixed(1)+' L'+(x-s*.32).toFixed(1)+' '+(y+s*.32).toFixed(1)+' L'+x.toFixed(1)+' '+y+' L'+(x-s*.32).toFixed(1)+' '+(y-s*.32).toFixed(1)+' Z" fill="'+col+'" opacity=".55"/>'}}
 return o;
}
function cap(x1,y1,x2,y2,w,col,ink){
 x1=+x1.toFixed(1);y1=+y1.toFixed(1);x2=+x2.toFixed(1);y2=+y2.toFixed(1);
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+ink+'" stroke-width="'+(w+2.2).toFixed(2)+'" stroke-linecap="round"/>'
   +'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+SH(col,.1)+'" stroke-width="'+w.toFixed(2)+'" stroke-linecap="round"/>';
}
/* ---- scenes v3: layered vignettes, one per card ---- */
function grad(id,stops,rot){let s='<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="140"';if(rot)s+=' gradientTransform="rotate('+rot+' 50 70)"';s+='>';for(const g of stops)s+='<stop offset="'+g[0]+'" stop-color="'+g[1]+'"'+(g[2]!=null?' stop-opacity="'+g[2]+'"':'')+'/>';return s+'</gradient>'.replace('</gradient>','</linearGradient>')}
const SCENE=[
 (R,P,holo,uid)=>{let r=grad('sk'+uid,[[0,P[0]],[1,SH(P[0],.14)]]);r+='<rect width="100" height="140" fill="url(#sk'+uid+')"/>';r+='<path d="M0 104 Q25 92 50 100 Q75 108 100 98 L100 140 L0 140 Z" fill="'+SH(P[0],.22)+'"/>';r+='<path d="M0 118 Q30 108 60 116 Q85 122 100 114 L100 140 L0 140 Z" fill="'+SH(P[0],.34)+'"/>';const a=20+R()*30;r+='<circle cx="'+a.toFixed(1)+'" cy="'+(26+R()*10).toFixed(1)+'" r="9" fill="'+P[2]+'" opacity=".5"/><circle cx="'+a.toFixed(1)+'" cy="'+(26+R()*10).toFixed(1)+'" r="14" fill="'+P[2]+'" opacity=".18"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+P[0]+'"/>';for(let i=0;i<5;i++)for(let j=0;j<7;j++){if((i+j)%2)continue;r+='<rect x="'+(i*20)+'" y="'+(58+j*12)+'" width="20" height="12" fill="'+(j%2?SH(P[0],.1):SH(P[0],.2))+'"/>'}r+='<rect x="0" y="30" width="100" height="30" fill="'+P[1]+'" opacity=".2"/>';for(let i=0;i<4;i++)r+='<rect x="'+(6+i*24)+'" y="'+(36+(i%2)*4)+'" width="14" height="22" rx="2" fill="'+SH(P[0],.3)+'" opacity=".8"/><rect x="'+(6+i*24)+'" y="'+(36+(i%2)*4)+'" width="14" height="4" fill="'+P[2]+'" opacity=".55"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+P[0]+'"/>';r+='<rect x="8" y="20" width="84" height="34" rx="3" fill="'+SH(P[0],.12)+'" stroke="'+SH(P[0],.35)+'" stroke-width="1.2"/>';for(let i=0;i<3;i++)r+='<rect x="'+(13+i*26)+'" y="25" width="18" height="24" rx="1.5" fill="'+SH(P[0],.26)+'"/><rect x="'+(13+i*26)+'" y="25" width="18" height="24" rx="1.5" fill="none" stroke="'+SH(P[0],.4)+'" stroke-width="1"/>';r+='<rect x="0" y="96" width="100" height="44" fill="'+SH(P[0],.18)+'"/>';for(let i=0;i<6;i++)r+='<rect x="'+(i*18-4)+'" y="'+(96+(i%2)*5)+'" width="14" height="3" fill="'+SH(P[0],.34)+'" opacity=".8"/>';for(let i=0;i<5;i++){const x=10+R()*80,y=30+R()*50;r+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="4" height="7" fill="'+P[2]+'" opacity="'+(.3+R()*.3).toFixed(2)+'" transform="rotate('+((R()*30)-15).toFixed(0)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>'}return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+SH(P[0],.1)+'"/>';r+='<path d="M50 30 L18 140 L82 140 Z" fill="'+LI(P[0],.5)+'" opacity=".55"/>';r+='<circle cx="50" cy="60" r="26" fill="'+LI(P[0],.65)+'" opacity=".5"/>';r+='<rect x="0" y="112" width="100" height="28" fill="'+SH(P[0],.24)+'"/><ellipse cx="50" cy="114" rx="30" ry="5" fill="'+SH(P[0],.38)+'" opacity=".7"/>';for(let i=0;i<8;i++){const x=6+R()*88,y=14+R()*30;r+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(0.6+R()*.9).toFixed(1)+'" fill="'+LI(P[0],.7)+'" opacity="'+(.25+R()*.4).toFixed(2)+'"/>'}return r},
 (R,P,holo,uid)=>{let r=grad('sk'+uid,[[0,LI(P[0],.35)],[.55,P[0]],[1,SH(P[0],.16)]]);r+='<rect width="100" height="140" fill="url(#sk'+uid+')"/>';r+='<circle cx="76" cy="30" r="11" fill="'+P[2]+'" opacity=".55"/><circle cx="76" cy="30" r="17" fill="'+P[2]+'" opacity=".2"/>';r+='<path d="M0 96 Q22 84 44 92 Q66 100 100 90 L100 140 L0 140 Z" fill="'+SH(P[0],.2)+'"/><path d="M0 112 Q30 102 60 110 Q82 116 100 108 L100 140 L0 140 Z" fill="'+SH(P[0],.32)+'"/>';for(let i=0;i<4;i++)r+='<path d="M'+(i*28-6)+' 140 Q'+(i*28+8)+' 104 '+(i*28+16)+' 96 L'+(i*28+22)+' 96 Q'+(i*28+26)+' 110 '+(i*28+22)+' 140 Z" fill="'+SH(P[0],.28)+'" opacity=".85"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+SH(P[0],.22)+'"/>';for(let i=0;i<34;i++)r+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(4+R()*110).toFixed(1)+'" r="'+(.4+R()*.9).toFixed(1)+'" fill="#F6F1E4" opacity="'+(.25+R()*.55).toFixed(2)+'"/>';const nx=20+R()*60;r+='<circle cx="'+nx.toFixed(1)+'" cy="'+(34).toFixed(1)+'" r="24" fill="'+P[2]+'" opacity=".14"/><circle cx="'+nx.toFixed(1)+'" cy="34" r="14" fill="'+P[2]+'" opacity=".22"/>';r+='<rect x="0" y="116" width="100" height="24" fill="'+SH(P[0],.4)+'"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+P[0]+'"/>';r+='<path d="M0 0 L100 0 L100 26 L0 26 Z" fill="'+P[1]+'"/>';for(let i=0;i<7;i++)r+='<path d="M'+(i*15)+' 0 L'+(i*15+7)+' 0 L'+(i*15-3)+' 26 L'+(i*15-10)+' 26 Z" fill="'+(i%2?'#F6F1E4':P[2])+'" opacity=".85"/>';r+='<rect x="0" y="26" width="100" height="3" fill="'+SH(P[0],.3)+'"/>';for(let i=0;i<4;i++)r+='<path d="M'+(12+i*24)+' 32 Q'+(18+i*24)+' 40 '+(24+i*24)+' 32" fill="none" stroke="'+P[2]+'" stroke-width="1.4"/><circle cx="'+(18+i*24)+'" cy="39" r="2.2" fill="'+P[2]+'"/>';r+='<rect x="0" y="104" width="100" height="36" fill="'+SH(P[0],.14)+'"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+P[0]+'"/>';const cx=50,cy=64;for(let i=5;i>0;i--)r+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(i*12)+'" fill="none" stroke="'+(i%2?P[2]:P[1])+'" stroke-width="'+(i*2.2)+'" opacity="'+(holo?.3:.18)+'"/>';r+='<rect x="0" y="118" width="100" height="22" fill="'+SH(P[0],.16)+'"/>';for(let i=0;i<5;i++){const a=R()*6.28,d=R()*40;r+='<path d="M'+(cx+Math.cos(a)*d).toFixed(1)+' '+(cy+Math.sin(a)*d*.9).toFixed(1)+' l1.5 -4 l1.5 4 l-4 1.5 Z" fill="'+LI(P[0],.5)+'" opacity=".8"/>'}return r},
 (R,P,holo,uid)=>{let r=grad('sk'+uid,[[0,LI(P[0],.42)],[1,P[0]]]);r+='<rect width="100" height="140" fill="url(#sk'+uid+')"/>';r+='<path d="M0 88 L38 62 L70 78 L100 58 L100 140 L0 140 Z" fill="'+SH(P[0],.24)+'"/><path d="M0 104 L30 88 L64 100 L100 86 L100 140 L0 140 Z" fill="'+SH(P[0],.36)+'"/>';r+='<circle cx="24" cy="26" r="8" fill="'+P[2]+'" opacity=".45"/><circle cx="24" cy="26" r="13" fill="'+P[2]+'" opacity=".16"/>';r+='<path d="M84 30 q4 -8 0 -14 M84 30 q-4 -8 0 -14 M84 30 l0 -16" stroke="'+P[2]+'" stroke-width="1.3" fill="none"/>';return r},
 (R,P,holo,uid)=>{let r=grad('sk'+uid,[[0,LI(P[0],.3)],[1,SH(P[0],.1)]]);r+='<rect width="100" height="140" fill="url(#sk'+uid+')"/>';const hs=[24,38,18,46,30,54,20,42];for(let i=0;i<8;i++){const h=hs[i];r+='<rect x="'+(i*13-2)+'" y="'+(104-h)+'" width="11" height="'+h+'" fill="'+SH(P[0],.26)+'" opacity="'+(i%2?.9:.7)+'"/><rect x="'+(i*13+2)+'" y="'+(104-h+6)+'" width="3" height="4" fill="'+P[2]+'" opacity=".7"/>'}r+='<rect x="0" y="104" width="100" height="36" fill="'+SH(P[0],.2)+'"/>';for(let i=0;i<10;i++)r+='<circle cx="'+(i*10+4)+'" cy="108" r="1.4" fill="'+P[2]+'" opacity=".5"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+SH(P[0],.08)+'"/>';r+='<rect x="12" y="18" width="76" height="30" rx="3" fill="'+P[1]+'" opacity="'+(holo?.55:.4)+'"/>';r+='<rect x="12" y="18" width="76" height="30" rx="3" fill="none" stroke="'+SH(P[0],.35)+'" stroke-width="1.2"/>';for(let i=0;i<9;i++)r+='<circle cx="'+(17+i*8.4)+'" cy="'+(26+(i%2)*8)+'" r="2.4" fill="'+(i%3?'#F6F1E4':P[2])+'"/>';r+='<rect x="12" y="52" width="76" height="3" fill="'+SH(P[0],.35)+'"/>';r+='<rect x="0" y="112" width="100" height="28" fill="'+SH(P[0],.18)+'"/><ellipse cx="50" cy="114" rx="34" ry="4" fill="'+SH(P[0],.34)+'" opacity=".6"/>';return r},
 (R,P,holo,uid)=>{let r='<rect width="100" height="140" fill="'+P[0]+'"/>';for(let i=0;i<7;i++)r+='<path d="M'+(i*20-12)+' 140 L'+(i*20+26)+' 0" stroke="'+(i%2?P[1]:P[2])+'" stroke-width="'+(3+(i%3)*2)+'" opacity="'+(holo?.34:.18)+'"/>';r+='<rect x="0" y="110" width="100" height="30" fill="'+SH(P[0],.2)+'"/>';r+='<path d="M0 110 L100 110 L96 118 L4 118 Z" fill="'+SH(P[0],.34)+'"/>';for(let i=0;i<6;i++){const x=8+R()*84,y=12+R()*40,s=1+R()*1.6;r+='<path d="M'+x.toFixed(1)+' '+(y-s).toFixed(1)+' L'+(x+s*.3).toFixed(1)+' '+(y-s*.3).toFixed(1)+' L'+x.toFixed(1)+' '+y+' L'+(x+s*.3).toFixed(1)+' '+(y+s*.3).toFixed(1)+' L'+x.toFixed(1)+' '+(y+s).toFixed(1)+' L'+(x-s*.3).toFixed(1)+' '+(y+s*.3).toFixed(1)+' L'+x.toFixed(1)+' '+y+' L'+(x-s*.3).toFixed(1)+' '+(y-s*.3).toFixed(1)+' Z" fill="'+LI(P[0],.55)+'" opacity=".75"/>'}return r}
];
/* ---- figures v3: detailed creature illustrations ---- */
function FIG3(a,sp,P,R,ink,pap,uid){
 const s=.98+R()*.22, cx=48+R()*5, cy=57+R()*5;
 const X=v=>+(cx+v*s).toFixed(2),Y=v=>+(cy+v*s).toFixed(2),SS=v=>+(v*s).toFixed(2);
 const e=sp.e,m=sp.m;const col=P[1],ac=P[2],dk=SH(col,.18),lt=LI(col,.34);
 const flip=(sp.o%2)===1;
 const E=(dx,dy,rr,k)=>eye3(X(dx),Y(dy),SS(rr),k,ink,ac);
 const M=(dx,dy,w,k)=>mouth3(X(dx),Y(dy),SS(w),k,ink);
 const face=(hx,hy,hr)=>{const Xn=v=>cx+v*s,Yn=v=>cy+v*s;return E(hx-hr*.48,hy,hr*.34,e)+E(hx+hr*.48,hy,hr*.34,e)+M(hx,hy+hr*.5,hr*.95,m)};
 const F=(inner)=>'<g stroke="'+ink+'" stroke-width="1.7" fill="'+col+'" stroke-linejoin="round">'+inner+'</g>';
 const OUT=2.2;
 function vol(id,shapeF,tex){return shaded(id,shapeF,col,tex,ink)}
 let svg='',hd=null;
 const blush=(hx,hy,hr)=>'<ellipse cx="'+X(hx-hr*.85)+'" cy="'+Y(hy+hr*.34)+'" rx="'+SS(hr*.26)+'" ry="'+SS(hr*.15)+'" fill="'+ac+'" opacity=".28"/><ellipse cx="'+X(hx+hr*.85)+'" cy="'+Y(hy+hr*.34)+'" rx="'+SS(hr*.26)+'" ry="'+SS(hr*.15)+'" fill="'+ac+'" opacity=".28"/>';
 switch(a){
 case 'blob':{hd=[0,-7,10];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(9)+'" rx="'+SS(16)+'" ry="'+SS(15)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(9),SS(16),SS(15),(sp.g%5)+1,ac,R))
   +cap(X(-8),Y(20),X(-10),Y(27),SS(4.5),dk,ink)+cap(X(0),Y(21),X(0),Y(28),SS(4.5),dk,ink)+cap(X(8),Y(20),X(10),Y(27),SS(4.5),dk,ink)
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-6)+' '+Y(-8)+' Q'+X(-12)+' '+Y(-18)+' '+X(-2)+' '+Y(-14)+' Z"/><path d="M'+X(6)+' '+Y(-8)+' Q'+X(12)+' '+Y(-18)+' '+X(2)+' '+Y(-14)+' Z"/></g>'
   +'<circle cx="'+X(0)+'" cy="'+Y(9)+'" r="'+SS(3)+'" fill="'+lt+'" opacity=".55"/>'
   +(function(){let t='';for(let i=0;i<9;i++){const a=Math.PI*(0.15+0.7*i/8);const bx=X(Math.cos(a)*15.5),by=Y(9-Math.sin(a)*14.5);t+='<path d="M'+bx.toFixed(1)+' '+by.toFixed(1)+' L'+(bx+Math.cos(a)*4).toFixed(1)+' '+(by-Math.sin(a)*4.5).toFixed(1)+'" stroke="'+ink+'" stroke-width="1.5" stroke-linecap="round"/>'}return t})()
   +face(0,-7,10)+blush(0,-7,10);break}
 case 'cat':{hd=[0,-9,9];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(11)+'" rx="'+SS(14)+'" ry="'+SS(11)+'" fill="'+f+'"/>';const hf=f=>'<circle cx="'+X(0)+'" cy="'+Y(-7)+'" r="'+SS(10)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(11),SS(14),SS(11),(sp.g%5)+1,dk,R))+vol('h'+uid+9,hf,patternSvg3('h'+uid+9,X(0),Y(-7),SS(10),SS(10),0,dk,R))
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-9)+' '+Y(-12)+' L'+X(-11)+' '+Y(-21)+' L'+X(-2)+' '+Y(-15)+' Z"/><path d="M'+X(9)+' '+Y(-12)+' L'+X(11)+' '+Y(-21)+' L'+X(2)+' '+Y(-15)+' Z"/></g>'
   +cap(X(13),Y(9),X(22),Y(2),SS(3.6),dk,ink)+'<path d="M'+X(21)+' '+Y(3)+' Q'+X(25)+' '+Y(-1)+' '+X(22)+' '+Y(-5)+'" fill="none" stroke="'+ink+'" stroke-width="'+SS(2.8)+'" stroke-linecap="round"/>'
   +cap(X(-8),Y(20),X(-10),Y(27),SS(4),dk,ink)+cap(X(8),Y(20),X(10),Y(27),SS(4),dk,ink)
   +'<g stroke="'+ink+'" stroke-width="1" opacity=".8"><line x1="'+X(-13)+'" y1="'+Y(-6)+'" x2="'+X(-19)+'" y2="'+Y(-8)+'"/><line x1="'+X(-13)+'" y1="'+Y(-4)+'" x2="'+X(-19)+'" y2="'+Y(-4)+'"/><line x1="'+X(13)+'" y1="'+Y(-6)+'" x2="'+X(19)+'" y2="'+Y(-8)+'"/><line x1="'+X(13)+'" y1="'+Y(-4)+'" x2="'+X(19)+'" y2="'+Y(-4)+'"/></g>'
   +face(0,-8,9)+blush(0,-8,9)+'<path d="M'+X(-3.5)+' '+Y(-11.5)+' L'+X(-1.5)+' '+Y(-13.5)+' M'+X(3.5)+' '+Y(-11.5)+' L'+X(1.5)+' '+Y(-13.5)+'" stroke="'+ink+'" stroke-width="1.2" stroke-linecap="round"/>';break}
 case 'dog':{hd=[-9,-6,9];const bf=f=>'<ellipse cx="'+X(2)+'" cy="'+Y(10)+'" rx="'+SS(15)+'" ry="'+SS(10)+'" fill="'+f+'"/>';const hf=f=>'<circle cx="'+X(-9)+'" cy="'+Y(-6)+'" r="'+SS(9)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(2),Y(10),SS(15),SS(10),(sp.g%5)+1,dk,R))+vol('h'+uid+9,hf,patternSvg3('h'+uid+9,X(-9),Y(-6),SS(9),SS(9),0,dk,R))
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+dk+'" stroke-linejoin="round"><ellipse cx="'+X(-17)+'" cy="'+Y(-9)+'" rx="'+SS(3.4)+'" ry="'+SS(6)+'"/></g>'
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><circle cx="'+X(-9)+'" cy="'+Y(-16)+'" r="'+SS(2.6)+'"/></g>'
   +cap(X(-2),Y(2),X(-9),Y(-13),SS(6),col,ink)
   +cap(X(-16),Y(8),X(-19),Y(17),SS(4),dk,ink)+cap(X(-2),Y(19),X(-3),Y(27),SS(4),dk,ink)+cap(X(6),Y(19),X(7),Y(27),SS(4),dk,ink)+cap(X(13),Y(18),X(15),Y(25),SS(4),dk,ink)
   +'<path d="M'+X(16)+' '+Y(6)+' Q'+X(25)+' '+Y(2)+' '+X(24)+' '+Y(-4)+'" fill="none" stroke="'+dk+'" stroke-width="'+SS(4)+'" stroke-linecap="round"/><path d="M'+X(16)+' '+Y(6)+' Q'+X(25)+' '+Y(2)+' '+X(24)+' '+Y(-4)+'" fill="none" stroke="'+ink+'" stroke-width="1.4" stroke-linecap="round"/>'
   +face(-9,-6,9)+blush(-9,-6,9)+'<ellipse cx="'+X(-5)+'" cy="'+Y(-3)+'" rx="'+SS(2.4)+'" ry="'+SS(1.8)+'" fill="'+ink+'"/>';break}
 case 'bot':{hd=[0,-12,10];const bf=f=>'<rect x="'+X(-14)+'" y="'+Y(0)+'" width="'+SS(28)+'" height="'+SS(21)+'" rx="3" fill="'+f+'"/>';const hf=f=>'<rect x="'+X(-10)+'" y="'+Y(-22)+'" width="'+SS(20)+'" height="'+SS(17)+'" rx="3" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(10),SS(14),SS(10),(sp.g%5)+1,dk,R))+vol('h'+uid+9,hf,patternSvg3('h'+uid+9,X(0),Y(-14),SS(10),SS(8),0,dk,R))
   +'<rect x="'+X(-16)+'" y="'+Y(2)+'" width="'+SS(6)+'" height="'+SS(15)+'" rx="2" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.7"/><rect x="'+X(10)+'" y="'+Y(2)+'" width="'+SS(6)+'" height="'+SS(15)+'" rx="2" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +'<rect x="'+X(-5)+'" y="'+Y(-19)+'" width="'+SS(4)+'" height="'+SS(5)+'" fill="'+ink+'"/><rect x="'+X(2)+'" y="'+Y(-19)+'" width="'+SS(4)+'" height="'+SS(5)+'" fill="'+ink+'"/>'
   +'<rect x="'+X(-6)+'" y="'+Y(-11)+'" width="'+SS(12)+'" height="'+SS(3)+'" fill="'+ink+'"/>'
   +'<line x1="'+X(0)+'" y1="'+Y(-22)+'" x2="'+X(0)+'" y2="'+Y(-27)+'" stroke="'+ink+'" stroke-width="1.6"/><circle cx="'+X(0)+'" cy="'+Y(-29)+'" r="'+SS(2.4)+'" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.4"/>'
   +'<rect x="'+X(-9)+'" y="'+Y(21)+'" width="'+SS(8)+'" height="'+SS(8)+'" rx="1.5" fill="'+dk+'" stroke="'+ink+'" stroke-width="1.7"/><rect x="'+X(2)+'" y="'+Y(21)+'" width="'+SS(8)+'" height="'+SS(8)+'" rx="1.5" fill="'+dk+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +'<circle cx="'+X(0)+'" cy="'+Y(6)+'" r="'+SS(4)+'" fill="'+lt+'" opacity=".7" stroke="'+ink+'" stroke-width="1.4"/>'+face(0,-12,10);break}
 case 'ghost':{hd=[0,-4,10];let wob='';for(let i=1;i<=6;i++){const xr=14-i*(28/6);wob+=(i%2?' Q'+((cx+((xr+(xr+28/6))/2))*s).toFixed(1)+' '+Y(24)+' '+X(xr)+' '+Y(19):' L'+X(xr)+' '+Y(19))}
  const bf=f=>'<path d="M'+X(-14)+' '+Y(19)+' L'+X(-14)+' '+Y(0)+' Q'+X(0)+' '+Y(-20)+' '+X(14)+' '+Y(0)+' L'+X(14)+' '+Y(19)+wob+' Z" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(2),SS(14),SS(16),(sp.g%3)+2,SH(pap==='#F6F1E4'?'#d8d0c0':'#F6F1E4',.1),R))
   +face(0,-4,10)+blush(0,-4,10)
   +'<ellipse cx="'+X(0)+'" cy="'+Y(4)+'" rx="'+SS(7)+'" ry="'+SS(9)+'" fill="'+LI(pap,.3)+'" opacity=".5"/>';break}
 case 'skater':{hd=[-1,-13,8];const hf=f=>'<circle cx="'+X(-1)+'" cy="'+Y(-13)+'" r="'+SS(7)+'" fill="'+f+'"/>';
  svg='<rect x="'+X(-6)+'" y="'+Y(-24)+'" width="'+SS(15)+'" height="'+SS(6)+'" rx="2.5" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +vol('h'+uid,hf,'')
   +cap(X(-6),Y(-6),X(5),Y(4),SS(4.2),dk,ink)+cap(X(-6),Y(-6),X(-11),Y(8),SS(4.2),dk,ink)+cap(X(5),Y(5),X(4),Y(14),SS(4),dk,ink)
   +'<rect x="'+X(-13)+'" y="'+Y(15)+'" width="'+SS(26)+'" height="'+SS(4)+'" rx="2" fill="'+col+'" stroke="'+ink+'" stroke-width="1.6"/>'
   +'<circle cx="'+X(-7)+'" cy="'+Y(22)+'" r="'+SS(3)+'" fill="'+ink+'"/><circle cx="'+X(-7)+'" cy="'+Y(22)+'" r="'+SS(1.2)+'" fill="'+lt+'"/><circle cx="'+X(7)+'" cy="'+Y(22)+'" r="'+SS(3)+'" fill="'+ink+'"/><circle cx="'+X(7)+'" cy="'+Y(22)+'" r="'+SS(1.2)+'" fill="'+lt+'"/>'
   +'<path d="M'+X(9)+' '+Y(-20)+' L'+X(18)+' '+Y(-16)+' M'+X(10)+' '+Y(-13)+' L'+X(19)+' '+Y(-10)+'" stroke="'+ac+'" stroke-width="1.8" stroke-linecap="round"/>'
   +face(-1,-13,8)+blush(-1,-13,8);break}
 case 'bird':{hd=[3,1,8];const bf=f=>'<circle cx="'+X(0)+'" cy="'+Y(9)+'" rx="'+SS(12)+'" ry="'+SS(11)+'" fill="'+f+'"/>';const hf=f=>'<circle cx="'+X(3)+'" cy="'+Y(-1)+'" r="'+SS(7)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(9),SS(12),SS(11),(sp.g%5)+1,dk,R))+vol('h'+uid+9,hf,'')
   +'<path d="M'+X(9)+' '+Y(0)+' L'+X(19)+' '+Y(3)+' L'+X(9)+' '+Y(7)+' Z" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.6" stroke-linejoin="round"/>'
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+dk+'" stroke-linejoin="round"><path d="M'+X(-11)+' '+Y(7)+' Q'+X(-20)+' '+Y(1)+' '+X(-16)+' '+Y(13)+' Q'+X(-24)+' '+Y(17)+' '+X(-14)+' '+Y(15)+' Q'+X(-10)+' '+Y(11)+' '+X(-11)+' '+Y(7)+' Z"/></g>'
   +cap(X(-3),Y(19),X(-3),Y(25),SS(2.6),ac,ink)+cap(X(4),Y(19),X(4),Y(25),SS(2.6),ac,ink)
   +'<path d="M'+X(-4)+' '+Y(-4)+' Q'+X(-13)+' '+Y(-11)+' '+X(-9)+' '+Y(-16)+'" fill="none" stroke="'+ac+'" stroke-width="1.8" stroke-linecap="round"/>'
   +'<path d="M'+X(1)+' '+Y(-6)+' Q'+X(3)+' '+Y(-11)+' '+X(0)+' '+Y(-13)+'" fill="none" stroke="'+ink+'" stroke-width="1.2" stroke-linecap="round"/>'
   +face(3,1,7)+blush(3,1,7);break}
 case 'fang':{hd=[0,-7,10];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(5)+'" rx="'+SS(14)+'" ry="'+SS(16)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(5),SS(14),SS(16),(sp.g%5)+1,dk,R))
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-9)+' '+Y(-13)+' L'+X(-15)+' '+Y(-27)+' L'+X(-3)+' '+Y(-17)+' Z"/><path d="M'+X(9)+' '+Y(-13)+' L'+X(15)+' '+Y(-27)+' L'+X(3)+' '+Y(-17)+' Z"/></g>'
   +cap(X(-13),Y(2),X(-22),Y(9),SS(4.4),dk,ink)+cap(X(13),Y(2),X(22),Y(9),SS(4.4),dk,ink)+cap(X(-19),Y(7),X(-21),Y(14),SS(3),ac,ink)+cap(X(19),Y(7),X(21),Y(14),SS(3),ac,ink)
   +'<path d="M'+X(-6)+' '+Y(9)+' L'+X(6)+' '+Y(9)+' L'+X(3)+' '+Y(14)+' L'+X(0)+' '+Y(9)+' L'+X(-3)+' '+Y(14)+' Z" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.5" stroke-linejoin="round"/>'
   +face(0,-7,10)+blush(0,-7,10);break}
 case 'golem':{hd=[0,-14,9];const bf=f=>'<rect x="'+X(-16)+'" y="'+Y(0)+'" width="'+SS(32)+'" height="'+SS(24)+'" rx="3" fill="'+f+'"/>';const hf=f=>'<rect x="'+X(-10)+'" y="'+Y(-25)+'" width="'+SS(20)+'" height="'+SS(18)+'" rx="3" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(12),SS(16),SS(12),(sp.g%5)+1,dk,R))+vol('h'+uid+9,hf,patternSvg3('h'+uid+9,X(0),Y(-16),SS(10),SS(9),0,dk,R))
   +'<rect x="'+X(-21)+'" y="'+Y(3)+'" width="'+SS(7)+'" height="'+SS(17)+'" rx="2.5" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.7"/><rect x="'+X(14)+'" y="'+Y(3)+'" width="'+SS(7)+'" height="'+SS(17)+'" rx="2.5" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +'<rect x="'+X(-21)+'" y="'+Y(11)+'" width="'+SS(7)+'" height="'+SS(4)+'" fill="'+lt+'" opacity=".5"/>'
   +'<rect x="'+X(-6)+'" y="'+Y(-12)+'" width="'+SS(4.5)+'" height="'+SS(5)+'" fill="'+ink+'"/><rect x="'+X(2)+'" y="'+Y(-12)+'" width="'+SS(4.5)+'" height="'+SS(5)+'" fill="'+ink+'"/>'
   +'<rect x="'+X(-6)+'" y="'+Y(-4)+'" width="'+SS(12)+'" height="'+SS(3)+'" fill="'+ink+'"/>'
   +'<rect x="'+X(-11)+'" y="'+Y(24)+'" width="'+SS(9)+'" height="'+SS(7)+'" rx="1.5" fill="'+dk+'" stroke="'+ink+'" stroke-width="1.7"/><rect x="'+X(2)+'" y="'+Y(24)+'" width="'+SS(9)+'" height="'+SS(7)+'" rx="1.5" fill="'+dk+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +face(0,-17,9)+'<rect x="'+X(-14)+'" y="'+Y(3)+'" width="'+SS(3)+'" height="'+SS(3)+'" fill="'+lt+'" opacity=".7"/><rect x="'+X(11)+'" y="'+Y(14)+'" width="'+SS(3)+'" height="'+SS(3)+'" fill="'+lt+'" opacity=".7"/>';break}
 case 'fish':{hd=[5,-3,7];const bf=f=>'<path d="M'+X(-16)+' '+Y(8)+' Q'+X(-6)+' '+Y(-6)+' '+X(8)+' '+Y(-4)+' Q'+X(17)+' '+Y(2)+' '+X(16)+' '+Y(8)+' Q'+X(10)+' '+Y(17)+' '+X(-4)+' '+Y(16)+' Q'+X(-14)+' '+Y(14)+' '+X(-16)+' '+Y(8)+' Z" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(6),SS(14),SS(9),(sp.g%5)+1,dk,R))
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-15)+' '+Y(8)+' L'+X(-26)+' '+Y(-1)+' L'+X(-23)+' '+Y(8)+' L'+X(-27)+' '+Y(15)+' Z"/></g>'
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-4)+' '+Y(-4)+' L'+X(0)+' '+Y(-13)+' L'+X(6)+' '+Y(-4)+' Z"/><path d="M'+X(2)+' '+Y(2)+' L'+X(9)+' '+Y(-2)+' L'+X(9)+' '+Y(7)+' Z" fill="'+ac+'"/></g>'
   +E(5,-3,3,e)+E(-8,5,2.2,0)+mouth3(X(12),Y(6),SS(4),1,ink)
   +'<circle cx="'+X(-4)+'" cy="'+Y(-2)+'" r="'+SS(2)+'" fill="'+ac+'"/><circle cx="'+X(-9)+'" cy="'+Y(1)+'" r="'+SS(1.5)+'" fill="'+ac+'"/><circle cx="'+X(12)+'" cy="'+Y(12)+'" r="'+SS(2.2)+'" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.3"/>'
   +'<path d="M'+X(-10)+' '+Y(10)+' Q'+X(-4)+' '+Y(13)+' '+X(2)+' '+Y(11)+'" stroke="'+lt+'" stroke-width="1.3" fill="none" opacity=".8"/>';break}
 case 'worm':{hd=[8,10,8];let path='M'+X(-15)+' '+Y(13)+' Q'+X(-11)+' '+Y(-4)+' '+X(0)+' '+Y(2)+' Q'+X(10)+' '+Y(8)+' '+X(12)+' '+Y(-2)+' Q'+X(14)+' '+Y(-10)+' '+X(8)+' '+Y(-12);
  svg='<path d="'+path+'" fill="none" stroke="'+ink+'" stroke-width="'+SS(9.4)+'" stroke-linecap="round"/><path d="'+path+'" fill="none" stroke="'+col+'" stroke-width="'+SS(7)+'" stroke-linecap="round"/>'
   +'<g clip-path="url(#w'+uid+')">'+patternSvg3('w'+uid,X(0),Y(2),SS(14),SS(10),(sp.g%5)+1,dk,R)+'</g><clipPath id="w'+uid+'"><path d="'+path+'" fill="none" stroke="'+SS(7)+'" stroke-linecap="round"/></clipPath>'
   +'<circle cx="'+X(8)+'" cy="'+Y(-9)+'" r="'+SS(8)+'" fill="'+col+'" stroke="'+ink+'" stroke-width="1.7"/>'+face(8,-9,8)+blush(8,-9,8)
   +'<path d="M'+X(13)+' '+Y(-15)+' L'+X(16)+' '+Y(-20)+'" stroke="'+ink+'" stroke-width="1.4" fill="none"/><circle cx="'+X(16)+'" cy="'+Y(-21)+'" r="'+SS(1.5)+'" fill="'+ac+'"/>';break}
 case 'snail':{hd=[9,-7,7];const bf=f=>'<circle cx="'+X(0)+'" cy="'+Y(3)+'" r="'+SS(12)+'" fill="'+f+'"/>';
  svg='<path d="M'+X(-17)+' '+Y(15)+' Q'+X(-2)+' '+Y(21)+' '+X(15)+' '+Y(13)+'" fill="none" stroke="'+ink+'" stroke-width="'+SS(7)+'" stroke-linecap="round"/><path d="M'+X(-17)+' '+Y(15)+' Q'+X(-2)+' '+Y(21)+' '+X(15)+' '+Y(13)+'" fill="none" stroke="'+ac+'" stroke-width="'+SS(4.6)+'" stroke-linecap="round"/>'
   +vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(3),SS(12),SS(12),3,SH(P[0],.3),R))
   +'<path d="M'+X(-2)+' '+Y(0)+' A'+SS(5.5)+' '+SS(5.5)+' 0 1 1 '+X(4)+' '+Y(5)+'" fill="none" stroke="'+SH(P[0],.15)+'" stroke-width="1.8"/><path d="M'+X(-4)+' '+Y(-3)+' A'+SS(8.5)+' '+SS(8.5)+' 0 1 1 '+X(6)+' '+Y(8)+'" fill="none" stroke="'+SH(P[0],.15)+'" stroke-width="1.8" opacity=".6"/>'
   +'<circle cx="'+X(10)+'" cy="'+Y(-6)+'" r="'+SS(8)+'" fill="'+col+'" stroke="'+ink+'" stroke-width="1.7"/>'+face(9,-7,6.5)
   +'<path d="M'+X(7)+' '+Y(-13)+' L'+X(6)+' '+Y(-19)+' M'+X(13)+' '+Y(-13)+' L'+X(14)+' '+Y(-19)+'" stroke="'+ink+'" stroke-width="1.3" fill="none"/><circle cx="'+X(6)+'" cy="'+Y(-20)+'" r="'+SS(1.4)+'" fill="'+ink+'"/><circle cx="'+X(14)+'" cy="'+Y(-20)+'" r="'+SS(1.4)+'" fill="'+ink+'"/>';break}
 case 'bat':{hd=[0,-6,9];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(6)+'" rx="'+SS(11)+'" ry="'+SS(13)+'" fill="'+f+'"/>';
  svg='<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-10)+' '+Y(-2)+' Q'+X(-30)+' '+Y(-14)+' '+X(-27)+' '+Y(9)+' Q'+X(-18)+' '+Y(1)+' '+X(-10)+' '+Y(8)+' Z"/><path d="M'+X(10)+' '+Y(-2)+' Q'+X(30)+' '+Y(-14)+' '+X(27)+' '+Y(9)+' Q'+X(18)+' '+Y(1)+' '+X(10)+' '+Y(8)+' Z"/></g>'
   +'<path d="M'+X(-24)+' '+Y(4)+' L'+X(-19)+' '+Y(3)+' M'+X(-16)+' '+Y(0)+' L'+X(-13)+' '+Y(1)+' M'+X(24)+' '+Y(4)+' L'+X(19)+' '+Y(3)+' M'+X(16)+' '+Y(0)+' L'+X(13)+' '+Y(1)+'" stroke="'+ink+'" stroke-width="1" opacity=".6"/>'
   +vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(6),SS(11),SS(13),(sp.g%5)+1,dk,R))
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-6)+' '+Y(-17)+' L'+X(-7)+' '+Y(-24)+' L'+X(-2)+' '+Y(-19)+' Z"/><path d="M'+X(6)+' '+Y(-17)+' L'+X(7)+' '+Y(-24)+' L'+X(2)+' '+Y(-19)+' Z"/></g>'
   +face(0,-6,9)+blush(0,-6,9);break}
 case 'crab':{hd=[0,0,9];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(11)+'" rx="'+SS(15)+'" ry="'+SS(10)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(11),SS(15),SS(10),(sp.g%5)+1,dk,R))
   +cap(X(-14),Y(5),X(-24),Y(-4),SS(3),dk,ink)+cap(X(14),Y(5),X(24),Y(-4),SS(3),dk,ink)
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+ac+'" stroke-linejoin="round"><path d="M'+X(-26)+' '+Y(-6)+' Q'+X(-31)+' '+Y(-12)+' '+X(-26)+' '+Y(-14)+' Q'+X(-21)+' '+Y(-12)+' '+X(-22)+' '+Y(-6)+' Q'+X(-25)+' '+Y(-9)+' '+X(-26)+' '+Y(-6)+' Z"/><path d="M'+X(26)+' '+Y(-6)+' Q'+X(31)+' '+Y(-12)+' '+X(26)+' '+Y(-14)+' Q'+X(21)+' '+Y(-12)+' '+X(22)+' '+Y(-6)+' Q'+X(25)+' '+Y(-9)+' '+X(26)+' '+Y(-6)+' Z"/></g>'
   +cap(X(-8),Y(20),X(-10),Y(26),SS(2.4),dk,ink)+cap(X(0),Y(20),X(0),Y(27),SS(2.4),dk,ink)+cap(X(8),Y(20),X(10),Y(26),SS(2.4),dk,ink)
   +'<circle cx="'+X(-5)+'" cy="'+Y(0)+'" r="'+SS(3.4)+'" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.5"/><circle cx="'+X(5)+'" cy="'+Y(0)+'" r="'+SS(3.4)+'" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.5"/>'
   +E(-5,0,1.9,e)+E(5,0,1.9,e)+M(0,5,SS(4),m)+blush(0,2,9);break}
 case 'octo':{hd=[0,-3,10];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(2)+'" rx="'+SS(13)+'" ry="'+SS(12)+'" fill="'+f+'"/>';
  let t='';for(let i=0;i<4;i++){t+='<path d="M'+X(-10+i*6.5)+' '+Y(11)+' Q'+X(-12+i*6.5)+' '+Y(20)+' '+X(-15+i*7.5)+' '+Y(23)+'" fill="none" stroke="'+ink+'" stroke-width="'+SS(4.6)+'" stroke-linecap="round"/><path d="M'+X(-10+i*6.5)+' '+Y(11)+' Q'+X(-12+i*6.5)+' '+Y(20)+' '+X(-15+i*7.5)+' '+Y(23)+'" fill="none" stroke="'+(i%2?ac:col)+'" stroke-width="'+SS(2.6)+'" stroke-linecap="round"/>'}
  svg=t+vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(2),SS(13),SS(12),(sp.g%5)+1,dk,R))
   +face(0,-3,9)+blush(0,-3,9)
   +'<circle cx="'+X(-7)+'" cy="'+Y(-8)+'" r="'+SS(1.7)+'" fill="'+ac+'"/><circle cx="'+X(7)+'" cy="'+Y(-8)+'" r="'+SS(1.7)+'" fill="'+ac+'"/>'
   +'<ellipse cx="'+X(0)+'" cy="'+Y(-9)+'" rx="'+SS(4)+'" ry="'+SS(2.5)+'" fill="'+lt+'" opacity=".6"/>';break}
 case 'shroom':{hd=[0,2,8];const bf=f=>'<path d="M'+X(-16)+' '+Y(8)+' Q'+X(0)+' '+Y(-14)+' '+X(16)+' '+Y(8)+' Q'+X(8)+' '+Y(12)+' '+X(0)+' '+Y(11)+' Q'+X(-8)+' '+Y(12)+' '+X(-16)+' '+Y(8)+' Z" fill="'+f+'"/>';
  svg='<rect x="'+X(-6)+'" y="'+Y(6)+'" width="'+SS(12)+'" height="'+SS(16)+'" rx="4" fill="'+SH(pap,.05)+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(0),SS(14),SS(8),1,pap,R))
   +'<circle cx="'+X(-8)+'" cy="'+Y(1)+'" r="'+SS(3)+'" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.3"/><circle cx="'+X(5)+'" cy="'+Y(-4)+'" r="'+SS(2.2)+'" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.2"/><circle cx="'+X(9)+'" cy="'+Y(3)+'" r="'+SS(1.7)+'" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.2"/>'
   +face(0,4,7)+blush(0,4,7)
   +cap(X(-7),Y(21),X(-7),Y(26),SS(2.6),dk,ink)+cap(X(0),Y(22),X(0),Y(27),SS(2.6),dk,ink)+cap(X(7),Y(21),X(7),Y(26),SS(2.6),dk,ink);break}
 case 'cactus':{hd=[0,-6,7];const bf=f=>'<path d="M'+X(-9)+' '+Y(26)+' L'+X(-9)+' '+Y(-6)+' Q'+X(-9)+' '+Y(-15)+' '+X(0)+' '+Y(-15)+' Q'+X(9)+' '+Y(-15)+' '+X(9)+' '+Y(-6)+' L'+X(9)+' '+Y(26)+' Z" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(8),SS(9),SS(18),4,dk,R))
   +'<g stroke="'+ink+'" stroke-width="1.7" fill="'+col+'" stroke-linejoin="round"><path d="M'+X(-9)+' '+Y(2)+' Q'+X(-17)+' '+Y(2)+' '+X(-17)+' '+Y(-6)+' L'+X(-17)+' '+Y(-2)+' Q'+X(-17)+' '+Y(7)+' '+X(-9)+' '+Y(7)+' Z"/><path d="M'+X(9)+' '+Y(9)+' Q'+X(17)+' '+Y(9)+' '+X(17)+' '+Y(1)+' L'+X(17)+' '+Y(5)+' Q'+X(17)+' '+Y(14)+' '+X(9)+' '+Y(14)+' Z"/></g>'
   +[0,1,2,3,4,5].map(i=>'<line x1="'+X(-9+(i%3)*9)+'" y1="'+Y(-10+i*6.5)+'" x2="'+X(-11+(i%3)*9)+'" y2="'+Y(-11+i*6.5)+'" stroke="'+pap+'" stroke-width="1.3" stroke-linecap="round"/>').join('')
   +face(0,-6,6.5)+blush(0,-6,6.5)
   +'<ellipse cx="'+X(0)+'" cy="'+Y(27)+'" rx="'+SS(12)+'" ry="'+SS(3)+'" fill="'+SH(P[0],.3)+'" stroke="'+ink+'" stroke-width="1.5"/>';break}
 case 'tv':{hd=[0,-8,10];const bf=f=>'<rect x="'+X(-14)+'" y="'+Y(-20)+'" width="'+SS(28)+'" height="'+SS(24)+'" rx="4" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(-8),SS(14),SS(12),0,dk,R))
   +'<rect x="'+X(-10)+'" y="'+Y(-16)+'" width="'+SS(20)+'" height="'+SS(16)+'" rx="2" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.6"/>'
   +'<rect x="'+X(-7)+'" y="'+Y(-13)+'" width="'+SS(14)+'" height="'+SS(11)+'" rx="1" fill="'+ac+'" opacity=".35"/>'
   +'<path d="M'+X(-6)+' '+Y(5)+' L'+X(6)+' '+Y(5)+' L'+X(5)+' '+Y(11)+' L'+X(-5)+' '+Y(11)+' Z" fill="'+dk+'" stroke="'+ink+'" stroke-width="1.5"/>'
   +'<line x1="'+X(-9)+'" y1="'+Y(8)+'" x2="'+X(-5)+'" y2="'+Y(8)+'" stroke="'+ink+'" stroke-width="1.3"/><line x1="'+X(5)+'" y1="'+Y(8)+'" x2="'+X(9)+'" y2="'+Y(8)+'" stroke="'+ink+'" stroke-width="1.3"/>'
   +'<line x1="'+X(-14)+'" y1="'+Y(-22)+'" x2="'+X(-19)+'" y2="'+Y(-27)+'" stroke="'+ink+'" stroke-width="1.5"/><line x1="'+X(14)+'" y1="'+Y(-22)+'" x2="'+X(19)+'" y2="'+Y(-27)+'" stroke="'+ink+'" stroke-width="1.5"/>'
   +'<rect x="'+X(-3)+'" y="'+Y(-14)+'" width="'+SS(4)+'" height="'+SS(3)+'" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.2"/><rect x="'+X(2)+'" y="'+Y(-14)+'" width="'+SS(4)+'" height="'+SS(3)+'" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.2"/>'
   +mouth3(X(0),Y(-7),SS(6),m,ink)
   +'<rect x="'+X(-7)+'" y="'+Y(22)+'" width="'+SS(14)+'" height="'+SS(4)+'" rx="1.5" fill="'+ac+'" stroke="'+ink+'" stroke-width="1.5"/>'+face(0,-8,9);break}
 case 'mummy':{hd=[0,-9,10];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(8)+'" rx="'+SS(13)+'" ry="'+SS(17)+'" fill="'+f+'"/>';
  svg=vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(8),SS(13),SS(17),2,dk,R))
   +[0,1,2,3,4,5].map(i=>'<line x1="'+X(-13)+'" y1="'+Y(-6+i*5.5)+'" x2="'+X(13)+'" y2="'+Y(-8+i*5.5)+'" stroke="'+pap+'" stroke-width="2" stroke-linecap="round"/>').join('')
   +'<path d="M'+X(-9)+' '+Y(-15)+' Q'+X(0)+' '+Y(-24)+' '+X(9)+' '+Y(-15)+'" fill="none" stroke="'+pap+'" stroke-width="2" stroke-linecap="round"/>'
   +E(-4.5,-8,2.4,1,'#3A2E28')+E(4.5,-8,2.4,1,'#3A2E28')
   +cap(X(-10),Y(12),X(-15),Y(21),SS(5),col,ink)+cap(X(10),Y(12),X(15),Y(21),SS(5),col,ink)
   +cap(X(-5),Y(25),X(-5),Y(31),SS(4),dk,ink)+cap(X(5),Y(25),X(5),Y(31),SS(4),dk,ink)+blush(0,-9,10);break}
 default:{ /* ufo */ hd=[0,-9,7];const bf=f=>'<ellipse cx="'+X(0)+'" cy="'+Y(-4)+'" rx="'+SS(17)+'" ry="'+SS(6)+'" fill="'+f+'"/>';
  svg='<path d="M'+X(-9)+' '+Y(-6)+' Q'+X(0)+' '+Y(-20)+' '+X(9)+' '+Y(-6)+' Z" fill="'+pap+'" stroke="'+ink+'" stroke-width="1.7"/>'
   +vol('b'+uid,bf,patternSvg3('b'+uid,X(0),Y(-4),SS(17),SS(6),4,dk,R))
   +'<ellipse cx="'+X(0)+'" cy="'+Y(-2)+'" rx="'+SS(11)+'" ry="'+SS(3)+'" fill="'+ac+'" opacity=".5"/>'
   +[0,1,2,3].map(i=>'<circle cx="'+X(-10+i*7)+'" cy="'+Y(-4)+'" r="'+SS(1.8)+'" fill="'+LI(ac,.4)+'" stroke="'+ink+'" stroke-width="1"/>').join('')
   +'<path d="M'+X(-4)+' '+Y(2)+' L'+X(-8)+' '+Y(10)+' M'+X(0)+' '+Y(3)+' L'+X(0)+' '+Y(12)+' M'+X(4)+' '+Y(2)+' L'+X(8)+' '+Y(10)+'" stroke="'+ac+'" stroke-width="1.4" stroke-dasharray="2.5 2.5" fill="none"/>'
   +face(0,-11,5.5,pap)+blush(0,-11,5.5);break}
 }
 return {svg:svg,hd:hd,pose:sp.o,flip:flip};
}
/* ---- accessories & props v3 ---- */
function acc3(hx,hy,hr,kind,col,ink){
 hx=+hx.toFixed(1);hy=+hy.toFixed(1);hr=+hr.toFixed(2);if(!kind)return '';
 const g='stroke="'+ink+'" stroke-width="1.5"';
 if(kind===1)return '<path d="M'+(hx-hr*1.2)+' '+(hy-hr*.5)+' A'+(hr*1.2)+' '+(hr*1.2)+' 0 0 1 '+(hx+hr*1.2)+' '+(hy-hr*.5)+' L'+(hx+hr*.85)+' '+(hy-hr*.8)+' L'+(hx-hr*.85)+' '+(hy-hr*.8)+' Z" fill="'+col+'" '+g+'/><path d="M'+(hx-hr*1.2)+' '+(hy-hr*.5)+' L'+(hx+hr*1.2)+' '+(hy-hr*.5)+'" stroke="'+ink+'" stroke-width="1.2" stroke-dasharray="1.5 1.5"/><circle cx="'+hx+'" cy="'+(hy-hr*1.05)+'" r="'+(hr*.28)+'" fill="'+SH(col,.25)+'" '+g+'/>';
 if(kind===2)return '<path d="M'+(hx-hr*.8)+' '+(hy-hr*.6)+' L'+(hx-hr*1.4)+' '+(hy-hr*1.6)+' L'+(hx-hr*.3)+' '+(hy-hr)+' Z" fill="'+col+'" '+g+'/><path d="M'+(hx+hr*.8)+' '+(hy-hr*.6)+' L'+(hx+hr*1.4)+' '+(hy-hr*1.6)+' L'+(hx+hr*.3)+' '+(hy-hr)+' Z" fill="'+col+'" '+g+'/>';
 if(kind===3)return '<line x1="'+hx+'" y1="'+(hy-hr*.9)+'" x2="'+hx+'" y2="'+(hy-hr*1.8)+'" stroke="'+ink+'" stroke-width="1.5"/><path d="M'+hx+' '+(hy-hr*2)+' l'+(hr*.9)+' '+(hr*.55)+' l'+(-hr*.35)+' '+(hr*.6)+' l'+(-hr*.55)+' '+(-hr*.45)+' Z" fill="'+col+'" '+g+'/>';
 if(kind===4)return '<path d="M'+(hx-hr*1)+' '+(hy-hr*.7)+' Q'+hx+' '+(hy-hr*1.5)+' '+(hx+hr*1)+' '+(hy-hr*.7)+' L'+(hx+hr*.65)+' '+(hy-hr*.5)+' Q'+hx+' '+(hy-hr*1.05)+' '+(hx-hr*.65)+' '+(hy-hr*.5)+' Z" fill="'+col+'" '+g+'/>';
 if(kind===5)return '<circle cx="'+(hx-hr*.55)+'" cy="'+hy+'" r="'+(hr*.46)+'" fill="none" stroke="'+ink+'" stroke-width="1.4"/><circle cx="'+(hx+hr*.55)+'" cy="'+hy+'" r="'+(hr*.46)+'" fill="none" stroke="'+ink+'" stroke-width="1.4"/><line x1="'+(hx-hr*.1)+'" y1="'+hy+'" x2="'+(hx+hr*.1)+'" y2="'+hy+'" stroke="'+ink+'" stroke-width="1.4"/>';
 if(kind===6)return '<path d="M'+(hx-hr*1.3)+' '+(hy+hr*.7)+' Q'+hx+' '+(hy+hr*1.2)+' '+(hx+hr*1.3)+' '+(hy+hr*.7)+' L'+(hx+hr*1.3)+' '+(hy+hr*1)+' Q'+hx+' '+(hy+hr*1.5)+' '+(hx-hr*1.3)+' '+(hy+hr*1)+' Z" fill="'+col+'" '+g+'/><path d="M'+(hx-hr*.7)+' '+(hy+hr*.82)+' Q'+hx+' '+(hy+hr*1.12)+' '+(hx+hr*.7)+' '+(hy+hr*.82)+'" fill="none" stroke="'+ink+'" stroke-width="1" opacity=".7"/>';
 if(kind===7)return '<path d="M'+(hx-hr*1)+' '+(hy-hr*.75)+' L'+(hx-hr*.8)+' '+(hy-hr*1.4)+' L'+(hx-hr*.35)+' '+(hy-hr*1.1)+' L'+hx+' '+(hy-hr*1.55)+' L'+(hx+hr*.35)+' '+(hy-hr*1.1)+' L'+(hx+hr*.8)+' '+(hy-hr*1.4)+' L'+(hx+hr*1)+' '+(hy-hr*.75)+' Z" fill="'+col+'" '+g+'/><circle cx="'+hx+'" cy="'+(hy-hr*1.62)+'" r="'+(hr*.2)+'" fill="'+SH(col,.3)+'"/>';
 return '';
}
function prop3(px,py,kind,col,ink,pap){
 px=+px.toFixed(1);py=+py.toFixed(1);if(!kind||kind===0)return '';
 const g='stroke="'+ink+'" stroke-width="1.4"';
 const T='transform="translate('+px+','+py+')"';
 if(kind===1)return '<g '+T+'><path d="M-3 0 L-3 -5 Q-3 -7 -1 -7 L5 -7 Q7 -7 7 -5 L7 0 Z" fill="'+pap+'" '+g+'/><path d="M7 -4 Q10 -3.5 10 -1.5 Q10 .5 7 0" fill="none" '+g+'/><path d="M-4 0 L8 0 L8 2.2 L-4 2.2 Z" fill="'+col+'" '+g+'/><path d="M-2 -6.5 L4 -6.5" stroke="'+ink+'" stroke-width=".9"/></g>';
 if(kind===2)return '<g '+T+'><rect x="-4.5" y="-7" width="9" height="10" rx="1" fill="'+pap+'" '+g+'/><path d="M-4.5 -3.5 L4.5 -3.5" stroke="'+ink+'" stroke-width="1"/><path d="M-2 -7 Q-2 -9 0 -9 Q2 -9 2 -7" fill="none" '+g+'/><rect x="-2.5" y="-5.5" width="5" height="1.2" fill="'+col+'"/></g>';
 if(kind===3)return '<g '+T+'><rect x="-7" y="-5" width="14" height="9" rx="1" fill="'+col+'" '+g+'/><circle cx="-3.5" cy="1.5" r="1.8" fill="'+ink+'"/><circle cx="3.5" cy="1.5" r="1.8" fill="'+ink+'"/><rect x="-2.5" y="-8.5" width="1.4" height="3.5" fill="'+ink+'"/><rect x="1.2" y="-8.5" width="1.4" height="3.5" fill="'+ink+'"/><rect x="-5" y="-2.5" width="10" height="2" fill="'+SH(col,.3)+'"/></g>';
 if(kind===4)return '<g '+T+'><path d="M-5 -6 L-4 3 Q-4 5 -2 5 L1 5 Q3 5 3 3 L4 -6 Z" fill="'+col+'" '+g+'/><line x1="-4" y1="-3" x2="3.5" y2="-3" stroke="'+ink+'" stroke-width="1"/><line x1="3" y1="-6" x2="3" y2="-10" stroke="'+ink+'" stroke-width="1.3"/><line x1="4.5" y1="-6" x2="5.5" y2="-10" stroke="'+ink+'" stroke-width="1.3"/><circle cx="3" cy="-11" r="1.1" fill="'+col+'"/></g>';
 if(kind===5)return '<g '+T+'><line x1="-1" y1="4" x2="-1" y2="-6" stroke="'+ink+'" stroke-width="1.6"/><rect x="-1" y="-7" width="9.5" height="5.5" rx="1" fill="'+pap+'" '+g+'/><path d="M1 -5 L7 -5 M1 -3 L6 -3" stroke="'+ink+'" stroke-width=".8"/><circle cx="-1" cy="5.5" r="1.4" fill="'+ink+'"/></g>';
 if(kind===6)return '<g '+T+'><path d="M-5 -3 Q-5 -6.5 -2 -6.5 L2 -6.5 Q5 -6.5 5 -3 L5 1 L4 4.5 L3 2 L-3 2 L-4 4.5 L-5 1 Z" fill="#E8B84B" '+g+'/><circle cx="-2" cy="-1.5" r=".8" fill="'+ink+'"/><circle cx="1" cy="-2.5" r=".8" fill="'+ink+'"/><path d="M-2 -6.5 L0 -9 L2 -6.5" fill="#C94F38" '+g+'/></g>';
 if(kind===7)return '<g '+T+'><rect x="-4.5" y="-6" width="9" height="12" rx="1" fill="'+col+'" '+g+'/><circle cx="0" cy="0" r="2.8" fill="none" stroke="'+pap+'" stroke-width="1.2"/><path d="M-4.5 -3.5 L4.5 -3.5" stroke="'+ink+'" stroke-width=".8"/></g>';
 if(kind===8)return '<g '+T+'><ellipse cx="0" cy="0" rx="4.2" ry="5" fill="'+col+'" '+g+'/><path d="M0 -5 Q1.6 -8.5 0 -10" fill="none" stroke="'+ink+'" stroke-width="1.2"/><path d="M-1.5 -2 Q0 -.5 1.5 -2" stroke="'+SH(col,.3)+'" stroke-width="1" fill="none"/></g>';
 if(kind===9)return '<g '+T+'><rect x="-5" y="-4" width="10" height="7" rx="1" fill="'+col+'" '+g+'/><circle cx="-2.5" cy="4" r="1.4" fill="'+ink+'"/><circle cx="2.5" cy="4" r="1.4" fill="'+ink+'"/><rect x="-3" y="-6.5" width="6" height="2.5" fill="'+SH(col,.3)+'" stroke="'+ink+'" stroke-width=".8"/></g>';
 return '<g '+T+'><path d="M-3 -5 L3 -5 L4 4 L-4 4 Z" fill="'+col+'" '+g+'/><ellipse cx="0" cy="-5" rx="3.2" ry="1.3" fill="'+pap+'" '+g+'/><path d="M-2 -1 L2 -1 M-1.5 1.5 L1.5 1.5" stroke="'+ink+'" stroke-width=".8"/></g>';
}
function detail3(A,R,P,INK,PPR,f){
 let o='';const hx=48+f.hd[0],hy=56+f.hd[1],hr=f.hd[2];
 const bs=Math.floor(R()*3),ey=hy-hr*.42,w=hr*.5;
 if(bs===0)o+='<path d="M'+(hx-w)+' '+ey+' Q'+hx+' '+(ey-hr*.35)+' '+(hx+w)+' '+ey+'" fill="none" stroke="'+INK+'" stroke-width="1.1" stroke-linecap="round"/>';
 else if(bs===1)o+='<line x1="'+(hx-w)+'" y1="'+(ey-hr*.16)+'" x2="'+(hx+w*.45)+'" y2="'+(ey-hr*.02)+'" stroke="'+INK+'" stroke-width="1.1" stroke-linecap="round"/><line x1="'+(hx+w*.2)+'" y1="'+(ey-hr*.02)+'" x2="'+(hx+w)+'" y2="'+(ey-hr*.22)+'" stroke="'+INK+'" stroke-width="1.1" stroke-linecap="round"/>';
 else o+='<path d="M'+(hx-w)+' '+(ey-hr*.12)+' L'+hx+' '+ey+' L'+(hx+w)+' '+(ey-hr*.12)+'" fill="none" stroke="'+INK+'" stroke-width="1.1"/>';
 const n=1+Math.floor(R()*3);
 for(let i=0;i<n;i++){const x=8+R()*84,y=6+R()*40,s=1.4+R()*2.2;o+='<path d="M'+x.toFixed(1)+' '+(y-s).toFixed(1)+' L'+(x+s*.32).toFixed(1)+' '+(y-s*.32).toFixed(1)+' L'+x.toFixed(1)+' '+y+' L'+(x+s*.32).toFixed(1)+' '+(y+s*.32).toFixed(1)+' L'+x.toFixed(1)+' '+(y+s).toFixed(1)+' L'+(x-s*.32).toFixed(1)+' '+(y+s*.32).toFixed(1)+' L'+x.toFixed(1)+' '+y+' L'+(x-s*.32).toFixed(1)+' '+(y-s*.32).toFixed(1)+' Z" fill="'+PPR+'" opacity=".7"/>'}
 return o;
}
function rarityFx3(def,uid,rc,R){
 const rar=def.r||'C';let o='';
 if(rar==='R'){o+='<path d="M-6 124 L64 -6 L79 -6 L9 134 Z" fill="#FFFFFF" opacity=".1"/><path d="M16 132 L86 2 L92 2 L22 134 Z" fill="#FFFFFF" opacity=".06"/>';}
 if(rar==='E'){o+='<defs><radialGradient id="au'+uid+'"><stop offset="0" stop-color="'+rc+'" stop-opacity=".5"/><stop offset="1" stop-color="'+rc+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="72" rx="42" ry="50" fill="url(#au'+uid+')"/>';
  for(let i=0;i<7;i++){const x=10+R()*80,y=14+R()*94,r=1+R()*1.6,du=(2+R()*2).toFixed(1),dl=(R()*3).toFixed(1);o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+rc+'" opacity=".5"><animate attributeName="opacity" values=".15;.75;.15" dur="'+du+'s" begin="'+dl+'s" repeatCount="indefinite"/></circle>';}}
 if(rar==='L'){
  let rays='';for(let k=0;k<12;k++){const an=k*30*Math.PI/180;const x1=50+Math.cos(an)*18,y1=72+Math.sin(an)*18,x2=50+Math.cos(an)*50,y2=72+Math.sin(an)*50;rays+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+rc+'" stroke-width="1.4" opacity=".38"/>';}
  o+='<g><animateTransform attributeName="transform" type="rotate" from="0 50 72" to="360 50 72" dur="26s" repeatCount="indefinite"/>'+rays+'</g>';
  for(let i=0;i<6;i++){const x=10+R()*80,y=12+R()*102,r=1+R()*1.5,du=(2.5+R()*2.5).toFixed(1),dl=(R()*3).toFixed(1);o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#E8B84B" opacity=".6"><animate attributeName="opacity" values=".15;.8;.15" dur="'+du+'s" begin="'+dl+'s" repeatCount="indefinite"/></circle>';}
 }
 return o;
}
function frame3(rar,rc,ink,uid){
 let o='<rect x="3" y="3" width="94" height="134" rx="5" fill="none" stroke="'+ink+'" stroke-width="2.4"/>';
 const corner=(x,y,dx,dy,c)=>'<path d="M'+x+' '+(y+dy*10)+' Q'+x+' '+y+' '+(x+dx*10)+' '+y+'" fill="none" stroke="'+c+'" stroke-width="2"/>';
 if(rar==='U'){o+=corner(6,6,1,1,rc)+corner(94,6,-1,1,rc)+corner(6,134,1,-1,rc)+corner(94,134,-1,-1,rc);
  o+='<rect x="5" y="5" width="90" height="130" rx="4" fill="none" stroke="'+rc+'" stroke-width="1"/>';}
 else if(rar==='R'){o+='<rect x="5" y="5" width="90" height="130" rx="4" fill="none" stroke="'+rc+'" stroke-width="2.2"/>';
  o+=corner(7,7,1,1,rc)+corner(93,7,-1,1,rc)+corner(7,133,1,-1,rc)+corner(93,133,-1,-1,rc);
  o+='<circle cx="50" cy="7" r="1.6" fill="'+rc+'"/><circle cx="50" cy="133" r="1.6" fill="'+rc+'"/>';}
 else if(rar==='E'){o+='<rect x="4.5" y="4.5" width="91" height="131" rx="4" fill="none" stroke="'+rc+'" stroke-width="3"/>';
  o+='<rect x="7" y="7" width="86" height="126" rx="3" fill="none" stroke="'+rc+'" stroke-width=".8" opacity=".7"/>';
  const gem=(x,y)=>'<path d="M'+x+' '+(y-2.4)+' L'+(x+2)+' '+y+' L'+x+' '+(y+2.4)+' L'+(x-2)+' '+y+' Z" fill="'+rc+'" stroke="'+ink+'" stroke-width=".8"/>';
  o+=gem(7,7)+gem(93,7)+gem(7,133)+gem(93,133);}
 else if(rar==='L'){o+='<rect x="2.2" y="2.2" width="95.6" height="135.6" rx="6" fill="none" stroke="#B98A2F" stroke-width="3.2"/>';
  o+='<rect x="5" y="5" width="90" height="130" rx="4" fill="none" stroke="#E8C86A" stroke-width="1.1"/>';
  const scr=(x,y,dx,dy)=>'<path d="M'+(x+dx*12)+' '+y+' Q'+(x+dx*3)+' '+y+' '+(x+dx*2)+' '+(y+dy*2)+' Q'+x+' '+(y+dy*3)+' '+x+' '+(y+dy*12)+'" fill="none" stroke="#E8C86A" stroke-width="1.4"/>';
  o+=scr(6,6,1,1)+scr(94,6,-1,1)+scr(6,134,1,-1)+scr(94,134,-1,-1);
  o+='<circle cx="50" cy="5" r="1.8" fill="#E8C86A" stroke="'+ink+'" stroke-width=".7"/><circle cx="50" cy="135" r="1.8" fill="#E8C86A" stroke="'+ink+'" stroke-width=".7"/>';}
 return o;
}
function cardArt(def,inst,opts){
 const A=def.ar||{a:'blob',s:0,p:0,e:0,m:0,o:0,t:0,g:0,x:0,b:0};
 const R=mulberry(def.si*7919+((inst?inst.n:7)*97));
 const PAL=FPAL[def.fa]||FPAL.FM, P=PAL[(A.p||0)%PAL.length];
 const INK='#1E1B16',PPR='#F6F1E4';
 const fin=inst?inst.f:'BASE';
 const holo=['HOLO','LIM','PRISM','GOLD','NEON'].includes(fin);
 const rar=def.r||'C', rc=RARC[rar]||INK;
 const uid=def.si;
 let body=SCENE[A.s%SCENE.length](R,P,holo,uid);
 const f=FIG3(A.a,A,P,R,INK,PPR,uid);
 const flipT=f.flip?' translate(96 0) scale(-1 1)':'';
 const rot2=['rotate(-3 50 60)','rotate(0 50 60)','translate(0,-2)','rotate(2 50 60)'][f.pose%4];
 body+='<ellipse cx="50" cy="95" rx="19" ry="3.6" fill="'+INK+'" opacity=".15"/>';
 body+='<g transform="'+rot2+'"><g transform="translate(48 58) scale(1.1) translate(-48 -58)"><g transform="'+flipT+'">'+f.svg+'</g></g></g>';
 body+=acc3(48+f.hd[0],56+f.hd[1],f.hd[2],A.x,P[2],INK);
 body+=prop3(48+20+R()*4-2,56+f.hd[1]+11,A.t,P[2],INK,PPR);
 body+=detail3(A,R,P,INK,PPR,f);
 let dots='';for(let i=0;i<36;i++)dots+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(4+R()*132).toFixed(1)+'" r="'+(0.4+R()*.9).toFixed(2)+'" fill="'+INK+'" opacity="'+(.04+R()*.08).toFixed(2)+'"/>';
 let sheen='';
 if(holo){const ang=(def.si*47)%180;sheen='<defs><linearGradient id="fg'+uid+'" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="140" gradientTransform="rotate('+ang+' 50 70)"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".42" stop-color="#BFE8FF" stop-opacity=".55"/><stop offset=".5" stop-color="#F3D9FF" stop-opacity=".7"/><stop offset=".58" stop-color="#FFF3C4" stop-opacity=".55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><rect width="100" height="140" fill="url(#fg'+uid+')" opacity=".22"/>';}
 const fx=rarityFx3(def,uid,rc,R);
 const frame=frame3(rar,rc,INK,uid);
 return '<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'
  +'<defs><filter id="g'+uid+'"><feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="'+(uid%97)+'"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.14"/></feComponentTransfer><feComposite operator="over" in2="SourceGraphic"/></filter></defs>'
  +'<rect width="100" height="140" fill="'+P[0]+'"/><rect width="100" height="140" fill="'+P[0]+'" filter="url(#g'+uid+')"/>'
  +body+dots+fx+frame+sheen
  +'</svg>';
}
/* ============ views ============ */
function renderViews(){
 ['title','counter','binder','deck','trades','duel'].forEach(v=>ensureView(v));
}
function renderTitle(){
 const el=$('#app .v-title');
 el.innerHTML=
 '<div style="text-align:center;padding:26px 0 10px"><div style="font-family:Anton;font-size:76px;letter-spacing:.04em;line-height:.95">HIT<span style="color:var(--red)">S</span></div>'
 +'<div class="pen" style="font-size:30px;transform:rotate(-2deg);color:var(--red);margin-top:2px">rip packs. grade dupes. duel friends.</div></div>'
 +'<div class="notice" style="max-width:420px;margin:18px auto 0;padding:18px">'
 +'<div class="h2row" style="margin:0 0 8px"><h2 style="font-size:20px">Membership card</h2></div>'
 +'<div class="field"><label>collector name</label><input class="inp" id="un" maxlength="16" autocapitalize="none" placeholder="e.g. wax_wizard"></div>'
 +'<div class="field"><label>secret code (4+ chars)</label><input class="inp" id="pw" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="pick something only you know"></div>'
 +'<div style="display:flex;gap:10px;margin-top:14px"><button class="btn red" id="reg" style="flex:1">Open an account</button><button class="btn" id="log" style="flex:1">Log in</button></div>'
 +'<p class="small dim" style="margin-top:10px">New accounts start with \u00A2150 credit. One name, one binder.</p></div>'
 +'<p class="small dim" style="text-align:center;margin-top:14px">This file works from your desktop too: download it from the shop once you are in, and it connects to the same live game.</p>';
 const doAuth=async(path)=>{
  const name=$('#un').value.trim(),sec=$('#pw').value;
  if(name.length<3){toast('Name needs 3+ characters.');return}
  if(sec.length<4){toast('Secret code needs 4+ characters.');return}
  const btns=el.querySelectorAll('.btn');btns.forEach(b=>b.disabled=true);
  try{
   const j=await api(path,'POST',{name:name.toLowerCase(),secret:await sha(sec)});
   S.auth={name:j.name,token:j.token,sec:await sha(sec)};Store.set('hits_auth',S.auth);
   if(!Store.ok){toast('This browser blocks local saving. Your account code: '+j.name+' + your secret. Write it down.',6000)}
   boot();
  }catch(e){toast(e.message);btns.forEach(b=>b.disabled=false)}
 };
 $('#reg').onclick=()=>doAuth('/api/register');
 $('#log').onclick=()=>doAuth('/api/login');
}
function renderCounter(){
 const el=$('#app .v-counter');
 const owned=new Set(S.col.cards.map(c=>c.i)).size;
 const dupes=S.col.cards.length-owned;
 const lims=S.col.cards.filter(c=>c.f==='LIM').length;
 const worth=S.col.cards.reduce((t,c)=>t+cardValue(S.byId[c.i],c),0);
 el.innerHTML='<div class="h2row"><h2>The Counter</h2><span class="pen">where the packs live</span></div>'
 +'<div class="statline"><span>Binder: '+owned+'/'+S.cards.length+'</span><span>Copies: '+S.col.cards.length+'</span><span>Dupes: '+dupes+'</span><span>Limiteds: '+lims+'</span></div><span id="worthline">Worth: '+money(worth)+'</span></div>'
 +'<div class="tape" id="tape" hidden><div class="tapemove" id="tapemove"></div></div>'
 +(S.me.mailDue
  ?'<div class="pkg"><h4 style="font-family:Anton;font-size:22px">MAIL DAY</h4><div aria-hidden="true" style="width:74px;height:52px;border:2px solid var(--ink);background:repeating-linear-gradient(90deg,#D9CBAF 0 10px,#CDBD97 10px 20px);position:relative;box-shadow:3px 3px 0 rgba(30,27,22,.3)"><div style="position:absolute;left:50%;top:-2px;bottom:-2px;width:14px;transform:translateX(-50%);background:#B9482F;opacity:.85"></div></div><p class="small">A package came in. +'+money(MAILPAY)+' inside.</p><button class="btn red" id="mail">Tear it open</button></div>'
  :'<p class="small dim pen" style="font-size:18px">next mail day: tomorrow</p>')
 +'<div class="shelf" style="margin-top:16px">'
 +'<div class="shopcard"><div class="price">'+money(PACKCOST)+'</div><h4>Fresh Pack</h4>'
 +'<div class="pic"><div style="width:120px;height:156px;border:2px solid var(--ink);background:linear-gradient(160deg,#B9482F,#8E3320 60%,#B9482F);box-shadow:5px 5px 0 rgba(30,27,22,.3);position:relative"><div style="position:absolute;top:18px;left:0;right:0;text-align:center;color:var(--paper);font-family:Anton;font-size:20px">HITS</div><div style="position:absolute;top:44px;left:0;right:0;text-align:center;color:var(--mustard);font-size:9px;letter-spacing:.25em">FRESH PRINT</div></div></div>'
 +'<p class="small">5 cards. Every card unique, every copy numbered.</p>'
 +'<button class="btn teal" id="buypack" '+(S.me.credit<PACKCOST?'disabled':'')+'>Rip one</button></div>'
 +'<div class="shopcard"><div class="price">'+money(CRATECOST)+'</div><h4>The Crate</h4>'
+'<div class="pic"><div style="width:120px;height:156px;border:2px solid var(--ink);background:linear-gradient(160deg,#4A3A2A,#2E211A 60%,#4A3A2A);box-shadow:5px 5px 0 rgba(30,27,22,.3);position:relative"><div style="position:absolute;top:18px;left:0;right:0;text-align:center;color:var(--gold);font-family:Anton;font-size:20px">CRATE</div><div style="position:absolute;top:44px;left:0;right:0;text-align:center;color:var(--mustard);font-size:9px;letter-spacing:.25em">DEEP STOCK</div></div></div>'
+'<p class="small">6 cards. Better odds across the board, a guaranteed Foil-or-better, and Prisms and Golds that actually show up.</p>'
+'<button class="btn red" id="buycrate" '+(S.me.credit<CRATECOST?'disabled':'')+'>Crack it</button></div>'
 +'<div class="shopcard"><h4>The Odds Sheet</h4><div class="pic" style="height:auto;flex-direction:column;gap:6px;align-items:stretch"><div class="odds" style="text-align:left"><div style="font-weight:700">TIER — the card itself</div><div>Common 55% · Uncommon 26% · Rare 13% · Epic 4.5% · Legendary 1.5%</div><div style="height:6px"></div><div style="font-weight:700">VERSION — the finish on it</div><div>Base 68% · Foil 24% · Holo 5.5% · Prism 1.3% · Gold .6% · Sketch .3% · Neon .2% · Limited .1%</div><div style="height:5px"></div><div class="small">A Holo Legendary is a Legendary card wearing Holo finish. Tier sets the pull and the base price; the finish multiplies it.</div></div><div class="pen" style="color:var(--red)">pity is real here</div></div>'
 +'<p class="small">One Foil-or-better per pack, minimum. A Holo every 10 packs at worst. A Limited every 21 packs at worst. All rolls happen on the server and get logged. Eight finishes total.</p>'
 +'<button class="btn small" id="odds">Read the fine print</button></div>'
 +'<div class="shopcard"><h4>House Rules</h4><p class="small">How the pulls, the work board, the market and the tape all fit together.</p><button class="btn small" id="rules">Read the house rules</button></div>'
 +'</div>'
 +'<details style="margin-top:18px"><summary>Take the game home</summary><p class="small" style="margin-top:8px">Download the game as one file and open it from your desktop. It still talks to this same shop, so your binder follows you. <a class="btn small btnlink" href="'+API+'/download" download="hits.html" onclick="return dlGame(event)">Download HITS</a></p></details>';
 const m=$('#mail');if(m)m.onclick=claimMail;
 $('#buypack').onclick=()=>buyPack('std');$('#buycrate').onclick=()=>buyPack('crate');
 $('#odds').onclick=oddsModal;
 $('#rules').onclick=rulesModal;
 loadEcon().then(e=>{const wl=$('#worthline');if(wl&&e)wl.textContent='Worth: '+money(S.col.cards.reduce((t,c)=>t+cardValue(S.byId[c.i],c),0));if(!e)return;const mv=e.m.up.concat(e.m.dn);if(!mv.length)return;const t=$('#tape');if(!t)return;t.hidden=false;$('#tapemove').innerHTML=mv.map((id,k)=>moverLabel(id,k<e.m.up.length?1:-1)).join(' \u00B7 ')+' \u00B7 ';});
}
async function claimMail(){
 try{const j=await api('/api/mailday','POST',{});S.me=j.me;S.col=j.me.col;SFX.mail();toast('Mail day! '+money(j.pay)+' added'+(j.streak>1?' \u00B7 day '+j.streak+' streak':'')+'.');renderTop();renderCounter()}
 catch(e){toast(e.message)}
}
async function buyPack(kind){
 if(S.ripping)return;
 const cost=kind==='crate'?CRATECOST:PACKCOST;
 if(S.me.credit<cost){toast('Short on credit. Wins and mail day pay the bills.');return}
 try{
  const j=await api('/api/pack','POST',{t:kind||'std'});
  S.me=j.me;S.col=j.me.col;renderTop();ripFlow(j.pulled,kind||'std');
 }catch(e){toast(e.message)}
}
function oddsModal(){
 modal('<h3>The Odds Sheet</h3><table class="wajo-t" style="width:100%;border-collapse:collapse;font-size:13px">'
 +'<tr style="border-bottom:2px solid var(--ink)"><th style="text-align:left;padding:6px">Rarity</th><th style="text-align:left;padding:6px">Fresh Pack</th><th style="text-align:left;padding:6px">The Crate</th><th style="text-align:left;padding:6px">Print run</th></tr>'
 +[['BASE','68%','42%','/999'],['FOIL','24%','30%','/250'],['HOLO','5.5%','13%','/100'],['PRISM','1.3%','6%','/150'],['GOLD','.6%','3.5%','/99'],['SKETCH','.3%','1.8%','/60'],['NEON','.2%','1.2%','/35'],['LIMITED','.1%','.5%','/50']].map((r,i)=>'<tr'+(i%2?' style="background:var(--paper2)"':'')+'><td style="padding:6px">'+r[0]+'</td><td style="padding:6px">'+r[1]+'</td><td style="padding:6px">'+r[2]+'</td><td style="padding:6px">'+r[3]+'</td></tr>').join('')
 +'</table>'
 +'<h3 style="margin-top:14px">Rarity odds</h3><table class="wajo-t" style="width:100%;border-collapse:collapse;font-size:13px">'
+'<tr style="border-bottom:2px solid var(--ink)"><th style="text-align:left;padding:6px">Rarity</th><th style="text-align:left;padding:6px">Fresh Pack</th><th style="text-align:left;padding:6px">The Crate</th><th style="text-align:left;padding:6px">In set</th></tr>'
+(function(){const RC={};SET.forEach(d=>RC[d.r||'C']=(RC[d.r||'C']||0)+1);return [['COMMON','55%','30%',RC.C+' cards'],['UNCOMMON','26%','32%',RC.U+' cards'],['RARE','13%','20%',RC.R+' cards'],['EPIC','4.5%','13%',RC.E+' cards'],['LEGENDARY','1.5%','5%',RC.L+' cards']]})().map((r,i)=>'<tr'+(i%2?' style="background:var(--paper2)"':'')+'><td style="padding:6px">'+r[0]+'</td><td style="padding:6px">'+r[1]+'</td><td style="padding:6px">'+r[2]+'</td><td style="padding:6px">'+r[3]+'</td></tr>').join('')
+'</table>'+'<p class="small" style="margin-top:10px">Guarantees: every Fresh Pack carries at least one FOIL or better. The Crate carries six cards, at least one FOIL-or-better, and never rolls all commons. Pack 11 after your last HOLO is a guaranteed HOLO. Pack 21 after your last LIMITED is a guaranteed LIMITED. Counters sit on the shop counter. Tier is the card itself: Common through Legendary. Finish is the copy: Base through Limited. A Holo Legendary is a Legendary card in Holo finish, and both multiply into the price.</p>'
 +'<p class="small dim">Every roll is made on the server. No real money exists in this game.</p>');
}
function modal(html){const m=$('#modal');m.querySelector('.box').innerHTML='<button class="x" aria-label="close">\u00D7</button>'+html;m.classList.add('on');m.querySelector('.x').onclick=()=>m.classList.remove('on');m.querySelector('.veil').onclick=()=>m.classList.remove('on')}
function settingsModal(){
 const snd=SFX.enabled();
 modal('<h3>Settings</h3>'
 +'<div class="trow"><span class="who">Sound</span><button class="btn small" id="sndtg">'+(snd?'ON':'OFF')+'</button></div>'
 +'<div class="trow"><span class="who">Account</span><code class="k">'+esc(S.auth.name)+'</code><button class="btn small" id="logout">Log out</button></div>'
 +'<div class="trow"><span class="who">Take it home</span><a class="btn small btnlink" href="'+API+'/download" download="hits.html" onclick="return dlGame(event)">Download HITS</a></div>'
 +'<p class="small dim">Your collection lives on the server. The downloaded copy signs in with the same name and secret.</p>');
 $('#sndtg').onclick=()=>{const v=SFX.toggle();$('#sndtg').textContent=v?'ON':'OFF';SFX.click()};
 $('#logout').onclick=()=>{$('#modal').classList.remove('on');logout()};
}
/* ============ binder ============ */
function renderBinder(){
 const el=$('#app .v-binder');
 const chipsF=['ALL','FM','BS','AC','DI','RS','DN'],chipsQ=['ALL','BASE','FOIL','HOLO','PRISM','GOLD','SKETCH','NEON','LIM'];
 let list=S.col.cards.slice();
 if(S.fa!=='ALL')list=list.filter(c=>S.byId[c.i]&&S.byId[c.i].fa===S.fa);
 if(S.fin!=='ALL')list=list.filter(c=>c.f===S.fin);
 if(S.rar&&S.rar!=='ALL')list=list.filter(c=>S.byId[c.i]&&(S.byId[c.i].r||'C')===S.rar);
 const order={LIM:0,NEON:1,GOLD:2,PRISM:3,HOLO:4,SKETCH:5,FOIL:6,BASE:7};
 const rr={L:0,E:1,R:2,U:3,C:4};
 if(S.sort==='value')list.sort((a,b)=>cardValue(S.byId[b.i],b)-cardValue(S.byId[a.i],a));
 else if(S.sort==='rarity')list.sort((a,b)=>(rr[(S.byId[a.i]||{}).r||'C']-rr[(S.byId[b.i]||{}).r||'C'])||order[a.f]-order[b.f]);
 else if(S.sort==='new')list.sort((a,b)=>b.uid-a.uid);
 else if(S.sort==='name')list.sort((a,b)=>(S.byId[a.i]||{n:''}).n.localeCompare((S.byId[b.i]||{n:''}).n));
 else list.sort((a,b)=>order[a.f]-order[b.f]||a.i.localeCompare(b.i)||a.n-b.n);
 const per=9,pages=Math.max(1,Math.ceil(list.length/per));
 if(S.page>=pages)S.page=pages-1;
 const slice=list.slice(S.page*per,S.page*per+per);
 el.innerHTML='<div class="h2row"><h2>The Binder</h2><span class="pen">'+list.length+' cards in these pages</span></div>'
 +'<div class="chips">'+chipsF.map(f=>'<button class="chip fac-'+f+(S.fa===f?' on':'')+'" data-f="'+f+'">'+(f==='ALL'?'ALL':FAC[f].n)+'</button>').join('')+'</div>'
 +'<div class="chips">'+chipsQ.map(f=>'<button class="chip'+(S.fin===f?' on':'')+'" data-q="'+f+'">'+(f==='ALL'?'ANY FINISH':FINLBL[f])+'</button>').join('')+'</div>'
+'<div class="chips">'+['ALL','C','U','R','E','L'].map(r=>'<button class="chip rar-'+r+(S.rar===r?' on':'')+'" data-r="'+r+'">'+(r==='ALL'?'ANY RARITY':RARN[r])+'</button>').join('')+'</div>'
+'<div class="chips" style="margin-top:4px"><select id="bsort" style="border:2px solid var(--ink);background:var(--paper);font:700 12px Space Mono,monospace;padding:6px 10px">'+[['fin','Sort: finish first'],['value','Sort: worth'],['rarity','Sort: rarity'],['new','Sort: newest'],['name','Sort: name A-Z']].map(o=>'<option value="'+o[0]+'"'+(S.sort===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>'
 +'<div class="binder"><div class="grid9">'
 +slice.map(c=>'<div class="pocket">'+(huntMark(c)?'<span class="hunt">\u2713</span>':'')+'</div>'.replace('</div><div class="pocket">','</div>XXX<div class="pocket">'))
 +'</div></div>'
 +'<div class="pgnav"><button class="btn small" id="pgB" '+(S.page===0?'disabled':'')+'>\u2190 Prev</button><span>page '+(S.page+1)+' of '+pages+'</span><button class="btn small" id="pgN" '+(S.page>=pages-1?'disabled':'')+'>Next \u2192</button></div>'
 +(list.length===0?'<p class="small dim" style="text-align:center">Nothing on this page of the filter. Rip a pack.</p>':'');
 const grid=el.querySelector('.grid9');
 grid.innerHTML='';
 slice.forEach(c=>{
  const pocket=document.createElement('div');pocket.className='pocket';pocket.dataset.uid=c.uid;
  if(huntMark(c)){const h=document.createElement('span');h.className='hunt';h.textContent='\u2713';pocket.appendChild(h)}
  pocket.appendChild(cardEl(c,S.byId[c.i],{tap:()=>detailModal(c)}));
  const pr=cardValue(S.byId[c.i],c);
  if(pr){const b=document.createElement('div');b.className='valbadge';const dv=S.econ&&S.econ.d[c.i];b.innerHTML=money(pr)+(dv?'<span class="'+(dv>0?'up':'dn')+'">'+(dv>0?'\u25B2':'\u25BC')+Math.abs(dv)+'</span>':'');pocket.appendChild(b)}
  grid.appendChild(pocket);
 });
 el.querySelectorAll('.chip[data-f]').forEach(b=>b.onclick=()=>{S.fa=b.dataset.f;S.page=0;SFX.click();renderBinder()});
 el.querySelectorAll('.chip[data-q]').forEach(b=>b.onclick=()=>{S.fin=b.dataset.q;S.page=0;SFX.click();renderBinder()});
el.querySelectorAll('.chip[data-r]').forEach(b=>b.onclick=()=>{S.rar=b.dataset.r;S.page=0;SFX.click();renderBinder()});
const bs=$('#bsort');if(bs)bs.onchange=()=>{S.sort=bs.value;S.page=0;SFX.click();renderBinder()};
  loadEcon().then(e=>{if(!e||S.view!=='binder')return;el.querySelectorAll('.pocket').forEach(pk=>{if(pk.querySelector('.valbadge'))return;const inst=S.col.cards.find(x=>x.uid===pk.dataset.uid);if(!inst)return;const pr=cardValue(S.byId[inst.i],inst);if(!pr)return;const b=document.createElement('div');b.className='valbadge';const dv=e.d[inst.i];b.innerHTML=money(pr)+(dv?'<span class="'+(dv>0?'up':'dn')+'">'+(dv>0?'\u25B2':'\u25BC')+Math.abs(dv)+'</span>':'');pk.appendChild(b)})});
 $('#pgB').onclick=()=>{S.page--;SFX.click();renderBinder()};
 $('#pgN').onclick=()=>{S.page++;SFX.click();renderBinder()};
}
function huntMark(inst){return (Store.get('hits_hunt')||[]).includes(inst.uid)}
function detailModal(inst){
 const def=S.byId[inst.i],count=ownedCount(inst.i);
 modal('<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center"><div id="bigcard"></div>'
 +'<div style="flex:1;min-width:200px"><h3>'+esc(def.n)+'</h3>'
 +'<p class="small"><b>'+FAC[def.fa].n+'</b> · '+FINLBL[inst.f]+' '+RARN[def.r||'C']+' · serial #'+String(inst.n).padStart(3,'0')+'/'+FINMAX[inst.f]+'</p>'
+'<p class="small">book value '+money(cardValue(def,inst))+'</p>'
 +(inst.g?'<p class="small" style="color:var(--red);font-weight:700">Graded PSA '+inst.g.toFixed(1)+(gbonus(inst.g)?' · +'+gbonus(inst.g)+'/+'+gbonus(inst.g)+' stats':'')+'</p>':'')
 +'<p class="pen" style="font-size:19px;margin:10px 0">\u201C'+esc(def.fl)+'\u201D</p>'
 +'<p class="small dim">'+esc(def.ab)+'</p>'
 +'<p class="small" style="margin-top:8px">You own '+count+' cop'+(count===1?'y':'ies')+'.</p>'
 +'<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">'
 +('<button class="btn red small" id="grd">'+(inst.g?'Re-grade (¢50)':'Send for grading (¢50)')+'</button>')
 +'<button class="btn small" id="indeck">'+(S.col.deck.includes(inst.uid)?'Remove from deck':'Add to deck')+'</button>'
 +'<button class="btn small" id="hunt">'+(huntMark(inst)?'Unmark hunt':'Mark for hunt')+'</button>'
 +'</div><p class="small dim" style="margin-top:8px">Grading costs 50 credits and takes 15 seconds on the slab press. Any card can be graded. The grader rolls a PSA grade from 1.0 to 10.0: most cards land between 8 and 9.5, and a 10 is a gem. The new grade replaces the old one, and the stat bonus follows it (+1/+1 at 9 or better, +2/+2 at a 10).</p></div></div>');
 $('#bigcard').appendChild(cardEl(inst,def,{big:true}));
 const g=$('#grd');if(g)g.onclick=async()=>{
  if((S.me.credit||0)<50){toast('Grading costs 50 credits. You have '+S.me.credit+'.');return}
  SFX.click();
  try{const j=await api('/api/grade','POST',{uid:inst.uid});S.col=j.me.col;S.me=j.me;renderTop()}catch(e){toast(e.message);return}
  const ni=j.me.col.cards.find(x=>x.uid===inst.uid);const gnew=(j.graded&&j.graded.g!=null)?j.graded.g:ni.g,gb=gbonus(gnew),grade='PSA '+gnew.toFixed(1);
  modal('<h3>The Slab Press</h3><p class="small dim">'+esc(def.n)+' goes in raw. It comes out sealed and stamped.</p>'
   +'<div style="border:2.5px solid var(--ink);background:var(--paper2);padding:18px;margin:12px 0;box-shadow:5px 5px 0 rgba(30,27,22,.2)">'
   +'<div id="slabstage" style="height:150px;display:flex;align-items:center;justify-content:center"></div>'
   +'<div style="height:14px;border:2px solid var(--ink);margin-top:10px;background:var(--paper)"><div id="pfill" style="height:100%;width:0%;background:var(--red);transition:width 5s linear"></div></div>'
   +'<p class="small" id="pstage" style="text-align:center;margin-top:8px;font-weight:700">Loading the press…</p></div>');
  const box=$('#slabstage'),fill=$('#pfill'),st=$('#pstage');
  const mini=cardEl(inst,def,{mini:true});mini.style.transform='rotate(-4deg)';box.appendChild(mini);
  const phase=(t,txt,w)=>setTimeout(()=>{st.textContent=txt;fill.style.width=w;SFX.click()},t);
  phase(500,'Centering the card…','18%');phase(5200,'Hydraulic press closing…','62%');phase(10200,'Sealing the slab…','100%');
  setTimeout(()=>{
   SFX.stamp();
   box.innerHTML='';
   const done=cardEl(ni,def,{mini:true});done.style.position='relative';
   const stamp=document.createElement('div');
   stamp.style.cssText='position:absolute;top:8px;right:10px;background:var(--red);color:#fff;font-family:Anton;font-size:15px;padding:4px 9px;border:2px solid var(--ink);box-shadow:2px 2px 0 rgba(30,27,22,.4);transform:rotate(8deg);animation:pop .4s both';
   stamp.textContent=grade;done.appendChild(stamp);
   box.appendChild(done);
   st.innerHTML='Sealed. This copy is now <b>'+grade+'</b>'+(gb?' — permanent +'+gb+'/+'+gb+'.':'.');
   renderBinder();
  },15000);
 };
 $('#indeck').onclick=async()=>{
  try{
   let deck=S.col.deck.slice();const i=deck.indexOf(inst.uid);
   if(i>=0)deck.splice(i,1);else{if(deck.length>=DECKSIZE){toast('Deck is full (12).');return}
    if(deck.filter(u=>{const c=S.col.cards.find(x=>x.uid===u);return c&&c.i===inst.i}).length>=2){toast('Max 2 copies of a card.');return}
    deck.push(inst.uid)}
   const j=await api('/api/deck','POST',{deck});S.col=j.me.col;SFX.click();$('#modal').classList.remove('on');toast('Deck saved ('+deck.length+'/'+DECKSIZE+').');
  }catch(e){toast(e.message)}
 };
 $('#hunt').onclick=()=>{let h=Store.get('hits_hunt')||[];const i=h.indexOf(inst.uid);if(i>=0)h.splice(i,1);else h.push(inst.uid);Store.set('hits_hunt',h);$('#modal').classList.remove('on');renderBinder()};
}
/* ============ deck builder ============ */
function renderDeck(){
 const el=$('#app .v-deck');
 const deck=(S.deckDraft||S.col.deck).slice();
 el.innerHTML='<div class="h2row"><h2>Deck Bench</h2><span class="pen">'+deck.length+'/'+DECKSIZE+' slots</span></div>'
 +'<div class="deckrow" id="slots"></div>'
 +'<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap"><button class="btn red" id="savedeck">Save deck</button><button class="btn small" id="cleardeck">Clear</button></div>'
 +'<p class="small dim" style="margin-top:10px">12 cards, max 2 copies of any card. This deck is what you bring to the Duel Table when it opens.</p>';
 const wrap=$('#slots');
 for(let i=0;i<DECKSIZE;i++){
  const s=document.createElement('div');s.className='slot';
  const uid=deck[i];
  if(uid){const inst=S.col.cards.find(c=>c.uid===uid);
   if(inst){s.classList.add('filled');s.appendChild(cardEl(inst,S.byId[inst.i],{}))}
   else{deck.splice(i,1);i--;continue}
  } else s.textContent='+';
  s.onclick=()=>{if(uid){deck.splice(deck.indexOf(uid),1);S.deckDraft=deck;renderDeck();SFX.click()}else openPicker(deck)};
  wrap.appendChild(s);
 }
 $('#savedeck').onclick=async()=>{try{const j=await api('/api/deck','POST',{deck});S.col=j.me.col;S.deckDraft=null;SFX.stamp();toast('Deck locked in ('+deck.length+'/12).')}catch(e){toast(e.message)}};
 $('#cleardeck').onclick=()=>{S.deckDraft=[];renderDeck();SFX.click()};
}
function openPicker(deck){
 const used={};deck.forEach(u=>{const c=S.col.cards.find(x=>x.uid===u);if(c)used[c.i]=(used[c.i]||0)+1});
 const groups={};S.col.cards.forEach(c=>{(groups[c.i]=groups[c.i]||[]).push(c)});
 let html='<h3>Pick a card</h3><p class="small dim">Max 2 copies per card. '+deck.length+'/'+DECKSIZE+' used.</p><div class="picker" style="margin-top:10px">';
 const ids=Object.keys(groups).sort((a,b)=>S.byId[a].si-S.byId[b].si);
 ids.forEach(id=>{
  const def=S.byId[id],arr=groups[id],u=used[id]||0;
  if(u>=2)return;
  const inst=arr[0];
  html+='<div class="pickc" data-id="'+id+'" style="cursor:pointer;text-align:center"><div class="pk'+id+'"></div><p class="small" style="font-weight:700">'+esc(def.n)+' <span class="dim">('+arr.length+' owned)</span></p></div>';
 });
 html+='</div>';
 modal(html);
 ids.forEach(id=>{if((used[id]||0)>=2)return;const inst=groups[id][0];const t=$('.pk'+id);if(t){t.appendChild(cardEl(inst,S.byId[id],{mini:true}));t.parentElement.onclick=()=>{if(deck.length>=DECKSIZE){toast('Deck is full.');return}deck.push(inst.uid);S.deckDraft=deck;SFX.flip();$('#modal').classList.remove('on');renderDeck()}}});
}
/* ============ trading ============ */
function miniCards(cards){
 return cards.map(c=>'<span style="display:inline-block;margin:2px">'+FINLBL[c.f]+' '+esc(S.byId[c.i]?S.byId[c.i].n:c.i)+' #'+String(c.n).padStart(3,'0')+'</span>').join(' · ');
}
async function renderTrades(){
 const el=$('#app .v-trades');el.innerHTML='<div class="h2row"><h2>The Trade Window</h2></div><p class="small">Loading offers...</p>';
 let t;try{t=await api('/api/trades')}catch(e){el.innerHTML='<p class="small dim">'+esc(e.message)+'</p>';return}
 let html='<div class="h2row"><h2>The Trade Window</h2><span class="pen">nothing here is ever trash</span></div><button class="btn red" id="newtrade" style="margin-bottom:14px">Open a trade</button>';
 html+='<h3 style="font-size:18px">Incoming ('+t.in.length+')</h3>';
 t.in.forEach(o=>{
  html+='<div class="trow"><span class="who">'+esc(o.from)+'</span><span class="small">offers:</span><span class="small">'+miniCards(o.give)+'</span>'+(o.credit?'<span class="small">+ '+money(o.credit)+'</span>':'')
  +'<button class="btn teal small" data-acc="'+o.id+'">Accept</button><button class="btn small" data-dec="'+o.id+'">Decline</button></div>';
 });
 if(!t.in.length)html+='<p class="small dim">No incoming offers. Give your friends your collector name: <code class="k">'+esc(S.auth.name)+'</code></p>';
 html+='<h3 style="font-size:18px;margin-top:12px">Outgoing ('+t.out.length+')</h3>';
 t.out.forEach(o=>{
  html+='<div class="trow"><span class="who">\u2192 '+esc(o.to)+'</span><span class="small">'+miniCards(o.give)+'</span>'+(o.credit?'<span class="small">+ '+money(o.credit)+'</span>':'')+'<span class="small dim">'+o.status.toUpperCase()+'</span></div>';
 });
 if(!t.out.length)html+='<p class="small dim">Nothing offered yet.</p>';
 el.innerHTML=html;
 $('#newtrade').onclick=newTradeModal;
 el.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>acceptModal(b.dataset.acc));
 el.querySelectorAll('[data-dec]').forEach(b=>b.onclick=async()=>{try{await api('/api/trade/respond','POST',{id:b.dataset.dec,action:'decline'});SFX.click();toast('Trade declined.');renderTrades()}catch(e){toast(e.message)}});
}
function newTradeModal(){
 const mine=S.col.cards.slice().sort((a,b)=>a.i.localeCompare(b.i));
 let html='<h3>Open a trade</h3>'
 +'<div class="field"><label>to (collector name)</label><input class="inp" id="tto" maxlength="16" autocapitalize="none"></div>'
 +'<div class="field"><label>you give (tap cards)</label><div class="picker" id="gives" style="max-height:220px;overflow:auto"></div></div>'
 +'<div class="field"><label>plus credit (optional)</label><input class="inp" id="tcred" type="number" min="0" max="'+S.me.credit+'" value="0"></div>'
 +'<div class="field"><label>you want in return (credit)</label><input class="inp" id="twant" type="number" min="0" value="0"></div>'
 +'<button class="btn red" id="sendt">Send offer</button><p class="small dim" style="margin-top:8px">They see your offer next time they open the shop and can send cards + credit back.</p>';
 modal(html);
 const sel=[];
 const box=$('#gives');
 const groups={};mine.forEach(c=>{(groups[c.i]=groups[c.i]||[]).push(c)});
 Object.keys(groups).forEach(id=>{
  const inst=groups[id][0];const d=document.createElement('div');d.style.cursor='pointer';d.style.textAlign='center';
  d.appendChild(cardEl(inst,S.byId[id],{mini:true}));
  const lab=document.createElement('p');lab.className='small';lab.textContent='x'+groups[id].length;d.appendChild(lab);
  d.onclick=()=>{if(sel.includes(inst.uid)){sel.splice(sel.indexOf(inst.uid),1);d.style.outline=''}else{sel.push(inst.uid);d.style.outline='3px solid var(--red)'}SFX.click()};
  box.appendChild(d);
 });
 $('#sendt').onclick=async()=>{
  const to=$('#tto').value.trim().toLowerCase(),credit=Math.max(0,+$('#tcred').value||0),want=Math.max(0,+$('#twant').value||0);
  if(!to){toast('Who is this going to?');return}
  if(to===S.auth.name){toast('Trading with yourself is just reorganizing.');return}
  if(!sel.length&&!credit){toast('Offer something.');return}
  if(credit>S.me.credit){toast('Not enough credit.');return}
  try{
   await api('/api/trade','POST',{to,give:S.col.cards.filter(c=>sel.includes(c.uid)).map(c=>({i:c.i,f:c.f,n:c.n,uid:c.uid})),credit,want});
   SFX.coin();$('#modal').classList.remove('on');toast('Offer sent to '+to+'.');renderTrades();
  }catch(e){toast(e.message)}
 };
}
function acceptModal(id){
 const givePicks=[];
 let html='<h3>Complete the trade</h3><p class="small">Pick what you send back, then confirm. Both sides move at once.</p>'
 +'<div class="field"><label>you give back (tap cards)</label><div class="picker" id="backs" style="max-height:220px;overflow:auto"></div></div>'
 +'<div class="field"><label>plus credit (optional)</label><input class="inp" id="bcred" type="number" min="0" max="'+S.me.credit+'" value="0"></div>'
 +'<button class="btn teal" id="conf">Confirm trade</button>';
 modal(html);
 const box=$('#backs');const groups={};S.col.cards.forEach(c=>{(groups[c.i]=groups[c.i]||[]).push(c)});
 Object.keys(groups).forEach(k=>{const inst=groups[k][0];const d=document.createElement('div');d.style.cursor='pointer';d.style.textAlign='center';d.appendChild(cardEl(inst,S.byId[k],{mini:true}));const lab=document.createElement('p');lab.className='small';lab.textContent='x'+groups[k].length;d.appendChild(lab);d.onclick=()=>{if(givePicks.includes(inst.uid)){givePicks.splice(givePicks.indexOf(inst.uid),1);d.style.outline=''}else{givePicks.push(inst.uid);d.style.outline='3px solid var(--teal)'}SFX.click()};box.appendChild(d)});
 $('#conf').onclick=async()=>{
  const credit=Math.max(0,+$('#bcred').value||0);
  if(!givePicks.length&&!credit){toast('They offered you cards. Offer something back or decline.');return}
  if(credit>S.me.credit){toast('Not enough credit.');return}
  try{
   const j=await api('/api/trade/respond','POST',{id:id,action:'accept',give:S.col.cards.filter(c=>givePicks.includes(c.uid)).map(c=>({i:c.i,f:c.f,n:c.n,uid:c.uid})),credit});
   if(j.me){S.me=j.me;S.col=j.me.col;renderTop()}
   SFX.coin();$('#modal').classList.remove('on');toast('Trade done. Cards swapped.');renderTrades();
  }catch(e){toast(e.message)}
 };
}
/* ============ duel teaser ============ */
function renderDuel(){
 const el=$('#app .v-duel');
 el.innerHTML='<div class="h2row"><h2>The Duel Table</h2><span class="pen">arriving in the next drop</span></div>'
 +'<div class="mat"><div style="position:relative;z-index:2;text-align:center;color:var(--paper)"><div class="disp" style="font-size:26px;text-shadow:2px 2px 0 rgba(0,0,0,.4)">THE DEALER IS SHUFFLING</div><p style="font-size:12px;margin-top:6px;opacity:.85">Live 1v1 duels with your friends. 12-card decks, 25 life, counters and Vend finishes.</p></div></div>'
 +'<div class="notice" style="margin-top:14px"><b>What is coming:</b> friend codes, shareable challenge links, a practice dealer bot, and ranked streaks. Build your deck now so you are ready when the table opens.</div>';
}
/* ============ work board ============ */
async function renderJobs(){
 const el=$('#app .v-work');
 el.innerHTML='<div class="h2row"><h2>The Work Board</h2><span class="pen">honest pay for honest shifts</span></div><p class="small">Loading the board...</p>';
 let jw;try{jw=await api('/api/jobs')}catch(e){el.innerHTML='<div class="h2row"><h2>The Work Board</h2></div><p class="small dim">'+esc(e.message)+'</p>';return}
 const jobcard=x=>'<div class="jobcard"><div class="jobtop"><b>'+x.n+'</b><span class="pay">'+money(x.pay)+'</span></div><p class="small">'+esc(x.d)+'</p><button class="btn teal small" data-job="'+x.id+'">Clock in</button></div>';
 let inner='';
 if(jw.active){const a=jw.active;
  inner='<div class="jobcard onshift"><div class="jobtop"><b>'+a.n+'</b><span class="pay">'+money(a.pay)+'</span></div><p class="small">'+esc(a.d)+'</p><div class="shiftbar"><div id="shiftfill"></div></div><p class="small" id="shiftclock"></p><button class="btn red" id="collect" disabled>On shift...</button></div>';
 }
 el.innerHTML='<div class="h2row"><h2>The Work Board</h2><span class="pen">honest pay for honest shifts</span></div>'+inner+'<div id="joblist">'+(jw.active?jw.jobs.filter(x=>x.id!==jw.active.id):jw.jobs).map(jobcard).join('')+'</div>';
 el.querySelectorAll('[data-job]').forEach(b=>b.onclick=async()=>{try{await api('/api/job/start','POST',{id:b.dataset.job});SFX.clock();toast('Clocked in. The shift runs on real time.');renderJobs()}catch(e){toast(e.message)}});
 if(jw.active){const a=jw.active;const span=a.ready-a.started;
  const tick=()=>{const left=Math.max(0,a.ready-Date.now());const fill=$('#shiftfill');if(fill)fill.style.width=(100-100*left/span)+'%';
   const clock=$('#shiftclock');
   if(left<=0){if(clock)clock.textContent='Shift over. The drawer is counted.';const btn=$('#collect');if(btn){btn.disabled=false;btn.textContent='Collect '+money(a.pay)}clearInterval(iv);return}
   const m=Math.floor(left/60000),s=Math.floor(left%60000/1000);
   if(clock)clock.textContent='Shift ends in '+m+':'+String(s).padStart(2,'0');};
  const iv=setInterval(tick,1000);tick();
  $('#collect').onclick=async()=>{try{const r=await api('/api/job/claim','POST',{});S.me=r.me;S.col=r.me.col;renderTop();SFX.drawer();
    const card=document.querySelector('.jobcard.onshift');if(card){const st=document.createElement('div');st.className='stamp paid';st.textContent='PAID';card.appendChild(st);setTimeout(()=>st.remove(),1100)}
    if(r.found){confetti();SFX.flip();setTimeout(()=>{modal('<h3>You found something</h3><p class="small">'+money(r.pay)+' in the drawer, and this was stuck behind the counter:</p><div style="display:flex;justify-content:center;padding:10px" id="foundcard"></div>');$('#foundcard').appendChild(cardEl(r.found,S.byId[r.found.i],{big:true}))},900)}
    else toast(money(r.pay)+' earned.');
    setTimeout(renderJobs,r.found?1600:1200);
   }catch(e){toast(e.message)}};
 }
}
/* ============ open market ============ */
async function renderMarket(){
 const el=$('#app .v-market');
 el.innerHTML='<div class="h2row"><h2>The Open Market</h2><span class="pen">prices move with the room</span></div><p class="small">Reading the tape...</p>';
 let m;try{m=await api('/api/market')}catch(e){el.innerHTML='<div class="h2row"><h2>The Open Market</h2></div><p class="small dim">'+esc(e.message)+'</p>';return}
 S.econ=Object.assign({},m.econ,{at:Date.now()});
 const dname=id=>S.byId[id]?S.byId[id].n:id;
 const movers=m.econ.m.up.concat(m.econ.m.dn).map((id,k)=>moverLabel(id,k<m.econ.m.up.length?1:-1)).join(' \u00B7 ');
 let html='<div class="h2row"><h2>The Open Market</h2><span class="pen">prices move with the room</span></div>'
 +'<div class="tape"><div class="tapemove">'+(movers||'the tape is quiet')+' \u00B7 </div></div>'
 +'<div class="mktrow"><button class="btn red" id="sellcard">Sell a card</button><span class="small dim">The counter takes 5% of every sale.</span></div>'
 +'<h3 style="font-size:18px">For sale ('+m.listings.length+')</h3>';
 if(!m.listings.length)html+='<p class="small dim">Nothing posted yet. Be the first shop on the strip.</p>';
 m.listings.forEach(l=>{
  const pr=priceOf(l.card),mineRow=(l.seller===(S.me&&S.me.name));
  html+='<div class="trow"><span class="who">'+esc(mineRow?'you':l.seller)+'</span><span class="small">'+FINLBL[l.card.f]+' '+esc(dname(l.card.i))+' #'+String(l.card.n).padStart(3,'0')+'</span>'
   +(pr!=null?'<span class="small dim">shop value '+money(pr)+'</span>':'')
   +'<span class="ask">'+money(l.ask)+'</span>'
   +(mineRow?'<button class="btn red small" data-unlist="'+l.id+'">Take off sale</button>':'<button class="btn teal small" data-buy="'+l.id+'">Buy</button>')
   +'</div>';
 });
 if(m.econ.feed.length){
  html+='<h3 style="font-size:18px;margin-top:14px">Recent sales</h3>';
  m.econ.feed.slice(0,8).forEach(f=>{
   html+='<p class="small dim">'+new Date(f.t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+' \u2014 '+esc(f.who)+' bought '+FINLBL[f.f]+' '+esc(dname(f.i))+' for '+money(f.ask)+'</p>';
  });
 }
 el.innerHTML=html;
 $('#sellcard').onclick=sellModal;
 el.querySelectorAll('[data-unlist]').forEach(b=>b.onclick=async()=>{b.disabled=true;
  try{const r=await api('/api/market/unlist','POST',{id:b.dataset.unlist});S.me=r.me;S.col=r.me.col;renderTop();SFX.click();toast('Took your card off sale.');renderMarket()}
  catch(e){toast(e.message);renderMarket()}});
 el.querySelectorAll('[data-buy]').forEach(b=>b.onclick=async()=>{b.disabled=true;
  try{const r=await api('/api/market/buy','POST',{id:b.dataset.buy});S.me=r.me;S.col=r.me.col;renderTop();SFX.drawer();toast('Bought '+dname(r.bought.card.i)+' for '+money(r.bought.ask)+'.');renderMarket()}
  catch(e){toast(e.message);renderMarket()}});
}
function sellModal(){
 const mine=S.col.cards.slice().sort((a,b)=>a.i.localeCompare(b.i)||a.n-b.n);
 if(!mine.length){toast('Nothing to sell yet. Rip a pack.');return}
 modal('<h3>Sell a card</h3><p class="small dim">Pick a card, set your price. The counter takes 5%.</p><div class="picker" id="sel" style="max-height:280px;overflow:auto"></div>');
 const box=$('#sel');
 mine.forEach(inst=>{
  const d=document.createElement('div');d.style.cssText='cursor:pointer;text-align:center;display:inline-block;margin:4px';
  d.appendChild(cardEl(inst,S.byId[inst.i],{mini:true}));
  d.onclick=()=>{SFX.click();askPrice(inst)};box.appendChild(d);
 });
}
function askPrice(inst){
 const pr=priceOf(inst);
 const s1=pr?Math.max(5,Math.round(pr*.9/5)*5):25,s2=pr||50,s3=pr?Math.round(pr*1.25/5)*5:80;
 modal('<h3>Price it: '+esc(S.byId[inst.i].n)+'</h3><p class="small">'+FINLBL[inst.f]+' #'+String(inst.n).padStart(3,'0')+'/'+FINMAX[inst.f]+'</p>'
 +'<p class="small dim">Book value '+money(cardValue(S.byId[inst.i],inst))+' &middot; live market '+(pr!=null?money(pr):'still being priced')+'</p>'
 +'<div class="field"><label>your price (credit)</label><input class="inp" id="ask" type="number" min="5" value="'+s2+'"></div>'
 +'<p class="small">'+[s1,s2,s3].map(v=>'<button class="btn small" data-ask="'+v+'">'+money(v)+'</button>').join(' ')+'</p>'
 +'<button class="btn red" id="postl">Post it on the market</button>');
 document.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{$('#ask').value=b.dataset.ask;SFX.click()});
 $('#postl').onclick=async()=>{
  const ask=Math.floor(+$('#ask').value||0);
  try{await api('/api/market/list','POST',{uid:inst.uid,ask:ask});SFX.coin();$('#modal').classList.remove('on');toast('Posted. Watch the tape.');renderMarket()}catch(e){toast(e.message)}
 };
}
/* ============ house rules ============ */
function rulesModal(){
 modal('<h3>House Rules</h3>'
 +'<p class="small"><b>The pulls.</b> Every card has its own art, a keyword ability and a serial number. Packs are 5 cards for '+money(PACKCOST)+', every pack holds at least one Foil-or-better, and pity guarantees a Holo within 10 packs and a Limited within 21. The rolls happen on the server and get logged.</p>'
 +'<p class="small"><b>Grading.</b> Feed a duplicate to the grading counter and your remaining copy moves up a grade. Each grade adds +1/+1 to the card.</p>'
 +'<p class="small"><b>The work board.</b> Real shifts on a real clock. Clock in, live your life, come back when the timer ends and collect. Longer shifts pay more, and some shifts end with a card stuck to your sleeve. One shift at a time, and the shop keeps running while you are gone.</p>'
 +'<p class="small"><b>The market.</b> Post any card at any price, or buy from other collectors. The counter takes 5% of every sale.</p>'
 +'<p class="small"><b>The tape.</b> Every card carries a live shop value. Rip packs and supply climbs, so values sag. Grade copies away or start trading a card around and the value climbs back. Prices move on their own, day and night, whether anyone is looking or not.</p>'
 +'<p class="small"><b>Trades.</b> Send a direct offer to any collector by name. Nothing leaves your binder until they accept, and the shop re-checks both sides at the moment of the swap.</p>'
 +'<p class="small"><b>Mail day.</b> One package a day with credit inside. Come back tomorrow too: streaks pay extra, up to day ten.</p>'
 +'<p class="small"><b>Decks.</b> 12 cards, max 2 copies each. The Duel Table opens soon. Build now.</p>');
}
/* ============ pack rip flow ============ */
function confetti(n){
 const cols=['#C94F38','#3E8E8B','#D9A441','#1E1B16','#F3EEE3'];
 for(let i=0;i<(n||26);i++){const c=document.createElement('div');c.className='confetti';c.style.left=(45+Math.random()*10)+'%';c.style.top='42%';c.style.background=cols[i%cols.length];c.style.transform='rotate('+Math.random()*360+'deg)';document.body.appendChild(c);
  const dx=(Math.random()*2-1)*260,dy=200+Math.random()*300,rot=Math.random()*720;
  requestAnimationFrame(()=>{c.style.transition='transform 1.5s cubic-bezier(.2,.6,.4,1),opacity 1.5s';c.style.transform='translate('+dx+'px,'+dy+'px) rotate('+rot+'deg)';c.style.opacity='0'});
  setTimeout(()=>c.remove(),1700)}
}
let RIP={timers:[],skip:false,n:0,flipped:0,pull:[]};
function rT(fn,ms){if(RIP.skip){fn();return}RIP.timers.push(setTimeout(fn,ms))}
function ripFlow(pulled,kind){
 S.ripping=true;S.lastPull=pulled;RIP={timers:[],skip:false,n:pulled.length,flipped:0,pull:pulled};
 const crate=kind==='crate';
 const rip=$('#rip');rip.innerHTML='<div class="ripstage" id="stg"></div><div class="riphint" id="rhint">TAP THE PACK TO RIP IT</div><button class="ripskip" id="ripskip">skip &raquo;</button>';rip.classList.add('on');
 const stg=$('#stg');
 const bg=crate?'linear-gradient(160deg,#4A3A2A,#2E211A 60%,#4A3A2A)':'linear-gradient(160deg,#B9482F,#8E3320 60%,#B9482F)';
 const topbg=crate?'repeating-linear-gradient(90deg,#3A2E22 0 8px,#5A4632 8px 16px)':'repeating-linear-gradient(90deg,#8E3320 0 8px,#B9482F 8px 16px)';
 stg.innerHTML='<div class="packwrap" id="pk">'
  +'<div class="half top" style="position:absolute;left:-2px;right:-2px;top:-10px;height:48px;border:2px solid var(--ink);background:'+topbg+';z-index:2"></div>'
  +'<div class="half bot" style="position:absolute;inset:0;border:2px solid var(--ink);background:'+bg+';box-shadow:6px 6px 0 rgba(0,0,0,.4)">'
  +'<div style="position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.14) 0 3px,transparent 3px 9px);mix-blend-mode:overlay"></div>'
  +'<div style="position:absolute;top:56px;left:0;right:0;text-align:center;color:var(--mustard);font-weight:700;font-size:10px;letter-spacing:.3em">'+(crate?'THE CRATE &middot; SET 01':'FRESH PRINT &middot; SET 01')+'</div>'
  +'<div style="position:absolute;top:86px;left:0;right:0;text-align:center;color:var(--paper);font-family:Anton;font-size:52px;letter-spacing:.08em;text-shadow:3px 3px 0 rgba(0,0,0,.35)">'+(crate?'CRATE':'HITS')+'</div>'
  +'<div style="position:absolute;bottom:30px;left:50%;transform:translateX(-50%) rotate(-4deg);background:var(--mustard);border:2px solid var(--ink);padding:3px 10px;font-weight:700;font-size:11px">'+(pulled.length+' CARDS INSIDE')+'</div>'
  +'<div class="tearline" style="top:44px"></div>'
  +'<div class="pkrays" id="pkrays"></div>'
  +'</div></div>';
 $('#ripskip').onclick=skipRip;
 let gone=false;const go=()=>{if(gone)return;gone=true;doRip()};
 const tapgo=(el)=>{if(el){el.addEventListener('pointerdown',go,{once:true});el.addEventListener('click',go,{once:true})}};
 tapgo($('#pk'));tapgo($('#stg'));tapgo($('#rhint'));
 rT(()=>{const p=$('#pk');if(p){p.addEventListener('pointerdown',go,{once:true});p.addEventListener('click',go,{once:true})}},150);
}
function doRip(){
 const pk=$('#pk');const sk=$('#ripskip');if(sk)sk.style.display='none';
 if(!pk){fanOut(S.lastPull);return}
 SFX.tear();pk.classList.add('shake');
 $('#rhint').textContent='';
 rT(()=>{pk.classList.add('ripped');const r=$('#pkrays');if(r)r.classList.add('on');SFX.foil();confetti(RIP.n>5?18:10);flash('rgba(255,244,214,.25)')},430);
 rT(()=>fanOut(S.lastPull),1120);
}
function skipRip(){
 RIP.skip=true;RIP.timers.forEach(clearTimeout);RIP.timers=[];
 const sk=$('#ripskip');if(sk)sk.style.display='none';
 const pk=$('#pk');if(pk){pk.classList.add('ripped');const r=$('#pkrays');if(r)r.classList.add('on')}
 fanOut(S.lastPull);
}
function flash(col){const f=document.createElement('div');f.style.cssText='position:fixed;inset:0;background:'+col+';z-index:999;pointer-events:none;opacity:1;transition:opacity .55s';document.body.appendChild(f);requestAnimationFrame(()=>f.style.opacity='0');setTimeout(()=>f.remove(),650)}
const RORD={C:0,U:1,R:2,E:3,L:4},FORD={BASE:0,FOIL:1,SKETCH:2,HOLO:3,PRISM:4,GOLD:5,NEON:6,LIM:7};
function rank(inst){const d=S.byId[inst.i]||{};return (RORD[d.r||'C']||0)*10+(FORD[inst.f]||0)}
function dwellOf(inst){const r=rank(inst);return r<=1?700:r<=12?850:r<=24?1150:r<=34?1500:1900}
function fanOut(pulled){
 const stg=$('#stg');const old=$('#pkrays');if(old)old.remove();
 stg.innerHTML='<div class="fan" id="fan"></div>';
 $('#rhint').textContent='THE REVEAL';
 const fan=$('#fan');const n=pulled.length;
 const seq=pulled.slice().sort((a,b)=>rank(a)-rank(b));
 RIP.seq=seq;RIP.ri=0;RIP.ws=[];RIP.flipped=0;
 seq.forEach((inst,i)=>{
  const w=document.createElement('div');w.className='fc';
  w.style.transform='translate(-50%,-50%) translate('+(i*2)+'px,'+(i*3)+'px) rotate('+((i%2?1:-1)*3)+'deg) scale(.9)';
  w.style.zIndex=String(10-i);
  const back=document.createElement('div');back.className='cardback';w.appendChild(back);
  fan.appendChild(w);RIP.ws.push(w);
 });
 if(RIP.skip){skipRevealAll();return}
 rT(stepReveal,650);
}
function stepReveal(){
 const seq=RIP.seq;if(!seq)return;
 if(RIP.ri>=seq.length){rT(endRip,800);return}
 const inst=seq[RIP.ri],w=RIP.ws[RIP.ri],n=seq.length;
 RIP.ws.slice(0,RIP.ri).forEach((el,k)=>{
  el.style.transition='transform .5s cubic-bezier(.2,.9,.3,1.2)';
  el.style.transform='translate(-50%,-50%) translateY(150px) translateX('+(-130+k*64)+'px) scale(.4) rotate('+((k-2)*3)+'deg)';
  el.style.zIndex=String(2+k);
 });
 w.style.zIndex='30';
 w.style.transition='transform .45s cubic-bezier(.2,.9,.3,1.25)';
 w.style.transform='translate(-50%,-50%) translateY(-10px) scale(1.22) rotate(-2deg)';
 rT(()=>{
  w.classList.add('flipped');w.innerHTML='';
  const def=S.byId[inst.i];
  w.appendChild(cardEl(inst,def,{big:true}));
  revealFx(inst,w);
  RIP.flipped++;RIP.ri++;
  rT(stepReveal,dwellOf(inst));
 },RIP.skip?0:260);
}
function skipRevealAll(){
 const seq=RIP.seq,fan=$('#fan'),n=seq.length,mid=(n-1)/2;
 seq.forEach((inst,i)=>{
  const w=RIP.ws[i];
  w.style.transition='transform .4s ease';
  w.style.transform='translate(-50%,-50%) rotate('+((i-mid)*9)+'deg) translateX('+((i-mid)*60)+'px) translateY('+(Math.abs(i-mid)*10)+'px)';
  w.classList.add('flipped');w.innerHTML='';
  w.appendChild(cardEl(inst,S.byId[inst.i],{big:true}));
  const r=rank(inst);
  if(r>=25){const st=document.createElement('div');st.className='stamp';st.textContent=FINLBL[inst.f].toUpperCase();w.appendChild(st)}
 });
 RIP.ri=seq.length;RIP.flipped=n;
 rT(endRip,700);
}
function stampTag(t){const el=document.createElement('div');el.className='stamp';el.textContent=t;return el}
function shake(){document.body.classList.add('shk');setTimeout(()=>document.body.classList.remove('shk'),460)}
function revealFx(inst,w){
 const d=S.byId[inst.i],rar=d.r||'C';
 const fl={C:null,U:'rgba(62,142,139,.3)',R:'rgba(62,94,138,.35)',E:'rgba(122,62,138,.45)',L:'rgba(232,184,75,.5)'}[rar];
 if(rar==='L'){SFX.fanfare();confetti(90);flash(fl);shake();w.appendChild(stampTag(FINLBL[inst.f].toUpperCase()))}
 else if(rar==='E'){SFX.glow();confetti(55);flash(fl)}
 else if(rar==='R'){SFX.glow();confetti(30);flash(fl)}
 else if(rar==='U'){SFX.foil();confetti(14)}
 else SFX.flip();
 if(rar!=='L'&&(inst.f==='LIM'||inst.f==='GOLD')){SFX.fanfare();confetti(50);flash('rgba(255,214,120,.35)');w.appendChild(stampTag(FINLBL[inst.f].toUpperCase()))}
 else if(inst.f==='NEON')flash('rgba(35,240,200,.3)');
}
function endRip(){
 const rip=$('#rip');
 const best=pulled_best();
 const bar=document.createElement('div');bar.style.cssText='position:relative;z-index:5;background:var(--paper);border:2px solid var(--ink);padding:10px 18px;box-shadow:4px 4px 0 rgba(0,0,0,.4);text-align:center;max-width:88vw';
 bar.innerHTML='<b>'+best.msg+'</b><div style="margin-top:8px"><button class="btn red" id="donerip">To the binder</button></div>';
 rip.appendChild(bar);
 $('#donerip').onclick=()=>{rip.classList.remove('on');rip.innerHTML='';S.ripping=false;renderViews();show('binder');SFX.click()};
}
function pulled_best(){
 let best=null;S.lastPull.forEach(c=>{if(!best||rank(c)>rank(best))best=c});
 if(!best)return{msg:'Cards are in the binder.'};
 const d=S.byId[best.i];
 return{msg:FINLBL[best.f]+' '+RARN[d.r||'C']+': '+d.n+' #'+String(best.n).padStart(3,'0')+'/'+FINMAX[best.f]}}
/* ---- admin desk ---- */
async function renderAdmin(){
 const el=$('#app .v-admin');
 if(!S.me||!S.me.admin){el.innerHTML='<div class="h2row"><h2>Admin Desk</h2></div><p class="small">Not authorized.</p>';return}
 el.innerHTML='<div class="h2row"><h2>Admin Desk</h2></div><p class="small">Opening the ledger...</p>';
 try{
  const j=await api('/api/admin/panel');S.adUsers=j.users;
  el.innerHTML='<div class="h2row"><h2>Admin Desk</h2></div><p class="small">'+j.users.length+' collectors on the books. Tap a row to edit.</p><div id="adlist">'+j.users.map(u=>'<button class="adrow" data-n="'+esc(u.name)+'">'+esc(u.name)+' &mdash; &cent;'+u.credit+' &middot; '+u.cards+' cards &middot; luck '+u.luck+'</button>').join('')+'</div><div id="aded"></div>';
  $('#adlist').querySelectorAll('.adrow').forEach(b=>b.onclick=()=>adminEdit(b.dataset.n));
 }catch(e){el.innerHTML+='<p class="small">'+esc(e.message)+'</p>'}
}
async function adminEdit(name){
 const u=(S.adUsers||[]).find(x=>x.name===name);if(!u)return;
 const ed=$('#aded');if(!ed)return;
 ed.innerHTML='<div class="adedit"><h4 style="font-family:Anton">'+esc(name)+'</h4>'
  +'<div class="row"><label class="small">Credit</label><input id="adc" type="number" value="'+u.credit+'" style="width:110px"><button class="btn small teal" id="adcs">Set credit</button></div>'
  +'<div class="row"><label class="small">Luck</label><input id="adl" type="number" step="0.1" value="'+u.luck+'" style="width:110px"><button class="btn small teal" id="adls">Set luck</button></div>'
  +'<div class="row"><label class="small">Grant card</label><select id="adcard">'+S.cards.slice().sort((a,b)=>a.n.localeCompare(b.n)).map(c=>'<option value="'+c.id+'">'+esc(c.n)+'</option>').join('')+'</select><select id="adfin">'+FINS.map(f=>'<option>'+f+'</option>').join('')+'</select><button class="btn small red" id="adgr">Grant</button></div>'
  +'<div class="row" id="adcards"><span class="small">Loading cards...</span></div></div>';
 const cards=await api('/api/admin/user?name='+encodeURIComponent(name));
 const cl=$('#adcards');
 cl.innerHTML='<span class="small">'+(cards.col.cards.length)+' cards: </span>'+cards.col.cards.slice(0,80).map(c=>'<button class="btn small" data-uid="'+c.uid+'" style="margin:2px">'+esc(S.byId[c.i]?S.byId[c.i].n:c.i)+' &middot; '+FINLBL[c.f]+' #'+String(c.n).padStart(3,'0')+' &times;</button>').join('');
 cl.querySelectorAll('button[data-uid]').forEach(b=>b.onclick=async()=>{
  try{await api('/api/admin/edit','POST',{name:name,remove:b.dataset.uid});toast('Removed.');adminEdit(name)}catch(e){toast(e.message)}});
 $('#adcs').onclick=async()=>{try{await api('/api/admin/edit','POST',{name:name,credit:+$('#adc').value});toast('Credit set.');renderAdmin()}catch(e){toast(e.message)}};
 $('#adls').onclick=async()=>{try{await api('/api/admin/edit','POST',{name:name,luck:+$('#adl').value});toast('Luck set.');renderAdmin()}catch(e){toast(e.message)}};
 $('#adgr').onclick=async()=>{try{const j=await api('/api/admin/edit','POST',{name:name,add:{i:$('#adcard').value,f:$('#adfin').value}});toast('Granted.');adminEdit(name)}catch(e){toast(e.message)}};
}
/* ---- download the game as one file (blob first, plain link as fallback) ---- */
function dlGame(ev){
 const url=(API?API:'')+'/download';
 fetch(url).then(r=>{if(!r.ok)throw new Error('http '+r.status);return r.blob()}).then(b=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='hits.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  toast('Saved hits.html to your downloads');
 }).catch(()=>{location.href=url});
 if(ev)ev.preventDefault();
 return false;
}
/* ============ go ============ */
boot();
