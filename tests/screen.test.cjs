'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {shots}=require('../tools/offline-burrow-film/shots.js');
const {plan,keys,count,fps,metadata}=require('../tools/offline-burrow-film/timeline.cjs');
const {span,cues}=require('../tools/offline-burrow-film/text.cjs');
const script=fs.readFileSync(require.resolve('../portal/screen.js'),'utf8');
const page={window:{}};
// Inspect the same local timeline that drives the video UI. No DOM or decoder.
new vm.Script(script.replace('return {open,available:','return {burrow,path,locate,open,available:')).runInNewContext(page);
const {burrow,path,locate,hasFilms,available}=page.window.QiScreen;

test('100 seconds, 16 shots and 12 chapter starts agree with the player and metadata',()=>{
 assert.equal(shots.length,16);assert.equal(plan.length,2500);assert.equal(count/fps,100);
 assert.equal(plan.reduce((n,p)=>n+p.plates.length,0),2658);
 assert.equal(plan.filter(p=>p.alpha>0).length,158);
 for(const p of plan)assert.ok(p.alpha>=0&&p.alpha<1);
 assert.equal(span.length,12);
 assert.deepEqual(Array.from(burrow,c=>c[0]),span.map(s=>s.first));
 assert.equal(keys,span.map(s=>s.first/fps).join(','));
 assert.equal((metadata.match(/^\[CHAPTER\]$/gm)||[]).length,12);
 for(const [i,s] of span.entries()){
   assert.ok(metadata.includes('START='+s.first*40+'\nEND='+(span[i+1]?.first??count)*40+'\n'));
   assert.equal(s.first,shots.find(t=>t.plate===i+1).first);
   assert.ok(s.b>s.a);
   assert.ok(burrow[i].slice(1).every(Boolean))
 }
 let last=0;
 for(const [a,b,text] of cues){
   assert.ok(text&&a>=last&&a<b&&b<100);last=b
 }
});

test('3 is never flagged before birth, outside the print, under the crossing antenna or between cuts',()=>{
 for(const t of [NaN,-1,0,12,13.27,20.96,100,107])assert.equal(locate(t),null);
 assert.equal(path.length,14);
 for(const [j,[first,over,knots]] of path.entries()){
   const shot=shots[j+2],next=shots[j+3]?.first??count;
   assert.equal(first,shot.first);assert.equal(over,shot.over);
   assert.equal(knots[0],0);assert.equal(knots.length%3,0);
   assert.equal(knots.at(-3),next-first-1);
   for(let i=3;i<knots.length;i+=3)assert.ok(knots[i]>knots[i-3]);
   assert.equal(locate(first/fps),null);
   assert.ok(locate((first+(next-first)/2)/fps));
   let prior=null,visible=0;
   for(let f=first;f<next;f++){
     const pt=locate(f/fps);
     if(pt){
       assert.ok(pt.fade>0&&pt.fade<=1&&pt.x>2&&pt.x<98&&pt.y>3&&pt.y<97);
       if(prior)assert.ok(Math.hypot(pt.x-prior.x,pt.y-prior.y)<.35);
       visible++
     }
     prior=pt
   }
   assert.ok(visible>(next-first)*.8)
 }
});

test('the independent film is available with ants alone and never exposes the all-island film',()=>{
 assert.equal(hasFilms({}),false);
 assert.equal(hasFilms({ants:'蚁境'}),true);assert.equal(available({ants:'蚁境'}),false);
 const cast=Object.fromEntries('ants tree tide firefly fungi ciliate flybrain'.split(' ').map(k=>[k,k]));
 assert.equal(available(cast),true);
 delete cast.ants;assert.equal(available(cast),false);assert.equal(hasFilms(cast),false)
});
