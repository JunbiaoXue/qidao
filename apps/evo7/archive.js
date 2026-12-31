'use strict';
const {DatabaseSync}=require('node:sqlite');
const {World,DAY,species}=require('./world');
const zlib=require('node:zlib'),fs=require('node:fs'),path=require('node:path');
const zip=s=>zlib.deflateRawSync(JSON.stringify(s),{level:2}),unzip=b=>JSON.parse(zlib.inflateRawSync(b));
const point=b=>[b.root,b.id,b.g];
function mark(b){return [b.kids,b.eaten,b.bites||0,b.kills||0,b.scraps||0]}
function genome(b,p){
 if(!p||p.w.length!==b.w.length||b.g%32===0)return Buffer.concat([Buffer.from([0]),Buffer.from(new Float64Array(b.w).buffer)]);
 const a=[1];for(let i=0;i<b.w.length;i++)if(b.w[i]!==p.w[i]){
  const x=Buffer.alloc(8);x.writeDoubleLE(b.w[i]);a.push(i,...x);
 }
 return Buffer.from(a);
}
function structure(b){return [b.radius,b.limit,b.tr||null,b.tr?species(b):-1]}
function unpack(rows){
 let w=[];
 while(rows.length){
  const data=Buffer.from(rows.pop());
  if(data[0]===0){w=[];for(let i=1;i<data.length;i+=8)w.push(data.readDoubleLE(i))}
  else for(let i=1;i<data.length;i+=9)w[data[i]]=data.readDoubleLE(i+1);
 }
 return w;
}
function archive(dir){
 const fresh=!fs.existsSync(path.join(dir,'world.db'));
 const lineage=require('./lineage'),sea=require('./seasons');
 const db=new DatabaseSync(path.join(dir,'world.db'));
 db.exec(`PRAGMA journal_mode=WAL;PRAGMA synchronous=FULL; PRAGMA foreign_keys=ON;
 CREATE TABLE IF NOT EXISTS variants(id INTEGER PRIMARY KEY,line INTEGER,fin REAL,donor INTEGER);
 CREATE TABLE IF NOT EXISTS forms(id INTEGER PRIMARY KEY,form INTEGER,home INTEGER,attention REAL);
 CREATE TABLE IF NOT EXISTS rounds(idx INTEGER PRIMARY KEY,record BLOB);
 CREATE TABLE IF NOT EXISTS extra(id INTEGER PRIMARY KEY,params BLOB);
 CREATE TABLE IF NOT EXISTS seasons(idx INTEGER PRIMARY KEY,t INTEGER UNIQUE,report TEXT);
 CREATE TABLE IF NOT EXISTS save(version INTEGER PRIMARY KEY,content BLOB);
 CREATE TABLE IF NOT EXISTS kin(id INTEGER PRIMARY KEY,parent INTEGER,g INTEGER,c INTEGER,t INTEGER,root INTEGER,dead INTEGER,reason TEXT,killer INTEGER,kids INTEGER,food INTEGER,bites INTEGER,kills INTEGER,scraps INTEGER,radius REAL,lim INTEGER,traits BLOB,kind INTEGER,net BLOB,jump INTEGER);
 CREATE INDEX IF NOT EXISTS kinparent ON kin(parent,id);
 CREATE INDEX IF NOT EXISTS kint ON kin(t);
 CREATE INDEX IF NOT EXISTS kindead ON kin(dead);
 CREATE TABLE IF NOT EXISTS roots(id INTEGER PRIMARY KEY, born INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS daily(t INTEGER PRIMARY KEY,data TEXT,groups TEXT,stats TEXT);
 CREATE TABLE IF NOT EXISTS actions(seq INTEGER PRIMARY KEY,t INTEGER,info TEXT);
 CREATE TABLE IF NOT EXISTS snapshots(t INTEGER PRIMARY KEY,engine TEXT,state BLOB);
 CREATE TABLE IF NOT EXISTS facts(name TEXT PRIMARY KEY,val TEXT);
 CREATE TABLE IF NOT EXISTS champions(metric TEXT PRIMARY KEY,id INTEGER,val INTEGER);`);
 const q=s=>db.prepare(s);
 const byID=q('SELECT id,parent,g,c,t,root,dead,reason,killer,kids,food,bites,kills,scraps,radius,lim,traits,kind,jump FROM kin WHERE id=?');
 const insert=q('INSERT INTO kin(id,parent,g,c,t,root,kids,food,bites,kills,scraps,radius,lim,traits,kind,net,jump) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
 const end=q('UPDATE kin SET dead=?,reason=?,killer=?,kids=?,food=?,bites=?,kills=?,scraps=? WHERE id=?');
 const addRoot=q('INSERT INTO roots(id,born) VALUES(?,1) ON CONFLICT(id) DO UPDATE SET born=born+1');
 const best=q('INSERT INTO champions(metric,id,val) VALUES(?,?,?) ON CONFLICT(metric) DO UPDATE SET id=excluded.id,val=excluded.val WHERE excluded.val>champions.val');
 const addDay=q('INSERT OR REPLACE INTO daily VALUES(?,?,?,?)');
 const parentOf=q('SELECT parent FROM kin WHERE id=?');
 const writeSave=q('INSERT OR REPLACE INTO save VALUES(1,?)'),saveShot=q("INSERT OR REPLACE INTO snapshots VALUES(?,'3.0',?)");
 const addForm=q('INSERT INTO forms VALUES(?,?,?,?)'),readForm=q('SELECT form,home,attention FROM forms WHERE id=?');
 const variant=q('INSERT INTO variants VALUES(?,?,?,?)'),readVariant=q('SELECT line,fin,donor FROM variants WHERE id=?');
 const saveVariant=b=>variant.run(b.id,b.line,b.fin,b.donor);
 const saveForm=b=>addForm.run(b.id,b.ecotype,b.island,b.attention);
 const readNet=q('SELECT parent,net FROM kin WHERE id=?');
 const event=q('INSERT INTO actions(t,info) VALUES(?,?)');
 let pending=[],deaths=[],actions=[],champ=[],w;
 function born(b,p){
  let jump=0;
  if(b.g%32===1&&b.p){jump=b.p;for(let i=1;i<32&&jump;i++)jump=parentOf.get(jump).parent}
  const [r,l,t,k]=structure(b);
  insert.run(b.id,b.p,b.g,b.c,b.birth,b.root,...mark(b),r,l,t?zip(t):null,k,genome(b,p&&p.id<=w.cutoff?null:p),jump);
  addRoot.run(b.root);saveForm(b);saveVariant(b);recordGene(b);
 }
 function award(b,t){for(const [key,val] of Object.entries({kids:b.kids,life:t-b.birth,kills:b.kills||0,food:b.eaten}))best.run(key,b.id,val)}
 function died(b,t,why,killer){end.run(t,why,killer,...mark(b),b.id);award(b,t)}
 const reports=[],rounds=[];
 const addRound=q('INSERT INTO rounds VALUES(?,?)'),extra=q('SELECT params FROM extra WHERE id=?');
 const lastRounds=q('SELECT record FROM rounds ORDER BY idx DESC LIMIT 6');
 const writeSeason=q('INSERT INTO seasons VALUES(?,?,?)');
 const history=q('SELECT report FROM seasons ORDER BY idx DESC LIMIT 20');
 db.exec('CREATE TABLE IF NOT EXISTS morphology(id INTEGER PRIMARY KEY,json TEXT)');
 const saveGene=q('INSERT INTO morphology VALUES(?,?)'),readGene=q('SELECT json FROM morphology WHERE id=?');
 function recordGene(b){saveGene.run(b.id,JSON.stringify({genes:b.genes,sex:b.sex,nodes:b.nodes}))}
 const movies=require('./chronicle')(db,()=>w);
 const hooks={scene:movies.scene,frame:movies.frame,round:r=>rounds.push(r),season:r=>reports.push(r),birth:(b,p)=>pending.push([b,p]),death:(...row)=>deaths.push(row)};
 function counts(){let a={};for(const b of w.b)a[b.root]=(a[b.root]||0)+1;return a}
 function checkpoint(){
  db.exec('BEGIN IMMEDIATE');
  try{
   for(const r of rounds)addRound.run(r.index,zip(r));
   for(const row of reports)writeSeason.run(row.index,row.tick,JSON.stringify(row));
   for(const [b,p] of pending)born(b,p);
   for(const row of deaths)died(...row);
   for(const p of actions)event.run(w.tick,JSON.stringify(p));
   if(w.tick%DAY===0)addDay.run(w.tick,JSON.stringify(w.history.at(-1)),JSON.stringify(counts()),JSON.stringify(w.metrics));
   const blob=zip(w);
   writeSave.run(blob);
   if(w.tick%(DAY*60)===0){
    saveShot.run(w.tick,blob);
    q("DELETE FROM snapshots WHERE t NOT IN (?,?,?,?,?) AND t NOT IN (SELECT t FROM snapshots ORDER BY t LIMIT 1) AND t NOT IN (SELECT t FROM snapshots ORDER BY t DESC LIMIT 36)").run(w.climate.start,w.tides,w.eco.start,w.bio.start,w.evo.start);
   }
   movies.flush();db.exec('COMMIT');movies.done();pending=[];deaths=[];actions=[];reports.length=0;rounds.length=0;
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 if(fresh){
  w=World.fresh(hooks);
  require('./evolution').start(w);
  for(const b of w.b)hooks.birth(b);
  db.exec(`CREATE INDEX IF NOT EXISTS formkind ON forms(form,id);
   INSERT INTO facts VALUES('engine','"3.0"'),('sole','null')`);
  checkpoint();
 }else{
  const saved=q('SELECT content FROM save WHERE version=1').get();
  if(!saved)throw Error('Missing save');
  w=World.restore(unzip(saved.content),hooks);
 }
 if(!w.evo){
  if(JSON.parse(q("SELECT val FROM facts WHERE name='engine'").get().val)!=='2.0'||!w.bio)throw Error('Expected v2.0');
  require('./evolution').start(w);
  db.exec('BEGIN IMMEDIATE');
  try{
   movies.legacy();
   db.exec('CREATE INDEX IF NOT EXISTS formkind ON forms(form,id)');
   for(const f of q("SELECT DISTINCT form FROM forms").all()){
    if(w.b.some(b=>b.ecotype===f.form))continue;
    const a=q('SELECT k.id,k.dead,v.line FROM forms f JOIN kin k ON k.id=f.id LEFT JOIN variants v ON v.id=k.id WHERE f.form=? ORDER BY k.dead DESC,k.id DESC LIMIT 1').get(f.form);
    if(a)w.evo.fossils.push([a.dead,a.id,f.form,a.line,null,0])
   }
   w.evo.fossils.sort((a,b)=>b[0]-a[0]);
   w.b.forEach(recordGene);
   const blob=zip(w);
   writeSave.run(blob);saveShot.run(w.tick,blob);
   event.run(w.tick,JSON.stringify({op:'fork',version:'3.0',n:w.b.length}));
   q("UPDATE facts SET val=? WHERE name='engine'").run(JSON.stringify('3.0'));
   movies.flush();db.exec('COMMIT');movies.done();
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 function seasons(){return {current:sea.report(w),rows:history.all().map(x=>JSON.parse(x.report)),start:w.climate.start}}
 function standings(){
  return {t:w.tick,origin:w.tides,now:{...w.round,live:lineage.ranked(w)},past:lastRounds.all().map(a=>unzip(a.record))}
 }
 function net(id){
  const ext=id<=w.cutoff?extra.get(id):null;
  const bits=[];
  while(id){const a=readNet.get(id);if(!a)return null;bits.push(a.net);if(!a.net[0])break;id=a.parent}
  const weights=unpack(bits);return ext?weights.concat(unzip(ext.params)):weights;
 }
 function info(id,full=false){
  const a=byID.get(id);if(!a)return null;
  const live=a.dead?null:w.b.find(b=>b.id===id);
  if(live)[a.kids,a.food,a.bites,a.kills,a.scraps]=mark(live);
  a.traits=a.traits?unzip(a.traits):null;
  if(full){a.weights=net(id);Object.assign(a,readForm.get(id),readVariant.get(id),JSON.parse(readGene.get(id)?.json||"{}"))}
  return a;
 }
 const sole=JSON.parse(q("SELECT val FROM facts WHERE name='sole'").get().val);
 const roots=q('SELECT * FROM roots ORDER BY id LIMIT 1200');
 const dayInfo=q('SELECT t,groups FROM daily WHERE t<=? ORDER BY t DESC LIMIT 1');
 const children=q('SELECT id,g,c,t,dead,reason FROM kin WHERE parent=? AND t<=? ORDER BY id');
 const findLive=q('SELECT id,g,root FROM kin WHERE t<=? AND (dead IS NULL OR dead>?) ORDER BY id');
 const activeFirst=q('SELECT id,g,root FROM kin INDEXED BY kint WHERE t<=? AND (dead IS NULL OR dead>?)');
 const hop=q('SELECT parent,jump FROM kin WHERE id=?');
 const oldRecords=q('SELECT * FROM champions');
 const allTimes=q('SELECT COUNT(*) as n,MAX(t) as last FROM snapshots');
 function tree(id,time){
  const selected=Number.isSafeInteger(time)&&time>=0&&time<w.tick?dayInfo.get(time):null;
  const exact=selected&&(time===w.evo.start||time===w.bio.start||time===w.eco.start||time===sole||time===w.branch||time===w.climate.start);
  const t=exact?time:selected?.t??w.tick;
  const groups=selected?JSON.parse(selected.groups):counts();
  let atEvent;
  if(exact){
   atEvent=activeFirst.all(t,t);
   for(const k of Object.keys(groups))delete groups[k];
   for(const b of atEvent)groups[b.root]=(groups[b.root]||0)+1;
  }
  const a=info(id,true);
  if(!a)return null;
  const rootList=roots.all().map(r=>[r.id,groups[r.id]||0,r.born]);
  const ranks=oldRecords.all();
  for(const b of w.b)for(const rec of ranks){
   const val=rec.metric==='life'?w.tick-b.birth:rec.metric==='food'?b.eaten:b[rec.metric];
   if(val>rec.val){rec.val=val;rec.id=b.id}
  }
  const kids=children.all(id,t),kidMap=new Map();
  let desc=0;
  const cache=new Map();
  if(kids.length&&groups[a.root]){
   const living=atEvent||(selected?(t<60000?activeFirst:findLive).all(t,t):w.b);
   for(const b of living){
    if(b.root!==a.root||b.g<=a.g)continue;
    let curr=b.id,g=b.g;
    while(curr&&g>a.g+1){
     let v=cache.get(curr);
     if(!v){v=hop.get(curr);cache.set(curr,v)}
     if(v.jump&&g-32>a.g){curr=v.jump;g-=32}
     else{curr=v.parent;g--}
    }
    kidMap.set(curr,(kidMap.get(curr)||0)+1)
   }
  }
  for(const k of kids){k.live=kidMap.get(k.id)||0;desc+=k.live}
  const actionRows=q('SELECT * FROM actions ORDER BY seq DESC LIMIT 8').all().map(r=>({t:r.t,...JSON.parse(r.info)}));
  return {id,profile:a,roots:rootList,kids,desc,sole,time:t,now:w.tick,evo:w.evo.start,bio:w.bio.start,arch:w.eco.start,tides:w.tides,ocean:w.climate.start,branch:w.branch,ranks,snap:allTimes.get(),actions:actionRows};
 }
 return {w,db,movies,checkpoint,seasons,standings,action:p=>{if(['feed','drag','predation','supply','social','gates','release','disaster'].includes(p.op))w.climate.disturbed=true;actions.push(p)},info,net,tree,pending:()=>movies.dirty()||pending.length+deaths.length};
}
module.exports=archive;
