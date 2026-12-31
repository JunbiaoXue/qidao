import * as T from 'three'
import {Surface} from './fish.ts'
const {PI,sin,cos,min,max,sqrt,abs}=Math,TAU=2*PI
const V=T.Vector3
// A long wave passes each colony, then the blades and suspended particles.
// Change amplitude, not the clock, so a new current never snaps the phase.
export const waterMotion=`
uniform vec4 habitat;
uniform vec2 tide;
float current(vec3 p,float seconds){
 float phase=p.x*.005-p.z*.0047+p.y*.002;
 return (.55+.87*tide.x)*(sin(phase+seconds*.76)+.34*sin(phase*1.7+seconds*1.29));
}`
// The same transform positions the tissue and its light-emitting tips.
// The trunk scales about the rock. Each terminal bud scales about its fork.
const displacement=`
uniform float t;
uniform vec4 conditions;
attribute vec4 bud;
`+waterMotion+`
float maturity(){return smoothstep(bud.w,bud.w+.31,habitat.x);}
vec3 drift(vec3 p,vec3 root,float growth){
 p=mix(bud.xyz,p,growth);
 p.xy=root.xy+(p.xy-root.xy)*(.78+.45*habitat.x);
 float amp=1.+conditions.z*.44+conditions.y*.16;
 float height=p.y-root.y;
 float sway=current(p,t-.18*height*.01);
 p.x+=height*sway*amp*root.z;
 p.z+=height*.041*amp*sin(p.x*.0035+t*.57+height*.008);
 p.y-=height*.009*amp*sway*sway;
 return p;
}`
const polyVert=`
attribute vec3 aux,pigment,root;
varying vec3 P,N,C,A;
`+displacement+`
void main(){
 vec3 p=drift(position,root,maturity());
 P=p;N=normal;C=pigment;A=aux;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`
