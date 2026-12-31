import * as T from 'three';
import {sin,cos,abs,sqrt,PI,exp,mix,max,min,vec,mesh,sheet,diff,cross,smooth,group,rgb} from '../burrow/form.js';

// Centimetres in the close-up drawing. The illustrated length is not a
// measurement taken from a saved tree. Use the identical outline as on the
// shoot, including every notch on the far edge. The stalk is the pivot.
export const length=7.4,origin=-.45*length,unit=length/100;
export const fromX=x=>(x-origin)/length;
export function blade(plan,shape=7,scar=false){
  const {mid,margin,span}=plan(shape,scar);
  const X=s=>origin+s*length,Z=s=>mid(s*100)*unit;
  const lip=(s,k)=>margin(s*100,k)*unit;
  const width=(s,k)=>span(s*100,k)*unit;
  const cover=(s,z)=>min(z-lip(s,-1),lip(s,1)-z);
  const p=.67+shape*.929;
  const base=s=>.326*sin(s*PI*1.08)-.76*s**2+.114*sin(s*6.92+.17)-.033
      +.057*sin(s*11.36+p)*sin(PI*s)-.196*smooth(.87,1,s);
  function level(s,z){
    const d=z-Z(s),a=abs(d),k=d>0?1:-1,b=width(s,k),q=a/(b+.024);
    // Each side has a slightly different camber. A broad depression carries
    // the midrib. A soft roll at the margin breaks the straight silhouette.
    const fold=(sqrt(.0016+d*d)-.04)*(.157+.057*sin(s*6.23+.31)+.008*sin(p));
    const twist=d*(.149*sin(5.34*s-1.4)-.136*s+.046*cos(p+8.3*s));
    const roll=(.084*sin(s*23.741+1.95*k+p)+.029*sin(s*46.67+k*1.52)-
      .068*sin(s*5.84+.16*k))*min(q,1.1)**2.84*min(b*1.36,1);
    const flute=a*(.023*sin(54.5*s-3.67*a-.84*a*a+p*.19+.268*k)+.0045*sin(97*s-5.1*a+k));
    return base(s)+fold-.066*d*d+twist+roll+flute
  }
  const girth=s=>.061*(1-.91*s);
  function height(s,z,face=1){
    const r=girth(s),d=(z-Z(s))/r;
    const crown=exp(-d*d*1.3);
    return level(s,z)+face*(.0087+.0025*(1-s)+r*(face>0?.364:.976)*crown)
  }
  function at(s,z,face=1){return vec(X(s),height(s,z,face),z)}
  const along=(s,f=0,face=1)=>at(s,mix(Z(s),lip(s,f<0?-1:1),abs(f)),face);
  function normal(s,z,face=1,r=.003){
    const d=r/length,lo=max(0,s-d),hi=min(1,s+d);
    const dx=(height(hi,z,face)-height(lo,z,face))/max(.0001,(hi-lo)*length);
    const dz=(height(s,z+r,face)-height(s,z-r,face))/(2*r);
    return vec(-dx*face,face,-dz*face).normalize()
  }
  function basis(s,z,r){
    const n=normal(s,z,1,r);
    const tangent=diff(at(s+.0003,z),at(s-.0003,z)).normalize();
    const across=cross(tangent,n).normalize(),forward=cross(n,across);
    return {n,across,forward,frame:new T.Matrix4().makeBasis(forward,n,across)}
  }
  return {X,Z,width,cover,height,level,along,at,basis,normal,lip,girth,shape,scar,base,span,mid,margin}
}
export function leafSurface(parent,leaf,materials,lean=false){
  const n=lean?264:456,m=lean?88:152;
  const {along,at,normal}=leaf;
  // Densify the tapered base and the vein with no large fan triangles.
  const knot=t=>t-.915*sin(2*PI*t)/(2*PI);
  const v0=t=>t===.5?0:Math.sign(t-.5)*(.411*abs(t*2-1)+.589*abs(2*t-1)**1.48);
  const uv=(i,j,q)=>[(100*knot(i)+1)/102,.5+q.z/(102*unit)];
  const root=group(parent),surfaces=[];
  for(const side of [1,-1]){
    const geo=sheet(n,m,(u,v)=>along(knot(u),v0(v),side),{tex:uv,flip:side<0});
    const attr=geo.attributes,rows=m+1;
    for(let i=0;i<=n;i++){
      const s=knot(i/n);
      for(let j=0;j<=m;j++){
        // At the extreme tips the transverse parameter collapses. Use the
        // same finite derivative as the feet, instead of a zero normal.
        const a=i*rows+j,z=attr.position.getZ(a);
        const N=normal(s,z,side,.0036);
        attr.normal.setXYZ(a,N.x,N.y,N.z)
      }
    }
    const item=mesh(root,geo,side>0?materials.upper:materials.lower);
    item.userData.face=side;surfaces.push(item)
  }
  for(const k of [-1,1]){
    const wall=sheet(n,lean?4:7,(u,v)=>{
      const s=knot(u),z=leaf.lip(s,k);
      const p=at(s,z,v*2-1);
      p.z+=k*sin(v*PI)*min(leaf.width(s,k)*.31,.0053+.0017*sin(s*263));
      return p
    },{flip:k>0,tex:uv,tint:(u,v)=>{
      const s=knot(u),scar=leaf.scar&&k<0&&s>.516&&s<.781;
      const band=.489+.237*sin(v*PI)+.103*cos(s*46.87+k)+.061*sin(s*517.3+v);
      const fiber=.166*cos(2147.9*s+1.4*cos(v*6.1));
      const col=scar?rgb(0xd6892c).lerp(rgb(0xfff198),.5+.391*sin(113.2*s-.71*v)):rgb(0xfffcb7);
      return col.multiplyScalar(max(.19,band+fiber))
    }});
    const roll=mesh(root,wall,materials.edge);roll.userData.rim=k
  }
  return {root,surfaces}
}
export function turn(t,root,angle=0,side=0,breeze=1){
  const gust=breeze*(.65+.19*cos(.448*t)+.15*sin(1.131*t+.187));
  const a=.017*sin(.933*t)+.008*sin(2.36*t+.81)+.003*cos(5.177*t);
  const b=.031*sin(1.431*t+.111)+.009*sin(3.011*t-.9);
  root.rotation.set(side+b*gust,.013*cos(t*1.121)*gust,angle+a*gust,'ZXY');
  const anchor=vec(origin,0,0);
  root.position.copy(anchor).sub(anchor.clone().applyQuaternion(root.quaternion));
  root.updateMatrix()
}
