import * as T from 'three';
import {group,vec,random,diff,plus,clip,sat,sqrt,pow,abs,sin,cos,PI,TAU,hypot,mix,smooth,min,max} from './form.js';
import {settle} from './contact.js';
import {stage,dressings} from './brood.js';

export const isBrood=a=>['egg','larva','pupa'].includes(a.stage);
export function gathering(state){
  const room=state?.queen?.room;
  const ants=(state?.ants||[]).filter(a=>a.alive&&room===a.room&&a.stage!=='queen');
  const adults=ants.filter(a=>a.stage==='worker');
  const kids=ants.filter(isBrood);
  return {adults,kids,queen:state?.queen}
}
function sizeOf(a){
  const d=clip(a.size??.83,.55,1.21)/.833;
  const g=.461+.539*d,k=sat(a.progress);
  const rr=random(34126+a.id*607);
  let x,b;
  if(a.stage==='egg'){
    x=.263+.029*rr()+.009*k;
    b=.129+.016*rr()+.011*k
  }else if(a.stage==='larva'){
    x=.374+.647*pow(k,.822);
    b=x*(.507+.093*sqrt(k))
  }else{
    x=1.268+.061*rr();
    b=.528+.035*rr()
  }
  return {a:x*g,b:b*g,item:a}
}
// Distance between two coplanar axis segments of capsules. One very
// short centreline may occur on an especially rotund small larva.
function near(x,z,d){
  const along=clip((x-d.x)*d.u+(z-d.z)*d.v,-d.s,d.s);
  return (x-d.x-along*d.u)**2+(z-d.z-along*d.v)**2
}
function square(p,q){
  const x=q.x-p.x,z=q.z-p.z;
  const len=p.s+p.b+q.s+q.b;
  if(x*x+z*z>len*len)return Infinity;
  const k=p.u*q.v-q.u*p.v;
  if(abs(k)>1e-6){
    const t=(x*q.v-z*q.u)/k,r=(x*p.v-z*p.u)/k;
    if(abs(t)<p.s&&abs(r)<q.s)return 0
  }
  return min(near(p.x+p.u*p.s,p.z+p.v*p.s,q),near(p.x-p.u*p.s,p.z-p.v*p.s,q),
             near(q.x+q.u*q.s,q.z+q.v*q.s,p),near(q.x-q.u*q.s,q.z-q.v*q.s,p))
}
// Build a little clutch inside a fixed macro field. Drop each capsule on the
// surfaces already present and prefer the lowest central stable arrangement.
// Sorting by age keeps sisters in the same patch as the simulation advances.
export function place(kids,height,pick){
  const placed=[];
  const sorted=kids.slice().sort((a,b)=>a.born-b.born||a.id-b.id);
  const shots=[];
  let volume=0;
  for(const a of sorted){
    const size=sizeOf(a),cost=size.a*size.b;
    if(shots.length>=17||volume+cost>6.48)continue;
    shots.push(size);volume+=cost
  }
  // Only replace siblings when a specific individual falls outside the
  // limited sample. Reopening any pictured egg retains the same neighbours.
  if(pick&&!shots.some(p=>p.item.id===pick)){
    const chosen=sorted.find(p=>p.id===pick);
    if(chosen){
      const size=sizeOf(chosen),cost=size.a*size.b;
      while(shots.length&&(shots.length>=17||volume+cost>6.48)){
        const last=shots.pop();volume-=last.a*last.b
      }
      shots.unshift(size);volume+=cost
    }
  }
  const big=smooth(.37,4.69,volume);
  const X=4.096+.953*big,Z=.017;
  const rX=.488+1.573*big+.45*sqrt(volume),rZ=.55+2.066*big+.427*sqrt(volume);
  for(const part of shots){
    const {a,b,item}=part;
    const rng=random(item.id*2013+61),s=max(.002,a-(item.stage==='egg'?1.03:.854)*b);
    let best=Infinity,at=null;
    const first=!placed.length;
    const leftEdge=3.549+(a>.71?.039:0);

    for(let i=0;i<(first?24:487);i++){
      const angle=(rng()-.5)*PI*(first?.75:1)+(rng()<.5?0:PI);
      const h=rng()*TAU,w=sqrt(rng());
      const u=cos(angle),v=sin(angle);
      const lo=abs(s*u)+b;
      const x=first?leftEdge+lo+.081+.081*rng():max(leftEdge+lo,X+cos(h)*w*rX);
      let z=first?(.23+.137*rng())*(rng()<.5?1:-1):Z+sin(h)*w*rZ;
      if(x+lo>7.76||abs(z)+abs(s*v)+b>4.391)continue;
      const p={...part,x,z,u,v,s,angle};
      const ground=max(height(x,z),height(x+u*s,z+v*s),height(x-u*s,z-v*s));
      let y=ground+b*.968;
      let joint=0;
      for(const q of placed){
        const r=b+q.b;
        const d2=square(p,q);
        const dy2=r*r-d2;
        if(dy2<=0)continue;
        const contact=q.y+sqrt(dy2);
        joint+=smooth(r*.764,r*1.026,sqrt(d2));
        if(contact>y)y=contact
      }
      const rise=max(0,y-ground-b);
      if(y+b>2.469)continue;
      const dx=(x-X)*1.138,dz=z-Z;
      let score=dx*dx+.638*dz*dz+(rise*rise+.966*rise)*(item.stage==='egg'?.937:1.414);
      if(first)score=-.227*abs(z)+.756*(x-leftEdge-b)+.313*abs(z)+.193*abs(u-.64)+rng()*.35;
      else{
        const n=placed.length;
        if(n<min(5,shots.length*.647)&&rise>.015)score+=5;
        if(rise>b*.201&&joint<1.468)score+=4;
        if(n===1)score+=z*placed[0].z*.661;
        score+=.016*rng()
      }
      if(score<best){at={...p,y,ground};best=score}
    }
    if(at)placed.push(at)
  }
  return placed
}
export function clutch(scene,stock,state,floor,pick){
  const m=dressings(stock),{kids,adults}=gathering(state);
  const layouts=place(kids,floor.height,pick);
  const parent=group(scene);
  const pods=layouts.map(p=>{
    const {item,x,y,z,a,b,angle}=p;
    const root=group(parent,x,y,z);
    root.scale.set(a,b,b);root.rotation.set(0,-angle,0,'YXZ');
    root.name=item.label+' · '+item.id;
    const sway=stage(root,m,item);
    return {...p,root,sway,pos:root.position,mesh:root.children[0]}
  });
  parent.updateMatrixWorld(true);
  const {above,peak}=settle(floor,pods);
  const line=new T.Raycaster();
  const shells=pods.map(a=>a.mesh);
  function probe(p,x=0,z=0){
    const v=vec(p.x+x,peak+1,p.z+z);
    line.set(v,vec(0,-1,0));
    const hit=line.intersectObjects(shells,false)[0];
    if(hit&&hit.object===p.mesh)return hit.point;
    return null
  }
  for(const p of pods){
    const exposed=probe(p);
    p.top=exposed||vec(p.x,p.y+p.b*.89,p.z);
    p.exposed=!!exposed
  }
  function animate(t,strength){for(const x of pods)x.sway?.(t,strength)}
  const main=pods.find(a=>a.exposed)||pods[0];
  const centre=pods.length?pods.reduce((q,p)=>q.add(p.pos),vec()).divideScalar(pods.length):vec(3.9,.22,0);
  return {parent,pods,main,adults,kids,centre,probe,animate,above,peak}
}
