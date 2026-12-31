// Small pen-and-ink studies. Coordinates are in the 1600 x 2048 working
// folio. Marks follow the curvature of the paper, including the gutter.
import {sin,cos,PI,TAU,random} from './lathe.js';
import {fountain,star,stamp,grit,roman,pen,serif,handwriting} from './lettering.js';

const tea='#744426',red='#ad4022',black='#332b23',lapis='#1e4952',jade='#255143',wash='#dbbd88';
export const numeral=n=>String(n).padStart(2,'0');
const ital=size=>'italic '+size+'px '+roman;
const caps=size=>'bold '+size+'px '+roman;
function ellipse(c,x,y,w,h,a,col,border,weight=2){
  c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);
  if(col){c.fillStyle=col;c.fill()}
  if(border){c.strokeStyle=border;c.lineWidth=weight;c.stroke()}
}
function hatch(c,path,x,y,w,h,k,r=.47,color='#815335',seed=50){
  const rand=random(seed);
  c.save();c.clip(new Path2D(path));c.beginPath();
  for(let i=-h;i<w+h;i+=k){
    c.moveTo(x+i+rand()*2,y);
    c.quadraticCurveTo(x+i+.389*r*h+rand()*2,y+h*.38,x+i+r*h,y+h+1)
  }
  c.strokeStyle=color;c.lineWidth=k*.27;c.stroke();c.restore()
}
export function trail(c,x=0,y=0,size=1,shade=tea){
  c.save();c.translate(x,y);c.scale(size,size);
  const joint=(path,d=3)=>fountain(c,path,shade,d);
  const line=(s,x,y)=>{c.save();c.translate(x,y);c.scale(1,s)};
  for(const s of [-1,1]){
    line(s,0,0);
    for(const [x,y,a,b,m,n,i,j] of [
      [-27,8,-66,44,-110,63,-141,77],[-6,9,1,49,-29,84,-44,102],[9,9,42,31,36,54,59,77]
    ]){
      joint('M'+x+' '+y+' L'+a+' '+b,7);joint('M'+a+' '+b+' L'+m+' '+n,4.69);
      joint('M'+m+' '+n+' L'+i+' '+j,2.97);
      ellipse(c,a,b,4,4.2,0,shade);
      for(let k=0;k<6;k++){
        const u=(k+1)/8,t=m*u+a*(1-u),r=n*u+b*(1-u);
        joint('M'+t+' '+r+' l5 1',1.4)
      }
    }
    joint('M67 7 L123 25 Q131 39 127 51 T139 81',3);
    for(let i=0;i<11;i++)ellipse(c,126+i*.81+3.*cos(i*.547),34+i*4.32,2.5,3,.224,shade);
    joint('M62 13 Q79 14 78 1 L73 4',4);
    c.restore()
  }
  const ab='M-38 -3 C-57 -29 -110 -42 -132 -6 C-113 37 -65 33 -38 4Z';
  fountain(c,ab,shade,3.86);hatch(c,ab,-150,-39,130,76,4.36,.693,shade);
  for(let i=0;i<5;i++){
    const a=-114+14*i;
    joint('M'+a+' -21 q-17 15 -2 40',3.11)
  }
  joint('M-43 -7 Q-38 -13 -29 -2',6.51);
  const chest='M-32 0 C-31 -22 -19 -9 -13 -13 C-7 -16 -1 -9 6 -17 C27 -21 34 -4 25 7 Q20 19 4 15 Q-12 10 -16 12 Q-30 16 -32 0Z';
  joint(chest,3.519);hatch(c,chest,-45,-24,88,44,3.912,-.443,shade);
  joint('M-17 -13 Q-23 0 -14 13 M-1 -9 Q-8 3 -1 14 M21 -6 L37 0',3.7);
  const head='M30 4 C27 -19 38 -26 57 -20 C73 -17 72 14 62 20 C38 27 32 20 30 4Z';
  joint(head,4.117);hatch(c,head,25,-27,55,54,3.65,.48,shade);
  for(const d of [-1,1]){
    ellipse(c,52,17*d,7,5,.12*d,shade);
    ellipse(c,54,16*d,2,1.6,.3,'#fff9df')
  }
  c.restore()
}
export function brood(c,x,y,size,which,shade=tea){
  c.save();c.translate(x,y);c.scale(size,size);
  if(which===0){
    ellipse(c,0,0,67,32,.274,'#efd89e',shade,3);
    ellipse(c,-9,0,50,22,.291,'#da904583');
    fountain(c,'M-57 -17 Q-52 -46 17 -19','#fcf2d1',6.54);
    fountain(c,'M-62 3 Q-42 22 11 29',shade,1.96)
  }else if(which===1){
    const worm='M-67 -26 C-34 24 29 6 26 -33 C21 -54 47 -93 81 -68 C128 -29 86 89 3 80 C-37 87 -129 42 -109 -19 Q-97 -49 -67 -26Z';
    fountain(c,worm,'#e8c0827a',0);
    hatch(c,worm,-125,-81,254,170,5.8,-.367,'#8051288a');
    fountain(c,worm,shade,3.48);
    for(let i=0;i<10;i++){
      const a=PI*(i+1)/11;
      const x=87.611*cos(a),y=-22+101*sin(a);
      fountain(c,'M'+x+' '+y+' q'+(-25*cos(a)-13)+' '+(-36*sin(a)+7)+' '+(-57*cos(a))+' '+(-70*sin(a)),shade,2.1)
    }
    ellipse(c,44,-52,21,23,-.5,'#996034',shade);
    fountain(c,'M31 -63 q-19 -7 -27 3 q15 1 19 9 M25 -51 q-19 6 -10 20',shade,5)
  }else if(which===2){
    const silk='M-118 -3 Q-119 -33 -87 -46 C-19 -61 -16 -31 32 -42 C121 -64 134 17 96 42 C48 66 9 40 -43 45 Q-111 51 -118 -3Z';
    fountain(c,silk,'#dfb77678',0);
    hatch(c,silk,-120,-65,246,130,6.15,.88,shade);
    hatch(c,silk,-122,-10,244,78,5.349,-1.203,shade);
    fountain(c,silk,shade,3.81);
    ellipse(c,-101,-2,14,23,.031,shade)
  }else trail(c,0,0,1,shade);
  c.restore()
}
export function outlined(c,x,y,scale,angle,col=jade,fill=null){
  c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle);
  const contour='M0 0 C-4 -5 -6 -65 88 -48 C114 -43 142 -11 206 -12 C156 -2 130 38 73 52 C21 59 -3 35 0 0Z';
  if(fill)fountain(c,contour,fill,0);
  fountain(c,contour,col,2.86);
  fountain(c,'M-78 21 Q-32 8 0 0 Q87 8 202 -12',col,3.598);
  c.save();c.clip(new Path2D(contour));
  for(const s of [-1,1])for(let j=0;j<8;j++){
    const x=11+17*j,y=1-j*.5,w=41+j*1.55,h=59-j*4.5;
    fountain(c,'M'+x+' '+y+' q'+w*.41+' '+(s*h*.161)+' '+w+' '+s*h,col,2.36-j*.147);
    for(let i=1;i<6;i++){
      const t=i/6;
      fountain(c,'M'+(x+w*(.82*t+.18*t*t))+' '+(y+s*h*(.322*t+.678*t*t))+
        ' l'+(-12+1.251*j)+' '+(s*17),col,1.131)
    }
  }
  c.restore();c.restore()
}


