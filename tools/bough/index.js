import * as T from 'three';
import {vec,group} from '../burrow/form.js';
import {darkroom} from './iris.js';
import {negative} from '../burrow/film.js';
import {viewer} from './viewer.js';
import {water,profile} from './dew.js';
import {prepare} from './selection.js';
import {rig,subjects,catalog,frame,guestAt} from './views.js';
import {orbit} from '../burrow/lenses.js';
import {leafSurface,blade,fromX,turn} from './lamina.js';
import {atlas} from './network.js';
import {sunlight,states,reflections} from './sun.js';
import {diner} from './diner.js';
import {sprig} from './sprig.js';
import {nectar} from './nectar.js';
import {stalk} from './petiole.js';
import {forager} from './forager.js';
import {liquids} from './glass.js';
import {pigments} from './pigment.js';

function create(canvas,o={}){
  const {lean=false,item={},invalidate}=o;
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
  if(!gl)throw Error('需要 WebGL 2');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  let failed=false,simplify=false;
  renderer.debug.onShaderError=(ctx,program,vs,fs)=>{
    const code=ctx.getShaderSource(fs);
    if(code.includes('float coverage(')||code.includes('vec3 gatherBlade('))simplify=true;
    else failed=true;
    console.warn('一木 · 叶片着色',ctx.getProgramInfoLog(program),ctx.getShaderInfoLog(fs),ctx.getShaderInfoLog(vs))
  };
  const camera=new T.PerspectiveCamera(31,1,.013,81);
  const leaf=blade(window.YimuLeaves.plan,item.shape??7,item.scar??false);
  const scene=new T.Scene(),root=group(scene);
  const sun=sunlight(scene,renderer,lean,invalidate);
  const glow=gl.getExtension('EXT_color_buffer_float')?reflections(scene,renderer,lean):null;
  const {map}=atlas(leaf,lean);
  const materials=pigments(sun.u,map,item);
  const surface=leafSurface(root,leaf,materials,lean);
  const film=darkroom(renderer,lean);
  const sugar=nectar(sun.u,materials.axis);
  const stem=stalk(scene,root,leaf,item.red,lean,sugar.drop);
  const branch=sprig(scene,stem,leaf,materials.params,lean,item.red);
  let scout,larva;
  const local=item.visit||(item.bitten?'larva':'empty');
  let visitor='';
  function visit(name=local){
    if(visitor===name)return;
    visitor=name;
    if(name==='larva'&&!larva)larva=diner(root,leaf,lean);
    if(name==='worker'&&!scout)scout=forager(root,leaf,stem,lean);
    if(scout)scout.base.visible=name==='worker';
    if(larva)larva.base.visible=name==='larva';
    if(name!=='worker')stem.drink(0)
  }
  visit();
  const block=(x,z,r)=>{
    if(x<leaf.X(.141)+r&&Math.abs(z)<.361+r)return true;
    const s=fromX(x);
    return s>.109-r*.1&&s<.586+r*.1&&z<leaf.lip(s,-1)+r+.687
  };
  const liquid=liquids(root,leaf,materials,lean,block);
  let last=null;
  function size(w,h){
    film.resize(w,h);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  let latest=null;
  function shoot({focus,spread=.4,iris=2.14,ao=3.47,clean,ox=0,oy=0}={}){
    // Shift the principal point, not the subject. Keep the optical axis
    // and ray picking identical in the water tray and tiled photographs.
    camera.updateProjectionMatrix();
    if(ox||oy){
      const crop=camera.view;
      camera.projectionMatrix.elements[8]+=ox*(crop?.enabled?crop.fullWidth/crop.width:1);
      camera.projectionMatrix.elements[9]+=oy*(crop?.enabled?crop.fullHeight/crop.height:1);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    if(!clean&&!simplify)film.render(scene,camera,focus,spread,iris,ao);
    if(clean||simplify)renderer.render(scene,camera);
    if(failed||gl.isContextLost())throw Error('这个浏览器无法渲染叶片材质')
  }
  function sample(t,settings={}){
    const {lamp='day',angle=0,side=0,breeze=1,gain=1}=settings;
    sun.show(lamp,t,gain);
    scene.environmentIntensity=[.953,.632,.714,.429][sun.u.foilPlate.value];
    turn(t,root,angle,side,breeze);root.updateMatrixWorld(true);
    materials.axis.setFromMatrix4(root.matrixWorld);
    const dt=last===null?0:Math.min(.125,Math.max(0,t-last));
    const drop=liquid.update(dt);last=t;
    const worker=scout?.base.visible?scout.pose(t):null;
    sugar.focus(worker,root);
    const guest=larva?.base.visible?larva.pose(t):null;
    return {leaf,drop,worker,guest}
  }
  function view(eye,to,fov,opt={}){
    branch.arrange(eye,to,last||0);
    liquid.observe(eye);camera.position.copy(eye);camera.lookAt(to);
    camera.fov=fov;
    latest={focus:eye.distanceTo(to),...opt};
    shoot(latest)
  }
  const photo=(edge=3840)=>negative(canvas,camera,size,shoot,latest,edge);
  const ray=new T.Raycaster();
  function locate(x,y,onlyLeaf=false){
    ray.setFromCamera(new T.Vector2(x*2-1,1-2*y),camera);
    const objects=onlyLeaf?surface.surfaces:[
      surface.root,stem.petiole,stem.node,stem.honey,stem.pin,...liquid.shown.map(o=>o.item),
      ...(scout?.base.visible?[scout.base]:[]),...(larva?.base.visible?[larva.base]:[])
    ];
    const row=ray.intersectObjects(objects,true)[0];
    if(!row)return null;
    const object=row.object,spot=root.worldToLocal(row.point.clone());
    const rest=object.worldToLocal(row.point.clone());
    let part,owner,segment;
    for(let n=object;n;n=n.parent){
      part??=n.userData.part;
      segment??=n.userData.segment;
      if(n===scout?.base)owner='worker';
      if(n===larva?.base)owner='larva'
    }
    const face=object.userData.face;
    if(face){
      const s=fromX(spot.x);
      part=face>0?'blade':'reverse';
      if(Math.abs(spot.z-leaf.Z(s))<.061)part='midrib';
      if(leaf.scar&&s>.513&&s<.775&&spot.z-leaf.lip(s,-1)<.113)part='scar'
    }
    if(object.userData.rim===-1&&leaf.scar){
      const s=fromX(spot.x);
      if(s>.516&&s<.781)part='scar'
    }
    if(owner==='worker'&&part)part='ant-'+part;
    if(object===larva?.shell.skinMesh&&row.uv){
      const k=Math.max(0,Math.min(12,Math.round(row.uv.x*13.2-.6)));
      segment=k>=10?'T'+(13-k):'A'+(10-k)
    }
    const bead=object.userData.bead;
    let tracking=()=>rest.clone().applyMatrix4(object.matrixWorld);
    if(bead)tracking=()=>{
      const mark=liquid.shown.find(b=>b.d===bead);
      if(!mark||mark.d.air)return null;
      return rest.clone().applyMatrix4(mark.item.matrixWorld)
    };
    if(owner==='larva'&&object.geometry.attributes.position.usage===T.DynamicDrawUsage){
      const coords=row.face,weights=row.barycoord;
      if(coords&&weights){
        const positions=object.geometry.attributes.position;
        tracking=()=>vec().fromBufferAttribute(positions,coords.a).multiplyScalar(weights.x)
          .addScaledVector(vec().fromBufferAttribute(positions,coords.b),weights.y)
          .addScaledVector(vec().fromBufferAttribute(positions,coords.c),weights.z)
          .applyMatrix4(object.matrixWorld)
      }
    }
    return {part:part||'margin',spot,face,owner,segment,tracking,bead}
  }
  let closed=false;
  function dispose(){
    if(closed)return;
    closed=true;
    const jobs=new Set();
    scene.traverse(o=>{
      if(o.isInstancedMesh)jobs.add(o);
      if(o.geometry)jobs.add(o.geometry);
      const m=o.material;
      if(m)for(const s of Array.isArray(m)?m:[m]){
        jobs.add(s);
        for(const key in s)if(s[key]?.isTexture)jobs.add(s[key])
      }
    });
    for(const item of jobs)item.dispose();
    glow?.dispose();liquid.dispose();map.dispose();sun.dispose();film.dispose();renderer.dispose();
    if(!gl.isContextLost())renderer.forceContextLoss()
  }
  return {camera,scene,root,surface,leaf,stem,materials,liquid,size,renderer,view,sample,photo,dispose,
    ready:sun.ready,locate,local,item,visit,visitor:()=>visitor}
}

window.YimuBough={
  states,create,vec,orbit,rig,subjects,catalog,open:(host,opts={})=>viewer(host,opts,create),
  model:{blade,fromX,turn,group,water,profile,prepare,frame,guestAt,stalk,diner,forager}
};
