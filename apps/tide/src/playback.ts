// Browser playback is independent of the shared 15 Hz simulation.
export const rateChoices=[20,30,45,60]
export const defaultRate=[20,60,60]
export const chooseRate=(tier:number,saved:number)=>rateChoices.includes(saved)?saved:defaultRate[tier]
export function nextPaint(now:number,due:number,fps:number){
 // Pace on the display clock without accumulating the previous frame's lateness.
 const step=1000/fps
 if(now<due-1)return 0
 return (now-due>=step?now:due)+step
}
const tau=2*Math.PI
const unwrap=(prev:number,next:number)=>next+tau*Math.round((prev-next)/tau)
const clamp=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(n,hi))
const slope=(a:number,b:number)=>a*b<=0?0:2*a*b/(a+b)
const baseDelay=152,maxDelay=460,horizon=340,settle=240
const minimum=[22,60,-409],maximum=[1578,850,360]
type Keyframe={packet:number[],at:number}

// One clock per live subscription. Packets are stamped on the simulation's
// timeline. After a radio stall, several queued packets may arrive together.
export class Playback{
 frames:Keyframe[]=[]
 step:number
 delay=baseDelay
 target=baseDelay
 lastArrival=-1
 holdUntil=0
 lastDraw=-1
 predicted=false
 predictions=0
 longestGap=0
 gaps=0
 freezes=0
 slowFrames=0
 private frozenSince=-1
 private frozen=false
 private lateTicks=0
 private cursor=-Infinity
 private correcting=-Infinity
 private extrapolatedFrom=-1
 private output=new Float64Array(0)
 private velocity=new Float64Array(0)
 private error=new Float64Array(0)

 constructor(step=1000/15){this.step=step}
 private widen(gap:number,now:number){
  if(gap<baseDelay-22)return
  this.target=Math.max(this.target,Math.min(maxDelay,gap+23))
  this.holdUntil=now+6000
 }
 push(packet:number[],now:number){
  const frames=this.frames,prev=frames.at(-1)
  let at=now
  if(prev){
   const diff=packet[0]-prev.packet[0]
   if(diff<=0||packet.length!==prev.packet.length)return
   const gap=now-this.lastArrival
   this.longestGap=Math.max(gap,this.longestGap)
   if(gap>150)this.gaps++
   this.widen(gap,now)
   const ideal=prev.at+this.step*diff
   if(Math.abs(ideal-now)>1150||diff>10){
    // A discontinuity or a suspended tab cannot be reconstructed safely.
    frames.length=0
   }else{
    // Ignore clustered arrivals. A sustained clock offset across several
    // regularly spaced packets is real drift, so gradually rebase instead.
    const error=now-ideal
    this.lateTicks=error>55&&gap>this.step*.55?this.lateTicks+1:0
    if(this.lateTicks>=3)this.widen(error+this.step,now)
    const cap=error>55?(this.lateTicks>=3?this.step*.05:0):1
    at=ideal+clamp(error*.035,-this.step*.033,cap)
    for(let j=1;j<packet.length;j+=8){
     packet[j+3]=unwrap(prev.packet[j+3],packet[j+3])
     const v=unwrap(prev.packet[j+5],packet[j+5])
     packet[j+5]=diff>1&&v<prev.packet[j+5]-.2?v+tau:v
    }
   }
  }
  if(!frames.length){
   this.lastDraw=-1;this.delay=this.target=baseDelay;this.predicted=false
   this.cursor=-Infinity;this.lateTicks=0
   this.frozenSince=-1;this.frozen=false;this.correcting=-Infinity
   this.output=new Float64Array(packet.length)
   this.velocity=new Float64Array(packet.length)
   this.error=new Float64Array(packet.length)
  }
  this.lastArrival=now
  frames.push({at,packet})
  if(frames.length>24)frames.shift()
 }

