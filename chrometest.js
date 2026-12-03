const puppeteer=require('/workspace/deadlock/node_modules/puppeteer-core');
const chromium=require('/workspace/deadlock/node_modules/@sparticuz/chromium');
const fs=require('fs');
(async()=>{
 const b=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const p=await b.newPage();
 await p.setContent('<svg><path id="t"/></svg>');
 const all=JSON.parse(fs.readFileSync('/workspace/hits/wob.json','utf8'));
 const bad=[];
 const CHUNK=8000;
 for(let i=0;i<all.length;i+=CHUNK){
   const slice=all.slice(i,i+CHUNK).map(r=>r[3]);
   const r=await p.evaluate((ds)=>{
     const el=document.getElementById('t');
     const out=[];
     for(let k=0;k<ds.length;k++){
       el.setAttribute('d',ds[k]);
       let L=0;try{L=el.getTotalLength()}catch(e){L=-1}
       if(L<=0)out.push([k,ds[k]]);
     }
     return out;
   },slice);
   r.forEach(x=>bad.push([all[i+x[0]][0],all[i+x[0]][1],all[i+x[0]][2],x[1]]));
   if(i%40000===0)console.log('progress',i);
 }
 console.log('total tested:',all.length,'chrome-rejected:',bad.length);
 bad.slice(0,6).forEach(x=>console.log(x[0],x[1],x[2],'::',x[3]));
 fs.writeFileSync('/workspace/hits/badpaths.json',JSON.stringify(bad,null,1));
 await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
