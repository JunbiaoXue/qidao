'use strict'
// Specimens are always copied before entering the worker. Its output is stored
// separately from the live timeline and can never be restored into a world.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib')
const {randomUUID}=require('node:crypto')
const {Worker}=require('node:worker_threads')
function field(folder,fly,main,neural){
 const keeps=[],dir=path.join(folder,'field-v1'),entries=[],file=id=>path.join(dir,id+'.json.gz')
 const valid=id=>typeof id==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id)
 function load(id){
   if(!valid(id))throw Error('档案编号无效')
   return JSON.parse(zlib.gunzipSync(fs.readFileSync(file(id)),{maxOutputLength:4*1024*1024}))
 }
 if(fs.existsSync(dir))for(const n of fs.readdirSync(dir)){
    const id=n.slice(0,-8)
    if(!valid(id)||!n.endsWith('.json.gz'))continue
    try{const e=load(id).meta;if(e?.id===id)(e.clip?keeps:entries).push(e)}
    catch{console.warn('观察记录读取失败，原档保留')}
 }
 entries.sort((a,b)=>b.date-a.date);keeps.sort((a,b)=>b.date-a.date)
 let pending=null,demo=null
 async function run(input){
    if(pending)throw Error('正在推演上一组，请稍候再试')
    pending=new Promise((resolve,reject)=>{
      const task=new Worker(path.join(__dirname,'field-model.js'),{workerData:input})
      const timer=setTimeout(()=>{task.terminate();reject(Error('本轮超时，主世界继续运行'))},45000)
      task.once('error',()=>reject(Error('推演未完成，请重新尝试')))
      task.once('message',result=>result.error?reject(Error(result.error)):resolve(result))
      task.once('exit',()=>{clearTimeout(timer);reject(Error('本轮推演已停止'))})
    })
    try{return await pending}finally{pending=null}
 }
 function check(op){
    if(!op||!['main','standard',...(!fly?['child']:[])].includes(op.origin))throw Error('请选择推演起点')
    if(fly){
      if(!['tap','wind','lamp','danger'].includes(op.kind)||!Array.isArray(op.times)||op.times.length!==2||!op.times.every(row=>Array.isArray(row)&&row.length===6&&row.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=180&&(!i||n>=row[i-1]+3))))throw Error('每组需要六个递增时刻，间隔至少 0.3 秒，末次不晚于 18 秒')
    }else if(!['same','flow','salt','food','bed'].includes(op.kind))throw Error('请选择支系条件')
    const freeze=fly&&op.freeze===true
    if(freeze&&op.times[0].some((v,i)=>v!==op.times[1][i]))throw Error('冻结对照需要同一节奏')
    return {origin:op.origin,kind:op.kind,freeze,times:fly?op.times:undefined}
 }
 async function post(op){
    if(op?.origin==='clip'){
      if(!valid(op.clip)||!['M','A','B'].includes(op.slot))throw Error('请选择刺激片段')
      const saved=keeps.find(e=>e.clip===op.clip)
      if(saved)return {meta:saved}
      if(keeps.length>=256)throw Error('片段收藏已满，原记录均保留')
      const sample=neural(op.slot,new URLSearchParams({brief:'1',clip:op.clip}))
      const clip=sample.clips.find(c=>c.uid===op.clip)
      const id=randomUUID(),meta={id,clip:clip.uid,slot:op.slot,date:clip.date,label:clip.label,start:clip.start}
      delete sample.clips
      store(meta,sample)
      keeps.unshift(meta)
      return {meta}
    }
    if(entries.length>=512)throw Error('本机观察册已满，原记录均保留')
    const input=check(op)
    let gen=1,parentId=null,side=null
    if(op.origin==='main'){
      const {w,b}=main()
      input.w=w;input.b=b
    }else if(op.origin==='child'){
      const found=entries.find(e=>e.id===op.parentId)
      if(!found||!['A','B'].includes(op.side))throw Error('找不到该支系')
      gen=found.gen+1;parentId=found.id;side=op.side
      input.w=load(parentId).children[side==='A'?0:1]
    }
    const {children,...sample}=await run(input)
    const id=randomUUID(),meta={id,date:Date.now(),parentId,side,gen,serial:sample.serial,tick:sample.tick,kind:input.kind,origin:input.origin,freeze:input.freeze,labels:sample.groups.map(g=>g.label)}
    store(meta,sample,children)
    entries.unshift(meta)
    return {meta,sample}
 }
 function store(meta,sample,children){
    const id=meta.id
    const content=zlib.gzipSync(Buffer.from(JSON.stringify({meta,children,sample})),{level:3})
    fs.mkdirSync(dir,{recursive:true,mode:0o700})
    const tmp=file(id)+'.draft'
    fs.writeFileSync(tmp,content,{flag:'wx',mode:0o600})
    fs.renameSync(tmp,file(id))
 }
 async function handle(req,admin,send){
    try{
      if(req.method==='GET'){
        const q=new URLSearchParams(req.url.split('?')[1]),id=q.get('id')
        if(id){
           const meta=entries.find(e=>e.id===id)||keeps.find(e=>e.id===id)
           if(!meta)return send(404,{error:'这页尚未存入观察册'})
           return send(200,{meta,sample:load(id).sample})
        }
        if(q.get('demo')==='1'){
          if(!demo)demo=run(fly?{origin:'standard',kind:'tap',times:[[0,30,60,90,120,150],[0,6,12,138,144,150]]}:{origin:'standard',kind:'same'}).catch(e=>{demo=null;throw e})
          const {children,...sample}=await demo
          return send(200,{sample})
        }
        return send(200,{admin,entries,keeps})
      }
      if(req.method!=='POST'||!admin||req.headers['content-type']!=='application/json'||req.headers['x-evoworld']!=='1')return send(403,{error:'仅管理员可运行并归档'})
      const parts=[];let length=0
      for await(const part of req){length+=part.length;if(length>768)return send(413,{error:'参数过长'});parts.push(part)}
      const record=await post(JSON.parse(Buffer.concat(parts)))
      return send(200,record)
    }catch(e){
      if(e.code||e instanceof SyntaxError)return send(400,{error:'无法读取或保存这组记录'})
      return send(400,{error:e.message})
    }
 }
 return handle
}
module.exports={field}
