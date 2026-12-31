import {DatabaseSync} from 'node:sqlite'
import {join} from 'node:path'
import type {World} from './world.ts'

// The motion stream reuses slots. Only lifetime identities cross generations.
export function fishLog(root:string){
 const db=new DatabaseSync(join(root,'lineage.sqlite'))
 db.exec(`PRAGMA busy_timeout=1000;
 CREATE TABLE IF NOT EXISTS members(uid INTEGER PRIMARY KEY, info TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS history(uid INTEGER, at INTEGER, action TEXT, nest INTEGER, PRIMARY KEY(uid,at,action,nest));`)
 const write=db.prepare('INSERT INTO members VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET info=excluded.info WHERE info<>excluded.info')
 const member=db.prepare('SELECT info FROM members WHERE uid=?')
 const dead=db.prepare("UPDATE members SET info=json_remove(json_set(info,'$.stage','已终老'),'$.slot') WHERE uid=? AND json_extract(info,'$.stage')<>'已终老'")
 const log=db.prepare('INSERT OR IGNORE INTO history VALUES(?,?,?,?)')
 const all=db.prepare('SELECT info FROM members ORDER BY uid')
 const histories=db.prepare('SELECT uid,at,action,nest FROM history ORDER BY at')
 function record(w:World){
  const l=w.life!,now=l.now
  const mark=(uid:number,t:number,action:string,nest=0)=>{if(Number.isSafeInteger(t)&&t>0&&t<=now)log.run(uid,t,action,nest)}
  const save=(a:any,k:number,name:string,stage:string,parents:number[],slot?:number)=>{
   const uid=a.uid??a.id
   const row={uid,k,name:name||'',generation:a.generation,sex:a.sex,marking:a.marking,genes:a.genes,parents,nest:a.nest||0,stage,slot,born:a.born}
   write.run(uid,JSON.stringify(row))
  }
  db.exec('BEGIN')
  try{
   for(const y of [...l.archive,...l.young]){
    const away='name' in y
    save(y,y.k,away?y.name:w.names?.[y.id],away?'已迁出':now>=y.mature?'已成年':now>=y.grown?'幼鱼':'仔鱼',[y.kin.mother.uid,y.kin.father.uid])
    mark(y.id,y.born,'孵化',y.nest);mark(y.id,y.grown,'长成幼鱼',y.nest);mark(y.id,y.mature,'性成熟',y.nest)
    if(away){mark(y.id,y.depart,'迁往外礁',y.nest);if(y.returned)mark(y.id,y.returned,'回到浅湾',y.nest)}
   }
   for(const f of w.animals){
    const p=l.fish[f.id]
    if(p)save(p,f.k,w.names?.[f.id],p.origin+' · 常驻',p.parents,f.id)
   }
   for(const e of l.events){
    if(e.child)mark(e.child,e.at,e.type,e.nest)
    else for(const uid of [e.fatherUid,e.motherUid])mark(uid,e.at,e.type==='孵化'?'子代孵化':e.type==='产卵'?'巢中有卵':e.type,e.nest)
   }
   for(const e of l.succession.log){
    mark(e.uid,e.at,'自然终老')
    mark(e.successor,e.at,e.origin==='回游'?'回到浅湾':'迁入浅湾',e.origin==='回游'?1+Math.floor((e.successor-1000)/2):0)
    dead.run(e.uid)
   }
   db.exec('COMMIT')
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 const read=()=>({members:all.all().map(a=>JSON.parse(a.info as string)),history:histories.all()})
 return {record,read,member:(uid:number)=>JSON.parse(String(member.get(uid)?.info||'null')),close:()=>db.close()}
}
