import * as T from 'three';
import {sin,cos,smooth,pulse,PI,TAU,exp,vec,mesh,group,oval,sheet,random,plus,rgb} from '../burrow/form.js';
import {origin} from './lamina.js';

const color=(v,w,h)=>rgb(v).lerp(rgb(w),h);
export function stalk(scene,root,leaf,red,lean,nectar){
  const R=random(156+leaf.shape),skin=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.437});
  const base=leaf.base(0);
  const foot=vec(origin,base-.011,0);
  const tint=(u,v)=>{
    const a=v*TAU,d=cos(a);
    const pink=smooth(-.84,.45,d+.147*sin(a*5+u*4))*.68+.32*u;
    const c=red?color(0x852b1e,0xdd6a32,pink):color(0xa94f2b,0x9eab3f,pink);
    const center=smooth(.44,.981,d);
    c.lerp(rgb(red?0xf8914c:0xc5d66c),.36*center+.39*smooth(.89,1,u));
    const marks=sin(a*9+.46*sin(u*8))+sin(a*37+.62*cos(u*13));
    c.multiplyScalar(.939+.063*marks+.092*R());
    return c
  };
  const petiole=(u,v)=>{
    const a=v*TAU,f=1-u;
    const radius=.064-.014*sin(PI*u)+.023*exp(-u*31)+.018*smooth(.92,1,u);
    const groove=.31*smooth(.49,.997,cos(a));
    const x=origin+.051-4.16*f;
    const y=base-.028-.316*f+.589*sin(PI*f*.921)-.691*f**3;
    const z=f*f*.631-.089*f;
    return vec(x,y+radius*(cos(a)-groove+.172),z+radius*sin(a)*(1+.42*smooth(.942,.986,u)))
  };
  const item=mesh(scene,sheet(lean?62:116,lean?32:69,petiole,{tint,close:true}),skin);
  item.userData.part='petiole';
  const branch=petiole(0,0);
  const node=group(root,foot.x,foot.y,foot.z);
  node.userData.part='petiole';
  const baseSkin=new T.MeshStandardMaterial({color:red?0xd26934:0x9ea637,roughness:.416});
  oval(node,baseSkin,.013,-.013,0,.127,.068,.121,.163,38);
  const pit=new T.MeshStandardMaterial({color:red?0x944224:0x7e750e,roughness:.317});
  const sheath=new T.MeshStandardMaterial({color:0xdab744,roughness:.387});
  const glands=[];
  for(const k of [-1,1]){
    const side=group(node,-.01,.043,k*.096);
    side.userData.part='gland';
    side.rotation.x=k*.213;side.rotation.z=-.096;
    oval(side,baseSkin,0,-.016,0,.079,.046,.066,0,38);
    const sculpt=(u,v)=>{
      const a=TAU*v,r=.077*(.012+.988*u);
      const h=.022+.017*Math.exp(-(((u-.68)*5.28)**2))-.037*smooth(.745,1,u);
      const f=1+.038*cos(3*a-.71)+.011*sin(11*a+u*1.03);
      return vec(r*cos(a)*f,h+(.0013*sin(a*9+u)+.00241*cos(3*a))*u,.826*r*sin(a)*f)
    };
    const shade=(u,v)=>{
      const p=color(red?0x993724:0x656921,red?0xea732d:0xb8a537,smooth(.317,.717,u));
      return p.lerp(rgb(red?0xffab3e:0xffef78),.44*pulse(.343,.616,.696,.82,u))
        .lerp(rgb(red?0xb15315:0x8a9424),smooth(.75,.989,u))
        .multiplyScalar(.903+.193*R()+.113*sin(v*TAU*17))
    };
    mesh(side,sheet(lean?17:28,lean?46:76,sculpt,{tint:shade,close:true}),skin);
    oval(side,pit,0,.021,0,.032,.006,.032,0,22);
    for(let j=0;j<17;j++){
      const a=j*TAU/17;
      oval(side,sheath,.028*cos(a),.025,.024*sin(a),.0024,.002,.0024,0,7)
    }
    const mark=plus(foot,side.position).add(vec(0,.038,0).applyEuler(side.rotation));
    glands.push({k,side,mark});
  }
  const sweet=nectar||new T.MeshStandardMaterial({color:0xe6a51b,roughness:.123});
  const nodeAt=glands[1].mark;
  const honey=oval(root,sweet,nodeAt.x,nodeAt.y+.011,nodeAt.z,.043,.041,.039,0,48);
  honey.userData.part='nectar';
  const far=glands[0].mark;
  const pin=oval(root,sweet,far.x,far.y-.006,far.z,.021,.013,.017,0,29);
  pin.userData.part='nectar';
  const anchor=vec(nodeAt.x+.034,nodeAt.y+.03,nodeAt.z);
  function drink(t,active=0){
    const u=.647+.353*(1-active);
    honey.scale.set(.043*u,.041*u,.039*u);honey.position.y=nodeAt.y+.011*u;
    anchor.set(nodeAt.x+.034*u,nodeAt.y+.03*u,nodeAt.z);
    pin.scale.y=.013+.0017*sin(1.963*t)
  }
  drink(0);
  return {branch,petiole:item,node,glands,honey,pin,anchor,drink}
}
