'use strict';
// Rebuild a bounded portion of a night from an immutable origin, then advance
// the shared simulation only when observed. No write API and no wall-clock timer.
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const S = require('./web/swarm.js');
process.umask(0o077);
const dir = path.resolve(process.env.WORLD_DATA || 'data'), sock = path.join(dir,'app.sock');
fs.mkdirSync(dir, {recursive:true,mode:0o700});
const meta = path.join(dir,'origin.json');
if (!fs.existsSync(meta)) {
  const tmp = meta+'.'+process.pid;
  const seed = require('node:crypto').randomInt(1,2147483647);
  fs.writeFileSync(tmp,JSON.stringify({created:Date.now(),seed,version:1})+'\n',{flag:'wx',flush:true});
  try { fs.linkSync(tmp,meta); }
  catch (e) { if(e.code!=='EEXIST') throw e; }
  finally { fs.unlinkSync(tmp); }
}
const origin = JSON.parse(fs.readFileSync(meta,'utf8'));
if (!Number.isSafeInteger(origin.created) || !Number.isSafeInteger(origin.seed) || origin.version!==1)
  throw Error('Unrecognised clock');
const types = {js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',mp3:'audio/mpeg'};
const web = path.join(__dirname,'web'), assets = new Map();
for (const name of fs.readdirSync(web)) {
  const mime=types[path.extname(name).slice(1)];
  if (mime && /^[a-z]+\.[a-z0-9]+$/.test(name)) assets.set('/'+name,[mime,fs.readFileSync(path.join(web,name))]);
}
assets.set('/',assets.get('/index.html'));
let w;
const pct = r => Math.round(100*r);
function sample(state) {
  const stamp = Date.now(), {tick,night,k,frac} = S.at(origin,stamp);
  if (!w || w.night!==night || w.k>k) w=S.create(origin.seed,night);
  S.advance(w,k);
  if (state===true) return {tick,stamp,frac,...S.snapshot(w)};
  const m = S.measure(w), sync=pct(m.sync), link=pct(m.link), events=[];
  if (state==='plate') return {tick,m:{night,sync,lit:m.lit,west:pct(m.west),east:pct(m.east),link},scene:S.frame(w)};
  const clock = '第 '+night+' 夜 · '+Math.floor(k/S.FPS/60)+' 分';
  const day = new Date(stamp+8*3600e3).toISOString().slice(0,10);
  if (sync>=82 && m.lit>=54) {
    events.push({key:'shine:'+day,sim:clock,at:stamp,title:'两岸有 '+m.lit+' 只萤火虫一起亮了起来',
      detail:'这一刻，芦苇湾两岸的合拍度是 '+sync+'%。整片水湾一共有 '+S.N+' 只萤火虫。'});
  }
  return {running:true,clock,summary:(link<24?'雾气隔开了两岸':link>72?'雾散了，两岸又能彼此看见':'薄雾正从河面飘过')+'。合拍度 '+sync+'%。',
    metrics:[{label:'合拍度',value:sync+'%'},{label:'发光',value:m.lit+' 只'},{label:'透光',value:link+'%'}],
    cursor:{tick,night,sync,lit:m.lit},events};
}
const server = http.createServer({maxHeaderSize:8192}, (req,res)=>{
  const send=(code,mime,data)=>{
    res.writeHead(code,{'Content-Type':mime+(mime.startsWith('audio/')?'':'; charset=utf-8'),
      'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(data);
  };
  const json = (body,code=200)=>send(code,'application/json',JSON.stringify(body));
  if (req.method!=='GET'||!['admin','viewer'].includes(req.headers['x-portal-role'])) return json({ok:false},403);
  const name = req.url.split('?')[0];
  if (assets.has(name)) return send(200,...assets.get(name));
  if (name==='/api/plate') return json(sample('plate'));
  if (name==='/api/state'||name==='/api/summary') return json(sample(name==='/api/state'));
  json({ok:false},404);
});
server.on('error',e=>{console.error(e.message);process.exit(1)});
function listen() {
  server.listen(sock,()=>{fs.chmodSync(sock,0o600); console.log('firefly ready',sample(false).cursor.night)});
}
if (fs.existsSync(sock)) {
  if (!fs.lstatSync(sock).isSocket()) throw Error('Unexpected path');
  const prior = require('node:net').connect(sock);
  prior.once('connect',()=>{prior.end();console.error('Already serving this bay');process.exit(1)});
  prior.once('error',e=>{if(e.code!=='ECONNREFUSED')throw e;fs.unlinkSync(sock);listen()});
} else listen();
for (const s of ['SIGTERM','SIGINT']) process.on(s,()=>server.close(()=>process.exit(0)));
