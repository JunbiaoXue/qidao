'use strict'
// Read-only measurements. None of these counters or samples belongs to a world save.
const fs=require('node:fs'),path=require('node:path'),{randomUUID}=require('node:crypto')
const Mind=require('./web/mind')
const round=x=>Math.round(x*1e6)/1e6
const groups=[[0,2,3,5],[6,7,8,9,32,33,34],[10,11,14,15],[17,19,21,23,25,26,27,28,29,37,39,60],[35,47,56,57,58]]
function impulses(fired){
 const out=Buffer.allocUnsafe(fired.length+8)
 let at=0,prev=0
 for(let i=0;i<fired.length;i++)if(fired[i]){
  let n=i-prev;prev=i
  while(n>127){out[at++]=(n&127)|128;n>>>=7}
  out[at++]=n
 }
 return out.toString('base64',0,at)
}
function sensor(groupId){
 const map=new Uint8Array(63)
 for(let g=0;g<groups.length;g++)for(const id of groups[g])map[id]=g
 const group=Uint8Array.from(groupId,g=>map[g])
 const freq=new Uint32Array(50),buckets=new Uint32Array(5)
 const limit=32,buf=Buffer.alloc(limit*50)
 function begin(){freq.fill(0);buckets.fill(0)}
 function edge(a,b,v){
  const i=group[a],j=group[b]
  freq[(i*5+j)*2+Number(v<0)]++
  // Deterministic display-only reservoir per source group. Never draw a model RNG value.
  const seen=++buckets[i]
  let pos=seen-1
  if(seen>limit){
    let h=Math.imul(a+17,73856093)^Math.imul(b+13,19349663)^Math.imul(seen,2654435761)
    h=Math.imul(h^(h>>>16),0x45d9f3b)
    pos=Math.floor((h>>>0)*seen/4294967296)
    if(pos>=limit)return
  }
  const p=(i*limit+pos)*10
  buf.writeUIntLE(a,p,3);buf.writeUIntLE(b,p+3,3);buf.writeFloatLE(v,p+6)
 }
 function done(fired,s){
  const parts=[]
  for(let j=0;j<5;j++)parts.push(buf.subarray(j*limit*10,(j*limit+Math.min(limit,buckets[j]))*10))
  return {code:impulses(fired),E:Buffer.concat(parts).toString('base64'),agg:Array.from({length:25},(_,i)=>[freq[2*i],freq[2*i+1]]),
   input:[s.touch,s.odor,s.wind,s.taste,s.danger,s.light,s.temp,s.water,s.hunger,s.motion].map(round)}
 }
 return {begin,edge,done}
}
function describe(op,fly){
 if(!op||['timeline','run','speed','new'].includes(op.type))return ''
 const label={learning:'学习状态改变',tap:'轻触胸部',touch:'触碰',wind:'吹风',water:'放置水滴',banana:'投放香蕉',berry:'投放莓果',danger:'驱避气味',lamp:'光斑',clear:'清理投放',light:'光照调整',temp:'温度调整',brain:'神经学习开关',habitat:'环境调整'}
 if(op.type==='stim')return ({food:'投食',touch:'触碰',repel:'排斥剂',cool:'降温',warm:'升温',light:'强光'})[op.kind]||'环境刺激'
 if(op.type==='cue'||op.type==='life'&&op.key==='cue'){
  return ((fly?op.value:op.id)?'金环':fly?'蓝环':'青环')+({food:'配食物',zone:'配定点阵风',alarm:'配惊吓',repel:'配排斥剂'}[op.after]||'单独呈现')
 }
 if(op.type==='life')return ({ph:'调整 pH',osm:'渗透压',flowGain:'调整流速',rain:'调整降雨',move:'抓取移动',acid:'酸性水团',alkali:'碱性水团',salt:'高渗水团',fresh:'低渗水团',block:'放置障碍',erase:'移除障碍',memory:'空间记忆开关',neutral:'恢复水质'})[op.key]||'调整环境'
 if(op.type==='hand')return ({take:'拿走食物',put:'放下食物',back:'原位放回',vortex:fly?'龙卷风':'漩涡',climate:fly?'热浪':'寒潮',scarcity:fly?'停止补给':'停止充能',stop:'平息灾害'})[op.action]||'上帝之手'
 return label[op.type]||''
}
function model(n){return {mat:n.mat.map(x=>x.map(round)),out:n.out.map(round),steps:n.steps}}
function create(folder,S,brain){
 const fly=!!brain,hz=fly?10:20,keep=30*hz,records=new Map(),dir=path.join(folder,'neural')
 const cell=fly?null:require('./web/brain'),bay=require('./web/reef')
 const meta=fly?require('./model/neuron_meta.json'):null
 const atlas=fly?{n:meta.neuron_count,groups:meta.groups.filter(g=>g.neuron_count).map(g=>[g.name,g.neuron_count]),sizes:groups.map(row=>row.reduce((n,j)=>n+meta.group_sizes[j],0))}:null
 function frame(z,initial){
  const w=z.w,p=fly?w.f:w.cell
  const life=w.life
  const base={mind:Mind.view(w),t:w.t,x:round(p.x),y:round(p.y),a:round(p.a),mode:fly?S.tags[p.s]:S.acts[p.mode],why:fly?p.reason:p.why,
    rec:life.recalls,initial,energy:fly?undefined:round(p.w/S.Q)}
  if(fly){
   const n=w.net
   const flow=initial?{code:impulses(z.b.subarray(brain.n*4,brain.n*5)),E:'',agg:Array.from({length:25},()=>[0,0]),input:null}:brain.snapshot()
   return {...base,...flow,all:n.spikes,counts:n.totals.slice(),act:[n.motor,n.smell,n.alarm,n.feeding].map(round),
     mem:[...w.mem.w,...life.cues,w.mem.hab].map(round),temp:w.temp,stress:round(p.stress)}
  }
  const b=w.brain,info=cell.inspect(b),prev=b.prev
  const valid=!!(b.enabled&&prev&&p.alive&&p.signal?.at===prev.at&&prev.at<=w.t&&w.t-prev.at<=10)
  const seen=valid&&info?.t===prev.at?info:null,summary=cell.view(b)
  const sig=p.signal
  let sense=null
  if(!initial&&sig?.at===w.t-1&&sig.probes?.length===12&&p.alive){
    const [x,y]=sig.origin,d=bay.field(x,y,bay.tide(w.hab,w.t))
    sense={x,y,dx:round(p.x-x),dy:round(p.y-y),flow:[round(d.x),round(d.y)],probes:sig.probes.map(row=>row.map(round))}
  }
  return {...base,sense,networks:[model(b.ring),model(b.food)],rays:valid?prev.x.map(row=>row.map(round)):null,alive:p.alive,
    enabled:b.enabled,seen,signalAt:valid?prev.at:null,pressure:round(p.signal?.pressure||0),
    mem:[...summary.rating,life.adapt,...w.hab.sites.map(v=>v.score)].map(round),samples:b.food.steps,learned:b.ring.steps,
    last:b.last?{...b.last}:null}
 }
 function make(z,id){
  const r={epoch:randomUUID(),w:z.w,rows:[frame(z,true)],marks:[],active:null,clips:[],error:null}
  try{
   if(fs.existsSync(dir)){
    const files=fs.readdirSync(dir).filter(n=>n.startsWith(id+'-')&&/^[MAB]-\d{13}-[0-9a-f-]{36}\.json$/.test(n)).sort().reverse().slice(0,6)
    for(const file of files){
     const raw=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'))
     if(raw.record?.slot===id&&file===id+'-'+raw.record.date+'-'+raw.record.uid+'.json')r.clips.push({...raw.record,file})
    }
   }
  }catch{r.error='历史片段暂不可用'}
  records.set(id,r);return r
 }
 function rec(id,z){
  const r=records.get(id)
  if(r?.w===z.w)return r
  if(r)finish(id,r)
  return make(z,id)
 }
 function finish(id,r){
  const a=r.active
  if(!a)return
  r.active=null
  const data=r.rows.filter(f=>f.t>=a.start-3*hz&&f.t<=a.end)
  if(!data.some(f=>f.t>a.start))return
  const record={uid:randomUUID(),date:a.date,start:a.start,serial:r.w.serial,slot:id,label:a.label,
   from:data[0].t,to:data.at(-1).t}
  const file=id+'-'+record.date+'-'+record.uid+'.json'
  try{
   fs.mkdirSync(dir,{mode:0o700,recursive:true})
   const json=JSON.stringify({record,rows:data,marks:r.marks.filter(m=>m.t>=a.start&&m.t<data.at(-1).t)})
   fs.writeFileSync(path.join(dir,file+'.tmp'),json,{mode:0o600,flag:'wx'})
   fs.renameSync(path.join(dir,file+'.tmp'),path.join(dir,file))
   r.clips.unshift({...record,file});r.error=null
   while(r.clips.length>6){const old=r.clips.pop();fs.rmSync(path.join(dir,old.file),{force:true})}
  }catch(e){r.error='片段保存失败，实时观察仍可用';console.warn(r.error,e.code)}
 }
 function note(id,z,op,auto=false){
  const label=describe(op,fly)
  if(!label)return
  const r=rec(id,z),t=z.w.t,m={t,label,auto}
  r.marks.push(m);if(r.marks.length>96)r.marks.shift()
  if(!r.active)r.active={start:t,end:t+hz*8,date:Date.now(),label}
  else r.active.end=Math.min(r.active.start+hz*16,t+hz*8)
 }
 function step(id,z){
  const r=rec(id,z),w=z.w
  if(fly||w.t%10===0||!w.cell.alive&&r.rows.at(-1)?.alive){
    if(r.rows.at(-1)?.t!==w.t)r.rows.push(frame(z,false))
    while(r.rows.length>1&&r.rows[1].t<=w.t-keep)r.rows.shift()
    while(r.marks.length&&r.marks[0].t<r.rows[0].t)r.marks.shift()
  }
  if(r.active&&w.t>=r.active.end&&r.rows.at(-1).t>=r.active.end-(fly?0:9))finish(id,r)
 }
 function read(id,z,q){
  const r=rec(id,z),key=q.get('clip'),cursor=Number(q.get('since'))
  const clip=key?r.clips.find(c=>c.uid===key):null
  if(key&&!clip)throw Error('片段已轮换')
  const same=!key&&q.get('epoch')===r.epoch&&Number.isSafeInteger(cursor)&&cursor>=r.rows[0].t&&cursor<=r.rows.at(-1).t
  const old=clip&&JSON.parse(fs.readFileSync(path.join(dir,clip.file),'utf8'))
  const rows=old?old.rows:q.get('last')==='1'?r.rows.slice(-1):same?r.rows.filter(f=>f.t>cursor):r.rows
  if(q.get('brief')==='1'){
    const frames=rows.map(({t,x,y,z,a,mode,why,energy,sense,all,counts,stress})=>({t,x,y,z,a,mode,why,energy,sense,all,counts,stress}))
    return {slot:id,serial:clip?.serial??z.w.serial,hz,rows:frames,marks:old?old.marks:r.marks,
      recording:!clip&&!!r.active,clips:r.clips.map(({file,...c})=>c),clip:clip?.uid,error:r.error}
  }
  return {v:'3.1',slot:id,serial:clip?.serial??z.w.serial,run:!clip&&z.w.run,epoch:clip?.uid||r.epoch,reset:!same,rows,hz,
    start:old?clip.from:r.rows[0].t,marks:old?old.marks:r.marks,meta:same?undefined:atlas,
    recording:!clip&&!!r.active,clips:r.clips.map(({file,...c})=>c),clip:clip?.uid,error:r.error}
 }
 function close(ids){for(const [id,r] of records)if(!ids||ids.includes(id))finish(id,r)}
 return {init:rec,step,note,read,close}
}
module.exports={create,sensor}

