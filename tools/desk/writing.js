// The writing slope. One physical envelope keeps the rubbings collected
// on the walk. The lacquer seal and nib are separate, fully turned pieces.
import {T,vec,PI,TAU,sin,cos,pow,smooth,ink,paper,part,node,sheet,shape,sketch,rod,flat,lip,ring,ball,lathe,
   tube,box,brass,gilt,edge,bronze,well,jet,gloss} from './lathe.js';
import {stamp,star,grit,fountain,roman,pen,handwriting,serif} from './lettering.js';
import {emblem} from './etching.js';

function wax(g){
  const w=part(g,0,.203,.933,-.264);
  const fill=ink(0xbe2618,.393,0,2,.083),press=ink(0x741011,.41,0,2);
  const pool=sheet(17,61,(u,v)=>{
    const a=v*TAU;
    const r=(1.262+.069*sin(3*a)+.049*sin(7*a+.317)+.073*cos(11*a))*pow(u,.571);
    const lip=smooth(.381,.591,u)-smooth(.851,1.,u);
    const y=.061+.181*lip*(.882+.16*sin(a*6)+.11*cos(a*3.1));
    return vec(r*cos(a),y,r*sin(a))
  },{close:true});
  shape(w,pool,fill);
  for(const [x,z,r] of [[.986,.986,.079],[1.244,.763,.153],[-1.368,-.291,.108],
    [-.411,1.41,.049],[.311,1.537,.073]]){
    ball(w,fill,x,.011,z,r,.76*r,r,13)
  }
  lip(w,press,0,.186,0,.931,.143,.043,56);
  ring(w,fill,0,.241,0,.931,.074,52,8);
  ring(w,fill,0,.271,0,.781,.029,46,7);
  const shape0=new T.Shape();
  shape0.moveTo(-.646,-.201);shape0.lineTo(-.232,.347);
  shape0.lineTo(-.086,.129);shape0.lineTo(.091,.291);shape0.lineTo(.561,-.201);shape0.closePath();
  const geo=new T.ExtrudeGeometry(shape0,{depth:.047,bevelSize:.018,bevelThickness:.018,bevelSegments:2});
  shape(w,geo,fill,0,.263,0,[-PI/2,0,0]);
  rod(w,fill,[-.392,.289,.336],[.397,.289,.336],.033,.033,8);
  lip(w,fill,.319,.283,-.337,.116,.118,.048,24);
  for(let i=0;i<24;i++){
    const a=TAU*i/24;
    ball(w,fill,.856*cos(a),.259,.856*sin(a),.037,.041,.037,7)
  }
  return w
}
function letter(g){
  const saddle=part(g,-38.178,.431,30.782,-.121,'letter');
  const lean=saddle.userData.shop.lean;
  const message=sketch(lean?832:1472,lean?542:960,(c,w,h)=>{
    c.save();c.scale(w/1472,h/960);
    c.fillStyle='#f9e6be';c.fillRect(0,0,1472,960);
    const a=c.createLinearGradient(0,0,0,644);
    a.addColorStop(0,'#fae9b900');a.addColorStop(1,'#9e6c3e4c');
    c.fillStyle=a;c.fillRect(0,0,1472,960);
    c.save();c.beginPath();c.rect(16,16,1440,928);c.clip();
    for(let i=0;i<43;i++){
      const dy=i*69-901;
      fountain(c,'M'+dy+' 970 l1021 -1021',i%2?'#155560':'#B73422',32.491)
    }
    c.restore();
    c.fillStyle='#f9e6be';c.fillRect(46,46,1380,868);
    fountain(c,'M58 899 L741 412 L1414 901','#c4a272',4);
    fountain(c,'M59 905 L743 417 L1416 907','#fef1cb',4);
    const flap='M18 13 L1454 13 L1452 86 Q878 603 779 640 Q732 659 695 642 Q594 606 18 80Z';
    c.save();c.shadowColor='#804e3994';c.shadowBlur=21;c.shadowOffsetY=13;
    fountain(c,flap,'#f6e8c5',0);c.restore();
    fountain(c,flap,'#b97e42',3.8);
    for(const y of [108,118])fountain(c,'M268 '+y+' L1204 '+y,'#a37c43',3.7);
    for(const x of [348,1124])star(c,x,247,19,27,'#94582d');
    stamp(c,[['栖 岛 邮 局',736,244,serif(106),'#194240',18.43],
      ['LETTERS    FROM    THE    CAPE',736,382,'bold 26px '+roman,'#9e5525',4.3],
      ['给 来 岛 上 的 人',740,798,handwriting(58),'#70412a',8.426]]);
    emblem(c,1198,659,134,'栖岛','POST');
    for(let j=0;j<3;j++){
      const v='M1004 '+(606+26*j)+' q53 37 107 0 t107 0';
      fountain(c,v,'#ad402199',6)
    }
    c.restore();grit(c,w,h,157,.056,.227)
  });
  box(saddle,paper(0xe2bf91),0,.117,0,16.877,.232,11.006,.109);
  flat(saddle,saddle.userData.shop.print(message),0,.24,0,16.874,11.004);
  const seal=wax(saddle);
  return {saddle,seal}
}

