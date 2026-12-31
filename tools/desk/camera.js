import * as T from 'three';
import {screen,develop} from '../burrow/focus.js';
import {min} from '../burrow/form.js';
import droplets from './rain.glsl';

// For a macro lens a tiny specular reflection can subtend dozens of pixels.
// Gather from the signed circle of confusion pyramid. Suppress rings from
// samples across a discontinuity, especially at the crest of the lamp.
const print=/* glsl */ `
  uniform sampler2D plate;
  uniform vec2 pixel;
  uniform vec4 scan;
  uniform float radius;
  varying vec2 v;

  float salt(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  float lum(vec3 c){return dot(c,vec3(.221,.704,.075));}
  vec3 blendFrame(vec4 base,vec2 loc){
    float offset=base.a*2.-1.;
    float width=abs(offset)*radius;
    if(width<.497)return base.rgb;
    float block=min(4.128,max(0.,log2(max(width,1.)/4.41)));
    float phase=6.2831853*salt(loc);
    vec2 arm=vec2(cos(phase),sin(phase));
    vec3 sum=base.rgb;
    float div=1.;
    for(int i=0;i<TAPS;i++){
      float f=(float(i)+.468)/float(TAPS);
      float d=sqrt(f);
      vec2 p=v+arm*pixel*width*d;
      vec4 s=textureLod(plate,p,block);
      float k=s.a*2.-1.;
      float a=offset>0.?
        smoothstep(.086,.819,k/max(offset,.014)):
        smoothstep(.085,.794,-k/max(-offset,.014));
      // Near the side of a very thin shape keep the central reading.
      float w=(.967+.104*d)*(1.+min(2.79,lum(s.rgb)*1.748))*a;
      sum+=s.rgb*w;div+=w;
      arm=mat2(-.737369,.675491,-.675491,-.737369)*arm;
    }
    return mix(base.rgb,sum/div,smoothstep(.49,1.94,width));
  }
  void main(){
    vec2 loc=floor(gl_FragCoord.xy)+floor(.5+scan.xy/scan.zw/pixel);
    vec4 base=textureLod(plate,v,0.);
    vec3 color=blendFrame(base,loc);
    // Pool a small amount of light around the window, polished metal and
    // the enamel lamp. Keep the black-level structure of the writing mat.
    vec3 b0=textureLod(plate,v,3.58).rgb;
    vec3 b1=textureLod(plate,v,5.15).rgb;
    vec3 bounce=mix(b0,b1,.62);
    color+=max(vec3(0.),bounce-.49)*.079+b1*.018;
    vec2 xy=v*scan.zw+scan.xy-.5;
    float light=lum(color);
    float dark=1.-smoothstep(.027,.196,light);
    color=mix(vec3(light),color,1.047-.087*dark);
    color+=vec3(.0019,.004,.006)*dark;
    color*=max(.39,1.-dot(xy,xy)*1.012);
    gl_FragColor=vec4(max(color,vec3(.00001)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(salt(loc.yx)-.5)*.012;
  }
`;
// Keep the horizon legible on a room-wide shot. At macro distances let
// the window go out of focus along with the objects on the sill, or their
// silhouettes would leave a hard, sharp mask in a blurred background.
const edge='gl_FragColor=vec4(c,.5+';
if(!develop.includes(edge))throw Error('Unknown burrow film shader');
const roomFilm=develop.replace('  void main(){',droplets+'\n  void main(){').replace(edge,`
    if(-p.z>760.){
      float farLimit=.16+.59*max(.0,aperture-1.073);
      d=mix(d,min(d,farLimit),smoothstep(59.,96.,plane));
    }
    float d0=sign(delta)*d;
    c=windowpane(c,p,d0);
    `+edge).replace('.4999*sign(delta)*d);','.4999*d0);');
export function darkroom(renderer,lean,pane){
  const gl=renderer.getContext(),samples=min(lean?0:4,gl.getParameter(gl.MAX_SAMPLES));
  const type=gl.getExtension('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType;
  const depth=new T.DepthTexture(4,4,T.UnsignedIntType);
  const film=new T.WebGLRenderTarget(4,4,{type,samples,depthBuffer:true,depthTexture:depth,resolveDepthBuffer:true});
  const paper=new T.WebGLRenderTarget(4,4,{type,depthBuffer:false,minFilter:T.LinearMipMapLinearFilter,generateMipmaps:true});
  const pixel={value:new T.Vector2(.25,.25)},pr={value:new T.Vector2(1,1)};
  const scan={value:new T.Vector4(0,0,1,1)};
  const sheet=new T.Mesh(new T.PlaneGeometry(2,2));
  sheet.frustumCulled=false;sheet.material.dispose();
  const lens=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const first=new T.ShaderMaterial({
    defines:{STEPS:lean?8:17},vertexShader:screen,fragmentShader:roomFilm,toneMapped:false,
    uniforms:{...pane.uniforms,image:{value:film.texture},depth:{value:depth},pixel,pr,scan,
      closeUp:{value:.013},farAway:{value:81},plane:{value:10},stopWidth:{value:.411},
      scale:{value:8.2},aperture:{value:2.628},ao:{value:3.64}}
  });
  const last=new T.ShaderMaterial({
    defines:{TAPS:lean?14:32},vertexShader:screen,fragmentShader:print,
    uniforms:{plate:{value:paper.texture},pixel,scan,radius:{value:18}}
  });
  function resize(w,h){film.setSize(w,h);paper.setSize(w,h);pixel.value.set(1/w,1/h)}
  function render(scene,camera,focal,spread,iris,ao){
    pane.film(camera);
    const proj=camera.projectionMatrix.elements,v=camera.view;
    if(v?.enabled){
      scan.value.set(v.offsetX/v.fullWidth,1-(v.offsetY+v.height)/v.fullHeight,v.width/v.fullWidth,v.height/v.fullHeight)
    }else scan.value.set(0,0,1,1);
    pr.value.set(1/(proj[0]*scan.value.z),1/(proj[5]*scan.value.w));
    last.uniforms.radius.value=min(lean?23:47,1/(pixel.value.y*scan.value.w)*(lean?.019:.026));
    const u=first.uniforms;
    u.closeUp.value=camera.near;u.farAway.value=camera.far;u.plane.value=focal;
    u.stopWidth.value=spread;u.aperture.value=iris;u.ao.value=ao;
    renderer.info.reset();renderer.info.autoReset=false;
    renderer.setRenderTarget(film);renderer.render(scene,camera);
    renderer.setRenderTarget(paper);sheet.material=first;renderer.render(sheet,lens);
    renderer.setRenderTarget(null);sheet.material=last;renderer.render(sheet,lens)
  }
  function dispose(){first.dispose();last.dispose();film.dispose();paper.dispose();sheet.geometry.dispose()}
  return {resize,render,dispose}
}
