'use strict'
// One controller per animal. Neither schedules nor control requests are inputs.
// Each option has a trainable readout, an action-conditional forward model
// and a bounded trace. The fly's anatomical edge list is never rewritten.
const Mind=(()=>{
 const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),rnd=v=>Math.round(v*10000)/10000
 const keys=['walk','scout','seek','drink','rest','remember','signal','light','feed','predict','returning','wander','escape','drift','sidestep']
 const labels={walk:'向前探索',scout:'探访生境',seek:'靠近',drink:'找水',rest:'休息',remember:'循记忆走',signal:'追随信号',light:'靠近光源',feed:'趋食',predict:'网络试探',returning:'循地标回游',wander:'向前巡游',escape:'提前回避',drift:'随流节能',sidestep:'侧向探索'}
 const N=21,vec=n=>Array(n).fill(0)
 const empty=()=>({weights:vec(N),seen:0,delta:Array.from({length:8},()=>vec(N))})
 const make=(t,fly)=>({v:3,fly,from:t,hold:false,net:{},last:null,trace:[],decision:null,feedback:null,updates:0,choices:0,forced:0,
   reward:0,changes:0,traits:[.5,.5,.5],events:[],marks:[],lastMark:t,lastAction:null,days:[],dayAt:t,alarms:0})
 function init(w){
   if(w.mind===undefined){
     w.mind=make(w.t,!w.cell)
     if(!w.cell&&w.life.pulse?.done)w.life.ready=w.life.pulse.at+38
   }
   const m=w.mind,valid=(x,n,b)=>Array.isArray(x)&&x.length===n&&x.every(v=>Number.isFinite(v)&&Math.abs(v)<=b)
   const count=x=>Number.isSafeInteger(x)&&x>=0
   if(!m||m.v!==3||m.fly!==!w.cell||typeof m.hold!=='boolean'||!m.net||!valid(m.traits,3,1)||!Number.isFinite(m.reward)||
     ![m.updates,m.choices,m.forced,m.changes,m.alarms,m.from,m.lastMark].every(count)||
     m.lastMark>w.t||m.from>w.t||!Array.isArray(m.trace)||m.trace.length>6||
     m.trace.some(e=>!keys.includes(e.id)||!m.net[e.id]||!valid(e.x,N,1)||e.t>w.t)||
     !Array.isArray(m.days)||m.days.length>30||!count(m.dayAt)||m.dayAt>w.t||!Array.isArray(m.events)||m.events.length>12||!Array.isArray(m.marks)||m.marks.length>24||
     m.last&&(!valid(m.last.d,4,1)||m.last.t>w.t||m.last.id&&(!keys.includes(m.last.id)||!valid(m.last.s,8,3)||m.trace[0]?.id!==m.last.id))||
     Object.entries(m.net).some(([k,z])=>!keys.includes(k)||!count(z.seen)||!valid(z.weights,N,1.5)||
       z.delta?.length!==8||z.delta.some(r=>!valid(r,N,.6))))throw Error('成长档案异常，已保留原件')
   return m
 }
 const frozen=w=>w.mind.hold||w.brain?.enabled===false
 function clear(w){
   const m=w.mind
   m.trace=[];m.last=null;m.decision=null;m.feedback=null;m.lastAction=null
   if(!w.cell){if(w.life.assoc)w.life.assoc=null;w.mem.trace=[0,0]}
   else{w.brain.trace=null;w.brain.prev=null;w.cell.signal=null}
 }
 function freeze(w,on){
   if(typeof on!=='boolean')throw Error('请选择是否暂停学习')
   if(on!==w.mind.hold){clear(w);w.mind.hold=on}
 }
 function log(m,t,msg){
   if(!m.hold){m.events.unshift([t,msg]);m.events.length=Math.min(m.events.length,12)}
 }
 // Simple non-linear features combine internal drives with 8 sensory measurements.
 // d = unmet needs, s = local appetitive signal, threat, motion, neural outputs...
 function features(d,s){
   const x=[1,...d,...s.map(v=>lim(v,-1,1))]
   for(let i=0;i<8;i++)x.push(Math.tanh(1.5*(x[1+i%4]*x[5+i]-.28*x[5+(i+3)%8])))
   return x
 }
 const dot=(a,b)=>{let v=0;for(let i=0;i<N;i++)v+=a[i]*b[i];return v}
 const discomfort=d=>d.reduce((n,v,i)=>n+(.25+.75*v)*v*(i===3?1.25:1),0)
 const utility=(before,after)=>lim(4*(discomfort(before)-discomfort(after)),-1,1)
 // Predict the changes in four internal needs and four local signals. Never
 // advance the simulator speculatively or read a hidden field, clock or event.
 function estimate(net,x,d,s,fly){
   if(!net||!net.seen)return {q:0,d,s,v:0}
   const confidence=Math.min(1,net.seen/9)
   const step=i=>lim(dot(net.delta[i],x),-.35,.35)*confidence
   const next=d.map((v,i)=>lim(v+step(i)))
   const future=s.map((v,i)=>i<4?lim(v+step(i+4),i<2||fly?0:-1,1):v)
   const opportunity=d[0]*(future[0]-s[0])+(fly?d[1]*(future[2]-s[2]):0)
   const risk=future[1]-s[1]
   return {q:lim(dot(net.weights,x),-1,1),d:next,s:future,v:utility(d,next)+.32*opportunity-.57*risk}
 }
 // Compare a two-action rollout using the present set of motor options.
 function plan(m,d,s,options){
   const x=features(d,s)
   return options.map(o=>{
     const model=m.net[o.id],e=estimate(model,x,d,s,m.fly),x2=features(e.d,e.s)
     let follow=null,v=-Infinity
     if(model?.seen>=3)for(const k of options){
        const z=m.net[k.id];if(!z||z.seen<3)continue
        const next=estimate(z,x2,e.d,e.s,m.fly)
        if(next.v>v){v=next.v;follow=k.id}
     }
     const future=follow?e.v+.62*v:e.v
     const novelty=(o.novel||0)*(.045+.12*m.traits[0])*(1-lim(s[1]))/(1+1.5*d[0])
     const unknown=.045/Math.sqrt(1+(model?.seen||0))
     const risk=(o.risk||0)*(.48+.85*m.traits[1])
     const habit=m.lastAction===o.id?.047*m.traits[2]:0
     const score=o.base+.37*e.q+.28*future+novelty+unknown-risk+habit
     return {...o,q:e.q,forecast:future,pred:model?.seen>=3?e.s.slice(0,4).map(rnd):null,follow,score}
   }).sort((a,b)=>b.score-a.score)
 }
 function update(m,t,d,s,boot,terminal,period){
   const last=m.last
   if(!last||m.hold)return
   const r=terminal?-1:utility(last.d,d)
   const err=lim(r+.78*boot-last.q,-1.3,1.3)
   const gap=(t-last.t)/period
   // Never fit an interrupted action as if it completed its full interval.
   if(last.id&&gap>=.8&&!terminal){
     const a=m.net[last.id],x=m.trace[0].x
     const rate=.23/(.9+dot(x,x))
     for(let j=0;j<(s.length>=4?8:4);j++){
       const change=j<4?d[j]-last.d[j]:s[j-4]-last.s[j-4]
       const row=a.delta[j],e=lim(change-dot(row,x),-.35,.35)
       for(let i=0;i<N;i++)row[i]=lim(row[i]+rate*x[i]*e,-.6,.6)
     }
     a.seen++
   }
   m.trace=m.trace.filter(e=>t-e.t<=period*6)
   let max=0,change=null
   for(const a of m.trace){
     const z=m.net[a.id].weights,decay=Math.pow(.62,Math.max(0,(t-a.t)/period-1))
     const scale=.21*decay*(last.id?err:r)/(1+dot(a.x,a.x))
     for(let i=0;i<N;i++){
       const old=z[i]
       z[i]=lim(old*.99998+scale*a.x[i],-1.5,1.5)
       const dif=Math.abs(old-z[i])
       if(dif>max){max=dif;change=[a.id,i,rnd(old),rnd(z[i])]}
     }
   }
   if(change)m.updates++
   m.reward+=r
   m.feedback={at:t,start:last.t,id:last.id,mode:last.mode,reward:rnd(r),expected:rnd(last.q),error:rnd(last.id?err:r),change}
   if(r<-.15||r>.15||terminal)log(m,t,last.mode+' · 反馈 '+(r>=0?'+':'')+r.toFixed(2))
   // State-dependent, slow tendencies learned from outcomes, with reversion.
   const [curious,safe,stick]=m.traits
   m.traits[0]=lim(curious+.0015*(.5-curious)+(last.novel?.18:.025)*r,.08,.92)
   m.traits[1]=lim(safe+.002*(.42-safe)+.12*Math.max(0,-r)-.022*Math.max(0,r),.08,.95)
   m.traits[2]=lim(stick+.002*(.45-stick)+.08*r*(last.repeat?1:.35),.08,.92)
 }
 // Only call after motor/safety arbitration. Blocked proposals are never
 // used as executed actions. A shock can still penalize a preceding approach.
 function commit(w,d,s,options,chosen,executed,reason,terminal=false){
   const m=w.mind,t=w.t,period=w.cell?10:5
   const actual=chosen&&chosen.id===executed?chosen:null
   const enabled=!frozen(w)
   const key=actual?.id||null,mode=actual?.label||reason
   if(enabled){
     update(m,t,d,s,actual?.q||0,terminal,period)
     if(actual){
       m.net[key]??=empty()
       m.trace.unshift({t,id:key,x:features(d,s)});m.trace.length=Math.min(6,m.trace.length)
       m.choices++
       if(options.length&&options.reduce((a,b)=>a.base>=b.base?a:b).id!==key)m.changes++
     }else m.forced++
     if(m.last&&m.last.mode!==mode&&['触碰后撤','起飞','避让','已解体'].includes(mode))m.alarms++
     m.last=terminal?null:{t,id:key,d,s:actual?s:null,mode,q:actual?.q||0,novel:(actual?.novel||0)>.45,repeat:key===m.lastAction}
     const day=m.fly?12000:1200
     if(t-m.dayAt>=day||terminal){
       m.days.unshift([t,m.choices,m.updates,...m.traits.map(rnd),rnd(m.reward)])
       m.days.length=Math.min(30,m.days.length);m.dayAt=t
     }
     if(t-m.lastMark>=period*120||terminal){
       m.marks.unshift([t,m.choices,m.updates,...m.traits.map(rnd),rnd(m.reward)])
       m.marks.length=Math.min(24,m.marks.length);m.lastMark=t
     }
   }
   m.lastAction=key
   m.decision={at:t,mode,pred:actual?.pred||null,selected:key,blocked:chosen&&!actual?chosen.id:null,follow:actual?.follow||null,
     d:d.map(rnd),options:options.map(o=>[o.id,rnd(o.score),rnd(o.q),rnd(o.forecast),rnd(o.base),o.label||labels[o.id]])}
 }
 function view(w,full=false){
   const m=w.mind
   const packet={hold:m.hold,off:w.brain?.enabled===false,from:m.from,choices:m.choices,forced:m.forced,updates:m.updates,changes:m.changes,
     reward:rnd(m.reward),traits:m.traits.map(rnd),decision:m.decision,feedback:m.feedback}
   if(full){packet.events=m.events;packet.marks=m.marks;packet.days=m.days;packet.weights=Object.entries(m.net).map(([k,v])=>[k,v.seen,v.weights.map(rnd)])}
   return packet
 }
 // Use local odometry and prior visit counts only. No resources, hazards or
 // hidden positions are queried here.
 function frontier(w,fly,p){
   const l=w.life
   if(!l.use)return null
   let best=null
   for(const arc of [0,-.84,.84,-1.58,1.58,2.5,-2.5]){
     const a=p.a+arc
     const x=Math.floor(12*p.x/(fly?1000:48)+Math.cos(a)*1.15)
     const y=Math.floor(8*p.y/(fly?620:32)+Math.sin(a)*1.15)
     if(x<0||x>=12||y<0||y>=8)continue
     const i=x+12*y,novel=1/Math.sqrt(1+l.vis[i]),risk=l.maps[1][i]
     const value=novel-risk-.1*Math.abs(arc)
     if(!best||value>best.value)best={value,a,novel,risk}
   }
   return best
 }
 return {init,freeze,clear,log,plan,commit,view,frontier,labels,frozen,utility}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Mind
