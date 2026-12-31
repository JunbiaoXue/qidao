// Isolated trait mechanics and rendering contracts. No live tank or GPU.
import assert from 'node:assert/strict'
import * as T from 'three'
import {founderGenes,inheritGenes,expressGenes,validGenes,migrateGenes,describeGenes,geneHighlights} from './src/traits.ts'
import {makeFish,applyGenes} from './src/fish.ts'
import {portraitStudio} from './src/portraits.ts'
import {nursery} from './src/nursery.ts'
const clone=o=>JSON.parse(JSON.stringify(o))
const personality={bold:.7,curiosity:.13,activity:.62,aggression:.31}
const a=founderGenes(5,.4,personality),b=founderGenes(6,.7)
const shown={fed:5}
expressGenes(shown,a)
assert.deepEqual(shown,{...personality,fed:5})
assert.deepEqual(a,founderGenes(5,.4,personality))
assert(!validGenes(null))
for(const faulty of [{rare:1},{hue:1.01},{activity:Infinity},{density:-.2},{build:NaN},{aggression:null},{extra:1}])
 assert(!validGenes({...a,...faulty}))
assert(validGenes(a)&&validGenes(b))
const child=inheritGenes(1000,a,b)
assert.deepEqual(child,inheritGenes(1000,clone(a),clone(b)))
assert.notDeepEqual(child,inheritGenes(1001,a,b))
assert.notDeepEqual(child,inheritGenes(1000,a,{...b,build:1}))
assert.notDeepEqual(child,inheritGenes(1000,{...a,density:.05},b))
const opal={...a,rare:true}
assert.match(describeGenes(opal),/珍珠异色/)
assert.match(geneHighlights(opal,a,b),/珍珠异色/)
const rare=[0,0,0]
let shifted=0
for(let i=1000;i<11000;i++){
 for(let n=0;n<3;n++){
  const f=inheritGenes(i,{...a,rare:n>0},{...a,rare:n===2})
  assert(validGenes(f))
  rare[n]+=Number(f.rare)
  if(n===0&&Math.abs(f.hue-a.hue)>.105)shifted++
 }
}
assert(rare[0]>65&&rare[0]<210&&rare[1]>2350&&rare[1]<3000&&rare[2]>5800&&rare[2]<6400&&shifted>100)

// A v0.7 resident has come back from the outer reef. One parent has died.
// Its portrait, descendants and retired parent must survive album rotation.
const m={uid:5,marking:.4},f={uid:6,marking:.7},returned={uid:1000,marking:.57}
const kin={mother:m,father:f}
const y={id:1000,marking:.57,kin},sibling={id:1001,marking:.59,kin}
const life=clone({fish:{5:returned,6:f},succession:{log:[m],outer:[{uid:1001,marking:.59}]},
 archive:[y,sibling],young:[{id:1002,marking:.54,kin:{mother:returned,father:{uid:-2,marking:.36}}}],
 nests:[{id:4,hatch:100,kin:{mother:returned,father:{uid:-5,marking:.48}}}]})
const eco={fish:{5:{...personality},6:{...personality}}}
migrateGenes(life,eco)
assert.equal(life.heredity,1)
assert.deepEqual(life.archive[0].genes,life.fish[5].genes)
assert.deepEqual(life.archive[1].genes,life.succession.outer[0].genes)
assert.deepEqual(life.archive[0].kin.mother.genes,life.succession.log[0].genes)
assert.equal(life.fish[5].genes.activity,eco.fish[5].activity)
assert.deepEqual(life.young[0].genes,inheritGenes(1002,life.fish[5].genes,life.young[0].kin.father.genes))
assert.deepEqual(migrateGenes(clone(life),clone(eco)),life)
for(const corrupt of [
 l=>{delete l.heredity},l=>{l.heredity=2},l=>{delete l.fish[6].genes},
 l=>{l.succession.log[0].genes.hue=1},l=>{l.archive[0].kin.father.genes.rare=true},
 l=>{l.succession.outer[0].genes.build=1},l=>{l.young[0].genes.hue=.39},
 l=>{l.nests[0].kin.mother.genes.density=.89},(l,e)=>{e.fish[6].bold=.3}
]){
 const bad=clone(life),water=clone(eco)
 corrupt(bad,water)
 assert.throws(()=>migrateGenes(bad,water))
}

const clock={value:41},light={value:1}
const values=g=>[g.hue-.5,g.density-.5,g.build-.5,+g.rare]
for(let k=0;k<8;k++){
 const actor=makeFish({k,L:120,seed:.2},clock,light)
 const {material,geometry}=actor.obj
 const shader=material.uniforms
 applyGenes(actor,{genes:opal,marking:.4,elder:10,end:30},20)
 assert.equal(shader.patina.value,.5)
 assert.equal(shader.marking.value,.4)
 assert.deepEqual(shader.look.value.toArray(),values(opal))
 applyGenes(actor,{genes:child,marking:.57})
 assert.equal(shader.patina.value,0)
 assert.equal(shader.morphSeed.value,.57)
 assert.deepEqual(shader.look.value.toArray(),values(child))
 assert.equal(actor.obj.material,material);assert.equal(actor.obj.geometry,geometry)
 material.dispose()
}
const scene=new T.Scene(),nurseryView=nursery(scene,clock,light)
const young={k:2,id:1000,nest:1,mother:5,father:6,marking:.57,genes:child,x:320,y:590,born:0,grown:80,mature:280}
const parents=[{id:5,L:80},{id:6,L:75}]
nurseryView.update({now:120,nests:[],young:[young]},parents)
nurseryView.animate(125)
assert.deepEqual(scene.children[1].material.uniforms.look.value.toArray(),values(child))
nurseryView.dispose()

// Stale cache keys in the album must not reuse the replacement's image.
let frames=0,displayed
const prior=globalThis.document
try{
 globalThis.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}}),toDataURL:()=>String(frames)})}
 const render=portraitStudio({
  getRenderTarget(){},getClearColor(){},getClearAlpha(){},setRenderTarget(){},setClearColor(){},
  render(scene){displayed=scene.children[0].material.uniforms.look.value.toArray();frames++},
  readRenderTargetPixels(){}
 })
 const slot={id:5,k:2,genes:child}
 assert.equal(render(slot,.57),'1')
 assert.equal(render(slot,.57),'1')
 assert.equal(render(slot,.4,false,opal),'2')
 assert.deepEqual(displayed,values(opal))
 assert.equal(render(slot,.4,false,a),'3')
 assert.deepEqual(displayed,values(a))
}finally{if(prior===undefined)delete globalThis.document;else globalThis.document=prior}
console.log('Traits OK: stable IDs, inheritance, rare colour, archives, adult, fry and album',rare)
