'use strict';
// A private leaf holds a copy of a single public projection, so it survives
// the almanac's hourly and daily thinning. No client image, URL, scene, user
// name or simulation command is interpreted as camera data.
const {DatabaseSync}=require('node:sqlite');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const {deflateRawSync,inflateRawSync}=require('node:zlib');
const lenses={
  ants:['main','portrait','wide'],tree:['main','portrait','soil'],
  firefly:['main','portrait'],tide:['main','portrait'],
  flybrain:['main','portrait','wide'],ciliate:['main','portrait','wide'],
  fungi:['main','portrait','map','under']
};
const tags=new Set(['','first','change','return','ask','special','night']);
const key=s=>typeof s==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(s);
const validNumber=x=>Number.isSafeInteger(x)&&x>=0;
const text=(s,n)=>typeof s==='string'&&s.length<=n&&s.isWellFormed()&&!/[\u0000-\u0008\u000b-\u001f\u007f]/.test(s);
const bounds={pages:512,strokes:96,points:3500,title:40,body:480};
function content(data){
  if(!data||typeof data!=='object'||Array.isArray(data))return;
  const {title='',body='',tag='',strokes=[]}=data;
  if(!text(title,bounds.title)||/[\r\n]/.test(title)||!text(body,bounds.body)||!tags.has(tag))return;
  if(!Array.isArray(strokes)||strokes.length>bounds.strokes)return;
  let points=0;
  const ink=[];
  for(const path of strokes){
    if(!Array.isArray(path)||path.length<6||path.length%2!==0||(points+=path.length/2-1)>bounds.points)return;
    // The first two numbers choose the brush and ink. All subsequent
    // numbers are integer pairs on the same 1600 × 900 photograph.
    if(path[0]>3||path[1]>4||(path[0]===1||path[0]===2)&&path.length!==6)return;
    if(!path.every((v,i)=>validNumber(v)&&v<=(i%2?900:1600)))return;
    ink.push(path.slice())
  }
  return {title:title.trim(),body:body.trim(),tag,strokes:ink}
}
function createNotebook(dir){
  const db=new DatabaseSync(path.join(dir,'notebook.db'));
  db.exec(`PRAGMA busy_timeout=1500; PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS leaves(
      uid INTEGER NOT NULL, id TEXT NOT NULL, app TEXT NOT NULL, stamp INTEGER NOT NULL,
      perspective TEXT NOT NULL, tick INTEGER NOT NULL, metrics TEXT NOT NULL, projection BLOB NOT NULL,
      title TEXT NOT NULL, body TEXT NOT NULL, tag TEXT NOT NULL, ink TEXT NOT NULL,
      revision INTEGER NOT NULL, created INTEGER NOT NULL, updated INTEGER NOT NULL, retired INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY(uid,id), UNIQUE(uid,app,stamp,perspective));
    CREATE INDEX IF NOT EXISTS leaves_by_date ON leaves(uid, stamp DESC, created DESC);`);
  const q=s=>db.prepare(s);
  const meta='id,app,stamp,perspective,title,body,tag,revision,created,updated,retired, json_array_length(ink) AS paths';
  const list=q('SELECT '+meta+' FROM leaves WHERE uid=? AND app IN (SELECT value FROM json_each(?)) ORDER BY stamp DESC, created DESC, id DESC');
  const index=q('SELECT id,app,stamp,perspective,retired,revision FROM leaves WHERE uid=? AND app IN (SELECT value FROM json_each(?))');
  const one=q('SELECT '+meta+',tick,metrics,projection,ink FROM leaves WHERE uid=? AND id=? AND app IN (SELECT value FROM json_each(?))');
  const head=q('SELECT app,revision,retired FROM leaves WHERE uid=? AND id=?');
  const same=q('SELECT id,revision,retired FROM leaves WHERE uid=? AND app=? AND stamp=? AND perspective=?');
  const count=q('SELECT count(*) AS n FROM leaves WHERE uid=?');
  const insert=q(`INSERT INTO leaves(uid,id,app,stamp,perspective,tick,metrics,projection,title,body,tag,ink,revision,created,updated)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1,?,?)`);
  const update=q('UPDATE leaves SET title=?,body=?,tag=?,ink=?,updated=?,revision=revision+1 WHERE uid=? AND id=? AND revision=? AND retired=0');
  const move=q('UPDATE leaves SET retired=?,updated=?,revision=revision+1 WHERE uid=? AND id=? AND revision=?');
  const erase=q('DELETE FROM leaves WHERE uid=? AND id=? AND revision=? AND retired>0');
  const ids=apps=>JSON.stringify(apps.map(a=>a.id));
  function read(uid,apps,query){
    if(!query.has('id'))return {bounds,items:(query.get('index')==='1'?index:list).all(uid,ids(apps))};
    const id=query.get('id');
    if(!key(id))return;
    const row=one.get(uid,id,ids(apps));
    if(!row)return;
    const {tick,metrics,projection,ink,...item}=row;
    const bytes=inflateRawSync(projection,{maxOutputLength:524288});
    return {item:{...item,strokes:JSON.parse(ink)},frame:{stamp:item.stamp,tick,m:JSON.parse(metrics),scene:JSON.parse(bytes)}}
  }
  function change(uid,apps,input,almanac,now=Date.now()){
    const fail=(code,reason)=>({code,body:{ok:false,reason}});
    const invalid=()=>fail(400,'form'),missing=()=>fail(404,'missing'),conflict=()=>fail(409,'changed');
    const visible=app=>apps.some(a=>a.id===app);
    const done=(id,revision)=>({code:200,body:{id,revision,ok:true}});
    if(!input||typeof input!=='object'||Array.isArray(input))return invalid();
    const {op,id,revision}=input;
    if(op==='add'){
      const {app,stamp,perspective}=input;
      if(!visible(app)||!Object.hasOwn(lenses,app))return missing();
      if(!validNumber(stamp)||!lenses[app].includes(perspective))return invalid();
      const note=content(input);if(!note)return invalid();
      const prior=same.get(uid,app,stamp,perspective);
      if(prior)return {code:409,body:{ok:false,reason:'exists',id:prior.id,retired:!!prior.retired}};
      if(count.get(uid).n>=bounds.pages)return fail(409,'full');
      if(!almanac)return fail(503,'camera');
      // One lookup by exact stamp. Never use the closest frame as a substitute.
      const f=almanac.roll(app,stamp,stamp,2,true)?.frames[0];
      if(!f||f.stamp!==stamp)return fail(404,'faded');
      const bytes=Buffer.from(JSON.stringify(f.scene));
      if(bytes.length>524288)return fail(413,'large');
      const leaf=randomUUID();
      insert.run(uid,leaf,app,stamp,perspective,f.tick,JSON.stringify(f.m),deflateRawSync(bytes,{level:3}),
        note.title,note.body,note.tag,JSON.stringify(note.strokes),now,now);
      return done(leaf,1)
    }
    if(!key(id)||!validNumber(revision)||revision<1)return invalid();
    const prev=head.get(uid,id);
    if(!prev||!visible(prev.app))return missing();
    if(prev.revision!==revision)return conflict();
    let r;
    if(op==='edit'&&!prev.retired){
      const note=content(input);if(!note)return invalid();
      r=update.run(note.title,note.body,note.tag,JSON.stringify(note.strokes),now,uid,id,revision)
    }else if(op==='retire'&&!prev.retired||op==='restore'&&prev.retired){
      r=move.run(op==='retire'?now:0,now,uid,id,revision)
    }else if(op==='erase'&&prev.retired){
      r=erase.run(uid,id,revision)
    }else return invalid();
    return r.changes?done(id,revision+1):conflict()
  }
  return {read,change,close:()=>db.close()}
}
module.exports={createNotebook,content,lenses,bounds};
