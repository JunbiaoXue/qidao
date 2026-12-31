'use strict';
// One engine per user service, shared by all portal sessions. No TCP listener.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {spawn} = require('node:child_process');
const {createInterface} = require('node:readline');
const {gzipSync, gunzipSync} = require('node:zlib');
process.umask(0o077);
const home = process.env.WORLD_DATA || path.join(__dirname,'data');
const dir = path.resolve(process.env.GENESIS_LIVE || path.join(home,'live'));
const engine = path.resolve(process.env.GENESIS_ENGINE || path.join(__dirname,'ocean'));
const file = name => path.join(dir, name);
const socket = path.join(home,'app.sock');
const read = name => JSON.parse(fs.readFileSync(file(name), 'utf8'));
const speeds = [1, 10, 30, 60];
const rate = v => speeds.includes(v);
const pack = value => gzipSync(JSON.stringify(value), {level: 2});
function atomic(name, bytes) {
  const dest = file(name);
  const tmp = dest + '.tmp';
  fs.writeFileSync(tmp, bytes, {flush: true, mode: 0o600});
  fs.renameSync(tmp, dest);
}
const DAY = 1200, START = 12000, KEEP = 100;
// Publish the UI and the real engine adapter without shipping a binary or a saved world.
const configured = fs.existsSync(engine) && fs.existsSync(file('initial/result.json'));
const baseline = configured ? read('initial/result.json') : null;
if (configured && (!baseline.complete || baseline.history.length !== 11 ||
    baseline.checkpoints.at(-1).state_sha256 !== '70b1aa9bd7dbebb6f751d880afd028df96fc75e380e24c0de27db0848ab73fcb'))
  throw Error('Unexpected baseline');
const prefs = configured && fs.existsSync(file('preferences.json')) ? read('preferences.json') : {speed: 10, running: true};
if (!rate(prefs.speed) || typeof prefs.running !== 'boolean') throw Error('Invalid preferences');
if(configured)fs.mkdirSync(file('days'), {recursive:true});
fs.mkdirSync(path.dirname(socket), {recursive:true});
const history = new Map();
function record(s) {
  history.set(s.tick, [s.tick, ...s.inventory.surface, s.dictionary, s.counts.joins, s.site_day.eligible_ticks]);
}
if(configured)baseline.history.forEach(record);
const dayName = t => 'days/day-' + t + '.gz';
const recent = !configured ? [] : fs.readdirSync(file('days')).filter(n => /^day-\d+\.gz$/.test(n))
  .map(n => Number(n.slice(4,-3))).filter(t => t > START && t%DAY === 0).sort((a,b)=>a-b);
for (const t of recent.slice(-KEEP)) {
  try {
    const {status,grid} = JSON.parse(gunzipSync(fs.readFileSync(file(dayName(t)))));
    if (status.tick===t && grid.length===16384) record(status);
  } catch (e) {console.error('Skipped incomplete history frame', t, e.message)}
}
function prune() {
  while (recent.length > KEEP) {
    const old = recent.shift();
    history.delete(old);
    fs.rmSync(file(dayName(old)), {force: true});
  }
}
prune();
let atlas, frame, live, fault = '', updated = 0, closing = false, sequence = 0, pending;
let samples = [];
let tps = 0;
const child = configured ? spawn(engine, ['--live', prefs.running ? 'run':'pause', String(prefs.speed)],
  {cwd: dir, stdio:['pipe','pipe','inherit']}) : null;
