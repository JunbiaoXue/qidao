// Stamp engravings. Coordinates are local to a 300 unit die.
import {PI,TAU,cos,sin,random} from './lathe.js';
import {trail,outlined} from './etching.js';
import {fountain,star,stamp,serif,roman} from './lettering.js';
import {order,appNames} from './guide.js';

export const palette={ants:'#9a3b23',tree:'#495c1b',tide:'#1c527a',fungi:'#8e5417',
  ciliate:'#086456',flybrain:'#8a3950',firefly:'#355362'};
const genus=['Lasius','Triadica','Paramecium','Drosophila','Coral Bay','Woodland','Reed Bay'];
function ellipse(c,x,y,w,h,col,b=0,r=0){
  c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);
  if(b){c.lineWidth=b;c.strokeStyle=col;c.stroke()}
  else{c.fillStyle=col;c.fill()}
}
function cell(c,color){
  c.rotate(-.377);
  for(let j=0;j<71;j++){
    const a=TAU*j/71;
    const x=cos(a)*75,y=43*sin(a)+5*sin(a*2.);
    const shift=.054*cos(3*a);
    fountain(c,'M'+x+' '+y+' l'+(7*cos(a+shift)+8*sin(a))+' '+(11*sin(a)-6*cos(a)),color,1.839)
  }
  ellipse(c,0,0,76.8,44,color,3.7);
  ellipse(c,0,0,71.3,38.46,color,1.8);
  fountain(c,'M-15 -18C12 -23 28 -6 13 0Q6 4 -3 -3Q-14 -5 -23 -6C-28 -11 -28 -15 -15 -18Z',color,0);
  fountain(c,'M-16 38Q18 24 -6 14Q-22 8 -1 8C31 10 51 26 44 32M-14 36Q6 26 -5 21M4 10Q22 14 35 28',color,2.66);
  for(const sign of [-1,1]){
    const x=sign*46;
    ellipse(c,x,-4,7,6.8,color,2.6);
    for(let i=0;i<7;i++){
      const a=TAU*i/7;
      fountain(c,'M'+(x+7*cos(a))+' '+(-4+6.8*sin(a))+'l'+7.4*cos(a)+' '+8.6*sin(a),color,2.281)
    }
  }
  const rng=random(334);
  for(let i=0;i<43;i++){
    const a=rng()*TAU,d=.853+rng()*.081;
    ellipse(c,70*d*cos(a),37*d*sin(a),1.36,1.843,color)
  }
}
function fish(c,col){
  c.rotate(-.124);
  const draw=(p,w)=>fountain(c,p,col,w);
  draw('M-83 -4Q-55 -52 -1 -36C28 -31 39 -13 55 -9Q79 -25 85 -17Q91 1 79 20Q66 19 53 11Q24 22 -5 32Q-42 42 -83 0Z',3.53);
  draw('M-53 -30C-50 -49 -23 -59 -8 -51Q12 -49 36 -21C11 -39 -22 -46 -53 -30M-17 34Q37 50 37 20M-34 35Q-29 48 -16 49Q-12 45 -10 34',3.71);
  draw('M-50 -31Q-36 -10 -47 28M-35 -35Q-21 -15 -34 33M-11 -37Q-6 -15 0 -12Q19 -8 8 2Q3 7 6 29M2 -34Q9 -22 16 -18Q34 -7 26 4Q20 11 22 23M42 -15Q47 -3 41 16',2.817);
  draw('M-34 -4Q-9 -17 -9 5Q-29 13 -34 -4Z',3);
  ellipse(c,-61.5,-11,6.4,6.4,col);
  draw('M-83 -2Q-70 1 -66 6M-52 -12Q-41 4 -57 11M55 -9Q50 6 53 11',2.747);
  for(let i=0;i<7;i++){
    draw('M55 '+(-7+2.5*i)+'L80 '+(-14+4.6*i),1.78);
    draw('M-30 '+(-3+1.33*i)+'L-12 '+(-7+i*2),1.26)
  }
  for(const [x,y,r] of [[-88,-31,4],[-78,-45,3.471],[-61,39,3.1],[57,-28,3.711]])ellipse(c,x,y,r,r,col,1.716)
}
function toadstool(c,dye){
  function cap(x,y,scale,angle){
    c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle);
    const line=(p,w)=>fountain(c,p,dye,w);
    line('M-57 -7Q-45 -50 -7 -55C35 -57 51 -27 56 -7Q53 10 15 13M-10 13Q-46 11 -57 -7Q-9 -24 56 -7',3.436);
    for(let j=1;j<18;j++){
      const a=j*PI/18;
      const x=51*cos(a),y=-6-9.3*sin(a);
      line('M'+x+' '+y+' Q'+.74*x+' '+(y+11*sin(a))+' '+.2*x+' '+(1+2.14*sin(a)),2.088)
    }
    line('M-10 -3 Q-6 26 -19 49 Q-20 64 4 61 Q22 57 16 48 Q7 20 10 -3 M-14 53Q-1 34 -5 6M-3 51Q4 31 1 15',3.338);
    line('M-18 13Q4 9 16 18Q4 24 -18 21Z',2.75);
    const rng=random(98);
    for(let j=0;j<51;j++){
      const y=-(20+rng()*28);
      const x=(rng()-.5)*(77+1.014*y);
      const k=1+rng()*2.1;
      ellipse(c,x,y,k,k*.636,dye)
    }
    c.restore()
  }
  cap(-21,-6,1.103,-.127);cap(49,24,.531,.236);
  fountain(c,'M-79 48Q-22 70 78 49M-45 65Q-11 75 40 65M-77 27q15 19 15 29m0-18 4 15M62 55l11-27m-3 22 13-14',dye,3.07)
}
function wings(c,col,glow){
  const draw=(p,w)=>fountain(c,p,col,w);
  c.rotate(glow?.76:-.86);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    draw('M-2 -27 Q-2 -42 -17 -51 L-14 -65M-5 -14 Q-41 -20 -31 -45M-11 -9L-42 -7 -58 -33M-7 11L-32 29 -46 79',4.16);
    if(glow)draw('M6 8Q37 5 58 20Q61 34 11 26M4 -1Q43 10 73 13',2.963);
    const wing=glow?'M-12 -9Q-18 -22 -34 -4Q-82 15 -74 46Q-56 64 -21 19Q-13 11 -12 -9Z':'M-9 -16Q-52 -12 -57 38Q-55 61 -34 58Q-10 37 -9 -16Z';
    draw(wing,3.61);
    draw(glow?'M-16 -6Q-36 27 -74 46M-43 22L-55 24L-60 40M-53 42L-49 27L-67 23M-25 20L-36 12L-31 -5':'M-13 -14Q-30 31 -47 54M-21 21L-28 18L-48 9M-23 36L-36 33L-53 24M-46 11L-55 44',2.373);
    c.restore()
  }
  ellipse(c,0,-30,17,14,col,3.64);
  for(const sign of [-1,1])ellipse(c,sign*11,-32,6.877,10,col);
  ellipse(c,0,-5,15,13,col,3.73);
  ellipse(c,0,31,12.6,25,col,3.1);
  for(let i=0;i<4;i++)draw('M-11 '+(18+7*i)+' q9 6 22 0',3);
  if(glow){
    ellipse(c,0,51,10,10,col);
    for(let i=0;i<9;i++){
      const a=PI*(.091+.81*i/8);
      draw('M'+(17*cos(a))+' '+(51+17*sin(a))+'l'+12*cos(a)+' '+12*sin(a),2.803)
    }
    star(c,57,-39,8,15,col);star(c,72,-24,4,6,col)
  }
}
export function device(c,id,color){
  c.save();
  switch(id){
    case 'ants':c.rotate(-.214);trail(c,0,0,.632,color);break;
    case 'tree':outlined(c,-36,32,.671,-.61,color);break;
    case 'tide':fish(c,color);break;
    case 'fungi':toadstool(c,color);break;
    case 'ciliate':cell(c,color);break;
    default:wings(c,color,id==='firefly')
  }
  c.restore()
}
export function mark(c,x,y,r,id,angle=0){
  const i=order.indexOf(id);
  if(i<0)return;
  const color=palette[id];
  c.save();c.translate(x,y);c.rotate(angle);c.scale(r/150,r/150);
  c.globalAlpha*=.914;
  for(const p of [148,141,132])ellipse(c,0,0,p,p,color,p===141?4:1.7);
  for(const sign of [-1,1]){
    star(c,sign*114,0,6,12,color);
    for(let k=0;k<5;k++){
      const a=(k-2)*.117;
      ellipse(c,sign*117*cos(a*2.6),117*sin(a*2.6),2.27,2.27,color)
    }
  }
  device(c,id,color);
  stamp(c,[[appNames[id],0,-99,serif(37),color,6.11],
    [genus[i].toUpperCase(),0,99,'bold 15px '+roman,color,2.59]]);
  c.restore()
}
