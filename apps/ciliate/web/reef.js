'use strict';
// Single connected habitat. Water and small solutes permeate the mineral
// outcrops. Only the much larger moving body is excluded by the outcrops.
const Basin=(()=>{
  const W=48,H=32,N=W*H,PI=Math.PI
  const wells=[{x:8.7,y:8.6,name:'西泉',ink:'#79e9ca'},{x:39.3,y:23.4,name:'东泉',ink:'#92cdff'}]
  const reef=[{x:15.7,y:11.3,r:2.15},{x:32.3,y:20.7,r:2.15},{x:35.4,y:6.0,r:1.52},{x:12.6,y:26.0,r:1.52}]
  const warm={x:7.5,y:22.1},cool={x:40.5,y:9.9}
  const sources={auto:'三日轮换',west:'西泉',east:'东泉',off:'关闭矿泉'}
  const flows={tide:'潮汐',flood:'正流',ebb:'逆流',still:'静水'}
  const distance=(p,r)=>Math.hypot(p.x-r.x,p.y-r.y)
  const rocks=h=>reef.filter((r,i)=>h.mask&(1<<i)).concat(h.extra||[])
  const safe=3.04
  function init(w){
    let mask=0
    reef.forEach((r,i)=>{if(distance(w.cell,r)>r.r+safe+.1)mask|=1<<i})
    return {since:w.t,mask,source:'auto',flow:'tide',main:{seed:(w.seed^0xcaee)>>>0},
      tracer:{seed:(w.seed^0xace8)>>>0},zone:-1,near:false,hits:0,avoids:0,returns:0,
      sites:wells.map(()=>({visits:0,meals:0,contacts:0,charges:0,score:0,seen:-1,previous:-1})),
      recent:[],lastEvent:-500,study:false}
  }
  const sourcesAt=(h,t)=>h.source==='auto'?Math.floor((t-h.since)/3600)%2:h.source==='west'?0:h.source==='east'?1:-1
  const tide=(h,t)=>(h.gain??1)*(h.flow==='tide'?Math.cos(PI*(t-h.since)/600):h.flow==='still'?0:h.flow==='ebb'?-1:1)
  function check(w){
    const h=w.hab
    const n=x=>Number.isSafeInteger(x)&&x>=0
    if(!h||!n(h.since)||h.since>w.t||!n(h.mask)||h.mask>15||typeof h.study!=='boolean'||
      !Object.hasOwn(sources,h.source)||!Object.hasOwn(flows,h.flow)||![-1,0,1].includes(h.zone)||
      !n(h.main?.seed)||!n(h.tracer?.seed)||!n(h.hits)||!n(h.avoids)||!n(h.returns)||
      h.sites?.length!==2||!h.sites.every(z=>[z.visits,z.meals,z.contacts,z.charges].every(n)&&
        Number.isFinite(z.score)&&z.score>=0&&z.score<=1&&z.meals<=z.contacts)||
      !Array.isArray(h.recent)||h.recent.length>12||rocks(h).some(o=>distance(w.cell,o)+1e-6<o.r+safe))
      throw Error('岩湾存档异常')
    return h
  }
  function event(w,msg){
    w.hab.recent.unshift({at:w.t,msg})
    if(w.hab.recent.length>12)w.hab.recent.pop()
  }
  function change(w,op){
    const h=w.hab,{key,value}=op
    if(key==='study'&&typeof value==='boolean'){
      h.study=value
      if(!value&&w.cell.signal?.mode==='returning')w.cell.signal=null
      return value?'地标引导已开启':'地标仅作记录，停止引导'
    }
    const opts=key==='flow'?flows:key==='source'?sources:null
    if(!opts||typeof value!=='string'||!Object.hasOwn(opts,value))throw Error('未知环境选项')
    h[key]=value
    const text=(key==='flow'?'水流改为':'矿泉设置为')+opts[value]
    event(w,text)
    return text
  }
  function bell(x,y,c,s){return Math.exp(-((x-c.x)**2+(y-c.y)**2)/(2*s*s))}
  // Discrete curl of a streamfunction. Boundary flux is zero and each
  // cell has balanced incoming and outgoing fluxes for homogeneous water.
  function psi(x,y){
    if(x===0||x===W||y===0||y===H)return 0
    return -.46*Math.sin(PI*x/W)*Math.sin(2*PI*y/H)+.13*Math.sin(2*PI*x/W)*Math.sin(PI*y/H)
  }
  const east=new Float64Array(N),south=new Float64Array(N)
  const light=new Float64Array(N),spring=[new Float64Array(N),new Float64Array(N)],bath=new Float64Array(N)
  for(let i=0;i<N;i++){
    const x=i%W,y=Math.floor(i/W),X=x+.5,Y=y+.5
    east[i]=psi(x+1,y+1)-psi(x+1,y)
    south[i]=psi(x,y+1)-psi(x+1,y+1)
    const hot=bell(X,Y,warm,4.4),shadow=bell(X,Y,cool,4.8)
    light[i]=.80+.18*hot-.69*shadow
    bath[i]=.175*hot-.158*shadow
    for(let k=0;k<2;k++){
      const g=bell(X,Y,wells[k],3.6)
      spring[k][i]=g>.08?.86*g:0
    }
  }
  const field=(x,y,k)=>{
    const j=Math.max(0,Math.min(W-1,Math.floor(x))),l=Math.max(0,Math.min(H-1,Math.floor(y))),i=j+l*W
    return {x:k*(east[i]+(j?east[i-1]:0)),y:k*(south[i]+(l?south[i-W]:0))}
  }
  const flux=new Float64Array(N)
  function advect(h,arr,k,draws,tracer=false){
    if(k===0)return
    const rng=tracer?h.tracer:h.main
    flux.fill(0)
    // Multinomial upwind flux. A tagged or untagged molecule moves at
    // most once during this flow substep and cannot leave the glass.
    for(let i=0;i<N;i++){
      let n=arr[i]
      if(!n)continue
      let open=1
      const a=k*east[i],b=i%W?-k*east[i-1]:0,c=k*south[i],d=i>=W?-k*south[i-W]:0
      for(let j=0;j<4&&n;j++){
        const p=j===0?a:j===1?b:j===2?c:d
        if(p<=0)continue
        const q=draws(rng,n,p/open)
        open-=p;n-=q;flux[i]-=q
        if(q)flux[i+(j===0?1:j===1?-1:j===2?W:-W)]+=q
      }
    }
    for(let i=0;i<N;i++)arr[i]+=flux[i]
  }
  function heatFlux(arr,k,delta){
    if(k===0)return
    for(let i=0;i<N;i++){
      for(let v=0;v<2;v++){
        const f=k*(v?south[i]:east[i])
        if(!f)continue
        const j=i+(v?W:1),q=Math.trunc(f*(f>0?arr[i]:arr[j]))
        delta[i]-=q;delta[j]+=q
      }
    }
  }
  // Mineral signatures at the sampled position, with compact support.
  // Neither the sign of the active source nor global positions are supplied
  // to the agent. A nearby rock is perceived as local mechanical resistance.
  function sample(h,x,y){
    let contact=0
    for(const r of rocks(h)){
      contact=Math.max(contact,1-(Math.hypot(x-r.x,y-r.y)-r.r)/2.45)
    }
    const marker=wells.map(q=>Math.max(0,1-((q.x-x)**2+(q.y-y)**2)/36))
    return {contact:Math.min(1,contact),marker}
  }
  function decide(sites,rays,target,allowed){
    let x=0,y=0,peak=0,best=0,id=-1,dir=0
    const m=[[0,0],[0,0]]
    for(const {dx,dy,local} of rays){
      x+=local.contact*dx;y+=local.contact*dy;peak=Math.max(peak,local.contact)
      for(let j=0;j<2;j++){
        m[j][0]+=local.marker[j]*dx/6
        m[j][1]+=local.marker[j]*dy/6
      }
    }
    if(allowed){
      for(let j=0;j<2;j++){
        const [u,v]=m[j],f=sites[j].score*Math.hypot(u,v)
        if(f>best){id=j;best=f;dir=Math.atan2(v,u)}
      }
      if(best>.065)target=dir;else id=-1
    }
    if(peak>.055){
      const toward=Math.atan2(y,x),diff=target-toward
      if(Math.cos(diff)>-.04){
        const sign=Math.sin(diff)>=0?1:-1
        return {avoid:true,target:toward+sign*(1.67+.62*peak),id:-1}
      }
    }
    return {avoid:false,target,id}
  }
  function move(h,p,x,y){
    // Segment vs expanded disc. Stop just before first contact; the next
    // local sensor sample steers tangent to the rock. Never teleport.
    const dx=x-p.x,dy=y-p.y,l=dx*dx+dy*dy
    let amount=1
    if(l>1e-16)for(const r of rocks(h)){
      const u=p.x-r.x,v=p.y-r.y,b=u*dx+v*dy
      if(b>=0)continue
      const d=b*b-l*(u*u+v*v-(r.r+safe)**2)
      if(d<0)continue
      const hit=(-b-Math.sqrt(d))/l
      if(hit>=-1e-7&&hit<amount)amount=Math.max(0,hit-1e-6)
    }
    if(amount<1)h.hits++
    return [p.x+dx*amount,p.y+dy*amount]
  }
  function observe(w,x,y,open,caught){
    const h=w.hab
    if(!w.cell.alive)return
    const v=sample(h,x,y).marker
    const id=v[0]>.44?0:v[1]>.44?1:-1
    if(h.zone!==id){
      h.zone=id
      if(id>=0){
        const a=h.sites[id]
        if(a.previous<0||w.t-a.previous>120){
          a.visits++
          event(w,(a.visits===1?'首次进入':'再次进入')+wells[id].name+'附近')
        }
      }
    }
    if(id<0)return
    const a=h.sites[id]
    a.previous=w.t
    if(!open)return
    a.contacts++
    if(caught){a.meals++;a.seen=w.t;event(w,wells[id].name+'附近摄入了 B★')}
    // A saturating local place trace, independent of the two cue networks.
    // Only an open uptake channel provides evidence. Satiation is not a miss.
    if(w.brain.enabled&&!w.mind?.hold)a.score=caught?a.score+.44*(1-a.score):a.score*.985
  }
  function describe(w){
    const h=w.hab,p=w.cell,k=tide(h,w.t)
    const springNow=sourcesAt(h,w.t)
    const localFood=wells.map(q=>{
      let pool=0,area=0
      for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=9){
        const n=Math.floor(q.x)+i+(Math.floor(q.y)+j)*W
        pool+=w.star[n]+w.tag[n];area++
      }
      return pool/area
    })
    const zone=!p.alive?'水域运行中':h.zone>=0?wells[h.zone].name+'附近':
      distance(p,warm)<5.8?'暖浅滩':distance(p,cool)<6.3?'背光湾':rocks(h).some(r=>distance(p,r)<r.r+4.9)?'岩石边缘':'开阔水域'
    return {extra:h.extra,mask:h.mask,since:h.since,source:h.source,flow:h.flow,active:springNow,k,zone,study:h.study,
      current:field(p.x,p.y,k),sites:h.sites.map((s,i)=>({...s,mean:localFood[i]})),hits:h.hits,avoids:h.avoids,returns:h.returns,
      recent:h.recent.slice(0,5),next:3600-(w.t-h.since)%3600}
  }
  return {wells,rocks,warm,cool,light,bath,spring,sources,flows,init,check,event,change,sourcesAt,tide,field,advect,heatFlux,sample,decide,move,observe,describe}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Basin
