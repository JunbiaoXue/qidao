// Centimetres. +Y is up. The observer sits on the +Z side of the table.
// Every static assembly is batched in the coordinate frame of its pivot.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {vec,sin,cos,TAU,PI,sqrt,min,max,group,mesh,cable,sheet,random,mix,smooth,clip,lerp} from '../burrow/form.js';
export {T,vec,sin,cos,TAU,PI,sqrt,min,max,group,mesh,cable,sheet,random,mix,smooth,clip,lerp};
export const {hypot,abs,atan2,exp,pow,floor}=Math;
const up=vec(0,1,0);
export const ink=(hex,r=.56,metal=0,kind=0,glow=0)=>({hex,r,metal,kind,glow});
export const bright=(hex,gain=1)=>ink(hex,.49,0,0,gain);
export const gloss=(hex,r=.227)=>ink(hex,r,0,2);
export const timber=(hex,axis=0)=>ink(hex,.493,0,4+axis);
export const cloth=hex=>ink(hex,.816,0,3);
export const paper=hex=>ink(hex,.771,0,1);
export const alloy=(hex,r=.312,m=.828)=>ink(hex,r,m,7);
export const brass=alloy(0xf4b452),gilt=alloy(0xffd678,.216),edge=alloy(0xffedac,.199,.861),
  copper=alloy(0xd27238,.338),bronze=alloy(0xb57034,.358),well=alloy(0x74412a,.387),
  iron=alloy(0x28343a,.371,.77),steel=alloy(0xb4d9db,.245),
  black=gloss(0x142126),jet=ink(0x0b1316,.32),green=gloss(0x0b514f),
  bone=ink(0xffebc4,.383),ivory=gloss(0xfff2d5),red=gloss(0x9e261f),
  oak=timber(0xb3612e),walnut=timber(0x703323),rosewood=timber(0x59211d);
