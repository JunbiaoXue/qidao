'use strict'
const microEntry=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/
function initArchive(db,request,decode){
 // notes is a rolling inbox. Store its original sequence IDs before trimming.
 db.exec(`CREATE TABLE IF NOT EXISTS chronicle(seq INTEGER PRIMARY KEY,app TEXT NOT NULL,k TEXT NOT NULL,logged INTEGER NOT NULL,story TEXT NOT NULL, UNIQUE(app,k));
 CREATE INDEX IF NOT EXISTS chronicle_app ON chronicle(app,seq);
 CREATE TABLE IF NOT EXISTS stars(uid INTEGER, seq INTEGER, PRIMARY KEY(uid,seq));
 INSERT OR IGNORE INTO chronicle SELECT seq,app,k,logged,story FROM notes;
 CREATE TRIGGER IF NOT EXISTS retain_note AFTER INSERT ON notes BEGIN
 INSERT OR IGNORE INTO chronicle VALUES(NEW.seq,NEW.app,NEW.k,NEW.logged,NEW.story); END;`)
 const pick=db.prepare('SELECT app FROM chronicle WHERE seq=?')
 const add=db.prepare('INSERT OR IGNORE INTO stars VALUES(?,?)')
 const remove=db.prepare('DELETE FROM stars WHERE uid=? AND seq=?')
 const all=db.prepare(`SELECT c.*,s.uid IS NOT NULL AS star FROM chronicle c LEFT JOIN stars s ON s.uid=?1 AND c.seq=s.seq
 WHERE c.app IN (SELECT value FROM json_each(?2)) AND (?3=0 OR s.uid IS NOT NULL) AND c.seq<?4 AND
 (?5='' OR instr(json_extract(c.story,'$.title'),?5)>0 OR instr(json_extract(c.story,'$.detail'),?5)>0)
 ORDER BY c.seq DESC LIMIT 31`)
 function list(uid,visible,query){
  const filter=query.get('app'),before=Number(query.get('before')||Number.MAX_SAFE_INTEGER)
  const ids=visible.map(a=>a.id).filter(id=>!filter||id===filter)
  if(!Number.isSafeInteger(before)||before<1||!ids.length)return {items:[],more:false}
  const rows=all.all({'?1':uid,'?2':JSON.stringify(ids),'?3':Number(query.get('star')==='1'),'?4':before,'?5':(query.get('q')||'').trim().slice(0,60)})
  return {items:rows.slice(0,30).map(r=>({...decode(r),star:!!r.star})),more:rows.length>30}
 }
 function star(uid,visible,input){
  const {seq,on}=input||{}
  if(!Number.isSafeInteger(seq)||typeof on!=='boolean')return false
  const record=pick.get(seq)
  if(!record||!visible.some(a=>a.id===record.app))return false
  ;(on?add:remove).run(uid,seq);return true
 }
 async function verify(app,target){
  if(typeof target!=='string'||target.length>60)return false
  try{
   if(app==='ants'&&/^ant:[1-9]\d{0,8}$/.test(target)){
    const id=+target.slice(4),p=await request('ants','/api/detail?id='+id)
    return !!p&&p.id===id
   }
   if(app==='tree'&&/^branch:[1-9]\d{0,8}$/.test(target)){
    const d=await request(app,'/api/summary')
    return !!d.branches?.some(p=>p.i===Number(target.slice(7)))
   }
   if(app==='tide'&&/^fish:-?[1-9]\d{0,12}$/.test(target)){
    const d=await request(app,'/lineage?uid='+target.slice(5))
    return d.member?.uid===+target.slice(5)
   }
   if(app==='ciliate'&&/^cell:[a-f0-9-]{36}:[AB]$/.test(target)){
    const id=target.split(':')[1]
    return microEntry.test(id)&&(await request(app,'/api/field')).entries.some(p=>p.id===id)
   }
  }catch{}
  return false
 }
 return {list,star,verify}
}
async function fieldNotes(id,request){
 const d=await request(id,'/api/field'),list=[]
 const conditions={same:'相同条件',flow:'水流',salt:'盐度',food:'食物',bed:'富营养沉积带',tap:'轻触',wind:'吹风',lamp:'光照',danger:'危险信号'}
 for(const r of [...d.entries,...d.keeps].sort((a,b)=>a.date-b.date)){
  if(!microEntry.test(r.id)||!Number.isSafeInteger(r.date))continue
  const title=r.clip?'已收藏行为片段 · '+r.label:id==='flybrain'?(r.freeze?'学习对照 · ':'节奏实验 · ')+(conditions[r.kind]||'自编节奏'):'分裂实验 · 第 '+r.gen+' 代'
  const e={key:'field:'+r.id,title,at:r.date,entry:r.id,detail:r.clip?'已保留当时的刺激与响应。':(r.parentId?'从上一代的 '+r.side+' 支系继续。':'独立推演。')+'A 组与 B 组对照　'+r.labels.join(' / ')}
  if(!r.clip&&id==='ciliate'){
   e.twins=true;e.subjects=['cell:'+r.id+':A','cell:'+r.id+':B']
   if(r.parentId)e.subjects.push('cell:'+r.parentId+':'+r.side)
  }
  list.push(e)
 }
 return list
}
module.exports={initArchive,fieldNotes}