const polyFrag=`
varying vec3 P,N,C,A;
uniform float t,daylight;
uniform sampler2D reef;
uniform vec4 skyMix;
void main(){
 vec3 n=normalize(N);
 if(n.z<0.)n=-n;
 // The collar at the base is irregular limestone covered in coralline algae.
 if(A.x<0.){
  vec3 cell=P*.37;
  float pits=sin(cell.x+cos(cell.y*3.))*cos(cell.y*1.8+sin(cell.z));
  float pores=sin(P.x*3.1+P.z)*cos(P.y*3.17);
  float l=.62+.34*max(0.,dot(n,vec3(-.36,.81,.46)))+.11*pits+.08*pores;
  vec3 rock=mix(C,vec3(.56,.32,.39),.48*smoothstep(.12,.8,pits+pores*.31));
  // Fade the edge into the actual ledge, with no extra draw calls.
  vec3 under=texture2D(reef,P.xy/vec2(1600.5,900.5)).rgb;
  float mask=smoothstep(.16,.79,A.y+.09*pits)*smoothstep(.04,.52,abs(n.z));
  vec3 stone=mix(under,mix(rock*l,under,.31),mask);
  gl_FragColor=vec4(stone*vec3(daylight,.13+.87*daylight,.38+.62*daylight),1.);
  return;
 }
 float facing=max(0.,dot(n,vec3(-.39,.795,.466)));
 float glint=pow(max(0.,dot(n,vec3(-.181,.481,.858))),9.);
 float tip=smoothstep(.62,1.,A.y);
 float grain=.5+.5*sin(P.x*2.21+P.y)*cos(P.y*1.77+P.z*.5);
 float rising=sin(P.y*.084+P.x*.027+t*.87);
 vec3 col=C*(.61+.37*facing+.08*grain+.068*rising)+vec3(.19,.18,.135)*glint;
 float bloom=smoothstep(.04,.83,A.y)*smoothstep(.45,.93,grain);
 col+=vec3(.26,.135,.097)*bloom;
 float feather=A.x;
 float silk=pow(1.-abs(n.z),3.)*smoothstep(.24,.91,A.y);
 float ribs=.5+.5*cos(A.z*37.699+1.7*A.y);
 col+=tip*mix(vec3(.142,.123,.082),vec3(.062,.183,.166),feather);
 col+=vec3(.19,.15,.104)*(silk+.37*tip*ribs);
 col*=vec3(daylight,daylight*.9+.1,daylight*.67+.33);
 vec3 noct=mix(vec3(.94,.225,.354),vec3(.061,.958,.781),feather);
 float pulse=.81+.19*sin(t*1.06-P.y*.041+P.x*.022);
 col=mix(col,col*vec3(.43,.65,.91)+(.039+tip*(.53+.16*ribs)+.14*silk)*noct*pulse,skyMix.z);
 gl_FragColor=vec4(col,1.);
}`
const haloVert=`
attribute vec3 root;
attribute vec2 tint;
uniform float px;
uniform vec4 skyMix;
varying vec3 C;
varying float alpha;
`+displacement+`
void main(){
 float growth=maturity();
 vec3 p=drift(position,root,growth);
 float h=skyMix.z;
 float pulse=.81+.19*sin(t*1.06-p.y*.041+p.x*.022);
 alpha=(.48+.42*pulse)*h*growth;
 C=mix(vec3(.985,.28,.49),vec3(.084,.919,1.),tint.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.);
 gl_PointSize=max(1.,min(64.,px*tint.y*(.68+.32*pulse)*growth));
}`
const haloFrag=`
varying vec3 C;
varying float alpha;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float r=dot(d,d);
 if(r>1.)discard;
 float falloff=max(0.,1.-r);
 gl_FragColor=vec4(C,alpha*(.31*falloff*falloff*falloff+.29*(1.-smoothstep(0.,.026,r))));
}`
export function garden(scene,t,daylight,skyMix,conditions,px,habitat,tide,reef){
 const g=new Surface(),colours:number[]=[],anchors:number[]=[]
 const points:number[]=[],hue:number[]=[],roots:number[]=[]
 const buds:number[]=[],litBuds:number[]=[]
 const tierEnd:number[]=[],lightEnd:number[]=[]
 let seed=31523
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function color(c:number){return new V((c>>16)/255,((c>>8)&255)/255,(c&255)/255)}
 // Tapered, forked sweeps on a fan or a fleshy polyp. A ring reuses its
 // normal frame, so a branch curling back on itself cannot twist off.
 function branch(root:T.Vector3,base:T.Vector3,mid:T.Vector3,end:T.Vector3,
  r:number,tip:number,palette:number[],steps:number,sides:number,origin:T.Vector3,flesh=false,emerge=-1){
  const path=new T.QuadraticBezierCurve3(base,mid,end)
  const c0=color(palette[0]),c1=color(palette[1]),glow=palette[2]
  const offset=.87+.23*rand()
  let front=new V(0,0,1)
  const frames=[]
  for(let i=0;i<=steps;i++){
   const u=i/steps,p=path.getPoint(u),tangent=path.getTangent(u)
   if(abs(front.dot(tangent))>.978)front=new V(1,0,0)
   const side=new V().crossVectors(tangent,front).normalize()
   front=new V().crossVectors(side,tangent).normalize()
   const h=min(1,abs(p.y-root.y)*root.x)
   const size=flesh?r*(.76+.38*sin(u*PI)+.24*sin(PI*u*2.3))*(1-.956*u**13):r+(tip-r)*u
   const tone=c0.clone().lerp(c1,min(.999,.065+.9*h+.14*u)).multiplyScalar(offset)
   frames.push({p,side,front,size,tone,h})
  }
  g.grid(steps,sides,glow,(u,v)=>{
   const {p,side,front,size,tone,h}=frames[Math.round(u*steps)]
   const a=v*TAU,q=p.clone().addScaledVector(side,size*cos(a)).addScaledVector(front,size*sin(a))
   colours.push(tone.x,tone.y,tone.z)
   anchors.push(origin.x,root.y,root.z)
   buds.push(base.x,base.y,base.z,emerge)
   return [q.x,q.y,q.z,flesh?u:tip<1?max(h*.77,u):h*.77,v]
  })
  if(flesh||tip<1.12&&rand()<.43){
   points.push(end.x,end.y,end.z)
   hue.push(glow,(flesh?26:14)*(.75+rand()*.5));roots.push(origin.x,root.y,root.z)
   litBuds.push(base.x,base.y,base.z,emerge)
  }
  return path
 }
 // Reassign a few rings from the outer polyps to a craggy holdfast.
 // The curved cap overlaps the trunk, covering the cut ends from all angles.
 function anchor(origin:T.Vector3,w:number,h:number){
  const {x,y,z}=origin
  g.grid(4,9,-1,(u,v)=>{
   const a=TAU*v,lat=(u-.5)*PI
   const lobes=1+.18*cos(3*a+x)+.11*sin(5*a+y+u*3)
   const r=cos(lat)*lobes
   const p=x+w*r*cos(a),q=y+h*(sin(lat)-.22+.17*r*cos(a*4+x))
   const algae=.29+.17*sin(a*3+x)+u*.43
   colours.push(.11+.25*algae,.14+.16*algae,.225+.15*algae)
   anchors.push(x,y,.002);buds.push(x,y,z,-1)
   return [p,q,z+w*.71*r*sin(a),u,v]
  })
 }
 // The two-dimensional crown curves in depth, with opposing fronds.
 function fan(x:number,y:number,z:number,h:number,lean:number,palette:number[],splits:number){
  const root=new V(1/h,900-y,.089),origin=new V(x,root.y,z)
  function sprout(p:T.Vector3,a:number,len:number,r:number,depth:number,outward:number){
   const turn=(rand()-.5)*.39
   const end=p.clone().add(new V(sin(a)*len,cos(a)*len,(rand()-.45)*len*.43))
   const mid=p.clone().lerp(end,.54).add(new V(cos(a)*turn*len,-sin(a)*turn*len,(rand()-.5)*.17*len))
   const final=depth===0
   // Some older branchlets are permanent. The rest open in staggered
   // cohorts without regenerating the mesh when an ecology update arrives.
   const emerge=final?.86*((abs(end.x*.077+end.y*.119))%1)**2-.18:-1
   const path=branch(root,p,mid,end,r,final?.63:r*.72,palette,depth>=2?4:3,depth>1?5:4,origin,false,emerge)
   if(final)return
   const skew=outward*(.36+rand()*.42)
   sprout(end,a*.58+.21*lean+(rand()-.52)*.44,len*(.68+.14*rand()),r*.729,depth-1,-outward)
   sprout(path.getPoint(.5+.24*rand()),max(-1.41,min(1.41,a*.78+skew)),len*(.65+.24*rand()),r*.67,depth-1,outward)
  }
  anchor(origin,.145*h,.075*h)
  const trunk=origin.clone().add(new V(h*.115*lean,.137*h,3))
  branch(root,origin,origin.clone().lerp(trunk,.56),trunk,h*.061,h*.029,palette,3,6,origin)
  for(let i=-1;i<=1;i++)sprout(trunk,lean+.76*i,h*(i===0?.315:.286),h*.024,splits,i<0?-1:1)
 }
 function cups(x:number,y:number,z:number,width:number,height:number,count:number,palette:number[]){
  const root=new V(1/height,900-y,.11),origin=new V(x,root.y,z)
  anchor(origin,width*.88,width*.32)
  for(let i=0;i<count;i++){
   const a=i*2.39996,r=sqrt((i+.33)/count)
   const sx=cos(a)*width*r,sz=sin(a)*width*r*.53
   const p=new V(x+.62*sx,root.y-1-.15*sz,z+sz)
   const h=height*(1.15-.51*r)*(.84+rand()*.27)
   const end=new V(x+sx+h*(.25-rand()*.39),p.y+h,p.z+sz*.59)
   const mid=p.clone().lerp(end,.49).add(new V(h*(.38-rand()*.66),0,h*.083))
   branch(root,p,mid,end,h*(.071+.064*rand()),0,palette,i<8?6:7,6,origin,true,r>.81?(r-.82)*4-.17:-1)
  }
 }
 const rose=[0x872d4d,0xffac81,.04],lilac=[0x552764,0xfaa9d7,.24],jade=[0x0b4952,0x64ccad,.97],amber=[0x7d4139,0xffb462,.125]
 // Keep the open water and sand channel clear. Layers are progressive,
 // selected via drawRange rather than rebuilding any geometry on a quality change.
 fan(1464,595,74,143,-.38,rose,3)
 cups(411,715,236,29,57,10,lilac)
 cups(1458,770,298,37,64,12,jade)
 cups(78,793,264,46,83,10,rose)
 tierEnd.push(g.ix.length);lightEnd.push(points.length/3)
 fan(137,539,93,101,.44,amber,3)
 cups(572,772,152,25,46,10,jade)
 cups(1247,746,256,25,42,9,rose)
 cups(1561,626,212,31,55,10,lilac)
 tierEnd.push(g.ix.length);lightEnd.push(points.length/3)
 fan(38,694,247,112,.59,lilac,3)
 cups(236,833,314,38,58,14,jade)
 cups(1344,836,320,32,60,13,lilac)
 cups(1545,790,308,37,83,12,rose)
 tierEnd.push(g.ix.length);lightEnd.push(points.length/3)
 const geo=g.finish()
 geo.setAttribute('pigment',new T.Float32BufferAttribute(colours,3))
 geo.setAttribute('root',new T.Float32BufferAttribute(anchors,3))
 geo.setAttribute('bud',new T.Float32BufferAttribute(buds,4))
 const uniforms={t,daylight,skyMix,conditions,px,habitat,tide,reef:{value:reef}}
 const poly=new T.Mesh(geo,new T.ShaderMaterial({uniforms,vertexShader:polyVert,fragmentShader:polyFrag,side:T.DoubleSide}))
 poly.renderOrder=3
 scene.add(poly)
 const halos=new T.BufferGeometry()
 halos.setAttribute('position',new T.Float32BufferAttribute(points,3))
 halos.setAttribute('root',new T.Float32BufferAttribute(roots,3))
 halos.setAttribute('tint',new T.Float32BufferAttribute(hue,2))
 halos.setAttribute('bud',new T.Float32BufferAttribute(litBuds,4))
 const bloom=new T.Points(halos,new T.ShaderMaterial({uniforms,vertexShader:haloVert,fragmentShader:haloFrag,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 bloom.renderOrder=1150
 scene.add(bloom)
 return (level:number,night:number)=>{
  geo.setDrawRange(0,tierEnd[level])
  bloom.visible=night>.003
  halos.setDrawRange(0,lightEnd[level])
 }
}
