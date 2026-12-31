'use strict';
/* Two very small online neural predictors. They receive local measurements
   only. No world map, source coordinates, schedules or button labels. */
const CiliateBrain=(()=>{
  const bounded=(x,m=1)=>Math.max(-m,Math.min(m,x))
  const symbols=['青环','金环'],ids=['aqua','amber']
  const one=[[1,0],[0,1]]
  function network(width,units){
    const mat=[]
    for(let j=0;j<units;j++){
      const row=[]
      for(let k=0;k<width;k++){
        // Symmetric initial features. The last layer is zero, so both
        // colors and every swimming direction start with zero preference.
        row.push(.84*Math.cos(Math.PI*(j+.5)*(k+1)/units))
      }
      mat.push(row)
    }
    return {mat,out:Array(units).fill(0),steps:0}
  }
  function forward(net,x,hidden=null){
    let z=0
    for(let j=0;j<net.mat.length;j++){
      const row=net.mat[j]
      let pre=0
      for(let k=0;k<x.length;k++)pre+=x[k]*row[k]
      const h=Math.tanh(pre)
      if(hidden)hidden[j]=h
      z+=net.out[j]*h
    }
    return Math.tanh(z)
  }
  function fit(net,x,y,rate){
    const h=[],prediction=forward(net,x,h)
    // Cross entropy on (target+1)/2 and (prediction+1)/2, SGD on both layers.
    const delta=rate*(bounded(y)-prediction)
    for(let j=0;j<h.length;j++){
      const d=net.out[j]*delta*(1-h[j]*h[j]),row=net.mat[j]
      for(let k=0;k<x.length;k++)row[k]=bounded(row[k]+d*x[k],2)
      net.out[j]=bounded(net.out[j]+delta*h[j],1.6)
    }
    net.steps++
    return prediction
  }
  function create(){
    return {enabled:true,food:network(5,8),ring:network(2,6),prev:null,trace:null,cool:0,
      uses:0,recalls:0,counts:[0,0],empty:[0,0],last:null,meanError:0}
  }
  function validate(b){
    const count=x=>Number.isSafeInteger(x)&&x>=0
    const vector=(v,n,m=2)=>Array.isArray(v)&&v.length===n&&v.every(x=>Number.isFinite(x)&&Math.abs(x)<=m)
    const ok=(z,n,h)=>z&&count(z.steps)&&vector(z.out,h)&&Array.isArray(z.mat)&&z.mat.length===h&&z.mat.every(v=>vector(v,n))
    const prev=b?.prev,tr=b?.trace
    if(!b||typeof b.enabled!=='boolean'||!ok(b.food,5,8)||!ok(b.ring,2,6)||
       ![b.counts,b.empty].every(v=>Array.isArray(v)&&v.length===2&&v.every(count))||
       ![b.cool,b.uses,b.recalls].every(count)||!Number.isFinite(b.meanError)||
       (prev&&(!count(prev.at)||!Number.isFinite(prev.angle)||!Number.isFinite(prev.base)||!count(prev.meals)||
        !Array.isArray(prev.x)||prev.x.length!==12||!prev.x.every(v=>vector(v,5))))||
       (tr&&(!count(tr.at)||![0,1].includes(tr.id)||![tr.f,tr.meal,tr.touch].every(Number.isFinite)))||
       b.ring.steps!==b.counts[0]+b.counts[1]+b.empty[0]+b.empty[1])throw Error('学习存档校验失败')
    return b
  }
  function toggle(b,on){
    if(b.enabled===on)return
    b.enabled=on;b.prev=null;b.trace=null
  }
  function value(s){
    return .52*s.b+Math.min(6,s.meal)-Math.min(7,s.f*1.5)-Math.abs(s.T-1)*4-s.light
  }
  function features(r,c){
    return [bounded((r.b-c.b)/3),bounded((r.meal-c.meal)/4),bounded((r.f-c.f)/3),
      bounded((Math.abs(r.T-1)-Math.abs(c.T-1))/.45),bounded((r.light-c.light)/2)]
  }
  function weights(b){return one.map(x=>forward(b.ring,x))}
  const observation=new WeakMap()
  function observe(b,t,body,local,rays,hold=false){
    const {a,vx,vy,meals}=body
    let ux=0,uy=0,peak=0,channel=-1,meal=local.meal,f=local.f,touch=local.touch
    let gx=0,gy=0,max=-1,min=1
    const prev=b.prev
    if(!hold&&prev&&prev.at===t-10&&Math.hypot(vx,vy)>.2){
      // This network forecasts a sampled place. The action network separately credits the executed motor command, including current and energy cost.
      const j=(Math.round((Math.atan2(vy,vx)-prev.angle)*6/Math.PI)+12)%12
      const y=Math.tanh(value(local)-prev.base+Math.min(1,meals-prev.meals)*.28)
      const estimate=fit(b.food,prev.x[j],y,.022)
      b.meanError+=.04*(Math.abs(y-estimate)-b.meanError)
    }
    const xs=[]
    for(const ray of rays){
      const {dx,dy,s,ring}=ray
      meal=Math.max(meal,s.meal);f=Math.max(f,s.f);touch=Math.max(touch,s.touch)
      if(ring){
        ux+=dx*ring.level;uy+=dy*ring.level
        if(ring.level>peak){peak=ring.level;channel=ring.id}
      }
      const x=features(s,local),v=forward(b.food,x)
      xs.push(x);gx+=v*dx/6;gy+=v*dy/6
      max=Math.max(max,v);min=Math.min(min,v)
    }
    b.prev={at:t,angle:a,x:xs,base:value(local),meals}
    let note=null
    // Start one eligibility trace per perceived pulse. Consequences must
    // arrive later and exceed the LOCAL pre-existing background.
    if(!hold&&!b.trace&&peak>.09&&t>=b.cool){
      b.trace={at:t,id:channel,f,meal,touch}
      b.cool=t+80
    }
    const tr=b.trace
    if(!hold&&tr&&t>tr.at){
      // Flow can carry residual food across the receptors just before a
      // new cue's consequence. Compare the strongest rises over several
      // samples, rather than assigning the first passing particle plume.
      const bad=Math.max(f-tr.f,(touch-tr.touch)*4)
      const good=meal-tr.meal
      tr.aversive=Math.max(0,tr.aversive||0,bad)
      tr.attractive=Math.max(0,tr.attractive||0,good)
      const y=Math.max(tr.aversive,tr.attractive)<=.85?0:tr.aversive>=tr.attractive?-1:1
      if((y&&t-tr.at>=30)||t-tr.at>=60){
        const id=tr.id,prior=fit(b.ring,one[id],y,y?.17:.04)
        if(y)b.counts[id]++;else b.empty[id]++
        note={at:t,id,y,prior,now:forward(b.ring,one[id])}
        b.last=note;b.trace=null
      }else{
        tr.meal=Math.max(tr.meal,meal);tr.f=Math.max(tr.f,f);tr.touch=Math.max(tr.touch,touch)
      }
    }
    let vote=null
    if(peak>.09&&Math.hypot(ux,uy)>.04){
      const rating=forward(b.ring,one[channel])
      if(Math.abs(rating)>=.32){
        vote={mode:rating>0?'seek':'escape',target:Math.atan2(uy*rating,ux*rating),mag:Math.abs(rating),symbol:channel}
      }
    }
    if(!vote&&b.food.steps>=24&&max-min>.22&&Math.hypot(gx,gy)>.115){
      const diff=Math.atan2(Math.sin(Math.atan2(gy,gx)-a),Math.cos(Math.atan2(gy,gx)-a))
      vote={mode:'predict',target:a+bounded(diff,.46),mag:max-min}
    }
    observation.set(b,{t,channel:peak>.09?channel:-1,peak,dir:Math.hypot(ux,uy),vote:vote?.mode||null,
      target:vote?.target??null,diff:max-min,force:Math.hypot(gx,gy)})
    return {vote,note,peak,channel,force:Math.hypot(gx,gy),diff:max-min}
  }
  function view(b){
    return {enabled:b.enabled,samples:b.food.steps,uses:b.uses,recalls:b.recalls,
      rating:weights(b),counts:b.counts.slice(),empty:b.empty.slice(),last:b.last&&{...b.last},
      awaiting:b.trace?.id??null,readyAt:b.cool}
  }
  return {create,validate,toggle,observe,view,symbols,ids,inspect:b=>observation.get(b)}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=CiliateBrain
