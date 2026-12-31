'use strict';
const U=require('./common.cjs'),{T,scene}=require('./lens.cjs');
const {path,root,rnd,cos,sin,exp,min,max,PI,mix,smooth,sat}=U;
const {dartMesh}=require(path.join(root,'apps/tide/src/dart.ts'));
// Use the same double-sided mesh and pigments as the aquarium. Replace the
// orthographic tank's instance attributes with perspective film transforms.
function stock(){
  const {school,mesh}=dartMesh({value:1},1);
  const vs=school.material.vertexShader
    .replace('attribute vec3 aux;','')
    .replace('attribute vec4 pose,swim;','')
    .replace('uniform float gape;','float gape=.016;')
    .replace('n=normalize(normalMatrix*nn);','n=normalize(nn);')
    .replace(/float depth=mix[\s\S]*$/, `
      world=pose.xyz+v*actor[0][0];
      gl_Position=worldToScreen*vec4(world,1.);
    }`);
  const fs=school.material.fragmentShader
    .replace('uniform float light,time;', '#define time filmTime\n#define light skyLevel\n')
    .replace('.056*world.x+.036*world.y','2.968*world.x+1.835*world.y')
    .replace('.078*world.x-.086*world.y','4.12*world.x-4.75*world.y')
    .replace('gl_FragColor=vec4(c*night,alpha);', `
      float haze=1.-exp(-.068*max(.0,eyePos.z-world.z-7.6));
      float f=.63+.37*smoothstep(-4.,4.,world.y);
      vec3 bay=mix(vec3(.013,.141,.276),vec3(.079,.573,.68),.31*f+.46*skyLevel);
      gl_FragColor=vec4(mix(c*night*(.89+.26*f),bay,haze),alpha*(1.-haze*.8));`);
  return scene(mesh,vs,fs)
}
const turn=(t,h=.28)=>Math.log1p(exp(t/h))*h;
function shoal(t,draws,index=1){
  const set=[];
  const place=(x,y,z,length,yaw,pitch,beat,gold,drive)=>{
    if(Math.abs(x)>(11-z)*.77+length || Math.abs(y)>(11-z)*.44+length*.48)return;
    set.push([index,7,new T.Matrix4().makeScale(length,length,length),[x,y,z,pitch],[yaw,beat,gold,drive]])
  };
  const show=smooth(t,.45,2.84),spring=smooth(t,3.61,5.23);
  const x=1.26+1.41*t-2.39*turn(t-1.43)-1.87*turn(t-4.34,.47);
  const y=.38*sin(1.26*t-.75)-.36-.63*spring;
  const z=.9+3.48*show+.24*sin(1.68*t+.32);
  const yaw=.082+(PI-.046)*show+.071*sin(t*2.79);
  const tilt=.177*cos(1.26*t-.75)-.056*spring;
  const beat=5.56*t+4.3*show+7.63*spring;
  place(x,y,z,4.97,yaw,tilt,beat,1,.45+.27*sin(show*PI)+spring*.31);
  const r=rnd(2102);
  for(let i=0;i<79;i++){
    const a=i*2.4,w=Math.sqrt(i),dir=i>=25;
    const phase=t*.89+a;
    const s=.29+.85*r(),size=(dir?.67:1.12)*s;
    const Y=r()-.46;
    const x=t*(dir?2.52:3.04)-(dir?9.2:16.5)+1.41*w*sin(a)+.18*sin(phase*1.45);
    const z=(dir?-9.85:-2.33)+r()*(dir?5.9:2.88)+.38*sin(phase);
    const y=Y*1.37+(dir?.95:-.18)+.21*w*cos(a)+.18*sin(phase)+.85*sin(t*.89+w*.25+.46)
      +.43*max(0,t-5.3);
    const yaw=.17*sin(a*6+t*1.87)+.14*cos(t+a);
    const tilt=.1*cos(phase)+.26*cos(t*.89+w*.25+.46);
    place(x,y,z,size,yaw,tilt,t*(8.62+5.2*s)+i*12,0,.48)
  }
  for(let i=0;i<13;i++){
    const a=i*2.399,tau=t+.129*sin(a);
    const h=.466+.42*r(),x=-26.77+5.12*tau+1.42*Math.sqrt(i)*cos(a);
    const y=-2.6+1.04*(r()-.5)+turn(tau-3.8,.6)*1.24+.48*sin(a*2)+.27*sin(a+tau*1.84);
    place(x,y,1.12+r()*1.26,1.47*h,.27*cos(t*2.73+i*.81),.213+.15*cos(1.84*t+a),14*t+i*31,0,.79);
  }
  set.sort((a,b)=>a[3][2]-b[3][2]);
  draws.push(...set)
}
module.exports={shoal,stock};
