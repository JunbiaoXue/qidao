/* Flower spikes, three-part capsules and waxed seeds. Reserved at the
 * recorded branch tips. The relative spacing within a cluster is pictorial. */
'use strict';
window.YimuSeedhead=(()=>{
 const {max,min,sin,cos,round,floor,PI,abs}=Math;
 const cache=new Map();
 function spike(p,variant,detail){
   const {dot,arc,pen,orb,place,restore,grad}=p;
   const R=Twig.random(7438+variant*17);
   const spots=[];
   const bend=variant<2?-1.35:1.27;
   const angle=1.35+R()*.17;
   const axis=t=>[sin(t*3.6)*bend-.66*t,-t*(14.35+variant*.55)];
   const base=axis(.18);
   // Petiolate basal flowers with three green lobes.
   function pistil(u,v,left){
     const d=left?-1:1;
     place(u,v,angle*d);
     arc(0,0,0,-.65,-.11,-1.05,'#546525',.12);
     dot(-.09,-.78,.29,.38,orb(.01,-.91,.46,'#e2dd80','#82a629','#315015'));
     for(let i=0;i<3;i++){
       let x=(i-1)*.32,y=-1.45+.34*abs(i-1);
       arc(-.13,-.96,-.08,-1.55,x,y,'#e9cd45',.073);
       dot(x,y,.094,.061,'#fff28f',.29)
     }
     restore()
   }
   function floret(q){
     const {x,y,h,a,rot}=q;
     place(x,y,rot,h,h);
     dot(-.04,.12,.47,.37,'#69401295',-.22);
     dot(0,0,.48,.34,a<-.15?'#9c831c':a<.14?'#dcad1a':'#fbe23e',-.22);
     if(detail){
       arc(-.28,.21,-.10,.04,.31,.14,'#fff57086',.077);
       for(let i=0;i<3;i++){
         const z=i*.4-.41,r=-.24-R()*.44;
         arc(0,.18,z*.41,-.4,z,r,a>0?'#fffde3':'#fde889',.048);
         dot(z,r,.129,.082,a<0?'#e8a51d':'#ffc021',z);
         dot(z+.05,r-.05,.097,.054,'#fffead',z)
       }
     }else dot(.1,-.23,.32,.21,a<0?'#e5c119':'#ffffa1',.19);
     restore()
   }
   const buds=[];
   for(let i=0;i<73;i++){
     const t=.2+.8*i/72,phase=i*2.399+variant;
     const [u,v]=axis(t);
     const side=cos(phase),face=sin(phase);
     const h=(1.14-t*.44)*(1.06-.68*t**12)*(.78+R()*.38);
     const x=u+side*h*1.07,y=v-.42*h;
     const q={x,y,h,a:face,rot:side*1.03+(R()-.6)*.84};
     buds.push(q);
     if(face<0)floret(q);
     if(i%4===0)spots.push([x,y,h*.94])
   }
   for(let i=0;i<30;i++){
     const [x,y]=axis(i/30),[u,v]=axis((i+1)/30);
     arc(x,y,(x+u)*.5,(y+v)*.5,u,v,'#616826',.36-i*.009);
     arc(x+.06,y,(x+u)*.5+.06,(y+v)*.5,u+.06,v,'#d6bf3e',.19-i*.005)
   }
   for(const t of [.066,.124,.172])pistil(...axis(t),t===.124);
   for(const q of buds)if(q.a>=0)floret(q);
   return spots
 }
 function capsule(p,variant,detail,n){
   const {dot,line,arc,shape,pen,place,restore,orb,grad}=p;
   const ripe=n>0,R=Twig.random(591+301*variant);
   const spots=[];
   const a=.16*sin(variant*6.91);
   const x=1.97+variant*.27,y=3.11+variant*.17;
   arc(0,0,x*.87,.28,x,y,ripe?'#342516':'#3e511c',.39);
   arc(.04,-.055,x*.95,.16,x+.08,y,ripe?'#9b6c37':'#95a446',.136);
   place(x,y,a);
   const paint=(d,f,l)=>shape(d,f,l,.049);
   if(ripe){
     const dark=grad(0,-1.14,0,.89,'#6b4730','#35271f','#251a15');
     paint('M-2.26 -.47 Q-1.51 -1.92 .15 -1.24 Q1.39 -1.55 2.25 -.68 L1.65 .28 Q1.72 .87 .98 1.02 L-.57 .54 Q-1.31 1.11 -2.26 -.47',dark,'#271815');
     for(const d of [-1,1]){
       place(.24*d,.16,d*.44,d,1);
       paint('M.32 -.47Q1.57 -1.27 1.8 -1.73 Q1.91 -.6 1.24 -.22 Q.88 .04 .13 .03',grad(.31,.13,.9,-1.42,'#241d18','#634937','#ba844b','#36271d'),'#211a18');
       arc(.53,-.31,1.14,-.73,1.66,-1.26,'#d0aa71',.052);
       restore()
     }
     arc(.15,-1.27,.29,-.24,.18,1.24,'#916139',.139)
   }else{
     dot(0,-.08,1.62,1.28,orb(.04,-.57,1.82,'#839332','#647331','#264721'));
   }
   for(const i of [0,1,2]){
     if(ripe&&i>=n)break;
     const u=i===2?.06:i===1?.82:-.81,h=i===2?.76:i===1?-.29:-.17;
     const r=ripe?.774:1.036;
     spots.push([x+u*cos(a)-h*sin(a),y+h*cos(a)+u*sin(a),r]);
     place(u,h,i===2?.09:i===1?-.35:.29,r,r);
     if(!detail){
       dot(0,.04,1,1.06,ripe?'#d2c7ac':'#789131');
       dot(.15,-.19,.76,.83,ripe?'#fffbed':'#b6b756')
     }else{
       const body=orb(.35,-.46,1.56,...(ripe?['#fffef6','#fffcdd','#eadfcb','#8c7a5e']:['#d8da70','#a7ac3b','#647623','#2f4018']));
       paint('M-.985 -.17 Q-.84 -.96 -.25 -1.04 Q.56 -1.21 .93 -.42 Q1.16 .1 .65 .86 Q-.03 1.23 -.64 .85 Q-1.07 .46 -.985 -.17',body,ripe?'#837656':'#29451b');
       for(let j=0;j<39;j++){
         const q=R()*6.28,k=R()**.55*.92;
         dot(k*sin(q),k*cos(q),.019+R()*.08,.017+R()*.044,j%4?'#fffbc36b':ripe?'#8e694246':'#3e5b1d58',q)
       }
       if(ripe){
         dot(.13,.76,.14,.068,'#89603d',.27);
         dot(.16,.76,.082,.047,'#665034',.27);
         arc(-.24,-.93,.45,-1.03,.78,-.51,'#fffff0',.072)
       }else{
         arc(-.18,-.92,-.58,.11,.13,.94,'#3b57268f',.06);
         arc(-.08,-.86,-.51,.18,.21,.94,'#d2d666cd',.038);
         dot(.26,-.57,.31,.16,'#ffffa86b',.22)
       }
     }
     restore()
   }
   if(!ripe){
     dot(.06,.26,.21,.16,'#693f22');
     for(let i=0;i<3;i++){
       const t=PI*2*i/3+.4;
       arc(.06,.26,.29*sin(t),.26+.16*cos(t),.06+.32*sin(t),.26+.37*cos(t),'#81612e',.1)
     }
   }
   restore();return spots
 }
 function model(type,variant,detail,n){
   const key=[type,variant,detail,n].join('/');
   if(cache.has(key))return cache.get(key);
   let spots;
   const flower=type==='spike';
   const box=flower?[-4,-18.3,9,19.3]:[-1,-1,8,8];
   const plate=Twig.layer(box,detail?25:5,p=>{
     spots=flower?spike(p,variant,detail):capsule(p,variant,detail,n)
   });
   const data={plate,box,spots};
   cache.set(key,data);return data
 }
 // Use a stride that visits each tip once before any tip is reused.
 function stride(n){
   const gcd=(a,b)=>b?gcd(b,a%b):a;
   let k=37;while(gcd(n,k)!==1)k-=2;
   return k
 }
 function paint(c,v,clusters,tips,xy,segments,close,scale,chosen){
   const {flowers,fruit,seeds}=v;
   const count=flowers||fruit||Math.ceil(seeds/3);
   if(!tips.length||!count)return;
   const step=stride(tips.length);
   for(let i=0;i<min(count,180);i++){
     const b=tips[(i*step+1)%tips.length];
     if(!segments[b.i])continue;
     const lap=floor(i/tips.length),detail=close&&(b.i===chosen.i||b.parent===chosen.parent);
     const [x,y]=lap?segments[b.i].point(1-.14*min(lap,5)):xy(b.x,b.y);
     const unit=min(close?10:4,max(close?5:1,scale*.84))*(lap?max(.48,.99-lap*.083):1);
     const reach=unit*(flowers?20:8);
     if(x < -reach||x>980+reach||y < -reach||y>410+reach)continue;
     const variant=(i+v.seed)&3;
     const tilt=.29*sin(v.seed*.221+i*2.41)+(lap?(lap%2?-1:1)*min(.91,.44*lap):.19*b.angle);
     const side=lap?lap%2?-1:1:i%3===2?-1:1;
     const n=seeds&&!fruit&&!flowers?min(3,seeds-3*i):0;
     const {plate,spots}=model(flowers?'spike':'pod',variant,detail,n);
     c.save();c.translate(x,y);c.rotate(tilt);c.scale(side*unit,unit);plate(c);c.restore();
     for(const [u,q,rad] of spots){
       const m=x+unit*(side*u*cos(tilt)-q*sin(tilt)),w=y+unit*(side*u*sin(tilt)+q*cos(tilt));
       if(m+unit*rad<0||m-unit*rad>980||w+unit*rad<0||w-unit*rad>410)continue;
       clusters.push({i:b.i,x:m,y:w,r:unit*rad,first:i===0})
     }
   }
 }
 return {paint,clear:()=>cache.clear()}
})();
