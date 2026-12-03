import json,re

# ---------- new cards ----------
NEW=[
# FM 61-65
{"id":"fm16","n":"Yard Sign Paladin","fa":"FM","c":3,"a":2,"h":4,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Holds the line between your lawn and everything.","fig":"golem","si":61},
{"id":"fm17","n":"Rain Check Witch","fa":"FM","c":4,"a":3,"h":3,"kw":"Vend","ab":"Vend: when it dies, draw a card.","fl":"Owes you a card from every storm since June.","fig":"ghost","si":62},
{"id":"fm18","n":"Tape Deck Bard","fa":"FM","c":2,"a":1,"h":3,"kw":"Haggle","ab":"Haggle: when this attacks, steal 1 energy from the defender's next turn.","fl":"Only plays the songs you can trade to.","fig":"bot","si":63},
{"id":"fm19","n":"Bike Swap Baron","fa":"FM","c":5,"a":4,"h":4,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Trades up. Never sideways.","fig":"imp","si":64},
{"id":"fm20","n":"Everything Must Go","fa":"FM","c":6,"a":5,"h":5,"kw":"Grail","ab":"Grail: when it dies, gain 45 store credit.","fl":"The banner is the boss now.","fig":"ghost","si":65},
# BS 66-70
{"id":"bs16","n":"Wax Paper Wizard","fa":"BS","c":3,"a":2,"h":4,"kw":"Mint","ab":"Mint: +1/+1 while it has never taken damage.","fl":"Keeps every deck factory sealed.","fig":"ghost","si":66},
{"id":"bs17","n":"Kickflip Grandma","fa":"BS","c":4,"a":3,"h":4,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Learned it at 71. Not stopping.","fig":"imp","si":67},
{"id":"bs18","n":"Loading Dock Dog","fa":"BS","c":2,"a":2,"h":3,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Watches the ramp. Judges silently.","fig":"beast","si":68},
{"id":"bs19","n":"Fishtail Phantom","fa":"BS","c":5,"a":4,"h":3,"kw":"Snipe","ab":"Snipe: can strike any enemy, ignoring Guard.","fl":"You only ever see the tail. That is the point.","fig":"ghost","si":69},
{"id":"bs20","n":"New Wheels Day","fa":"BS","c":7,"a":6,"h":6,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"The whole lot goes quiet.","fig":"skater","si":70},
# AC 71-75
{"id":"ac16","n":"Ticket Tsunami","fa":"AC","c":5,"a":4,"h":4,"kw":"Vend","ab":"Vend: when it dies, gain 35 store credit.","fl":"The chute jams. On purpose.","fig":"golem","si":71},
{"id":"ac17","n":"Cabinet Bulb","fa":"AC","c":1,"a":0,"h":3,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Flickers when someone is about to win.","fig":"bot","si":72},
{"id":"ac18","n":"Change Machine Monk","fa":"AC","c":4,"a":2,"h":5,"kw":"Grail","ab":"Grail: when it dies, gain 30 store credit.","fl":"Vows of silence, except when it eats a five.","fig":"golem","si":73},
{"id":"ac19","n":"High Score Ghost Note","fa":"AC","c":3,"a":3,"h":2,"kw":"Snipe","ab":"Snipe: can strike any enemy, ignoring Guard.","fl":"Your initials, but wrong.","fig":"ghost","si":74},
{"id":"ac20","n":"Pinball Party Animal","fa":"AC","c":6,"a":5,"h":4,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Tilts. Constantly.","fig":"beast","si":75},
# DI 76-80
{"id":"di16","n":"Lobby Floor Lagoon","fa":"DI","c":3,"a":1,"h":5,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Sticky for a reason.","fig":"golem","si":76},
{"id":"di17","n":"Trailer Voice Legend","fa":"DI","c":4,"a":4,"h":2,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"In a world where it attacks first.","fig":"bot","si":77},
{"id":"di18","n":"Matinee Matador","fa":"DI","c":5,"a":4,"h":4,"kw":"Snipe","ab":"Snipe: can strike any enemy, ignoring Guard.","fl":"Waves the popcorn bucket like a cape.","fig":"imp","si":78},
{"id":"di19","n":"Double Feature Dragon","fa":"DI","c":8,"a":7,"h":7,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Two movies. One beast.","fig":"fang","si":79},
{"id":"di20","n":"Refund Counter Ghoul","fa":"DI","c":2,"a":2,"h":2,"kw":"Grail","ab":"Grail: when it dies, gain 25 store credit.","fl":"No receipt. No mercy. Some credit.","fig":"ghost","si":80},
# RS 81-90 (record shop)
{"id":"rs01","n":"Crate Digging Badger","fa":"RS","c":2,"a":2,"h":3,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Flips every crate. Buys nothing. Twice.","fig":"beast","si":81},
{"id":"rs02","n":"Dust Sleeve Djinn","fa":"RS","c":3,"a":2,"h":4,"kw":"Mint","ab":"Mint: +1/+1 while it has never taken damage.","fl":"Grants one wish per unplayed pressing.","fig":"ghost","si":82},
{"id":"rs03","n":"B-Side Oracle","fa":"RS","c":4,"a":3,"h":3,"kw":"Snipe","ab":"Snipe: can strike any enemy, ignoring Guard.","fl":"Only speaks on the songs nobody skipped.","fig":"ghost","si":83},
{"id":"rs04","n":"Vinyl Valve Golem","fa":"RS","c":6,"a":5,"h":6,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Runs at 33 and a third. Slower. Unstoppable.","fig":"golem","si":84},
{"id":"rs05","n":"Turntable Troubadour","fa":"RS","c":4,"a":4,"h":4,"kw":"Haggle","ab":"Haggle: when this attacks, steal 1 energy from the defender's next turn.","fl":"Scratches your name into the deal.","fig":"imp","si":85},
{"id":"rs06","n":"Liner Notes Lawyer","fa":"RS","c":3,"a":1,"h":5,"kw":"Vend","ab":"Vend: when it dies, draw a card.","fl":"Reads the fine print out loud. Slowly.","fig":"bot","si":86},
{"id":"rs07","n":"Jukebox Juggernaut","fa":"RS","c":5,"a":4,"h":5,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Plays the same three songs. Loudly.","fig":"golem","si":87},
{"id":"rs08","n":"Needle Drop Ninja","fa":"RS","c":2,"a":3,"h":1,"kw":"Snipe","ab":"Snipe: can strike any enemy, ignoring Guard.","fl":"You hear the drop. Too late.","fig":"imp","si":88},
{"id":"rs09","n":"First Pressing Phoenix","fa":"RS","c":7,"a":6,"h":6,"kw":"Mint","ab":"Mint: +1/+1 while it has never taken damage.","fl":"Burned a copy. Pressed a better one.","fig":"bird","si":89},
{"id":"rs10","n":"Store Copy Singularity","fa":"RS","c":8,"a":8,"h":7,"kw":"Grail","ab":"Grail: when it dies, gain 50 store credit.","fl":"Every record ends up here eventually.","fig":"ghost","si":90},
# DN 91-100 (all-night diner)
{"id":"dn01","n":"Bottomless Cup Elemental","fa":"DN","c":2,"a":1,"h":4,"kw":"Mint","ab":"Mint: +1/+1 while it has never taken damage.","fl":"Refills itself out of spite.","fig":"ghost","si":91},
{"id":"dn02","n":"Waffle Iron Behemoth","fa":"DN","c":6,"a":5,"h":6,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Hot on both sides.","fig":"golem","si":92},
{"id":"dn03","n":"Pie Case Prowler","fa":"DN","c":2,"a":3,"h":1,"kw":"Snipe","ab":"Snipe: can strike any enemy, ignoring Guard.","fl":"The last slice was never yours.","fig":"beast","si":93},
{"id":"dn04","n":"2AM Waitress Sage","fa":"DN","c":4,"a":2,"h":5,"kw":"Vend","ab":"Vend: when it dies, draw a card.","fl":"Remembers every order. And every sin.","fig":"imp","si":94},
{"id":"dn05","n":"Napkin Sketch Dragon","fa":"DN","c":5,"a":4,"h":4,"kw":"Haggle","ab":"Haggle: when this attacks, steal 1 energy from the defender's next turn.","fl":"The contract was drawn in ketchup.","fig":"fang","si":95},
{"id":"dn06","n":"Coffee Refill Wraith","fa":"DN","c":3,"a":2,"h":3,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Never says when.","fig":"ghost","si":96},
{"id":"dn07","n":"Jukebox Nominee","fa":"DN","c":3,"a":3,"h":3,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"One quarter. One shot at glory.","fig":"bot","si":97},
{"id":"dn08","n":"Booth Bully","fa":"DN","c":5,"a":4,"h":4,"kw":"Guard","ab":"Guard: enemies must attack this first.","fl":"Owns the corner booth. Deed pending.","fig":"imp","si":98},
{"id":"dn09","n":"Tip Jar Titan","fa":"DN","c":6,"a":4,"h":6,"kw":"Grail","ab":"Grail: when it dies, gain 45 store credit.","fl":"Powered by loose change and guilt.","fig":"golem","si":99},
{"id":"dn10","n":"Sunrise Special","fa":"DN","c":7,"a":7,"h":5,"kw":"Charge","ab":"Charge: can attack the turn it arrives.","fl":"Served all day. Fights all night.","fig":"beast","si":100},
]

src=open('worker.js').read()

# 1. SET expansion
m=re.search(r"const SET=(\[.*?\]);\n",src,re.S)
assert m,"SET line"
cur=json.loads(m.group(1))
assert len(cur)==60,len(cur)
ids={c["id"] for c in cur}
for c in NEW: assert c["id"] not in ids,c["id"]
cur2=cur+NEW
assert len(cur2)==100
src=src[:m.start()]+("const SET="+json.dumps(cur2,separators=(',',':'))+";\n")+src[m.end():]

# 2. constants
old="const FINMAX={BASE:999,FOIL:250,HOLO:100,LIM:50};"
assert old in src
add=old+"\nconst JOBS=[\n {id:'sort',n:'SORT THE COMMONS',d:'Alphabetize the dime bins. Credit thanks you quietly.',min:2,pay:15,card:0},\n {id:'reg',n:'RUN THE REGISTER',d:'Ring up the Saturday crowd. Keep the small bills on top.',min:5,pay:40,card:0},\n {id:'restock',n:'RESTOCK THE WALL',d:'Unpack fresh print and fill the wall. About 1 shift in 8, a card sticks to your sleeve.',min:15,pay:110,card:.125},\n {id:'night',n:'CLOSE UP SHOP',d:'Count the drawer, kill the neon, feed the store cat. About 1 night in 5, you find something. 1 in 6 of those is a foil.',min:45,pay:260,card:.2},\n];\nconst MKTFEE=.05,FINMULT={BASE:1,FOIL:1.7,HOLO:2.6,LIM:4.5};\nconst KWV={Haggle:6,Guard:8,Mint:10,Grail:8,Snipe:9,Charge:7,Vend:8};"
src=src.replace(old,add)

# 3. econ engine functions before api()
anchor="async function api(p,req){"
assert anchor in src
econ='''async function bumpMint(id){const k='e:s:'+id;const s=await kvget(k,{c:0,b:0});s.c++;await kvput(k,s)}
async function bumpBurn(id){const k='e:s:'+id;const s=await kvget(k,{c:0,b:0});s.b++;await kvput(k,s)}
async function bumpVol(id){const k='e:v:'+id;const t=Date.now();const v=(await kvget(k,[])).filter(x=>t-x<172800000);v.push(t);await kvput(k,v.slice(-16))}
async function pushFeed(e){const f=await kvget('e:feed',[]);f.unshift(e);await kvput('e:feed',f.slice(0,12))}
async function econPrices(){
 const snap=await kvget('e:p',null);const now=Date.now();
 if(snap&&now-snap.t<90000)return snap;
 const p={},d={},rows=[];
 for(const def of SET){
  const s=await kvget('e:s:'+def.id,{c:0,b:0});
  const vol=(await kvget('e:v:'+def.id,[])).filter(t=>now-t<172800000);
  const rec=vol.reduce((a,t)=>a+Math.max(0,1-(now-t)/172800000),0);
  const circ=Math.max(0,(s.c||0)-(s.b||0));
  const scarce=Math.max(1,Math.min(2.4,1+60/(circ+15)));
  const dem=1+Math.min(1.2,.5*Math.sqrt(rec));
  const base=Math.max(5,Math.round((def.c*3+def.a*4+def.h*4+(KWV[def.kw]||6))*scarce*dem/5)*5);
  p[def.id]=base;
  if(snap&&snap.p[def.id]!=null){const pct=Math.round((base/snap.p[def.id]-1)*1000)/10;if(pct)d[def.id]=pct}
  rows.push({id:def.id,ch:base-((snap&&snap.p[def.id]!=null)?snap.p[def.id]:base)});
 }
 const up=rows.slice().sort((a,b)=>b.ch-a.ch).filter(r=>r.ch>0).slice(0,3).map(r=>r.id);
 const dn=rows.slice().sort((a,b)=>a.ch-b.ch).filter(r=>r.ch<0).slice(0,3).map(r=>r.id);
 const out={t:now,p:p,d:d,m:{up:up,dn:dn},feed:await kvget('e:feed',[])};
 await kvput('e:p',out);
 return out;
}
'''
src=src.replace(anchor,econ+anchor)

# 4. routes before Unknown route
ur="return j({error:'Unknown route'},{status:404});"
assert src.count(ur)==1
routes=''' if(p==='/api/econ'&&method==='GET')return j(await econPrices());
 if(p==='/api/jobs'&&method==='GET'){
  const act=u.job?JOBS.find(x=>x.id===u.job.id):null;
  return j({jobs:JOBS,active:act?Object.assign({},act,{started:u.job.s,ready:u.job.s+act.min*60000}):null,now:Date.now()});
 }
 if(p==='/api/job/start'&&method==='POST'){
  if(u.job){const prev=JOBS.find(x=>x.id===u.job.id)||{min:0};if(Date.now()<u.job.s+prev.min*60000)return j({error:'Finish your shift first'},{status:400})}
  const job=JOBS.find(x=>x.id===body.id);
  if(!job)return j({error:'No such job'},{status:404});
  u.job={id:job.id,s:Date.now()};await save();
  return j({active:Object.assign({},job,{started:u.job.s,ready:u.job.s+job.min*60000}),now:Date.now()});
 }
 if(p==='/api/job/claim'&&method==='POST'){
  const job=JOBS.find(x=>x.id===(u.job||{}).id);
  if(!job)return j({error:'No shift clocked in'},{status:400});
  const ready=u.job.s+job.min*60000;
  if(Date.now()<ready)return j({error:'Shift not over yet'},{status:400});
  u.job=null;u.credit+=job.pay;
  let found=null;
  if(job.card>0&&Math.random()<job.card){
   const def=SET[Math.floor(Math.random()*SET.length)];
   const f=(job.id==='night'&&Math.random()<1/6)?'FOIL':'BASE';
   const n=await printSerial(def.id,f);
   found={i:def.id,f:f,n:n,uid:rid(9),g:0};c.cards.push(found);
   await bumpMint(def.id);
  }
  await save();
  return j({me:fullMe(name,u,c),found:found,pay:job.pay});
 }
 if(p==='/api/market'&&method==='GET'){
  const econ=await econPrices();
  let cursor=undefined,done=false,all=[];
  while(!done){const page=cursor?await KV.list({prefix:'mkt:',cursor:cursor}):await KV.list({prefix:'mkt:'});
   for(const k of page.keys){const v=await KV.get(k.name);if(v)all.push(JSON.parse(v))}
   done=page.list_complete;cursor=page.cursor;}
  const now=Date.now();
  const live=[];
  for(const l of all){if(now-l.t<604800000)live.push(l);else KV.delete('mkt:'+l.id)}
  live.sort((a,b)=>a.t-b.t);
  return j({listings:live.slice(0,60),econ:econ,fee:MKTFEE});
 }
 if(p==='/api/market/list'&&method==='POST'){
  const inst=c.cards.find(x=>x.uid===body.uid);
  if(!inst)return j({error:'Card not in binder'},{status:400});
  const ask=Math.floor(+body.ask||0);
  if(ask<5||ask>99999)return j({error:'Price must be between 5 and 99,999'},{status:400});
  const l={id:rid(7),seller:name,card:{i:inst.i,f:inst.f,n:inst.n,uid:inst.uid},ask:ask,t:Date.now()};
  await kvput('mkt:'+l.id,l);
  return j({me:fullMe(name,u,c),listing:l});
 }
 if(p==='/api/market/unlist'&&method==='POST'){
  const l=await kvget('mkt:'+body.id,null);
  if(!l||l.seller!==name)return j({error:'No such listing'},{status:404});
  await KV.delete('mkt:'+l.id);
  return j({me:fullMe(name,u,c)});
 }
 if(p==='/api/market/buy'&&method==='POST'){
  const l=await kvget('mkt:'+body.id,null);
  if(!l)return j({error:'That listing is gone'},{status:404});
  if(l.seller===name)return j({error:'That is your own listing'},{status:400});
  if(u.credit<l.ask)return j({error:'Not enough credit'},{status:400});
  await KV.delete('mkt:'+l.id);
  const su=await getU(l.seller),sc=await getC(l.seller);
  const inst=sc.cards.find(x=>x.uid===l.card.uid);
  if(!inst)return j({error:'The seller no longer has that card'},{status:400});
  u.credit-=l.ask;su.credit+=Math.floor(l.ask*(1-MKTFEE));
  sc.cards=sc.cards.filter(x=>x.uid!==l.card.uid);
  c.cards.push({i:l.card.i,f:l.card.f,n:l.card.n,uid:l.card.uid,g:inst.g||0});
  await kvput('u:'+l.seller,su);await kvput('c:'+l.seller,sc);await save();
  await bumpVol(l.card.i);await pushFeed({t:Date.now(),who:name,i:l.card.i,f:l.card.f,ask:l.ask});
  return j({me:fullMe(name,u,c),bought:l});
 }
'''
src=src.replace(ur,routes+ur)

# 5. bumps in pack + grade + trade
o="c.cards.push(inst);pulled.push(inst);"
assert o in src
src=src.replace(o,"c.cards.push(inst);pulled.push(inst);await bumpMint(def.id);")
o2="inst.g=(inst.g||0)+1;await save();"
assert o2 in src
src=src.replace(o2,"inst.g=(inst.g||0)+1;await bumpBurn(inst.i);await save();")
o3="await kvput('c:'+o.from,fc);await save();\n  return j({me:fullMe(name,u,c)});"
assert o3 in src
src=src.replace(o3,"await kvput('c:'+o.from,fc);await save();for(const g of give)await bumpVol(g.i);for(const g of give2)await bumpVol(g.i);\n  return j({me:fullMe(name,u,c)});")

# 6. mailday streak
o4="if(p==='/api/mailday'&&method==='POST'){\n  if(u.lastMail===todayUTC())return j({error:'Mail already came today'},{status:400});\n  u.lastMail=todayUTC();u.credit+=MAILPAY;await save();\n  return j({me:fullMe(name,u,c)});\n }"
assert o4 in src
n4="if(p==='/api/mailday'&&method==='POST'){\n  if(u.lastMail===todayUTC())return j({error:'Mail already came today'},{status:400});\n  const yest=new Date(Date.now()-86400000).toISOString().slice(0,10);\n  u.streak=(u.lastMail===yest)?(u.streak||0)+1:1;\n  u.lastMail=todayUTC();\n  const pay=MAILPAY+Math.min(50,5*u.streak);\n  u.credit+=pay;await save();\n  return j({me:fullMe(name,u,c),pay:pay,streak:u.streak});\n }"
src=src.replace(o4,n4)

# 7. fullMe streak
o5="function fullMe(name,u,c){return{name:name,credit:u.credit,mailDue:u.lastMail!==todayUTC(),col:c,pitL:u.pitL||0,pitN:u.pitN||0,wins:u.wins||0}}"
assert o5 in src
src=src.replace(o5,"function fullMe(name,u,c){return{name:name,credit:u.credit,mailDue:u.lastMail!==todayUTC(),col:c,pitL:u.pitL||0,pitN:u.pitN||0,wins:u.wins||0,streak:u.streak||0}}")

# 8. version
src=src.replace("const VER='hits-v1.3.2';","const VER='hits-v1.4';")

open('worker.js','w').write(src)
print('worker patched, bytes',len(src),'cards 100 VER v1.4')
