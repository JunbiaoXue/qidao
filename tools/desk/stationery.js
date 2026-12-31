import {TAU,sin,max,min,random,clip} from './lathe.js';
import {mark,device,palette} from './marks.js';
import {emblem} from './etching.js';
import {fountain,stamp,star,grit,roman,serif,handwriting,pen} from './lettering.js';
import {order,headings,appNames,title} from './guide.js';
import {skies} from './shop.js';

const iron='#1e3936',lake='#225046',clay='#b1442b',line='#a18357',amber='#946430',oat='#faefd4';
const slanted=size=>'italic '+size+'px '+roman;
const caps=size=>'bold '+size+'px '+roman;
const word=(c,text,x,y,size,dye=iron,spacing=0)=>stamp(c,[[text,x,y,serif(size),dye,spacing]]);
const register=(c,layer,text,x,y,size,font,dye,spacing=0,align='center')=>{
  c.save();c.font=font;c.fillStyle=dye;c.textAlign=align;c.textBaseline='alphabetic';
  if('letterSpacing'in c)c.letterSpacing=spacing+'px';
  const width=c.measureText(text).width;
  c.fillText(text,x,y);c.restore();
  layer.push({text,x:x-(align==='left'?0:align==='right'?width:width/2),y,size,width})
};
function circle(c,x,y,r,d,b=0){
  c.beginPath();c.arc(x,y,r,0,TAU);
  if(b){c.strokeStyle=d;c.lineWidth=b;c.stroke()}
  else{c.fillStyle=d;c.fill()}
}
function box(c,x,y,w,h,d,wgt=0){
  if(wgt){c.lineWidth=wgt;c.strokeStyle=d;c.strokeRect(x,y,w,h)}
  else{c.fillStyle=d;c.fillRect(x,y,w,h)}
}
const wash=(c,x,y,r,color)=>{
  const brush=c.createRadialGradient(x,y,0,x,y,r);
  brush.addColorStop(0,color);brush.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,r*2,r*2,brush)
};
function leafPaper(c,seed){
  const g=c.createLinearGradient(0,0,811,2072);
  g.addColorStop(0,'#f6eacb');g.addColorStop(.356,'#fff7e1');
  g.addColorStop(.831,'#f3e6c9');g.addColorStop(1,'#f6eacb');
  box(c,0,0,3000,2000,g);
  const rng=random(seed);
  for(let j=0;j<253;j++){
    const x=rng()*3000,y=rng()*2000,r=2+rng()**5*32;
    wash(c,x,y,r,rng()>.5?'#71351c19':'#fffadd54')
  }
  for(const [x,y] of [[0,2000],[3000,0],[16,11],[2986,1994]])wash(c,x,y,567,'#9b581221');
  box(c,49,46,2902,1908,'#6b432699',2.1);
  box(c,59,56,2882,1888,'#c0a16ecf',1.2);
  for(const x of [67,2933])for(const y of [64,1936])star(c,x,y,12,12,amber);
  grit(c,3000,2000,seed,.012,.137)
}
// A little letterpress view of the cape. All of the linework is drawn at
// print resolution. Nothing here depends on access to the island server.
export function coast(c,x,y,scale=1){
  c.save();c.translate(x,y);c.scale(scale,scale);
  const color='#20504a',brick='#a54325';
  const pen=(p,w=3.64,col=color)=>fountain(c,p,col,w);
  const rng=random(103863);
  c.save();
  c.beginPath();c.ellipse(0,0,523,321,0,0,TAU);c.clip();
  circle(c,-222,-64,101,'#dba14169');
  circle(c,-222,-64,101,'#b46829',2.82);
  for(let j=0;j<21;j++){
    const y=-166+j*10;
    const w=Math.sqrt(max(0,101*101-(y+64)**2));
    box(c,-222-w,y,w*2,1+.097*j,'#bc632d86')
  }
  for(let i=0;i<12;i++){
    const x=-465+rng()*744,y=-204+103*rng(),w=rng()*145+35;
    pen('M'+x+' '+y+'q'+w*.6+' -5 '+w+' 1',1.92,'#b2724899')
  }
  let hills='M-530 103L-530 3';
  for(let j=0;j<87;j++)hills+=' L'+(-530+12.5*j)+' '+(35*sin(j*.117)+16*sin(j*.37)+7*sin(j*.76)+rng()*10-9);
  hills+=' L549 110Z';
  pen(hills,0,'#62827440');pen(hills,2.421,'#6576669c');
  pen('M-566 77Q-502 58 -449 47L-372 63L-241 92L-178 74Q-30 40 100 51L225 34L407 -6L561 12V113H-564Z',0,'#33595749');
  for(let i=0;i<3;i++)pen('M-516 '+(102-i*5)+' H510',1.31+i*.49);
  for(let i=0;i<348;i++){
    const x=-553+1070*rng(),y=112+rng()*221,v=9+rng()*86;
    const colour=abs2(x+222)<61&&rng()<.89?'#b27131b0':'#1b4c45a8';
    pen('M'+x+' '+y+'q'+v*.6+' -2.32 '+v+' 0',rng()*2.76+.61,colour)
  }
  // Folded rock beneath the white tower.
  const ledge='M-238 172 Q-148 148 -87 112 L-62 98 -52 102 -27 87 12 86 71 61 101 69 172 38 Q239 25 289 52 L326 36 446 20 543 62 545 184Q361 184 262 173L142 182 -237 179Z';
  pen(ledge,0,'#bdaf82');pen(ledge,4.5);
  pen('M-227 174L-60 124 -127 167 -42 145 -49 160 96 94 79 116 184 66 153 91 221 70 163 138 214 124 166 166 276 138 320 91 355 102 443 54 436 99 521 41 549 164 367 172 246 159 158 179 -183 176Z',0,color);
  for(let i=0;i<55;i++){
    const x=rng()*576-103,y=147+28*rng(),v=11+19*rng();
    pen('M'+x+' '+y+' l'+v+' '+(-v*.486),rng()*2.52+.712,'#ffedca91')
  }
  for(let i=0;i<9;i++){
    const x=199+rng()*69,y=62+rng()*16;
    pen('M'+x+' '+y+'l32 -17',3.63)
  }
  pen('M-237 190L-174 191M-91 186H42M132 194H377M114 202H202M273 187L444 189',3.53);
  // Roof and watch house.
  pen('M-37 87L-29 22 7 -4 33 19 86 22 86 77 39 87Z',0,'#fff5d2');
  pen('M-30 88V23L5 -6 31 23V91M86 77V22H31',4.12);
  pen('M-45 25L3 -18 71 -18 103 26 35 25 6 -4 -28 25Z',0,brick);
  box(c,-10,48,16,36,color);box(c,50,42,13,17,color);circle(c,4,23,6,color);
  // The lamp and walk.
  const cone='M103 66 L136 -163 H201 L227 56 Q170 75 103 66Z';
  pen(cone,0,'#fff9de');
  pen('M121 -68L212 -76 217 -34 115 -21Z M134 -146L202 -151 207 -115 127 -109Z',0,brick);
  pen('M180 -157 L197 -161 226 56 Q199 67 185 64Z',0,'#483a3151');
  pen(cone,5.3);pen('M103 66 L96 74 234 66 226 55Z',0,color);
  pen('M145 63 V17Q158 -9 171 17V62Z M152 -94 V-76 H163V-94Z',0,color);
  for(let j=0;j<25;j++){
    const y=-151+8.45*j,x=198+1.01*j;
    pen('M'+x+' '+y+'l-14 8',1.83)
  }
  box(c,139,-240,57,64,'#efc65b');box(c,139,-240,57,64,color,5);
  box(c,116,-174,103,11,color);
  for(const x of [141,156,179,195])pen('M'+x+' -234V-176',3.4);
  pen('M113 -174V-201H221V-175M138 -174V-203M182 -174V-201M138 -212H197',3.12);
  pen('M123 -239 L163 -264 167 -282 172 -264 214 -239Z',0,color);
  circle(c,167,-216,12,'#fff4b3');
  pen('M160 -223L-23 -249 -55 -222 155 -212Z',0,'#f5c05965');
  for(const [x,y,scale] of [[306,60,1.51],[377,84,.95],[445,53,1.37],[-67,103,.69]]){
    c.save();c.translate(x,y);c.scale(scale,scale);
    pen('M4 0Q12 -11 -4 -36L-4 -72 M-26 -46L0 -33M28 -35L0 -19',5);
    for(let j=0;j<4;j++){
      const h=-33-j*12,w=(53-j*7)*(1+rng()*.24);
      pen('M'+(-w-9)+' '+h+'l8 -5 19 -2 13 -8 18 -2 9 -3 15 1 22 7 22 2 17 9 -28 -2 -19 2 -12 -5 -21 6 -12 -4Z',0,color)
    }
    c.restore()
  }
  // One late sail.
  c.save();c.translate(-326,161);
  pen('M-68 0L54 0 32 14 -32 14Z',0,color);
  pen('M-55 -9L-5 -101V-9Z',0,'#ffffe5');
  pen('M-55 -9L-5 -101V-9Z M0 0V-115',3);
  pen('M5 -84 Q28 -23 37 -10 H4Z',0,brick);
  c.restore();
  for(const [x,y,a] of [[-41,-144,1],[-139,-185,.72],[-87,-111,.484],[-382,-115,.437]]){
    c.save();c.translate(x,y);c.scale(a,a);c.rotate(-.118);
    pen('M-43 -8Q-24 -14 -2 3Q14 -24 49 -18Q25 -15 2 14L-4 15Q-24 -2 -43 -8Z',0,color);
    c.restore()
  }
  c.restore();c.restore()
}
function abs2(x){return Math.abs(x)}

