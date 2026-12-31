import * as T from 'three';
import {vec,mesh,max,sin,cos} from '../burrow/form.js';
import {detail} from './network.js';
import probe from './shore.webp';

// The bright strip faces the same real-time 3D cape as the portal. Away
// from the water there is filtered light and an out-of-focus tree canopy.
export const states={
  day:{name:'晴昼',plate:0,key:0xffecc0,sky:0xc1e0ff,ground:0xacc762,intensity:3.24,ambient:1.16,
    h:.704,a:-.63,skyLine:0xffffdf,blue:0x499ccc,sea:0x3b9b99,grove:0x538e38,lamp:0xffe7a7,env:1.027},
  dusk:{name:'落日',plate:1,key:0xffbe70,sky:0xacb8fe,ground:0xd48c48,intensity:4.31,ambient:.92,
    h:.098,a:-.431,skyLine:0xffbe93,blue:0x564583,sea:0x4a6c8d,grove:0x697c32,lamp:0xffb451,env:1.286},
  rain:{name:'雨歇',plate:2,key:0xd7fcff,sky:0x8ec4ff,ground:0x7ca75f,intensity:1.49,ambient:1.35,
    h:.31,a:-.28,skyLine:0x82a9b4,blue:0x143669,sea:0x336381,grove:0x346e51,lamp:0x9ad4ff,env:1},
  night:{name:'月下',plate:3,key:0x7daaff,sky:0x698cda,ground:0x6c667c,intensity:2.974,ambient:.616,
    h:.163,a:-.409,skyLine:0x366e9a,blue:0x13214a,sea:0x0e395b,grove:0x154f53,lamp:0xe5f4ff,env:.743}
};
export const environs=/* glsl */ `
uniform vec3 foilSun,foilSunColor,foilHorizon,foilBlue,foilWater,foilWood,foilLight,foilKey;
uniform float foilEv,foilPlate,foilTime,foilReady;
uniform sampler2D foilHarbor,foilGrain;
float clamp1(float x){return clamp(x,0.,1.);}
float roundNo(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return texture2D(foilGrain,(i+u+.5)/384.).r;
}
float grove(vec2 p) {
  float value=roundNo(p)*.516+roundNo(p*2.19)*.269;
  return value+roundNo(p*4.32+.79)*.145+roundNo(p*8.43-.76)*.07;
}
vec3 coast(vec3 r,float soft){
  float horizon=smoothstep(-.058,.081,r.y);
  float light=clamp1(dot(r,foilSun));
  float golden=pow(light,12.);
  vec3 pale=mix(foilHorizon,foilBlue,smoothstep(-.072,.67,r.y));
  float edge=pow(1.-clamp1(-r.y),3.);
  vec3 water=mix(foilWater*.46,foilWater,edge);
  vec3 farView=mix(water,pale,horizon)+foilSunColor*(.339*golden+.83*pow(light,78.));
  vec2 p=vec2(atan(r.x,-r.z),asin(clamp(r.y,-1.,1.)));
  float b=grove(p*vec2(3.81,4.87)+sin(foilTime*.714+p.y)*.017);
  float canopy=smoothstep(.489,.982,max(abs(p.x),-(p.y+.014)*1.72));
  float screen=smoothstep(.193,.706,b+.651*canopy-.515);
  float windowLight=pow(max(.0,b-.114),2.71)*2.9;
  vec3 branches=foilWood*(.21+windowLight);
  vec3 woods=branches*.38+vec3(0.,.005,.006)+foilWater*.153*roundNo(p*5.79);
  farView=mix(farView,woods,screen);
  float a=clamp1(1.-abs(p.x)*.52);
  if(r.z<-.55){
    vec2 angle=r.xy/(-r.z);
    vec2 uv=vec2(.5+angle.x/1.92,.5-angle.y/1.2);
    float cover=(1.-smoothstep(.343,.495,max(abs(uv.x-.5),abs(uv.y-.5))))*foilReady;
    vec2 pos=vec2(uv.x,(clamp(uv.y,.03,.97)+foilPlate)*.25);
    vec3 coastLine=textureLod(foilHarbor,pos,soft).rgb;
    // Pull a little extra radiance out of the white sail and lamp.
    coastLine=coastLine*(.89+.58*foilEv)+foilSunColor*pow(clamp1(coastLine.r),5.)*1.534;
    farView=mix(farView,coastLine,cover);
  }
  farView+=foilSunColor*(.085*golden+.277*pow(light,127.))+foilLight*(3.632*pow(light,1628.)+6.9*pow(light,11365.));
  return farView;
}
`;
const skyVert=/* glsl */ `
 varying vec3 ray;
 void main(){
   ray=position;
   gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
 }
`;
const skyFrag=/* glsl */ `
  ${environs}
  varying vec3 ray;
  float disk(vec2 p,float radius){
    vec2 h=floor(p);
    vec4 mark=textureLod(foilGrain,(h+.5)/384.,0.);
    vec2 uv=fract(p)-.5-.553*(mark.xy-.5);
    float size=radius*(.46+.54*mark.z);
    float d=length(uv)/size;
    return (1.-smoothstep(.76,1.08,d))*(.707+.14*d*d)*smoothstep(.866,.993,mark.w)*
      (.814+.186*sin(foilTime*1.21+17.*mark.z));
  }
  void main(){
    vec3 v=normalize(ray);
    vec2 angular=vec2(atan(v.x,-v.z),asin(clamp(v.y,-1.,1.)));
    vec2 scatter=angular+vec2(.013,.023)*sin(foilTime*.414+angular.yx);
    float soft=3.24;
    vec3 horizon=coast(v,soft);
    float d1=disk(scatter*9.81,.337);
    float d2=disk(scatter*13.16-17.,.317);
    float d3=disk(scatter*23.46+32.,.245);
    float d4=disk(scatter*4.451+21.,.36);
    float mask=smoothstep(.245,.897,max(abs(angular.x),-angular.y*1.89));
    float stars=.105+mask*.519;
    float shade=roundNo(scatter*6.579);
    float fire=pow(clamp1(dot(v,foilSun)),26.);
    horizon+=foilLight*(d1*.52+d2*.364+d3*.856+d4*.29)*stars*(.58+fire+.63*shade);
    horizon+=foilWood*(.148*shade+.124*d4)*mask;
    gl_FragColor=vec4(horizon,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
export function sunlight(scene,renderer,lean,invalidate){
  const key=new T.DirectionalLight(0xffffff,1),side=new T.DirectionalLight(0xe2faff,1);
  const sky=new T.HemisphereLight(0xabbfff,0x879356,1);
  key.castShadow=true;
  key.shadow.mapSize.setScalar(lean?1024:2048);
  key.shadow.bias=-.000129;key.shadow.normalBias=.00461;key.shadow.radius=1.87;
  Object.assign(key.shadow.camera,{left:-5.213,right:5.213,bottom:-5.213,top:5.213,near:.27,far:25});
  key.shadow.camera.updateProjectionMatrix();scene.add(key,side,sky);
  const grain=detail();
  const u={};
  for(const field of ['Sun','Key'])u['foil'+field]={value:vec()};
  for(const field of ['SunColor','Horizon','Blue','Water','Wood','Light'])u['foil'+field]={value:new T.Color()};
  for(const field of ['Ev','Plate','Time','Ready'])u['foil'+field]={value:0};
  u.foilGrain={value:grain};
  let removed=false;
  const ready=new Promise(resolve=>{
    const scan=new T.TextureLoader().load(probe,()=>{
      if(!removed){u.foilReady.value=1;invalidate?.()}
      resolve(!removed)
    },undefined,()=>resolve(false));
    scan.flipY=false;scan.colorSpace=T.SRGBColorSpace;
    u.foilHarbor={value:scan}
  });
  const box=mesh(scene,new T.BoxGeometry(2,2,2),new T.ShaderMaterial({
    uniforms:u,vertexShader:skyVert,fragmentShader:skyFrag,side:T.BackSide,depthWrite:false
  }),false,false);
  box.renderOrder=10;box.frustumCulled=false;
  function show(name,t,gain=1){
    const s=states[name]||states.day;
    const {a,h}=s;
    u.foilSun.value.set(sin(a)*cos(h),sin(h),-cos(a)*cos(h));
    const height=max(.346,h);
    u.foilKey.value.set(sin(a)*cos(height),sin(height),-cos(a)*cos(height));
    u.foilSunColor.value.set(s.key);u.foilLight.value.set(s.lamp);u.foilHorizon.value.set(s.skyLine);
    u.foilWater.value.set(s.sea);u.foilBlue.value.set(s.blue);u.foilWood.value.set(s.grove);
    u.foilTime.value=t;u.foilPlate.value=s.plate;u.foilEv.value=s.env;
    key.intensity=s.intensity;key.position.copy(u.foilKey.value).setLength(11);key.color.set(s.key);
    side.position.set(3.41,3.4,4.816);
    side.color.set(s.plate===3?0xffa759:0xfff4cd);
    side.intensity=[1.024,.716,.842,.549][s.plate];
    sky.color.set(s.sky);sky.groundColor.set(s.ground);sky.intensity=s.ambient;
    renderer.toneMappingExposure=gain
  }
  show('day',0);
  return {u,key,show,ready,dispose(){
    removed=true;
    key.shadow.dispose();grain.dispose();u.foilHarbor.value.dispose()
  }}
}

// A few openings among the leaves against a pale sky. This radiance map
// makes a broad, broken reflection on the thorax, the shiny face and the
// dark rim of an eye. Its intensity follows the selected weather.
export function reflections(scene,renderer,lean){
  const w=lean?192:384,h=w/2;
  const raw=new Float32Array(w*h*4),v=vec(),t=new T.Color();
  const through=[
    [-.68,.57,.545,.098,6.68,0xf4f8ff],[.41,.91,.1,.24,2.01,0xffefbc],
    [.75,.49,.46,.097,4.49,0xd8efff],[-.29,.57,-.77,.14,3.31,0xffb978],
    [.16,.21,.967,.067,2.96,0xeafcff],[-.89,.234,-.38,.104,2.06,0xe2eff9],
    [.615,.748,-.54,.154,3.09,0xfffabc],[-.587,-.329,.745,.207,1.36,0xe7c58f],
    [.769,-.15,-.61,.156,1.48,0x9abbe1]
  ].map(([x,y,z,d,g,c])=>({p:vec(x,y,z).normalize(),d,glow:new T.Color(c).multiplyScalar(g)}));
  const sky=new T.Color(0x95d1f9),below=new T.Color(0x9db15f);
  for(let j=0;j<h;j++){
    const b=Math.PI*((j+.5)/h-.5);
    for(let i=0;i<w;i++){
      const a=Math.PI*2*((i+.5)/w-.5);
      v.set(cos(a)*cos(b),sin(b),sin(a)*cos(b));
      t.copy(below).lerp(sky,.5+.5*v.y).multiplyScalar(.219+.109*v.y);
      for(const {p,d,glow} of through){
        const s=v.dot(p);
        if(s<.81)continue;
        const k=(1-s)/(d*d);
        if(k<.41+.114*sin(8*a+sin(21*b*2.3))*cos(30*b)){
          t.add(glow)
        }
      }
      const k=4*(j*w+i);
      raw[k]=t.r;raw[k+1]=t.g;raw[k+2]=t.b;raw[k+3]=1
    }
  }
  const hd=new T.DataTexture(raw,w,h,T.RGBAFormat,T.FloatType);
  hd.mapping=T.EquirectangularReflectionMapping;hd.needsUpdate=true;hd.colorSpace=T.LinearSRGBColorSpace;
  const gen=new T.PMREMGenerator(renderer);
  const env=gen.fromEquirectangular(hd);
  gen.dispose();hd.dispose();
  scene.environment=env.texture;
  return env
}
