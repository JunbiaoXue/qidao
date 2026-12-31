'use strict'
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const {createHash}=require('node:crypto')
const Hand=require('./web/hand')
const Brain=require('./brain'),S=require('./world')
const assets={}
for(const name of ['index.html','field.js','field.css','style.css','mind.js','neuro.css','neuro.js','life.js','lab.js','hand.js','hand-ui.js','scene.js','app.js','atlas.bin']){
  const mime=name.endsWith('.html')?'text/html':name.endsWith('.css')?'text/css':name.endsWith('.bin')?'application/octet-stream':'text/javascript'
  assets['/'+name]=[mime+(name.endsWith('.bin')?'':'; charset=utf-8'),fs.readFileSync(path.join(__dirname,'web',name))]
}
assets['/']=assets['/index.html']
assets['/license']=['text/plain; charset=utf-8',fs.readFileSync(path.join(__dirname,'LICENSE-FlyBrain.md'))]
const digest=data=>createHash('sha256').update(data).digest()
function store(file,w,brain){
  const world=Buffer.from(JSON.stringify(w))
  const hdr=Buffer.alloc(8);hdr.write('QFB1');hdr.writeUInt32LE(world.length,4)
  const payload=Buffer.concat([hdr,world,brain.pack()])
  const tmp=file+'.'+process.pid+'.tmp'
  const fd=fs.openSync(tmp,'w',0o600)
  try{
    fs.writeFileSync(fd,Buffer.concat([digest(payload),payload]))
    fs.fsyncSync(fd)
  }finally{fs.closeSync(fd)}
  fs.renameSync(tmp,file)
}
function read(file,brain=Brain.create()){
  const data=fs.readFileSync(file),body=data.subarray(32)
  if(body.subarray(0,4).toString()!=='QFB1'||!digest(body).equals(data.subarray(0,32)))throw Error('存档校验未通过，已保留原件')
  const end=8+body.readUInt32LE(4),w=JSON.parse(body.subarray(8,end))
  if(w.version!=='1.0'||!Number.isSafeInteger(w.t)||!Number.isFinite(w.f.x)||!Number.isFinite(w.f.y)||w.mem.w.length!==2)throw Error('存档版本或个体状态无效')
  Hand.validate(w,true);require('./web/life').init(w,true);require('./web/mind').init(w);brain.unpack(body.subarray(end));return w
}
function simulation(dir){
 return require('./timeline').simulation(dir,{S,read,store,brain:Brain.create()})
}
function handler(sim){
  return async function serve(req,res){
    function send(status,body){
      if(res.destroyed)return
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'})
      res.end(JSON.stringify(body))
    }
    const role=req.headers['x-portal-role'],admin=role==='admin'
    if(!admin&&role!=='viewer'&&role!=='user')return send(403,{error:'请从栖岛进入'})
    const route=req.url.split('?')[0]
    if(route==='/api/field')return sim.field(req,admin,send)
    if(req.method==='GET'){
      if(route==='/api/neuro'){
        const q=new URLSearchParams(req.url.split('?')[1])
        try{return send(200,sim.neural(q.get('world')||'M',q))}
        catch{return send(404,{error:'世界或回放片段已不可用'})}
      }
      if(route==='/api/state'){
        const slot=new URLSearchParams(req.url.split('?')[1]).get('world')||'M'
        try{return send(200,sim.view(admin,slot))}catch(e){return send(404,{error:'未找到该世界'})}
      }
      if(Object.hasOwn(assets,route)){
        const [type,data]=assets[route]
        res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'})
        return res.end(data)
      }
      return send(404,{error:'未知路径'})
    }
    if(req.method!=='POST'||!admin||route!=='/api/control'||req.headers['content-type']!=='application/json'||
       req.headers['x-evoworld']!=='1')return send(403,{error:'操作未授权'})
    let raw='',bytes=0
    try{
      req.setEncoding('utf8')
      for await(const part of req){
        bytes+=Buffer.byteLength(part);if(bytes>1024)return send(413,{error:'操作过长'})
        raw+=part
      }
      const op=JSON.parse(raw)
      sim.command(op)
      send(200,sim.view(true,op.slot??"M"))
    }catch(err){
      if(err.code&&err.code!=='ECONNRESET'){console.error(err);return send(503,{error:'存档写入失败，请检查小主机'})}
      send(400,{error:err instanceof SyntaxError?'操作格式无效':err.message})
    }
  }
}
function launch(){
  process.umask(0o077)
  const base=path.resolve(process.env.WORLD_DATA || path.join(__dirname,'data')),sock=path.join(base,'app.sock')
  fs.mkdirSync(base,{recursive:true,mode:0o700})
  // Keep a second local launch from displacing the running simulation.
  const state=path.resolve(process.env.WORLD_STATE || base)
  fs.mkdirSync(state,{recursive:true,mode:0o700})
  const lock=path.join(state,'owner.pid')
  if(fs.existsSync(lock)){
    const pid=Number(fs.readFileSync(lock,'utf8'))
    if(!Number.isSafeInteger(pid)||pid<=0)throw Error('无效的实例锁')
    try{process.kill(pid,0);throw Error('存档已有实例在运行')}
    catch(err){if(err.code!=='ESRCH')throw err}
    fs.unlinkSync(lock)
  }
  fs.writeFileSync(lock,String(process.pid),{flag:'wx',mode:0o600})
  process.once('exit',()=>{
    if(fs.existsSync(lock)&&fs.readFileSync(lock,'utf8')===String(process.pid))fs.unlinkSync(lock)
  })
  if(fs.existsSync(sock)){
    if(!fs.lstatSync(sock).isSocket())throw Error('应用套接字地址被占用')
    fs.unlinkSync(sock)
  }
  const sim=simulation(state)
  const server=http.createServer({requestTimeout:6000,headersTimeout:5000},handler(sim))
  server.listen(sock,()=>{fs.chmodSync(sock,0o600);console.log('果蝇已就绪')})
  const timer=setInterval(()=>sim.advance(),25)
  const persist=setInterval(sim.save,90000)
  let stopped=false
  function stop(){
    if(stopped)return
    stopped=true;clearInterval(timer);clearInterval(persist)
    server.close(()=>{sim.save();sim.close();process.exit(0)})
    setTimeout(()=>{server.closeAllConnections()},2000).unref()
  }
  process.on('SIGTERM',stop);process.on('SIGINT',stop)
}
if(require.main===module)launch()
module.exports={simulation,handler,store,read}
