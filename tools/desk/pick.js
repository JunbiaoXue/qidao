import {T,vec,atan2,hypot,abs,PI,TAU} from './lathe.js';

// The watch ring and the gills have their own picking surface. Leaning
// over the desk or changing the crop must not move their hit regions.
function through(o){
  for(let x=o;x;x=x.parent)if(!x.visible)return false;
  return true
}
function name(o){
  while(o&&!o.userData.target)o=o.parent;
  const id=o?.userData.target||'';
  if(id==='perch')return 'flybrain';
  if(id.startsWith('cap'))return 'fungi';
  if(id==='spy'||id==='books')return 'window';
  if(id==='letter'||id==='seal'||id==='pen')return 'post';
  return id
}
export function targets(s){
  const ray=new T.Raycaster(),mat=new T.Matrix4(),coord=vec();
  const screen=(x,y)=>ray.setFromCamera({x:2*x-1,y:1-2*y},s.camera);
  const hitDate=(x,y)=>{
    screen(x,y);
    const r=ray.ray.clone().applyMatrix4(mat.copy(s.clock.base.matrixWorld).invert());
    const spot=r.intersectPlane(new T.Plane(vec(0,1,0),-1.366),coord);
    if(!spot||abs(hypot(spot.x,spot.z)-5.813)>1.37)return -1;
    const n=s.clock.slides.length;
    return (n+Math.round((atan2(spot.x,-spot.z)-PI/6)*n/TAU))%n
  };
  const caps=s.dome?s.dome.soil.children.filter(o=>/^cap\d+$/.test(o.userData.target)):[];
  function hitCap(x,y){
    screen(x,y);
    const best=ray.intersectObjects(caps,true)[0];
    if(!best)return null;
    let obj=best.object;
    while(obj&&!obj.userData.target?.startsWith('cap'))obj=obj.parent;
    return Number(obj?.userData.target?.slice(3))||null
  }
  const props={
    tree:[12.19,3.54,17.41],ants:[-11.777,4.876,17.16],tide:[.1,17.871,-7.33],
    ciliate:[-29.76,21.66,-15.62],flybrain:[-38.86,5.786,12.584],
    fungi:[30.23,17.712,-17.91],firefly:[39.621,12.821,14.232],
    post:[-38.181,1.2,30.757],lamp:[-58.511,32.219,-22.618],window:[11.424,40.014,-45.724]
  };
  const project=v=>{
    const p=v.project(s.camera);
    return {x:.5+.5*p.x,y:.5-.5*p.y,behind:abs(p.z)>1}
  };
  const locate=id=>project(vec(...props[id]));
  const boxes=[];
  for(const [key,x,y,z,w,h,d] of [
    ['post',35.721,4.7,30.936,4.811,5.26,4.43],['post',26.45,1.12,20.88,2.375,1.78,11.92],
    ['post',-38.178,.43,30.78,9.097,1.68,6.392],['tree',11.69,1.83,16.555,11.63,2.09,15.9],
    ['ants',-11.58,1.82,17.71,11.771,2.1,15.949],['ants',-11.78,3.93,17.12,7.079,3.871,7.067],
    ['flybrain',-38.872,3.917,12.57,10.331,4.257,10.331],['firefly',39.64,13.66,12.2,9.299,14,9.311],
    ['fungi',30.193,15.78,-19.2,13.473,15.922,13.473],['fungi',30.193,33.42,-19.2,3.96,5.8,3.96],
    ['ciliate',-29.117,17.9,-17.82,10.539,19.019,10.54],['tide',0,2.216,-15.754,12.53,2.29,12.526],
    ['lamp',-60.63,17.331,-21.12,4.719,17.341,5.6],['lamp',-60.63,35.424,-21.12,15.11,8.131,11.24],
    ['lamp',-60.632,1.674,-21.12,10.64,2.1,10.66],['window',61.816,8.524,-20.36,17.22,8.66,13.119],
    ['window',0,60.91,-45.721,54,55,2.5]
  ])boxes.push({key,shape:new T.Box3(vec(x-w,y-h,z-d),vec(x+w,y+h,z+d))});
  const ball=new T.Sphere(vec(0,17.861,-15.754),14.472);
  const cartouche=new T.Sphere(vec(),1.964);
  // Ray test a few bounding volumes while hovering. On selection prefer
  // the real triangle at the pointer, including handles outside the case.
  const surfaces=[];
  s.table.traverse(o=>{
    if(!o.isMesh||o.geometry.isInstancedBufferGeometry)return;
    const id=name(o);
    if(!id||id==='gull'||id==='boat'||id==='window'&&o.userData.motes)return;
    surfaces.push(o)
  });
  const hit=(x,y,list,precise=false)=>{
    screen(x,y);
    const accept=k=>list.includes(k);
    if(precise){
      const items=ray.intersectObjects(surfaces.filter(through),false);
      for(const {object} of items){
        const id=name(object);
        if(accept(id))return id
      }
    }
    let d=Infinity,pick='';
    const note=(key,p)=>{
      if(!p||!accept(key))return;
      const f=p.distanceToSquared(ray.ray.origin);
      if(f<d){d=f;pick=key}
    };
    note('tide',ray.ray.intersectSphere(ball,coord));
    s.study.tip.getWorldPosition(cartouche.center);
    note('lamp',ray.ray.intersectSphere(cartouche,coord));
    for(const {key,shape} of boxes)note(key,ray.ray.intersectBox(shape,coord));
    return pick
  };
  return {hit,hitDate,hitCap,locate,project}
}
