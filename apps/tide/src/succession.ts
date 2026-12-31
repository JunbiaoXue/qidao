import {founderGenes,expressGenes,type Genes} from './traits.ts'
import type {Life,Profile,Departure,Tank,Sex,Traits} from './life.ts'

// Slot IDs index the fixed-size motion stream. Individual IDs identify fish
// throughout their life and never move to the next occupant of a slot.
// Founders use the original IDs, hatchlings >=1000, immigrants negative IDs.
type Origin='原住'|'回游'|'迁入'
export type Identity={
 uid:number,generation:number,origin:Origin,end:number,parents:number[],ancestors:number[],
 nest:number,fedBase:number,naturalBase:number
}
export type Parent=Pick<Traits,'genes'|'marking'|'born'|'sex'> & {
 uid:number,generation:number,name:string,ancestors:number[]
}
export type Kin={mother:Parent,father:Parent}
export type Outer=Traits & Pick<Identity,'uid'|'generation'|'parents'|'ancestors'|'nest'> & {
 k:number,depart:number,name:string
}
export type Passing={
 genes?:Genes,
 at:number,k:number,slot:number,uid:number,name:string,generation:number,born:number,sex:Sex,marking:number,
 successor:number,successorName:string,origin:'回游'|'迁入',nextGeneration:number
}
export type Succession={deaths:number,returns:number,immigrants:number,outer:Outer[],log:Passing[]}
const day=86400
const unit=(n:number)=>Number.isFinite(n)&&n>=0&&n<=1
const int=Number.isSafeInteger
const natural=(n:number)=>int(n)&&n>=0
const chance=(n:number)=>{const v=Math.sin(n*17.63+5.21)*87482.12;return v-Math.floor(v)}
const endOf=(elder:number,id:number)=>elder+Math.round((45+72*chance(id))*day)
export function emptySuccession():Succession{
 return {deaths:0,returns:0,immigrants:0,outer:[],log:[]}
}
export function founder(p:Traits&{nextPair:number},slot:number,now:number):Profile{
 // An old save may predate mortality by years. Never retire a fish at import.
 const end=Math.max(endOf(p.elder,slot),now+Math.round((7+chance(slot+1)*28)*day))
 return {...p,uid:slot,generation:1,origin:'原住',nest:0,end,parents:[],ancestors:[],fedBase:0,naturalBase:0}
}
export function capture(w:Tank,mother:number,father:number):Kin{
 function parent(slot:number):Parent{
  const {uid,generation,born,marking,sex,ancestors}=w.life!.fish[slot]
  return {uid,generation,born,marking,sex,genes:w.life!.fish[slot].genes,ancestors:[...ancestors],name:w.names?.[slot]??''}
 }
 return {mother:parent(mother),father:parent(father)}
}
export const nextGeneration=(kin:Kin)=>Math.max(kin.mother.generation,kin.father.generation)+1
type Relative=Pick<Identity,'uid'|'ancestors'>
export function related(a:Relative,b:Relative){
 return a.uid===b.uid||b.ancestors.includes(a.uid)||a.ancestors.includes(b.uid)||
  a.ancestors.some(n=>b.ancestors.includes(n))
}
export function offshore(l:Life,y:Departure){
 const {id:uid,k,born,mature,elder,marking,sex,generation,nest,depart,name,kin}=y
 const parents=[kin.mother.uid,kin.father.uid]
 const ancestors=[...parents,...kin.mother.ancestors.slice(0,2),...kin.father.ancestors.slice(0,2)]
 const f={uid,k,born,mature,elder,marking,sex,generation,nest,depart,name,parents,ancestors,genes:y.genes}
 const outer=l.succession.outer
 outer.push(f)
 // Two most recent adults per species and sex, independent of album eviction.
 const pool=outer.filter(a=>a.k===k&&a.sex===sex)
 if(pool.length>2)outer.splice(outer.indexOf(pool[0]),1)
}
export function migrateLineage(w:Tank){
 const l=w.life!
 if(l.succession!==undefined)return
 // A missing extension on an already migrated save must not erase genealogy.
 for(const [id,p] of Object.entries(l.fish)){
  if(!p||'uid' in p||'generation' in p)throw Error('partial lineage')
  l.fish[+id]=founder(p,+id,l.now)
 }
 l.succession=emptySuccession()
 for(const n of l.nests)n.kin=capture(w,n.mother,n.father)
 for(const y of [...l.young,...l.archive]){
  y.kin=capture(w,y.mother,y.father)
  y.generation=nextGeneration(y.kin)
 }
 for(const y of l.archive)if(y.elder>l.now)offshore(l,y)
 for(const e of l.events){e.motherUid=e.mother;e.fatherUid=e.father}
}
function pick(w:Tank,slot:number,k:number,sex:Sex){
 const l=w.life!,outer=l.succession.outer
 // Clownfish from different anemones keep their own territories.
 const mates=w.animals.filter(a=>a.k===k&&l.fish[a.id].sex!==sex&&
  (k!==2||(slot>=8)===(a.id>=8))).map(f=>l.fish[f.id])
 for(let i=0;i<outer.length;i++){
  const f=outer[i]
  if(f.k!==k||f.sex!==sex||f.depart>=l.now||!mates.some(p=>!related(f,p)))continue
  outer.splice(i,1)
  const album=l.archive.find(y=>y.id===f.uid)
  if(album)album.returned=l.now
  return f
 }
}
function forget(w:Tank,id:number){
 if(w.names)delete w.names[id]
 const social=w.social
 if(social){
  const {fish,call}=social
  for(const p of Object.values(fish)){
   if(p.friend===id)p.friend=p.bond=0
   if(p.rival===id)p.rival=p.rivalSeconds=0
  }
  fish[id]={trust:0,bond:0,friend:0,rival:0,rivalSeconds:0}
  if(call){
   call.ids=call.ids.filter(i=>i!==id)
   call.met=call.met.filter(i=>i!==id)
   if(!call.ids.length)social.call=null
  }
 }
 if(w.behavior){
  for(const p of Object.values(w.behavior))if(p.target===id){
   p.mode='巡游';p.target=p.until=p.blend=0
  }
  w.behavior[id]={mode:'巡游',target:0,ink:0,sand:0,buried:0,until:0,cooldown:0,
    alarm:-1000,route:(w.tick??0)/15,blend:0,foodMemory:0,foodX:0,foodY:0,
    fearMemory:0,fearX:0,fearY:0,memoryAt:0}
 }
}
type NewTraits=(k:number,sex:Sex,born:number,marking:number)=>Traits
function replace(w:Tank,slot:number,k:number,traits:NewTraits){
 const l=w.life!,s=l.succession,at=l.now,old=l.fish[slot]
 const name=w.names?.[slot]??'',sex=old.sex
 const y=pick(w,slot,k,sex)
 const origin=y?'回游':'迁入',uid=y?.uid??-(++s.immigrants)
 if(y)s.returns++
 const successorName=y?.name??''
 const {born,marking,mature,elder}=y??traits(k,sex,at-Math.round((45+65*chance(uid))*day),chance(uid+77))
 const e=w.eco!.fish[slot]
 const next:Profile={uid,sex,born,mature,elder,marking,origin,end:endOf(elder,uid),
  nextPair:Math.max(old.nextPair,at+2*day),generation:y?.generation??1,
  nest:y?.nest??0,parents:y?.parents??[],ancestors:y?.ancestors??[],
  fedBase:e.fed,naturalBase:e.natural}
 l.fish[slot]=next
 // The ecology's intake totals include past residents. Retain those slot
 // counters and record a new baseline for the individual's profile instead.
 Object.assign(e,{ageDays:0,hunger:.34,health:.97,energy:.89,mass:1,foraging:false,
  bold:.12+.81*chance(uid+121),curiosity:.1+.84*chance(uid+122),
  activity:.2+.75*chance(uid+123),aggression:.06+.78*chance(uid+124)})
 next.genes=y?.genes??founderGenes(uid,marking,e)
 expressGenes(e,next.genes)
 forget(w,slot)
 if(successorName&&w.names)w.names[slot]=successorName
 s.deaths++
 s.log.push({at,k,slot,genes:old.genes,uid:old.uid,born:old.born,name,generation:old.generation,sex:old.sex,marking:old.marking,
  successor:uid,successorName,origin,nextGeneration:next.generation})
 if(s.log.length>32)s.log.shift()
}
export function settle(w:Tank,traits:NewTraits,end:number){
 const l=w.life!,s=l.succession
 for(let i=s.outer.length-1;i>=0;i--)if(s.outer[i].elder<=l.now)s.outer.splice(i,1)
 for(const {id,k} of w.animals){
  const p=l.fish[id]
  if(!p||p.end>l.now)continue
  const n=l.nests.find(n=>n.mother===id||n.father===id)
  // Do not interrupt a clutch, or hand an active feeding token to the successor.
  if(n)p.end=n.hatch+3600
  else if(end-l.now<30&&w.events?.some(e=>e.ids.includes(id)))p.end=end+30
  else replace(w,id,k,traits)
 }
}

