'use strict';
const U=require('./common.cjs');
const {art,mix,smooth,sin,cos}=U;
module.exports=async (W,H)=>{
  const o=U.context();o.Math=Math;
  o.world('fungi',['grove','fruit','folds','prism']);
  // The snow has a soft start. Consume the same seeds for the out-of-focus dust.
  o.run('apps/fungi/web/mist',src=>src
    .replace('const snow=age>=.51&&age<=.79;', 'const snow=true;')
    .replace('c.globalAlpha=soft(0,.05,f)', 'c.globalAlpha=soft(.49,.57,age)*soft(0,.05,f)')
    .replace('(.0015+.0038*r()**2)','(.002+.0056*r()**2)')
    .replace('(.83-.5*k)','(.94-.44*k)')
    .replace('1280/max(w,h)','2690/max(w,h)'));
  const G=o.Gill,P=o.Prism.create(),M=o.Mist.create(),f=G.catalog(o.Grove.compute(1,353))[4];
  return (c,t)=>{
    const q=smooth(t,.33,11.69),a=smooth(t,.82,9.23),l=smooth(t,6.6,14);
    const age=mix(.215,.663,a),g=G.anatomy(f,age),mesh=G.sculpt(g,true);
    const cam={elevation:mix(.405,-1.186,q),angle:-.64+.126*t,
      zoom:1.06+.13*smooth(t,.95,-.82)+.71*l,px:.044*sin(t*.44),py:.03-.02*cos(t*.6)+.046*l,
      light:.92-.13*sin(t*.39),wet:.59,focus:true,sharp:.3+.18*sin(t*.25),samples:1.28,t:t+1.32,
      torch:.45*l,lx:.56+.17*cos(t*.51),ly:.32+.12*sin(t*1.2),tint:.42};
    M.air(c,g,cam);P.draw(c,mesh,cam,true);M.glass(c,g,cam,P);
    const {glow}=art(c);
    glow(.21*W,.08*H,.5*W,.85*H,'#febb62',.19+.07*cos(t*.64));
    U.vignette(c,.48);
  }
}
