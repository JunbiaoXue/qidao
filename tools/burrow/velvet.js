import * as T from 'three';
import {vec,rgb,geometry,mesh,random,sat,smooth,outward,plus,cross,cos,sin,TAU,mix} from './form.js';

// Each guard hair follows a shallow curve and tapers to a point. The much
// shorter, flatter pubescence lies against the cuticle. No billboard fur.
export class Down {
  constructor(seed=72,lean=false){
    this.r=random(seed);this.lean=lean;
    this.p=[];this.c=[];this.n=[];this.idx=[];
  }
  strand(origin,d,n,length,radius,color,curve=.31,quick=false){
    const points=this.p,colors=this.c,normals=this.n,idx=this.idx;
    const q=cross(d,n);
    if(q.lengthSq()<1e-10)return;
    q.normalize();
    const push=(pos,col,b)=>{
      const i=points.length/3;
      points.push(pos.x,pos.y,pos.z);colors.push(color.r*col,color.g*col,color.b*col);
      normals.push(b.x,b.y,b.z);return i
    };
    const norm=plus(n,d,-.31).normalize();
    const p0=plus(origin,n,-radius*.094);
    const t0=push(plus(p0,q,-radius),.23,norm),t1=push(plus(p0,q,radius),.23,norm);
    const tip=plus(plus(p0,d,length),n,-length*curve*.46);
    const end=push(tip,1.19,n);
    if(quick||this.lean){idx.push(t0,end,t1);return}
    const t=plus(plus(p0,d,length*.47),n,length*curve*.063);
    const m0=push(plus(t,q,-radius*.646),.95,norm),m1=push(plus(t,q,radius*.646),.95,norm);
    idx.push(t0,m0,t1,t1,m0,m1,m0,end,m1);
    // Silhouettes need a second blade when seen in profile.
    const side=cross(q,d).normalize();
    const w0=push(plus(p0,side,-radius*.82),.42,n),w1=push(plus(p0,side,radius*.82),.42,n);
    idx.push(w0,w1,end)
  }
  coat(obj,quantity,range,style={}){
    if(!obj?.surface)return;
    const rng=this.r;
    const {reverse=false,scatter=.34,across=0,lift=.27,bend=.27,guard=.049,
      light=0xba9e77,dark=0x705944,vary=.52,accept=()=>true,u0=.08,u1=.92}=style;
    const count=Math.ceil(quantity*(this.lean?.39:1)),low=rgb(dark),high=rgb(light);
    for(let i=0;i<count;i++){
      const u=mix(u0,u1,rng()),v=rng(),p=obj.surface(u,v);
      if(!accept(p,u,v))continue;
      const {n,du,dv}=outward(obj.surface,u,v);
      const thick=rng()<guard;
      const length=range*(1+vary*(rng()-.5))*(thick?2.528:1.11);
      const tilt=lift+.19*rng()+(thick?.66:0);
      const d=du.multiplyScalar(reverse?1:-1).addScaledVector(dv,(rng()-.5)*scatter+across)
        .addScaledVector(n,tilt).normalize();
      const col=low.clone().lerp(high,rng()**2*(thick?.861:.651)).multiplyScalar(thick?.918:.656);
      this.strand(p,d,n,length,(thick?.00394:.00222)*(.811+.456*rng())*(style.size||1),col,bend,!thick)
    }
    return obj
  }
  mount(root,m){
    if(!this.idx.length)return;
    return mesh(root,geometry(this.p,this.idx,null,this.c,this.n),m,false,true)
  }
}
// Dimpled, slightly scratched surface. Two different spatial frequencies
// keep the fine punctures separate from the broad bands on the gaster.
function punctures(seed,lean){
  const size=lean?256:512,canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d'),data=ctx.createImageData(size,size),p=data.data;
  const r=random(seed);
  for(let i=0;i<p.length;i+=4){
    const v=(r()-.5)*31+(r()-.5)*11;
    p[i]=p[i+1]=p[i+2]=167+v;p[i+3]=255
  }
  ctx.putImageData(data,0,0);
  ctx.scale(size/512,size/512);
  for(let i=0;i<1605;i++){
    const x=r()*512,y=r()*512,w=.55+r()**2*2.68;
    const value=.36+r()*.48;
    ctx.fillStyle='rgba(99,99,99,'+value+')';
    ctx.beginPath();ctx.ellipse(x,y,w*1.32,w,r()*.4-.2,0,TAU);ctx.fill();
    if(i%3===0){
      ctx.lineWidth=.69;ctx.strokeStyle='rgba(220,220,220,.32)';
      ctx.beginPath();ctx.arc(x,y,w+.68,.6,2.8);ctx.stroke()
    }
  }
  for(let i=0;i<520;i++){
    const x=r()*512,y=r()*512,mag=2+r()**2*15;
    ctx.lineWidth=.38+r()*.95;ctx.strokeStyle=r()>.3?'#0f0f0f38':'#ebebeb4f';
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+mag*.414,y+1,x+mag,y+r()**2*5-2);ctx.stroke()
  }
  const tex=new T.CanvasTexture(canvas);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
  return tex
}
export function palette(lean=false){
  const pores=punctures(358,lean);
  const bristle=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:0,shadowSide:T.FrontSide});
  bristle.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
      'outgoingLight*=mix(.651,1.21,pow(1.-abs(dot(normal,normalize(vViewPosition))),2.915));\n#include <opaque_fragment>')
  };
  bristle.customProgramCacheKey=()=> 'burrow-hairs-01';
  const p=(color,roughness=.5,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
  const shell=(color,r,b=.014,vertexColors=false)=>p(color,r,.03,{
    bumpMap:pores,bumpScale:b,vertexColors,
    ...(lean?{}:{roughnessMap:pores,roughness:r*1.47})
  });
  const solid=(color,r)=>p(color,r,.023);
  const amber=shell(0x4c2c19,.433,.005);
  return {lean,pores,bristle,
    black:shell(0x1a1816,.319,.027),
    integument:shell(0xffffff,.396,.018,true),
    chest:shell(0x231e1d,.39,.028),
    cheek:shell(0xffffff,.372,.024,true),
    gaster:shell(0xffffff,.324,.021,true),
    edge:shell(0x372217,.415,.007),membrane:shell(0x806148,.62,.013),
    link:solid(0x2d180d,.48),deep:solid(0x0e0907,.59),seam:solid(0x110c09,.49),
    amber,radicle:solid(0x7d3d1d,.323),lip:solid(0x352016,.314),tarsus:solid(0x603619,.422),
    hoof:solid(0x29180a,.294),blade:shell(0x482616,.36,.008),
    limb:shell(0xffffff,.419,.011,true),eye:solid(0x0f0b09,.137),
    ocellus:solid(0x140b06,.168),
    lens:p(0xffffff,.173,.051,{vertexColors:true}),
    honey:p(0x985424,.36,.053),
    pearl:p(0xffffff,.356,.015,{vertexColors:true}),
    silk:shell(0xd2a76a,.7,.011),
    eggshell:p(0xffefcd,.249,.01,{bumpMap:pores,bumpScale:.0012}),
    chaff:shell(0x92622a,.684,.004),matte:p(0x6b4833,.87)};
}
