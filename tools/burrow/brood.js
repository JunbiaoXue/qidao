import * as T from 'three';
import {
  vec,group,sheet,mesh,rgb,oval,cable,body,fuse,outward,cross,plus,diff,random,
  sat,clip,smooth,pow,cos,sin,sqrt,abs,mix,max,min,PI,TAU
} from './form.js';
import {Down} from './velvet.js';
import {noise} from './earth.js';

// All models in this file live in a unit box. X runs along the long axis
// of the egg or cocoon, and points out of the bend in a curled larva.
// The outer layer remains depth-writing. The inner volume is painted in the
// body frame so a grazing ray sees a milky rim, never a glass bubble.
const wax=/* glsl */ `
  float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.723);
  vec3 pearl=vec3(1.,.849,.615);
  vec3 core=diffuseColor.rgb;
  outgoingLight=mix(outgoingLight,outgoingLight*.86+pearl*(.046+.186*core.x),edge);
  outgoingLight+=core*vec3(.097,.059,.027);
`;
function translucent(m){
  const shell=new T.MeshStandardMaterial({roughness:.203,bumpMap:m.pores,bumpScale:.00284,vertexColors:true});
  shell.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',wax+'\n#include <opaque_fragment>')
  };
  shell.customProgramCacheKey=()=> 'burrow-wax-01';
  return shell
}
function veil(lean){
  const size=lean?256:512,cv=document.createElement('canvas');
  cv.width=cv.height=size;
  const c=cv.getContext('2d'),r=random(1613);
  c.scale(size/512,size/512);c.fillStyle='#c8c8c8';c.fillRect(0,0,512,512);
  // A torus of short threads. Adjacent fibres need not be parallel.
  for(let i=0;i<8271;i++){
    const x=r()*512,y=r()*512,b=r()*TAU,a=29+r()*79,d=r()*11-5;
    const dx=cos(b)*a,dy=sin(b)*a;
    const tone=r()>.284?247:44;
    c.lineWidth=.47+r()*.997;c.strokeStyle='rgba('+[tone,tone,tone,.071+r()*.19].join(',')+')';
    c.beginPath();
    for(const u of [x,x<256?x+512:x-512])for(const v of [y,y<256?y+512:y-512]){
      if(u< -126||u>638||v< -126||v>638)continue;
      c.moveTo(u,v);c.quadraticCurveTo(u+dx*.478-d*sin(b),v+dy*.478+d*cos(b),u+dx,v+dy)
    }
    c.stroke()
  }
  const tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
  return new T.MeshStandardMaterial({color:0xfff7eb,bumpMap:tex,vertexColors:true,
    map:tex,bumpScale:.00836,roughness:.724})
}
export function dressings(m){
  const stock={...m};
  Object.defineProperties(stock,{
    wax:{get(){return this._wax??=translucent(m)}},
    fibres:{get(){return this._fibres??=veil(m.lean)}}
  });
  return stock
}
function egg(parent,m,a){
  const k=clip(a.progress,0,1),r=random(916*a.id+115);
  const shift=r()*5;
  const mid=rgb(0xe6cb9f),lip=rgb(0xfceac7),centre=rgb(0xb05b1e);
  const film=rgb(0xe4c294);
  function surface(u,v){
    const th=PI*u,x=-cos(th),q=TAU*v;
    const y=sin(th)*(.981+.094*x-.024*cos(3*q+.3)*sin(th));
    return vec(x,.091*x*x+y*cos(q),.09*x*x+y*sin(q))
  }
  const n=m.lean?19:37,h=m.lean?22:42;
  const cover=sheet(n,h,surface,{close:true,tint:(u,v,p)=>{
    const b=p.x+.3,bias=.087+.697*k;
    const curve=.42-.69*b*b-.27*b+.104*sin(b*4+k*3);
    const band=smooth(.76,.12,abs(p.y-curve))*smooth(-1,-.779,p.x)*smooth(.897,.49,p.x);
    const mottled=noise(p.y*5+shift,p.x*9+p.z*.8);
    const c=mid.clone().lerp(lip,smooth(-.8,.873,p.y));
    c.lerp(film,smooth(-.96,-.51,-p.x)*.411);
    c.lerp(centre,bias*band*(1+.18*cos(u*TAU*8.7-.56*p.y)+.051*mottled));
    return c.multiplyScalar(.693+.023*p.y+.108*mottled)
  }});
  mesh(parent,cover,m.wax);
  return null
}
function cocoon(parent,m,a){
  const k=a.progress,r=random(a.id*1697+74);
  const cap=rgb(0x62381e),inner=rgb(0xa47850),fibre=rgb(0xdeb87c),pale=rgb(0xf4d6a5);
  const val=.716+r()*.245,q=4*r(),l=TAU*r();
  const wrap=body(parent,m.fibres,[[-1,0,.002,.002],[-.988,.013,.165,.163],
    [-.902,.023,.555,.56],[-.715,.006,.921,.889],[-.467,0,.978,.979],
    [-.228,.056,.928,.946],[.096,.018,.93,.933],[.287,.016,1,.98],
    [.524,.045,.966,.956],[.738,.061,.88,.859],[.921,.116,.536,.565],
    [.985,.166,.211,.268],[1,.177,.001,.001]],{
    n:m.lean?28:69,m:m.lean?22:52,
    finish:(p,u,b,cy,cz)=>{
      const w=ripple(p,u,q)*.043;
      p.y+=w*cy;p.z+=w*cz+.145*u*(u-.5);
      return p
    },
    tint:(u,v,p)=>{
      const tone=smooth(.826,.971,-p.x+.036*cos(5*v*TAU+l)+p.y*.082);
      const c=fibre.clone().lerp(pale,.4+.232*p.y);
      const mark=smooth(-.9,-.558,p.x)*smooth(.91,.511,p.x);
      const warmth=.556+.396*smooth(.33,.91,k);
      c.lerp(inner,mark*warmth*(.31+.221*cos(p.x*7+p.y*.76)));
      c.lerp(cap,tone*val);
      return c.multiplyScalar(.739+.11*p.y+.136*ripple(p,u,q))
    },
    tex:(u,v)=>[1.73*u+.01*l,2*v]
  });
  const down=new Down(4414+a.id,m.lean);
  down.coat(wrap,565,.079,{size:.92,guard:.011,scatter:4,lift:.37,light:0xfce8c8,dark:0x9c6934});
  for(let i=0;i<(m.lean?12:49);i++){
    const t0=.142+.71*r(),v0=r(),u=(r()-.5)*.171,v=(r()-.5)*.183;
    const points=[];
    for(let j=0;j<7;j++){
      const h=j/6,p=wrap.surface(t0+u*h,v0+v*h);
      const n=outward(wrap.surface,t0+u*h,v0+v*h).n;
      points.push(plus(p,n,-.011+.047*sin(h*PI)))
    }
    cable(parent,m.silk,points,.0027+r()*.0038,7,4,{shadow:false})
  }
  down.mount(parent,m.bristle);fuse(parent);
  return null
}
function ripple(p,u,q){
  return noise(3*p.x+p.z*4,5*p.y+q)+.47*noise(p.x*12+q,p.z*9-p.y*11)
}

