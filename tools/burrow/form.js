// Canonical coordinates. The head faces +X, up is +Y, the near side is +Z.
// All parts of an articulated joint use the same lengths for mesh and solver.
import * as T from 'three';
export const {sin,cos,asin,atan2,sqrt,hypot,pow,PI,abs,max,min,floor,exp}=Math;
export const TAU=2*PI;
export const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const X=vec(1),Y=vec(0,1),Z=vec(0,0,1);
export const sat=x=>min(1,max(0,x)),clip=(x,a,b)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
export function ease(x){x=sat(x);return x*x*(3-2*x)}
export function smooth(a,b,x){return ease((x-a)/(b-a))}
export function pulse(a,b,c,d,x){return smooth(a,b,x)*(1-smooth(c,d,x))}
export const signpow=(x,n)=>x<0?-pow(-x,n):pow(x,n);
export function random(index){
  let i=index|0;
  return ()=>{
    i=(i+0x6d2b79f5)|0;
    let t=Math.imul(i^i>>>15,1|i);
    t=t+Math.imul(t^t>>>7,t|61)^t;
    return ((t^t>>>14)>>>0)/4294967296
  }
}
export const plus=(v,w,s=1)=>v.clone().addScaledVector(w,s);
export const diff=(v,w)=>v.clone().sub(w);
export const lerp=(a,b,k)=>a.clone().lerp(b,k);
export const cross=(a,b)=>vec().crossVectors(a,b);
export const rgb=v=>new T.Color(v);
export function group(parent,x=0,y=0,z=0){
  const n=new T.Group();n.position.set(x,y,z);if(parent)parent.add(n);return n
}
export function mesh(parent,geometry,material,shadow=true,receive=true){
  const n=new T.Mesh(geometry,material);n.castShadow=shadow;n.receiveShadow=receive;
  if(parent)parent.add(n);return n
}
export function oval(parent,m,x,y,z,a,b,c,roll=0,segments=24){
  const s=mesh(parent,new T.SphereGeometry(1,segments,max(6,Math.ceil(segments*.676))),m);
  s.scale.set(a,b,c);s.position.set(x,y,z);s.rotation.z=roll;return s
}
export function spline(pts,u){
  const i0=sat(u)*(pts.length-1),i=floor(i0),k=i0-i;
  const a=pts[max(0,i-1)],b=pts[i],c=pts[min(i+1,pts.length-1)],d=pts[min(i+2,pts.length-1)];
  const out=[];
  for(let j=0;j<b.length;j++){
    const L=b[j]-a[j],M=c[j]-b[j],N=d[j]-c[j];
    // Do not introduce folds at a plate's rim or overshoot a flat section.
    const l=L*M<=0?0:2*L*M/(L+M),r=N*M<=0?0:2*N*M/(N+M);
    out.push(b[j]+k*(l+k*((3*M-2*l-r)+k*(l+r-2*M))))
  }
  return out
}
export function geometry(p,idx,uv,colors,normals){
  const g=new T.BufferGeometry();
  const attr=(key,a,n)=>g.setAttribute(key,new T.Float32BufferAttribute(a,n));
  attr('position',p,3);
  if(idx)g.setIndex(idx);
  if(uv)attr('uv',uv,2);
  if(colors)attr('color',colors,3);
  if(normals)attr('normal',normals,3);else g.computeVertexNormals();
  return g
}
export function sheet(n,m,sample,{flip=false,close=false,tint,tex}={}){
  const p=[],uv=[],idx=[],colors=tint?[]:null;
  for(let i=0;i<=n;i++){
    const u=i/n;
    for(let j=0;j<=m;j++){
      const v=j/m,q=sample(u,v);
      p.push(q.x,q.y,q.z);
      if(tex)uv.push(...tex(u,v,q));else uv.push(u,v);
      if(colors){
        const c=tint(u,v,q);
        colors.push(c.r,c.g,c.b)
      }
      if(i===n||j===m)continue;
      const a=i*(m+1)+j,b=a+m+1;
      if(flip)idx.push(a,b,a+1,b,b+1,a+1);
      else idx.push(a,a+1,b,b,a+1,b+1)
    }
  }
  const g=geometry(p,idx,uv,colors);
  if(close){
    const normals=g.attributes.normal;
    for(let i=0;i<=n;i++){
      const a=i*(m+1),b=a+m;
      const normal=vec().fromBufferAttribute(normals,a).add(vec().fromBufferAttribute(normals,b)).normalize();
      normals.setXYZ(a,normal.x,normal.y,normal.z);normals.setXYZ(b,normal.x,normal.y,normal.z)
    }
  }
  return g
}
// Each cross-section has its own centreline, dorsal height and half width.
// A fifth value can shift the lateral plates independently of the tergum.
export function body(parent,m,profile,o={}){
  let key=-1,vals;
  const sample=(u,v)=>{
    if(u!==key){vals=spline(profile,u);key=u}
    const a=(v+(o.phase||0))*TAU,cy=cos(a),cz=sin(a);
    const [x,y,ry,rz,z=0]=vals;
    const p=vec(x,y+ry*signpow(cy,o.radial||1),z+rz*signpow(cz,o.radial||1));
    return o.finish?o.finish(p,u,a,cy,cz):p
  };
  const geo=sheet(o.n||max(14,4*profile.length),o.m||48,sample,{close:true,tint:o.tint,tex:o.tex});
  const item=mesh(parent,geo,m,o.shadow!==false);
  item.surface=sample;
  return item
}
export function outward(sample,u,v){
  const du=diff(sample(sat(u+.0005),v),sample(sat(u-.0005),v)).normalize();
  const dv=diff(sample(u,v+.0005),sample(u,v-.0005)).normalize();
  return {n:cross(dv,du).normalize(),du,dv}
}
// Tapered tubes use a parallel-transported frame, even at a near vertical joint.
export function cable(parent,m,points,thickness,steps=0,sides=9,o={}){
  if(!steps)steps=points.length*3;
  const path=new T.CatmullRomCurve3(points.map(p=>p.isVector3?p:vec(...p)),false,'centripetal');
  const pts=path.getPoints(steps),rings=[];
  let prev;
  for(let i=0;i<pts.length;i++){
    const d=diff(pts[min(steps,i+1)],pts[max(0,i-1)]).normalize();
    const b=prev||((abs(d.z)<.89)?Z:Y),y=cross(b,d).normalize(),z=cross(d,y).normalize();prev=z;
    rings.push([pts[i],y,z,typeof thickness==='number'?thickness:thickness(i/steps)])
  }
  const g=sheet(steps,sides,(u,v)=>{
    const [p,y,z,r]=rings[Math.round(u*steps)],a=v*TAU;
    return p.clone().addScaledVector(y,r*cos(a)).addScaledVector(z,r*sin(a))
  },{close:true,tint:o.tint,tex:o.tex});
  return mesh(parent,g,m,o.shadow!==false,o.receive!==false)
}
export function profile(parent,m,a,b,r0,r1,girth=1,sides=12){
  const d=diff(b,a),len=d.length();
  const item=body(parent,m,[[0,0,r0*.71,r0*.71],[len*.078,0,r0,r0],
    [len*.43,0,mix(r0,r1,.43)*girth,mix(r0,r1,.43)*girth],
    [len*.916,0,r1,r1],[len,0,r1*.687,r1*.687]],{n:7,m:sides});
  item.quaternion.setFromUnitVectors(X,d.normalize());item.position.copy(a);return item
}
// Set the frame of a bone. Where possible +Y remains the inside of the bend.
export function direct(node,a,b,up){
  const x=diff(b,a).normalize();
  if(up){
    const z=cross(x,up);
    if(z.lengthSq()>1e-9){
      z.normalize();
      node.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,cross(z,x),z));
    }else node.quaternion.setFromUnitVectors(X,x)
  }else node.quaternion.setFromUnitVectors(X,x);
  node.position.copy(a);
  return node
}
export function attach(root,object,x,y,z){
  root.add(object);object.position.set(x,y,z);return object
}
// Merge static leaves of one joint into one draw per material. The joints
// themselves survive. No geometry owned by another joint is disposed here.
export function fuse(root){
  const buckets=new Map();
  let count=0;
  for(const part of root.children){
    if(!part.isMesh||part.isInstancedMesh||Array.isArray(part.material))continue;
    const key=[part.material.id,+part.castShadow,+part.receiveShadow,part.renderOrder].join('.');
    if(!buckets.has(key))buckets.set(key,[]);
    buckets.get(key).push(part)
  }
  for(const pool of buckets.values()){
    if(pool.length<2)continue;
    const idx=[],p=[],uv=[],c=[],norm=[];
    let n=0;
    const color=pool.some(p=>p.geometry.attributes.color);
    const a=vec(),b=vec(),matrix=new T.Matrix3();
    for(const item of pool){
      item.updateMatrix();
      matrix.getNormalMatrix(item.matrix);
      const g=item.geometry,e=g.attributes,K=e.position.count;
      for(let i=0;i<K;i++){
        a.fromBufferAttribute(e.position,i).applyMatrix4(item.matrix);p.push(a.x,a.y,a.z);
        b.fromBufferAttribute(e.normal,i).applyNormalMatrix(matrix);norm.push(b.x,b.y,b.z);
        if(e.uv)uv.push(e.uv.getX(i),e.uv.getY(i));else uv.push(0,0);
        if(color){
          if(e.color)c.push(e.color.getX(i),e.color.getY(i),e.color.getZ(i));
          else c.push(1,1,1)
        }
      }
      if(g.index)for(const i of g.index.array)idx.push(i+n);else for(let i=0;i<K;i++)idx.push(i+n);
      n+=K;
    }
    const item=pool[0],batch=mesh(root,geometry(p,idx,uv,color?c:null,norm),item.material,item.castShadow,item.receiveShadow);
    batch.renderOrder=item.renderOrder;
    root.remove(...pool);count+=pool.length-1;
  }
  return count
}
