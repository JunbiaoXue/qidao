import {cos,min,max,clip,hypot,vec,random,exp} from '../burrow/form.js';
import {fromX,length} from './lamina.js';

// A local, slow-motion model. r is the volume-equivalent radius, in
// drawing units. During coalescence save r³ and momentum, never diameter.
// Velocities live in the tangent plane until the centre passes the lip.
export const tick=1/180;
export const cap=.658;
export function profile(r,speed=0,impact=0,life=0){
  const pulse=impact*cos(life*36)*exp(-life*6.83);
  const q=clip(1-.447*r-.15*pulse,.669,1.16);
  const reach=1+min(.167,speed*.019);
  const f=(2+3*cap-cap**3)/4;
  const axis=r/Math.cbrt(f*q);
  const x=axis*reach,z=axis/reach,y=axis*q;
  return {x,y,z,height:cap*y,foot:axis*Math.sqrt(1-cap*cap)}
}
export function traction(radius){
  return min(1.13,.276*(.192/radius)**1.782)
}
export function water(leaf,o={}){
  const list=[],gravity=vec(0,-1,0);
  let issued=0,spent=0,joined=0,time=0,serial=0,rest=0,last=null;
  const R=random(53417+leaf.shape);
  const position=d=>leaf.at(fromX(d.x),d.z);
  const tangent=d=>leaf.normal(fromX(d.x),d.z,1,clip(d.r*.787,.013,.218));
  function add(x,z,r=.116,drop=true){
    const s=fromX(x);
    if(!(s>0&&s<1&&Number.isFinite(z)&&r>0&&r<.5)||leaf.cover(s,z)<0||
      list.length>=40||o.block?.(x,z,r))return null;
    const d={x,z,r,m:r**3,id:++serial,dx:0,dz:0,air:null,
      impact:0,life:0,y:drop?.616:0,fall:drop?-2.384:0};
    issued+=d.m;list.push(d);
    if(drop)last=d;
    return d
  }
  function place(s,f,r,drop=false){
    const p=leaf.along(s,f);
    return add(p.x,p.z,r,drop)
  }
  function initial(){
    list.length=0;time=rest=serial=issued=spent=joined=0;last=null;
    const a=place(.389,.36,.193);
    place(.583,.364,.112);
    place(.263,-.351,.074);
    place(.193,.733,.044);
    place(.773,.077,.049);
    place(.34,.534,.038);
    place(.474,.598,.055);
    place(.641,-.31,.037);
    place(.136,.449,.031);
    place(.378,.191,.026);
    place(.718,.738,.023);
    last=a;
    return a
  }
  function newBead(r=.119){
    for(let j=0;j<18;j++){
      const s=.153+.54*R(),f=R()*1.313-.571;
      const d=place(s,f,r,true);
      if(d)return d
    }
    return null
  }
  function top(){
    let target=null;
    for(const d of list)if(!d.air&&(!target||target.r<d.r))target=d;
    return target
  }
  function integrate(d,h){
    d.life+=h;
    if(d.air){
      d.vel.addScaledVector(gravity,68*h);
      d.air.addScaledVector(d.vel,h);
      return
    }
    if(d.y>0){
      d.fall-=68*h;
      d.y+=h*d.fall;
      if(d.y>0)return;
      d.y=0;d.fall=0;d.impact=1;d.life=0
    }
    const n=tangent(d);
    const k=gravity.dot(n);
    const ax=gravity.x-n.x*k,ay=gravity.y-n.y*k,az=gravity.z-n.z*k;
    const a=hypot(ax,ay,az);
    const speed=hypot(d.dx,d.dz),limit=traction(d.r);
    if(speed<.047&&a<limit){
      d.dx=0;d.dz=0;return
    }
    const h0=position(d);
    const drag=exp(-(.813/d.r+1.556)*h);
    d.dx=(d.dx+ax*h*68)*drag;d.dz=(d.dz+az*h*68)*drag;
    const resistance=min(1,limit*.481*68*h/(hypot(d.dx,d.dz)+.00001));
    d.dx*=1-resistance;d.dz*=1-resistance;
    const x=d.x+h*d.dx,z=d.z+h*d.dz,s=fromX(x);
    if(s>=1||s<=0||leaf.cover(s,z)<.013*d.r){
      d.vel=vec(d.dx,-(d.dx*n.x+d.dz*n.z)/max(n.y,.21),d.dz);
      d.air=h0.addScaledVector(n,profile(d.r).height);d.life=0;
      return
    }
    if(o.block?.(x,z,d.r)){
      d.dx=0;d.dz=0;return
    }
    d.x=x;d.z=z
  }
  function join(){
    for(let i=0;i<list.length;i++){
      const a=list[i];
      if(a.air||a.y>0)continue;
      for(let j=list.length-1;j>i;j--){
        const b=list[j];
        if(b.air||b.y>0)continue;
        const reach=(a.r+b.r)*.962;
        if(Math.abs(a.x-b.x)>reach||Math.abs(a.z-b.z)>reach||position(a).distanceToSquared(position(b))>reach*reach)continue;
        const m=a.m+b.m,r=Math.cbrt(m);
        const x=(a.x*a.m+b.x*b.m)/m,z=(a.z*a.m+b.z*b.m)/m;
        if(leaf.cover(fromX(x),z)<0||o.block?.(x,z,r))continue;
        const dx=(a.dx*a.m+b.dx*b.m)/m,dz=(a.dz*a.m+b.dz*b.m)/m;
        const impact=max(.257,min(a.r,b.r)/max(a.r,b.r));
        Object.assign(a,{m,r,x,z,dx,dz,impact,life:0});
        last=a;list.splice(j,1);joined++;
      }
    }
  }
  function step(dt,g=gravity){
    if(!Number.isFinite(dt)||dt<=0)return;
    gravity.copy(g);
    rest+=dt;
    while(rest+1e-12>=tick){
      time+=tick;rest-=tick;
      for(let i=list.length-1;i>=0;i--){
        const d=list[i];
        integrate(d,tick);
        if(d.air&&d.life>1.03){
          spent+=d.m;
          list.splice(i,1);
          if(d===last)last=null
        }
      }
      join()
    }
  }
  function state(){
    const left=list.reduce((n,d)=>n+d.m,0);
    return {issued,spent,left,time,joined,last,count:list.length,falling:list.filter(d=>!!d.air).length}
  }
  function clear(){
    for(const d of list)spent+=d.m;
    list.length=0;last=null
  }
  initial();
  return {add,initial,place,position,tangent,newBead,top,step,list,state,clear}
}