export function emblem(c,x,y,r,upper,lower,color=red){
  c.save();c.translate(x,y);c.rotate(-.143);c.scale(r/100,r/100);
  c.globalAlpha*=.871;
  for(const t of [97,88])ellipse(c,0,0,t,t,0,null,color,t===97?4.494:1.681);
  for(const sign of [-1,1])star(c,sign*76,0,6,9,color);
  fountain(c,'M-62 17 L-21 -37 L-4 -6 L13 -22 L57 17 Z',color,0);
  ellipse(c,31,-31,11,11,0,color);
  fountain(c,'M-43 27 L42 27 M-24 36 L25 36',color,4);
  stamp(c,[[upper,0,-61,serif(23),color,1.91],[lower,0,61,caps(19),color,2.65]]);
  c.restore()
}

function edgeWater(c,left){
  c.save();
  const g=c.createLinearGradient(left?1600:0,0,left?0:1600,0);
  for(const [d,v] of [[0,'#452010c2'],[.032,'#83461162'],[.092,'#cc82322a'],[.187,'#f2ca8a03'],
       [.803,'#d4be8606'],[.967,'#b7752a17'],[1,'#ad5c2e66']])g.addColorStop(d,v);
  c.fillStyle=g;c.fillRect(0,0,1600,2048);
  const rng=random(left?5412:306);
  for(let i=0;i<520;i++){
    const q=i%4,r=rng()**2*34;
    const x=q<2?r*4+rng()*113+(q===0?0:1321):1600*rng(),y=q<2?2048*rng():rng()*184+(q===2?0:1856);
    const stain=c.createRadialGradient(x,y,0,x,y,r+.11);
    stain.addColorStop(0,'#99501143');stain.addColorStop(1,'#8d461500');
    c.fillStyle=stain;c.globalAlpha=.67*rng()+.26;
    c.fillRect(x-r,y-r,2*r,2*r)
  }
  c.restore()
}

