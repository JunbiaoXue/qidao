'use strict';
const assert=require('node:assert/strict');
const E=require('../apps/tree/engine.js'),T=require('../apps/tree/web/tempo.js');
const H=3600000,start=Date.UTC(2024,0,1);
const fresh=()=>({tick:0,stamp:start,carry:0,speed:1});
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,`${x} != ${y}`);
const seed=()=>'seed',noop=()=>{};

// The control labels describe a simulated day in wall-clock milliseconds.
const durations=[[1,24*H],[24,H],[240,360000],[1440,60000],[8640,10000],[43200,2000]];
assert.deepEqual(T.rates,durations.map(([rate])=>rate));
for(const [rate,ms] of durations){
  const c=fresh();
  T.choose(c,'seed',rate,'year');
  assert.ok(T.label(rate));
  T.advance(c,start+ms,seed,noop);
  assert.equal(c.tick,24);near(c.carry,0);
  assert.equal(!!c.simulated,rate>1)
}

// The server polls this rate at 250 ms intervals. Floating-point residue
// must not postpone a boundary by another pulse.
{
  const c=fresh();T.choose(c,'seed',8640,'month');
  for(let i=1;i<=40*30;i++){
    T.advance(c,start+i*250,seed,noop);
    if(i%40===0){assert.equal(c.tick,24*i/40);near(c.carry,0)}
  }
  assert.equal(c.speed,1);assert.deepEqual(c.reached,{goal:'month',tick:720})
}

// Changing rate preserves fractions of the current simulated hour, including
// after restarting from a serialized clock or a backwards wall-clock jump.
{
  const initial=fresh();
  T.advance(initial,start+H/4,seed,noop);
  T.choose(initial,'seed',24,'month');
  T.advance(initial,initial.stamp+H/48,seed,noop);
  const c=JSON.parse(JSON.stringify(initial));
  near(c.carry,.75);
  T.choose(c,'seed',1);
  assert.equal(c.run,undefined);
  const t=c.stamp;
  T.advance(c,t-H,seed,noop);assert.equal(c.stamp,t);near(c.carry,.75);
  T.advance(c,t+H/4,seed,noop);
  assert.equal(c.tick,1);near(c.carry,0);assert.equal(c.simulated,true)
}

// An invalid request cannot partially replace an existing run.
{
  const c=fresh();T.choose(c,'seed',24,'root');
  const old=structuredClone(c);
  for(const n of [-1,0,1.1,25,86401,Infinity,NaN,null,'24']){
    assert.throws(()=>T.choose(c,'seed',n,'year'));assert.deepEqual(c,old)
  }
  for(const [stage,goal] of [['seed','decade'],['tree','root'],['root','root'],['tree','sprout'],['dead','year']]){
    assert.throws(()=>T.choose(c,stage,240,goal));assert.deepEqual(c,old)
  }
}

// A late wake-up is drained in bounded batches. Only the time up to the
// deadline receives acceleration. Two real hours after it are two ticks.
for(const [goal,days] of [['month',30],['year',365],['root',365],['sprout',365]]){
  const c=fresh(),end=days*24;
  const stops=[];
  T.choose(c,'seed',43200,goal);
  const now=start+days*2000+2*H;
  for(let i=0;i<50&&c.tick<end+2;i++)T.advance(c,now,seed,done=>{
    if(done)stops.push(c.tick)
  });
  assert.deepEqual(stops,[end]);
  assert.equal(c.speed,1);assert.equal(c.tick,end+2);near(c.carry,0);
  assert.deepEqual(c.reached,{tick:end,goal:days===30?'month':'year'})
}
{
  const c=fresh();T.choose(c,'seed',1440,'year');
  T.advance(c,start+60000,t=>t<12?'seed':'dead',noop);
  assert.equal(c.speed,1);assert.equal(c.tick,12);near(c.carry,12/1440);
  assert.deepEqual(c.reached,{tick:12,goal:'dead'})
}

// The shared clock uses the same seed and hourly integrator as a local copy.
// Compare every recorded field, including the first radicle, shoot and log.
const main=E.create(42,start),copy=structuredClone(main),clock=fresh();
for(const [goal,target] of [['root','root'],['sprout','tree'],['month','tree']]){
  const prior=clock.tick;
  if(goal==='month')E.advance(copy,720,null);
  else while(copy.stage!==target&&copy.tick-prior<365*24)E.advance(copy,1,null);
  assert.equal(copy.stage,target);assert.ok(copy.tick>prior);
  T.choose(clock,main.stage,43200,goal);
  const stops=[];
  for(let n=0;n<365&&clock.run;n++){
    T.advance(clock,clock.stamp+2000,tick=>{
      assert.equal(tick,main.tick+1);E.advance(main,1,null);return main.stage
    },done=>{if(done)stops.push(clock.tick)})
  }
  assert.deepEqual(stops,[copy.tick]);assert.equal(clock.speed,1);
  assert.equal(clock.run,undefined);assert.deepEqual(clock.reached,{tick:copy.tick,goal});
  assert.deepEqual(main,copy)
}
console.log('PASS tree clock, rate changes, stop conditions, validation and hourly tree equivalence');
