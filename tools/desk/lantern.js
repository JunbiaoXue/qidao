import {T,PI,TAU,sin,cos,exp,mix,pow,vec,shape,part,node,ink,box,ball,tube,rod,screw,lip,ring,lathe,sheet,jet,
   bronze,gilt,brass,edge,copper,well,green,rosewood,flat,sketch,smooth,ridge,random} from './lathe.js';
import {height,interval,firefly,perch} from './automaton.js';
import Swarm from '../../apps/firefly/web/swarm.js';
import {crystal} from './crystal.js';
import {stamp,star,serif,grit} from './lettering.js';

const teal=ink(0x075055,.282,.348,2);
const aged=ink(0x9d5126,.287,.741,7);
const burnished=ink(0xe59541,.246,.81,7);
const extent=1.073;
function cast(root){
  const pivot=node(root);
  lip(pivot,jet,0,.336,0,7.395,.648,.148,53);
  lathe(pivot,teal,0,0,0,[[0,.289],[7.286,.323],[7.682,.449],[7.804,.657],[7.775,1.032],[7.419,1.491],[7.098,1.738],
    [6.924,1.992],[6.919,3.232],[7.003,3.412],[7.234,3.691],[7.186,3.881],[6.743,4.066],[0,4.019]],58);
  ring(pivot,brass,0,.734,0,7.797,.116,56);
  ring(pivot,edge,0,1.361,0,7.537,.052,53);
  ring(pivot,burnished,0,1.838,0,7.156,.191,52);
  ring(pivot,brass,0,3.706,0,7.236,.154,54);
  ring(pivot,gilt,0,3.416,0,7.095,.067,53);
  const scribe=node(root,0,2.653,7.027);
  box(scribe,aged,0,0,0,5.409,1.621,.59,.278);
  box(scribe,brass,0,0,.27,5.34,1.568,.16,.072);
  const plaque=sketch(940,240,(c,w,h)=>{
    c.fillStyle='#0c3237';c.fillRect(0,0,w,h);
    const gold='#ffdb95';
    c.strokeStyle=gold;c.lineWidth=3;c.beginPath();c.roundRect(8,9,w-16,h-18,17);c.stroke();
    for(const s of [-1,1])star(c,w/2+339*s,120,55,27,gold);
    stamp(c,[['萤 火 提 灯',0,9,serif(116),gold,3]],w*.5,h*.5);
    grit(c,w,h,673,.264,.271)
  });
  flat(scribe,root.userData.shop.print(plaque,ink(0xffffff,.247,.39,2,.079)),0,0,.356,5.141,1.377,[0,0,0]);
  for(let i=0;i<27;i++){
    const q=i*TAU/27;
    if(cos(q)>.907)continue;
    const x=6.931*sin(q),z=6.931*cos(q);
    const g=node(root,x,2.629,z,q);
    box(g,aged,0,0,0,.232,.628,.111,.037,[0,0,.396]);
    box(g,gilt,.254,0,0,.054,.573,.063,0,[0,0,-.42])
  }
  for(const d of [-1,1]){
    for(const θ of [extent,2.136]){
      const q=d*θ;
      const bar=node(pivot,6.596*sin(q),0,6.596*cos(q),q);
      lathe(bar,burnished,0,0,0,[[.447,3.817],[.498,4.194],[.443,4.541],[.274,4.724],[.217,5.241],[.184,16.712],
        [.298,17.168],[.452,17.436],[.469,17.751],[.39,18.019]],18);
      for(const y of [4.271,5.51,16.633,17.433])ring(bar,gilt,0,y,0,(y<5||y>17)?.471:.239,.062,15,6);
      rod(bar,brass,[-.621,4.091,0],[0,5.375,0],.133,.098,9);
      rod(bar,brass,[.614,4.091,0],[0,5.375,0],.133,.098,9)
    }
  }
  const roof=node(root,0,17.654,0);
  lathe(roof,teal,0,0,0,[[0,.006],[6.94,0],[7.373,.114],[7.584,.319],[7.571,.684],[7.389,1.042],
    [6.841,1.356],[5.427,1.63],[4.328,2.161],[3.337,2.842],[2.091,3.096],[0,3.277]],58);
  ring(roof,brass,0,.053,0,7.031,.149,62);
  ring(roof,edge,0,.697,0,7.542,.092,62);
  ring(roof,burnished,0,1.571,0,5.89,.139,58);
  ring(roof,brass,0,2.962,0,2.992,.124,48);
  for(let i=0;i<22;i++){
    const q=i*TAU/22;
    const p=node(roof,0,0,0,q);
    tube(p,i%2?brass:aged,[[0,1.639,5.651],[0,1.909,4.81],[0,2.547,3.789],[0,2.918,2.993]],.074,7,5);
    ball(p,gilt,0,1.091,7.254,.087,.082,.148,7)
  }
  lip(roof,copper,0,3.468,0,2.524,1.285,.291,40);
  ridge(roof,brass,0,3.42,0,2.558,.904,47,.14,.159);
  lip(roof,brass,0,4.148,0,2.623,.414,.141,42);
  ball(roof,aged,0,4.36,0,1.528,.833,1.53,24);
  ring(roof,gilt,0,4.684,0,1.363,.114,31);
  ring(roof,bronze,0,6.271,0,1.429,.223,34,9,[0,0,0]);
  const clip=part(roof,0,1.046,0);
  for(const s of [-1,1]){
    const pin=node(roof,7.311*s,.804,0,[0,0,-PI/2*s]);
    lip(pin,gilt,0,.176,0,.862,1.127,.154,25);
    ring(pin,burnished,0,.651,0,.819,.179,29);
    screw(pin,0,.826,0,.537,.738);
    tube(clip,brass,[[s*7.748,0,0],[8.241*s,2.743,0],[7.347*s,6.062,0],[4.119*s,8.576,0],[0,8.831,0]],.176,26,7)
  }
  lip(clip,rosewood,0,8.728,0,.487,6.812,.185,27,[0,0,PI/2]);
  for(const s of [-1,1]){
    lip(clip,gilt,3.32*s,8.728,0,.558,.597,.077,21,[0,0,PI/2]);
    ring(clip,brass,2.836*s,8.728,0,.508,.06,19,5,[0,PI/2,0])
  }
  const knob=part(pivot,0,2.633,0);
  rod(knob,brass,[6.51,0,0],[8.836,0,0],.257,.311,13);
  lip(knob,copper,7.138,0,0,.643,1.072,.062,18,[0,0,PI/2]);
  for(const s of [-1,1]){
    ring(knob,gilt,9.266,.785*s,0,.667,.215,24,6,[0,0,0]);
    rod(knob,brass,[8.7,0,0],[9.266,.182*s,0],.304,.242,9)
  }
  return {knob,clip}
}
function view(root){
  // A curved sliding panel runs inside the stationary rear semicircle.
  const rear=new T.CylinderGeometry(6.361,6.381,13.679,59,1,true,extent,TAU-2*extent);
  rear.translate(0,10.851,0);
  const back=crystal(root,rear,{transmission:.972,tint:0xffc355,order:189});
  const hatch=part(root,0,0,0,0,'hatch');
  const door=new T.CylinderGeometry(6.136,6.146,13.679,42,1,true,-extent,extent*2);
  door.translate(0,10.851,0);
  const front=crystal(hatch,door,{transmission:.969,tint:0xffc355,order:262});
  for(const y of [4.239,17.43]){
    const rim=Array.from({length:17},(_,j)=>{
      const q=mix(-extent,extent,j/16);
      return [6.179*sin(q),y,6.179*cos(q)]
    });
    tube(hatch,brass,rim,.076,29,5)
  }
  const slide=node(hatch,6.161*sin(extent),0,6.16*cos(extent),extent);
  rod(slide,gilt,[0,4.174,0],[0,17.571,0],.066,.066,7);
  return {front,back,hatch}
}
function reeds(root){
  const rng=random(1481);
  const bronzeLeaf=ink(0x75ac73,.291,.361,7),jade=ink(0x317e6b,.342,.432,7);
  lip(root,ink(0x1c5754,.213,.697,2),0,4.017,0,6.371,.158,.044,53);
  for(let i=0;i<22;i++){
    const a=1.488+rng()*(TAU-2*1.488),d=4.774+1.291*rng();
    const x=sin(a)*d,z=cos(a)*d;
    const base=node(root,x,4.041,z,a);
    const size=(.51+.49*rng())*(1.+1.376*absSin(a));
    const h=1.851+2.682*size;
    const blade=sheet(12,4,(u,v)=>{
      const w=.341*sin(PI*pow(u,.69)),s=u-u*u*1.61;
      return vec((v-.5)*2*w+.672*s-.419*u,h*u,(.197-.184*absMid(v))*sin(PI*u)-.74*s*u)
    },{flip:true});
    shape(base,blade,i%2?jade:bronzeLeaf);
    tube(base,brass,[[.38,0,.01],[.31,.422*h,.037],[.098,.86*h,0],[-.189,h,-.173]],.044,11,5);
    if(i%3===0){
      ball(base,bronze,-.183,h,-.173,.147,.873,.148,10,[0,0,.286]);
      ring(base,gilt,-.213,h+.114,-.186,.151,.024,12,4)
    }
  }
  const y=height-1.371;
  const bar=node(root,0,y,perch[2]);
  lip(bar,burnished,0,0,0,.448,5.883,.113,28,[0,0,PI/2]);
  for(const s of [-1,1]){
    ring(bar,gilt,2.831*s,0,0,.46,.072,24,5,[0,PI/2,0]);
    ball(bar,green,2.952*s,0,0,.212,.352,.32,13);
    tube(bar,brass,[[0,-5.681,-1.049],[0,-3.826,-1.112],[1.883*s,-2.147,-.616],[2.507*s,-.24,0]],.154,18,7);
    rod(bar,burnished,[.479*s,-4.836,-.294],[2.545*s,-5.329,-.049],.136,.09,11)
  }
  const tip=node(root,0,4.024,-.683);
  lathe(tip,brass,0,0,0,[[.47,.16],[1.731,.021],[1.694,.433],[1.306,.709],[.988,.72],[.759,1.087],[.514,1.477],[.318,2.26],[0,2.271]],28);
  ring(tip,gilt,0,.408,0,1.681,.095,29);
  ring(tip,well,0,.722,0,1.119,.097,29)
}
const absMid=x=>Math.abs(2*x-1);
const absSin=x=>Math.abs(sin(x));
export function lantern(table){
  const root=part(table,39.642,.417,12.202,-.282,'firefly');
  const {clip,knob}=cast(root);
  const {back,front,hatch}=view(root);
  reeds(root);
  const clock=firefly(root);
  const position=()=>clock.beetle.getWorldPosition(vec());
  return {root,clock,hatch,position,step(t,trip=-1,lumens=Swarm.light(.442*t-.479)){
    const q=clock.step(t,trip,lumens);
    const open=smooth(.031,1.17,q)*(1.-smooth(interval-1.03,interval-.051,q));
    clip.rotation.x=.628+.143*exp(-.394*q)*sin(q*4.531);
    knob.rotation.x=smooth(.01,.83,q)*TAU*2.5-.5*TAU*smooth(1.,interval,q);
    hatch.rotation.y=-open*2.19;
    back.gleam.value=lumens*.73;
    front.gleam.value=lumens*.411
  }}
}
