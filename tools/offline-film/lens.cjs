'use strict';
// Minimal binary pipe: static meshes and shader sources once, camera and pose
// uniforms per exposure, raw RGBA returned from a private offscreen target.
const U=require('./common.cjs');
const {path,fs,root}=U;
const {spawn,execFileSync}=require('node:child_process');
const {once}=require('node:events');
const os=require('node:os');
const T=require(path.join(root,'apps/tide/node_modules/three'));
const ints=(...arr)=>Buffer.from(Int32Array.from(arr).buffer);
const floats=arr=>Buffer.from(Float32Array.from(arr).buffer);
const string=s=>Buffer.concat([ints(Buffer.byteLength(s)),Buffer.from(s)]);
const shared=`#version 410 core
uniform mat4 worldToScreen,actor;
uniform vec4 eyePos,params,pose,swim;
#define filmTime params.z
#define skyLevel params.w
#define filmSize params.xy
`;
const vertex=shared+`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 aux;
#define attribute in
#define varying out
`;
const fragment=shared+`layout(location=0) out vec4 colorOut;
#define varying in
#define gl_FragColor colorOut
`;
const scene=(g,vs,fs)=>{
  const {position,normal,aux}=g.attributes,n=position.count;
  const a=new Float32Array(n*9),ids=g.index?.array||Uint32Array.from({length:n},(_,i)=>i);
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    a[i*9+j]=position.array[i*3+j];a[i*9+j+3]=normal?.array[i*3+j]||0;a[i*9+j+6]=aux?.array[i*3+j]||0;
  }
  return Buffer.concat([string(vertex+vs),string(fragment+fs),ints(n,ids.length),Buffer.from(a.buffer),Buffer.from(Uint32Array.from(ids).buffer)])
};
function record(W,H,shots,samples=4){
  // The binary pipe transports whole pixels. A fractional height used to
  // leave the reader waiting for a partial row the renderer never sends.
  if(!Number.isSafeInteger(W)||!Number.isSafeInteger(H)||W<32||H<18||W>8192||H>4320)throw RangeError('Invalid pixel dimensions');
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qi-lens-')),bin=path.join(dir,'reel');
  let reel;
  try{
    execFileSync('cc',['-O3','-framework','OpenGL',path.join(__dirname,'lens.c'),'-o',bin],{stdio:'inherit'});
    reel=spawn(bin,[],{stdio:['pipe','pipe','inherit']});
  }catch(e){fs.rmSync(dir,{recursive:true,force:true});throw e}
  reel.once('exit',()=>fs.rmSync(dir,{recursive:true,force:true}));
  const terminated=once(reel,'exit');
  let broken;
  reel.stdin.on('error',e=>broken=e);
  const seq=reel.stdout[Symbol.asyncIterator]();
  reel.stdin.write(Buffer.concat([ints(W,H,samples,shots.length),...shots]));
  const canvasData=new Uint8ClampedArray(W*H*4);
  const id=new T.Matrix4(),blank=[0,0,0,0];
  const picture=async(c,camera,time,light,draws)=>{
    if(broken)throw broken;
    camera.updateMatrixWorld();
    const matrix=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const poses=[ints(draws.length),floats([...matrix.elements,...camera.position.toArray(),1,W,H,time,light])];
    for(const [key,flags,model=id,pose=blank,swim=blank] of draws){
      if(pose.length!==4||swim.length!==4)throw Error('incomplete pose');
      poses.push(ints(key,flags),floats([...model.elements,...pose,...swim]));
    }
    reel.stdin.write(Buffer.concat(poses));
    let pos=0;
    while(pos<canvasData.length){
      const {value,done}=await seq.next();
      if(done)throw Error('GL stream closed ('+(await terminated).join(' ')+')');
      let at=0;
      while(at<value.length){
        const dx=pos%(W*4),y=Math.floor(pos/(W*4)),n=Math.min(W*4-dx,value.length-at);
        canvasData.set(value.subarray(at,at+n),(H-1-y)*W*4+dx);
        pos+=n;at+=n
      }
    }
    c.putImageData(new (require('@napi-rs/canvas').ImageData)(canvasData,W,H),0,0);
  };
  picture.close=async()=>{
    if(!reel.stdin.destroyed)reel.stdin.end(ints(0));
    if((await terminated)[0])throw Error('GL process failed')
  };
  return picture
}
module.exports={T,scene,record};
