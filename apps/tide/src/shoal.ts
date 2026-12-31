import * as T from 'three'

// One small instanced school, independent of the roster. The snapshot owns
// the captures. A fresh increment authorizes one short, shared chase.
export function chaseWindow(last:any,eco:any){
 const w=eco.web
 return !!last&&w.since===last.since&&w.captures>last.captures&&
  w.lastCatch<=eco.lastUpdate&&eco.lastUpdate-w.lastCatch<=20
}
export function shoal(group:T.Group,light:any){
 const size=17
 const mesh=new T.InstancedBufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute([-1,-.5,0,1,-.5,0,1,.5,0,-1,.5,0],3))
 mesh.setIndex([0,1,2,0,2,3])
 const coords=new T.InstancedBufferAttribute(new Float32Array(size*4),4)
 mesh.setAttribute('pose',coords.setUsage(T.DynamicDrawUsage))
 const uniforms={light,time:{value:0},opacity:{value:1}}
 const school=new T.Mesh(mesh,new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
  attribute vec4 pose;
  varying vec2 v;
  varying float predator,phase;
  uniform float time;
  void main(){
   v=position.xy;
   predator=step(30.,abs(pose.z));
   phase=time*9.+float(gl_InstanceID)*2.4;
   vec2 p=v*vec2(pose.z,abs(pose.z));
   p.y-=smoothstep(.1,.8,-v.x)*sin(phase)*abs(pose.z)*.089;
   float s=sin(pose.w),c=cos(pose.w);
   vec2 at=vec2(pose.x,900.-pose.y)+mat2(c,s,-s,c)*p;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(at,38.+mod(float(gl_InstanceID)*7.,51.),1.);
  }`,
  fragmentShader:`
  varying vec2 v;
  varying float predator,phase;
  uniform float light,opacity;
  void main(){
   float x=(v.x+.07)/.76,y=v.y;
   float height=(.187+.042*predator)*sqrt(max(0.,1.-x*x))*(.9+.29*x);
   float d=max(abs(y)-height,abs(x)-1.);
   float fin=max(max(v.x+.56,-.95-v.x),max(abs(y)-(-.55-v.x)*.64,(-.69-v.x)*.39-abs(y)));
   float aa=clamp(fwidth(y)*.78,.008,.135);
   float shape=1.-smoothstep(-aa,aa,min(d,fin));
   if(shape<.02)discard;
   float band=1.-smoothstep(.025,.085,abs(y-.02-.02*x));
   float shine=pow(.5+.5*sin(phase*.37+x*3.9),6.);
   vec3 dorsal=mix(vec3(.05,.43,.56),vec3(.035,.23,.40),predator);
   vec3 col=mix(vec3(.72,.92,.92),dorsal,smoothstep(-.17,.1,y));
   col+=band*(mix(vec3(.19,.36,.32),vec3(.95,.56,.13),predator)+.38*shine);
   col=mix(col,vec3(.98,.66,.22),step(fin,d)*(.44+.52*predator));
   col=mix(col,vec3(.014,.066,.127),1.-smoothstep(.037,.037+aa,length(v-vec2(.419,.037))));
   col*=vec3(.13+.87*light,.38+.62*light,.63+.37*light);
   col+=vec3(.03,.5,.62)*(1.-light)*band*(.4+.55*shine);
   gl_FragColor=vec4(col,opacity*shape);
  }`
 }))
 school.material.forceSinglePass=true
 school.frustumCulled=false;school.renderOrder=4;mesh.instanceCount=0
 group.add(school)
 let web:any=null,started=-1e5,side=1,offset=0,forage=0,hunters=0,count=0
 function sync(eco:any,tick:number,initial=false){
  if(!eco?.web)return
  if(!initial&&chaseWindow(web,eco)){
   started=tick/15;side=eco.web.captures%2?1:-1
  }
  web=eco.web
  if(initial){started=-1e5;forage=web.forage;hunters=web.hunters}
 }
 const ease=(n:number)=>{const a=Math.min(1,Math.max(0,n));return a*a*(3-2*a)}
 function move(tick:number,level:number,dt:number){
  if(!web)return
  const t=tick/15,since=t-started
  const blend=1-Math.exp(-dt*.72)
  forage+=blend*(web.forage-forage);hunters+=blend*(web.hunters-hunters)
  const n=Math.min(16,Math.round((6+forage*10)*[.46,.76,1][level]))
  const wave=t*.091
  const centre=808+159*Math.sin(wave)+56*Math.cos(.204*t)
  const depth=295+44*Math.cos(.176*t)+17*Math.sin(.47*t)
  const heading=Math.tanh(3.8*(Math.cos(wave)*.78-.53*Math.sin(.204*t)))
  const rush=ease(since/2.4)*(1-ease((since-3)/2.3))
  const fright=ease((since-1.75)/.78)*(1-ease((since-2.58)/3.8))
  count=0
  for(let i=0;i<n;i++){
   const p=i*2.39996,r=Math.sqrt(i),m=i===0?1-ease((since-2.35)/.32)+ease((since-8)/3):1
   const x=centre+r*(29+23*fright)*Math.sin(p+.24*Math.sin(t+p))+side*fright*(i?62:0)+(i===0?-side*57:9*Math.sin(t*.84+p))
   const y=depth+r*(10+14*fright)*Math.cos(p+.16*Math.sin(.79*t+p))+(i?6*Math.cos(.93*t+p):0)
   const orient=heading*(1-fright)+side*fright,dir=orient<0?-1:1
   const length=(11+2.7*Math.sin(p))*m*(.36+.64*Math.abs(orient))
   if(length>.45)coords.setXYZW(count++,x,y,dir*length,.16*Math.sin(t*.93+p))
  }
  // The blue-and-gold hunter converges on the straggler's actual position,
  // then banks away. Never remove a visible animal from the main population.
  const dart=ease(since/2.42),exit=ease((since-2.43)/3.8)
  const rove=275*Math.sin(.064*t+1.4),lane=117+28*Math.sin(.32*t)
  const mix=ease(since/.96)*(1-ease((since-5)/3))
  const dest=side*(-291+217*dart+285*exit)
  const dir=(1-mix)*Math.tanh(4*Math.cos(.064*t+1.4))+mix*side
  const x=centre+rove*(1-mix)+mix*dest
  const y=depth+lane*(1-mix)+mix*(104*(1-dart)+97*exit)
  const length=(36+7*hunters)*(.85+.15*Math.abs(dir))
  coords.setXYZW(count++,x,y,(dir<0?-1:1)*length,dir*(mix*(.44*(1-rush)-.64*exit)+.16*Math.cos(.32*t)))
  uniforms.time.value=t%6283.1853
  uniforms.opacity.value=.77+.13*rush
  mesh.instanceCount=count;coords.needsUpdate=true
  offset=centre
 }
 // Use the very same instance poses sent to the vertex shader, in lagoon
 // units, independent of the canvas resolution, camera zoom and DPR.
 function focus(kind:string){
  if(!count)return
  if(kind==='hunter')return {x:coords.getX(count-1),y:coords.getY(count-1)}
  let y=0
  for(let i=0;i<count-1;i++)y+=coords.getY(i)
  return {x:offset,y:y/Math.max(1,count-1)}
 }
 function hit(x:number,y:number,slop:number){
  let result=null,best=1
  for(let i=count-1;i>=0;i--){
   const dx=x-coords.getX(i),dy=y-coords.getY(i)
   const length=Math.abs(coords.getZ(i)),ang=coords.getW(i)
   const c=Math.cos(ang),s=Math.sin(ang)
   const score=Math.hypot((dx*c-dy*s)/(.96*length+slop*.52),(dx*s+dy*c)/(.27*length+slop))
   if(score<best){best=score;result={kind:i===count-1?'hunter':'school',score}}
  }
  return result
 }
 return {sync,move,focus,hit,get x(){return offset||800}}
}
