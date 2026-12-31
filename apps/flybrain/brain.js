'use strict'
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib')
const {createHash}=require('node:crypto'),kernel=require('./kernel')
const meta=require('./model/neuron_meta.json')
const sum='fbf8d440ca1207c7573e1acdd2366f9d0beb9b533c1710f21681264f81b1cc49'
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const systems=[[0,2,3,5],[6,7,8,9,32,33,34],[10,11,14,15],[17,19,21,23,25,26,27,28,29,37,39,60],[35,47,56,57,58]]
function create(){
 const zip=fs.readFileSync(path.join(__dirname,'model','connectome.bin.gz'))
 if(createHash('sha256').update(zip).digest('hex')!==sum)throw Error('连接表损坏')
 const buf=zlib.gunzipSync(zip),n=buf.readUInt32LE(0),m=buf.readUInt32LE(4)
 if(n!==meta.neuron_count||m!==meta.edge_count||buf.length!==8+12*m+3*n)throw Error('数据与元信息不一致')
 const core=kernel(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength))
 const {groupOffset:start,fired}=core
 const sensor=require('./spectator').sensor(core.groupId)
 let snapshot=null
 for(let g=0;g<meta.group_count;g++)if(((start[g+1]??n)-(start[g]??n))!==meta.group_sizes[g])throw Error('分组校验失败')
 const rates=new Float32Array(meta.group_count), signals=new Float32Array(rates.length)
 const stim=new Uint32Array(n), amps=new Float32Array(n)
 // Fixed receptor sensitivity spread avoids forcing an entire population into phase.
 const sens=Float32Array.from({length:n},(_,i)=>.57+(((Math.imul(i+91,2654435761)>>>0)/4294967296)*.86))
 function advance(s,step){
   signals.fill(0)
   signals[0]=.026+.155*s.light
   // Two synthetic colour inputs. Their amplitudes do not encode the outcome.
   signals[2]=.16*(s.blue||0);signals[3]=.16*(s.gold||0)
   signals[5]=.13*s.motion
   signals[6]=.31*s.odor
   signals[7]=.6*s.danger
   signals[10]=1.5*s.touch
   signals[11]=.95*s.wind
   signals[14]=clamp((s.temp-24)/7)*.31
   signals[15]=clamp((24-s.temp)/6)*.31
   signals[32]=.58*s.taste
   signals[34]=.6*s.water
   signals[37]=s.hunger*.15
   signals[39]=s.fatigue*.16
   signals[25]=signals[26]=signals[27]=.047+.032*s.light+.018*s.motion
   signals[21]=s.reward*.32
   let count=0
   for(let g=0;g<signals.length;g++)if(signals[g]>.002){
     for(let i=start[g];i<start[g+1];i++){stim[count]=i;amps[count++]=sens[i]*signals[g]}
   }
   sensor.begin()
   const {counts,spikes}=core.advance(stim.subarray(0,count),amps.subarray(0,count),sensor)
   snapshot=sensor.done(fired,s)
   for(let g=0;g<rates.length;g++)rates[g]=rates[g]*.72+.28*(counts[g]||0)/(meta.group_sizes[g]||1)
   const totals=systems.map(sys=>sys.reduce((sum,g)=>sum+counts[g],0))
   // Spatial sampling is only for transport. All counts above use the complete spike vector.
   const points=[],stride=Math.max(1,Math.ceil(spikes/300))
   let cursor=step%stride
   for(let i=0;i<n;i++)if(fired[i]&&cursor--===0){points.push(i);cursor=stride-1}
   const motor=clamp(rates[35]*42+rates[26]*1.6+rates[27]*1.5+rates[25]*1.1)
   const smell=clamp(rates[6]*4.2+rates[9]*2+rates[23]*1.2+rates[19]*1.5)
   const alarm=clamp(rates[10]*4+rates[11]*3+rates[7]*6)
   const feeding=clamp(rates[32]*6+rates[29]*4+rates[56]*4)
   return {spikes,points,totals,motor,smell,alarm,feeding,relay:counts[35],central:counts[60]}
 }
 const arrays=[...core.memory,rates]
 const bytes=arrays.reduce((n,a)=>n+a.byteLength,0)
 function pack(){return Buffer.concat(arrays.map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)))}
 function unpack(data){
   if(data.length!==bytes)throw Error('神经状态长度不符')
   let pos=0;for(const a of arrays){
     new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(data.subarray(pos,pos+a.byteLength));pos+=a.byteLength
   }
 }
 return {advance,pack,unpack,n,m,bytes,snapshot:()=>snapshot}
}
module.exports={create,sum}

