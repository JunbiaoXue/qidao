'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const Mind=require('./web/mind')
const Trial=require('./trial'),Life=require('./web/life'),Hand=require('./web/hand')
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
function writeBox(file,value){
 const content=JSON.stringify(value),tmp=file+'.write'
 const fd=fs.openSync(tmp,'w',0o600)
 try{fs.writeFileSync(fd,hash(content)+'\n'+content);fs.fsyncSync(fd)}finally{fs.closeSync(fd)}
 fs.renameSync(tmp,file)
}
function loadBox(file){
 const str=fs.readFileSync(file,'utf8'),body=str.slice(65)
 if(hash(body)!==str.slice(0,64))throw Error('时间线校验失败，已保留存档')
 return JSON.parse(body)
}
function simulation(dir,backend){
 const {S,brain,store,read}=backend,fly=!!brain,hz=Trial.hz(fly)
 const ext=fly?'.bin':'.json',file=path.join(dir,'current'+ext)
 const folder=path.join(dir,'history'),listFile=path.join(folder,'index.v1'),pairFile=path.join(folder,'pair.v1')
 fs.mkdirSync(folder,{recursive:true,mode:0o700})
 let history=fs.existsSync(listFile)?loadBox(listFile):[]
 const readSlot=x=>{
   const w=read(x,brain)
   return {w,b:fly?brain.pack():null,m:null}
 }
 const newSlot=()=>({w:S.create(),b:fly?Buffer.alloc(brain.bytes):null,m:null})
 const writeSlot=(f,z)=>store(f,z.w,fly?{pack:()=>z.b}:undefined)
 const slots={M:fs.existsSync(file)?readSlot(file):newSlot()}
 let protocol=null,previous=performance.now(),acc={M:0,A:0,B:0},dirtyMain=true,dirtyPair=false,cost=0
 let at={M:0,A:0,B:0}
 let pairError=null
 function verify(z){
   if(fly){
     Hand.validate(z.w,true);Life.init(z.w,true);Mind.init(z.w)
     if(z.b.length!==brain.bytes)throw Error('脑状态异常')
   }else S.validate(z.w)
   return z
 }
 if(fs.existsSync(pairFile))try{
   const q=loadBox(pairFile)
   const unpack=z=>verify({...z,b:fly?Buffer.from(z.b,'base64'):null})
   const A=unpack(q.A),B=unpack(q.B)
   Object.assign(slots,{A,B});protocol=q.protocol;at.A=A.w.t;at.B=B.w.t
 }catch(e){pairError='副本存档未能载入，已保留原件';console.error(e)}
 const monitor=require('./spectator').create(folder,S,brain)
 for(const [k,z] of Object.entries(slots))monitor.init(k,z)
 function save(){
   if(dirtyMain){writeSlot(file,slots.M);at.M=slots.M.w.t;dirtyMain=false}
   if(dirtyPair&&slots.A&&!pairError){
     const pack=z=>({...z,b:fly?z.b.toString('base64'):null})
     writeBox(pairFile,{A:pack(slots.A),B:pack(slots.B),protocol})
     at.A=slots.A.w.t;at.B=slots.B.w.t;dirtyPair=false
   }
 }
 save()
 function snap(id,label,manual=false){
   const z=slots[id],token=crypto.randomUUID()
   const entry={id:token,slot:id,t:z.w.t,label,date:Date.now(),manual}
   if(manual&&history.filter(e=>e.manual).length>=16)throw Error('可保留 16 个手动快照，请先删除不需要的快照')
   writeSlot(path.join(folder,token+ext),z)
   let items=[entry,...history],old=items.filter(x=>!x.manual).slice(20)
   items=items.filter(x=>!old.includes(x))
   writeBox(listFile,items);history=items
   for(const e of old)fs.rmSync(path.join(folder,e.id+ext),{force:true})
   return entry
 }
 function checked(id){
   if(typeof id!=='string'||!['M','A','B'].includes(id)||!slots[id])throw Error('此世界还不存在')
   return slots[id]
 }
 function checkpoint(id){
   const e=history.find(s=>s.id===id)
   if(!e||!/^[0-9a-f-]{36}$/.test(id))throw Error('该快照已不可用')
   return path.join(folder,id+ext)
 }
 const summaries=()=>Object.fromEntries(['A','B'].map(k=>[k,Trial.summary(slots[k].m,fly)]))
 function startPair(source,design){
   const experiment=design!=='fork'
   if(pairError)throw Error(pairError)
   if(experiment&&!fly&&!source.w.cell.alive)throw Error('请选择仍存活时的快照')
   if(slots.A){snap('A','新建前的 A');snap('B','新建前的 B')}
   for(const id of ['A','B']){
     const z=slots[id]=verify({w:structuredClone(source.w),b:fly?Buffer.from(source.b):null,m:Trial.meter()})
     z.w.run=true;if(!fly&&experiment)z.w.speed=20
     acc[id]=0;monitor.init(id,z)
   }
   protocol={design,phase:experiment?'train':'free',seed:source.w.t,progress:0,paused:false,trained:null,result:null}
   dirtyPair=true
 }
 function tick(z,n,id){
   const begin=performance.now()
   monitor.init(id,z)
   const traced = id!=='M'&&locked()?{apply(w,op){S.apply(w,op);monitor.note(id,z,op,true)}}:null
   if(fly)brain.unpack(z.b)
   for(let k=0;k<n;k++){
     if(id!=='M'&&locked()){
       if(protocol.phase==='train')Trial.applyTraining(z,id,protocol.progress+k,traced,fly,protocol.design)
       else Trial.probe(z.w,protocol.progress+k,traced,fly)
     }
     Trial.step(z,S,fly,brain)
     monitor.step(id,z)
   }
   if(fly){z.b=brain.pack();cost=.96*cost+.04*(performance.now()-begin)/n}
 }
 function locked(){return ['train','probe'].includes(protocol?.phase)}
 function paired(n){
   const p=protocol
   while(n>0&&locked()){
      const total=hz*(p.phase==='train'?60:30),k=Math.min(n,total-p.progress)
      for(const id of ['A','B'])tick(slots[id],k,id)
      n-=k;p.progress+=k;dirtyPair=true
      if(p.progress===total){
        if(p.phase==='train'&&(fly||slots.A.w.cell.alive&&slots.B.w.cell.alive)){
          p.trained=summaries();p.phase='probe';p.progress=0
          for(const id of ['A','B']){
            snap(id,'训练结束 · '+id)
            const z=slots[id]
            z.w=Trial.common(z.w,S,fly,z.w.t);z.m=Trial.meter()
            if(fly)z.b=Buffer.alloc(brain.bytes)
            monitor.init(id,z)
          }
        }else{
          if(p.phase==='probe'){p.result=summaries();p.phase='done'}
          else {p.trained=summaries();p.phase='ended'}
          for(const id of ['A','B'])slots[id].w.run=false
          monitor.close(['A','B'])
        }
        save()
      }
   }
 }
 function advance(now=performance.now()){
   const dt=Math.max(0,Math.min(1500,now-previous));previous=now
   for(const id of ['M','A','B']){
     const z=slots[id];if(!z||!z.w.run||id==='B'&&locked())continue
     acc[id]+=dt*(fly?10:z.w.speed)/1000
     const n=Math.floor(acc[id]);if(!n)continue
     acc[id]-=n
     if(id==='A'&&locked()){
       try{paired(n)}catch(err){
          slots.A.w.run=slots.B.w.run=false;protocol.phase='ended';protocol.error='对照已停止，请检查环境或快照'
          console.error(err);dirtyPair=true
       }
     }else{
       tick(z,n,id)
       if(id==='M')dirtyMain=true
       else dirtyPair=true
     }
   }
 }
 function command(op){
   advance()
   const id=op?.slot??'M',z=checked(id)
   if(op?.type==='timeline'){
     const act=op.action
     if(act==='save'){
       const label=typeof op.label==='string'?op.label.trim().slice(0,32):''
       snap(id,label||'手动保存',true)
     }else if(act==='remove'){
       const f=checkpoint(op.key)
       if(!history.find(e=>e.id===op.key).manual)throw Error('保护快照由系统轮换')
       const next=history.filter(e=>e.id!==op.key);writeBox(listFile,next);history=next;fs.rmSync(f,{force:true})
     }else if(act==='restore'){
       if(id!=='M'&&locked())throw Error('请先结束对照实验')
       const restored=readSlot(checkpoint(op.key))
       snap(id,'回溯前 · '+id)
       restored.w.run=false;slots[id]=restored;acc[id]=0;monitor.init(id,restored)
       if(id!=='M'){restored.m=Trial.meter();protocol={phase:'free',progress:0,seed:restored.w.t};dirtyPair=true}
       else dirtyMain=true
     }else if(['fork','trial','learn','reverse'].includes(act)){
       if(locked())throw Error('已有对照进行中，请先结束')
       const base=op.key?readSlot(checkpoint(op.key)):z
       if(!op.key)snap(id,act!=='fork'?'对照起点':'分支起点')
       startPair(base,act)
     }else if(act==='halt'&&locked()){
       protocol.phase='free';protocol.paused=false
       slots.A.w.run=slots.B.w.run=false;dirtyPair=true
     }else if(act==='pause'&&locked()){
       protocol.paused=!protocol.paused
       slots.A.w.run=slots.B.w.run=!protocol.paused;dirtyPair=true
     }else throw Error('时间线操作已失效，请刷新后重试')
   }else{
     if(id!=='M'&&locked())throw Error('自动对照中，需先结束对照才能手动干预副本')
     if(!fly&&op?.type==='new'){
        if(z.w.cell.alive||z.w.serial!==op.serial)throw Error('仅能在当前个体解体后重新开始')
        store(path.join(dir,'terminal-'+(id==='M'?'':id+'-')+z.w.serial+'.json'),z.w)
        z.w=S.create((31001+z.w.serial)>>>0,z.w.serial+1);acc[id]=0;monitor.init(id,z)
     }else {S.apply(z.w,op);monitor.note(id,z,op)}
     if(id==='M')dirtyMain=true
     else dirtyPair=true
   }
   save()
 }
 function view(admin,id='M'){
   const z=checked(id),w=z.w
   const v=fly?{...w,hand:Hand.view(w.hand),admin,at:at[id],n:brain.n,m:brain.m,cost:+cost.toFixed(2),label:S.tags[w.f.s],rocks:S.rocks}:S.view(w,admin)
   v.mind=Mind.view(w,true);v.release="3.1"
   v.lab={slot:id,history:admin?history:[],protocol,locked:locked(),pairError,branches:{}}
   for(const [key,s] of Object.entries(slots)){
      const p=fly?s.w.f:s.w.cell
      v.lab.branches[key]={t:s.w.t,run:s.w.run,x:p.x,y:p.y,status:fly?S.tags[p.s]:S.acts[p.mode],
         path:key==='M'?[]:s.w.trail.slice(-45),data:s.m?Trial.summary(s.m,fly):null}
   }
   return v
 }
 function neural(id,q=new URLSearchParams()){return monitor.read(id,checked(id),q)}
 const field=require('./field').field(folder,fly,()=>slots.M,neural)
 return {advance,save,command,view,neural,field,close:monitor.close}
}
module.exports={simulation}
