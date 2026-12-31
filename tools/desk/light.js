import {T,vec,PI,TAU,sin,cos,pow,smooth,abs,mix,random,shape,sheet,node,part,tube,ball,rod,cloth,ink,brass,
   gilt,bronze} from './lathe.js';

// Two tied linen panels. The edge of the cloth where light passes
// through shares the same crease lines as the shadow slanting inside.
function panel(root,s){
  const g=part(root);
  const color=cloth(0x2c5855),pearl=ink(0xcdaf71,.817,.144,3);
  const fold=(u,v)=>{
    const q=v*46.71+.661+u*.334;
    const draw=Math.exp(-(((u-.728)*8.711)**2));
    const weight=1.-.287*draw;
    const ridge=cos(q)*.981+.277*sin(2*q);
    const x=53.5+v*32.92-14.32*pow(1.-u,2.16)+10.2*draw*(1.-v)
      +.213*sin(u*PI*2.61)-4.183*smooth(.859,1.,u);
    const y=129.3-118.6*u+u**5*(.989*sin(q+.73)+1.431*sin(13.*v));
    const z=-35.886+1.93*ridge*weight+2.717*sin(PI*u)+2.598*v;
    return vec(x*s,y,z)
  };
  const n=root.userData.shop.lean?41:68,m=n+44;
  shape(g,sheet(n,m,fold,{flip:s<0,tint:(u,v)=>{
    const q=v*46.71+.661+u*.334;
    const a=.813+.27*cos(q)+.11*sin(q*2.)+.132*sin(u*6.281);
    return new T.Color(a,a,a)
  }}),color);
  for(const v of [.008,.031,.052]){
    const path=Array.from({length:44},(_,j)=>{
      const {x,y,z}=fold(j/43,v);
      return [x,y,z+.132]
    });
    tube(g,v===.008?pearl:cloth(0x9d9764),path,v===.031?.144:.079,53,6)
  }
  const braid=node(g,s*73.536,43.02,-32.384,[.04,.39*s,.13*s]);
  for(let i=0;i<3;i++){
    const a=.52*i;
    tube(braid,i===1?gilt:bronze,[[-10.64*s,-a,-3.844],[-10.413*s,-a-.976,1.946],
      [-6.414*s,-a-1.563,4.33],[3.439*s,-a-.49,5.378],[12.324*s,-a+.74,4.122],[15.46*s,-a+1.891,-3.34]],
    .363,23,7)
  }
  const chain=node(braid,-8.788*s,-2.139,3.52,[0,.0,-s*.183]);
  rod(chain,brass,[0,1,0],[.137,-4.26,0],.274,.296,8);
  ball(chain,gilt,.14,-4.86,0,.823,1.142,.813,18);
  for(let i=0;i<8;i++){
    const a=i/8*TAU;
    rod(chain,i%2?pearl:cloth(0x8e6427),[.14,-5.42,0],[cos(a)*1.012,-10.341+.132*cos(i),sin(a)*.883],.136,.446,6)
  }
}

function mote(root){
  const shop=root.userData.shop;
  const rng=random(4782);
  const n=shop.lean?97:261;
  const g=new T.InstancedBufferGeometry();
  const pos=new T.PlaneGeometry(2,2);
  g.index=pos.index;g.setAttribute('position',pos.attributes.position);
  const place=new Float32Array(n*4);
  for(let i=0;i<n;i++){
    place.set([127*rng()-68,58*rng()+3,rng()*61-32.,rng()],i*4)
  }
  g.setAttribute('fly',new T.InstancedBufferAttribute(place,4));g.instanceCount=n;
  const m=shop.make({},/* glsl */`
  attribute vec4 fly;
  uniform float clock,lampOn,moon,rain;
  uniform vec3 lampAt;
  varying vec2 tex;
  varying float alpha;
  void main(){
    float phase=fly.w*147.619;
    float t=.717*clock+phase;
    vec3 p=fly.xyz+vec3(1.41*sin(t*.464),1.19*sin(t*.441+.561),.81*cos(t*.722));
    vec4 v=modelViewMatrix*vec4(p,1.);
    float height=p.y-.51*p.x+.39*p.z;
    float strip=1.-smoothstep(7.,30.,abs(height-28.));
    float lit=.26+.61*strip+.49*lampOn*exp(-distance(p,lampAt)*.041);
    float reflection=mix(.13,.61,cos(t*1.31)*.5+.5);
    float power=lit*(1.-.564*moon)*(1.-.79*rain);
    alpha=reflection*power*smoothstep(21.,48.,-v.z)*smoothstep(1.,14.,p.y);
    tex=position.xy;
    v.xy+=tex*(.051+.149*pow(fly.w,3.542));
    gl_Position=projectionMatrix*v;
  }`,/* glsl */`
  varying vec2 tex;
  varying float alpha;
  void main(){
    float bright=1.-smoothstep(.06,1.,dot(tex,tex));
    gl_FragColor=vec4(vec3(1.249,.871,.396),alpha*bright*bright*.664);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,defines:{SHADES:1}});
  const dust=shape(root,g,m);dust.frustumCulled=false;dust.renderOrder=501;
  dust.userData.motes=true
}
export function light(room){
  panel(room,-1);panel(room,1);mote(room)
}
