import re
s=open('game.html').read()
def rep(old,new,cnt=1):
    global s
    assert s.count(old)==cnt, (old[:70], s.count(old))
    s=s.replace(old,new)

# 1) value model + rarity names after FINMULT
fin='const FINMULT={BASE:1,FOIL:1.7,HOLO:2.6,PRISM:3.1,GOLD:3.8,SKETCH:3.4,NEON:4.4,LIM:6};'
kwv="{AAA:7,Appraise:6,Array:10,Backorder:4,Bail:7,Bottomless:6,Bowl:8,Buzz:7,Canopy:8,Channel:8,Charge:8,Chill:7,Circling:8,Clip:6,'Coin Fed':5,'Cold Reach':9,Combo:9,'Crown Slide':11,'Deep Bins':9,Demo:6,'Double Stitch':8,Drain:9,Echo:8,Excavate:10,Exchange:5,'Feed Me':8,'Final Call':8,Flavor:5,Illusion:8,Flicker:8,'Floor Test':7,Forecast:7,Fortress:10,Freeze:9,'Full Throw':9,Gaze:8,Grail:8,Grail40:8,Graveyard:11,Grind:7,Guard:8,Haggle:6,Harmony:9,Haunt:10,'Last Call':9,Layers:8,Legacy:11,'Line Cut':7,Lock:8,Lucky:8,'Mark Up':5,Maze:10,Mint:10,'Not For Sale':8,Parry:10,Patience:6,Pickpocket:7,Pivot:8,Refill:5,Rewind:7,Rollers:7,Rollover:8,Rush:9,Scratch:8,'Set Up':9,Shriek:7,Slap:6,Slick:7,'Snap Shut':8,Snipe:9,Special:7,Squeal:6,'Static Field':9,Sturdy:8,Supersize:11,Swarm:11,Swirl:7,Tilt:8,Tithe:5,Vacuum:11,Vend:8,VendH:8,Vortex:11,Warp:12}"
add=(fin+"\n"
+"const RARN={C:'Common',U:'Uncommon',R:'Rare',E:'Epic',L:'Legendary'};\n"
+"const RARB={C:18,U:42,R:105,E:240,L:560};\n"
+"const KWV="+kwv+";\n"
+"function cardValue(def,inst){if(!def)return 5;const base=RARB[def.r||'C'];const play=Math.min(1.8,Math.max(.7,.7+(def.a*2.2+def.h*1.8+def.c*1.4)/40+(KWV[def.kw]||6)/45));let sb=1;if(inst.n<=10)sb=1.6;else if(inst.n<=50)sb=1.25;else if(inst.n<=150)sb=1.1;return Math.max(5,Math.round(base*FINMULT[inst.f]*play*sb/5)*5)}")
rep(fin,add)

# 2) cardEl: rarity chip
old='+(inst.f!==\'BASE\'?\'<div class="cfin">\'+FINLBL[inst.f]+\'</div>\':\'\')'
new=old+"\n"+'  +\'<div class="crar r-\'+(def.r||\'C\')+\'">\'+(def.r||\'C\')+\'</div>\''
rep(old,new)

# 3) CSS for rarity chip
css=".valbadge span{margin-left:3px}"
add2=(css+"\n"
+".crar{position:absolute;bottom:-7px;left:-7px;z-index:5;border:2px solid var(--ink);font:700 10px 'Space Mono',monospace;padding:2px 5px;box-shadow:2px 2px 0 rgba(30,27,22,.45);pointer-events:none;background:var(--paper)}\n"
+".crar.r-C{background:#EAE0CE}.crar.r-U{background:#BFD9D4}.crar.r-R{background:#B9CDE4}.crar.r-E{background:#D9C2E4}.crar.r-L{background:#EFD79A}")
rep(css,add2)

# 4) renderBinder: filters + sort
old=(" let list=S.col.cards.slice();\n"
" if(S.fa!=='ALL')list=list.filter(c=>S.byId[c.i]&&S.byId[c.i].fa===S.fa);\n"
" if(S.fin!=='ALL')list=list.filter(c=>c.f===S.fin);\n"
" const order={LIM:0,NEON:1,GOLD:2,PRISM:3,HOLO:4,SKETCH:5,FOIL:6,BASE:7};\n"
" list.sort((a,b)=>order[a.f]-order[b.f]||a.i.localeCompare(b.i)||a.n-b.n);")
new=(" let list=S.col.cards.slice();\n"
" if(S.fa!=='ALL')list=list.filter(c=>S.byId[c.i]&&S.byId[c.i].fa===S.fa);\n"
" if(S.fin!=='ALL')list=list.filter(c=>c.f===S.fin);\n"
" if(S.rar&&S.rar!=='ALL')list=list.filter(c=>S.byId[c.i]&&(S.byId[c.i].r||'C')===S.rar);\n"
" const order={LIM:0,NEON:1,GOLD:2,PRISM:3,HOLO:4,SKETCH:5,FOIL:6,BASE:7};\n"
" const rr={L:0,E:1,R:2,U:3,C:4};\n"
" if(S.sort==='value')list.sort((a,b)=>cardValue(S.byId[b.i],b)-cardValue(S.byId[a.i],a));\n"
" else if(S.sort==='rarity')list.sort((a,b)=>(rr[(S.byId[a.i]||{}).r||'C']-rr[(S.byId[b.i]||{}).r||'C'])||order[a.f]-order[b.f]);\n"
" else if(S.sort==='new')list.sort((a,b)=>b.uid-a.uid);\n"
" else if(S.sort==='name')list.sort((a,b)=>(S.byId[a.i]||{n:''}).n.localeCompare((S.byId[b.i]||{n:''}).n));\n"
" else list.sort((a,b)=>order[a.f]-order[b.f]||a.i.localeCompare(b.i)||a.n-b.n);")
rep(old,new)

