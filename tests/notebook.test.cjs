'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),os=require('node:os'),fs=require('node:fs');
const {createNotebook,content,lenses,bounds}=require('../portal/notebook.cjs');
const {openAlmanac,INTERVAL}=require('../portal/almanac.cjs');
const visible=[{id:'ants'},{id:'fungi'}],onlyAnts=visible.slice(0,1);
function setup(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qidao-book-'));
 let book=createNotebook(dir);
 const almanac=openAlmanac(dir,{});
 t.after(()=>{almanac.close();book.close();fs.rmSync(dir,{recursive:true,force:true})});
 const get=(id,uid=5,apps=visible)=>book.read(uid,apps,new URLSearchParams(id?{id}:{}));
 const write=(arg,uid=5,apps=visible)=>book.change(uid,apps,arg,almanac);
 return {get,write,almanac,book,reopen(){book.close();book=createNotebook(dir)}}
}
const start=Date.UTC(2026,4,2);
const row={id:'fungi',cursor:{tick:221,log:1,branches:192},metrics:[0,{value:'3 朵'},{value:'56%'}]};
const draft={op:'add',app:'fungi',stamp:start+INTERVAL,perspective:'under',tag:'ask',title:'小伞',body:'  左边\n是谁的？🌲  ',strokes:[[1,2,1234,432,44,16]]};
test('a private, immutable photograph survives public thinning, hiding and a server restart',async t=>{
 const {write,get,almanac,reopen}=setup(t);
 assert.equal(write(draft).body.reason,'faded');
 await almanac.collect([row],start);
 await almanac.collect([row],draft.stamp);
 await almanac.collect([row],start+INTERVAL*2);
 const save=write({...draft,uid:1,scene:{override:true},metric:{override:true},tick:120});
 assert.equal(save.code,200);
 const {id,revision}=save.body;
 assert.equal(revision,1);
 assert.deepEqual(write(draft).body,{ok:false,reason:'exists',id,retired:false});
 const orig=get(id);
 assert.deepEqual(orig.frame,{stamp:draft.stamp,tick:221,m:{log:1,branches:192,caps:3,decay:56},scene:{log:1,h:221}});
 assert.equal(orig.item.body,draft.body.trim());
 assert.deepEqual(orig.item.strokes,draft.strokes);
 assert.equal(get().items[0].paths,1);
 assert.equal(get().items[0].uid,undefined);
 assert.equal(get().items[0].strokes,undefined);
 await almanac.collect([row],start+864e5*25);
 assert.equal(almanac.roll('fungi',draft.stamp,draft.stamp).total,0);
 reopen();
 assert.deepEqual(get(id),orig);
 for(const [user,apps] of [[1,visible],[5,onlyAnts]]){
   assert.equal(get(id,user,apps),undefined);
   assert.equal(get(null,user,apps).items.length,0);
   for(const op of ['edit','retire','restore','erase'])assert.equal(write({op,id,revision},user,apps).code,404);
 }
 assert.equal(write(draft,5,onlyAnts).code,404);
 assert.deepEqual(get(id),orig);
});
test('concurrent edits, undoing a removal and explicit disposal are versioned per account',async t=>{
 const {write,get,almanac}=setup(t);
 await almanac.collect([row],draft.stamp);
 const {id}=write(draft).body;
 const other=write(draft,83).body.id;assert.notEqual(other,id);
 const rev=write({...draft,op:'edit',title:'林雨',id,revision:1,app:'ants',stamp:0});
 assert.equal(rev.body.revision,2);
 assert.equal(get(id).item.title,'林雨');assert.equal(get(id).item.app,'fungi');
 assert.equal(write({...draft,id,op:'edit',revision:1}).code,409);
 assert.equal(write({id,op:'retire',revision:1}).code,409);
 assert.equal(write({id,op:'erase',revision:2}).code,400);
 assert.equal(write({id,op:'retire',revision:2}).code,200);
 assert.equal(write(draft).body.retired,true);
 assert.equal(write({id,op:'edit',revision:3}).code,400);
 assert.ok(get(id).item.retired>0);
 assert.equal(write({id,op:'restore',revision:3}).body.revision,4);
 assert.equal(get(id).item.title,'林雨');assert.equal(get(id).item.retired,0);
 assert.equal(write({id,op:'retire',revision:4}).code,200);
 assert.equal(write({id,op:'erase',revision:5}).code,200);
 assert.equal(get(id),undefined);
 assert.equal(get(other,83).item.title,'小伞')
});
test('ink stays inside the frame, only known cameras and viewpoints are accepted',async t=>{
 const {write,almanac,book}=setup(t);
 await almanac.collect([row],draft.stamp);
 assert.deepEqual(content({}),{title:'',body:'',tag:'',strokes:[]});
 for(const change of [{title:'\n'},{title:'a'.repeat(bounds.title+1)},{body:'a'.repeat(bounds.body+1)},
    {body:'\ud800'},{title:'A\0B'},{tag:'unknown'},{strokes:400},
    ...[[[0,1,2,3,4]],[[1,0,0,0,9,9,9,9]],[[2,0,1610,0,1,3]],[[0,2,1,2,1,901]],[[1,2,3,0,-1,2]],
      [[1,4,2,1,NaN,17]],[[1,4,2,1,1.1,17]],[[3,5,0,1,2,3]],[[4,0,0,0,0,0]],
      [[0,1,...Array(bounds.points*2+2).fill(0)]]].map(strokes=>({strokes}))]){
   assert.equal(content(change),undefined);
   assert.equal(write({...draft,...change}).code,400)
 }
 for(const perspective of ['soil','portrait/','__proto__',0])assert.equal(write({...draft,perspective}).code,400);
 assert.equal(write({...draft,stamp:'123'}).code,400);
 assert.equal(write({...draft,app:'not-a-camera'}).code,404);
 for(const perspective of lenses.fungi)assert.equal(write({...draft,perspective}).code,200);
 const idx=book.read(5,visible,new URLSearchParams('index=1'));
 assert.equal(idx.items.length,lenses.fungi.length);
 assert.ok(!JSON.stringify(idx).includes('小伞'))
});

