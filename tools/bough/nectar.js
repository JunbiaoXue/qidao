import * as T from 'three';
import {vec} from '../burrow/form.js';
import {environs} from './sun.js';

// The two cups support a small meniscus, tinted by the floor of the
// gland. For the much flatter far bead this spherical exit is approximate.
// The nearby head occludes the highlight as the ant lowers its mouth.
const vertexShader=/* glsl */ `
  varying vec3 pos,normalAt,local;
  void main(){
    local=position;
    pos=(modelMatrix*vec4(position,1.)).xyz;
    normalAt=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }
`;
const fragmentShader=/* glsl */ `
  ${environs}
  varying vec3 pos,normalAt,local;
  uniform vec3 birdEye;
  uniform mat3 foliage;
  float head(vec3 R){
    vec3 v=(birdEye-pos);
    float d=dot(R,v);
    return smoothstep(.0,.027,d)*(1.-smoothstep(.062,.078,length(v-R*d)));
  }
  void main(){
    vec3 N=normalize(normalAt),V=normalize(cameraPosition-pos);
    vec3 R=reflect(-V,N);
    vec3 wet=refract(-V,N,.735);
    vec3 wall=normalize(N-2.*dot(N,wet)*wet);
    vec3 outward=refract(wet,-wall,1.36);
    vec3 exitRay=dot(outward,outward)<.01?reflect(wet,wall):normalize(outward);
    vec3 b=transpose(foliage)*wall;
    vec3 ray=transpose(foliage)*exitRay;
    float seat=1.-smoothstep(-.61,-.367,b.y);
    float base=clamp1(1.-smoothstep(-.37,-.123,ray.y)+seat);
    float floorDepth=clamp((b.y+.415)/max(-ray.y,.31),0.,1.35);
    vec2 floorUV=b.xz+ray.xz*floorDepth;
    float d=length(floorUV);
    float a=atan(floorUV.y,floorUV.x);
    float angle=1.-clamp1(dot(V,N));
    float rim=pow(angle,3.7);
    float f=.023+.977*pow(angle,4.86);
    float seams=cos(17.*a);
    float edge=smoothstep(.315,.897,d);
    vec3 amber=mix(vec3(.142,.025,.0018),vec3(.832,.374,.026),edge);
    amber*=.796+.207*smoothstep(.18,.957,d)*seams+.04*sin(d*13.+seams);
    float crescent=abs(d-.86+.051*cos(6.*a));
    amber+=vec3(.839,.513,.023)*exp(-16.*crescent)*(.515+.464*seams);
    amber*=.358+foilEv*.646;
    vec3 sky=coast(exitRay,2.14);
    vec3 reflection=coast(R,1.93);
    float matchHead=head(R);
    reflection*=1.-.94*matchHead;
    vec3 glass=mix(sky*vec3(.94,.668,.234)+vec3(.027,.026,.0004),amber,base);
    float sugar=1.-abs(dot(N,wet));
    glass*=exp(-vec3(.075,.168,.742)*(1.19-2.*sugar));
    glass+=vec3(1.,.718,.123)*pow(clamp1(dot(wet,foilKey)),12.)*.654;
    float ring=exp(-23.*abs(b.y+.471))*.621+.093*rim;
    vec3 tone=mix(glass,reflection,f);
    float line=smoothstep(.936,.996,R.y+.115*R.x);
    float solar=pow(clamp1(dot(R,foilSun)),468.)*5.18;
    float opening=pow(clamp1(dot(R,normalize(vec3(.384,.869,.32)))),154.);
    float high=pow(clamp1(dot(R,normalize(vec3(-.311,.782,.2)))),261.);
    tone+=vec3(1.2,.789,.226)*ring*(.286+.711*foilEv);
    tone+=foilLight*(solar+1.62*opening+high*1.84+.539*line)*(1.-matchHead);
    tone+=reflection*(.234*rim+.087*line);
    tone+=vec3(.726,.887,1.046)*pow(clamp1(1.-abs(angle-.764)),27.)*.235;
    gl_FragColor=vec4(tone*(1.-head(foilKey)*.34),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
export function nectar(uniforms,axis){
  const birdEye=vec(1000,1000,1000);
  const drop=new T.ShaderMaterial({
    uniforms:{...uniforms,birdEye:{value:birdEye},foliage:{value:axis}},
    vertexShader,fragmentShader
  });
  function focus(ant,root){
    if(!ant)birdEye.set(1000,1000,1000);
    else{
      const local=vec(.379,0,0).applyMatrix4(ant.frame.skull);
      birdEye.copy(ant.point(local)).applyMatrix4(root.matrixWorld)
    }
  }
  return {drop,focus}
}