# 5) chips row + sort select after finish chips
anchor="ANY FINISH':FINLBL[f])+'</button>').join('')+'</div>'"
add3=(anchor+"\n"
"+'<div class=\"chips\">'+['ALL','C','U','R','E','L'].map(r=>'<button class=\"chip rar-'+r+(S.rar===r?' on':'')+'\" data-r=\"'+r+'\">'+(r==='ALL'?'ANY RARITY':RARN[r])+'</button>').join('')+'</div>'\n"
"+'<div class=\"chips\" style=\"margin-top:4px\"><select id=\"bsort\" style=\"border:2px solid var(--ink);background:var(--paper);font:700 12px Space Mono,monospace;padding:6px 10px\">'+[['fin','Sort: finish first'],['value','Sort: worth'],['rarity','Sort: rarity'],['new','Sort: newest'],['name','Sort: name A-Z']].map(o=>'<option value=\"'+o[0]+'\"'+(S.sort===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>'")
rep(anchor,add3)

# 6) wire new controls
old="el.querySelectorAll('.chip[data-q]').forEach(b=>b.onclick=()=>{S.fin=b.dataset.q;S.page=0;SFX.click();renderBinder()});"
new=old+"\n"+"el.querySelectorAll('.chip[data-r]').forEach(b=>b.onclick=()=>{S.rar=b.dataset.r;S.page=0;SFX.click();renderBinder()});\n"+"const bs=$('#bsort');if(bs)bs.onchange=()=>{S.sort=bs.value;S.page=0;SFX.click();renderBinder()};"
rep(old,new)

# 7) statline: collection worth
old="const lims=S.col.cards.filter(c=>c.f==='LIM').length;"
new=old+"\n const worth=S.col.cards.reduce((t,c)=>t+cardValue(S.byId[c.i],c),0);"
rep(old,new)
m=re.search(r"\+'<div class=\"statline\">.*?</div>'",s)
assert m,'statline not found'
line=m.group(0)
rep(line,line[:-1]+"<span>Worth: '+money(worth)+'</span></div>'")

# 8) detailModal: rarity + intrinsic value
old="' \u00b7 serial #'+String(inst.n).padStart(3,'0')+'/'+FINMAX[inst.f]+'</p>'"
new=(old+"\n"
"+'<p class=\"small\">'+RARN[def.r||'C']+' \u00b7 book value '+money(cardValue(def,inst))+'</p>'")
rep(old,new)

# 9) oddsModal: rarity odds table before Guarantees paragraph
old="+'<p class=\"small\" style=\"margin-top:10px\">Guarantees:"
tbl=("+'<h3 style=\"margin-top:14px\">Rarity odds</h3><table class=\"wajo-t\" style=\"width:100%;border-collapse:collapse;font-size:13px\">'\n"
+"+'<tr style=\"border-bottom:2px solid var(--ink)\"><th style=\"text-align:left;padding:6px\">Rarity</th><th style=\"text-align:left;padding:6px\">Fresh Pack</th><th style=\"text-align:left;padding:6px\">The Crate</th><th style=\"text-align:left;padding:6px\">In set</th></tr>'\n"
+"+[['COMMON','55%','30%','175 cards'],['UNCOMMON','26%','32%','154 cards'],['RARE','13%','20%','141 cards'],['EPIC','4.5%','13%','88 cards'],['LEGENDARY','1.5%','5%','42 cards']].map((r,i)=>'<tr'+(i%2?' style=\"background:var(--paper2)\"':'')+'><td style=\"padding:6px\">'+r[0]+'</td><td style=\"padding:6px\">'+r[1]+'</td><td style=\"padding:6px\">'+r[2]+'</td><td style=\"padding:6px\">'+r[3]+'</td></tr>').join('')\n"
+"+'</table>'")
rep(old,tbl+old)

# 10) counter odds shopcard: rarity line first
import re as _re
_m=_re.search(r'BASE.{0,8}68%',s)
assert _m, 'BASE odds anchor missing'
rarpiece='RARITY \\u2014 Common 55% \\u00b7 Uncommon 26% \\u00b7 Rare 13% \\u00b7 Epic 4.5% \\u00b7 Legendary 1.5%</div><div style="height:6px"></div>'
s=s[:_m.start()]+rarpiece+s[_m.start():]

open('game.html','w').write(s)
print('patched client OK')
