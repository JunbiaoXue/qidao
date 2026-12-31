import * as T from 'three';
import {sin,cos,mix,smooth,clip,pulse,TAU,PI,rgb,max,min,vec,group,cable,body,oval,direct,mesh,profile,sheet,random,plus,diff,cross,lerp,fuse} from '../burrow/form.js';
import {Down} from '../burrow/velvet.js';
import {fromX} from './lamina.js';
import {mantle} from './skin.js';

function folds(){
  const canvas=document.createElement('canvas');canvas.width=384;canvas.height=352;
  const c=canvas.getContext('2d'),noise=random(7854);
  c.fillStyle='#fffaea';c.fillRect(0,0,384,352);
  for(let j=0;j<2917;j++){
    const x=noise()*384,y=noise()*352,r=.19+noise()**4*2.96;
    c.fillStyle=j%4?'#622c0725':'#f5fcc1da';
    c.beginPath();c.ellipse(x,y,r*.57,r*1.34,noise()*.312,0,TAU);c.fill()
  }
  for(let j=0;j<9;j++){
    const i=14+41*j+noise()*8;
    for(let s=0;s<3;s++){
      const offset=[0,-3,4][s];
      c.lineWidth=[4,1.18,2.67][s];c.strokeStyle=['#5a390d2a','#63501556','#fdffdec9'][s];
      c.beginPath();
      for(let y=0;y<=352;y+=2)c.lineTo(i+offset+3.13*sin(j*3+y*TAU/176)+1.21*cos(y*TAU/44+j),y);
      c.stroke()
    }
  }
  const map=new T.CanvasTexture(canvas);
  map.flipY=false;map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;
  return map
}
function tones(){
  const texture=folds();
  const dye=(color,roughness=.547)=>new T.MeshStandardMaterial({color,roughness});
  return {
    black:dye(0x120b07,.192),amber:dye(0xaf5819,.263),chestnut:dye(0x7b3713,.336),
    olive:dye(0x6e851c),moss:dye(0x5b812a),wheat:dye(0xe8e297,.427),bark:dye(0x48210e,.381),
    ochre:dye(0xe0af4e,.457),ivory:dye(0xe4ce75,.631),cream:dye(0xdce17c,.574),
    pad:new T.MeshStandardMaterial({vertexColors:true,roughness:.638,map:texture,bumpMap:texture,bumpScale:.000683}),
    chest:new T.MeshStandardMaterial({vertexColors:true,roughness:.426,map:texture,bumpMap:texture,bumpScale:.000336}),
    hair:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.476,shadowSide:T.FrontSide})
  }
}
const lip=vec(.237,-.204,0);
function skull(root,m,lean){
  const casing=group(root),R=random(38382),beard=new Down(1314);
  casing.userData.part='head';
  const mottles=document.createElement('canvas');
  mottles.width=512;mottles.height=896;
  const c=mottles.getContext('2d');c.fillStyle='#f9eed9';c.fillRect(0,0,512,896);
  for(let j=0;j<9921;j++){
    const x=512*R(),y=896*R(),r=j<91?1.5+R()*11:.5+R()**3*4;
    c.fillStyle=j<91?'#5e1f0953':j%3?'#3b190e32':'#fffbed66';
    c.beginPath();c.ellipse(x,y,r*.76,r,R(),0,TAU);c.fill()
  }
  const pores=new T.CanvasTexture(mottles);
  pores.flipY=false;pores.colorSpace=T.SRGBColorSpace;pores.anisotropy=4;
  const shell=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.344,map:pores,bumpMap:pores,bumpScale:.000688});
  const pupil=group(casing);pupil.userData.part='stemmata';
  oval(casing,m.chestnut,-.021,.016,0,.164,.171,.166,0,42);
  const mandibles=[];
  for(const s of [-1,1]){
    const cheek=group(casing);
    cheek.position.set(.008,0,.072*s);cheek.rotation.x=.21*s;
    const shape=body(cheek,shell,[[-.146,-.026,.034,.026],[-.115,.019,.119,.089],
      [-.071,.027,.157,.117],[.021,.007,.179,.13],[.093,-.011,.154,.114],
      [.136,-.032,.106,.091],[.155,-.052,.06,.057],[.161,-.044,.004,.005]],{
      n:lean?29:54,m:lean?42:66,tint:(u,v)=>{
        const f=cos(v*TAU)*.413+.43+.097*sin(u*41)*sin(v*59)+.143*R();
        return rgb(0x5d2410).lerp(rgb(0xb65716),smooth(.084,.938,f))
          .lerp(rgb(0xe69a34),.414*pulse(.31,.501,.57,.78,u))
      }
    });
    cheek.updateMatrix();
    const dot=(u,v,rad,bright)=>{
      const p=shape.surface(u,v).applyMatrix4(cheek.matrix);
      const n=p.clone().normalize();
      const q=plus(p,n,-.234*rad);
      oval(pupil,m.bark,q.x,q.y,q.z,rad*1.23,rad*1.23,rad*1.23,0,14);
      const a=plus(p,n,rad*.239);
      oval(pupil,m.black,a.x,a.y,a.z,rad,rad,rad,0,19);
      if(bright){
        const b=plus(a,n,rad*.963);
        oval(pupil,m.ochre,b.x,b.y+.001,b.z,rad*.193,rad*.236,rad*.191,0,9)
      }
    };
    const eyes=[[.425,.308],[.483,.269],[.551,.239],[.619,.242],[.682,.286],[.56,.304]];
    for(const [i,[u,v]] of eyes.entries())dot(u,v*s,i===3?.014:.011,i===2||i===3);
    for(let j=0;j<61;j++){
      const u=.19+R()*.688,v=(.014+.454*R())*s;
      const p=shape.surface(u,v).applyMatrix4(cheek.matrix);
      const n=p.clone().normalize();
      const size=j%7===0?.059:.023;
      const dir=plus(n,vec(.512,.22,.296*s)).normalize();
      beard.strand(plus(p,n,-.0063),dir,n,size*(1+R()*.61),j%7===0?.00164:.000926,rgb(0xbd8f55),.36,!!(j%7));
      if(j%4===1){
        const q=plus(p,n,-.002);
        oval(casing,m.bark,q.x,q.y,q.z,.0052,.0053,.0054,0,9)
      }
    }
    cable(casing,m.ochre,[[.027,.168,.013*s],[.092,.111,.015*s],[.137,.045,.043*s],[.161,-.062,.059*s]],.0062,14,8);
    cable(casing,m.chestnut,[[.115,.041,0],[.159,-.074,.052*s],[.152,-.12,.074*s]],.012,10,8);
    // A short, jointed antenna. These reach past the cheek, not the food.
    const sensor=group(casing);
    sensor.userData.part='feeler';
    const a=vec(.118,-.084,.134*s),b=vec(.164,-.081,.157*s),d=vec(.198,-.114,.174*s);
    profile(sensor,m.ochre,a,b,.021,.014);profile(sensor,m.chestnut,b,d,.014,.007);
    cable(sensor,m.bark,[d,plus(d,vec(.017,-.006,.007*s)),plus(d,vec(.043,-.009,.019*s))],t=>.0046-.0029*t,8,6);
    const jaw=group(casing,.108,-.109,.062*s);jaw.userData.part='jaw';
    body(jaw,m.bark,[[0,0,.036,.037,0],[.052,-.009,.051,.036,0],[.086,-.041,.049,.026,-.019*s],
      [.115,-.071,.023,.022,-.044*s],[.13,-.088,.008,.011,-.056*s]],{n:24,m:24});
    for(let i=0;i<4;i++){
      const a=vec(.095+i*.008,-.054-i*.009,-s*(.033+i*.008));
      profile(jaw,m.black,a,plus(a,vec(.013,-.013,-s*.012)),.011,.0025,1,7)
    }
    fuse(jaw);mandibles.push({s,jaw});
    cable(casing,m.amber,[[.068,-.148,.051*s],[.14,-.154,.091*s],[.172,-.174,.082*s]],t=>.018-t*.011,9,10);
    oval(casing,m.ochre,.172,-.174,.082*s,.013,.012,.011,0,12)
  }
  beard.mount(casing,m.hair);
  oval(casing,m.amber,.12,-.041,0,.062,.067,.056,.14,22);
  oval(casing,m.ochre,.155,-.063,0,.03,.035,.068,.042,22);
  oval(casing,m.chestnut,.157,-.109,0,.058,.029,.067,-.131,24);
  fuse(casing);fuse(pupil);
  function pose(q,point,open){
    casing.quaternion.copy(q);
    casing.position.copy(point).sub(lip.clone().applyQuaternion(q));
    for(const {jaw,s} of mandibles)jaw.rotation.y=-s*(.036+.243*open);
    casing.updateMatrix();
    return {center:casing.position,lip:lip.clone().applyMatrix4(casing.matrix),eyes:vec(.076,.01,-.193).applyMatrix4(casing.matrix)}
  }
  return {pose,casing}
}
function supports(root,m,k,s){
  const front=k>=10,node=group(root);
  node.userData.part=front?'claw':'proleg';
  node.userData.segment=front?'T'+(13-k):'A'+(10-k);
  const upper=group(node),lower=group(node),pad=group(node);
  const a=front?.044:.074,b=front?.032:.061;
  const shin=(parent,mat,r1,r2,pinch=0)=>{
    body(parent,mat,[[0,0,r1*.7,r1*.7],[.11,0,r1,r1],
      [.48,0,(r1+r2)*.5,(r1+r2)*.5],[.69,0,r2-.005*pinch,r2-.005*pinch],
      [.83,0,r2,r2],[1,0,r2*.827,r2*.827]],{n:21,m:18,
        tint:(u,v)=>rgb(pinch?0x973e0c:0x512708).lerp(rgb(pinch?0xda9732:0x974119),.412+.273*cos(TAU*v)+.135*sin(5*u))
          .multiplyScalar(.691+.48*pulse(.012,.143,.658,.994,u)+.096*sin(21*u))});
  };
  let joint,footing;
  if(front){
    shin(upper,m.chest,a,b);
    shin(lower,m.chest,b*.96,.016,1);
    joint=oval(node,m.chestnut,0,0,0,b,b,b,0,15);
    oval(pad,m.ochre,-.015,.022,0,.032,.015,.014,-.558,12);
    cable(pad,m.bark,[[-.022,.018,0],[0,.014,0],[.009,.009,0],[.014,0,0]],u=>.011*(1-.87*u),9)
  }else{
    // A broad unjointed abdominal foot flexes as a curved, wrinkled sleeve.
    const n=29,d=25;
    const geometry=sheet(n,d,(u,v)=>vec(u,cos(TAU*v),sin(TAU*v)),{
      close:true,tint:(u,v)=>rgb(0x4d7117).lerp(rgb(0xcaba46),smooth(.19,.75,u))
        .lerp(rgb(0x82511e),.851*smooth(.739,.965,u)).multiplyScalar(.887+.161*sin(u*29+cos(v*TAU))+.177*cos(v*TAU))
    });
    const foot=mesh(node,geometry,m.pad);foot.frustumCulled=false;
    const pos=geometry.attributes.position,p=vec(),Z=vec(0,0,1);
    pos.setUsage(T.DynamicDrawUsage);
    footing=(hip,knee,heel)=>{
      const first=diff(knee,hip),second=diff(heel,knee);
      for(let i=0;i<=n;i++){
        const t=i/n;
        const axis=lerp(first,second,t).normalize();
        const side=cross(axis,Z).normalize(),deep=cross(axis,side);
        const c=lerp(lerp(hip,knee,t),lerp(knee,heel,t),t);
        const rad=.079-.0437*t+.0031*sin(t*26.8)+.0056*sin(t*6.347);
        for(let j=0;j<=d;j++){
          const a=j/d*TAU,r=rad+.00168*sin(6*a+5*t)+.0014*cos(56*t+sin(3*a));
          p.copy(c).addScaledVector(side,r*cos(a)).addScaledVector(deep,.933*r*sin(a));
          pos.setXYZ(i*(d+1)+j,p.x,p.y,p.z)
        }
      }
      pos.needsUpdate=true;geometry.computeVertexNormals();geometry.boundingSphere=null
    };
    oval(pad,m.ochre,0,.016,0,.047,.017,.041,0,19);
    oval(pad,m.olive,0,.023,0,.039,.026,.038,0,16);
    for(let j=0;j<12;j++){
      const a=j*TAU/12,x=.035*cos(a),z=.033*sin(a);
      cable(pad,m.bark,[[x,.016,z],[x*1.08,.006,z],[x*.796,.002,z]],u=>.0045*(1-u*.88),4,5)
    }
    fuse(pad)
  }
  function pose(c,point,n,up){
    const r=c.scale.y;
    const hip=vec(0,front?-.112:-.091,(front?.117:.092)*s).applyMatrix4(c.matrix);
    const knee=lerp(hip,point,.56).addScaledVector(n,.039+up*.014);
    knee.x+=front?-.038:.003;knee.z+=s*(front?.028:.011);
    const heel=plus(point,n,front?.023:.017);heel.x-=front?.021:0;
    if(front){
      direct(upper,hip,knee);direct(lower,knee,heel);joint.position.copy(knee);
      upper.scale.x=max(.001,hip.distanceTo(knee)+.002);
      lower.scale.x=max(.001,knee.distanceTo(heel)+.004)
    }else footing(hip,knee,heel);
    pad.position.copy(point);pad.quaternion.setFromUnitVectors(vec(0,1,0),n);
    return {k,s,front,hip,knee,point,heel,up,r}
  }
  return {pose}
}

