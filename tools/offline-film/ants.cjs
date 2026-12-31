'use strict';
const U=require('./common.cjs');
const {path,root,context,span,mix,smooth,sat,ease,min,max,PI,cos,sin,pow,art,vignette,canvasOf,rate}=U;
const E=require(path.join(root,'apps/ants/engine.js'));
function animator(o,w,h,state){
  const key='  if(!el){\n    paused=true;\n    return {still';
  o.run('apps/ants/web/scene',s=>{
    if(!s.includes(key))throw Error('Review the detached camera against the current renderer.');
    return s.replace(key,`  if(!el && roleColors.studio){
    return function stage(next,W,H,sets){
      main.width=w=W;main.height=h=H;dpr=1;
      paused=true;update(next);paused=false;
      const q=poses.get(1),head=q.dest.watch[1].child;
      return (at,aim)=>{
        while(t<at-1e-6){
          const dt=Math.min(.04,at-t);t+=dt;
          for(const p of colony)advancePose(p,dt,false);
          nurseContact();
        }
        const baby=poses.get(head.a.id);
        const [x,y,span]=aim(q,baby);
        cam.x=x;cam.y=y;cam.k=W/span;
        draw();
        return {main,baby,cam}
      }
    }
  }
`+key);
  });
  return o.createScene(null,undefined,{studio:true})(state,w,h);
}
module.exports=async(w,h)=>{
  const o=context();
  o.run('apps/ants/web/brood-plate',s=>s.replace('BroodPlate={draw}', 'BroodPlate={draw,paint}'));
  const seed=4,colony=E.create(seed);E.advance(colony,234);
  const state=E.view(colony),run=animator(o,w,h,state);
  const room=state.rooms[0],cx=room.x*12,cy=room.y*6.4;
  const [young,egg]=canvasOf(w,h);
  let target,id=3,q=-.35,m=.824;
  const specimen=o.BroodPlate.paint(egg);
  return (c,t)=>{
    const a=art(c);
    const near=smooth(t,1.2,6.3),push=smooth(t,4.43,8.66),inside=smooth(t,7.13,9.69),trans=smooth(t,9.41,10.23);
    if(trans<1||!target){
      const {main,baby}=run(5.1+min(t,10.23),(q,b)=>{
        const x=mix(mix(mix(cx+5,cx-3,near),b.x-10.15,push),b.x,inside);
        const y=mix(mix(mix(cy-45,cy-3,smooth(t,.51,4.38)),b.y-1,push),b.y,inside);
        const extent=mix(mix(mix(295,97,near),50,push),11,inside);
        return [x,y,extent]
      });
      c.drawImage(main,0,0);target=baby.a;q=baby.rot;m=baby.s;
      vignette(c,.4);
      a.glow(.34*w,.26*h,w*.52,h*.61,'#ffce83',.051);
    }
    if(trans>0){
      const f=smooth(t,9.95,12.76),s=mix(w*m*8.78/(576*mix(50,11,inside)),w*.00155,f);
      egg.save();egg.translate(w*.5,h*.5);egg.rotate((q+.18)*(1-f));egg.scale(s,s);
      specimen({...target,progress:target.progress+.23*f},{w:1690,h:1130,light:mix(.1,.99,smooth(t,9.82,11.9))});egg.restore();
      c.globalAlpha=trans;c.drawImage(young,0,0);c.globalAlpha=1;
    }
  }
};
