import * as T from 'three';
import {vec,group,rgb,sin,cos,PI,TAU,mix,sat,clip,sqrt,smooth,random,abs,floor,min,max,hypot} from './form.js';
import {noise,fine} from './earth.js';

// Damp crumbs, long flat fragments of quartz, round pellets and fine, loose
// particles all share six small meshes. The surface normals and cavity
// shadows of larger aggregates are baked into each faceted template.
function stone(detail,index){
  const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position;
  const vertex=vec(),color=[];
  const r=random(44+index),x=r()*50,y=r()*50,z=r()*20;
  for(let i=0;i<p.count;i++){
    vertex.fromBufferAttribute(p,i);
    const {x:a,y:b,z:c}=vertex;
    const v=noise(x+a*1.777+c*.75,y+b*1.16-a*.7);
    const d=noise(x+1.44*c+2.61*b,z+a*2.59-c*.838);
    const q=noise(a+3.5*c,z+b*5.63);
    const size=1+.226*v+.17*d+.067*q;
    const value=.802+.34*v+.25*d+.1*q;
    color.push(value,value*(1-.09*q),value*(1-.17*q));
    vertex.multiplyScalar(size);
    vertex.x+=.096*b;vertex.y-=.047*c;
    p.setXYZ(i,vertex.x,vertex.y,vertex.z)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(color,3));
  g.computeVertexNormals();return g
}
export class Placer{
  constructor(root,material,geos){
    this.root=root;this.material=material;this.geos=geos;this.holder=new T.Object3D();
    this.bins=geos.map(()=>[])
  }
  add(i,pos,c,w,h,d,rx,ry,rz,shadow=false){
    const o=this.holder;
    o.position.copy(pos);o.scale.set(w,h,d);
    o.rotation.set(rx,ry,rz,'YXZ');
    o.updateMatrix();
    this.bins[i].push({mat:o.matrix.clone(),c,shadow})
  }
  finish(){
    for(let i=0;i<this.geos.length;i++){
      const pool=this.bins[i];if(!pool.length)continue;
      const im=new T.InstancedMesh(this.geos[i],this.material,pool.length);
      for(let j=0;j<pool.length;j++){
        im.setMatrixAt(j,pool[j].mat);im.setColorAt(j,pool[j].c)
      }
      im.castShadow=pool.some(p=>p.shadow);
      im.receiveShadow=true;this.root.add(im)
    }
  }
}
export function gravel(scene,soil){
  const {seed,lean,damp,scallop,tex,tint,height}=soil;
  const rng=random(seed-441),r=()=>rng()-.5;
  const fineMat=soil.material({vertexColors:true,roughness:.809,flatShading:true});
  const heavy=soil.material({vertexColors:true,bumpMap:tex,bumpScale:.018,map:tex,roughness:.881});
  const sands=[stone(0,1),stone(0,26),stone(0,87)];
  const pebbles=[stone(1,64),stone(2,2),stone(2,11),stone(3,27)];
  const quartz=rgb(0xf1d396),rust=rgb(0xa74519),clay=rgb(0x64371e),iron=rgb(0x3c261b),opal=rgb(0xa49482);
  const stoneTint=(p,c,m=1)=>{
    const f=rng();
    return c.clone().lerp(f<.016?quartz:f<.067?rust:f<.113?opal:f<.374?iron:f<.737?clay:tint(p),
      .18+.63*rng()**.66).multiplyScalar((.49+.91*rng())*m)
  };
  const bank=group(scene);
  const grav=new Placer(bank,heavy,pebbles),grit=new Placer(bank,fineMat,sands);
  const scale=lean?.487:1;
  const hue=(x,z,scale)=>{
    const p=vec(x,height(x,z),z);const c=stoneTint(p,tint(p),scale);
    return {p,c}
  };
  function scatter(x,z,size,s){
    const {p,c}=hue(x,z,s);
    const w=size*(.717+rng()),h=size*(.314+.672*rng()),d=size*(.49+.71*rng());
    p.y+=h*(.217+.46*rng());
    const small=size<.093;
    const idx=small?floor(rng()*3):size<.239?0:size<.441?1:2;
    const roll=TAU*rng();
    (small?grit:grav).add(idx,p,c,w,h,d,r()*.541,roll,r()*.586,!small);
    if(size>.15)for(let j=0;j<(lean?4:9);j++){
      const a=rng()*TAU,u=x+cos(a)*size*(.41+rng()),v=z+sin(a)*size*(.41+rng());
      const q=vec(u,height(u,v),v);const b=size*(.112+.343*rng());
      q.y+=b*.193;
      grit.add(floor(rng()*3),q,stoneTint(q,c),b,b*(.48+.881*rng()),b*.872,r(),rng()*TAU,r())
    }
  }
  // Keep litter away from the queen's tarsi and the visible clutch. Small
  // crumbs still extend all the way underneath the body.
  function room(x,z){
    const d=hypot((x+.49)/5.23,z/3.42);
    return (1-soil.aisle(x,z))*smooth(.853,1.42,d)*smooth(.721,1.32,hypot((x-4.319)*.48,z*.427))
  }
  for(let i=0;i<7639*scale;i++){
    const x=r()*18.614,z=r()*14.28;
    const g=room(x,z);
    const b=(.008+.058*rng()**3)*(.61+g*1.64);
    scatter(x,z,b,.927)
  }
  for(let i=0;i<428*scale;i++){
    const x=r()*18.417,z=r()*14.39,k=room(x,z);
    if(k<.07)continue;
    scatter(x,z,k*(.061+.386*rng()**2),.98)
  }
  for(let i=0;i<275*scale;i++){
    const a=rng()*TAU,z=sin(a)*(5.81+rng()*2.08),x=cos(a)*(7.393+rng()*2.659);
    scatter(x,z,(.11+rng()**2*.61)*(1-.947*soil.aisle(x,z)),1.02)
  }
  grav.finish();grit.finish();

  // A scalloped inner wall is exposed in wedges. The lens can look in from
  // any side of the cut without a foreground clod popping through the queen.
  const sections=[],count=19;
  for(let i=0;i<count;i++){
    const n=group(scene),a=(i+.5)*TAU/count;
    const cc=new Placer(n,heavy,pebbles),dd=new Placer(n,fineMat,sands);
    sections.push({n,x:cos(a),z:sin(a)});
    for(let j=0;j<Math.ceil(scale*66);j++){
      const angle=a+r()*TAU/count,h=rng()*.741;
      const p=scallop(angle,h);
      const b=.153+.664*rng()**1.34;
      p.x+=cos(angle)*b*.209;p.z+=sin(angle)*b*.24;
      const c=stoneTint(p,tint(p),.952);
      cc.add(b<.25?0:b<.49?1:b<.72?2:3,p,c,b*1.24,b*(.607+.594*rng()),b,r()*1.31,rng()*TAU,r());
      for(let k=0;k<(lean?1:4);k++){
        const q=p.clone().add(vec(r()*b*1.23,r()*b*1.272,r()*b*1.23));
        const l=b*(.073+.448*rng());
        q.x-=cos(angle)*b*.693;
        q.z-=sin(angle)*b*.693;
        dd.add(floor(rng()*3),q,stoneTint(q,c),l,l*.764,l*1.14,r(),rng()*TAU,r())
      }
    }
    cc.finish();dd.finish()
  }
  return (eye,to)=>{
    const x=eye.x-to.x,z=eye.z-to.z;
    const l=max(.002,hypot(x,z));
    for(const p of sections)p.n.visible=p.x*x+p.z*z<l*.57
  }
}
