'use strict';
const U=require('./common.cjs');
const {art,mix,smooth,sin,cos,sat}=U;
module.exports=async (W,H)=>{
  const o=U.context();o.Math=Math;
  o.world('tree',['twig','leaf-diners','songbird','dewdrop','pollinator','resident-art']);
  const A=o.BoughArt.create('bulbul',7312,sat(W/820,1.4,3.2));
  return (c,t)=>{
    const a=smooth(t,1.07,5.06),b=smooth(t,6.62,12.96);
    const near=a*(1-b);
    // Keep the twig steady as the bird tilts. The lens follows a little behind the beak.
    const [x,y]=o.TreeBird.focus(t-.065).beak;
    const X=mix(536-4*t+32*b,323+(x-323)*.44,near);
    const Y=mix(268+1.27*t,192+(y-190)*.41,near);
    A.paint(c,t,[X,Y,1.032+1.19*near+.048*smooth(t,5.4,7.75)*(1-b)]);
    const {glow,on,off}=art(c);
    // Wind carries a nearby tallow leaf in an uneven spiral.
    if(t>8.5){
      const u=t-9.28,a=.44*cos(3.5*u)+.32*sin(4*u)+.46;
      const x=187-17*u+74*cos(3.17*u),y=-57+218*u+28*sin(4.8*u);
      const f=cos(5.41*u-.5);
      on(x*W/1000,y*W/1000,W/1000,a,W/1000*(.14+.85*f*f));
      const p=o.Twig.kit(c);
      p.arc(-110,-16,-95,-3,-52,0,'#662c22',2.3);
      o.Twig.leaf(p,-61,0,0,124,80,2,492,true);
      off()
    }
    glow(W*.88,H*.07,W*.44,H*.95,'#ffa654',.16+.064*cos(t*.73));
    U.vignette(c,.43,.43,.42)
  }
}
