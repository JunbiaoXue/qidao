import * as T from 'three';
import {vec,mesh,group,sheet,geometry,cross,plus,diff,random,rgb,sin,cos,PI,TAU,mix,sat,clip,sqrt,smooth,abs,floor,min,max,hypot} from './form.js';
const jitter=random(2881);
const grid=Float32Array.from({length:65536},()=>jitter()*2-1);
export function noise(x,y,period=256){
  const u=floor(x),v=floor(y),f=smooth(0,1,x-u),g=smooth(0,1,y-v),mask=period-1;
  const a=u&mask,b=(u+1)&mask,c=(v&mask)*256,d=((v+1)&mask)*256;
  return mix(mix(grid[a+c],grid[b+c],f),mix(grid[a+d],grid[b+d],f),g)
}
export function fine(x,y){
  return noise(x,y)*.629+noise(y*2.7,x*2.7)*.267+noise(x*6.3,y*6.3)*.123+noise(y*17.7,x*17.7)*.068
}
function silt(lean){
  const W=lean?256:512,data=new Uint8Array(W*W*4),rng=random(7835);
  for(let y=0;y<W;y++){
    for(let x=0;x<W;x++){
      const u=x/W,v=y/W;
      const i=4*(x+y*W);
      const l=noise(16*u,16*v,16);
      const a=noise(u*32+l*.816,v*32,32);
      const b=noise(u*64,v*64+.551*a,64);
      const c=noise(128*u+l,128*v+.44*a,128);
      const d=noise(256*u,256*v,256);
      const rr=rng();
      const mineral=sat(.46+.197*l+.184*a+.199*b+.208*c+.169*d+rr*.118);
      const loam=1-Math.pow(1-mineral,1.44);
      const grain=rr**10*49+(rng()-.5)*11;
      const h=clip(49+182*loam+grain,4,255);
      data[i]=min(255,h+5*l);
      data[i+1]=min(255,h+9*b);
      data[i+2]=min(255,h+10*a);
      data[i+3]=255
    }
  }
  const t=new T.DataTexture(data,W,W,T.RGBAFormat);
  t.wrapS=t.wrapT=T.RepeatWrapping;
  t.generateMipmaps=true;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
  t.anisotropy=4;
  t.needsUpdate=true;return t
}
// Every mineral and root uses the same decay into the unlit earth. The
// chamber has no overhead opening. Light in the foreground comes from our lens.
const projected=/* glsl */ `
varying vec3 vCrust;
uniform vec3 colony;
uniform vec4 keeper;
uniform sampler2D pocket;
uniform vec4 attendant;
`;
const lowerLip=/* glsl */ `
  vec4 dew=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  dew=instanceMatrix*dew;
  #endif
  vCrust=(modelMatrix*dew).xyz;
  // Rake the near edge of the cutaway back as a low camera approaches.
  // This happens outside the pocket containing the queen and her clutch.
  float farEye=length(cameraPosition.xz);
  float lensDrop=dot(cameraPosition.xz/max(.001,farEye),vCrust.xz*vec2(.103,.131));
  lensDrop=3.32*smoothstep(.535,.915,lensDrop)*smoothstep(4.3,9.,farEye)
          *(1.-smoothstep(.18,.567,cameraPosition.y/max(.001,farEye)));
  // Raise the camera through an opening in the near bank even on a macro
  // pass. Move each loose crumb as a whole, including its leading facets.
  vec3 anchor=vCrust;
  #ifdef USE_INSTANCING
    anchor=(modelMatrix*instanceMatrix[3]).xyz;
  #endif
  float reach=min(3.4,workingDistance);
  float passage=1.-smoothstep(.29*reach,.855*reach,distance(cameraPosition,anchor));
  lensDrop+=passage*1.83;
  mvPosition.xyz-=mat3(viewMatrix)*vec3(0.,lensDrop,0.);
  gl_Position=projectionMatrix*mvPosition;
`;
const pigment=/* glsl */ `
  vec3 k=vCrust-colony;
  vec3 rel=vCrust-keeper.xyz;
  vec2 q=k.xz*vec2(.103,.13);
  float drop=smoothstep(.308,1.03,length(q)+.019*max(0.,k.y-2.));
  float high=1.0-smoothstep(3.55,6.81,k.y);
  float pool=1.0-0.31*drop;
  float back=.13+.87*(1.-drop*.92)*high;
  // Broad, diffuse contact shadow beneath the body, independent of the
  // directional occlusion of each leg. Final near contacts use true depth.
  vec2 p=rel.xz/keeper.w;
  float torso=clamp(p.x,-3.35,1.86);
  float d=length(vec2(p.x-torso,p.y));
  float contact=exp(-1.17*d*d)*(.61+.153*smoothstep(1.2,3.44,-p.x));
  contact*=1.-smoothstep(.25,1.26,rel.y);
  outgoingLight*=pool*back*(1.-contact);
  vec2 off=vCrust.xz-attendant.xy;
  vec2 dir=vec2(cos(attendant.z),sin(attendant.z));
  float workerSpace=length(off-clamp(dot(off,dir),-1.58,.94)*dir)/.522;
  outgoingLight*=1.-.615*exp(-workerSpace*workerSpace)*attendant.w;
  vec2 clutchUV=(vCrust.xz-vec2(2.6,-5.))/vec2(6.,10.);
  if (clutchUV.x>0.&&clutchUV.x<1.&&clutchUV.y>0.&&clutchUV.y<1.) {
    float seat=texture2D(pocket,clutchUV).r;
    outgoingLight*=vec3(sqrt(seat)*.23+seat*.77,seat,seat);
  }
`;
function scatterMaterial(config,common){
  const material=new T.MeshStandardMaterial({...config});
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,common);
    shader.vertexShader='uniform float workingDistance; varying vec3 vCrust;\n'+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\n'+lowerLip);
    shader.fragmentShader=projected+shader.fragmentShader.replace('#include <opaque_fragment>',pigment+'\n#include <opaque_fragment>');
  };
  material.customProgramCacheKey=()=> 'burrow-earth-01';
  return material
}
export function soil(lean,view,sharing=false){
  const room=view?.rooms?.find(r=>r.id===view.queen?.room);
  const id=room?.id||1;
  const damp=clip(room?.humidity??.42,.036,.98);
  const seed=13391+id*473;
  const attended=view?.ants?.some(a=>a.alive&&a.room===room?.id&&a.stage==='worker');
  const aisle=(x,z)=>sharing?1-smooth(1.812,2.624,hypot(x-clip(x,1.87,6.592),z)):attended?1-smooth(1.596,2.741,hypot(x-clip(x,-4.537,1.316),z+4.569)):0;
  const r=random(seed),a=.766+r()*.456,t=15+r()*88;
  const pocket=new T.DataTexture(new Uint8Array([255]),1,1,T.RedFormat);pocket.needsUpdate=true;
  const common={workingDistance:{value:1},colony:{value:vec()},keeper:{value:new T.Vector4(0,0,0,1)},attendant:{value:new T.Vector4(0,0,0,0)},pocket:{value:pocket}};
  const height=(x,z)=>{
    const g=smooth(.389,.92,hypot(x/10.41,z/8.35))*(1-.875*aisle(x,z));
    return -.024+.022*fine(1.61*x,2.23*z+t)+.035*noise(x*.478,z*.67+t)+.019*noise(z*4.68,x*4.68)+
      .012*sin(x*1.96+z)*sin(z*2.4)+g*(.412+.416*fine(x*.8,z*.813)+.232*noise(x*4,z*4))+.706*g*g
  };
  const tex=silt(lean);
  const soilTone=rgb(0x906047),ochre=rgb(0xb8885a),slate=rgb(0x654435),umber=rgb(0x452e20);
  function tint(p){
    const {x,y,z}=p;
    const cha=fine(x*1.278+z*.746,y*2.13+t+z*1.768);
    const och=fine(x*3.1+y*1.97,z*2.046+19+y*4.032);
    const layer=noise(.661*x+.173*z,t+1.9*y+cha);
    const value=noise(y*.7+z*.5,x*.516+t);
    const c=soilTone.clone().lerp(ochre,sat(.211+.526*layer)).lerp(slate,sat(.135+.71*value));
    c.lerp(umber,smooth(.56,.961,och)*.58);
    return c.multiplyScalar(.87+.372*cha+.404*och+.115*value-.158*damp)
  }
  // A scalloped cavity with an undercut and a seam at the back of the room.
  const scallop=(az,h)=>{
    const x=cos(az),z=sin(az);
    const p=.136*noise(2.634*x+2.13*h,t+z*2.947+h*.6)+.042*fine(x*8+4*h,z*7-4*h+t);
    const k=.814+.151*sin(PI*h**.548)+.036*sin(5*az+1.8*h)+p*.519;
    const tx=x*10.51*k, tz=z*8.422*k;
    const y=-.133+7.732*h**1.159+.201*sin(az*4+h)*smooth(0,.27,h)+.36*noise(7*x+8*h,t+7*z+5*h);
    return vec(tx,y,tz)
  }
  const n=lean?108:195,m=lean?96:147;
  // A height query between vertices must refer to the same two triangles
  // drawn by ground(). Small eggs rest on them to within a grain of sand.
  const surface=(x,z)=>{
    const u=(x+12)*n/24,v=(z+10)*m/20;
    const i=floor(u),j=floor(v),a=u-i,b=v-j;
    const point=(r,c)=>height(r*24/n-12,c*20/m-10);
    const d=point(i+1,j),e=point(i,j+1);
    return a+b<1?(1-a-b)*point(i,j)+a*d+b*e:
      (a+b-1)*point(i+1,j+1)+(1-b)*d+(1-a)*e
  };
  return {height,surface,tint,aisle,scallop,material:config=>scatterMaterial(config,common),tex,common,damp,seed,lean,room}
}
export function ground(scene,f){
  const {height,tint,scallop,tex,lean}=f;
  const root=group(scene);
  const map=f.material({map:tex,bumpMap:tex,bumpScale:.053,roughness:.937,vertexColors:true});
  const n=lean?108:195,m=lean?96:147;
  mesh(root,sheet(n,m,(u,v)=>{
    const x=u*24-12,z=v*20-10;
    return vec(x,height(x,z),z)
  },{tint:(u,v,p)=>tint(p),tex:(u,v)=>[u*7.3,v*6.534]}),map,false);
  const side=f.material({map:tex,bumpMap:tex,bumpScale:.094,roughness:.897,vertexColors:true});
  // Opposite winding to a convex cylinder; only the interior face is visible.
  mesh(root,sheet(lean?123:273,lean?35:68,(u,v)=>scallop(TAU*u,v),{
    flip:true,tint:(_,v,p)=>tint(p).multiplyScalar(.926-.216*v),tex:(u,v)=>[u*16.56,v*2.71]
  }),side,false);
  return root
}
