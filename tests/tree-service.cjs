'use strict';
// Run the real service and its SQLite journal. Only this child sees a virtual
// wall clock and a private weather socket, so no user world or live data is read.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {once}=require('node:events'),{spawn}=require('node:child_process');
const E=require('../apps/tree/engine.js');

test('tree speed controls, noon archive, restart and automatic stop',{timeout:20000},async t=>{
  const dir=fs.mkdtempSync('/tmp/qidao-tree-');
  const script=path.resolve(__dirname,'../apps/tree/server.cjs');
  const clock=path.join(dir,'now'),hook=path.join(dir,'clock.cjs');
  const socketPath=path.join(dir,'app.sock'),tide=path.join(dir,'weather.sock');
  const H=3600000,seed=13,origin=Date.UTC(2027,4,1,4); // Shanghai noon
  let child,now=origin;
  function advance(ms){
    now+=ms;
    fs.writeFileSync(clock+'.next',String(now));
    fs.renameSync(clock+'.next',clock)
  }
  advance(0);
  fs.writeFileSync(hook,"Date.now=()=>Number(require('node:fs').readFileSync(process.env.TEST_CLOCK,'utf8'));");
  // A fresh observation is available even at restart. Once ahead of real
  // time, the tree must never apply that same observation to future days.
  const weather=http.createServer((req,res)=>res.end(JSON.stringify({
    sky:{status:'fresh',weather:{name:'test',observed:now/1000,temp:3,rain:0,wind:1,cloud:30}}
  })));
  async function stop(){
    if(!child||child.exitCode!==null||child.signalCode!==null)return;
    const done=once(child,'exit');
    child.kill('SIGTERM');
    const [code]=await done;
    assert.equal(code,0)
  }
  t.after(async()=>{
    try{await stop()}finally{
      weather.close();
      fs.rmSync(dir,{recursive:true,force:true})
    }
  });
  weather.listen(tide);
  await once(weather,'listening');
  async function start(){
    child=spawn(process.execPath,['--require',hook,script],{cwd:dir,env:{
      PATH:process.env.PATH,HOME:dir,TEST_CLOCK:clock,TIDE_SOCK:tide,
      WORLD_KIND:'tree',WORLD_DATA:dir,WORLD_SEED:String(seed)
    },stdio:['ignore','pipe','inherit']});
    const [line]=await once(child.stdout,'data',{signal:AbortSignal.timeout(5000)});
    assert.match(line.toString(),/tree ready/)
  }
  function request(route,body,role='viewer',expected=200){
    const headers={'x-portal-role':role,'x-evoworld':'1','content-type':'application/json'};
    return new Promise((resolve,reject)=>{
      const req=http.request({socketPath,path:'/api/'+route,headers,
        method:body?'POST':'GET',timeout:3000,agent:false},res=>{
        let text='';
        res.setEncoding('utf8');res.on('data',part=>{text+=part});res.on('error',reject);
        res.on('end',()=>{
          try{
            assert.equal(res.statusCode,expected,route+' '+JSON.stringify(body));
            resolve(JSON.parse(text))
          }catch(e){reject(e)}
        })
      });
      req.on('error',reject);req.on('timeout',()=>req.destroy(Error(route+' timed out')));
      req.end(body?JSON.stringify(body):undefined)
    })
  }
  const speed=(value,goal,role='admin',code=200)=>request('control',{action:'speed',value,goal},role,code);
  const state=()=>request('state');
  const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
  const original=E.create(seed,origin);
  await start();
  const first=await state(),birthPlate=await request('plate?tick=0');
  assert.equal(first.speed,1);assert.equal(first.simulated,false);
  assert.equal(first.weather.temp,3);assert.equal(first.createdMs,origin);
  await speed(43200,'sprout','viewer',403);
  for(const bad of [0,3,-1,1.5,999999,'24',null])await speed(bad,'year','admin',400);
  await speed(43200,'week','admin',400);
  assert.deepEqual(await state(),first);

  const name='湖畔乌桕';
  await request('control',{action:'name',name},'admin');
  E.control(original,'name',{name});
  const plan={goal:'sprout',start:0,until:365*24};
  const initial=await speed(43200,'sprout');
  assert.deepEqual(initial.run,plan);
  advance(6125); // 73 hours and a half, including three additional noons
  const mid=await state();
  assert.equal(mid.tick,73);near(mid.portion,.5);assert.equal(mid.speed,43200);
  assert.equal(mid.simulated,true);assert.equal(mid.weather.estimate,true);
  assert.deepEqual(mid.run,plan);
  E.advance(original,73,null);
  assert.deepEqual(await request('copy'),original);
  const archive=await request('archive'),plate=await request('plate?tick=48');
  assert.deepEqual(archive.list.map(f=>f.tick),[0,24,48,72]);
  assert.equal(plate.at,origin+48*H);assert.equal(plate.climate.estimate,true);
  assert.equal(plate.name,name);
  await speed(24,'invalid','admin',400);
  await stop();await start();
  assert.deepEqual(await state(),mid);
  assert.deepEqual(await request('archive'),archive);
  assert.deepEqual(await request('plate?tick=48'),plate);
  assert.deepEqual(await request('copy'),original);

  // Pass the radicle milestone, then stop on the first shoot, including a
  // late wake-up. Only the remaining real time counts at the ordinary rate.
  advance(20000);
  const rooted=await state();
  assert.equal(rooted.view.stage,'root');assert.equal(rooted.tick,313);
  assert.deepEqual(rooted.run,plan);
  await speed(24,'root','admin',400);
  while(original.stage!=='tree'&&original.tick<500)E.advance(original,1,null);
  assert.equal(original.stage,'tree');
  const extra=750;
  advance(original.tick*H/43200+extra-(now-origin));
  const sprout=await state();
  assert.deepEqual(sprout.reached,{tick:original.tick,goal:'sprout'});
  assert.equal(sprout.speed,1);assert.equal(sprout.run,null);
  near(sprout.portion,extra/H);
  assert.deepEqual(await request('copy'),original);
  assert.equal(sprout.view.estimated,original.tick);
  await speed(1440,'sprout','admin',400);

  // Manual return to 1× also preserves partial hours and the existing tree.
  await speed(1440,'month');advance(6250);
  const normal=await speed(1);
  assert.equal(normal.speed,1);assert.equal(normal.run,null);
  near(normal.portion,.5+extra/H);
  await stop();advance(H);await start();
  const resumed=await state();
  E.advance(original,3,null);
  assert.equal(resumed.speed,1);assert.equal(resumed.tick,original.tick);
  assert.equal(resumed.createdMs,origin);near(resumed.portion,normal.portion);
  assert.equal(resumed.weather.estimate,true);
  assert.deepEqual(await request('copy'),original);
  assert.deepEqual(await request('plate?tick=0'),birthPlate);
  assert.deepEqual(await request('plate?tick=48'),plate);
  const final=await request('archive');
  assert.equal(final.count,1+Math.floor(original.tick/24));
  assert.equal((await request('summary')).archive.count,final.count)
});
