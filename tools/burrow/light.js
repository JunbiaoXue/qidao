import * as T from 'three';
import {vec,group,rgb,cos,sin,PI,TAU,abs,max,min,smooth,random} from './form.js';

export const lamps={
  honey:{name:'琥珀',key:0xffe4c9,k:2.314,rim:0xffd397,r:2.686,top:0xc3dcff,base:0xcd8651,f:.633,
    env:.723,spot:0x9cbcf9,s:1.22,x:4.13,y:6.161,z:4.105,ev:1.018},
  pearl:{name:'月白',key:0xecf3ff,k:2.671,rim:0x8dd7fc,r:3.791,top:0xc9deff,base:0xc1a894,f:.837,
    env:.72,spot:0xffc394,s:1.48,x:2.399,y:7.151,z:2.63,ev:.97},
  side:{name:'掠光',key:0xffd09e,k:3.511,rim:0xffcc93,r:1.142,top:0x89b9ff,base:0xc88859,f:.504,
    env:.427,spot:0x8badff,s:1.153,x:5.595,y:3.559,z:-1.484,ev:1.11},
  ember:{name:'暗红',key:0xff581c,k:2.699,rim:0xfb3f16,r:6.991,top:0xff9e5c,base:0xda4116,f:.551,
    env:.151,spot:0xf64419,s:3.496,x:-2.934,y:5.71,z:3.437,ev:1.205}
};
export function studio(scene,renderer,lean){
  // A procedural strip light and a pair of soft reflectors. Their shapes
  // are visible on the curved chitin as the lens moves past the insect.
  const panels=[
    [vec(-.39,.86,.21),.704,.103,5.92,0xffefde],
    [vec(.294,.421,-.918),.551,.15,5.5,0xffdab0],
    [vec(-.753,.359,-.586),.116,.319,3.6,0xefecff],
    [vec(.58,.28,.792),.206,.431,1.927,0xe2ebff],
    [vec(.025,.172,1),.137,.224,3.49,0xbadaff],
    [vec(.675,.086,-.691),.078,.216,4.11,0xfdfbe5],
    [vec(-.629,-.184,.811),.131,.171,1.47,0xe38e47]
  ].map(([n,w,h,gain,tone])=>{
    n.normalize();const side=vec().crossVectors(n,vec(0,1,0)).normalize();
    return {n,side,top:vec().crossVectors(side,n),w,h,color:rgb(tone).multiplyScalar(gain)}
  });
  const W=lean?256:512,H=W/2;
  const raw=new Float32Array(W*H*4),v=vec(),col=rgb(0),top=rgb(0xa4b9cc),below=rgb(0xb2724d);
  for(let j=0;j<H;j++){
    const b=PI*((j+.5)/H-.5);
    for(let i=0;i<W;i++){
      const a=TAU*((i+.5)/W-.5);
      v.set(cos(a)*cos(b),sin(b),sin(a)*cos(b));
      col.copy(below).lerp(top,smooth(-.3,.617,v.y)).multiplyScalar(.154+.146*v.y+.035*sin(4*a));
      for(const {n,side,top,w,h,color} of panels){
        if(v.dot(n)<.55)continue;
        const f=1-smooth(.838,1.1,max(abs(v.dot(side))/w,abs(v.dot(top))/h));
        col.r+=color.r*f;col.g+=color.g*f;col.b+=color.b*f
      }
      const k=4*(j*W+i);
      raw[k]=col.r;raw[k+1]=col.g;raw[k+2]=col.b;raw[k+3]=1;
    }
  }
  const hdr=new T.DataTexture(raw,W,H,T.RGBAFormat,T.FloatType);
  hdr.mapping=T.EquirectangularReflectionMapping;hdr.needsUpdate=true;
  hdr.colorSpace=T.LinearSRGBColorSpace;
  const pmrem=new T.PMREMGenerator(renderer);
  const env=pmrem.fromEquirectangular(hdr);
  pmrem.dispose();hdr.dispose();scene.environment=env.texture;
  scene.environmentIntensity=.719;
  const key=new T.DirectionalLight(0xffead1,1.824);key.position.set(3.591,8.434,4.132);
  key.castShadow=true;
  key.shadow.mapSize.setScalar(lean?1024:2048);
  key.shadow.normalBias=.009;key.shadow.bias=-.000173;key.shadow.radius=3;
  Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.31,far:24});
  key.shadow.camera.updateProjectionMatrix();scene.add(key);
  const rim=new T.DirectionalLight(0xffdbac,2.977);
  rim.position.set(-3,4,-7);
  const fill=new T.HemisphereLight(0xd8e7fc,0xbd8451,.796);scene.add(fill,rim);
  const spot=new T.DirectionalLight(0x9cbcf9,1.002);
  spot.position.set(-4.97,1.563,3.513);
  scene.add(spot);
  function light(name='honey',angle=0,gain=1){
    const a=Object.hasOwn(lamps,name)?lamps[name]:lamps.honey;
    const x=a.x*cos(angle)+a.z*sin(angle),z=a.z*cos(angle)-a.x*sin(angle);
    key.color.set(a.key);key.intensity=a.k;key.position.set(x,a.y,z).setLength(10);
    rim.color.set(a.rim);rim.intensity=a.r;
    rim.position.set(-2.617+.979*sin(angle),4.11,-5.764+.841*cos(angle));
    spot.color.set(a.spot);spot.intensity=a.s;
    fill.color.set(a.top);fill.groundColor.set(a.base);fill.intensity=a.f;
    scene.environmentIntensity=a.env;scene.environmentRotation.y=angle*.426;
    renderer.toneMappingExposure=a.ev*gain
  }
  light();
  return {key,rim,fill,spot,light,dispose(){env.dispose();key.shadow.dispose()}}
}
