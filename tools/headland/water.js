import * as T from 'three';
import {sin,cos,max,min,sqrt,clamp} from './stone.js';
import {ground} from './cape.js';
import {common,visibility} from './light.js';
// Rasterise island and individual rock crests into a small bathymetry texture.
// The wave line follows the actual contour as the tide rises and falls.
export function soundings(rocks,n=384){
  const half=48,scale=n/(2*half),depth=new Float32Array(n*n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const x=(j+.5)/scale-half,z=(i+.5)/scale-half;
    depth[i*n+j]=Math.max(-5.2,ground(x,z));
  }
  for(const {x,z,w,d,top} of rocks){
    const from=v=>max(0,Math.floor((v+half)*scale)),to=v=>min(n,Math.ceil((v+half)*scale));
    for(let i=from(z-2*d);i<to(z+2*d);i++){
      for(let j=from(x-2*w);j<to(x+2*w);j++){
        const dx=((j+.5)/scale-half-x)/w,dz=((i+.5)/scale-half-z)/d;
        const f=sqrt(dx*dx+dz*dz);
        const height=top-(.19+Math.max(.23,top))*Math.pow(f,1.63);
        const k=i*n+j;
        depth[k]=max(depth[k],height)
      }
    }
  }
  const bytes=new Uint8Array(n*n);
  for(let i=0;i<bytes.length;i++)bytes[i]=Math.round(255*clamp((depth[i]+5)/10));
  const image=new T.DataTexture(bytes,n,n,T.RedFormat);
  image.magFilter=T.LinearFilter;image.minFilter=T.LinearFilter;
  image.needsUpdate=true;return image;
}
// A square patch with a dense central grid, coarser vertices beyond the surf.
export function oceanGrid(n=172){
  const g=new T.PlaneGeometry(2,2,n,n);
  g.rotateX(-Math.PI/2);
  const p=g.getAttribute('position'),stretch=x=>x*(39+29*x*x+382*Math.pow(x,12));
  for(let i=0;i<p.count;i++)p.setXYZ(i,stretch(p.getX(i)),0,stretch(p.getZ(i)));
  return g;
}
export const waterVert=/* glsl */ `
varying vec3 world;
varying vec2 tangent;
uniform float uclock,utide,urain;
void main(){
  vec2 p=position.xz;
  float a=dot(p,vec2(1.114,.432))+uclock*1.652;
  float b=dot(p,vec2(-.368,1.374))+uclock*2.238;
  float c=dot(p,vec2(2.174,-.341))+uclock*2.72;
  float scale=(1.+.675*urain)*(1.-smoothstep(52.,119.,length(p)));
  float h=.092*sin(a)+.046*sin(b)+.024*sin(c);
  vec2 dv=vec2(1.114,.432)*(.092*cos(a))+vec2(-.368,1.374)*(.046*cos(b))+vec2(2.174,-.341)*(.024*cos(c));
  world=vec3(p.x,scale*h+utide,p.y);
  tangent=dv*scale;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`;
