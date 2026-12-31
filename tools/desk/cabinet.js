import {T,vec,PI,TAU,sin,cos,ink,cloth,timber,part,node,shape,sheet,sketch,rod,box,lip,ring,ball,lathe,ridge,
   flat,brass,bronze,gilt,paper,jet,black,gloss,well} from './lathe.js';
import {star,grit,stamp,serif,roman} from './lettering.js';
import {emblem} from './etching.js';


function volume(book,w,h,d,hex,title,issue){
  const m=cloth(hex),r=h*.49;
  for(const s of [-1,1]){
    box(book,m,0,h*.5+s*(h*.5-.144),0,w,.314,d,.106);
    rod(book,bronze,[s*(w/2-.551),h*.5+s*.017,-d/2+.342],[s*(w/2-.551),h*.5+s*.017,-d/2+1.573],
      .213,.188,7);
    for(const q of [-1,1])rod(book,brass,[s*(w*.5-1.319),h*.5+q*(h*.5-.162),-d*.5+.126],
      [s*(w*.5-.107),h*.5+q*(h*.5-.162),-d*.5+.126],.122,.163,9)
  }
  box(book,paper(0xc5a97e),0,.5*h,-.107,w-.82,h-.489,d-1.371,.173);
  const leather=ink(hex,.569,0,9);
  const bind=node(book,0,h*.5,d*.5-.152,[0,0,-PI*.5]);
  const arc=sheet(3,24,(u,v)=>vec(r*cos(PI*v),w*(u-.5),.544*sin(PI*v)));
  shape(bind,arc,leather);
  const map=sketch(1088,192,(c,x,y)=>{
    const color='#'+hex.toString(16).padStart(6,'0'),gold='#efc580';
    c.fillStyle=color;c.fillRect(0,0,x,y);
    for(const k of [81,184,904,1007]){
      for(const p of [-1,1]){
        c.fillStyle=gold;c.fillRect(k+p*6,0,3.7,y)
      }
    }
    for(const k of [283,805])star(c,k,96,23,34,gold);
    stamp(c,[[title,554,95,serif(82),gold,23],[issue,132,96,'bold 48px '+roman,gold]]);
    grit(c,x,y)
  });
  const used=sheet(4,19,(u,v)=>vec((u-.5)*(w-.042),.501*h-.988*r*cos(PI*v),
    d*.5-.112+.548*sin(PI*v)),{tex:(u,v)=>[u,v]});
  shape(book,used,book.userData.shop.print(map,ink(0xffffff,.574,.181,3)));
  for(const side of [-1,1]){
    for(let i=0;i<13;i++)rod(book,i%3?paper(0xefd292):paper(0x7c502d),
      [side*(w*.5-.379),.417+i*(h-.91)/12,-d*.48],[side*(w*.5-.379),.417+i*(h-.91)/12,d*.467],
      .023,.023,4)
  }
}
function binoculars(root){
  const glass=part(root,0,2.808,0,[PI/2+.13931,0,0],'spy');
  const body=ink(0x12262b,.443,0,9),grip=ink(0x1a201f,.719,0,3);
  const blue=ink(0x061b34,.091,.194,2);
  const base=node(glass,0,0,0);
  lathe(base,bronze,0,0,0,[[0,-6.62],[.596,-6.51],[.514,-5.471],[.651,-5.424],
    [.647,1.643],[.471,1.754],[.464,2.872],[0,2.963]],24);
  lip(base,gilt,0,-5.711,0,.773,.917,.114,27);
  lip(base,jet,0,1.362,0,1.313,.996,.074,30);
  ridge(base,gilt,0,1.362,0,1.308,.819,27,.131,.117);
  for(const k of [-1,1]){
    const x=4.337*k;
    for(const y of [-4.59,.094]){
      const r=.472;
      rod(base,brass,[0,y,0],[x,y,0],r,r*1.372);
      lip(base,body,x,y,0,2.781,1.106,.17,36)
    }
    const eye=node(base,x,0,0);
    lathe(eye,body,0,0,0,[[0,-6.794],[3.517,-6.803],[3.624,-6.513],[3.469,-5.983],
      [3.456,-4.773],[3.215,-4.52],[2.86,-3.46],[2.62,-2.593],[2.38,-1.821],
      [2.222,2.173],[2.072,2.437],[1.971,2.877],[1.821,3.918],[1.674,4.086],[.417,4.143]]);
    lathe(eye,grip,0,0,0,[[2.593,-2.24],[2.293,-1.302],[2.293,1.573],[2.41,2.141]]);
    for(const [y,r,h] of [[-6.621,3.673,.312],[-5.328,3.577,.433],[-4.203,3.341,.391],
      [-2.373,2.657,.426],[1.33,2.444,.407],[3.022,2.082,.726],[3.821,1.943,.224]]){
      lip(eye,brass,0,y,0,r,h,.088,35)
    }
    lip(eye,bronze,0,4.513,0,1.726,1.847,.181,31);
    ridge(eye,gilt,0,4.216,0,1.661,.714,36,.101,.197);
    lathe(eye,black,0,0,0,[[1.68,5.118],[1.935,5.489],[1.919,5.841],[1.584,5.967],[1.469,5.764],[1.48,5.29]]);
    ball(eye,blue,0,5.544,0,1.54,.266,1.54,27);
    ball(eye,blue,0,-6.814,0,3.301,.312,3.301,32);
    ring(eye,gilt,0,-6.886,0,3.329,.105,31);
    ring(eye,gilt,0,5.644,0,1.473,.042,31)
  }
  return glass
}
function codices(room){
  const stack=part(room,61.816,.014,-20.36,-.249,'books');
  const group=node(stack,0,0,0,.137);
  volume(group,23.271,3.733,25.81,0x541b1a,'海岛植物志','I');
  volume(node(stack,-.062,3.751,-.224,-.051),21.423,3.317,25.343,0xb16a29,'潮汐表','II');
  const end=node(stack,.437,7.074,-.213,.071);
  volume(end,22.136,3.281,23.873,0x0b3738,'海鸟手记','III');
  binoculars(node(end,-.611,3.312,.427,-.348));
  return stack
}

