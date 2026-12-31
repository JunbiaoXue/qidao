import * as T from 'three'
import {reefTexture} from './cradle.ts'
import {ovum} from './ovum.ts'
import {larvalAge} from './fry.ts'
import {applyGenes,makeFish} from './fish.ts'
const {sin,cos,hypot,atan2,min,max}=Math
const unit=(v:number)=>max(0,min(1,v))
const ease=(v:number)=>{const s=unit(v);return s*s*(3-2*s)}
export const growth=(p,now)=>{
 const fingerling=unit((now-p.born)/(p.grown-p.born))
 const juvenile=unit((now-p.grown)/(p.mature-p.grown))
 return .23+.31*fingerling+.46*juvenile
}
export const stageOf=(p,now)=>now>=p.elder?'老年':now>=p.mature?'成年':now>=p.grown?'幼鱼':'仔鱼'
const slotX=(i,count)=>(i-(count-1)*.5)*13.4
const slotY=(i)=>-4+2*i
export const stagger=1.18
// A shallow circuit in depth. Small changes of speed pair a faster tailbeat
// with a forward dart, followed by a glide. No integration state to rewind.
function track(vec,f,t,age,g,s,i,count){
 const side=i?1:-1
 const v=t*(.265+.043*sin(s))+s
 const wave=v*3.31+s
 const a=v+.134*sin(wave)+.045*sin(2*wave)
 const rad=45+118*g,span=14+35*g
 const dx=rad*sin(a)+8.2*sin(v*1.84+s)
 const dy=-35-51*g+span*cos(.73*v+s)+8*sin(a*1.52)
 const dz=270+(.44*rad+6)*cos(a)+10*sin(s)
 if(age>=11)return vec.set(f.x+dx,f.y+dy,dz)
 // Keep the first flick within the opening membrane. The second beat
 // carries the fry up and out. Drift onto its regular route over 9 seconds.
 const u=max(0,age)
 const flick=ease(u/1.04),lift=ease((u-.79)/2.3)
 const swim=ease((u-2)/9)
 const x=slotX(i,count)+side*(6*flick+16*lift+2.4*u+.87*sin(2.4*u))
 const y=slotY(i)-12*flick-14*lift-2.3*u+2.2*sin(u)
 const z=322+6*lift-4*u
 return vec.set(f.x+x+(dx-x)*swim,f.y+y+(dy-y)*swim,z+(dz-z)*swim)
}
const p=new T.Vector3(),d=new T.Vector3(),q=new T.Vector3()
export function swimYoung(a,f,t,life,now=life.now,age=now-f.born,count=f.count||1){
 const s=f.id*2.399963%(Math.PI*2),g=growth(f,now),i=f.id%2
 const u=age-stagger*i
 track(p,f,t,u,g,s,i,count)
 track(q,f,t+.075,u+.075,g,s,i,count)
 track(d,f,t-.075,u-.075,g,s,i,count)
 const dx=q.x-d.x,dy=q.y-d.y,dz=q.z-d.z
 const r=atan2(dz,dx)
 const rest=atan2(dy,hypot(dx,dz)+.92)
 const pitch=-.785+(.785+rest)*ease(u/.414)
 const speed=hypot(dx,dy,dz)/.15
 const first=larvalAge(f,now)
 const quick=1-first
 const beat=t*(6.95+sin(s))+s+.92*sin(t*(.265+.043*sin(s))*3.31+4*s)+3.2*ease(u/1.14)+quick*(1.3*sin(4.52*t+s)+.41*sin(8.6*t+s))
 const bend=(dz*(q.x+d.x-2*p.x)-dx*(q.z+d.z-2*p.z))/(.14+dx*dx+dz*dz)*33
 a.pose(max(36,min(1564,p.x)),max(78,min(735,p.y)),p.z,r,pitch,beat%(Math.PI*200),bend,speed)
 // Start inside the membrane, facing its tear. Egg diameter is fixed
 // even for families with different adult lengths.
 const size=a.obj.scale.x*g
 const folded=min(11.45,size)
 a.obj.scale.setScalar(folded+(size-folded)*ease(u/1.24))
 const uniform=a.obj.material.uniforms
 if(uniform.fingerling){
  uniform.fingerling.value=first
  // Draw over the empty film from the first transparent frame. Writing
  // fry depth first would punch the silhouette out of the intact egg.
  if(u<4)a.obj.renderOrder=1002+i
  uniform.hatch.value=ease((u+.015)/.107)
  uniform.power.value+=quick*(.058+.035*sin(t*4.52+s))
 }
 if(uniform.youth)uniform.youth.value=1-unit((g-.23)/.77)
 if(uniform.marking)uniform.marking.value=f.marking
}
export function nursery(scene,clock,light){
 const geometry=new T.PlaneGeometry(1,1)
 // A reef shelf and up to two translucent eggs share the nursery atlas.
 // Two additional places per recent hatch allow the shell to fade in situ.
 const capacity=32
 const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
 geometry.setAttribute('clutch',attr)
 const eggs=new T.InstancedMesh(geometry,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{t:clock,sun:light,shelf:{value:reefTexture()}},
  vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,
  fragmentShader:ovum
 }),capacity)
 eggs.frustumCulled=false;eggs.visible=false;eggs.renderOrder=994;scene.add(eggs)
 const fry=new Map(),M=new T.Matrix4(),size=new T.Vector3()
 let life:any=null,kids=[],sites=[],level=1,transient=false,seek=false
 function update(snapshot,base){
  const prev=life
  life=snapshot
  kids=[...life.young].sort((a,b)=>b.born-a.born||a.id-b.id)
  sites=life.nests.map(h=>({...h}))
  for(const [id,a] of fry)if(!kids.some(f=>f.id===id)){
   scene.remove(a.obj);a.obj.material.dispose();fry.delete(id)
  }
  for(const f of kids){
   if(!fry.has(f.id)){
    const mother=base.find(b=>b.id===f.mother),father=base.find(b=>b.id===f.father)
    const L=(mother.L+father.L)/2
    const a=makeFish({k:f.k,L,seed:f.marking,genes:f.genes,growing:true},clock,light)
    a.obj.visible=false;fry.set(f.id,a);scene.add(a.obj)
   }
   // A live hatch is reported by a 15-second ecological snapshot. Start
   // the visual transition on receipt, once, never on each subsequent SSE.
   const a=fry.get(f.id)
   applyGenes(a,f,life.now)
   const witnessed=prev?.nests.some(h=>h.id===f.nest)&&life.now-f.born<18
   // A resumed hidden tab may reset the playback clock; never replay a
   // long-settled hatch against a stale per-client origin.
   if(life.now-f.born>=18||a.start>clock.value)a.start=undefined
   if(witnessed||a.start==null&&life.now-f.born<14){
    a.start=clock.value-(witnessed?0:max(0,life.now-f.born))
   }
   a.count=f.count||kids.filter(b=>b.nest===f.nest).length
   if(!sites.some(h=>h.id===f.nest)){
    sites.push({...f,id:f.nest,laid:f.laid??f.born,hatch:f.born,count:a.count})
   }
  }
  showNests()
 }
 function ageAt(site,now){
  if(now!=null)return now-site.hatch
  const anchor=fry.get(1000+2*(site.id-1))?.start
  return anchor!=null?max(0,clock.value-anchor):life.now-site.hatch
 }
 function showNests(now?){
  let n=0
  transient=false
  for(const h of sites){
   const age=ageAt(h,now)
   // Live shells fade naturally back into the reef. A time-lapse keeps
   // the ledge as a stationary visual anchor throughout the clip.
   if(now==null&&age>=14)continue
   transient ||= age>=0
   const floating=[1,4,5,7].includes(h.k)
   const shift=floating?10:0
   const tall=max(119,(h.k===2?681:760)-h.y)+46
   M.makeScale(140,tall,1).setPosition(h.x,900-h.y+46-shift-tall*.5,158)
   eggs.setMatrixAt(n,M);attr.setXYZW(n++,h.id,tall,floating?2:1,now==null?1-ease((age-7)/7):1)
   if((now??life.now)<h.laid)continue
   const progress=age>=0?1:unit(((now??life.now)-h.laid)/(h.hatch-h.laid))
   for(let i=0;i<h.count;i++){
    const opening=age-stagger*i
    if(opening>=3.8)continue
    const d=12.7+.58*sin(i+h.id)
    M.makeRotationZ(-slotX(i,h.count)*.021+.086*sin(i*7.3+h.id))
    M.scale(size.set(d*2,d*2.78,1))
    M.setPosition(h.x+slotX(i,h.count),900-h.y-slotY(i),317+i)
    eggs.setMatrixAt(n,M);attr.setXYZW(n++,h.id+i,progress,.25*i,max(-1,opening))
   }
  }
  eggs.count=n;eggs.visible=n>0
  if(n){eggs.instanceMatrix.needsUpdate=true;attr.needsUpdate=true}
 }
 function animate(tick,focus,now?:number){
  if(!life)return
  if(now!=null||transient||seek)showNests(now)
  seek=now!=null
  const limit=[2,6,12][level]
  // A small population budget must not hide a new hatch. Keep the
  // selected brood together, even if the focus is an older youngster.
  const selected=focus?.type==='young'?kids.find(f=>f.id===focus.id):null
  const mate=selected&&kids.find(f=>f.nest===selected.nest&&f.id===(selected.id%2?selected.id-1:selected.id+1))
  let spare=limit-Number(!!selected)-Number(!!mate)
  kids.forEach(f=>{
   const a=fry.get(f.id)
   const age=now!=null?now-f.born:a.start!=null?max(0,clock.value-a.start):life.now-f.born
   const priority=f===selected||f===mate
   const inFrame=priority||spare>0
   if(!priority&&inFrame)spare--
   a.obj.visible=age>=stagger*(f.id%2)&&inFrame
   if(a.obj.visible||focus?.type==='young'&&focus.id===f.id)
    swimYoung(a,f,tick/15,life,now??life.now,age,a.count)
  })
 }
 function position(target){
  if(!target||!life)return
  if(target.type==='young'){
   const obj=fry.get(target.id)?.obj
   if(obj)return {x:obj.position.x,y:900-obj.position.y,length:obj.scale.x,visible:obj.visible}
  }else return life.nests.find(h=>h.id===target.id)
 }
 function hit(x,y,minRadius){
  if(!life)return
  for(const f of kids){
   const o=fry.get(f.id).obj
   if(!o.visible)continue
   if(hypot((x-o.position.x)/max(minRadius,.43*o.scale.x),(y+o.position.y-900)/max(minRadius,.22*o.scale.x))<1)return {type:'young',id:f.id}
  }
  for(const h of life.nests)if(life.now>=h.laid&&hypot(x-h.x,y-h.y+4)<max(17,minRadius))return {type:'nest',id:h.id}
 }
 function dispose(){
  for(const a of fry.values()){scene.remove(a.obj);a.obj.material.dispose()}
  fry.clear();scene.remove(eggs);eggs.dispose();geometry.dispose();eggs.material.dispose()
  life=null;kids=[];sites=[]
 }
 return {update,position,hit,animate,dispose,setLevel(v){level=v},get count(){return min([2,6,12][level],kids.length)}}
}
