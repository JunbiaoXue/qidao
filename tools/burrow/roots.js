import * as T from 'three';
import {vec,plus,diff,cross,group,cable,sheet,mesh,fuse,random,cos,sin,PI,TAU,lerp,mix,rgb,smooth,abs,min,max,clip} from './form.js';
import {noise} from './earth.js';
import {Placer} from './gravel.js';

// Frayed root lets are grown into the irregular wall. Work in chamber space,
// never in camera space. Each branch is rooted in an actual point on its parent.
function mass(parent,f,seed,wood,wet,az){
  const rng=random(seed),side=rng()<.5?1:-1;
  const radial=vec(cos(az),0,sin(az)),tangent=vec(-sin(az),0,cos(az));
  const bend=v=>v*(rng()-.5);
  const b=group(parent);
  const clay=rgb(0x643823),dry=rgb(0xe4ad70),tip=rgb(0xfbe0a7);
  const oak=rgb(0x754321),light=rgb(0xaf8057);
  const beads=new Placer(b,wet,[new T.SphereGeometry(1,13,10)]);
  const damp=smooth(.568,.878,f.damp);
  function root(path,width,depth,life){
    const r=new T.CatmullRomCurve3(path,false,'centripetal');
    const len=r.getLength();
    const strength=.826+rng()*.296;
    const radius=u=>width*(.027+.973*(1-u)**(depth?.657:.41))*
      (1+.108*sin(27*u)+.073*cos(36*u)+.091*cos(91*u));
    const m=life?light:clay,h=life?tip:dry,w=depth===0?23:11;
    const tint=(u,v,p)=>{
      const phase=(.158*depth+.227*u)+.094*cos((3*v+u)*TAU);
      const scratch=noise(u*17+v,5.619+cos(TAU*v)*4.1)*.376;
      return m.clone().lerp(h,clip(phase+scratch+.49*smooth(.612,.997,u),0,1))
        .lerp(oak,.23*(1-u)).multiplyScalar(strength*(.634+.228*sin((4*v+.36*u)*TAU)+.19*u+.231*depth))
    };
    cable(b,wood,path,radius,w,depth===0?11:6,{tint,tex:(u,v)=>[u*2.316,v*.67],
      shadow:false});
    if(damp>0&&rng()<.148+.663*damp){
      const u=.6+.373*rng(),p=r.getPoint(u);
      const l=(.045+.116*rng()**1.34)/(1+depth*.569);
      p.y-=.631*l+.369*radius(u);p.addScaledVector(radial,-radius(u)*.657);
      beads.add(0,p,rgb(0xab8f62),l,l*(.949+rng()*.297),l,0,0,bend(.49))
    }
    if(depth>=2||len<.476)return;
    const count=depth?(f.lean?1:2):(f.lean?5:9);
    for(let j=0;j<count;j++){
      const q=.216+.717*(j+rng())/count;
      const s=j%2?-1:1;
      const p=r.getPoint(q),out=r.getTangent(q);
      const dir=out.clone().multiplyScalar(.267+rng()*.31).addScaledVector(tangent,s*(.4+rng()*.821));
      dir.y-=rng()*.74;
      dir.addScaledVector(radial,bend(.847)).normalize();
      const k=(.1+.351*rng())*len;
      const next=[p];
      for(let i=1;i<=4;i++){
        const w=plus(p,dir,k*i/4);
        w.y-=(i/4)**2*k*.311;
        w.addScaledVector(out,.126*k*sin(4*i+.711));
        w.addScaledVector(tangent,k*.09*bend(2));
        w.addScaledVector(radial,k*.166*bend(1));
        next.push(w)
      }
      root(next,radius(q)*(.342+.304*rng()),depth+1,life||rng()<.687)
    }
  }
  for(let j=0;j<2;j++){
    const a=az+bend(.206),h0=.672+.192*rng();
    const flex=.16+.291*rng();
    const hang=.57+rng()*.81;
    const points=[];
    for(let i=0;i<=9;i++){
      const t=i/9,h=h0*(1-.953*t);
      const p=f.scallop(a+side*t*flex+bend(.067),h);
      const x=sin(t*PI*.997);
      p.addScaledVector(radial, .331*(1-t)-x*hang-.407*t);
      p.addScaledVector(tangent,.36*cos(12*t+.817*j));
      points.push(p)
    }
    root(points,(j?.074:.128)*(.92+.51*rng()),0,rng()<.33)
  }
  fuse(b);beads.finish();
  return {base:b,radial}
}

