import * as T from 'three';
import {soil,ground} from './earth.js';
import {gravel} from './gravel.js';
import {archive} from './roots.js';
import {darkroom} from './focus.js';
import {studio} from './light.js';
import {palette} from './velvet.js';
import {escort} from './nurse.js';
import {sharing,recipient} from './sharing.js';
import {attention} from './behaviour.js';
import {clutch} from './clutch.js';
import {ant} from './insect.js';
import {cameras,orbit} from './lenses.js';
import {collection} from './study.js';
import {negative} from './film.js';
import {vec} from './form.js';
import {portrait} from './portrait.js';

// Model construction is independent of WebGL. Both the viewer and
// CPU regression tests can pose the same model without a remote clock.
function assemble({lean=false,worker=false,state=null,pick,share=false}={}){
  const scene=new T.Scene();
  const m=palette(lean),queen=ant(scene,m,worker);
  const donor=share&&!worker?recipient(state,pick):null;
  const subjectsInFrame=donor?{...state,ants:[state.queen,donor]}:state;
  const floor=soil(lean,subjectsInFrame,!!donor);
  const brood=clutch(scene,m,worker?null:subjectsInFrame,floor,pick);
  const nurse=escort(scene,m,brood,state,floor,pick);
  const exchange=donor?sharing(scene,m,queen,nurse,state,floor):null;
  const gesture=attention(queen,brood,state,floor,pick);
  function sample(t,opt={}){
    brood.animate(t*gesture.vigour,gesture.sleep?.093:1);
    if(exchange){
      const pose=exchange.pose(t);
      queen.root.updateMatrixWorld(true);
      return pose
    }
    const frame=!opt.manual&&!worker?gesture.pose(t):queen.pose(t,{...opt,floor:floor.height,target:opt.target?vec(...opt.target):undefined});
    frame.nurse=nurse?.pose(t);
    queen.root.updateMatrixWorld(true);
    return frame
  }
  return {scene,m,queen,floor,brood,nurse,exchange,gesture,sample}
}
function create(canvas,options={}){
  const {lean=false,state}=options;
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
  if(!gl)throw Error('WebGL 2 unavailable');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true});
  let simplify=false,failed=false;
  renderer.debug.onShaderError=(ctx,program,vs,fs)=>{
    const text=ctx.getShaderSource(fs);
    if(text.includes('float coverage(')||text.includes('vec3 gather('))simplify=true;
    else failed=true;
    console.warn('蚁境巢室 · 着色器切换',ctx.getShaderInfoLog(fs),ctx.getShaderInfoLog(vs))
  };
  const {scene,m,queen,floor,brood,nurse,exchange,gesture,sample}=assemble(options);
  const camera=new T.PerspectiveCamera(32,1,.04,83);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.039;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const lighting=studio(scene,renderer,lean);
  const groundMesh=ground(scene,floor);
  const turn=gravel(scene,floor);
  const reveal=archive(scene,floor);
  scene.background=new T.Color(0x180f0b);scene.fog=new T.FogExp2(0x321e17,.0136);
  const film=darkroom(renderer,lean);
  function size(w,h){film.resize(w,h);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  let current;
  function shoot(opt){
    if(!opt.clean&&!simplify)film.render(scene,camera,opt.focus,opt.spread,opt.iris,opt.ao);
    if(opt.clean||simplify)renderer.render(scene,camera);
    if(failed||gl.isContextLost())throw Error('巢室材质不受此浏览器支持')
  }
  function view(from,to,fov,opt={}){
    lighting.light(opt.lamp,opt.angle,opt.gain);
    camera.position.copy(from);camera.lookAt(to);camera.fov=fov;
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    turn(from,to);reveal(from,to);
    const dist=to.distanceTo(from);
    floor.common.workingDistance.value=dist;
    current={...opt,focus:opt.focus??dist,spread:opt.spread??dist*.138};
    shoot(current)
  }
  function photo(edge=3840){
    return negative(canvas,camera,size,shoot,current,edge)
  }
  function show(t,from=[3.2,3.638,11.59],to=[-.189,1.21,0],fov=31,opt={}){
    const frame=sample(t,opt);view(vec(...from),vec(...to),fov,opt);
    return frame
  }
  const ray=new T.Raycaster(),subjects=new Map();
  subjects.set(queen.root,state?.queen);
  if(nurse)subjects.set(nurse.base,nurse.item);
  if(exchange)subjects.set(exchange.drop,nurse.item);
  for(const p of brood.pods)subjects.set(p.root,p.item);
  function locate(x,y){
    ray.setFromCamera(new T.Vector2(x*2-1,1-2*y),camera);
    const intersections=ray.intersectObjects([...subjects.keys()],true);
    const hit=intersections.find(row=>row.object.material!==m.bristle)
      ||ray.intersectObject(groundMesh,true)[0];
    if(!hit)return null;
    let part,item;
    for(let node=hit.object;node;node=node.parent){
      part??=node.userData.part;
      if(subjects.has(node)){item=subjects.get(node);break}
    }
    const point=hit.object.worldToLocal(hit.point.clone()),obj=hit.object;
    return {part:part||item?.stage||'earth',item,
      track:()=>point.clone().applyMatrix4(obj.matrixWorld)}
  }
  let closed=false;
  function dispose(){
    if(closed)return;
    closed=true;
    const jobs=new Set();
    scene.traverse(o=>{
      const mat=o.material;
      if(o.isInstancedMesh)jobs.add(o);
      if(o.geometry)jobs.add(o.geometry);
      if(mat)for(const m of Array.isArray(mat)?mat:[mat]){
        jobs.add(m);
        for(const key in m)if(m[key]?.isTexture)jobs.add(m[key])
      }
    });
    for(const x of jobs)x.dispose();
    floor.common.pocket.value.dispose();film.dispose();lighting.dispose();renderer.dispose()
  }
  return {show,size,dispose,scene,camera,renderer,lighting,queen,brood,gesture,nurse,exchange,sample,view,photo,locate,floor}
}
const open=(host,options)=>collection(host,options,create);
window.QiBurrow={create,cameras,orbit,open,assemble,portrait};