export const waterFrag=common+visibility+/* glsl */ `
varying vec3 world;
varying vec2 tangent;
uniform mat4 ureflect,uhull;
uniform sampler2D umirror,udepth;
uniform vec2 usquare;
uniform vec4 uwake;
void main(){
  vec3 eye=cameraPosition-world;
  float dist=length(eye);
  vec3 v=eye/max(dist,.01);
  vec2 p=world.xz;
  if(abs(p.x+22.)<5.&&abs(p.y-23.5)<4.){
    // Hide the water inside the bilge, including when the boat heels.
    vec3 h=(uhull*vec4(world,1.)).xyz;
    float u=(h.x+2.22)/4.764;
    if(u>0.&&u<1.){
      float w=.633-.586*u*u+.398*sin(PI*u);
      float b=-.431+.232*pow2(1.-2.*u)+.202*pow2(u*u);
      float a=.512+.066*pow2(1.-2.*u)+.182*pow2(u*u)*u;
      if(h.y>b&&abs(h.z)<w*(.12+.88*sqrt(max(0.,(h.y-b)/(a-b))))-.006)discard;
    }
  }
  vec2 l=p*vec2(1.76,4.334)+uclock*vec2(-.636,.82);
  vec2 noise=texture2D(unoise,l/256.).rg-.5;
  noise+=.55*(texture2D(unoise,(l.yx*2.51+uclock)/256.).ba-.5);
  float shore=texture2D(udepth,p/96.+.5).r*10.-5.-world.y;
  float shallow=smoothstep(-4.42,.33,shore);
  float off=smoothstep(29.,126.,dist);
  vec2 slope=tangent*.561+noise*vec2(.147,.185)*(1.-off*.73)*(1.+.48*urain);
  float ring=0.;
  if(urain>.015&&dist<27.){
    vec2 cells=p*1.687;
    vec4 h=texture2D(unoise,(floor(cells)+.5)/256.);
    vec2 off=fract(cells)-.5-(h.xy-.5)*.354;
    float age=fract(uclock*(1.84+.471*h.a)+h.z*21.);
    float s=length(off)-age*.351;
    float k=exp(-s*s*1162.)+.21*exp(-pow2(s+.081)*876.);
    ring=urain*(1.-age)*k*(1.-smoothstep(13.,27.,dist));
    slope+=ring*off*1.893;
  }
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 ray=reflect(-v,n);
  float cosEye=sat(dot(n,v));
  float sunGlint=sat(dot(ray,usource));
  // Camera-space projective mirror. At the image edges fall back to sky.
  vec4 q=ureflect*vec4(p.x,utide,p.y,1.);
  vec2 uv=q.xy/max(q.w,.001)*.5+.5;
  vec2 px=uv+vec2(slope.x,-slope.y)*(vec2(.127,.184)+(1.-cosEye)*.082);
  float edge=smoothstep(.432,.502,max(abs(px.x-.5),abs(px.y-.5)));
  vec3 mirror=mix(texture2D(umirror,px).rgb,air(-v),edge);
  vec3 sky=mix(urim,uhigh,sat(ray.y)*.947);
  mirror=mix(mirror,sky,.083+.12*off);
  float reflected=.165+.813*pow(1.-cosEye,3.);
  float shade=visibility(world+vec3(0.,.089,0.),.87);
  vec3 water=mix(usea,ushoal,shallow*.83+noise.x*.045+.033);
  water*=1.+.263*tangent.y+.12*noise.x;
  water+=vec3(.04,.136,.118)*(1.-unight)*max(0.,tangent.x*2.)*shade;
  water*=.723+.277*shade;
  vec3 color=mix(water,mirror,reflected)+ring*vec3(.124,.182,.199);
  color+=mirror*shallow*.069;
  float streak=pow(sunGlint,42.)*.14+pow(sunGlint,228.)*.215+pow(sunGlint,1253.)*.78;
  color+=usun*streak*(.44+.9*(1.-unight))*shade*(1.-.81*urain);
  // Foam is sampled in world space. Two waves advance a little out of phase.
  if(shallow>.015){
    float froth=layers(p*3.8+vec2(uclock*.31,uclock*-.48));
    float line=sin(shore*4.31-uclock*2.56+froth*6.75);
    float crush=smoothstep(-1.468,.275,shore+.396*line+(froth-.51)*1.68+.233*urain);
    float beads=smoothstep(.501,.73,froth+.143*line);
    float lace=crush*(.45+.614*beads)+shallow*beads*.42*smoothstep(.26,.91,line);
    vec3 foam=mix(vec3(.768,.897,.857),vec3(.212,.528,.688),unight);
    foam*=.68+.34*shade;
    color=mix(color,foam,clamp(lace,0.,.942));
  }
  vec2 aft=uwake.xy-p;
  if(dot(aft,aft)<620.){
    float behind=dot(aft,uwake.zw),beam=abs(dot(aft,vec2(uwake.w,-uwake.z)));
    float track=(1.-smoothstep(3.,21.,behind))*smoothstep(-4.,.2,behind);
    float band=abs(beam-1.11-.246*behind+.47*noise.x);
    float wash=track*((1.-smoothstep(.0,1.269,band))*(.62+noise.y)+.184*(1.-smoothstep(1.,2.211,beam)));
    color=mix(color,mix(vec3(.881,.962,.91),vec3(.176,.408,.542),unight),sat(wash*.812));
  }
  // Rotating lamp, elongated in the direction of the surface normals.
  vec3 delta=ufocus-world;
  float along=dot(-normalize(vec3(delta.x,0.,delta.z)),ubeam);
  float bright=sat(dot(ray,normalize(delta)));
  color+=vec3(1.,.634,.221)*ulamps*(.251*pow(bright,44.)+.728*pow(bright,492.))*(.76+.5*along);
  float beam=pow(sat(along),87.)*.157*ulamps;
  color+=vec3(1.,.706,.249)*beam*min(.86,(.31+noise.x)*1.39);
  color=mix(color,air(-v),sat(mist(dist)*1.11+smoothstep(120.,342.,dist)*.653));
  gl_FragColor=vec4(grain(color+lantern(-v,dist)),1.);
}
`;
