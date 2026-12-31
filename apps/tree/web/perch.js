/* Use the same articulated visitors in the crown and in the hand lens.
 * Only the branch ID comes from the simulation. Exact footholds, orientation
 * and local twigs are field illustrations. Fruit counts never change here. */
'use strict';
window.YimuPerch=(()=>{
 const {sin,cos,min,max,round,ceil,floor,hypot}=Math;
 const pool=new Map();
 function actor(kind,seed,near){
   const key=[kind,seed,near].join('/');
   let draw=pool.get(key);
   if(!draw){
     draw=kind==='bee'?TreeBee.create(seed,near?.59:.23,true):TreeBird.create(kind,seed,near?1.34:.42,true);
     if(pool.size>=4)pool.delete(pool.keys().next().value)
   }
   pool.delete(key);pool.set(key,draw);return draw
 }
 function shape(k,x,y,side){
   return (a,b)=>[x+a*side*k,y+b*k]
 }
 function support(p,x,y,k,side,bx,by,seed){
   const {arc,pen,dot,place,restore,c}=p;
   // Each crook starts at a sampled point along the original branch.
   place(x,y,0,k*side,k);c.translate(-310,-TreeBird.bark(310));
   const A=TreeBird.bark;
   const u=310+(bx-x)/k*side,v=A(310)+(by-y)/k;
   const bend=362-.36*(350-u),turn=A(380)+6;
   for(const [size,col] of [[33,'#31221a'],[25,'#583629'],[17,'#83593d'],[7,'#ba8a5c']]){
     const d=size*.46;
     arc(u,v+d,bend,turn+d,405,A(405)+d,col,size)
   }
   const R=Twig.random(339+seed);
   const bark=new Path2D();
   for(let j=0;j<=126;j++){
     const m=365+j*2,h=A(m)+R()*1.51;
     if(!j)bark.moveTo(m,h);else bark.lineTo(m,h)
   }
   for(let j=126;j>=0;j--){
     const m=365+j*2,h=A(m)+4+29*(1-j/132)**.59+R()*2.46;
     bark.lineTo(m,h)
   }
   bark.closePath();
   c.fillStyle='#482f21';c.fill(bark);
   c.save();c.clip(bark);
   for(let i=0;i<94;i++){
     const start=349+R()*239,len=8+R()**2*174,dx=R()*33;
     c.beginPath();
     for(let j=0;j<=20;j++){
       const m=start+j*len/20,h=A(m)+dx+sin(2*i+m*.05)*1.96;
       if(!j)c.moveTo(m,h);else c.lineTo(m,h)
     }
     c.lineWidth=1+R()*4;
     c.strokeStyle=dx>16?(i%3?'#25181678':'#98674883'):(i%3?'#97684487':'#e6ad7098');c.stroke()
   }
   c.restore();
   for(let i=0;i<43;i++){
     const m=363+R()*189;
     dot(m,A(m)+R()*17,.41+R()*2.95,1.2,i%2?'#e2c68a92':'#211b169e',-.31)
   }
   pen(569,A(569)+8,631,A(609)+8,696,A(634)+16,'#634232',8);
   arc(583,A(583)+6,634,A(610)+8,677,A(628)+16,'#be8556',1.8);
   pen(592,A(592)+6,603,A(590)-6,607,A(590)-18,'#744527',8);
   dot(607,A(590)-16,4.24,9.35,'#52281b',.41);
   dot(609,A(590)-21,2.63,4.17,'#b9743e',.41);
   restore()
 }
 function perch(c,v,{out,close,sections,chosen,xy,scale}){
   if(!v.visitor||v.visitor==='食叶幼虫'||!v.perch)return null;
   const host=sections[v.perch];
   if(!host||host.b.off)return null;
   const bee=v.visitor==='访花蜂';
   const kind=bee?'bee':v.visitor==='白头鹎'?'bulbul':'blackbird';
   const [cx,cy]=xy(host.b.x,host.b.y);
   if(close&&chosen.i!==v.perch&&(cx<180||cx>796||cy<70||cy>349))return null;
   const p=Twig.kit(c),side=close?1:(cx>612?-1:1);
   const scaleVisitor=bee?(close?.144:.036):(close?.463:min(.094,max(.068,scale*.097)));
   const draw=actor(kind,v.seed,close);
   const k=scaleVisitor;
   out.visitorBranch=v.perch;
   if(bee){
     const flowers=out.clusters.filter(h=>h.i===v.perch&&h.first);
     const near=flowers[round(flowers.length*.55)]||{x:cx,y:cy};
     const [X,Y]=TreeBee.bloom;
     const exact=shape(k,near.x,near.y,side);
     const pose=t=>{
       const phase=4.88+2.38*sin(t*.81)+.22*sin(2.64*t),q=TreeBee.pose(phase);
       const [x,y]=exact(q.x-X,q.y-Y);
       out.perch={x,y,radius:248*k,i:v.perch};
       c.save();c.translate(near.x,near.y);c.scale(k*side,k);c.translate(-X,-Y);
       draw(p,phase);c.restore()
     };
     return {pose,bounds:[near.x-660*k,near.y-591*k,near.x+660*k,near.y+221*k]}
   }
   const a=310,b=TreeBird.bark(a);
   const [bx,by]=host.point(close?.725:.84);
   const fruit=out.clusters.find(h=>h.first&&h.i===v.perch);
   const [u,w]=TreeBird.seedPoint;
   const x=(fruit?.x??cx)+(a-u+13)*k*side,y=(fruit?.y??cy)+(b-w+16)*k;
   const local=shape(k,x,y,side);
   support(p,x,y,k,side,bx,by,v.seed);
   const pose=t=>{
     // Show a quiet perching interval. The hand lens alone replays the
     // complete pluck, so a looping landscape cannot keep eating seeds.
     const phase=1.77+1.72*sin(t*.697+.79);
     const q=TreeBird.pose(phase);
     c.save();c.translate(x,y);c.scale(k*side,k);c.translate(-a,-b);
     draw(p,phase);c.restore();
     const [u,w]=local(q.hx-a,215-b),[X,Y]=local(q.x-a,q.y-b);
     const [tailX,tailY]=local(778-a,256-b+225*q.tail);
     const [tipX,tipY]=local(q.x-a-158*cos(q.a)+2*sin(q.a),q.y-b-158*sin(q.a)-2*cos(q.a));
     out.perch={x:u,y:w,radius:201*k,i:v.perch,
       head:{x:X,y:Y},bill:{x:tipX,y:tipY},tail:{x:tailX,y:tailY}};
   };
   return {pose,bounds:[x-682*k,y-389*k,x+682*k,y+82*k]}
 }
 function animate(c,out,subject,finish,live){
    if(live){
      const sx=c.canvas.width/980,sy=c.canvas.height/410;
      const [x,y,r,b]=subject.bounds;
      const X=max(0,floor(x*sx)),Y=max(0,floor(y*sy));
      const W=min(c.canvas.width,ceil(r*sx))-X,H=min(c.canvas.height,ceil(b*sy))-Y;
      if(W>0&&H>0){
        const bg=document.createElement('canvas');bg.width=W;bg.height=H;
        bg.getContext('2d',{alpha:false}).drawImage(c.canvas,-X,-Y);
        out.wind=t=>{
          c.save();c.setTransform(1,0,0,1,0,0);
          c.beginPath();c.rect(X,Y,W,H);c.clip();c.drawImage(bg,X,Y);
          c.setTransform(sx,0,0,sy,0,0);subject.pose(t);finish();c.restore()
        }
      }
    }
    subject.pose(0);finish()
 }
 function hit(p,x,y,zoom=1){
   if(!p)return false;
   const near=(o,r)=>!!o&&hypot(x-o.x,y-o.y)<max(r,16/max(.1,zoom));
   if(p.bill){
     const dx=p.bill.x-p.head.x,dy=p.bill.y-p.head.y;
     const d=max(0,min(1,((x-p.head.x)*dx+(y-p.head.y)*dy)/(dx*dx+dy*dy||1)));
     if(near({x:p.head.x+d*dx,y:p.head.y+d*dy},p.radius*.13))return true
   }
   return near(p,p.radius||16)||near(p.head,p.radius*(p.bill?.51:.76))||near(p.tail,p.radius*.86)
 }
 return {perch,animate,hit,clear:()=>pool.clear()}
})();
