const fs=require('fs');
let src=fs.readFileSync('game.html','utf8');
// extract the art block between markers
const st=src.indexOf('/* ============ CARD ART v2');
const en=src.indexOf('/* ============ views ============ */');
const block=src.slice(st,en);
const cards=JSON.parse(fs.readFileSync('cards600.json','utf8'));
const mulberry=s=>{return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const fn=new Function('mulberry',block+'\nreturn cardArt;')(mulberry);
let bad=0,checked=0;
const sample=[];
for(let i=0;i<cards.length;i+=13)sample.push(cards[i]);
sample.push(cards.find(c=>c.r==='L'),cards.find(c=>c.r==='E'),cards.find(c=>c.r==='R'),cards.find(c=>c.r==='U'));
for(const c of sample){
 for(const fin of ['BASE','HOLO','GOLD','PRISM']){
  const svg=fn(c,{f:fin,n:1},null);
  checked++;
  if(/\bNaN\b/.test(svg)||(svg.match(/<path/g)||[]).length&&(svg.match(/<path d="[Mm]/g)||[]).length===(svg.match(/<path/g)||[]).length&&!/<path d="M/.test(svg)){bad++;console.log('BAD',c.id,fin)}
  if(svg.length<400){bad++;console.log('SHORT',c.id,fin)}
 }
}
console.log('checked',checked,'bad',bad);
