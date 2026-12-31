/* A rolling minute of displayed positions, held only in this tab. The
   simulation is authoritative. Timing is measured locally, discontinuities
   split rolls, and only positions and decorative phases are interpolated. */
(function(root){
'use strict'
const {sin,cos,atan2,max,min}=Math
const tickLabel=t=>Number(t).toLocaleString('en-US')
const take=(p,names)=>Object.fromEntries(names.split(' ').map(k=>[k,p[k]]))
const clockText=t=>[Math.floor(t/36000),Math.floor(t/600)%60,Math.floor(t/10)%60].map(k=>String(k).padStart(2,'0')).join(':')
const span=60000
const activity={
 scout:'探访新水域',sidestep:'横切水流',drift:'顺流漂移',remember:'记忆导航',chem:'避开水质异常',rock:'绕过岩石',returning:'循地标回游',
 predict:'试探觅食',seek:'循信号靠近',escape:'循信号回避',wander:'巡游',feed:'趋食',avoid:'避开排斥剂',hot:'避热',cold:'避冷',shade:'避强光',
 back:'触碰后撤',turn:'转身脱离',wall:'沿壁转向',reserve:'节能漂移',dead:'已解体'
}
function observe(w,fly,at){
 const slot=w.lab?.slot||'M',t=w.t
 const base={fly,at,t,slot,slotName:slot==='M'?'主世界':'副本 '+slot,
  run:w.run,serial:w.serial??(fly?'F-01':0),trail:w.trail,clock:fly?clockText(t):'第 '+(1+Math.floor(t/1200))+' 日 · '+(t%1200<600?'昼':'夜')}
 if(fly){
  const f=take(w.f,'x y z a v s travel turn h thirst fatigue stress dust escape away air stop groom shock bites')
  return {...base,f,mode:f.s,label:w.label,reason:w.f.reason||'',phase:w.phase,brightness:w.brightness,temperature:w.temp,
   spikes:w.net.spikes,life:take(w.life,'rain blocks asleep slept wet pulse'),rocks:w.rocks,items:w.items,hazards:w.hazards,
   touch:w.touch,wind:w.wind,lightspot:w.lightspot,detail:'第 '+tickLabel(t)+' 步'}
 }
 const p=take(w.cell,'x y a vx vy mode alive w store stockC reflex sign stress hungry deadAt volume pump power')
 return {...base,cell:p,label:activity[p.mode]||'游动',mode:p.mode,reason:(w.cell.why||'').replace(/ *B★ */g,'食物'),
  hab:{...take(w.hab,'mask flow active k zone extra'),sites:(w.hab.sites||[]).map(p=>take(p,'visits mean meals'))},life:take(w.life,'patches pulses delay'),
  stats:take(w.stats,'converted absorbed retreats'),pix:w.pix,markers:w.markers||[],pulses:w.pulses||[],
  day:w.day,cue:w.cue,speed:w.speed,detail:w.hab.zone}
}
function events(last,s){
 const names=[]
 if(last&&s.t>last.t){
  if(s.fly){
   if(s.f.bites>last.f.bites||s.mode==='feed'&&last.mode!==s.mode)names.push('进食')
   if(s.f.z>0&&!(last.f.z>0))names.push('腾空')
   if(!s.f.z&&last.f.z>0)names.push('落地')
   if(last.mode!==s.mode&&['groom','sip','sleep','rest'].includes(s.mode))names.push(({groom:'梳理',sip:'饮水',sleep:'入睡',rest:'歇脚'})[s.mode])
  }else{
   if(s.life.pulses>last.life.pulses)names.push('排水')
   if(s.stats.absorbed>last.stats.absorbed)names.push('摄入')
   if(s.stats.converted>last.stats.converted)names.push('换能')
   if(s.stats.retreats>last.stats.retreats)names.push('后撤')
   if(s.mode==='rock'&&last.mode!=='rock')names.push('绕岩')
   if(s.hab.active!==last.hab.active)names.push('换泉')
  }
 }
 return names
}
function pose(frame){
 return {s:frame,p:frame.fly?frame.f:frame.cell,t:frame.t,at:frame.at}
}
function read(roll,at){
 const n=roll.length
 if(!n)return null
 if(at<=roll[0].at)return pose(roll[0])
 if(at>=roll[n-1].at)return pose(roll[n-1])
 let i=0,j=n-1
 while(j-i>1){
  const m=(i+j)>>1
  if(roll[m].at<=at)i=m;else j=m
 }
 const a=roll[i],b=roll[i+1]
 if(a.t===b.t||!a.run||a.at===at)return pose(a)
 const k=(at-a.at)/(b.at-a.at),s=k<.5?a:b
 const lo=a.fly?a.f:a.cell,hi=b.fly?b.f:b.cell
 const p={...(k<.5?lo:hi)}
 for(const key of a.fly?['x','y','z','travel','v']:['x','y','vx','vy','volume','pump','power']){
  if(Number.isFinite(lo[key])&&Number.isFinite(hi[key]))p[key]=lo[key]+k*(hi[key]-lo[key])
 }
 p.a=lo.a+k*atan2(sin(hi.a-lo.a),cos(hi.a-lo.a))
 return {s,p,t:a.t+k*(b.t-a.t),at}
}
function adjacent(roll,at,delta){
 if(!roll?.length)return null
 // Numerical tolerance handles subtracting and re-adding performance.timeOrigin.
 if(delta<0){
  for(let i=roll.length-1;i>0;i--)if(roll[i].at<at-.00001)return roll[i]
  return roll[0]
 }
 for(const a of roll)if(a.at>at+.00001)return a
 return roll.at(-1)
}
function moments(roll){
 // Most recent occurrence of each event, not reconstructed between samples.
 const seen=new Set(),result=[]
 for(let i=roll.length-1;i>=0;i--){
  for(const name of roll[i].events||[]){
   if(!seen.has(name))result.push({name,at:roll[i].at,t:roll[i].t})
   seen.add(name)
  }
 }
 return result.sort((a,b)=>a.at-b.at)
}
function create(fly){
 let rows=[],delay=248,generation=0,changed=false
 function add(w,at=performance.now()){
  if(!Number.isFinite(at)||!Number.isSafeInteger(w?.t))return
  const s=observe(w,fly,at)
  const prev=rows[rows.length-1]
  // A slow connection starts a new recording, but the same animal can
  // keep its framing. A change of slot or a reset must discard older views.
  changed=!!prev&&(s.t<prev.t||s.serial!==prev.serial||s.slot!==prev.slot||
   s.t-prev.t>max(2,Math.ceil((at-prev.at+950)*(fly?.01:.04)))||at<prev.at)
  if(changed||prev&&at-prev.at>1900){
   rows=[];generation++;delay=248
  }
  if(rows.length&&at===prev.at)rows.pop()
  const last=rows[rows.length-1]
  if(last&&s.t>last.t)delay=min(460,max(130,.78*delay+.22*(at-last.at+48)))
  s.events=events(last,s)
  rows.push(s)
  while(rows.length>390||at-rows[0].at>span)rows.shift()
 }
 return {
  add,copy:()=>rows.slice(),get generation(){return generation},get changed(){return changed},
  get last(){return rows[rows.length-1]},
  current:(time,freeze=false)=>rows.length?read(rows,freeze?Infinity:time-delay):null,
  get duration(){return rows.length?rows[rows.length-1].at-rows[0].at:0},
  reset:()=>{rows=[];generation++;changed=true;delay=248}
 }
}
root.FinderRecord={create,read,moments,observe,events,clockText,span,adjacent}
})(globalThis)
