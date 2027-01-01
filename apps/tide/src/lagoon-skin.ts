import * as T from 'three'
export const sunlight=new T.Vector3(-.346,.702,-.644).normalize()
const vert=`
attribute vec3 pigment;
attribute vec4 tag;
uniform float time;
varying vec3 p,n,base;
varying vec4 mark;
void main(){
 mark=tag;p=position;base=pigment;
 float j=tag.z;
 n=normal;
 if(j>0.){
  float ripple=time*1.716+1.6*p.x+.92*p.z;
  float a=sin(ripple)+.51*sin(.86*time-3.3*p.z)+.16*sin(7.1*p.x+4.*p.z-time*3.71);
  float b=cos(1.243*time+p.z*3.+.56*p.x)+.32*cos(ripple*2.3);
  p+=vec3(.051*a,-.012*a*a,.026*b)*j;
  n.y-=.41*j*(a*n.x+.35*b*n.z);
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`
const frag=`
varying vec3 p,n,base;
varying vec4 mark;
uniform sampler2D grain;
uniform vec3 sun;

vec4 tri(vec3 v,vec3 w){
 return texture2D(grain,v.xy)*w.z+texture2D(grain,v.xz)*w.y+texture2D(grain,v.zy)*w.x;
}
vec3 safe(vec3 a){return a*inversesqrt(max(.00001,dot(a,a)));}
void main(){
 vec3 nv=safe(n),v=safe(cameraPosition-p);
 if(dot(v,nv)<0.)nv=-nv;
 int k=int(mark.x+.5);
 float ao=mark.y,t=mark.w;
 vec3 c=base;
 vec3 w=nv*nv;w=w*w;
 w/=max(dot(w,vec3(1.)),.0001);
 float grit=0.,velvet=0.,gloss=0.,rough=0.;
 if(k==0){
  vec2 q=p.xz;
  vec4 a=texture2D(grain,q*.22);
  vec4 b=texture2D(grain,q*1.61);
  vec4 s=texture2D(grain,q*2.83);
  float r=q.y*.144+.021*sin(3.*q.x+2.361*q.y)+.038*sin(q.x*1.63-q.y)+.006*sin(q.y*4.1-6.4*q.x);
  float ridge=cos(169.646*r+.74*a.r);
  float stripe=sin(169.646*r+.74*a.r);
  float fleck=smoothstep(.65,.89,b.r)*(1.-smoothstep(.08,.28,b.b));
  c=mix(c,vec3(.39,.317,.274),fleck*.77);
  c*=.986+.098*ridge+.049*stripe+.225*(a.r-.5)+.22*(b.r-.5)+.243*(s.g-.5);
  c+=.19*vec3(1.,.97,.82)*smoothstep(.795,.91,b.g);
  nv=safe(nv+vec3(.264*(b.g-.5),.5,.221*ridge+.21*(s.g-.5)));
  gloss=.06;rough=.014*ridge+.0029*(b.g-.5);
 }else{
  vec4 a=tri(p*.61,w),b=tri(p*2.67,w);
  float e=a.r-.55;
  if(k==1){
   // Ledges of broken coralline limestone. Iron, algae and calcareous crust
   // prefer different exposures. The sand line stays darker than the crown.
   vec4 s=tri(p*.166,w);
   float band=sin(29.*p.y+2.1*p.x+5.1*e+6.*s.r);
   float moss=smoothstep(.41,.73,s.r+.27*e+.112*nv.y-.09*b.r);
   c=mix(c,vec3(.44,.542,.264),moss*.88);
   c=mix(c,vec3(.67,.307,.424),smoothstep(.61,.788,a.r+.17*(s.g-.5)+.065*band));
   c=mix(c,vec3(.962,.806,.659),smoothstep(.801,.911,b.r-.04*band)*.69);
   float cut=1.-smoothstep(.06,.218,a.a);
   c*=.905+.41*e+.381*(b.r-.5)+.19*(s.g-.5)+.041*band-.218*cut+.174*(s.b-.5);
   c*=.799+.201*smoothstep(.017,.56,p.y);
   grit=.29;rough=.066*e-.0067*cut+.017*(b.r-.5);
  }else if(k==2){
   // Serpentine ridges on the massive colonies.
   vec3 warped=p+.0092*sin(74.*p.zxy+2.*sin(41.*p))+.054*vec3(e,a.r,b.r*.2);
   vec4 q=tri(1.628*warped,w);
   float rib=smoothstep(.034,.318,q.a)*(1.-smoothstep(.382,.912,q.a));
   float line=smoothstep(.043,.33,q.a);
   float close=1.-smoothstep(.083,.347,fwidth(q.b));
   float stria=cos(64.*q.b)*close;
   c*=.714+.196*line+.25*rib+.28*e+.126*stria;
   c+=vec3(.146,.117,.078)*rib;
   grit=.104;velvet=.069;
   rough=.0052*rib+.003*line+.0196*e;
  }else if(k==3||k==4||k==10){
   vec4 q=tri(p*(k==4?4.91:3.71),w);
   float mouth=1.-smoothstep(.02,.39,q.b);
   float coral=smoothstep(.189,.48,q.b)*(1.-smoothstep(.48,.69,q.b));
   c*=1.+.29*e+.138*(q.g-.5)-.482*mouth+.145*coral;
   c+=t*vec3(.22,.168,.13)*coral;
   grit=.146;velvet=.04+.065*abs(t);gloss=.211;
   rough=-.0034*mouth+.0028*coral+.015*e;
   if(k==3){
    float edge=smoothstep(.742,.998,abs(t));
    if(t<.0)c*=vec3(.91,.786,.764)*(.886+.114*sin(p.x*204.+sin(p.z*41.)+12.*abs(t)));
    else c*=1.+.082*sin(t*79.+6.*e);
    c=mix(c,vec3(1.,.878,.691),.251*edge);
   }
  }else if(k==5){
   c*=1.04+.21*e-.33*(1.-smoothstep(.071,.263,b.b));
   c*=vec3(1.18,1.,.92);
   velvet=.33;gloss=.225;
  }else if(k==6){
   vec4 q=tri(4.14*p,w);
   float pore=1.-smoothstep(.046,.276,q.b);
   c*=.882+.26*b.r-.576*pore+.11*cos(p.y*133.+10.*a.r);
   grit=.271;velvet=.051;gloss=.277;rough=.026*e-.004*pore;
  }else if(k==7){
   c*=1.+.246*(b.r-.5)+.027*cos(471.*p.y);
   c*=vec3(1.067,.922,.881);
   velvet=.234+.161*t;gloss=.66;
  }else if(k==8){
   c*=1.+.211*e-.274*abs(sin(6.283*t))+.081*cos(22.*t);
   velvet=.298;gloss=.231;
  }else if(k==11){
   c*=.797+.207*e+.126*cos(187.*t+3.*b.r);
   velvet=.121;gloss=.372;
  }else{
   c*=1.+.156*(b.g-.5)-.228*abs(cos(26.*t));gloss=.314;
  }
  nv=safe(nv+grit*(vec3(b.r,a.g,b.g)-.5));
 }
 vec3 dp=dFdx(p),dq=dFdy(p);
 vec3 dr=cross(dq,nv),ds=cross(nv,dp);
 float den=dot(dp,dr);
 vec3 grad=sign(den)*(dFdx(rough)*dr+dFdy(rough)*ds);
 nv=safe(nv-.619*grad/max(abs(den),.000001));
 float cosL=dot(nv,sun),face=max(0.,dot(v,nv));
 float diff=mix(.23+.07*nv.y,.987,smoothstep(-.44,.976,cosL));
 diff=.452+.637*diff;
 float edge=pow(1.-min(face,1.),2.8);
 vec3 halfV=safe(sun+v);
 float spec=pow(max(.001,dot(nv,halfV)),32.)*gloss;
 vec3 lit=c*diff*vec3(1.019,.996,1.)+max(.0,.799-diff)*c.bgr*vec3(.04,.16,.217);
 lit+=velvet*(.414+edge)*vec3(c.r+.126,c.g+.178,c.b+.144);
 lit+=gloss*edge*vec3(.41,.434,.402)+vec3(.84,.94,.82)*spec;
 if(k>=2)lit+=c*vec3(.19,.069,.076)*max(0.,.68*face-nv.y*.23);
 lit*=ao;
 gl_FragColor=vec4(lit,1.);
}`
export function hide(grain:T.Texture,time:{value:number}){
 return new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms:{grain:{value:grain},time,sun:{value:sunlight}},side:T.DoubleSide})
}
