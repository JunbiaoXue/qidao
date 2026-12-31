import * as T from 'three'
import {waters} from './water-column.ts'

// A cheaper plane for the animated shafts does not soften the creature,
// which is always drawn at the final framebuffer resolution.
export function blueWater(renderer:T.WebGLRenderer,clock:{value:number},sun:{value:number}){
 const scene=new T.Scene(),camera=new T.Camera(),texel={value:new T.Vector2()}
 const tint={value:0},direction={value:new T.Vector2()},grain={value:1}
 const program=new T.ShaderMaterial({
  uniforms:{tick:clock,sun,texel,tint,direction},depthWrite:false,depthTest:false,
  vertexShader:'void main(){ gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader:`
   uniform float tick,sun,tint;
   uniform vec2 texel,direction;
   `+waters.replace('vec2(1.77778,1.)','vec2(texel.x/texel.y,1.)')+`
   void main(){
     vec2 uv=gl_FragCoord.xy/texel;
     vec2 view=uv;
     view.x+=.12*sin(direction.x);
     view.y+=.068*sin(direction.y);
     vec3 light=volume(view,tick*.665+6.,sun);
     light*=vec3(.94,1.,1.);
     light+=vec3(.014,.031,.034)*max(.0,uv.y-.1);
     light*=1.-.195*(1.-smoothstep(.36,.95,uv.y));
     vec3 moon=vec3(.008,.011,.058)+light*vec3(.56,.61,.956)+vec3(.052,.039,.023)*smoothstep(.72,.98,uv.y);
     float beam=smoothstep(.18,.86,light.g);
     vec3 amber=vec3(.008,.038,.086)+light*vec3(.83,.81,.63)+vec3(.69,.27,.063)*beam;
     light=mix(light,moon,max(0.,-tint));
     light=mix(light,amber,max(0.,tint));
     float low=1.-smoothstep(-.23,.44,uv.y);
     light*=1.-.28*low-.49*dot(uv-.5,uv-.5);
     gl_FragColor=vec4(light,1.);
   }`
 })
 const surface=new T.Mesh(new T.PlaneGeometry(2,2),program)
 surface.frustumCulled=false;scene.add(surface)
 let state=134468,random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const count=722
 const motes=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:count*3},random),3))
 const glow=new T.ShaderMaterial({
  uniforms:{tick:clock,tint,grain,direction},transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
  vertexShader:`
   uniform float tick,tint,grain;
   uniform vec2 direction;
   varying vec3 lum;
   varying float soft;
   void main(){
    vec3 a=position;
    float depth=a.z*a.z;
    float p=283.*a.y;
    float speed=.32+.46*depth+.22*cos(6.*a.x);
    vec2 m=vec2(-.029*speed,.047*speed)*tick
     +.014*vec2(sin(1.27*tick+p),cos(1.61*tick+5.*p));
    m+=depth*vec2(.031*sin(direction.x),-.054*sin(direction.y));
    vec2 p2=fract(a.xy+m)*2.18-1.09;
    gl_Position=vec4(p2,0.,1.);
    soft=smoothstep(.928,.995,a.z);
    gl_PointSize=clamp(grain*(1.4+depth*2.075+soft*24.),1.36,58.);
    float life=.5+.5*sin(tick*(1.39+.74*a.y)+p+1.9*sin(4.*a.x));
    float amp=(.122+.65*pow(life,4.))*(1.-.89*soft);
    lum=amp*mix(vec3(.58,.917,1.),vec3(1.,.819,.46),.19*step(.75,a.x)+.69*max(tint,0.));
   }`,
  fragmentShader:`
   varying vec3 lum;
   varying float soft;
   void main(){
     float d=length(gl_PointCoord-.5)*2.;
     float a=mix(1.-smoothstep(.04,.93,d),.64*(1.-smoothstep(.18,.96,d))+.41*exp(-121.*(d-.68)*(d-.68)),soft);
     gl_FragColor=vec4(lum,a);
   }`
 })
 const plankton=new T.Points(motes,glow)
 plankton.frustumCulled=false;plankton.renderOrder=21
 const frame=new T.WebGLRenderTarget(1,1,{depthBuffer:false,stencilBuffer:false})
 // The original painter outputs display RGB. A scene.background texture
 // would get an extra sRGB conversion on screen but not during export.
 const glass=new T.ShaderMaterial({
  uniforms:{water:{value:frame.texture}},depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 st; uniform sampler2D water; void main(){gl_FragColor=texture2D(water,st);}'
 })
 const sky=new T.Mesh(surface.geometry,glass)
 sky.frustumCulled=false;sky.renderOrder=-990
 let at=-100,before=new T.Vector2(Infinity,Infinity),lastTone=NaN
 return {plankton,sky,
  paint(w:number,h:number,yaw:number,pitch:number,tone:number,full=false){
   const level=Math.min(1,Math.sqrt(484000/(w*h)))
   const W=full?w:Math.max(1,Math.round(w*level)),H=full?h:Math.max(1,Math.round(h*level))
   direction.value.set(yaw,pitch)
   grain.value=Math.max(.8,Math.min(w,h*1.4)/935)
   if(!full&&frame.width===W&&frame.height===H&&Math.abs(at-clock.value)<.033&&lastTone===tone&&before.distanceToSquared(direction.value)<.0009)return
   texel.value.set(W,H)
   frame.setSize(W,H)
   tint.value=tone
   const previous=renderer.getRenderTarget()
   try{
    renderer.setRenderTarget(frame)
    renderer.render(scene,camera)
   }finally{renderer.setRenderTarget(previous)}
   before.copy(direction.value);lastTone=tone;at=clock.value
  },
  dispose(){
   frame.dispose();motes.dispose();glass.dispose();glow.dispose();surface.geometry.dispose();program.dispose()
  }}
}
