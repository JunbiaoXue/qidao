/* Palette values are artist-space sRGB. Shadow and reflection targets are
 * linear data surfaces, written and read with no additional colour transform. */
import * as T from 'three';
import {clamp,dice,sin,cos,TAU,PI,floor,rgb} from './stone.js';
import {focus} from './lantern.js';
export const skies={
  day:{high:0x1f6895,rim:0xffefd4,sun:0xfff2be,key:0xfffaed,fill:0x9db5c9,
    sea:0x125162,shoal:0x36b1a5,angle:-.63,height:.693,lamps:.05,cloud:.37,night:0,rain:0},
  dusk:{high:0x263560,rim:0xfbb177,sun:0xffdf91,key:0xffc476,fill:0x8b8bb1,
    sea:0x274860,shoal:0x569385,angle:-.431,height:.098,lamps:.77,cloud:.468,night:0,rain:0},
  night:{high:0x060f28,rim:0x447696,sun:0xd8f3ff,key:0x83c9ed,fill:0x4c6485,
    sea:0x052339,shoal:0x15595c,angle:-.409,height:.163,lamps:1,cloud:.236,night:1,rain:0},
  rain:{high:0x18273e,rim:0x8298ab,sun:0xd8eaf4,key:0xa3b4cc,fill:0x74879a,
    sea:0x1c3542,shoal:0x3f7476,angle:-.28,height:.31,lamps:.96,cloud:.79,night:.53,rain:1}
};
function noiseTile(){
  const s=256,pixels=new Uint8Array(s*s*4),rng=dice(52132544);
  for(let i=0;i<pixels.length;i++)pixels[i]=floor(256*rng());
  const t=new T.DataTexture(pixels,s,s,T.RGBAFormat,T.UnsignedByteType);
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipMapLinearFilter;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.needsUpdate=true;
  return t;
}
const names=['high','rim','sun','key','fill','sea','shoal'];
const parameters=['height','angle','lamps','cloud','night','rain'];
export function illumination(initial){
  let settings={};const U={},current={};
  for(const name of names){
    current[name]=new T.Vector3();
    U['u'+name]={value:current[name]};
  }
  for(const name of parameters)U['u'+name]={value:0};
  for(const [name,value] of Object.entries({noise:noiseTile(),clock:0,source:new T.Vector3(),
    light:new T.Vector3(),focus:new T.Vector3(...focus),beam:new T.Vector3(),shade:new T.Matrix4(),
    shadow:null,reflect:new T.Matrix4(),mirror:null,depth:null,bounce:0,shadowTexel:1/1536,
    square:new T.Vector2(),tide:0,blink:1}))U['u'+name]={value};
  function choose(k){
    const s=skies[k]||skies.dusk;
    settings={...s};
    for(const name of names)settings[name]=new T.Vector3(...rgb(s[name])).multiplyScalar(1/255);
  }
  function advance(t,k=1){
    for(const n of names)current[n].lerp(settings[n],k);
    for(const n of parameters)U['u'+n].value+=k*(settings[n]-U['u'+n].value);
    const a=U.uangle.value,h=U.uheight.value;
    U.usource.value.set(sin(a)*cos(h),sin(h),-cos(a)*cos(h));
    // Raise the lighting rig a little for readable terrain at low sun.
    const height=Math.max(h,.343)+.061*U.unight.value;
    U.ulight.value.set(sin(a),Math.tan(height),-cos(a)).normalize();
    U.uclock.value=t;
    const sweep=t*TAU/13.7-.525;
    U.ubeam.value.set(sin(sweep),-.039,cos(sweep)).normalize();
    U.ublink.value=.97+.024*sin(8*t)+.006*cos(17*t);
    U.utide.value=.062*sin(t*.665)+.034*cos(t*.236);
  }
  choose(initial);advance(0);
  return {U,advance,choose};
}
export const common=/* glsl */ `
uniform vec3 uhigh, urim, usun, ukey, ufill, usea, ushoal;
uniform vec3 usource, ulight, ufocus, ubeam;
uniform float uheight,uangle,ulamps,ucloud,unight,urain,uclock,ubounce,utide,ublink;
uniform sampler2D unoise;
const float PI=3.14159265358979;
float sat(float x){return clamp(x,0.,1.);}
float pow2(float x){return x*x;}
float nraw(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return texture2D(unoise,(i+f+.5)/256.).r;
}
float layers(vec2 p){
  mat2 rot=mat2(.8,.6,-.6,.8);
  float f=.51*nraw(p);
  p=rot*p*2.13+13.5;f+=.257*nraw(p);
  p=rot*p*2.03+41.4;f+=.129*nraw(p);
  p=rot*p*2.126+69.3;f+=.066*nraw(p);
  p=rot*p*2.157+17.2;return f+.038*nraw(p);
}
vec3 air(vec3 ray){
  float forwardSun=sat(dot(ray,usource)*.5+.5);
  float dusk=sat((.37-uheight)*3.98)*(1.-unight);
  vec3 ambient=mix(uhigh,urim,.732+forwardSun*.26);
  ambient+=usun*pow(forwardSun,12.)*(.06*dusk+.038);
  return mix(ambient,urim,.64*urain);
}
float mist(float d){
  return 1.-exp(-max(0.,d-24.)*(.00195+urain*.0058+unight*.00096));
}
// Closest approach of the current viewing ray to a slowly opening cone.
// The ray ends at the visible surface, so a rock, tower wall or pine cuts the beam.
vec3 lantern(vec3 ray,float end){
  vec3 o=cameraPosition-ufocus;
  float c=dot(ray,ubeam),origin=dot(o,ubeam);
  vec3 k=o-ubeam*origin,w=ray-ubeam*c;
  float transverse=max(.0009,dot(w,w));
  float t=clamp(-dot(k,w)/transverse,0.,end);
  float along=origin+c*t;
  float width=1.043+.0605*max(0.,along);
  float dist=length(k+t*w)/width;
  float spread=1.-smoothstep(.333,1.18,dist);
  float endLight=smoothstep(1.46,5.3,along)*(1.-smoothstep(24.,94.,along));
  float occlusion=smoothstep(-.466,width*1.104,end-t);
  float body=spread*endLight*occlusion;
  float depth=clamp(.682*inversesqrt(transverse),.57,1.69);
  float beam=body*depth*(.81+.38*pow(sat(-c),5.));
  vec3 draught=o+ray*min(end,max(0.,-dot(o,ray)));
  float clear=dot(draught,draught);
  float halo=.416*exp(-clear*.245)+.107*exp(-clear*.026);
  float facing=sat(dot(normalize(o),ubeam));
  // On the balcony the observer stands about two metres from the bulb.
  // Only the part of the glow in front of the eye should tint the sky.
  halo*=(.92+1.17*pow(facing,25.))*smoothstep(-.146,.27,-dot(normalize(o),ray));
  float day=.042+ulamps*.88+urain*.11;
  return vec3(1.,.71,.324)*ublink*day*(halo+beam*(.196+.11*unight));
}
vec3 grain(vec3 val){
  vec2 uv=fract(gl_FragCoord.xy/256.);
  return val+(.014-.006*unight)*(texture2D(unoise,uv).g-.5);
}
`;
const stars=/* glsl */ `
float stars(vec2 p,float f){
  vec2 xy=floor(p);
  vec4 s=texture2D(unoise,(xy+.5)/256.);
  vec2 q=(fract(p)-s.xy*.63-.187);
  float len=length(q);
  float width=max(.019,f*.57);
  float a=pow(s.z,24.);
  float glint=.83+.15*sin(uclock*(s.x*2.+1.)+s.w*60.);
  float spike=pow(max(0.,1.-abs(q.x*q.y)*390.),4.)*sat(1.-len*2.5);
  return (exp(-6.*len*len/(width*width+.003))*min(1.,.096/width)+.246*spike*s.w)*a*glint;
}
`;
export const skyVert=/* glsl */ `
varying vec3 dir;
void main(){
  dir=position;
  vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
  gl_Position=p.xyww;
}
`;
export const skyFrag=common+stars+/* glsl */ `
varying vec3 dir;
void main(){
  vec3 d=normalize(dir);
  vec2 plane=d.xz/max(.06,d.y+.119);
  float h=max(d.y,0.);
  float sunDist=length(d-usource);
  float dusk=(1.-unight)*sat((.397-uheight)*3.86);
  float fade=clamp(pow(max(0.,1.-h),3.96+.542*dusk+unight),0.,1.);
  vec3 horizon=air(d);
  vec3 sky=mix(uhigh,horizon,fade);
  sky+=vec3(.156, .035,.027)*dusk*exp(-pow2((d.y-.181)/.16));
  sky+=usun*(.083*exp(-sunDist*3.37)+.11*exp(-sunDist*14.))*(1.-urain);
  // Conformal projection, including at the poles. The old oblique star
  // grid stretched individual points into bars at low grazing angles.
  vec2 fg=d.xz/(1.+h)*184.;
  if(unight>.05){
    float px=max(length(dFdx(fg)),length(dFdy(fg)));
    float g=stars(fg,px*1.18)+stars(fg.yx*1.71+16.,px*1.98)*.669;
    float galaxy=exp(-pow2((d.x*.38+d.z*.25+d.y*.719-.31)*7.9));
    sky+=vec3(.71,.91,1.)*(g+galaxy*.135*layers(plane*4.2))*unight*smoothstep(.026,.27,d.y);
    // A single brief meteor behind the cloud deck, on a great circle.
    float watch=mod(uclock+34.,51.);
    if(watch<1.54&&unight>.84){
      float which=floor((uclock+34.)/51.);
      vec3 start=normalize(vec3(-.709+.122*sin(which*4.),.492+.073*cos(which*3.),-.676));
      vec3 side=normalize(cross(start,vec3(.0,1.,.0)));
      vec3 tangent=normalize(side*.895+cross(start,side)*.426);
      vec3 axis=cross(start,tangent);
      float along=atan(dot(d,tangent),dot(d,start));
      float age=watch-along/.418;
      float span=abs(dot(d,axis)),radius=.00084+min(.0036,px/283.);
      float line=exp(-span*span/(radius*radius))*exp(-max(age,0.)*12.);
      float path=smoothstep(0.,.162,along)*(1.-smoothstep(.33,.517,along));
      sky+=vec3(.68,.95,1.)*line*path*smoothstep(-.007,.005,age)*.851*(1.-urain);
    }
  }
  float rad=.039+.0054*dusk-.0069*unight;
  float disc=1.-smoothstep(rad-.0011,rad+.00058,sunDist);
  float maria=smoothstep(.45,.737,layers(d.xy*90.+d.z*3.4));
  vec3 lamp=mix(vec3(1.,.981,.746),vec3(.957,.991,.935)-vec3(.206,.191,.118)*maria,unight);
  sky=mix(sky,lamp,disc*(1.-urain));
  // Sun catches the upper edge of each cloud bank. Near the horizon
  // the same projected density covers gradually smaller angles.
  vec2 p=plane*vec2(1.276,2.386)+vec2(-uclock*.0087,.07)+.38;
  p+=.089*nraw(p*2.);
  float cloud=layers(p);
  float cut=.798-ucloud*.63;
  float weight=smoothstep(cut,cut+.161,cloud);
  float gold=pow(sat(dot(d,usource)),5.);
  float rim=smoothstep(cut,cut+.066,cloud)*(1.-smoothstep(cut+.03,cut+.122,cloud));
  vec3 base=mix(uhigh,horizon,.424+gold*.273);
  vec3 chalk=mix(vec3(1.,.968,.914),vec3(.9,.516,.369),dusk);
  chalk=mix(chalk,vec3(.316,.405,.565),unight);
  vec3 veil=mix(chalk,base,sat((cloud-cut)*2.816+urain*.47+.072));
  veil+=usun*gold*rim*(.47-.33*unight);
  float clouds=smoothstep(-.062,.085,d.y)*(weight*.867+rim*.413);
  sky=mix(sky,veil,min(1.,clouds)*mix(.97,.83,unight));
  sky+=usun*.056*exp(-sunDist*17.)*(1.-urain);
  sky=mix(sky,lamp,disc*smoothstep(.32,.81,1.-clouds)*(1.-urain));
  gl_FragColor=vec4(grain(mix(horizon,sky,smoothstep(-.018,.039,d.y))+lantern(d,930.)),1.);
}
`;
export const objectVert=/* glsl */ `
attribute vec3 pigment,nature;
varying vec3 P,N,A,F;
uniform float uclock;
uniform float urain;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  vec3 n=normalize(mat3(modelMatrix)*normal);
  vec2 v=p.xz;
  vec2 k=vec2(sin(v.x*.711+v.y*.29+uclock*1.72),cos(p.z*.322-p.y*1.7+uclock*2.42));
  float wind=(.124+.117*urain)*nature.g;
  p.xz+=wind*vec2(.59*k.x+.22*k.y-.63,k.y*.36);
  P=p.xyz;
  N=n;A=pigment;F=nature;
  gl_Position=projectionMatrix*viewMatrix*p;
}
`;
export const shadowFrag=/* glsl */ `
void main(){gl_FragColor=vec4(1.);}
`;
export const visibility=/* glsl */ `
uniform mat4 ushade;
uniform sampler2D ushadow;
uniform float ushadowTexel;
float visibility(vec3 p,float n){
  vec3 r=(ushade*vec4(p,1.)).xyz*.5+.5;
  vec3 m=abs(r-.5);float fade=smoothstep(.437,.497,max(max(m.x,m.y),m.z));
  if(fade>.994)return 1.;
  float d=r.z-.000195-.000417*(1.-n);
  vec2 pixel=vec2(ushadowTexel);
  vec2 uv=r.xy/pixel-.5;
  vec2 f=fract(uv),g=(floor(uv)+.5)*pixel;
  vec4 t=vec4(texture2D(ushadow,g).r,
    texture2D(ushadow,g+pixel*vec2(1.,0.)).r,texture2D(ushadow,g+pixel*vec2(0.,1.)).r,
    texture2D(ushadow,g+pixel).r);
  t=step(vec4(d),t);
  float mask=mix(mix(t.x,t.y,f.x),mix(t.z,t.w,f.x),f.y);
  return mix(mask,1.,fade);
}
`;
export const objectFrag=common+visibility+/* glsl */ `
varying vec3 P,N,A,F;
uniform vec3 upath[10];
void main(){
  if(ubounce>.5&&P.y<utide-.125)discard;
  vec3 n=normalize(N),ray=P-cameraPosition;
  float dist=length(ray);
  ray/=max(.01,dist);
  if(dot(n,ray)>0.)n=-n;
  float ao=clamp(.79+n.y*.21,.34,1.);
  float nl=dot(n,ulight);
  float nL=sat(nl);
  float shade=visibility(P+n*.022,nL);
  float glow=F.x;
  float thin=F.z;
  vec3 light=0.925*ufill*ao+vec3(.073,.058,.04);
  vec3 direct=ukey*(.612*nL+.142+.121*max(0.,n.y));
  direct+=usun*(max(0.,-nl)*thin*.328);
  light+=shade*direct*(1.-urain*.756);
  float g=pow(sat(1.+dot(n,ray)),3.);
  light+=ukey*shade*g*.219;
  vec3 to=ufocus-P;
  float distanceTo=length(to);
  float blade=sat(dot(-normalize(to),ubeam));
  float spill=ulamps*ublink*(.96+.386*pow(blade,18.));
  float spots=spill*(1.26+1.62*sat(dot(n,normalize(to))))/(1.+pow2(distanceTo)*.258);
  if(P.y<14.1){
    float near=100.;
    for(int i=0;i<10;i++){
      vec3 v=P-upath[i];near=min(near,dot(v,v));
    }
    spots+=ulamps*1.214/(1.038+near*1.362);
  }
  light+=spots*vec3(1.,.69,.31);
  vec3 color=A*light;
  // Keep the shadow side cool and reflect a little gold from the windows.
  float rough=nraw(P.xz*3.16+P.y*vec2(5.4,1.22))-.5;
  color*=1.+.067*rough;
  float wet=1.-smoothstep(.0,.96,P.y-utide+rough*.172);
  color*=1.-.331*wet;
  color+=vec3(.55,.76,.913)*wet*(.168*g+.064*nL);
  float gloss=pow(sat(dot(reflect(ray,n),ulight)),9.)*shade;
  color+=urain*(.076*g+.16*gloss)*vec3(.683,.839,.971);
  color+=vec3(.041,.071,.107)*unight*ao;
  // Reserve a roll-off for sunlit linen and pearl-white feathers.
  // The light source and its glow are added after the highlight shoulder.
  vec3 hot=max(color-.691,vec3(0.));
  vec3 shoulder=vec3(.326)*(1.-exp(-hot/.326));
  color+=(shoulder-hot)*smoothstep(.372,.64,uheight);
  color=mix(color,A*(.86+glow*ulamps*.35)+vec3(.031,.024,.021)*ublink,glow);
  color=mix(color,air(ray),mist(dist))+lantern(ray,dist);
  gl_FragColor=vec4(grain(color),1.);
}
`;
