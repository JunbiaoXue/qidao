'use strict'
// Dimensions are illustrative scene units. One tick is 0.1 s of model time.
const Mind=require('./web/mind')
const Bio=require('./web/life')
const Hand=require('./web/hand')
const PI=Math.PI, TAU=PI*2, W=1000,H=620
const clip=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a))
function rand(w){let s=w.seed;s^=s<<13;s^=s>>>17;s^=s<<5;w.seed=s>>>0;return w.seed/4294967296}
const ds=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), bearing=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x)
const fruit=['香蕉','莓果']
const rocks=[{x:245,y:178,r:46,h:24},{x:720,y:443,r:57,h:32},{x:428,y:493,r:29,h:17},{x:758,y:170,r:26,h:16}]
const walls=w=>rocks.concat(w.life.blocks)
const tags={scout:'主动探索',sidestep:'侧向探索',remember:'凭记忆导航',signal:'条件反射',sleep:'睡眠',feed:'进食',sip:'饮水',seek:'追踪果香',walk:'探索',flight:'起飞',escape:'避让',groom:'梳理',rest:'休息',light:'趋光',drink:'寻找水滴'}
function note(w,msg){w.log.unshift({t:w.t,msg});if(w.log.length>16)w.log.pop()}
function spot(w,kind,x,y,origin='手动'){
 if(w.items.length>=20)w.items.shift()
 w.items.push({id:++w.uid,kind,x,y,q:kind===2?90:115,birth:w.t,origin})
}
function create(){
 const w={hand:Hand.initial(),version:'1.0',serial:'F-01',t:0,run:true,seed:27971,uid:0,light:'auto',temp:24,brightness:.92,phase:.42,
  f:{x:501,y:306,z:0,a:-.44,v:0,s:'walk',reason:'正在适应果园',turn:0,h:.54,thirst:.23,fatigue:.12,stress:0,dust:.06,
    escape:0,away:0,air:0,stop:0,groom:0,travel:0,bites:0},mem:{w:[0,0],trace:[0,0],episodes:[0,0],hab:0},
  touch:null,wind:null,lightspot:null,items:[],hazards:[],log:[],trail:[],trace:[],net:{spikes:0,points:[],totals:[0,0,0,0,0],motor:0,smell:0,alarm:0,feeding:0,relay:0,central:0}}
 spot(w,0,662,211,'自然');spot(w,1,291,389,'自然');spot(w,2,805,326,'自然')
 Bio.init(w,true);Mind.init(w);note(w,'F-01 进入果园');return w
}
function position(op){
 if(![op.x,op.y].every(Number.isFinite)||op.x<0||op.y<0||op.x>W||op.y>H)throw Error('请选择果园内的位置')
 return {x:clip(op.x,34,W-34),y:clip(op.y,34,H-34)}
}
function manual(w,op){
 return Hand.apply(w,op,true,{
   take(x,y,r,target){
     const i=w.items.findIndex(o=>o.id===target)
     if(i<0||ds(w.items[i],{x,y})>r+14)throw Error('点中水果或水滴才能拿走，移动中的物品请重新点选')
     const item=w.items.splice(i,1)[0]
     return {item,x:item.x,y:item.y,label:fruit[item.kind]||'水滴'}
   },
   put(p,x,y,back){
     if(w.items.length>=20)throw Error('果园已满，请留出一处空位')
     if(!back){
       x=clip(x,34,W-34);y=clip(y,34,H-34)
       if(walls(w).some(o=>ds(o,{x,y})<o.r+15))throw Error('请避开岩石')
     }
     w.items.push({...p.item,x,y,birth:p.item.birth+w.t-p.at})
     return {x,y}
   }
 },s=>note(w,s))
}
function weather(w){
 const {f}=w,tw=Hand.find(w,'vortex'),hot=Hand.find(w,'climate')
 const gale=Hand.strength(tw,f.x,f.y),heat=Hand.strength(hot,f.x,f.y)
 if(gale>0)tw.exposure++
 if(heat>0)hot.exposure++
 const [dx,dy]=Hand.swirl(tw,f.x,f.y)
 if(tw||hot)for(const o of w.items){
   const [vx,vy]=Hand.swirl(tw,o.x,o.y)
   if(vx||vy){
     const x=clip(o.x+vx*22,32,W-32),y=clip(o.y+vy*22,32,H-32)
     if(!walls(w).some(a=>ds(a,{x,y})<a.r+15)){o.x=x;o.y=y}
   }
   if(o.kind===2)o.q-=Hand.strength(hot,o.x,o.y)*1.72
 }
 w.items=w.items.filter(o=>o.q>0)
 return {gale,heat,dx,dy}
}
function apply(w,op){
 if(op?.type==='learning'){Mind.freeze(w,op.hold);note(w,op.hold?'冻结学习，仍按已学经验行动':'恢复在线学习');return}
 if(op?.type==='life'){
   Bio.edit(w,true,op,rocks,msg=>note(w,msg))
   if(op.key==='move')Mind.clear(w)
   return
 }
 if(op?.type==='hand')return manual(w,op)
 if(!op||typeof op.type!=='string')throw Error('操作无效')
 if(op.type==='run'){
   if(typeof op.value!=='boolean')throw Error('请选择运行或暂停')
   if(w.run!==op.value){w.run=op.value;note(w,w.run?'继续观察':'暂停模拟')}
   return
 }
 if(op.type==='light'){
    if(!['auto','day','dusk','dark'].includes(op.value))throw Error('光照模式无效')
    w.light=op.value;updateLight(w);note(w,'光照切换至'+({auto:'昼夜循环',day:'白昼',dusk:'暮色',dark:'夜间'})[w.light]);return
 }
 if(op.type==='temp'){
    if(!Number.isInteger(op.value)||op.value<16||op.value>32)throw Error('温度超出范围')
    w.temp=op.value;note(w,'温度调至 '+w.temp+' °C');return
 }
 if(op.type==='clear'){
   w.items=w.items.filter(o=>o.origin==='自然')
   w.hazards=[];w.wind=w.lightspot=w.touch=null;note(w,'已清除手动投放和局部刺激');return
 }
 let p=op.type==='tap'?null:position(op), f=w.f
 if(['banana','berry','water','danger'].includes(op.type)){
   if(walls(w).some(o=>ds(o,p)<o.r+15))throw Error('这里有岩石，请选一块空地')
   if(op.type==='danger'){
      if(w.hazards.length>=5)w.hazards.shift()
      w.hazards.push({...p,left:240});note(w,'投放驱避气味，持续 24 秒')
   }else{
      const kind=['banana','berry','water'].indexOf(op.type)
      spot(w,kind,p.x,p.y);note(w,'投放'+(fruit[kind]||'水滴'))
   }
 }else if(op.type==='touch'){
    if(ds(p,{x:f.x,y:f.y-f.z*.72})>93)throw Error('请点在果蝇身上，或用「轻触它」')
    const front=(p.x-f.x)*Math.cos(f.a)+(p.y-f.y+f.z*.72)*Math.sin(f.a)
    const loc=front>8?'头部':front< -8?'腹部':'胸部'
    w.touch={...p,left:3,loc,scale:loc==='头部'?1:loc==='腹部'?.76:.87}
    note(w,'轻触'+loc)
 }else if(op.type==='tap'){
   w.touch={x:f.x,y:f.y-f.z*.72,left:3,loc:'胸部',scale:.87}
   note(w,'轻触胸部')
 }else if(op.type==='wind'){
    if(!Number.isFinite(op.a))throw Error('缺少风向')
    w.wind={...p,a:norm(op.a),left:26};note(w,'局部吹风，持续 2.6 秒')
 }else if(op.type==='lamp'){
    w.lightspot={...p,left:260};note(w,'点亮光斑，持续 26 秒')
 }else throw Error('未知刺激')
}
function updateLight(w){
 // A 20-minute compressed cycle. Ring freezes together with model when paused.
 w.phase=(.423+w.t/12000)%1
 w.brightness=({auto:.12+.86*clip(.49-.63*Math.cos(w.phase*TAU)),day:1,dusk:.52,dark:.12})[w.light]
}
function scent(w,x,y){
 let smell=0,danger=0,water=0,by=[0,0]
 for(const o of w.items){
   let d=Math.hypot(x-o.x,y-o.y)
   if(o.kind===2)water+=Math.exp(-d/145)
   else{
     const k=o.kind,s=(.54+.46*Math.min(o.q/75,1))*Math.exp(-d/168)*(1-.9*(o.rot||0))
     if(o.rot>.58)danger+=Math.exp(-d/83)*(o.rot-.58)*2
     by[k]+=s;smell+=s*(1+.82*w.mem.w[k])
   }
 }
 for(const o of w.hazards)danger+=Math.exp(-Math.hypot(x-o.x,y-o.y)/84)*Math.min(1,o.left/35)
 return {smell,danger,water,by}
}
function reinforce(w,reward){
 if(w.mind.hold)return
 // Prediction error updates two readout weights, not the anatomical edge list.
 for(let i=0;i<2;i++){
   const m=w.mem
   m.w[i]=clip(m.w[i]+.30*m.trace[i]*(reward-m.w[i]),-.92,.92)
 }
}
function physiology(w){
 const l=w.life,f=w.f
 l.wet=clip(l.wet+(l.rain?.004*l.rain:-.0017))
 if(l.rain&&w.t%65===1&&w.items.filter(o=>o.kind===2).length<5){
   const x=80+840*rand(w),y=80+460*rand(w)
   if(walls(w).every(o=>ds({x,y},o)>o.r+19))spot(w,2,x,y,'雨水')
 }
 l.wear=clip(l.wear+(1+.6*f.stress+.3*(f.z>2))/(12000*150))
 const digest=Math.min(l.gut,.008*(1-.27*l.wear))
 l.gut-=digest;l.assimilated+=digest;f.h=clip(f.h-digest)
 let count=0
 for(const o of w.items)if(o.kind<2){
   o.rot=clip((o.rot||0)+(1+.8*l.wet+.04*(w.temp-24))/2250)
   if(o.rot>.65)count++
 }
 l.rot=count
 const r=l.pulse
 if(r){
   const age=w.t-r.at
   // The environment alone knows the scheduled event. The colour learner
   // below receives only a pulse level, contact, stress onset and consumption.
   if(age===9&&r.after==='food')spot(w,r.id,f.x,f.y,'配对')
   if(age===9&&r.after==='alarm')apply(w,{type:'tap'})
   if(age===20&&r.after==='zone'){
     w.wind={x:r.x,y:r.y,a:bearing(r,f),left:16,local:true}
     note(w,'光环原处出现阵风，离开风区即可避开')
   }
   if(age>=38)l.pulse=null
 }
}
function associate(w,colour,newMeal,drink,shock){
 const l=w.life
 if(w.mind.hold)return
 if(colour>=0&&!l.assoc&&w.t>=(l.ready||0)){
   l.assoc={t:w.t,id:colour}
   l.ready=w.t+38
 }
 const a=l.assoc
 if(!a||w.t<=a.t)return
 const y=shock?-1:newMeal||drink?1:0
 if(!y&&w.t-a.t<32)return
 const before=l.cues[a.id]
 l.cues[a.id]+= (y?.38:.085)*(y-before)
 l.pairs[a.id]++;l.assoc=null
 const msg=['蓝环','金环'][a.id]+(y>0?'后获得补给':y<0?'后受惊':'后未见明显变化')+' · '+before.toFixed(2)+' → '+l.cues[a.id].toFixed(2)
 note(w,msg);Mind.log(w.mind,w.t,msg)
}
function drives(f){return [f.h,f.thirst,f.fatigue,f.stress]}
function advance(w,brain){
 w.t++;updateLight(w);physiology(w)
 const {f,mem}=w
 const {gale,heat,dx,dy}=weather(w),ambient=w.temp+heat*17-w.life.rain*1.4
 const c=Math.cos(f.a),s=Math.sin(f.a)
 const sn=scent(w,f.x,f.y),l=scent(w,f.x+18*c+22*s,f.y+18*s-22*c),r=scent(w,f.x+18*c-22*s,f.y+18*s+22*c)
 const breeze=w.wind?(w.wind.local?clip(1-ds(f,w.wind)/72):Math.exp(-ds(f,w.wind)/165))*Math.min(1,w.wind.left/7):0
 const lamp=w.lightspot?Math.exp(-ds(f,w.lightspot)/184)*Math.min(1,w.lightspot.left/30):0
 const local=clip(w.brightness+.84*lamp-.12*w.life.rain+(w.life.pulse&&ds(w.life.pulse,f)<100?.22:0)),touch=w.touch?.scale||0
 const edible=w.items.filter(o=>ds(o,f)<(o.kind===2?35:39)&&f.z<4)
 const life=w.life,previousMeal=f.bites,oldMode=f.s,m=w.mind
 const pulse=life.pulse,level=pulse?clip(1-ds(pulse,f)/155):0,colour=level>.18?pulse.id:-1
 const blue=colour===0?level:0,gold=colour===1?level:0
 const bite=edible.find(o=>o.kind<2&&o.rot<.68&&life.gut<.68&&f.h-life.gut>(f.s==='feed'?.065:.205)),sip=edible.find(o=>o.kind===2&&f.thirst>(f.s==='sip'?.065:.21))
 for(let k=0;k<2;k++){
    mem.trace[k]=clip(.94*mem.trace[k]+.06*clip((sn.by[k]-.4)*1.9))
    if(!m.hold)mem.w[k]*=.999991
 }
 if(!m.hold)mem.hab*=.9992
 const net=w.net=brain.advance({blue,gold,light:local,temp:ambient,touch:touch*(1-.42*mem.hab),wind:clip(breeze+gale),danger:clip(sn.danger*1.5),motion:clip(f.v/6),
   odor:clip(sn.smell*1.52),taste:+!!bite,water:+!!sip,hunger:f.h,fatigue:f.fatigue,reward:+(f.s==='feed')},w.t)
 w.trace.push(net.spikes);if(w.trace.length>90)w.trace.shift()
 if(w.t%3===0){w.trail.push([Math.round(f.x),Math.round(f.y)]);if(w.trail.length>76)w.trail.shift()}
 f.h=clip(f.h+.00069+.000042*f.v+(f.z>4?.0007:0))
 f.thirst=clip(f.thirst+.00039+Math.max(0,ambient-24)*.000053+heat*.004)
 f.fatigue=clip(f.fatigue+(f.s==='rest'?-.0052:f.s==='groom'?-.001:.00043+.00016*f.v))
 f.dust=clip(f.dust+.0018+touch*.075-w.life.rain*.002);f.stress*=.954
 const stress0=f.stress,bump=w.touch?.left===3
 if(bump||((breeze>.34||sn.danger>.20||gale>.27||heat>.39)&&f.escape<=0)){
   const habituation=bump?1-.72*mem.hab:1
   f.stress=clip(f.stress+.52*habituation+.22*net.alarm)
   f.escape=Math.ceil((bump?19:11)*habituation*(.88+.27*net.alarm))
   f.stop=f.groom=0
   if(bump){
      f.away=w.touch.loc==='胸部'?f.a+PI*(.42+.95*rand(w)):Math.atan2(f.y-w.touch.y,f.x-w.touch.x)
      if(!m.hold)mem.hab=clip(mem.hab+.18*(1-mem.hab));reinforce(w,-.65)
   }else if(gale>.27||heat>.39){
     const core=Hand.find(w,gale>.27?'vortex':'climate')
     f.away=bearing(core,f);f.shock=gale>.27?'遭遇旋风，向外围移动':'局部过热，尝试离开'
     reinforce(w,-.35)
   }else if(breeze>.34)f.away=w.wind.a
   else{
     // Spoiled fruit also contributes to sn.danger, even when no repellent was placed.
     const sources=w.hazards.length?w.hazards:w.items.filter(o=>o.kind<2&&o.rot>.58)
     const source=sources.reduce((a,b)=>a&&ds(f,a)<ds(f,b)?a:b,null)
     f.away=source?bearing(source,f):f.a+PI;if(sn.danger>.32)reinforce(w,-.45)
   }
   if(bump||gale<=.27&&heat<=.39)f.shock=null
   if(f.stress>.49&&habituation>.5)f.air=Math.max(f.air,13)
   if(bump)note(w,'惊跳反应 · 回避 '+(f.escape/10).toFixed(1)+' 秒')
 }
 if(f.escape>0||f.h>.72||f.thirst>.73||local>.42)life.asleep=0
 else if(local<.28&&f.fatigue>.46&&!life.asleep&&w.t%10===0)life.asleep=125
 const signal=colour<0?null:pulse,weight=signal?life.cues[colour]:0
 const input=[clip(sn.smell),clip(sn.danger+heat+gale+breeze),clip(sn.water),net.motor,net.smell,net.alarm,blue,gold]
 let decided=false,chosen=null,options=[],blocked=false
 const switchTo=(mode,why)=>{f.s=mode;f.reason=why}
 let v=0,goal=f.a,turnRate=.33
 if(f.escape>0){
   f.escape--;goal=f.away;turnRate=1.25;v=(7.1+net.alarm*4)*(.74+.39*f.stress)
   switchTo(f.air?'flight':'escape',touch?'触觉输入引发惊跳':f.shock?f.shock:breeze>.2?'顺风脱离气流':sn.danger>.15?'远离驱避气味':'离开受刺激位置')
 }else if(f.air>0){
   v=8;switchTo('flight','滑翔后着陆')
 }else if(life.asleep>0){
   life.asleep--;life.slept++;f.fatigue=clip(f.fatigue-.006)
   switchTo('sleep','昏暗时睡眠，强光和惊跳会唤醒它')
 }else if((bite||sip)&&f.stress<.52){
   const o=(sip&&(!bite||f.thirst>f.h))?sip:bite
   goal=bearing(f,o)
   if(o.kind===2){
     switchTo('sip','触及水滴，补充水分');f.thirst=clip(f.thirst-.022);o.q-=2.3
   }else{
     if(f.last!==o.id||w.t-f.lastTime>130){
       f.bites++;mem.episodes[o.kind]++;mem.trace[o.kind]=1;reinforce(w,clip(.42+f.h*.53-.44*(o.rot||0)))
       note(w,'尝到'+fruit[o.kind]+'，更新果香偏好');f.last=o.id;f.lastTime=w.t
     }
     switchTo('feed','接触'+fruit[o.kind]+'，味觉输入增强')
     const dose=.57+net.feeding*.8;life.gut=clip(life.gut+.014*dose*(1-.65*o.rot));o.q-=2*dose
   }
 }else if(f.stop>0||f.fatigue>.84&&f.h<.85){
   if(!f.stop)f.stop=40
   f.stop--;switchTo('rest','积累疲劳，停下休息')
 }else if(f.groom>0||f.dust>.76&&f.h<.85){
   if(!f.groom)f.groom=31
   f.groom--;f.dust=clip(f.dust-.034);switchTo('groom','用前足清理触角和复眼')
 }else{
   const d=drives(f),want=clip(f.h-life.gut),options0=[]
   const add=(id,base,a,reason,extra={})=>options0.push({id,base,a,reason,label:tags[id],...extra})
   const water=f.thirst,threat=clip(sn.danger*3+gale+heat)
   f.turn=f.turn*.80+(rand(w)-.5)*.157
   v=(2.4+2.85*net.motor)*(.62+.43*local)*(1-Math.abs(ambient-24)*.038)*(1-.3*f.fatigue)
   const steer=k=>clip((r[k]-l[k])/(.025+r[k]+l[k])*(k==='water'?4.1:3.2+net.smell*2)+f.turn*.22,-.51,.51)
   add('walk',.185,f.a+f.turn,'没有迫切需求，沿当前方向巡查',{novel:.23})
   const frontier=Mind.frontier(w,true,f)
   if(frontier)add('scout',.11,frontier.a,'根据经过的次数，探访较少去的区域',frontier)
   const risk=(a)=>clip(threat*(1+(r.danger-l.danger)*Math.sin(a-f.a)))
   if(want>.10&&sn.smell>.026){
     const a=f.a+steer('smell')
     add('seek',.06+want*.92+.22*net.smell+.13*clip(sn.smell),a,'结合饥饿和嗅觉读出追踪果香',{risk:risk(a)*(1-.56*want)})
   }
   if(water>.15&&sn.water>.025){
     const a=f.a+steer('water')
     add('drink',.02+water*1.04+.2*clip(sn.water),a,'根据缺水程度和两侧湿度选择方向',{risk:risk(a)*(1-.56*water)})
   }
   if(f.fatigue>.31&&Math.max(want,water)<.86)add('rest',.91*f.fatigue-.12,f.a,'主动停下，恢复体力',{risk:threat})
   const memory=Bio.recall(w,true)
   if(memory&&(memory.bad||want>.22))add('remember',memory.bad?.84:.04+want*(sn.smell<.14?.97:.54),memory.a,memory.bad?'避开过去受刺激的位置':'尝试返回记忆中的食物位置')
   if(lamp>.063&&ds(w.lightspot,f)>47)add('light',.16+.28*lamp,bearing(f,w.lightspot)+f.turn,'转向明亮的区域',{risk:threat})
   if(signal&&Math.abs(weight)>.16&&w.t-signal.at<29){
     const a=bearing(f,signal)+(weight<0?PI:0)
     add('signal',.28+Math.abs(weight)*(weight<0?1.5:.75+want*.64),a,weight>0?'光环曾预示补给，接近观察':'光环后曾受惊，提前离开',{risk:weight>0?threat:0,label:weight>0?'接近光环':'远离光环'})
   }
   const prev=m.decision
   if(!prev?.selected||w.t-prev.at>=5||!options0.some(o=>o.id===prev.selected)||oldMode!==prev.selected||
     (signal&&w.t-signal.at===1)){
     options=Mind.plan(m,d,input,options0);chosen=options[0];decided=true
   }else chosen=options0.find(o=>o.id===prev.selected)
   goal=chosen.a;switchTo(chosen.id,chosen.reason)
   if(chosen.id==='rest')v=0
   if(chosen.id==='signal'){v*=weight<0?1.4:.55;turnRate=.81}
   if(chosen.id==='remember')life.recalls++
   if(chosen.id==='drink'||chosen.id==='seek')v*=1.12+.21*net.smell
   if(sn.danger>.03)goal+=clip((l.danger-r.danger)*6,-.42,.42)
 }
 if(f.air>0)f.air--
 f.z+=((f.air?Math.min(49,f.air*12):0)-f.z)*(f.air?.41:.52)
 if(f.z<.15)f.z=0
 if(v>0){
    const next={x:f.x+42*Math.cos(goal),y:f.y+42*Math.sin(goal)}
    for(const o of walls(w))if(f.z<o.h&&ds(next,o)<o.r+29){
       blocked=true;const out=bearing(o,f);goal=out+Math.sign(norm(goal-out)||1)*1.32;turnRate=.61
    }
    if(next.x<20||next.x>W-20||next.y<22||next.y>H-22){
       blocked=true;goal=bearing(f,{x:W/2,y:H/2})+(rand(w)-.5)*1.6;turnRate=.78
    }
 }
 const shocked=bump||f.stress>stress0+.09
 const meal=f.bites>previousMeal,drink=f.s==='sip'&&oldMode!=='sip'
 associate(w,colour,meal,drink,shocked)
 if(blocked){f.reason='地形避让 · '+f.reason}
 const forced=blocked||!chosen,actual=blocked?'地形避让':tags[f.s]
 if(decided||shocked||!m.decision||w.t-m.decision.at>=5||forced&&(m.decision.selected||m.decision.mode!==actual)){
   Mind.commit(w,drives(f),input,options,chosen,forced?null:f.s,actual)
 }
 v*=1-.28*life.wear-.13*life.wet
 Bio.learn(w,true,f.bites>previousMeal,bump?3:Math.min(1,gale+heat+sn.danger))
 f.a=norm(f.a+clip(norm(goal-f.a),-turnRate,turnRate))
 f.v=v?f.v*.26+v*.74:0
 f.x+=dx*21+f.v*Math.cos(f.a)+breeze*2.5*Math.cos(w.wind?.a||0)
 f.y+=dy*21+f.v*Math.sin(f.a)+breeze*2.5*Math.sin(w.wind?.a||0)
 f.travel+=f.v
 for(const o of walls(w))if(f.z<o.h&&ds(f,o)<o.r+17){
    const a=bearing(o,f);f.x=o.x+(o.r+17)*Math.cos(a);f.y=o.y+(o.r+17)*Math.sin(a)
 }
 f.x=clip(f.x,35,W-35);f.y=clip(f.y,37,H-37)
 for(const key of ['touch','wind','lightspot'])if(w[key]&&--w[key].left<=0)w[key]=null
 w.hazards=w.hazards.filter(o=>--o.left>0)
 w.items=w.items.filter(o=>o.q>0&&w.t-o.birth<2300&&(o.rot||0)<1)
 if(!Hand.find(w,'scarcity')&&w.t%140===0)for(let kind=0;kind<3;kind++)if(!w.items.some(o=>o.kind===kind)){
    for(let i=0;i<18;i++){
       const p={x:100+rand(w)*800,y:100+rand(w)*420}
       if(ds(p,f)>145&&walls(w).every(o=>ds(p,o)>o.r+55)&&w.items.every(o=>ds(p,o)>91)){
          spot(w,kind,p.x,p.y,'自然');break
       }
    }
 }
 Hand.finish(w,true,s=>note(w,s))
}
module.exports={create,apply,advance,rocks,tags,fruit,updateLight}