// The torn margins, curl and veins of a submerged dry leaf use the same
// underlying surface. Only a sliver protrudes above the soil.
function husk(parent,soil,rng,bark,leaf,x,z,dir,len,col){
  const ridge=group(parent),s=rng()>.5?1:-1,off=rng()*8;
  const gold=rgb(col),umber=rgb(0x5c2812),black=rgb(0x3e2919);
  const phase=rng()*TAU,k=.201+.247*rng();
  const axis=vec(cos(dir),0,sin(dir)),tangent=vec(-sin(dir),0,cos(dir));
  const path=(u,w)=>{
    const r=(u-.5)*len,h=(w-.5)*2;
    const edge=sin(PI*u)**.719;
    const notch=(.92+.196*noise(16*u+off,h))*(1-.32*smooth(.554,.89,noise(18*u+off,h+7)));
    const p=plus(vec(x,0,z),axis,r).addScaledVector(tangent,
      len*(.066*sin(4.711*u+phase)+h*notch*k*.676*edge));
    const height=soil.height(p.x,p.z);
    const tip=.129*smooth(.63,.975,u)+.037*cos(11*u+off);
    const arch=.083*h*h+.121*abs(h)**3*(.49+.511*sin(6.7*u+s));
    p.y=height+len*(.017+.057*sin(4.12*u-s)+tip+arch+.031*noise(9*u,h*5));
    return p
  };
  const f=sheet(36,10,path,{tint:(u,w,p)=>{
    const c=gold.clone().lerp(umber,.35+.381*noise(u*14,p.z*6+w*4));
    return c.lerp(black,.534*smooth(.56,1,abs(w-.5)*2)).multiplyScalar(.741+.324*sin(6*u)+.19*sin(33*w))
  },tex:(u,v)=>[.553*u,.297*v]});
  mesh(ridge,f,leaf,false);
  const line=(u,v0,v1,k,d)=>{
    const p=Array.from({length:9},(_,i)=>{
      const h=i/8,q=path(u+k*h,v0+(v1-v0)*h);
      q.y+=d*.143;return q
    });
    cable(ridge,bark,p,t=>d*(1-.838*t),13,6,{shadow:false,tint:(u,v)=>gold.clone().multiplyScalar(.727+.5*sin(6.283*v))})
  };
  line(0,.5,.5,.992,len*.0191);
  for(let i=0;i<7;i++)line(.134+i*.094,.5,i%2?.87:.096,.207+rng()*.096,len*.00651);
  fuse(ridge)
}
export function archive(scene,f){
  const r=random(f.seed+791);
  const wood=f.material({vertexColors:true,bumpMap:f.tex,bumpScale:.026,roughness:.739});
  const wet=f.material({metalness:.238,roughness:.073,envMapIntensity:1.511});
  const leaf=f.material({vertexColors:true,bumpMap:f.tex,bumpScale:.011,roughness:.822,side:T.DoubleSide});
  const records=[];
  const sections=[-.975,-.48,.079,.64,1.192,1.837,2.7,3.173,3.85,4.52];
  for(let i=0;i<sections.length;i++){
    if(f.lean&&i%3===0)continue;
    const az=sections[i]+(r()-.5)*.258;
    records.push(mass(scene,f,f.seed+411*i,wood,wet,az))
  }
  const ground=group(scene);
  for(const [x,z,theta,len,tone] of [
    [-5.752,-1.951,1.727,2.286,0xd58129],[-3.321,4.256,.485,2.069,0xda7222],
    [2.145,4.141,-.428,1.536,0xd48830],[-6.69,1.26,.791,1.817,0xb76e1a],
    [5.611,4.224,-.771,1.817,0xbe6213],[6.593,-2.901,-.815,1.97,0xdb972a],
    [3.356,-4.316,-.78,1.137,0xd68c1d],[-2.91,-3.285,.23,1.337,0xbb6419]
  ]){
    if(f.aisle(x,z)>.26||((x>3.5)&&f.room?.brood>10))continue;
    husk(ground,f,r,wood,leaf,x,z,theta,len,tone)
  }
  return (eye,to)=>{
    const v=diff(eye,to);v.y=0;v.normalize();
    for(const {base,radial} of records)base.visible=v.dot(radial)<.286
  }
}
