import {vec,group,body,oval,cable,fuse,profile,direct,plus,diff,cross,X,Y,Z,rgb,smooth,clip,sin,cos,mix,hypot,TAU,abs,min,max,sqrt} from './form.js';
import {Down} from './velvet.js';

// A precise pole-vector solution for the femur/tibia joint. The foot remains
// in nest space as the thorax leans forward or rolls on its supports.
export function vertex(a,b,pole,upper,lower){
  const axis=diff(b,a);
  const total=axis.length();
  axis.divideScalar(max(.000001,total));
  const length=clip(total,abs(upper-lower)+.00001,upper+lower-.00001);
  const d=(length*length+upper*upper-lower*lower)/(length*2);
  const r=sqrt(max(0,upper*upper-d*d));
  const side=plus(pole,axis,-axis.dot(pole));
  if(side.lengthSq()<.00001)side.copy(cross(axis,abs(axis.z)<.7?Z:X));
  return plus(plus(a,axis,d),side.normalize(),r)
}
function bone(parent,m,kind,id,L,width){
  const n=group(parent),dark=rgb(kind==='tibia'?0x422414:0x2a1810),tan=rgb(0x753719);
  n.userData.part=['fore','middle','hind'][id%3];
  const a=kind==='femur'?[[0,0,.57],[.042,0,.71],[.143,.064,.916],[.358,.094,1],
    [.61,.112,.899],[.857,.052,.677],[.938,0,.605],[.984,0,.744],[1,0,.669]]:
    kind==='tibia'?[[0,0,.769],[.04,0,.823],[.127,0,.631],[.48,-.014,.717],
    [.854,-.015,.928],[.966,0,1],[1,0,.719]]:
    [[0,0,.555],[.274,0,.926],[.616,.051,1],[.908,0,.857],[1,0,.594]];
  const rows=a.map(([x,y,r])=>[L*x,y*width,width*r,width*r*.86]);
  const solid=body(n,m.limb,rows,{n:kind==='coxa'?9:18,m:m.lean?8:14,
    tint:(u,v)=>dark.clone().lerp(tan,.064+.47*(1-smooth(0,.23,u))+.36*smooth(.774,.988,u))
      .multiplyScalar(.908+cos(TAU*v)*.14)});
  oval(n,m.link,0,0,0,width*.717,width*.704,width*.682,0,10);
  const fur=new Down(391+id,m.lean);
  fur.coat(solid,kind==='coxa'?11:76,.061,{
    lift:.75,reverse:true,scatter:.847,bend:.147,guard:.067,light:0xc39253,dark:0x73502a,size:.761
  });
  if(kind==='tibia'){
    // A curved spur at the end of the front tibia and short terminal bristles.
    const scale=id%3===0?1:.49;
    cable(n,m.tarsus,[[L-.125,0,0],[L-.027,-.1,0],[L+.042,-.13*scale-.04,0],[L+.142*scale,-.16*scale-.03,0]],
      k=>.037*(1-k)**.9+.001,13,8);
    for(let i=0;i<8;i++){
      const a=i*.798;
      fur.strand(vec(L-.086,.061*cos(a),.061*sin(a)),vec(.915,.292*cos(a),.292*sin(a)),
        vec(.06,cos(a),sin(a)),.13+fur.r()*.073,.0065,rgb(0x96532a))
    }
  }
  fur.mount(n,m.bristle);fuse(n);
  return n
}
function foot(parent,m,id,L){
  const n=group(parent),h=id%3===2?.436:.333,q=sqrt(L*L-h*h);
  n.userData.part='toe';
  const r=[.051,.041,.039,.034,.029];
  const points=[0,.397,.576,.716,.816,.93].map((t,i)=>vec(L*t,-.069*sin(t*Math.PI)-.001*i,0));
  const fur=new Down(16+id,m.lean);
  for(let j=0;j<5;j++){
    const a=points[j],b=points[j+1];
    profile(n,m.tarsus,a,b,r[j]*.714,r[j]*1.017,1,8);
    oval(n,m.link,a.x,a.y,a.z,r[j]*.831,r[j]*.841,r[j]*.871,0,8);
    for(let i=0;i<5;i++){
      const t=fur.r(),s=i%2?-1:1;
      const v=a.clone().lerp(b,t);v.z+=s*r[j]*.629;
      fur.strand(v,vec(.872,-.161,.517*s),vec(0,-.191,s),.081,.0029,rgb(0xb27c43))
    }
  }
  const t=points.at(-1);
  oval(n,m.radicle,t.x,t.y,0,.041,.035,.044,0,10);
  for(const s of [-1,1]){
    const path=[t,vec(L*.969,.018,s*.037),vec(L*.992,.017,s*.053),vec(L,-.021,s*.054)];
    cable(n,m.hoof,path,x=>.0175*(1-x*.82),7,6)
  }
  fur.mount(n,m.bristle);fuse(n);
  return {n,h,q}
}
// Fore, middle and hind pairs each occupy a distinct zone.
const pairs=[
  {start:[.777,-.292,.353],hip:[1.142,-.796,.618],reach:[2.38,2.116],toe:[.785,.619],F:1.148,T:1.047,P:.853,lift:.313},
  {start:[-.013,-.431,.412],hip:[-.165,-.793,.858],reach:[-.232,3.36],toe:[-.052,.999],F:1.309,T:1.244,P:.991,lift:.372},
  {start:[-.624,-.372,.341],hip:[-.937,-.734,.82],reach:[-3.836,2.785],toe:[-.894,.448],F:1.684,T:1.581,P:1.159,lift:.406}
];
export function legs(root,m,worker){
  return Array.from({length:6},(_,i)=>{
    const s=i<3?1:-1,j=i%3,d=pairs[j];
    const start=vec(...d.start),hip=vec(...d.hip);
    if(worker){
      start.multiplyScalar(.848);
      hip.y*=.861;hip.z*=.883;hip.x*=.91
    }
    start.z*=s;hip.z*=s;
    const a=bone(root,m,'coxa',i,start.distanceTo(hip),.172),
      b=bone(root,m,'femur',i,d.F,.11+j*.008),c=bone(root,m,'tibia',i,d.T,.077+j*.005),
      footPad=foot(root,m,i,d.P);
    const pole=vec([-.392,.179,-.426][j],1,s*[.453,.191,.537][j]);
    const forward=vec(d.toe[0],0,d.toe[1]*s).normalize();
    const origin=vec(d.reach[0],0,d.reach[1]*s);
    if(s<0){origin.x+=[.427,.382,.672][j];origin.z+=[.179,.137,-.061][j]}
    const toe=origin.clone(),ankle=vec(),knee=vec();
    function flex(core,tip,raise=0){
      const top=start.clone().applyMatrix4(core),base=hip.clone().applyMatrix4(core);
      const rise=footPad.h+.166*raise;
      const span=sqrt(d.P*d.P-rise*rise);
      toe.copy(tip);
      ankle.copy(toe).addScaledVector(forward,-span);ankle.y+=rise;
      knee.copy(vertex(base,ankle,pole,d.F,d.T));
      direct(a,top,base,Y);direct(b,base,knee,Y);
      direct(c,knee,ankle,forward);
      direct(footPad.n,ankle,tip,Y);
      return {id:i,s,j,toe,ankle,knee,base,top,l1:d.F,l2:d.T}
    }
    return {s,j,i,d,origin,forward,flex}
  })
}
// A walking tripod is made of one front, opposite middle and same-side hind.
// A walking unit travels at a constant speed between two changes of heading.
// Stance coordinates never slide backward as the body passes over the foot.
export function walking(i,time,pace,stride){
  const offset=[0,1,0,1,0,1][i]*.5;
  const tick=time*pace+offset,cycle=Math.floor(tick),f=tick-cycle;
  const pos=smooth(.635,1,f);
  const lift=f<.635?0:sin(Math.PI*(f-.635)/.365)**1.32;
  const x=(cycle-offset+.3175+pos)*stride;
  return {x,lift,ground:f<=.635,cycle,f}
}
