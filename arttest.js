const fs=require('fs');
const art=fs.readFileSync('art4.js','utf8');
const SET=JSON.parse(fs.readFileSync(fs.existsSync('cards_current.json')?'cards_current.json':'cards1050.json','utf8'));
const fin=['BASE','FOIL','HOLO','PRISM','GOLD','SKETCH','NEON','LIM'];
const picks=[];for(let i=0;i<SET.length;i+=37)picks.push(SET[i]);
const jobs=[];picks.forEach((def,ix)=>{const f=fin[ix%fin.length];jobs.push({d:def,f:f});jobs.push({d:def,f:'GOLD'});});
const html='<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;background:#222;font-family:monospace}.g{display:grid;grid-template-columns:repeat(8,150px);gap:10px;padding:10px}.c{width:150px}.c svg{width:150px;height:210px;display:block;border-radius:6px}.t{color:#fff;font-size:9px;padding:2px 0 6px}</style></head><body><div class="g" id="g"></div><script>function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}const FINMAX={BASE:999,FOIL:250,HOLO:100,PRISM:150,GOLD:99,SKETCH:60,NEON:35,LIM:50};const FINLBL={BASE:"Base",FOIL:"Foil",HOLO:"Holo",PRISM:"Prism",GOLD:"Gold",SKETCH:"Sketch",NEON:"Neon",LIM:"Limited"};\n'+art+'\nvar JOBS='+JSON.stringify(jobs)+';var out="";JOBS.forEach(function(j){var inst={i:j.d.id,f:j.f,n:((j.d.si*13)%80)+1,g:0};try{out+=\'<div class="c">\'+cardArt(j.d,inst,{})+\'<div class="t">\'+j.d.id+" "+j.d.fa+" "+j.d.r+" "+j.f+"</div></div>"}catch(e){out+=\'<div class="c" style="color:red">ERR \'+j.d.id+" "+j.f+": "+e.message+"</div>"}});document.getElementById("g").innerHTML=out;document.title="done "+document.querySelectorAll("svg").length;</script></body></html>';
fs.writeFileSync('arttest.html',html);
console.log('jobs:',jobs.length,'html bytes:',html.length);
