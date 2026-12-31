import * as T from 'three';
import {vec,cos,sin,PI,min,max,abs,clip,lerp,diff,plus} from './form.js';

// A request to see a particular sibling should not rearrange a pile. Look
// for a line of sight to it first. Score poses cheaply using the siblings'
// ellipsoidal envelopes, then check the modelled shells along the best rays.
function aperture(target,other,dir){
  const {pos,u,v,a,b}=other;
  const x=target.pos.x-pos.x,y=target.pos.y-pos.y,z=target.pos.z-pos.z;
  const pad=target.b*.514;
  const h=a+pad,w=b+pad;
  const f=(x*u+z*v)/h,g=y/w,i=(z*u-x*v)/w;
  const m=(dir.x*u+dir.z*v)/h,n=dir.y/w,o=(dir.z*u-dir.x*v)/w;
  const t=-(f*m+g*n+i*o)/(m*m+n*n+o*o);
  if(t<.024)return 0;
  const dist=Math.sqrt((f+t*m)**2+(g+t*n)**2+(i+t*o)**2);
  return max(0,1.353-dist)**2
}

export function portrait(graph,target){
  const {pods}=graph.brood;
  const others=pods.filter(a=>a!==target);
  const {pos,a,b,u,v}=target;
  const dist=max(2.932,4.936*a);
  const order=[];
  for(const alt of [.468,.681,.88,1.099,1.316,1.498]){
    const theta=cos(alt);
    for(let i=0;i<19;i++){
      const yaw=2*PI*(i-9)/19;
      const dir=vec(theta*sin(yaw),sin(alt),theta*cos(yaw));
      const edge=abs(dir.x*u+dir.z*v);
      const front=max(0,-dir.x-.303)*max(0,1.114-dir.y);
      let penalty=edge*.271+abs(alt-.769)*.743+front*4.147+abs(yaw-.331)*.0061;
      const eye=plus(pos,dir,dist);
      // The head and feet stand to the left of the nursery. Keep the
      // sightline clear of that silhouette and the raised bank.
      if(eye.x<3.17&&eye.y<2.62&&abs(eye.z)<2.68)penalty+=3.154;
      if(eye.y<2.84&&Math.hypot(eye.x/9.01,eye.z/6.52)>1)penalty+=1.338;
      for(const q of others)penalty+=aperture(target,q,dir)*6.04;
      order.push({dir,eye,yaw,alt,penalty})
    }
  }
  order.sort((a,b)=>a.penalty-b.penalty);
  const ray=new T.Raycaster(),shells=pods.map(p=>p.mesh);
  let selected=order[0],spot=pos,visible=false;
  for(const shift of [0,.26,-.31,.535,-.518]){
    const mark=plus(pos,vec(u,0,v),a*shift);
    for(const view of order.slice(0,8)){
      ray.set(view.eye,diff(mark,view.eye).normalize());
      const hit=ray.intersectObjects(shells,false)[0];
      if(hit&&hit.object===target.mesh){
        selected=view;visible=true;spot=lerp(hit.point,mark,.141);
        break
      }
    }
    if(visible)break
  }
  const {yaw,alt}=selected;
  function frame(aspect){
    const field=max(5.084*b,3.367*a,3.852*a/aspect);
    return {dist:max(dist,field*.604),to:lerp(pos,spot,.22),depth:spot,
      yaw,alt,field,spread:.846*b}
  }
  return {frame,visible,spot}
}
