import {migrateGenes,inheritGenes,type Genes} from './traits.ts'
import type {Eco} from './ecology.ts'
import type {World} from './world.ts'
import {emptySuccession,founder,capture,nextGeneration,related,offshore,migrateLineage,settle,validateLineage,
 type Identity,type Kin,type Succession} from './succession.ts'

// All times are absolute UTC seconds. Life shares the ecological clock, never
// the frame rate, playback speed, client clock or time the tab was opened.
export type Sex='雌'|'雄'
export type Traits={genes?:Genes,sex:Sex,born:number,mature:number,elder:number,marking:number}
export type Profile=Traits & Identity & {nextPair:number}
type Parents={k:number,mother:number,father:number}
type Family=Parents & {id:number,x:number,y:number,kin:Kin}
export type Nest=Family & {paired:number,laid:number,hatch:number,count:number}
// The earliest v5 snapshots kept clutch details in a short rolling journal.
// Only the facts still available in those saves can be attached to older fish.
export type Young=Family & Traits & {
 generation:number,nest:number,grown:number,depart:number,variation:number,
 paired?:number,laid?:number,count?:number
}
export type Departure=Young & {name:string,returned?:number}
const stages=['结对求偶','产卵','孵化','长成幼鱼','性成熟','迁往外礁','暂缓繁殖'] as const
type Stage=typeof stages[number]
export type Event=Parents & {motherUid:number,fatherUid:number,at:number,type:Stage,nest:number,count:number,child?:number}
export type Life={
 heredity?:number,
 succession:Succession,now:number,fish:Record<number,Profile>,nests:Nest[],young:Young[],events:Event[],archive:Departure[],
 hatched:number,departed:number,serial:number,nextCheck:number
}
type Animal={id:number,k:number,seed:number}
export type Tank=Partial<Pick<World,'tick'|'social'|'behavior'|'events'>> & {version:number,animals:Animal[],eco?:Eco,life?:Life,names?:Record<number,string>}
const H=3600,D=24*H,capacity=12,historyLimit=48,archiveLimit=12
// Display-scale ages, not biological predictions. Each species has its own
// sheltered site, incubation (hours), juvenile growth, maturity and rest (days).
const timing=[
 [473,663,54,8,25,12],[1142,649,42,9,28,14],[320,590,36,7,20,9],[1003,704,60,8,26,13],
 [1240,590,48,9,27,12],[550,690,30,6,18,8],[437,639,45,6,16,8],[1083,680,33,7,19,10]
]
const order=[2,6,1,5,0,7,4,3]
const rand=(s:number)=>{const v=10000*Math.sin(s*7.81+1.3);return v-Math.floor(v)}
const windowAfter=(t:number)=>{
 const localMidnight=Math.floor((t+8*H)/D)*D-8*H
 const dawn=localMidnight+6.5*H,dusk=dawn+11*H
 return t<dawn?dawn:t<dusk?dusk:dawn+D
}
function traits(k:number,sex:Sex,born:number,marking:number):Traits{
 const mature=born+timing[k][4]*D+Math.round((marking-.5)*D)
 return {sex,born,mature,elder:born+Math.round((216+138*marking)*D),marking}
}
function event(l:Life,type:Stage,f:Nest|Young){
 const {k,mother,father}=f
 const details='nest' in f?{nest:f.nest,child:f.id,count:1}:{nest:f.id,count:f.count}
 l.events.push({at:l.now,type,k,mother,father,motherUid:f.kin.mother.uid,fatherUid:f.kin.father.uid,...details})
 if(l.events.length>historyLimit)l.events.shift()
}
const reserved=(l:Life)=>l.nests.reduce((n,s)=>n+s.count,l.young.length)
function fit(e:Eco,id:number){
 const p=e.fish[id]
 return e.quality>=.72&&e.oxygen>=.63&&p.health>=.76&&p.energy>=.56&&p.hunger<.77
}
function canSpawn(e:Eco,f:Parents){
 return fit(e,f.mother)&&fit(e,f.father)
}
function pair(l:Life,w:Tank){
 const free=capacity-reserved(l)
 if(!free||l.nests.length>=4)return
 const ready=w.animals.filter(f=>{
  const p=l.fish[f.id]
  return p&&p.mature<=l.now&&p.nextPair<=l.now&&fit(w.eco!,f.id)&&!l.nests.some(n=>n.k===f.k)
 })
 // Prefer unrepresented families, then those waiting longest. Both parents
 // need to be ready. Clownfish from different host anemones do not pair.
 const candidates=[]
 for(const a of ready){
  const p=l.fish[a.id]
  if(p.sex!=='雌')continue
  for(const b of ready){
   const q=l.fish[b.id]
   if(b.k!==a.k||q.sex!=='雄'||related(p,q)||a.k===2&&(a.id>=8)!==(b.id>=8))continue
   const siblings=l.young.filter(y=>y.k===a.k).length
   candidates.push({k:a.k,mother:a.id,father:b.id,siblings,due:Math.max(p.nextPair,q.nextPair)})
  }
 }
 const best=candidates.sort((a,b)=>a.siblings-b.siblings||a.due-b.due)[0]
 if(!best)return
 const {k,mother,father}=best,id=l.serial++
 const [cx,cy,hours]=timing[k],first=id===1&&mother===5&&father===6
 const x=first?cx:k===2&&mother>=8?1330:cx+Math.round(44*rand(id)-22)
 const y=first?cy:cy+Math.round(24*rand(id+8)-12)
 const paired=l.now,laid=paired+(first?600:300+Math.round(600*rand(id+7)))
 const hatch=laid+hours*H
 const count=Math.min(free,first||rand(id+19)>.60?2:1)
 const n={id,k,x,y,mother,father,paired,laid,hatch,count,kin:capture(w,mother,father)}
 l.nests.push(n)
 event(l,'结对求偶',n)
}
function lay(l:Life,n:Nest,e:Eco){
 // Poor water or hungry adults can interrupt courtship. Once laid, a clutch
 // has a protected place in the nursery and never disappears under load.
 const ok=canSpawn(e,n)
 for(const id of [n.mother,n.father]){
  const p=l.fish[id]
  const recovery=l.now>=p.elder?15:timing[n.k][5]
  p.nextPair=l.now+(ok?recovery*D:12*H)
 }
 if(!ok)l.nests.splice(l.nests.indexOf(n),1)
 event(l,ok?'产卵':'暂缓繁殖',n)
}
export function patternOf(l:Life,f:Pick<Young,'mother'|'father'|'variation'>&{kin?:Kin}){
 return {mother:f.kin?.mother.marking??l.fish[f.mother].marking,
  father:f.kin?.father.marking??l.fish[f.father].marking,variation:f.variation}
}
function patternValue(l:Life,f:Pick<Young,'mother'|'father'|'variation'>&{kin?:Kin}){
 const {mother,father,variation}=patternOf(l,f)
 return .4*(mother+father)+.2*variation
}
// The preview and real hatch share this calculation. No world clock, counters,
// journal entries or fish are touched until the actual event is committed.
export function hatchlings(l:Life,n:Nest):Young[]{
 const {k,x,y,mother,father,paired,laid,hatch:born,count}=n
 const kids:Young[]=[]
 for(let i=0;i<n.count;i++){
  // Reserve two stable IDs per clutch, even if just one fry is observed.
  const id=1000+(n.id-1)*2+i
  const variation=rand(id)
  const kin=structuredClone(n.kin),generation=nextGeneration(kin)
  const marking=patternValue(l,{mother,father,variation,kin})
  const profile=traits(k,rand(id+19)<.5?'雌':'雄',born,marking)
  const grown=born+timing[k][3]*D+Math.round((marking-.5)*D)
  const depart=profile.mature+D+Math.round(rand(id+31)*D)
  const genes=inheritGenes(id,kin.mother.genes!,kin.father.genes!)
  kids.push({id,kin,genes,generation,nest:n.id,k,x,y,mother,father,...profile,grown,depart,variation,paired,laid,count})
 }
 return kids
}
function hatch(l:Life,n:Nest){
 const kids=hatchlings(l,n)
 l.young.push(...kids)
 l.hatched+=kids.length
 l.nests.splice(l.nests.indexOf(n),1)
 event(l,'孵化',n)
}

