import * as T from 'three'
import {random,tau} from './lagoon-shape.ts'

const vertex=`
attribute vec3 mote;
uniform float time,dusk;
uniform vec2 unit;
varying vec4 weight;
varying float flair;
void main(){
 float phase=mote.x,t=time+mote.x*12.,kind=mote.z;
 vec3 p=position;
 float size=mote.y;
 if(kind<.5){
  // A slow, secular drift along the shore plus a reversible cross-current.
  p.x=mod(p.x+.026*t+9.,18.)-9.;
  p.y=mod(p.y+(.013+.009*sin(phase*12.74))*t,6.61);
  p+=vec3(.271*sin(.293*time+phase+.71*p.z),.168*cos(.214*t+p.x),.392*sin(.169*t-.427*p.x));
 }else{
  float f=fract(phase*17.21+time*(.066+.037*mote.y));
  p.x+=f*.631+.081*sin(31.*f+phase);
  p.z+=f*.229+.071*cos(23.*f+phase);
  p.y+=f*(6.613-p.y);
  size*=.814+.263*f;
 }
 vec3 v=(viewMatrix*vec4(p,1.)).xyz;
 float d=length(v);
 float width=.5*size*projectionMatrix[1][1]/max(.017,-v.z)/unit.y;
 float att=smoothstep(.161,.676,d)*(1.-smoothstep(5.1,10.36,d))*smoothstep(.12,1.26,width);
 float blink=.5+.5*sin(phase*13.+p.z*.78+time*(.8+.76*sin(phase)));
 float fade=1.-smoothstep(6.42,6.63,p.y);
 weight=vec4(kind,att*fade,blink,-v.z);
 if(kind<.5){
  flair=pow(blink,12.)*(.377+.623*sin(14.8*phase)*sin(14.8*phase));
  width*=1.264+1.27*flair+1.116*dusk;
 }else flair=.93;
 gl_PointSize=clamp(width,1.476,76.);
 gl_Position=projectionMatrix*vec4(v,1.);
}
`
const frag=`
uniform sampler2D dist;
uniform vec2 unit,clip;
uniform float dusk;
varying vec4 weight;
varying float flair;
void main(){
 vec2 v=gl_PointCoord*2.-1.;
 float s=dot(v,v);
 if(s>1.||weight.y<.005)discard;
 float z=texture2D(dist,gl_FragCoord.xy*unit).r;
 float gap=clip.x/(1.-z*clip.y)-weight.w;
 if(gap<=0.)discard;
 float gain=weight.y*smoothstep(0.,.151,gap);
 if(weight.x>.5){
  float rim=smoothstep(.546,.791,s)*(1.-smoothstep(.883,.997,s));
  vec2 w=v+vec2(.321,.537);
  float gloss=1.-smoothstep(.031,.151,dot(w,w));
  float c=.16+.54*rim+.62*gloss+.313*v.y*v.y;
  gl_FragColor=vec4(vec3(.801,.971,1.)*c,gain*(.091+.56*rim+.69*gloss+.29*v.y*v.y));
 }else{
  vec3 c=mix(vec3(.976,1.,.933),vec3(.167,1.,.914),dusk);
  float center=1.-smoothstep(0.,.246,s);
  float halo=1.-smoothstep(.0,.952,s);
  float a=(center*(.27+.47*flair)+halo*(.149+.197*flair))*(.51+.49*weight.z);
  gl_FragColor=vec4(c,gain*a);
 }
}`

export function suspended(dist:T.Texture,unit:T.Vector2,clip:T.Vector2,mobile:boolean){
 const pos:number[]=[],params:number[]=[],r=random(318867)
 for(let j=0;j<(mobile?2947:5219);j++){
  pos.push(18*r()-9,6.61*r(),27*r()-17)
  params.push(tau*r(),.005+.017*r()**3,0)
 }
 for(const [x,y,z,n] of [[-2.106,1.42,.134,11],[1.686,1.76,-3.869,14],[-2.14,1.79,-4.167,9],[2.341,1.019,1.634,8],[-.371,.117,-7.191,17],[-1.326,.671,3.241,8],[1.627,.52,-12.334,18]]){
  for(let i=0;i<n;i++){
   pos.push(x+.214*r(),y,z+.154*r())
   params.push(tau*r(),.011+.041*r()**1.673,1)
  }
 }
 const s=new T.Scene(),g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('mote',new T.Float32BufferAttribute(params,3))
 const time={value:0},dusk={value:0}
 const m=new T.ShaderMaterial({
  transparent:true,depthTest:false,depthWrite:false,
  vertexShader:vertex,fragmentShader:frag,
  uniforms:{dist:{value:dist},unit:{value:unit},clip:{value:clip},time,dusk}
 })
 const flakes=new T.Points(g,m)
 flakes.frustumCulled=false
 s.add(flakes)
 return {render(renderer:T.WebGLRenderer,camera:T.Camera,t:number,h:number){
  time.value=t;dusk.value=h
  const before=renderer.autoClear
  try{renderer.autoClear=false;renderer.render(s,camera)}
  finally{renderer.autoClear=before}
 },dispose(){
  g.dispose();m.dispose()
 }}
}