 // Returns a reusable pose buffer. This never edits the simulation or events.
 read(now:number,fps=60){
  const frames=this.frames,latest=frames.at(-1)!
  const dt=this.lastDraw<0?0:Math.max(0,now-this.lastDraw)
  if(dt>Math.max(50,1800/fps))this.slowFrames++
  this.lastDraw=now
  const gap=now-this.lastArrival
  this.widen(gap,now)
  if(now>this.holdUntil)this.target=Math.max(baseDelay,this.target-dt*.012)
  // Slew at most 11% slower or 3% faster. Never jump backwards to fill a buffer.
  this.delay+=clamp(this.target-this.delay,-dt*.03,dt*.11)
  // A longer gap may exhaust prediction. On recovery, advance smoothly
  // instead of spending all missing time in a single browser frame.
  const cap=this.cursor===-Infinity?Infinity:this.cursor+dt*1.08
  const t=this.cursor=Math.min(now-this.delay,latest.at+horizon,cap)
  while(frames.length>3&&t>=frames[2].at)frames.shift()
  const n=frames.length>=3&&t>=frames[1].at?1:0
  const p=frames[n],q=frames[n+1]??p,span=Math.max(1,q.at-p.at)
  const a=p.packet,b=q.packet,older=frames[n-1],later=frames[n+2]
  const lead=Math.max(0,t-q.at),predict=p!==q&&lead>0
  const u=clamp((t-p.at)/span,0,1),k0=u*(1-u)*(1-u),k1=u*u*(u-1)
  const left=older?span/(p.at-older.at):0,right=later?span/(later.at-q.at):0
  const out=this.output
  if(predict&&!this.predicted)this.predictions++
  const arriving=this.predicted&&(!predict||this.extrapolatedFrom!==b[0])
  this.extrapolatedFrom=b[0]
  if(arriving)this.correcting=now
  this.predicted=predict
  const fraction=clamp((now-this.correcting)/settle,0,1)
  const fade=1-fraction*fraction*(3-2*fraction)
  const elapsed=lead/span
  // Follow the last velocity, easing off during longer gaps. Do not let a
  // predicted turn or tail movement become unbounded at the edge of the reef.
  const coast=elapsed*(1-.21*lead/horizon)
  const oldTick=out[0]
  out[0]=Math.max(oldTick,a[0]+(b[0]-a[0])*(u+elapsed))
  if(dt&&out[0]===oldTick&&now-this.frames[0].at>this.delay){
   if(this.frozenSince<0)this.frozenSince=now-dt
   if(!this.frozen&&now-this.frozenSince>=100){this.freezes++;this.frozen=true}
  }else{this.frozenSince=-1;this.frozen=false}
  for(let i=1;i<a.length;i++){
   const delta=b[i]-a[i],channel=(i-1)%8
   let v=a[i]+u*delta
   if(predict){
    if(channel<3){
     const limit=channel===0?65:channel===1?48:40
     v+=clamp(delta*coast,-limit,limit)
    }else if(channel===3||channel===4){
     const cap=channel===3?.6:.2
     v+=clamp(delta*coast,-cap,cap)
    }else if(channel===5)v+=delta*coast
   }else if(delta&&u>0&&u<1){
    // Monotone cubic on recorded trajectories, including stops and turns.
    const incoming=older?slope((a[i]-older.packet[i])*left,delta):delta
    const outgoing=later?slope((later.packet[i]-b[i])*right,delta):delta
    v+=(incoming-delta)*k0+(outgoing-delta)*k1
   }
   if(arriving){
    const expected=out[i]+this.velocity[i]*Math.min(dt,35)
    this.error[i]=(channel===3||channel===5?unwrap(v,expected):expected)-v
   }
   if(fade)v+=this.error[i]*fade
   if(channel===7&&fade)v=Math.max(0,v)
   if((predict||fade)&&channel<3){
    v=clamp(v,Math.min(a[i],b[i],minimum[channel]),Math.max(a[i],b[i],maximum[channel]))
   }
   const deltaPose=v-out[i]
   this.velocity[i]=dt>0?((channel===3||channel===5)&&Math.abs(deltaPose)>Math.PI?unwrap(out[i],v)-out[i]:deltaPose)/dt:0
   out[i]=v
  }
  return out
 }
}
