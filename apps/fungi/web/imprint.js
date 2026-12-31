/* The projected crests drive a deterministic field of coloured dots.
   Independent of the world clock and of the number of frames displayed. */
(function(root){
 'use strict';
 const {Grove:G,Gill}=root,{clamp,mix,random}=G;
 const {abs,PI,sqrt,cos,sin,round,floor,min,max,exp}=Math,TAU=2*PI;
 const surface=(w,h=w)=>{
   const a=document.createElement('canvas');a.width=w;a.height=h;return a
 };
 const dark={bg:[13,39,45],ink:[[239,193,116],[163,231,224],[249,177,170]],shade:[4,14,20],label:'#f0d8ad',text:'#e3ecd6'};
 const cream={bg:[247,239,217],ink:[[105,39,10],[12,70,82],[125,35,49]],shade:[147,96,49],label:'#98492a',text:'#203b34'};
 const style=b=>b?dark:cream,css=a=>'rgb('+a.join(',')+')';
 const paperWeight=(g,n)=>{
   const f=g.f,portion=clamp((n-f.burst+1)/(.28*f.span));
   return .31+.69*sqrt(portion)
 };
 function rub(g,N){
   const {f,folds}=g,r=random(f.seed^0x335fcc),buf=new Float32Array(N*N);
   const H=N*.5,R=N*.456,da=.85+.29*r(),direction=TAU*r();
   const cx=cos(direction),cy=sin(direction),faintness=.24+.47*r();
   // Splats, not solid stroke paths, keep the paper fibres visible.
   const samples=round(N*N*.043/folds.length)+61;
   const P=max(8,round(R*1.14)),density=clamp(.81*N/760,.52,1.35);
   function add(x,y,d){
     const i=floor(x),j=floor(y),v=j*N+i;
     if(i>=0&&j>=0&&i<N-1&&j<N-1){
       const a=x-i,b=y-j;
       buf[v]+=(1-a)*(1-b)*d;buf[v+1]+=a*(1-b)*d;
       buf[v+N]+=(1-a)*b*d;buf[v+N+1]+=a*b*d
     }
   }
   const core=clamp(g.thick(1)/g.radius+.047,.14,.29);
   for(const b of folds){
     const inner=max(core+sin(7*b.a+g.phase)*.008-r()*.019,b.base);
     const intensity=.68+.5*r();
     const wisp=10*r(),fat=.6+.78*r(),side=.28+.62*r();
     for(let i=0;i<P;i++){
       const a=(i+r())/P,t=mix(inner,b.reach,a);
       const point=g.crest(t,b),x=point[0]/g.radius,y=-point[2]/g.radius;
       const ink=(1-faintness*max(0,x*cx+y*cy+.07*sin(9*t+wisp))**2)*intensity;
       const edge=Gill.soft(0,.075,a)*Gill.soft(1,.90,a);
       const marks=ink*(.55+.27*cos(t*11+g.phase+3*b.a)+.1*cos(21*t+3*wisp)+.19*r());
       const scale=.68+(.6+.39*da)*t,grain=.64+.61*r();
       const lots=(6+N/90)*fat*scale;
       for(let j=0;j<lots;j++){
         const across=(r()+r()+r()-1.5),air=r();
         const width=air>.96?.118:air>.82?.036:air>.47?.013:.0053;
         const lateral=(across*width+(r()-.5)*.005)*(.44+t*.85)*fat;
         const scatter=air>.93?.045:air>.83?.021:.0048;
         const slide=(r()+r()-1)*scatter;
         const dx=(x*slide-y*lateral)/t,dy=(y*slide+x*lateral)/t;
         const u=R*(x+dx+.003*cx*side),v=R*(y+dy+.003*cy*side);
         add(H+u,H+v,(.44+r())*grain*marks*edge*(air>.93?.47:1)*density)
       }
     }
     for(let i=0;i<samples;i++){
       const a=b.a+(r()-.5)*.29,rad=.85+(r()+r()+r()-1.38)*.24;
       add(H+cos(a)*rad*R,H+sin(a)*rad*R,.066+.23*r()**3)
     }
   }
   return {N,buf}
 }
 function stain(field,g,n,night){
   const {N,buf}=field,im=surface(N),c=im.getContext('2d');
   const map=c.createImageData(N,N),rgba=map.data;
   const {ink,bg}=style(night),pigment=ink[g.f.k],intensity=paperWeight(g,n);
   const r=random(3611+g.f.seed);
   for(let i=0;i<buf.length;i++){
     const x=i%N,y=(i/N)|0;
     const u=(x/N-.5),v=(y/N-.5),rr=u*u+v*v;
     const z=buf[i],dust=(r()+r()-1)*(.37+.36*z),od=.73+.31*min(1,rr*5);
     const d=1-exp(-max(0,z*intensity*(.56+r()*.84)+dust*.11)*od);
     const k=i<<2,grain=(r()-.5)*(5+d*18);
     rgba[k]=mix(bg[0],pigment[0],d)+grain;
     rgba[k+1]=mix(bg[1],pigment[1],d)+grain;
     rgba[k+2]=mix(bg[2],pigment[2],d)+grain;
     rgba[k+3]=255*Gill.soft(.25,.211,rr)
   }
   c.putImageData(map,0,0);return im
 }
 function fiber(c,w,h,night,seed=742,x=0,y=0){
   const p=style(night),r=random(seed);
   c.save();c.translate(x,y);
   c.fillStyle=css(p.bg);c.fillRect(0,0,w,h);
   c.lineCap='round';
   for(let i=0;i<145;i++){
     const a=r()*w,b=r()*h,s=(r()*.23+.06)*min(w,h);
     const g=c.createRadialGradient(a,b,0,a,b,s);
     g.addColorStop(0,i%2?css(p.shade):'#fffff1');g.addColorStop(1,i%2?'rgba('+p.shade.join(',')+',0)':'#fffff100');
     c.globalAlpha=r()*(night?.024:.038);c.fillStyle=g;c.fillRect(a-s,b-s,s*2,s*2)
   }
   c.globalAlpha=1;
   for(let i=0;i<6;i++){
     c.beginPath();c.strokeStyle=i%2?p.text+'14':night?'#00000032':'#fffaf383';c.lineWidth=.38+r()*.85;
     for(let j=0;j<2600;j++){
       const x=w*r(),y=h*r(),t=(r()-.5)*.5,a=r()**3*min(w,h)*.017;
       c.moveTo(x,y);c.lineTo(x+cos(t)*a,y+sin(t)*a)
     }
     c.stroke()
   }
   c.restore()
 }
 function rose(c,x,y,r,im,angle,night,ticks=true){
   const p=style(night);
   c.save();c.translate(x,y);c.rotate(angle);
   c.drawImage(im,-r,-r,r*2,r*2);
   if(ticks){
     c.beginPath();c.arc(0,0,r*.998,0,TAU);c.strokeStyle=p.label+'6e';c.lineWidth=r*.0019;c.stroke();
     c.beginPath();
     for(let i=0;i<120;i++){
       const a=TAU*i/120,rx=cos(a)*r,ry=sin(a)*r,k=i%10===0?1.047:i%5===0?1.030:1.016;
       c.moveTo(rx*1.006,ry*1.006);c.lineTo(rx*k,ry*k)
     }
     c.strokeStyle=p.label+'8c';c.lineWidth=r*.0025;c.stroke()
   }
   c.restore()
 }
 function nearest(g,alpha,distance=.89){
   const x=cos(alpha)*distance,y=sin(alpha)*distance;
   // Match the printed, tilted crest including its shortened inner end.
   let id=-1,best=Infinity;
   for(const b of g.folds){
     const t=clamp(distance,max(.18,b.base),b.reach);
     for(let i=-8;i<=8;i++){
       const v=clamp(t+.006*i,max(.18,b.base),b.reach),[a,,d]=g.crest(v,b);
       const err=(x-a/g.radius)**2+(y+d/g.radius)**2;
       if(err<best){best=err;id=b.j}
     }
   }
   return id
 }
 function crest(g,index,fn){
   const b=g.folds[index];
   if(!b)return;
   for(let i=0;i<=44;i++){
     const t=mix(max(.185,b.base),b.reach,i/44);
     fn(g.crest(t,b),i)
   }
 }
 function trace(c,g,index,cam,x,y,W,night){
   c.save();c.lineJoin=c.lineCap='round';
   const opt=style(night),r=W*.5;
   c.beginPath();
   crest(g,index,([a,b,d],i)=>{
     const X=(a*cos(cam.angle)+d*sin(cam.angle))/g.radius*.912*r+x;
     const Y=(a*sin(cam.angle)-d*cos(cam.angle))/g.radius*.912*r+y;
     i?c.lineTo(X,Y):c.moveTo(X,Y)
   });
   c.lineWidth=max(2,r*.018);c.strokeStyle=night?'#ffc94c':'#b23c14';c.stroke();
   c.strokeStyle=night?'#fffcdc':'#ffdb8b';c.lineWidth=max(1,r*.006);c.stroke();c.restore()
 }
 function guide(c,g,index,depth,cam){
   if(index<0||!g.folds[index])return;
   const {width:w,height:h}=c.canvas,p=root.Prism.view(g,cam,w,h);
   c.save();c.lineJoin=c.lineCap='round';
   c.beginPath();let start=true;
   crest(g,index,v=>{
     const [x,y,z]=p.put(...v);
     if(depth&&!depth.visible(x,y,z,w,h,.032)){start=true;return}
     if(start)c.moveTo(x,y);else c.lineTo(x,y);
     start=false
   });
   c.lineWidth=max(3,min(w,h)*.0095);c.strokeStyle='#322216a3';c.stroke();
   c.lineWidth=max(2,min(w,h)*.0045);c.strokeStyle='#fff6b6';c.stroke();c.restore()
 }
 root.SporePress={surface,rub,stain,style,fiber,rose,nearest,trace,guide,css}
})(globalThis);