function recordDeparture(l:Life,y:Young,name:string){
 // Keep siblings together, even if the second sibling leaves several days
 // later. Never prune half a family or an archive entry with a live sibling.
 const departure={...y,name}
 l.archive.push(departure)
 offshore(l,departure)
 const clutches=new Set(l.archive.map(f=>f.nest).reverse())
 if(clutches.size<=archiveLimit)return
 const live=new Set(l.young.map(f=>f.nest))
 const expired=[...clutches].reverse().find(id=>!live.has(id))
 l.archive=l.archive.filter(f=>f.nest!==expired)
}

export function skipPairings(w:Tank,cutoff:number){
 const l=w.life!
 if(l.nextCheck<cutoff)l.nextCheck=windowAfter(cutoff)
}
export function advanceLife(w:Tank){
 const l=w.life!,e=w.eco!,end=Math.floor(e.lastUpdate)
 if(!Number.isSafeInteger(end)||end<0)throw Error('invalid life clock')
 if(l.now>=end)return
 // Always settle existing families, even on a very long absence. Only the
 // last month gets new pairings, using the available ecological conditions.
 if(l.nextCheck<end-30*D)l.nextCheck=windowAfter(end-30*D)
 while(l.now<end){
  let at=Math.min(end,l.nextCheck)
  for(const p of Object.values(l.fish))at=Math.min(at,p.end)
  for(const n of l.nests)at=Math.min(at,l.now<n.laid?n.laid:n.hatch)
  for(const y of l.young)at=Math.min(at,l.now<y.grown?y.grown:l.now<y.mature?y.mature:y.depart)
  if(!(at>l.now))throw Error('invalid life schedule')
  l.now=at
  for(const y of [...l.young]){
   if(at===y.grown)event(l,'长成幼鱼',y)
   if(at===y.mature)event(l,'性成熟',y)
   if(at===y.depart){
    event(l,'迁往外礁',y)
    l.young.splice(l.young.indexOf(y),1);l.departed++
    recordDeparture(l,y,w.names?.[y.id]??'')
   }
  }
  for(const n of [...l.nests]){
   if(at===n.laid)lay(l,n,e)
   if(at===n.hatch)hatch(l,n)
  }
  settle(w,traits,end)
  if(at===l.nextCheck){pair(l,w);l.nextCheck=windowAfter(at)}
 }
}

