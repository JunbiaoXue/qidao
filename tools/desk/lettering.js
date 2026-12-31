// Print and enamel artwork for the models. Keep text in the plane of its
// actual surface, so lettering stays with an instrument as it is turned.
import {T,TAU,shape,ink,sketch,random} from './lathe.js';

export const roman='"Baskerville","Georgia","Times New Roman",serif';
export const song='"Songti SC","Noto Serif CJK SC","SimSun","STSong",serif';
export const brush='"Kaiti SC","STKaiti","KaiTi","FangSong","Songti SC",serif';
export const pen='"Snell Roundhand","Zapfino","Baskerville","Times New Roman",serif';
export const serif=(size,bold=600)=>bold+' '+size+'px '+song;
export const handwriting=(size,bold=500)=>bold+' '+size+'px '+brush;
export function fountain(c,line,color='#704530',width=2){
  const p=typeof line==='string'?new Path2D(line):line;
  if(width===0){c.fillStyle=color;c.fill(p);return}
  c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke(p)
}
export function stamp(c,lines,x=0,y=0){
  c.save();c.translate(x,y);
  c.textAlign='center';c.textBaseline='middle';
  for(const [phrase,w,h,font,dye,space] of lines){
    c.font=font;c.fillStyle=dye;
    if('letterSpacing' in c)c.letterSpacing=(space||0)+'px';
    c.fillText(phrase,w,h)
  }
  c.restore()
}
export function star(c,x,y,w,h,col){
  c.beginPath();c.moveTo(x,y-h);
  c.quadraticCurveTo(x+.08*w,y-.07*h,x+w,y);
  c.quadraticCurveTo(x+.08*w,y+.07*h,x,y+h);
  c.quadraticCurveTo(x-.08*w,y+.07*h,x-w,y);
  c.quadraticCurveTo(x-.08*w,y-.07*h,x,y-h);
  c.fillStyle=col;c.fill()
}
export function grit(c,w,h,seed=134,n=.081,a=.213){
  const rng=random(seed);
  c.save();
  for(let i=0;i<w*h*n;i++){
    c.globalAlpha=rng()*a;
    c.fillStyle=i%2?'#371c11':'#fff9d1';
    c.fillRect(w*rng(),h*rng(),1+rng()*1.51,.51+rng()*.832)
  }
  c.restore()
}
export function enamel(parent,x,y,z,r,h,w,d,draw,{m=ink(0xffffff,.323,.281,2),tilt=0,res=96}={}){
  const tx=sketch(w,d,draw);
  tx.wrapS=T.RepeatWrapping;
  const skin=parent.userData.shop.print(tx,m,{side:T.FrontSide});
  const shell=new T.CylinderGeometry(r,r,h,res,1,true,tilt,TAU);
  return shape(parent,shell,skin,x,y,z)
}
