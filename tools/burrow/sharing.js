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
// View through a curved fluid surface. Approximate the opposite wall,
// the opening between the mouthparts and the patch of light on the floor.
function bead(scene){
  const material=new T.MeshStandardMaterial({
    color:0xc47621,metalness:.083,roughness:.071,envMapIntensity:1.154
  });
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 beadUV;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      beadUV=vec3(2.*position.x-1.,position.y+.118,position.z);
      #include <project_vertex>`);
    shader.fragmentShader='varying vec3 beadUV;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      // normalized from the front surface to a second point on its sphere.
      vec3 V=normalize(vViewPosition);
      float theta=clamp(dot(normal,V),0.,1.);
      vec3 forwardRay=refract(-V,normal,.725);
      vec3 exitNormal=normalize(normal-2.*dot(normal,forwardRay)*forwardRay);
      vec3 path=refract(forwardRay,-exitNormal,1./.725);
      vec3 chamber=inverseTransformDirection(path,viewMatrix);
      float fresnel=.025+.975*pow(1.-theta,4.3);
      float level=chamber.y+.087*sin(chamber.x*3.61)+.028*sin(chamber.x*12.7+chamber.z);
      float flux=1.-smoothstep(.011,.294,level+.052);
      float bank=.329+1.12*smoothstep(.06,.736,abs(chamber.y)+.14*chamber.z);
      vec3 amber=mix(vec3(.042,.014,.004),vec3(.567,.181,.039),flux)*bank;
      float beam=max(0.,dot(chamber,normalize(vec3(-.294,.839,-.35))));
      float corona=smoothstep(.585,.98,beam);
      float sun=smoothstep(.948,.986,beam)*(1.-smoothstep(.986,1.,beam));
      float folds=sin(31.*chamber.y + 4.*sin(chamber.x*4.-chamber.z));
      float bevel=dot(chamber,normalize(vec3(.573,-.464,-.505)));
      float rim=pow(abs(bevel),9.);
      float ends=1.-smoothstep(.49,.971,abs(beadUV.x));
      float ring=pow(1.-abs(theta-.253),24.);
      vec3 transmitted=amber*(.838+.087*folds+.246*rim)
        +vec3(1.,.493,.091)*(corona*(.897+.58*sun)+rim*.345+ring*.386)
        +vec3(.068,.025,.013)*smoothstep(.73,1.,-chamber.y);
      float well=length(vec2(chamber.x*.98+.29,-.88*chamber.y+.389));
      float glow=1.-smoothstep(.061,.432,well);
      float arc=1.-smoothstep(.002,.16,abs(well-.18));
      float glint=pow(clamp(dot(normal,normalize(vec3(-.44,.55,.719))),0.,1.),350.);
      float ringlet=1.-smoothstep(.001,.054,abs(theta-.34-.046*sin(chamber.x*9.)));
      float shade=smoothstep(.57,.918,abs(chamber.x)+.15*chamber.z);
      transmitted*=.238+.762*ends;
      transmitted+=vec3(1.,.532,.107)*(glow*1.243+arc*.433+ringlet*.097);
      transmitted*=1.-shade*.821;
      vec3 tint=vec3(1.,.704,.224);
      vec3 outer=outgoingLight;
      outgoingLight=transmitted*(1.-fresnel)+outer*(.091+.564*fresnel)
        +reflectedLight.directSpecular*.42+reflectedLight.indirectSpecular*.224+vec3(1.,.883,.636)*2.08*glint
        +tint*(.47*pow(1.-theta,11.)+.227*pow(1.-theta,3.));
      #include <opaque_fragment>`)
  };
  material.customProgramCacheKey=()=> 'burrow-drop-02';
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
