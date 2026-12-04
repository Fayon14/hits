/* ---- scene library v4: layered venues, light sources, atmosphere ---- */
function wg(id,c1,c2){return '<defs><linearGradient id="wg'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="100" height="140" fill="url(#wg'+id+')"/>'}
function flr(y,dark){let o='<rect x="0" y="'+y+'" width="100" height="'+(140-y)+'" fill="'+dark+'"/>';for(let i=0;i<5;i++){const yy=(y+(140-y)*((i/5)*.92+.04)).toFixed(1);o+='<line x1="0" y1="'+yy+'" x2="100" y2="'+yy+'" stroke="'+LI(dark,.2)+'" stroke-width="'+(0.8+i*.55).toFixed(1)+'" opacity=".55"/>'}for(let i=-2;i<=2;i++){o+='<line x1="'+(50+i*17)+'" y1="'+(y-3)+'" x2="'+(50+i*54)+'" y2="140" stroke="'+LI(dark,.16)+'" stroke-width="1.1" opacity=".4"/>'}return o}
function winp(x,y,w,h,glow,fr){return '<rect x="'+(x-1.5)+'" y="'+(y-1.5)+'" width="'+(w+3)+'" height="'+(h+3)+'" fill="'+fr+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+glow+'"/><line x1="'+(x+w/2)+'" y1="'+y+'" x2="'+(x+w/2)+'" y2="'+(y+h)+'" stroke="'+fr+'" stroke-width="1.6"/><line x1="'+x+'" y1="'+(y+h/2)+'" x2="'+(x+w)+'" y2="'+(y+h/2)+'" stroke="'+fr+'" stroke-width="1.6"/>'}
function blb(x,y,l,col,cord){return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+l)+'" stroke="'+cord+'" stroke-width="1.1"/><circle cx="'+x+'" cy="'+(y+l+4)+'" r="7.5" fill="'+col+'" opacity=".14"/><circle cx="'+x+'" cy="'+(y+l+4)+'" r="3.8" fill="'+col+'" opacity=".3"/><circle cx="'+x+'" cy="'+(y+l+4)+'" r="2" fill="#FFF6D8"/>'}
function crate(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="#1E1B16" stroke-width="1.1"/><line x1="'+x+'" y1="'+(y+h*.4)+'" x2="'+(x+w)+'" y2="'+(y+h*.4)+'" stroke="#1E1B16" stroke-width=".9" opacity=".5"/><line x1="'+(x+w*.5)+'" y1="'+y+'" x2="'+(x+w*.5)+'" y2="'+(y+h)+'" stroke="#1E1B16" stroke-width="2.2" opacity=".65"/>'}
function tag(x,y,c){return '<line x1="'+x+'" y1="'+(y-7)+'" x2="'+x+'" y2="'+y+'" stroke="#1E1B16" stroke-width=".8"/><g transform="rotate(9 '+x+' '+y+')"><rect x="'+(x-3.4)+'" y="'+y+'" width="6.8" height="9.5" rx="1.4" fill="'+c+'" stroke="#1E1B16" stroke-width=".9"/><circle cx="'+x+'" cy="'+(y+2.4)+'" r=".9" fill="#1E1B16" opacity=".65"/></g>'}
function awn(x,y,w,h,c1,c2){let o='';const n=Math.ceil(w/9);for(let i=0;i<n;i++){o+='<rect x="'+(x+i*9)+'" y="'+y+'" width="'+Math.min(9,w-i*9)+'" height="'+h+'" fill="'+(i%2?c1:c2)+'"/>'}o+='<path d="M'+x+' '+(y+h)+' Q'+(x+w/2)+' '+(y+h+4)+' '+(x+w)+' '+(y+h)+' L'+(x+w)+' '+(y+h-2.5)+' L'+x+' '+(y+h-2.5)+' Z" fill="'+SH(c1,.22)+'"/>';return o}
function glowc(id,x,y,r,c,op){return '<defs><radialGradient id="gl'+id+'"><stop offset="0" stop-color="'+c+'" stop-opacity="'+(op||.45)+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#gl'+id+')"/>'}
function strl(R,y,col){let o='<path d="M0 '+y+' Q25 '+(y+6)+' 50 '+y+' Q75 '+(y+6)+' 100 '+y+'" fill="none" stroke="#1E1B16" stroke-width=".9" opacity=".7"/>';for(let i=0;i<7;i++){const xx=6+i*15,yy=y+3+Math.abs(Math.sin(i*1.25))*3;o+='<circle cx="'+xx+'" cy="'+(yy+3)+'" r="4.4" fill="'+col+'" opacity=".2"/><circle cx="'+xx+'" cy="'+(yy+3)+'" r="2.3" fill="'+col+'" opacity=".9"/>'}return o}
function beam(x1,y1,x2,y2,x3,y3,c,op){return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+' L'+x3+' '+y3+' Z" fill="'+c+'" opacity="'+op+'"/>'}
function checker(y,cA,cB){let o='<rect x="0" y="'+y+'" width="100" height="'+(140-y)+'" fill="'+cA+'"/>';for(let r=0;r<6;r++){const yy=y+r*8,w=9+r*1.1;for(let c2=-1;c2<8;c2++){const xx=c2*w*.85+(r%2?w*.42:0);o+='<rect x="'+xx.toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+w.toFixed(1)+'" height="8" fill="'+cB+'" opacity=".45"/>'}}return o}
function car(x,y,w,c){const h=w*.3;return '<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="'+(h*.45)+'" fill="'+c+'"/><path d="M'+(x+w*.22)+' '+(y-h)+' L'+(x+w*.3)+' '+(y-h*1.85)+' L'+(x+w*.72)+' '+(y-h*1.85)+' L'+(x+w*.82)+' '+(y-h)+' Z" fill="'+c+'"/><circle cx="'+(x+w*.24)+'" cy="'+y+'" r="'+(h*.38)+'" fill="#1E1B16"/><circle cx="'+(x+w*.76)+'" cy="'+y+'" r="'+(h*.38)+'" fill="#1E1B16"/>'}
function neonT(x,y,w,h,c){return '<rect x="'+(x-2.5)+'" y="'+(y-2.5)+'" width="'+(w+5)+'" height="'+(h+5)+'" rx="3.5" fill="'+c+'" opacity=".22"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2.5" fill="none" stroke="'+c+'" stroke-width="1.5"/>'}
function vig(id){return '<defs><radialGradient id="vg'+id+'" cx=".5" cy=".42" r=".78"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".33"/></radialGradient></defs><rect width="100" height="140" fill="url(#vg'+id+')"/>'}
function dust(R,n,c){let o='';for(let i=0;i<n;i++)o+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(8+R()*120).toFixed(1)+'" r="'+(0.5+R()*1.1).toFixed(2)+'" fill="'+c+'" opacity="'+(.08+R()*.2).toFixed(2)+'"/>';return o}
function stars(R,n){let o='';for(let i=0;i<n;i++)o+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(4+R()*46).toFixed(1)+'" r="'+(0.4+R()*.7).toFixed(2)+'" fill="#FFF6D8" opacity="'+(.3+R()*.5).toFixed(2)+'"/>';return o}
const DK='#1E1B16',LT='#F6F1E4';
const FMSC=[
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.22),SH(P[0],.14));
  o+=awn(2,11,44,10,P[2],'#F4EAD2')+awn(52,15,46,10,P[1],'#F4EAD2');
  o+='<line x1="10" y1="21" x2="10" y2="92" stroke="'+DK+'" stroke-width="2.4"/><line x1="88" y1="25" x2="88" y2="92" stroke="'+DK+'" stroke-width="2.4"/>';
  o+=crate(5,78,17,14,P[1])+crate(8,66,12,11,SH(P[1],.14));
  o+='<rect x="63" y="80" width="32" height="4.5" fill="'+SH(P[0],.28)+'" stroke="'+DK+'" stroke-width="1.1"/><line x1="66" y1="84" x2="66" y2="94" stroke="'+DK+'" stroke-width="1.4"/><line x1="92" y1="84" x2="92" y2="94" stroke="'+DK+'" stroke-width="1.4"/>'+tag(70,80,P[2]);
  o+=flr(94,SH(P[0],.42))+strl(R,29,P[2])+beam(0,0,30,66,6,104,'#FFF3D6',.2)+dust(R,9,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.06),SH(P[0],.26));
  o+='<rect x="12" y="16" width="76" height="60" fill="'+LI(P[0],.05)+'" stroke="'+DK+'" stroke-width="2.2"/>';
  for(let i=1;i<5;i++)o+='<line x1="12" y1="'+(16+i*12)+'" x2="88" y2="'+(16+i*12)+'" stroke="'+DK+'" stroke-width="1" opacity=".4"/>';
  o+=crate(4,80,18,15,P[2])+crate(6,68,13,12,SH(P[2],.15))+crate(78,82,15,12,P[1]);
  o+='<rect x="30" y="84" width="38" height="4" fill="'+SH(P[0],.3)+'" stroke="'+DK+'" stroke-width="1.1"/><line x1="34" y1="88" x2="30" y2="98" stroke="'+DK+'" stroke-width="1.3"/><line x1="64" y1="88" x2="68" y2="98" stroke="'+DK+'" stroke-width="1.3"/>';
  o+='<rect x="42" y="72" width="13" height="12" rx="2" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1.1"/><circle cx="48" cy="78" r="2.6" fill="'+LI(P[1],.35)+'" stroke="'+DK+'" stroke-width=".9"/>'+tag(60,84,P[2]);
  o+=flr(94,SH(P[0],.4))+beam(16,20,58,96,26,96,'#FFF6DC',.18)+dust(R,8,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.1),SH(P[0],.22));
  for(let i=0;i<8;i++){o+='<path d="M50 -6 L'+(i*15-10)+' 44 L'+((i+1)*15-10)+' 44 Z" fill="'+(i%2?P[2]:'#F1E4C8')+'" opacity="'+(i%2?.92:.95)+'"/>'}
  o+='<path d="M0 52 Q25 58 50 52 Q75 58 100 52" fill="none" stroke="'+DK+'" stroke-width="1"/>';
  for(let i=0;i<8;i++){const xx=4+i*13.4,yy=53+Math.abs(Math.sin(i*1.1))*4;o+='<path d="M'+xx+' '+yy+' l5 0 l-2.5 7 Z" fill="'+(i%3?P[1]:P[2])+'" stroke="'+DK+'" stroke-width=".8"/>'}
  o+='<rect x="12" y="76" width="18" height="20" rx="3" fill="'+SH(P[1],.05)+'" stroke="'+DK+'" stroke-width="1.3"/><ellipse cx="21" cy="76" rx="9" ry="2.6" fill="'+LI(P[1],.2)+'" stroke="'+DK+'" stroke-width="1"/>';
  o+=crate(70,80,16,14,P[2])+crate(74,69,11,11,SH(P[2],.12));
  o+=flr(95,SH(P[0],.4))+glowc(uid+'s',22,18,26,'#FFF3D6',.3)+dust(R,10,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.16),SH(P[0],.1));
  o+='<rect x="6" y="46" width="34" height="3.5" fill="'+SH(P[0],.25)+'" stroke="'+DK+'" stroke-width="1"/>'+tag(14,46,P[2])+'<circle cx="26" cy="41" r="5" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1"/>';
  o+='<rect x="60" y="42" width="34" height="3.5" fill="'+SH(P[0],.25)+'" stroke="'+DK+'" stroke-width="1"/>'+tag(68,42,P[2])+'<rect x="76" y="33" width="11" height="9" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1"/>';
  o+='<path d="M4 100 L96 100 L100 140 L0 140 Z" fill="'+SH(P[0],.18)+'" stroke="'+DK+'" stroke-width="1.4"/>';
  o+='<rect x="18" y="104" width="14" height="16" rx="2" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1.2"/><rect x="36" y="108" width="12" height="12" rx="2" fill="'+P[2]+'" stroke="'+DK+'" stroke-width="1.2"/>';
  o+='<rect x="70" y="102" width="8" height="12" rx="2" fill="'+SH(P[1],.2)+'" stroke="'+DK+'" stroke-width="1.1"/><path d="M74 100 q-3 -6 0 -9" fill="none" stroke="'+LT+'" stroke-width="1" opacity=".5"/>';
  o+=strl(R,24,P[2])+flr(0,SH(P[0],.22)).replace('width="100" height="140"','width="100" height="0"')+dust(R,8,'#FFFDF4');
  return o}];
