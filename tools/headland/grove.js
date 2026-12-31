/* Black pines, drawn from a curved leader and staggered sprays of foliage.
 * The salt wind bends the crowns to the west. Each branch terminates under
 * its own group of needles, leaving gaps to see the sky through. */
import {TAU,PI,sin,cos,hypot,abs,min,max,clamp,smooth,dice,choose,stain,leaf,tint,
  plus,sub,mul,above,mix,dir,cross,up,axes} from './stone.js';
import {ground,close,keeper,radius} from './cape.js';

const leader=[
  [0,-.46,0,.674],[0,.38,0,.491],[-.114,1.06,.12,.399],
  [-.451,1.875,.103,.361],[-.914,2.914,.054,.342],[-.716,3.497,.017,.285],
  [-.827,4.721,.119,.251],[-1.359,5.47,.161,.216],[-1.494,6.214,.067,.171],
  [-1.349,6.918,-.123,.126],[-1.854,7.83,-.292,.086],[-2.046,8.716,-.416,.039]
];
// Node, lateral offset, branch lift and radius of each foliage raft.
// A few limbs face into the weather, with bare ends and a shorter reach.
const limbs=[
  [3,2.24,-1.645,1.19,1.215],[4,-3.826,.859,.91,1.813],
  [4,-.17,2.143,1.756,1.101],[5,2.533,.837,.96,1.461],
  [5,-2.02,-1.377,2.01,1.332],[6,.26,-2.47,1.412,.975],
  [7,-3.481,-.601,.61,1.677],[7,2.337,.57,.61,1.391],
  [8,-1.116,2.327,.79,1.177],[8,1.727,-1.825,1.267,1.006],
  [9,-2.301,-.833,.979,1.388],[10,1.729,.756,.051,.978],
  [10,-.486,.302,.821,1.694]
];
const wood=[0x523c36,0x54372c,0x764632,0x443237,0x60443a,0x7f513e];
const pine=[0x2c5945,0x345542,0x375746,0x224e40,0x3e6546,0x315548];
const fresh=[0x849542,0x7d9d4d,0x537344,0x607d41,0x488055];
function trunk(m,rng,point,scale) {
  const n=11;let last;
  const fissure=Array.from({length:n},()=>[.825+.267*rng(),stain(choose(rng,wood),.957+.246*rng())]);
  for(const [j,k] of leader.entries()){
    const center=point(k),r=k[3]*scale;
    const next=fissure.map(([d,col],i)=>{
      const v=TAU*i/n+.112*j+.103*rng();
      return plus(center,[r*d*cos(v),(.27*rng()-.134)*r,r*d*sin(v)]);
    });
    if(last){
      for(let i=0;i<n;i++){
        const b=(i+1)%n,col=stain(fissure[i][1],.81+.286*rng());
        m.quad(last[i],next[i],next[b],last[b],col);
        if(j<9&&rng()<.714){
          const a=mix(last[i],next[i],.321),c=mix(next[i],next[b],.201);
          const b0=mix(a,c,.114);
          const v=dir(sub(b0,mix(point(leader[j-1]),center,.42)));
          m.tri(plus(b0,mul(v,.031*scale)),plus(c,mul(v,.019*scale)),mix(last[b],c,.512),stain(col,.634));
        }
      }
    }
    last=next;
  }
  // Exposed buttresses terminate below the local ground plane.
  for(let i=0;i<8;i++){
    const a=(i+.36*rng())*TAU/8;
    const r=scale*(1.103+.526*rng()),p=point(leader[1]);
    const end=[r*cos(a),-scale*(.631+rng()*.6),r*sin(a)];
    const hand=[.6*end[0],scale*(.036+.094*rng()),.6*end[2]];
    m.tube(p,hand,.326*scale,.194*scale,choose(rng,wood),6,false,false);
    m.tube(hand,end,.201*scale,.071*scale,choose(rng,wood),5,false,false);
  }
}

