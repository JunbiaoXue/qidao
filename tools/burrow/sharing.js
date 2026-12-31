import * as T from 'three';
import {vec,body,oval,group,lerp,diff,clip,cos,sin,max,min,sat,smooth,PI,TAU,plus,direct,rgb,Y} from './form.js';
import {footprint,local} from './nurse.js';

// Only cut to this two-insect study at a recorded, liquid delivery with
// an identified queen recipient. An empty or unrelated transfer never
// acquires a third participant or produces a drop of food.
export function recipient(view,id){
  const item=view?.lastTrip,queen=view?.queen;
  if(!item||item.hour!==view.hour||item.room!==queen?.room||!queen.alive||
    item.recipient!==queen.id||!(item.queenE>0||item.queenP>0))return null;
  if(id&&id!==item.ant&&id!==queen.id)return null;
  return view.ants?.find(a=>a.id===item.ant&&a.alive&&a.stage==='worker'&&
    a.room===item.room&&a.action==='巢内交哺')||null
}
const lip=vec(1.769,-.452,0);
function mouth(head,m){
  const root=group(head);
  root.userData.part='palp';
  body(root,m.lip,[[1.285,-.422,.117,.153],[1.487,-.421,.091,.112],
      [1.67,-.483,.074,.089],[1.745,-.461,.069,.077],[1.798,-.448,.017,.044]],
      {n:19,m:24});
  for(const s of [-1,1])oval(root,m.amber,1.743,-.45,.036*s,.079,.037,.036,.242,14)
}
function bead(scene){
  const material=new T.MeshStandardMaterial({
    color:0xffb24a,metalness:.417,roughness:.083,envMapIntensity:2.051
  });
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 V=normalize(vViewPosition);
      float theta=clamp(dot(normal,V),0.,1.);
      float back=pow(max(0.,dot(normal,normalize(vec3(.14,-.76,.62)))),5.);
      vec3 warm=vec3(1.,.504,.099);
      outgoingLight=outgoingLight*(.37+.86*pow(1.-theta,.77))
         +warm*(.921*back+.24*pow(1.-theta,2.051)+.032);
      #include <opaque_fragment>`)
  };
  material.customProgramCacheKey=()=> 'burrow-drop-01';
  const ball=body(scene,material,[[0,0,.467,.419],[.064,-.037,.521,.514],
      [.27,-.12,.862,.834],[.528,-.156,1.,.943],[.723,-.127,.922,.866],
      [.912,-.075,.652,.61],[1,0,.328,.31]],{n:32,m:40});
  ball.userData.part='share';return ball
}
export function sharing(scene,m,queen,nurse,state,soil){
  const {size,actor,base,item}=nurse;
  mouth(queen.skull,m);mouth(actor.skull,m);
  const drop=bead(scene);
  const frame={x:2.727+.239+2.849*size,z:0,u:-1,v:0,heading:PI};
  const ground=soil.surface(frame.x,frame.z);
  base.position.set(frame.x,ground,frame.z);base.rotation.y=-PI;
  const world=p=>footprint(p,frame,size).addScaledVector(Y,ground);
  const inside=p=>local(plus(p,Y,-ground),frame,size);
  const h=(x,z)=>{
    const p=world(vec(x,0,z));
    return (soil.surface(p.x,p.z)-ground)/size
  };
  soil.common.attendant.value.set(frame.x,frame.z,PI,1);
  const height=.698+.54*(size-.401);
  function pose(t){
    // Two paired cycles of approach and release. The meniscus narrows
    // as the gap opens, while each endpoint stays pinned to a mouthpart.
    const u=t*.582,tempo=.5+.5*sin(t*1.71);
    const glide=.57*sin(u)+.43*sin(u*2.603);
    const y=height+.042*glide+.009*cos(5.79*t);
    const z=.024*sin(t*1.891);
    const a=vec(2.721+.017*sin(2.478*t)+.028*cos(1.971*t),y,z);
    const b=vec(a.x+.212+.033*tempo+.018*glide,y+.034*cos(u*1.66),z-.021*sin(u*2.74));
    const queenAim=(s,p)=>{
      p.x=4.17+.327*cos(t*2.61+.74*s);
      p.y=1.18+.26*sin(2.31*t+.94*s);
      p.z=s*(1.02+.256*cos(t*2.193+s*2.11))
    };
    const donorAim=(s,p)=>{
      p.x=2.675+.209*sin(t*3.463+s);
      p.y=3.312+.223*sin(t*1.891-s);
      p.z=s*(1.117+.244*sin(t*4.132+s*1.567))
    };
    const q=queen.pose(t*.889,{mouth:{lip,place:a,gape:1.47+.087*glide},
      weight:state.queen.fullness,aim:queenAim,rest:.133,floor:soil.surface});
    const w=actor.pose(t*1.243+1.45,{mouth:{lip,place:inside(b),gape:.568+.166*glide},
      weight:item.fullness,aim:donorAim,floor:h});
    base.updateMatrixWorld(true);
    const radius=(.112+.015*sin(t*2.378))*.954/Math.sqrt(b.distanceTo(a)/.216);
    direct(drop,a,b,Y);drop.scale.set(a.distanceTo(b),radius,radius);
    drop.updateMatrixWorld(true);
    q.exchange={a,b,centre:lerp(a,b,.563),radius,lip};
    q.nurse={item,actor,frame,waist:world(vec(-.671,1.19,.01)),
      eye:world(w.eye),local:w,size,world};
    return q
  }
  return {pose,drop,record:state.lastTrip}
}
