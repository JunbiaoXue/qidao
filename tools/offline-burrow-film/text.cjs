'use strict';
const {shots}=require('./shots.js');
const book=require('../burrow/album.cjs')();
const cues=[
 [8.16,12.93,'洞口封住了，巢里只有一只蚁后。'],
 [13.74,18.75,'四天后，她有了两枚卵。'],
 [19.42,23.3,'蚁后是一号。右边这枚，叫三号。'],
 [24.13,29.73,'三号比二号晚了十五个小时。'],
 [30.46,36.12,'它却先孵化了。二号还要再等二十七小时。'],
 [37.02,43.64,'又过了将近十六天，三号胖了许多。'],
 [45.14,50.82,'只隔了十六个小时，它也跟着七号结了茧。'],
 [51.92,58.9,'现在，八枚茧挤在一起。'],
 [60.08,63.78,'三号羽化成了一只工蚁。'],
 [64.11,67.86,'四号比它早了整整一天。'],
 [68.57,72.17,'三十小时过去，它身上的褐色深了许多。'],
 [72.97,76.27,'三号第一次接手照料幼体。'],
 [77.04,83.33,'再过五个小时，它就要第一次出巢了。'],
 [84.36,89.06,'出巢九小时后，三号带着蜜露回来了。'],
 [89.57,93.52,'它把一部分喂给了蚁后。'],
 [94.29,99.26,'五十天过去，蚁后身边又有了三枚卵。']
];
const stages=['初生室','卵','卵','孵化','幼虫','结茧','蛹','羽化','硬化','照料','交哺','五十天后'];
const mark=['初生室','第二枚卵','八枚卵','孵化','幼虫','结茧','八枚茧','羽化','硬化','照料','交哺','五十天后'];
const pad=x=>String(x).padStart(2,'0');
const span=book.map(({state:s},j)=>{
  const a=shots.filter(z=>z.plate===j+1);
  return {a:j===0?7.83:a[0].first/25+.135,b:(shots[a.at(-1).i+1]?.first??2492)/25-.143,
    first:a[0].first,month:s.month,date:s.date,clock:pad((s.hour+14)%24)+':00',stage:stages[j],name:mark[j]}
});
const font=(size,weight=400,family='Songti SC')=>String(weight)+' '+size+'px "'+family+'"';
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const weight=(t,a,b,edge=.386)=>smooth((t-a)/edge)*smooth((b-t)/edge);
function dark(c,y,h,a,b){
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(11,5,3,'+a+')');g.addColorStop(1,'rgba(11,5,3,'+b+')');
 c.fillStyle=g;c.fillRect(0,y,1920,h)
}
function shading(c,v=.76){
 c.shadowColor='rgba(12,5,2,'+v+')';c.shadowOffsetY=2;c.shadowBlur=10;
}
const ivory='#fff8e6',gold='#ffda94';
function words(c,txt,x,y,gap,color,align='left'){
 const letters=Array.from(txt),widths=letters.map(q=>c.measureText(q).width),total=widths.reduce((n,a)=>a+n,0)+gap*(letters.length-1);
 if(align==='center')x-=total/2;
 c.fillStyle=color;
 for(let i=0;i<letters.length;i++){c.fillText(letters[i],x,y);x+=widths[i]+gap}
 return total
}
function title(c,t){
  const v=weight(t,.79,7.403,1.177);
  if(!v)return;
  c.save();c.globalAlpha=v;
  const shade=c.createLinearGradient(0,0,1082,0);
  shade.addColorStop(0,'#070b13ad');shade.addColorStop(1,'#0c0a1100');c.fillStyle=shade;c.fillRect(0,0,1082,1080);
  shading(c);
  c.font=font(31,500,'Hiragino Sans GB');
  words(c,'栖岛',137,407,8,gold);
  c.fillStyle=gold;c.fillRect(241,394,66,1.6);
  words(c,'蚁境',341,407,8,gold);
  c.globalAlpha*=weight(t,1.58,7.39,.997);
  c.font=font(116,700);
  words(c,'三号的五十天',127,581,12+3.81*smooth((t-1.47)/5.14),ivory);
  c.font=font(33,500,'Hiragino Sans GB');
  c.globalAlpha*=weight(t,2.68,7.218,.617);
  words(c,'黑园蚁',137,694,4,'#fff6df');
  words(c,'·',275,694,0,gold);
  words(c,'独立巢室模拟',315,694,4,'#fff6df');
  c.restore()
}
function calendar(c,t){
 const i=span.findIndex(s=>s.a<t&&s.b>t);if(i<0)return;
 const o=span[i];const v=weight(t,o.a,o.b,.369);
 c.save();c.globalAlpha=v;
 if(v>0){
   const g=c.createRadialGradient(158,61,0,138,25,638);g.addColorStop(0,'#0d0905cb');g.addColorStop(1,'#16100900');
   c.fillStyle=g;c.fillRect(0,0,782,684);
 }
 shading(c,.73);
 const x=91,y=108;
 c.fillStyle=gold;c.beginPath();c.arc(x,y-12,5.3,0,Math.PI*2);c.fill();
 c.font=font(37,500,'Hiragino Sans GB');
 let q=x+24;
 q+=words(c,o.month+' 月 '+o.date+' 日',q,y,1.5,ivory);
 c.font=font(39,500,'Avenir Next');
 q+=words(c,o.clock,q+27,y,1.5,'#fff6e7');
 c.fillStyle='#feddacaa';c.fillRect(q+57,y-28,1.4,27);
 c.font=font(35,500,'Hiragino Sans GB');
 words(c,o.stage,q+111-27,y-1,3,gold);
 c.restore()
}
function line(c,t){
 const cue=cues.find(([a,b])=>t>a&&t<b);
 if(!cue)return;
 const [a,b,text]=cue,v=weight(t,a,b,.334);
 c.save();
 c.globalAlpha=v;
 dark(c,788,292,0,.756);
 c.font=font(56,700);
 c.textBaseline='alphabetic';shading(c,.82);
 words(c,text,985,971,2.7,ivory,'center');
 c.restore()
}
function overlay(c,t){
 c.save();c.scale(c.canvas.width/1920,c.canvas.width/1920);
 title(c,t);calendar(c,t);line(c,t);
 const v=weight(t,-.06,100,1.26);
 if(v<1){c.fillStyle='rgba(10,7,5,'+(1-v)+')';c.fillRect(0,0,1920,1080)}
 c.restore()
}
module.exports={overlay,span,cues};
