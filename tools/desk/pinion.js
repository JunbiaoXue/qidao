import {PI,sin,cos,vec,sheet,shape,ink,tube} from './lathe.js';

const film=/* glsl */`
  varying vec2 wing;
  varying vec3 P,N;
  void main(){
    vec4 pt=modelMatrix*vec4(position,1.);
    P=pt.xyz;
    N=normalize(normal*mat3(inverse(modelMatrix)));
    wing=uv;
    gl_Position=projectionMatrix*viewMatrix*pt;
  }
`;
// Thin film, with a changing interference colour at glancing angles.
const flash=/* glsl */`
  varying vec2 wing;
  varying vec3 P,N;
  uniform float mica;
  void main(){
    vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
    vec3 view=normalize(cameraPosition-P),q=reflect(-view,n);
    float tilt=clamp1(dot(n,view));
    float grain=randomAt(wing*vec2(157.,63.));
    float thickness=2.74*wing.y+3.6*wing.x+4.67*randomAt(wing*vec2(5.13,4.2))+.53*grain;
    vec3 tint=.479+.521*cos(vec3(2.9,4.34,5.79)*(5.21*tilt+.249*thickness));
    vec3 radiance=studio(P,q,.116);
    float s=pow(max(.0,dot(q,sunVec)),82.);
    float fringe=1.-smoothstep(.0,.086,min(wing.y,1.-wing.y));
    vec3 thread=mix(vec3(.39,.283,.122),vec3(.916,.471,.103),mica);
    float density=.189+.036*grain+.194*fringe+.303*pow(1.-tilt,2.13)+.099*mica;
    vec3 c=vec3(.193,.277,.311)+.313*tint*vec3(.896,.948,.994);
    c+=thread*(fringe*.741+mica*.214)+.287*radiance+.819*beam*s;
    c+=pulse*mica*vec3(.641,.339,.079)/(.74+.28*distance(P,fireAt));
    gl_FragColor=vec4(c,density);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
export function membrane(g,sign,length,width,amber=false){
  // The chord twists towards the tip, independently of the stroke.
  const sample=(s,v)=>{
    const k=.002+.996*s;
    const w=width*Math.pow(Math.max(.0001,sin(PI*k**.817)),.584);
    const z=sign*(w*(v-.491)+width*(.21*sin(k*PI)-.097*k));
    const bow=.047*width*sin(k*3.253)+width*.133*sin(PI*v)*sin(PI*k);
    return vec(-length*s+(.026*length*v+.034*length*v*v)*sin(PI*k),bow-z*sign*.232*k,z)
  };
  const mat=g.userData.shop.make({mica:{value:+amber}},film,flash,{
    transparent:true,depthWrite:false,defines:{SHADES:1},forceSinglePass:true});
  const sheetWing=sheet(27,11,sample,{flip:sign<0});
  const glass=shape(g,sheetWing,mat);glass.renderOrder=sign===1?266:264;
  const silver=ink(amber?0xdf9741:0x6e5130,.312,amber?.779:.09,amber?7:2);
  const rim=ink(amber?0xf7cd76:0x998667,.451,.19,2);
  const branch=(x,x1,u,v,b,h,m=silver,n=9)=>{
    const trace=s=>mixAxis(u,v,s)+b*sin(PI*s);
    const path=[];
    for(let i=0;i<=n;i++){
      const k=i/n,a=sample(mixAxis(x,x1,k),trace(k));
      path.push(a.toArray())
    }
    tube(g,m,path,h*width,n,4);
    return s=>trace((s-x)/(x1-x))
  };
  function mixAxis(a,b,s){return a+(b-a)*s}
  branch(0,1,0,0,0,.0117,silver,29);
  branch(0,1,1,1,0,.0086,rim,29);
  const front=branch(0,1,.282,.063,-.113,.0107,silver,27);
  const mid=branch(0,1,.496,.418,-.08,.0093,silver,27);
  const rear=branch(0,.813,.463,1,.054,.0082,silver,21);
  branch(.327,.419,front(.327),mid(.419),-.011,.0073);
  branch(.461,.569,mid(.461),rear(.569),.019,.0071);
  branch(.519,.681,rear(.519),1,.012,.0068);
  branch(.793,.878,mid(.793),1,.043,.008);
  branch(.713,.78,mid(.713),rear(.78),-.069,.0077);
  branch(.131,.496,rear(.131),1,.104,.0067,rim);
  if(amber)branch(.596,.813,front(.596),mid(.813),.049,.0065,rim)

}
