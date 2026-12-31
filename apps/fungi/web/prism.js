/* Compact Z-buffer for the hand model. No texture downloads or graphics
   extensions required. Only render a new still after an actual camera move. */
(function(root){
 'use strict';
 const G=root.Grove,{clamp,mix}=G,{soft}=root.Gill;
 const {min,max,cos,sin,sqrt,ceil,floor,round,abs,PI}=Math;
 function view(g,cam,w,h){
   const {angle,elevation,zoom=1}=cam;
   const ca=cos(angle),sa=sin(angle),ct=cos(elevation),st=sin(elevation);
   const R=g.radius,front=soft(-.56,-.09,elevation)*soft(.85,.18,elevation);
   const reach=max(R,g.crown*.85,g.stem*.57),lens=reach*6.8;
   let left=0,right=0,high=0,low=0;
   function bound(v){
     const x=v[0],y=v[1],z=v[2],l=ca*x+sa*z,d=z*ca-x*sa,b=ct*y-st*d;
     const r=lens/(lens-st*y-ct*d);
     high=max(b*r,high);low=min(b*r,low);left=min(l*r,left);right=max(l*r,right)
   }
   for(let i=0;i<32;i++){
     const a=i*PI/16;
     for(let j=0;j<=8;j++)bound(g.cap(...g.position(j*.125,a,true)));
     bound(g.cap(...g.position(1,a,false)));
     bound(g.crest(.8,g.folds[round(i*g.segments/32)]))
   }
   const below=max(.13*R,front*min(R*.91,g.stem*.72)+.05*R);
   const span=max((right-left)*h/w*1.14,(high-low+below)*1.142,1.81*R);
   const mag=h/span*zoom;
   const x0=w*(.5+(cam.px||0))-mag*(left+right)*.5,y0=h*(.5+(cam.py||0))+mag*(high+low-below)*.5;
   const put=(x,y,z)=>{
     const u=x*ca+z*sa,d=z*ca-x*sa,v=ct*y-st*d,depth=ct*d+st*y;
     const s=mag*lens/(lens-depth);
     return [x0+u*s,y0-v*s,depth/R,s]
   };
   return {w,h,x0,y0,mag,lens,ca,sa,ct,st,R,put}
 }
 function project(mesh,screen,p){
   const {n,points}=mesh,{ca,sa,ct,st,x0,y0,mag,lens,R}=p;
   const d=mag*lens;
   for(let i=0;i<n*3;i+=3){
     const x=points[i],y=points[i+1],z=points[i+2],v=z*ca-x*sa;
     const depth=y*st+v*ct,k=d/(lens-depth);
     screen[i]=x0+(x*ca+z*sa)*k;
     screen[i+1]=y0-(y*ct-v*st)*k;
     screen[i+2]=depth/R
   }
 }
 // Walk each triangle by scanlines. Coordinates use its leftmost point
 // as origin for stable interpolation even at oblique angles.
 function surface(mesh,pix,Z,S,W,H){
   const {paint:C,index:I,tri}=mesh;
   for(let at=0;at<tri;at+=3){
     let a=I[at]*3,b=I[at+1]*3,c=I[at+2]*3,u;
     if(S[a+1]>S[b+1]){u=b;b=a;a=u}
     if(S[b+1]>S[c+1]){u=c;c=b;b=u}
     if(S[a+1]>S[b+1]){u=b;b=a;a=u}
     const y0=S[a+1],y1=S[b+1],y2=S[c+1],top=max(0,ceil(y0)),down=min(H,ceil(y2));
     if(top>=down)continue;
     const x0=S[a],x1=S[b],x2=S[c];
     if(max(x0,x1,x2)<0||min(x0,x1,x2)>=W)continue;
     const dx=x1-x0,dy=y1-y0,rx=x2-x0,ry=y2-y0,d=dx*ry-dy*rx;
     if(abs(d)<1e-6)continue;
     const m=dx/(dy||1),n=rx/ry,l=(x2-x1)/(y2-y1||1);
     const z0=S[a+2],za=S[b+2]-z0,zb=S[c+2]-z0;
     const ax=ry/d,ay=-rx/d,bx=-dy/d,by=dx/d,slope=ax*za+bx*zb;
     const r=C[a],g=C[a+1],v=C[a+2],ra=C[b]-r,ga=C[b+1]-g,va=C[b+2]-v,rb=C[c]-r,gb=C[c+1]-g,vb=C[c+2]-v;
     for(let y=top;y<down;y++){
       const h=y-y0,f=x0+n*h,t=y<y1?x0+m*h:x1+l*(y-y1);
       const from=max(0,ceil(min(f,t))),to=min(W,ceil(max(f,t)));
       const start=y*W+from,end=y*W+to;
       let A=ax*(from-x0)+ay*h,B=bx*(from-x0)+by*h,z=z0+A*za+B*zb;
       for(let i=start;i<end;i++,z+=slope,A+=ax,B+=bx){
         if(z<=Z[i])continue;
         Z[i]=z;
         const j=i<<2;
         pix[j]=r+A*ra+B*rb;pix[j+1]=g+A*ga+B*gb;pix[j+2]=v+A*va+B*vb;pix[j+3]=255
       }
     }
   }
 }
 function finish(pix,Z,view,cam,fine){
   const {w,h}=view,r=1/(min(w,h)*.7),x0=w*(cam.lx??.32),y0=h*(cam.ly??.31);
   const light=cam.light??.8,torch=cam.torch||0,bulb=cam.tint??0;
   const focus=cam.focus&&fine,sharp=cam.sharp??.13;
   const amount=max(0,min(6,(cam.zoom||1)*h*.003)),salt=7+.004*h;
   let u=1234567;
   for(let i=0;i<w*h;i++){
     const j=i*4;
     if(!pix[j+3])continue;
     const x=i%w,y=(i/w)|0,a=(x-x0)*r,b=(y-y0)*r,q=Z[i];
     const spot=torch/(.77+3.4*(a*a+b*b));
     const brightness=.89+.13*light+.09*q-.17*(a*a+b*b)+spot;
     const rim=max(0,q-.4);
     u=Math.imul(1664525,u)+1013904223>>>0;
     const grain=fine?(u/4294967296-.5)*salt:0;
     pix[j]=pix[j]*brightness+grain+rim*10-9*bulb;
     pix[j+1]=pix[j+1]*(brightness+.018-.073*spot)+grain+rim*10;
     pix[j+2]=pix[j+2]*(brightness+.031-.21*spot)+grain+rim*9+9*bulb
   }
   if(!focus)return;
   const copy=pix.slice();
   for(let i=0;i<w*h;i++){
     const d=abs(Z[i]-sharp)-.44,j=i<<2;
     if(d<.04||!pix[j+3])continue;
     const radius=min(14,amount*d*d*2.4),x=i%w,y=(i/w)|0;
     if(radius<.35||x<radius||x>=w-1-radius||y<radius||y>=h-1-radius)continue;
     const step=max(1,round(radius)),v=step*w;
     const k=round(step*.68),k2=k*w;
     let r=0,g=0,b=0,n=0;
     for(let t=0;t<8;t++){
       const off=t===0?-v:t===1?v:t===2?-step:t===3?step:t===4?k2+k:t===5?k2-k:t===6?k-k2:-k2-k;
       const idx=(i+off)<<2;if(!copy[idx+3])continue;
       r+=copy[idx];g+=copy[idx+1];b+=copy[idx+2];n++
     }
     if(n){
       const a=.9*soft(.35,1.3,radius);
       pix[j]=mix(pix[j],r/n,a);pix[j+1]=mix(pix[j+1],g/n,a);pix[j+2]=mix(pix[j+2],b/n,a)
     }
   }
 }
 function create(){
   const sheet=document.createElement('canvas'),c=sheet.getContext('2d');
   let im,z,screen,lastView;
   function draw(ctx,mesh,cam,fine=true){
     const {width:w,height:h}=ctx.canvas;
     const ratio=min(fine?(cam.samples||1.38):1,sqrt((fine?4050000:415000)/(w*h)),3960/max(w,h));
     const W=max(1,round(w*ratio)),H=max(1,round(h*ratio));
     if(!im||sheet.width!==W||sheet.height!==H){
       sheet.width=W;sheet.height=H;im=c.createImageData(W,H);z=new Float32Array(W*H)
     }else im.data.fill(0);
     z.fill(-100);
     if(!screen||screen.length<mesh.n*3)screen=new Float32Array(mesh.n*3);
     lastView=view(mesh.g,cam,W,H);
     project(mesh,screen,lastView);
     surface(mesh,im.data,z,screen,W,H);
     finish(im.data,z,lastView,cam,fine);
     c.putImageData(im,0,0);
     ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=fine?'high':'medium';
     ctx.drawImage(sheet,0,0,w,h);ctx.restore()
   }
   function visible(x,y,depth,w,h,offset=.01){
     if(!z||x<0||y<0||x>=w||y>=h)return false;
     const X=floor(x*sheet.width/w),Y=floor(y*sheet.height/h);
     return depth+offset>=z[Y*sheet.width+X]
   }
   function dispose(){sheet.width=sheet.height=1;screen=im=z=lastView=null}
   return {draw,visible,dispose}
 }
 root.Prism={create,view}
})(globalThis);