function browser(){
 const vm=require('node:vm');
 const ctx=vm.createContext({Blob,TextEncoder});
 vm.runInContext('window=globalThis',ctx);
 for(const file of ['film','letters','book-art','book-ink','book-print']){
   vm.runInContext(fs.readFileSync(path.join(__dirname,'../portal/'+file+'.js'),'utf8'),ctx,{filename:file});
 }
 return ctx
}
test('all print angles and every camera agree with the data layer',()=>{
 const {QiFilm,QiInk}=browser();
 assert.deepEqual(Object.keys(QiFilm.angles).sort(),Object.keys(lenses).sort());
 for(const [key,options]of Object.entries(lenses))assert.deepEqual(Array.from(QiFilm.angles[key],a=>a[0]).sort(),options.slice().sort());
 assert.equal(QiInk.tools.length,4);assert.equal(QiInk.colors.length,5)
});
test('cover and pages use correct cross references, independent Unicode maps and bounded raw strings',async()=>{
 const {QiPress}=browser();
 const press=QiPress.volume();
 const body=String.fromCodePoint(...Array.from({length:350},(_,i)=>0x4e00+i))+' & 🌰 () /Metadata <script> endstream ';
 const b=new Blob([new Uint8Array([255,216,255,217])],{type:'image/jpeg'});
 const dummy={width:1400,height:1980,toBlob:fn=>fn(b)};
 await press.add(dummy);
 await press.add(dummy,[{text:body,x:140,y:400,size:34,width:1062}]);
 const pdf=press.finish(),s=Buffer.from(await pdf.arrayBuffer()).toString('latin1');
 assert.equal(pdf.type,'application/pdf');
 assert.match(s,/^%PDF-1\.7/);
 assert.match(s,/\/Count 2 /);
 assert.equal((s.match(/\/ToUnicode /g)||[]).length,2);
 assert.doesNotMatch(s,/<script>|\/Metadata/);
 assert.match(s,/<d83cdf30>/i);
 const pos=Number(/startxref\n(\d+)/.exec(s)[1]);
 const rows=s.slice(pos).split('\n');
 assert.equal(rows[0],'xref');
 const n=Number(rows[1].split(' ')[1]);
 for(let i=1;i<n;i++){
   const entry=rows[i+2];
   assert.match(entry,/^\d{10} 00000 n $/);
   assert.ok(s.slice(Number(entry.slice(0,10))).startsWith(i+' 0 obj\n'),i+' offset')
 }
});
test('print wrapping preserves new lines, surrogate pairs, graphemes and punctuation',()=>{
 const {QiPress}=browser();
 const c={measureText:s=>({width:Array.from(s).length*16})};
 for(const text of ['第一行。\n\n第二行','第一张图🌼，右下角有一枚卵。','一小把🌲树种','“自然手记”印刷与\n分行，🐝🫛']){
  const lines=QiPress.wrap(c,text,64);
  assert.equal(lines.join(''),text.replaceAll('\n',''));
  assert.ok(lines.every(s=>s.isWellFormed()));
  assert.ok(lines.every(s=>!/^[。，、？！]/u.test(s)))
 }
 assert.deepEqual(Array.from(QiPress.wrap(c,'两行\n\n两行',42)),['两行','','两行']);
});