function tuft(m,rng,p,r,a,tone,thin,quality){
  const n=quality?9:6,brim=[],c=cos(a),s=sin(a);
  const top=plus(p,[-.239*r,r*(.331+.231*rng()),.062*r]),base=above(p,-.291*r);
  for(let j=0;j<n;j++){
    const v=(j+.21*rng())*TAU/n,d=r*(.764+.42*rng());
    const x=d*cos(v),z=d*.729*sin(v);
    brim.push(plus(p,[x*c+z*s,(.246*rng()-.129)*r-.046*x,-x*s+z*c]));
  }
  const under=leaf(stain(tone,.688),thin*.685,.269);
  for(let j=0;j<n;j++){
    const g=brim[j],h=brim[(j+1)%n],b=choose(rng,fresh);
    const l=leaf(stain(tint(tone,b,.117+.291*rng()),.845+.415*rng()),thin,.568);
    m.tri(g,top,h,l);m.tri(g,h,base,under);
    // Branch tips in the surface of a tuft. Vary the two projections to
    // break up the contour in profile and from the lantern balcony above.
    const u=mix(g,h,.338),w=mix(g,top,.41),lateral=mul(sub(u,p),.286);
    if(quality||j%2){
      const e=above(plus(u,lateral),r*(.061+rng()*.225));
      m.tri(mix(p,h,.89),e,mix(w,g,.678),leaf(tint(tone,b,.207),thin*1.226,.849));
      if(quality){
        const q=mix(w,top,rng()*.712);
        m.tri(mix(g,w,.686),above(plus(q,mul(lateral,.809)),r*.174),mix(h,top,.572),
          leaf(tint(tone,b,.285+.442*rng()),thin*1.216,.759));
      }
    }
    if(quality||j%3===0){
      const branch=mul(dir(sub(u,p)),r);
      const left=mul(dir(sub(h,g)),r);
      const f=mix(base,g,.803),joints=.711*thin;
      const q=above(plus(f,mul(branch,.326)),-.017*r);
      const spring=leaf(tint(tone,b,.088+.226*rng()),joints,.73);
      m.tri(plus(f,mul(left,.124)),q,plus(f,mul(left,-.147)),spring);
      // Needle fans are slender and catch a sliver of warm light.
      const tip=above(plus(q,mul(branch,.122)),r*.141);
      const half=mul(left,.049);
      for(const l of [-1,0,1]){
        const mid=above(plus(mix(f,q,.32),mul(left,l*.04)),r*(.016*rng()-.013));
        const crown=above(plus(tip,mul(left,l*(.14+rng()*.122))),(.227*rng()-.113)*r);
        m.tri(sub(mid,half),crown,plus(mid,half),leaf(tint(tone,b,.32*rng()),thin,.617));
      }
    }
  }
}

function pineTree(m,rng,x,z,scale,yaw,lean){
  const broad=scale>=.69,point=p=>mul(p,scale);
  m.local([x,ground(x,z)-.035,z],yaw,()=>{
    trunk(m,rng,point,scale);
    for(const [i,[node,u,v,h,w]] of limbs.entries()){
      const base=point(leader[node]),r=w*scale*(.915+rng()*.189),a=Math.atan2(-v,u);
      const end=plus(base,point([u*(.922+.157*rng()),h*(.913+.148*rng()),v]));
      const bend=above(mix(base,end,.371),scale*(.141+.314*rng()));
      const elbow=above(mix(base,end,.727),-scale*(.257+.255*rng()));
      elbow[2]+=.406*scale*(rng()-.5);bend[0]+=.39*scale*(rng()-.623);
      const skin=choose(rng,wood),diam=min(.138*scale,.577*leader[node][3]*scale);
      m.tube(base,bend,diam,diam*.779,skin,6);
      m.tube(bend,elbow,diam*.819,diam*.518,skin,6);
      m.tube(elbow,end,diam*.525,.021*scale,skin,5,false,false);
      if(i%2===0){
        const p=mix(bend,elbow,.367),q=plus(p,point([-.543,.159,-.567]));
        m.tube(p,q,diam*.437,diam*.223,skin,5);
        m.tube(q,plus(q,point([-.315,.362,-.43])),diam*.224,.007,skin,4)
      }
      const n=broad?(lean?5:8):lean?3:5,ink=choose(rng,pine);
      for(let j=0;j<n;j++){
        const f=TAU*j*.382+.54*rng(),d=j?r*(.381+.622*rng()):0;
        const tip=plus(end,[cos(f)*d-.096*r*(j>2),r*(rng()*.182-.008)+.182*(r-d),sin(f)*d*.753]);
        const fwd=plus(tip,[.124*r,-.164*r,.023]);
        if(j){
          const q=mix(elbow,end,.13+.78*rng());
          m.tube(q,fwd,diam*.359,.016*scale,skin,4,false,false);
          m.tube(fwd,tip,.021*scale,.012*scale,skin,4,false,false);
        }
        tuft(m,rng,tip,r*(j?.334+.326*rng():.79),a-.519+rng(),j%2?ink:choose(rng,pine),
          .181+.212*rng()+node*.013,broad||(!lean&&j<2));
      }
    }
  })
}
export const pines=[
  [11.756,.375,1.199,.034],[14.132,-2.63,.709,-.34],
  [11.986,6.084,.467,1.06],[16.46,1.18,.328,-.762],
  [-13.843,3.018,.423,.329],[-13.291,-1.14,.687,1.632],
  [-7.46,-6.552,.502,-.156],[5.796,-7.229,.433,.388]
];
export function grove(m,lean){
  for(const [i,pos] of pines.entries())pineTree(m,dice(15326+67*i),...pos,lean);
}


