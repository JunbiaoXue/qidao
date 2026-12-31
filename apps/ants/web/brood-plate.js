/* 育幼镜 · field illustrations. All coordinates are relative to the plate, never to the colony.
   Each specimen keeps its own seed. Lighting is optical and stage boundaries are read from the record. */
(function(root){
'use strict';
const {PI,cos,sin,sqrt,abs,min,max,pow,hypot,atan2}=Math,TAU=PI*2;
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h)),mix=(a,b,u)=>a+(b-a)*u;
const ease=x=>clamp(x)**2*(3-2*clamp(x));
function seed(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
function paint(c){
 function stops(g,args){args.forEach((s,i)=>Array.isArray(s)?g.addColorStop(...s):g.addColorStop(i/(args.length-1),s));return g}
 function gl(x,y,r,...s){return stops(c.createRadialGradient(x,y,0,x,y,r),s)}
 function lg(x,y,a,b,...s){return stops(c.createLinearGradient(x,y,a,b),s)}
 function pc(p){return typeof p==='string'?new Path2D(p):p}
 function fill(p,h){c.fillStyle=h;c.fill(pc(p))}
 function line(p,h,w=1){c.strokeStyle=h;c.lineWidth=w;c.stroke(pc(p))}
 function dot(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);c.fill()}
 function on(x,y,q=0,w=1,h=w){c.save();c.translate(x,y);c.rotate(q);c.scale(w,h)}
 function off(){c.restore()}
 function fade(u){c.save();c.globalAlpha*=clamp(u)}
 function haze(x,y,rx,ry,colors,angle=0){
  on(x,y,angle,rx,ry);dot(0,0,1,1,gl(0,0,1,...colors));off()
 }
 function specks(r,n,rx,ry,size,col){
  const p=new Path2D();
  for(let j=0;j<n;j++){let x=(2*r()-1)*rx,y=(2*r()-1)*ry,a=size*(.12+.88*r()**2);p.moveTo(x+a,y);p.arc(x,y,a,0,TAU)}
  fill(p,col)
 }
 function setting(w,h,id,light,fast){
  c.fillStyle=lg(-w/2,-h/2,w*.3,h*.52,'#152629','#0a1416','#091216','#152123');c.fillRect(-w/2,-h/2,w,h);
  const r=seed(7113345);
  haze(-138,-65,573,456,['#b9c8922b','#78caa816','#559f9e00'],-.3);
  haze(183,124,415,291,['#e58b3224','#cc6e1c10','#d9732a00'],-.15);
  for(let i=0;i<52;i++){
   const x=(r()-.5)*w,y=(r()-.5)*h,k=8+94*r()**3;
   if(hypot(x,y*1.52)<245)continue;
   haze(x,y,k,k,i%3===1?['#e8ffcc09','#a3f3d808','#dffff50a','#f4fff700']:['#fec97310','#efb85a09','#ffffd309','#f4d87700'])
  }
  if(!fast){
   specks(r,1800,w/2,h/2,1.1,'#c9f0d522');
   specks(r,160,w/2,h/2,2,'#eff2bb38')
  }
  fade(.45+light*.52);
  haze(-5,0,391,252,['#ffd48056','#ec9e4e50','#e5a24817','#f6bb4400'],-.2);off()
 }
 // A curved, translucent trunk with overlapping folds. The same spine carries the
 // highlights, cuticular hairs, gut and head so the bands follow a contraction.
 function body(r,young,k,light,motion,fast){
  const n=young?12:13,spine=[],thick=young?mix(.36,.93,k):mix(.89,1.09,k);
  let bend=young?mix(.16,1,k):1;
  for(let i=0;i<=n;i++){
   let t=i/n,theta=mix(-.43,3.73,t),u=t*t;
   let x=mix(-181+362*t,-182*cos(theta),bend),y=mix(62-18*cos(t*5),sin(theta)*(young?86:120)-19,bend);
   if(young){x=mix(x*.78+35,x,k);y=y*.94+22*(1-k)}
   else{x+=motion*18*t**4-5*motion*sin(t*5);y+=u*motion*20}
   let width=(young?38:69)*thick*(.63+.36*sin(.21+t*PI)+.08*(1-t))*(1+.025*sin(i*.89+motion));
   if(i===n-1)width*=.96;
   spine.push({x,y,width})
  }
  spine.forEach((a,i)=>{
   const b=spine[max(0,i-1)],d=spine[min(n,i+1)];a.q=atan2(d.y-b.y,d.x-b.x);
   a.half=clamp(.25*hypot(d.x-b.x,d.y-b.y),young?11:20,50);
  });
  const bound=new Path2D(),gut=new Path2D();
  function point(a,u,v){return [a.x+cos(a.q)*u-sin(a.q)*v,a.y+sin(a.q)*u+cos(a.q)*v]}
  for(const side of [-1,1]){
   for(let j=0;j<=n;j++){
    const i=side<0?j:n-j,a=spine[i],w=side*a.width;
    const m=point(a,0,w*.97);
    if(j){
     let last=spine[i+side],p=point(last,0,last.width*.97*side);
     let join=point(a,side*a.half,w*.85);
     bound.bezierCurveTo(...point(last,-side*last.half*.7,last.width*1.017*side),...join,...m)
    }else if(side<0){
     bound.moveTo(...m)
    }else bound.bezierCurveTo(...point(a,a.width*1.32,-w),...point(a,a.width*1.32,w),...m)
   }
  }
  const first=spine[0],last=spine.at(-1);
  bound.bezierCurveTo(...point(first,-first.width*1.4,first.width),...point(first,-first.width*1.4,-first.width),...point(first,0,-first.width*.97));bound.closePath();
  for(let i=0;i<=n;i++){
   const a=spine[i],b=spine[min(n,i+1)];
   if(!i)gut.moveTo(a.x,a.y);
   gut.quadraticCurveTo(a.x,a.y,mix(a.x,b.x,.5),mix(a.y,b.y,.5))
  }
  on(0,young?4:8);line(bound,young?'#70351732':'#28190f5d',young?10:13);off();
  fill(bound,lg(0,-133,0,190,'#f9ebc3','#f5d38b','#d18a40','#ad5629'));
  c.save();c.clip(bound);
  for(const a of spine){
   let {x,y,q,width:b,half:m}=a;
   on(x,y,q);
   const col=lg(0,-b,0,b,'#f2b363','#fff4c2','#ffedbd','#f4c878','#c17a3c','#e3ac53');
   dot(0,0,m*2.09,b*1.19,col);
   haze(-m*.26,-b*.22,m*1.24,b*.9,['#fff8cfd5','#fff1a96b','#fff0c500']);
   off()
  }
  fade(.25+.75*light);
  const girth=(young?24:53)*thick;
  line(gut,'#d8914475',girth*1.43);line(gut,'#d37a36aa',girth);line(gut,young?'#ba5d2b98':'#af512e99',girth*.51);
  for(let i=0;i<n;i++){
   const a=spine[i],b=spine[i+1];
   for(let j=0;j<(fast?8:34);j++){
    let u=r(),x=mix(a.x,b.x,u),y=mix(a.y,b.y,u),s=r()*girth*.18;
    dot(x+(r()-.5)*girth,y+(r()-.5)*girth,s,s*.83,j%2?'#ffce756b':'#7c371a3c')
   }
  }off();
  for(let i=0;i<=n;i++){
   const a=spine[i];on(a.x,a.y,a.q,a.width);
   if(i){
    const m=a.half/a.width;
    const p=new Path2D();
    p.moveTo(-m*.67,-1);p.bezierCurveTo(-m*1.7,-.68,-m*1.1,.57,-m*.61,1);
    line(p,'#9a541e33',.094);line(p,'#9d5a2a66',.025);on(.043,.005);line(p,'#fffbeac0',.045);off();
    dot(.02,-.46,.147,.16,'#fff6c446');
    dot(.02,-.46,.079,.066,'#b876393f');dot(.028,-.48,.052,.039,'#fdf4bc99')
   }
   haze(-.03,-.75,.43,.18,['#fffef6f0','#fff9e899','#fffea000']);
   dot(-.23,-.76,.12,.034,'#fffce0d9',-.37);dot(-.35,-.68,.038,.024,'#fffde9ef',.2);
   if(!fast)specks(r,42,.66,1,.038,'#fff7c66e');
   off()
  }
  if(!fast){specks(r,young?520:1060,286,214,1.6,'#924c2122');specks(r,1200,286,214,1.1,'#fffdea5c')}
  off();
  line(bound,'#fff9c6bb',young?1.65:2.4);line(bound,'#fffde6a8',.84);
  if(!young&&!fast)for(let i=0;i<n;i++){
   const a=spine[i];on(a.x,a.y,a.q);
   for(let j=0;j<11;j++){
    const u=(r()-.5)*a.half*1.32,s=j%2?1:-1,m=s*(.71+r()*.25)*a.width,h=m+s*(6+r()*14);
    const p=new Path2D();p.moveTo(u,m);p.quadraticCurveTo(u+1,h,u-4-r()*8,h+s*3);
    line(p,'#fff7d57c',.5+r()*.48)
   }off()
  }
  // Small sclerotised mouthparts.
  on(last.x,last.y,last.q,last.width);
  dot(.24,0,.94,.98,gl(.06,-.38,1.59,'#fffed6','#ffdf8c','#b2682b','#bd6223'));
  dot(.48,-.11,.62,.71,gl(.42,-.33,1,'#fef6c8','#e6a352','#8a3e19'),-.05);
  for(let s of [-1,1]){
   on(.62,0,0,1,s);
   fill('M.09 .06Q.31 .62 .66 .25Q.78 .42 .89 .075Q.68 .21 .51 .05Z',lg(0,0,.8,.2,'#ad6b26','#4c2112'));
   line('M.28 .21Q.43 .33 .61 .22','#ffe28f90',.03);
   dot(.12,.47,.1,.15,'#d88e46');dot(.11,.42,.051,.06,'#fff3bd');off()
  }
  dot(.23,-.56,.31,.076,'#fffce2c0',.35);
  off()
 }

 const eggShape='M-289 -10C-287 -108 -175 -163 -21 -159C110 -157 280 -105 287 -7C294 85 141 160 -28 157C-183 154 -291 96 -289 -10Z';
 function egg(r,p,light,fast){
  const shell=pc(eggShape);
  const opacity=ease((p-.04)*1.44);
  line(shell,'#fffab914',22);line(shell,'#ffffbb3a',8);
  fill(shell,lg(0,-161,16,168,'#ffeba2','#f9cf74','#eba655','#c4793e','#f4b854'));
  c.save();c.clip(shell);
  haze(-45,-10,325,163,['#fffde9','#ffe99d','#f9cb67b3','#dc642300']);
  for(let i=0;i<34;i++){
   let x=r()*477-234,y=r()*284-145,a=24+r()*92;
   haze(x,y,a,a*.84,i%3?['#fffbc378','#ffdb8c44','#ffda5800']:['#cc651e61','#df843042','#e6952a00'])
  }
  // Suspended yolk grains. More granular away from the broad core.
  if(!fast){
   for(let i=0;i<650;i++){
    const x=(r()-.5)*529,y=(r()-.5)*280,b=1+8*r()**3,h=b*(.63+r()*.37);
    dot(x,y,b,h,i%7===0?'#eb963753':'#ffdc8748');
    dot(x-b*.12,y-h*.26,b*.85,h*.77,i%3===1?'#fffadd52':'#fff6b133')
   }
   specks(r,2800,280,158,1.2,'#bb622b27');specks(r,2900,276,155,1.7,'#fff8cf5c')
  }
  if(p<.38){
   fade(1-ease((p-.13)/.25));
   haze(18,68,142,44,['#f9df9455','#fad26f5c','#e6a75200'],-.08);
   for(let j=0;j<27;j++){let x=r()*213-80,y=69+10*sin(x/40)+r()*18;dot(x,y,1.55,1.18,'#c6874e5a')}
   off()
  }
  if(opacity>0){
   fade(.87*opacity+.12*ease((p-.09)*5));body(seed(7551),true,ease((p-.105)/.86),light,0,fast);off();
   haze(-34,-.1,94,56,['#fff4b577','#fada8310','#ffcc9400'])
  }
  // Under transmitted light the scattering in the near shell recedes.
  fade(1-light*.95);
  fill(shell,lg(32,-165,0,162,'#fafbed','#fffde6','#f9edce','#d0a069','#fae38d'));off();
  haze(-67,-75,283,186,['#ffffff36','#fff9cc26','#ffffb600']);
  for(let i=0;i<4;i++){
   on(-1,-2,0,1-i*.023,1-i*.038);
   line(shell,lg(0,-165,16,161,'#fffdf586','#eff7e133','#b76f3612','#9f462123','#fff2977a'),i===0?21:8);off()
  }
  for(let i=0;i<22;i++){
   let n=r()*.065+.87;
   on((r()-.5)*7,2*r(),(r()-.5)*.023,n+.045,n);line(shell,'#ffffe52e',.4+r());off()
  }
  // Caustics are crescents which follow the shell, never straight white bars.
  fill('M-281 -31 Q-245 -139 -68 -147 Q-217 -131 -281 -31',lg(-270,-12,-72,-149,'#fffcd463','#fffdecf0','#fffdeca4'));
  fill('M80 138 Q235 99 270 24 Q257 97 80 138','#fff39dd1');
  line('M-266 17C-238 86 -140 124 -71 126M-48 130Q44 134 77 120','#fff6bf7d',3);
  line('M-224 63C-177 105 -120 112 -92 115','#ffe58ae0',2);
  haze(-161,-91,116,33,['#fffef294','#fefee653','#ffffff00'],-.29);
  dot(-164,-104,63,10,'#fffef291',-.33);dot(-190,-98,22,4,'#fffff8d3',-.38);
  dot(-116,-119,9,4,'#fffde8be',-.32);dot(-94,-124,4.2,2.4,'#fffff2cf');
  haze(106,108,116,14,['#fff79294','#fffb786d','#ffdb5800'],-.32);
  if(!fast){
   // Small imperfections cling to the membrane.
   for(let i=0;i<1250;i++){
    const q=TAU*r(),u=1-r()**2.7*.5;
    let x=285*cos(q)*u-8,y=153*sin(q)*u,b=.15+r()**2*2.1;
    dot(x,y,b*.6,b*1.5,i%3?'#fffde78f':'#9d571645',atan2(sin(q)/154,cos(q)/284))
   }
   for(let j=0;j<56;j++){
    const x=522*(r()-.5),y=267*(r()-.5),a=.5+3*r()**4;
    dot(x,y,a*1.25,a,gl(x-a*.28,y-a*.3,a*1.48,'#fffdf3dc','#fff8c247','#ae652d59','#fffedc91'))
   }
  }
  off();
  line(shell,lg(-154,-151,57,155,'#e9fffb','#f8f5b5','#ffef9d','#ffc456','#fffbb0'),3.3);
  line('M-286 -24C-254 -141 -106 -159 -23 -157M19 -153Q120 -145 196 -107','#fffdec',2.1);
  line('M-246 84C-170 161 -43 156 15 155','#fffbcbbb',1.3);
  line('M249 52Q213 107 83 138','#fffed7ce',2.3)
 }
 // Adult and folded pupa. Near and far legs are drawn independently over the
 // thorax. The abdomen grows darker band by band as the cuticle hardens.
 function ant(r,k,folded,fast){
  const pigment=folded?ease((k-.18)*1.28):.61+.39*k;
  const tone=(l,d,a=1)=>'rgba('+l.map((v,i)=>Math.round(v+(d[i]-v)*pigment)).join(',')+','+a+')';
  const under=tone([194,113,55],[20,15,14]),dark=tone([118,55,36],[13,10,8]),med=tone([230,179,110],[62,43,36]),face=tone([255,219,155],[59,42,39]),hi=tone([255,249,210],[111,86,70]);
  function leg(i,s){
   let joints=folded?
    [[[-54,16],[-116,54],[-19,99],[33,89]], [[-26,18],[-64,73],[23,85],[78,54]],[[5,18],[39,65],[109,65],[142,42]]][i]:
    [[[-54,21],[-124,-12],[-167,66],[-187,86]], [[-25,20],[-80,56],[-84,131],[-112,146]], [[5,18],[85,55],[129,126],[177,141]]][i];
   if(s&&!folded)joints=[
    [[-54,21],[-125,-8],[-184,104],[-230,119]],
    [[-25,20],[-16,60],[7,124],[-29,138]],
    [[5,18],[112,48],[194,96],[236,108]]
   ][i];
   else if(s)joints=joints.map(([x,y],j)=>[x+j*(i-1)*8,y-j*4]);
   for(let j=0;j<3;j++){
    let [x,y]=joints[j],[u,v]=joints[j+1],d=hypot(u-x,v-y);
    on(x,y,atan2(v-y,u-x));
    const h=[9,6.7,3.1][j]*(s?.9:1);
    const path=new Path2D();path.moveTo(0,-h*.45);path.bezierCurveTo(d*.25,-h,d*.62,-h,d,-h*.32);
    path.lineTo(d,h*.45);path.bezierCurveTo(d*.78,h*.6,d*.27,h*1.3,0,h*.48);path.closePath();
    fill(path,lg(0,-h,0,h,under,hi,med,dark));line(path,dark,.96);dot(0,0,h*.84,h*.84,gl(-h*.2,-h*.3,h*1.2,hi,med,dark));
    if(j===2){
     for(let a=.18;a<1;a+=.18){line('M'+(d*a)+' -2L'+(d*a+1)+' 2',dark,1.46)}
     on(d,0);line('M-1 0Q6 1 8 -4M-1 0Q5 4 8 2',under,1.7);off()
    }off()
   }
  }
  function volume(p,x,y,a){
   fill(p,gl(x,y,a,hi,face,med,under,dark));line(p,dark,2);
   c.save();c.clip(pc(p));on(x,y);if(!fast){specks(r,440,a*1.3,a,1.3,'#130b071f');specks(r,330,a*1.2,a,1.12,'#ffecbe22')}off();off()
  }
  function antenna(near){
   const path=folded?(near?'M-177 -31Q-115 -99 -60 -63Q-29 -41 -14 -24':'M-198 -25Q-171 -86 -93 -74Q-47 -72 -21 -48'):(near?'M-176 -18L-207 -87Q-248 -130 -302 -111':'M-175 -25L-177 -92Q-229 -155 -302 -136');
   line(path,dark,6);line(path,hi,3.1);
   if(!folded){
    for(let i=0;i<10;i++){
     let t=i/10,b=1-t,pts=near?[-207,-87,-248,-130,-302,-111]:[-177,-92,-229,-155,-302,-136];
     dot(b*b*pts[0]+2*b*t*pts[2]+t*t*pts[4],b*b*pts[1]+2*b*t*pts[3]+t*t*pts[5],2,3.3,under,-.21)
    }
   }
  }
  fade(.8);antenna(false);for(let i=2;i>=0;i--)leg(i,1);off();
  volume('M-9 -3C24 -2 20 -49 30 -42L43 -19L61 -17L56 7Q26 23 -9 15Z',25,-25,46);
  on(135,-10,folded?.12:-.14);
  const belly='M-98 -14C-90 -89 -17 -92 41 -75Q92 -52 106 -4Q100 67 37 78C-9 87 -84 79 -98 14Z';
  volume(belly,-27,-40,148);
  c.save();c.clip(pc(belly));
  for(let n=0;n<5;n++){
   on(-88+n*41,0);
   let p='M-6 -88Q47 -31 5 81L49 80Q89 -14 32 -91Z';
   fill(p,lg(0,-84,0,83,under,hi,med,under,dark));
   line('M-6 -88Q47 -31 5 81',dark,2);
   line('M-4 -88Q49 -31 8 81',hi,2);
   haze(11,-43,34,18,['#fffacd6a','#ffedbf2e','#fff3bf00'],-.16);
   if(!fast)for(let j=0;j<28;j++){
    let y=(r()-.5)*156,x=18*(1-y*y/(78*78))+r()*39;
    line('M'+x+' '+y+'l10 '+(-4+r()*7),'#fae4b378',.6)
   }off()
  }off();off();
  volume('M-106 -17Q-104 -61 -83 -63C-63 -69 -44 -51 -29 -50Q-8 -61 6 -34L20 -11Q16 4 1 8Q-8 31 -33 24Q-74 46 -106 -17Z',-74,-41,86);
  line('M-52 -54Q-35 -30 -60 -13M-34 -48Q-10 -26 -19 11',under,3);
  line('M-90 -52Q-68 -62 -56 -44M-21 -42Q0 -33 3 -20','#fffade55',3);
  on(-146,-4,folded?-.54:-.29);
  const head='M-55 21C-76 -24 -45 -72 -6 -69Q62 -65 61 -20Q68 60 7 62Q-36 61 -55 21Z';
  volume(head,-27,-38,112);
  const eye=gl(-19,-27,32,hi,tone([228,157,82],[51,48,56]),tone([160,97,49],[17,18,19]),dark);
  dot(-9,-18,19,22,eye,-.31);
  if(pigment>.29&&!fast)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){
   if(x*x+y*y<48)dot(-10+x*2.42+(y%2),-17+y*2.74,.95,1.05,'#fff8da38')
  }
  dot(-16,-28,5,2.8,'#fffde59b',-.54);
  fill('M-54 14Q-84 14 -78 52Q-66 35 -52 40L-31 27Z',lg(-49,17,-70,45,med,under,dark));
  line('M-50 8Q-61 -2 -39 -34',under,2);line('M-17 -61Q6 -69 24 -52','#fffacc52',3.6);off();
  for(let i=2;i>=0;i--)leg(i,0);
  antenna(true)
 }

 function cocoon(r,k,light,fast){
  const silk=pc('M-296 -6Q-301 -139 -92 -142C59 -151 227 -152 275 -67C341 55 237 142 43 141C-156 141 -292 143 -296 -6Z');
  fill(silk,lg(0,-146,0,148,'#f3ca8a','#ffebb2','#eaab5c','#ad6530','#f9c580'));
  c.save();c.clip(silk);
  haze(-37,-14,297,153,['#fffed1','#ffec9d','#eea04da1','#d78d4900']);
  fade(.94);on(-4,0,-.035,1.07);ant(seed(314),k,true,fast);off();off();
  fade(1-light*.95);fill(silk,lg(0,-146,0,148,'#ffe0ac','#feebc5','#ecc68e','#ad663d','#e49b5c'));off();
  fade(1-.66*light);dot(274,-3,30,36,gl(267,-9,38,'#874a2d','#71382790','#97593f00'));off();
  fade(1-.67*light);
  const strands=fast?250:1580;
  for(let i=0;i<strands;i++){
   let x=r()*600-300,y=r()*320-160,d=r()*210+48;
   on(x,y,r()*PI);
   let a=r()*d*.44;
   let p=new Path2D();p.moveTo(-d*.5,0);p.bezierCurveTo(-d*.23,a,d*.28,a*.75,d*.5,0);
   line(p,['#fffce891','#ffe8b06b','#88452154','#fffde85e','#eaaf664e'][i%5],.37+r()*1.15);off()
  }
  off();line(silk,'#ffecb393',15);line(silk,'#c2824f97',3);off();line(silk,'#ffe3aec9',2.3);
  for(let j=0;j<35;j++){
   on(r()-.5,r()*7-4,r()*.034-.017,1+r()*.03-.015,1+r()*.08-.04);
   line(silk,j%2?'#fff7de90':'#ffda8b88',.6);off()
  }
 }
 function specimen(a,opts={}){
  const light=clamp(opts.light??.86),fast=!!opts.fast;
  const k=clamp(a.progress||0),id=a.id||1,r=seed(id*503+1457);
  on(0,0);c.lineCap='round';c.lineJoin='round';
  if(!opts.clear)setting(opts.w||900,opts.h||570,id,light,fast);
  const rot= -.18+.051*(r()-.5),g=.99+r()*.03;
  switch(a.stage){
   case 'egg':on(0,0,rot,g*(.96+r()*.05),g*(.96+.09*r()));egg(r,k,light,fast);off();break;
   case 'larva':on(0,4,rot*.78,g*(.91+sqrt(k)*.19));body(r,false,k,light,a.alive!==false?(opts.motion||0):0,fast);off();break;
   case 'pupa':on(0,0,rot,g);cocoon(r,k,light,fast);off();break;
   default:on(38,2,rot*.32,g*1.05);ant(r,k,false,fast);off();break;
  }
  off()
 }
 return specimen
}
function draw(c,a,opts={}){
 const W=c.canvas.width,H=c.canvas.height,s=min(W/758,H/467);
 c.save();c.translate(W/2,H/2);c.scale(s,s);
 paint(c)(a,{...opts,w:W/s+4,h:H/s+4});c.restore()
}
root.BroodPlate={draw};
})(globalThis);
