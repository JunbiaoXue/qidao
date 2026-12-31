'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const sea=require('./seasons');
const archive=require('./archive');
const {World,DAY}=require('./world');
process.umask(0o077);
const dir=process.env.WORLD_DATA||process.env.STORE||path.join(__dirname,'data');
fs.mkdirSync(dir,{recursive:true,mode:0o700});
const store=archive(dir),{w,db,checkpoint}=store;
const parallel=require('./parallel')(dir,w),evo=require('./evolution');
const find=db.prepare('SELECT id,parent,g,c,t FROM kin WHERE id=?');
const actions=db.prepare('SELECT seq,t,info FROM actions WHERE seq<? ORDER BY seq DESC LIMIT 80');
function sync(){if(store.pending())checkpoint()}
function status(id){
 let item=w.b.find(b=>b.id===id);
 if(!item)return null;
 return {id,genes:item.genes,sex:item.sex,nodes:item.nodes,trace3:item.trace3,mode:item.mode,nick:evo.moniker(item),donor:item.donor,line:item.line,fin:item.fin,crossings:item.crossings,attention:item.attention,signal:item.response,mem:item.mem,site:item.site,clan:item.clan,tr:item.tr,root:item.root,hp:item.hp,bites:item.bites,kills:item.kills,scraps:item.scraps,attack:item.attack,p:item.p,eaten:item.eaten,kids:item.kids,z:item.z,h:item.h,o:item.o,w:item.w,target:item.target,limit:item.limit};
}
let revision=0,acc=0,prev=performance.now();
function advance(){
 const t=performance.now(),dt=Math.min(1000,t-prev);prev=t;
 if(closing||w.paused)return;
 acc+=dt*w.speed*8/1000;
 while(acc>=1){w.step();revision++;acc--;if(w.tick%DAY===0)checkpoint()}
}
setInterval(advance,31);
setInterval(()=>{if(!closing&&!w.paused)checkpoint()},20000);
const clients=new Set();
setInterval(()=>{
 if(closing||!clients.size)return;
 let packet;
 for(const s of clients){
  if(s.res.writableLength>131072){if(++s.blocked>25)s.res.destroy();continue}
  s.blocked=0;
  if(s.rev===revision){if(Date.now()-s.time>5000){s.res.write(': ping\n\n');s.time=Date.now()}continue}
  packet??=w.packet();
  const d=Math.floor(w.tick/DAY);
  const frame={...packet,animals:s.day===-1?require('./ecology').animals:undefined,write:s.edit,detail:status(s.id),history:d===s.day?undefined:w.history};
  s.res.write('data: '+JSON.stringify(frame)+'\n\n');s.day=d;s.rev=revision;s.time=Date.now();
 }
},155);
function action(p){
 if(p.op==='pause'&&typeof p.value==='boolean')w.paused=p.value;
 else if(p.op==='speed'&&[1,2,4,8].includes(p.value))w.speed=p.value;
 else if(p.op==='supply'&&Number.isInteger(p.value)&&p.value>=0&&p.value<=300){w.supply=p.value;w.log('食物补给调整至每天 '+w.supply+' 颗')}
 else if(p.op==='drag'&&[.35,1,2,4].includes(p.value)){w.drag=p.value;w.log('移动能耗调整至 '+w.drag+' 倍')}
 else if(p.op==='predation'&&typeof p.value==='boolean'){w.predation=p.value;w.log(p.value?'已开启捕食':'已暂停捕食')}
 else if(p.op==='gates'&&['auto','open','closed'].includes(p.value)){
  w.eco.gates=p.value;w.log('潮道 · '+({auto:'随潮汐',open:'常开',closed:'关闭'})[p.value])
 }
 else if(p.op==='social'&&typeof p.value==='boolean'){
  w.eco.social=p.value;if(!p.value)w.eco.signals=[];w.log('群体信号 · '+(p.value?'开启':'关闭'))
 }
 else if(p.op==='release'){if(!require('./biosphere').release(w,p.value))return false}
 else if(p.op==='universe'){if(!parallel.run(p.value))return false}
 else if(p.op==='disaster'){
  if(typeof p.value!=='string'||!(/^(wave|rise|dry|volcano|clear)[0-3]$/).test(p.value)||!evo.disaster(w,p.value.slice(0,-1),+p.value.at(-1),true))return false
 }
 else if(p.op==='weather'){if(!sea.intervene(w,p.value))return false}
 else if(p.op==='feed'&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.y>=0&&p.x<1440&&p.y<900)w.pulse(p.x,p.y);
 else return false;
 store.action(p.op==='feed'?{op:p.op,x:p.x,y:p.y}:{op:p.op,value:p.value});
 revision++;checkpoint();return true;
}
const bundle=['creatures.js','app.js','field.js'].map(f=>fs.readFileSync(path.join(__dirname,'public',f),'utf8')).join('\n;\n');
const files={'/creatures.js':['creatures.js','text/javascript'],'/':['index.html','text/html'],'/app.js':['app.js','text/javascript'],'/style.css':['style.css','text/css']};
if(fs.existsSync(path.join(__dirname,'public/tide.mp3')))files['/tide.mp3']=['tide.mp3','audio/mpeg'];
const server=http.createServer({maxHeaderSize:8192},(req,res)=>{
 const send=(obj,code=200)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(obj))};
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
 const edit=req.headers['x-portal-role']==='admin';
 if(!edit&&req.headers['x-portal-role']!=='viewer')return send({error:'private'},403);
 const url=new URL('http://local'+req.url),route=url.pathname,id=Number(url.searchParams.get('id'));
 if(req.method==='GET'){
  if(route==='/app.js'){res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});return res.end(bundle)}
  if(route==='/'&&!files['/tide.mp3']){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
   return res.end(fs.readFileSync(path.join(__dirname,'public/index.html'),'utf8').replace(/<div id="soundtrack">.*?<\/div>/,''));
  }
  if(Object.hasOwn(files,route)){
   const [f,mime]=files[route];res.writeHead(200,{'Content-Type':mime==='audio/mpeg'?mime:mime+'; charset=utf-8'});
   fs.createReadStream(path.join(__dirname,'public',f)).on('error',()=>res.destroy()).pipe(res);return;
  }
  if(route==='/universe')return send(parallel.get());
  if(route==='/movies'){sync();return send({events:store.movies.all(),fossils:w.evo.fossils})}
  if(route==='/clip'){const c=Number.isSafeInteger(id)&&id>0&&store.movies.clip(id);return c?send(c):send({error:'no clip'},404)}
  if(route==='/cycle')return send({history:w.bio.history,legacy:w.bio.legacy});
  if(route==='/catalog'){const {animals,resources}=require('./ecology');return send({animals,resources})}
  if(route==='/health')return send({ok:true,tick:w.tick,n:w.b.length,born:w.born,edit,paused:w.paused,speed:w.speed,day:DAY});
  if(route==='/family'&&Number.isSafeInteger(id)&&id>0&&id<=w.born){
   sync();const t=url.searchParams.get('t');return send(store.tree(id,t===null?null:Number(t)));
  }
  if(route==='/standings')return send(store.standings());
  if(route==='/seasons')return send(store.seasons());
  if(route==='/actions'){const seq=Number(url.searchParams.get('before'));return send(actions.all(Number.isSafeInteger(seq)&&seq>0?seq:Number.MAX_SAFE_INTEGER).map(row=>({t:row.t,seq:row.seq,...JSON.parse(row.info)})))}
  if(route==='/founder12'){res.setHeader('Content-Disposition','attachment; filename="EvoWorld-Founder-12.json"');return send(store.info(12,true))}
  if(route==='/kin'&&Number.isSafeInteger(id)&&id>0){
   sync();const rows=[];let n=id;
   for(let j=0;j<32&&n;j++){
    let b=find.get(n);
    if(!b)break;
    rows.push(b);n=b.parent;
   }
   return send({rows,next:n});
  }
  if(route==='/stream'){
   if(clients.size>=16)return send({error:'busy'},503);
   res.writeHead(200,{'Content-Type':'text/event-stream','Connection':'keep-alive','X-Accel-Buffering':'no'});
   res.write('retry: 2000\n\n');
   const s={res,id,rev:-1,day:-1,edit,time:0,blocked:0};clients.add(s);res.on('close',()=>clients.delete(s));return;
  }
 }
 if(req.method==='POST'&&route==='/control'){
  if(!edit||req.headers['x-evoworld']!=='1'||req.headers['content-type']!=='application/json')return send({error:'view only'},403);
  let buf='';req.on('data',ch=>{buf+=ch;if(buf.length>512)req.destroy()});
  req.on('end',()=>{let p;try{p=JSON.parse(buf)}catch{return send({error:'invalid'},400)}
   if(!p||!action(p))return send({error:'invalid'},400);
   send({ok:true});
  });return;
 }
 send({error:'missing'},404);
});
let closing=false;
function finish(){if(closing)return;closing=true;server.close();checkpoint();parallel.close(()=>{db.close();process.exit(0)})}
process.on('SIGINT',finish);process.on('SIGTERM',finish);
const socket=path.join(dir,'app.sock');
if(fs.existsSync(socket)&&fs.lstatSync(socket).isSocket())fs.unlinkSync(socket);
server.listen(socket,()=>{fs.chmodSync(socket,0o600);console.log('EvoWorld 3.0 ready',w.tick,w.b.length)});