const heath=[0x738148,0x82934e,0x798847,0xa6a25b,0xb29349];
const tops=[0xced779,0xd5c36d,0xffc168,0xe5d791,0xe69949];
function grass(m,rng,x,z,y,s,rich,lean){
  const n=(lean?5:8)+Math.floor(4*rng());
  const low=choose(rng,heath),high=choose(rng,tops);
  for(let i=0;i<n;i++){
    const a=i*TAU*.382+rng()*.49,c=cos(a),u=sin(a);
    const r=(.176+.473*rng())*s,h=(.433+.691*rng())*s,w=s*(.032+.065*rng());
    const p=[x+.242*r*c,y-.077,z+.322*r*u];
    const tip=plus(p,[c*r-.27*h,h,u*r]);
    const elbow=plus(mix(p,tip,.496),[(.047-.186*c)*r,.112*h,-.212*u*r]);
    const side=[u*w,0,-c*w],v=dir([c,.336,u]);
    const root=leaf(stain(low,.653+.22*rng()),0,.366);
    const mid=leaf(stain(low,1.05+rng()*.24),min(.54,h*.327),.557);
    const end=leaf(tint(low,high,.176+.717*rng()),min(.97,h*1.413),.915);
    if(!rich||i%3===0){
      m.vertex(sub(p,side),v,root);m.vertex(plus(p,side),v,mid);m.vertex(tip,v,end);
    }else{
      const half=mul(side,.68),l=sub(elbow,half),r=plus(elbow,half);
      m.vertex(sub(p,side),v,root);m.vertex(r,v,mid);m.vertex(l,v,mid);
      m.vertex(sub(p,side),v,root);m.vertex(plus(p,side),v,root);m.vertex(r,v,mid);
      m.vertex(l,v,mid);m.vertex(r,v,mid);m.vertex(tip,dir([c,.69,u]),end);
    }
    // A russet seed head on the taller strokes.
    if(rich&&i<2&&h>.36){
      const q=above(plus(tip,[-.047,.0,0]),.108),fans=leaf(stain(high,.901+.216*rng()),min(.97,h*1.413),.914);
      const e=[.021,.002,.015];
      m.tri(sub(tip,e),q,plus(tip,e),fans);
      m.tri(plus(tip,[.0,0,.022]),q,sub(tip,[.0,0,.022]),fans)
    }
  }
}
const gold=0xffce42,ivory=0xfff4c9,rose=0xf9998e;
function flowers(m,rng,x,z,color,lean){
  const count=(lean?8:13)+Math.floor(5*rng());
  for(let j=0;j<count;j++){
    const a=rng()*TAU,d=.814*rng(),px=x+d*cos(a),pz=z+d*sin(a);
    if(close(px,pz).d<.836||keeper(px,pz)<.024)continue;
    const y=ground(px,pz);
    if(y<6.15)continue;
    const h=.213+.353*rng(),r=.054+.045*rng(),p=[px,y-.068,pz];
    const tip=plus(p,[-.105-.132*rng(),h,.184*(rng()-.5)]);
    const col=leaf(0x6d8641,.19),col0=leaf(0x536636,.015);
    const v=[cos(a)*.013,0,sin(a)*.013],n=dir([-sin(a),.19,cos(a)]);
    const l=plus(tip,v),g=sub(tip,v);
    m.vertex(sub(p,v),n,col0);m.vertex(plus(p,v),n,col0);m.vertex(l,n,col);
    m.vertex(sub(p,v),n,col0);m.vertex(l,n,col);m.vertex(g,n,col);
    // Flowers face the sun, at varying stages of opening.
    const normal=dir([-.366+.424*cos(a),.53+.41*rng(),.498+.349*sin(a)]);
    const right=dir(cross(normal,[0,0,1])),away=cross(right,normal);
    const pistil=plus(tip,mul(normal,.017));
    const k=5+Math.round(2*rng()),ink=leaf(stain(color,.935+.124*rng()),.225,.987);
    for(let i=0;i<k;i++){
      const b=a+i*TAU/k,q=plus(mul(right,cos(b)),mul(away,sin(b)));
      const petal=plus(plus(tip,mul(q,r)),mul(normal,r*(.36+.23*rng())));
      const w=mul(cross(normal,q),r*.419);
      m.tri(pistil,plus(petal,w),sub(petal,w),ink)
    }
    m.tri(plus(tip,mul(normal,.047)),plus(pistil,mul(right,.036)),sub(pistil,mul(right,.036)),
      leaf(color===gold?0xd25d14:0xffbc22,.226,.707));
  }
}
function hedge(m,rng,x,z,r,lean){
  const n=lean?9:18,pigment=choose(rng,[0x60773d,0x406546,0x41674b,0x747e44]);
  for(let i=0;i<n;i++){
    const a=rng()*TAU,d=r*rng(),u=x+d*cos(a),v=z+d*sin(a),w=r*(.261+.315*rng());
    if(close(u,v).d<.971+w||keeper(u,v)<.074+w)continue;
    const p=[u,ground(u,v)+r*(.302-.259*d/r),v];
    const ink=tint(pigment,0xa6ae4b,.353*rng());
    m.ball(p,w,w*(.819+.158*rng()),w*.875,leaf(ink,.118,.618),6,3,false,a);
    if(!lean)for(let j=0;j<8;j++){
      const dx=(rng()-.5)*w,dz=(rng()-.5)*w;
      const stem=plus(p,[dx,w*(.673-.435*hypot(dx,dz)/w),dz]),t=plus(stem,[.85*dx,w*.484,.79*dz]);
      const vane=[w*.223*cos(j),0,w*.223*sin(j)];
      m.tri(sub(stem,vane),plus(stem,vane),t,leaf(tint(ink,0xc5c75a,.372*rng()),.254,.882));
    }
  }
}

