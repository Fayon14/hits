src=open('game.html').read()
def rep(old,new,n=1):
    global src
    assert src.count(old)==n,(old[:60],src.count(old))
    src=src.replace(old,new)

# 1. palettes + families
rep("const FPAL={FM:{bg:'#EADCBF',p1:'#8C5A2B',p2:'#C94F38'},BS:{bg:'#D9E1E6',p1:'#4A6B8A',p2:'#C94F38'},AC:{bg:'#E4D7EA',p1:'#7A3E8A',p2:'#3E8E8B'},DI:{bg:'#E7D5D3',p1:'#8A3E4A',p2:'#3E8E8B'}};",
    "const FPAL={FM:{bg:'#EADCBF',p1:'#8C5A2B',p2:'#C94F38'},BS:{bg:'#D9E1E6',p1:'#4A6B8A',p2:'#C94F38'},AC:{bg:'#E4D7EA',p1:'#7A3E8A',p2:'#3E8E8B'},DI:{bg:'#E7D5D3',p1:'#8A3E4A',p2:'#3E8E8B'},RS:{bg:'#F1E2CE',p1:'#A3661F',p2:'#8A3E4A'},DN:{bg:'#E3ECE4',p1:'#3E8E8B',p2:'#C94F38'}};")
rep("const FAC={FM:{n:'Flea Market',c:'#8C5A2B'},BS:{n:'Board Shop',c:'#4A6B8A'},AC:{n:'Arcade',c:'#7A3E8A'},DI:{n:'Drive-In',c:'#8A3E4A'}};",
    "const FAC={FM:{n:'Flea Market',c:'#8C5A2B'},BS:{n:'Board Shop',c:'#4A6B8A'},AC:{n:'Arcade',c:'#7A3E8A'},DI:{n:'Drive-In',c:'#8A3E4A'},RS:{n:'Record Shop',c:'#A3661F'},DN:{n:'Night Diner',c:'#3E8E8B'}};")
rep("const chipsF=['ALL','FM','BS','AC','DI'],","const chipsF=['ALL','FM','BS','AC','DI','RS','DN'],")

# 2. scene art: keep DI, add RS + DN
rep("}else{\n  scene+='<path d=\"M18 0","}else if(def.fa==='DI'){\n  scene+='<path d=\"M18 0")
RS='''else if(def.fa==='RS'){
  scene+='<rect x="0" y="104" width="100" height="36" fill="'+P.p1+'" opacity=".22"/>';
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=6+i*19+R()*3,y=108+r*16;scene+='<rect x="'+x+'" y="'+y+'" width="15" height="14" rx="1" fill="'+(i%2?PPR:P.p2)+'" stroke="'+INK+'" stroke-width="1" opacity=".9"/>'}
  scene+='<circle cx="78" cy="96" r="7" fill="none" stroke="'+INK+'" stroke-width="1.6"/><circle cx="78" cy="96" r="2.2" fill="'+INK+'"/><path d="M85 96 L92 84" stroke="'+INK+'" stroke-width="1.6" stroke-linecap="round"/>';
 }
 else{
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){if((i+j)%2)scene+='<rect x="'+(i*17)+'" y="'+(108+j*10)+'" width="17" height="10" fill="'+P.p2+'" opacity=".18"/>'}
  scene+='<rect x="40" y="98" width="20" height="18" rx="3" fill="'+PPR+'" stroke="'+INK+'" stroke-width="1.6"/><path d="M60 102 Q66 104 60 110" fill="none" stroke="'+INK+'" stroke-width="1.6"/>';
  for(let i=0;i<3;i++)scene+='<path d="M'+(44+i*5)+' 96 Q'+(42+i*5)+' '+(90-i*2)+' '+(46+i*5)+' '+(84-i*3)+'" fill="none" stroke="'+INK+'" stroke-width="1.2" opacity=".7"/>';
 }
 /* --- sunburst behind the figure --- */'''
rep("\n }\n /* --- sunburst behind the figure --- */","\n "+RS)

# 3. nav + views
rep("const items=[['counter','COUNTER'],['binder','BINDER'],['deck','DECK'],['trades','TRADES'],['duel','DUEL']];",
    "const items=[['counter','COUNTER'],['binder','BINDER'],['deck','DECK'],['trades','TRADES'],['work','WORK'],['market','MARKET'],['duel','DUEL']];")
rep("else if(v==='trades')renderTrades();else if(v==='duel')renderDuel();}",
    "else if(v==='trades')renderTrades();else if(v==='duel')renderDuel();else if(v==='work')renderJobs();else if(v==='market')renderMarket();}")

