import {T,part,vec,burn} from './lathe.js';
import {negative} from '../burrow/film.js';
import {darkroom} from './camera.js';
import {sash} from './pane.js';
import {skies,workshop} from './shop.js';
import {cabinet} from './house.js';
import {lamp as reading} from './lamp.js';
import {microscope} from './microscope.js';
import {jar} from './jar.js';
import {lantern} from './lantern.js';
import {orchard} from './orchard.js';
import {globe} from './globe.js';
import {journal} from './journal.js';
import {tools} from './writing.js';
import {appointments} from './cabinet.js';
import {chronicle} from './chronicle.js';
import {dryLeaf} from './tallow.js';

export function room(canvas,opt={}){
  const {lean=false,visible}=opt;
  const show=id=>!visible||visible.includes(id);
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
  if(!gl)throw Error('需要 WebGL 2');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.outputColorSpace=T.SRGBColorSpace;
  let failed=false,simplify=false;
  renderer.debug.onShaderError=(ctx,program,vs,fs)=>{
    const code=ctx.getShaderSource(fs);
    if(code.includes('float coverage(')||code.includes('vec3 blendFrame('))simplify=true;
    else failed=true;
    console.warn('栖岛 · 书桌着色',ctx.getProgramInfoLog(program),ctx.getShaderInfoLog(fs),ctx.getShaderInfoLog(vs))
  };
  const camera=new T.PerspectiveCamera(37,1,.186,1500),scene=new T.Scene();
  const shop=workshop(renderer,lean),pane=sash(),film=darkroom(renderer,lean,pane);
  scene.userData.shop=shop;
  const table=part(scene);
  const cape=cabinet(table);
  const detail=appointments(table);
  const letter=tools(table);
  const notes=journal(table,show);
  const red=show('tree')&&dryLeaf(notes.right);
  const clock=show('ants')&&chronicle(notes.left);
  const study=reading(table);
  const dish=show('flybrain')&&orchard(table);
  const light=show('firefly')&&lantern(table);
  const dome=show('fungi')&&jar(table);
  const scope=show('ciliate')&&microscope(table);
  const bowl=show('tide')&&globe(table,opt.fish);
  burn(table);
  if(bowl)bowl.removeShadows();
  else shop.u.lightAt.value.set(0,1e4,-1e4);
  function size(w,h){
    film.resize(w,h);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  let latest=null;
  function shoot({focus,spread=14.,iris=1.77,ao=3.121,clean,ox=0,oy=0}={}){
    camera.updateProjectionMatrix();
    if(ox||oy){
      const crop=camera.view;
      camera.projectionMatrix.elements[8]+=ox*(crop?.enabled?crop.fullWidth/crop.width:1);
      camera.projectionMatrix.elements[9]+=oy*(crop?.enabled?crop.fullHeight/crop.height:1);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    if(!clean&&!simplify)film.render(scene,camera,focus,spread,iris,ao);
    if(clean||simplify)renderer.render(scene,camera);
    if(failed||gl.isContextLost())throw Error('书桌着色器无法显示')
  }
  function sample(t,o={}){
    const {sky='amber',lamp=sky==='sun'?.24:1}=o;
    shop.setSky(sky,t,lamp);
    pane.step(t,shop.u.rain.value,shop.u.moon.value,lamp,o.fog);
    if(red)red.step(t,o.hold,o.face,o.etch);
    if(clock)clock.step(t,o.chapter,o.hand,o.shut);
    cape.step(t,o);
    study.step(t,o.pull);
    if(dish)dish.step(t,o.groom);
    if(light)light.step(t,o.trip,o.lumens);
    if(dome)dome.step(t,o.air,o.turn,o.spores,o.cap);
    if(scope)scope.step(t,o.zoom,o.glass);
    if(bowl)bowl.step(t,o.kind,o.strike,o.spin);
    renderer.toneMappingExposure=o.gain||1;
    shop.shadow(scene,sky,t,o.force)
  }
  function view(eye,to,fov,opt={}){
    camera.position.copy(eye);camera.lookAt(to);
    camera.fov=fov;camera.updateMatrixWorld();
    latest={focus:eye.distanceTo(to),...opt};shoot(latest)
  }
  const photo=(edge=3840)=>negative(canvas,camera,size,shoot,latest,edge);
  function dispose(){
    const items=new Set();
    scene.traverse(s=>{
      if(s.geometry)items.add(s.geometry);
      if(s.material){
        items.add(s.material);
        for(const v of Object.values(s.material.uniforms||{}))if(v.value?.isTexture)items.add(v.value);
      }
    });
    for(const o of items)o.dispose();
    pane.destroy();shop.trash();film.dispose();renderer.dispose();
    if(!gl.isContextLost())renderer.forceContextLoss()
  }
  return {scene,renderer,camera,table,pane,cape,study,letter,detail,notes,clock,red,bowl,scope,dome,light,dish,sample,size,view,photo,dispose,simple:()=>simplify}
}
import {motions} from './motion.js';
import {targets} from './pick.js';
import {open as viewer} from './viewer.js';
function open(host,opt={}){
  const memo={text:null,record:opt.record||null};
  let leave,closed=false;
  function show(page){
    if(closed)return;
    leave?.();
    leave=viewer(host,{...opt,...page,memo,switchMode:show},room)
  }
  show();
  return ()=>{closed=true;leave?.();memo.text=memo.record=null}
}
window.QiDesk={room,vec,skies,motions,targets,open};
