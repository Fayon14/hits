src=open('game.html').read()
anchor="/* ============ pack rip flow ============ */"
assert src.count(anchor)==1
views=r'''/* ============ work board ============ */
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
  const pr=priceOf(l.card);
  html+='<div class="trow"><span class="who">'+esc(l.seller)+'</span><span class="small">'+FINLBL[l.card.f]+' '+esc(dname(l.card.i))+' #'+String(l.card.n).padStart(3,'0')+'</span>'
   +(pr!=null?'<span class="small dim">shop value '+money(pr)+'</span>':'')
   +'<span class="ask">'+money(l.ask)+'</span><button class="btn teal small" data-buy="'+l.id+'">Buy</button></div>';
 });
 if(m.econ.feed.length){
  html+='<h3 style="font-size:18px;margin-top:14px">Recent sales</h3>';
  m.econ.feed.slice(0,8).forEach(f=>{
   html+='<p class="small dim">'+new Date(f.t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+' \u2014 '+esc(f.who)+' bought '+FINLBL[f.f]+' '+esc(dname(f.i))+' for '+money(f.ask)+'</p>';
  });
 }
 el.innerHTML=html;
 $('#sellcard').onclick=sellModal;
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
 +'<p class="small dim">Shop value right now: '+(pr!=null?money(pr):'still being priced')+'</p>'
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
'''
src=src.replace(anchor,views+anchor)
open('game.html','w').write(src)
print('views added',len(src))
