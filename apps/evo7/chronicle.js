'use strict';
const z=require('node:zlib'),encode=x=>z.deflateRawSync(JSON.stringify(x),{level:2}),decode=b=>JSON.parse(z.inflateRawSync(b));
function recorder(db,get){
 db.exec('CREATE TABLE IF NOT EXISTS movies(seq INTEGER PRIMARY KEY AUTOINCREMENT,t INTEGER,kind TEXT,caption TEXT,clip BLOB)');
 const write=db.prepare('INSERT INTO movies(t,kind,caption,clip) VALUES(?,?,?,?)');
 const rows=db.prepare('SELECT seq,caption FROM movies ORDER BY (kind=\'heritage\') DESC,seq DESC LIMIT 80');
 const find=db.prepare('SELECT caption,clip FROM movies WHERE seq=?');
 const trim=db.prepare("DELETE FROM movies WHERE kind<>'heritage' AND seq NOT IN (SELECT seq FROM movies ORDER BY seq DESC LIMIT 80) AND seq NOT IN (SELECT seq FROM movies WHERE kind IN ('loss','era','release') ORDER BY seq DESC LIMIT 24)");
 const ring=[],todo=[];
 function frame(force=false){
  const w=get();
  if(!force&&w.tick%3)return;
  const b=w.b.map(x=>[x.id,Math.round(x.x),Math.round(x.y),Math.round(x.a*100),x.ecotype,x.c]);
  if(ring.at(-1)?.[0]===w.tick)ring.pop();
  ring.push([w.tick,b]);if(ring.length>16)ring.shift()
 }
 function scene(row){
  const w=get();frame(true);
  const actors=new Set([row.id,row.other]);
  const clips=ring.map(([t,b])=>{
   const a=b.find(v=>v[0]===row.id);
   const cx=a?a[1]:row.x,cy=a?a[2]:row.y;
   return [t,b.filter(v=>actors.has(v[0])||!row.id||Math.abs(v[1]-cx)<365&&Math.abs(v[2]-cy)<240).slice(0,row.id?180:650)]
  });
  todo.push([row,encode(clips)])
 }
 function flush(){
  for(const [row,b] of todo)write.run(row.t,row.kind,JSON.stringify(row),b);
  if(todo.length)trim.run()
 }
 function clip(id){const a=find.get(id);return a?{...JSON.parse(a.caption),frames:decode(a.clip)}:null}
 function legacy(){
  if(!require('node:fs').existsSync(require('node:path').join(__dirname,'origin/heritage.json')))return;
  const {row,frames}=require('./origin/heritage.json');
  const a=db.prepare('SELECT dead,root FROM kin WHERE id=?').get(row.id);
  if(a?.dead===row.t&&a.root===row.root)write.run(row.t,row.kind,JSON.stringify(row),encode(frames));
 }
 return {legacy,frame,scene,flush,done:()=>todo.length=0,dirty:()=>todo.length>0,clip,all:()=>rows.all().map(a=>({seq:a.seq,...JSON.parse(a.caption)}))}
}
module.exports=recorder;