export function initLife(w:Tank):Life{
 const now=Math.floor(w.eco!.lastUpdate)
 if(!Number.isSafeInteger(now)||now<0)throw Error('invalid life clock')
 if(w.version>=5)return migrateGenes(verify(w,now),w.eco!)
 const l:Life={succession:emptySuccession(),now,fish:{},nests:[],young:[],events:[],archive:[],hatched:0,departed:0,serial:1,nextCheck:windowAfter(now+6*H)}
 const groups=Array(8).fill(0)
 for(const {id,k,seed} of w.animals){
  if(k>=8)continue
  const rank=groups[k]++
  const sex=k===2?(id===5||id===8?'雌':'雄'):(rank%2?'雄':'雌')
  const born=now-Math.round((35+rand(seed+id)*165)*D)
  const nextPair=now+order.indexOf(k)*18*H+Math.floor(rank/2)*2*D
  l.fish[id]=founder({...traits(k,sex,born,rand(id+seed*8)),nextPair},id,now)
 }
 w.life=l
 migrateGenes(l,w.eco!)
 pair(l,w)
 return l
}

const int=Number.isSafeInteger
const count=(n:number)=>int(n)&&n>=0
const within=(n:number,a:number,b:number)=>int(n)&&n>=a&&n<=b
function validTraits(p:Traits){
 return p&&(p.sex==='雌'||p.sex==='雄')&&int(p.born)&&int(p.mature)&&int(p.elder)&&
  within(p.mature-p.born,15*D,30*D)&&p.elder>p.mature&&Number.isFinite(p.marking)&&p.marking>=0&&p.marking<=1
}
function recoverDetails(l:Life,y:Young){
 // Before the album, hatch time and both parents were saved on the fry,
 // but departed fish had no durable record. Don't invent missing relatives.
 y.variation=rand(y.id)
 const entries=l.events.filter(e=>e.nest===y.nest)
 const pairing=entries.find(e=>e.type==='结对求偶')
 const laying=entries.find(e=>e.type==='产卵')
 const hatch=entries.find(e=>e.type==='孵化')
 if(laying)y.laid=laying.at
 if(pairing&&laying)y.paired=pairing.at
 if(hatch)y.count=hatch.count
 else if(l.young.some(f=>f.nest===y.nest&&f.id!==y.id)||y.id%2||
         entries.some(e=>e.child&&e.child!==y.id))y.count=2
}
function validArchiveName(s:string){
 return typeof s==='string'&&s.trim()===s&&[...s].length<=12&&/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(s)
}
function verify(w:Tank,now:number){
 const l=w.life
 const residents=w.animals.filter(f=>f.k<8)
 if(!l||l.now!==now||!within(l.nextCheck,now+1,now+D)||!within(l.serial,1,1e8)||
  !l.fish||Array.isArray(l.fish)||typeof l.fish!=='object'||Object.keys(l.fish).length!==residents.length||
  !Array.isArray(l.events)||l.events.length>historyLimit||!Array.isArray(l.nests)||l.nests.length>4||
  !Array.isArray(l.young)||l.young.length>capacity||!count(l.hatched)||!count(l.departed)||
  l.hatched!==l.departed+l.young.length||l.hatched>2*(l.serial-1))throw Error('invalid life record')
 const legacy=l.archive===undefined
 if(legacy)l.archive=[]
 if(!Array.isArray(l.archive)||l.archive.length>Math.min(archiveLimit*2,l.departed))throw Error('invalid family archive')
 migrateLineage(w)
 const species=new Map(residents.map(f=>[f.id,f.k]))
 for(const {id} of residents){
  const p=l.fish[id]
  if(!validTraits(p)||p.mature>now||!within(p.nextPair,0,now+15*D))throw Error('invalid life profile')
 }
 const parents=({k,mother,father}:Parents,at:number,active=false)=>{
  const a=l.fish[mother],b=l.fish[father]
  return within(k,0,7)&&species.get(mother)===k&&species.get(father)===k&&a.sex==='雌'&&b.sex==='雄'&&
   (!active||a.mature<=at&&b.mature<=at)
 }
 const site=(f:Family)=>within(f.x,0,1600)&&within(f.y,0,900)
 const records=new Map<number,Parents>()
 function family(id:number,p:Parents){
  if(!within(id,1,l.serial-1))return false
  const other=records.get(id)
  if(!other){records.set(id,p);return true}
  return other.k===p.k&&other.mother===p.mother&&other.father===p.father
 }
 const nests=new Set<number>(),kinds=new Set<number>()
 for(const n of l.nests){
  if(!n||!family(n.id,n)||nests.has(n.id)||kinds.has(n.k)||!parents(n,n.paired,true)||!site(n)||!within(n.count,1,2)||
    !within(n.paired,0,now)||!within(n.laid,n.paired+300,n.paired+900)||!within(n.hatch,n.laid+D,n.laid+3*D)||n.hatch<=now)
   throw Error('invalid nest')
  nests.add(n.id);kinds.add(n.k)
 }
 if(reserved(l)>capacity)throw Error('invalid nursery capacity')
 const childIds=new Set<number>()
 const childId=(id:number,nest:number)=>within(id,1000+(nest-1)*2,1001+(nest-1)*2)
 let previous=0
 for(const e of l.events){
  if(!e||!stages.includes(e.type)||!within(e.at,previous,now)||!family(e.nest,e)||!parents(e,e.at)||
    !within(e.count,1,2)||(['长成幼鱼','性成熟','迁往外礁'].includes(e.type)?
     !childId(e.child!,e.nest)||e.count!==1:e.child!==undefined))throw Error('invalid life event')
  previous=e.at
 }
 const siblings=new Map<number,Young>()
 const archived=new Set<number>()
 previous=0
 for(const y of l.archive){
  if(!y||!within(y.depart,previous,now)||!validArchiveName(y.name))throw Error('invalid departure')
  previous=y.depart
  archived.add(y.nest)
 }
 if(archived.size>archiveLimit)throw Error('too many archived families')
 for(const y of l.young)if(!y||y.depart<=now)throw Error('expired nursery record')
 for(const y of [...l.archive,...l.young]){
  if(!validTraits(y)||!family(y.nest,y)||nests.has(y.nest)||!childId(y.id,y.nest)||childIds.has(y.id)||
    !parents(y,y.born)||!site(y)||!within(y.born,0,now)||!within(y.grown,y.born+5*D,y.born+10*D)||
    !within(y.depart,y.mature+D,y.mature+2*D))throw Error('invalid young fish')
  if(legacy)recoverDetails(l,y)
  if(!Number.isFinite(y.variation)||y.variation<0||y.variation>1||Math.abs(patternValue(l,y)-y.marking)>1e-9||
     (y.paired!==undefined&&(!within(y.paired,0,y.born)||!within(y.laid!,y.paired+300,y.paired+900)))||
     (y.laid!==undefined&&!within(y.laid,y.born-3*D,y.born-D))||
     (y.count!==undefined&&!within(y.count,y.id%2?2:1,2)))throw Error('invalid family details')
  const sibling=siblings.get(y.nest)
  if(sibling&&(sibling.born!==y.born||sibling.x!==y.x||sibling.y!==y.y||sibling.laid!==y.laid||
     sibling.paired!==y.paired||sibling.count!==2||y.count!==2))throw Error('conflicting sibling records')
  siblings.set(y.nest,y)
  childIds.add(y.id)
 }
 validateLineage(w,validArchiveName,validTraits)
 return l
}
