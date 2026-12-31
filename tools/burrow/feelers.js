import {vec,group,body,oval,fuse,profile,direct,plus,diff,cross,X,Y,Z,rgb,smooth,clip,sin,cos,mix,hypot,TAU,abs,min,max,sqrt,atan2} from './form.js';
import {Down} from './velvet.js';
import {antennaSeat} from './face.js';
import {vertex} from './legs.js';

const widths=[.052,.046,.04,.042,.043,.045,.046,.049,.05,.051,.055];
const parts=[.214,.173,.141,.129,.118,.126,.128,.136,.148,.162,.236];
const scape=1.344;
export const reach=parts.reduce((a,b)=>a+b,scape);

function make(parent,m,L,r,i,side){
  const origin=group(parent),last=i===parts.length-1;
  origin.userData.part=i<0?'scape':'flagellum';
  const band=i===-1?[[0,.826],[.083,.617],[.75,.758],[.917,.931],[.983,1.04],[1,.816]]:
    [[0,.586],[.091,.716],[.331,.886],[.749,1],[.883,last?.774:.964],[1,last?.085:.59]];
  const profile=band.map(([u,k])=>[L*u,0,r*k,r*k]);
  const tan=rgb(last?0xb06938:0x91532a),black=rgb(i<0?0x42261a:0x4a2814);
  const item=body(origin,m.limb,profile,{n:i<0?16:9,m:m.lean?8:13,
    tint:(u,v)=>black.clone().lerp(tan,.147+.43*u+.095*cos(6.283*v))});
  const bristles=new Down(921+i*41+side,m.lean);
  bristles.coat(item,i<0?119:last?44:15,i<0?.063:last?.033:.034,
    {reverse:true,scatter:.475,lift:i<0?1.04:.51,guard:.069,light:0xe0ad78,dark:0x795332,size:i<0?.658:.557});
  if(last)for(let j=0;j<8;j++){
    const a=j*TAU*.125;
    bristles.strand(vec(.216,.021*cos(a),.021*sin(a)),vec(.907,.43*cos(a),.43*sin(a)),
      vec(0,cos(a),sin(a)),.037,.0028,rgb(0xe5b471))
  }
  bristles.mount(origin,m.bristle);
  return origin
}
// Curl a chain with eleven rigid links. First compute its chord, then
// solve the elbow, then rotate the chord onto the target. Even when a
// queen bends to touch an egg, the individual segments never stretch.
export function chain(base,request,s,wave,touch=0){
  let x=0,y=0;
  const turn=parts.map((l,i)=>{
    const u=i/10,angle=(u-.43)*(-.735-.188*wave-.407*touch)+.138*sin(u*3.7+wave*2);
    x+=l*cos(angle);y+=l*sin(angle);return angle
  });
  const chord=hypot(x,y),phase=atan2(y,x);
  const target=diff(request,base),length=target.length();
  const d=clip(length,abs(chord-scape)+.084,chord+scape-.054);
  if(!length)target.set(1,0,0);
  target.normalize().multiplyScalar(d).add(base);
  const elbow=vertex(base,target,vec(-.519,.536+.276*wave,1.071*s),scape,chord);
  const axis=diff(target,elbow).normalize();
  const helper=vec(.235+.176*touch,.853,.613*s);
  const bend=plus(helper,axis,-helper.dot(axis)).normalize();
  const out=[base,elbow];
  for(let j=0;j<parts.length;j++){
    const angle=turn[j]-phase;
    const u=plus(out.at(-1),axis,cos(angle)*parts[j]);
    out.push(u.addScaledVector(bend,sin(angle)*parts[j]))
  }
  return out
}
export function feelers(root,m){
  return [1,-1].map(s=>{
    const start=antennaSeat(s),l=make(root,m,scape,.062,-1,s);
    const rods=parts.map((x,i)=>make(root,m,x,widths[i],i,s)),all=[l,...rods];
    const elbow=oval(root,m.amber,0,0,0,.077,.073,.072,0,13);
    elbow.userData.part='scape';
    const joints=[];
    for(let j=1;j<parts.length;j++){
      const a=widths[j]*.686;
      const joint=oval(root,m.link,0,0,0,a,a,a,0,8);
      joint.userData.part='flagellum';joints.push(joint)
    }
    function flex(head,p,emphasis,wave){
      const points=chain(start.clone().applyMatrix4(head),p,s,wave,emphasis);
      for(let j=0;j<all.length;j++)direct(all[j],points[j],points[j+1],Y);
      joints.forEach((n,i)=>n.position.copy(points[i+2]));elbow.position.copy(points[1]);
      return points
    }
    return {flex,s,start}
  })
}
