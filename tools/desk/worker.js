import {T,vec,TAU,ink,part,cos,sin,smooth,min} from './lathe.js';
import {ant} from '../burrow/insect.js';
import {walking} from '../burrow/legs.js';
import {stage} from '../burrow/brood.js';
import slides from 'qidao:slides';

export {slides};

// Re-use the face, limbs and developing brood meshes. A small set of
// material handles lets the original constructors merge their geometry.
// Lighting is then supplied by the window and the green reading lamp.
function stock(lean){
  const m={lean};
  const make=(key,color,r,kind=15,lit=0)=>{
    const a=new T.MeshBasicMaterial();
    a.userData.colour=ink(color,r,.024,kind,lit);m[key]=a
  };
  make('black',0x1a1816,.311);make('integument',0xffffff,.38);
  make('chest',0x231e1d,.37);make('cheek',0xffffff,.367);make('gaster',0xffffff,.328);
  make('edge',0x372217,.416);make('membrane',0x806148,.593);make('link',0x2d180d,.48);
  make('deep',0x0e0907,.59);make('seam',0x110c09,.469);
  make('amber',0x4c2c19,.433);make('radicle',0x7d3d1d,.32);make('lip',0x352016,.314);
  make('tarsus',0x603619,.42);make('hoof',0x29180a,.296);make('blade',0x482616,.352);
  make('limb',0xffffff,.413);make('eye',0x0f0b09,.147,0);make('ocellus',0x140b06,.168,0);
  make('lens',0xffffff,.186,0);make('bristle',0xffffff,.637,8,.094);
  make('silk',0xdfb473,.683,8);make('matte',0x6b4833,.845,8);make('wax',0xffffff,.263,16,.286);
  make('fibres',0xfff7eb,.714,17,.127);
  return m
}
function adapt(root,shop){
  const deform=[];
  root.traverse(g=>{
    if(g.isGroup){
      g.userData.pivot=true;g.userData.shop=shop;
      return
    }
    const material=g.material;
    const ink=material.userData.colour;
    if(!ink)return;
    g.material=shop.base;
    const geo=g.geometry;
    const morph=geo.morphAttributes;
    if(!morph.position&&!['scape','flagellum'].includes(g.userData.part)){
      g.userData.ink=ink;
      return
    }
    // Moving elbow meshes and per-vertex larva contractions must survive
    // the ordinary static batching in the desk renderer.
    g.layers.enable(1);
    const e=geo.attributes,n=e.position.count;
    const dye=new T.BufferAttribute(new Float32Array(3*n),3);
    const surface=new T.BufferAttribute(new Float32Array(4*n),4);
    const p=new T.Color(ink.hex),m=new T.Color();
    for(let i=0;i<n;i++){
      m.copy(p);
      if(e.color)m.multiply(new T.Color(e.color.getX(i),e.color.getY(i),e.color.getZ(i)));
      dye.setXYZ(i,m.r,m.g,m.b);surface.setXYZW(i,ink.r,ink.metal,ink.kind,ink.glow)
    }
    geo.setAttribute('pigment',dye);geo.setAttribute('finish',surface);
    if(morph.position){
      for(const k of ['position','normal']){
        if(!morph[k])continue;
        const path=e[k],a=path.array.slice(),b=morph[k][0].array;
        if(a.length!==b.length)throw Error('Incomplete larva displacement');
        path.setUsage(T.DynamicDrawUsage);
        deform.push(()=>{
          const q=g.morphTargetInfluences[0],v=path.array;
          for(let i=0;i<a.length;i++)v[i]=a[i]+(b[i]-a[i])*q;
          path.needsUpdate=true
        })
      }
      geo.morphAttributes={}
    }
  });
  return ()=>{for(const f of deform)f()}
}
function pod(base,m,index){
  const item=slides[index];
  const model=part(base);
  const twitch=stage(model,m,item);
  const breathe=adapt(model,base.userData.shop);
  // Slides have individual enlargement. Keep a slight side view of the
  // curved larva instead of looking straight down on its folded posture.
  const sizes=[[1.842,.844],[2.231,1.168],[2.711,1.123]];
  const [length,r]=sizes[index];
  model.scale.set(length,r,r);
  model.rotation.set(index===1?-.979:0,.21+.18*index,0,'YXZ');
  model.updateMatrix();
  let low=10;
  const p=vec(),I=base.matrixWorld.clone();
  model.updateWorldMatrix(true,true);I.copy(base.matrixWorld).invert();
  for(let i=0;i<(twitch?16:1);i++){
    if(twitch){twitch(i*.71);breathe();model.updateMatrixWorld(true)}
    model.traverse(w=>{
      if(!w.isMesh)return;
      const pos=w.geometry.attributes.position;
      const from=I.clone().multiply(w.matrixWorld);
      for(let j=0;j<pos.count;j++){
        p.fromBufferAttribute(pos,j).applyMatrix4(from);
        low=min(low,p.y)
      }
    })
  }
  model.position.y=-low+.006;
  if(index===1)model.position.z=.417;
  return {model,item,step(t){
    if(twitch){twitch(t);breathe()}
    return {at:model.getWorldPosition(vec())}
  }}
}

export function contents(base){
  const {shop}=base.userData;
  const m=stock(true);
  const young=[0,1,2].map(i=>pod(base,m,i));
  const actor=ant(base,m,true);
  adapt(actor.root,shop);
  for(const a of Object.values(m))if(a?.isMaterial)a.dispose();
  const who=actor.root;
  who.scale.setScalar(.646);
  function step(t,idx){
    const item=slides[idx];
    for(const [i,p] of young.entries())p.model.visible=i===idx;
    who.visible=idx>2;
    shop.u.callow.value=idx>2?1.-item.progress:0;
    if(idx<=2)return young[idx].step(t);
    const u=t%13.786;
    const active=idx===4;
    const s=t*(active?1.421:.657);
    const f=active?smooth(.71,3.781,u)-smooth(7.168,10.251,u):.499;
    const phase=4.024*(f-.5),stride=.709;
    const move=active?(smooth(.709,1.48,u)-smooth(3.06,3.78,u)
      +smooth(7.168,7.997,u)-smooth(9.5,10.251,u)):0;
    const tilt=.3111;
    const x=phase*stride*.646+.188;
    who.rotation.y=tilt;who.position.set(x*cos(tilt),0,-x*sin(tilt));
    const pad=(i,p)=>{
      const v=walking(i,phase,1,stride);
      const foot=p.clone();
      foot.x+=v.x-phase*stride;
      return {point:foot,lift:v.lift}
    };
    const frame=actor.pose(s,{step:pad,gait:sin(phase*TAU)*move,rest:active?.192:.913,walk:move,
      pitch:active?.071:.022,still:idx===5,weight:item.fullness,amplitude:active?.87:.45});
    const spot=who.localToWorld(frame.eye.clone());
    return {at:spot,frame,who}
  }
  return {step,who,young,actor}
}