const BSSC=[
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.16),SH(P[0],.12));
  const dks=[[-9,P[1],13],[-4,P[2],12],[6,SH(P[1],.22),14]];
  for(let i=0;i<3;i++){const xx=13+i*30,rot=dks[i][0],cc=dks[i][1];
   o+='<g transform="rotate('+rot+' '+xx+' 46)"><rect x="'+(xx-7)+'" y="26" width="14" height="40" rx="7" fill="'+cc+'" stroke="'+DK+'" stroke-width="1.4"/><line x1="'+xx+'" y1="38" x2="'+xx+'" y2="54" stroke="'+DK+'" stroke-width="1.4"/><circle cx="'+(xx-3)+'" cy="40" r="2.2" fill="'+LT+'" stroke="'+DK+'" stroke-width=".8"/><circle cx="'+(xx+3)+'" cy="40" r="2.2" fill="'+LT+'" stroke="'+DK+'" stroke-width=".8"/></g>'}
  o+='<rect x="8" y="72" width="30" height="3" fill="'+SH(P[0],.3)+'" stroke="'+DK+'" stroke-width="1"/>';
  for(let i=0;i<5;i++)o+='<circle cx="'+(12+i*5.4)+'" cy="70.6" r="1.9" fill="'+(i%2?P[2]:P[1])+'" stroke="'+DK+'" stroke-width=".7"/>';
  o+=winp(70,20,20,26,'#FFF8E0',SH(P[0],.4))+beam(70,20,46,96,66,96,'#FFF8E0',.15);
  o+=flr(98,SH(P[0],.3))+dust(R,7,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.12),SH(P[0],.16));
  o+='<path d="M0 134 Q46 130 74 74 L74 140 L0 140 Z" fill="'+SH(P[0],.24)+'" stroke="'+DK+'" stroke-width="1.6"/>';
  o+='<path d="M0 134 Q46 130 74 74" fill="none" stroke="'+DK+'" stroke-width="2.6"/>';
  o+='<line x1="72" y1="70" x2="72" y2="80" stroke="'+DK+'" stroke-width="2.6"/>';
  for(let i=1;i<4;i++)o+='<path d="M'+(i*10)+' 133 Q'+(30+i*9)+' '+(129-i*4)+' '+(60+i*4)+' '+(96-i*7)+'" fill="none" stroke="'+DK+'" stroke-width=".9" opacity=".28"/>';
  o+='<rect x="6" y="60" width="24" height="3" fill="'+SH(P[0],.3)+'" stroke="'+DK+'" stroke-width="1"/>';
  o+='<circle cx="12" cy="56" r="4.6" fill="'+P[2]+'" stroke="'+DK+'" stroke-width="1"/><circle cx="22" cy="56" r="4.6" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1"/>';
  o+=flr(0,SH(P[0],.3)).replace('width="100" height="140"','width="100" height="0"')+beam(6,60,40,110,10,110,'#FFF8E0',.12)+dust(R,8,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.14),SH(P[0],.1));
  o+='<rect x="8" y="18" width="46" height="54" fill="'+SH(P[0],.12)+'" stroke="'+DK+'" stroke-width="1.6"/>';
  for(let r=0;r<5;r++)for(let cix=0;cix<4;cix++)o+='<circle cx="'+(13+cix*10.4)+'" cy="'+(23+r*10)+'" r=".8" fill="'+DK+'" opacity=".45"/>';
  o+='<path d="M18 34 l6 6 M24 34 l-6 6" stroke="'+DK+'" stroke-width="1.6"/><path d="M32 30 v10 M29 40 h6 l-3 -4 Z" fill="'+DK+'"/>';
  o+='<rect x="62" y="52" width="10" height="42" rx="4" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1.3" transform="rotate(14 67 73)"/>';
  o+='<rect x="0" y="94" width="100" height="5" fill="'+SH(P[0],.28)+'" stroke="'+DK+'" stroke-width="1.2"/><rect x="0" y="99" width="100" height="41" fill="'+SH(P[0],.42)+'"/>';
  o+='<rect x="14" y="104" width="20" height="3" fill="'+DK+'" opacity=".4"/>'+tag(20,104,P[2]);
  o+=dust(R,7,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.04),SH(P[0],.2));
  for(let i=0;i<4;i++)o+=winp(8+i*24,18,14,16,'#FFF8E0',SH(P[0],.35));
  o+=beam(12,34,34,96,6,96,'#FFF8E0',.14)+beam(60,34,92,96,64,96,'#FFF8E0',.14);
  o+=crate(6,86,20,16,P[2])+crate(9,74,14,12,SH(P[2],.15))+crate(70,84,18,16,P[1])+crate(74,72,12,12,SH(P[1],.2));
  o+=flr(98,SH(P[0],.34))+dust(R,12,'#FFFDF4');
  return o}];