function fountainPen(root){
  const g=part(root,26.274,1.168,20.824,-.107,'pen');
  const nib=node(g,0,0,0,[PI*.5+.0023,0,0]);
  const hard=gloss(0x142322,.115),lacquer=ink(0x0a4738,.171,.235,2);
  lathe(nib,hard,0,0,0,[[0,-10.173],[.326,-10.096],[.536,-9.892],[.647,-9.37],
    [.681,-7.14],[.733,-4.911],[.721,-4.391],[.714,2.473],[.641,4.91],[.592,5.217],
    [.543,5.26],[.544,5.44],[.469,5.74],[.421,6.514],[.441,7.485],[.552,7.608],[.542,7.77],[0,7.771]],29);
  for(const [y,r,h] of [[-10,.417,.078],[-9.53,.659,.074],[-4.74,.752,.312],[-4.415,.743,.082],
    [1.794,.734,.091],[2.15,.736,.13],[5.317,.569,.206],[7.437,.484,.113],[7.687,.586,.19]]){
    lip(nib,gilt,0,y,0,r,h,.031,26)
  }
  lathe(nib,lacquer,0,0,0,[[.736,-4.296],[.739,1.707]],31);
  lathe(nib,lacquer,0,0,0,[[.736,2.281],[.648,4.982],[.619,5.177]],31);
  const pin=node(nib,0,0,0,[0,-.159,0]);
  tube(pin,gilt,[[0,-9.631,-.577],[0,-9.306,-.788],[0,-8.719,-.879],
    [0,-7.162,-.903],[0,-5.744,-.811]],.109,17,6);
  ball(pin,brass,0,-5.756,-.786,.131,.219,.162,12);
  for(let i=0;i<7;i++){
    ring(nib,bronze,0,5.651+i*.092,0,.521-i*.011,.028,24,5)
  }
  // Concave split nib, shoulder and breather hole.
  for(const s of [-1,1]){
    const point=sheet(33,8,(u,v)=>{
      const w=(.382+.157*smooth(.129,.482,u)-.537*smooth(.384,1.01,u))*(1.-.313*u);
      const x=s*(.009*(1-u)+v*w);
      return vec(x,7.694+2.643*u,-.312-.047*sin(3.329*u)+x*x*.819+.348*u*u)
    });
    shape(nib,point,gilt);
    tube(nib,well,[[.131*s,8.32,-.328],[.277*s,8.88,-.197],[.123*s,9.38,-.187]],.012,8,4)
  }
  tube(nib,jet,[[0,9.12,-.238],[0,9.571,-.142],[0,10.321,.017]],.013,6,5);
  ball(nib,jet,0,9.121,-.243,.061,.103,.041,11);
  ball(nib,edge,0,10.341,.046,.041,.073,.042,11);
  ball(nib,hard,0,8.321,.027,.289,1.179,.161,11)
}
export function tools(parent){
  const envelope=letter(parent);
  fountainPen(parent);
  return envelope
}