if(!configured) fault='太初尚未接入模拟引擎或初始世界。请配置 GENESIS_ENGINE 和 GENESIS_LIVE 后重启服务。';
function stopError(text) {
  if (closing) return;
  if (!fault) fault=text;
  if (pending) {clearTimeout(pending.guard);pending.done(false);pending=null}
  tps=0;
}
child?.on('error', e=>{console.error(e);stopError('无法启动模拟引擎')});
child?.stdin.on('error', ()=>stopError('控制管道已断开'));
child?.on('exit',(code,signal)=>{
  if (closing) process.exit(code === 0 ? 0 : 1);
  console.error('Engine stopped',code,signal);
  stopError('引擎已停止，存档保留。请检查服务日志。');
});
function capture(line) {
  const data=JSON.parse(line);
  if (data.atlas) {atlas=pack(data.atlas);return}
  const {status,grid,running,speed,saved,day_end,ack}=data;
  if (grid.length!==16384 || status.inventory.difference!==0) throw Error('invalid frame');
  const tick=status.tick;
  const now=Date.now();
  if (!live || running!==live.running || speed!==live.speed) samples=[];
  if (running) {
    samples.push([now,tick]);
    if(samples.length>8)samples.shift();
  }
  tps=samples.length>1 ? Math.round((tick-samples[0][1])*10000/Math.max(1,now-samples[0][0]))/10 : 0;
  frame=pack({status,grid});
  if ((day_end || !live) && tick>START && tick%DAY===0 && !history.has(tick)) {
    atomic(dayName(tick),frame);
    recent.push(tick);
    record(status);
    prune();
  }
  live={tick, running, speed, saved};
  updated=now;
  if (ack && pending && pending.id===ack) {
    if (prefs.running!==running || prefs.speed!==speed) {
      atomic('preferences.json', JSON.stringify({speed,running}));
      Object.assign(prefs,{speed,running});
    }
    clearTimeout(pending.guard);
    pending.done(true);
    pending=null;
  }
}
if(child)createInterface({input:child.stdout,crlfDelay:Infinity}).on('line',line=>{
  if (fault || closing) return;
  try {capture(line)} catch(e) {
    console.error(e);stopError('记录失败，已停止推进以保护存档。');child.stdin.end('0 quit\n');
  }
});
function command(line) {
  return new Promise(done=>{
    const id=++sequence;
    pending={id,done,guard:setTimeout(()=>{
      stopError('引擎未响应，正在保存。');
      child.stdin.end('0 quit\n');
    },15000)};
    child.stdin.write(id+' '+line+'\n');
  });
}
function earlier(t) {
  if (!history.has(t)) return null;
  if(t>START)return fs.readFileSync(file(dayName(t)));
  return pack({status:baseline.history[t/DAY],grid:read('initial/map-'+String(t).padStart(5,'0')+'.json')});
}
const assets = new Map([['/', ['index.html','text/html']], ['/app.js',['app.js','text/javascript']],
  ['/style.css',['style.css','text/css']], ['/map.js',['map.js','text/javascript']]]);
async function serve(req,res) {
  const send=(code,type,body)=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store'});res.end(body)};
  const json=(code,data)=>send(code,'application/json; charset=utf-8',JSON.stringify(data));
  const error=code=>json(code,{ok:false});
  const role=req.headers['x-portal-role'];
  const admin=role==='admin';
  if (!admin && role!=='viewer')return error(403);
  const url=new URL(req.url,'http://localhost');
  const r=url.pathname;
  if (req.method==='POST') {
    if (!admin || req.headers['x-evoworld']!=='1' || req.headers['content-type']!=='application/json')return error(403);
    if (r!=='/api/control')return error(404);
    let body='';
    for await (const chunk of req) {body+=chunk;if(body.length>256)return error(413)}
    let action,value;
    try {({action,value}=JSON.parse(body))}catch{return error(400)}
    if (!['run','pause','save','speed'].includes(action) || (action==='speed'&&!rate(value)))return error(400);
    if (closing || fault || !live)return error(503);
    if (pending)return error(409);
    const ok=await command(action==='speed'?'speed '+value:action);
    return json(ok?200:503,{ok,...live});
  }
  if (req.method!=='GET')return error(405);
  if (assets.has(r)) {
    const [name,mime]=assets.get(r);
    return send(200,mime+'; charset=utf-8',fs.readFileSync(path.join(__dirname,'web',name)));
  }
  if (r==='/api/state') {
    const delayed=!!live && live.running && Date.now()-updated>20000;
    return json(200,{admin,...live,tps,points:[...history.values()].filter(p=>p[0]<=(live?.tick??START)),
      fault:fault || (delayed?'模拟引擎暂未更新，正在等待响应。':''), ready:!!live, updated});
  }
  if (r==='/api/atlas' || r==='/api/frame') {
    if (!live)return error(503);
    const t=url.searchParams.get('tick');
    if(t!==null && (!/^\d{1,14}$/.test(t)||Number(t)>live.tick))return error(400);
    const payload = r==='/api/atlas' ? atlas : t===null ? frame : earlier(+t);
    if (!payload)return error(404);
    if (url.searchParams.get('plain')==='1')return send(200,'application/json',gunzipSync(payload));
    return send(200,'application/octet-stream',payload);
  }
  return error(404);
}
const server=http.createServer((req,res)=>{
  serve(req,res).catch(e=>{console.error(e.message);if(!res.headersSent)res.writeHead(500);res.end()});
});
if (fs.existsSync(socket)) {
  if (!fs.lstatSync(socket).isSocket()) throw Error('Bad socket path');
  fs.unlinkSync(socket);
}
server.listen(socket,()=>console.log('Genesis Live • 31001 • local socket ready'));
server.requestTimeout=20000;
function quit(){
  if (closing)return;
  closing=true;
  server.close();
  if(!child||child.exitCode!==null || child.signalCode!==null)process.exit(0);
  child.stdin.end('0 quit\n');
}
process.on('SIGTERM',quit);
process.on('SIGINT',quit);
