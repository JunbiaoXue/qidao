import * as T from 'three';
import {vec,max,min} from './form.js';

export const screen=/* glsl */ `
  varying vec2 v;
  void main(){
    v=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`;
// View-space horizon test. Estimate the normal at a discontinuity with the
// shorter of each pair of one-pixel vectors. A narrow leg should still cast
// a soft contact on the crumb under it, without a halo on its far side.
export const develop=/* glsl */ `
  uniform sampler2D image,depth;
  uniform vec2 pixel,pr;
  uniform vec4 scan;
  uniform float closeUp,farAway,plane,stopWidth,aperture,ao,scale;
  varying vec2 v;
  const float rad=2.39996323;
  float noise(vec2 p){return fract(52.982*.9999*fract(dot(p,vec2(.06711056,.00583715))));}
  float distanceAt(vec2 p){
    float d=texture2D(depth,p).x;
    return closeUp*farAway/(farAway-d*(farAway-closeUp));
  }
  vec3 at(vec2 p){
    float d=distanceAt(p);
    return vec3((2.*(scan.xy+scan.zw*p)-1.)*pr,-1.)*d;
  }
  float coverage(vec3 p){
    if(p.z < -farAway*.979)return 1.;
    vec3 l=p-at(v-vec2(pixel.x,0.));
    vec3 r=at(v+vec2(pixel.x,0.))-p;
    vec3 b=p-at(v-vec2(0.,pixel.y));
    vec3 t=at(v+vec2(0.,pixel.y))-p;
    vec3 tangent=abs(l.z)<abs(r.z)?l:r;
    vec3 bitangent=abs(b.z)<abs(t.z)?b:t;
    vec3 normal=normalize(cross(tangent,bitangent));
    if(normal.z<0.)normal*=-1.;
    float seed=noise(gl_FragCoord.xy+floor(.5+scan.xy/scan.zw/pixel));
    float phase=seed*6.283185;
    vec2 u=vec2(cos(phase),sin(phase));
    float farR=clamp(.043*(-p.z),.135,.566)*scale;
    float radius=min(min(.077/scan.w,pixel.y*104.),farR/max(.12,-2.*p.z*pr.y)/scan.w);
    float sum=0.;
    for(int i=0;i<STEPS;i++){
      float h=(float(i)+.574+.391*seed)/float(STEPS);
      float band=radius*mix(.054,1.,h*h);
      vec2 coord=v+band*u*vec2(pixel.x/pixel.y,1.);
      vec3 dp=at(coord)-p;
      float d=length(dp);
      float facing=max(0.,(dot(normal,dp)-farR*.006)/(d+.00001)-.069);
      sum+=facing*(1.-smoothstep(farR*.092,farR,d));
      u=mat2(-.737369,.675491,-.675491,-.737369)*u;
    }
    return 1.-clamp(sum*(ao/float(STEPS)),0.,.833);
  }
  void main(){
    vec3 p=at(v);
    vec3 c=texture2D(image,v).rgb;
    float s=coverage(p);
    c*=vec3(pow(s,.827),s,s*s*.39+s*.61);
    float delta=-p.z-plane;
    float drift=max(0.,abs(delta)-stopWidth);
    float d=clamp(drift/max(.168,.53*plane-.47*p.z)*aperture,0.,1.);
    gl_FragColor=vec4(c,.5+.4999*sign(delta)*d);
  }
`;
// A signed circle of confusion. The far side of an egg may dissolve into a
// highlight, but a focused piece of foreground cuticle must not bleed into it.
const expose=/* glsl */ `
  uniform sampler2D print;
  uniform vec4 scan;
  uniform vec2 pixel;
  uniform float radius,grain;
  varying vec2 v;
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  float meterLight(vec3 c){return dot(c,vec3(.257,.657,.086));}
  vec3 gather(vec4 local){
    float offset=local.a*2.-1.,width=abs(offset)*radius;
    if(width<.48)return local.rgb;
    vec3 sum=local.rgb;
    float total=1.;
    float angle=6.283*hash(floor(gl_FragCoord.xy)+floor(.5+scan.xy/scan.zw/pixel));
    vec2 axis=vec2(cos(angle),sin(angle));
    for(int i=0;i<TAPS;i++){
      float a=(float(i)+.637)/float(TAPS);
      float q=sqrt(a);
      vec2 xy=v+axis*q*width*pixel;
      vec4 sampleColor=texture2D(print,xy);
      float shift=sampleColor.a*2.-1.;
      float l=meterLight(sampleColor.rgb);
      float drop=offset<0.?1.:smoothstep(.002,max(.018,.65*offset),shift);
      float k=drop*(1.+min(3.,l*2.87))*(.91+.12*q);
      sum+=sampleColor.rgb*k;
      total+=k;
      axis=mat2(-.737369,.675491,-.675491,-.737369)*axis;
    }
    return mix(local.rgb,sum/total,smoothstep(.466,1.649,width));
  }
  void main(){
    vec4 s=texture2D(print,v);
    vec3 c=gather(s);
    // Retain a little blue reflection in the thickest black shell.
    c*=vec3(1.024,1.005,.992);
    float l=meterLight(c);
    c=mix(vec3(l),c,.917);
    c+=vec3(.00059,.0011,.00184)*(1.-smoothstep(0.,.23,l));
    vec2 xy=v*scan.zw+scan.xy-.5;
    float vignette=clamp(1.-.667*dot(xy,xy),.48,1.);
    c*=vignette;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float noise=hash(gl_FragCoord.yx+floor(.5+scan.yx/scan.wz/pixel.yx))-.5;
    gl_FragColor.rgb+=grain*vec3(noise);
  }
`;
export function darkroom(renderer,lean){
  const gl=renderer.getContext(),samples=Math.min(lean?0:4,gl.getParameter(gl.MAX_SAMPLES));
  const type=gl.getExtension('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType;
  const depth=new T.DepthTexture(8,8,T.UnsignedIntType);
  const negative=new T.WebGLRenderTarget(8,8,{type,samples,depthBuffer:true,depthTexture:depth,resolveDepthBuffer:true});
  const paper=new T.WebGLRenderTarget(8,8,{type,depthBuffer:false});
  const px={value:new T.Vector2(1/8,1/8)},pr={value:new T.Vector2(1,1)};
  const scan={value:new T.Vector4(0,0,1,1)};
  const geo=new T.PlaneGeometry(2,2);
  const sheet=new T.Mesh(geo);sheet.frustumCulled=false;sheet.material.dispose();
  const lens=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const first=new T.ShaderMaterial({
    defines:{STEPS:lean?8:18},vertexShader:screen,fragmentShader:develop,toneMapped:false,
    uniforms:{image:{value:negative.texture},depth:{value:depth},pixel:px,pr,scan,
      closeUp:{value:.04},farAway:{value:83},plane:{value:10},stopWidth:{value:1.36},
      scale:{value:1},aperture:{value:2.627},ao:{value:4.64}}
  });
  const last=new T.ShaderMaterial({
    defines:{TAPS:lean?17:40},vertexShader:screen,fragmentShader:expose,
    uniforms:{print:{value:paper.texture},pixel:px,scan,radius:{value:18},grain:{value:.0151}}
  });
  function resize(w,h){
    negative.setSize(w,h);paper.setSize(w,h);px.value.set(1/w,1/h);

  }
  function render(scene,camera,focal,spread=1.5,iris=2.069,ao=4.279){
    const proj=camera.projectionMatrix.elements;
    const tile=camera.view;
    if(tile?.enabled){
      scan.value.set(tile.offsetX/tile.fullWidth,1-(tile.offsetY+tile.height)/tile.fullHeight,
        tile.width/tile.fullWidth,tile.height/tile.fullHeight)
    }else scan.value.set(0,0,1,1);
    pr.value.set(1/(proj[0]*scan.value.z),1/(proj[5]*scan.value.w));
    last.uniforms.radius.value=min(lean?26:53,1/(px.value.y*scan.value.w)*(lean?.022:.0325));
    const u=first.uniforms;
    u.closeUp.value=camera.near;u.farAway.value=camera.far;
    u.plane.value=focal;u.stopWidth.value=spread;
    u.aperture.value=iris;u.ao.value=ao;
    renderer.info.reset();renderer.info.autoReset=false;
    renderer.setRenderTarget(negative);renderer.render(scene,camera);
    renderer.setRenderTarget(paper);sheet.material=first;renderer.render(sheet,lens);
    renderer.setRenderTarget(null);sheet.material=last;renderer.render(sheet,lens)
  }
  function dispose(){first.dispose();last.dispose();negative.dispose();paper.dispose();geo.dispose()}
  return {resize,render,dispose}
}
