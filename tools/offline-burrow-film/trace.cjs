'use strict';
// Project the brood or adult identified as #3 into the same 16 camera moves.
// The first two moves are before her birth. No renderer or live data needed.
const {readFileSync}=require('node:fs'),vm=require('node:vm');
const {createCanvas}=require('@napi-rs/canvas');
const {createRequire}=require('node:module');
const T=createRequire(require.resolve('../../apps/tide/package.json'))('three');
const {position,shots}=require('./shots.js');
const book=require('../burrow/album.cjs')();
const viewer=readFileSync(require.resolve('../../apps/ants/web/burrow.js'),'utf8');
const env={window:{},TextEncoder,TextDecoder,AbortController,document:{createElement:()=>createCanvas(1,1)}};
new vm.Script(viewer).runInNewContext(env);
const Q=env.window.QiBurrow,vec=(...p)=>new T.Vector3(...p);
const ray=new T.Raycaster();
let deviation=0;
function simplify(samples){
 const t=[];
 function fold(a,b){
  let worst=0,z=-1;
  for(let i=a+1;i<b;i++){
   const k=(i-a)/(b-a),delta=j=>samples[i][j]-samples[a][j]*(1-k)-samples[b][j]*k;
   const d=Math.hypot(1920*delta(0),1080*delta(1))*.0001;
   if(d>worst){worst=d;z=i}
  }
  if(worst>.45&&z>0){fold(a,z);fold(z,b)}
  else{t.push(a,...samples[a]);deviation=Math.max(deviation,worst)}
 }
 fold(0,samples.length-1);t.push(samples.length-1,...samples.at(-1));
 return t
}
function trace(s){
 const stage=book[s.plate-1],H=Q.assemble({...stage,share:stage.lens==='share'}),menu=Q.cameras(H,stage.state);
 const pod=H.brood.pods.find(a=>a.item.id===3);
 const cam=new T.PerspectiveCamera(32,16/9,.04,83);
 const shells=H.brood.pods.map(a=>a.mesh);
 const locations=[];
 H.view=(eye,to,fov)=>{
   cam.position.copy(eye);cam.lookAt(to);cam.fov=fov;
   cam.updateProjectionMatrix();cam.updateMatrixWorld();H.scene.updateMatrixWorld(true);
   const picks=[];
   if(pod){
    for(const i of [0,-.28,.28,-.53,.53,-.706,.706]){
      const mark=pod.pos.clone().addScaledVector(vec(pod.u,0,pod.v),pod.a*i);
      ray.set(eye,mark.clone().sub(eye).normalize());
      if(ray.intersectObjects(shells,false)[0]?.object!==pod.mesh)continue;
      const p=mark.project(cam),x=(1+p.x)/2,y=(1-p.y)/2;
      if(x>.03&&x<.965&&y>.06&&y<.94)picks.push([x,y,i])
    }
   }else{
    if(H.nurse?.item.id!==3)throw Error('Unexpected worker');
    // In the macro of the drop only the mouth and front of the head remain in frame.
    const head=H.nurse.actor.skull;
    const mark=(s.i===14?vec(1.15,-.209,-.321):vec(.168,.116,.118)).applyMatrix4(head.matrixWorld);
    const p=mark.project(cam);
    picks.push([(1+p.x)/2,(1-p.y)/2,0])
   }
   locations.push(picks)
 };
 const focus=position(H,menu,s,Q);
 for(let i=s.first;i<(shots[s.i+1]?.first??2500);i++)focus(i);
 // Prefer one consistently visible part of the same shell over hopping to
 // the centre and back every time a sibling briefly moves out of the way.
 const counts={};
 for(const choices of locations)for(const [,,k] of choices)counts[k]=1+(counts[k]||0);
 const goal=Object.keys(counts).sort((a,b)=>(counts[b]-counts[a])||Math.abs(+a)-Math.abs(+b))[0];
 const samples=locations.map((row,i)=>{
   const point=row.find(p=>p[2]===+goal);
   if(!point)throw Error('Occluded brood at '+(s.first+i));
   return [Math.round(point[0]*10000),Math.round(point[1]*10000)]
 });
 return [s.first,s.over,simplify(samples)]
}
const path=shots.slice(2).map(trace);
if(process.argv.includes('--print'))console.log(path.map(x=>JSON.stringify(x)).join(',\n  '));
else{
 const script=readFileSync(require.resolve('../../portal/screen.js'),'utf8');
 const expected=JSON.parse(script.match(/const path=(\[[\s\S]+?\n \]);/)[1]);
 require('node:assert/strict').deepEqual(path,expected);
 console.log(path.length+' 个镜头，'+path.reduce((n,v)=>n+v[2].length/3,0)+' 个锚点，线性压缩误差在 1080p 下最大为 '+deviation.toFixed(3)+' 像素。')
}
