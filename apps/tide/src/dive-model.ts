import * as T from 'three'
import {applyGenes,makeFish} from './fish.ts'
import {fauna} from './fauna.ts'
import {makeJelly} from './jelly.ts'
import {dartMesh} from './dart.ts'
import {lantern} from './sea-lantern.ts'
import {growth,stageOf} from './nursery.ts'
import {larvalAge} from './fry.ts'
import type {Specimen} from './print-model.ts'
const {sin,cos,PI}=Math
type Value={value:number}
export function lifeDial(item:Specimen){
 const p=item.profile
 if(!item.young||!p||!(p.born<p.grown!&&p.grown!<p.mature))return
 // The larval interval is short. Give it half the slider, in order to
 // make the rapidly changing, transparent stages easy to find.
 const t0=p.born,t1=p.grown!,t2=Math.max(p.mature,item.now)
 function moment(f:number){
  return f<=.5?t0+2*f*(t1-t0):t1+2*(f-.5)*(t2-t1)
 }
 const now=item.now<t1?.5*(item.now-t0)/(t1-t0):.5+.5*(item.now-t1)/(t2-t1)
 const adult=.5+.5*(p.mature-t1)/(t2-t1)
 return {now,adult,moment,describe(f:number){
  const at=f===adult?p.mature:f===now?item.now:moment(f)
  const stage=at===t0?'初生':stageOf(p,at)
  const d=new Date((at+28800)*1000),date=(d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 日'
  const how=at===item.now?'入镜时':at>item.now?'成长示意':'回看'
  return {at,stage,early:at<t1,text:how+' · '+date+' · '+stage+' · 相对体长 '+Math.round(growth(p,at)*100)+'%'}
 }}
}

// The food-web camera is a normalized local school. It has no stable
// per-fish identity and never changes the live predator/prey simulation.
function smallSchool(k:number,clock:Value,light:Value){
 const hunting=k===18
 const pieces=hunting?[[0,0,50,0]]:[
  [-43,18,11,-.042],[-5,27,10.8,.065],[23,-17,13.6,.042],[-14,-11,12.6,.04],
  [43,4.7,15.9,-.061],[-47,-24,10,.074],[-13,-36,8.9,.08],[29,33,9.7,-.028],
  [-4,9,12,.013],[6,-3,10,.025],[-46,-7,10,.003],[45,-29,9.6,-.044]
 ]
 const pack=dartMesh(light,pieces.length,2)
 const {school,coords,swim,mesh,uniforms}=pack
 mesh.instanceCount=pieces.length
 school.scale.setScalar(.01)
 school.position.z=hunting?-.96:-.79
 return {obj:school,move(){
  const t=clock.value
  uniforms.time.value=t;uniforms.gape.value=hunting?.67*Math.pow(.5+.5*sin(3.64*t+.9),18):0
  for(let i=0;i<pieces.length;i++){
   const [x,y,v,p]=pieces[i],q=i*2.39996,h=hunting?0:i===4?.42:1
   coords.setXYZW(i,x+h*3.84*sin(t+q),900-y-h*2.84*cos(1.9*t-q),v,p+.064*h*sin(2*t+q))
   swim.setXYZW(i,.081*sin(q+1.44*t),t*(hunting?6.4:10.3)+q,hunting?1:0,hunting?.36:.141)
  }
  coords.needsUpdate=swim.needsUpdate=true
 },dispose(){school.material.dispose();mesh.dispose()}}
}
export function diveModel(item:Specimen,clock:Value,light:Value){
 const {k,profile,seed}=item
 if(k>=18)return smallSchool(k,clock,light)
 if(k===17)return lantern(seed,clock,light)
 const glow={value:1},dial=lifeDial(item)
 const body={k,L:1,seed,marking:seed,growing:!!dial,genes:profile?.genes,lens:true}
 const a:any=k<8?makeFish(body,clock,light):k===8?makeJelly(body,clock,light):fauna(body,clock,light,glow)
 const {obj}=a
 obj.frustumCulled=false
 const rate=[4.,4.9,5.3,3.8,4.9,6.1,7.4,7.,3.22,2.72,3.139,16.4,1.81,4.21,3.2,.73,1.43,2.6][k]
 const phase=seed*2*PI
 const u=obj.material.uniforms
 const beat=(t:number)=>t*rate+.12*sin(t*1.16+phase)+phase
 return {obj,move(at=item.now){
  const t=clock.value,q=beat(t)
  let bank=.097*sin(t*1.62+phase)
  if(k>=9)bank=k===12?.73+.218*sin(t*1.54):0
  const life=dial&&profile?larvalAge(profile,at):1
  glow.value=.68+.32*sin(2.8*t)
  a.pose(0,900,127,0,0,q+(1-life)*2*sin(t)+.025*cos(2*t),bank,.31)
  // Graphics in the tank include apparent size, depth fog and an
  // absolute course. Here the diver can freely orbit an unscaled model.
  obj.scale.setScalar(1)
  obj.position.set(0,0,0)
  if(k<8){
   applyGenes(a,profile,at)
   if(dial){
    u.fingerling.value=life
    u.youth.value=T.MathUtils.clamp((1-growth(profile,at))/.77,0,1)
   }
   u.fog.value=0
  }else if(k===8){
   obj.rotation.set(.054*sin(1.37*t),.097*t,.059*cos(1.1*t),'ZXY')
   obj.position.y=.029*sin(q-.51)+.012*sin(2*q)
  }else{
   obj.rotation.set(0,0,0)
   if(k===14)u.shell.value=.25
  }
 },dispose(){
  obj.material.dispose()
  // Bell and its tentacles have two global LODs shared by every camera.
  if(k!==8)obj.geometry.dispose()
 }}
}
