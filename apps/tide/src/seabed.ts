import * as T from 'three'
// One instanced draw for particles and broad translucent plumes near the bottom.
export function disturbances(scene,clock,light){
 const geom=new T.PlaneGeometry(1,1)
 const max=95,styles=new T.InstancedBufferAttribute(new Float32Array(max*3),3)
 geom.setAttribute('styleS',styles)
 const splash=new T.InstancedMesh(geom,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{sun:light,t:clock},
  vertexShader:`
   varying vec2 coord;attribute vec3 styleS;varying vec3 config;
   void main(){
    coord=uv*2.-1.;config=styleS;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 coord;varying vec3 config;uniform float sun,t;
   void main(){
    float d=dot(coord,coord);
    if(d>1.)discard;
    float haze=1.-d;
    vec3 tint;
    if(config.x<.5){
     float swirl=sin(5.*coord.y+config.z+1.4*t+cos(4.*coord.x+t*.6));
     tint=mix(vec3(.019,.067,.13),vec3(.09,.153,.244),.36+.27*swirl);
     haze*=haze*(.81+.19*swirl);
    }else if(config.x<1.5){
     tint=vec3(.953,.827,.605);
     haze*=haze;
    }else{
     tint=vec3(.854,.747,.559);
     haze*=.91+.09*cos(coord.x*12.+config.z);
    }
    gl_FragColor=vec4(tint*sun,haze*config.y);
   }`
 }),max)
 splash.frustumCulled=false;splash.renderOrder=1110;splash.visible=false;scene.add(splash)
 const mat=new T.Matrix4(),{cos,sin}=Math
 let ink=0,buried=0,sand=0
 return (tick,actors,data,states,level,dt)=>{
  let n=0
  const add=(x,y,z,w,h,kind,a,phase)=>{
   if(a<.004||n>=max)return
   mat.makeScale(w,h,1).setPosition(x,y,z)
   splash.setMatrixAt(n,mat);styles.setXYZ(n++,kind,a,phase)
  }
  const t=tick/15
  actors.forEach(({obj},j)=>{
   const {k,id}=data[j]
   if(!obj.visible||!(k===10||k===12))return
   const state=states[id]
   if(!state)return
   const p=obj.position,L=obj.scale.x,blend=1-Math.exp(-dt*5.8)
   if(k===12){
    ink+=(state.ink-ink)*blend
    if(obj.material.uniforms.ink)obj.material.uniforms.ink.value=ink
    if(ink>.01)for(let i=0;i<(level===0?4:9);i++){
     const f=i/9,q=i*2.4+t*.26
     const scale=L*(.52+.62*f+.23*ink)
     add(p.x-L*(.22+f*.45)+cos(q)*L*.25,p.y+(.02+f*.31)*L+.09*L*sin(q),p.z+L*.19,scale,scale*.9,0,ink*(.56-.26*f),q)
    }
   }else{
    sand+=(state.sand-sand)*blend;buried+=(state.buried-buried)*blend
    if(obj.material.uniforms.buried)obj.material.uniforms.buried.value=buried
    if(buried>.01){
     for(let i=0;i<5;i++){
      const f=i/4
      add(p.x+L*(f-.5)*.56,p.y-L*(.067+.016*cos(17*f)),p.z+L*.45,L*.67,L*.34,2,buried*.72,i)
     }
    }
    if(sand>.01){
     const count=[14,36,67][level]
     for(let i=0;i<count;i++){
      const u=(i*.618+t*(.46+.03*(i%7)))%1
      const size=i%4===0?L*(.17+.27*u):1+i%3
      add(p.x+sin(27*i)*L*(.38+.46*u),p.y+L*(-.094+.24*u+.08*sin(i)),p.z+52,size,size*.75,1,
       sand*sin(u*Math.PI)*(i%4===0?.23:.73),u)
     }
    }
   }
  })
  splash.visible=n>0;splash.count=n
  if(n){splash.instanceMatrix.needsUpdate=true;styles.needsUpdate=true}
 }
}
