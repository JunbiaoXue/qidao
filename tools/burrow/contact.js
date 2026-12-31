import * as T from 'three';
import {vec,max,min,mix,abs,sqrt,clip,sat,smooth,exp,hypot,random,floor} from './form.js';

// Local orthographic scan of the actual skin triangles. Only used during
// assembly. Roll each pod to a low-energy contact with the previous ones.
function bed(soil,pods){
  const unit=pods.some(p=>p.b>.33)?38:78;
  const nx=unit*6,nz=unit*10,start=2.6;
  const size=nx*nz;
  const low=new Float32Array(size),high=new Float32Array(size);
  const crust=new Float32Array(size);
  const empty=99;
  low.fill(empty);high.fill(-empty);crust.fill(-empty);
  const val=vec();
  function scan(p){
    const {root,mesh}=p;
    const g=mesh.geometry,pos=g.attributes.position,indices=g.index.array;
    const v=new Float32Array(3*pos.count);
    for(let i=0;i<pos.count;i++){
      val.fromBufferAttribute(pos,i).applyMatrix4(root.matrixWorld);
      v[3*i]=(val.x-start)*unit;
      v[3*i+1]=(val.z+5)*unit;
      v[3*i+2]=val.y
    }
    const touched=[];
    for(let i=0;i<indices.length;i+=3){
      const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3;
      const x=v[a],z=v[a+1],y=v[a+2];
      const bx=v[b],bz=v[b+1],cx=v[c],cz=v[c+1];
      const i0=max(0,Math.ceil(min(x,bx,cx))),i1=min(nx-1,floor(max(x,bx,cx)));
      const j0=max(0,Math.ceil(min(z,bz,cz))),j1=min(nz-1,floor(max(z,bz,cz)));
      if(i1<i0||j1<j0)continue;
      const dx=bx-x,dz=bz-z,ex=cx-x,ez=cz-z;
      const d=dx*ez-ex*dz;
      if(abs(d)<1e-10)continue;
      const A=1/d;
      for(let j=j0;j<=j1;j++){
        for(let u=i0;u<=i1;u++){
          const s=((u-x)*ez-(j-z)*ex)*A;
          if(s<-.000001||s>1.000001)continue;
          const t=(dx*(j-z)-dz*(u-x))*A;
          if(t<-.000001||s+t>1.000001)continue;
          const k=j*nx+u;
          if(low[k]===empty)touched.push(k);
          const h=y+(v[b+2]-y)*s+(v[c+2]-y)*t;
          low[k]=min(low[k],h);
          high[k]=max(high[k],h);
          if(crust[k]===-empty){
            const f=soil.surface(start+u/unit,j/unit-5);
            crust[k]=f
          }
        }
      }
    }
    return touched
  }
  function trial(p,yaw,tilt,roll,save){
    p.root.rotation.set(roll,yaw,tilt,'YXZ');
    p.root.position.y=0;
    p.root.updateMatrixWorld(true);
    const cells=scan(p);
    let lift=-empty;
    for(const i of cells)lift=max(lift,crust[i]-low[i]);
    if(!cells.length)return empty;
    lift-=.0041+p.b*.021;
    for(const i of cells){
      if(save)crust[i]=high[i]+lift;
      low[i]=empty;high[i]=-empty
    }
    return lift
  }
  for(const p of pods){
    const r=random(p.item.id*177);
    const yaw=-p.angle;
    let best=empty,tilt=0,roll=0;
    const count=soil.lean?5:9;
    const w=p.item.stage==='larva'?.397:.319;
    for(let i=0;i<count;i++){
      const a=i===0?0:((i-1)/(count-2)-.5)*w*2;
      const b=p.item.stage==='larva'?-.21+r()*.48:.13*r();
      const y=trial(p,yaw,a,b,false);
      const score=y+.087*p.b*abs(a);
      if(score<best){best=score;tilt=a;roll=b}
    }
    const y=trial(p,yaw,tilt,roll,true);
    if(y<empty){
      p.y=y;p.root.position.y=y
    }else{
      p.root.rotation.set(0,yaw,0,'YXZ');p.root.position.y=p.y
    }
    p.root.updateMatrixWorld(true)
  }
  // A query grid for the feeler paths. Keep a small angular clearance for
  // an approaching joint. At the very end the last link meets the true skin.
  let peak=0;
  const r=new Float32Array(crust);
  const fall=1.517/unit;
  function propagate(i,j){r[i]=max(r[i],r[j]-fall)}
  for(let y=0;y<nz;y++){
    const k=y*nx;
    for(let i=k+1;i<k+nx;i++)propagate(i,i-1);
    for(let i=k+nx-2;i>=k;i--)propagate(i,i+1)
  }
  for(let i=nx;i<size;i++){propagate(i,i-nx);peak=max(peak,r[i])}
  for(let i=size-1-nx;i>=0;i--)propagate(i,i+nx);
  function above(x,z,exact=false){
    const a=(x-start)*unit,b=(z+5)*unit;
    if(a<0||b<0||a>=nx-1||b>=nz-1)return 0;
    if(exact)return max(0,crust[Math.round(b)*nx+Math.round(a)]);
    const u=floor(a),v=floor(b),idx=v*nx+u;
    return max(0,mix(mix(r[idx],r[idx+1],a-u),mix(r[idx+nx],r[idx+nx+1],a-u),b-v))
  }
  return {above,peak}
}

