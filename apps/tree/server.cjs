'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),z=require('node:zlib');
const {DatabaseSync}=require('node:sqlite');
const E=require('./engine.js');
const kind=process.env.WORLD_KIND,tree=kind==='tree';
const tempo=tree?require('./web/tempo.js'):null;
if(!['tree','ants'].includes(kind))throw Error('Unknown world');
process.umask(0o077);
const store=path.resolve(process.env.WORLD_DATA||'data'), socket=path.join(store,'app.sock');
fs.mkdirSync(store,{recursive:true,mode:0o700});
const lock=path.join(store,'owner.pid');
let busyToken=false;
{
 if(fs.existsSync(lock)){
  const pid=Number(fs.readFileSync(lock,'utf8'));
  if(pid>0){try{process.kill(pid,0);throw Error('World in use')}catch(e){if(e.code!=='ESRCH')throw e}}
  fs.unlinkSync(lock)
 }
 fs.writeFileSync(lock,String(process.pid),{flag:'wx'});busyToken=true;
}
const db=new DatabaseSync(path.join(store,'world.sqlite'));
db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=2000;
CREATE TABLE IF NOT EXISTS frames(tick INTEGER PRIMARY KEY, stamp INTEGER NOT NULL, reason TEXT NOT NULL, state BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS events(k TEXT PRIMARY KEY, tick INTEGER NOT NULL, story TEXT NOT NULL);`);
const prep=q=>db.prepare(q);
const meta=prep("SELECT json FROM meta WHERE k='clock'");
const clockSave=prep("INSERT OR REPLACE INTO meta VALUES('clock',?)");
const save=prep('INSERT OR REPLACE INTO frames VALUES(?,?,?,?)');
const frameAt=prep('SELECT tick,state FROM frames WHERE tick<=? ORDER BY tick DESC LIMIT 1');
const pinEvent=prep('INSERT OR IGNORE INTO events VALUES(?,?,?)');
const pastNotes=prep('SELECT story FROM events ORDER BY tick DESC, rowid DESC LIMIT 500');
const trim=prep('DELETE FROM frames WHERE tick>0 AND tick<? AND tick%?<>0 AND reason=?');
const pack=w=>z.deflateRawSync(JSON.stringify(w),{level:2});
const unpack=buf=>JSON.parse(z.inflateRawSync(buf));
const hour=3600000;
const existing=meta.get();
let timer=existing?JSON.parse(existing.json):{version:1,kind,createdMs:Date.now(),tick:0,speed:tree?1:24,carry:0,running:true,stamp:Date.now(),lastWeather:null};
if(timer.kind!==kind||timer.version!==1)throw Error('Incompatible store');
if(!existing&&frameAt.get(Number.MAX_SAFE_INTEGER))throw Error('Missing clock');
const row=existing?frameAt.get(timer.tick):null;
if(existing&&(!row||row.tick!==timer.tick))throw Error('Missing state');
let world=existing?unpack(row.state):E.create(Number(process.env.WORLD_SEED||31001),timer.createdMs);
let weather=timer.lastWeather||null;
// These plates are independent of the short-term restart checkpoints. Keep a
// compressed, renderable tree, not the nested history, for each Shanghai noon.
const photos=tree?createAlbum():null;
function createAlbum(){
 db.exec(`CREATE TABLE IF NOT EXISTS tree_noon(
   tick INTEGER PRIMARY KEY, at INTEGER NOT NULL, year INTEGER NOT NULL,
   day TEXT NOT NULL UNIQUE, caption TEXT NOT NULL, height REAL, spread REAL, plate BLOB NOT NULL);
   CREATE INDEX IF NOT EXISTS tree_year ON tree_noon(year,tick);`);
 const put=prep('INSERT OR IGNORE INTO tree_noon VALUES (?,?,?,?,?,?,?,?)');
 const recent=prep('SELECT count(*) AS count,max(at) AS latestAt FROM tree_noon');
 const years=prep('SELECT DISTINCT year FROM tree_noon ORDER BY year DESC');
 const yearsList=prep('SELECT tick,at,caption FROM tree_noon WHERE year=? ORDER BY tick');
 const size=prep('SELECT max(height) AS height,max(spread) AS spread FROM tree_noon');
 const photo=prep('SELECT plate FROM tree_noon WHERE tick=?');
 function snap(w){
  const at=w.createdMs+w.tick*hour,c=E.cal(at);
  if(w.tick && c.hour!==12)return;
  const f=E.frame(w);
  put.run(w.tick,at,c.y,c.date,f.stageLabel,f.height,Math.max(0,...f.branches.map(b=>Math.abs(b.x))),
    pack({...f,tick:w.tick,createdMs:w.createdMs,climate:w.climate}));
 }
 // On migration only, recover observed frames; do not invent missing days.
 if(existing&&!recent.get().count){
  db.exec('BEGIN IMMEDIATE');
  try{
   for(const row of prep('SELECT tick,state FROM frames WHERE tick=0 OR (tick+?)%24=12 ORDER BY tick').iterate(E.cal(world.createdMs).hour))snap(unpack(row.state));
   db.exec('COMMIT')
  }catch(err){db.exec('ROLLBACK');throw err}
 }
 return {snap,summary:()=>recent.get(),info(year){
  const all=years.all().map(a=>a.year),y=year||all[0];
  return {...recent.get(),...size.get(),years:all,year:y,list:yearsList.all(y)}
 },get(tick){const row=photo.get(tick);return row?unpack(row.plate):null}}
}
const assets=new Map();
const mimes={'.mp3':'audio/mpeg','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const web=path.join(__dirname,'web');
for(const file of fs.readdirSync(web)){
 const mime=mimes[path.extname(file)];
 if(mime&&/^[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(file))assets.set('/'+file,[mime,fs.readFileSync(path.join(web,file))]);
}
assets.set('/',assets.get('/index.html'));
const engine=fs.readFileSync(path.join(__dirname,'engine.js'),'utf8');
assets.set('/engine.js',[mimes['.js'],Buffer.from(tree?engine:'(function(){const module={exports:{}};\n'+engine+'\nself.Colony=module.exports;})();')]);
let cache=null;
function current(){if(!cache)cache=E.view(world);return cache}
const number=n=>Number(n).toLocaleString('zh-CN');
function antNews(v){
 const events=[...v.events,...v.milestones].filter(e=>e&&e.title&&Number.isFinite(e.hour));
 const unique=new Map(events.map(e=>[e.id+'-'+e.hour+'-'+e.title,e]));
 return Array.from(unique.values()).sort((a,b)=>a.hour-b.hour).map(e=>({key:'ant:'+e.id+':'+e.hour+':'+e.type,title:e.title,detail:e.text||v.stage,sim:'模拟第 '+(1+Math.floor(e.hour/24))+' 天',hour:e.hour,ant:e.ant||0,type:e.type}))
}
function summary(){
 if(tree){const s=E.summary(world);s.archive=photos.summary();if(timer.tick<24)s.clock='落种 '+timer.tick+' 小时';s.events.reverse();
  if(timer.simulated||timer.speed>1)s.clock+=' · '+timer.speed+'×';
  return s}
 const v=current(),c=v.counts;
 return {running:timer.running&&!v.ended,clock:'模拟第 '+number(v.day)+' 天 · '+v.season,summary:v.ended?'这一巢已结束，留下了完整的生活记录。':v.stage+'。'+(c.workers?'巢中有 '+number(c.workers)+' 只工蚁，完成了 '+number(v.stats.deliveries)+' 次交付。':c.eggs+c.larvae+c.pupae?'蚁后正在独自照料第一窝。':v.nest.sealed?'巢口已经封上，蚁后独自守在地下。':v.hour?'蚁后正在泥土里开挖第一间巢室。':'一只刚落地的蚁后在草丛间寻找安身处。'),metrics:[{label:'工蚁',value:number(c.workers)+' 只'},{label:'卵 / 幼虫 / 蛹',value:[c.eggs,c.larvae,c.pupae].join(' / ')}],cursor:{tick:v.hour,born:v.stats.born,laid:v.stats.laid},events:antNews(v).filter(e=>v.milestones.some(m=>e.hour===m.hour&&e.type===m.type)||['evac','winter','spring','flight','end','deathQueen'].includes(e.type)).slice(-24)};
}
function commit(reason){
 const data=pack(world);
 db.exec('BEGIN IMMEDIATE');
 try{
  save.run(timer.tick,Date.now(),reason,data);
  if(tree)photos.snap(world);
  clockSave.run(JSON.stringify(timer));
  if(!tree){
   for(const e of antNews(current()))if(e.hour===timer.tick)pinEvent.run(e.key,e.hour,JSON.stringify(e));
  }
  // Keep the current 7 days hourly, a year daily, and monthly checkpoints thereafter.
  if(timer.tick%24===0||tree){
   trim.run(timer.tick-24*7,24,'auto');
   trim.run(timer.tick-365*24,720,'auto');
  }
  db.exec('COMMIT');pendingTree=false
 }catch(e){db.exec('ROLLBACK');throw e}
}
let pendingTree=false;
if(!existing)commit('start');
function readWeather(){
 return new Promise(resolve=>{
  const weatherSocket=process.env.TIDE_SOCK||path.join(store,'..','..','tide-reef/data/app.sock');
  const req=http.get({socketPath:weatherSocket,path:'/health',headers:{host:'localhost','x-portal-role':'viewer'},agent:false},res=>{
   let s='';res.setEncoding('utf8');res.on('data',p=>{s+=p;if(s.length>128000)req.destroy()});
   res.on('error',()=>resolve(null));res.on('end',()=>{
    try{
     const {sky}=JSON.parse(s),w=sky.weather;
     if(sky.status!=='fresh'||!Number.isFinite(w.temp)||!Number.isFinite(w.observed)||Math.abs(w.observed*1000-Date.now())>7200000)return resolve(null);
     resolve({temp:w.temp,condition:w.name,rainMM:w.rain||0,wind:Math.round((w.wind||0)*360)/100,cloud:w.cloud,observed:w.observed*1000,source:'Open-Meteo · 上海浦东',rise:sky.rise*1000,set:sky.set*1000})
    }catch{resolve(null)}
   })
  });req.on('error',()=>resolve(null));req.setTimeout(2200,()=>{req.destroy();resolve(null)})
 })
}
function freshness(){return weather&&Math.abs(Date.now()-weather.observed)<7200000?weather:null}
async function updateWeather(){
 const live=await readWeather();
 if(live){
  weather=live;timer.lastWeather=live;
  // The bay reports accumulated precipitation for each distinct observation.
  // Collect only once per timestamp and convert m/s to km/h for the tree.
  timer.samples=[...(timer.samples||[]).filter(s=>s.observed!==live.observed&&s.observed>live.observed-3*hour),live].slice(-32)
 }
}
function localClimate(target){
 const observations=(timer.samples||[]).filter(s=>s.observed>target-hour&&s.observed<=target);
 if(!observations.length)return null;
 const mean=k=>observations.reduce((sum,v)=>sum+v[k],0)/observations.length;
 return {...observations.at(-1),temp:mean('temp'),cloud:mean('cloud'),wind:Math.max(...observations.map(s=>s.wind)),rainMM:observations.reduce((sum,v)=>sum+v.rainMM,0)}
}
let lastClockSave=timer.stamp;
function progress(){
 const now=Date.now();
 if(tree){
  tempo.advance(timer,now,tick=>{
   const target=timer.createdMs+tick*hour;
   const sky=timer.simulated?null:localClimate(target);
   E.advance(world,1,sky);cache=null;pendingTree=true;return world.stage
  },done=>{
   // A fast run needs one durable checkpoint per day, not thousands of
   // full history copies. A restart replays uncommitted hours from its stamp.
   if(done||timer.speed<1440||E.cal(timer.createdMs+timer.tick*hour).hour===12){
    commit('auto');lastClockSave=now
   }
  });
  if(now-lastClockSave>=60000){
   if(pendingTree)commit('auto');else clockSave.run(JSON.stringify(timer));
   lastClockSave=now
  }
  return
 }
 if(!timer.running){timer.stamp=now;return}
 const real=Math.max(0,now-timer.stamp);
 timer.stamp=now;
 timer.carry+=real*timer.speed/hour;
 const n=Math.min(48,Math.floor(timer.carry));
 for(let i=0;i<n;i++){
  E.advance(world,1,null);cache=null;timer.tick++;timer.carry-=1;
  if(current().ended)timer.running=false;
  commit('auto');lastClockSave=now;
  if(!timer.running)break;
 }
 if(now-lastClockSave>60000){clockSave.run(JSON.stringify(timer));lastClockSave=now}
}
if(!tree&&existing)timer.stamp=Date.now(); // the simulated season freezes during a power loss
function state(admin,light=false){
 const simulated=tree&&(timer.simulated||timer.speed>1);
 let view=current();
 if(light){
  const f=view.frames.find(x=>x.at<=view.at-55*24*hour)||view.frames.at(-1);
  view={...view,frames:f?[f]:[]}
 }
 return {admin,view,weather:tree?(simulated?{...(view.climate?.estimate?view.climate:E.weatherAt(world,view.at)),estimate:true}:freshness()):null,
  ...(tree?{simulated:!!simulated,run:timer.run||null,reached:timer.reached||null}:{}),createdMs:timer.createdMs,updated:Date.now(),running:timer.running,speed:timer.speed,tick:timer.tick,portion:Math.min(1,timer.carry),preview:false}}
function apply(action,body){
 progress();
 if(tree){
  if(action==='speed'){
   if(timer.carry>=1)throw Error('Catching up');
   tempo.choose(timer,world.stage,body.value,body.goal);commit('setting');lastClockSave=timer.stamp;return
  }
  if(action!=='name'||typeof body.name!=='string'||body.name.length>72)throw Error('Bad action');
  const copy=structuredClone(world);
  E.control(copy,action,body);world=copy;
 }else{
  if(action==='speed'&&[1,6,24,72,144].includes(body.value))timer.speed=body.value;
  else if(action==='running'&&typeof body.value==='boolean'&&!current().ended)timer.running=body.value;
  else throw Error('Bad action')
 }
 cache=null;commit('setting');
}
const app=http.createServer({maxHeaderSize:8192},(req,res)=>{
 async function serve(){
  const send=(value,code=200)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(value))};
  const reject=n=>send({ok:false},n);
  const role=req.headers['x-portal-role'],admin=role==='admin';
  if(!admin&&role!=='viewer')return reject(403);
  const url=new URL(req.url,'http://localhost'),route=url.pathname;
  if(req.method==='GET'){
   if(assets.has(route)){const [mime,b]=assets.get(route);res.writeHead(200,{'Content-Type':mime});return res.end(b)}
   if(route==='/api/state'){
    if(tree&&timer.speed>1)progress();
    return send(state(admin,tree&&url.searchParams.get('light')==='1'))
   }
   if(route==='/api/summary')return send(summary());
   if(tree){
    if(route==='/api/copy')return send(world);
    if(route==='/api/archive'){
     const year=url.searchParams.get('year');
     if(year!==null&&!/^\d{4}$/.test(year))return reject(400);
     return send(photos.info(Number(year)))
    }
    if(route==='/api/plate'){
     const raw=url.searchParams.get('tick');
     if(!/^\d{1,10}$/.test(raw||''))return reject(400);
     const v=photos.get(Number(raw));
     return v?send(v):reject(404)
    }
   }
   if(!tree){
    const num=key=>{const s=url.searchParams.get(key);return s&&/^\d{1,13}$/.test(s)?Number(s):NaN};
    if(route==='/api/journal')return send(pastNotes.all().map(r=>JSON.parse(r.story)));
    if(route==='/api/detail'){const id=num('id');return Number.isSafeInteger(id)?send(E.detail(world,id)):reject(400)}
    if(route==='/api/frame'||route==='/api/copy'){
     const tick=num('hour');if(!Number.isSafeInteger(tick)||tick>timer.tick)return reject(400);
     const frame=frameAt.get(tick);if(!frame||tick-frame.tick>719)return reject(404);
     const w=unpack(frame.state);
     if(frame.tick<tick)E.advance(w,tick-frame.tick);
     if(route==='/api/copy')return send(w);
     const frameView=E.view(w),ant=num('ant');
     if(ant&&!frameView.ants.some(x=>x.id===ant)){const q=E.detail(w,ant);if(q?.alive)frameView.ants.splice(399,1,q)}
     return send(frameView);
    }
   }
   return reject(404)
  }
  if(req.method!=='POST'||route!=='/api/control'||!admin||req.headers['x-evoworld']!=='1'||req.headers['content-type']!=='application/json')return reject(403);
  const parts=[];let bytes=0;for await(const chunk of req){bytes+=chunk.length;if(bytes>4096)return reject(413);parts.push(chunk)}
  try{const b=JSON.parse(Buffer.concat(parts));apply(b.action,b)}catch{return reject(400)}
  return send(state(true))
 }
 res.setHeader('Cache-Control','no-store');
 serve().catch(e=>{console.warn('Request failed',e.message);if(!res.headersSent)res.writeHead(500);res.end()})
});
function listen(){
 if(fs.existsSync(socket)){if(!fs.lstatSync(socket).isSocket())throw Error('Unexpected path');fs.unlinkSync(socket)}
 app.listen(socket,()=>{fs.chmodSync(socket,0o600);console.log(kind,'ready',timer.tick)})
}
function finish(){
 app.close();
 if(busyToken){progress();if(tree&&pendingTree)commit('auto');else clockSave.run(JSON.stringify(timer));db.close();fs.unlinkSync(lock)}
 process.exit(0)
}
async function start(){
 if(tree)await updateWeather();
 progress();listen();
 if(tree){
  const pulse=()=>{progress();setTimeout(pulse,timer.carry>=1?20:timer.speed>=8640?250:timer.speed>=1440?900:3000)};
  pulse()
 }else setInterval(progress,3000);if(tree)setInterval(updateWeather,300000);
 process.on('SIGTERM',finish);process.on('SIGINT',finish);
}
start().catch(e=>{console.error(e.message);process.exit(1)});