const ACSC=[
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.28),P[0]);
  for(let i=0;i<3;i++){const xx=6+i*32;
   o+='<rect x="'+xx+'" y="40" width="26" height="56" rx="2" fill="'+SH(P[0],.35)+'" stroke="'+LT+'" stroke-width="1.1"/>';
   o+='<rect x="'+(xx+2)+'" y="43" width="22" height="9" rx="1.5" fill="'+(i%2?P[2]:P[1])+'" opacity=".85"/>';
   o+=glowc(uid+'c'+i,xx+13,60,10,(i%2?P[2]:P[1]),.5)+'<rect x="'+(xx+3)+'" y="53" width="20" height="15" rx="1.5" fill="'+SH(P[0],.5)+'"/><circle cx="'+(xx+8)+'" cy="74" r="2" fill="'+P[2]+'"/><circle cx="'+(xx+15)+'" cy="74" r="2" fill="'+P[1]+'"/><circle cx="'+(xx+11)+'" cy="79" r="2.6" fill="'+P[2]+'" opacity=".8"/>';}
  o+=glowc(uid+'m',50,18,26,P[2],.35)+'<rect x="30" y="12" width="40" height="12" rx="2" fill="'+SH(P[0],.4)+'" stroke="'+P[2]+'" stroke-width="1.4"/>';
  o+=checker(104,SH(P[0],.3),P[2])+dust(R,10,P[2]);
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.3),P[0]);
  o+=glowc(uid+'b',50,52,40,P[1],.28);
  o+='<rect x="24" y="24" width="52" height="88" rx="5" fill="'+SH(P[0],.42)+'" stroke="'+LT+'" stroke-width="1.4"/>';
  o+='<rect x="28" y="28" width="44" height="12" rx="2" fill="'+P[2]+'" opacity=".9"/>'+glowc(uid+'mq',50,34,14,P[2],.55);
  o+='<rect x="31" y="44" width="38" height="26" rx="2" fill="'+SH(P[0],.52)+'" stroke="'+LT+'" stroke-width="1"/>'+glowc(uid+'sc',50,57,13,P[2],.4);
  for(let i=0;i<6;i++)o+='<rect x="'+(34+(i%3)*11)+'" y="'+(48+((i/3)|0)*10)+'" width="6" height="6" fill="'+(i%2?P[1]:P[2])+'" opacity=".75"/>';
  o+='<line x1="42" y1="76" x2="42" y2="84" stroke="'+LT+'" stroke-width="2.4"/><circle cx="42" cy="75" r="3.4" fill="'+P[1]+'"/><line x1="58" y1="76" x2="58" y2="84" stroke="'+LT+'" stroke-width="2.4"/><circle cx="58" cy="75" r="3.4" fill="'+P[2]+'"/>';
  o+='<rect x="40" y="90" width="20" height="10" rx="2" fill="'+SH(P[0],.3)+'" stroke="'+LT+'" stroke-width="1"/><circle cx="45" cy="95" r="1.2" fill="'+LT+'"/><circle cx="50" cy="95" r="1.2" fill="'+LT+'"/><circle cx="55" cy="95" r="1.2" fill="'+LT+'"/>';
  o+=checker(114,SH(P[0],.28),P[1])+dust(R,8,P[2]);
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.26),P[0]);
  o+=neonT(24,12,52,17,P[2])+glowc(uid+'n',50,20,24,P[2],.4);
  o+='<rect x="14" y="42" width="72" height="3.5" fill="'+SH(P[0],.4)+'" stroke="'+LT+'" stroke-width="1"/>';
  for(let i=0;i<6;i++){const xx=20+i*11.4;o+='<circle cx="'+xx+'" cy="37.5" r="4" fill="'+(i%2?P[1]:P[2])+'" stroke="'+LT+'" stroke-width=".9"/><circle cx="'+(xx-2.4)+'" cy="34" r="1.6" fill="'+(i%2?P[1]:P[2])+'"/><circle cx="'+(xx+2.4)+'" cy="34" r="1.6" fill="'+(i%2?P[1]:P[2])+'"/>'}
  o+='<rect x="10" y="100" width="80" height="6" fill="'+SH(P[0],.45)+'" stroke="'+LT+'" stroke-width="1.1"/><rect x="10" y="106" width="80" height="34" fill="'+SH(P[0],.5)+'"/>';
  o+='<rect x="20" y="112" width="24" height="14" rx="2" fill="'+P[2]+'" opacity=".4"/><rect x="56" y="112" width="24" height="14" rx="2" fill="'+P[1]+'" opacity=".4"/>';
  o+=strl(R,30,P[1])+dust(R,9,P[2]);
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.3),P[0]);
  for(let i=0;i<3;i++){const bx=50,xx=8+i*28;
   o+='<path d="M'+xx+' 140 L'+(xx+6)+' 74 L'+(xx+22)+' 74 L'+(xx+28)+' 140 Z" fill="'+SH(P[0],.4)+'" stroke="'+LT+'" stroke-width="1"/>';
   o+='<line x1="'+(xx+4)+'" y1="120" x2="'+(xx+24)+'" y2="120" stroke="'+P[(i%2)+1]+'" stroke-width="1.6" opacity=".8"/>';
   o+='<ellipse cx="'+(xx+14)+'" cy="72" rx="9" ry="3.4" fill="'+(i%2?P[1]:P[2])+'" stroke="'+LT+'" stroke-width="1"/>';}
  o+=glowc(uid+'t',84,36,14,P[2],.5)+'<rect x="74" y="28" width="20" height="18" rx="2" fill="'+SH(P[0],.45)+'" stroke="'+P[2]+'" stroke-width="1.3"/><rect x="78" y="32" width="12" height="10" fill="'+P[2]+'" opacity=".5"/>';
  o+=checker(0,SH(P[0],.26),P[1]).replace('width="100" height="140"','width="100" height="0"')+dust(R,10,P[2]);
  return o}];