# 4. econ helpers before top bar comment
rep("/* ---- top bar + nav ---- */",
"""/* ---- economy: live shop values ---- */
async function loadEcon(force){if(!S.econ||force||Date.now()-S.econ.at>90000){try{const e=await api('/api/econ');e.at=Date.now();S.econ=e}catch(e){}}return S.econ}
const FINMULT={BASE:1,FOIL:1.7,HOLO:2.6,LIM:4.5};
function priceOf(inst){if(!S.econ||!S.econ.p||!S.econ.p[inst.i])return null;return Math.max(5,Math.round(S.econ.p[inst.i]*FINMULT[inst.f]/5)*5)}
function moverLabel(id,dir){const d=(S.econ&&S.econ.d[id])||0;return esc(S.byId[id]?S.byId[id].n:id)+' '+(dir>0?'\\u25B2':'\\u25BC')+Math.abs(d)+'%'}
/* ---- top bar + nav ---- */""")

# 5. binder badges
rep("  pocket.appendChild(cardEl(c,S.byId[c.i],{tap:()=>detailModal(c)}));\n  grid.appendChild(pocket);",
"""  pocket.appendChild(cardEl(c,S.byId[c.i],{tap:()=>detailModal(c)}));
  const pr=priceOf(c);
  if(pr){const b=document.createElement('div');b.className='valbadge';const dv=S.econ&&S.econ.d[c.i];b.innerHTML=money(pr)+(dv?'<span class="'+(dv>0?'up':'dn')+'">'+(dv>0?'\\u25B2':'\\u25BC')+Math.abs(dv)+'</span>':'');pocket.appendChild(b)}
  grid.appendChild(pocket);""")
rep(""" el.querySelectorAll('.chip[data-q]').forEach(b=>b.onclick=()=>{S.fin=b.dataset.q;S.page=0;SFX.click();renderBinder()});""",
""" el.querySelectorAll('.chip[data-q]').forEach(b=>b.onclick=()=>{S.fin=b.dataset.q;S.page=0;SFX.click();renderBinder()});
  loadEcon().then(e=>{if(!e||S.view!=='binder')return;el.querySelectorAll('.pocket').forEach(pk=>{if(pk.querySelector('.valbadge'))return;const inst=S.col.cards.find(x=>x.uid===pk.dataset.uid);if(!inst)return;const pr=priceOf(inst);if(!pr)return;const b=document.createElement('div');b.className='valbadge';const dv=e.d[inst.i];b.innerHTML=money(pr)+(dv?'<span class="'+(dv>0?'up':'dn')+'">'+(dv>0?'\\u25B2':'\\u25BC')+Math.abs(dv)+'</span>':'');pk.appendChild(b)})});""")
rep("  const pocket=document.createElement('div');pocket.className='pocket';",
    "  const pocket=document.createElement('div');pocket.className='pocket';pocket.dataset.uid=c.uid;")

# 6. counter: dynamic set count + tape + house rules card
rep("Binder: '+owned+'/60","Binder: '+owned+'/'+S.cards.length")
rep("</span></div>'\n +(S.me.mailDue","</span></div>'\n +'<div class=\"tape\" id=\"tape\" hidden><div class=\"tapemove\" id=\"tapemove\"></div></div>'\n +(S.me.mailDue")
rep("Read the fine print</button></div>'\n +'</div>'",
    "Read the fine print</button></div>'\n +'<div class=\"shopcard\"><h4>House Rules</h4><p class=\"small\">How the pulls, the work board, the market and the tape all fit together.</p><button class=\"btn small\" id=\"rules\">Read the house rules</button></div>'\n +'</div>'")
rep(" $('#odds').onclick=oddsModal;\n}",
""" $('#odds').onclick=oddsModal;
 $('#rules').onclick=rulesModal;
 loadEcon().then(e=>{if(!e)return;const mv=e.m.up.concat(e.m.dn);if(!mv.length)return;const t=$('#tape');if(!t)return;t.hidden=false;$('#tapemove').innerHTML=mv.map((id,k)=>moverLabel(id,k<e.m.up.length?1:-1)).join(' \\u00B7 ')+' \\u00B7 ';});
}""")

# 7. mail day streak
rep("try{const j=await api('/api/mailday','POST',{});S.me=j.me;S.col=j.me.col;SFX.mail();toast('Mail day! '+money(MAILPAY)+' added.');renderTop();renderCounter()}",
    "try{const j=await api('/api/mailday','POST',{});S.me=j.me;S.col=j.me.col;SFX.mail();toast('Mail day! '+money(j.pay)+' added'+(j.streak>1?' \\u00B7 day '+j.streak+' streak':'')+'.');renderTop();renderCounter()}")

