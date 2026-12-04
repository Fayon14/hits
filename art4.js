/* ============ CARD ART v3: illustration-grade procedural card art ============ */
function h2r(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function mixc(h,t,a){const A=h2r(h),B=h2r(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')}
const SH=(h,a)=>mixc(h,'#241a10',a), LI=(h,a)=>mixc(h,'#fffdf4',a);
const FPAL={
 FM:[['#E9DEC6','#8C5A2B','#C94F38'],['#E4D8C2','#A3661F','#3E8E8B'],['#DFD6C0','#6B7F3E','#C94F38'],['#E7D9C9','#8A5E2B','#B9533F']],
 BS:[['#DCE2E6','#4A6B8A','#C94F38'],['#D8E0DA','#3E8E8B','#C97A38'],['#E0E3D9','#7A6A3E','#4A6B8A'],['#D9DEE4','#5A5F8A','#C94F38']],
 AC:[['#3E3552','#C94FE8','#3EE8C8'],['#2E3E4E','#4AC9E8','#E8C84A'],['#4E3535','#E86A4A','#5EE84A'],['#353E4E','#7A9EE8','#E85AA5']],
 DI:[['#D9B8A8','#8A4A3E','#3E8E8B'],['#D8C9B8','#A34E2B','#7A3E8A'],['#C9B8D0','#6A4A8A','#C97838'],['#E0C9B8','#8A6A3E','#4A6B8A']],
 RS:[['#E8D9BE','#A3661F','#8A3E4A'],['#E0D2C0','#8A5E2B','#3E8E8B'],['#E5D5C2','#C97438','#4A6B8A'],['#DFD2BE','#6B8A3E','#8A3E4A']],
 DN:[['#3E4A5E','#E8B84B','#3EE8C8'],['#403E52','#E87A5A','#5AC8E8'],['#37474E','#7AC8A8','#E85A8A'],['#443E5E','#C8A8E8','#5AE8A8']]};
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
/* ---- shaded shape builder v4: gradient body, texture, crisp outline ---- */
function shaded(id,shapeF,col,tex,ink){
 return '<linearGradient id="lg'+id+'" x1="0" y1="0" x2=".72" y2="1">'
  +'<stop offset="0" stop-color="'+LI(col,.34)+'"/>'
  +'<stop offset=".42" stop-color="'+col+'"/>'
  +'<stop offset="1" stop-color="'+SH(col,.30)+'"/>'
  +'</linearGradient>'
  +'<clipPath id="'+id+'">'+shapeF('#000')+'</clipPath>'
  +shapeF('url(#lg'+id+')')
  +'<g clip-path="url(#'+id+')">'+(tex||'')+'</g>'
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
 if(kind===8)return '<path d="M'+(hx-hr*1.15)+' '+(hy-hr*.05)+' A'+(hr*1.15)+' '+(hr*1.15)+' 0 0 1 '+(hx+hr*1.15)+' '+(hy-hr*.05)+'" fill="none" stroke="'+ink+'" stroke-width="2.1"/><rect x="'+(hx-hr*1.4)+'" y="'+(hy-hr*.15)+'" width="'+(hr*.72)+'" height="'+(hr*1.15)+'" rx="'+(hr*.3)+'" fill="'+col+'" '+g+'/><rect x="'+(hx+hr*.68)+'" y="'+(hy-hr*.15)+'" width="'+(hr*.72)+'" height="'+(hr*1.15)+'" rx="'+(hr*.3)+'" fill="'+col+'" '+g+'/>';
 if(kind===9)return '<path d="M'+hx+' '+hy+' L'+(hx-hr*1.1)+' '+(hy-hr*.55)+' L'+(hx-hr*1.1)+' '+(hy+hr*.55)+' Z" fill="'+col+'" '+g+'/><path d="M'+hx+' '+hy+' L'+(hx+hr*1.1)+' '+(hy-hr*.55)+' L'+(hx+hr*1.1)+' '+(hy+hr*.55)+' Z" fill="'+col+'" '+g+'/><circle cx="'+hx+'" cy="'+hy+'" r="'+(hr*.3)+'" fill="'+SH(col,.25)+'" '+g+'/>';
 if(kind===10)return '<ellipse cx="'+hx+'" cy="'+(hy-hr*1.6)+'" rx="'+(hr*1.2)+'" ry="'+(hr*.42)+'" fill="none" stroke="#E8C46A" stroke-width="2.1"/><ellipse cx="'+hx+'" cy="'+(hy-hr*1.6)+'" rx="'+(hr*1.2)+'" ry="'+(hr*.42)+'" fill="none" stroke="#FFF3C4" stroke-width=".8"/>';
 if(kind===11)return '<line x1="'+hx+'" y1="'+(hy-hr*.9)+'" x2="'+hx+'" y2="'+(hy-hr*1.95)+'" stroke="'+ink+'" stroke-width="1.4"/><circle cx="'+hx+'" cy="'+(hy-hr*2.05)+'" r="'+(hr*.36)+'" fill="'+col+'" '+g+'/>';
 if(kind===12)return '<path d="M'+(hx-hr*1.12)+' '+(hy-hr*.5)+' Q'+hx+' '+(hy-hr*1.18)+' '+(hx+hr*1.12)+' '+(hy-hr*.5)+' L'+(hx+hr*1.12)+' '+(hy-hr*.2)+' Q'+hx+' '+(hy-hr*.88)+' '+(hx-hr*1.12)+' '+(hy-hr*.2)+' Z" fill="'+col+'" '+g+'/><circle cx="'+(hx-hr*.5)+'" cy="'+(hy-hr*.6)+'" r="'+(hr*.09)+'" fill="'+LI(col,.35)+'"/>';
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
function finishFx(f,def,uid,R){
 let o='';
 if(f==='HOLO'||f==='LIM'||f==='NEON'){
  const ang=(def.si*47)%180;
  const cA=f==='NEON'?'#FF6AD5':(f==='LIM'?'#CFE8FF':'#BFE8FF');
  const cB=f==='NEON'?'#8CFFFE':(f==='LIM'?'#FFFFFF':'#F3D9FF');
  o+='<defs><linearGradient id="fx'+uid+'" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="140" gradientTransform="rotate('+ang+' 50 70)">'
   +'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>'
   +'<stop offset=".42" stop-color="'+cA+'" stop-opacity=".5"/>'
   +'<stop offset=".5" stop-color="'+cB+'" stop-opacity=".68"/>'
   +'<stop offset=".58" stop-color="'+cA+'" stop-opacity=".5"/>'
   +'<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs>'
   +'<rect width="100" height="140" fill="url(#fx'+uid+')" opacity="'+(f==='NEON'?.32:.24)+'"/>';}
 if(f==='PRISM'){o+='<g opacity=".2"><path d="M-10 28 L110 8 L110 24 L-10 44 Z" fill="#FF8AD8"/><path d="M-10 68 L110 48 L110 62 L-10 82 Z" fill="#8AFFE0"/><path d="M-10 104 L110 86 L110 98 L-10 116 Z" fill="#9AC8FF"/></g>';}
 if(f==='GOLD'){o+='<defs><linearGradient id="gd'+uid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".34"/><stop offset=".5" stop-color="#FFD876" stop-opacity=".1"/><stop offset="1" stop-color="#B8860B" stop-opacity=".22"/></linearGradient></defs><rect width="100" height="140" fill="url(#gd'+uid+')"/>';
  for(let i=0;i<4;i++){const sx=10+R()*80,sy=14+R()*112,ss=1.2+R()*1.6;o+='<path d="M'+sx.toFixed(1)+' '+(sy-ss).toFixed(1)+' L'+(sx+ss*.3).toFixed(1)+' '+(sy-ss*.3).toFixed(1)+' L'+sx.toFixed(1)+' '+sy.toFixed(1)+' L'+(sx-ss*.3).toFixed(1)+' '+(sy-ss*.3).toFixed(1)+' Z" fill="#FFF3C4" opacity=".8"/>';}}
 if(f==='NEON'){o+='<g opacity=".16"><line y1="18" x2="100" y2="18" stroke="#8CFFFE" stroke-width="1.2"/><line y1="52" x2="100" y2="52" stroke="#FF6AD5" stroke-width="1.2"/><line y1="86" x2="100" y2="86" stroke="#8CFFFE" stroke-width="1.2"/><line y1="120" x2="100" y2="120" stroke="#FF6AD5" stroke-width="1.2"/></g>';}
 if(f==='SKETCH'){o+='<defs><pattern id="ch'+uid+'" width="5" height="5" patternTransform="rotate(38)"><path d="M0 0 V5" stroke="#6B5A44" stroke-width=".55"/></pattern></defs><rect width="100" height="140" fill="#E8D5B0" opacity=".16"/><rect width="100" height="140" fill="url(#ch'+uid+')" opacity=".2"/>';}
 return o}
function cardArt(def,inst,opts){
 const A=def.ar||{a:'blob',s:0,p:0,e:0,m:0,o:0,t:0,g:0,x:0,b:0};
 const R=mulberry(def.si*7919+((inst?inst.n:7)*97));
 const PAL=FPAL[def.fa]||FPAL.FM, P=PAL[(A.p||0)%PAL.length];
 const INK='#1E1B16',PPR='#F6F1E4';
 const fin=inst?inst.f:'BASE';
 const holo=['HOLO','LIM','PRISM','GOLD','NEON'].includes(fin);
 const rar=def.r||'C', rc=RARC[rar]||INK;
 const uid=def.si*8+{BASE:0,FOIL:1,HOLO:2,PRISM:3,GOLD:4,SKETCH:5,NEON:6,LIM:7}[inst.f];
 let body=venueScene(def.fa,A.s,R,P,holo,uid);
 const f=FIG3(A.a,A,P,R,INK,PPR,uid);
 const flipT=f.flip?' translate(96 0) scale(-1 1)':'';
 const rot2=['rotate(-3 50 60)','rotate(0 50 60)','translate(0,-2)','rotate(2 50 60)'][f.pose%4];
 body+='<ellipse cx="48" cy="93" rx="21" ry="4.2" fill="'+INK+'" opacity=".10"/><ellipse cx="48" cy="93" rx="14" ry="2.8" fill="'+INK+'" opacity=".16"/>';
 body+='<g transform="'+rot2+'"><g transform="translate(48 58) scale(1.1) translate(-48 -58)"><g transform="'+flipT+'">'+f.svg+'</g></g></g>';
 const hue=((def.si*37)%29)-14, sat=(1+((def.si%7)-3)*.035).toFixed(3), bri=(1+((def.si%5)-2)*.022).toFixed(3);
 const tint='hue-rotate('+hue+'deg) saturate('+sat+') brightness('+bri+')';
 body+='<g style="filter:'+tint+'">';
 body+=acc3(48+f.hd[0],56+f.hd[1],f.hd[2],A.x,P[2],INK);
 body+=prop3(48+20+R()*4-2,56+f.hd[1]+11,A.t,P[2],INK,PPR);
 body+=detail3(A,R,P,INK,PPR,f);
 if(rar==='E'||rar==='L'){for(let i=0;i<(rar==='L'?5:3);i++){const sx=10+R()*80,sy=20+R()*80,ss=1.2+R()*1.8;body+='<path d="M'+sx.toFixed(1)+' '+(sy-ss).toFixed(1)+' L'+(sx+ss*.32).toFixed(1)+' '+(sy-ss*.32).toFixed(1)+' L'+sx.toFixed(1)+' '+sy+' L'+(sx+ss*.32).toFixed(1)+' '+(sy+ss*.32).toFixed(1)+' L'+sx.toFixed(1)+' '+(sy+ss).toFixed(1)+' L'+(sx-ss*.32).toFixed(1)+' '+(sy+ss*.32).toFixed(1)+' L'+sx.toFixed(1)+' '+sy+' L'+(sx-ss*.32).toFixed(1)+' '+(sy-ss*.32).toFixed(1)+' Z" fill="'+rc+'" opacity=".5"/>';}}
 body+='</g>';
 let dots='';for(let i=0;i<36;i++)dots+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(4+R()*132).toFixed(1)+'" r="'+(0.4+R()*.9).toFixed(2)+'" fill="'+INK+'" opacity="'+(.04+R()*.08).toFixed(2)+'"/>';
 const fxl=finishFx(inst.f,def,uid,R);
 const fx=rarityFx3(def,uid,rc,R);
 const frame=frame3(rar,rc,INK,uid);
 return '<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'
  +'<defs><filter id="g'+uid+'"><feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="'+(uid%97)+'"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.14"/></feComponentTransfer><feComposite operator="over" in2="SourceGraphic"/></filter></defs>'
  +'<rect width="100" height="140" fill="'+P[0]+'"/><rect width="100" height="140" fill="'+P[0]+'" filter="url(#g'+uid+')"/>'
  +body+dots+fx+vig(uid)+fxl+frame
  +'</svg>';
}