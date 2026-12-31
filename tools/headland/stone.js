/* A small geometry workbench. One batch per independently moving object.
 * Coordinates are metres. Positives point east, up, and towards the landing. */
export const {cos,sin,hypot,abs,min,max,sqrt,floor,ceil,pow,PI,exp,atan2}=Math,TAU=2*PI;
export const clamp=(x,a=0,b=1)=>min(b,max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export function smooth(a,b,x){
  const t=clamp((x-a)/(b-a));return t*t*(3-2*t);
}
export const dice=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
export const choose=(rng,list)=>list[floor(rng()*list.length)];
export const plus=([x,y,z],[a,b,c])=>[x+a,y+b,z+c];
export const sub=([x,y,z],[a,b,c])=>[x-a,y-b,z-c];
export const mul=([x,y,z],k)=>[x*k,y*k,z*k];
export const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
export const above=([x,y,z],dy)=>[x,y+dy,z];
export const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
export const dir=v=>mul(v,1/(hypot(...v)||1));
export const up=[0,1,0],white=[255,255,255];
export const rgb=n=>Array.isArray(n)?n:[n>>16&255,n>>8&255,n&255];
export const stain=(col,k)=>mul(rgb(col),k);
export const tint=(a,b,k)=>mix(rgb(a),rgb(b),k);
export const glow=(col,k=1)=>[...rgb(col),k,0,0];
export const leaf=(col,breeze=.25,thin=.82)=>[...rgb(col),0,breeze,thin];
const basis=[[1,0,0],up,[0,0,1]];
export function axes(yaw=0,pitch=0,roll=0){
  const c=cos(yaw),s=sin(yaw),u=cos(pitch),v=sin(pitch),p=cos(roll),q=sin(roll);
  return [[c*p+s*v*q,u*q,-s*p+c*v*q],[-c*q+s*v*p,u*p,s*q+c*v*p],[s*u,-v,c*u]];
}
export function apply([[x,y,z],[a,b,c],[u,v,w]],[r,s,t]){
  return [x*r+a*s+u*t,y*r+b*s+v*t,z*r+c*s+w*t];
}
// Flat or smoothly turned faces, true normals for the light/shadow pass.
// Pigment is sRGB, extra channels are independent of the colour.
export class Batch {
  constructor(){
    this.position=[];this.normal=[];this.pigment=[];this.nature=[];
    this.origin=[0,0,0];this.axes=basis;
  }
  local(origin,rotation,fn) {
    const pos=this.origin,ax=this.axes;
    const next=typeof rotation==='number'?axes(rotation):rotation;
    this.origin=this.point(origin);this.axes=next.map(e=>apply(ax,e));
    try{return fn(this)}finally{this.origin=pos;this.axes=ax}
  }
  point(p){return this.axes===basis?p:plus(this.origin,apply(this.axes,p))}
  vertex(p,n,c){
    if(this.axes!==basis){p=this.point(p);n=apply(this.axes,n)}
    this.position.push(p[0],p[1],p[2]);
    this.normal.push(n[0],n[1],n[2]);
    this.pigment.push(c[0],c[1],c[2]);this.nature.push(c[3]||0,c[4]||0,c[5]||0);
  }
  tri(a,b,c,ink,n1=null,n2=null,n3=null) {
    const n=n1||dir(cross(sub(b,a),sub(c,a))),color=rgb(ink);
    this.vertex(a,n,color);this.vertex(b,n2||n,color);this.vertex(c,n3||n,color);
  }
  quad(a,b,c,d,ink,n1=null,n2=null,n3=null,n4=null){
    this.tri(a,b,c,ink,n1,n2,n3);this.tri(a,c,d,ink,n1,n3,n4)
  }
  block(center,sx,sy,sz,ink,rotation=0) {
    const [u,v,w]=rotation?(typeof rotation==='number'?axes(rotation):rotation):basis;
    const x=mul(u,sx*.5),y=mul(v,sy*.5),z=mul(w,sz*.5);
    const A=sub(sub(center,x),y),B=plus(sub(center,y),x);
    const a=sub(A,z),b=sub(B,z),c=plus(b,mul(y,2)),d=plus(a,mul(y,2));
    const e=plus(A,z),f=plus(B,z),g=plus(f,mul(y,2)),h=plus(e,mul(y,2));
    this.quad(e,f,g,h,ink);this.quad(b,a,d,c,ink);this.quad(f,b,c,g,ink);
    this.quad(a,e,h,d,ink);this.quad(h,g,c,d,ink);this.quad(a,b,f,e,ink)
  }
  // Build a turned vertical, or any tapered beam between two actual endpoints.
  tube(a,b,r1,r2,ink,facets=8,soft=false,ends=true,start=0) {
    const axis=sub(b,a),len=hypot(...axis);
    if(len<1e-6)return;
    const n=mul(axis,1/len),u=dir(cross(abs(n[1])>.98?[0,0,1]:up,n)),v=cross(n,u);
    let p,q,m;
    for(let j=0;j<=facets;j++){
      const angle=j*TAU/facets+start;
      const e=plus(mul(u,cos(angle)),mul(v,sin(angle)));
      const l=plus(a,mul(e,r1)),h=plus(b,mul(e,r2));
      const normal=soft?dir(plus(e,mul(n,(r1-r2)/len))):null;
      if(j){
        if(r1)this.tri(p,l,h,ink,m,normal,normal);
        if(r2)this.tri(p,h,q,ink,m,normal,m);
        if(ends&&r2)this.tri(q,h,b,ink);
        if(ends&&r1)this.tri(l,p,a,ink);
      }
      p=l;q=h;m=normal;
    }
  }
  pole(a,b,r,c,n=8){this.tube(a,b,r,r,c,n,false,false)}
  drum(y1,y2,r1,r2,c,n=36,soft=true,ends=true){
    this.tube([0,y1,0],[0,y2,0],r1,r2,c,n,soft,ends)
  }
  rail(y,r,beam,ink,sections=32,count=6) {
    let p;
    for(let i=0;i<=sections;i++){
      const a=TAU*i/sections,q=[r*sin(a),y,r*cos(a)];
      if(p)this.pole(p,q,beam,ink,count);p=q;
    }
  }
  rod(a,b,sx,sy,ink){
    const tangent=sub(b,a),z=dir(tangent),x=dir(cross(abs(z[1])>.98?[1,0,0]:up,z));
    this.block(mix(a,b,.5),sx,sy,hypot(...tangent),ink,[x,cross(z,x),z]);
  }
  ball(p,rx,ry,rz,ink,n=9,m=6,soft=true,rotation=0) {
    const ax=rotation?(typeof rotation==='number'?axes(rotation):rotation):basis;
    const points=[],normals=[];
    for(let i=0;i<=m;i++){
      const b=PI*(i/m-.5);
      for(let j=0;j<=n;j++){
        const a=j/n*TAU,x=cos(b)*sin(a),y=sin(b),z=cos(b)*cos(a);
        const h=plus(p,apply(ax,[rx*x,ry*y,rz*z])),k=soft?dir(apply(ax,[x/rx,y/ry,z/rz])):null;
        if(i&&j){
          const l=points[j-1],b0=points[j],a0=points[n+1],mn=normals[j-1],bn=normals[j],an=normals[n+1];
          if(i>1)this.tri(a0,b0,h,ink,an,bn,k);
          if(i<m)this.tri(a0,h,l,ink,an,k,mn)
        }
        points[n+1]=points[j];normals[n+1]=normals[j];
        points[j]=h;normals[j]=k;
      }
    }
  }
  get triangles(){return this.position.length/9}
  bake(T){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.position,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(this.normal,3));
    g.setAttribute('pigment',new T.BufferAttribute(new Uint8ClampedArray(this.pigment),3,true));
    g.setAttribute('nature',new T.BufferAttribute(new Uint8ClampedArray(this.nature.map(k=>255*k)),3,true));
    g.computeBoundingSphere();
    this.position.length=this.normal.length=this.pigment.length=this.nature.length=0;
    return g;
  }
}
