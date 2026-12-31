import * as T from 'three';
import {clip,cos,sin,PI,TAU,max,vec,plus,cross,mesh,hypot} from '../burrow/form.js';
import {cap,profile,water} from './dew.js';
import {fromX} from './lamina.js';
import {environs} from './sun.js';
import {coloring} from './pigment.js';

const wetVert=/* glsl */ `
varying vec3 ball,fluidPoint;
uniform mat3 toLeaf;
uniform vec3 fluidCentre;
uniform float hem[16];
uniform float seating;
void main(){
  ball=position;
  // Conform the small contact circle to the same curved surface used by
  // the motion model. The edge of a lens never hovers over a low vein.
  float a=fract(atan(position.z,position.x)*.1591549431)*16.;
  int i=int(floor(a))%16;
  float edge=mix(hem[i],hem[(i+1)%16],fract(a));
  float foot=seating*(1.-smoothstep(-${cap},-.173,position.y));
  vec3 p=position+vec3(0.,edge*foot,0.);
  fluidPoint=fluidCentre+toLeaf*p;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`;
const wetFrag=/* glsl */ `
${environs}
${coloring}
varying vec3 ball,fluidPoint;
uniform mat3 toBall,toLeaf,foilAxes;
uniform vec3 fluidCentre,eyeLocal;
uniform float seating;
vec3 viewThrough(vec3 path,float softness){
  return coast(normalize(foilAxes*path),softness);
}
vec3 focused(vec3 exitDir,float spread){
  vec3 t=normalize(exitDir);
  vec3 glass=viewThrough(t,spread);
  return glass*vec3(.876,1.037,1.083);
}
void main(){
  // Refract on entry. Intersect the second interface in unit-sphere
  // coordinates. Its outward normal is transformed by inverse transpose.
  vec3 q=normalize(ball);
  vec3 I=normalize(fluidPoint-eyeLocal);
  vec3 N=normalize(transpose(toBall)*q);
  vec3 W=refract(I,N,.75018755);
  vec3 dir=toBall*W;
  float travel=max(.0,-2.*dot(q,dir)/max(.00001,dot(dir,dir)));
  vec3 other=q+dir*travel;
  vec3 outNormal=normalize(transpose(toBall)*other);
  vec3 outDir=refract(W,-outNormal,1.333);
  float incidence=clamp1(dot(-I,N));
  float bounce=1.-incidence;
  float total=1.-smoothstep(.0001,.002,dot(outDir,outDir));
  vec3 T=normalize(mix(outDir,reflect(W,outNormal),total));
  vec3 L=normalize(transpose(foilAxes)*foilSun);
  vec3 R=reflect(I,N);
  float fresnel=.021+.963*pow(bounce,4.82);
  vec3 reflection=viewThrough(R,1.18);
  float edge=1.-smoothstep(.0,.068,incidence);
  vec3 ray=focused(T,.323+edge*1.84);
  // If the ray hits the base first, show a magnified, displaced portion
  // of the actual network. Rays that leave just above it may still meet
  // the blade farther away.
  float lower=seating*(1.-smoothstep(-${cap+.039},-${cap-.034},other.y));
  float h=clamp((q.y+${cap})/max(.00001,-dir.y),.0,travel);
  vec3 onLeaf=fluidCentre+toLeaf*(q+h*dir);
  vec3 fromExit=fluidCentre+toLeaf*other;
  vec3 axis=normalize(toLeaf[1]);
  float tilt=dot(axis,T);
  float after=seating*(1.-smoothstep(-.238,-.072,tilt));
  float r=length(toLeaf[1]);
  float height=max(.0,(other.y+${cap})*r);
  float depth=min(2.68,height/max(.051,-tilt));
  vec2 p1=paper(onLeaf),p2=paper(fromExit+T*depth);
  vec3 farLeaf=groundColor(p2)*mix(.877,1.392,clamp1(-tilt));
  after*=smoothstep(.002,.124,p2.x)*(1.-smoothstep(.857,.985,p2.x));
  vec3 wet=mix(ray,farLeaf,after);
  vec3 base=groundColor(p1);
  float focus=clamp1(dot(-L,W));
  float spot=pow(focus,13.);
  float shade=clamp1(dot(-W,axis));
  base*=.274+.739*shade+spot*.816;
  wet=mix(wet,base,lower);
  float milk=pow(clamp1(dot(W,outNormal)),6.);
  wet+=viewThrough(reflect(W,outNormal),3.57)*(.023+.142*total+.032*(1.-milk));
  vec3 color=mix(wet,reflection,fresnel);
  // Secondary reflections, including a sliver of the bright open sky.
  float highlight=clamp1(dot(R,L));
  vec3 sky=normalize(foilAxes*R);
  float high=smoothstep(.789,.964,sky.y);
  float ribbon=smoothstep(.936,.998,sky.y+.146*sky.x);
  float take=smoothstep(-.83,-.417,sky.z+.16*sky.x);
  float glint=pow(clamp1(dot(sky,normalize(vec3(.632,.758,-.169)))),472.);
  float rim=pow(clamp1(1.-abs(dot(N,I))),3.);
  color+=vec3(.713,.851,1.)*((.245*high+.244*ribbon)*(.176+.824*take)+glint*.87);
  color+=reflection*(.053*high+.129*rim);
  color+=foilLight*(.48*pow(highlight,36.)+4.3*pow(highlight,784.)+11.67*pow(highlight,4971.));
  float stripe=pow(clamp1(1.-abs(dot(N,I)+.2)),14.);
  color+=foilLight*stripe*.146*clamp1(.5+.5*dot(N,L));
  color*=.81+.19*smoothstep(.0,.23,incidence);
  color+=foilLight*exp(-86.*(incidence-.16)*(incidence-.16))*.113;
  float pool=abs(other.y+${cap});
  color+=foilSunColor*(.061+.42*spot)*exp(-pool*35.)*seating;
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
const seats=16;
const up=vec(0,1,0);
export function liquids(root,leaf,materials,lean=false,block){
  const drops=water(leaf,{block});
  const pool=[],shown=[];
  const eye=vec();
  const models=[1,.59,.37].map((k,i)=>{
    const n=Math.floor((lean?68:120)*k),m=Math.floor((lean?42:72)*k);
    return {
      fixed:new T.SphereGeometry(1,n,m,0,TAU,0,Math.acos(-cap)),
      free:new T.SphereGeometry(1,n,m,0,TAU,0,PI)
    }
  });
  function make(){
    const u={...materials.params,toBall:{value:new T.Matrix3()},toLeaf:{value:new T.Matrix3()},
      fluidCentre:{value:vec()},eyeLocal:{value:eye},hem:{value:new Float32Array(seats)},
      seating:{value:1}};
    const shader=new T.ShaderMaterial({vertexShader:wetVert,fragmentShader:wetFrag,uniforms:u});
    const item=mesh(root,models[0].fixed,shader,false,false);
    item.userData.part='dew';
    return {u,item,key:null}
  }
  function contact(entry,d){
    const {u,item}=entry;
    const afloat=!!d.air||d.y>0;
    const speed=hypot(d.dx,d.dz);
    const norm=d.air?up:drops.tangent(d);
    const next=profile(d.r,speed,d.impact,d.life);
    const base=d.air?d.air:drops.position(d);
    const centre=d.air?d.air:plus(base,norm,d.y+(afloat?d.r:next.height));
    const detail=d.r>.152?0:d.r>.058?1:2;
    item.geometry=models[detail][afloat?'free':'fixed'];
    let x=speed>.04?vec(d.dx,0,d.dz):vec(1,0,0);
    const z=cross(x,norm).normalize();x=cross(norm,z);
    item.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,norm,z));
    item.scale.set(afloat?d.r:next.x,afloat?d.r:next.y,afloat?d.r:next.z);
    item.visible=true;item.position.copy(centre);item.updateMatrix();
    item.userData.bead=d;
    u.toLeaf.value.setFromMatrix4(item.matrix);
    u.toBall.value.copy(u.toLeaf.value).invert();
    u.fluidCentre.value.copy(centre);u.seating.value=+!afloat;
    // Keep the settled cap watertight even where the blade twists at its edge.
    if(!afloat){
      const rad=Math.sqrt(1-cap*cap);
      for(let j=0;j<seats;j++){
        const a=j*TAU/seats;
        const p=plus(plus(base,x,rad*next.x*cos(a)),z,rad*next.z*sin(a));
        const s=clip(fromX(p.x),0,1);
        const delta=leaf.height(s,p.z)-p.y;
        u.hem.value[j]=clip((delta*norm.y-.0014)/next.y,-.333,.191)
      }
    }
    return {d,item,base,n:norm,position:centre.clone(),foot:next.foot,top:plus(centre,norm,item.scale.y)}
  }
  function update(dt=0){
    drops.step(dt,vec(0,-1,0).applyQuaternion(root.quaternion.clone().invert()));
    shown.length=0;
    let n=0;
    for(const d of [...drops.list].sort((a,b)=>b.r-a.r)){
      let entry=pool[n];
      if(!entry){entry=make();pool.push(entry)}
      const steady=entry.key===d&&!d.air&&d.y===0&&d.dx===0&&d.dz===0&&
        entry.r===d.r&&d.x===entry.x&&d.z===entry.z&&entry.still;
      if(!steady){
        entry.current=contact(entry,d);
        entry.key=d;entry.r=d.r;entry.x=d.x;entry.z=d.z;
        entry.still=!(d.air||d.y>0||d.impact&&d.life<1.36)
      }
      entry.item.visible=true;
      shown.push(entry.current);n++
    }
    for(let i=n;i<pool.length;i++)pool[i].item.visible=false;
    n=0;
    for(const f of shown){
      if(f.d.air||f.d.y>0)continue;
      if(n>=materials.drops.length)break;
      materials.drops[n++].set(f.base.x,f.base.y,f.base.z,f.foot)
    }
    for(;n<materials.drops.length;n++)materials.drops[n].set(0,0,0,0);
    return shown.find(({d})=>!d.air&&d.y===0)||shown[0]
  }
  function observe(p){
    eye.copy(p).applyMatrix4(root.matrixWorld.clone().invert())
  }
  function dispose(){for(const q of models){q.fixed.dispose();q.free.dispose()}}
  return {drops,pool,shown,update,observe,dispose}
}
