'use strict';
// One immutable origin + a deterministic renderer. No growing log of frame data
// and no write API. A restart simply replays this section at the current hour.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const G=require('./web/grove.js');
process.umask(0o077);
const dir=path.resolve(process.env.WORLD_DATA||'data'),sock=path.join(dir,'app.sock');
fs.mkdirSync(dir,{recursive:true,mode:0o700});
const meta=path.join(dir,'origin.json');
if(!fs.existsSync(meta)){
  const temp=meta+'.'+process.pid;
  fs.writeFileSync(temp,JSON.stringify({created:Date.now(),initial:203,version:1})+'\n',{flag:'wx',flush:true});
  try{fs.linkSync(temp,meta)}finally{fs.unlinkSync(temp)}
}
const origin=JSON.parse(fs.readFileSync(meta,'utf8'));
if(!Number.isSafeInteger(origin.created)||!Number.isSafeInteger(origin.initial)||origin.version!==1)throw Error('Unrecognised clock');
const mimetypes={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml'},assets=new Map();
for(const name of fs.readdirSync(path.join(__dirname,'web'))){
 const mime=mimetypes[path.extname(name)];if(mime&&/^[a-z]+\.[a-z]+$/.test(name))assets.set('/'+name,[mime,fs.readFileSync(path.join(__dirname,'web',name))])
}
assets.set('/',assets.get('/index.html'));
function now(){
 const elapsed=Math.max(0,Date.now()-origin.created),tick=origin.initial+Math.floor(elapsed/G.STEP);
 return {...G.frame(tick),tick,portion:(elapsed%G.STEP)/G.STEP,initial:origin.initial,step:G.STEP}
}
let cached,lastLog;
function summary(s){
 if(cached?.cursor.tick===s.tick)return cached;
 const w=G.compute(s.log,s.h),row=G.summary(w);
 if(s.log>1&&s.h<6){
   if(lastLog?.log!==s.log-1)lastLog=G.compute(s.log-1,G.DURATION-1);
   row.events=lastLog.events.concat(row.events)
 }
 return cached=row
}
const server=http.createServer({maxHeaderSize:8192},(req,res)=>{
 const send=(code,mime,data)=>{res.writeHead(code,{'Content-Type':mime+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(data)};
 const json=(data,code=200)=>send(code,'application/json',JSON.stringify(data));
 if(req.method!=='GET'||!['admin','viewer'].includes(req.headers['x-portal-role']))return json({ok:false},403);
 const where=req.url.split('?')[0];
 if(assets.has(where))return send(200,...assets.get(where));
 if(where==='/api/state')return json(now());
 if(where==='/api/summary')return json(summary(now()));
 json({ok:false},404)
});
server.on('error',e=>{console.error(e.message);process.exit(1)});
function listen(){server.listen(sock,()=>{fs.chmodSync(sock,0o600);console.log('fungi ready',now().tick)})}
if(fs.existsSync(sock)){
 if(!fs.lstatSync(sock).isSocket())throw Error('Unexpected path');
 const prior=require('node:net').connect(sock);
 prior.once('connect',()=>{prior.end();console.error('Already serving this log');process.exit(1)});
 prior.once('error',e=>{if(e.code!=='ECONNREFUSED')throw e;fs.unlinkSync(sock);listen()})
}else listen();
for(const sig of ['SIGTERM','SIGINT'])process.on(sig,()=>server.close(()=>process.exit(0)));
