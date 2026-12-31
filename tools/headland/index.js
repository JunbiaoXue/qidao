import * as T from 'three';
import {frame} from './look.js';
import {openCape} from './tour.js';
import {mountains} from './distance.js';
import {Batch,sin,cos,min,max,abs} from './stone.js';
import {grove,heathland} from './grove.js';
import {tower} from './lantern.js';
import {weather,doorLamps} from './weather.js';
import {sailboat} from './sail.js';
import {rookery,follow,passage} from './gulls.js';
import {pier,launch} from './landing.js';
import {house,bench} from './keeper.js';
import {promontory,lanterns} from './cape.js';
import {illumination,skyVert,skyFrag,objectVert,objectFrag,shadowFrag} from './light.js';
import {waterVert,waterFrag,oceanGrid,soundings} from './water.js';

export function headland(canvas,{light='dusk',lean=false}={}){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
  if(!gl)throw Error('WebGL 2 unavailable');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true});
  renderer.autoClear=true;
  let failed=false;
  renderer.debug.onShaderError=(gc,program,vs,fs)=>{
    failed=true;console.error(gc.getProgramInfoLog(program),gc.getShaderInfoLog(vs),gc.getShaderInfoLog(fs))
  };
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.128,810);
  const reflection=new T.PerspectiveCamera(),sun=new T.OrthographicCamera(-38,38,38,-38,.18,139);
  const palette=illumination(light),uniforms=palette.U;
  const {U}=palette;
  const land=new Batch(),rocks=promontory(land);
  tower(land);house(land);bench(land);pier(land);
  U.upath={value:[...lanterns,...doorLamps].map(p=>new T.Vector3(...p))};
  const scenery=new T.Group();scene.add(scenery);
  const solid=new T.ShaderMaterial({vertexShader:objectVert,fragmentShader:objectFrag,uniforms,side:T.DoubleSide});
  const dark=new T.ShaderMaterial({vertexShader:objectVert,fragmentShader:shadowFrag,uniforms,side:T.DoubleSide});
  const terrain=new T.Mesh(land.bake(T),solid);scenery.add(terrain);
  const plants=new Batch();grove(plants,lean);
  scenery.add(new T.Mesh(plants.bake(T),solid));
  heathland(plants,lean);
  scenery.add(new T.Mesh(plants.bake(T),solid));
  const voyage=launch(scenery,solid,U),flock=rookery(scenery,solid,lean);
  const sail=sailboat(scenery,solid,U);
  const air=weather(scene,U,lean);
  const hills=mountains(uniforms,lean);scene.add(hills);
  const nightSky=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({
    vertexShader:skyVert,fragmentShader:skyFrag,uniforms,depthWrite:false,side:T.BackSide
  }));
  nightSky.frustumCulled=false;nightSky.renderOrder=4;scene.add(nightSky);
  const extent=lean?1024:min(renderer.capabilities.maxTextureSize,2048);
  const shadow=new T.WebGLRenderTarget(extent,extent,{
    minFilter:T.NearestFilter,magFilter:T.NearestFilter,
    depthTexture:new T.DepthTexture(extent,extent,T.UnsignedIntType),colorSpace:T.NoColorSpace
  });
  U.ushadow.value=shadow.depthTexture;U.ushadowTexel.value=1/extent;
  const mirror=new T.WebGLRenderTarget(256,256,{depthBuffer:true,colorSpace:T.NoColorSpace});
  U.umirror.value=mirror.texture;U.udepth.value=soundings(rocks);
  const water=new T.Mesh(oceanGrid(lean?112:172),new T.ShaderMaterial({uniforms,vertexShader:waterVert,fragmentShader:waterFrag}));
  water.frustumCulled=false;water.renderOrder=2;scene.add(water);
  const focus=new T.Vector3(),opposite=new T.Vector3();
  let lastDepth=-Infinity,shadowReady=false,priorLight=new T.Vector3(),priorCamera=new T.Vector3(),priorAim=new T.Vector3(),lastMirror=-Infinity;
  function resize(w,h){
    renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    const s=min(lean?.45:.647,(lean?600:1100)/w);
    mirror.setSize(max(160,Math.round(w*s)),max(128,Math.round(h*s)));
    U.usquare.value.set(w,h);lastMirror=-Infinity
  }
  function depth(){
    sun.position.copy(U.ulight.value).multiplyScalar(61).add(new T.Vector3(0,9,0));sun.lookAt(0,9,0);
    sun.updateMatrixWorld();U.ushade.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
    air.hidden();scene.overrideMaterial=dark;hills.visible=nightSky.visible=false;water.visible=false;
    renderer.setRenderTarget(shadow);renderer.render(scene,sun);
    scene.overrideMaterial=null;hills.visible=nightSky.visible=true;water.visible=true;
    air.visible();shadowReady=true;priorLight.copy(U.ulight.value);
  }
  function reflect(){
    const y=U.utide.value;
    reflection.copy(camera);reflection.position.y=2*y-camera.position.y;
    opposite.copy(focus);opposite.y=2*y-focus.y;
    reflection.up.set(0,-1,0);reflection.lookAt(opposite);reflection.updateMatrixWorld();
    U.ureflect.value.multiplyMatrices(reflection.projectionMatrix,reflection.matrixWorldInverse);
    air.visible(true);U.ubounce.value=1;water.visible=false;
    renderer.setRenderTarget(mirror);renderer.render(scene,reflection);
    U.ubounce.value=0;water.visible=true;air.visible();
  }
  function draw(t,eye,target,options={}){
    const {blend=1,fov=39}=options;
    palette.advance(t,blend);focus.fromArray(target);
    camera.position.fromArray(eye);camera.lookAt(focus);
    if(fov!==camera.fov){camera.fov=fov;camera.updateProjectionMatrix()}
    camera.updateMatrixWorld();
    const changed=priorLight.distanceToSquared(U.ulight.value)>.000001;
    voyage(t);sail(t);const gull=flock(t);
    if(!shadowReady||changed||options.force||t<lastDepth||t-lastDepth>(lean?.37:.14)){
      depth();lastDepth=t;
    }
    if(changed||options.force||lastMirror>t||t-lastMirror>(lean?.18:.075)||priorCamera.distanceToSquared(camera.position)>.0002||
        reflection.fov!==fov||priorAim.distanceToSquared(focus)>.0002){
      reflect();lastMirror=t;priorCamera.copy(camera.position);priorAim.copy(focus);
    }
    air.visible();renderer.setRenderTarget(null);renderer.render(scene,camera);
    if(failed)throw Error('Unable to compile the coastal shaders');
    return gull
  }
  const pos=new T.Vector3();
  function project(v){
    const p=pos.fromArray(v).applyMatrix4(camera.matrixWorldInverse),depth=-p.z;
    p.applyMatrix4(camera.projectionMatrix);
    return {x:p.x,y:p.y,z:p.z,depth}
  }
  // A projected target behind the island must not steal clicks from
  // the actual foreground. Trace against the static shore and buildings
  // only after the inexpensive projected hit test succeeds.
  const raycaster=new T.Raycaster(),toward=new T.Vector3(),hits=[];
  function visible(v,r){
    toward.fromArray(v).sub(camera.position);
    raycaster.far=toward.length()-1.04*r;
    if(raycaster.far<=.16)return true;
    raycaster.near=.149;raycaster.set(camera.position,toward.normalize());
    hits.length=0;
    raycaster.intersectObject(terrain,false,hits);
    return hits.length===0
  }
  function dispose(){
    const mats=new Set(),geo=new Set();
    scene.traverse(o=>{if(o.material)mats.add(o.material);if(o.geometry)geo.add(o.geometry)});
    for(const m of mats)m.dispose();
    for(const g of geo)g.dispose();
    dark.dispose();mirror.dispose();shadow.dispose();U.unoise.value.dispose();U.udepth.value.dispose();
    renderer.dispose();
    // The mount is transient. Release the drawing buffers before re-entering
    // the scene from the portal, even on browsers with slow GC.
    if(!gl.isContextLost())renderer.forceContextLoss();
  }
  return {draw,resize,choose:palette.choose,dispose,camera,project,visible}
}
globalThis.QiCape={headland,follow,passage,frame,open:(root,options)=>openCape(headland,root,options)};
