import * as T from 'three'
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
const stagger=1.18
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
 const r=atan2(dz,dx),pitch=atan2(dy,hypot(dx,dz)+.92)
 const speed=hypot(dx,dy,dz)/.15
 const beat=t*(6.95+sin(s))+s+.92*sin(t*(.265+.043*sin(s))*3.31+4*s)+3.2*ease(u/1.14)
 const bend=(dz*(q.x+d.x-2*p.x)-dx*(q.z+d.z-2*p.z))/(.14+dx*dx+dz*dz)*33
 a.pose(max(36,min(1564,p.x)),max(78,min(735,p.y)),p.z,r,pitch,beat%(Math.PI*200),bend,speed)
 a.obj.scale.multiplyScalar(g*(.025+.975*ease((u+.02)/1.24)))
 const uniform=a.obj.material.uniforms
 if(uniform.youth)uniform.youth.value=1-unit((g-.23)/.77)
 if(uniform.marking)uniform.marking.value=f.marking
}
export function nursery(scene,clock,light){
 const geometry=new T.PlaneGeometry(1,1)
 // Each clutch occupies one leaf rosette and up to two translucent eggs.
 // Two additional places per recent hatch allow the shell to fade in situ.
 const capacity=32
 const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
 geometry.setAttribute('clutch',attr)
 const eggs=new T.InstancedMesh(geometry,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{t:clock,sun:light},
  vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
   varying vec2 st;varying vec4 egg;uniform float t,sun;
   float disk(vec2 p,float r,float aa){return 1.-smoothstep(r-aa,r+aa,length(p));}
   void main(){
    if(egg.z>.5){
     // Four ribbon leaves around a folded, waxy green cradle.
     float h=st.y*.5+.5;
     vec3 c=vec3(0.);float opacity=0.;
     for(int i=0;i<4;++i){
      float side=float(i)-1.5;
      float u=h*(1.+abs(side)*(.16+.10*sin(egg.x+side)));
      if(u>1.)continue;
      float arch=sin(3.14159*u);
      float bend=.12*sin(4.3*u+egg.x+sin(.69*t+egg.x))+.043*sin(1.8*t+side+u);
      float x=st.x-side*(.047+.47*u)-bend*arch;
      float width=.019+(.17+.053*cos(9.*u+side))*pow(max(0.,arch),.57);
      float across=x/width;
      float d=abs(across);
      if(d>=1.)continue;
      float edge=1.-smoothstep(.83,1.,d);
      float ridge=pow(max(0.,1.-d),8.);
      float sheen=.52+.48*sin(3.2*across+6.*u+side);
      vec3 leaf=mix(vec3(.022,.132,.195),vec3(.19,.56,.47),.52*u+.33*sheen);
      leaf+=vec3(.18,.185,.077)*(ridge+.68*pow(u,3.)+d*d*.5);
      leaf*=.94+.055*sin(42.*u+3.2*d);
      c=mix(c,leaf,edge);opacity=max(opacity,edge);
     }
     // Two overlapping bracts curl towards the shells, with a pale vein
     // and a softly scalloped upper edge. Height is independent of stem length.
     vec2 local=vec2(st.x*31.,(1.-h)*egg.y);
     for(int i=0;i<2;i++){
      float side=i==0?-1.:1.;
      vec2 a=local-vec2(side*6.7,19.4);
      vec2 b=vec2(a.x*.88-side*.47*a.y,a.y*.88+side*.47*a.x);
      b.y+=.032*b.x*b.x;
      float r=length(b/vec2(13.7,7.2));
      float bract=1.-smoothstep(.91,1.,r);
      vec3 jade=mix(vec3(.026,.186,.209),vec3(.45,.70,.39),clamp(.7-b.y*.077,0.,1.));
      float vein=exp(-abs(b.y)*1.6);
      float rib=cos(2.15*b.x+abs(b.y)*1.8);
      jade+=vec3(.25,.27,.14)*(.64*vein+.11*rib+.65*smoothstep(.72,.96,r));
      c=mix(c,jade,bract);opacity=max(opacity,bract);
     }
     if(opacity<.01)discard;
     gl_FragColor=vec4(c*(.24+.76*sun),opacity*egg.w*smoothstep(0.,.16,h));
     return;
    }
    // A soft membrane parts along a curved seam, then the halves drift apart.
    float f=egg.y,age=egg.w;
    float splitMembrane=smoothstep(0.,1.23,age);
    float lift=smoothstep(.2,3.75,age);
    float swing=sin(egg.x+2.6*t);
    vec2 uv=st*2.;
    float aa=clamp(fwidth(uv.x)*.59,.012,.14);
    uv.y-=.84*lift;
    float seam=.085*sin(6.*uv.y+egg.x)+.047*cos(11.*uv.y);
    float gap=splitMembrane*(.39+.20*uv.y)+.34*lift;
    float face=sign(uv.x-seam);
    uv.x-=face*gap;
    uv.x+=.029*swing*(1.-splitMembrane)*smoothstep(.65,1.,f)*uv.y;
    uv.x*=1.+.135*uv.y;
    float r=length(uv);
    if(r>1.+aa)discard;
    float opacity=(1.-smoothstep(1.-aa,1.+aa,r))*(1.-smoothstep(.83,3.8,age));
    opacity*=mix(1.,smoothstep(-aa,aa,face*(uv.x-seam)),smoothstep(0.,.3,age));
    float rim=smoothstep(.71,1.,r);
    vec3 shell=mix(vec3(.94,.51,.19),vec3(.61,.86,.93),smoothstep(.04,.9,f));
    vec3 c=shell*(.80+.21*uv.y);
    float yolk=disk((uv+vec2(.10,.23))*vec2(1.,1.25),.52-.27*f,.08+aa);
    c=mix(c,vec3(1.,.59,.15)+.19*uv.y,yolk);
    // A spine curled around the yolk untucks as the silvery eye develops.
    vec2 p=uv-vec2(.04*sin(t*1.15+egg.x),.015*swing);
    float curl=abs(length((p+vec2(0.,.085))*vec2(.9,1.))-.42);
    float spine=(1.-smoothstep(.046,.13+aa,curl))*smoothstep(-.35,.2,p.y-p.x);
    float head=disk((p-vec2(.23,.23))*vec2(1.,1.12),.295,aa+.041);
    float young=max(head,spine)*smoothstep(.12,.74,f);
    c=mix(c,vec3(.84,.46,.18)+.22*p.y,young);
    vec2 eye=p-vec2(.28,.29);
    float pigment=smoothstep(.32,.79,f);
    c=mix(c,vec3(.98,.94,.74),pigment*disk(eye,.194,aa));
    c=mix(c,vec3(.026,.072,.13),pigment*disk(eye,.147,aa));
    c+=.91*pigment*disk(eye-vec2(-.041,.057),.044,aa);
    c=mix(c,vec3(.71,.88,.90),smoothstep(.10,.86,age));
    c=mix(c,vec3(1.,.96,.81),.92*rim);
    c+=vec3(.53,.63,.68)*disk((uv-vec2(-.32,.54))*vec2(1.,1.93),.174,.10+aa);
    c+=vec3(.46,.60,.67)*disk(uv-vec2(-.53,.33),.064,.041+aa);
    gl_FragColor=vec4(c*vec3(.36+.64*sun,.55+.45*sun,.71+.29*sun),opacity*(.79+.21*rim-.39*splitMembrane));
   }
  `
 }),capacity)
 eggs.frustumCulled=false;eggs.visible=false;eggs.renderOrder=994;scene.add(eggs)
 const fry=new Map(),M=new T.Matrix4(),size=new T.Vector3()
 let life:any=null,kids=[],sites=[],level=1,transient=false,seek=false
 function update(snapshot,base){
  const prev=life
  life=snapshot
  kids=life.young
  sites=life.nests.map(h=>({...h}))
  for(const [id,a] of fry)if(!kids.some(f=>f.id===id)){
   scene.remove(a.obj);a.obj.material.dispose();fry.delete(id)
  }
  for(const f of kids){
   if(!fry.has(f.id)){
    const mother=base.find(b=>b.id===f.mother),father=base.find(b=>b.id===f.father)
    const L=(mother.L+father.L)/2
    const a=makeFish({k:f.k,L,seed:f.marking,genes:f.genes},clock,light)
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
   // the natal plants as a stationary visual anchor throughout the clip.
   if(now==null&&age>=14)continue
   transient ||= age>=0
   const tall=max(57,(h.k===2?670:747)-h.y)+14
   M.makeScale(62,tall,1).setPosition(h.x,900-h.y+14-tall*.5,158)
   eggs.setMatrixAt(n,M);attr.setXYZW(n++,h.id,tall,1,now==null?1-ease((age-7)/7):1)
   if((now??life.now)<h.laid)continue
   const progress=age>=0?1:unit(((now??life.now)-h.laid)/(h.hatch-h.laid))
   for(let i=0;i<h.count;i++){
    const opening=age-stagger*i
    if(opening>=3.8)continue
    const d=12.7+.58*sin(i+h.id)
    M.makeRotationZ(-slotX(i,h.count)*.021+.086*sin(i*7.3+h.id))
    M.scale(size.set(d*2,d*2.78,1))
    M.setPosition(h.x+slotX(i,h.count),900-h.y-slotY(i),317+i)
    eggs.setMatrixAt(n,M);attr.setXYZW(n++,h.id+i,progress,0,max(-1,opening))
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
  const forced=focus?.type==='young'&&kids.findIndex(s=>s.id===focus.id)>=limit
  kids.forEach((f,i)=>{
   const a=fry.get(f.id)
   const age=now!=null?now-f.born:a.start!=null?max(0,clock.value-a.start):life.now-f.born
   a.obj.visible=age>=stagger*(f.id%2)&&(i<limit-(forced?1:0)||(forced&&focus.id===f.id))
   if(a.obj.visible||focus?.type==='young'&&focus.id===f.id)
    swimYoung(a,f,tick/15,life,now??life.now,age,a.count)
  })
 }
 function position(target){
  if(!target||!life)return
  if(target.type==='young'){
   const obj=fry.get(target.id)?.obj
   if(obj)return {x:obj.position.x,y:900-obj.position.y}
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
