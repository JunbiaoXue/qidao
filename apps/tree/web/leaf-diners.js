/* The leaf turns towards us. All feet, shadows and the bite use one rim
 * function. Movement travels forward in waves, with a fixed support phase. */
'use strict';
window.Diners = (() => {
 const {PI,sin,cos,max,min,abs,pow,atan2,sqrt}=Math;
 const {limit,layer,random,wave,rise,drop,wood,leaf}=Twig;
 const W=972,A=-.183,X=16,Y=492;
 const arc=x=>pow(max(0,sin(PI*limit(x/W))),1.26);
 const mid=x=>-12-41*sin(PI*x/W)+11*cos(PI*x/480);
 const back=x=>mid(x)-94*arc(x)+3*sin(.031*x)+1.7*sin(.049*x);
 const fore=x=>mid(x)+228*arc(x)+6.4*sin(.024*x)+.9*cos(.089*x);
 const at=(x,y)=>[X+cos(A)*x-sin(A)*y,Y+sin(A)*x+cos(A)*y];
 const angle=x=>atan2(back(x+2)-back(x-2),4);
 function gash(x,a,w,h){
   const d=abs(x-a)/w;
   return d>=1?0:sqrt(1-d*d)*h;
 }
 const notch=x=>back(x)+gash(x,769,20,21)+gash(x,737,16,30)+gash(x,717,7,12);
 const bites=[706,702,699,695,691].map((x,i)=>({x,t:6.81+.885*i,i}));
 function margin(x,t){
   let y=notch(x);
   for(let b of bites){
     const open=rise(t,b.t,b.t+.24);
     if(open>0)y=max(y,back(x)+gash(x,b.x,(6+.5*b.i)*open,(5+1.8*b.i)*open))
   }
   return y
 }
 function bladeWithBites(p,still,t){
   if(t<bites[0].t){still(p.c);return}
   const {c,place,restore}=p;
   place(X,Y,A);
   const cut=new Path2D();
   cut.moveTo(-500,-600);cut.lineTo(681,-600);
   for(let i=681;i<=715;i+=.5)cut.lineTo(i,margin(i,t));
   cut.lineTo(715,-600);cut.lineTo(1500,-600);
   cut.lineTo(1500,1000);cut.lineTo(-500,1000);cut.closePath();
   c.clip(cut);
   c.rotate(-A);c.translate(-X,-Y);
   still(c);
   c.translate(X,Y);c.rotate(A);
   for(let x=681;x<715;x++)p.line(x,margin(x,t)+.72,x+1,margin(x+1,t)+.72,'#fff189',2);
   restore()
 }
 const between=(x,t)=>mid(x)*(1-abs(t))+(t<0?back(x):fore(x))*abs(t);

 // A large underlit blade. Folds and veinlets run with the curved midrib.
 function blade(p,s){
   const {c,dot,line,shape,mask,arc:curve,pen,grad,orb,place,restore}=p,r=random(s+18);
   place(X,Y,A);
   shape('M-170 125Q-53 29 7 -9L12 10Q-46 46 -150 149',grad(-87,53,-62,88,'#492c1f','#da7e40','#b94628','#5b321f'));
   const outline=new Path2D();
   outline.moveTo(0,mid(0));
   for(let i=1;i<=W;i++)outline.lineTo(i,notch(i));
   for(let i=W;i>=0;i-=2)outline.lineTo(i,fore(i));
   outline.closePath();
   shape(outline,grad(339,-155,374,174,'#d6da52','#88b537','#518332','#295b2b','#104a30'),'#c6db706b',1.5);
   mask(outline);
   c.fillStyle=orb(751,-135,670,'#faf355aa','#ffef5c1e','#0a4d2506','#0b412968');
   c.fillRect(-38,-260,1100,560);
   for(const z of [-1,1]){
     for(let j=0;j<9;j++){
       const origin=4+j*102+(z<0?0:14),reach=min(W-3,origin+166+z*6+(j<2?19:0));
       const start=mid(origin),edge=between(reach,z);
       const x1=origin+68,c1=start+(edge-start)*.16,x2=reach-49,c2=edge-(edge-start)*.19;
       const pt=t=>{
         const b=1-t,k=b*b*b,l=3*t*b*b,m=3*b*t*t,n=t*t*t;
         return [k*origin+l*x1+m*x2+n*reach,k*start+l*c1+m*c2+n*edge]
       };
       const vline='M'+origin+' '+start+'C'+x1+' '+c1+' '+x2+' '+c2+' '+reach+' '+edge;
       shape(vline+' L'+(reach+143)+' '+(edge+z*120)+' Q'+(reach+37)+' '+(start+z*38)+' '+origin+' '+start,
           grad(origin,start,origin,edge*.9,'#193d1e01','#174e2246','#ffffa21a'));
       for(let i=0;i<22;i++){
         const [x,y]=pt(.05+i*.04);
         const xx=24+33*r(),h=z*(i%2?-1:1)*(8+r()*33);
         curve(x,y,x+xx*.28,y+h*.52,x+xx,y+h,'#ede46032',.72);
         for(let u=1;u<5;u++){
           const k=u/5,p0=x+xx*(k*.56+.44*k*k),q0=y+h*k;
           pen(p0,q0,p0+4,q0+z*10,p0+17,q0+z*(9+13*r()),'#e0ff783d',.78)
         }
       }
       c.save();c.translate(1.4,1.1);shape(vline,null,'#142d1663',5.7-j*.46);
       c.translate(-1.4,-1.1);shape(vline,null,z===-1?'#f3e2759e':'#b8c4569f',4-j*.34);
       c.translate(0,-1);shape(vline,null,'#fcf8a48e',1.3-j*.075);c.restore();
     }
   }
   for(let i=0;i<5100;i++){
      const x=r()*W,y=back(x)+(fore(x)-back(x))*r();
      dot(x,y,.23+pow(r(),4)*4.6,.23+pow(r(),3)*2.14,i%3?'#fffda623':'#122d1630',sin(x*.05)*1.5)
   }
   for(let i=0;i<1400;i++){
     const x=W*r(),t=r()*2-1,y=between(x,t),z=t<0?-1:1;
     pen(x,y,x+13,y+z*5,x+18+r()*43,y+z*(6+r()*29),i%3?'#fcf29027':'#1535152e',.23+r()*1.6)
   }
   for(const [dy,thick,color] of [[3.5,15,'#1727115c'],[0,12,'#99bf58'],[-3.5,5,'#d7df77'],[-5,1.6,'#f5eb9d']]){
     for(let i=0;i<W;i+=5){
       const t=pow(1-i/W,.73);
       line(i,mid(i)+dy*t,i+5,mid(i+5)+dy*t,color,max(.65,thick*t))
     }
   }
   for(let i=0;i<W;i+=2)line(i,notch(i)+.9,i+2,notch(i+2)+.9,i>709&&i<791?'#fff091fa':'#faf78dd9',i>709&&i<791?3.2:1.6);
   for(let i=0;i<40;i++){
     const x=90+710*r(),y=mid(x)+(fore(x)-mid(x))*(.22+.59*r()),rho=.8+pow(r(),4)*5.8;
     drop(p,x,y,rho,.68+r()*.32)
   }
   drop(p,264,-8,14);drop(p,296,-9,6.5);drop(p,631,53,20);drop(p,674,43,4.7);
   drop(p,845,-15,6.5);
   restore();
   dot(5,0,9.8,6.3,orb(6,-3,11,'#fade86','#96a241','#642615'),-.38);
   curve(-54,35,-15,4,6,0,'#ffda87bb',2.3);
   dot(7,-2,2.8,1.34,'#fff5afb5',-.21);
   restore()
 }
 function outlying(p,seed){
   const {c,place,restore}=p;
   wood(p,-96,563,154,657,39,31,seed);
   wood(p,5,603,22,528,12,7,seed+1);
   c.globalAlpha=.88;
   place(185,683,0,1);
   leaf(p,0,0,-.36,437,207,3,seed,true);
   leaf(p,5,-5,3.68,377,193,0,seed+1,true);
   restore();c.globalAlpha=1
 }
 // Each fold is drawn once. The row of pale spiracles runs between two fine bands.
 function fold(p,seed,i){
   const {dot,shape,arc:curve,pen,grad,orb,mask,restore}=p,r=random(seed+i*8329),small=i>8||i<1;
   const edge='M-27 21Q-41 5 -35 -14 C-29 -40 -16 -46 -3 -46 Q18 -47 28 -32 Q44 -9 32 13 C28 35 13 41 0 39Q-21 38 -27 21Z';
   shape(edge,grad(-6,-47,4,39,'#ffef95','#c8de52','#87c947','#64aa40','#469846','#36622d','#94a641'),'#536d2999',1.2);
   mask(edge);
   shape(edge,grad(-35,-12,32,-3,'#3e541a8c','#cdda5e14','#fff98910','#17483083'));
   shape('M-36 -26Q-17 -22 -6 -25Q8 -33 31 -24Q16 -22 -3 -20Q-19 -18 -36 -22Z','#fff6b297');
   shape('M-39 -12C-7 -3 -4 -23 36 -11L38 0Q18 -9 -2 -1Q-14 7 -39 1Z',grad(0,-14,2,6,'#08443143','#23582f','#3267369c'));
   shape('M-40 -7C-11 -1 3 -14 38 -6L38 -1Q26 -7 1 1Q-17 5 -38 0Z','#fff49dbc');
   shape('M-38 7Q-17 12 -6 8T36 6L35 14Q17 10 -4 15Q-23 19 -37 16Z',grad(-5,5,7,18,'#ffec5f','#fff3af','#bedf80'));
   for(let j=0;j<240;j++){
     const x=72*r()-36,y=84*r()-47,b=.11+r()**3*.93;
     dot(x,y,b,b*.69,j%3?'#ffffbc62':'#1a3c1e77')
   }
   for(let j=0;j<3;j++){
     const x=-26+j*5;
     curve(x,-36,x-9,-21,x-5,-8,'#1d522f4d',1.18);
     curve(x+1,-36,x-7,-21,x-4,-8,'#ecf39763',1.04);
     curve(x-5,1,x-4,13,x,23,'#0b231b58',.84);
     curve(x-4,1,x-3,13,x+1,23,'#eef49742',1.14);
   }
   if(!small||i===9){
     dot(5,1.2,5.3,6,'#35744482',-.21);
     dot(5,.1,4,5,'#ffe9a6',-.17);
     dot(5,-.1,3.1,4,'#753d22',-.17);
     dot(5,-.4,1.76,2.68,'#272116',-.18);
     dot(4,-2,1.1,.78,'#fff8c5d9',-.44)
   }
   for(let j=0;j<7;j++){
     const x=r()*34-12,y=j<3?-20-j*8:14+r()*16;
     dot(x,y,1.9,1.3,'#476529cb',.22);
     dot(x,y-.58,1.4,1.17,'#e2f191b9')
   }
   dot(-1,-33,25,11,orb(-3,-32,23,'#fffee758','#ffffdf00'),-.15);
   curve(-25,-36,-4,-55,18,-41,'#fff7bcbd',3);
   restore();
   for(let j=0;j<10;j++){
     const x=(r()-.5)*45,y=-43+x*x*.021,h=r()*14+3,slant=r()*9-10;
     dot(x,y,1.8,1.3,'#fffbd685');
     pen(x,y,x+slant*.62,y-h*.64,x+slant,y-h,'#fffadbde',.88)
   }
   for(let j=0;j<5;j++){
     const x=r()*35-15,y=r()*29-27;
     pen(x,y,x-3,y-5,x-9,y-7-r()*9,'#fffbca83',.83)
   }
 }
 function head(p,seed){
   const {dot,shape,pen,grad,orb,arc:curve,mask,restore}=p,r=random(seed+9804);
   const edge='M-29 19C-48 1 -38 -37 -13 -44Q6 -50 15 -40C34 -40 42 -14 39 4Q38 18 25 29L3 36Q-19 37 -29 19';
   shape(edge,orb(9,-26,64,'#ffd88c','#ce7d33','#953e1c','#3c241d'),'#653814',1.3);
   mask(edge);
   shape('M9 -42Q36 -13 27 20L50 6L46 -42Z',grad(12,-38,39,7,'#fdeab37a','#6f2d1745','#63261699'));
   shape('M14 -41Q34 -14 26 25Q24 -8 14 -41Z','#361f1b99');
   curve(-26,18,-41,-27,-9,-42,'#341d1780',2.8);
   curve(-24,18,-39,-26,-7,-42,'#f4b15b99',1.15);
   for(let j=0;j<530;j++){
     const x=r()*80-40,y=r()*83-46;
     dot(x,y,.24+r()**3*1.58,.25+r()**2*.92,j%3?'#30151161':'#fff7b95f',.57)
   }
   shape('M-30 -12Q-25 -42 1 -41Q16 -36 15 -29 Q-16 -27 -30 -12','#ffde887a');
   curve(-20,-33,-7,-46,6,-41,'#fffedfce',2.3);
   shape('M-5 23Q15 25 30 14L36 36H-6Z','#2c231bb8');
   restore();
   // Tiny ocelli under the darker head-capsule rim.
   for(let [x,y,a] of [[5,5,3.2],[6,11,2.2],[10,15,2.11],[11,1,1.9],[16,2,2.45],[18,9,1.8]]){
     dot(x,y,a+.6,a+.77,'#ffc165bc');
     dot(x,y,a,a+.21,orb(x-1,y-1,a*1.5,'#492f28','#120e0a','#40251f'));
     dot(x+.35,y-a*.49,a*.39,a*.32,'#f9ffffdb')
   }
   for(let j=0;j<27;j++){
     const x=r()*44-14,y=r()*50-25;
     dot(x,y,.7,.68,'#2b130ca8');pen(x,y,x+6,y-3,x+10*r()+2,y-8*r(),'#fff8c58d',.79)
   }
   for(let j=0;j<8;j++){
     const x=38-j*.59,y=-6+j*3;
     pen(x,y,x+7,y+3,x+12+r()*9,y+r()*16-4,'#e2ab6fe5',.89)
   }
   shape('M29 14Q39 11 45 19L42 23L34 20Z','#6c4221');
   curve(35,15,39,15,44,19,'#ffc781',1.3);
 }
 function phases(i,t){
   let advanced=0,lift=0,moving=0;
   for(const start of [.32,3.45]){
     const a=t-start-i*.134;
     advanced+=rise(a,.02,.89);
     lift+=wave(a,0,.41,.49,.97);
     moving+=wave(a,-.34,.42,.6,1.38)
   }
   return {advanced,lift,moving}
 }
 function poses(t){
   const reach=wave(t,5.6,6.92,10.89,11.78);
   const bite=wave(t,6.62,6.91,10.74,11.03);
   const phase=limit((t-bites[0].t)/.885,0,4.65);
   const pull=(.5-.5*cos(phase*PI*2))*bite;
   const segments=[];
   for(let i=0;i<13;i++){
     const {advanced,lift,moving}=phases(i,t);
     const front=limit((i-9)/3),stretch=sin(i*PI/12);
     const x=181+36.5*i+advanced*33+front*(5.8*reach-3*pull);
     const w=[.72,.88,.99,1.05,1.08,1.07,1.05,1.03,1.01,.99,.96,.91,.94][i];
     let height=w*51+stretch*8+(17+28*stretch)*moving;
     height+=front*(22-24*reach+3*pull+6*sin(3*t)*(1-reach));
     const y=back(x)-height-1.5*sin(t*2.1-.6*i);
     segments.push({x,y,w,lift,angle:angle(x),scale:w*(1+.066*moving),front,anchor:181+36.5*i+advanced*33});
   }
   segments.forEach((a,i)=>{
     const l=segments[max(0,i-1)],r=segments[min(12,i+1)];
     a.pitch=atan2(r.y-l.y,r.x-l.x);
     if(i===12)a.pitch+=.16*reach+.05*pull;
   });
   // Solve the origin of the head from the moving mandible, not its centre.
   const jaw=.33*pull-.31*bite;
   const a=segments[12];
   const ox=19+14*cos(jaw)-15*sin(jaw),oy=26+14*sin(jaw)+15*cos(jaw);
   const mx=a.w*(ox*cos(a.pitch)-oy*sin(a.pitch)),my=a.w*(ox*sin(a.pitch)+oy*cos(a.pitch));
   const x=bites[0].x-phase*3.75+.63*sin(phase*PI*2),y=margin(x,t)+2.3-10*pull;
   const settle=wave(t,6.37,6.77,10.69,11.52);
   const dx=settle*(x-mx-a.x),dy=settle*(y-my-a.y);
   for(let i=10;i<=12;i++){
     const w=[.16,.47,1][i-10];
     segments[i].x+=dx*w;segments[i].y+=dy*w
   }
   return {segments,reach,bite,pull,jaw,contact:[a.x+mx,a.y+my]};

 }
 function support(a,i,rear=false){
   const foreleg=i>=9,heel=i===0?-18:foreleg?17:6,dl=rear?-9:0;
   const end=a.anchor+(heel+5*a.lift)*a.w+dl;
   const h=back(end)-a.y-(rear?4:0)-a.lift*(foreleg?14:11);
   return {foreleg,dl,end,h,foot:(end-a.x-dl)/a.w}
 }
 function leg(p,a,i,rear){
   const {x,y,w,lift}=a, {place,shape,arc:curve,pen,dot,line,grad,restore}=p;
   const {foreleg,dl,end,h,foot}=support(a,i,rear);
   place(x+dl,y,0,w,1);
   if(foreleg){
     const u=foot,j=-.38*h+10*i-72,ax=u+9+lift*12;
     const tint=rear?'#3a481e':'#614323';
     line(-2,15,j+6,h*.67,tint,14);
     line(j+6,h*.67,ax,h*.82,tint,8);
     line(ax,h*.82,u,h-.6,tint,4.4);
     curve(u,h-.6,u-3,h+1,u+7,h,'#332514',2.23);
     if(!rear){
       line(1,17,j+8,h*.63,'#adbc52',7.2);
       line(j+7,h*.67,ax+1,h*.79,'#d79c50',3.8);
       line(ax,h*.82,u+2,h-1,'#ffba61',1.29);
       dot(ax,h*.82,4.2,3.8,'#703d1f');dot(ax+2,h*.82-1,1.5,1.3,'#ffce7b');
       for(let k=0;k<5;k++)pen(j+8+3*k,h*.72+2*k,j+8+3*k,h*.71+2*k,j+13+3*k,h*.69+2*k,'#c5af6e',.82);
     }
   }else{
     const f=foot,T=(f+10)+' '+(h-3);
     shape('M-21 11Q-20 '+(h*.69)+' '+(f-13)+' '+(h-8)+'Q'+(f-10)+' '+(h+4)+' '+T+' Q'+(16+sin(i*3)*7)+' '+(h-14)+' 18 9Z',rear?'#2e4826':grad(-20,0,21,0,'#355726','#82a830','#cddd61','#769539','#324b27'),'#3c572c59',.73);
     dot(f,h-2.7,12,4.3,rear?'#43301c':grad(f,h-6,f,h+1,'#beb259','#855b23','#3b311d'),angle(end));
     if(!rear){
       pen(-5,18,-10,h-21,f-7,h-7,'#fff8973d',8);
       for(let j=0;j<9;j++){
         const u=15+(h-25)*j/9;
         pen(-13,u,-20,u-3,-17-j*.7,u-7,'#f6fcb19e',.81)
       }
       for(let j=0;j<4;j++)curve(f-12-j*.6,h-10-j*3,f-4,h-6-j*3,f+12,h-12-j*3,j%2?'#ced97697':'#46582b8a',1.6);
       for(let j=0;j<8;j++)line(f-9+j*2.5,h-4,f-10+j*2.5,h+.2,'#40291b',1);
     }
   }
   restore()
 }
 function animal(p,t,plates,mask){
   const {segments,jaw}=poses(t),{c,dot,arc:curve,orb,shape,place,restore,pen}=p;
   place(X,Y,A);
   for(let a of segments){
     const {x,w,angle,lift}=a,h=back(x);
     c.globalAlpha=.66-.36*lift;
     place(x,h+11,angle,1,.36);
     dot(0,0,59*w,59*w,orb(0,0,59*w,'#10200eca','#293d1500'));
     restore();
   }
   c.globalAlpha=1;
   const legs=[0,3,4,5,6,9,10,11];
   for(const i of legs)leg(p,segments[i],i,true);
   for(const i of legs)leg(p,segments[i],i,false);
   // A continuous band of soft tissue bridges the expanding grooves.
   for(let i=1;i<13;i++){
     const a=segments[i-1],b=segments[i];
     p.line(a.x,a.y,b.x,b.y,'#44702a',62*min(a.w,b.w));
   }
   for(let i=0;i<12;i++){
     const a=segments[i];place(a.x,a.y,a.pitch,a.w,a.scale);plates[i](c);restore()
   }
   const a=segments[12];
   place(a.x,a.y,a.pitch,a.w);
   shape('M25 15Q38 17 32 40L23 38L12 24','#2a1b13');
   mask(c);
   place(19,26,jaw);
   shape('M-15 1Q-8 0 2 -4Q13 0 14 15Q6 12 2 14L-9 10Z','#462514','#25180e',1.1);
   curve(-9,4,0,0,11,11,'#dc9958',2);
   for(let i=0;i<7;i++)pen(-9+i*2,6,-8+i*2,12,-10+i*2,18+i*.5,'#744121',.81);
   restore();restore();
   for(let {t:start,x,i:j} of bites){
     const b=(t-start-.19)*2.48;
     if(b>0&&b<1){
       c.globalAlpha=1-b*b;
       dot(x+b*28,margin(x,t)-14*b+62*b*b,4-j%2,1.7,'#bcd447',b*11,'#475528',.6);
       c.globalAlpha=1
     }
   }
   restore();
 }
 function larva(seed,k){
   const still=layer([-106,152,1200,602],k,p=>{outlying(p,seed);blade(p,seed)});
   const folds=Array.from({length:12},(_,i)=>layer([-54,-70,101,119],k*1.36,p=>fold(p,seed,i)));
   const face=layer([-46,-59,114,108],k*1.44,p=>head(p,seed));
   return (p,t)=>{
     bladeWithBites(p,still,t);
     animal(p,t,folds,face);
     const shine=wave(t,2.2,2.55,2.58,3.22)+wave(t,9,9.22,9.27,10);
     if(shine>0){
       const [x,y]=at(624,44);
       p.dot(x,y,25,25,p.orb(x,y,25,'rgba(255,255,210,'+shine+')','#fcffd900'))
     }
   }
 }
 function focus(t){
   const a=poses(t),head=a.segments[12],mid=a.segments[5];
   return {head:at(head.x,head.y+13),foot:at(mid.x,mid.y+27)}
 }
 return {larva,poses,margin,focus,at,bites,support}
})();