function colony(c){
  const rng=random(16276);
  c.save();c.translate(753,994);c.rotate(-.11);
  for(let i=0;i<5;i++){
    const a=i*TAU/5+.191*cos(i);
    c.rotate(a);
    fountain(c,'M572 2 Q601 22 681 4','#8563396b',1.91);c.rotate(-a)
  }
  for(const x of [573,588,599]){
    c.beginPath();c.strokeStyle='#683f215e';c.lineWidth=x===588?2.714:1.254;
    for(let i=0;i<=360;i++){
      const k=i*PI/180,w=x+rng()*3;
      c.lineTo(cos(k)*w,sin(k)*w)
    }
    c.stroke()
  }
  c.restore();
  for(const [w,y,p] of [[201,531,'f. 1'],[1312,496,'f. 2'],[178,1469,'f. 3'],[1314,1531,'f. 4']]){
    stamp(c,[[p,w,y,ital(34),tea]]);
    fountain(c,'M'+(w-56)+' '+(y+19)+' q61 -5 98 -1',tea,1.778)
  }
  stamp(c,[['第 110 小时',246,609,handwriting(27),tea],['745 h',1310,570,ital(31),tea],
    ['960 h',182,1534,ital(31),tea],['1310 h',1318,1592,ital(31),tea]]);
  for(let i=0;i<4;i++){
    const x=[251,559,870,1224][i];
    brood(c,x,1741,[.993,.705,.672,.78][i],i,lapis);
    stamp(c,[[['卵','幼虫','茧','工蚁'][i],x,1863,handwriting(39),black,9.364]]);
    if(i!==3)fountain(c,'M'+(x+101)+' 1736 q38 5 92 -2 l-12 -7 m12 7 l-11 9',tea,2.12)
  }
}
function botanical(c){
  c.save();c.translate(1126,746);c.rotate(.112);
  fountain(c,'M-674 580 Q-683 293 -453 18 C-370 -108 -301 -186 -358 -311 M-547 162 L-605 -51 M-429 -13 L-256 -69',
    '#7545129f',8.7);
  c.globalAlpha=.464;
  for(const [x,y,d,q] of [
    [-586,18,1.239,-1.954],[-546,94,1.731,-2.674],[-357,-193,1.413,-.524],[-302,-55,1.271,.231],
    [-523,193,1.762,-.192],[-617,361,1.429,-2.796],[-590,437,1.441,.214],[-403,-91,.921,-2.183]
  ])outlined(c,x,y,d,q,jade,'#bd943238');
  c.restore();
  stamp(c,[['i. 叶尖',1247,594,handwriting(35),tea],['ii. 中脉',1385,1197,handwriting(35),tea],
    ['iii. 叶柄',427,1641,handwriting(36),tea]]);
  for(const p of ['M1288 626 L1180 626 L1119 576','M1416 1228 L1254 1228 L930 996','M351 1611 L495 1611 L555 1543']){
    fountain(c,p,'#654129b5',2.617)
  }
  c.save();c.translate(1012,1749);c.rotate(.037);
  stamp(c,[['入冬，白籽还在枝头。',0,0,handwriting(46),black,1.67],
    ['T. sebifera       ·       fol.  2',-53,75,ital(30),tea,1.25]]);
  c.restore();emblem(c,1373,1779,98,'栖岛','BOTANY')
}
export function folio(c,w,h,left,shown=true){
  c.save();c.scale(w/1600,h/2048);
  c.fillStyle=left?'#f7e6bb':'#f7e9bf';c.fillRect(0,0,1600,2048);
  for(let i=0;i<47;i++){
    const y=64+41*i;
    fountain(c,'M92 '+y+' H1508','#c4a5744e',1.065)
  }
  for(const y of [131,144,363,1915]){
    fountain(c,'M113 '+y+' H1484',y===131||y===1915?tea:'#92633a98',y===131?3:1.56)
  }
  if(!shown){
    stamp(c,[['栖  岛',800,1971,serif(37),jade,4.21]]);
    edgeWater(c,left);c.restore();grit(c,w,h,left?31468:48028,.033,.273);return
  }
  const x=left?1357:241,mark=left?'I':'II';
  stamp(c,[[left?'H Y M E N O P T E R A':'E U P H O R B I A C E A E',left?383:1191,87,caps(24),tea,1.82],
     [left?'蚁 科':'大 戟 科',x,88,serif(32),tea,6.67],[left?'黑园蚁':'乌桕',left?371:395,251,serif(105),black,21],
     [left?'Lasius niger':'Triadica sebifera',left?951:942,261,ital(83),lapis,1.842],
     ['№ '+mark,1392,256,ital(46),red],['栖  岛',left?1373:245,1969,serif(34),jade,2.513],
     [left?'01':'02',left?163:1434,1971,caps(32),tea],['F I E L D    N O T E S',800,1971,caps(27),tea,3.221]]);
  for(const w of [555,1045])star(c,w,1969,7,11,tea);
  if(left)colony(c);else botanical(c);
  edgeWater(c,left);
  c.restore();grit(c,w,h,left?31468:48028,.033,.273)
}