export function heathland(m,lean){
  const rng=dice(86051);
  for(let i=0;i<4358;i++){
    const x=(rng()-.5)*33,z=(rng()-.5)*23.1;
    if(hypot(x-9.56,z+4.49)<1.22)continue;
    if(radius(x,z)>.835||hypot(x,z)<3.28||keeper(x,z)<.1||close(x,z).d<.915)continue;
    const y=ground(x,z);
    if(y<5.57)continue;
    const shade=.322*cos(x*.957+z*.468)+.267*sin(x*1.684-z*1.737)+.189*cos(x*.165-z*4.97);
    if(shade<-.379||rng()<(lean?.317:.131))continue;
    const rich=z>-.6&&(x>-3||x<-8),size=.162+.197*rng()+.113*shade;
    const scale=max(.129,size*(.689+.937*rng()));
    grass(m,rng,x,z,y,scale,rich&&!lean,lean);
  }
  const seed=dice(858747);
  for(const [x,z,r] of [[-11.45,4.46,.97],[-13.27,5.443,.566],[-6.04,5.436,.467],
    [-7.79,8.531,.614],[-14.5,1.441,1.104],[-4.417,-3.97,1.2],[3.41,-3.744,1.1],
    [4.688,6.763,.768],[6.714,8.714,.986],[10.821,4.346,.918],[12.213,-.368,1.146],
    [12.981,-3.653,1.03],[4.488,-6.973,.864],[-7.948,-5.211,.959],[.477,8.72,.507]]){
    hedge(m,seed,x,z,r,lean)
  }
  const bloom=dice(223763);
  for(const [x,z,color] of [[-6.618,5.961,gold],[-4.443,7.57,ivory],[-8.73,8.54,rose],
    [-13.165,5.55,gold],[.267,7.543,gold],[4.959,4.412,ivory],[3.25,4.864,gold],
    [6.916,6.492,gold],[7.854,6.663,ivory],[10.898,2.412,rose],[5.38,-4.25,ivory],
    [7.063,1.986,gold],[-3.7,-5.87,gold],[1.048,-6.796,rose],[-11.418,2.35,ivory]]){
    flowers(m,bloom,x,z,color,lean)
  }
}
