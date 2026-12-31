/* A small relief map for a wax-coated seed. The first draw bakes a single
 * reusable plate. Fine grain and abrasion are illustrative, not sensor data. */
'use strict';
window.YimuCoat=(()=>{
 const {min,max,sqrt,sin,cos,PI,floor,abs,exp}=Math;
 const clip=x=>max(0,min(1,x));
 const mix=(a,b,t)=>a+(b-a)*t;
 const q=t=>t*t*(3-2*t);
 const smooth=t=>q(clip(t));
 const step=(a,b,x)=>smooth((x-a)/(b-a));
 const size=6,W=112*size,H=96*size;
 let stamp,image;
 function sculpt(seed,rng){
   const R=rng(seed+39129);
   const noise=new Float32Array(256*256);
   for(let j=0;j<noise.length;j++)noise[j]=R()-.5;
   function grain(u,v){
     const i=floor(u),j=floor(v),a=q(u-i),b=q(v-j);
     const d=(j&255)<<8,h=((j+1)&255)<<8,x=i&255,y=(i+1)&255;
     return mix(mix(noise[d+x],noise[d+y],a),mix(noise[h+x],noise[h+y],a),b)
   }
   const face=new Float32Array(W*H);
   const cut=new Float32Array(W*H);
   const ash=new Float32Array(W*H);
   const ashape=new Float32Array(W*H);
   const im=document.createElement('canvas');
   im.width=W;im.height=H;
   const c=im.getContext('2d'),pixels=c.createImageData(W,H),a=pixels.data;
   const angle=R()*.7-.33,m=cos(angle),n=sin(angle);
   // Three slightly flattened faces. The highest protrusions lose tiny
   // flakes of the coating before the darker underlying coat is visible.
   for(let j=1;j<H-1;j++){
     const y=(j+.5)/size-48;
     for(let i=1;i<W-1;i++){
       const x=(i+.5)/size-56,k=j*W+i;
       const u=(x-.24)/46.7,v=(y+2.12)/37.3;
       const r=u*u+v*v;
       if(r>1.36)continue;
       const h=u*m-v*n,l=v*m+u*n;
       const hull=1-r-.139*h*(h*h-3*l*l)+.026*v-.018*u*v;
       if(hull<-.06)continue;
       const sm=grain(.143*x+.055*y,.138*y-.031*x);
       const z=grain(.616*x+.18*y,.66*y-.19*x);
       const pebble=grain(x*1.23-y*.37,y*1.41+x*.43);
       const speck=grain(x*3.71,y*3.17),micro=R()-.5;
       const rough=sm*.48+z*.36+pebble*.27+speck*.23+micro*.11;
       const form=hull+rough*.038+.005*noise[(j*71+i*97)&65535];
       if(form<0)continue;
       ashape[k]=min(1,form*size*22);
       const line=y-2.7+(x+37.4)*(.211-.0033*(x+37.4))+.71*sm+.27*z;
       const low=step(6,.15,abs(line)),furrow=step(2.02,.22,abs(line+.15*pebble))*step(-48,-32,x)*step(34,16,x);
       const ridge=step(3.12,.81,abs(line+.52*z))*(.26+.74*step(9,-21,x));
       const scar=(x+37.2)**2*.014+(line+.36)**2*.047;
       const mark=step(.69,.26,scar-.51*rough-.32*z-.41*speck);
       const seat=step(2.6,.42,scar);
       const weather=step(.17,-.064,form)*.31+step(15,35,y)*.33+seat*.293;
       const scratch=step(.34,.61,rough+weather*.88-.15*sm+.19*z);
       const open=clip(mark+scratch);
       const lip=step(.12,.94,open)-step(.94,1,open);
       face[k]=sqrt(form)*32-low*1.39-furrow*.46-seat*1.62-1.13*open+lip*.18
         +.44*sm+.136*z+.087*pebble+.053*speck+.033*micro;
       cut[k]=open*(1-.44*mark)+.16*ridge;
       ash[k]=sm*9+z*6+pebble*7+speck*8+micro*7-weather*24-25*furrow-18*seat-12*ridge
     }
   }
   const sun=[.57,-.649,.503],half=[.328,-.374,.868];
   for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){
     const k=j*W+i;
     if(!ashape[k])continue;
     const R=face[k+1],L=face[k-1],D=face[k+W],U=face[k-W];
     const dx=(L-R)*size*.5,dy=(U-D)*size*.5;
     const dz=1/sqrt(dx*dx+dy*dy+1),nx=dx*dz,ny=dy*dz;
     const nl=nx*sun[0]+ny*sun[1]+dz*sun[2];
     const relief=(face[k]-(L+R+U+D)*.25);
     const spec=clip(nx*half[0]+ny*half[1]+dz*half[2])**37;
     const ground=step(12,35,(j+.5)/size-48-.34*((i+.5)/size-56));
     const lit=clip(.44+.55*nl);
     const bounce=.212*dz+.84*lit-.21*ground;
     const grime=ash[k]+max(-14,min(10,relief*46));
     const bright=11*spec+15*(1-dz)**4+grime;
     const gap=clip(cut[k]),dark=16+54*lit+27*spec+ash[k]*.18;
     const t=k*4;
     a[t]=mix(113+154*bounce+bright,dark*1.18,gap);
     a[t+1]=mix(90+168*bounce+bright,dark*.89,gap);
     a[t+2]=mix(75+145*bounce+bright*1.12,dark*.66,gap);
     a[t+3]=255*ashape[k]
   }
   c.putImageData(pixels,0,0);
   return im
 }
 const split=[[[0,0],[2.9,-.78],[5,-.12],[6.48,-1.82],[9.6,-1.58],[10.65,-1.95],[12,-2.9],
   [14.64,-3.57],[15.4,-5.01],[18.3,-6.8],[20.7,-8.7],[22.43,-8.18],[24.07,-8.57],[26.56,-10.17],
   [27.59,-10.22],[28.31,-11.83],[30.15,-12.33],[32,-12.36],[35,-14.84]],
   [[14.64,-3.57],[15.63,-3.29],[17.81,-3.59],[20.01,-1.56],[23.7,-.77],[25.3,1.12],[27.19,.65],[28.18,.99]],
   [[9.6,-1.58],[10.45,-3.86],[10.17,-5.33],[11.27,-8.96],[10.8,-10.71],[11.09,-11.84],[14,-13.86]]];
 function rupture(c,phase,opened){
   c.save();c.translate(-37.6,2.62);c.lineJoin='bevel';c.lineCap='round';
   const opacity=opened?1:step(.59,1,phase)*.4;
   if(!opacity){c.restore();return}
   c.globalAlpha=opacity;
   for(let a=0;a<split.length;a++){
     const points=split[a];
     for(let i=1;i<points.length;i++){
       const [x,y]=points[i-1],f=i/points.length;
       const [X,Y]=points[i];
       const size=opened?(a?.46:.114+.86*(1-f)**2.3):.21;
       for(const [d,color,k] of [[.29,'#5c381c3a',3.6],[.63,'#fff9d366',1.38],[.16,'#735437',1.14],[0,'#1e150e',.97]]){
         c.beginPath();c.moveTo(x,y+d*size);c.lineTo(X,Y+d*size);
         c.strokeStyle=color;c.lineWidth=max(.07,size*k*(1-.7*f));c.stroke()
       }
     }
   }
   c.restore()
 }
 function draw(c,v,x,y,k,rng){
   if(!image||stamp!==v.seed){
     stamp=v.seed;image=sculpt(v.seed,rng)
   }
   c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.29);
   c.drawImage(image,-56,-48,112,96);
   rupture(c,v.phase||0,v.root>0);
   c.restore()
 }
 return {draw,clear(){image=null}}
})();