# 8. fan fix: flipped cards stay inside the stage
rep("""  w.onclick=()=>{
   if(w.classList.contains('flipped'))return;
   w.classList.add('flipped');w.innerHTML='';
   w.style.zIndex='1';
   w.style.transition='transform .4s cubic-bezier(.2,.9,.3,1.2)';
   w.style.transform='translate(-50%,-40%) rotate(0deg) translateY(120px) scale(1.22)';""",
"""  w.onclick=()=>{
   if(w.classList.contains('flipped'))return;
   const prevs=[...fan.querySelectorAll('.fc.flipped')];
   w.classList.add('flipped');w.innerHTML='';
   prevs.forEach((el,k)=>{el.style.transform='translate(-50%,-50%) translateY(148px) translateX('+(-124+k*62)+'px) scale(.42) rotate('+((k-2)*3)+'deg)';el.style.zIndex=String(2+k)});
   w.style.zIndex='30';
   w.style.transition='transform .4s cubic-bezier(.2,.9,.3,1.2)';
   w.style.transform='translate(-50%,-50%) translateY(-8px) scale(1.18)';""")

# 9. SFX: register + timeclock
rep("  mail(){const t=ac().currentTime;tone(t,140,.09,.45,'sine',90);noise(t,.06,.2,400,1400,1,.06);tone(t+.16,120,.12,.5,'sine',70);noise(t+.4,.5,.2,600,2400,.8,.5)},",
"""  mail(){const t=ac().currentTime;tone(t,140,.09,.45,'sine',90);noise(t,.06,.2,400,1400,1,.06);tone(t+.16,120,.12,.5,'sine',70);noise(t+.4,.5,.2,600,2400,.8,.5)},
  drawer(){const t=ac().currentTime;tone(t,1318,.5,.12,'sine');tone(t+.02,1975,.4,.08,'sine');noise(t+.1,.16,.5,200,800,.7,.12);noise(t+.3,.12,.3,1000,3000,1.4,.1)},
  clock(){const t=ac().currentTime;tone(t,180,.07,.4,'square');noise(t+.04,.05,.35,1800,5200,2,.05);tone(t+.12,120,.1,.45,'sine',60)},""")

# 10. CSS before media query
rep("@media(max-width:640px){.deckrow{grid-template-columns:repeat(4,1fr)}.card{--cw:126px}}",
"""/* ---------- v1.4: work board, market, tape ---------- */
.pocket{position:relative}
.valbadge{position:absolute;top:-7px;right:-7px;z-index:5;background:var(--mustard);border:2px solid var(--ink);font:700 10px 'Space Mono',monospace;padding:2px 5px;box-shadow:2px 2px 0 rgba(30,27,22,.45);pointer-events:none;animation:badgein .25s ease-out}
@keyframes badgein{0%{transform:scale(.4) rotate(-10deg);opacity:0}100%{transform:scale(1) rotate(-2deg);opacity:1}}
.valbadge span{margin-left:3px}
.valbadge .up{color:#1F6B3A}.valbadge .dn{color:#C94F38}
.tape{border:2px solid var(--ink);background:var(--ink);overflow:hidden;margin-bottom:14px;box-shadow:3px 3px 0 rgba(30,27,22,.3)}
.tapemove{white-space:nowrap;padding:7px 0;font:700 12px 'Space Mono',monospace;letter-spacing:.06em;color:var(--mustard);display:inline-block;animation:tapemove 16s linear infinite}
@keyframes tapemove{from{transform:translateX(100%)}to{transform:translateX(-100%)}}
.jobcard{border:2px solid var(--ink);background:var(--paper2);padding:12px 14px;margin-bottom:12px;box-shadow:3px 3px 0 rgba(30,27,22,.25);position:relative}
.jobtop{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.jobcard .pay{font:700 14px 'Space Mono',monospace;color:#1F6B3A}
.jobcard.onshift{background:#fff;animation:onshiftglow 2.4s ease-in-out infinite}
@keyframes onshiftglow{50%{box-shadow:3px 3px 0 rgba(62,142,139,.55)}}
.shiftbar{height:12px;border:2px solid var(--ink);background:var(--paper2);margin:10px 0 4px}
#shiftfill{height:100%;background:var(--teal);width:0;transition:width 1s linear}
.stamp.paid{font-size:22px;top:30%}
.mktrow{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.ask{font:700 13px 'Space Mono',monospace;color:var(--red);margin-left:auto}
@media(max-width:640px){.deckrow{grid-template-columns:repeat(4,1fr)}.card{--cw:126px}}""")

open('game.html','w').write(src)
print('client patched',len(src))