const DISC=[
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.4),SH(P[0],.18))+stars(R,7);
  o+='<rect x="12" y="16" width="76" height="42" fill="'+DK+'" stroke="'+DK+'" stroke-width="2"/>';
  o+='<rect x="16" y="20" width="68" height="34" fill="#EFEFE6" opacity=".92"/>'+glowc(uid+'f',50,40,26,'#E8ECFF',.5);
  o+='<rect x="24" y="28" width="22" height="18" fill="'+P[2]+'" opacity=".55"/><rect x="52" y="24" width="26" height="10" fill="'+P[1]+'" opacity=".45"/>';
  o+=beam(16,54,84,54,96,140,4,140,'#FFF8E0',.12);
  o+=flr(96,SH(P[0],.52));
  o+=car(6,106,26,SH(P[1],.05))+car(50,116,32,SH(P[1],.3));
  o+='<line x1="42" y1="98" x2="42" y2="106" stroke="'+DK+'" stroke-width="1.6"/><circle cx="42" cy="104" r="2.6" fill="'+SH(P[0],.5)+'" stroke="'+DK+'" stroke-width="1"/>';
  o+=dust(R,7,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.38),SH(P[0],.16))+stars(R,5);
  o+='<rect x="8" y="30" width="84" height="62" fill="'+SH(P[0],.14)+'" stroke="'+DK+'" stroke-width="1.6"/>';
  o+=neonT(14,34,72,14,P[2])+glowc(uid+'mq',50,41,22,P[2],.4);
  for(let i=0;i<9;i++)o+='<circle cx="'+(17+i*8.4)+'" cy="52" r="1.6" fill="#FFF3C4"/>';
  o+=winp(22,60,34,22,'#FFE9B8',DK);
  o+='<rect x="64" y="60" width="16" height="18" rx="1.5" fill="#C94F38" stroke="'+DK+'" stroke-width="1.2"/><line x1="64" y1="65" x2="80" y2="65" stroke="#F4EAD2" stroke-width="2.4"/><line x1="64" y1="70" x2="80" y2="70" stroke="#F4EAD2" stroke-width="2.4"/>';
  o+=flr(96,SH(P[0],.5))+strl(R,24,P[2])+dust(R,7,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.45),SH(P[0],.1))+stars(R,9);
  o+='<circle cx="84" cy="20" r="6" fill="#F6F1E4" opacity=".9"/><circle cx="81" cy="18" r="6" fill="'+LI(P[0],.4)+'"/>';
  o+='<rect x="30" y="56" width="40" height="20" fill="'+DK+'"/><rect x="33" y="59" width="34" height="14" fill="#EFEFE6" opacity=".8"/>'+glowc(uid+'fs',50,66,16,'#E8ECFF',.4);
  o+=flr(78,SH(P[0],.45));
  o+=car(14,92,30,SH(P[1],.1))+car(58,98,26,SH(P[1],.35));
  for(let i=0;i<9;i++)o+='<path d="M'+(2+i*11)+' 140 q2 -8 0 -15" fill="none" stroke="'+SH(P[0],.35)+'" stroke-width="1.1" opacity=".7"/>';
  o+=dust(R,6,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.4),SH(P[0],.62))+stars(R,4);
  o+='<rect x="0" y="76" width="34" height="64" fill="'+SH(P[0],.5)+'" stroke="'+DK+'" stroke-width="1.4"/>';
  o+='<rect x="6" y="84" width="20" height="10" fill="#FFE9B8" opacity=".92"/><line x1="16" y1="84" x2="16" y2="94" stroke="'+DK+'" stroke-width="1.4"/>';
  o+=beam(26,86,96,50,96,140,'#FFE9B8',.16)+glowc(uid+'pb',60,100,34,'#FFE9B8',.2);
  for(let i=0;i<10;i++){const xx=32+R()*60,yy=70+R()*60;o+='<circle cx="'+xx.toFixed(1)+'" cy="'+yy.toFixed(1)+'" r="1" fill="#FFF6D8" opacity=".55"/>'}
  o+=flr(112,SH(P[0],.66))+car(56,118,38,SH(P[1],.2));
  return o}];