export function validateLineage(w:Tank,validName:(v:string)=>boolean,validTraits:(p:Traits)=>boolean){
 const l=w.life!,s=l.succession
 if(!s||![s.deaths,s.returns,s.immigrants].every(natural)||s.deaths!==s.returns+s.immigrants||
  !Array.isArray(s.log)||s.log.length!==Math.min(32,s.deaths)||!Array.isArray(s.outer)||s.outer.length>32)
  throw Error('invalid succession')
 const species=new Map(w.animals.filter(f=>f.k<8).map(f=>[f.id,f.k]))
 const uid=(v:number,k:number)=>int(v)&&(v<0?v>=-s.immigrants:v<1000?species.get(v)===k:v<1000+(l.serial-1)*2)
 const gen=(v:number)=>int(v)&&v>0&&v<=l.serial
 const validKin=(ids:number[],id:number,k:number)=>Array.isArray(ids)&&[0,2,4,6].includes(ids.length)&&
  ids.every(n=>uid(n,k)&&n!==id)&&new Set(ids).size===ids.length
 const seen=new Set<number>()
 const register=(f:Relative&{parents:number[],generation:number,nest:number},k:number)=>{
  if(!uid(f.uid,k)||seen.has(f.uid)||!gen(f.generation)||!validKin(f.ancestors,f.uid,k)||
    !Array.isArray(f.parents)||f.parents.length!==(f.uid>=1000?2:0)||
    f.ancestors.length<f.parents.length||f.parents.some((v,i)=>f.ancestors[i]!==v)||
    (f.uid>=1000?f.nest!==1+Math.floor((f.uid-1000)/2)||f.generation<2:
      f.nest!==0||f.generation!==1||f.ancestors.length!==0))throw Error('invalid identity')
  seen.add(f.uid)
 }
 for(const {id,k} of w.animals){
  if(k>=8)continue
  const p=l.fish[id],e=w.eco!.fish[id]
  register(p,k)
  if((p.uid>0&&p.uid<1000&&p.uid!==id)||p.origin!==(p.uid===id?'原住':p.uid<0?'迁入':'回游')||
    !int(p.end)||p.end<=l.now||p.end<=p.elder||!natural(p.fedBase)||p.fedBase>e.fed||
    !Number.isFinite(p.naturalBase)||p.naturalBase<0||p.naturalBase>e.natural)throw Error('invalid lifetime')
 }
 const pools=new Map<string,number>()
 for(const f of s.outer){
  if(!validTraits(f)||!speciesHas(f.k)||f.uid<1000||!validName(f.name)||!natural(f.depart)||
   f.depart<=f.mature||f.depart>l.now||f.elder<=l.now)throw Error('invalid outer reef')
  register(f,f.k)
  const key=f.k+f.sex
  const size=(pools.get(key)??0)+1
  if(size>2)throw Error('outer reef capacity')
  pools.set(key,size)
 }
 function speciesHas(k:number){return int(k)&&k>=0&&k<=7}
 const retired=new Set<number>(),successors=new Set<number>()
 const latest=new Map<number,number>()
 let last=0
 for(const r of s.log){
  if(!r||!int(r.at)||r.at<last||r.at>l.now||species.get(r.slot)!==r.k||!uid(r.uid,r.k)||
   !uid(r.successor,r.k)||r.successor===r.uid||seen.has(r.uid)||retired.has(r.uid)||successors.has(r.successor)||
   (r.uid>0&&r.uid<1000&&r.uid!==r.slot)||(latest.has(r.slot)&&latest.get(r.slot)!==r.uid)||
   !int(r.born)||r.born>=r.at||!unit(r.marking)||r.sex!==l.fish[r.slot]?.sex||!validName(r.name)||!validName(r.successorName)||
   !gen(r.generation)||!gen(r.nextGeneration)||
   (r.origin==='回游'?r.successor<1000:r.origin!=='迁入'||r.successor>=0))throw Error('invalid memorial')
  retired.add(r.uid);successors.add(r.successor);latest.set(r.slot,r.successor);last=r.at
 }
 for(const [slot,id] of latest)if(l.fish[slot].uid!==id)throw Error('invalid successor')
 const fromSlot=(id:number,k:number,slot:number)=>uid(id,k)&&(id<0||id>=1000||id===slot)
 for(const e of l.events)if(!fromSlot(e.motherUid,e.k,e.mother)||!fromSlot(e.fatherUid,e.k,e.father)||e.motherUid===e.fatherUid)
  throw Error('invalid parent identity')
 function validParent(p:Parent,k:number,sex:Sex,t:number){
  return p&&uid(p.uid,k)&&p.sex===sex&&gen(p.generation)&&validName(p.name)&&int(p.born)&&
   p.born+15*day<=t&&unit(p.marking)&&validKin(p.ancestors,p.uid,k)
 }
 const kinByNest=new Map<number,string>()
 for(const f of [...l.nests,...l.young,...l.archive]){
  const k=f.k,t='hatch' in f?f.paired:f.paired??f.born,kin=f.kin
  if(!kin||!validParent(kin.mother,k,'雌',t)||!validParent(kin.father,k,'雄',t)||related(kin.mother,kin.father))
   throw Error('invalid family lineage')
  if(!fromSlot(kin.mother.uid,k,f.mother)||!fromSlot(kin.father.uid,k,f.father))throw Error('invalid parent slot')
  if('hatch' in f){
   if(kin.mother.uid!==l.fish[f.mother].uid||kin.father.uid!==l.fish[f.father].uid||
      kin.mother.marking!==l.fish[f.mother].marking||kin.father.marking!==l.fish[f.father].marking)
    throw Error('invalid active parents')
  }else{
   if(f.generation!==nextGeneration(kin)||seen.has(f.id)&&!('name' in f))throw Error('invalid generation')
   if('name' in f&&f.returned!==undefined&&(!int(f.returned)||f.returned<=f.depart||f.returned>l.now||
     s.outer.some(y=>y.uid===f.id)))throw Error('invalid return')
   const mark=JSON.stringify(kin)
   if(kinByNest.has(f.nest)&&kinByNest.get(f.nest)!==mark)throw Error('inconsistent parent snapshots')
   kinByNest.set(f.nest,mark)
  }
 }
}
