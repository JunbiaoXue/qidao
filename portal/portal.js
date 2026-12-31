'use strict';
const https=require('node:https'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const auth=require('./accounts'),apps=require('./apps.json');
const bind=process.env.BIND||'127.0.0.1',port=Number(process.env.PORT||8443),host=bind+':'+port,origin='https://'+host;
const base=process.env.APP_BASE||path.join(__dirname,'..','.qidao');
const allowed=new Set(['127.0.0.1',...(process.env.QIDAO_CLIENTS||'').split(',').map(x=>x.trim()).filter(Boolean)]);
const cookie='__Host-portal',clients=new Set(),attempts=new Map();
const pem=process.env.PEM||path.join(__dirname,'tls');
const read=name=>fs.readFileSync(path.join(__dirname,name));
const lenses=new Set(['diopter','cell-art','drop','fly-shell','fly-art','orchard-floor','orchard',
 'finder-field','finder-record','finder-panel','finder-plate','finder'].map(n=>'/'+n+'.js'));
const files={
 '/':['index.html','text/html'],
 '/portal.css':['portal.css','text/css'],
 '/portal.js':['client.js','text/javascript'],
 '/trace.css':['trace.css','text/css'],
 '/trace.js':['trace.js','text/javascript'],
 '/cape.css':['cape.css','text/css'],
 '/screen.css':['screen.css','text/css'],
 '/screen.js':['screen.js','text/javascript'],
 '/notebook.css':['notebook.css','text/css'],
 '/book-art.js':['book-art.js','text/javascript'],
 '/book-ink.js':['book-ink.js','text/javascript'],
 '/book-print.js':['book-print.js','text/javascript'],
 '/book-editor.js':['book-editor.js','text/javascript'],
 '/notebook.js':['notebook.js','text/javascript'],
 '/film.css':['film.css','text/css'],
 '/home.css':['home.css','text/css'],
 '/film.js':['film.js','text/javascript'],
 '/plates.js':['plates.js','text/javascript'],
 '/home.js':['home.js','text/javascript'],
 '/atlas.js':['atlas.js','text/javascript'],
 '/letters.js':['letters.js','text/javascript'],
 '/postage.js':['postage.js','text/javascript'],
 '/mail.js':['mail.js','text/javascript'],
 '/mail.css':['mail.css','text/css'],
 '/edition.js':['edition.js','text/javascript'],
 '/post.js':['post.js','text/javascript'],
 '/post.css':['post.css','text/css'],
 '/favicon.svg':['favicon.svg','image/svg+xml'],
 '/favicon.ico':['favicon.ico','image/x-icon'],
 '/favicon-32.png':['favicon-32.png','image/png'],
 '/apple-touch-icon.png':['apple-touch-icon.png','image/png']
};
const store=process.env.PORTAL_STORE||path.join(__dirname,'data');
const catalog=require('./catalog').catalog(apps,store);
const {brand,needsBrand}=require('./branding.cjs');
const cinema=require('./cinema.cjs');
const tideLink=require('./tide-link23.cjs');
const personal=require('./personal').createPersonal(store);
const notebook=require('./notebook.cjs').createNotebook(store);
let island;
try{island=require('./island').createIsland(apps,base,store)}
catch{console.warn('Island feed offline; entry points remain available')}
let busy=0;
const svc=https.createServer({minVersion:'TLSv1.2',cert:fs.readFileSync(path.join(pem,'portal.crt')),key:fs.readFileSync(path.join(pem,'portal.key')),maxHeaderSize:8192},(req,res)=>{
 run(req,res).catch(()=>{if(!res.headersSent)res.writeHead(500);res.end()});
});
function endExpired(){
 for(const c of clients)if(!auth.user(c.token)){c.res.end();c.proxy.destroy();clients.delete(c)}
}
setInterval(endExpired,5000);
setInterval(()=>{auth.cleanup();for(const [k,v] of attempts)if(v.until<Date.now())attempts.delete(k)},60000);
function limit(key,max){
 let entry=attempts.get(key);if(!entry||entry.until<Date.now()){entry={n:0,until:Date.now()+300000};attempts.set(key,entry)}
 return ++entry.n>max;
}
function proxy(app,route,req,res,user,token){
 const headers={host:'localhost','x-portal-role':user.role};
 if(req.method==='POST'){
  headers['content-type']='application/json';
  if(req.headers['x-evoworld']==='1')headers['x-evoworld']='1';
 }
 const p=http.request({socketPath:path.join(base,app.socket),path:route,method:req.method,headers,agent:false},r=>{
  const mime=r.headers['content-type']||'application/octet-stream';
  r.on('error',()=>res.destroy());
  const resource=route.split('?')[0];
  if(req.method==='GET'&&r.statusCode===200&&needsBrand(app.id,resource)){
   const chunks=[];let bytes=0;
   r.on('data',chunk=>{bytes+=chunk.length;if(bytes>3*1024*1024){r.destroy();res.destroy()}else chunks.push(chunk)});
   r.on('end',()=>{
    if(res.destroyed||res.writableEnded)return;
    try{
     const text=tideLink(app.id,resource,brand(app.id,resource,Buffer.concat(chunks).toString('utf8'),catalog.get().names));
     res.writeHead(200,{'Content-Type':mime});res.end(text)
    }catch{res.writeHead(502);res.end()}
   });
   return;
  }
  res.writeHead(r.statusCode,{'Content-Type':mime});r.pipe(res);
 });
 const c={token,res,proxy:p};clients.add(c);
 p.on('error',()=>{if(!res.headersSent)res.writeHead(502);res.end()});
 res.on('close',()=>{p.destroy();clients.delete(c)});
 req.pipe(p);
}
async function run(req,res){
 const json=(data,code=200)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data))};
 const reject=(code=403)=>json({ok:false},code);
 const redirect=url=>{res.writeHead(303,{Location:url});res.end()};
 const file=(name,mime)=>{const b=read(name);res.writeHead(200,{'Content-Type':mime.startsWith('text/')?mime+'; charset=utf-8':mime});res.end(b)};
 res.setHeader('Cache-Control','private, no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
 const ip=req.socket.remoteAddress;
 if(req.headers.host!==host||!allowed.has(ip))return reject();
 if(!/^\/(?!\/)/.test(req.url)||req.url.includes('\\'))return reject(400);
 const url=new URL(req.url,origin),r=url.pathname;
 const get=req.method==='GET',media=cinema.owns(r);
 if(!get&&!(media&&req.method==='HEAD')&&(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json'))return reject();
 if(get&&Object.hasOwn(files,r))return file(...files[r]);
 const token=(req.headers.cookie||'').split(/;\s*/).find(v=>v.startsWith(cookie+'='))?.slice(cookie.length+1)||'';
 const setCookie=(v,ttl=604800)=>res.setHeader('Set-Cookie',cookie+'='+v+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+ttl);
 const user=auth.user(token);
 if(!get&&r.startsWith('/auth/')){
  if(req.headers['x-portal']!=='1')return reject();
  if(r==='/auth/logout'){auth.logout(token);setCookie('',0);endExpired();return json({ok:true})}
  if(r==='/auth/invite'){
   if(user?.role!=='admin')return reject();
   if(limit('invite'+ip,12))return reject(429);
   return json({code:auth.invite('viewer')});
  }
  if(!['/auth/register','/auth/login'].includes(r))return reject(404);
  if(limit('auth'+ip,24))return reject(429);
  const payload=[];let size=0;
  for await(const part of req){size+=part.length;if(size>4096)return reject(413);payload.push(part)}
  let input;try{input=JSON.parse(Buffer.concat(payload))}catch{return reject(400)}
  const {name,pw,code}=input||{};
  if(typeof name!=='string'||typeof pw!=='string'||!/^[a-z0-9_-]{3,32}$/.test(name)||pw.length===0||pw.length>128)return reject(400);
  if(busy>=2||limit('name'+name,12))return reject(429);
  busy++;
  let id;
  try{
   if(r==='/auth/register'){
    if(typeof code!=='string'||!/^[a-f0-9]{24}$/.test(code))return reject(400);
    id=await auth.register(name,pw,code)
   }else id=await auth.login(name,pw);
  }finally{busy--}
  if(!id)return reject(401);
  attempts.delete('name'+name);auth.logout(token);setCookie(auth.start(id));endExpired();return json({ok:true});
 }
 if(!user){
  if(get&&/^\/apps\/[a-z0-9-]+\/?$/.test(r)){
   // Keep a document's original deep link through sign-in, without a redirect
   // parameter. Until it authenticates, only the public portal shell is served.
   if(req.headers['sec-fetch-dest']==='document')return file(...files['/']);
   return redirect('/')
  }
  return reject(401);
 }
 if(media)return cinema.send(r,req,res,catalog.listing().apps,reject);
 if(get&&lenses.has(r))return file(r.slice(1),'text/javascript');
 if(get&&r==='/finder.css')return file('finder.css','text/css');
 if(get&&['/afterglow.js','/afterglow-worker.js','/trace-art.js','/trace-book.js'].includes(r))return file(r.slice(1),'text/javascript');
 if(get&&r==='/desk.js')return file('desk.js','text/javascript');
 if(get&&r==='/headland.js')return file('headland.js','text/javascript');
 if(get&&r==='/bay.js')return file('bay.js','text/javascript');
 if(get&&r==='/api/me')return json({name:user.name,admin:user.role==='admin',mode:personal.mode(user.id),...catalog.listing()});
 if(r==='/api/manage'){
  if(user.role!=='admin')return reject();
  if(get)return json(catalog.managed());
  if(req.headers['x-portal']!=='1')return reject();
  const chunks=[];let bytes=0;
  for await(const chunk of req){bytes+=chunk.length;if(bytes>16384)return reject(413);chunks.push(chunk)}
  let body;try{body=JSON.parse(Buffer.concat(chunks))}catch{return reject(400)}
  if(auth.user(token)?.role!=='admin')return reject();
  const status=catalog.update(body);
  return status===200?json(catalog.managed()):reject(status)
 }
 if(r==='/api/island'&&get){
  if(!island)return reject(503);
  const snap=await island.snapshot(user.id);
  if(auth.user(token)?.id!==user.id)return reject(401);
  const data=catalog.filter(snap);
  let album=[];
  if(island.almanac){
   try{album=island.almanac.overview(data.apps,Date.now()-86400000)}
   catch{console.warn('Island album unavailable')}
  }
  return json({...data,album,personal:personal.get(user.id,data)})
 }
 if(r==='/api/island/letter'&&get){
  if(!island?.almanac)return reject(503);
  const q=url.searchParams,from=q.get('from'),to=q.get('to');
  if(!/^\d{1,15}$/.test(from)||!/^\d{1,15}$/.test(to)||Number(to)>Date.now()+60000)return reject(400);
  const letter=island.almanac.letter(catalog.listing().apps,Number(from),Number(to));
  if(!letter)return reject(400);
  return json(letter)
 }
 if(r==='/api/island/film'&&get){
  if(!island?.almanac)return reject(503);
  const q=url.searchParams,id=q.get('app');
  if(!catalog.listing().apps.some(a=>a.id===id))return reject(404);
  const now=Date.now(),end=q.has('to')?Number(q.get('to')):now;
  const start=q.has('from')?Number(q.get('from')):Math.max(0,end-86400000);
  const metrics=q.get('metrics')==='1',size=Number(q.get('samples')||(metrics?144:36));
  if(end>now+60000||!metrics&&size>60)return reject(400);
  const reel=island.almanac.roll(id,start,end,size,!metrics);
  if(!reel)return reject(400);
  const body=Buffer.from(JSON.stringify(reel));
  res.setHeader('Vary','Accept-Encoding');
  if(body.length>4096&&/(?:^|,)\s*gzip\s*(?:,|$)/i.test(req.headers['accept-encoding']||'')){
   const bytes=await require('node:util').promisify(require('node:zlib').gzip)(body,{level:3});
   if(auth.user(token)?.id!==user.id)return reject(401);
   if(!catalog.listing().apps.some(a=>a.id===id))return reject(404);
   res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Content-Encoding':'gzip'});return res.end(bytes)
  }
  res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});return res.end(body)
 }
 if(r==='/api/island/notebook'){
  // An editor may stay open while a different tab switches accounts.
  const writer=req.headers['x-qi-writer'];
  if(writer!==undefined&&writer!==encodeURIComponent(user.name))return json({ok:false,reason:'account'},409);
  if(get){
   const page=notebook.read(user.id,catalog.listing().apps,url.searchParams);
   return page?json(page):reject(404)
  }
  if(req.headers['x-portal']!=='1')return reject();
  const chunks=[];let bytes=0;
  for await(const chunk of req){bytes+=chunk.length;if(bytes>49152)return reject(413);chunks.push(chunk)}
  if(auth.user(token)?.id!==user.id)return reject(401);
  let body;try{body=JSON.parse(Buffer.concat(chunks))}catch{return reject(400)}
  const result=notebook.change(user.id,catalog.listing().apps,body,island?.almanac);
  return json(result.body,result.code)
 }
 if(r==='/api/island/archive'&&get){
  if(!island)return reject(503)
  return json(island.archive.list(user.id,catalog.listing().apps,url.searchParams))
 }
 if(r==='/api/island/personal'&&!get){
  if(!island||req.headers['x-portal']!=='1')return reject();
  const chunks=[];let bytes=0;
  for await(const chunk of req){bytes+=chunk.length;if(bytes>1024)return reject(413);chunks.push(chunk)}
  let input;try{input=JSON.parse(Buffer.concat(chunks))}catch{return reject(400)}
  const snap=await island.snapshot(user.id);
  if(auth.user(token)?.id!==user.id)return reject(401);
  const data=catalog.filter(snap);
  if(input?.op==='star')return island.archive.star(user.id,data.apps,input)?json({ok:true}):reject(400)
  let verified=false
  if(['follow','resume'].includes(input?.op)&&data.apps.some(a=>a.id===input.app)&&input.target!=='main')
   verified=await island.archive.verify(input.app,input.target)
  if(auth.user(token)?.id!==user.id)return reject(401)
  if(data.revision!==catalog.listing().revision)return reject(409)
  return personal.apply(user.id,input,{...data,verified,retained:snap.feed.map(e=>e.seq)})?json({ok:true}):reject(400)
 }
 if(r==='/api/island/seen'&&!get){
  if(!island||req.headers['x-portal']!=='1')return reject();
  const raw=url.searchParams.get('seq');
  if(!raw||!/^\d{1,14}$/.test(raw)||!island.mark(user.id,Number(raw),Number(url.searchParams.get('stamp'))))return reject(400);
  return json({ok:true})
 }
 const hit=r.match(/^\/apps\/([a-z0-9-]+)(\/.*)?$/);
 const a=hit&&apps.find(a=>a.id===hit[1]);if(!a)return reject(404);
 if(!hit[2])return redirect(r+'/'+url.search);
 if(get&&hit[2]==='/_thumb'){
  const thumb='island-'+a.id+'.webp';
  if(fs.existsSync(path.join(__dirname,thumb)))return file(thumb,'image/webp');
  return file(a.cover,'image/png')
 }
 if(get&&hit[2]==='/_cover')return file(a.cover,'image/png');
 if(!get&&user.role!=='admin')return reject();
 if(clients.size>=48)return reject(503);
 proxy(a,hit[2]+url.search,req,res,user,token);
}
svc.headersTimeout=12000;svc.requestTimeout=20000;
svc.listen(port,bind,()=>console.log('Portal ready',host));