const RSSC=[
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.14),SH(P[0],.16));
  for(let i=0;i<7;i++)o+='<line x1="'+(i*15+6)+'" y1="0" x2="'+(i*15+6)+'" y2="96" stroke="'+DK+'" stroke-width=".7" opacity=".14"/>';
  for(let i=0;i<3;i++){const xx=8+i*30;
   o+='<rect x="'+xx+'" y="60" width="26" height="34" fill="'+SH(P[0],.3)+'" stroke="'+DK+'" stroke-width="1.4"/>';
   for(let v=0;v<7;v++)o+='<rect x="'+(xx+2+v*3.3)+'" y="62" width="2.6" height="30" fill="'+(v%3===0?P[2]:(v%3===1?P[1]:SH(P[1],.3)))+'" opacity=".9"/>';}
  o+=blb(78,0,30,P[2],DK);
  o+='<rect x="66" y="24" width="26" height="20" fill="'+LI(P[0],.1)+'" stroke="'+DK+'" stroke-width="1.4"/><rect x="70" y="28" width="18" height="12" fill="'+P[2]+'" opacity=".7"/>';
  o+=flr(94,SH(P[0],.38))+dust(R,8,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.12),SH(P[0],.14));
  for(let r=0;r<3;r++)for(let cix=0;cix<3;cix++)o+='<rect x="'+(6+cix*30)+'" y="'+(14+r*26)+'" width="27" height="22" rx="1.5" fill="'+((r+cix)%2?SH(P[0],.18):LI(P[0],.06))+'" stroke="'+DK+'" stroke-width="1.1"/>';
  o+='<path d="M30 62 q0 10 8 12 q-8 2 -8 10" fill="none" stroke="'+DK+'" stroke-width="1.2"/>';
  o+='<path d="M30 66 a6 6 0 1 1 0.1 0" fill="none" stroke="'+DK+'" stroke-width="2.2"/>';
  o+=glowc(uid+'lp',74,28,18,'#FFE9B8',.45)+'<rect x="71" y="30" width="6" height="12" fill="'+P[2]+'" stroke="'+DK+'" stroke-width="1"/><path d="M68 30 h12 l-6 -7 Z" fill="'+P[2]+'" stroke="'+DK+'" stroke-width="1"/>';
  o+='<ellipse cx="72" cy="88" rx="9" ry="2.6" fill="'+SH(P[0],.35)+'" stroke="'+DK+'" stroke-width="1.1"/><line x1="66" y1="90" x2="64" y2="100" stroke="'+DK+'" stroke-width="1.3"/><line x1="78" y1="90" x2="80" y2="100" stroke="'+DK+'" stroke-width="1.3"/>';
  o+=flr(100,SH(P[0],.36))+dust(R,7,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.1),SH(P[0],.12));
  o+='<rect x="12" y="18" width="76" height="42" fill="'+SH(P[0],.2)+'" stroke="'+DK+'" stroke-width="1.4"/>';
  for(let i=0;i<6;i++)o+='<line x1="'+(16+i*12.6)+'" y1="20" x2="'+(16+i*12.6)+'" y2="58" stroke="'+DK+'" stroke-width=".8" opacity=".3"/>';
  o+='<path d="M0 88 L100 88 L100 140 L0 140 Z" fill="'+SH(P[0],.32)+'" stroke="'+DK+'" stroke-width="1.3"/>';
  o+='<circle cx="46" cy="92" r="17" fill="'+DK+'"/><circle cx="46" cy="92" r="13.5" fill="'+P[1]+'"/><circle cx="46" cy="92" r="10" fill="'+SH(P[1],.35)+'"/><circle cx="46" cy="92" r="4" fill="'+P[2]+'" stroke="'+DK+'" stroke-width=".9"/><circle cx="46" cy="92" r="1.3" fill="'+DK+'"/>';
  o+='<line x1="60" y1="80" x2="52" y2="90" stroke="'+DK+'" stroke-width="2"/><circle cx="60" cy="80" r="2.4" fill="'+DK+'"/>';
  o+='<rect x="70" y="84" width="4" height="8" fill="'+DK+'"/><rect x="68" y="80" width="8" height="4" fill="'+P[2]+'" stroke="'+DK+'" stroke-width=".9"/>';
  o+=blb(86,0,24,P[2],DK)+dust(R,7,'#FFFDF4');
  return o},
 function(R,P,holo,uid){let o=wg(uid,LI(P[0],.14),SH(P[0],.1));
  for(let r=0;r<2;r++)for(let cix=0;cix<3;cix++){const xx=12+cix*28,yy=20+r*36;
   o+='<rect x="'+(xx-2)+'" y="'+(yy-2)+'" width="22" height="24" fill="'+SH(P[0],.3)+'" stroke="'+DK+'" stroke-width="1.4"/>';
   o+='<circle cx="'+xx+'" cy="'+(yy+10)+'" r="8" fill="#E8C46A" stroke="'+DK+'" stroke-width="1"/><circle cx="'+xx+'" cy="'+(yy+10)+'" r="3" fill="'+DK+'"/>';}
  o+=glowc(uid+'sp',50,14,26,'#FFF3C4',.3);
  o+='<rect x="6" y="82" width="88" height="4" fill="'+SH(P[0],.26)+'" stroke="'+DK+'" stroke-width="1.1"/>';
  o+='<rect x="70" y="66" width="10" height="16" rx="1.5" fill="'+P[2]+'" stroke="'+DK+'" stroke-width="1.1"/><path d="M70 66 h10 l-2 -5 h-6 Z" fill="'+LI(P[2],.3)+'" stroke="'+DK+'" stroke-width=".9"/>';
  o+=flr(92,SH(P[0],.36))+dust(R,7,'#FFFDF4');
  return o}];
