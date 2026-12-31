import {T,vec,PI,cos,sin,sqrt,max,min,pow,abs,exp,mix,smooth,random,sheet,ink,paper,cloth,sketch,shape,part,
   tube,box,rod,brass,gloss} from './lathe.js';
import {folio} from './etching.js';

const board=cloth(0x783126),hide=ink(0x9e4131,.447,0,9),lining=paper(0xa14323);
const depth=14.511,width=22.50;
export const deskHeight=(x,z)=>{
  const d=abs(x),k=z/depth,p=d/width;
  const arch=.974*(1.-exp(-d*1.818))*exp(-d*.244);
  const gutter=-1.063*exp(-d*1.379);
  const curl=pow(p,4.351)*(.106+.063*sin(.41*z+1.44)+(x<0?.131:.344)*pow(max(0,k),8));
  return 1.958+arch+gutter+curl+.056*pow(abs(k),4)*(.44+sin(1.39*d+k*.11))
}
function corner(u,z){
  const v=abs(z),r=.721;
  const d=min(r,max(0,(v-depth+r)));
  return u*(r-sqrt(max(.0,r*r-d*d)))
}
function sheets(root,s,shown=true){
  const lean=root.userData.shop.lean;
  const layer=part(root,0,0,0,0,shown?(s>0?'tree':'ants'):'');
  box(layer,board,s*11.62,.231,0,23.467,.472,30.417,.177);
  box(layer,lining,s*11.563,.472,0,22.975,.087,29.927,.09);
  const rind=gloss(0x75341f,.412);
  for(const d of [-1,1]){
    rod(layer,rind,[.2*s,.234,15.109*d],[s*23.217,.234,15.109*d],.117,.137);
    box(layer,brass,22.71*s,.398,d*14.73,1.267,.251,.913,.112)
  }
  box(layer,hide,s*23.217,.244,0,.262,.386,30.174,.101);
  const n=lean?69:102,m=lean?22:41;
  const at=(u,v,f=1)=>{
    const z=v*2*depth-depth;
    const deckle=sin(z*5.7+u)*.009+.012*cos(3.47*z);
    const x=(.019+u*(width+deckle+.033*f)-corner(u,z))*s;
    return vec(x,mix(.514,deskHeight(x,z),f),z)
  };
  const w=lean?950:1600,h=lean?1216:2048;
  const page=sketch(w,h,(ctx,w,h)=>folio(ctx,w,h,s<0,shown));
  page.anisotropy=8;
  const mtl=root.userData.shop.print(page,ink(0xffffff,.822,0,1));
  mtl.userData.shadows=true;
  shape(layer,sheet(n,m,at,{flip:s<0,tex:(u,v)=>[s<0?1-u:u,1-v]}),mtl);
  const rng=random(s===1?4137:6172);
  const buff=new T.Color(0xd4a867),pearl=new T.Color(0xffefc6);
  const count=lean?36:67;
  const color=Array.from({length:count+1},()=>{
    const col=buff.clone().lerp(pearl,rng()*.917);
    if(rng()<.113)col.multiplyScalar(.623);
    return col
  });
  const side=(curve,d,flip,o)=>{
    const face=sheet(d,count,(u,v)=>{
      const p=curve(u,v);
      const e=sin(1356.71*v)*.015+.019*cos(413*v)+.017*sin(71.4*v);
      if(o===0)p.x+=e*s;else p.z+=e*o;
      return p
    },{flip,tint:(u,v)=>color[Math.round(v*count)].clone().multiplyScalar(.917+.13*rng())});
    shape(layer,face,paper(0xffffff))
  };
  for(const d of [-1,1])side((u,v)=>at(u,(1+d)*.5,v),n,d*s<0,d);
  side((u,v)=>at(1,u,v),m,s>0,0);
  // Individual packets, with slightly different cuts to their fore edges.
  for(let j=1;j<=6;j++){
    const v=j/6-.022*rng();
    const line=Array.from({length:29},(_,i)=>{
      const p=at(1,i/28,v);p.x+=s*(.011+.027*rng());
      return p.toArray()
    });
    tube(layer,j===4?lining:paper(0xc59662),line,.019,33,4)
  }
  return layer
}
function marker(root){
  const r=cloth(0xaa3224),hem=cloth(0xec9f3f);
  const at=(u,v)=>{
    const z=10.88+9.34*u,t=smooth(.453,.563,u);
    const x=(v-.5)*.809-.416*t-.202*sin(4.378*u);
    const y=mix(.873,.053,t)+.109*sin(PI*u)**2+.056*v+.079*sin(PI*v);
    return vec(x,y,z-.407*u**9*abs(2*v-1))
  };
  shape(root,sheet(37,7,at),r);
  for(const a of [.091,.909])tube(root,hem,Array.from({length:31},(_,i)=>at(i/30,a).toArray()),.014,36,4);
  const needle=ink(0xffeac3,.692,0,3);
  for(let j=0;j<9;j++){
    const z=-13.72+3.37*j;
    tube(root,needle,[[0,.733,z],[-.041,.958,z+.183],[0,.958,z+.719],[.056,.816,z+.839]],.037,8,5)
  }
}
export function journal(table,show=()=>true){
  const book=part(table,0,.424,17.156,.048);
  box(book,board,0,.241,0,1.486,.442,30.181,.077);
  rod(book,hide,[0,.438,-15.312],[0,.447,15.297],.426,.419,19);
  const left=sheets(book,-1,show('ants')),right=sheets(book,1,show('tree'));
  marker(book);
  const position=(x,y=0,z=0)=>book.localToWorld(vec(x,deskHeight(x,z)+y,z));
  return {book,left,right,position}
}
