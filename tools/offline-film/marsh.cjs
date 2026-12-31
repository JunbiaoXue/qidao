'use strict';
const U=require('./common.cjs');
const {art,canvasOf,mix,smooth,sin,cos,floor,min,max,exp,rnd}=U;
module.exports=async (W,H)=>{
  const o=U.context();o.Math=Math;
  o.world('firefly',['swarm','shore','scene']);
  // Put the macro beetle directly on the plate, in native film resolution.
  o.run('apps/firefly/web/insect',s=>s.replace('c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,width,height);','')
    .replace('width*.53,height*.481+','0,'));
  const S=o.QiSwarm,g=S.create(2027,1),scene=o.QiMarsh.create();
  const [film,source]=canvasOf(W,H),[diffuse,oc]=canvasOf(352,198),[field,fc]=canvasOf(352,198);
  return (c,t)=>{
    const {on,off,glow,gl,dot,rect}=art(c);
    const tt=5.713+t*.7812,n=floor(tt*S.FPS);
    S.advance(g,n);
    const frame=S.frame(g,tt-n/S.FPS),a=frame.flies[55];
    const far=smooth(t,2.04,8.32);
    const focus=smooth(t,3.53,7.39);
    const join=smooth(t,4.15,8.55);
    const mag=1.031+.81*(1-far)+.14*smooth(t,4.5,-.81)+.083*smooth(t,8.4,12.93);
    const x=(.498+.074*(1-far)-.011*smooth(t,8.75,13))*W;
    const y=(.497+.071*(1-far)-.026*smooth(t,8.75,13))*H;
    scene.paint(source,frame,{plain:true,secret:t-2.21});
    const l=U.sat(W/2-mag*x,(1-mag)*W+1,-1),b=U.sat(H/2-mag*y,(1-mag)*H+1,-1),w=mag*W,h=mag*H;
    c.drawImage(film,l,b,w,h);
    if(focus<1){
      oc.drawImage(film,0,0,352,198);
      fc.filter='blur('+(1.05+4.6*(1-focus))+'px)';
      fc.drawImage(diffuse,0,0,352,198);
      on();c.globalAlpha=.98*(1-focus);c.drawImage(field,l,b,w,h);
      c.globalAlpha=.26*(1-focus);rect(0,0,W,H,'#00142c');off();
      const r=rnd(2599);
      for(let i=0;i<44;i++){
        const x=W*(r()+.035*sin(t*.43+i)),y=H*(r()+.063*sin(t*.6+i));
        const d=H*(.012+r()**2*.04),glint=.73+.245*sin(i*3.13+t*2.84);
        const tint=i%4?'#b8f9af':'#fed077';
        glow(x,y,4.7*d,4.7*d,tint,.28*glint*(1-focus));
        on();c.globalAlpha=(1-focus)*glint;
        dot(x,y,d,d,gl(x,y,d,tint+'57',tint+'52',tint+'00'));off()
      }
    }
    const xx=mix(W*(.432+.031*t+.022*sin(1.72*t)),l+mag*a.x*W,join);
    const yy=mix(H*(.538-.019*t+.044*cos(1.36*t)),b+mag*a.y*H,join);
    const u=smooth(t,2.28,8.87);
    const size=1.245*exp(-.17*(t+1)*.5-3.39*u);
    if(t<9.14){
      on(xx,yy,size,.13*sin(1.28*t+.6)+.048*cos(t*.75));
      c.globalAlpha=smooth(t,9.14,7.89);
      o.QiLamp.paint(c,a,t+.91);off()
    }
    U.vignette(c,.44,.53,.48)
  }
}
