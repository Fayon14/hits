const fs=require('fs');const vm=require('vm');
const ctx={console,Math,JSON};
ctx.mulberry=function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('art_v2.js','utf8')+'\n;globalThis.__cardArt=cardArt;',ctx);
const c=JSON.parse(fs.readFileSync('cards600.json','utf8')).find(x=>x.id==='fm09');
const svg=vm.runInContext(`__cardArt(${JSON.stringify(c)},{f:'BASE',n:7,g:0,uid:'x'},true)`,ctx);
for(const m of svg.matchAll(/ d="([^"]+)"/g)){
 if(/NaN/.test(m[1]))console.log('CTX:',svg.slice(Math.max(0,m.index-300),m.index+120).replace(/\n/g,' '),'\n----');
}
