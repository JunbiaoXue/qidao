'use strict';
const U=require('./common.cjs');
const {art,mix,smooth,sin,cos,exp,PI,min,max,rnd,sat}=U;
const {T,scene,record}=require('./lens.cjs');
const {surface}=require('./lagoon.cjs');
const {shoal,stock}=require('./swimmer.cjs');
const {drift,model}=require('./lace.cjs');
function dust(c,t,W,H,light){
  const r=rnd(17948),{on,off,glow,dot,gl,rect}=art(c);
  on(0,0,W/1920);
  const after=smooth(t,5.32,11.56),gold=smooth(t,9.72,13.35);
  const scene=after*Math.cos(3.22*t+74);
  glow(1356-128*(t-6.12),772-79*(t-6.12),465+16*scene,419,'#58fbda',.16*after);
  for(let j=0;j<945;j++){
    const z=r()**3,l=.45+r()**2*.91+z**6*5.9;
    const sp=.41*r();
    const x=(r()+3-.013*(t+1)*(1+z)+.019*sin(1.27*t+3*j+sp))%1*2150-115;
    const y=(r()+3-.034*t*(.5+sp+z)+.021*cos(1.56*t+5*j))%1*1270-72;
    const s=sin(2.87*t+j*1.18+2.33*sin(j*3)+5*z);
    const q=.08+.58*(.5+.5*s)**4;
    const warm=j%4===1;
    const col=warm?'#ffea7d':j%5===1?'#95f9d7':'#bdeaff';
    const a=warm?gold:.84;
    if(l>3){
      if(j%4!==0)continue;
      const d=l*1.95;
      glow(x,y,d*3,d*3,col,.12*q*a);
      dot(x,y,d,d,gl(x,y,d,col+'10',col+'16',col+'00'))
    }else{
      if(j%17===0||warm)glow(x,y,8*l,8*l,col,a*q*(warm?.48:.34));
      c.globalAlpha=a*q;
      dot(x,y,l*(warm?.8+gold:1),l*(warm?.8+gold:1),col);c.globalAlpha=1
    }
  }
  off()
}
module.exports=async (W,H)=>{
  const lens=new T.PerspectiveCamera(43,W/H,.12,120);
  const gpu=record(W,H,[surface(),stock(),model(false),model(true)]);
  const paint=async (c,t)=>{
    const light=.094+(.26+.64*smooth(t,-.65,2.48))*smooth(t,11.95,6.2);
    lens.position.set(0,0,11);lens.lookAt(0,0,0);
    const draws=[[0,0]];
    shoal(t,draws);
    drift(t,draws);
    await gpu(c,lens,t,light,draws);
    dust(c,t,W,H,light);
    U.vignette(c,.39,.54,.46)
  };
  paint.close=gpu.close;return paint
};
