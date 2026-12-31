import * as T from 'three';
import {ant} from '../burrow/insect.js';
import {palette} from '../burrow/velvet.js';
import {vec,max,clip,TAU,sin,cos,plus,group,body,oval,pulse,smooth} from '../burrow/form.js';
import {walking} from '../burrow/legs.js';
import {fromX,origin} from './lamina.js';

// A free-standing field-guide visit. This worker reuses the morphology and
// leg solver of 蚁境 but has no colony ID, clock, or access to the nest.
export function forager(root,leaf,stem,lean){
  const m=palette(lean),antUnit=.061;
  const base=group(root);
  const actor=ant(base,m,true);
  const lip=vec(1.769,-.452,0);
  const face=group(actor.skull);
  body(face,m.lip,[[1.26,-.412,.111,.147],[1.393,-.433,.098,.129],[1.671,-.476,.071,.087],
    [1.731,-.461,.068,.071],[1.783,-.452,.02,.038]],{n:14,m:20});
  for(const s of [-1,1])oval(face,m.amber,1.73,-.452,s*.041,.078,.046,.041,.163,15);
  base.userData.part='worker';face.userData.part='palp';
  const x0=origin+.204,z0=stem.anchor.z;
  const angle=Math.atan((leaf.height(.064,z0)-leaf.height(.017,z0))/(.047*7.4));
  const fwd=vec(-cos(angle),-sin(angle),0),top=vec(-sin(angle),cos(angle),0),side=vec(0,0,-1);
  base.position.set(x0,leaf.height(fromX(x0),z0),z0);
  base.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(fwd,top,side));
  base.scale.setScalar(antUnit);base.updateMatrix();
  const world=p=>p.clone().applyMatrix4(base.matrix);
  const back=base.matrix.clone().invert(),local=p=>p.clone().applyMatrix4(back);
  // The local horizontal is tangent to the stalk, not world Y. Intersect
  // its tilted vertical with the leaf; then keep a stance foot at that point.
  const floor=(x,z)=>{
    const q=world(vec(x,0,z));
    let v=0;
    for(let j=0;j<4;j++){
      const s=clip(fromX(q.x+top.x*v),.00001,1);
      v=(leaf.height(s,q.z)-q.y)/top.y
    }
    return v/antUnit
  };
  function pose(t){
    // Four and a half steps, two pauses and a long drink. The feet traverse
    // the same support sequence in reverse when the mandibles back away.
    const u=(t+5.67)%16.7;
    const forward=smooth(.61,4.023,u)-smooth(10.464,14.16,u);
    const feeding=smooth(3.947,4.71,u)-smooth(9.861,10.632,u);
    const sip=smooth(4.617,9.741,u)-smooth(11.176,16.66,u);
    stem.drink(t,sip);
    const phase=(forward-1)*5.023;
    const stride=1.182;
    const x=phase*stride;
    actor.root.position.x=x;
    const speed=pulse(.61,1.562,3.01,4.023,u)+pulse(10.464,11.668,13.366,14.16,u);
    const h=(a,b)=>floor(a+x,b);
    const step=(i,source)=>{
      const sample=walking(i,phase,1,stride);
      const p=source.clone();p.x+=sample.x-x;
      p.z*=.91;
      if(i%3===0)p.x-=.762;
      if(i%3===2)p.x+=.271;
      return {point:p,lift:sample.lift}
    };
    const here=local(stem.anchor);
    const meeting=vec(2.757,.792+.213*sin(2.161*t),.097*cos(1.41*t));
    meeting.lerp(vec(here.x-x,here.y,here.z),feeding);
    const aim=(side,p)=>{
      p.x-=.73*feeding;
      p.z*=1.36;
      const gap=h(p.x,p.z);
      p.y=max(p.y,gap+.262);
      if(feeding>.014){
        const a=1.921*t+side*1.73;
        p.lerp(vec(here.x-x+.841+.319*sin(a),here.y+.453+.529*cos(1.735*a),here.z+side*(1.322+.466*cos(a))),feeding);
        p.y=max(p.y,h(p.x,p.z)+.174)
      }
      return p
    };
    const frame=actor.pose(t*1.371,{step,aim,floor:h,walk:speed,
      mouth:{place:meeting,gape:.173+.21*feeding+.077*sin(t*10.83),lip},
      weight:.76+feeding*.12,gait:sin(TAU*phase)*speed,rest:.17});
    const point=p=>world(plus(p,vec(x,0,0)));
    const mouth=point(lip.clone().applyMatrix4(frame.skull));
    const sensors=frame.sensors.map(stack=>stack.map(point));
    return {frame,mouth,at:point(frame.thorax),eye:point(frame.eye),phase,feeding,forward,
      sip,point,sensors,target:stem.anchor.clone()}
  }
  return {base,actor,pose,world,local,floor,antUnit}
}