// The pleats, mouth and two rows of sparse bristles follow a single spine.
// A morph target contains a small, independent contraction for this individual.
function grub(parent,m,a){
  const r=random(191*a.id+121),offset=r()*15.72;
  const k=sat(a.progress),turn=.184+.816*sqrt(k);
  const milk=rgb(0xefd097),top=rgb(0xffedd3),amber=rgb(0xb05027),brown=rgb(0x724329);
  const omega=11.67*TAU;
  const n=m.lean?68:119,h=m.lean?16:32;
  function spine(u,b){
    const t=u*1.042-.021,phi=.44+2.918*t;
    const x0=-.925+1.815*t;
    const x=mix(x0,-.781*cos(phi)-.046,turn);
    const y=mix(-.103+.195*cos(4.439*t+.623),1.083-1.331*sin(.751+2.214*t),turn);
    const curl=.174*smooth(.49,1,t);
    return vec(x-.102*b*curl*7,y+b*(curl-.045*sin(PI*t)),.154*sin(3.228*t+.197)+.046*b*t)
  }
  function crease(u){
    return smooth(-.034,-.976,cos(u*omega-1.64+.407*sin(16.27*u)+.483*cos(4.13*u)))
  }
  function rings(pressure){
    let previous=-1,p,w,j,d;
    return (u,v)=>{
      if(previous!==u){
        previous=u;
        p=spine(u,pressure);const t=diff(spine(u+.001,pressure),spine(u-.001,pressure)).normalize();
        const ratio=.492+.109*turn;
        t.x/=ratio;t.normalize();
        const localZ=vec(0,0,1);
        w=cross(localZ,t).normalize();j=cross(t,w).normalize();
        w.x*=ratio;j.x*=ratio;
        const pole=min(1,u/.139,(1-u)/.09);
        const pleat=crease(u);
        const girth=.91+.158*sin(PI*u)-.4*smooth(.514,.954,u);
        d=sin(PI*.5*pole**.656)*girth*(1-.041*pleat+.015*cos(u*omega-1.055)+.043*sin(5.85*PI*u))*(1+pressure*.017)
      }
      const b=v*TAU;
      return plus(plus(p,w,cos(b)*d*.708),j,sin(b)*d*.906)
    }
  }
  const skin=rings(0),pinch=rings(1);
  function fold(u,v,p){
    const depth=crease(u);
    const phase=cos(TAU*v);
    const shaft=smooth(.794,.122,abs(phase+.136*sin(PI*u*1.326)))*smooth(.064,.183,u)*smooth(.974,.795,u);
    const cloud=noise(p.x*18+p.z*4+offset,p.y*7);
    const c=milk.clone().lerp(top,.252+.302*phase);
    c.lerp(amber,(.049+.622*shaft*(.707+.293*k))*(1+.13*cloud));
    c.lerp(brown,depth*.213);
    return c.multiplyScalar(.666+.124*cloud+.087*phase-.037*depth)
  }
  const g=sheet(n,h,skin,{close:true,tint:fold});
  const target=sheet(n,h,pinch,{close:true});
  g.morphAttributes.position=[target.attributes.position];
  g.morphAttributes.normal=[target.attributes.normal];
  const trunk=mesh(parent,g,m.wax);
  const down=new Down(888+a.id,m.lean),down1=new Down(888+a.id,m.lean);
  const fuzz={guard:.169,light:0xfff1d2,dark:0xac7134,scatter:1.497,bend:.183,lift:.941,size:1.792};
  down.coat({surface:skin},121,.11,fuzz);
  down1.coat({surface:pinch},121,.11,fuzz);
  const bristles=down.mount(parent,m.bristle);
  if(bristles){
    bristles.geometry.morphAttributes.position=[new T.Float32BufferAttribute(down1.p,3)];
    bristles.updateMorphTargets()
  }
  // An amber oral capsule and short, opposed feeding hooks.
  const head=group(parent);
  oval(head,m.silk,.014,.056,0,.157,.313,.399,0,17);
  oval(head,m.matte,-.069,.23,0,.084,.177,.214,.117,14);
  for(const s of [-1,1]){
    cable(head,m.radicle,[[-.045,.34,.217*s],[-.117,.388,.195*s],[-.158,.375,.133*s],[-.187,.304,.053*s]],
      t=>.067*(1-t)**.737+.002,7,7);
    oval(head,m.silk,-.071,.353,.189*s,.065,.104,.082,.183,9)
  }
  fuse(head);
  const rest=skin(.977,.013),close=pinch(.977,.013);
  const hz=.723+r()*.819;
  function twitch(t,strength=1){
    const ph=t*hz+offset;
    const q=pow(.5+.5*sin(ph),4)*(.4+.6*pow(.5+.5*sin(ph*.683),2))*strength;
    trunk.morphTargetInfluences[0]=q;
    if(bristles)bristles.morphTargetInfluences[0]=q;
    head.position.copy(rest).lerp(close,q);head.position.y+=.068;
    head.rotation.set(.081*cos(ph),.069*sin(ph*1.427),.65*turn-.723+.093*q)
  }
  twitch(0);
  return twitch
}
export function stage(parent,m,item){
  return (item.stage==='pupa'?cocoon:item.stage==='larva'?grub:egg)(parent,m,item)
}
