/* ============ CARD ART v2: every card its own artwork ============
 Each card def carries an art spec (def.ar): archetype, scene, palette,
 eyes, mouth, pose, prop, pattern, accessory, burst style. The renderer
 grows the illustration from the spec, so no two cards share a look. */
const FPAL={FM:[['#EADCBF','#8C5A2B','#C94F38'],['#E8D9C4','#A3661F','#3E8E8B'],['#EFE3CB','#C94F38','#4A6B8A']],
 BS:[['#D9E1E6','#4A6B8A','#C94F38'],['#DCE3DE','#3E8E8B','#8A3E4A'],['#E3E4D8','#7A6A3E','#4A6B8A']],
 AC:[['#E4D7EA','#7A3E8A','#3E8E8B'],['#E7D8E0','#8A3E6A','#4A6B8A'],['#DDE0EA','#3E5E8A','#C94F38']],
 DI:[['#E7D5D3','#8A3E4A','#3E8E8B'],['#E9D9CE','#A34E2B','#7A3E8A'],['#EBD8D8','#6A3E4A','#C94F38']],
 RS:[['#F1E2CE','#A3661F','#8A3E4A'],['#EDE0D0','#8A5E2B','#3E8E8B'],['#F0DCC8','#C97438','#4A6B8A']],
 DN:[['#E3ECE4','#3E8E8B','#C94F38'],['#E8EBDB','#7A8A3E','#8A3E4A'],['#E6EAE0','#5A8A5E','#A3661F']]};
