'use strict';
const U=require('./common.cjs'),{T,scene}=require('./lens.cjs');
const {path,root,cos,sin,smooth}=U;
const {anatomy,vs,fs}=require(path.join(root,'apps/tide/src/lace.ts'));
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
