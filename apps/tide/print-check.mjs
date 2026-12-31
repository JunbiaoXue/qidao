// No WebGL, DOM or shared-world writes. Exercise the real 3D assets against
// an isolated readback stub, including loss of the drawing context.
import assert from 'node:assert/strict'
import * as T from 'three'
import {specimen,legend,pressModel} from './src/print-model.ts'
import {printInk,mirror,plateRect,plateAngle,centreX,centreY} from './src/ink.ts'

const born=Date.parse('2026-12-31T23:59:49+08:00')/1000
const kid={born,id:1000,k:2,sex:'雄',generation:2,marking:.91,grown:born+2000,
 mature:born+5000,elder:born+6000,end:born+7100,name:'private',
 genes:{hue:.39,density:.29,build:.64,rare:false}}
const water={life:{now:born+900,young:[kid],fish:{},archive:[]}}
const before=structuredClone(water)
const target={type:'young',id:1000}
assert.equal(specimen(water,null,{type:'young',id:1001}),null)
assert.equal(specimen(water,{k:2,id:4},{type:'nest',id:1}),null)
const selected=specimen(water,null,target)
assert.equal(selected.common,'眼斑双锯鱼')
assert.equal(selected.code,'#1000')
assert.equal(selected.stage,'仔鱼')
assert.equal(legend(selected,'early').date,'2026.12.31')
assert.equal(legend(selected,'now').date,'2027.01.01')
assert.equal(legend(selected,'adult').stage,'成年示意')
assert.equal(legend(selected,'adult').moment,kid.mature)
assert.equal(legend(selected,'now').tag,'第 2 代 · 雄 · 仔鱼')
assert(!JSON.stringify(selected).includes(kid.name))
assert.notEqual(selected.profile.genes,kid.genes)
const home={life:{...water.life,now:born+5155,archive:[kid],young:[],fish:{16:{...kid,uid:kid.id,grown:undefined}}}}
const returned=specimen(home,{id:16,k:kid.k,seed:.1},null)
assert(returned.young)
assert.equal(returned.code,selected.code)
assert.equal(returned.profile.grown,kid.grown)
assert.equal(returned.stage,'成年')
assert.equal(returned.seed,kid.marking)
assert(!JSON.stringify(returned).includes(kid.name))

const prev={},canvas={
 capabilities:{maxTextureSize:30},rt:prev,alpha:.847,color:new T.Color(0x397340),
 getClearColor(c){return c.copy(this.color)},getClearAlpha(){return this.alpha},
 setClearColor(c,a){this.color.set(c);this.alpha=a},
 setRenderTarget(rt){this.rt=rt},getRenderTarget(){return this.rt},
 render(scene,camera){
  assert.equal(scene.children.length,1)
  assert(camera.isOrthographicCamera)
  assert(this.rt.isWebGLRenderTarget)
  assert.equal(this.alpha,0)
  this.rt.addEventListener('dispose',()=>this.targets++)
  const obj=scene.children[0]
  obj.material.addEventListener('dispose',()=>this.programs++)
  this.uniforms=obj.material.uniforms
  obj.updateMatrixWorld()
  assert(obj.matrixWorld.elements.every(Number.isFinite))
 },
 targets:0,programs:0,
 readRenderTargetPixels(rt,x,y,w,h,p){
  assert.equal(w,30);assert.equal(h,30)
  if(this.empty)return
  for(let y=4;y<21;y++)for(let x=8;x<17;x++)p.set([y*10,70,111,255],4*(w*y+x))
 }
}
const items=[]
for(let k=0;k<18;k++){
 const s=specimen(water,{id:32+k,k,seed:.35},null)
 assert(s.common&&s.latin)
 assert.equal(s.k,k);items.push(s)
}
for(const type of ['hunter','bait'])items.push(specimen(water,null,null,type))
assert.equal(new Set(items.map(i=>i.k)).size,20)
for(const item of items){
 const block=pressModel(canvas,item,'now')
 assert.equal(block.w,9+6);assert.equal(block.h,17+6)
 assert.equal(block.rgba[(block.w*3+3)*4],200)
 assert.equal(block.rgba[0],0)
 const pixels=block.rgba.slice()
 const impressions=new Set()
 for(let i=0;i<3;i++){
  const x=printInk(block,i,item.k).rgba
  assert.deepEqual(x,printInk(block,i,item.k).rgba)
  assert.equal(x[3],0)
  assert(x.some((b,j)=>j%4===3&&b>90))
  impressions.add(x.join(','))
 }
 assert.equal(impressions.size,3)
 assert.deepEqual(block.rgba,pixels)
}
for(const [view,ratio] of [['early',0],['now',.45],['adult',1]]){
 pressModel(canvas,selected,view)
 assert.equal(canvas.uniforms.fingerling?.value??1,ratio)
 assert.equal(canvas.uniforms.marking.value,.91)
}
canvas.empty=true
assert.throws(()=>pressModel(canvas,selected,'early'),/visible specimen/)
assert.equal(canvas.color.getHex(),0x397340)
assert.equal(canvas.alpha,.847);assert.equal(canvas.rt,prev)
assert.equal(canvas.targets,24);assert.equal(canvas.programs,24)
assert.deepEqual(water,before)

for(const model of [{w:1,h:33},{w:1600,h:300},{w:900,h:850},{w:172,h:525}]){
 const rect=plateRect(model)
 for(const x of [rect.x,centreX,rect.x+rect.w])for(const y of [rect.y,centreY,rect.y+rect.h]){
  const [u,v]=mirror(x,y),[a,b]=mirror(u,v)
  assert(Math.hypot(x-a,y-b)<1e-9)
  const across=(x,y)=>(x-centreX)*Math.cos(plateAngle)+(y-centreY)*Math.sin(plateAngle)
  assert(Math.abs(across(u,v)+across(x,y))<1e-9)
  assert(u>90&&u<904&&v>60&&v<610)
 }
}
console.log('Press OK: 20 models, 3 inks, age and ID retention, mirrored strokes, cleanup on failed readback')
