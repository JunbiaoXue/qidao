'use strict';
/* Genesis slide P1. Integer molecules. All energy is in 1/3200 epsilon. */
const Slide=(()=>{
  const Agent=typeof module!=='undefined'&&module.exports?require('./mind'):Mind
  const Bio=typeof module!=='undefined'&&module.exports?require('./life'):Life
  const Palm=typeof module!=='undefined'&&module.exports?require('./hand.js'):Hand
  const Brain=typeof module!=='undefined'&&module.exports?require('./brain.js'):CiliateBrain
  const Bay=typeof module!=='undefined'&&module.exports?require('./reef.js'):Basin
  const W=48,H=32,N=W*H,Q=3200,CAP=12*Q,CV=Q*2200,TAU=2*Math.PI,VERSION='P1.3'
  const names={food:'投食',repel:'排斥剂',warm:'升温',cool:'降温',light:'强光',touch:'触碰'}
  const acts={scout:'探访新水域',sidestep:'横切水流',drift:'顺流节能',remember:'记忆导航',chem:'避开水质异常',rock:'绕过岩石',returning:'循地标回游',predict:'试探觅食',seek:'循信号靠近',escape:'循信号回避',wander:'巡游',feed:'趋食',avoid:'避开排斥剂',hot:'避热',cold:'避冷',shade:'避强光',back:'触碰后撤',turn:'转身脱离',wall:'沿壁转向',reserve:'节能漂移',dead:'已解体'}
  const colors={terrain:'#9fe2c2',aqua:'#5ee4ff',amber:'#ffbd60',learn:'#95c9ff',food:'#75efaf',repel:'#ed8cd3',warm:'#ff985f',cool:'#79beff',light:'#ffdf79',touch:'#b5a5ff'}
  const clamp=(v,l=0,h=1)=>Math.min(h,Math.max(l,v))
  const index=(x,y)=>clamp(Math.floor(x),0,W-1)+W*clamp(Math.floor(y),0,H-1)
  const angle=x=>Math.atan2(Math.sin(x),Math.cos(x))
  const blank=()=>Array(N).fill(0)
  const sum=f=>{let s=0;for(let i=0;i<f.length;i++)s+=f[i];return s}
  const neigh=Array.from({length:N},(_,i)=>[i%W?i-1:i,(i+1)%W?i+1:i,i>=W?i-W:i,i<N-W?i+W:i])
  function rand(w){w.seed=(Math.imul(w.seed,1664525)+1013904223)>>>0;return w.seed/4294967296}
  function log(w,msg,kind='env'){
    w.events.unshift({at:w.t,msg,kind});if(w.events.length>45)w.events.length=45
  }
  function create(seed=31001,serial=1){
    const w={version:VERSION,hand:Palm.initial(),brain:Brain.create(),cue:null,delivery:null,serial,dosing:{seed:(seed^78109)>>>0},actor:{seed:(seed^136567)>>>0},seed:seed>>>0,t:0,speed:20,run:true,created:Date.now(),
      b:blank(),star:blank(),tag:blank(),f:blank(),heat:blank(),ae:blank(),ad:blank(),c:blank(),
      pulses:[],events:[],trail:[],markers:[],nextId:0,stats:{external:0,geothermal:0,photons:0,artificial:0,bath:0,stimHeat:0,charges:0,relaxed:0,
        fed:0,flushed:0,repel:0,filtered:0,foodMeals:0,absorbed:0,converted:0,cost:0,neuro:0,maint:0,motion:0,probe:0,turn:0,repairs:0,retreats:0},
      cell:{x:22.8,y:16.2,a:-.26,vx:0,vy:0,mode:'wander',alive:true,w:0,store:1,stockC:8,mem:[2,2,2,2],
        reflex:0,sign:1,lock:0,stress:0,hungry:0,signal:null,mealTick:-100,why:'本地没有明显梯度',lastLog:-500,deadAt:null}}
    for(let i=0;i<N;i++){
      w.ae[i]=rand(w)<.28?1:0
      w.star[i]=6+Math.floor(rand(w)*6)
      w.b[i]=5+Math.floor(rand(w)*5)
    }
    // The pre-assembled observation strain is a separate starting condition.
    // Of three starting B*, two have returned as B and 16 epsilon as heat.
    const j=index(w.cell.x,w.cell.y)
    w.b[j]+=2;w.heat[j]=16*Q
    w.base={b:sum(w.b)+sum(w.star)+1,ae:sum(w.ae),energy:(sum(w.star)+3)*8*Q}
    w.hab=Bay.init(w);Bio.init(w,false);Agent.init(w);w.hab.gain=w.life.flowGain;w.stats.pump=0
    log(w,'单体入水 · 8 份 A–D、8 份 C、1 份 B★ 留在胞内')
    return w
  }
  function audit(w){
    const s=w.stats,p=w.cell
    const b=sum(w.star)+sum(w.tag)+p.store
    const held=w.hand.tray.reduce((n,a)=>n+a.count,0)
    const atoms=[sum(w.ae)+sum(w.ad)+sum(p.mem),sum(w.b)+b,sum(w.c)+p.stockC,sum(w.ad)+sum(p.mem),sum(w.ae),sum(w.f)]
    const expected=[8+w.base.ae,w.base.b+s.fed-s.flushed-held,8,8,w.base.ae,s.repel-s.filtered]
    const heat=sum(w.heat),delta=8*Q*b+p.w+heat-w.base.energy-s.external
    const material=atoms.every((v,i)=>v===expected[i]&&Number.isSafeInteger(v))
    const ok=material&&delta===0&&p.w>=0&&p.w<=CAP&&Number.isSafeInteger(s.external)&&
      s.external===s.photons+s.artificial+s.bath+s.stimHeat+s.geothermal-held*8*Q&&s.geothermal===10*Q*(w.hab.sites[0].charges+w.hab.sites[1].charges)&&s.artificial===8*Q*s.fed
    return {ok,material,atoms,delta,heat,charged:b,held}
  }
  function validate(w){
    if(w?.version==='P1.1'&&!Object.hasOwn(w,'brain')&&w.stats){
      w.brain=Brain.create();w.cue=null;w.delivery=null;w.stats.neuro=0;w.version='P1.2'
      log(w,'神经学习已启用 · 保留原个体，从此刻开始积累经验','learn')
    }
    if(w?.version==='P1.2'&&w.cell&&w.stats){
      w.hab=Bay.init(w);w.stats.geothermal=0;w.version=VERSION
      Bay.event(w,'进入双泉岩湾，原有经验与能量已保留')
    }
    if(!w||w.version!==VERSION||!Number.isSafeInteger(w.t)||w.t<0||
      ![5,10,20,40].includes(w.speed)||typeof w.run!=='boolean')throw Error('存档格式不符')
    for(const key of ['b','star','tag','f','heat','ae','ad','c']){
      if(!Array.isArray(w[key])||w[key].length!==N||w[key].some(v=>!Number.isSafeInteger(v)||(v<0&&key!=='heat')))throw Error('物质场错误')
    }
    Palm.validate(w,false);Bio.init(w,false);Agent.init(w);w.hab.gain=w.life.flowGain;w.stats.pump??=0;Brain.validate(w.brain);Bay.check(w)
    if(!Number.isSafeInteger(w.stats.neuro)||w.stats.neuro<0)throw Error('学习耗能异常')
    if(w.cue&&(![0,1].includes(w.cue.id)||!Number.isSafeInteger(w.cue.t)||w.cue.t>w.t||
      w.t-w.cue.t>=80||!(w.cue.x>=0&&w.cue.x<W&&w.cue.y>=0&&w.cue.y<H)))throw Error('信号存档异常')
    if(w.delivery&&(!w.cue||!['food','repel'].includes(w.delivery.kind)||w.delivery.at!==w.cue.t+20||w.delivery.at<=w.t))throw Error('延迟刺激存档异常')
    const p=w.cell
    if(!(p.x>=0&&p.x<W&&p.y>=0&&p.y<H&&Number.isFinite(p.a))||!audit(w).ok)throw Error('守恒检查失败')
    return w
  }
  // All internal operations conserve ledger energy. Only reservoirs and light
  // affect external; wall work is dissipated even when movement is blocked.
  function external(w,key,q){w.stats[key]+=q;w.stats.external+=q}
  function pay(w,key,q,i){
    if(w.cell.w<q)return false
    w.cell.w-=q;w.heat[i]+=q;w.stats.cost+=q;w.stats[key]+=q
    return true
  }
  function deposit(w,field,x,y,amount,sd){
    for(let j=0;j<amount;j++){
      const r=sd*Math.sqrt(-2*Math.log(Math.max(1e-9,rand(w)))),a=rand(w)*TAU
      field[index(x+r*Math.cos(a),y+r*Math.sin(a))]++
    }
  }
  function emit(w,op){
    if(!w.cell.alive||!w.brain.enabled)throw Error('需要有存活且开启学习的个体')
    if(![0,1].includes(op.id)||!['none','food','repel'].includes(op.after))throw Error('信号选择无效')
    if(w.cue||w.brain.trace||w.t<w.brain.cool)throw Error('请等本轮信号结束')
    if(op.after!=='none'&&sum(op.after==='food'?w.tag:w.f)>5000)throw Error('请等待水中刺激扩散')
    let {x,y}=op
    if(op.relative===true){
      // Signal placement is independent of both color and intended consequence.
      const p=w.cell,sign=(Math.floor(w.t/80)%2)?1:-1
      let best=-Infinity
      for(const arc of [.86*sign,-.86*sign,1.54*sign,-1.54*sign,2.34*sign,-2.34*sign,Math.PI]){
        const a=p.a+arc,tx=p.x+3.7*Math.cos(a),ty=p.y+3.7*Math.sin(a)
        const merit=Math.min(tx,ty,W-tx,H-ty,3.5)-Math.abs(arc)*.64
        if(merit>best){x=tx;y=ty;best=merit}
      }
    }
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>=W||y<0||y>=H)throw Error('信号坐标错误')
    w.cue={x,y,id:op.id,t:w.t}
    if(op.after!=='none')w.delivery={at:w.t+20,kind:op.after}
    log(w,'发出'+Brain.symbols[op.id]+(w.delivery?' · 20 步后'+names[op.after]:' · 单独观察'),Brain.ids[op.id])
  }
  function advanceCue(w){
    if(!w.cue)return
    if(w.delivery&&w.t>=w.delivery.at){
      const {kind}=w.delivery,{x,y}=w.cue
      w.delivery=null
      if(sum(kind==='food'?w.tag:w.f)>5000)log(w,'水中浓度过高，已取消本次后续刺激','env')
      else apply(w,{type:'stim',kind,x,y,level:2})
    }
    if(w.t-w.cue.t>=80)w.cue=null
  }
  function manual(w,op){
    return Palm.apply(w,op,false,{
      take(x,y,r){
        const cells=[]
        let count=0
        for(let i=0;i<N;i++){
          if((i%W+.5-x)**2+(Math.floor(i/W)+.5-y)**2>r*r)continue
          const a=w.star[i],b=w.tag[i]
          if(a+b>0){cells.push([i,a,b]);count+=a+b}
        }
        if(!count)throw Error('这一带没有可取的 B★，请点绿色区域')
        for(const [i] of cells)w.star[i]=w.tag[i]=0
        w.stats.external-=count*8*Q
        return {x,y,cells,count,label:count+' 份 B★'}
      },
      put(p,x,y,back){
        const dx=back?0:Math.floor(x)-Math.floor(p.x),dy=back?0:Math.floor(y)-Math.floor(p.y)
        for(const [i,a,b] of p.cells){
          const j=index(i%W+dx,Math.floor(i/W)+dy)
          w.star[j]+=a;w.tag[j]+=b
        }
        w.stats.external+=p.count*8*Q;return {x,y}
      }
    },msg=>log(w,msg,'terrain'))
  }
  // A flux step moves each molecule at most once and preserves its type.
  function rotateField(w,storm){
    const change=new Int32Array(N)
    const u=new Float32Array(N),v=new Float32Array(N)
    for(let i=0;i<N;i++){
      const [x,y]=Palm.swirl(storm,i%W+.5,Math.floor(i/W)+.5)
      u[i]=x;v[i]=y
    }
    for(const key of ['b','star','tag','f','ad','c']){
      const field=w[key]
      change.fill(0)
      const rng=key==='tag'||key==='f'?w.hab.tracer:w.hab.main
      for(let i=0;i<N;i++){
        if(!field[i]||(!u[i]&&!v[i]))continue
        const a=Math.abs(u[i]),b=Math.abs(v[i]),n=draws(rng,field[i],a+b)
        if(!n)continue
        const k=draws(rng,n,a/(a+b))
        change[i]-=n
        change[neigh[i][u[i]>0?1:0]]+=k
        change[neigh[i][v[i]>0?3:2]]+=n-k
      }
      for(let i=0;i<N;i++)field[i]+=change[i]
    }
  }
  function front(w){
    for(const s of w.hand.storms){
      if(s.kind==='scarcity')continue
      if(w.cell.alive&&Palm.strength(s,w.cell.x,w.cell.y)>0)s.exposure++
      if(w.t%5!==0)continue
      if(s.kind==='vortex'){rotateField(w,s);continue}
      // Finite heat sink. Only remove heat where the water is warmer than the local target.
      for(let i=0;i<N;i++){
        const v=Palm.strength(s,i%W+.5,Math.floor(i/W)+.5)
        if(!v)continue
        const q=Math.min(0,Math.round((-.81*v*CV-w.heat[i])*.21))
        w.heat[i]+=q;external(w,'stimHeat',q)
      }
    }
  }
  function apply(w,op){
    if(op?.type==='learning'){
      Agent.freeze(w,op.hold);log(w,op.hold?'已冻结权重和长期记忆':'恢复在线学习','learn');return
    }
    if(op?.type==='life'){
      const base=Bay.rocks({...w.hab,extra:[]})
      Bio.edit(w,false,op,base,msg=>log(w,msg,'terrain'))
      if(op.key==='move')Agent.clear(w)
      w.hab.gain=w.life.flowGain;return
    }
    if(op?.type==='hand')return manual(w,op)
    if(!op||typeof op!=='object')throw Error('操作无效')
    if(op.type==='habitat'){
      log(w,Bay.change(w,op),'terrain');return
    }
    if(op.type==='cue')return emit(w,op)
    if(op.type==='brain'&&typeof op.value==='boolean'){
      if(w.brain.enabled===op.value)return
      Brain.toggle(w.brain,op.value);Agent.clear(w)
      if(!op.value){
        w.delivery=null;w.cue=null;w.brain.cool=0
        if(w.cell.signal&&['predict','seek','escape','returning'].includes(w.cell.signal.mode))w.cell.signal=null
      }
      log(w,op.value?'继续使用过去的经验':'仅用原始反射 · 停止学习，保留记忆','learn')
      return
    }
    if(op.type==='run'&&typeof op.value==='boolean'){
      if(w.run!==op.value){w.run=op.value;log(w,w.run?'继续观察':'暂停并保存')}
      return
    }
    if(op.type==='speed'&&[5,10,20,40].includes(op.value)){w.speed=op.value;return}
    if(op.type==='stim'&&Object.hasOwn(names,op.kind)&&typeof op.kind==='string'){
      const {level:v,kind:k}=op
      let {x,y}=op
      if(op.relative===true){
        const p=w.cell
        if(!p.alive)throw Error('这一只已经解体')
        const d=k==='touch'?0:3.8
        x=clamp(p.x+d*Math.cos(p.a),.75,W-.75)
        y=clamp(p.y+d*Math.sin(p.a),.75,H-.75)
      }
      if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>=W||y>=H||![1,2,3].includes(v))throw Error('刺激参数错误')
      let extra=''
      if(k==='food'||k==='repel'){
        const num=[0,138,306,510][v]
        const field=k==='food'?w.tag:w.f
        if(sum(field)+(k==='food'?w.hand.tray.reduce((n,p)=>n+p.cells.reduce((v,z)=>v+z[2],0),0):0)>5000)throw Error('局部浓度已经很高，请等待扩散')
        deposit({seed:(w.seed+27*w.nextId)>>>0},field,x,y,num,1.5+.21*v)
        if(k==='food'){w.stats.fed+=num;external(w,'artificial',num*8*Q)}
        else w.stats.repel+=num
        extra=' · '+num+' 份 '+(k==='food'?'B★':'F')
      }else if(k==='warm'||k==='cool'){
        const delta=(k==='warm'?1:-1)*[0,.33,.64,1.07][v]
        for(let i=0;i<N;i++){
          const r2=(i%W+.5-x)**2+(Math.floor(i/W)+.5-y)**2
          if(r2>115)continue
          const q=clamp(Math.round(CV*delta*Math.exp(-r2/13)),Math.round(-.94*CV)-w.heat[i],Math.round(2.6*CV)-w.heat[i])
          w.heat[i]+=q;external(w,'stimHeat',q)
        }
        extra=' · 中心 T '+temp(w,index(x,y)).toFixed(2)
      }else{
        if(w.pulses.length>=25)throw Error('请等待上一次刺激消退')
        w.pulses.push({x,y,k,v,t:w.t,d:k==='touch'?28:130+v*45})
      }
      w.markers.push({t:w.t,k,x,y,v,id:++w.nextId})
      if(w.markers.length>18)w.markers.shift()
      log(w,names[k]+' ('+x.toFixed(1)+', '+y.toFixed(1)+')'+extra,k)
      return
    }
    throw Error('操作无效')
  }
  function temp(w,i){return 1+w.heat[i]/CV}
  function fieldAt(w,k,x,y){
    let total=0
    for(const s of w.pulses){
      if(s.k!==k)continue
      const f=clamp(1-(w.t-s.t)/s.d),r2=(s.x-x)**2+(s.y-y)**2
      total+=s.v*(k==='light'?f**.55*Math.exp(-r2/13):clamp(1-r2/(2+s.v)**2))
    }
    return total
  }
  // Local receptor footprint only. No stimulus coordinates or global field
  // maximum are exposed to the controller. A weak cue can be below threshold.
  function receptor(w,x,y){
    let mass=0,food=0,f=0,T=0,b=0
    const X=Math.floor(x),Y=Math.floor(y)
    for(let j=Math.max(0,Y-2);j<=Math.min(H-1,Y+2);j++){
      for(let i=Math.max(0,X-2);i<=Math.min(W-1,X+2);i++){
        const q=i+j*W,d2=(i+.5-x)**2+(j+.5-y)**2
        if(d2>6.3)continue
        const a=Math.exp(-d2*.52)
        food+=a*w.tag[q];f+=a*w.f[q];T+=a*temp(w,q);b+=a*w.star[q];mass+=a
      }
    }
    return {meal:food/mass,b:b/mass,f:f/mass,T:T/mass,light:fieldAt(w,'light',x,y),touch:fieldAt(w,'touch',x,y)}
  }
  function needs(w){
    const p=w.cell
    // Only chemical work actually transferred to the cell counts as energy.
    return [clamp(1-p.w/CAP),clamp(w.life.load*.65+Math.max(0,w.life.volume-.65)),
      clamp(1-sum(p.mem)/8),clamp(Math.max(p.stress/58,p.hungry/120,p.reflex?.6:0))]
  }
  function sense(w,learn=false){
    const p=w.cell,rays=[],feel=[]
    const scores={chem:[0,0,0],feed:[0,0,0],avoid:[0,0,0],hot:[0,0,0],cold:[0,0,0],shade:[0,0,0]}
    let pressure=0,hit=0
    for(let n=0;n<12;n++){
      const a=p.a+TAU*n/12,dx=Math.cos(a),dy=Math.sin(a)
      const s=receptor(w,p.x+2.4*dx,p.y+2.4*dy)
      const localMatter=Bay.sample(w.hab,p.x+2.4*dx,p.y+2.4*dy)
      feel.push({dx,dy,s,local:localMatter})
      if(learn){
        let ring=null
        if(w.cue){
          const d2=(w.cue.x-p.x-2.4*dx)**2+(w.cue.y-p.y-2.4*dy)**2
          if(d2<27)ring={id:w.cue.id,level:Math.exp(-d2/8)*(1-(w.t-w.cue.t)/80)**.4}
        }
        rays.push({dx,dy,s,ring})
      }
      const local={chem:Bio.chemistry(w,p.x+2.4*dx,p.y+2.4*dy).q,feed:s.meal+.13*s.b,avoid:s.f,hot:Math.max(0,s.T-1.08),cold:Math.max(0,.92-s.T),shade:s.light}
      if(s.touch>pressure){pressure=s.touch;hit=a}
      for(const k in scores){const r=scores[k],v=local[k];r[0]+=v*dx/6;r[1]+=v*dy/6;r[2]=Math.max(r[2],v)}
    }
    const here=receptor(w,p.x,p.y)
    const hazard=[['chem',3,.13],['avoid',1.15,.105],['shade',3.4,.025],['hot',8,.013],['cold',8,.013]]
    let best=.18,mode='wander',target=p.a,mag=0
    for(const [k,weight,min] of hazard){
      const [u,v,m]=scores[k],l=Math.hypot(u,v)
      const score=weight*(l+.14*m)
      if(m>min && score>best){
        best=score;mode=k;mag=m;target=l<.0002?p.a+Math.PI*.54:Math.atan2(-v,-u)
      }
    }
    const [u,v,m]=scores.feed,l=Math.hypot(u,v)
    if(mode==='wander'&&l>.115&&m>1.1){
      mode='feed';target=Math.atan2(v,u);mag=m
    }
    let symbol=null,landmark=-1,proposal=null
    const context=needs(w)
    const drift=Bay.field(p.x,p.y,Bay.tide(w.hab,w.t))
    const [ex,ey]=Palm.swirl(Palm.find(w,'vortex'),p.x,p.y)
    const flowX=drift.x+ex*2.65,flowY=drift.y+ey*2.65
    if(learn){
      const {vote,note,force,diff,channel,peak}=Brain.observe(w.brain,w.t,{a:p.a,vx:p.vx,vy:p.vy,meals:w.stats.absorbed},here,rays,w.mind.hold)
      if(note){
        const outcome=note.y>0?'附近食物增加':note.y<0?'感知到排斥或触碰':'没有明显后果'
        const msg=Brain.symbols[note.id]+'后'+outcome+' · '+note.prior.toFixed(2)+' → '+note.now.toFixed(2)
        log(w,msg,Brain.ids[note.id]);Agent.log(w.mind,w.t,msg)
      }
      if(mode==='wander'||mode==='feed'){
        const opts=[],h=context[0],flow=Math.hypot(flowX,flowY)
        const input=[clamp(l),clamp(here.f/2+w.life.load*.6+pressure),flowX,flowY,force,diff,channel===0?peak:0,channel===1?peak:0]
        const add=(id,base,a,ext={})=>{
          const ray=rays[(12+Math.round(angle(a-p.a)*6/Math.PI))%12]
          const risk=clamp(ray.s.f/2+Math.abs(ray.s.T-1)*.8+ray.s.light*.15)
          opts.push({id,label:acts[id],a,base,risk:risk*(1-.46*h),...ext})
        }
        add('wander',.18,p.a,{novel:.14})
        const frontier=Agent.frontier(w,false,p)
        if(frontier)add('scout',.118,frontier.a,{novel:frontier.novel,risk:frontier.risk})
        if(mode==='feed')add('feed',.14+.24*h+.27*clamp(l)+.23*clamp(m/5),target,{mag})
        if(vote){
          if(vote.mode==='predict')add('predict',.17+.35*clamp(vote.mag)+.11*h,vote.target,{mag:vote.mag})
          else add(vote.mode,.55+.85*vote.mag,vote.target,{mag:vote.mag,symbol:vote.symbol})
        }
        const memory=Bio.recall(w,false)
        if(memory&&(memory.bad||!p.store&&h>.2))add('remember',memory.bad?.65:.15+.4*h,memory.a,{mag:memory.bad?-1:1})
        const guide=Bay.decide(w.hab.sites,feel,p.a,w.hab.study&&p.w<9.5*Q&&!p.store)
        if(guide.id!==-1)add('returning',.22+.38*h,guide.target,{landmark:guide.id})
        if(flow>.06)add('sidestep',.09+.18*clamp(flow*3),p.a+clamp(flowX*Math.sin(p.a)-flowY*Math.cos(p.a),-1,1))
        if(h>.61||p.store&&h<.24)add('drift',.025+.19*h+.1*clamp(flow),p.a)
        const ranked=Agent.plan(w.mind,context,input,opts),pick=ranked[0]
        proposal={ranked,input}
        mode=pick.id;target=pick.a;mag=pick.mag??0;symbol=pick.symbol??null;landmark=pick.landmark??-1
      }
    }
    const guidance=Bay.decide(w.hab.sites,feel,target,false)
    if(guidance.avoid){mode='rock';target=guidance.target}
    const wallX=Math.max(0,4.25-p.x)-Math.max(0,p.x-W+4.25)
    const wallY=Math.max(0,4.25-p.y)-Math.max(0,p.y-H+4.25)
    if((wallX||wallY)&&(wallX*Math.cos(target)+wallY*Math.sin(target)<0)){
      const fac=mode==='wander'?1.4:1.05
      target=Math.atan2(Math.sin(target)+fac*wallY,Math.cos(target)+fac*wallX)
      mode='wall'
    }
    const probes=feel.map(({dx,dy,s,local})=>[dx,dy,s.meal+s.b,s.f,s.T,s.light,s.touch,local.contact])
    return {mode,target,mag,pressure,hit,here,at:w.t,symbol,landmark,proposal,learn,probes,origin:[p.x,p.y]}
  }
  function breakUp(w,i){
    const p=w.cell
    w.ad[i]+=sum(p.mem);p.mem=[0,0,0,0];w.c[i]+=p.stockC;p.stockC=0
    w.star[i]+=p.store;p.store=0;w.heat[i]+=p.w;p.w=0;p.alive=false;p.mode='dead'
    w.brain.trace=null;w.brain.prev=null;w.cue=null;w.delivery=null
    if(!Agent.frozen(w))Agent.commit(w,needs(w),[],[],null,null,acts.dead,true)
    p.vx=p.vy=0;p.deadAt=w.t;p.why='边界失效，材料已回到水中'
    log(w,'膜失去闭合，个体解体。水中环境继续运行','repel')
  }
  function body(w,i){
    const p=w.cell,s=w.stats
    if(!p.alive)return
    const upkeep=sum(p.mem)+p.stockC
    const due=p.w<upkeep
    if(!due)pay(w,'maint',upkeep,i)
    const exchange=p.store&&p.w<=8*Q&&(!w.life.delay||due)
    if(exchange){
      const work=Math.round(Q*(4-.6*Math.min(1,w.life.load)))
      p.store=0;w.b[i]++;p.w+=work;w.heat[i]+=8*Q-work;w.life.power=1;s.converted++;p.mealTick=w.t
      if(due)pay(w,'maint',upkeep,i)
    }else if(!p.store&&(p.w<9.5*Q||w.tag[i]>0)){
      // One gated passive channel. Closed when full, hence the internal
      // concentration at an open channel is zero. Uptake fuels the next tick.
      const pool=w.star[i]+w.tag[i]
      if(pool>0&&rand(w.actor)<Math.min(1,.005*pool)){
        if(rand(w.actor)*pool<w.tag[i]){
          w.tag[i]--;s.foodMeals++
          log(w,'摄入投放的 B★ · 等待换能','food')
        }else w.star[i]--
        p.store=1;w.life.delay=2+Math.floor(5*w.life.load);s.absorbed++
      }
    }else if(p.store&&rand(w.actor)<.001){p.store=0;w.b[i]++;w.heat[i]+=8*Q;s.relaxed++}
    const T=temp(w,i)
    const stress=Math.max(0,w.life.load-.64)*.20+Math.max(0,w.life.volume-.95)+Math.max(0,Math.abs(T-1)-.55)+Math.max(0,w.f[i]-24)*.004
    p.hungry=due&&!exchange?p.hungry+1:0
    p.stress=clamp(p.stress+(stress>0?stress:-.18),0,200)
    if(p.stress>=58||p.hungry>=120){
      p.stress=0;p.hungry=0
      const j=p.mem.indexOf(Math.min(...p.mem))
      p.mem[j]--;w.ad[i]++
      log(w,'持续胁迫 · 脱落 1 份 A–D','warm')
      if(p.mem[j]===0){breakUp(w,i);return}
    }else if(p.mem.includes(1)&&w.ad[i]&&stress===0&&p.w>Q&&rand(w.actor)<.005*.447*w.ad[i]&&pay(w,'repairs',Q/2,i)){
      p.mem[p.mem.indexOf(1)]++;w.ad[i]--;log(w,'回收 A–D，修补膜缺损','food')
    }
  }
  function action(w,i){
    const p=w.cell
    if(!p.alive)return
    const sig=p.signal
    let dest=p.a,mode='wander',speed=.76,why='没有明显梯度，缓慢探索'
    if(sig&&sig.at===w.t-1){
      mode=sig.mode;dest=sig.target
      if(mode==='scout'){speed=.78;why='结合访问记录和风险探查附近水域'}
      if(mode==='sidestep'){speed=.83;why='根据测到的水流调整纤毛推进方向'}
      if(mode==='drift'){speed=0;why='停止主动划动，借水流移动'}
      if(mode==='chem'){speed=.97;why='局部酸碱或渗透压力增大，尝试游向较舒适区域'}
      if(mode==='remember'){speed=.82;w.life.recalls++;why=sig.mag<0?'绕开曾受刺激的区域':'尝试返回曾摄取营养的区域'}
      if(mode==='rock'){speed=.64;why='感受到岩面阻力，沿边缘转向'}
      if(mode==='returning'){speed=.84;why='认出'+Bay.wells[sig.landmark].name+'附近的矿物特征，尝试返回取食'}
      if(mode==='predict'){speed=.76;why='根据过去的游动结果，试探可能有食物的方向'}
      if(mode==='seek'){speed=.88;why='过去'+Brain.symbols[sig.symbol]+'后常有食物，尝试靠近'}
      if(mode==='escape'){speed=.96;why='过去'+Brain.symbols[sig.symbol]+'后常有刺激，提前回避'}
      if(mode==='feed'){speed=sig.here.meal>2?.4:.94;why='沿 B★ 浓度上升方向转弯'}
      if(mode==='avoid'){speed=1;why='检测到 F 浓度差，向低浓度侧游动'}
      if(mode==='cold'||mode==='hot'){speed=.98;why='局部温度偏'+(mode==='cold'?'低':'高')+'，转向较舒适的一侧'}
      if(mode==='shade'){speed=1;why='离开高亮区域'}
      if(mode==='wall'){speed=.72;why='纤毛接近玻璃边缘，调整方向'}
      if(mode==='wander')dest=p.a+.075*Math.sin(w.t/44)+.34*(rand(w.actor)-.5)
      if(!p.reflex&&sig.pressure>.055&&w.t>=p.lock){
        p.reflex=Math.max(2,5-Math.round(w.life.adapt*3));p.lock=w.t+72;w.stats.retreats++
        if(!Agent.frozen(w))w.life.adapt+=.38*(1-w.life.adapt)
        p.sign=Math.sin(sig.hit-p.a)>0?-1:1
      }
    }
    if(p.reflex>0){
      if(p.reflex>3){mode='back';dest=p.a;speed=-1;why='受触碰，纤毛反向摆动'}
      else {mode='turn';dest=p.a+p.sign*(p.reflex>1?1.12:.38);speed=p.reflex===1?.9:.24;why='短暂后退后改变朝向'}
      p.reflex--
    }
    const turn=clamp(angle(dest-p.a),-Math.PI/2,Math.PI/2)
    const cost=Math.round(80*Math.abs(turn)/(Math.PI/2))
    if(p.w>Q*.26&&pay(w,'turn',cost,i))p.a=angle(p.a+turn)
    if(p.w<Q*.24||mode!=='drift'&&!pay(w,'motion',320,i)){speed=0;mode='reserve';why='能量低，停止主动推进'}
    if(mode==='rock')w.hab.avoids++
    if(mode==='returning'){
      w.hab.returns++
      if(p.mode!==mode&&w.t-w.hab.lastEvent>=90){
        Bay.event(w,'根据过去的摄入经历，向'+Bay.wells[sig.landmark].name+'转向')
        w.hab.lastEvent=w.t
      }
    }
    if(mode==='predict')w.brain.uses++
    if(mode==='seek'||mode==='escape')w.brain.recalls++
    if(p.mode!==mode && mode!=='predict' && mode!=='wander' && mode!=='wall' && mode!=='turn' && (w.t-p.lastLog>35||mode==='back'||mode==='seek'||mode==='escape')){
      log(w,acts[mode]+' · '+why,({rock:'terrain',returning:'terrain',seek:Brain.ids[sig?.symbol],escape:Brain.ids[sig?.symbol],feed:'food',avoid:'repel',shade:'light',hot:'warm',cold:'cool',back:'touch'})[mode]||'env');p.lastLog=w.t
    }
    const choice=sig?.at===w.t-1?sig.proposal:null,ranked=choice?.ranked||[]
    if(w.brain.enabled&&sig?.learn)Agent.commit(w,needs(w),choice?.input||[],ranked,ranked[0],mode,acts[mode])
    else if(w.brain.enabled){
      w.mind.trace=[];w.mind.last=null;w.mind.feedback=null;w.mind.lastAction=null
      w.mind.decision={at:w.t,mode:acts[mode],selected:null,options:[],d:needs(w)}
    }
    p.mode=mode;p.why=why
    // Water transports both particles and the body. The body keeps short inertia.
    const drift=Bay.field(p.x,p.y,Bay.tide(w.hab,w.t))
    const [ux,uy]=Palm.swirl(Palm.find(w,'vortex'),p.x,p.y)
    p.vx=.19*p.vx+.81*(speed*Math.cos(p.a)+drift.x+ux*2.65)
    p.vy=.19*p.vy+.81*(speed*Math.sin(p.a)+drift.y+uy*2.65)
    if(Math.hypot(ux,uy)>.06)p.why='漩涡改变游动方向 · '+why
    const scale=Math.max(1,Math.hypot(p.vx,p.vy))
    p.vx/=scale;p.vy/=scale
    const [x,y]=Bay.move(w.hab,p,clamp(p.x+p.vx,3,W-3),clamp(p.y+p.vy,3,H-3))
    p.vx=x-p.x;p.vy=y-p.y;p.x=x;p.y=y
    w.trail.push([x,y]);if(w.trail.length>55)w.trail.shift()
  }
  // Geometrically skip independent Bernoulli failures, without deleting quanta.
  function draws(w,n,p){
    if(!n)return 0
    if(p>=1)return n
    if(n<7){let count=0;for(let j=0;j<n;j++)if(rand(w)<p)count++;return count}
    const s=1/Math.log1p(-p);let j=-1,c=0
    while((j+=1+Math.floor(Math.log(1-rand(w))*s))<n)c++
    return c
  }
  const delta=new Float64Array(N)
  function diffuse(w,field,chance){
    delta.fill(0)
    for(let i=0;i<N;i++)if(field[i]){
      const count=draws(w,field[i],chance)
      delta[i]-=count
      for(let j=0;j<count;j++)delta[neigh[i][Math.floor(rand(w)*4)]]++
    }
    for(let i=0;i<N;i++)field[i]+=delta[i]
  }
  function environment(w,bodyIndex,newB,newStar){
    const t=w.t,s=w.stats
    const h=w.hab,source=Bay.sourcesAt(h,t),opportunity=t%10===2&&!Palm.find(w,'scarcity')
    if(h.source==='auto'&&(t-h.since)%3600===0)Bay.event(w,'矿泉轮换至'+Bay.wells[source].name)
    const daylight=Math.max(0,Math.sin(TAU*(t%1200)/1200))
    for(let i=0;i<N;i++){
      // Idle B* decays at 0.001 per tick; the filter collects free F.
      const loss=draws(w,w.star[i]-(i===bodyIndex?newStar:0),.001),lossT=draws(w.dosing,w.tag[i],.001)
      if(loss||lossT){
        w.star[i]-=loss;w.tag[i]-=lossT;w.b[i]+=loss+lossT;w.heat[i]+=(loss+lossT)*8*Q;s.relaxed+=loss+lossT
      }
      if(w.f[i]){const c=draws(w.dosing,w.f[i],.004);w.f[i]-=c;s.filtered+=c}
      // Simplified thin-slide light reservoir: one 10-epsilon opportunity
      // per site per 10-tick window, only if a real B is present.
      // A B released by the cell or by leakage is not recharged in the same tick.
      if(opportunity&&w.ae[i]&&w.b[i]>loss+lossT+(i===bodyIndex?newB:0)){
        const local=fieldAt(w,'light',i%W+.5,Math.floor(i/W)+.5)
        const sun=Math.min(1,daylight*Bay.light[i]+local),draw=rand(w)
        const geothermal=source>=0&&draw>=sun&&draw<sun+(1-sun)*Bay.spring[source][i]
        if(draw<sun||geothermal){
          w.b[i]--;w.star[i]++;w.heat[i]+=2*Q
          external(w,geothermal?'geothermal':'photons',10*Q);s.charges++
          if(geothermal)h.sites[source].charges++
        }
      }
    }
    if(t%5===0){
      diffuse(w,w.b,.10);diffuse(w,w.star,.10)
      if(s.fed)diffuse(w.dosing,w.tag,.10)
      if(s.repel>s.filtered)diffuse(w.dosing,w.f,.05)
      if(sum(w.ad)>0)diffuse(w,w.ad,.0447)
      if(!w.cell.alive)diffuse(w,w.c,.0707)
      const kFlow=Bay.tide(h,t)
      Bay.advect(h,w.b,kFlow,draws);Bay.advect(h,w.star,kFlow,draws)
      if(s.fed)Bay.advect(h,w.tag,kFlow,draws,true)
      if(s.repel>s.filtered)Bay.advect(h,w.f,kFlow,draws,true)
      if(sum(w.ad)>0)Bay.advect(h,w.ad,kFlow,draws)
      if(!w.cell.alive)Bay.advect(h,w.c,kFlow,draws)
      delta.fill(0)
      Bay.heatFlux(w.heat,kFlow,delta)
      for(let i=0;i<N;i++){
        for(let k=1;k<=3;k+=2){
          const j=neigh[i][k],q=Math.trunc((w.heat[i]-w.heat[j])*.042)
          delta[i]-=q;delta[j]+=q
        }
      }
      for(let i=0;i<N;i++){
        w.heat[i]+=delta[i]
        const q=Math.round((CV*Bay.bath[i]-w.heat[i])*.018)
        w.heat[i]+=q;external(w,'bath',q)
      }
    }
    if(t%10===0&&s.fed>s.flushed){
      // Only ordinary B leaves, never charged matter. Inflow and outflow
      // are shown separately and the stock cannot fall below its baseline.
      for(let j=0;j<3&&s.fed>s.flushed;j++){
        const side=rand(w.dosing)<.5?0:H-1,i=side*W+Math.floor(rand(w.dosing)*W)
        if(w.b[i]>0){w.b[i]--;s.flushed++}
      }
    }
    w.pulses=w.pulses.filter(p=>t-p.t<p.d)
    if(t%5===0)w.markers=w.markers.filter(e=>t-e.t<95)
  }
  function step(w,count=1){
    if(!w.run)return
    for(let n=0;n<count;n++){
      w.t++
      front(w)
      advanceCue(w)
      const p=w.cell,x=p.x,y=p.y,i=index(x,y)
      if(w.t%10===9&&p.alive){
        if(p.w>Q*.24&&pay(w,'probe',32,i)){
          const learn=w.brain.enabled&&p.w>Q*.4&&pay(w,'neuro',16,i)
          p.signal=sense(w,learn)
        }else p.signal=null
        if(w.brain.trace&&w.t-w.brain.trace.at>=80)w.brain.trace=null
      }
      if(w.t%10===0)action(w,i)
      const before=w.b[i],beforeStar=w.star[i]
      const maint=sum(p.mem)+p.stockC
      const open=!p.store&&((p.w>=maint?p.w-maint:p.w)<9.5*Q||w.tag[i]>0),old=w.stats.absorbed
      Bio.organelles(w,pay,i)
      body(w,i)
      if(p.alive)Bio.learn(w,false,w.stats.absorbed>old,w.t%10?0:Math.min(2,(w.f[i]>.1?.36:0)+(p.reflex?1:0)+Math.max(0,w.life.load-.15)+Math.max(0,Math.abs(temp(w,i)-1)-.2)))
      Bay.observe(w,x,y,open||w.stats.absorbed>old,w.stats.absorbed>old)
      environment(w,i,w.b[i]-before,Math.max(0,w.star[i]-beforeStar))
      Palm.finish(w,false,msg=>log(w,msg,'terrain'))
      if(w.t%100===0&&!audit(w).ok){w.run=false;throw Error('守恒核对异常，已暂停')}
    }
  }
  // Quantized observation only. Serialized saves always retain raw integers.
  function view(w,admin=true){
    const p=w.cell,check=audit(w),pix=[]
    for(let i=0;i<N;i++){
      const z=clamp(Math.round(w.heat[i]*48/CV),-48,122)+49
      const a=Math.min(w.tag[i],127),b=Math.min(w.f[i],127)
      pix.push(z+(a<<8)+(b<<15)+(w.ae[i]<<22)+(Math.min(63,w.star[i])<<23))
    }
    return {mind:Agent.view(w,true),life:w.life,version:w.version,hand:Palm.view(w.hand),serial:w.serial,t:w.t,run:w.run,speed:w.speed,admin,cell:{...p,volume:w.life.volume,pump:w.life.pump,power:w.life.power,sample:receptor(w,p.x,p.y)},
      hab:Bay.describe(w),brain:Brain.view(w.brain),cue:w.cue,delivery:w.delivery,pulses:w.pulses,events:w.events,markers:w.markers,trail:w.trail,stats:w.stats,check,pix,day:Math.max(0,Math.sin(TAU*(w.t%1200)/1200))}
  }
  return {W,H,Q,CAP,CV,VERSION,create,validate,step,apply,view,audit,angle,acts,names,colors,clamp,index,sense,temp}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Slide
