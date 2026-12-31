'use strict';
const {DatabaseSync}=require('node:sqlite');
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const micro=require('./micro');
const {initArchive,fieldNotes}=require('./archive.cjs');
const {subject}=require('./personal');
const num=n=>n.toLocaleString('zh-CN'),metric=(label,value)=>({label,value});
const valid=n=>Number.isSafeInteger(n)&&n>=0;
const species=['镊口鱼','蓝倒吊','小丑鱼','角镰鱼','黄高鳍刺尾鱼','丝尾拟花鮨','青绿光鳃鱼','黄背梅鲷'];
const tag=n=>n<0?'外礁 '+(-n):'#'+String(n).padStart(3,'0');

function sources(apps,base){
 const routes=new Map(apps.map(a=>[a.id,path.join(base,a.socket)]));
 function request(id,url){
  return new Promise((resolve,reject)=>{
   const req=http.get({socketPath:routes.get(id),path:url,headers:{host:'localhost','x-portal-role':'viewer'},agent:false},res=>{
    if(res.statusCode!==200){res.resume();return reject(Error('Unavailable'))}
    let length=0;const parts=[];
    res.on('data',part=>{length+=part.length;if(length>2*1024*1024)req.destroy(Error('Response too large'));else parts.push(part)});
    res.on('error',reject);
    res.on('end',()=>{try{resolve(JSON.parse(Buffer.concat(parts).toString('utf8')))}catch(e){reject(e)}});
   });
   const guard=setTimeout(()=>req.destroy(Error('Timeout')),1650);
   req.once('close',()=>clearTimeout(guard));req.once('error',reject)
  });
 }
 let origin=null;
 async function genesis(){
  const s=await request('genesis','/api/state');
  if(!s.ready||s.fault||!valid(s.tick))throw Error('Engine unavailable');
  const clock='模拟第 '+num(1+Math.floor(s.tick/1200))+' 日';
  const row=s.points.filter(p=>p[0]<=s.tick).at(-1);
  const events=[];
  if(!origin&&s.tick>=6000){
   try{
    const [a,f]=await Promise.all([request('genesis','/api/atlas?plain=1'),request('genesis','/api/frame?tick=6000&plain=1')]);
    let best=Infinity,cell=-1;
    for(const [i,g] of f.grid.entries()){
     if(!(a.terrain[i]<3&&g[3]>0))continue;
     const diff=Math.max(0,8-g[0])+Math.max(0,8-g[1])+Math.max(0,3-g[2]);
     if(diff<best){best=diff;cell=i}
    }
    if(cell>=0&&f.status.tick===6000){
     const [ad,c,b]=f.grid[cell],spot='（'+cell%128+'，'+Math.floor(cell/128)+'）';
     const headline=(ad>=8&&c>=8&&b===2)?'离装配门槛只差 1 份 B★':'第 5 天的水域观察';
     origin={key:'grid:'+cell+':'+[ad,c,b].join('-'),sim:'第 5 天快照',title:headline,detail:'水域'+spot+'的 A–D、C 和 B★ 库存为 '+[ad,c,b].join('、')+'，装配门槛为 8、8、3。此处是历史观察点。'};
    }
   }catch{}
  }
  if(origin&&s.tick>=6000)events.push(origin);
  if(row&&row[0]>=12000)events.push({key:'day:'+row[0],sim:'第 '+row[0]/1200+' 天快照',title:'海洋中已记录 '+num(row[4])+' 种结构',detail:'表层共有 '+num(row[1])+' 份 A–D、'+num(row[2])+' 份 C 和 '+num(row[3])+' 份 B★。'});
  return {running:!!s.running,clock,summary:'31001 号海洋已走过 '+(s.tick/1200).toFixed(2)+' 个模拟日。',metrics:[metric('进度',num(s.tick)+' 步'),metric('记录结构',row?num(row[4])+' 种':'—')],cursor:{tick:s.tick},events};
 }
 async function evo(){
  const s=await request('evo7','/health');
  if(!s.ok||!valid(s.tick)||!s.day||!valid(s.n))throw Error('No status');
  const clock='模拟第 '+num(Math.floor(s.tick/s.day)+1)+' 日',events=[];
  try{
   const u=await request('evo7','/universe'),last=u.series?.at(-1);
   if(last?.length===5 && last[0]>=240){
    events.push({key:'trial:'+u.start+':'+u.zone+':'+last.join('-'),title:'四个平行世界走完了 '+last[0]+' 天',sim:'平行实验 · 第 '+last[0]+' 天',detail:'自然演化、引入狮鱼、降温和封闭潮道四组，最终分别有 '+last.slice(1).join('、')+' 只生物存活。'});
   }
  }catch{}
  return {running:!s.paused,clock,summary:'这片海域有 '+num(s.n)+' 只生物，历代共诞生 '+num(s.born)+' 只。',metrics:[metric('存活',num(s.n)+' 只'),metric('模拟速度',s.speed+'×')],cursor:{tick:s.tick,born:s.born},events};
 }
 // The standalone station keeps state alongside the socket. Split deployments
 // can keep a sibling state directory outside the socket's data directory.
 async function reef(){
  const here=path.dirname(routes.get('tide'));
  let bytes;
  try{bytes=await fs.readFile(path.join(here,'state/reef.json'),'utf8')}
  catch(e){if(e.code!=='ENOENT'||path.basename(here)!=='data')throw e;bytes=await fs.readFile(path.resolve(here,'../state/reef.json'),'utf8')}
  return JSON.parse(bytes)
 }
 async function tide(){
  const s=await request('tide','/health'),l=s.life,sky=s.sky,events=[];
  if(!l||!valid(l.young)||!valid(s.fish))throw Error('No status');
  try{
   const life=(await reef()).life,log=life.events;
   for(const e of log.slice(-48)){
    const sp=species[e.k]||'浅湾鱼群',who=tag(e.motherUid??e.mother)+' 和 '+tag(e.fatherUid??e.father),family='第 '+e.nest+' 窝';
    const child=e.child?tag(e.child):'幼鱼';
    const titles={'孵化':e.count+' 尾'+sp+'破卵而出','产卵':sp+'产下了 '+e.count+' 枚卵','结对求偶':sp+'开始结对求偶','长成幼鱼':sp+' '+child+' 长成幼鱼','性成熟':sp+' '+child+' 已经成年','迁往外礁':sp+' '+child+' 迁往外礁','暂缓繁殖':sp+'暂缓了繁殖'};
    if(!titles[e.type]||!Number.isFinite(e.at)||e.at>sky.now+5)continue;
    events.push({key:[e.type,e.nest,e.child,e.at].join(':'),title:titles[e.type],subjects:[e.motherUid??e.mother,e.fatherUid??e.father,...(e.child?[e.child]:e.type==='孵化'?[...life.young,...life.archive].filter(y=>y.nest===e.nest).map(y=>y.id):[])].map(n=>'fish:'+n),at:Math.round(e.at*1000),detail:family+' · 亲鱼 '+who+'。'+(e.type==='孵化'?'在浅湾的家族相册里可以回看它们的成长。':'在浅湾的繁育日记里可以查看这窝鱼的记录。')});
   }
   for(const f of life.succession?.log||[]){
    const sp=species[f.k]||'鱼',title=sp+' '+tag(f.uid)+' 自然终老'
    events.push({key:'succession::'+f.uid+':'+f.at,title,at:f.at*1000,detail:tag(f.successor)+' '+f.origin+'浅湾，可在跨窝族谱查看。',fish:f.uid,subjects:[f.uid,f.successor].map(n=>'fish:'+n)})
   }
  }catch{}
  const weather=sky.weather&&sky.status==='fresh' ? {place:sky.location,stage:sky.stage,temp:sky.weather.temp,condition:sky.weather.name,rain:sky.weather.rain>0,rise:sky.rise*1000,set:sky.set*1000}:null;
  return {running:true,clock:'上海 · '+sky.stage,summary:'浅湾有 '+s.fish+' 个常住生物，育幼区有 '+l.young+' 尾小鱼。',metrics:[metric('鱼卵',l.eggs+' 枚'),metric('幼鱼',l.young+' 尾')],cursor:{tick:s.tick,hatched:l.hatched},events,weather};
 }
 const read=id=>['ants','tree','fungi','firefly'].includes(id)?request(id,'/api/summary'):id==='tide'?tide():id==='genesis'?genesis():id==='evo7'?evo():micro(id,request)
 read.request=request
 read.reef=reef
 return read
}
function decode({seq,app,k,story,logged}){
 const e={seq,app,logged,...JSON.parse(story)}
 // The source date on a tree plate follows the user's adjustable clock. Remove
 // relative words on read, including on plates saved before time travel existed.
 if(app==='tree'&&Number.isSafeInteger(e.at)){
  const date=new Date(e.at+8*3600e3).toISOString().slice(0,10);
  e.sim='树历 '+date;
  if(e.plate)e.title='乌桕留下了新的树影'
 }
 if(app==='tide'){
  const part=k.split(':')[1],child=k.split(':')[2]
  if(/^[1-9]\d{0,11}$/.test(part))e.nest=Number(part)
  e.species=species.find(sp=>e.title.includes(sp))
  if(!e.subjects){
   e.subjects=Array.from(e.detail.matchAll(/#(\d+)/g),m=>'fish:'+Number(m[1]))
   if(e.nest&&child)e.subjects.push('fish:'+child)
  }
 }
 e.target=subject(e)
 return e
}
function createIsland(apps,base,dir){
 const db=new DatabaseSync(path.join(dir,'island.db'));
 db.exec(`CREATE TABLE IF NOT EXISTS notes(seq INTEGER PRIMARY KEY AUTOINCREMENT,app TEXT NOT NULL,k TEXT NOT NULL,logged INTEGER NOT NULL,story TEXT NOT NULL,UNIQUE(app,k));
 CREATE TABLE IF NOT EXISTS visits(uid INTEGER PRIMARY KEY,seq INTEGER NOT NULL,seen INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS views(uid INTEGER PRIMARY KEY,stamp INTEGER NOT NULL,body TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS tracks(app TEXT PRIMARY KEY,stamp INTEGER NOT NULL,body TEXT NOT NULL);`);
 const prep=s=>db.prepare(s),read=sources(apps,base);
 const archive=initArchive(db,read.request,decode);
 // The camera is optional. A camera or storage fault must not interrupt the island.
 let almanac;
 try{almanac=require('./almanac.cjs').openAlmanac(dir,read)}
 catch{console.warn('Island camera offline')}
 const seen=prep('SELECT seq,seen FROM visits WHERE uid=?');
 const save=prep('INSERT INTO visits VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET seq=excluded.seq,seen=excluded.seen WHERE visits.seq<=excluded.seq');
 const find=prep('SELECT 1 FROM chronicle WHERE app=? AND k=?'),insert=prep('INSERT INTO notes(app,k,logged,story) VALUES(?,?,?,?)');
 const track=prep('SELECT * FROM tracks WHERE app=?'),keep=prep('INSERT OR REPLACE INTO tracks VALUES(?,?,?)');
 const amend=prep('UPDATE chronicle SET story=? WHERE app=? AND k=?'),amendRecent=prep('UPDATE notes SET story=? WHERE app=? AND k=?')
 const patchable=prep("SELECT 1 FROM chronicle WHERE app='tide' AND k=? AND json_type(story,'$.subjects') IS NULL")
 const clean=prep('DELETE FROM notes WHERE app=? AND seq NOT IN (SELECT seq FROM notes WHERE app=? ORDER BY seq DESC LIMIT 110)');
 const notes=prep('SELECT seq,app,k,logged,story FROM notes ORDER BY seq DESC');
 const total=prep('SELECT coalesce(max(seq),0) AS seq FROM notes');
 function record(id,info,stamp){
  let entries=info.events.slice();
  const prior=track.get(id),c=info.cursor,old=prior&&JSON.parse(prior.body);
  const isMicro=['flybrain','ciliate'].includes(id);
  const reset=old&&c.tick<old.tick;
  // Sample fast-changing behavior sparingly. Never manufacture event dates from ticks.
  if(isMicro){
   entries=entries.slice(0,1);
   if(prior&&stamp-prior.stamp<6*3600e3&&!reset)entries=[];
   if(prior&&!reset&&entries.length){
    const delta=id==='flybrain'?c.bites-old.bites:c.visits-old.visits;
    if(delta>0)entries=[{key:'obs:'+old.tick+':'+c.tick,sim:info.clock,title:id==='flybrain'?'果蝇又进食了 '+num(delta)+' 次':'草履虫又到访双泉 '+num(delta)+' 次',detail:'与上一次采样相比，间隔约 '+Math.round((stamp-prior.stamp)/3600000)+' 小时。最近一次观察到的动作是「'+entries[0].title+'」。'}]
   }
  }
  if(id==='evo7'&&old&&!reset&&c.born-old.born>=1000){
   entries.push({key:'birth:'+c.born,sim:info.clock,title:'新诞生了 '+num(c.born-old.born)+' 只生物',detail:'自上次种群记录以来，累计诞生数从 '+num(old.born)+' 变为 '+num(c.born)+'。'});
  }
  if(isMicro)entries.push(...(info.field||[]))
  let changed=false;
  for(const {key,...item} of entries){
   if(!key)continue
   if(find.get(id,key)){
    // Backfill identity links on old family stories while an original event is available.
    if(id==='tide'&&item.subjects&&patchable.get(key)){
     const prior=JSON.parse(db.prepare('SELECT story FROM chronicle WHERE app=? AND k=?').get(id,key).story)
     const body=JSON.stringify({...prior,subjects:item.subjects})
     amend.run(body,id,key);amendRecent.run(body,id,key)
    }
    continue
   }
   insert.run(id,key,stamp,JSON.stringify(item));changed=true;
  }
  if(!old||reset||(changed&&(id!=='evo7'||c.born-old.born>=1000))||isMicro&&stamp-prior.stamp>=6*3600e3)keep.run(id,stamp,JSON.stringify(c));
  if(changed)clean.run(id,id);
 }
 const view=prep('SELECT body FROM views WHERE uid=?'),setView=prep('INSERT OR REPLACE INTO views VALUES(?,?,?)');
 let cache,pending,cursors={};
 function since(uid){
  const p=seen.get(uid);if(!p)return null;
  const row=view.get(uid);if(row)p.cursors=JSON.parse(row.body);
  return p;
 }
 async function refresh(){
  const rows=await Promise.all(apps.map(async({id})=>{
   try{
    const row={id,...await read(id)}
    if(id==='ciliate'||id==='flybrain')row.field=await fieldNotes(id,read.request).catch(()=>[])
    if(id==='tree'&&row.archive?.latestAt){
     const at=row.archive.latestAt
     if(Number.isSafeInteger(at)&&at>1e11)row.events.push({key:'plate:'+at,at,title:'乌桕留下了新的树影',detail:'打开日影相册，比较根系、枝条与树冠的变化。',plate:true})
    }
    return row
   }catch{return {id,running:null,clock:'',summary:'暂时未收到状态，仍可尝试打开。',metrics:[]}}
  }));
  const stamp=Date.now();
  db.exec('BEGIN');
  try{
   for(const r of rows)if(r.cursor)record(r.id,r,stamp);
   db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');throw e}
  almanac?.collect(rows,stamp).catch(()=>console.warn('Island film unavailable'));
  const feed=notes.all().filter(r=>apps.some(a=>a.id===r.app)).map(decode);
  cursors=Object.fromEntries(rows.filter(r=>r.cursor).map(r=>[r.id,r.cursor]));
  cache={stamp,cursors,seq:total.get().seq,weather:rows.find(r=>r.weather)?.weather??null,worlds:rows.map(({id,running,clock,summary,metrics})=>({id,running,clock,summary,metrics})),feed};
 }
 function update(){
  if(!pending)pending=refresh().finally(()=>{pending=null});return pending;
 }
 const poll=()=>update().catch(()=>console.warn('Island snapshot unavailable'));
 poll();const interval=setInterval(poll,120000);interval.unref();
 return {
  archive,almanac,
  async snapshot(uid){
   if(!cache||Date.now()-cache.stamp>18000)await update()
   const starred=new Set(db.prepare('SELECT seq FROM stars WHERE uid=? AND seq IN (SELECT seq FROM notes)').all(uid).map(r=>r.seq))
   return {...cache,feed:cache.feed.map(e=>({...e,star:starred.has(e.seq)})),previous:since(uid)}
  },
  mark(uid,n,stamp){
   if(!valid(n)||!cache||cache.stamp!==stamp||n!==cache.seq)return false;
   const old=since(uid)?.cursors||{};
   db.exec('BEGIN');
   try{save.run(uid,n,Date.now());setView.run(uid,stamp,JSON.stringify({...old,...cursors}));db.exec('COMMIT')}
   catch(e){db.exec('ROLLBACK');throw e}
   return true
  },
  close(){clearInterval(interval);almanac?.close();db.close()}
 }
}
module.exports={createIsland,sources};
