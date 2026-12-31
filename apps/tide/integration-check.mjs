// End-to-end check: a local, isolated tank with a private socket and controlled weather.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {request} from 'node:http'
import {mkdtempSync,readFileSync,writeFileSync,statSync,rmSync,copyFileSync} from 'node:fs'
import {once} from 'node:events'
import {setTimeout as sleep} from 'node:timers/promises'
import {create,restore} from './src/world.ts'
import {solar} from './src/sky.ts'
const root=mkdtempSync('/tmp/tide-check-'),socketPath=root+'/app.sock',path=root+'/reef.json'
let child,output='',streams=[]
const put=(p,data)=>writeFileSync(p,JSON.stringify(data))
const read=()=>restore(JSON.parse(readFileSync(path)))
const initial=create()
initial.version=3
delete initial.life;delete initial.names;delete initial.eco;delete initial.history;delete initial.behavior
put(path,initial)
async function start(){
 const now=Math.floor(Date.now()/1000),{date,rise,set}=solar(now)
 put(root+'/pudong-weather.json',{fetched:now,raw:{timezone:'Asia/Shanghai',utc_offset_seconds:28800,
  current:{time:now,temperature_2m:18,cloud_cover:25,weather_code:1,precipitation:0,wind_speed_10m:2.48},
  current_units:{temperature_2m:'°C',wind_speed_10m:'m/s',precipitation:'mm'},
  daily:{time:[date],sunrise:[rise],sunset:[set]}}})
 output=''
 child=spawn(process.execPath,['server.mjs'],{env:{...process.env,TIDE_STATE:root,TIDE_SOCKET:socketPath},stdio:['ignore','pipe','pipe']})
 child.stdout.on('data',d=>output+=d);child.stderr.on('data',d=>output+=d)
 for(let i=0;i<300&&!output.includes('Tide 1.0.1')&&child.exitCode===null;i++)await sleep(20)
 assert.match(output,/Tide 1.0.1/)
 assert.equal(statSync(socketPath).mode&0o777,0o600)
}
async function stop(){
 for(const res of streams)res.destroy()
 streams=[]
 if(child&&child.exitCode===null){
  const end=once(child,'exit');child.kill('SIGTERM');await end
 }
 child=null
}
async function send(path,role='viewer',payload,expected=200){
 const req=request({socketPath,path,agent:false,method:payload?'POST':'GET',headers:{'x-portal-role':role,'content-type':'application/json'}})
 const wait=once(req,'response',{signal:AbortSignal.timeout(5000)})
 req.end(payload?JSON.stringify(payload):undefined)
 const [res]=await wait
 assert.equal(res.statusCode,expected)
 if(path==='/live'&&expected===200){streams.push(res);return res}
 let data=''
 for await(const d of res)data+=d
 if(data)return JSON.parse(data)
}
async function listen(i){
 const res=await send('/live',i===0?'admin':'viewer')
 const s={frames:0,states:0,bites:[],actions:[],ticks:new Map()}
 let partial=''
 res.setEncoding('utf8')
 res.on('data',buf=>{
  const batches=(partial+buf).split('\n\n')
  partial=batches.pop()
  for(const pkt of batches){
   const tag=pkt.match(/event: (\w+)/)?.[1],raw=pkt.match(/data: (.+)/)?.[1]
   if(!raw)continue
   if(!tag){
    const bytes=Buffer.from(raw,'base64')
    assert.equal(bytes.length,385*4)
    const t=bytes.readFloatLE(0)
    assert(t>(s.last??0));s.last=t;s.frames++
    if(s.ticks.size<240)s.ticks.set(t,raw)
    continue
   }
   const body=JSON.parse(raw)
   if(tag==='lagoon'){
    assert.equal(body.canTouch,i===0);assert.equal(body.fish.length,48)
    assert.equal(Object.keys(body.eco.fish).length,48);assert.equal(Object.keys(body.behavior).length,48)
    assert.equal(Object.keys(body.eco.life.fish).length,36);assert(Array.isArray(body.eco.life.archive));s.start=body
   }
   if(tag==='names')s.names=body
   if(tag==='wave')s.wave=body
   if(tag==='ecology')s.eco=body
   if(tag==='behavior')s.states++
   if(tag==='action')s.actions.push(body.type)
   if(tag==='bites')s.bites.push(...body.map(b=>b.bite.i))
  }
 })
 return s
}
try{
 await start()
 const old=read()
 assert.deepEqual(old.animals,initial.animals);assert.equal(old.tick,initial.tick)
 assert.equal(old.version,5);assert.equal(old.history.length,1)
 const clients=await Promise.all(Array.from({length:12},(_,i)=>listen(i)))
 await send('/ping?at=1','viewer',undefined,204)
 const stats=await send('/health')
 assert.equal(stats.version,'1.0.1')
 assert.equal(stats.online,12)
 const food={x:765,y:368,type:'feed',tier:1}
 const rename={type:'name',id:5,name:'初七'}
 await send('/interact','viewer',rename,403)
 for(const bad of [{id:123456},{name:'<b>hey</b>'},{name:'abcdefghijklmnop'},{name:8},{id:'__proto__'}])await send('/interact','admin',{...rename,...bad},400)
 await send('/interact','admin',{...rename,uid:1003},409)
 await send('/interact','admin',{...rename,uid:5})
 await send('/interact','viewer',food,403)
 await send('/interact','admin',{...food,tier:3},400)
 await send('/interact','admin',food)
 await send('/interact','admin',food,429)
 await send('/interact','admin',{...food,type:'tap',x:1490})
 const limit=Date.now()+28000
 while(Date.now()<limit){
  if(clients.every(s=>s.frames>235&&s.eco?.natural>0&&s.eco.consumed+s.eco.uneaten===18))break
  await sleep(100)
 }
 const health=await send('/health')
 assert.equal(health.online,12)
 assert.equal(health.system.health,'ok')
 assert(health.system.snapshots>=2&&health.MB<500)
 assert(health.web.hunters>0)
 assert.equal(clients[0].start.eco.life.heredity,1)
 assert(health.habitat.coral>0)
 assert.equal(Object.values(clients[0].start.behavior).filter(s=>Number.isFinite(s.trust)).length,36)
 for(const type of ['wave','hover']){
  const gesture={...food,type}
  await send('/interact','viewer',gesture,403)
  await send('/interact','admin',{...gesture,y:901},400)
  const {ok,count}=await send('/interact','admin',gesture)
  assert(ok&&Number.isInteger(count)&&count>=0&&count<=(type==='wave'?3:1))
  await send('/interact','admin',gesture,429)
 }
 for(let i=0;i<50&&clients.some(s=>!s.wave);i++)await sleep(10)
 for(const s of clients)assert.deepEqual(s.wave,{x:food.x,y:food.y})
 assert(health.eco.natural>0)
 assert.equal(health.eco.consumed+health.eco.uneaten,18)
 for(const s of clients){
  assert.equal(s.names[5],'初七');assert(s.start&&s.frames>235&&s.states>1)
  assert.deepEqual(s.actions,['feed','tap'])
  assert.equal(new Set(s.bites).size,s.bites.length);assert(s.bites.length>0)
  assert.equal(s.eco.consumed,s.bites.length);assert.deepEqual(s.bites,clients[0].bites)
  let matched=0
  for(const [tick,raw] of clients[0].ticks)if(s.ticks.has(tick)){assert.equal(s.ticks.get(tick),raw);matched++}
  assert(matched>220)
 }
 console.log('12 clients, synchronized frames per client >=',Math.min(...clients.map(s=>s.frames)), 'eaten',health.eco.consumed,'leftovers',health.eco.uneaten,'server RSS',health.MB,'MiB')
 await stop()
 const saved=read()
 assert.equal(saved.names[5],'初七')
 assert.equal(Object.keys(saved.social.fish).length,36)
 assert(saved.tick>=health.tick);assert.equal(saved.eco.consumed,health.eco.consumed)
 // Exercise an outage crossing a sample interval and a pending feed that must only be charged once.
 saved.eco.lastUpdate-=1100;saved.history[0][0]-=1100
 saved.eco.web.since-=1100
 if(saved.eco.web.lastCatch)saved.eco.web.lastCatch-=1100
 saved.life.now-=1100
 for(const obj of [...saved.life.nests,...saved.life.events])for(const key of ['at','paired','laid','hatch'])if(key in obj)obj[key]-=1100
 saved.events=[{type:'feed',serial:++saved.serial,start:saved.tick,expires:saved.tick+330,ids:[],bites:[],x:200,y:350}]
 put(path,saved)
 await start()
 const resumed=await send('/health')
 assert(resumed.tick>=saved.tick)
 assert.equal(resumed.eco.uneaten,saved.eco.uneaten+18)
 assert.equal(resumed.eco.samples,2)
 assert(resumed.eco.natural>saved.eco.natural)
 await stop()
 copyFileSync(path,path+'.bak')
 writeFileSync(path,'{')
 await start()
 assert.match(output,/Could not load snapshot/)
 const recovered=await send('/health')
 assert.equal(recovered.eco.uneaten,resumed.eco.uneaten)
 assert.equal(recovered.eco.consumed,resumed.eco.consumed)
 assert.equal(recovered.eco.samples,2)
 assert.equal(read().events.length,0);assert.equal(read().names[5],'初七')
 assert.equal(recovered.system.recovered,true)
 await stop()
 const stressed=read()
 stressed.eco.waste=.78;stressed.eco.quality=.47
 put(path,stressed)
 await start()
 const held=await send('/interact','admin',food,409)
 assert.equal(held.reason,'recovery')
 const guarding=await send('/health')
 assert(guarding.system.regulation>.8)
 assert.equal(guarding.eco.consumed,stressed.eco.consumed)
 await stop()
 writeFileSync(path,'{')
 writeFileSync(path+'.bak','{')
 await start()
 assert((await send('/health')).system.recovered)
 assert.equal(read().animals.length,48)
 console.log('v3→5, permissions, cooldown, feeding, restart, offline catch-up, samples and backup recovery OK')
}finally{await stop();rmSync(root,{recursive:true,force:true})}
