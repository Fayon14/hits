/* ============ CARD ART v6: illustrated-engine rebuild ============ */
/* Goal: painted, dimensional creature illustrations with real anatomy,
   directional lighting, layered scene depth. Replaces scene+creature body. */
function h2r6(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function mix6(h,t,a){const A=h2r6(h),B=h2r6(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')}
function rot6(hex,deg){const A=h2r6(hex),h=deg*Math.PI/180,c=Math.cos(h),sn=Math.sin(h);
const m0=.299+.701*c+.168*sn,m1=.587-.298*c-.330*sn,m2=.114-.300*c+1.083*sn,
m3=.299-.213*c+.528*sn,m4=.587+.287*c+.035*sn,m5=.114-.528*c-.183*sn,
m6=.299-.203*c-.213*sn,m7=.587-.711*c+.183*sn,m8=.114+.287*c+.641*sn;
const f=v=>Math.max(0,Math.min(255,Math.round(v)));
return '#'+[A[0]*m0+A[1]*m1+A[2]*m2,A[0]*m3+A[1]*m4+A[2]*m5,A[0]*m6+A[1]*m7+A[2]*m8].map(v=>f(v).toString(16).padStart(2,'0')).join('')}
function dk6(h,a){return mix6(h,'#221812',a)}
function lt6(h,a){return mix6(h,'#FFF6DF',a)}
/* per-card palette: [skyDeep, skyMid, accent, floorA, floorB] */
const FPAL6={
 FM:[['#E8D9BC','#C99A55','#B2432F','#B99B6E','#8A6B42'],['#E2D3BE','#B98A4E','#3E8E8B','#A98D62','#7C6138'],['#E4DCC4','#A8A050','#C94F38','#AD9A64','#7E6A40'],['#E6D6C2','#C08346','#7A5FA0','#B09060','#83653C']],
 BS:[['#D9DFE4','#93A8B8','#C94F38','#9A8F7A','#6E644F'],['#D6DED8','#7FA89A','#C97A38','#948B74','#68604A'],['#DEE1D6','#A8B090','#4A6B8A','#9E9678','#706848'],['#D7DCE3','#8C93B0','#B25A3E','#968D74','#6A614A']],
 AC:[['#241C38','#4A3568','#3EE8C8','#2E2846','#1C1830'],['#1C2838','#2E5A78','#E8C84A','#26303E','#161E28'],['#33222E','#6A3040','#E86A4A','#3A2830','#221820'],['#1E2436','#38486E','#E85AA5','#282E44','#181C2C']],
 DI:[['#F2E4CE','#E8B87A','#C94F38','#C9B08A','#9A7E58'],['#EDE0CC','#D9A05E','#3E8E8B','#C0A87E','#927950'],['#F0E2CE','#E0AE74','#B25A3E','#C4AC82','#967C56'],['#EEE0CC','#D4A868','#7A5FA0','#BCA478','#8E7450']],
 RS:[['#2E2620','#5A4632','#C94F38','#4A3C2E','#33291E'],['#2A2622','#4E5A46','#E8B84A','#40382C','#2C261E'],['#302A24','#5E4E3E','#4A9EC8','#4A3E30','#322A20'],['#2C2420','#553E38','#C85A8A','#443828','#2E261C']],
 DN:[['#F0DEE4','#E8A8B8','#C94F88','#D8C0B0','#A89080'],['#EADCE2','#D89AA8','#3E8E8B','#D0B8A8','#A08878'],['#EEE0DA','#E0A890','#C97A38','#D4BCAC','#A48C7C'],['#ECDCE0','#DCA0B0','#7A5FA0','#CCB4A4','#9C8474']]
};
function arc6(name){ /* name-token archetype pick */
 const n=(name||'').toUpperCase();
 const has=w=>n.indexOf(w)>=0;
 if(has('GHOST')||has('PHANTOM')||has('WISP')||has('SHADE')||has('SPIRIT')||has('LICH'))return 'floater';
 if(has('SNAKE')||has('WORM')||has('EEL')||has('SERPENT'))return 'serpent';
 if(has('BIRD')||has('OWL')||has('RAVEN')||has('FINCH')||has('CROW')||has('DOVE')||has('PARROT'))return 'avian';
 if(has('FISH')||has('SQUID')||has('CARP')||has('WHALE')||has('EEL'))return 'aquatic';
 if(has('GOLEM')||has('BOT')||has('ROBOT')||has('AUTOMAT')||has('VEND'))return 'golem';
 if(has('CAT')||has('FOX')||has('WOLF')||has('BADGER')||has('BEAR')||has('OTTER')||has('DOG')||has('HOUND')||has('MULE')||has('RACCOON'))return 'beast';
 if(has('GOBLIN')||has('BANDIT')||has('ROGUE')||has('KID')||has('PIRATE')||has('WIZARD')||has('BARD')||has('BARON')||has('KNIGHT'))return 'imp';
 return ['imp','beast','blob','floater','avian','golem','serpent','aquatic'][(n.length*7)%8];
}
/* ---- part shading: every shape gets a directional gradient + soft occlusion ---- */
function LG6(id,deg,stops){
 const r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
 return '<linearGradient id="'+id+'" x1="'+(0.5-c*0.5).toFixed(3)+'" y1="'+(0.5-s*0.5).toFixed(3)+'" x2="'+(0.5+c*0.5).toFixed(3)+'" y2="'+(0.5+s*0.5).toFixed(3)+'">'+stops+'</linearGradient>';
}
function shape6(o){ /* o:{d,fill,stroke,sw,op,extra} */
 return '<path d="'+o.d+'" fill="'+o.fill+'"'+(o.stroke?' stroke="'+o.stroke+'" stroke-width="'+(o.sw||1.5)+'" stroke-linejoin="round" stroke-linecap="round"':'')+(o.op!=null?' opacity="'+o.op+'"':'')+(o.extra||'')+'/>';
}
function ell6(o){ /* o:{cx,cy,rx,ry,fill,stroke,sw,op,rot,extra} */
 return '<ellipse cx="'+o.cx.toFixed(2)+'" cy="'+o.cy.toFixed(2)+'" rx="'+o.rx.toFixed(2)+'" ry="'+o.ry.toFixed(2)+'" fill="'+o.fill+'"'+(o.rot?' transform="rotate('+o.rot.toFixed(1)+' '+o.cx.toFixed(2)+' '+o.cy.toFixed(2)+')"':'')+(o.stroke?' stroke="'+o.stroke+'" stroke-width="'+(o.sw||1.4)+'"':'')+(o.op!=null?' opacity="'+o.op+'"':'')+(o.extra||'')+'/>';
}
/* ---- creature builder v2: real silhouettes, solid-shaded limbs, contrast ---- */
function CRE6(def,R,P,fa){
 const arc=arc6(def.n);
 const L=R()<.5?-1:1;
 const ink='#241C16';
 const pools={FM:['#D97A4A','#C9A03E','#A8C05A','#D95A4A','#C86A9E'],BS:['#6EA8C8','#7AC8A0','#C8B06E','#9E8AC8','#C88A6E'],AC:['#A86AE0','#4AC8E8','#E87AA8','#5AE8B0','#E8C84A'],DI:['#E09A5A','#C87850','#E8B868','#8AA8D0','#D88AA0'],RS:['#C08A5E','#8AC07A','#D8A868','#7A9EC8','#C87A6E'],DN:['#E8A8B8','#E09A5A','#C8A0D8','#8AB0D8','#E8C07A']};
 const pool=pools[fa]||pools.FM;
 const cb=rot6(pool[(def.si*3)%pool.length],((def.si*29)%41)-20);
 const cbL=lt6(cb,.32),cbD=dk6(cb,.30),cbLL=lt6(cb,.5),cbDD=dk6(cb,.48);
 const ac=P[2];
 const uid='c'+(def.si%9973);
 let defs='';
 const g=(id,deg,a,b)=>{defs+=LG6(id,deg,'<stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/>');return 'url(#'+id+')'};
 const tg=g(uid+'t',L<0?200:340,cbL,cbD);
 const hg=g(uid+'h',L<0?200:340,cbLL,cb);
 const bg_=g(uid+'b',90,lt6(cb,.46),cbL);
 let body='',head='',face='',limbs='',back='';
 const bodyR=9.5+R()*3;
 const quad=arc==='beast';
 const tall=R()<.34, wide=!tall&&R()<.3;
 const wMul=wide?1.32:(tall?0.84:1), hMul=tall?1.42:(wide?0.82:1);
 const headR=(quad?8.6:9.0+R()*2.2)*(tall?0.92:1);
 const legW=bodyR*0.4;
 let hipY=-bodyR*1.02*hMul, headY, headX;
 if(quad){
  hipY=-bodyR*0.98;
  body+=ell6({cx:0,cy:-bodyR*1.05,rx:bodyR*1.55,ry:bodyR*0.92,fill:tg,stroke:ink,sw:1.7});
  body+=ell6({cx:-bodyR*0.1,cy:-bodyR*0.75,rx:bodyR*0.85,ry:bodyR*0.6,fill:bg_,op:.9});
  headX=bodyR*1.55;headY=-bodyR*1.5;
  head+=ell6({cx:headX,cy:headY,rx:headR,ry:headR*0.88,fill:hg,stroke:ink,sw:1.6});
  head+=ell6({cx:headX+headR*0.72,cy:headY+headR*0.34,rx:headR*0.5,ry:headR*0.36,fill:hg,stroke:ink,sw:1.2});
  head+=ell6({cx:headX+headR*1.02,cy:headY+headR*0.42,rx:headR*0.09,ry:headR*0.07,fill:'#241C16'});
  const eh=headR*1.15;
  head+='<path d="M '+(headX-headR*0.55).toFixed(1)+' '+(headY-headR*0.6).toFixed(1)+' Q '+(headX-headR*0.9).toFixed(1)+' '+(headY-headR*0.6-eh).toFixed(1)+' '+(headX-headR*0.05).toFixed(1)+' '+(headY-headR*0.72).toFixed(1)+' Z" fill="'+hg+'" stroke="'+ink+'" stroke-width="1.3"/>';
  /* 4 legs: far pair darker, near pair lit */
  for(const sgn of [-1,1]){const fx2=sgn*bodyR*1.15;
   limbs+='<path d="M '+fx2.toFixed(1)+' '+(-bodyR*1.15).toFixed(1)+' L '+fx2.toFixed(1)+' '+(-legW*0.55).toFixed(1)+'" stroke="'+cbD+'" stroke-width="'+(legW*1.6).toFixed(1)+'" stroke-linecap="round"/>';
   limbs+=ell6({cx:fx2,cy:-legW*0.55,rx:legW*1.1,ry:legW*0.62,fill:cbD,stroke:ink,sw:1.1});}
  for(const sgn of [-1,1]){const fx2=sgn*bodyR*0.8;
   limbs+='<path d="M '+fx2.toFixed(1)+' '+(-bodyR*1.1).toFixed(1)+' L '+(fx2+L*1.2).toFixed(1)+' '+(-legW*0.55).toFixed(1)+'" stroke="'+(sgn===L?cbL:cb)+'" stroke-width="'+(legW*1.7).toFixed(1)+'" stroke-linecap="round"/>';
   limbs+=ell6({cx:fx2+L*1.2,cy:-legW*0.55,rx:legW*1.15,ry:legW*0.66,fill:sgn===L?cbL:cb,stroke:ink,sw:1.2});}
  /* tail up from rear */
  const ty=-bodyR*1.25;
  back+='<path d="M '+(-bodyR*1.5).toFixed(1)+' '+ty.toFixed(1)+' C '+(-bodyR*2.3)+' '+(ty-bodyR*0.8)+' '+(-bodyR*2.0)+' '+(ty-bodyR*2.0)+' '+(-bodyR*2.6).toFixed(1)+' '+(ty-bodyR*2.4).toFixed(1)+' C '+(-bodyR*2.15)+' '+(ty-bodyR*1.9)+' '+(-bodyR*2.05)+' '+(ty-bodyR*1.1)+' '+(-bodyR*1.45).toFixed(1)+' '+(ty-bodyR*0.45).toFixed(1)+' Z" fill="'+g(uid+'tl',260,cbL,cbDD)+'" stroke="'+ink+'" stroke-width="1.3"/>';
 }else if(arc==='serpent'){
  const segs=[];for(let i=0;i<5;i++){const t=i/4;segs.push([Math.sin(t*2.6+R()*1.4)*(6+t*7),-t*36]);}
  for(let i=segs.length-1;i>=0;i--){const r=9.5-i*1.35;
   body+=ell6({cx:segs[i][0],cy:segs[i][1],rx:r*1.18,ry:r,fill:i<2?tg:hg,stroke:ink,sw:1.5});
   body+=ell6({cx:segs[i][0],cy:segs[i][1]-r*0.3,rx:r*0.8,ry:r*0.28,fill:bg_,op:.75});}
  headX=segs[0][0];headY=segs[0][1]-headR*0.75;
  head+=ell6({cx:headX,cy:headY,rx:headR*1.08,ry:headR*0.95,fill:hg,stroke:ink,sw:1.6});
 }else if(arc==='golem'){
  const gw=bodyR*1.15*wMul,gh=bodyR*1.15*hMul;
  body+='<rect x="'+(-gw).toFixed(1)+'" y="'+(hipY-gh*0.9).toFixed(1)+'" width="'+(gw*2).toFixed(1)+'" height="'+(gh*1.55).toFixed(1)+'" rx="2.5" fill="'+tg+'" stroke="'+ink+'" stroke-width="1.8"/>';
  body+='<rect x="'+(-gw*0.5).toFixed(1)+'" y="'+(hipY-gh*0.5).toFixed(1)+'" width="'+(gw).toFixed(1)+'" height="'+(gh*0.75).toFixed(1)+'" rx="1" fill="none" stroke="'+cbDD+'" stroke-width="0.8" opacity=".6"/>';
  for(let i=0;i<3;i++)body+='<circle cx="'+((R()*2-1)*gw*0.6).toFixed(1)+'" cy="'+(hipY-gh*0.8+R()*gh).toFixed(1)+'" r="0.7" fill="'+ac+'" opacity=".8"/>';
  headY=hipY-gh*0.9-headR*0.72;headX=0;
  head+='<rect x="'+(headX-headR*0.85).toFixed(1)+'" y="'+(headY-headR*0.7).toFixed(1)+'" width="'+(headR*1.7).toFixed(1)+'" height="'+(headR*1.35).toFixed(1)+'" rx="2" fill="'+hg+'" stroke="'+ink+'" stroke-width="1.6"/>';
 }else{
  const w=bodyR*1.06*wMul,h=bodyR*1.28*hMul;
  body+='<path d="M '+(-w).toFixed(1)+' '+(-h*0.32).toFixed(1)+' C '+(-w*1.04).toFixed(1)+' '+(-h*1.05).toFixed(1)+' '+(w*1.04).toFixed(1)+' '+(-h*1.05).toFixed(1)+' '+w.toFixed(1)+' '+(-h*0.32).toFixed(1)+' C '+(w*0.98).toFixed(1)+' '+(h*0.10).toFixed(1)+' '+(-w*0.98).toFixed(1)+' '+(h*0.10).toFixed(1)+' '+(-w).toFixed(1)+' '+(-h*0.32).toFixed(1)+' Z" fill="'+tg+'" stroke="'+ink+'" stroke-width="1.7"/>';
  headY=hipY-headR*1.0;headX=(R()*6-3)*0.4;
  head+=ell6({cx:headX,cy:headY,rx:headR,ry:headR*0.94,fill:hg,stroke:ink,sw:1.7});
  body+=ell6({cx:headX*0.4,cy:hipY+bodyR*0.14*hMul,rx:w*0.58,ry:h*0.5,fill:bg_,op:.92,extra:' stroke="'+cbD+'" stroke-width=".8"'});
 }
 if(arc!=='serpent'&&!quad){
  const eT=(def.si*5)%4;
  if(eT===0&&arc!=='golem'){
   const eh=headR*(0.85+R()*0.7);
   head+='<path d="M '+(headX-headR*0.72).toFixed(1)+' '+(headY-headR*0.62).toFixed(1)+' Q '+(headX-headR*1.05).toFixed(1)+' '+(headY-headR-eh).toFixed(1)+' '+(headX-headR*0.28).toFixed(1)+' '+(headY-headR*0.95).toFixed(1)+' Z" fill="'+hg+'" stroke="'+ink+'" stroke-width="1.3"/>';
   head+='<path d="M '+(headX+headR*0.72).toFixed(1)+' '+(headY-headR*0.62).toFixed(1)+' Q '+(headX+headR*1.05).toFixed(1)+' '+(headY-headR-eh).toFixed(1)+' '+(headX+headR*0.28).toFixed(1)+' '+(headY-headR*0.95).toFixed(1)+' Z" fill="'+hg+'" stroke="'+ink+'" stroke-width="1.3"/>';
   head+=ell6({cx:headX-headR*0.62,cy:headY-headR*0.82,rx:headR*0.2,ry:headR*0.3,fill:mix6(cb,'#F2B8C8',.5),op:.85});
  }else if(eT===1){
   head+='<path d="M '+(headX-headR*0.55).toFixed(1)+' '+(headY-headR*0.85).toFixed(1)+' L '+(headX-headR*0.85).toFixed(1)+' '+(headY-headR*1.75).toFixed(1)+' L '+(headX-headR*0.2).toFixed(1)+' '+(headY-headR*0.95).toFixed(1)+' Z" fill="'+g(uid+'h1',300,ac,dk6(ac,.35))+'" stroke="'+ink+'" stroke-width="1.2"/>';
   head+='<path d="M '+(headX+headR*0.55).toFixed(1)+' '+(headY-headR*0.85).toFixed(1)+' L '+(headX+headR*0.85).toFixed(1)+' '+(headY-headR*1.75).toFixed(1)+' L '+(headX+headR*0.2).toFixed(1)+' '+(headY-headR*0.95).toFixed(1)+' Z" fill="'+g(uid+'h2',60,ac,dk6(ac,.35))+'" stroke="'+ink+'" stroke-width="1.2"/>';
  }
 }
 if(arc==='floater'){
  back+='<path d="M '+(headX-headR*1.05).toFixed(1)+' '+(headY+headR*0.25).toFixed(1)+' Q '+(headX-bodyR*1.7)+' '+(headY+bodyR*1.5)+' '+(headX-2)+' '+(hipY+bodyR*0.9)+' Q '+(headX+bodyR*1.7)+' '+(headY+bodyR*1.6)+' '+(headX+headR*1.05).toFixed(1)+' '+(headY+headR*0.25).toFixed(1)+' Z" fill="'+g(uid+'wk',90,mix6(cb,'#FFFFFF',.18),mix6(cbL,'#FFFFFF',.34))+'" stroke="'+ink+'" stroke-width="1.3" opacity=".94"/>';
 }
 if(arc==='avian'||(arc==='floater'&&def.si%3===0)){
  const wy=headY+bodyR*0.5,ww=bodyR*1.75;
  back+='<path d="M '+(headX-2)+' '+wy.toFixed(1)+' q '+(-ww)+' '+(-bodyR*1.15)+' '+(-ww*1.2)+' '+(bodyR*0.45).toFixed(1)+' q '+(ww*0.5)+' '+(bodyR*0.42).toFixed(1)+' '+(ww*1.2)+' '+(-bodyR*0.45).toFixed(1)+' Z" fill="'+g(uid+'w1',L<0?160:20,lt6(ac,.28),dk6(ac,.3))+'" stroke="'+ink+'" stroke-width="1.3"/>';
  back+='<path d="M '+(headX+2)+' '+wy.toFixed(1)+' q '+ww+' '+(-bodyR*1.15)+' '+(ww*1.2)+' '+(bodyR*0.45).toFixed(1)+' q '+(-ww*0.5)+' '+(bodyR*0.42).toFixed(1)+' '+(-ww*1.2)+' '+(-bodyR*0.45).toFixed(1)+' Z" fill="'+g(uid+'w2',L<0?200:340,lt6(ac,.28),dk6(ac,.3))+'" stroke="'+ink+'" stroke-width="1.3"/>';
 }
 if(arc==='imp'&&!quad){
  const tx=0,ty=hipY+bodyR*0.1;
  const tdir=R()<.5?-1:1;
  back+='<path d="M '+(tdir*bodyR*0.8).toFixed(1)+' '+ty.toFixed(1)+' C '+(tdir*(bodyR+2.4))+' '+(ty-bodyR*0.9)+' '+(tdir*(bodyR+0.6))+' '+(ty-bodyR*1.7)+' '+(tdir*(bodyR*1.9)).toFixed(1)+' '+(ty-bodyR*2.1).toFixed(1)+' C '+(tdir*(bodyR+0.4))+' '+(ty-bodyR*1.4)+' '+(tdir*(bodyR-0.6))+' '+(ty-bodyR*0.7)+' '+(tdir*bodyR*0.55).toFixed(1)+' '+(ty+bodyR*0.15).toFixed(1)+' Z" fill="'+g(uid+'tl',tdir<0?260:80,cbL,cbDD)+'" stroke="'+ink+'" stroke-width="1.3"/>';
 }
 /* markings */
 const mn=(def.si*11)%4;
 if(mn===0){for(let i=0;i<3;i++){body+=ell6({cx:(R()*2-1)*bodyR*0.7,cy:hipY+bodyR*(R()*0.8-0.5),rx:bodyR*0.15,ry:bodyR*0.11,fill:cbDD,op:.55});}}
 else if(mn===1){for(let i=0;i<2;i++){const y=hipY+bodyR*(i*0.5-0.45);body+='<path d="M '+(-bodyR*0.9)+' '+y.toFixed(1)+' q '+(bodyR*0.9)+' '+(R()*4-2)+' '+(bodyR*1.8)+' 0" fill="none" stroke="'+cbDD+'" stroke-width="1.4" opacity=".4"/>';}}
 /* ===== face ===== */
 const ey=headY+headR*0.06, ex=headR*0.5, er=headR*(0.19+R()*0.06);
 const fierce=(def.si*13)%3===0;
 const cyc=arc==='floater'&&(def.si%5)===0;
 const eyes=cyc?[0]:[-1,1];
 for(const sgn of eyes){
  const cx=headX+sgn*ex;
  face+=ell6({cx:cx,cy:ey,rx:er*1.28,ry:er*1.52,fill:'#FBF6EA',stroke:ink,sw:1.05});
  face+='<circle cx="'+(cx+L*er*0.2).toFixed(2)+'" cy="'+(ey+er*0.18).toFixed(2)+'" r="'+(er*0.8).toFixed(2)+'" fill="'+mix6(ac,'#241C16',.3)+'"/>';
  face+='<circle cx="'+(cx+L*er*0.2).toFixed(2)+'" cy="'+(ey+er*0.18).toFixed(2)+'" r="'+(er*0.42).toFixed(2)+'" fill="#1A140E"/>';
  face+='<circle cx="'+(cx-er*0.32+L*er*0.06).toFixed(2)+'" cy="'+(ey-er*0.48).toFixed(2)+'" r="'+(er*0.27).toFixed(2)+'" fill="#FFFFFF"/>';
  face+='<circle cx="'+(cx+er*0.3+L*er*0.3).toFixed(2)+'" cy="'+(ey+er*0.52).toFixed(2)+'" r="'+(er*0.12).toFixed(2)+'" fill="#FFFFFF" opacity=".8"/>';
  if(fierce)face+='<path d="M '+(cx-er*1.15).toFixed(1)+' '+(ey-er*1.75).toFixed(1)+' q '+(er*1.15)+' '+(-er*0.9*sgn*L)+' '+(er*2.3).toFixed(1)+' '+(er*0.55*sgn*L).toFixed(1)+'" fill="none" stroke="'+ink+'" stroke-width="1.2" stroke-linecap="round"/>';
 }
 /* nose + mouth */
 const my=ey+er*2.2;
 face+=ell6({cx:headX+L*1.2,cy:my-er*0.75,rx:er*0.2,ry:er*0.15,fill:dk6(cb,.42)});
 const mT=(def.si*17)%3;
 if(mT===0)face+='<path d="M '+(headX-er*0.8).toFixed(1)+' '+my.toFixed(1)+' q '+(er*0.8)+' '+(er*0.75)+' '+(er*1.6).toFixed(1)+' 0" fill="none" stroke="'+ink+'" stroke-width="1.3" stroke-linecap="round"/>';
 else if(mT===1)face+='<path d="M '+(headX-er*0.9).toFixed(1)+' '+(my-er*0.3).toFixed(1)+' q '+(er*0.9)+' '+(er*1.45)+' '+(er*1.8).toFixed(1)+' 0 Z" fill="'+mix6('#C94F38','#241C16',.35)+'" stroke="'+ink+'" stroke-width="1.1"/>'+'<path d="M '+(headX-er*0.5).toFixed(1)+' '+(my+er*0.1).toFixed(1)+' L '+(headX-er*0.2).toFixed(1)+' '+(my+er*0.55).toFixed(1)+' L '+(headX+er*0.1).toFixed(1)+' '+(my+er*0.1).toFixed(1)+' Z" fill="#FBF6EA"/>';
 else face+='<path d="M '+(headX-er*0.7).toFixed(1)+' '+my.toFixed(1)+' L '+(headX-er*0.2).toFixed(1)+' '+(my+er*0.38).toFixed(1)+' L '+(headX+er*0.3).toFixed(1)+' '+my.toFixed(1)+' L '+(headX+er*0.7).toFixed(1)+' '+(my+er*0.32).toFixed(1)+'" fill="none" stroke="'+ink+'" stroke-width="1.3" stroke-linecap="round"/>';
 if(!fierce)face+=ell6({cx:headX-ex-er*0.95,cy:ey+er*1.25,rx:er*0.5,ry:er*0.3,fill:'#E88A7A',op:.32});
 /* ===== limbs (biped types) ===== */
 if(!quad&&arc!=='serpent'){
  const lspread=bodyR*0.52*wMul;
  for(const sgn of [-1,1]){
   const lc=sgn===L?cbL:cb;
   limbs+='<path d="M '+(sgn*lspread).toFixed(1)+' '+(hipY+bodyR*0.4).toFixed(1)+' L '+(sgn*(lspread+(R()*1.4-0.7))).toFixed(1)+' '+(-legW*0.55).toFixed(1)+'" stroke="'+lc+'" stroke-width="'+(legW*1.75).toFixed(1)+'" stroke-linecap="round"/>';
   limbs+=ell6({cx:sgn*(lspread+0.4),cy:-legW*0.52,rx:legW*1.15,ry:legW*0.68,fill:lc,stroke:ink,sw:1.2});
  }
  const aT=(def.si*19)%3, ay=hipY-bodyR*0.18*hMul, ash=bodyR*0.78*wMul;
  for(const sgn of [-1,1]){
   const acol=sgn===L?cbL:cbD;
   let x2,y2;
   if(aT===0){x2=sgn*ash*1.3;y2=ay+bodyR*0.8;}
   else if(aT===1){x2=sgn*ash*1.05;y2=ay-bodyR*0.6;}
   else {x2=sgn*ash*1.35;y2=ay+bodyR*0.4;}
   limbs+='<path d="M '+(sgn*bodyR*0.8*wMul).toFixed(1)+' '+ay.toFixed(1)+' Q '+(sgn*ash*1.2).toFixed(1)+' '+(ay+bodyR*0.12).toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'" fill="none" stroke="'+acol+'" stroke-width="'+(legW*1.55).toFixed(1)+'" stroke-linecap="round"/>';
   limbs+=ell6({cx:x2,cy:y2,rx:legW*0.8,ry:legW*0.64,fill:sgn===L?cbLL:cb,stroke:ink,sw:1.1});
  }
 }
 const topY=headY-headR*(arc==='floater'?1.15:2.0);
 return {svg:'<g>'+back+body+limbs+head+face+'</g>',h:(-topY),defs:defs,L:L,cb:cb,headX:headX,headY:headY,headR:headR};
}

/* ---- scene props (shaded, layered) ---- */
function shelf6(x,y,w,h,cols,R){
 let o='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="1.2" fill="'+mix6(cols[3],'#000',.22)+'"/>';
 const rows=h/3;
 for(let r=0;r<3;r++){const yy=y+r*rows+rows*0.18;
  o+='<rect x="'+(x+0.8).toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+(w-1.6).toFixed(1)+'" height="'+(rows*0.62).toFixed(1)+'" fill="'+mix6('#3A3026','#000',.05)+'" opacity=".92"/>';
  let cx=x+1.6;
  while(cx<x+w-2){const bw=1+R()*1.6,bh=rows*0.56,c=mix6([cols[2],cols[4],cols[1]][(R()*3)|0],'#000',R()*0.3);
   o+='<rect x="'+cx.toFixed(1)+'" y="'+(yy+rows*0.62-bh).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="0.4" fill="'+c+'" opacity=".92"/>';
   if(R()<.3)o+='<rect x="'+cx.toFixed(1)+'" y="'+(yy+rows*0.62-bh).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="0.8" fill="#FFF6DF" opacity=".3"/>';
   cx+=bw+0.35;}
  o+='<rect x="'+(x+0.8).toFixed(1)+'" y="'+(yy+rows*0.62).toFixed(1)+'" width="'+(w-1.6).toFixed(1)+'" height="0.8" fill="'+mix6(cols[4],'#FFF6DF',.25)+'"/>';}
 return o;
}
function cab6(x,y,ac,R){
 const w=9+R()*3,h=20+R()*4;
 let o='<rect x="'+x.toFixed(1)+'" y="'+(y-h).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="1.5" fill="'+mix6('#3A3452','#FFF6DF',.06)+'"/>';
 o+='<rect x="'+(x+1.3).toFixed(1)+'" y="'+(y-h+2).toFixed(1)+'" width="'+(w-2.6).toFixed(1)+'" height="'+(h*0.42).toFixed(1)+'" rx="1" fill="'+mix6(ac,'#FFFFFF',.25)+'" opacity=".92"/>';
 o+='<rect x="'+(x+1.3).toFixed(1)+'" y="'+(y-h+2).toFixed(1)+'" width="'+(w-2.6).toFixed(1)+'" height="'+(h*0.42).toFixed(1)+'" rx="1" fill="url(#scrg6)" opacity=".5"/>';
 o+='<rect x="'+(x+1.6).toFixed(1)+'" y="'+(y-h*0.48).toFixed(1)+'" width="'+(w-3.2).toFixed(1)+'" height="'+(h*0.2).toFixed(1)+'" rx="0.8" fill="'+mix6('#3A3430','#000',.2)+'"/>';
 for(let i=0;i<3;i++)o+='<circle cx="'+(x+2.6+i*2.2).toFixed(1)+'" cy="'+(y-h*0.38).toFixed(1)+'" r="0.7" fill="'+(R()<.5?ac:'#E8C84A')+'" opacity=".9"/>';
 o+='<rect x="'+x.toFixed(1)+'" y="'+(y-h).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="1.5" fill="none" stroke="#0D0A08" stroke-width="0.8"/>';
 return o;
}
function booth6(x,y,c,R){
 let o='<rect x="'+x.toFixed(1)+'" y="'+(y-13).toFixed(1)+'" width="10" height="13" rx="1.5" fill="'+mix6(c[2],'#000',.25)+'"/>';
 o+='<rect x="'+(x-2).toFixed(1)+'" y="'+(y-4.5).toFixed(1)+'" width="14" height="4.5" rx="1.5" fill="'+mix6(c[2],'#000',.05)+'"/>';
 o+='<rect x="'+x.toFixed(1)+'" y="'+(y-13).toFixed(1)+'" width="10" height="13" rx="1.5" fill="none" stroke="#0D0A08" stroke-width="0.7"/>';
 o+='<rect x="'+(x+11).toFixed(1)+'" y="'+(y-6).toFixed(1)+'" width="7" height="6" rx="1" fill="'+mix6(c[4],'#FFF6DF',.2)+'"/>';
 return o;
}
function crate6(x,y,c,R){
 let o='<path d="M '+(x-1).toFixed(1)+' '+y.toFixed(1)+' L '+(x+1).toFixed(1)+' '+(y-7).toFixed(1)+' L '+(x+13).toFixed(1)+' '+(y-7).toFixed(1)+' L '+(x+15).toFixed(1)+' '+y.toFixed(1)+' Z" fill="'+mix6(c[3],'#000',.3)+'"/>';
 for(let i=0;i<4;i++){const rx=x+1.5+i*3.2,ry=y-7-R()*1.5,hh=5+R()*2;
  o+='<rect x="'+rx.toFixed(1)+'" y="'+ry.toFixed(1)+'" width="2.6" height="'+hh.toFixed(1)+'" rx="0.3" fill="'+mix6([c[2],c[1],c[0]][(R()*3)|0],'#000',R()*0.25)+'" transform="rotate('+((R()*8-4)).toFixed(1)+' '+rx.toFixed(1)+' '+ry.toFixed(1)+')"/>';}
 o+='<path d="M '+(x-1).toFixed(1)+' '+y.toFixed(1)+' L '+(x+1).toFixed(1)+' '+(y-7).toFixed(1)+' L '+(x+13).toFixed(1)+' '+(y-7).toFixed(1)+' L '+(x+15).toFixed(1)+' '+y.toFixed(1)+' Z" fill="none" stroke="#0D0A08" stroke-width="0.8"/>';
 return o;
}
function speaker6(x,y,c,R){
 let o='<rect x="'+x.toFixed(1)+'" y="'+(y-16).toFixed(1)+'" width="8" height="16" rx="1" fill="'+mix6('#241C16','#000',.2)+'"/>';
 o+='<circle cx="'+(x+4).toFixed(1)+'" cy="'+(y-11).toFixed(1)+'" r="2.6" fill="'+mix6(c[4],'#FFF6DF',.15)+'"/><circle cx="'+(x+4).toFixed(1)+'" cy="'+(y-11).toFixed(1)+'" r="1.1" fill="#0D0A08"/>';
 o+='<circle cx="'+(x+4).toFixed(1)+'" cy="'+(y-4.5).toFixed(1)+'" r="1.7" fill="'+mix6(c[4],'#FFF6DF',.15)+'"/><circle cx="'+(x+4).toFixed(1)+'" cy="'+(y-4.5).toFixed(1)+'" r="0.7" fill="#0D0A08"/>';
 return o;
}
function pendant6(x,y,c,i){
 return '<line x1="'+x.toFixed(1)+'" y1="0" x2="'+x.toFixed(1)+'" y2="'+(y-4).toFixed(1)+'" stroke="#241C16" stroke-width="0.6"/>'+
 '<path d="M '+(x-3).toFixed(1)+' '+y.toFixed(1)+' L '+(x+3).toFixed(1)+' '+y.toFixed(1)+' L '+(x+2).toFixed(1)+' '+(y-4).toFixed(1)+' L '+(x-2).toFixed(1)+' '+(y-4).toFixed(1)+' Z" fill="'+mix6(c[2],'#000',.35)+'"/>'+
 '<circle cx="'+x.toFixed(1)+'" cy="'+(y+1.2).toFixed(1)+'" r="1.4" fill="#FFE8A8" opacity=".95"/>'+
 '<circle cx="'+x.toFixed(1)+'" cy="'+(y+1.2).toFixed(1)+'" r="3.4" fill="#FFE8A8" opacity=".18"/>';
}
function window6(x,y,w,h,c,R){
 let o='<rect x="'+x.toFixed(1)+'" y="'+(y-h).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="1" fill="'+mix6(c[1],'#FFF6DF',.35)+'"/>';
 for(let i=0;i<10;i++)o+='<circle cx="'+(x+2+R()*(w-4)).toFixed(1)+'" cy="'+(y-h+3+R()*(h-6)).toFixed(1)+'" r="'+(0.4+R()*0.7).toFixed(1)+'" fill="#FFE8A8" opacity="'+(0.3+R()*0.5).toFixed(2)+'"/>';
 o+='<rect x="'+(x+w/2-0.4).toFixed(1)+'" y="'+(y-h).toFixed(1)+'" width="0.8" height="'+h.toFixed(1)+'" fill="'+mix6(c[3],'#000',.4)+'"/>';
 o+='<rect x="'+x.toFixed(1)+'" y="'+(y-h/2-0.4).toFixed(1)+'" width="'+w.toFixed(1)+'" height="0.8" fill="'+mix6(c[3],'#000',.4)+'"/>';
 o+='<rect x="'+x.toFixed(1)+'" y="'+(y-h).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="1" fill="none" stroke="'+mix6(c[3],'#000',.5)+'" stroke-width="1.1"/>';
 return o;
}
function case6(x,y,c,R){
 let o='<rect x="'+x.toFixed(1)+'" y="'+(y-8).toFixed(1)+'" width="16" height="8" rx="1" fill="'+mix6(c[1],'#FFF6DF',.4)+'" opacity=".9"/>';
 for(let i=0;i<4;i++){const dx=x+2.5+i*3.6;
  o+='<circle cx="'+dx.toFixed(1)+'" cy="'+(y-4).toFixed(1)+'" r="1.7" fill="'+mix6(c[2],'#000',i*0.1)+'"/><circle cx="'+dx.toFixed(1)+'" cy="'+(y-4).toFixed(1)+'" r="0.6" fill="'+mix6(c[3],'#FFF6DF',.3)+'"/>';}
 o+='<rect x="'+x.toFixed(1)+'" y="'+(y-8).toFixed(1)+'" width="16" height="8" rx="1" fill="none" stroke="'+mix6(c[3],'#000',.5)+'" stroke-width="0.9"/>';
 return o;
}
function neon6(x,y,c,R){
 const k=(R()*3)|0;let d='';
 if(k===0)d='M '+x.toFixed(1)+' '+(y-6).toFixed(1)+' L '+x.toFixed(1)+' '+y.toFixed(1)+' M '+(x-3).toFixed(1)+' '+(y-3).toFixed(1)+' L '+(x+3).toFixed(1)+' '+(y-3).toFixed(1);
 else if(k===1)d='M '+(x-4).toFixed(1)+' '+y.toFixed(1)+' L '+x.toFixed(1)+' '+(y-6).toFixed(1)+' L '+(x+4).toFixed(1)+' '+y.toFixed(1);
 else d='M '+(x-4).toFixed(1)+' '+(y-2).toFixed(1)+' q 2 -5 4 0 q 2 5 4 0';
 return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="1.4" stroke-linecap="round" opacity=".95"/>'+
 '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" opacity=".28" filter="url(#nng6)"/>';
}
function checker6(c,y0,R){
 let o='';const s=5;
 for(let r=0;r<11;r++){const y=y0+r*s*(1+r*0.045);
  for(let i=0;i<10;i++){const x=-10+i*s*1.4+ (r%2)*s*0.7;
   if((i+r)%2===0)o+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(s*1.4).toFixed(1)+'" height="'+(s*(1+r*0.05)).toFixed(1)+'" fill="'+mix6(c,'#000',.12)+'" opacity="'+(0.25+r*0.03).toFixed(2)+'"/>';}}
 return o;
}
function planks6(c,y0,R){
 let o='';for(let i=0;i<7;i++){const y=y0+4+i*7.2;
 o+='<rect x="0" y="'+y.toFixed(1)+'" width="100" height="'+(6.4).toFixed(1)+'" fill="'+mix6(c,'#000',(i%2)*0.12)+'" opacity=".5"/>';
 o+='<line x1="0" y1="'+y.toFixed(1)+'" x2="100" y2="'+y.toFixed(1)+'" stroke="#241C16" stroke-width="0.5" opacity=".3"/>';}
 for(let i=0;i<5;i++){const x=R()*100;o+='<line x1="'+x.toFixed(1)+'" y1="'+y0.toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="140" stroke="#241C16" stroke-width="0.4" opacity=".18"/>';}
 return o;
}
/* ---- scene: layered depth per faction ---- */
function SC6(fa,R,P,uid,L,prem){
 const c=P;let defs='',o='';
 defs+='<linearGradient id="sg'+uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="0.72" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+mix6(c[1],c[3],0.4)+'"/></linearGradient>';
 defs+='<linearGradient id="fl'+uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix6(c[3],'#FFF6DF',0.16)+'"/><stop offset="1" stop-color="'+c[4]+'"/></linearGradient>';
 defs+='<filter id="blr'+uid+'" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.1"/></filter>';
 defs+='<radialGradient id="hg'+uid+'" cx="0.5" cy="0.55" r="0.6"><stop offset="0" stop-color="'+mix6(c[2],'#FFF6DF',.35)+'" stop-opacity="'+(prem?0.5:0.32)+'"/><stop offset="1" stop-color="'+c[2]+'" stop-opacity="0"/></radialGradient>';
 defs+='<linearGradient id="scrg6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>';
 defs+='<filter id="nng6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6"/></filter>';
 o+='<rect width="100" height="140" fill="url(#sg'+uid+')"/>';
 o+='<ellipse cx="50" cy="88" rx="55" ry="26" fill="url(#hg'+uid+')"/>';
 /* far layer: blurred silhouettes */
 let far='';
 if(fa==='BS'||fa==='RS')far='<rect x="-4" y="18" width="108" height="70" fill="'+mix6(c[3],'#000',.35)+'"/>';
 else if(fa==='AC')far='<rect x="-4" y="10" width="108" height="80" fill="'+mix6(c[0],'#000',.4)+'"/>';
 else if(fa==='FM')far='<rect x="-4" y="26" width="108" height="62" fill="'+mix6(c[3],'#000',.3)+'"/>';
 else far='<rect x="-4" y="22" width="108" height="66" fill="'+mix6(c[3],'#000',.32)+'"/>';
 o+='<g filter="url(#blr'+uid+')" opacity=".42">'+far+'</g>';
 /* floor */
 o+='<rect x="0" y="88" width="100" height="52" fill="url(#fl'+uid+')"/>';
 const hor=88;
 /* mid props per faction */
 const mids=[];
 if(fa==='FM'){o+='<path d="M -2 0 H 102 V 12 Q 102 16 97 16 L 97 13 H 3 L 3 16 Q -2 16 -2 12 Z" fill="'+mix6(c[2],'#000',.2)+'"/>';
  for(let i=0;i<7;i++)o+='<path d="M '+(i*15-1)+' 13 v 4 a 3 3 0 0 0 6 0 v -4 Z" fill="'+(i%2?mix6(c[2],'#FFF6DF',.15):mix6(c[1],'#000',.2))+'"/>';
  o+=shelf6(0,30,26,26,c,R)+shelf6(74,30,26,26,c,R);
  o+=crate6(4,86,c,R)+crate6(72,86,c,R);
  o+=pendant6(30,26,c)+pendant6(70,26,c);
 }
 else if(fa==='BS'){o+=shelf6(-4,16,30,72,c,R)+shelf6(74,16,30,72,c,R);
  o+='<line x1="50" y1="18" x2="44" y2="88" stroke="'+mix6(c[3],'#000',.4)+'" stroke-width="1.6"/>';
  o+='<line x1="56" y1="18" x2="56" y2="88" stroke="'+mix6(c[3],'#000',.4)+'" stroke-width="1"/>';
  o+=pendant6(50,20,c);
 }
 else if(fa==='AC'){o+=cab6(4,88,c[2],R)+cab6(78,88,c[2],R);
  o+=neon6(20,14,mix6(c[2],'#FFF6DF',.3),R)+neon6(80,12,mix6(c[2],'#FFF6DF',.3),R);
  for(let i=0;i<6;i++){const y=hor+4+i*7;o+='<line x1="-4" y1="'+y.toFixed(1)+'" x2="104" y2="'+y.toFixed(1)+'" stroke="'+mix6(c[2],'#000',.2)+'" stroke-width="0.5" opacity="'+(0.35-i*0.045).toFixed(2)+'"/>';}
  for(let i=0;i<7;i++){const x=-6+i*18;o+='<line x1="'+(50+(x-50)*0.3).toFixed(1)+'" y1="'+hor.toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="140" stroke="'+mix6(c[2],'#000',.2)+'" stroke-width="0.5" opacity=".3"/>';}
 }
 else if(fa==='DI'){o+=window6(2,44,22,26,c,R)+window6(76,44,22,26,c,R);
  o+=booth6(10,86,c,R)+booth6(68,86,c,R);
  o+=pendant6(34,22,c)+pendant6(66,22,c);
  o+=checker6(c[4],hor,R);
 }
 else if(fa==='RS'){o+=shelf6(-4,20,26,60,c,R)+shelf6(78,20,26,60,c,R);
  o+=crate6(3,88,c,R)+speaker6(78,88,c,R);
  o+=pendant6(50,24,c);
 }
 else {o+=case6(6,80,c,R)+case6(74,80,c,R);
  o+='<rect x="-2" y="84" width="104" height="5" rx="1" fill="'+mix6(c[3],'#000',.3)+'"/>';
  o+=pendant6(30,24,c)+pendant6(70,24,c);
  o+=checker6(c[4],hor,R);
 }
 /* floor sheen toward creature */
 o+='<ellipse cx="50" cy="100" rx="34" ry="7" fill="'+mix6(c[3],'#FFF6DF',.3)+'" opacity=".25"/>';
 return {svg:o,defs:defs};
}
/* ---- CARD6: full card art (replaces cardArt body) ---- */
function CARD6(def,inst,opts){
 const R=mulberry(def.si*7919+((inst?inst.n:7)*97));
 const pal=FPAL6[def.fa]||FPAL6.FM;
 const pb=pal[(def.si)%pal.length];
 const P=[pb[0],pb[1],pb[2],pb[3],pb[4]];
 const fin=inst?inst.f:'BASE';
 const rar=def.r||'C', rc=RARC[rar]||'#1E1B16';
 const prem=rar==='E'||rar==='L'||['PRISM','GOLD','NEON','LIM'].includes(fin);
 const uid=def.si*8+{BASE:0,FOIL:1,HOLO:2,PRISM:3,GOLD:4,SKETCH:5,NEON:6,LIM:7}[fin];
 const c6=CRE6(def,R,P,def.fa);
 const L=c6.L;
 const sc=SC6(def.fa,R,P,uid,L,prem);
 const k=Math.min((prem?66:60),64)/c6.h;
 const dx=(R()*4-2), zoom=(1.03+((def.si*29)%100)/100*0.1).toFixed(3);
 const mir=(def.si%2)?' translate(100 0) scale(-1 1)':'';
 let body=sc.svg+light5(uid,R,P,prem);
 body+='<g transform="translate('+(50+dx).toFixed(1)+' 100) scale('+k.toFixed(3)+')">'+c6.svg+'</g>';
 /* ground shadow */
 const shw=c6.headR*k*1.9;
 body+='<ellipse cx="'+(50+dx).toFixed(1)+'" cy="100.6" rx="'+shw.toFixed(1)+'" ry="'+(shw*0.24).toFixed(1)+'" fill="#241C16" opacity=".30"/>';
 body+='<ellipse cx="'+(50+dx).toFixed(1)+'" cy="100.4" rx="'+(shw*0.6).toFixed(1)+'" ry="'+(shw*0.15).toFixed(1)+'" fill="#241C16" opacity=".28"/>';
 /* rim sparkles for premium */
 if(prem){for(let i=0;i<4;i++){const sx=50+dx+(R()*36-18),sy=45+R()*38,ss=1+R()*1.4;
  body+=star5(sx.toFixed(1),sy.toFixed(1),ss.toFixed(1),'#FFF3D0',(0.25+R()*0.4).toFixed(2));}}
 let dots='';for(let i=0;i<28;i++)dots+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(4+R()*132).toFixed(1)+'" r="'+(0.4+R()*.9).toFixed(2)+'" fill="#241C16" opacity="'+(.03+R()*.07).toFixed(2)+'"/>';
 const fxl=finishFx(inst.f,def,uid,R);
 const fx=rarityFx3(def,uid,rc,R);
 const frame=frame3(rar,rc,'#1E1B16',uid);
 return '<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'
  +'<defs><filter id="g'+uid+'"><feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="'+(uid%97)+'"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.14"/></feComponentTransfer><feComposite operator="in" in2="SourceGraphic"/></filter></defs>'
  +'<g>'+sc.defs+c6.defs+'</g>'
  +'<rect width="100" height="140" fill="'+P[0]+'"/>'
  +"<g>"+body+dots+'</g>'
  +(function(){const p5=tex5(uid,R,prem)+sparks5(R,def.fa,rc,prem);return p5})()+fx+vig(uid)+fxl+frame+frame5(rar,fin,rc,uid,R,P)
  +'</svg>';
}
