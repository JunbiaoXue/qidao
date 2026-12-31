'use strict';
const U=require('./common.cjs'),{T,scene}=require('./lens.cjs');
const {path,root,rnd,cos,sin,exp,min,max,PI,tau,sqrt,mix,smooth,sat}=U;
const {Surface}=require(path.join(root,'apps/tide/src/fish.ts'));
function anatomy(far){
  const b=new Surface(),r=rnd(7008);
  const detail=far?1:2;
  const rim=(a,v=1)=>.459*(1+(.027*cos(16*a)+.008*cos(32*a))*v**9);
  const d=v=>1.704*v;
  const lift=(a,v)=>.311*cos(d(v))-.021*cos(a*16)*v**6+.006*sin(32*a)*v**10;
  b.grid(128*detail,18*detail,0,(u,v)=>{
    const a=u*tau,w=rim(a,v)*sin(d(v));
    return [w*cos(a),lift(a,v),w*sin(a)]
  });
  b.grid(119*detail,7,1,(u,v)=>{
    const a=u*tau,A=v*tau,w=sin(d(1))*rim(a)+.0066*cos(A);
    return [w*cos(a),lift(a,1)+.0084*sin(A),w*sin(a)]
  });
  for(let j=0;j<4;j++){
    const q=j*PI*.5+.24;
    const point=(x,y,z)=>[x*cos(q)-z*sin(q),y,x*sin(q)+z*cos(q)];
    // Four horseshoe-like loops and as many rippled oral arms.
    b.grid(27*detail,6*detail,2,(u,v)=>{
      const a=(u-.5)*1.59*PI,A=tau*v;
      const taper=.115+.885*smooth(sin(PI*u),0,.29);
      const f=.087+taper*(.017*sin(A)+.008*cos(19*a)),m=f*cos(a),n=.883*f*sin(a);
      return point(.126+m,.188-.41*m+.024*taper*cos(A)+.008*sin(a*4),n)
    });
    b.grid(62*detail,10*detail,3,(u,v)=>{
      const k=2*v-1,l=u*(.75+.14*sin(j*5)),p=k*(.046+.053*sin(PI*u)+.016*cos(21*u))*(1-.67*u**5);
      const twist=j+u*8.1+.42*sin(u*31),jag=(.021*sin(71*u+j)+.008*cos(189*u+j))*k**4;
      return point(.079+.051*sin(8.47*u+q)+p*cos(twist)+jag,
        .101-l+.039*sin(23*u+5*v)*k**4,.087*sin(6*u+j)+p*sin(twist)-jag)
    })
  }
  const n=far?32:107;
  for(let j=0;j<n;j++){
    const a=tau*j/n,w=sin(d(1))*rim(a),z=lift(a,1);
    const l=(j%7?.29:.56)+.31*r()**2,h=r()*.4;
    b.grid(far?14:36,1,4,(u,v)=>{
      const R=w*(1-.29*u+.057*u*sin(tau*u+h)),k=(.5-v)*(.0056-.0044*u);
      return [R*cos(a)+k*cos(a*37),z-l*u,R*sin(a)+k*sin(a*37),u,a]
    })
  }
  return b.finish()
}
const vs=`
varying vec3 place,n,segment;
void main(){
  segment=aux;
  float u=aux.y,v=aux.z;
  float beat=pose.x;
  float t=filmTime+pose.y;
  float pull=sin(beat-1.72*position.y);
  float fall=max(.0,-position.y-.014);
  vec3 p=position;
  float piston=.964+.104*pull;
  p.xz*=piston;
  p.y*=.996-.171*pull;
  p.y+=.049*pull;
  if(aux.x>2.5){
    float seed=p.z*9.+p.x*8.71;
    p.x+=fall*(.166*sin(t*2.37-fall*7.5+seed)+.163*sin(1.69*t-4.3*fall)+.14);
    p.z+=fall*.13*cos(1.62*t+seed*.83-9.*fall);
    p.y+=.023*fall*sin(1.8*t-fall*7.+seed);
  }
  if(aux.x>3.5){
    p.x+=fall*.047*sin(t*3.15-17.*fall+v*12.);
    p.z+=fall*.031*cos(t*2.67-fall*21.+v*8.);
  }
  vec4 world=actor*vec4(p,1.);
  place=world.xyz;
  n=normalize(mat3(actor)*normal);
  gl_Position=worldToScreen*world;
}`;
const fs=`
varying vec3 place,n,segment;
float seed(vec2 st) {
  vec3 k=fract(st.xyx*.1031);
  k+=dot(k,k.yzx+31.32);
  return fract((k.x+k.y)*k.z);
}
float petal(float f,float g){
  return smoothstep(1.-g-max(.004,fwidth(f)),1.-g+max(.004,fwidth(f)),f);
}
void main(){
  int part=int(segment.x+.1);
  float u=segment.y,v=segment.z;
  vec3 V=normalize(eyePos.xyz-place),N=normalize(n);
  float fres=1.-abs(dot(N,V));
  float side=fres*fres;
  float alpha=0.;
  vec3 c=vec3(.91,.905,1.);
  float night=1.-skyLevel,beat=pose.x;
  float shine=pow(abs(dot(N,normalize(vec3(-.29,.76,.52)))),19.);
  float star=.5+.5*sin(beat);
  float glow=night*(.76+.24*sin(beat+v*4.21));
  vec3 cold=vec3(.49,.94,1.);
  if(part==0||part==1){
    float theta=u*6.2831853;
    float r=sin(v*1.704);
    float fil=16.*theta+.36*sin(beat+v*6.1)+.77*sin(theta*4.+v*4.);
    float fold=pow(.5+.5*cos(fil),11.)*smoothstep(.135,.9,v);
    float arc=pow(.5+.5*cos(theta*16.),5.);
    float split=cos(fil*2.+1.12*sin(theta*16.+v*15.));
    float root=petal(split,.045)*smoothstep(.21,.54,v);
    float stripes=petal(cos(fil*4.+1.32*sin(v*13.+theta*16.)),.19);
    vec2 cell=vec2(theta*48.,v*52.);
    float spot=(1.-smoothstep(.03,.17,length(fract(cell)-.5)))*step(.88,seed(floor(cell)));
    float ring=pow(v,12.);
    float vein=.12*fold+.119*root+.24*ring*arc+.27*ring*stripes;
    c=mix(vec3(.725,.531,.937),cold,.33+.35*cos(theta*4.+v*2.33)+.27*shine)
      +vec3(.23,.48,.69)*(side+.48*glow)+.51*vein;
    alpha=.093+.46*side+.46*shine+.52*ring+.4*spot+vein+.067*glow;
    if(part==1){
      float glint=petal(cos(theta*112.),.26);
      c=mix(cold,vec3(.986,.931,1.),.58+.31*glint)+.25*glow;
      alpha=.31+.51*glint+.26*fres;
    }
  }else if(part==2){
    c=vec3(1.23,.541,.845)+vec3(.02,.42,.65)*(side+.44*shine+.81*glow);
    alpha=(.31+.39*side+.098*sin(74.*u))*(.54+.46*sin(u*3.14));
  }else if(part==3){
    float r=pow(abs(2.*v-1.),2.);
    c=mix(vec3(.78,.639,1.),cold,.36+.4*cos(17.*u+9.1*v))+.59*shine+.13*r+.14*glow;
    alpha=(.163+.174*side+.28*r)*(.78+.38*cos(u*28.+4.3*v))*(1.-.71*u);
  }else{
    c=mix(vec3(.69,.76,1.),cold,.46+.43*cos(16.*u-v))+.41*star*night;
    alpha=(.6-.46*u)*(.73+.27*cos(v*7.))+.082*sin(beat-7.*u+v);
  }
  gl_FragColor=vec4(c,min(.98,alpha*pose.z));
}`;
const model=far=>scene(anatomy(far),vs,fs);
function drift(t,draws,index=2){
  const add=(x,y,z,q,tilt,seed,opacity,far=false)=>{
    const b=3.22*t+seed;
    // Each bell gains height on the contraction, coasting between thrusts.
    y+=q*(.049*sin(b-.51)+.014*sin(2.*b));
    const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(.3+.132*sin(.944*t+seed),seed+.19*t,tilt+.064*cos(t*1.13+seed),'ZXY'));
    m.scale(new T.Vector3(q,q,q));m.setPosition(x,y,z);
    if(opacity<=.001)return;
    draws.push([index+(far?1:0),5,m,[b,seed,opacity,0]])
  };
  const u=smooth(t,3.4,11.46);
  const tide=smooth(t,4.9,9.9);
  add(16.3-.63*t,-6.29+.37*t,-14.2,2.88,.23,472,tide*.25,true);
  add(-15.61+.24*t,-5.78+.77*t,-11.7,2.01,-.25,83,tide*.32,true);
  add(-14.36+.24*t,-7.26+.63*t,-10.3,1.55,-.16,17,tide*.21,true);
  add(12.6-.24*t,-8.27+.92*t,-6.6,3.51,.28,31,tide*.43,true);
  add(-11.7+.443*t,-9.16+.76*t,-5.34,3.04,-.18,11,tide*.42,true);
  add(9.08-.26*t,-10.28+.7*t,-1.81,2.19,.05,7,tide*.5,true);
  add(7.3-.67*t,-4.5+.472*t,.67+3.01*u,3.83,.36,74,smooth(t,4.87,6.94))
}
module.exports={model,drift};
