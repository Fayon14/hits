import json
s=open('worker.js').read()
cards=json.load(open('cards600.json'))
def rep(old,new,cnt=1):
    global s
    assert s.count(old)==cnt,(old[:70],s.count(old))
    s=s.replace(old,new)

# 1) splice new SET
st=s.find('const SET=[')
assert st!=-1
en=s.find('}];',st)
assert en!=-1
setlit='const SET=['+','.join(json.dumps(c,separators=(',',':')) for c in cards)+'];'
s=s[:st]+setlit+s[en+3:]

# 2) full KWV
kwv="{AAA:7,Appraise:6,Array:10,Backorder:4,Bail:7,Bottomless:6,Bowl:8,Buzz:7,Canopy:8,Channel:8,Charge:8,Chill:7,Circling:8,Clip:6,'Coin Fed':5,'Cold Reach':9,Combo:9,'Crown Slide':11,'Deep Bins':9,Demo:6,'Double Stitch':8,Drain:9,Echo:8,Excavate:10,Exchange:5,'Feed Me':8,'Final Call':8,Flavor:5,Illusion:8,Flicker:8,'Floor Test':7,Forecast:7,Fortress:10,Freeze:9,'Full Throw':9,Gaze:8,Grail:8,Grail40:8,Graveyard:11,Grind:7,Guard:8,Haggle:6,Harmony:9,Haunt:10,'Last Call':9,Layers:8,Legacy:11,'Line Cut':7,Lock:8,Lucky:8,'Mark Up':5,Maze:10,Mint:10,'Not For Sale':8,Parry:10,Patience:6,Pickpocket:7,Pivot:8,Refill:5,Rewind:7,Rollers:7,Rollover:8,Rush:9,Scratch:8,'Set Up':9,Shriek:7,Slap:6,Slick:7,'Snap Shut':8,Snipe:9,Special:7,Squeal:6,'Static Field':9,Sturdy:8,Supersize:11,Swarm:11,Swirl:7,Tilt:8,Tithe:5,Vacuum:11,Vend:8,VendH:8,Vortex:11,Warp:12}"
st=s.find('const KWV={')
assert st!=-1
en=s.find('};',st)
s=s[:st]+'const KWV='+kwv+s[en+1:]

# 3) rarity helpers after FINMAX
fm="const FINMAX={BASE:999,FOIL:250,HOLO:100,PRISM:150,GOLD:99,SKETCH:60,NEON:35,LIM:50};"
add=fm+"""
const RARN={C:'Common',U:'Uncommon',R:'Rare',E:'Epic',L:'Legendary'};
const RARB={C:18,U:42,R:105,E:240,L:560};
const RODDS={std:[.55,.81,.94,.985,1],crate:[.30,.62,.82,.95,1]};
const RLIST=['C','U','R','E','L'];
const RBUC={};for(const r of RLIST)RBUC[r]=[];
for(const d of SET)RBUC[d.r||'C'].push(d);
function pickCard(kind){
 const odds=RODDS[kind==='crate'?'crate':'std'];
 const r=Math.random();let rr='C';
 for(let i=0;i<odds.length;i++){if(r<odds[i]){rr=RLIST[i];break}}
 const b=RBUC[rr];
 return b[Math.floor(Math.random()*b.length)];
}"""
rep(fm,add)

# 4) pack-buy pick
old="""  const finishes=rollPack(u,kind);
  const pulled=[];
  for(const f of finishes){
   const def=SET[Math.floor(Math.random()*SET.length)];"""
new="""  const finishes=rollPack(u,kind);
  const pulled=[];
  for(const f of finishes){
   const def=pickCard(kind);"""
rep(old,new)

# 5) job reward pick
old="""  if(job.card>0&&Math.random()<job.card){
   const def=SET[Math.floor(Math.random()*SET.length)];"""
new="""  if(job.card>0&&Math.random()<job.card){
   const def=pickCard('std');"""
rep(old,new)

# 6) econ base with rarity + playability
old=" const base=Math.max(5,Math.round((def.c*3+def.a*4+def.h*4+(KWV[def.kw]||6))*scarce*dem/5)*5);"
new=" const play=Math.min(1.8,Math.max(.7,.7+(def.a*2.2+def.h*1.8+def.c*1.4)/40+(KWV[def.kw]||6)/45));\n const base=Math.max(5,Math.round(RARB[def.r||'C']*play*scarce*dem/5)*5);"
rep(old,new)

# 7) version
import re
s=re.sub(r"const VER='hits-v[^']*'","const VER='hits-v2.0'",s)
assert "hits-v2.0" in s
open('worker.js','w').write(s)
print('worker patched, size',len(s))
