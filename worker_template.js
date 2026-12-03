/* HITS worker v1.3 · D1-backed state (strong consistency for trades, credit, serials) */
const VER='hits-v1.3';
const HTML_B64='__HTML_B64__';
const SET=__SET_JSON__;
const FINMAX={BASE:999,FOIL:250,HOLO:100,LIM:50};
const PACKCOST=100,MAILPAY=75,DECKSIZE=12;
const CORS={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'authorization,content-type'};
function j(o,st){if(st&&typeof st==='object'&&st.status)st=st.status;if(!st||typeof st!=='number')st=200;const h=Object.assign({'content-type':'application/json'},CORS);return new Response(JSON.stringify(o),{status:st,headers:h})}
addEventListener('fetch',event=>event.respondWith(handle(event.request)));
async function handle(req){
 const url=new URL(req.url),p=url.pathname;
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:CORS});
 if(p==='/'||p==='/index.html')return page(false);
 if(p==='/download')return page(true);
 if(p==='/health')return j({ok:true,ver:VER,service:'hits'});
 if(p.startsWith('/api/')){try{await ensure();return await api(p,req)}catch(e){return j({error:e.message||'server error'},{status:500})}}
 return j({error:'not found'},{status:404});
}
async function page(att){
 const html=new TextDecoder().decode(Uint8Array.from(atob(HTML_B64),c=>c.charCodeAt(0)));
 const h={'content-type':'text/html; charset=utf-8','cache-control':'no-store'};
 if(att)h['content-disposition']='attachment; filename="hits.html"';
 Object.keys(CORS).forEach(k=>h[k]=CORS[k]);
 return new Response(html,{headers:h});
}
/* ---------- schema ---------- */
let schemaReady=false;
async function ensure(){
 if(schemaReady)return;
 await DB.batch([
  "CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY,secret TEXT,credit INTEGER DEFAULT 150,pitL INTEGER DEFAULT 0,pitN INTEGER DEFAULT 0,lastMail TEXT DEFAULT '',wins INTEGER DEFAULT 0,created TEXT DEFAULT '')",
  'CREATE TABLE IF NOT EXISTS tokens(token TEXT PRIMARY KEY,name TEXT)',
  'CREATE TABLE IF NOT EXISTS cards(owner TEXT,uid TEXT PRIMARY KEY,i TEXT,f TEXT,n INTEGER,g INTEGER DEFAULT 0)',
  'CREATE TABLE IF NOT EXISTS deckrows(owner TEXT,pos INTEGER,uid TEXT,PRIMARY KEY(owner,pos))',
  'CREATE TABLE IF NOT EXISTS offers(id TEXT PRIMARY KEY,frm TEXT,toh TEXT,give TEXT,credit INTEGER DEFAULT 0,want INTEGER DEFAULT 0,status TEXT,created INTEGER)',
  'CREATE TABLE IF NOT EXISTS serials(k TEXT PRIMARY KEY,n INTEGER)'
 ]);
 schemaReady=true;
}
/* ---------- helpers ---------- */
function rid(n){let s='';const c='abcdefghjkmnpqrstuvwxyz23456789';for(let i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function todayUTC(){return new Date().toISOString().slice(0,10)}
async function getUser(name){return await DB.prepare('SELECT name,secret,credit,pitL,pitN,lastMail,wins FROM users WHERE name=?').bind(name).first()}
async function getCards(name){const r=await DB.prepare('SELECT uid,i,f,n,g FROM cards WHERE owner=? ORDER BY rowid').bind(name).all();return r.results}
async function getDeck(name){const r=await DB.prepare('SELECT uid FROM deckrows WHERE owner=? ORDER BY pos').bind(name).all();return r.results.map(x=>x.uid)}
async function meOf(name){const u=await getUser(name);if(!u)return null;return fullMe(name,u,await getCards(name),await getDeck(name))}
function fullMe(name,u,cards,deck){return{name:name,credit:u.credit,mailDue:(u.lastMail||'')!==todayUTC(),col:{cards:cards,deck:deck||[]},pitL:u.pitL||0,pitN:u.pitN||0,wins:u.wins||0}}
async function who(req){
 const a=(req.headers.get('authorization')||'').replace(/^Bearer /,'');
 if(!a)return null;
 const r=await DB.prepare('SELECT name FROM tokens WHERE token=?').bind(a).first();
 if(!r)return null;
 return{name:r.name,token:a};
}
/* ---------- pack roll ---------- */
function rollPack(u){
 const finishes=[];
 const forceL=(u.pitL||0)>=20,forceN=(u.pitN||0)>=10;
 let usedN=false,usedL=false;
 for(let i=0;i<5;i++){
  let r=Math.random(),f=r<0.68?'BASE':(r<0.92?'FOIL':(r<0.99?'HOLO':'LIM'));
  finishes.push(f);
 }
 if(forceL){finishes[0]='LIM';usedL=true}
 else if(forceN){finishes[0]='HOLO';usedN=true}
 if(!finishes.some(f=>f!=='BASE'))finishes[4]='FOIL';
 if(finishes.includes('LIM')){u.pitL=0;usedL=true}else u.pitL=(u.pitL||0)+1;
 if(finishes.includes('HOLO')){u.pitN=0;usedN=true}else u.pitN=(u.pitN||0)+1;
 return finishes;
}
async function nextSerial(cid,f){
 const k=cid+':'+f;
 try{
  const r=await DB.prepare('INSERT INTO serials(k,n) VALUES(?,1) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n').bind(k).first();
  if(r&&typeof r.n==='number')return (((r.n-1)%FINMAX[f])+1);
 }catch(e){}
 const r2=await DB.prepare('SELECT n FROM serials WHERE k=?').bind(k).first();
 const cur=r2?r2.n:0,nn=cur+1;
 if(cur)await DB.prepare('UPDATE serials SET n=? WHERE k=?').bind(nn,k).run();else await DB.prepare('INSERT INTO serials(k,n) VALUES(?,?)').bind(k,nn).run();
 return (((nn-1)%FINMAX[f])+1);
}
/* ---------- api ---------- */
async function api(p,req){
 const method=req.method;
 let body={};
 if(method==='POST')body=await req.json().catch(()=>({}));
 if(p==='/api/register'&&method==='POST'){
  const name=String(body.name||'').toLowerCase().trim();
  if(!/^[a-z0-9_]{3,16}$/.test(name))return j({error:'Name must be 3-16 letters, numbers or _'},{status:400});
  if(!body.secret||body.secret.length<8)return j({error:'Bad secret'},{status:400});
  try{await DB.prepare('INSERT INTO users(name,secret,credit,pitL,pitN,lastMail,wins,created) VALUES(?,?,150,0,0,?,0,?)').bind(name,body.secret,'',todayUTC()).run()}
  catch(e){return j({error:'That name is taken'},{status:409})}
  const token=rid(28);
  await DB.prepare('INSERT INTO tokens(token,name) VALUES(?,?)').bind(token,name).run();
  return j({token:token,name:name});
 }
 if(p==='/api/login'&&method==='POST'){
  const name=String(body.name||'').toLowerCase().trim();
  const u=await getUser(name);
  if(!u)return j({error:'No account with that name'},{status:404});
  if(u.secret!==body.secret)return j({error:'Wrong secret code'},{status:401});
  const token=rid(28);
  await DB.prepare('INSERT INTO tokens(token,name) VALUES(?,?)').bind(token,name).run();
  await DB.prepare('DELETE FROM tokens WHERE name=? AND rowid NOT IN (SELECT rowid FROM tokens WHERE name=? ORDER BY rowid DESC LIMIT 5)').bind(name,name).run();
  return j({token:token,name:name});
 }
 if(p==='/api/cards'&&method==='GET')return j({cards:SET,ver:VER});
 if(p==='/api/migrate'&&method==='POST'){
  if(body.key!=='hits-m1')return j({error:'no'},{status:403});
  const out={users:0,tokens:0,cards:0,offers:0,serials:0};
  const walk=async(pre,fn)=>{
   let cursor=undefined,done=false;
   while(!done){
    const page=cursor?await KV.list({prefix:pre,cursor:cursor}):await KV.list({prefix:pre});
    for(const k of page.keys)await fn(k.name);
    done=page.list_complete;cursor=page.cursor;
   }
  };
  await walk('u:',async k=>{
   const v=await KV.get(k);if(!v)return;const u=JSON.parse(v);const nm=k.slice(2);
   await DB.prepare('INSERT OR IGNORE INTO users(name,secret,credit,pitL,pitN,lastMail,wins,created) VALUES(?,?,?,?,?,?,?,?)').bind(nm,u.s,u.credit==null?150:u.credit,u.pitL||0,u.pitN||0,u.lastMail||'',u.wins||0,u.created||'').run();
   out.users++;
   for(const t of (u.tokens||[])){await DB.prepare('INSERT OR IGNORE INTO tokens(token,name) VALUES(?,?)').bind(t,nm).run();out.tokens++;}
  });
  await walk('c:',async k=>{
   const v=await KV.get(k);if(!v)return;const c=JSON.parse(v);const nm=k.slice(2);
   for(const x of (c.cards||[])){await DB.prepare('INSERT OR IGNORE INTO cards(owner,uid,i,f,n,g) VALUES(?,?,?,?,?,?)').bind(nm,x.uid,x.i,x.f,x.n,x.g||0).run();out.cards++;}
   const dk=await DB.prepare('SELECT uid FROM deckrows WHERE owner=?').bind(nm).all();
   if((c.deck||[]).length&&!dk.results.length){
    const st=[DB.prepare('DELETE FROM deckrows WHERE owner=?').bind(nm)];
    (c.deck||[]).forEach((uid,i)=>st.push(DB.prepare('INSERT INTO deckrows(owner,pos,uid) VALUES(?,?,?)').bind(nm,i,uid)));
    await DB.batch(st);
   }
  });
  await walk('o:',async k=>{
   const v=await KV.get(k);if(!v)return;const o=JSON.parse(v);
   await DB.prepare('INSERT OR IGNORE INTO offers(id,frm,toh,give,credit,want,status,created) VALUES(?,?,?,?,?,?,?,?)').bind(k.slice(2),o.from,o.to,JSON.stringify(o.give||[]),o.credit||0,o.want||0,o.status,o.created||Date.now()).run();
   out.offers++;
  });
  await walk('pr:',async k=>{
   const v=await KV.get(k);if(!v)return;const n=parseInt(v,10)||0;
   if(!n)return;
   await DB.prepare('INSERT OR IGNORE INTO serials(k,n) VALUES(?,?)').bind(k.slice(3),n).run();
   out.serials++;
  });
  await walk('tok:',async k=>{
   const v=await KV.get(k);if(!v)return;
   await DB.prepare('INSERT OR IGNORE INTO tokens(token,name) VALUES(?,?)').bind(k.slice(4),String(v)).run();
   out.tokens++;
  });
  return j({ok:true,migrated:out});
 }
 const me=await who(req);
 if(!me)return j({error:'Sign in first'},{status:401});
 const name=me.name;
 if(p==='/api/me'&&method==='GET')return j({me:await meOf(name)});
 if(p==='/api/mailday'&&method==='POST'){
  await DB.prepare('UPDATE users SET credit=credit+?,lastMail=? WHERE name=? AND lastMail<>?').bind(MAILPAY,todayUTC(),name,todayUTC()).run();
  return j({me:await meOf(name)});
 }
 if(p==='/api/pack'&&method==='POST'){
  const u=await getUser(name);
  if(u.credit<PACKCOST)return j({error:'Not enough credit'},{status:400});
  const finishes=rollPack(u);
  const pulled=[];
  for(const f of finishes){
   const def=SET[Math.floor(Math.random()*SET.length)];
   const n=await nextSerial(def.id,f);
   pulled.push({i:def.id,f:f,n:n,uid:rid(9),g:0});
  }
  const stmts=[DB.prepare('UPDATE users SET credit=credit-?,pitL=?,pitN=? WHERE name=? AND credit>=?').bind(PACKCOST,u.pitL,u.pitN,name,PACKCOST)];
  for(const pl of pulled)stmts.push(DB.prepare('INSERT INTO cards(owner,uid,i,f,n,g) VALUES(?,?,?,?,?,?)').bind(name,pl.uid,pl.i,pl.f,pl.n,pl.g));
  const res=await DB.batch(stmts);
  if(res[0].meta.changes===0){
   await DB.prepare('DELETE FROM cards WHERE owner=? AND uid IN ('+pulled.map(()=>'?').join(',')+')').bind.apply(null,[name].concat(pulled.map(x=>x.uid))).run();
   return j({error:'Not enough credit'},{status:400});
  }
  return j({me:await meOf(name),pulled:pulled});
 }
 if(p==='/api/grade'&&method==='POST'){
  const inst=(await getCards(name)).find(x=>x.uid===body.uid);
  if(!inst)return j({error:'No such card'},{status:404});
  if((inst.g||0)>=3)return j({error:'Already PSA 9.5'},{status:400});
  const dupe=await DB.prepare('SELECT rowid FROM cards WHERE owner=? AND i=? AND uid<>? LIMIT 1').bind(name,inst.i,body.uid).first();
  if(!dupe)return j({error:'No duplicates to grade with'},{status:400});
  await DB.batch([
   DB.prepare('DELETE FROM cards WHERE rowid IN (SELECT rowid FROM cards WHERE owner=? AND i=? AND uid<>? LIMIT 1)').bind(name,inst.i,body.uid),
   DB.prepare('UPDATE cards SET g=g+1 WHERE uid=? AND owner=?').bind(body.uid,name)
  ]);
  return j({me:await meOf(name)});
 }
 if(p==='/api/deck'&&method==='POST'){
  const deck=Array.isArray(body.deck)?body.deck:[];
  if(deck.length>DECKSIZE)return j({error:'Max 12 cards'},{status:400});
  const mine=await getCards(name);
  const per={};const ok=[];
  for(const uid of deck){
   const inst=mine.find(x=>x.uid===uid);
   if(!inst)return j({error:'Card not in binder'},{status:400});
   per[inst.i]=(per[inst.i]||0)+1;
   if(per[inst.i]>2)return j({error:'Max 2 copies of a card'},{status:400});
   ok.push(uid);
  }
  const stmts=[DB.prepare('DELETE FROM deckrows WHERE owner=?').bind(name)];
  ok.forEach((uid,i)=>stmts.push(DB.prepare('INSERT INTO deckrows(owner,pos,uid) VALUES(?,?,?)').bind(name,i,uid)));
  await DB.batch(stmts);
  return j({me:await meOf(name)});
 }
 if(p==='/api/trade'&&method==='POST'){
  const to=String(body.to||'').toLowerCase().trim();
  if(to===name)return j({error:'That is your own name'},{status:400});
  const tu=await getUser(to);
  if(!tu)return j({error:'No collector named '+to},{status:404});
  const credit=Math.max(0,Math.floor(body.credit||0)),want=Math.max(0,Math.floor(body.want||0));
  const u0=await getUser(name);
  if(credit>u0.credit)return j({error:'Not enough credit'},{status:400});
  const mine=await getCards(name);
  const give=[];
  for(const g of (Array.isArray(body.give)?body.give:[])){
   const inst=mine.find(x=>x.uid===g.uid);
   if(!inst)return j({error:'Card not in binder'},{status:400});
   give.push(inst);
  }
  if(!give.length&&!credit)return j({error:'Offer something'},{status:400});
  const id=rid(7);
  const res=await DB.batch([
   DB.prepare('UPDATE users SET credit=credit-? WHERE name=? AND credit>=?').bind(credit,name,credit),
   DB.prepare('DELETE FROM cards WHERE owner=? AND uid IN ('+give.map(()=>'?').join(',')+')').bind.apply(null,[name].concat(give.map(x=>x.uid))),
   DB.prepare('INSERT INTO offers(id,frm,toh,give,credit,want,status,created) VALUES(?,?,?,?,?,?,?,?)').bind(id,name,to,JSON.stringify(give),credit,want,'open',Date.now())
  ]);
  if(res[0].meta.changes===0){
   const undo=give.map(x=>DB.prepare('INSERT OR IGNORE INTO cards(owner,uid,i,f,n,g) VALUES(?,?,?,?,?,?)').bind(name,x.uid,x.i,x.f,x.n,x.g));
   undo.push(DB.prepare('DELETE FROM offers WHERE id=?').bind(id));
   await DB.batch(undo);
   return j({error:'Not enough credit'},{status:400});
  }
  return j({me:await meOf(name),offer:{id:id,from:name,to:to,give:give,credit:credit,want:want,status:'open',created:Date.now()}});
 }
 if(p==='/api/trades'&&method==='GET'){
  const map=o=>({id:o.id,from:o.frm,to:o.toh,give:JSON.parse(o.give),credit:o.credit,want:o.want,status:o.status,created:o.created});
  const inR=await DB.prepare("SELECT * FROM offers WHERE toh=? AND status='open' ORDER BY created DESC").bind(name).all();
  const outR=await DB.prepare('SELECT * FROM offers WHERE frm=? ORDER BY created DESC').bind(name).all();
  return j({in:inR.results.map(map),out:outR.results.map(map)});
 }
 if(p==='/api/trade/respond'&&method==='POST'){
  const o=await DB.prepare('SELECT * FROM offers WHERE id=?').bind(body.id).first();
  if(!o||o.toh!==name)return j({error:'No such offer'},{status:404});
  if(o.status!=='open')return j({error:'Offer already handled'},{status:400});
  const give=JSON.parse(o.give);
  if(body.action==='decline'){
   const stmts=give.map(x=>DB.prepare('INSERT OR IGNORE INTO cards(owner,uid,i,f,n,g) VALUES(?,?,?,?,?,?)').bind(o.frm,x.uid,x.i,x.f,x.n,x.g));
   stmts.push(DB.prepare('UPDATE users SET credit=credit+? WHERE name=?').bind(o.credit||0,o.frm));
   stmts.push(DB.prepare("UPDATE offers SET status='declined' WHERE id=? AND status='open'").bind(o.id));
   await DB.batch(stmts);
   return j({me:await meOf(name)});
  }
  const credit=Math.max(0,Math.floor(body.credit||0));
  const mine=await getCards(name);
  const cgive=[];
  for(const g of (Array.isArray(body.give)?body.give:[])){
   const inst=mine.find(x=>x.uid===g.uid);
   if(!inst)return j({error:'Card not in binder'},{status:400});
   cgive.push(inst);
  }
  if(!cgive.length&&!credit)return j({error:'Offer something back or decline'},{status:400});
  const cu=await getUser(name);
  if(credit>cu.credit)return j({error:'Not enough credit'},{status:400});
  const cph=cgive.map(()=>'?').join(',');
  const stmts=[DB.prepare('UPDATE users SET credit=credit-? WHERE name=? AND credit>=?').bind(credit,name,credit)];
  if(cgive.length)stmts.push(DB.prepare('DELETE FROM cards WHERE owner=? AND uid IN ('+cph+')').bind.apply(null,[name].concat(cgive.map(x=>x.uid))));
  for(const x of give)stmts.push(DB.prepare('INSERT OR IGNORE INTO cards(owner,uid,i,f,n,g) VALUES(?,?,?,?,?,?)').bind(name,x.uid,x.i,x.f,x.n,x.g));
  stmts.push(DB.prepare('UPDATE users SET credit=credit+? WHERE name=?').bind(o.credit||0,o.frm));
  for(const x of cgive)stmts.push(DB.prepare('INSERT OR IGNORE INTO cards(owner,uid,i,f,n,g) VALUES(?,?,?,?,?,?)').bind(o.frm,x.uid,x.i,x.f,x.n,x.g));
  stmts.push(DB.prepare("UPDATE offers SET status='done' WHERE id=? AND status='open'").bind(o.id));
  const res=await DB.batch(stmts);
  if(res[0].meta.changes===0){
   const undo=[];
   if(give.length)undo.push(DB.prepare('DELETE FROM cards WHERE owner=? AND uid IN ('+give.map(()=>'?').join(',')+')').bind.apply(null,[name].concat(give.map(x=>x.uid))));
   undo.push(DB.prepare('UPDATE users SET credit=credit-? WHERE name=?').bind(o.credit||0,o.frm));
   if(cgive.length)undo.push(DB.prepare('DELETE FROM cards WHERE owner=? AND uid IN ('+cph+')').bind.apply(null,[o.frm].concat(cgive.map(x=>x.uid))));
   await DB.batch(undo);
   return j({error:'Not enough credit'},{status:400});
  }
  return j({me:await meOf(name)});
 }
 return j({error:'Unknown route'},{status:404});
}
