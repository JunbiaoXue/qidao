'use strict';
// Offline integrity and playback checks. No network or persistent world access.
const A=require('node:assert/strict'),G=require('../apps/fungi/web/grove.js');
const {isDeepStrictEqual}=require('node:util');
const D=G.DURATION,END=D-1,fields=['nodes','branches','links','contact','decay','caps','living','firstCap'];
function finite(n){A.ok(Number.isFinite(n));return n}
function near(x,y,t=1e-9){A.ok(Math.abs(finite(x)-finite(y))<t,[x,y].join(' vs '))}
function unit(n){A.ok(finite(n)>=-1e-10&&n<=1.0000000001,'bound '+n)}
function snapshot(w){
 const {rnd,change,...data}=w;
 return data
}
function sameState(w,other,reason){
 // A failed comparison should not dump thousands of nodes into a test log.
 const a=snapshot(w),b=snapshot(other);
 A.deepEqual(Object.keys(a),Object.keys(b));
 for(const key of Object.keys(a)){
   A.ok(isDeepStrictEqual(a[key],b[key]),reason+' '+w.log+'/'+w.h+' differs in '+key)
 }
}
function replay(w,change=null){
 const restored=G.compute(w.log,w.h,change);
 sameState(w,restored,'replay');
}
function test(w,options={}){
 const tick=(w.log-1)*D+w.h,where=w.log+'/'+w.h;
 A.deepEqual(G.frame(tick),{log:w.log,h:w.h});
 const summary=G.summary(w);
 A.deepEqual(summary.cursor,{tick,log:w.log,branches:w.branches});
 A.equal(summary.running,true);A.ok(summary.clock.includes(G.clock(w.h)));
 for(const v of Object.values(w.sky))unit(v);
 const child=new Int32Array(w.nodes.length),counts=[0,0,0];
 const cells=Array.from(w.cells,()=>({counts:[0,0,0],owner:-1,first:null}));
 const sporeIds=new Map(),kinds=new Set();let firstFork;
 for(const [i,n] of w.nodes.entries()){
   A.equal(n.id,i);A.ok(n.h>=0&&n.h<=w.h&&n.h>= (w.nodes[i-1]?.h||0));
   A.ok([0,1,2].includes(n.k));counts[n.k]++;
   A.ok(finite(n.x)>=0&&n.x<1200&&finite(n.y)>=240&&n.y<690);
   const index=G.cell(n.x,n.y);A.ok(Number.isSafeInteger(index)&&cells[index]);
   let c=cells[index];c.counts[n.k]++;
   if(c.first==null)c.first=n.h;
   if(c.owner<0||c.counts[n.k]>c.counts[c.owner])c.owner=n.k;
   if(n.parent===-1){
     A.ok(!kinds.has(n.k));kinds.add(n.k);A.equal(w.starts[n.k],n.h);
     A.equal(n.depth,0);sporeIds.set(n.k,i)
   }else{
     A.ok(Number.isInteger(n.parent)&&n.parent>=0&&n.parent<i,where+' acyclic parent '+i);
     const p=w.nodes[n.parent];
     A.equal(p.k,n.k);A.equal(p.depth+1,n.depth);
     A.ok(p.h<=n.h);A.ok(sporeIds.has(n.k));
     const distance=Math.hypot(n.x-p.x,n.y-p.y);
     A.ok(distance>=5.1-1e-6&&distance<=10.584001);
     if(++child[p.id]===2&&p.parent>=0&&firstFork==null)firstFork=n.h
   }
 }
 A.deepEqual(counts,w.counts);
 A.equal(w.roots.length,kinds.size);
 for(const root of w.roots)A.equal(root.id,sporeIds.get(root.k));
 let branches=0;
 for(const p of w.nodes){
   A.equal(p.children,child[p.id]);if(p.parent>=0&&p.children>=2)branches++
 }
 A.equal(w.branches,branches,where+' fork count');A.equal(w.first.fork,firstFork);
 for(const tip of w.tips){A.ok(w.nodes[tip.p]);finite(tip.angle)}
 const bridges=new Set();
 for(const {a,b,k,h} of w.links){
   A.notEqual(a,b);
   A.ok(w.nodes[a]&&w.nodes[b]);A.equal(w.nodes[a].k,k);A.equal(w.nodes[b].k,k);
   A.ok(h>=w.nodes[a].h&&h>=w.nodes[b].h&&h<=w.h);
   A.notEqual(w.nodes[a].parent,b);A.notEqual(w.nodes[b].parent,a);
   const key=Math.min(a,b)+'/'+Math.max(a,b);
   A.ok(!bridges.has(key),where+' duplicate bridge '+key);
   bridges.add(key)
 }
 let taken=0,rich=0;
 for(let i=0;i<w.cells.length;i++){
   const c=w.cells[i],expected=cells[i];
   unit(c.rich);unit(c.damp);unit(c.taken);A.ok(c.taken<=c.rich+1e-10);
   A.equal(c.owner,expected.owner);A.equal(c.first,expected.first);A.deepEqual(c.counts,expected.counts);
   if(c.owner===-1)A.equal(c.taken,0);
   taken+=c.taken;rich+=c.rich;
 }
 near(w.decay,taken/rich);unit(w.decay);
 for(const value of w.stock)A.ok(finite(value)>=0);
 for(const c of w.caps){
   const p=w.nodes[c.source];A.equal(p.k,c.k);A.ok(p.h<=c.h&&c.h<=w.h);A.ok(p.y<300);
   A.ok(c.delay>=0&&c.span>0);
   A.ok(c.h>=w.starts[c.k]);finite(c.x);finite(c.y)
 }
 const live=G.caps(w);
 A.equal(live.length,w.caps.filter(f=>w.h>=f.h+f.delay&&w.h<f.h+f.delay+f.span).length);
 for(const f of live){unit(f.age);A.ok(f.age<1)}
 const keys=new Set();let last=-1;
 for(const e of w.events){
   A.ok(e.hour>=last&&e.hour<=tick&&e.hour===(w.log-1)*D+e.h);
   A.equal(e.sim.includes(G.clock(e.h)),true);last=e.hour;
   A.ok(!keys.has(e.key));keys.add(e.key)
 }
 if(w.h>=55)A.equal(w.first.second,55);
 if(w.h===END)A.equal(w.first.end,END);
 if(options.third){
   A.ok(kinds.has(2));A.equal(w.first.third,options.at+1);
   if(kinds.size===3)A.ok(!/两片|两种颜色/.test(G.status(w).join('')))
 }else A.ok(!kinds.has(2));
 return [w.nodes.length,branches,w.links.length,w.touch,Math.round(w.decay*100),w.caps.length,live.length,w.caps[0]?.h??null]
}
A.equal(D,720);A.equal(G.clock(0),'第 1 天 · 00:00');A.equal(G.clock(719),'第 30 天 · 23:00');
A.deepEqual(G.frame(720),{log:2,h:0});
const seedSet=new Set(),eventKeys=new Set(),rows=[];
for(let log=1;log<=36;log++){
 const w=G.create(log);A.ok(!seedSet.has(w.seed));seedSet.add(w.seed);
 if(log===1){test(w);replay(w)}
 let prev=w.decay;
 const used=new Float64Array(w.cells.length);
 for(let h=1;h<=END;h++){
   G.step(w);A.equal(w.h,h);A.ok(w.decay>=prev);prev=w.decay;
   if(log===1||log===36){
     for(let j=0;j<w.cells.length;j++){
       const c=w.cells[j];A.ok(c.taken>=used[j]);A.ok(c.taken<=c.rich+1e-10);
       if(c.owner===-1)A.equal(c.taken,0);
       used[j]=c.taken
     }
     if(h%24===0||[1,54,55,195,719].includes(h)){test(w);replay(w)}
   }
 }
 const result=test(w);rows.push(result);
 for(const e of w.events){A.ok(!eventKeys.has(e.key));eventKeys.add(e.key)}
 const stable=JSON.stringify(snapshot(w));G.step(w);G.run(w,D*5);A.ok(JSON.stringify(snapshot(w))===stable,'terminal hour changed');
}
for(let i=0;i<fields.length;i++){
 const values=rows.map(x=>x[i]).filter(n=>n!==null);
 console.log(fields[i],values.length,'logs; range',Math.min(...values),Math.max(...values),'mean',+(values.reduce((a,b)=>a+b,0)/values.length).toFixed(2))
}
console.log('PASS 36 sections, '+eventKeys.size+' distinct global events; daily replay, resources and topology');
function noChangeControl(log,h){
 const ref=G.compute(log,h),same=G.compute(log,h,{kind:'same',at:0});
 A.equal(ref.seed,same.seed);sameState(ref,same,'control');
}
let comparisons=0;
for(const log of [1,3,17,36]){
 noChangeControl(log,END);
 for(const at of [0,54,195,598,718,719]){
   const reference=G.compute(log,at);
   const opts=['rain','dry','drop'].map(kind=>({kind,at,x:147,y:444}));
   const variants=opts.map(change=>G.compute(log,at,change));
   for(const v of variants){
     A.equal(v.seed,reference.seed);
     sameState(v,reference,'pre-intervention');
     A.notEqual(v.cells[0],reference.cells[0]);
     A.notEqual(v.nodes[0],reference.nodes[0]);
   }
   for(let j=1;j<=121&&at+j<=END;j++){
     G.step(reference);
     for(const v of variants)G.step(v);
     const [rain,dry,drop]=variants;
     A.deepEqual(drop.sky,reference.sky);
     if(j<=120){A.ok(rain.sky.rain>dry.sky.rain);A.ok(rain.sky.wet>dry.sky.wet)}
     else{A.deepEqual(rain.sky,reference.sky);A.deepEqual(dry.sky,reference.sky)}
     if(j===1){A.ok(drop.roots.some(p=>p.k===2&&p.x===147&&p.y===444));test(drop,{third:true,at})}
     if(j===120){
       A.ok(rain.decay>dry.decay,'paired resource consumption '+log+'/'+at);
       A.ok(drop.counts[2]>1,'third colony never grew');
       A.equal(reference.counts[2],0)
     }
   }
   for(let i=0;i<3;i++){
     const v=variants[i];
     test(v,{third:at<END&&i===2,at});
     replay(v,opts[i]);
     for(let j=0;j<v.cells.length;j++){
       near(v.cells[j].rich,reference.cells[j].rich);near(v.cells[j].damp,reference.cells[j].damp)
     }
     comparisons++;
   }
   replay(reference)
 }
}
console.log('PASS '+comparisons+' paired scenarios, unchanged controls, identical base seed, dry/rain windows, third spore, final hour');