// Smooth umbrae under the shells are visible even when a contact point
// lies outside the camera frustum. Bake them in local coordinates once.
function umbrella(soil,pods){
  const nx=soil.lean?174:318,nz=5*nx/3,step=6/nx;
  const map=new Uint8Array(nx*nz);map.fill(255);
  for(const p of pods){
    const radius=p.b*1.384;
    const margin=p.a+radius*2.34;
    const i0=max(0,floor((p.x-2.6-margin)/step)),i1=min(nx-1,floor((p.x-2.6+margin)/step));
    const j0=max(0,floor((p.z+5-margin)/step)),j1=min(nz-1,floor((p.z+5+margin)/step));
    const f=max(0,(p.y-p.ground-p.b)/radius);
    const opacity=.834/(1+f*f*.916);
    for(let i=i0;i<=i1;i++){
      const x=2.6+(i+.5)*step-p.x;
      for(let j=j0;j<=j1;j++){
        const z=-5+(j+.5)*step-p.z;
        const d=clip(x*p.u+z*p.v,-p.s*.827,p.s*.827);
        const u=(x-d*p.u)/radius,v=(z-d*p.v)/radius;
        const shadow=opacity*exp(-1.137*(u*u+v*v));
        const idx=i+j*nx;
        map[idx]=max(19,Math.round(map[idx]*(1-shadow)))
      }
    }
  }
  const tex=soil.common.pocket.value;
  tex.image={data:map,width:nx,height:nz};
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;tex.needsUpdate=true
}
function parchment(pods){
  const v=vec();
  for(const who of pods){
    const {color,position}=who.mesh.geometry.attributes;
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i).applyMatrix4(who.root.matrixWorld);
      const h=(v.y-who.ground)/who.b;
      let transmittance=mix(.29,1,smooth(-.074,.813,h));
      for(const other of pods){
        if(other===who)continue;
        const x=v.x-other.x,y=v.y-other.y,z=v.z-other.z;
        const d=clip(x*other.u+z*other.v,-other.s,other.s);
        const u=(x-other.u*d)/other.b,w=(z-other.v*d)/other.b;
        const hh=y/other.b;
        const delta=max(0,sqrt(u*u+w*w+hh*hh)-.927);
        transmittance*=1-.821*exp(-delta*2.475)
      }
      const l=max(.094,transmittance);
      color.setXYZ(i,color.getX(i)*l**.848,color.getY(i)*l,color.getZ(i)*l**1.087)
    }
  }
}
export function settle(soil,pods){
  if(!pods.length)return {above:()=>0,peak:0};
  const surface=bed(soil,pods);
  umbrella(soil,pods);parchment(pods);
  return surface
}