function ticket(c,x,y,id,words){
  const green=palette[id]||lake;
  c.save();c.translate(x,y);c.rotate(.068);
  c.shadowColor='#43250047';c.shadowOffsetX=2;c.shadowOffsetY=6;c.shadowBlur=17;
  box(c,-165,-184,330,368,'#fffaf0');c.shadowColor='transparent';
  for(const sign of [-1,1]){
    for(let j=1;j<16;j++)circle(c,-165+j*20.625,sign*184,6.14,'#eadbc0');
    for(let j=1;j<18;j++)circle(c,sign*165,-184+j*20.44,6.14,'#eadbc0')
  }
  box(c,-144,-162,288,324,green);box(c,-133,-151,266,302,oat,2.91);
  box(c,-118,-89,236,184,'#f7e8c9');
  for(let i=0;i<19;i++)box(c,-116,-85+9.62*i,232,.91,'#7042195e');
  if(id){
    c.save();c.scale(1.136,1.136);device(c,id,green);c.restore()
  }else emblem(c,0,0,78,'栖岛','POST',green);
  stamp(c,[['栖 岛 邮 政',-2,-119,serif(33),oat,4.47],[words||appNames[id]||'灯塔岬',-42,121,serif(34),oat,7.123],
    ['01',84,121,caps(37),oat,3]]);
  c.restore()
}
function cancel(c,x,y,date){
  const dye='#3a261bdc';
  c.save();c.translate(x,y);c.rotate(-.127);
  circle(c,0,0,137,dye,6.21);circle(c,0,0,126,dye,2.39);
  for(const a of [-1,1]){
    fountain(c,'M-119 '+(a*41)+'H119',dye,3.283);
    star(c,95*a,-.3,5,11,dye)
  }
  for(let j=0;j<5;j++){
    const d=j*21-42;
    fountain(c,'M138 '+d+'c47 31 61 -36 113 -9s57 -27 126 -9s71 -22 113 -16',dye,4.31)
  }
  stamp(c,[['栖  岛',0,-79,serif(35),dye,3],['灯塔岬',0,78,serif(36),dye,5.12],[date.replaceAll('-','.'),0,0,caps(31),dye,0]]);
  c.restore()
}
const dust=seed=>random(seed*35094693);
const segment=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'grapheme'}):null;
const units=s=>segment?Array.from(segment.segment(s),x=>x.segment):Array.from(s);
const counter=s=>units(s).length;
const punc='，。、；：！？」》】）—……,.!?)]';
export function flow(c,input,w,size){
  c.save();c.font=handwriting(size);
  const lines=[];
  for(const piece of input.replace(/\r\n?/g,'\n').split('\n')){
    const row=units(piece);
    let str='';
    for(let i=0;i<row.length;i++){
      const ch=row[i];
      if(str&&c.measureText(str+ch).width>w){
        if(punc.includes(ch)&&str.length>1){
          const parts=units(str),last=parts.pop();
          lines.push(parts.join(''));str=last+ch
        }else{lines.push(str);str=ch}
      }else str+=ch
    }
    lines.push(str)
  }
  c.restore();return lines
}
export function layout(c,text){
  const limit='字写得有点多。请留在 6 行、102 字以内。';
  if(text.length>4096||counter(text)>102)throw Error(limit);
  let lines,size;
  for(size=75;size>=48;size-=3){
    lines=flow(c,text,1478,size);
    if(lines.length<=6)break
  }
  if(lines.length>6)throw Error(limit);
  return {lines,size}
}
function write(c,layers,text){
  const {lines,size}=layout(c,text);
  for(let j=0;j<6;j++){
    const y=541+j*139;
    fountain(c,'M192 '+y+'H1684','#b59c7394',2.317);
    if(lines[j])register(c,layers,lines[j],197,y-27,size,handwriting(size),iron,0,'left')
  }
}
function finish(c,seed){
  c.save();
  const rng=random(seed);
  for(let j=0;j<16;j++){
    const x=rng()*3000,y=rng()*2000;
    wash(c,x,y,8+rng()*9.716,'#90643236')
  }
  c.restore();
  grit(c,3000,2000,seed+11,.0064,.097)
}
function rowOfSeals(c,visited){
  const items=Array.from(visited).filter(x=>order.includes(x));
  const n=items.length;
  if(!n){
    c.save();c.translate(1500,1672);
    fountain(c,'M-918 0H-212M212 0H918',line,1.32);
    for(const sign of [-1,1])star(c,203*sign,0,6,9,line);
    emblem(c,0,0,149,'栖岛','POST',clay);
    c.restore();return
  }
  const step=min(413,2625/n);
  const rng=random(87909);
  for(let j=0;j<n;j++){
    const x=1500+(j-(n-1)/2)*step,y=1674+rng()*42-21;
    mark(c,x,y,162.581+(rng()-.5)*7.1,items[j],(rng()-.5)*.345)
  }
  const l=1313-(n-1)*step*.5-221;
  if(l>26)for(const d of [-1,1]){
    fountain(c,'M'+(1500+d*1313)+' 1673h'+(-l*d),line,1.5);
    star(c,1500+d*(1313-l-13),1673,7,14,line)
  }
}
function reverse(c,layer,q){
  const {visited,date,text}=q;
  leafPaper(c,1493);
  register(c,layer,'栖岛邮局',189,266,107,serif(107),iron,16,'left');
  stamp(c,[['C A R T E    P O S T A L E',1320,227,caps(32),lake,4.31]]);
  fountain(c,'M188 335H1669 M188 345H1669',line,2.11);
  for(let j=0;j<6;j++)box(c,188+j*56,1292,41,53,clay,2.59);
  const key=visited.length?visited.at(-1):null;
  register(c,layer,'守塔人的书桌',1678,1332,43,serif(43),lake,7.5,'right');
  fountain(c,'M1788 163V1364',line,2.06);
  for(const y of [163,1364])star(c,1788,y,8,17,amber);
  ticket(c,2664,367,key);
  cancel(c,2244,431,date);
  coast(c,2349,938,.886);
  stamp(c,[['Q I D A O    /    L I G H T H O U S E',2356,1237,caps(23),amber,4.218]]);
  register(c,layer,'灯   塔   岬',2355,1325,54,serif(54),iron,4.2);
  write(c,layer,text);
  fountain(c,'M161 1424H2839',line,2.823);
  for(const x of [164,2836])star(c,x,1424,11,11,clay);
  rowOfSeals(c,visited);finish(c,436)
}
function frame(c,img,x,y,w,h,mode='cover'){
  const width=img.naturalWidth||img.width,height=img.naturalHeight||img.height;
  const ratio=mode==='cover'?max(w/width,h/height):min(w/width,h/height);
  const W=width*ratio,H=height*ratio;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(img,x+(w-W)/2,y+(h-H)*.5,W,H);
  c.restore();
  box(c,x-4,y-4,w+8,h+8,'#54341699',3.55);
  box(c,x-11,y-11,w+22,h+22,'#6d4c2869',2)
}
function obverse(c,layer,q){
  const {img,caption,date,sky,station}=q;
  const rng=random(313123);
  leafPaper(c,732);
  const aspect=(img.naturalWidth||img.width)/(img.naturalHeight||img.height);
  if(aspect<1.27){
    const w=min(1701,1592*aspect),h=min(1592,w/aspect);
    const x=194+(1533-w)*.332,y=132+(1592-h)*.5;
    frame(c,img,x,y,w,h);
    const space=Math.max(849,2824-(x+w)),center=2828-space*.5;
    const size=Math.min(1.043,(space-82)/1070);
    const id=station==='desk'?'灯塔岬':headings[station]||'栖岛';
    register(c,layer,'栖 岛',center,493,135,serif(135),iron,17);
    register(c,layer,id,center,667,73,handwriting(73),lake,9.41);
    coast(c,center,1099,size);
    emblem(c,center,1518,104,'栖岛','POST',clay)
  }else if(aspect>2.13){
    frame(c,img,118,142,2764,2764/aspect);
    const y=142+2764/aspect;
    const room=1718-y,center=y+.5*room;
    register(c,layer,headings[station]||'栖岛',1500,center+35,107,serif(107),iron,13);
    for(const d of [-1,1])star(c,1500+d*589,center,13,25,line)
  }else frame(c,img,116,112,2768,1616);
  fountain(c,'M148 1789H2849','#9f764797',2.15);
  register(c,layer,'栖岛',165,1894,69,serif(69),iron,12,'left');
  register(c,layer,'QIDAO',386,1884,36,caps(36),lake,6.24,'left');
  register(c,layer,caption||title,1500,1889,59,handwriting(59),iron,6.18);
  register(c,layer,skies[sky].title+'   '+date.replaceAll('-','.'),2830,1886,39,serif(39),lake,3.69,'right');
  for(const d of [-1,1])star(c,1500+d*632,1864,9,17,clay);
  finish(c,72438)
}
// The reverse of a preview has the same paper, plate and cancellations
// throughout one edit. Only recompose the lines beneath the pen.
export function inkPreview(c,base,{lines,size}){
  const w=c.canvas.width,h=c.canvas.height;
  c.save();
  try{
    c.drawImage(base,0,0);
    c.setTransform(w/3000,0,0,h/2000,0,0);
    for(let j=0;j<lines.length;j++)if(lines[j])register(c,[],lines[j],197,514+j*139,size,handwriting(size),iron,0,'left')
  }finally{c.restore()}
}
export function card(c,side,data){
  const w=c.canvas.width,h=c.canvas.height;
  const layer=[];
  c.save();c.setTransform(w/3000,0,0,h/2000,0,0);
  try{
    c.textBaseline='alphabetic';c.textAlign='center';
    if(side===0)obverse(c,layer,data);
    else reverse(c,layer,data)
  }finally{c.restore()}
  return layer
}
