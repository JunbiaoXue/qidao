import {ant} from './insect.js';
import {walking} from './legs.js';
import {group,vec,rgb,clip,mix,min,max,sat,smooth,sin,cos,sqrt,hypot,PI,TAU} from './form.js';

// A short path inside the back of the cut, with room at each end to
// turn on a tripod of planted feet. Advance is continuous in *steps*.
const near=1.306,far=-4.413,middle=-4.438;
const lane=12,turn=13,lap=(lane+turn)*2;
const stop=.563;
export function along(q){
  const t=((q-stop)%lap+lap)%lap;
  const back=t>=lane+turn;
  const u=back?t-lane-turn:t;
  const heading=(back?PI:0)+PI*sat((u-lane)/turn);
  const d=back?1-sat(u/lane):sat(u/lane);
  const z=middle+.099*sin(PI*d);
  return {x:mix(far,near,d),z,heading,u:cos(heading),v:sin(heading)}
}
function strides(t,n,seconds){
  const q=sat(t/seconds),f=.18;
  const length=q<f?q*q/(2*f):q>1-f?1-f-(1-q)*(1-q)/(2*f):q-f*.5;
  return n*length/(1-f)
}
export function cabin(seconds,passive){
  if(passive)return stop+lane;
  const t=seconds%32.744;
  return stop+lane+strides(t-4.07,turn,5.157)+strides(t-9.227,lane,4.273)+
    strides(t-16.07,turn,5.157)+strides(t-22.103,lane,4.872)
}
export function footprint(p,from,a){
  return vec(from.x+a*(p.x*from.u-p.z*from.v),a*p.y,from.z+a*(p.x*from.v+p.z*from.u))
}
export function local(q,frame,a){
  const x=q.x-frame.x,z=q.z-frame.z;
  return vec((x*frame.u+z*frame.v)/a,q.y/a,(z*frame.u-x*frame.v)/a)
}
// The joints are in moving body coordinates. The two contact points of
// every swing must therefore first be evaluated in chamber coordinates.
export function stride(i,p,q,frame,a){
  const phase=walking(i,q,1,1);
  const portion=smooth(.635,1,phase.f);
  const at=phase.x-portion;
  const old=footprint(p,along(at),a);
  if(!phase.ground){
    const next=footprint(p,along(at+1),a);
    old.lerp(next,portion)
  }
  return {point:local(old,frame,a),lift:phase.lift,ground:phase.ground,mid:phase.f}
}
function colour(stock,progress){
  const m={...stock,lean:true};
  const young=1-sat(progress);
  // A newly eclosed worker darkens at its own recorded progress.
  if(young<=0)return m;
  for(const [name,tint] of Object.entries({
    chest:0x99633f,edge:0xb57745,link:0x975525,amber:0xc58446,lip:0xbe7f42,black:0x855b38,
    membrane:0xddba84,blade:0xd98a35,radicle:0xe2924b,tarsus:0xb26929,
    seam:0x602d11,hoof:0x853e17
  })){
    const c=m[name].clone();
    c.color.lerp(rgb(tint),young**1.496);m[name]=c
  }
  for(const name of ['cheek','gaster','limb']){
    const c=m[name].clone();
    c.emissive=rgb(name==='limb'?0x874a19:0x854b24).multiplyScalar(young**2.154);
    m[name]=c
  }
  return m
}
export function escort(scene,m,clutch,state,soil,pick){
  if(!clutch.adults.length)return null;
  const staff=clutch.adults;
  const a=staff.find(n=>n.id===pick)||staff.find(n=>/照料|育幼|巡视|整理/.test(n.action)&&n.progress>=1)||staff[0];
  const actor=ant(scene,colour(m,a.progress),true),base=actor.root;
  const size=clip(.458*a.size/.841,.358,.488);
  base.scale.setScalar(size);base.name=a.label+' · '+a.id;
  const sleep=!!state.winter;
  const passive=!!(sleep||a.progress<1||/静息|休息|硬化|患病/.test(a.action));
  const tempo=(.964+.117*sin(a.id*3.42))*(sleep?.061:passive?.386:1);
  function pose(t){
    const s=t*tempo;
    const q=cabin(s,passive);
    const frame=along(q);
    const ground=soil.surface(frame.x,frame.z);
    base.position.set(frame.x,ground,frame.z);
    base.rotation.y=-frame.heading;
    const point=p=>footprint(p,frame,size);
    const h=(x,z)=>{
      const w=point(vec(x,0,z));return (soil.surface(w.x,w.z)-ground)/size
    };
    soil.common.attendant.value.set(frame.x,frame.z,frame.heading,1);
    const step=(i,p)=>stride(i,p,q,frame,size);
    const pace=sat((cabin(s+.004,passive)-q)/.006);
    const focus=(side,p)=>{
      const world=point(p);
      const low=max(h(p.x,p.z),(clutch.above(world.x,world.z)-ground)/size);
      p.y=max(p.y,low+.316);
      return p
    };
    const f=actor.pose(s*1.546+a.id,{floor:h,step,aim:focus,gait:sin(TAU*q)*pace,
      pitch:.04,still:passive,rest:passive?.917:.144,weight:a.fullness});
    base.updateMatrixWorld(true);
    const world=p=>p.clone().applyMatrix4(base.matrixWorld);
    const waist=world(vec(-.671,1.19,.01));
    return {item:a,actor,frame,step,pace,waist,world,eye:world(f.eye),local:f,size}
  }
  return {base,actor,item:a,pose,passive,size}
}
