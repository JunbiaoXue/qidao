/* After a shower. The branch indicator in the tree model supplies presence,
 * not species, dimensions, moisture measurements or a weather report. */
'use strict';
window.TreeMoss=(()=>{
 const {sin,cos,PI,abs,floor,max,min,hypot,atan2,sqrt,pow,exp}=Math;
 const {layer,random,rise,limit,wave,drop,wood}=Twig;
 const ground=x=>437+46*sin((x-318)*.009)+14*sin(x*.025)-.00017*(x-512)**2;
 const split=7.44,strike=8.06, baseX=517, baseY=197;
 const swayAt=t=>sin(t*1.62)*5+sin(3.63*t)*1.8;
 function dew(t){
   const filling=rise(t,.2,split),release=rise(t,split,split+.16);
   const size=14+25*filling;
   const stretch=1+.17*filling+.23*wave(t,6.9,split,split,7.66);
   const till=max(0,t-strike);
   const sway=swayAt(t);
   const weight=12.6*filling*(1-release)-release*(7+16*sin(13*(t-7.49))*exp(-2.2*max(0,t-7.49)));
   const u=baseX+sway,v=baseY+weight;
   const fall=limit((t-split)/(strike-split));
   const start=baseY+12.6+39*1.4-2,dx=baseX+swayAt(split);
   const x=t<=split?u:dx+10*fall;
   const y=t<=split?v+size*stretch-2:start+5*fall+(ground(dx+10)-start-55)*fall**2;
   return {x,y,size,sway,fall,stretch,u,v,till,wet:limit(1-till*9)}
 }
 function focus(t){
   const {x,y}=dew(t);
   return {drop:[x,y],stem:[290,161],bed:[510,433]}
 }
 function sprig(p,seed,lit){
   const {c,dot,shape,grad,arc,pen,place,restore}=p,r=random(seed);
   const tint=lit===2?['#2e591a','#68972a','#b0d747','#ecf677']:lit?['#134527','#418932','#8aba33','#dbe987']:['#12382d','#256133','#4e8f2a','#a5bf4c'];
   arc(0,8,-6,-51,5,-92,'#36501b',5);
   arc(-2,8,-8,-51,3,-92,'#8fb246',1.5);
   for(let i=0;i<23;i++){
     const a=i*2.398,f=i/23,x=5*f*f+4*sin(a)-1.4,y=-76*f;
     const w=5+5*r(),l=(25+r()*31)*(1.13-.44*f),angle=cos(a)*(1.6-f*.91);
     place(x,y,angle,w/8,l/40);
     const blade='M0 0C-12 -11 -7 -24 -4 -41Q-3 -31 4 -21Q11 -10 0 0Z';
     shape(blade,grad(1,0,0,-39,...tint),lit===2?'#e8f47ba8':'#a6dc596e',.81);
     shape('M0 0Q-5 -14 -4 -41Q13 -14 0 0Z','#031f1434');
     pen(0,-1,-5,-13,-4,-40,'#f1ffb2ae',1.42);
     arc(-3,-5,-10,-20,-4,-39,'#dff1b365',.66);
     for(let j=0;j<5;j++){
       const k=-6-18*r();
       dot(-6+8*r(),k,.6+r()*.53,.2+r()*.73,j%2?'#20371488':'#f4ffbd80')
     }
     if(r()>.64)drop(p,-4,-34,1.54+r()*2.5);
     restore()
   }
 }
 function base(p,seed,tiles){
   const {c,dot,orb,grad,shape,line,pen,place,restore}=p,r=random(seed);
   shape('M-130 439Q253 359 550 506Q880 391 1145 328L1164 821H-130Z',
      grad(250,379,220,672,'#254724','#182b1d','#0e2018'));
   wood(p,-107,472,380,610,141,171,seed);
   wood(p,260,651,1081,458,173,181,seed+6);
   for(let i=0;i<580;i++){
     const x=1240*r()-115,y=ground(x)+r()**2*188-8,a=8+pow(r(),1.5)*64;
     dot(x,y,a,a*.78,orb(x-5,y-a*.32,a*1.46,i%3?'#71ac44':'#415016','#294520','#0e291d'),r())
   }
   for(let j=0;j<3;j++){
     for(let i=0;i<61;i++){
       const x=i*20-101+14*r(),s=.34+.88*r()+.15*j,y=ground(x)-15+j*75+51*r();
       place(x,y,.12+sin(x*.018)*.52+(r()-.5)*1.3,s);
       tiles[Math.floor(tiles.length*r())](c);restore();
     }
     if(j===0){
       c.fillStyle=grad(0,264,0,566,'#2d573500','#082b1aa5');
       c.fillRect(-125,260,1250,522)
     }
   }
   for(let i=0;i<1600;i++){
     const x=r()*1260-133,u=r()**1.5,y=ground(x)-15+u*226,h=r()**1.8*39;
     pen(x,y,x-4,y-h*.65,x+13*sin(i),y-h,i%4?'#bfd74365':'#463c188c',.5+r()*2.33);
     if(i%4===0)dot(x,y-h,.21+2.41*r()**2,.5+1.3*r(),i%3?'#ffffbd84':'#fffec058',sin(i))
   }
   for(let i=0;i<138;i++){
     const x=1190*r()-97,h=ground(x)+159*r();
     drop(p,x,h,.85+7*r()**4,.87)
   }
   dot(273,321,274,267,orb(273,321,278,'#d6f19628','#84d97400'));
 }
 function capsule(p,x,y,a,k,seed){
   const {dot,shape,mask,grad,arc,line,pen,place,restore}=p,r=random(seed);
   place(x,y,a,k);
   const edge='M-7 0C8 -9 27 -24 53 -17Q65 -13 74 -3L74 7Q64 19 39 18Q6 14 -7 0Z';
   shape(edge,grad(28,-18,33,16,'#f9e7a4','#deb261','#a96225','#8a5024','#40301b'),'#512b1c',1.21);
   mask(edge);
   for(let j=0;j<13;j++){
     const t=-16+j*2.8;
     arc(-6,0,33,t*1.45,78,t*.6,j%2?'#fff48384':'#8b261e89',.82+r()*1.5)
   }
   for(let i=0;i<660;i++){
     dot(r()*77,r()*39-19,r()**2*.83+.16,.23+r()*.59,i%3?'#381e0c81':'#fffbbb89')
   }
   arc(4,-5,34,-22,66,-9,'#fff1aeab',3.6);
   restore();
   dot(72,1,5,12,'#542e1b',.04);
   shape('M70 -11Q83 -7 89 -5L105 2Q81 -1 71 12Q77 1 70 -11',
         grad(75,-11,73,11,'#ffde72','#c78029','#5f301b'),'#664021',.83);
   arc(73,-7,78,-7,91,-3,'#fffb99',1.52);
   pen(74,-9,77,-2,73,12,'#c8a643',1.68);
   for(let j=0;j<40;j++){
     const t=r()*56;
     dot(10+t,-9-sin(t*.05)*7.6,.18+r()*.84,.27+r()*.42,'#fffac989');
   }
   drop(p,40,-12,3.5,.9);drop(p,28,12,2.1,.84);
   restore()
 }
 function seta(p,bx,by,x,y,a,size,seed,prepaint){
   const {c,arc,pen,place,restore}=p;
   const mx=x-73*cos(a)*size,my=y-82*size,h=4.24*size;
   arc(bx,by,mx,my,x,y,'#2e1a13',h*1.38);
   arc(bx-1,by,mx-.85,my+1,x,y,'#b9612f',h*.9);
   arc(bx-1.7,by,mx-1.66,my+1.5,x,y-1,'#ffe69a',h*.32);
   for(let j=0;j<7;j++){
     const z=.1+j*.125,b=1-z;
     const u=b*b*bx+2*z*b*mx+z*z*x,v=b*b*by+2*z*b*my+z*z*y;
     if(j%3)drop(p,u-1.74,v+2,1.21+2.61*size,.91)
   }
   if(prepaint){place(x,y,a,size);prepaint(c);restore()}
   else capsule(p,x,y,a,size,seed)
 }
 function well(p,seed){
   const {c,place,restore,dot,shape,orb,grad,mask,pen,arc,line}=p,r=random(seed);
   const rim='M0 -49C-37 -46 -53 -16 -47 16Q-38 52 -3 51Q40 54 49 16 C54 -10 38 -41 0 -49Z';
   shape(rim,grad(0,-48,0,47,'#8bb4a2','#264f4d','#093944','#348882','#e6ffc1'),'#dcffdcba',1.17);
   mask(rim);
   // Inverted island miniature in the highlight.
   c.globalAlpha=.89;place(0,6,PI);
   c.fillStyle=grad(0,-56,0,48,'#a6e6df','#faf1b3','#ebaa58','#286666','#1e4249');
   c.fillRect(-63,-70,126,136);
   dot(23,-17,11,11,'#fffcbe');
   shape('M-65 12Q-47 1 -35 6Q-16 -4 -3 9L17 2L28 8L47 0L65 7L65 23H-65Z','#668281');
   shape('M-52 26Q-23 17 -16 12L0 11Q17 16 25 23L66 28L72 64H-52Z','#183a36');
   for(let i=0;i<62;i++){
     const x=r()*84-41,y=r()*21+13;
     line(x,y,x-2-r()*8,y+.7,i%2?'#ffd688ac':'#08251d99',.32+r()*.72);
   }
   shape('M-12 13L-9 -18H-4L0 12Z','#f6d697','#3b3a29',.75);
   shape('M-9 -12L-3 -13L-2 -6L-10 -5Z','#bc492a');
   shape('M-7 -18L-4 -18L0 12H-4Z','#6435255e');
   shape('M-12 -26L-6 -31L-1 -26L-2 -17L-11 -17Z','#4e3726');
   dot(-6.3,-21.3,3.4,3.7,'#fffccd');
   arc(-12,-18,-7,-16,-1,-18,'#fff0b9',.65);
   line(-6,-31,-6,-34,'#332b26',1.24);
   shape('M-6 -21L-48 -27V-14Z','#fcffd96e');
   for(let [x,y] of [[7,14],[14,17],[-24,17]]){
     pen(x,y,x-.92,y-8,x-2,y-14,'#152e21',1.5);
     for(let j=0;j<5;j++){
       dot(x-1+r()*5-3,y-7-1.9*j,6-j*.61,1.7,'#183a28',.13)
     }
   }
   restore();
   c.globalAlpha=1;
   dot(0,0,51,53,orb(5,1,54,'#fffddf0a',[.54,'#70dccd21'],[.79,'#05282199'],[.93,'#09292195'],'#e6ffdd76'));
   shape('M-38 -15C-30 -40 12 -55 34 -23Q-9 -41 -38 -9Z','#f4fff09e');
   dot(-22,-26,12,6.4,'#ffffffd9',-.49);
   dot(-35,-13,2.8,1.9,'#fffdef',-.5);
   arc(5,45,32,44,39,26,'#f3ffa8e6',3.3);
   restore()
 }
 function bead(p,q,glass){
   const {c,dot,orb,place,restore,grad,shape,arc}=p;
   if(q.wet<=0)return;
   const {u,v,x,y,size:s,wet,fall}=q;
   const tall=q.stretch-.18*wave(fall,0,.4,.46,1);
   if(fall<.13){
     place(u,v);
     const w=3+(1-fall)*s*.42,h=y-v;
     shape('M-4 0Q-2 4 '+(-w)+' '+(h*.51)+'L'+w+' '+(h*.51)+'Q3 4 5 0Q0 1 -4 0Z',
       grad(-w,0,w,0,'#afc8a79c','#478479','#d1f4b9bd'));
     restore()
   }
   place(x,y,0,s/50*(1+.51*(1-wet)),s/50*tall*wet);
   glass(c);
   restore();
   dot(x-.43*s,y-.67*s,24,24,orb(x-.43*s,y-.67*s,24,'#ffffe79c','#fffbd900'))
 }
 function splash(p,q,seed){
   const r=random(seed+6),{x,y,till}=q;
   if(till>0&&till<1.1)for(let j=0;j<26;j++){
     const a=till/(.55+r()*.55),u=(r()-.5)*388,w=52+r()*87;
     if(a<1)drop(p,x+u*a,y-4*a*(1-a)*w+66*a*a,1.51+r()**2*7,(1-a)*.97)
   }
 }
 function create(seed,k){
   const r=random(seed);
   const tiles=Array.from({length:15},(_,i)=>layer([-76,-139,152,152],1.43,p=>sprig(p,seed+597*i,i%3)));
   const cushion=layer([-103,123,1206,631],k,p=>base(p,seed+454,tiles));
   const front=layer([-100,171,1200,578],k,p=>{
     for(let i=0;i<38;i++){
       const x=31*i-80,s=.61+r()*.98;
       p.place(x,ground(x)+99+r()*38,sin(i)*.51,s);
       tiles[(7*i+2)%tiles.length](p.c);p.restore();
     }
   });
   const hazy=layer([-116,-130,1232,776],.41,p=>{
     for(let i=0;i<15;i++){
       const x=r()*1102-56;
       seta(p,x,478,x+60*sin(i*7),50+243*r(),i%2?.61:2.87,.44+.32*r(),seed+i)
     }
   });
   const mist=layer([-104,-107,1208,725],.42,p=>{p.c.globalAlpha=.57;p.c.filter='blur(4px)';hazy(p.c)});
   const glass=layer([-58,-58,116,116],k*2.1,p=>well(p,seed));
   const caps=Array.from({length:6},(_,i)=>layer([-16,-28,126,59],k*1.33,p=>capsule(p,0,0,0,1,seed+i)));
   const stems=[[197,404,218,173,-.16,.83],[329,460,380,254,2.64,.63],[806,416,851,172,.58,.67],[94,455,125,266,2.44,.51],[838,444,798,242,2.57,.71]];
   return (p,t)=>{
     const {c,place,restore,pen}=p,q=dew(t);
     mist(c);
     const r=random(seed);
     for(let i=0;i<39;i++){
       const x=r()*1220-108,y=(r()*900+t*(360+330*r()))%900-220;
       pen(x,y,x+3,y+11,x+5,y+28,'#effffa4d',.37+r()*1.52);
     }
     cushion(c);
     for(const [i,[x,y,u,v,a,s]] of stems.entries()){
       const w=sin(.92*t+i)*4+1.7*cos(1.3*t+.1*i);
       seta(p,x,y,u+w,v+.5*w,a+.019*w,s,seed+i,caps[i])
     }
     seta(p,680,457,q.u+72,q.v-16,2.94,1.04,seed+5,caps[5]);
     for(let [i,[x,y]] of stems.entries()){
       place(x-3,y+35,sin(i)*.3,.72);tiles[5+i](c);restore();
     }
     bead(p,q,glass);splash(p,q,seed);
     const impact=q.till>0?sin(q.till*16)*11*exp(-q.till*3):0;
     place(511,547+impact,.32,1.47);
     tiles[5](c);restore();
     front(c);
   }
 }
 return {create,dew,focus,strike,split}
})();
