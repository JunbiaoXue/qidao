import * as T from 'three';
import {vec,rgb,sin,cos,mix,max,min,clip,abs,floor,PI,TAU,smooth,pulse,group,mesh,oval,sheet,plus,random,fuse} from '../burrow/form.js';
import {Down} from '../burrow/velvet.js';

// A10 at the tail to T1 at the head. Stream a continuous folded cuticle
// through the 13 moving frames, rather than putting a row of balls on a line.
const radii=[.136,.153,.179,.197,.207,.218,.221,.215,.209,.212,.211,.207,.2];
const delta=(j,x)=>radii[clip(j+x,0,12)];
const radius=u=>{
  const k=floor(u),a=smooth(k,k+1,u);
  return mix(delta(k,0),delta(k,1),a)
};
const crease=(u,a)=>{
  const local=u+.016*cos(4*a+2.3*u)+.021*sin(a*1.76+4.172*u)+.038*cos(a);
  const g=abs(local-Math.round(local));
  const fold=1-.123*smooth(.297,.496,g);
  const kink=1+.029*sin(23.73*local+sin(a*4))+.011*cos(59*local+sin(6*a+4*u));
  const belly=1-.069*smooth(.532,.981,-cos(a))+.014*sin(a*5+u*PI);
  return fold*belly*kink
};
function wall(u,a){
  const taper=Math.sqrt(max(.000001,1-(min(0,u+.147)/.453)**2-(max(0,u-12.148)/.452)**2));
  const rad=radius(u)*crease(u,a)*taper;
  return vec(0,cos(a)*rad,sin(a)*rad*.961)
}
function veil(t,a){
  const p=cos(a)+.017*cos(5.314*t)+.026*sin(t*5.33+3.19*a);
  const base=rgb(0x386332).lerp(rgb(0x99c12b),smooth(-.67,.924,p));
  base.lerp(rgb(0xd2de54),.41*pulse(.461,.8,.863,.947,p));
  base.lerp(rgb(0xfce681),.964*pulse(-.203,-.13,-.054,.049,p));
  base.lerp(rgb(0x383d17),.59*pulse(-.258,-.194,-.148,-.113,p));
  base.lerp(rgb(0xa5bc4a),.727*smooth(.423,.897,-p));
  base.lerp(rgb(0xe6fa87),.531*smooth(.961,.999,p));
  base.lerp(rgb(0x4d8016),.57*pulse(11.496,11.81,12.31,12.56,t)*smooth(.27,.72,p));
  const shade=.731+.231*smooth(.876,1.,crease(t,a))+.083*cos(5.79*t+sin(3*a));
  return base.multiplyScalar(shade)
}
function parchment(lean){
  const face=document.createElement('canvas');
  const w=lean?1024:2048,h=lean?448:896;
  face.width=w;face.height=h;
  const c=face.getContext('2d'),r=random(77623);
  c.fillStyle='#fcfff1';c.fillRect(0,0,w,h);
  c.scale(w/2048,h/896);
  const dot=(u,v,a,b,ink,angle=0)=>{
    c.fillStyle=ink;c.beginPath();c.ellipse(u,v,a,b,angle,0,TAU);c.fill()
  };
  for(let i=0;i<26054;i++){
    const u=r()*2048,v=r()*896,s=.41+r()**2*3.76;
    dot(u,v,s*.826,s,i%4?'#24451f38':'#fffff0bd')
  }
  for(let i=0;i<552;i++){
    const u=r()*2024+12,v=90+r()*708;
    const s=r()**1.63*9+.79;
    dot(u,v,s*1.481,s*1.612,'#faf77861');
    dot(u,v,s*.721,s,i%5?'#204b227e':'#202a0eda')
  }
  for(let j=0;j<13;j++)for(const s of [-1,1]){
    const u=2048*(j+.61)/13.2;
    for(let i=0;i<8;i++){
      const v=s*(.47+.198*i)*896/TAU+(s===1?0:896);
      const x=u+72+12.3*sin(v*.053+u*.12);
      const size=4+r()*4.1;
      dot(x,v,size,32,'#40552736',.093*s);dot(x+size,v,1.6,23,'#faffe77b',.116*s)
    }
  }
  const map=new T.CanvasTexture(face);map.flipY=false;
  map.colorSpace=T.SRGBColorSpace;map.wrapT=T.RepeatWrapping;map.anisotropy=4;
  return map
}
function wrap(t){
  // Keep the two ends closed while allowing the middle rings to compress.
  const q=t*13.2-.6;
  return {i:clip(floor(q),0,11),u:q}
}
export function mantle(parent,m,lean){
  const map=parchment(lean);
  const skin=new T.MeshStandardMaterial({map,roughness:.533,vertexColors:true,bumpMap:map,bumpScale:.00119,side:T.DoubleSide});
  skin.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float thin=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight+=diffuseColor.rgb*(.054+thin*.316)*vec3(1.082,1.063,.866);
      #include <opaque_fragment>
    `)
  };
  skin.customProgramCacheKey=()=> 'bough-soft';
  const count=lean?196:298,sides=lean?44:72;
  const geo=sheet(count,sides,(u,v)=>{
    const p=wall(wrap(u).u,v*TAU);p.x=u*2.975;return p
  },{tint:(u,v)=>veil(wrap(u).u,TAU*v),close:true});
  const skinMesh=mesh(parent,geo,skin);
  skinMesh.frustumCulled=false;
  const pos=geo.attributes.position,norm=geo.attributes.normal,staticPos=pos.array.slice();
  const stride=sides+1;
  pos.setUsage(T.DynamicDrawUsage);norm.setUsage(T.DynamicDrawUsage);
  const axes=new T.Quaternion(),v=vec(),k0=vec(),k1=vec(),n=vec();
  const put=(a,i)=>a.fromBufferAttribute(norm,i);
  function drape(rings){
    for(let j=0;j<=count;j++){
      const {u,i}=wrap(j/count),t=u-i;
      const a=rings[i],b=rings[i+1];
      k0.copy(a.position).lerp(b.position,t);
      axes.copy(a.quaternion).slerp(b.quaternion,clip(t,0,1));
      const flex=mix(a.scale.y,b.scale.y,t);
      for(let k=0;k<=sides;k++){
        const p=j*stride+k,q=p*3;
        v.set(0,staticPos[q+1]*flex,staticPos[q+2]*flex).applyQuaternion(axes).add(k0);
        pos.setXYZ(p,v.x,v.y,v.z)
      }
    }
    pos.needsUpdate=true;geo.computeVertexNormals();
    for(let j=0;j<=count;j++){
      const a=j*stride,b=a+sides;
      n.copy(put(k0,a)).add(put(k1,b)).normalize();
      norm.setXYZ(a,n.x,n.y,n.z);norm.setXYZ(b,n.x,n.y,n.z)
    }
    norm.needsUpdate=true;geo.boundingSphere=null;geo.boundingBox=null
  }
  const rings=[],R=random(1198);
  const lip=new T.MeshStandardMaterial({roughness:.743,vertexColors:true,side:T.DoubleSide});
  // A slit set in a slight sclerotised rim, with fine radial furrows.
  // Keep it recessed and matte even in very low evening light.
  const rim=sheet(lean?12:18,lean?24:36,(u,v)=>{
    const a=TAU*v,f=u*(1+.037*cos(3*a)+.022*cos(7*a));
    const buckle=.00117*cos(19*a)*pulse(.2,.44,.633,.914,u);
    const h=.0024+.0031*smooth(.17,.369,u)+.0011*smooth(.662,.78,u)
      -.0121*smooth(.756,1,u)+buckle;
    const horizontal=.0127*(.214+.793*u)*u;
    return vec(cos(a)*horizontal*f/Math.max(.006,u),.0187*f*sin(a),h)
  },{close:true,flip:true,tint:(u,v)=>{
      const pit=rgb(0x140f06).lerp(rgb(0x452310),smooth(.131,.317,u));
      pit.lerp(rgb(0xc79650),.544*smooth(.407,.732,u));
      pit.lerp(rgb(0xede293),.895*pulse(.618,.743,.831,.949,u));
      return pit.lerp(rgb(0x789339),smooth(.816,.996,u)).multiplyScalar(.927+.138*cos(v*TAU*15+u))
  }});
  for(let j=0;j<=12;j++){
    const rib=group(parent);
    rib.userData.segment=j>=10?'T'+(13-j):'A'+(10-j);
    const down=new Down(1451+j,lean);
    for(const side of [-1,1]){
      // A small slit in an oval rim only on T1 and A1..A8.
      if(j===12||j>=2&&j<=9){
        const slot=group(rib),a=side*(1.449+.041*sin(j*2.617)),p=wall(j,a);
        slot.position.copy(p);slot.rotation.x=-side*.15;slot.userData.part='spiracle';
        slot.rotation.z=-.181+.053*cos(1.741*j);
        const lobe=mesh(slot,rim,lip);
        lobe.scale.set(1,1,side);
        lobe.position.z=side*.00074;
      }
      for(let i=0;i<7;i++){
        const a=side*(.339+i*.3+R()*.21),u=j+(R()-.5)*.54;
        const p=wall(u,a);p.x=(u-j)*.219;
        const base=p.clone().normalize();
        const thick=i===1||i===3||i===6;
        if(thick){
          const q=plus(p,base,-.0044);
          oval(rib,m.olive,q.x,q.y,q.z,.009,.009,.009,0,10);
          const r=plus(p,base,.0001);
          oval(rib,m.bark,r.x,r.y,r.z,.0049,.0049,.0049,0,10)
        }
        const direction=plus(base,vec((j<6?-.581:.51)+.46*(R()-.5),.096,0)).normalize();
        down.strand(plus(p,base,-.0097),direction,base,.064+R()*.081,
          thick?.00125:.00086,rgb(thick?0x9a7841:0xe5df92),.27,lean)
      }
    }
    down.mount(rib,m.hair);
    fuse(rib);rings.push(rib)
  }
  return {skinMesh,rings,drape,radii}
}
