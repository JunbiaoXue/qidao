import {fishLog} from './family-log.ts'
import {vault} from './safety.ts'
import {beckon} from './social.ts'
import {skipPairings} from './life.ts'
import {pellets} from './feeding.ts'
import {ecoSnapshot,updateEco,catchUpEco,wasteEco,regulation} from './ecology.ts'
import {behaviorSnapshot} from './behavior.ts'
import {environment} from './weather.ts'
import { createServer } from 'node:http'
import { readFileSync, mkdirSync, existsSync } from 'node:fs'
import { join,extname } from 'node:path'
import { lstatSync,unlinkSync,chmodSync } from 'node:fs'
import {disturb} from './reef-life.ts'
import { create, step, frame, dt, hasAnimal, validName, evolve } from './world.ts'
const port=Number(process.env.PORT || 31006)
const socketPath=process.env.TIDE_SOCKET
const root=process.env.TIDE_STATE || './state'
mkdirSync(root,{recursive:true})
const archive=vault(root),initial=archive.read()
const w=initial?.world??create(),loaded=!!initial
let repair=!!initial?.recovered
// A restart does not reset the animals. Account for leftover pellets once, even if the server was down.
const startup=Math.floor(Date.now()/1000)
const elapsed=Math.max(0,startup-w.eco.lastUpdate)
if(loaded&&elapsed>30){
 for(const e of w.events){
  if(e.type==='feed')wasteEco(w,pellets-e.bites.length)
 }
 w.events=[];w.social!.call=null
}
function resumeEcology(until:number){
 catchUpEco(w,until,cutoff=>{
  // Only the final 30 days of a long outage can schedule new pairings.
  if(cutoff)skipPairings(w,cutoff)
  evolve(w)
 })
 evolve(w)
}
let pedigree
function rememberFish(){
 try{if(!pedigree)pedigree=fishLog(root);pedigree.record(w)}catch(e){console.warn('Lineage storage unavailable',e.message)}
}
rememberFish()
resumeEcology(startup)
function sample(){
 const {lastUpdate,quality,oxygen,waste,algae}=w.eco
 return [lastUpdate,quality,oxygen,waste,algae].map((n,i)=>i?Math.round(n*10000)/10000:n)
}
function track(){
 const history=w.history
 if(!history.length||w.eco.lastUpdate-history.at(-1)[0]>=900){
  history.push(sample())
  while(history.length>97||history[0][0]<w.eco.lastUpdate-86400)history.shift()
 }
}
track()
let lastSave=0,lastRename=0
let health='ok'
function save(){
 try{
  health=archive.write(w,repair)?'ok':'archive'
  rememberFish();repair=false;lastSave=Date.now();return true
 }catch(e){health='error';console.error('Snapshot failed',e.message);return false}
}
function status(){
 return {lastSave,health,snapshots:archive.snapshots,recovered:!!initial?.recovered,
  age:Math.round(process.uptime()),MB:Math.round(process.memoryUsage().rss/1048576),regulation:regulation(w.eco!)}
}
if(!save())throw Error('Cannot establish a valid Tide snapshot')
const assets=new Map(), mime={'.mp3':'audio/mpeg','.png':'image/png','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'}
for(const f of ['index.html','app.js','style.css','lagoon.mp3','reef.png','tide.svg'])assets.set('/'+f,readFileSync('./web/'+f))
const clients=new Set<import('node:http').ServerResponse>()
function sendToAll(name:string,body:any){
 if(!clients.size)return
 const message='event: '+name+'\ndata: '+JSON.stringify(body)+'\n\n'
 for(const c of clients){
  if(c.destroyed)continue
  if(c.writableLength>256*1024){c.destroy();continue}
  c.write(message)
 }
}
function readings(){
 const ec=ecoSnapshot(w)
 return {...ec,system:status(),history:w.history,life:w.life,names:w.names}
}
function measures(){
 const {quality,oxygen,waste,day,consumed,uneaten,natural,lastUpdate}=w.eco
 return {quality,oxygen,waste,day,consumed,uneaten,natural,lastUpdate,samples:w.history.length}
}
let changed=false
let previous=new Map()
function announceBehavior(){
 if(!clients.size){previous.clear();return}
 const states=behaviorSnapshot(w)
 const diff={}
 let count=0
 for(const [id,state] of Object.entries(states)){
  const newValue=JSON.stringify(state)
  if(previous.get(id)===newValue)continue
  previous.set(id,newValue);diff[id]=state;count++
 }
 if(count)sendToAll('behavior',diff)
}
setInterval(announceBehavior,330).unref()
function sendEcology(){
 if(clients.size)sendToAll('ecology',readings())
 changed=false
}
setInterval(()=>{if(changed)sendEcology()},1500).unref()
const weather=environment(root,sendSky)
let sky=weather.current()
function sendSky(){
 sky=weather.current()
 const message='event: sky\ndata: '+JSON.stringify(sky)+'\n\n'
 for(const c of clients)if(!c.destroyed&&!c.writableNeedDrain)c.write(message)
}
setInterval(()=>{
 sendSky()
 const gap=sky.now-w.eco.lastUpdate
 if(gap>120)resumeEcology(sky.now)
 else if(gap>0)updateEco(w,sky,gap)
 evolve(w)
 rememberFish()
 track()
 sendEcology()
},15000).unref()
const lastGesture={wave:-Infinity,hover:-Infinity}
const server=createServer((req,res)=>{
 const file=req.url.split('?')[0].replace(/^\/$/,'/index.html')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'self'")
 const canTouch=socketPath?req.headers['x-portal-role']==='admin':true
 if(req.method==='POST'&&file==='/interact'){
  res.setHeader('Content-Type','application/json')
  const send=(code:number)=>res.writeHead(code).end(JSON.stringify({ok:code===200}))
  if(!canTouch||(!socketPath&&req.headers.origin!=='http://'+req.headers.host)){send(403);return}
  if(req.headers['content-type']!=='application/json'){send(415);return}
  let body='',size=0
  req.setEncoding('utf8')
  req.on('data',b=>{size+=Buffer.byteLength(b);if(size<=512)body+=b.toString()})
  req.on('error',()=>res.destroy())
  req.on('end',()=>{
   if(size>512){send(413);return}
   let input
   try{input=JSON.parse(body)}catch{send(400);return}
   const {x,y,type,tier=1}=input||{}
   if(type==='name'){
    const {id,name}=input
    if(!hasAnimal(w,id)||!validName(name)){send(400);return}
    if(input.uid!==undefined&&input.uid!==(w.life.fish[id]?.uid??id)){send(409);return}
    if(w.names[id]===name||(!w.names[id]&&!name)){send(200);return}
    if(Date.now()-lastRename<500){send(429);return}
    const old=w.names
    w.names={...old}
    if(name)w.names[id]=name
    else delete w.names[id]
    if(!save()){w.names=old;send(503);return}
    lastRename=Date.now()
    sendToAll('names',w.names)
    send(200);return
   }
   if(![0,1,2].includes(tier)||!['feed','tap','wave','hover'].includes(type)||!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1600||y<0||y>900){send(400);return}
   if(type==='wave'||type==='hover'){
    const now=performance.now(),hover=type==='hover'
    if(now-lastGesture[type]<(hover?12000:3000)){send(429);return}
    lastGesture[type]=now
    const count=beckon(w,x,y,tier,hover)
    if(!hover)sendToAll('wave',{x,y})
    res.writeHead(200).end(JSON.stringify({ok:true,count}));return
   }
   if(w.events.some(e=>e.type===type&&w.tick-e.start<(type==='feed'?36:12))){send(429);return}
   if(type==='feed'&&w.events.filter(e=>e.type==='feed').length>=3){send(429);return}
   if(type==='feed'&&(w.eco.waste>.55||w.eco.oxygen<.52||w.eco.quality<.57)){
    res.writeHead(409).end(JSON.stringify({ok:false,reason:'recovery'}));return
   }
   const ev=disturb(w,type,x,y,tier)
   changed=true
   sendToAll('action',ev)
   send(200)
  })
  return
 }
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
 if(file==='/live'&&req.method==='GET'){
 if(clients.size>=24){res.writeHead(503).end();return}
 res.writeHead(200,{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-cache, no-transform','X-Accel-Buffering':'no'})
 res.write('retry: 1800\nevent: lagoon\ndata: '+JSON.stringify({version:w.version,dt,tickBase:w.tick-w.tick%8388608,epoch:w.epoch,eco:readings(),behavior:behaviorSnapshot(w),sky:weather.current(),events:w.events,canTouch,fish:w.animals.map(({k,id,L,seed})=>({k,id,L,seed}))})+'\n\n')
 res.on('close',()=>clients.delete(res));res.on('error',()=>clients.delete(res));clients.add(res);previous.clear();return
 }
 if(file==='/lineage'){
  try{
   const uid=new URL(req.url!,'http://localhost').searchParams.get('uid')
   const body=JSON.stringify(uid===null?pedigree.read():{member:/^-?[1-9]\d{0,12}$/.test(uid)?pedigree.member(+uid):null})
   res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(body)
  }catch{res.writeHead(503).end()}
  return
 }
 if(file==='/ping'){
  res.writeHead(204,{'Cache-Control':'no-store'}).end();return
 }
 if(file==='/health'){
 res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({app:'Tide',system:status(),version:'1.0.1',tick:w.tick,fish:w.animals.length,eco:measures(),habitat:w.eco.habitat,web:w.eco.web,life:{nests:w.life.nests.length,eggs:w.life.nests.reduce((n,f)=>n+(f.laid<=w.life.now?f.count:0),0),young:w.life.young.length,hatched:w.life.hatched,departed:w.life.departed,archived:w.life.archive.length,deaths:w.life.succession.deaths,returns:w.life.succession.returns,immigrants:w.life.succession.immigrants},sky:weather.current(),online:clients.size,uptime:Math.round(process.uptime()),lastSave,MB:Math.round(process.memoryUsage().rss/1048576)}));return
 }
 if(!assets.has(file)){res.writeHead(404).end();return}
 const buf=assets.get(file)
 res.writeHead(200,{'Content-Type':mime[extname(file)],'Content-Length':buf.length,'Cache-Control':file==='/reef.png'?'public, max-age=86400':'no-cache'})
 res.end(req.method==='HEAD'?undefined:buf)
})
let due=performance.now()
function pump(){
 const now=performance.now()
 let ticks=0
 const bites=[]
 const oldWaste=w.eco.uneaten
 while(now>=due&&ticks<4){bites.push(...step(w,sky.rest));ticks++;due+=dt*1000}
 if(bites.length||w.eco.uneaten!==oldWaste)changed=true
 if(bites.length&&clients.size){
  sendToAll('bites',bites)
 }
 if(now-due>500)due=now+dt*1000
 if(ticks&&clients.size){
 const packet='data: '+Buffer.from(frame(w).buffer).toString('base64')+'\n\n'
 for(const res of clients)if(!res.writableNeedDrain)res.write(packet)
 }
 setTimeout(pump,Math.max(2,due-performance.now()))
}
function online(){console.log('Tide 1.0.1',w.tick,w.animals.length);pump()}
if(socketPath){
 mkdirSync(join(socketPath,'..'),{recursive:true,mode:0o700})
 if(existsSync(socketPath)){if(!lstatSync(socketPath).isSocket())throw Error('Bad socket path');unlinkSync(socketPath)}
 server.listen(socketPath,()=>{chmodSync(socketPath,0o600);online()})
}else server.listen(port,'127.0.0.1',online)
setInterval(save,60000)
for(const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>{process.exit(save()?0:1)})
