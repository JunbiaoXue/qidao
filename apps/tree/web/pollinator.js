/* Each visit follows a single flower head. Only the magnified scene changes:
 * pollination is recorded once by the tree's daily simulation. */
'use strict';
window.TreeBee=(()=>{
 const {cos,sin,PI,abs,hypot,atan2,sqrt,max,min}=Math;
 const {random,wave,rise,layer,leaf}=Twig;
 const axis=x=>559-.265*x+11*sin(.009*x);
 const bloom=[689,axis(689)-68];
 const legs=[[584,236,591,342],[532,250,493,379],[466,248,358,421]];
 function pose(t){
   const land=wave(t,1.05,3.55,8.46,10.22),hover=1-land;
   const touch=wave(t,3.22,3.98,7.84,8.53);
   const probe=touch*(.48+.52*cos(6.32*t));
   const x=523+hover*(10*sin(3.2*t)-80)+3.8*sin(2.8*t);
   const y=222+hover*(-55+11*sin(t*4.38))+2*sin(t*2.76)+5*probe;
   const hx=x+119+9*touch,hy=y+38+9*touch+3*sin(4.1*t);
   const wa=.12*sin(1.67*t)+hover*(.343*sin(t*20.6)-.218)+.111*touch;
   const sweep=-.11+.088*sin(t*2.5)-.07*probe-.19*hover;
   const mouth=[hx+33,hy+28],tip=[
     mouth[0]+(bloom[0]+4*sin(t*4.4)-mouth[0])*touch,
     mouth[1]+7+(bloom[1]+9+7*probe-mouth[1]-7)*touch];
   return {t,x,y,hx,hy,probe,touch,hover,land,wa,sweep,mouth,tip}
 }
 function focus(t){
   const {x,y,hx,hy}=pose(t);
   return {head:[hx+16,hy+3],wing:[x-98,y-67],foot:[x-87,y+88]}
 }
 function floret(p,x,y,size,a,r,pollen=true){
   const {c,dot,arc,shape,place,grad,orb,line,restore}=p;
   place(x,y,a,size);
   dot(0,7,26,21,orb(0,5,25,'#38240da1','#45381800'));
   const n=6,phase=r();
   for(let j=0;j<n;j++){
     const d=j*PI*2/n+phase,u=10*cos(d),v=10*sin(d),s=6.4+r()*5;
     dot(u,v,s,s*.72,orb(u+2,v-2,s+3,'#f3f09a','#bfcb47','#7e922c','#685b1b'),d,'#a8a437',.58);
     line(u,v,u+cos(d)*s,v+sin(d)*s,'#fff7a858',1.16);
   }
   dot(0,0,12,11,orb(-2,2,16,'#a7831a','#d6b325','#fcdf53','#93892a'));
   if(!pollen){restore();return}
   for(let j=0;j<13;j++){
     const d=j*PI*2/13+phase,k=r()*18+8,u=k*cos(d),v=k*sin(d)-6,s=1+r()*2.5;
     arc(cos(d)*5,5+sin(d)*5,.44*u,.46*v,u,v,'#ac791f',2.21);
     arc(cos(d)*5+1,5+sin(d)*5,.47*u+1,.46*v-1,u,v,'#ffed96',1.6);
     dot(u,v,s*1.36,s,orb(u,v-1,1.4*s,'#fffdb0','#ffdd43','#ca7a10'),d,'#d89917',.69);
     dot(u-.5,v-1,s*.84,s*.43,'#fffed0',d);
     if(j%2===0)for(let i=0;i<6;i++)dot(u+r()*4-2,v+r()*4-2,.47,.46,i%3?'#d27906':'#ffffb4')
   }
   restore()
 }
 function fresh(p,x,y,size,r){
   const {dot,arc,orb}=p;
   dot(x,y,size,size*1.2,orb(x-2,y-3,size*1.5,'#faf5ac','#b9cb48','#506f26'),.18);
   arc(x-size,y,x,y-size,x+size,y-4,'#f1e7a2',.94)
 }
 function catkin(p,seed){
   const {c,grad,arc,place,restore}=p,r=random(seed+51);
   leaf(p,57,547,-.53,397,233,3,seed+1,true);leaf(p,290,731,-.1,563,278,0,seed+3,true);
   leaf(p,170,695,.09,441,239,3,seed+4,true);
   arc(-95,axis(-95),414,427,958,axis(958),'#365a1f',23);
   arc(-95,axis(-95)-7,414,420,958,axis(958)-5,'#8eb53c',12.5);
   for(let j=0;j<178;j++){
     const x=959-(j*129.71)%1031-r()*6,y=axis(x)+sin(j*2.434)*(48-19*x/960)*(j<67?.91:1);
     const k=(.75+r()*.54)*(1.34-.73*x/960);
     if(x>856&&j%3){fresh(p,x,y,k*17,r);continue}
     floret(p,x,y,k,j%7,r,x<775||j%4===0)
   }
   for(let i=0;i<11;i++){
     const x=930+i*5;
     fresh(p,x,axis(x)+(i%2?11:-7),12-i*.67,r)
   }
   floret(p,595,370,1.06,.7,r);
   floret(p,bloom[0],bloom[1]+9,1.27,.2,r);

 }
 function flecks(p,r,wide,high,n){
   for(let i=0;i<n;i++){
     const x=(r()-.5)*wide,y=(r()-.5)*high;
     p.dot(x,y,.18+1.2*r()**2,.12+.65*r(),i%3?'#fff8bb58':'#150f0c96',r()*2)
   }
 }
 function abdomen(p,seed){
   const {c,shape,dot,mask,grad,orb,pen,arc,restore}=p,r=random(seed+5872);
   const d='M-4 1Q-26 -55 -105 -63C-169 -67 -217 -39 -238 -15Q-249 0 -238 11Q-204 51 -144 60Q-53 70 -4 1Z';
   shape(d,grad(0,-66,0,67,'#f5e1a2','#e7a743','#d8811f','#a4681a','#773815','#462822'));
   mask(d);
   for(let i=0;i<6;i++){
     const x=-66-38*i,v=x-17,m=x+38;
     const band='M'+x+' -75Q'+m+' -7 '+(x+2)+' 77L'+(v-3)+' 77Q'+(m-27)+' 3 '+v+' -75Z';
     shape(band,grad(0,-62,1,55,'#3b2921','#322625','#221c1b','#322628','#151618'));
     arc(v,-75,m-27,3,v-3,77,'#5a3016cc',5);
     arc(v-1,-75,m-29,3,v-5,77,'#f9c565',2.1);
     for(let k=0;k<104;k++){
       const y=-66+r()*128,a=x+18*(1-(y/74)**2);
       pen(a,y,a-8,y-2,a-14-r()*14,y+sin(y*.056)*3,i%2?'#cfba786d':'#fff1b43f',.47+r()*.65)
     }
   }
   p.place(-114,0);flecks(p,r,273,138,2600);restore();
   dot(-135,-42,107,33,orb(-139,-45,88,'#ffe3a972','#ffeecc00'));
   shape(d,null,grad(0,-55,0,10,'#fff8c59e','#fbe39b2e','#efffe000'),9);
   restore();
   for(let i=0;i<76;i++){
     const x=-229+r()*110,y=61-.0039*(x+135)**2;
     pen(x,y-6,x-8,y-4,x-13-r()*5,y,'#e9be7278',.72)
   }
   for(let i=0;i<234;i++){
     const x=-175+148*r(),y=-57+(x+114)**2*.0038+5*r();
     pen(x,y,x-9,y-11,x-17-r()*4,y-13,'#fff3beae',.73)
   }
 }
 function thorax(p,seed){
   const {dot,orb,arc,line,pen,shape,grad,restore}=p,r=random(seed+1917);
   dot(0,0,96,79,orb(-28,-37,125,'#f8cd70','#dc9235','#944b21','#302326','#1c1916'),.15);
   dot(51,12,48,49,orb(30,8,58,'#271810','#331f1643','#8c4e2200'));
   // Fur grows from the shoulders towards the rear and out along each side.
   const gold=['#ffde88','#c99248','#bc843d','#9a6929','#d6a449','#db9f43'];
   const shade=['#b07839','#90521d','#69442b','#643719','#9c622d','#3d2417'];
   for(let i=0;i<4150;i++){
     const a=r()*PI*2,n=r()**.55,u=86*n*cos(a),v=68*n*sin(a);
     const x=u-.1*v,y=v+.12*u;
     const k=7+15*r(),dx=k*(cos(a)*.67-.62),dy=k*sin(a);
     const color=(y<-2||x<1&&y<15?gold:shade)[Math.floor(6*r())];
     pen(x,y,x+dx*.4+2,y+dy*.47-3,x+dx,y+dy,color,.32+r()*1.84);
   }
   for(let j=0;j<100;j++){
     const a=-PI*r(),x=83*cos(a),y=75*sin(a)+.11*x;
     pen(x,y,x-3,y-7,x+18*cos(a)-7,y-17*r(),'#fff9d09b',.91)
   }
   dot(-41,0,83,73,orb(-38,7,82,'#ffd36446','#add4b400'));
 }
 function head(p,seed){
   const {dot,arc,shape,mask,orb,grad,pen,restore}=p,r=random(seed+1);
   const outline='M-47 -27Q-39 -65 19 -53Q57 -37 53 2Q50 43 26 51Q-29 57 -43 17Q-56 -1 -47 -27Z';
   shape(outline,orb(23,-31,88,'#a5662d','#55341e','#2e201a','#231b1c'),'#422919',2.5);
   mask(outline);
   flecks(p,r,110,117,760);
   restore();
   for(let j=0;j<663;j++){
     const x=r()*76-43,y=-40-8*cos(x*.055)+r()*19;
     pen(x,y,x+6,y-8,x+(r()-.5)*19,y-11*r(),j%4?'#ffbc50ba':'#fff2b6bd',.62+1.33*r())
   }
   const eye='M-25 -31C1 -53 40 -16 24 23Q11 47 -11 36C-28 28 -46 -9 -25 -31Z';
   shape(eye,orb(7,-15,59,'#634739','#231d20','#0f1018','#43403a'),'#8d652e',2.67);
   mask(eye);
   for(let j=-10;j<10;j++) for(let u=-9;u<10;u++){
     const x=u*4.58+(j%2)*2.21,y=j*4.3;
     dot(x,y,2.23,2.09,(u*j)%3?'#090e1892':'#40333395',.53,'#90866955',.43);
     dot(x+1.1,y-1.22,.51,.46,'#b3bfc826')
   }
   shape('M-26 -19Q-6 -44 12 -23Q25 -7 22 1Q5 -27 -23 -11Z','#f4fbff50');
   dot(6,-19,8,4.4,'#fff9d99a',.41);
   dot(15,-9,2.1,2.5,'#deded7b8');
   arc(-26,7,-14,40,9,34,'#be804d91',2);
   restore();
   for(let i=0;i<114;i++){
     const x=33+r()*10,y=r()*56-25;
     pen(x,y,x+5,y+8,x+12*r(),y+18*r(),i%3?'#e0a64dba':'#4f291b',.5+r()*.74)
   }
 }
 function wings(p){
   const {c,shape,mask,line,grad,arc,pen,dot,restore}=p,r=random(4782);
   const outline='M4 3C-52 -12 -164 -78 -244 -50C-295 -34 -270 14 -233 35C-158 67 -51 19 4 3Z';
   shape(outline,grad(-111,-37,-141,52,'#fffbeaaa','#80c2c545','#ecd8c07f','#a1c5c773','#f7fcf687'),'#795939ce',2.6);
   mask(outline);
   for(let j=0;j<1500;j++){
     dot(-r()*287,r()*114-61,.24+r()*.9,.33,j%4?'#805e376d':'#f2fff987',r()*.5)
   }
   for(let j=0;j<8;j++)line(-50-29*j,-66,-16-29*j,58,'#fffcd027',4+j*1.8);
   const veins=[
     'M-6 1Q-166 -68 -245 -44','M-12 1Q-171 -25 -256 -37',
     'M-10 3Q-140 27 -239 31L-251 12Q-182 16 -149 -13',
     'M-33 0Q-80 0 -125 4L-149 -13L-168 -30L-151 -42',
     'M-89 -24Q-125 -13 -136 1Q-143 10 -138 39',
     'M-168 -31Q-206 -27 -226 -8L-227 12L-210 28L-195 43',
     'M-170 -4L-198 -25L-195 -43','M-195 8L-206 -23L-238 -35',
     'M-182 5Q-198 24 -175 47','M-68 3Q-103 14 -112 34',
     'M-252 16Q-244 -10 -228 -10','M-218 -36Q-249 -22 -269 -21'];
   for(let j=0;j<veins.length;j++){
     const w=j===0?4.5:j<3?2.82:1.42;
     shape(veins[j],null,'#624021d9',w);
     c.save();c.translate(-.6,-1.16);shape(veins[j],null,'#fff7bdc6',w*.43);c.restore();
   }
   shape('M-178 -49Q-225 -58 -242 -46L-193 -41Z','#744521af');
   arc(-237,-52,-137,-63,-43,-17,'#fffbd4',4.7);
   restore()
 }
 function joint(q,j,rear){
   const [sx,sy,tx,ty]=legs[j],sep=rear?26:0;
   const x=sx+q.x-523+sep*.32,y=sy+q.y-222-(rear?9:0),tick=q.t;
   const step=(j===0||j===1?wave(tick,4.25+j,4.51+j,4.56+j,4.88+j):0);
   const X=tx+sep+q.hover*(q.x-508+sin(j*4+tick*5)*17+12)+rear*(j-1)*11;
   const Y=ty-sep*.09+q.hover*(q.y-226-21+j*3)-step*19;
   const z=rear?-1:1;
   const kneeX=x+[20,-38,-92][j]-12*step+sep*.19,kneeY=y+[30,49,33][j]+sin(tick*5+j)*4;
   return {x,y,kneeX,kneeY,X,Y,u:X+[-34,18,29][j],v:Y-[27,39,51][j]-z*step}
 }
 function leg(p,q,j,rear,pouch){
   const {c,line,dot,place,arc,grad,restore,pen,shape}=p;
   const {x,y,kneeX:h,kneeY:k,X,Y,u,v}=joint(q,j,rear);
   const dark=rear?'#2a1d1b':'#291817',lit=rear?'#5b3b22':'#985521',shine=rear?'#9f753c':'#dda255';
   for(let [d,e,m,n,b] of [[x,y,h,k,j===2?22:12],[h,k,u,v,j===2?16:10],[u,v,X,Y,6]]){
     const len=hypot(m-d,n-e);
     place(d,e,atan2(n-e,m-d));
     const fill=grad(0,-b*.5,1,b*.5,shine,lit,dark,'#201c1a');
     dot(len*.5,0,len*.56,b*.5,fill,0,dark,1.02);
     line(2,-b*.22,len*.77,-b*.24,'#f9c4745c',1.23);
     for(let a=1;a<21;a++){
       const dx=len*a/22,dy=b*.5*sin(a*PI/22)*(a%2?1:-1);
       pen(dx,dy,dx+3,dy*1.5,dx+9+sin(a)*4,dy*2,iColor(a),.5+a%2*.41)
     }
     restore();
   }
   function iColor(a){return a%3?'#572810ce':'#ffdf78cd'}
   dot(u,v,5.2,6.1,dark);
   dot(u+2,v-2,2.3,2.1,shine);
   dot(h,k,j===2?9:6,j===2?8:6,dark);
   for(let a=1;a<=4;a++){
     const b=a/4,px=u*(1-b)+X*b,py=v*(1-b)+Y*b;
     dot(px,py,3.32,3.11,rear?'#221914':'#58341d',0,dark,.9);
     pen(px-2,py,px-5,py+2,px-6,py+7,'#572b19ad',.87);
   }
   pen(X,Y,X-4,Y+11,X+8,Y+11,dark,5);
   pen(X,Y,X+2,Y+7,X+14,Y+7,dark,3);
   if(j===2&&!rear){
     place((u+h)*.5-6,(v+k)*.5,atan2(v-k,u-h)-1.57,.94+.13*q.touch);
     pouch(c);restore()
   }
 }
 function pellets(p,seed){
   const {dot,orb}=p,r=random(seed+731);
   dot(0,0,21,29,orb(8,-12,42,'#fff481','#f5b836','#dc7410','#572c1b'),-.09);
   for(let i=0;i<540;i++){
     const a=2*PI*r(),z=r()**.46;
     const u=22*z*cos(a),v=29*z*sin(a),w=.41+1.93*r();
     dot(u,v,w,w*.8,v<3?(i%3?'#ffcf39b2':'#fff6a3cf'):i%3?'#ffa91ae1':'#a2431996',a,'#8241112e',.45)
   }
 }
 function feeler(p,q,rear){
   const {arc,line,dot,pen}=p;
   const x=q.hx+39,y=q.hy-7,z=rear?-1:1;
   const h=x+43+13*sin(q.t*1.94+z),k=y-28-12*z+9*cos(q.t*2.5);
   const u=h+49+z*4,v=k+30+13*sin(q.t*3.2+z);
   const col=rear?'#51341e':'#241a1b';
   arc(x,y,x+17,y-29,h,k,col,4.91);
   arc(h,k,h+25,k-4,u,v,col,4.13);
   dot(x,y,5,5,col);dot(h,k,4,3.8,col);
   arc(h+2,k-1,h+24,k-6,u,v-2,'#ffcb7791',1.21);
   dot(u,v,6.2,3.4,col,.79);
 }
 function tongue(p,q){
   const {mouth:[x,y],tip:[X,Y],touch}=q;
   p.line(q.hx+21,q.hy+13,x,y,'#2b1812',16);
   p.arc(x,y,x+2,y+13,X,Y,'#311510',7);
   p.arc(x+1,y,x+4,y+12,X+1,Y,'#c1893c',2);
   p.dot(X,Y,5,3.6,'#6d300d')
 }
 function pollen(p,q,seed){
   const r=random(seed+966);
   for(let i=0;i<50;i++){
     const start=3.92+4.48*r(),a=(q.t-start)/1.34;
     const d=-37+r()*93,f=38+r()*43,w=1.1+1.2*r();
     if(a<0||a>1)continue;
     p.c.globalAlpha=.89*sin(PI*a);
     p.dot(bloom[0]+d*a,bloom[1]-a*f+a*a*64,w,w*.8,'#ffe281',1,'#fff5bc',.86)
   }
   p.c.globalAlpha=1
 }
 function create(seed,k,isolated=false){
   const shade=!isolated&&layer([389,213,731,570],.28,p=>leaf(p,1178,292,2.47,547,303,3,seed+7));
   const flowers=!isolated&&layer([-103,170,1206,583],k,p=>{
     p.c.save();p.c.filter='blur(4px)';p.c.globalAlpha=.64;shade(p.c);p.c.restore();
     catkin(p,seed)
   });
   const trunk=layer([-137,-124,266,245],k*1.59,p=>thorax(p,seed));
   const bands=layer([-273,-101,293,188],k*1.33,p=>abdomen(p,seed));
   const crown=layer([-76,-81,155,158],k*1.86,p=>head(p,seed));
   const membrane=layer([-293,-72,324,138],k*1.3,wings);
   const pouch=layer([-28,-38,56,76],k*1.7,p=>pellets(p,seed));
   return (p,t)=>{
     const {c,place,dot,orb,restore}=p,q=pose(t);
     if(!isolated){
       flowers(c);
       place(530,379,-.28,1,.27);
       c.globalAlpha=.54*q.land;
       dot(0,0,242,234,orb(0,0,244,'#301905e6','#3a270e00'));
       restore()
     }
     const {x,y}=q;
     for(let i=0;i<3;i++)leg(p,q,i,true,pouch);
     place(x-44,y+2,q.sweep);bands(c);restore();
     let flap=q.wa;
     function wing(a,k,l,alpha=1){
       const beat=.5+.5*sin(t*20.6);
       const bound=(y-71)/(294*k);
       place(x-1,y-37,min(a,bound),k*(1-q.hover*.12*beat),l*(1-q.hover*(.32+.21*beat)));
       c.globalAlpha=alpha;membrane(c);restore()
     }
     wing(.398+flap*.74,.81,.84,.74);
     wing(.28+flap*.46,.63,.54,.78);
     place(x,y,.02*sin(5*t));trunk(c);restore();
     feeler(p,q,true);
     tongue(p,q);
     place(q.hx,q.hy,.13*q.probe);crown(c);restore();
     feeler(p,q,false);
     for(let i=0;i<3;i++)leg(p,q,i,false,pouch);
     if(q.hover>.03){
       const blur=q.hover*.28*abs(cos(20.6*t));
       wing(.34+flap,1.04,.89,blur);wing(.09+flap,1.04,.89,blur)
     }
     wing(.027+flap*.52,.62,.73,.91);
     wing(.24+flap*.75,1.08,.97);
     pollen(p,q,seed)
   }
 }
 return {create,pose,focus,bloom,joint}
})();
