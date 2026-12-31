/* A single visit, from perching to plucking one seed. The parent branch,
 * two feet, moving bill and detached seed share plate coordinates. */
'use strict';
window.TreeBird=(()=>{
 const {PI,sin,cos,sqrt,hypot,atan2,min,max,abs,pow}=Math;
 const {layer,limit,ease,wave,rise,wood,leaf,random}=Twig;
 const turn=(x,y,a)=>[x*cos(a)-y*sin(a),y*cos(a)+x*sin(a)];
 const anchored=(ax,ay,x,y,a)=>{
   const [u,v]=turn(x,y,a);
   return [ax+u,ay+v]
 };
 const hip=[475,284],grip=5.04;

 function pose(t){
   const dip=wave(t,3.73,4.96,5.13,5.77),jerk=wave(t,5.15,5.57,5.61,6.38);
   const look=wave(t,.92,1.14,1.8,2.02)-.6*wave(t,2.63,2.85,3.1,3.54);
   const tilt=wave(t,6.55,6.87,7.28,7.89);
   const gulp=wave(t,7.13,7.25,7.38,7.87);
   const whisk=wave(t,8.88,9.01,9.18,9.56)-.65*wave(t,9.56,9.72,10.1,10.4);
   const breath=1.4*sin(t*3.54)+.57*sin(t*6);
   const ba=-.224*dip+.034*jerk+.012*look+.0095*breath;
   const hx=hip[0]-5*dip,hy=hip[1]+4*dip+breath;
   const [nx,ny]=anchored(hx,hy,-92,-123,ba);
   const x=nx-13*dip-3*look-2*tilt;
   const y=ny+3*dip-8*tilt-3*look+3*whisk+sin(t*4.6);
   const a=.079+.148*look-.19*wave(t,2.64,3.29,3.95,4.76)
        -.788*dip+.125*jerk+.404*tilt+.12*gulp+.179*whisk+.024*sin(3.5*t)+.009*sin(11*t);
   const jaw=.29*wave(t,4.44,4.95,5.02,5.09)+.237*wave(t,5.02,5.09,6.77,7.35)
       +.126*wave(t,6.72,6.91,7.23,7.38)+.079*wave(t,9.8,9.87,9.94,10.12);
   const wing=-.053*dip-.007*breath+.047*whisk;
   const tail=-.069+.026*sin(t*2.32)+.066*dip+.143*wave(t,2.1,2.28,2.34,2.88)-.13*wave(t,7.8,7.96,8.07,8.49);
   const shut=max(...[.58,2.53,4.1,5.18,7.19,9.63,11.03].map(q=>wave(t,q,q+.067,q+.088,q+.163)));
   return {x,y,a,hx,hy,ba,nx,ny,breath,tail,wing,shut,tilt,gulp,jaw,dip}
 }
 function centre(q,d=78){
   const [u,v]=turn(-d,5.3,-q.jaw*.22);
   return anchored(q.x,q.y,u-68,v-10,q.a)
 }
 const seedPoint=centre(pose(grip));
 function kernel(q,t){
   if(t<grip)return seedPoint;
   const distance=78+4*wave(t,6.68,6.83,6.84,6.97)-81*rise(t,6.89,7.24);
   return centre(q,distance)
 }
 function focus(t){
   const q=pose(t),eye=anchored(q.x,q.y,-41,-25,q.a);
   const bill=centre(q);
   return {eye,beak:[.47*eye[0]+.53*bill[0],.47*eye[1]+.53*bill[1]+12],wing:anchored(q.hx,q.hy,55,-55,q.ba),foot:[467,361]}
 }
 function whiteSeed(p,x,y,a,k,tag=0){
   const {dot,shape,arc,grad,orb,restore,place}=p,r=random(tag+147);
   place(x,y,a,k);
   const edge='M-9 2Q-10 -7 -2 -10Q6 -10 9 -4Q13 5 4 10Q-5 13 -9 2Z';
   shape(edge,orb(-4,-4,16,'#fffef2','#f7f0dc','#c8bda9','#716456'),'#876341',.51);
   for(let j=0;j<130;j++){
     const t=r()*PI*2,d=8.6*r()**.43;
     dot(d*sin(t),d*cos(t),.15+r()*.6,.18+r()*.44,j%3?'#9877594a':'#fffcd4be')
   }
   arc(-8,-3,-5,-10,1,-9,'#fffce7',1.36);
   dot(5,6,2.5,1.21,'#7e5a3b',-.79);dot(4,6,.8,.56,'#3c3222',-.79);
   restore()
 }
 const bark=x=>382-.13*(x-475)+5*sin(x*.016)+2.25*sin(x*.048);
 function limb(p,seed){
   const {c,dot,line,shape,mask,arc,pen,grad,orb,place,restore}=p,r=random(seed+48);
   const shell=new Path2D();
   for(let i=0;i<=590;i++){
     const x=i*2-90,y=bark(x)+3*(r()-.46);
     if(i)shell.lineTo(x,y);else shell.moveTo(x,y)
   }
   for(let i=590;i>=0;i--){
     const x=i*2-90;shell.lineTo(x,bark(x)+75-.051*x+6*sin(x*.011)+4*r())
   }
   shell.closePath();
   shape(shell,grad(425,378,432,443,'#c59d6f','#715440','#6d5746','#49352e','#231e1e','#584234'));
   mask(shell);
   for(let j=0;j<2110;j++){
     const x=1260*r()-120,z=r(),h=(80-.048*x)*z,y=bark(x)+h;
     const u=4+162*r()**4,col=r();
     c.globalAlpha=.38+r()*.62;
     const k=col>.45?'#241917a9':z<.21?'#ffdfa180':'#dac8a664';
     pen(x,y,x+u*.48,y-u*.039+sin(x*.17)*3,x+u,bark(x+u)+h*.94,k,.69+r()**3*13);
     if(j%3===0)arc(x,y,x+u*.36,y-u*.065-2,x+u*.7,y-u*.091-1,'#180f0c8c',.28+r()*1.82);
   }
   c.globalAlpha=1;
   for(let j=0;j<63;j++){
     const x=r()*1060,z=r()*.71,y=bark(x)+z*(76-.056*x),s=r()*6+2;
     for(let i=0;i<42;i++){
       const a=x+(r()-.5)*s*7,b=y+(r()-.5)*s*2-(a-x)*.13,l=.14+s*r()**2*.89;
       dot(a,b,l,l*.74,i%3?'#8e907fa3':'#95ac91b8',r()-.66);
       if(i%3===0)arc(a-l*.9,b-l*.2,a-l*.44,b-l,a+l*.38,b-l*.68,'#d7d7ad96',.78)
     }
   }
   for(let i=0;i<2100;i++){
     const x=r()*1040,y=bark(x)+(64-.048*x)*r();
     dot(x,y,.4+r()**2*3,.32+r(),i%2?'#150e0ec5':'#dbc8929f',r()*.7-.5)
   }
   c.fillStyle=orb(469,385,245,'#161219ab','#28161200');c.fillRect(158,293,738,202);
   restore();
 }
 function splitFruit(p,x,y,a,k,tag,empty=false){
   const {c,dot,shape,grad,arc,place,restore}=p;
   place(x,y,a,k);
   shape('M-13 4Q-20 3 -21 -5Q-8 -2 -8 -17Q-1 -9 6 -16Q12 -10 20 -10L17 3L3 9Z',
     grad(-18,-4,20,3,'#916541','#3c291e','#624534','#2d201b','#7e5a3f'),'#3d271b',.83);
   whiteSeed(p,-9,-2,-1,.98,tag);
   whiteSeed(p,6,5,.45,.95,tag+1);
   if(!empty)whiteSeed(p,2,-10,-.63,.97,tag+2);
   shape('M-20 -4Q-9 7 -4 4Q-3 16 8 14Q10 6 20 -4Q19 10 7 18Q-12 14 -20 -4',
         grad(-13,4,15,18,'#906041','#42291e','#291f1c','#8f5c34'));
   arc(-15,2,-7,16,7,15,'#e0a162',1.18);
   restore()
 }
 function fruiting(p,seed){
   const {arc,pen,dot,place,restore}=p,[x,y]=seedPoint, r=random(seed+91);
   const forks=[[x-4,y+16,x-9,y+49],[x-73,y+59,x-32,y+84],
     [x-25,y+124,x-38,y+101],[x+54,y+64,x-28,y+86],[x-95,y-9,x-87,y+33],[x-124,y+28,x-87,y+33]];
   wood(p,245,bark(245)+15,180,y+100,12.5,8,seed+1);
   wood(p,180,y+100,143,y+31,6,3.4,seed+3);
   wood(p,185,y+103,x-9,y+49,6.3,3.8,seed+5);
   wood(p,x-9,y+51,x-26,y+37,3.8,1.86,seed+6);
   wood(p,x-9,y+51,x+33,y+49,3.2,2,seed+8);
   for(let i=0;i<forks.length;i++){
     const [a,b,m,n]=forks[i];
     wood(p,m,n,a,b,3.7,1.9,seed+19*i);
     splitFruit(p,a,b,i===0?.17:r()*2-1,i===0?1:.74+r()*.22,seed+i*98,i===0);
   }
   for(let [u,v,a] of [[x-35,y+101,.8],[x-83,y+37,-.8],[205,413,-2.2]]){
     place(u,v,a,1);
     dot(-1,0,6,11,'#583828');arc(-4,4,-5,-4,1,-8,'#d49156',1.4);
     pen(0,2,-10,0,-14,-9,'#532a1e',4.6);
     restore()
   }
 }
 function woodscape(p,seed){
   const {c,place,restore,orb,dot}=p;
   place(-48,574,-.74);
   leaf(p,2,5,.39,363,216,2,seed+8,true);
   leaf(p,0,0,-.57,221,163,1,seed+4,true);
   restore();
   leaf(p,875,384,.68,338,202,2,seed+9,true);
   leaf(p,966,349,2.01,243,121,1,seed+28,true);
   wood(p,628,382,822,451,20,10,seed+8);
   wood(p,822,451,949,571,10,4.5,seed+7);
   wood(p,822,451,927,460,9,2.8,seed+9);
   wood(p,927,460,1040,522,3.4,1,seed+17);
   limb(p,seed);
   fruiting(p,seed);
   wood(p,713,bark(713)+7,776,517,10,3.3,seed+27);
   leaf(p,776,517,2.18,175,112,2,seed+18,true);
   leaf(p,776,517,.43,216,136,1,seed+19,true);
   for(let [x,y,w,a] of [[246,bark(245)+14,13,.49],[713,bark(713)+11,11,.83],[822,451,10,.54],[180,seedPoint[1]+100,8,.86]]){
     place(x,y,a);
     dot(0,0,w*2,w,orb(-6,0,w*1.63,'#66432e','#71503a','#52382800'));
     p.c.beginPath();p.c.ellipse(0,1,w*1.33,w*.94,.18,0,PI*2);p.c.clip();
     for(let i=0;i<32;i++){
       const v=w*sin(i*7),u=w*cos(i*19);
       p.pen(u-w,v,u,v-2,u+w+i%8,v+sin(i)*3,i%3?'#20151a7c':'#e7c69854',.8+i%4)
     }
     restore()
   }
   dot(170,191,313,296,orb(170,191,313,'#ffebb227','#fbcd7800'));
 }
 // On the folded wing each vane has a shaded inner web, a shaft and a
 // feathered edge. The long flight feathers are not scaled body textures.
 function plume(p,x,y,X,Y,w,tone,round,r){
   const {c,place,dot,mask,shape,pen,line,arc,grad,restore}=p,len=hypot(X-x,Y-y);
   place(x,y,atan2(Y-y,X-x),len/100,w/20);
   const outline=round?'M1 0Q18 -18 50 -18Q91 -17 97 -6Q107 4 94 11Q79 22 47 17Q25 15 1 0Z':
     'M0 0C10 -11 51 -27 93 -10Q105 -6 97 6C66 15 39 19 0 0Z';
   shape(outline,grad(63,-18,59,16,tone[0],tone[1],tone[2],tone[3]),tone[3],.7);
   mask(outline);
   shape('M1 0Q49 -5 101 -1L100 20H0Z',grad(8,10,86,6,'#10192041','#1019200e'));
   for(let side of [-1,1]){
     const N=round?20:50;
     for(let j=0;j<N;j++){
       const h=(j+.45*r())*97/N,b=24+14*r(),u=(h/50-1)**2-2;
       pen(h,u,h+b*.61,u+8*side,h+b,u+20*side,j%3?'#f8efb12e':'#070d1636',.3+r()*.76);
     }
   }
   arc(3,.2,43,-4,99,-.31,'#14171671',1.22);
   pen(1,0,48,-5,98,-.7,tone[4],1.5);
   shape(outline,null,tone[5],1.9);
   restore();restore()
 }
 function fluff(p,s,x,y,l,w,a,left,right){
   const {pen,arc}=p,r=cos(a),z=sin(a),lx=x+r*l,ly=y+z*l;
   pen(x-z*w*.45,y+r*w*.45,x+l*r*.7-z*w*.35,y+l*z*.7+r*w*.35,lx,ly,left,w);
   pen(x+z*w*.45,y-r*w*.45,x+l*r*.58+z*w*.55,y+l*z*.58-r*w*.55,lx,ly,right,w);
   if(s%3===0)pen(x,y,lx-.25*l*r-z*w*.3,ly-.25*l*z+r*w*.3,lx+r*2,ly+z*2,'#fffadf31',.57)
 }
 function fan(p,seed,white){
   const r=random(seed+65),{c,dot,orb}=p;
   const dark=white?['#7c7951','#484836','#35352d','#222821','#b3af7274','#e8dfab84']:
     ['#464747','#2e3136','#25262b','#14161c','#8278699c','#8388805a'];
   const lit=white?['#b9ae4c','#787436','#444428','#33372c','#ede59273','#d5cf7f93']:
     ['#4e5961','#33373b','#29272b','#15181e','#94877f93','#596266a9'];
   for(let j=0;j<6;j++){
     plume(p,555+j*9,245-j*5,862+j*9-abs(j-3)*6,330-8*j,16+2*r(),j<3?dark:lit,true,r);
   }
   dot(643,260,104,43,orb(628,249,106,'#110f12a8','#150e0e00'),.2)
 }
 function body(p,seed,white){
   const {dot,shape,line,arc,pen,orb,grad,mask,restore}=p,r=random(seed);
   const torso='M321 164C328 137 353 104 404 128C453 146 509 147 560 179Q581 187 604 205C630 223 650 242 690 264Q638 290 606 309Q554 337 487 340C417 346 381 322 350 287C320 249 311 210 321 164Z';
   const colors=white?['#7e7038','#938b43','#6f663b','#877f5c','#a69d7d','#d7cdb4','#efebdc','#dad4ba']:
     ['#475057','#394249','#2d3339','#29272a','#1f2327','#181820','#363739','#2b2c30'];
   shape(torso,grad(402,127,366,320,...colors));
   mask(torso);
   dot(373,217,186,145,orb(336,201,163,white?'#e1d5bdab':'#8f928544','#fff9e000'));
   dot(533,313,165,75,orb(483,306,174,'#1514206c','#23120e00'));
   dot(332,200,89,126,orb(310,172,93,white?'#fff3d382':'#e6c99352','#ffcf9c00'));
   // Down on the breast follows short arcs, changing direction towards the belly.
   for(let i=0;i<4700;i++){
     const x=307+r()*385,y=118+r()*222;
     const a=max(.17,1.58-(x-307)*.008)-(y-150)*.0027+.28*r(),h=3+pow(r(),1.5)*21;
     fluff(p,i,x,y,h,.12+r()**2*2.96,a,r()<.8?'#12182624':'#41301d26',
       white?'#fff6ce2e':i%2?'#f9f0ae11':'#d3ecf315');
   }
   const underwing=white?['#796b52','#c4b48a','#aea487','#716849','#f3daa651','#fff2d870']:
     ['#222427','#242527','#201e22','#18181e','#747f8062','#756b5f43'];
   for(let i=0;i<26;i++){
     const x=414+r()*144,y=321-(x-423)*.23-29*r();
     plume(p,x,y,x+57+r()*65,y+22+r()*11,8+r()*6,underwing,true,r);
   }
   for(let j=0;j<680;j++){
     const x=312+r()*216,y=r()*68+286;
     fluff(p,j,x,y,3+20*r(),.31+r()*1.82,max(.08,1.4-(x-317)*.009),'#14120f18',white?'#fff9cc46':'#fbf1d816')
   }
   shape(torso,null,grad(338,142,470,230,'#ffecb5c4','#fff3ca33','#18162100'),6.2);
   restore();
   if(white){
     shape('M316 170Q345 189 367 163Q393 183 423 200Q363 196 323 215Z',
          grad(340,166,342,214,'#453a2c','#69584b','#97927144'));
     for(let i=0;i<94;i++){
       const x=319+r()*78,y=183+r()*23;
       fluff(p,i,x,y,6+11*r(),1+r()*3,1.36+r()*.61,'#483f283c','#d7c39851')
     }
   }
   for(let i=0;i<512;i++){
     const t=r(),x=344+t*245,y=277+55*sin(pow(t,.71)*PI)+34*t-26*t*t+6*r();
     const a=1.2-1.77*t;
     fluff(p,i,x,y-7,6+r()*17,.49+r()*1.92,a,white?'#6b655165':'#26232467',white?'#ffebbb6e':'#a6927941')
   }
   for(let i=0;i<216;i++){
     const u=i/216,x=315+64*pow(u,2.3)+7*r(),y=172+130*u;
     pen(x+4,y,x-3,y+6,x-1+u*10,y+8+r()*13,i%4?'#ffe8b96b':'#463e3354',.31+r()*1.71)
   }
 }
 function wing(p,seed,white){
   const {c,dot,arc,pen,mask,grad,orb,shape,restore}=p,r=random(seed+314);
   const grey=white?['#817451','#564f37','#464130','#27281f','#dacf8c7c','#f4e1819e']:
     ['#63625d','#4b4742','#333235','#171a21','#bdb7a97c','#e4d8b348'];
   const olive=white?['#a49b3c','#767630','#484c2c','#2f3024','#f7f0975c','#d1ca6e97']:
     ['#43515d','#39434f','#30353b','#1a1e25','#bbc0bb75','#a5b1b946'];
   const coat=white?['#807d32','#717734','#5b6132','#3b3e2b','#e9c95559','#cacf757b']:
     ['#3b4a50','#313c45','#212a37','#15191f','#b8ceb858','#8595995c'];
   const silhouette='M398 171C440 141 509 153 554 177C599 198 630 231 690 293Q613 304 548 299Q461 292 415 247Q378 213 398 171Z';
   c.save();c.translate(-5,11);
   shape(silhouette,grad(408,270,530,183,'#160e135c','#15171c9d','#0b0d131e'));c.restore();
   shape(silhouette,grad(420,142,430,290,white?'#898242':'#455055',white?'#32382b':'#29303b',white?'#4f4b35':'#1f242c'));
   for(let i=0;i<10;i++){
     const x=456+i*5,y=234-i*4,z=abs(i-5);
     plume(p,x,y,666+i*8-z*5,300-i*5.4,15.6-i*.26,i<5?grey:olive,false,r);
   }
   for(let i=0;i<10;i++){
     const u=i/9;
     plume(p,414+31*u,212-u*39,525+133*u,288-47*u,18.2+i*.29,i%3?olive:grey,false,r)
   }
   for(let i=0;i<3;i++)plume(p,470,167+i*8,645-i*16,226-i*5,18-i*.8,coat,false,r);
   for(let i=0;i<12;i++){
     const u=i/11;
     plume(p,401+44*u,201-u*33,476+113*u,269-68*u,14+r()*4,i%3?coat:olive,true,r)
   }
   shape('M389 187Q423 119 516 170Q541 192 561 204Q512 187 496 220Q442 251 412 235Q383 222 389 187',
      grad(421,152,405,238,white?'#aaa85a':'#455560',white?'#757c34':'#303c46',white?'#5b602f':'#22262d'));
   for(let row=2;row>=0;row--)for(let j=0;j<12;j++){
     const u=j/11,x=393+77*u+row*10,y=185-u*20+row*15;
     const len=32+23*u+11*r();
     plume(p,x,y,x+len,y+32-u*11+3*r(),9.4+3.7*r(),row===2&&j%3===0?olive:coat,true,r);
   }
   const shoulder='M387 185C400 141 475 139 526 171Q501 190 476 191Q446 226 404 226Q376 219 387 185';
   shape(shoulder,grad(425,151,416,220,white?'#a29d52':'#4e5d69',white?'#80803a':'#303c42',white?'#696630':'#282c35'));
   mask(shoulder);
   for(let i=0;i<730;i++){
     const x=375+r()*148,y=145+81*r(),a=1.38-.0073*(x-375)+.47*(r()-.5);
     fluff(p,i,x,y,9+17*r(),.6+r()*3.4,a,'#15211f26',white?'#ffff9029':'#f4ece418')
   }
   restore();
   for(let i=0;i<234;i++){
     const a=.12+1.48*r(),x=429+62*cos(a)+r()*13,y=174+36*sin(a)+r()*6;
     fluff(p,i,x,y,9+21*r(),1+r()*3.8,.7+r()*.21,'#12161048',white?'#ffea6c39':'#a5bece32')
   }
   dot(459,185,133,57,orb(435,161,102,'#ffe4a525','#f7edbe00'));
 }
 function legs(q,j){
   const x=j===0?433:504,y=bark(x)+1.5, [sx,sy]=anchored(q.hx,q.hy,-25+67*j,12,q.ba);
   // Two rigid links between hip feathers and the planted toes.
   const dx=x-sx,dy=y-sy,d=hypot(dx,dy),m=(56*56-47*47+d*d)/(2*d),h=sqrt(max(0,56*56-m*m));
   return {sx,sy,x,y,kx:sx+(dx*m+dy*h)/d,ky:sy+(dy*m-dx*h)/d}
 }
 function foot(p,q,j,white){
   const {dot,place,line,pen,arc,grad,orb,shape,restore}=p;
   const {sx,sy,x,y,kx,ky}=legs(q,j);
   const c0=white?'#31252a':'#27221e',c1=white?'#756168':'#654b35';
   // The rear toe and the three forward toes close around different depths.
   dot(x,y+4,42,10,orb(x,y+2,36,'#171617c0','#16141400'),-.13);
   arc(x+2,y,x+16,y-11,x+28,y-4,c0,4.5);
   arc(x+2,y-1,x+16,y-12,x+28,y-5,c1,2.1);
   pen(x+27,y-4,x+38,y-2,x+36,y+7,'#1e1916',4.8);
   line(sx,sy,kx,ky,'#241d1c',10);
   pen(sx-13,sy,sx+7,ky-5,kx,ky+6,white?'#b9b08d':'#202124',61);
   for(let i=0;i<51;i++){
     const v=sin(7*i);
     pen(sx+21*v,sy,sx+9*v+5,ky-5,kx+7*v,ky+sin(i)*5,i%2?'#fcdfae4b':'#18171d6b',.53+i%2)
   }
   line(kx,ky,x,y,'#171517',7.7);line(kx-1,ky,x-1,y,c1,4.9);
   dot(kx,ky,5.73,5.1,c0);dot(kx-1.8,ky,2.3,3.6,c1,.19);
   line(kx-2,ky+1,x-2,y,'#c5a58076',1.34);
   for(let i=1;i<10;i++){
     const X=kx+(x-kx)*i/10,Y=ky+(y-ky)*i/10;
     arc(X-3,Y-1,X,Y-1,X+2,Y+1.8,i%2?'#dcc69a65':'#120c109a',1.35)
   }
   dot(x,y,8,5.8,c0,-.04);
   for(let i=0;i<3;i++){
     const u=x-25+i*6,v=bark(u)+(i-1)*7+4;
     arc(x,y,x-19,y-5+i*1.4,u,v,c0,5.2);
     arc(x,y-.85,x-20,y-6+i*1.4,u,v-1,c1,3.2);
     dot(u,v,3.1,3.1,c0);
     dot((x+u)*.5,y-.9+i*.4,2.5,1.6,'#d7ab8169',-.1);
     pen(u+.6,v-2,u-12,v+6,u-6,v+14,'#191919',4.27);
     arc(u-1,v-1,u-7,v+4,u-7,v+8,'#e6ceaf92',.64)
   }
 }
 function hood(p,seed,white){
   const {dot,line,arc,shape,grad,orb,mask,restore,pen}=p,r=random(seed+4327);
   const crown='M-90 -18Q-86 -48 -61 -64C-38 -87 6 -89 33 -76Q65 -64 73 -20Q72 14 61 31Q32 54 9 51Q-27 76 -54 49Q-79 34 -90 -18Z';
   shape(crown,grad(-52,-74,5,49,'#555e60','#2c3435','#14191a','#242126','#111820'));
   mask(crown);
   dot(-51,-61,119,132,orb(-70,-59,110,'#ffeeb55e','#ffeec500'));
   if(white){
     shape('M-76 -8Q-61 14 -41 19Q-31 44 30 43Q18 75 -43 79Q-90 43 -76 -8',
       grad(-71,7,-39,57,'#fffce5','#faf2d9','#d6cbb5','#9d8872'));
     shape('M-13 -47Q29 -59 69 -28L75 -1Q59 -22 53 15L41 23Q35 -6 13 -10Q-2 -20 -13 -47Z','#d7cfb6');
     shape('M-56 -71Q-19 -88 10 -75Q49 -72 74 -44L71 -4Q62 -34 45 -32Q19 -31 1 -40Q-17 -44 -33 -61Z',
         grad(20,-82,9,-32,'#e9e2d7','#ffffef','#f1ecdb','#beb398'));
     shape('M-43 -48C-26 -62 -25 -65 2 -66Q32 -63 48 -45L25 -22L-18 -13Z',
        grad(-30,-66,-49,-13,'#faf9f0','#eee9da','#262624'));
     shape('M-81 -41Q-57 -78 -20 -80Q-11 -68 -15 -53L-8 -35L-42 -34L-75 -30Z',
        grad(-40,-77,-40,-42,'#515352','#262628','#141917'));
     shape('M-86 -17Q-71 -58 -21 -56Q-19 -19 23 -30Q37 -23 30 14L9 42Q-6 50 -35 28Q-59 18 -86 -17Z',
          grad(-37,-57,-18,27,'#191c22','#12161a','#171616','#34302e','#221f25'));
     shape('M-26 8Q2 -10 28 -7Q25 1 21 7Q3 21 -22 19Q-22 12 -26 8Z',
          grad(4,-10,12,18,'#e6e0c4','#fffdea','#d2cdbb'));
   }else{
     shape('M-92 -10Q-26 -52 54 -20L91 63H-79Z',grad(-65,-19,-50,57,'#171b20','#18191f','#262932','#292f37'));
     dot(13,-14,82,89,orb(-28,-26,119,'#1012168c','#40547527'));
     shape('M-91 -11Q-48 4 -24 32Q-21 42 -5 65H-94Z',grad(-64,-10,-20,59,'#222027','#45403e','#393235'));
   }
   for(let j=0;j<2990;j++){
     const x=r()*177-93,y=r()*141-85,t=atan2(y+15,x+32);
     const a=(.38+.55*sin(t-.48)+.24*cos(t+1.9)+.52*r())+(y>0?.18:0);
     const k=2+r()*14;
     fluff(p,j,x,y,k,.16+r()**2*1.84,a,j%4?'#080d142e':'#120b0941',
           white?'#ffffea25':'#ccd7db1c');
   }
   for(let i=0;i<124;i++){
     const x=r()*116-70,y=-63-r()*17;
     pen(x,y,x+13,y-5,x+28,y-3,white?'#eff7fa6e':'#b8d6e02e',.63+r()*.92);
   }
   shape(crown,null,grad(4,-76,-18,-1,'#fffbcfbd','#f5e8b766','#e8e4bf00'),4.3);
   restore();
   for(let i=0;i<138;i++){
     const v=r(),x=-63+v*114,y=-81+pow(abs(v-.49),2.14)*81;
     pen(x,y+2,x+7,y-4,x+14+r()*17,y+1-r()*5,i%4?'#fff7bf49':'#362e1aa1',.4+r())
   }
   for(let i=0;i<217;i++){
     const x=-67+r()*100,y=29+(52-29)*cos((x+16)*.026)+r()*9;
     fluff(p,i,x,y,7+11*r(),.32+r()*3.4,.57+r()*.8,white?'#604b3438':'#1b21246e',white?'#fdedc578':'#abb7c42d')
   }
   for(let i=0;i<73;i++){
     const x=47+r()*15,y=-42+r()*57;
     fluff(p,i,x,y,7+14*r(),1+r()*2.41,.2+r()*.69,'#312e2b75',white?'#efebce8b':'#a3acc236');
   }
 }
 function eye(p,q,white){
   const {c,dot,arc,shape,orb,place,restore,grad,pen}=p;
   place(-41,-25,-q.a*.35,.81);
   dot(-1,.5,24,20,orb(-2,0,21,'#050809ee','#0c0d1000'));
   arc(-17,-5,1,-25,16,-7,white?'#bdb8a65c':'#dac99b7f',2.78);
   dot(0,0,14.24,13.46,grad(3,-12,2,13,...(white?['#5c5041','#b6a589','#766451']:['#ba6528','#ffc951','#b66c22'])));
   dot(0,.35,12,11.77,'#120f10');
   if(q.shut<.995){
     place(0,.35,0,1,1-q.shut);
     dot(0,0,11.8,11.28,orb(0,-2,14,'#322622','#2f160e','#642e11','#ab6a2b','#372218'));
     for(let i=0;i<58;i++){
       const a=i*PI/29;
       pen(11.1*sin(a),11.1*cos(a),10*sin(a),10*cos(a),8.8*sin(a),8.8*cos(a),'#ffd06568',.69)
     }
     dot(-1,-.8,8.44,8.63,'#07080a');
     shape('M-10 -4Q-4 -14 6 -8Q9 -6 8 -2Q-1 -5 -9 -1Z','#deeef331');
     c.rotate(-q.a*.65);
     dot(-4.5,-5,3,2.04,'#fffdfa',-.53);
     dot(-7,-1,1.02,.91,'#ffffffc7');
     arc(3,8,7,7,9,3,'#ffcb7b95',1);
     restore()
   }
   if(q.shut){
     c.globalAlpha=q.shut;
     arc(-11,1,-2,7,12,-1,'#4b453a',6);
     arc(-12,0,-1,6,12,-1,'#0c0c0e',1.7);
     c.globalAlpha=1
   }
   restore()
 }
 function beak(p,q,white){
   const {c,dot,arc,line,grad,shape,place,pen,restore}=p;
   place(-68,-10,q.jaw*.28);
   const top=white?['#b6a583','#636263','#363438','#15161c']:['#fff29a','#ffb730','#dc751a','#914321'];
   const low=white?['#2d272d','#5b514b','#241f20']:['#b86528','#ffb934','#b05a25'];
   shape('M4 -14Q-35 -12 -66 -6Q-87 -1 -90 8Q-83 5 -78 6Q-45 3 -20 4L9 2Q-3 -4 4 -14Z',
         grad(-25,-11,-23,6,...top),'#241a18',1.12);
   arc(-83,2,-58,-10,-19,-10,white?'#eae6ce94':'#fff59abd',1.65);
   arc(-50,-2,-17,-5,0,2,'#f2d79173',1.12);
   dot(-18,-6.3,7.2,2.79,white?'#a68d776c':'#c26c16',-.078);
   dot(-18,-6.4,5.1,1.8,white?'#252127':'#844212',-.14);
   arc(-24,-7,-18,-10,-12,-7.5,'#fff6be85',.89);
   restore();
   place(-68,-10,-q.jaw*.72);
   shape('M9 2Q-40 3 -87 6Q-75 10 -41 13Q-11 15 9 2Z',
         grad(-29,3,-28,15,...low),'#21161b',1.13);
   arc(-74,7,-31,13,-5,5,white?'#dbcbb67a':'#fff59b9c',.88);
   restore();
   for(let i=0;i<9;i++)pen(-63+sin(i)*5,-18+i*2,-79,-13+2*i,-83-11*sin(i),-21+2.5*i,white?'#371f16ba':'#221d20bd',.65+i%2)
 }
 function create(kind,seed,ratio,isolated=false){
   const woodwork=!isolated&&layer([-95,107,1190,636],ratio,p=>woodscape(p,seed));
   const bronze=!isolated&&layer([-164,-216,1328,992],.5,p=>{
     const {c,arc,grad,dot,orb}=p;
     arc(1138,-190,940,9,863,106,'#88502c',13);
     arc(1100,-142,984,93,926,218,'#533425',10);
     for(let [x,y,a,l,v] of [[991,-7,3.08,241,1],[985,-2,1.88,136,2],[890,84,2.47,186,2],
      [906,72,.87,202,1],[956,152,1.96,179,1],[925,205,.63,187,2],[981,116,-.31,164,1]]){
       leaf(p,x,y,a,l,l*.64,v,seed)
     }
     arc(-80,44,28,150,-14,428,'#a05d32',12);
     leaf(p,-6,107,.38,158,115,1,seed);
     leaf(p,-18,149,1,154,89,2,seed);
     leaf(p,118,662,.45,388,174,1,seed);
     leaf(p,91,684,-.56,391,227,2,seed);
   });
   const sunlit=!isolated&&layer([-139,-200,1278,954],.5,p=>{
     p.c.filter='blur(5px)';bronze(p.c)
   });
   const white=kind==='bulbul';
   const plumage=layer([296,95,420,282],ratio*1.16,p=>body(p,seed,white));
   const spread=layer([515,187,415,176],ratio*1.3,p=>fan(p,seed,white));
   const folded=layer([362,114,411,219],ratio*1.45,p=>wing(p,seed,white));
   const cap=layer([-105,-102,207,200],ratio*1.65,p=>hood(p,seed,white));
   return (p,t)=>{
     const {place,c,restore}=p,q=pose(t);
     if(!isolated){
       c.save();c.translate(4*sin(.63*t),6*cos(.56*t));
       c.globalAlpha=.48;sunlit(c);c.restore();
       woodwork(p.c);
       if(t<7.21)whiteSeed(p,...kernel(q,t),.11+max(0,t-grip)*3.62,1,seed)
     }
     foot(p,q,0,white);foot(p,q,1,white);
     place(q.hx,q.hy,q.ba);c.translate(-hip[0],-hip[1]);
     place(553,232,q.tail);c.translate(-553,-232);spread(c);restore();
     plumage(c);
     place(429,190,q.wing);c.translate(-429,-190);folded(c);restore();
     restore();
     place(q.x,q.y,q.a);cap(c);beak(p,q,white);eye(p,q,white);restore();
     if(!isolated)p.dot(139,-48,372,390,p.orb(139,-48,361,'#fffce12b','#ffe7af00'));
   }
 }
 return {create,pose,bark,kernel,seedPoint,grip,focus,legs}
})();
