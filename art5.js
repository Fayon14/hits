/* ============ CARD ART v5: reference-grade detail pass ============ */
function h2r5(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function mix5(h,t,a){const A=h2r5(h),B=h2r5(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')}
function rot5(hex,deg){const A=h2r5(hex),h=deg*Math.PI/180,c=Math.cos(h),sn=Math.sin(h);
const m0=.299+.701*c+.168*sn,m1=.587-.298*c-.330*sn,m2=.114-.300*c+1.083*sn,
m3=.299-.213*c+.528*sn,m4=.587+.287*c+.035*sn,m5=.114-.528*c-.183*sn,
m6=.299-.203*c-.213*sn,m7=.587-.711*c+.183*sn,m8=.114+.287*c+.641*sn;
const f=v=>Math.max(0,Math.min(255,Math.round(v)));
const R2=f(A[0]*m0+A[1]*m1+A[2]*m2),G=f(A[0]*m3+A[1]*m4+A[2]*m5),B=f(A[0]*m6+A[1]*m7+A[2]*m8);
return '#'+[R2,G,B].map(v=>v.toString(16).padStart(2,'0')).join('')}
function darken5(h,a){return mix5(h,'#140D06',a)}
function lighten5(h,a){return mix5(h,'#FFF8E2',a)}
function star5(x,y,s,c,op){x=+x;y=+y;s=+s;return '<path d="M'+x+' '+(y-s)+' L'+(x+s*.28).toFixed(2)+' '+(y-s*.28).toFixed(2)+' L'+(x+s)+' '+y+' L'+(x+s*.28).toFixed(2)+' '+(y+s*.28).toFixed(2)+' L'+x+' '+(y+s)+' L'+(x-s*.28).toFixed(2)+' '+(y+s*.28).toFixed(2)+' L'+(x-s)+' '+y+' L'+(x-s*.28).toFixed(2)+' '+(y-s*.28).toFixed(2)+' Z" fill="'+c+'" opacity="'+op+'"/>'}
function tex5(uid,R,prem){
 const id='t5'+uid;
 let o='<defs><filter id="'+id+'" x="-5%" y="-5%" width="110%" height="110%">'
  +'<feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves="3" seed="'+((uid*7)%83+1)+'" result="n"/>'
  +'<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0.4 0.2 0 0"/></filter></defs>';
 for(let i=0;i<4;i++){const x=-10+R()*110,y=R()*140,w=8+R()*26,h2=3+R()*8,an=(R()*40-20).toFixed(1);
  o+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h2.toFixed(1)+'" rx="3" fill="'+(R()<.5?'#FFF8E2':'#140D06')+'" opacity="'+(0.03+R()*0.045).toFixed(3)+'" transform="rotate('+an+' '+(x+w/2).toFixed(1)+' '+y.toFixed(1)+')"/>';}
 for(let i=0;i<5;i++){const x=R()*100,y=R()*140,r=9+R()*24;
  o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#140D06" opacity="'+(0.05+R()*0.06).toFixed(3)+'" filter="url(#'+id+')"/>';}
 o+='<rect width="100" height="140" filter="url(#'+id+')" opacity="'+(prem?0.1:0.07)+'"/>';
 return o;
}
function light5(uid,R,P,prem){
 const sx=18+R()*64,sy=6+R()*16,c=P[1];
 let o='<defs><radialGradient id="lb'+uid+'"><stop offset="0" stop-color="#FFF3D0" stop-opacity="'+(prem?0.55:0.26)+'"/><stop offset=".5" stop-color="'+c+'" stop-opacity=".16"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs>';
 o+='<circle cx="'+sx.toFixed(1)+'" cy="'+sy.toFixed(1)+'" r="'+(30+R()*18).toFixed(1)+'" fill="url(#lb'+uid+')"/>';
 const n=2+(R()*2|0);
 for(let i=0;i<n;i++){const x1=sx+(R()*34-17),w=4+R()*9,lean=(R()*36-18).toFixed(1);
  o+='<path d="M'+(x1-w).toFixed(1)+' '+sy.toFixed(1)+' L'+(x1+w).toFixed(1)+' '+sy.toFixed(1)+' L'+(x1+w+ +lean).toFixed(1)+' 140 L'+(x1-w+ +lean).toFixed(1)+' 140 Z" fill="#FFF3D0" opacity="'+(0.04+R()*0.05).toFixed(3)+'"/>'}
 return o;
}
function sparks5(R,fa,ac,prem){
 const kind={FM:'dust',BS:'mist',AC:'pixel',DI:'steam',RS:'note',DN:'spark'}[fa]||'dust';
 let o='';const n=prem?13:9;
 for(let i=0;i<n;i++){const x=5+R()*90,y=8+R()*118,r=(0.5+R()*1.2).toFixed(2),op=(0.18+R()*0.4).toFixed(2);
  if(kind==='pixel'){const s=(1.2+R()*1.8).toFixed(1);o+='<rect x="'+(x-s/2).toFixed(1)+'" y="'+(y-s/2).toFixed(1)+'" width="'+s+'" height="'+s+'" fill="'+(R()<.6?ac:'#FFF8E2')+'" opacity="'+op+'"/>';}
  else if(kind==='spark'){const l=(1.5+R()*2.2).toFixed(1);o+='<path d="M'+x.toFixed(1)+' '+(y- +l).toFixed(1)+' L'+(x+ +l*.35).toFixed(1)+' '+y.toFixed(1)+' L'+x.toFixed(1)+' '+(y+ +l).toFixed(1)+' L'+(x- +l*.35).toFixed(1)+' '+y.toFixed(1)+' Z" fill="'+(R()<.5?'#FFB84B':ac)+'" opacity="'+op+'"/>';}
  else o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" fill="'+(kind==='steam'?'#FFF8E2':ac)+'" opacity="'+op+'"/>';
 }
 return o;
}
function band5(uid,lt){
 const hi=lt?'#5E564E':'#4A4440',lo=lt?'#3A3430':'#241F1C',md=lt?'#4A443E':'#3A3430';
 const g='<linearGradient id="bm'+uid+'" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">'
  +'<stop offset="0" stop-color="'+hi+'"/><stop offset=".16" stop-color="#2B2622"/><stop offset=".5" stop-color="'+md+'"/><stop offset=".84" stop-color="'+lo+'"/><stop offset="1" stop-color="'+hi+'"/></linearGradient>';
 let o='<defs>'+g+'</defs><path fill-rule="evenodd" d="M0 0 H100 V140 H0 Z M4.5 4.5 H95.5 V135.5 H4.5 Z" fill="url(#bm'+uid+')"/>';
 for(let i=0;i<4;i++){const y=20+i*28;o+='<rect x="1.6" y="'+y+'" width="3" height="9" rx="1.2" fill="#15110E" opacity=".85"/><rect x="95.4" y="'+y+'" width="3" height="9" rx="1.2" fill="#15110E" opacity=".85"/>'}
 o+='<path d="M2 2 H98" stroke="#9A8E82" stroke-width=".7" opacity=".55"/><path d="M2 138 H98" stroke="#0D0A08" stroke-width=".9" opacity=".65"/>';
 for(let i=0;i<6;i++){const x=(i%2?94:2.2),y=10+((i*23)%118);o+='<rect x="'+x+'" y="'+y+'" width="3.6" height="2.2" rx="1" fill="#FFFFFF" opacity="'+(0.04+(i%3)*0.02).toFixed(2)+'"/>'}
 return o;
}
function veins5(uid,R,rc,hot){
 let d='M';const st=7;
 for(let x=8;x<=92;x+=st){const y=8+(R()*2.6-1.3);d+=(x===8?'':' L')+x.toFixed(1)+' '+y.toFixed(1)}
 for(let y=8;y<=132;y+=st){const x=92+(R()*2.6-1.3);d+=' L'+x.toFixed(1)+' '+y.toFixed(1)}
 for(let x=92;x>=8;x-=st){const y=132+(R()*2.6-1.3);d+=' L'+x.toFixed(1)+' '+y.toFixed(1)}
 for(let y=132;y>=8;y-=st){const x=8+(R()*2.6-1.3);d+=' L'+x.toFixed(1)+' '+y.toFixed(1)}
 d+=' Z';
 const fl='<filter id="vn'+uid+'" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>';
 return '<defs>'+fl+'</defs><path d="'+d+'" fill="none" stroke="'+rc+'" stroke-width="2.6" opacity=".55" filter="url(#vn'+uid+')"/>'
  +'<path d="'+d+'" fill="none" stroke="'+lighten5(rc,.45)+'" stroke-width=".9" opacity=".85">'
  +(hot?'<animate attributeName="opacity" values=".5;1;.5" dur="'+(2.5+R()*2).toFixed(1)+'s" repeatCount="indefinite"/>':'')+'</path>';
}
function sigil5(uid){
 const g='<linearGradient id="sg'+uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".55" stop-color="#D9A93B"/><stop offset="1" stop-color="#8C5A2B"/></linearGradient>';
 return '<defs>'+g+'</defs><g opacity=".95">'
 +'<rect x="36" y="122.5" width="28" height="8.5" rx="4.2" fill="#17120D" stroke="url(#sg'+uid+')" stroke-width="1"/>'
 +star5(50,126.7,2.2,'url(#sg'+uid+')',1)
 +'<path d="M40.5 126.7 Q43 124.6 45.5 126.7 M54.5 126.7 Q57 124.6 59.5 126.7" fill="none" stroke="url(#sg'+uid+')" stroke-width=".8"/>'
 +'</g>';
}
function gloss5(uid,P,R){
 const g='<linearGradient id="gl'+uid+'" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">'
  +'<stop offset="0" stop-color="'+lighten5(P[0],.3)+'"/><stop offset=".22" stop-color="'+P[0]+'"/><stop offset="1" stop-color="'+darken5(P[0],.38)+'"/></linearGradient>';
 let o='<defs>'+g+'</defs><path fill-rule="evenodd" d="M0 0 H100 V140 H0 Z M3.4 3.4 H96.6 V136.6 H3.4 Z" fill="url(#gl'+uid+')"/>';
 o+='<rect x="3.4" y="3.4" width="93.2" height="133.2" rx="4" fill="none" stroke="#C9A84B" stroke-width=".9" opacity=".8"/>';
 o+='<path d="M6 8 Q28 3.2 52 6" stroke="#FFFFFF" stroke-width="1.6" opacity=".35" fill="none"/>';
 for(let i=0;i<8;i++){const t=R();let x,y;
  if(t<.25){x=1.7;y=R()*140}else if(t<.5){x=98.3;y=R()*140}else if(t<.75){x=R()*100;y=1.7}else{x=R()*100;y=138.3}
  o+=star5(x.toFixed(1),y.toFixed(1),(0.5+R()*0.7).toFixed(1),'#FFFFFF',(0.4+R()*0.4).toFixed(2))}
 return o;
}
function frame5(rar,fin,rc,uid,R,P){
 const prem=rar==='E'||rar==='L'||['PRISM','GOLD','NEON','LIM'].includes(fin);
 let o='';
 if(prem){
  o+=band5(uid,false);
  o+=veins5(uid,R,rc,rar==='E'||rar==='L');
  for(let i=0;i<4;i++){const cx=i%2?90:10,cy=i<2?10:130,id='md'+uid+i;
   o+='<defs><radialGradient id="'+id+'" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#E8C88A"/><stop offset=".55" stop-color="#8C6A3B"/><stop offset="1" stop-color="#3A2E20"/></radialGradient></defs>';
   o+='<circle cx="'+cx+'" cy="'+cy+'" r="5.6" fill="url(#'+id+')" stroke="#171310" stroke-width=".9"/>';
   o+='<circle cx="'+cx+'" cy="'+cy+'" r="2.6" fill="none" stroke="'+rc+'" stroke-width="1" opacity=".95"/>';
   o+=star5(cx,cy,1.1,lighten5(rc,.45),.95);
  }
  o+=sigil5(uid);
 }else if(rar==='R'){
  o+=band5(uid,true);
  o+='<rect x="8.5" y="8.5" width="83" height="123" rx="3" fill="none" stroke="'+rc+'" stroke-width=".8" opacity=".5"/>';
 }else{
  o+=gloss5(uid,P,R);
  if(['HOLO','PRISM'].includes(fin)){for(let i=0;i<6;i++)o+=star5((4+R()*92).toFixed(1),(4+R()*132).toFixed(1),(0.8+R()*1.2).toFixed(1),'#FFFFFF',(0.35+R()*0.4).toFixed(2))}
 }
 return o;
}