function semaphore(table){
  const base=part(table,35.852,.421,30.914,.163,'seal');
  const surface=gloss(0x70221d,.271),port=ink(0x982518,.341,0,2);
  lip(base,jet,0,.142,0,3.263,.234,.112,56);
  lip(base,bronze,0,.474,0,3.521,.607,.166,64);
  lip(base,surface,0,.962,0,3.637,.832,.174,64);
  lip(base,port,0,1.369,0,3.511,.177,.08,64);
  ring(base,gilt,0,.627,0,3.554,.104,54,6);
  ring(base,brass,0,1.279,0,3.563,.099,54,6);
  for(const r of [2.112,2.24,3.273])ring(base,gilt,0,1.463,0,r,.034,44,5);
  for(let i=0;i<8;i++){
    const a=node(base,0,1.476,0,TAU*i/8);
    for(let j=0;j<2;j++)box(a,brass,0,0,2.754,.583,.057,.234,.061,PI/4+PI/2*j)
  }
  const tool=part(base,0,1.477,0);
  const wood=timber(0x772a14,1);
  lip(tool,well,0,.222,0,1.733,.453,.086,44);
  lathe(tool,brass,0,0,0,[[1.737,.334],[1.752,.479],[1.587,.649],[1.278,.819],[.871,1.048],[.773,1.361],
    [.831,1.432],[.952,1.481],[.947,1.686],[.741,1.853]],39);
  ring(tool,gilt,0,.633,0,1.606,.053,37);
  lathe(tool,wood,0,0,0,[[.716,1.672],[.874,1.801],[1.051,1.953],[.997,2.134],[.792,2.292],
    [.653,2.461],[.576,2.853],[.659,3.542],[.932,4.049],[1.331,4.51],[1.533,4.864],
    [1.61,5.388],[1.556,5.93],[1.34,6.319],[1.061,6.537],[.431,6.701],[.001,6.724]],36);
  for(const [y,r] of [[1.586,.944],[2.346,.76],[3.937,.921],[5.17,1.583],[5.311,1.601]]){
    ring(tool,gilt,0,y,0,r,.047,31)
  }
  lip(tool,brass,0,6.644,0,.746,.157,.063,30);
  const sign=sketch(277,277,(c,w,h)=>{
    c.fillStyle='#f6de9e';c.fillRect(0,0,w,h);emblem(c,w*.5,h*.5,128,'栖岛','POST','#89231e')
  });
  const top=flat(tool,base.userData.shop.print(sign),0,6.737,0,1.352,1.352);
  top.geometry.dispose();top.geometry=new T.CircleGeometry(.688,46);
  return {base,tool}
}
export function appointments(root){
  const books=codices(root);
  const seal=semaphore(root);
  return {books,seal}
}
