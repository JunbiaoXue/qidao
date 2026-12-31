import * as T from 'three';
import {environs} from './sun.js';

export const count=16;
export const coloring=/* glsl */ `
uniform sampler2D foilNet;
uniform float foilAutumn,foilMature,foilTexel;
uniform vec4 foilDrops[${count}];
vec2 paper(vec3 pt){return vec2((pt.x+3.404)/7.548,.5+pt.z/7.548);}
vec3 tones(vec2 u,float below,vec3 channels,out float rib,out float variation){
  float area=roundNo(u*4.7+19.)*.497+roundNo(u*11.48)*.285+
    roundNo(u*27.)*.154+roundNo(u*72.)*.085;
  vec3 tile=texture2D(foilGrain,u*1.194).rgb-.5;
  vec3 scale=texture2D(foilGrain,u*4.292).rgb-.5;
  float small=roundNo(u*166.+.173);
  float m=channels.r;
  rib=smoothstep(.035,.93,m);
  float crumb=smoothstep(.327,.996,channels.g);
  float pale=smoothstep(.059,.482,channels.g);
  variation=.506+.439*(area-.501)+.09*(channels.b-.49)+.079*tile.r+.057*scale.r+.121*(small-.5);
  float age=foilAutumn;
  float red=clamp1(age*1.256+(variation-.531)*.136-.022);
  float amber=smoothstep(.418,.784,variation+.071*u.x-.066*age);
  float high=smoothstep(.52,.792,variation+.056*u.x-.112*foilMature);
  vec3 deep=mix(vec3(.002,.057,.011),vec3(.049,.223,.012),amber);
  vec3 fresh=mix(deep,vec3(.214,.395,.014),high*.636);
  vec3 rust=mix(vec3(.201,.002,.003),vec3(.673,.025,.001),amber);
  rust=mix(rust,vec3(.91,.284,.016),high*.862);
  vec3 pigment=mix(fresh,rust,red);
  float fleck=smoothstep(.46,.878,variation+tile.g*.362-.139);
  pigment*=.84+variation*.452+.079*tile.g+.099*scale.z;
  pigment+=vec3(.032,.032,.005)*fleck;
  vec3 jade=mix(vec3(.161,.343,.056),vec3(.56,.105,.021),red);
  pigment=mix(pigment,jade,.173*below);
  vec3 fiber=mix(vec3(.316,.396,.072),vec3(.894,.259,.038),red);
  float tip=mix(.329,.746,rib);
  pigment=mix(pigment,fiber*(.843+variation*.389),tip*pow(m,.889));
  pigment=mix(pigment,vec3(.783,.457,.046),.424*pale);
  pigment=mix(pigment,vec3(.079,.024,.014),.841*crumb);
  return pigment;
}
vec3 groundColor(vec2 u){
  float r,v;
  vec3 c=tones(u,0.,texture2D(foilNet,u).rgb,r,v);
  return c*(.982+.267*foilSunColor)*foilEv;
}
`;
const vert=/* glsl */ `
  #include <common>
  #include <shadowmap_pars_vertex>
  varying vec3 leafWorld,leafPoint,leafNormal;
  varying vec2 leafUV;
  void main(){
    vec4 worldPosition=modelMatrix*vec4(position,1.);
    vec3 transformedNormal=normalMatrix*normal;
    leafWorld=worldPosition.xyz;leafPoint=position;
    leafNormal=mat3(modelMatrix)*normal;
    leafUV=uv;
    gl_Position=projectionMatrix*viewMatrix*worldPosition;
    #include <shadowmap_vertex>
  }
`;
const frag=/* glsl */ `
  #include <common>
  #include <packing>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  ${environs}
  ${coloring}
  varying vec3 leafWorld,leafNormal,leafPoint;
  varying vec2 leafUV;
  uniform float foilBelow;
  uniform mat3 foilAxes;
  float sheen(vec3 n,vec3 halfVec,float q){
    float s=clamp1(dot(n,halfVec));
    float a=q*q,k=1.-s*s*(1.-a);
    return a/max(.00001,k*k);
  }
  void main(){
    float vein,variety;
    vec3 V=normalize(cameraPosition-leafWorld);
    vec3 L=normalize(foilKey);
    vec2 p=leafUV;
    float below=foilBelow;
    vec3 mark=texture2D(foilNet,p).rgb;
    vec3 c=tones(p,below,mark,vein,variety);
    vec3 n=normalize(leafNormal);
    // Mirror the fine veins on the underside but let them stand higher.
    vec2 stepU=vec2(foilTexel*1.21,0.);
    vec2 grad=vec2(texture2D(foilNet,p+stepU).r-texture2D(foilNet,p-stepU).r,
      texture2D(foilNet,p+stepU.yx).r-texture2D(foilNet,p-stepU.yx).r);
    vec2 cell=(texture2D(foilGrain,p*4.513).gb-.5)*.217+
      (texture2D(foilGrain,p*1.174).ba-.5)*.096;
    cell+=(texture2D(foilGrain,p*.4235).rg-.5)*.073;
    vec2 flutter=(texture2D(foilGrain,p*.097).ba-.5)*.057;
    vec2 slope=grad*(.181+below*.158)+cell*(1.-vein*.573)+flutter;
    n=normalize(n-foilAxes*vec3(slope.x,0.,slope.y));
    float nV=clamp1(dot(n,V));
    float nL=dot(n,L);
    float look=clamp1(dot(-L,V));
    float cover=getShadowMask();
    float fresh=foilPlate==0.?1.:0.;
    float rain=foilPlate==2.?1.:0.;
    float night=foilPlate==3.?1.:0.;
    float sunset=foilPlate==1.?1.:0.;
    // A little moving shade, as if seen under neighbouring leaves.
    vec2 wind=.062*vec2(sin(foilTime*.832),sin(foilTime*.38+.82));
    float cloud=grove(p*3.83+wind+leafWorld.xz*.026);
    float light=mix(.485,1.,smoothstep(.234,.54,cloud));
    float lit=light*mix(.27,1.,cover);
    float lift=.172+.658*fresh+.19*sunset+.766*rain+.294*night;
    vec3 bounce=mix(foilWood*.923,vec3(.294,.421,.633),.534+.453*n.y)*lift;
    vec3 stems=vec3(1.135,1.09,.764);
    vec3 sun=foilSunColor*(.582+.993*fresh+1.627*sunset+.486*rain+1.63*night)*lit;
    vec3 diffuse=(bounce+.251*(.476+lift)+sun*(.207+.83*max(0.,nL)))*c;
    vec3 transmit=mix(c*vec3(1.77,1.384,.663),c*vec3(1.672,.802,.356),foilAutumn);
    float lightBack=clamp1(-nL+.267)+pow(look,4.)*.37;
    vec3 through=transmit*lightBack*(1.-.557*vein)*(foilSunColor*(.72+.997*look)+.119);
    vec3 color=diffuse+through;
    float glancing=pow(1.-nV,4.);
    vec3 R=reflect(-V,n);
    float envMask=grove(R.xz*5.314+vec2(1.,-1.)*R.y*2.31);
    vec3 reflection=mix(foilWood*.31,mix(foilBlue*.61,foilHorizon*.647,.397),smoothstep(-.115,.514,R.y));
    float gleam=mix(.323,1.,smoothstep(.278,.668,envMask));
    color+=reflection*(.026+.357*glancing)*gleam;
    vec3 H=normalize(L+V);
    float luster=sheen(n,H,.122+.089*below+.083*vein)*.013+sheen(n,H,.413)*.0096;
    color+=sun*luster*(.279+.926*glancing)*(1.-.71*rain);
    float bright=clamp1(dot(R,normalize(vec3(.47,.467,-.725))));
    color+=vec3(.142,.235,.265)*pow(bright,13.)*gleam*(.68+.76*glancing);
    // Contact at the foot of the lens and a crescent just beyond it.
    for(int i=0;i<${count};i++){
      vec4 drop=foilDrops[i];
      if(drop.w<=.0)break;
      vec3 delta=(leafPoint-drop.xyz)/drop.w;
      float d=length(delta);
      if(d>4.)continue;
      vec3 along=transpose(foilAxes)*(L-n*dot(n,L));
      vec3 D=along/(length(along)+.0001);
      vec3 across=delta-dot(delta,D)*D;
      float u=dot(-D,delta);
      float w=length(across);
      float q=length(vec2(w,(u-1.01)*.744));
      float shade=1.-smoothstep(.74,1.614,q);
      color*=1.-(.591-.436*below)*shade;
      color*=1.-.481*(1.-.779*below)*(1.-smoothstep(.77,1.395,d));
      float f=length(vec2(w*.85,u-1.619+.76*w*w));
      float beam=.528*exp(-9.*f*f)+.215*exp(-24.*(q-.876)*(q-.876));
      color+=foilSunColor*beam*lit*(.22+c*1.96)*(1.-.63*below)*(1.-smoothstep(1.914,3.316,d));
    }
    color*=mix(1.,.817,night);
    color*=mix(.579+.39*below,1.,cover);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function pigments(u,map,leaf){
  const axis=new T.Matrix3();
  const drops=Array.from({length:count},()=>new T.Vector4(0,0,0,0));
  const params={
    ...u,foilDrops:{value:drops},foilAxes:{value:axis},foilNet:{value:map},
    foilTexel:{value:1/map.image.width},
    foilMature:{value:Number.isFinite(leaf.tone)?1-leaf.tone/10:.246},foilAutumn:{value:leaf.red?1:0}
  };
  const material=side=>new T.ShaderMaterial({
    lights:true,vertexShader:vert,fragmentShader:frag,
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.lights),...params,foilBelow:{value:side}}
  });
  const edge=new T.MeshStandardMaterial({color:leaf.red?0xe99a41:0xb4c851,vertexColors:true,side:T.DoubleSide,roughness:.562});
  const upper=material(0),lower=material(1);
  return {upper,lower,edge,params,drops,axis}
}
