/* A viewer and a print use the same camera. All times are seconds on this
 * illustrated clip. There is no connection to the tree's growth controls. */
'use strict';
window.BoughArt=(()=>{
 const {limit,kit,field}=Twig;
 const magnification={larva:{head:3.04,foot:2.36},bee:{head:2.47,wing:1.98,foot:2.2},
   bird:{beak:2.67,wing:2.04,foot:3.4},moss:{drop:3.28,stem:2.73,bed:2.3}};
 function source(kind){
   if(kind==='bulbul'||kind==='blackbird')return TreeBird;
   if(kind==='bee')return TreeBee;
   if(kind==='moss')return TreeMoss;
   return Diners
 }
 function target(kind,t,focus='wide'){
   if(!focus||focus==='wide')return [500,280,1];
   if(Array.isArray(focus))return focus;
   const detail=source(kind).focus(t)[focus];
   if(!detail)return [500,280,1];
   const [x,y]=detail;
   return [x,y,(magnification[kind]||magnification.bird)[focus]||2.38]
 }
 function camera(w,h,aim){
   const k=Math.max(w/1000,h/902)*limit(aim[2],1,4.5),a=w/(2*k),b=h/(2*k);
   const x=limit(aim[0],a-85,1085-a),y=limit(aim[1],b-162,737-b);
   return {k,x,y,dx:w/2-x*k,dy:h/2-y*k}
 }
 function create(kind,seed,ratio=1.65){
   const background=field(kind,seed,ratio);
   const m=source(kind);
   const actor=m===TreeBird?m.create(kind,seed,ratio):m===Diners?m.larva(seed,ratio):m.create(seed,ratio);
   function paint(c,t,focus='wide'){
     const w=c.canvas.width,h=c.canvas.height;
     const p=kit(c),b=camera(w,h,target(kind,t,focus));
     c.save();c.setTransform(b.k,0,0,b.k,b.dx,b.dy);
     background(p,t);actor(p,t);c.restore();
     return b
   }
   return {paint}
 }
 return {camera,target,create}
})();