const RARC={C:'#1E1B16',U:'#3E8E8B',R:'#3E5E8A',E:'#7A3E8A',L:'#B98A2F'};
function eyeSvg(x,y,r,kind,col){col=col||'#1E1B16';
 if(kind===0)return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*.42)+'" fill="'+col+'"/>';
 if(kind===1)return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(r*.5)+'" ry="'+(r*.68)+'" fill="'+col+'"/>';
 if(kind===2)return '<path d="M'+(x-r*.6)+' '+y+' Q'+x+' '+(y+r*.5)+' '+(x+r*.6)+' '+y+'" fill="none" stroke="'+col+'" stroke-width="'+(r*.35)+'" stroke-linecap="round"/>';
 if(kind===3)return '<path d="M'+x+' '+(y-r*.75)+' L'+(x+r*.18)+' '+(y-r*.15)+' L'+(x+r*.8)+' '+(y-r*.35)+' L'+(x+r*.4)+' '+(y+r*.35)+' L'+x+' '+(y+r*.15)+' L'+(x-r*.4)+' '+(y+r*.35)+' L'+(x-r*.8)+' '+(y-r*.35)+' L'+(x-r*.18)+' '+(y-r*.15)+' Z" fill="'+col+'"/>';
 if(kind===4)return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#F3EEE3" stroke="'+col+'" stroke-width="'+(r*.28)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.4)+'" fill="'+col+'"/>';
 return '<path d="M'+(x-r*.6)+' '+y+' Q'+x+' '+(y-r*.7)+' '+(x+r*.6)+' '+y+'" fill="none" stroke="'+col+'" stroke-width="'+(r*.35)+'" stroke-linecap="round"/>';
}
function mouthSvg(x,y,w,kind,col){col=col||'#1E1B16';
 if(kind===0)return '<path d="M'+(x-w/2)+' '+y+' Q'+x+' '+(y+w*.45)+' '+(x+w/2)+' '+y+'" fill="none" stroke="'+col+'" stroke-width="'+(w*.12+.6)+'" stroke-linecap="round"/>';
 if(kind===1)return '<line x1="'+(x-w/2)+'" y1="'+y+'" x2="'+(x+w/2)+'" y2="'+y+'" stroke="'+col+'" stroke-width="'+(w*.12+.6)+'" stroke-linecap="round"/>';
 if(kind===2)return '<ellipse cx="'+x+'" cy="'+(y+w*.2)+'" rx="'+(w*.34)+'" ry="'+(w*.42)+'" fill="'+col+'"/>';
 if(kind===3)return '<path d="M'+(x-w/2)+' '+(y-w*.1)+' L'+(x+w/2)+' '+(y-w*.1)+' L'+(x+w*.3)+' '+(y+w*.4)+' L'+(x+w*.12)+' '+y+' L'+(x-w*.12)+' '+(y+w*.4)+' L'+(x-w*.3)+' '+y+' Z" fill="#F3EEE3" stroke="'+col+'" stroke-width="'+(w*.09+.4)+'"/><path d="M'+(x-w*.28)+' '+(y-w*.1)+' L'+(x-w*.16)+' '+(y+w*.18)+' L'+(x-w*.05)+' '+(y-w*.1)+' Z" fill="'+col+'"/><path d="M'+(x+w*.28)+' '+(y-w*.1)+' L'+(x+w*.16)+' '+(y+w*.18)+' L'+(x+w*.05)+' '+(y-w*.1)+' Z" fill="'+col+'"/>';
 return '<path d="M'+(x-w/2)+' '+y+' L'+(x-w/3)+' '+(y-w*.3)+' L'+(x-w/6)+' '+y+' L'+x+' '+(y-w*.3)+' L'+(x+w/6)+' '+y+' L'+(x+w/3)+' '+(y-w*.3)+' L'+(x+w/2)+' '+y+'" fill="none" stroke="'+col+'" stroke-width="'+(w*.12+.6)+'" stroke-linejoin="round"/>';
}
function patternSvg(cx,cy,rx,ry,kind,col,rnd,uid){
 cx=+cx;cy=+cy;rx=+rx;ry=+ry;if(!kind)return '';
 let o='';
 if(kind===1){for(let i=0;i<5;i++){const a=rnd()*6.28,d=rnd()*.8;o+='<circle cx="'+(cx+Math.cos(a)*rx*d).toFixed(1)+'" cy="'+(cy+Math.sin(a)*ry*d).toFixed(1)+'" r="'+(1.4+rnd()*1.4).toFixed(1)+'" fill="'+col+'" opacity=".55"/>'}}
 else if(kind===2){for(let i=-3;i<=3;i++){o+='<rect x="'+(cx-rx)+'" y="'+(cy+i*ry/3.5-.9)+'" width="'+(rx*2)+'" height="1.8" fill="'+col+'" opacity=".45"/>'}}
 else if(kind===3){o+='<rect x="'+(cx-rx*.55)+'" y="'+(cy-ry*.5)+'" width="'+(rx*1.1)+'" height="'+(ry*.9)+'" fill="'+col+'" opacity=".5" transform="rotate('+((rnd()*14)-7).toFixed(1)+' '+cx+' '+cy+')"/>'}
 else {for(let i=0;i<4;i++){const x=cx+(rnd()*1.6-.8)*rx,y=cy+(rnd()*1.6-.8)*ry,s=1+rnd()*1.2;o+='<path d="M'+x+' '+(y-s)+' L'+(x+s*.3)+' '+(y-s*.3)+' L'+x+' '+y+' L'+(x+s*.3)+' '+(y+s*.3)+' L'+x+' '+(y+s)+' L'+(x-s*.3)+' '+(y+s*.3)+' L'+(x-s)+' '+y+' L'+(x-s*.3)+' '+(y-s*.3)+' Z" fill="'+col+'" opacity=".5"/>'}}
 return '<clipPath id="bd'+uid+'"><ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"/></clipPath><g clip-path="url(#bd'+uid+')">'+o+'</g>';
}
function accSvg(hx,hy,hr,kind,col,ink){
 if(!kind)return '';
 if(kind===1)return '<path d="M'+(hx-hr*1.15)+' '+(hy-hr*.55)+' A'+(hr*1.15)+' '+(hr*1.15)+' 0 0 1 '+(hx+hr*1.15)+' '+(hy-hr*.55)+' L'+(hx+hr*.8)+' '+(hy-hr*.75)+' L'+(hx-hr*.8)+' '+(hy-hr*.75)+' Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.4"/>';
 if(kind===2)return '<path d="M'+(hx-hr*.75)+' '+(hy-hr*.65)+' L'+(hx-hr*1.25)+' '+(hy-hr*1.55)+' L'+(hx-hr*.3)+' '+(hy-hr*.95)+' Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.3"/><path d="M'+(hx+hr*.75)+' '+(hy-hr*.65)+' L'+(hx+hr*1.25)+' '+(hy-hr*1.55)+' L'+(hx+hr*.3)+' '+(hy-hr*.95)+' Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.3"/>';
 if(kind===3)return '<line x1="'+hx+'" y1="'+(hy-hr*.9)+'" x2="'+hx+'" y2="'+(hy-hr*1.7)+'" stroke="'+ink+'" stroke-width="1.4"/><circle cx="'+hx+'" cy="'+(hy-hr*1.8)+'" r="'+(hr*.26)+'" fill="'+col+'" stroke="'+ink+'" stroke-width="1.2"/>';
 if(kind===4)return '<path d="M'+(hx-hr*.9)+' '+(hy-hr*.75)+' Q'+hx+' '+(hy-hr*1.35)+' '+(hx+hr*.9)+' '+(hy-hr*.75)+' L'+(hx+hr*.6)+' '+(hy-hr*.5)+' Q'+hx+' '+(hy-hr*.95)+' '+(hx-hr*.6)+' '+(hy-hr*.5)+' Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.2"/>';
 if(kind===5)return '<circle cx="'+(hx-hr*.5)+'" cy="'+hy+'" r="'+(hr*.42)+'" fill="none" stroke="'+ink+'" stroke-width="1.3"/><circle cx="'+(hx+hr*.5)+'" cy="'+hy+'" r="'+(hr*.42)+'" fill="none" stroke="'+ink+'" stroke-width="1.3"/><line x1="'+(hx-hr*.1)+'" y1="'+hy+'" x2="'+(hx+hr*.1)+'" y2="'+hy+'" stroke="'+ink+'" stroke-width="1.3"/>';
 if(kind===6)return '<path d="M'+(hx-hr*1.2)+' '+(hy+hr*.7)+' Q'+hx+' '+(hy+hr*1.15)+' '+(hx+hr*1.2)+' '+(hy+hr*.7)+' L'+(hx+hr*1.2)+' '+(hy+hr*.95)+' Q'+hx+' '+(hy+hr*1.4)+' '+(hx-hr*1.2)+' '+(hy+hr*.95)+' Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.2"/>';
 return '<path d="M'+(hx-hr*.95)+' '+(hy-hr*.8)+' L'+(hx-hr*.75)+' '+(hy-hr*1.35)+' L'+(hx-hr*.35)+' '+(hy-hr*1.05)+' L'+hx+' '+(hy-hr*1.45)+' L'+(hx+hr*.35)+' '+(hy-hr*1.05)+' L'+(hx+hr*.75)+' '+(hy-hr*1.35)+' L'+(hx+hr*.95)+' '+(hy-hr*.8)+' Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.3"/>';
}
function propSvg(px,py,kind,col,ink,pap){
 if(!kind||kind===0)return '';
 const g='stroke="'+ink+'" stroke-width="1.3"';
 if(kind===1)return '<g transform="translate('+px+','+py+')"><path d="M-3 0 L-3 -5 Q-3 -7 -1 -7 L5 -7 Q7 -7 7 -5 L7 0 Z" fill="'+pap+'" '+g+'/><path d="M7 -4 Q10 -3.5 10 -1.5 Q10 .5 7 0" fill="none" '+g+'/><path d="M-4 0 L8 0 L8 2 L-4 2 Z" fill="'+col+'" '+g+'/></g>';
 if(kind===2)return '<g transform="translate('+px+','+py+')"><rect x="-4" y="-6" width="8" height="9" rx="1" fill="'+pap+'" '+g+'/><path d="M-4 -3 L4 -3" stroke="'+ink+'" stroke-width="1"/><path d="M-2 -6 Q-2 -8 0 -8 Q2 -8 2 -6" fill="none" '+g+'/></g>';
 if(kind===3)return '<g transform="translate('+px+','+py+')"><rect x="-6" y="-5" width="12" height="8" rx="1" fill="'+col+'" '+g+'/><circle cx="-3" cy="1" r="1.6" fill="'+ink+'"/><circle cx="3" cy="1" r="1.6" fill="'+ink+'"/><rect x="-2" y="-8" width="1.2" height="3" fill="'+ink+'"/><rect x="1" y="-8" width="1.2" height="3" fill="'+ink+'"/></g>';
 if(kind===4)return '<g transform="translate('+px+','+py+')"><path d="M-5 -6 L-4 3 Q-4 5 -2 5 L1 5 Q3 5 3 3 L4 -6 Z" fill="'+col+'" '+g+'/><line x1="-4" y1="-3" x2="3.5" y2="-3" stroke="'+ink+'" stroke-width="1"/><line x1="3" y1="-6" x2="3" y2="-9" stroke="'+ink+'" stroke-width="1.2"/><line x1="4.5" y1="-6" x2="5.5" y2="-9" stroke="'+ink+'" stroke-width="1.2"/></g>';
 if(kind===5)return '<g transform="translate('+px+','+py+')"><line x1="-1" y1="4" x2="-1" y2="-6" stroke="'+ink+'" stroke-width="1.4"/><rect x="-1" y="-6" width="9" height="5" rx="1" fill="'+pap+'" '+g+'/><path d="M1 -4.5 L6 -4.5 M1 -3 L5 -3" stroke="'+ink+'" stroke-width=".8"/></g>';
 if(kind===6)return '<g transform="translate('+px+','+py+')"><path d="M-5 -3 Q-5 -6 -2 -6 L2 -6 Q5 -6 5 -3 L5 1 L4 4 L3 2 L-3 2 L-4 4 L-5 1 Z" fill="#E8B84B" stroke="'+ink+'" stroke-width="1.3"/><circle cx="-2" cy="-1.5" r=".7" fill="'+ink+'"/><circle cx="1" cy="-2.5" r=".7" fill="'+ink+'"/></g>';
 if(kind===7)return '<g transform="translate('+px+','+py+')"><rect x="-4" y="-5" width="8" height="10" rx="1" fill="'+col+'" '+g+'/><circle cx="0" cy="0" r="2.4" fill="none" stroke="'+pap+'" stroke-width="1.1"/></g>';
 if(kind===8)return '<g transform="translate('+px+','+py+')"><ellipse cx="0" cy="0" rx="4" ry="4.6" fill="'+col+'" stroke="'+ink+'" stroke-width="1.2"/><path d="M0 -4.6 Q1.5 -8 0 -9" fill="none" stroke="'+ink+'" stroke-width="1.1"/></g>';
 return '<g transform="translate('+px+','+py+')"><path d="M-3 -5 L3 -5 L4 4 L-4 4 Z" fill="'+col+'" stroke="'+ink+'" stroke-width="1.2"/><ellipse cx="0" cy="-5" rx="3" ry="1.2" fill="'+pap+'" stroke="'+ink+'" stroke-width="1"/></g>';
}
/* --- scenes: one per card, each its own backdrop --- */
const SCENE=[
 (R,P,h)=>{let r='';const rc=9+Math.floor(R()*7),rx=44+R()*12,ry=38+R()*14;for(let i=0;i<rc;i++){const a=(i/rc)*6.283+R()*.12,w=.05+R()*.05;r+='<path d="M'+rx+' '+ry+' L'+(rx+90*Math.cos(a-w)).toFixed(1)+' '+(ry+90*Math.sin(a-w)).toFixed(1)+' L'+(rx+90*Math.cos(a+w)).toFixed(1)+' '+(ry+90*Math.sin(a+w)).toFixed(1)+' Z" fill="'+(i%2?P[2]:'#FFFFFF')+'" opacity="'+(h?.24:.15)+'"/>'}return r},
 (R,P,h)=>{let r='';for(let i=0;i<7;i++)for(let j=0;j<10;j++){if((i+j)%2)r+='<rect x="'+(i*14.3)+'" y="'+(j*14)+'" width="14.3" height="14" fill="'+(i%3?P[2]:P[1])+'" opacity="'+(h?.2:.11)+'"/>'}return r},
 (R,P,h)=>{let r='<rect x="8" y="18" width="84" height="88" rx="4" fill="'+(h?'#FFF':'#F6F1E4')+'" stroke="#1E1B16" stroke-width="1.6" opacity=".8"/><rect x="8" y="18" width="84" height="12" fill="'+P[1]+'" opacity=".35"/>';for(let i=0;i<3;i++)r+='<rect x="'+(16+i*24)+'" y="34" width="16" height="20" fill="'+P[2]+'" opacity=".22"/>';return r},
 (R,P,h)=>{let r='<path d="M0 24 L100 24 L92 44 L8 44 Z" fill="'+P[1]+'" opacity=".3"/><rect x="30" y="44" width="40" height="52" rx="2" fill="#1E1B16" opacity=".14"/><circle cx="50" cy="70" r="14" fill="'+(h?'#FFF':P[2])+'" opacity="'+(h?.3:.25)+'"/>';return r},
 (R,P,h)=>{let r='';for(let i=0;i<4;i++)r+='<path d="M'+(i*26-4)+' 106 Q'+(i*26+9)+' 96 '+(i*26+22)+' 106 L'+(i*26+22)+' 140 L'+(i*26-4)+' 140 Z" fill="'+P[1]+'" opacity=".22"/><circle cx="76" cy="24" r="9" fill="'+P[2]+'" opacity="'+(h?.4:.28)+'"/>';return r},
 (R,P,h)=>{let r='<rect width="100" height="140" fill="'+(h?'#3A3140':P[0])+'"/>';for(let i=0;i<26;i++)r+='<circle cx="'+(R()*100).toFixed(1)+'" cy="'+(R()*130).toFixed(1)+'" r="'+(.4+R()*.9).toFixed(1)+'" fill="#F3EEE3" opacity="'+(.3+R()*.5).toFixed(2)+'"/>';return r},
 (R,P,h)=>{let r='<path d="M0 30 Q50 12 100 30 L100 0 L0 0 Z" fill="'+P[1]+'" opacity=".35"/>';for(let i=0;i<5;i++)r+='<circle cx="'+(8+i*21)+'" cy="'+(24+((i%2)*4))+'" r="2" fill="'+P[2]+'" opacity=".7"/>';return r},
 (R,P,h)=>{let r='';const cx=50,cy=62;for(let i=4;i>0;i--)r+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(i*11)+'" fill="none" stroke="'+(i%2?P[2]:P[1])+'" stroke-width="'+(i*2.4)+'" opacity="'+(h?.3:.16)+'"/>';return r},
 (R,P,h)=>{let r='<path d="M0 96 Q22 78 44 92 Q66 104 100 88 L100 140 L0 140 Z" fill="'+P[1]+'" opacity=".3"/><path d="M0 112 Q30 98 60 110 Q80 118 100 108 L100 140 L0 140 Z" fill="'+P[2]+'" opacity=".22"/><circle cx="80" cy="26" r="10" fill="'+P[2]+'" opacity=".3"/>';return r},
 (R,P,h)=>{let r='<rect x="0" y="78" width="100" height="62" fill="'+P[1]+'" opacity=".18"/>';const hs=[26,40,18,48,34,56,22];for(let i=0;i<7;i++)r+='<rect x="'+(i*14.4)+'" y="'+(140-hs[i])+'" width="12" height="'+hs[i]+'" fill="'+P[1]+'" opacity="'+(i%2?.3:.2)+'"/><rect x="'+(i*14.4+4)+'" y="'+(140-hs[i]+5)+'" width="3" height="3" fill="'+P[2]+'"/>';return r},
 (R,P,h)=>{let r='<rect x="14" y="16" width="72" height="30" rx="3" fill="'+P[1]+'" opacity="'+(h?.5:.3)+'"/>';for(let i=0;i<8;i++)r+='<circle cx="'+(20+i*8.6)+'" cy="26" r="2" fill="'+(i%3?'#F3EEE3':P[2])+'" opacity=".85"/>';r+='<rect x="14" y="46" width="72" height="4" fill="#1E1B16" opacity=".4"/>';return r},
 (R,P,h)=>{let r='';for(let i=0;i<6;i++)r+='<line x1="'+(i*20-10)+'" y1="140" x2="'+(i*20+30)+'" y2="0" stroke="'+P[1]+'" stroke-width="'+(3+i%2*2)+'" opacity="'+(h?.3:.14)+'"/>';return r},
];
/* --- the twenty-one figure archetypes --- */
function FIG(a,sp,P,R,ink,pap,uid){
 const s=.92+R()*.3, cx=48+R()*6, cy=56+R()*6;
 const X=v=>+(cx+v*s).toFixed(2),Y=v=>+(cy+v*s).toFixed(2),SS=v=>+(v*s).toFixed(2);
 const e=sp.e,m=sp.m;const col=P[1],acc=P[2];
 const F=(inner)=>'<g stroke="'+ink+'" stroke-width="1.6" fill="'+col+'">'+inner+'</g>';
 const head=(hx,hy,hr,fc)=>{fc=fc||col;const Xn=v=>cx+v*s,Yn=v=>cy+v*s;return eyeSvg(Xn(hx-hr*.45),Yn(hy),hr*.42,e)+eyeSvg(Xn(hx+hr*.45),Yn(hy),hr*.42,e)+mouthSvg(Xn(hx),Yn(hy+hr*.42),hr*.9,m)};
 const pat=(bx,by,brx,bry,fc)=>patternSvg(X(bx),Y(by),SS(brx),SS(bry),sp.g,acc,R,uid)+(fc||'');
 let svg='',hd=null;
 switch(a){
 case 'blob':{hd=[0,-6,9];svg=F('<ellipse cx="'+cx+'" cy="'+Y(8)+'" rx="'+SS(16)+'" ry="'+SS(15)+'"/>'+pat(0,8,16,15)
  +'<path d="M'+X(-6)+' '+Y(-7)+' L'+X(-9)+' '+Y(-14)+' M'+X(6)+' '+Y(-7)+' L'+X(9)+' '+Y(-14)+'" fill="none" stroke-linecap="round"/>'
  +'<path d="M'+X(-9)+' '+Y(18)+' L'+X(-7)+' '+Y(26)+' M'+X(9)+' '+Y(18)+' L'+X(7)+' '+Y(26)+'" stroke-linecap="round" fill="none" stroke-width="2.6"/>')+head(0,-6,9);break}
 case 'cat':{hd=[0,-8,8];svg=F('<ellipse cx="'+cx+'" cy="'+Y(10)+'" rx="'+SS(13)+'" ry="'+SS(10)+'"/>'
  +'<circle cx="'+cx+'" cy="'+Y(-6)+'" r="'+SS(9)+'"/>'+pat(-2,-8,9,9)
  +'<path d="M'+X(-8)+' '+Y(-11)+' L'+X(-10)+' '+Y(-18)+' L'+X(-3)+' '+Y(-13)+' Z" fill="'+acc+'"/><path d="M'+X(8)+' '+Y(-11)+' L'+X(10)+' '+Y(-18)+' L'+X(3)+' '+Y(-13)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(12)+' '+Y(8)+' Q'+X(22)+' '+Y(4)+' '+X(20)+' '+Y(-4)+'" fill="none" stroke-width="2.6" stroke-linecap="round"/>'
  +'<path d="M'+X(-8)+' '+Y(19)+' L'+X(-9)+' '+Y(26)+' M'+X(0)+' '+Y(20)+' L'+X(0)+' '+Y(27)+' M'+X(8)+' '+Y(19)+' L'+X(9)+' '+Y(26)+'" stroke-linecap="round" fill="none" stroke-width="2.2"/>')+head(0,-6,8);break}
 case 'dog':{hd=[-9,-6,8];svg=F('<ellipse cx="'+cx+'" cy="'+Y(10)+'" rx="'+SS(15)+'" ry="'+SS(9)+'"/>'
  +'<circle cx="'+X(-9)+'" cy="'+Y(-5)+'" r="'+SS(8)+'"/>'+pat(2,10,15,9)
  +'<ellipse cx="'+X(-15)+'" cy="'+Y(-8)+'" rx="'+SS(3)+'" ry="'+SS(5)+'" fill="'+acc+'"/>'
  +'<circle cx="'+X(-3)+'" cy="'+Y(-18)+'" r="'+SS(2)+'" fill="'+acc+'"/><path d="M'+X(-3)+' '+Y(-13)+' L'+X(-3)+' '+Y(-16)+'" stroke-width="1.2"/>'
  +'<path d="M'+X(-15)+' '+Y(9)+' L'+X(-17)+' '+Y(18)+' M'+X(-3)+' '+Y(19)+' L'+X(-4)+' '+Y(26)+' M'+X(5)+' '+Y(19)+' L'+X(6)+' '+Y(26)+' M'+X(12)+' '+Y(18)+' L'+X(14)+' '+Y(25)+'" stroke-linecap="round" fill="none" stroke-width="2.2"/>'
  +'<path d="M'+X(14)+' '+Y(6)+' Q'+X(23)+' '+Y(2)+' '+X(22)+' '+Y(-4)+'" fill="none" stroke-width="2.4" stroke-linecap="round"/>')+head(-9,-5,8);break}
 case 'bot':{hd=[0,-8,10];svg=F('<rect x="'+X(-12)+'" y="'+Y(-2)+'" width="'+SS(24)+'" height="'+SS(18)+'" rx="2.5"/>'
  +'<rect x="'+X(-8)+'" y="'+Y(-18)+'" width="'+SS(16)+'" height="'+SS(14)+'" rx="2"/>'+pat(0,7,12,9)
  +'<rect x="'+X(-5)+'" y="'+Y(-14)+'" width="'+SS(4)+'" height="'+SS(4)+'" fill="'+ink+'" stroke="none"/><rect x="'+X(2)+'" y="'+Y(-14)+'" width="'+SS(4)+'" height="'+SS(4)+'" fill="'+ink+'" stroke="none"/>'
  +'<rect x="'+X(-6)+'" y="'+Y(-7)+'" width="'+SS(12)+'" height="'+SS(2.4)+'" fill="'+ink+'" stroke="none"/>'
  +'<rect x="'+X(-17)+'" y="'+Y(2)+'" width="'+SS(5)+'" height="'+SS(10)+'" rx="1.5" fill="'+acc+'"/><rect x="'+X(12)+'" y="'+Y(2)+'" width="'+SS(5)+'" height="'+SS(10)+'" rx="1.5" fill="'+acc+'"/>'
  +'<line x1="'+cx+'" y1="'+Y(-18)+'" x2="'+cx+'" y2="'+Y(-23)+'" stroke-width="1.4"/><circle cx="'+cx+'" cy="'+Y(-25)+'" r="'+SS(2)+'" fill="'+acc+'"/>'
  +'<rect x="'+X(-8)+'" y="'+Y(16)+'" width="'+SS(6)+'" height="'+SS(8)+'" rx="1"/><rect x="'+X(2)+'" y="'+Y(16)+'" width="'+SS(6)+'" height="'+SS(8)+'" rx="1"/>')+head(0,-11,8);break}
 case 'ghost':{hd=[0,-4,10];let wob='';for(let i=1;i<=6;i++){const xr=13-i*(26/6),x=X(xr),yl=Y(18),yd=Y(22);wob+=(i%2?' Q'+((cx+((xr+(xr+26/6))/2)*s)).toFixed(1)+' '+yd+' '+x+' '+yl:' L'+x+' '+yl)}
  svg=F('<path d="M'+X(-13)+' '+Y(18)+' L'+X(-13)+' '+Y(2)+' Q'+cx+' '+Y(-16)+' '+X(13)+' '+Y(2)+' L'+X(13)+' '+Y(18)+wob+' Z" fill="'+pap+'"/>'+pat(0,4,13,12,pap?'':''))+head(0,-2,10,pap);break}
 case 'skater':{hd=[-1,-12,7];svg='<g stroke="'+ink+'" stroke-width="1.6" fill="none">'
  +'<rect x="'+X(-5)+'" y="'+Y(-21)+'" width="'+SS(13)+'" height="'+SS(5)+'" rx="2" fill="'+acc+'"/>'
  +'<circle cx="'+X(-1)+'" cy="'+Y(-12)+'" r="'+SS(6)+'" fill="'+pap+'"/>'+head(-1,-12,7,pap)
  +'<path d="M'+X(-6)+' '+Y(-5)+' L'+X(5)+' '+Y(6)+' L'+X(4)+' '+Y(13)+' M'+X(-6)+' '+Y(-5)+' L'+X(-10)+' '+Y(8)+'" stroke-linecap="round" stroke-width="3.2"/>'
  +'<rect x="'+X(-12)+'" y="'+Y(15)+'" width="'+SS(24)+'" height="'+SS(3)+'" rx="1.5" fill="'+col+'"/>'
  +'<circle cx="'+X(-7)+'" cy="'+Y(20)+'" r="'+SS(2.4)+'" fill="'+ink+'" stroke="none"/><circle cx="'+X(7)+'" cy="'+Y(20)+'" r="'+SS(2.4)+'" fill="'+ink+'" stroke="none"/>'
  +'<path d="M'+X(9)+' '+Y(-18)+' L'+X(17)+' '+Y(-15)+' M'+X(10)+' '+Y(-11)+' L'+X(18)+' '+Y(-9)+'" stroke="'+acc+'" stroke-width="1.6"/></g>';break}
 case 'bird':{hd=[3,0,7];svg=F('<circle cx="'+cx+'" cy="'+Y(8)+'" r="'+SS(11)+'"/>'+pat(0,8,11,11)
  +'<circle cx="'+X(3)+'" cy="'+Y(2)+'" r="'+SS(5.5)+'" fill="'+pap+'"/>'+head(3,0,5.5,pap)
  +'<path d="M'+X(8)+' '+Y(3)+' L'+X(16)+' '+Y(5)+' L'+X(8)+' '+Y(8)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(-10)+' '+Y(8)+' Q'+X(-2)+' '+Y(3)+' '+X(-4)+' '+Y(13)+' Q'+X(-12)+' '+Y(16)+' '+X(-10)+' '+Y(8)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(-2)+' '+Y(18)+' L'+X(-2)+' '+Y(23)+' M'+X(4)+' '+Y(18)+' L'+X(4)+' '+Y(23)+'" stroke-width="1.8" fill="none"/>'
  +'<path d="M'+X(-6)+' '+Y(-2)+' Q'+X(-14)+' '+Y(-8)+' '+X(-10)+' '+Y(-13)+'" fill="none" stroke="'+acc+'" stroke-width="1.6"/>');break}
 case 'fang':{hd=[0,-6,9];svg=F('<path d="M'+X(-9)+' '+Y(-13)+' L'+X(-14)+' '+Y(-25)+' L'+X(-4)+' '+Y(-16)+' Z" fill="'+acc+'"/><path d="M'+X(9)+' '+Y(-13)+' L'+X(14)+' '+Y(-25)+' L'+X(4)+' '+Y(-16)+' Z" fill="'+acc+'"/>'
  +'<ellipse cx="'+cx+'" cy="'+Y(4)+'" rx="'+SS(13)+'" ry="'+SS(15)+'"/>'+pat(0,4,13,15)
  +'<path d="M'+X(-6)+' '+Y(9)+' L'+X(6)+' '+Y(9)+' L'+X(3)+' '+Y(13)+' L'+X(0)+' '+Y(9)+' L'+X(-3)+' '+Y(13)+' Z" fill="'+pap+'"/>'
  +'<path d="M'+X(-13)+' '+Y(2)+' Q'+X(-22)+' '+Y(9)+' '+X(-16)+' '+Y(16)+' M'+X(13)+' '+Y(2)+' Q'+X(22)+' '+Y(9)+' '+X(16)+' '+Y(16)+'" fill="none" stroke-width="3" stroke-linecap="round"/>')+head(0,-6,9);break}
 case 'golem':{hd=[0,-11,9];svg=F('<rect x="'+X(-15)+'" y="'+Y(1)+'" width="'+SS(30)+'" height="'+SS(22)+'" rx="2"/>'
  +'<rect x="'+X(-9)+'" y="'+Y(-21)+'" width="'+SS(18)+'" height="'+SS(15)+'" rx="2"/>'+pat(0,11,15,11)
  +'<rect x="'+X(-5)+'" y="'+Y(-17)+'" width="'+SS(4)+'" height="'+SS(4)+'" fill="'+ink+'" stroke="none"/><rect x="'+X(2)+'" y="'+Y(-17)+'" width="'+SS(4)+'" height="'+SS(4)+'" fill="'+ink+'" stroke="none"/>'
  +'<rect x="'+X(-20)+'" y="'+Y(4)+'" width="'+SS(6)+'" height="'+SS(14)+'" rx="2" fill="'+acc+'"/><rect x="'+X(14)+'" y="'+Y(4)+'" width="'+SS(6)+'" height="'+SS(14)+'" rx="2" fill="'+acc+'"/>'
  +'<rect x="'+X(-5)+'" y="'+Y(-9)+'" width="'+SS(10)+'" height="'+SS(2.6)+'" fill="'+ink+'" stroke="none"/>'
  +'<rect x="'+X(-10)+'" y="'+Y(23)+'" width="'+SS(8)+'" height="'+SS(6)+'" rx="1"/><rect x="'+X(2)+'" y="'+Y(23)+'" width="'+SS(8)+'" height="'+SS(6)+'" rx="1"/>')+head(0,-14,8);break}
 case 'fish':{hd=[4,-2,7];svg=F('<ellipse cx="'+cx+'" cy="'+Y(8)+'" rx="'+SS(15)+'" ry="'+SS(10)+'"/>'+pat(0,8,15,10)
  +'<path d="M'+X(-14)+' '+Y(8)+' L'+X(-23)+' '+Y(0)+' L'+X(-21)+' '+Y(10)+' L'+X(-24)+' '+Y(16)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(-4)+' '+Y(-2)+' L'+X(0)+' '+Y(-9)+' L'+X(5)+' '+Y(-2)+' Z" fill="'+acc+'"/>'
  +head(6,-2,6)+eyeSvg(X(-6),Y(6),SS(1.8),e)
  +'<circle cx="'+X(12)+'" cy="'+Y(14)+'" r="'+SS(2)+'" fill="'+acc+'" stroke="none"/>');break}
 case 'worm':{hd=[8,10,7];svg=F('<path d="M'+X(-14)+' '+Y(12)+' Q'+X(-10)+' '+Y(-4)+' '+X(0)+' '+Y(2)+' Q'+X(10)+' '+Y(8)+' '+X(12)+' '+Y(-2)+' Q'+X(14)+' '+Y(-10)+' '+X(8)+' '+Y(-12)+'" fill="none" stroke-width="'+SS(7)+'" stroke-linecap="round"/>'+pat(0,2,12,10)
  +'<circle cx="'+X(8)+'" cy="'+Y(-9)+'" r="'+SS(7)+'" fill="'+col+'"/>'+head(8,-10,7)
  +'<path d="M'+X(12)+' '+Y(-14)+' L'+X(15)+' '+Y(-19)+'" stroke-width="1.3" fill="none"/><circle cx="'+X(15)+'" cy="'+Y(-20)+'" r="'+SS(1.3)+'" fill="'+acc+'" stroke="none"/>');break}
 case 'snail':{hd=[4,-8,7];svg=F('<path d="M'+X(-16)+' '+Y(14)+' Q'+X(-2)+' '+Y(20)+' '+X(14)+' '+Y(12)+'" fill="none" stroke-width="'+SS(5)+'" stroke-linecap="round"/>'
  +'<circle cx="'+X(0)+'" cy="'+Y(2)+'" r="'+SS(11)+'"/>'+pat(0,2,11,11)
  +'<path d="M'+X(-2)+' '+Y(-2)+' A'+SS(5)+' '+SS(5)+' 0 1 1 '+X(4)+' '+Y(4)+'" fill="none" stroke="'+pap+'" stroke-width="1.6"/>'
  +'<circle cx="'+X(10)+'" cy="'+Y(-6)+'" r="'+SS(7)+'" fill="'+col+'"/>'+head(10,-7,6.5)
  +'<path d="M'+X(8)+' '+Y(-12)+' L'+X(7)+' '+Y(-18)+' M'+X(13)+' '+Y(-12)+' L'+X(14)+' '+Y(-18)+'" stroke-width="1.2" fill="none"/><circle cx="'+X(7)+'" cy="'+Y(-19)+'" r="'+SS(1.2)+'" fill="'+ink+'" stroke="none"/><circle cx="'+X(14)+'" cy="'+Y(-19)+'" r="'+SS(1.2)+'" fill="'+ink+'" stroke="none"/>');break}
 case 'bat':{hd=[0,-6,8];svg=F('<ellipse cx="'+cx+'" cy="'+Y(6)+'" rx="'+SS(10)+'" ry="'+SS(12)+'"/>'+pat(0,6,10,12)
  +'<path d="M'+X(-9)+' '+Y(-2)+' Q'+X(-26)+' '+Y(-12)+' '+X(-24)+' '+Y(8)+' Q'+X(-16)+' '+Y(2)+' '+X(-9)+' '+Y(8)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(9)+' '+Y(-2)+' Q'+X(26)+' '+Y(-12)+' '+X(24)+' '+Y(8)+' Q'+X(16)+' '+Y(2)+' '+X(9)+' '+Y(8)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(-6)+' '+Y(-16)+' L'+X(-7)+' '+Y(-22)+' L'+X(-2)+' '+Y(-18)+' Z" fill="'+acc+'"/><path d="M'+X(6)+' '+Y(-16)+' L'+X(7)+' '+Y(-22)+' L'+X(2)+' '+Y(-18)+' Z" fill="'+acc+'"/>'
  +head(0,-5,8));break}
 case 'crab':{hd=[0,2,8];svg=F('<ellipse cx="'+cx+'" cy="'+Y(10)+'" rx="'+SS(14)+'" ry="'+SS(9)+'"/>'+pat(0,10,14,9)
  +'<circle cx="'+X(-5)+'" cy="'+Y(-4)+'" r="'+SS(3)+'" fill="'+pap+'" stroke-width="1.4"/><circle cx="'+X(5)+'" cy="'+Y(-4)+'" r="'+SS(3)+'" fill="'+pap+'" stroke-width="1.4"/>'
  +head(0,-4,7,pap)
  +'<path d="M'+X(-14)+' '+Y(4)+' Q'+X(-24)+' '+Y(-4)+' '+X(-20)+' '+Y(-12)+' M'+X(14)+' '+Y(4)+' Q'+X(24)+' '+Y(-4)+' '+X(20)+' '+Y(-12)+'" fill="none" stroke-width="2.2" stroke-linecap="round"/>'
  +'<path d="M'+X(-22)+' '+Y(-14)+' L'+X(-17)+' '+Y(-18)+' L'+X(-19)+' '+Y(-11)+' Z" fill="'+acc+'"/><path d="M'+X(22)+' '+Y(-14)+' L'+X(17)+' '+Y(-18)+' L'+X(19)+' '+Y(-11)+' Z" fill="'+acc+'"/>'
  +'<path d="M'+X(-8)+' '+Y(19)+' L'+X(-9)+' '+Y(25)+' M'+X(0)+' '+Y(19)+' L'+X(0)+' '+Y(26)+' M'+X(8)+' '+Y(19)+' L'+X(9)+' '+Y(25)+'" stroke-linecap="round" fill="none" stroke-width="1.8"/>');break}
 case 'octo':{hd=[0,-2,9];svg=F('<ellipse cx="'+cx+'" cy="'+Y(2)+'" rx="'+SS(12)+'" ry="'+SS(11)+'"/>'+pat(0,2,12,11)
  +head(0,-2,8)
  +[0,1,2,3].map(i=>'<path d="M'+X(-9+i*6)+' '+Y(10)+' Q'+X(-11+i*6)+' '+Y(19)+' '+X(-13+i*7)+' '+Y(22)+'" fill="none" stroke-width="'+SS(3)+'" stroke-linecap="round"/>').join('')
  +'<circle cx="'+X(-6)+'" cy="'+Y(-6)+'" r="'+SS(1.6)+'" fill="'+acc+'" stroke="none"/><circle cx="'+X(6)+'" cy="'+Y(-6)+'" r="'+SS(1.6)+'" fill="'+acc+'" stroke="none"/>');break}
 case 'shroom':{hd=[0,0,8];svg=F('<rect x="'+X(-6)+'" y="'+Y(6)+'" width="'+SS(12)+'" height="'+SS(14)+'" rx="3" fill="'+pap+'"/>'
  +'<path d="M'+X(-15)+' '+Y(7)+' Q'+cx+' '+Y(-13)+' '+X(15)+' '+Y(7)+' Z" fill="'+col+'"/>'+pat(0,0,14,7)
  +'<circle cx="'+X(-7)+'" cy="'+Y(1)+'" r="'+SS(2.6)+'" fill="'+pap+'"/><circle cx="'+X(5)+'" cy="'+Y(-3)+'" r="'+SS(2)+'" fill="'+pap+'"/><circle cx="'+X(9)+'" cy="'+Y(3)+'" r="'+SS(1.6)+'" fill="'+pap+'"/>'
  +head(0,0,7,pap)
  +'<path d="M'+X(-8)+' '+Y(20)+' L'+X(-8)+' '+Y(25)+' M'+X(0)+' '+Y(20)+' L'+X(0)+' '+Y(26)+' M'+X(8)+' '+Y(20)+' L'+X(8)+' '+Y(25)+'" stroke-linecap="round" fill="none" stroke-width="1.8"/>');break}
 case 'cactus':{hd=[0,-4,7];svg=F('<path d="M'+X(-8)+' '+Y(24)+' L'+X(-8)+' '+Y(-6)+' Q'+X(-8)+' '+Y(-14)+' '+cx+' '+Y(-14)+' Q'+X(8)+' '+Y(-14)+' '+X(8)+' '+Y(-6)+' L'+X(8)+' '+Y(24)+' Z" fill="'+col+'"/>'+pat(0,6,8,16)
  +'<path d="M'+X(-8)+' '+Y(2)+' Q'+X(-16)+' '+Y(2)+' '+X(-16)+' '+Y(-6)+' L'+X(-16)+' '+Y(-2)+' Q'+X(-16)+' '+Y(6)+' '+X(-8)+' '+Y(6)+' Z" fill="'+col+'"/>'
  +'<path d="M'+X(8)+' '+Y(8)+' Q'+X(16)+' '+Y(8)+' '+X(16)+' '+Y(0)+' L'+X(16)+' '+Y(4)+' Q'+X(16)+' '+Y(12)+' '+X(8)+' '+Y(12)+' Z" fill="'+col+'"/>'
  +[0,1,2,3,4].map(i=>'<line x1="'+X(-8+(i%3)*8)+'" y1="'+Y(-10+i*6)+'" x2="'+X(-10+(i%3)*8)+'" y2="'+Y(-11+i*6)+'" stroke-width="1.1"/>').join('')
  +head(0,-6,6.5));break}
 case 'tv':{hd=[0,-6,10];svg=F('<rect x="'+X(-13)+'" y="'+Y(-18)+'" width="'+SS(26)+'" height="'+SS(22)+'" rx="3"/>'
  +'<rect x="'+X(-10)+'" y="'+Y(-15)+'" width="'+SS(20)+'" height="'+SS(15)+'" rx="2" fill="'+pap+'"/>'+pat(0,-8,10,7)
  +'<rect x="'+X(-6)+'" y="'+Y(4)+'" width="'+SS(12)+'" height="'+SS(8)+'" rx="1.5"/>'
  +'<line x1="'+X(-9)+'" y1="'+Y(8)+'" x2="'+X(-5)+'" y2="'+Y(8)+'" stroke-width="1.2"/><line x1="'+X(5)+'" y1="'+Y(8)+'" x2="'+X(9)+'" y2="'+Y(8)+'" stroke-width="1.2"/>'
  +'<line x1="'+X(-13)+'" y1="'+Y(-20)+'" x2="'+X(-7)+'" y2="'+Y(-24)+'" stroke-width="1.4"/><line x1="'+X(13)+'" y1="'+Y(-20)+'" x2="'+X(7)+'" y2="'+Y(-24)+'" stroke-width="1.4"/>'
  +'<rect x="'+X(-3)+'" y="'+Y(-12)+'" width="'+SS(4)+'" height="'+SS(3)+'" fill="'+acc+'" stroke="none"/><rect x="'+X(2)+'" y="'+Y(-12)+'" width="'+SS(4)+'" height="'+SS(3)+'" fill="'+acc+'" stroke="none"/>'
  +mouthSvg(X(0),Y(-7),SS(6),m)
  +'<rect x="'+X(-6)+'" y="'+Y(20)+'" width="'+SS(12)+'" height="'+SS(4)+'" rx="1" fill="'+acc+'"/>')+head(0,-8,9);break}
 case 'mummy':{hd=[0,-8,9];svg=F('<ellipse cx="'+cx+'" cy="'+Y(8)+'" rx="'+SS(12)+'" ry="'+SS(16)+'"/>'
  +[0,1,2,3,4,5].map(i=>'<line x1="'+X(-12)+'" y1="'+Y(-6+i*5)+'" x2="'+X(12)+'" y2="'+Y(-8+i*5)+'" stroke="'+pap+'" stroke-width="1.7"/>').join('')
  +'<path d="M'+X(-8)+' '+Y(-14)+' Q'+cx+' '+Y(-22)+' '+X(8)+' '+Y(-14)+'" fill="none" stroke="'+pap+'" stroke-width="1.7"/>'
  +eyeSvg(X(-4.5),Y(-8),SS(2),1,'#3A2E28')+eyeSvg(X(4.5),Y(-8),SS(2),1,'#3A2E28')
  +'<path d="M'+X(-9)+' '+Y(12)+' L'+X(-13)+' '+Y(20)+' M'+X(9)+' '+Y(12)+' L'+X(13)+' '+Y(20)+'" stroke-linecap="round" stroke-width="'+SS(3.4)+'"/>'
  +'<path d="M'+X(-5)+' '+Y(24)+' L'+X(-5)+' '+Y(30)+' M'+X(5)+' '+Y(24)+' L'+X(5)+' '+Y(30)+'" stroke-linecap="round" stroke-width="'+SS(3)+'"/>')+head(0,-8,8);break}
 default:{ /* ufo */ hd=[0,-8,8];svg=F('<path d="M'+X(-8)+' '+Y(-6)+' Q'+cx+' '+Y(-18)+' '+X(8)+' '+Y(-6)+' Z" fill="'+pap+'"/>'
  +'<ellipse cx="'+cx+'" cy="'+Y(-4)+'" rx="'+SS(16)+'" ry="'+SS(5)+'"/>'
  +'<ellipse cx="'+cx+'" cy="'+Y(-2)+'" rx="'+SS(10)+'" ry="'+SS(2.6)+'" fill="'+acc+'" stroke="none" opacity=".5"/>'
  +[0,1,2].map(i=>'<circle cx="'+X(-8+i*8)+'" cy="'+Y(-4)+'" r="'+SS(1.6)+'" fill="'+acc+'" stroke="none"/>').join('')
  +'<path d="M'+X(-4)+' '+Y(2)+' L'+X(-7)+' '+Y(9)+' M'+X(0)+' '+Y(3)+' L'+X(0)+' '+Y(11)+' M'+X(4)+' '+Y(2)+' L'+X(7)+' '+Y(9)+'" stroke="'+acc+'" stroke-width="1.2" stroke-dasharray="2 2" fill="none"/>'
  +head(0,-10,6,pap));break}
 }
 return {svg:svg,hd:hd,pose:sp.o};
}
function detailPass(A,R,P,INK,PPR,f){
 let o='';
 const hx=48+f.hd[0],hy=56+f.hd[1],hr=f.hd[2];
 const bs=Math.floor(R()*3),ey=hy-hr*.42,w=hr*.5;
 if(bs===0)o+='<path d="M'+(hx-w)+' '+ey+' Q'+hx+' '+(ey-hr*.3)+' '+(hx+w)+' '+ey+'" fill="none" stroke="'+INK+'" stroke-width="1.1" stroke-linecap="round"/>';
 else if(bs===1)o+='<line x1="'+(hx-w)+'" y1="'+(ey-hr*.14)+'" x2="'+(hx+w*.45)+'" y2="'+(ey-hr*.02)+'" stroke="'+INK+'" stroke-width="1.1" stroke-linecap="round"/><line x1="'+(hx+w*.2)+'" y1="'+(ey-hr*.02)+'" x2="'+(hx+w)+'" y2="'+(ey-hr*.2)+'" stroke="'+INK+'" stroke-width="1.1" stroke-linecap="round"/>';
 else o+='<path d="M'+(hx-w)+' '+(ey-hr*.12)+' L'+hx+' '+ey+' L'+(hx+w)+' '+(ey-hr*.12)+'" fill="none" stroke="'+INK+'" stroke-width="1.1"/>';
 const bc=P[2];
 o+='<ellipse cx="'+(hx-hr*.85)+'" cy="'+(hy+hr*.3)+'" rx="'+(hr*.3)+'" ry="'+(hr*.18)+'" fill="'+bc+'" opacity=".2"/>'
  +'<ellipse cx="'+(hx+hr*.85)+'" cy="'+(hy+hr*.3)+'" rx="'+(hr*.3)+'" ry="'+(hr*.18)+'" fill="'+bc+'" opacity=".2"/>'
  +'<ellipse cx="'+(hx-hr*.32)+'" cy="'+(hy-hr*.38)+'" rx="'+(hr*.5)+'" ry="'+(hr*.26)+'" fill="#FFFFFF" opacity=".1"/>';
 const n=1+Math.floor(R()*3);
 for(let i=0;i<n;i++){const x=10+R()*80,y=8+R()*42,s=1.5+R()*2.1;o+='<path d="M'+x+' '+(y-s)+' L'+(x+s*.32)+' '+(y-s*.32)+' L'+x+' '+y+' L'+(x+s*.32)+' '+(y+s*.32)+' L'+x+' '+(y+s)+' L'+(x-s*.32)+' '+(y+s*.32)+' L'+x+' '+y+' L'+(x-s*.32)+' '+(y-s*.32)+' Z" fill="'+PPR+'" opacity=".7"/>';}
 return o;
}
function rarityFx(def,uid,rc,R){
 const rar=def.r||'C';let o='';
 if(rar==='U'){o+='<path d="M5 14 L14 5" stroke="'+rc+'" stroke-width="1.4"/><path d="M86 5 L95 14" stroke="'+rc+'" stroke-width="1.4"/><path d="M5 126 L14 135" stroke="'+rc+'" stroke-width="1.4"/><path d="M86 135 L95 126" stroke="'+rc+'" stroke-width="1.4"/>';}
 if(rar==='R'){o+='<path d="M-6 124 L64 -6 L79 -6 L9 134 Z" fill="#FFFFFF" opacity=".1"/><path d="M16 132 L86 2 L92 2 L22 134 Z" fill="#FFFFFF" opacity=".06"/>';}
 if(rar==='E'){o+='<defs><radialGradient id="au'+uid+'"><stop offset="0" stop-color="'+rc+'" stop-opacity=".45"/><stop offset="1" stop-color="'+rc+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="72" rx="40" ry="48" fill="url(#au'+uid+')"/>';
  for(let i=0;i<6;i++){const x=12+R()*76,y=16+R()*92,r=1+R()*1.5,du=(2+R()*2).toFixed(1),dl=(R()*3).toFixed(1);o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+rc+'" opacity=".5"><animate attributeName="opacity" values=".15;.75;.15" dur="'+du+'s" begin="'+dl+'s" repeatCount="indefinite"/></circle>';}}
 if(rar==='L'){
  let rays='';for(let k=0;k<10;k++){const an=k*36*Math.PI/180;const x1=50+Math.cos(an)*16,y1=72+Math.sin(an)*16,x2=50+Math.cos(an)*48,y2=72+Math.sin(an)*48;rays+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+rc+'" stroke-width="1.3" opacity=".4"/>';}
  o+='<g><animateTransform attributeName="transform" type="rotate" from="0 50 72" to="360 50 72" dur="26s" repeatCount="indefinite"/>'+rays+'</g>';
  for(let i=0;i<5;i++){const x=10+R()*80,y=14+R()*100,r=1+R()*1.4,du=(2.5+R()*2.5).toFixed(1),dl=(R()*3).toFixed(1);o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#E8B84B" opacity=".6"><animate attributeName="opacity" values=".15;.8;.15" dur="'+du+'s" begin="'+dl+'s" repeatCount="indefinite"/></circle>';}
  o+='<circle cx="6" cy="6" r="1.6" fill="'+rc+'"/><circle cx="94" cy="6" r="1.6" fill="'+rc+'"/><circle cx="6" cy="134" r="1.6" fill="'+rc+'"/><circle cx="94" cy="134" r="1.6" fill="'+rc+'"/>';
 }
 return o;
}
function cardArt(def,inst,opts){
 const A=def.ar||{a:'blob',s:0,p:0,e:0,m:0,o:0,t:0,g:0,x:0,b:0};
 const R=mulberry(def.si*7919+((inst?inst.n:7)*97));
 const PAL=FPAL[def.fa]||FPAL.FM, P=PAL[(A.p||0)%PAL.length];
 const INK='#1E1B16',PPR='#F3EEE3';
 const fin=inst?inst.f:'BASE';
 const holo=['HOLO','LIM','PRISM','GOLD','NEON'].includes(fin);
 const rar=def.r||'C', rc=RARC[rar]||INK;
 const rot=[[-2,-1,0,1,2][A.o%5],0][0]||(R()*4-2);
 const uid=def.si;
 let body=SCENE[A.s%SCENE.length](R,P,holo);
 const f=FIG(A.a,A,P,R,INK,PPR,uid);
 const px=f.hd[0]*1+20, py=f.hd[1]+10;
 const rot2=['rotate(-3 50 60)','rotate(0 50 60)','translate(0,-2)','rotate(2 50 60)'][f.pose%4];
 body+='<ellipse cx="50" cy="94" rx="17" ry="3.4" fill="'+INK+'" opacity=".13"/>';
 body+='<g transform="'+rot2+'"><g transform="translate(48 58) scale(1.08) translate(-48 -58)">'+f.svg+accSvg(48+f.hd[0],56+f.hd[1],f.hd[2],A.x,P[2],INK)+propSvg(48+px,56+py,A.t,P[2],INK,PPR)+detailPass(A,R,P,INK,PPR,f)+'</g></g>';
 let dots='';for(let i=0;i<40;i++)dots+='<circle cx="'+(4+R()*92).toFixed(1)+'" cy="'+(4+R()*132).toFixed(1)+'" r="'+(0.5+R()*1).toFixed(2)+'" fill="'+INK+'" opacity="'+(.05+R()*.09).toFixed(2)+'"/>';
 const frame=rar==='L'?'<rect x="2" y="2" width="96" height="136" fill="none" stroke="'+rc+'" stroke-width="1.6" rx="6"/><rect x="3.6" y="3.6" width="92.8" height="132.8" fill="none" stroke="'+rc+'" stroke-width=".7" rx="5" opacity=".8"/>':(rar==='E'?'<rect x="2.5" y="2.5" width="95" height="135" fill="none" stroke="'+rc+'" stroke-width="2.8" rx="6"/><rect x="1.5" y="1.5" width="97" height="137" fill="none" stroke="'+rc+'" stroke-width=".8" rx="6" opacity=".55"/>':'<rect x="3" y="3" width="94" height="134" fill="none" stroke="'+rc+'" stroke-width="'+(rar==='R'?2.6:2.4)+'" rx="5"/>');
 const fx=rarityFx(def,uid,rc,R);
 return '<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'
 +'<defs><filter id="g'+uid+'"><feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="'+(uid%97)+'"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.14"/></feComponentTransfer><feComposite operator="over" in2="SourceGraphic"/></filter></defs>'
 +'<rect width="100" height="140" fill="'+P[0]+'"/><rect width="100" height="140" fill="'+P[0]+'" filter="url(#g'+uid+')"/>'
 +body+dots+fx
 +'<rect x="3" y="3" width="94" height="134" fill="none" stroke="'+INK+'" stroke-width="2.4" rx="5"/>'
 +frame
 +(holo?'<rect width="100" height="140" fill="url(#hg)" opacity=".18"/>':'')
 +'</svg>';
}