const DNSC=[
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.2),P[0]);
  o+=glowc(uid+'ng',76,34,22,P[2],.5)+winp(60,20,32,30,'#FFD98A',SH(P[0],.55));
  for(let i=0;i<6;i++)o+='<line x1="'+(62+i*5)+'" y1="22" x2="'+(60+i*5)+'" y2="48" stroke="'+LT+'" stroke-width=".8" opacity=".35"/>';
  o+='<rect x="4" y="52" width="30" height="42" rx="3" fill="'+SH(P[0],.45)+'" stroke="'+DK+'" stroke-width="1.4"/><rect x="4" y="70" width="26" height="24" rx="3" fill="'+P[2]+'" opacity=".5"/>';
  o+='<rect x="36" y="80" width="22" height="4" fill="'+SH(P[0],.55)+'" stroke="'+DK+'" stroke-width="1.1"/>';
  o+='<rect x="42" y="72" width="7" height="8" rx="1" fill="'+P[1]+'" stroke="'+DK+'" stroke-width="1"/><path d="M45.5 70 q2 -4 0 -6" fill="none" stroke="'+LT+'" stroke-width=".9" opacity=".6"/>';
  o+=checker(96,SH(P[0],.5),P[1])+dust(R,6,LT);
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.22),P[0]);
  o+='<rect x="10" y="16" width="42" height="28" rx="2" fill="'+SH(P[0],.4)+'" stroke="'+LT+'" stroke-width="1.3"/>';
  for(let i=0;i<3;i++)o+='<line x1="14" y1="'+(22+i*7)+'" x2="'+(34+i*5)+'" y2="'+(22+i*7)+'" stroke="'+LT+'" stroke-width="1.4" opacity=".55"/>';
  o+=blb(80,0,22,P[2],DK);
  o+='<rect x="0" y="88" width="100" height="5" fill="'+SH(P[0],.5)+'" stroke="'+LT+'" stroke-width="1"/><rect x="0" y="93" width="100" height="47" fill="'+SH(P[0],.55)+'"/>';
  o+='<path d="M56 88 a7 7 0 0 1 14 0 Z" fill="'+P[1]+'" stroke="'+LT+'" stroke-width="1.2"/>'+glowc(uid+'pie',63,84,12,P[1],.4);
  for(let i=0;i<3;i++){const xx=16+i*14;o+='<ellipse cx="'+xx+'" cy="84" rx="5.4" ry="2" fill="'+P[2]+'" stroke="'+LT+'" stroke-width="1"/><line x1="'+xx+'" y1="86" x2="'+xx+'" y2="102" stroke="'+LT+'" stroke-width="1.6"/><line x1="'+(xx-4)+'" y1="102" x2="'+(xx+4)+'" y2="102" stroke="'+LT+'" stroke-width="1.6"/>';}
  o+=checker(0,SH(P[0],.48),P[2]).replace('width="100" height="140"','width="100" height="0"')+dust(R,6,LT);
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.32),SH(P[0],.5))+stars(R,6);
  o+='<rect x="0" y="40" width="100" height="60" fill="'+SH(P[0],.42)+'" stroke="'+DK+'" stroke-width="1.3"/>';
  o+=glowc(uid+'sg',24,26,20,P[2],.55)+'<rect x="20" y="8" width="9" height="34" rx="2" fill="'+SH(P[0],.55)+'" stroke="'+P[2]+'" stroke-width="1.4"/><circle cx="24.5" cy="16" r="1.6" fill="'+P[2]+'"/><circle cx="24.5" cy="22" r="1.6" fill="'+P[2]+'"/><circle cx="24.5" cy="28" r="1.6" fill="'+P[2]+'"/>';
  o+='<rect x="52" y="56" width="20" height="44" fill="'+SH(P[0],.35)+'" stroke="'+LT+'" stroke-width="1.1"/><circle cx="62" cy="80" r="1.4" fill="'+P[2]+'"/>';
  o+=flr(100,SH(P[0],.62));
  for(let i=0;i<7;i++)o+='<rect x="'+(8+i*13)+'" y="104" width="3" height="26" fill="'+(i%2?P[2]:P[1])+'" opacity=".18"/>';
  o+=car(64,112,30,SH(P[1],.25));
  for(let i=0;i<5;i++)o+='<line x1="'+(10+i*20)+'" y1="'+(96+R()*8)+'" x2="'+(6+i*20)+'" y2="'+(118+R()*10)+'" stroke="'+LT+'" stroke-width=".7" opacity=".3"/>';
  return o},
 function(R,P,holo,uid){let o=wg(uid,SH(P[0],.24),P[0]);
  o+=glowc(uid+'jb',30,58,26,P[2],.4);
  o+='<path d="M16 96 L16 52 Q16 34 30 34 Q44 34 44 52 L44 96 Z" fill="'+SH(P[0],.5)+'" stroke="'+LT+'" stroke-width="1.4"/>';
  o+='<path d="M21 92 L21 54 Q21 42 30 42 Q39 42 39 54 L39 92 Z" fill="'+P[2]+'" opacity=".35"/>'+glowc(uid+'js',30,64,10,P[2],.6);
  o+='<path d="M23 50 Q30 44 37 50" fill="none" stroke="'+LT+'" stroke-width="1.2"/>';
  for(let i=0;i<4;i++)o+='<circle cx="'+(24+i*4)+'" cy="'+(80+(i%2)*4)+'" r="1.5" fill="'+(i%2?P[1]:LT)+'"/>';
  o+=blb(76,0,28,P[1],DK);
  o+='<rect x="58" y="86" width="36" height="5" fill="'+SH(P[0],.55)+'" stroke="'+DK+'" stroke-width="1.1"/>';
  o+=checker(96,SH(P[0],.48),P[1])+dust(R,6,LT);
  return o}];
const FSCENE={FM:FMSC,BS:BSSC,AC:ACSC,DI:DISC,RS:RSSC,DN:DNSC};
function venueScene(fa,s,R,P,holo,uid){const arr=FSCENE[fa]||FMSC;return arr[(s|0)%arr.length](R,P,holo,uid)}
