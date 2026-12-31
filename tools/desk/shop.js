import {T,ink,vec,min,max,random} from './lathe.js';
import sun from './daylight.glsl';
import studio from './studio.glsl';

const vertex=/* glsl */`
varying vec3 N,pos,fibre;
#ifdef PRINT
 varying vec2 page;
#else
 attribute vec3 pigment;
 attribute vec4 finish;
 varying vec3 paint;
 varying vec4 glaze;
#endif
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  pos=w.xyz;fibre=position;
  N=normalize(normal*mat3(inverse(modelMatrix)));
  #ifdef PRINT
   page=uv;
  #else
   glaze=finish;paint=pigment;
  #endif
  gl_Position=projectionMatrix*(viewMatrix*w);
}
`;
export const skies={
  sun:{title:'晴窗',moon:0,rain:0,dir:[-.529,.735,-.781],beam:0xffdd99,scale:2.19,haze:0xc5e8ff,level:.992,warm:0xffdcb6},
  amber:{title:'夕照',moon:.058,rain:0,dir:[-.716,.439,-.91],beam:0xffbe72,scale:2.37,haze:0xc8cdff,level:.617,warm:0xffd3ab},
  shower:{title:'雨声',moon:.37,rain:1,dir:[.279,.722,-1.],beam:0xc7ebff,scale:.37,haze:0xadcbfb,level:.783,warm:0xefceb3},
  late:{title:'灯下',moon:1,rain:0,dir:[.487,.769,-.71],beam:0x73aaff,scale:.659,haze:0x648aff,level:.46,warm:0xffbb83}
};
export const envDir=['sun','amber','shower','late'];
function grain(){
  const rng=random(7692),n=512,raw=new Uint8Array(n*n*4);
  for(let i=0;i<raw.length;i++)raw[i]=rng()*256;
  const tx=new T.DataTexture(raw,n,n);
  tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.generateMipmaps=true;
  tx.minFilter=T.LinearMipMapLinearFilter;tx.magFilter=T.LinearFilter;tx.needsUpdate=true;
  return tx
}
export function workshop(renderer,lean){
  const size=min(lean?1536:3072,renderer.capabilities.maxTextureSize);
  const target=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size),depthBuffer:true});
  const sunCam=new T.OrthographicCamera(-92,92,88,-88,1,356);sunCam.layers.set(1);
  const depth=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
  const u={};
  for(const [k,value] of Object.entries({
    clock:0,landed:0,callow:0,fireAt:vec(39,11,14),pulse:0,sunHeight:0,rain:0,moon:0,sky:0,lampOn:0,
    shade:target.depthTexture,away:new T.Matrix4(),pxShadow:1/size,
    beam:new T.Color(),haze:new T.Color(),warm:new T.Color(),hearth:new T.Color(0xffad59),
    sunVec:vec(),lampAt:vec(-48.3,35.87,-12.77),lightAt:vec(0,17.76,-13.6),
    rough:grain()
  }))u[k]={value};
  const make=(uniforms,vertexShader,fragmentShader,other={})=>new T.ShaderMaterial({
    vertexShader,fragmentShader:sun+'\n'+fragmentShader,uniforms:{...u,...uniforms},
    defines:{SHADES:lean?7:14},side:T.DoubleSide,...other
  });
  const base=make({},vertex,studio);
  const print=(map,style=ink(0xffffff,.537,0,1),opt={})=>{
    const {r,metal,kind,glow}=style;
    const look=make({drawing:{value:map},glaze:{value:new T.Vector4(r,metal,kind,glow)},
      bleach:{value:new T.Color(style.hex)}},vertex,studio,{defines:{PRINT:1,SHADES:lean?7:14},...opt});
    return look
  };
  let prior='',last=-99;
  function setSky(id,t,lamp){
    const s=skies[id]||skies.amber;
    u.sky.value=max(0,envDir.indexOf(id));
    u.clock.value=t;u.rain.value=s.rain;
    u.moon.value=s.moon;
    u.lampOn.value=lamp;
    u.haze.value.set(s.haze).multiplyScalar(s.level);
    u.warm.value.set(s.warm).multiplyScalar(1.-.563*s.moon+.112*lamp);
    u.beam.value.set(s.beam).multiplyScalar(s.scale);
    u.sunVec.value.fromArray(s.dir).normalize();u.sunHeight.value=u.sunVec.value.y
  }
  function shadow(scene,id,t,force=false){
    if(!force&&id===prior&&t>=last&&t-last<(lean?.31:.13))return;
    last=t;prior=id;
    sunCam.position.copy(u.sunVec.value).multiplyScalar(175);
    sunCam.lookAt(0,0,0);sunCam.updateMatrixWorld();
    u.away.value.multiplyMatrices(sunCam.projectionMatrix,sunCam.matrixWorldInverse);
    renderer.setRenderTarget(target);
    try{scene.overrideMaterial=depth;renderer.render(scene,sunCam)}
    finally{scene.overrideMaterial=null;renderer.setRenderTarget(null)}
  }
  const trash=()=>{u.rough.value.dispose();depth.dispose();target.dispose();base.dispose()};
  return {u,base,print,make,setSky,shadow,trash,lean}
}