function basis(tangent,up){
  const side=cross(tangent,up).normalize();
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
    cross(up,side).normalize(),up,side))
}
function stemS(k){return .161+k*.0275}
function place(leaf,k){
  const s=stemS(k);
  const outer=.272+.081*sin(k*.388)+.083*sin(k*.643);
  const z=mix(leaf.lip(s,-1)+outer,leaf.lip(.542,-1)+.072,smooth(7,13,k)*.656);
  return vec(leaf.X(s),0,max(leaf.lip(s,-1)+.262,z))
}
const abdomen=[0,4,5,6,7],thorax=[10,11,12];

// A loose fibre at an existing nick bends under the closed jaws, then
// springs back when they release. It cannot make a new notch on a clean
// leaf, or consume an extra leaf when the animation repeats.
function fibre(parent,leaf){
  const n=15,m=6;
  const ink=new T.MeshStandardMaterial({vertexColors:true,roughness:.48,side:T.DoubleSide});
  const shape=sheet(n,m,(u,v)=>vec(u,0,v),{
    tint:(u,v)=>rgb(0x62671f).lerp(rgb(0x9eb62a),smooth(.13,.73,u))
      .lerp(rgb(0xe3cc6e),.678*smooth(.68,.969,u))
      .multiplyScalar(.778+.273*v+.179*sin(3.67*TAU*v+.465*sin(u*6)))
  });
  const strip=mesh(parent,shape,ink);
  strip.frustumCulled=false;strip.userData.part='scar';
  const pos=shape.attributes.position;pos.setUsage(T.DynamicDrawUsage);
  return eat=>{
    const k=eat.chew*(1-.438*eat.jaw);
    const reach=.012+Math.min(.034,eat.p.distanceTo(eat.lip));
    const across=cross(eat.up,vec(0,0,1)).normalize();
    const center=plus(eat.p,eat.up,reach*k+.0062);
    for(let i=0;i<=n;i++){
      const u=i/n,fold=.0032*sin(u*PI);
      const s=eat.s+.0046*(1-u);
      const z=leaf.lip(s,-1)+.011+.047*(1-u);
      const axis=leaf.at(s,z);
      axis.y+=.0016+fold;
      axis.lerp(center,smooth(.023,1,u));
      const width=(.026+.004*sin(18.3*u))*(1-.712*u);
      for(let j=0;j<=m;j++){
        const v=2*j/m-1;
        const pt=plus(axis,across,v*width);
        const lower=leaf.height(fromX(pt.x),pt.z);
        pt.y=Math.max(lower+.0004,pt.y+v*fold+u*v*.0026+.00168*sin(u*PI*2.3+j));
        pos.setXYZ(i*(m+1)+j,pt.x,pt.y,pt.z)
      }
    }
    pos.needsUpdate=true;shape.computeVertexNormals();shape.boundingSphere=null
  }
}
export function diner(root,leaf,lean){
  const base=group(root);base.userData.part='larva';
  const dyes=tones(),shell=mantle(base,dyes,lean),head=skull(base,dyes,lean);
  const {rings,radii}=shell,flex=leaf.scar?fibre(base,leaf):null;
  const marks=rings.map((_,i)=>place(leaf,i));
  for(let j=0;j<5;j++){
    const old=marks.map(p=>p.z);
    for(let i=1;i<12;i++)marks[i].z=max(leaf.lip(stemS(i),-1)+.245,
      .24*old[i-1]+.52*old[i]+.24*old[i+1])
  }
  const pairs=[];
  for(const k of [...abdomen,...thorax]){
    const point=marks[k];
    for(const sign of [-1,1]){
      const x=point.x+(k>=10?.037:k===0?-.062:-.009);
      const z=point.z+(k>=10?.166:.126)*sign;
      pairs.push({k,sign,x,z,...supports(base,dyes,k,sign)})
    }
  }
  // A contact on the changing curved edge, using its own normal. The
  // three-dimensional jaw rotates about that point at the end of a stroke.
  function eating(t){
    const time=t+2.381;
    const phase=time%7.632;
    const chew=pulse(.534,1.52,5.786,6.567,phase);
    const jaw=smooth(-.8,.886,sin(17.13*t+sin(3.04*t)));
    const s=.544+.0028*sin(.981*t)+.0018*cos(2.16*t);
    const z=leaf.lip(s,-1)+.008;
    const p=leaf.at(s,z);
    const n=leaf.normal(s,z,1,.134);
    const up=n.lerp(vec(0,1,0),.612).normalize();
    const target=plus(p,up,(leaf.scar?.011:.019)+chew*.015*jaw+(1-chew)*(.142+.059*sin(t*2.67)));
    const yaw=-.177-.086*sin(.67*t)+.364*(1-chew);
    const forward=vec(cos(yaw),0,sin(yaw));
    const q=basis(forward,up);
    const drop=.316-.178*(1-chew)+.037*cos(8.21*t)-.097*jaw;
    q.multiply(new T.Quaternion().setFromAxisAngle(vec(0,0,1),-drop));
    return {chew,jaw,s,p,up,...head.pose(q,target,.13+jaw*(.21+.617*chew))}
  }
  function pose(t){
    const eat=eating(t),list=[];
    flex?.(eat);
    // Preserve transverse clearance without moving the centre along every
    // microscopic wrinkle. The skin is elastic, while the feet are pinned.
    const last=clip(eat.center.x-.207,marks[12].x-.06,marks[12].x+.06);
    for(let i=0;i<13;i++){
      const wave=sin(t*2.46-i*.531),pulse=cos(t*1.376-i*.271);
      const mark=marks[i],neck=smooth(7,12,i);
      const x=mark.x+.017*wave*(1-neck)+(last-marks[12].x)*neck;
      const s=fromX(x);
      const z=mix(mark.z+.016*cos(t*1.148-i*.299),eat.center.z+.064,neck*.816);
      const r=radii[i],p=vec(x,leaf.height(s,z),z);
      let clearance=p.y+r;
      for(let j=0;j<10;j++){
        const a=j*TAU/10;
        const u=fromX(x+.57*r*cos(a)),v=z+.57*r*sin(a);
        if(leaf.cover(u,v)>0)clearance=max(clearance,leaf.height(u,v)+r*.8217)
      }
      const h=clearance+.056+.026*sin(i*.394)**2+.014*wave+.006*pulse;
      p.y=max(clearance+.042,mix(h,eat.center.y+.091,neck**3*.811));
      const normal=leaf.normal(s,z,1,.219).lerp(vec(0,1,0),.439).normalize();
      list.push({p,normal,floor:clearance+.038})
    }
    for(let j=0;j<8;j++){
      const old=list.map(a=>a.p.clone());
      for(let i=1;i<12;i++){
        const a=list[i];
        const center=lerp(old[i-1],old[i+1],.5);
        a.p.z=mix(a.p.z,center.z,.519);
        a.p.y=max(a.floor,mix(a.p.y,center.y,.481));
        a.normal.lerp(list[i-1].normal,.17).lerp(list[i+1].normal,.17).normalize()
      }
    }
    for(let i=0;i<13;i++){
      const r=rings[i],a=list[i];
      const before=list[max(i-1,0)].p,after=i===12?eat.center:list[i+1].p;
      const tangent=diff(after,before).normalize();
      const side=cross(tangent,a.normal).normalize(),up=cross(side,tangent);
      r.quaternion.copy(basis(tangent,up));
      r.position.copy(a.p);
      const bloat=1+.017*cos(t*2.46-i*.531);
      r.scale.set(1,bloat,bloat);r.updateMatrix()
    }
    shell.drape(rings);
    const feet=[];
    for(const {x,z,sign,k,pose} of pairs){
      const pitch=k>=10?1:.46;
      const phase=(t*1.187-.449*k+(sign<0?1.671:0)+TAU*2)%TAU;
      const lift=smooth(.469,.999,cos(phase))**2;
      const at=fromX(x+.031*lift*(k>=10?1:-1)),low=leaf.lip(at,-1);
      const own=leaf.at(at,max(low+.052,z)),normal=leaf.normal(at,own.z);
      const pad=plus(own,normal,.002+lift*pitch*.045);
      feet.push({...pose(rings[k],pad,normal,lift),normal,own})
    }
    return {eat,feet,head:eat.center.clone(),at:rings[6].position.clone(),
      spiracle:vec(0,.019,-.191).applyMatrix4(rings[7].matrix),eye:eat.eyes,lip:eat.lip,
      tip:rings[0].position.clone()}
  }
  return {base,head,shell,pose,marks}
}