const set=(parent,x,y,z,ry)=>{
  const g=group(parent,x,y,z);
  g.userData.shop=parent?.userData.shop;
  if(typeof ry==='number')g.rotation.y=ry;
  else g.rotation.set(...ry);
  return g
};
export const node=(parent,x=0,y=0,z=0,ry=0)=>set(parent,x,y,z,ry);
export function part(parent,x=0,y=0,z=0,ry=0,id){
  const p=set(parent,x,y,z,ry);
  p.userData.pivot=true;
  if(id)p.userData.target=id;
  return p
}
export function shape(root,geo,finish,x=0,y=0,z=0,angle=0){
  const solid=finish.isMaterial?finish:root.userData.shop.base;
  const s=mesh(root,geo,solid);
  if(!finish.isMaterial)s.userData.ink=typeof finish==='number'?ink(finish):finish;
  else{
    s.castShadow=!!finish.userData.shadows;
    if(s.castShadow)s.layers.enable(1);else s.layers.disable(1);
    return place(s,x,y,z,angle)
  }
  s.layers.enable(1);
  return place(s,x,y,z,angle)
}
export function place(s,x,y,z,angle){
  s.position.set(x,y,z);
  if(Array.isArray(angle))s.rotation.set(...angle);
  else if(angle)s.rotation.y=angle;
  return s
}
export function box(root,m,x,y,z,w,h,d,r=0,angle=0){
  const g=r>0?new RoundedBoxGeometry(w,h,d,r>.42?2:1,min(w*.499,h*.499,d*.499,r)):
    new T.BoxGeometry(w,h,d);
  return shape(root,g,m,x,y,z,angle)
}
export function ball(root,m,x,y,z,w,h=w,d=w,n=21,angle=0){
  const g=new T.SphereGeometry(1,n,max(4,Math.ceil(n*.621)));
  const s=shape(root,g,m,x,y,z,angle);
  s.scale.set(w,h,d);return s
}
export function lathe(root,m,x,y,z,profile,j=44,angle=0){
  const pts=profile.map(([r,h])=>new T.Vector2(max(.0001,r),h));
  return shape(root,new T.LatheGeometry(pts,j),m,x,y,z,angle)
}
export function drum(root,m,x,y,z,r,h,end=r,n=40,angle=0){
  return shape(root,new T.CylinderGeometry(end,r,h,n),m,x,y,z,angle)
}
export function ring(root,m,x,y,z,r,w,n=40,k=7,angle=0){
  return shape(root,new T.TorusGeometry(r,w,k,n),m,x,y,z,angle||[PI/2,0,0])
}
export function rod(root,m,a,b,r,end=r,n=14){
  const v=vec(...b).sub(vec(...a)),d=v.length(),p=v.clone().multiplyScalar(.5).add(vec(...a));
  const bar=drum(root,m,p.x,p.y,p.z,r,d,end,n);
  if(d>.000001)bar.quaternion.setFromUnitVectors(up,v.normalize());
  return bar
}
export function tube(root,m,path,r,u=18,v=8){
  const curve=new T.CatmullRomCurve3(path.map(p=>vec(...p)));
  return shape(root,new T.TubeGeometry(curve,u,r,v),m)
}
// A convex, bevelled edge. Paths run around the shank, radius first.
export function lip(root,m,x,y,z,r,h,b=.07,n=54,angle=0){
  const k=min(h*.489,r*.72,b),d=h*.5;
  return lathe(root,m,x,y,z,[[0,-d],[r-k,-d],[r-k*.26,k*.267-d],[r,k-d],
    [r,d-k],[r-k*.26,d-.267*k],[r-k,d],[0,d]],n,angle)
}
export function screw(root,x,y,z,r=.203,q=.353,m=brass){
  const g=node(root,x,y,z,q);
  lip(g,m,0,0,0,r,r*.389,r*.113,14);
  box(g,well,0,.195*r,0,1.526*r,.019*r,r*.218)
}
export function ridge(root,m,x,y,z,r,h,count,w=.106,out=.083){
  const g=node(root,x,y,z);
  for(let i=0;i<count;i++){
    const q=i/count*TAU;
    box(g,m,r*sin(q),0,r*cos(q),w,h,out,0,q)
  }
}
export function flat(root,m,x,y,z,w,h,angle=[-PI/2,0,0]){
  return shape(root,new T.PlaneGeometry(w,h),m,x,y,z,angle)
}
export function sketch(w,h,paint,srgb=true){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  paint(c.getContext('2d'),w,h);
  const tx=new T.CanvasTexture(c);
  if(srgb)tx.colorSpace=T.SRGBColorSpace;
  tx.anisotropy=4;tx.needsUpdate=true;
  return tx
}
const color=new T.Color();
export function burn(root){
  root.updateMatrixWorld(true);
  const die=new T.Matrix4().copy(root.matrixWorld).invert(),basis=new T.Matrix4(),matrix=new T.Matrix3();
  const geo=new T.BufferGeometry();
  const bodies=[],joints=[];
  let count=0,size=0;
  const list=g=>{
    for(const child of g.children){
      if(child.userData.pivot){joints.push(child);continue}
      if(child.isMesh&&child.userData.ink){
        bodies.push(child);
        const G=child.geometry,n=G.attributes.position.count;
        count+=n;size+=G.index?.count||n
      }else if(child.children.length)list(child)
    }
  };
  list(root);
  for(const q of joints)burn(q);
  if(!count)return;
  const u32=count>=65535,newAttr=(name,k)=>{
    const a=new Float32Array(count*k);geo.setAttribute(name,new T.BufferAttribute(a,k));return a
  };
  const idx=u32?new Uint32Array(size):new Uint16Array(size);
  const coord=newAttr('position',3),norm=newAttr('normal',3),dye=newAttr('pigment',3),surface=newAttr('finish',4);
  let j=0,k=0;
  const a=vec(),b=vec();
  for(const item of bodies){
    const {hex,r,metal,kind,glow}=item.userData.ink;
    const g=item.geometry,e=g.attributes,n=e.position.count;
    color.set(hex);
    basis.multiplyMatrices(die,item.matrixWorld);
    matrix.getNormalMatrix(basis);
    for(let i=0;i<n;i++){
      const u=i+j,p=u*3,f=u*4;
      a.fromBufferAttribute(e.position,i).applyMatrix4(basis).toArray(coord,p);
      b.fromBufferAttribute(e.normal,i);
      // Pinched tips can have a zero-area end triangle. Borrow the nearest
      // valid neighbour instead of normalising a zero vector in the shader.
      if(b.lengthSq()<1e-10){
        for(let d=1;d<n&&b.lengthSq()<1e-10;d++){
          if(i>=d)b.fromBufferAttribute(e.normal,i-d);
          if(b.lengthSq()<1e-10&&i+d<n)b.fromBufferAttribute(e.normal,i+d)
        }
        if(b.lengthSq()<1e-10)b.copy(up)
      }
      b.applyNormalMatrix(matrix).toArray(norm,p);
      dye[p]=color.r*(e.color?e.color.getX(i):1);
      dye[p+1]=color.g*(e.color?e.color.getY(i):1);
      dye[p+2]=color.b*(e.color?e.color.getZ(i):1);
      surface[f]=r;surface[f+1]=metal;surface[f+2]=kind;surface[f+3]=glow
    }
    if(g.index)for(const x of g.index.array)idx[k++]=x+j;
    else for(let i=0;i<n;i++)idx[k++]=j+i;
    item.removeFromParent();g.dispose();j+=n
  }
  geo.setIndex(new T.BufferAttribute(idx,1));
  const batch=mesh(root,geo,root.userData.shop.base);batch.layers.enable(1);
  batch.userData.cast=true;
  geo.computeBoundingSphere()
}
