'use strict';
// Branches share a single worker, never a reference to the live world.
const {Worker,isMainThread,parentPort,workerData}=require('node:worker_threads');
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib');
const {World,DAY}=require('./world'),bio=require('./biosphere'),eco=require('./ecology');
function makeWorld(raw){return World.restore({...JSON.parse(raw),trial:true},{})}
function stats(w){
 const counts=w.evo.prior.slice();
 return {t:w.tick,n:w.b.length,counts,kills:w.metrics.hunt-w.refHunt,moves:w.eco.moves-w.refMove,runs:w.runs-w.refRuns,
  mean:w.b.reduce((s,b)=>s+b.nodes.length,0)/w.b.length,lines:new Set(w.b.map(b=>b.line)).size,
  cells:w.b.map(b=>[Math.round(b.x),Math.round(b.y),b.ecotype,Math.round(b.a*10)])}
}
function launch(raw,zone){
 const worlds=Array.from({length:4},()=>makeWorld(raw));
 for(const w of worlds){
  w.paused=false;w.refHunt=w.metrics.hunt;w.refMove=w.eco.moves;w.refRuns=w.runs;
 }
 worlds[1].bio.last=-1;
 if(!bio.release(worlds[1],20+zone))throw Error('population cap');
 worlds[1].evo.prior=require('./evolution').counts(worlds[1]);
 worlds[2].chill=-8;worlds[3].eco.gates='closed';
 return {start:worlds[0].tick,zone,worlds,series:[],running:true}
}
function advance(s,n){
 const t=s.worlds[0].tick;
 for(let j=0;j<n;j++){
  for(const w of s.worlds)w.step();
  const dt=s.worlds[0].tick-s.start;
  if(dt%DAY===0)s.series.push([dt/DAY,...s.worlds.map(w=>w.b.length)]);
  if(dt>=DAY*240){s.running=false;break}
 }
 return s.worlds[0].tick-t
}
if(!isMainThread){
 const file=workerData.file;
 let s=null;
 function save(){
  if(!s)return;
  const tmp=file+'.tmp';
  fs.writeFileSync(tmp,z.deflateRawSync(JSON.stringify(s),{level:1}),{mode:0o600});
  fs.renameSync(tmp,file)
 }
 function publish(){parentPort.postMessage(s?{running:s.running,start:s.start,zone:s.zone,series:s.series,rows:s.worlds.map(stats)}:{running:false})}
 if(fs.existsSync(file)){
  s=JSON.parse(z.inflateRawSync(fs.readFileSync(file)));
  s.worlds=s.worlds.map(o=>World.restore(o,{}))
 }
 if(s)publish();
 parentPort.on('message',m=>{
  if(m.cmd==='start'){
   const next=launch(m.raw,m.zone);
   if(s){save();fs.copyFileSync(file,file+'.previous')}
   s=next;s.series.push([0,...s.worlds.map(w=>w.b.length)])
  }
  if(s&&m.cmd==='pause')s.running=false;
  if(s&&m.cmd==='resume'&&s.worlds[0].tick-s.start<DAY*240)s.running=true;
  save();publish();
  if(m.cmd==='close')process.exit(0)
 });
 setInterval(()=>{
  if(!s?.running)return;
  advance(s,4);
  if((s.worlds[0].tick-s.start)%DAY===0||!s.running)save();
  publish()
 },250)
}else{
 module.exports=function parallel(dir,w){
  const file=path.join(dir,'branches.z');
  let worker=null,result={running:false},busy=false;
  function init(){
   worker=new Worker(__filename,{workerData:{file}});busy=true;
   worker.on('message',m=>{result=m;busy=false});
   worker.on('error',e=>{console.error(e);result={error:true};busy=false});
   worker.on('exit',()=>{worker=null})
  }
  if(fs.existsSync(file))init();
  return {
   get:()=>({...result,busy}),
   run(v){
    if(busy||result.error)return false;
    if(Number.isInteger(v)&&v>=0&&v<4&&w.b.length<=647){
     if(!worker)init();
     busy=true;worker.postMessage({cmd:'start',zone:v,raw:JSON.stringify(w)});return true
    }
    if(worker&&result.rows&&(v==='pause'||v==='resume')&&result.rows[0].t-result.start<DAY*240){
     busy=true;worker.postMessage({cmd:v});return true
    }
    return false
   },
   close(done){
    if(!worker)return done();
    worker.once('exit',done);worker.postMessage({cmd:'close'});setTimeout(done,4000).unref()
   }
  }
 };
 module.exports.launch=launch;module.exports.advance=advance
}
