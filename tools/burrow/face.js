import * as T from 'three';
import {vec,group,body,oval,cable,fuse,random,sin,cos,PI,TAU,mix,smooth,signpow,outward,rgb,abs,sat,min,max,plus,mesh,geometry,profile,sqrt} from './form.js';
import {Down} from './velvet.js';

// A dark, domed compound eye. The centres of the hexagonal lenses are
// displaced along the local dome normal, so glints split under a moving light.
function compound(base,m,s,worker){
  const q=group(base,.79,.062,.804*s);
  q.userData.part='eye';q.rotation.order='YXZ';
  q.rotation.y=.156*s;q.rotation.x=-.153*s;
  q.rotation.z=-.191;
  if(s<0)q.scale.z=-1;
  if(worker)q.scale.multiplyScalar(.868);
  oval(q,m.lip,0,0,-.016,.235,.264,.114,0,27);
  oval(q,m.eye,0,0,0,.224,.249,.108,0,28);
  const idx=[],p=[],c=[],normals=[],r=random(71);
  const w=.22,h=.245,step=m.lean?.0271:.0209,d=step/sqrt(3);
  // Each ommatidium has an independent curved corneal cap. The analytic
  // normal varies continuously inside one lens, and breaks at the rim.
  const cap=(x,y,u,v,z,tilt,color,weight)=>{
    const a=x+u*d,b=y+v*d;
    const base=sqrt(max(.008,1-(a/w)**2-(b/h)**2));
    p.push(a,b,.1152*base+z*d);
    const n=vec(.1152*a/(w*w*base)+u*tilt,.1152*b/(h*h*base)+v*tilt,1).normalize();
    normals.push(n.x,n.y,n.z);
    c.push(color.r*weight,color.g*weight,color.b*weight);
    return p.length/3-1
  };
  const cols=Math.ceil(w/step)+1,rows=Math.ceil(h/(1.5*d))+1;
  for(let i=-cols;i<=cols;i++){
    for(let j=-rows;j<=rows;j++){
      const x=(i+Math.abs(j%2)*.5)*step,y=j*1.5*d;
      if((x/w)**2+(y/h)**2>.936)continue;
      const col=rgb(0x100d0e).lerp(rgb(0x583728),r()**4*.297);
      const sag=.098+r()*.046;
      const a=cap(x,y,0,0,sag+.061,0,col,1.18);
      for(let n=0;n<6;n++){
        const angle=n*PI/3+PI/6;
        const u=cos(angle),v=sin(angle);
        if(!m.lean)cap(x,y,.764*u,.764*v,.061+.469*sag,1.41*sag,col,1);
        cap(x,y,.97*u,.97*v,.061,2.371*sag,col,.347)
      }
      for(let n=0;n<6;n++){
        const w=m.lean?1:2,b=a+1+n*w,h=a+1+(n+1)%6*w;
        idx.push(a,b,h);
        if(!m.lean)idx.push(b,b+1,h,h,b+1,h+1)
      }
    }
  }
  mesh(q,geometry(p,idx,null,c,normals),m.lens);
  return q
}
// Soften only neighbouring faces on the same bevel of the extruded blade.
function finishBlade(g){
  const {position,normal}=g.attributes;
  const groups=new Map(),pts=vec();
  const all=[];
  for(let i=0;i<position.count;i++){
    pts.fromBufferAttribute(position,i);
    const key=[pts.x,pts.y,pts.z].map(v=>Math.round(v*100000)).join('.');
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(i);all.push(vec().fromBufferAttribute(normal,i))
  }
  for(const list of groups.values())for(const i of list){
    const n=all[i],s=n.clone();
    for(const j of list)if(i!==j&&n.dot(all[j])>.627)s.add(all[j]);
    s.normalize();normal.setXYZ(i,s.x,s.y,s.z)
  }
}
function jaw(root,m,s){
  // The joint lies near the base of the clypeus. Distal serrations face
  // inward. A tiny vertical offset lets the two tips overlap at rest.
  const hinge=group(root,1.312,-.325+(s<0?.024:-.022),s*.39);
  hinge.userData.part='jaw';
  const n=group(hinge);n.scale.z=s;
  const p=new T.Shape();
  p.moveTo(-.109,.031);
  p.bezierCurveTo(.078,.176,.308,.203,.438,.079);
  p.bezierCurveTo(.527,-.031,.611,-.222,.671,-.482);
  p.quadraticCurveTo(.652,-.526,.568,-.392);
  for(const [x,z] of [[.541,-.4],[.509,-.293],[.463,-.315],[.44,-.211],[.394,-.234],[.357,-.146],
    [.326,-.17],[.281,-.112],[.256,-.128],[.215,-.084],[.193,-.104],[.106,-.039]])p.lineTo(x,z);
  p.quadraticCurveTo(.03,-.003,-.109,.031);
  const hull=new T.ExtrudeGeometry(p,{steps:1,depth:.056,bevelEnabled:true,bevelSegments:4,bevelThickness:.04,bevelSize:.017,curveSegments:14});
  hull.rotateX(PI/2);hull.translate(0,.022,0);
  const pos=hull.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),u=sat(x/.62),k=1-.61*smooth(.18,.68,x);
    pos.setY(i,pos.getY(i)*k-u*.203+.035*cos(PI*z/.46)*sin(PI*u))
  }
  hull.computeVertexNormals();finishBlade(hull);mesh(n,hull,m.blade);
  oval(n,m.edge,.016,-.022,.009,.211,.147,.14,-.17,22);
  cable(n,m.lip,[[.071,.029,.127],[.22,.015,.151],[.412,-.046,.078],[.539,-.139,-.166],[.643,-.184,-.417]],
    t=>.003+.017*(1-t),19,7);
  const r=random(227);
  const down=new Down(691,m.lean);
  for(let i=0;i<27;i++){
    const t=.053+r()*.373;
    const a=vec(t,.023-.236*t,.153-.79*(t-.172)**2);
    const out=vec(.29,.352,.84).normalize();
    down.strand(a,vec(.74,r()-.49,.223+r()*.338).normalize(),out,.061+r()*.084,.0038,rgb(0xac8150))
  }
  down.mount(n,m.bristle);
  fuse(n);
  return hinge
}
function palp(root,m,s,inner){
  const n=group(root,1.274,-.463,s*(inner?.091:.176));
  n.userData.part='palp';
  const a=inner?.59:1;
  const p=[vec(0),vec(.107,-.055,s*.02),vec(.197,-.091,s*.027),vec(.276,-.114,s*.048),
    vec(.4,-.134,s*.083),vec(.455,-.143,s*.069),vec(.505,-.162,s*.031)];
  for(let j=1;j<p.length;j++){
    const r=.028-.00263*j;
    profile(n,m.amber,p[j-1],p[j],r*.81,r*.745,1.3,8);
    oval(n,m.radicle,p[j].x,p[j].y,p[j].z,r*.77,r*.77,r*.77,0,8)
  }
  fuse(n);n.scale.setScalar(a);return n
}
export function antennaSeat(s){
  return vec(1.487,.179,s*.288)
}
export function head(base,m,worker=false){
  const root=group(base,worker?1.086:1.178,-.04);
  root.userData.part='face';
  const down=new Down(418,m.lean);
  const black=rgb(0x211b19),edge=rgb(0x43261b),top=rgb(0x191513);
  const g=body(root,m.cheek,[[-.088,-.093,.151,.196],[.011,-.037,.451,.522],
    [.187,.026,.644,.692],[.534,.038,.748,.818],[.779,.025,.754,.827],
    [1.013,-.016,.688,.793],[1.24,-.056,.571,.682],[1.396,-.087,.414,.533],
    [1.464,-.144,.229,.364],[1.495,-.133,.114,.128]],
    {radial:.863,n:54,m:62,
      finish:(p,u,a,cy,cz)=>{
        p.x+=.067*cy*cy*(1-2*smooth(.278,.83,u))*sin(PI*u)*cy;
        p.x+=.057*smooth(.34,.9,u)*cz*cz;
        p.y+=.023*cos(3*a)*sin(u*TAU);
        return p
      },
      tint:(u,v)=>black.clone().lerp(edge,smooth(.567,.888,u)*.622)
        .lerp(top,smooth(.24,.91,cos(TAU*v))*.613),
      tex:(u,v)=>[u*1.22,v*3.44]
    });
  down.coat(g,3682,.047,{scatter:.757,guard:.034,lift:.332,dark:0x49382d,light:0x9b805a,
    accept:(p,u,v)=>!((p.x-.79)**2/.078+(p.y-.066)**2/.094<1&&abs(p.z)>.68)});
  // Clypeus, upper lip and the two folded frontal lobes.
  const plate=body(root,m.chest,[[1.355,-.008,.156,.351],[1.489,-.061,.167,.416],
    [1.559,-.136,.137,.416],[1.593,-.182,.083,.317],[1.637,-.236,.018,.242]],
    {radial:.79,m:37,finish:(p,u,a)=>{p.x-=.083*sin(a)**2+.021*sin(PI*u);p.y+=.023*cos(4*a+u)*u;return p}});
  down.coat(plate,192,.06,{reverse:true,guard:.108,lift:.33,dark:0x6b5130});
  const jaws=[],palps=[];
  for(const s of [-1,1]){
    const seat=antennaSeat(s);
    oval(root,m.deep,seat.x-.063,seat.y-.019,seat.z,.086,.133,.144,-.14,21);
    oval(root,m.lip,seat.x-.043,seat.y-.045,seat.z,.063,.119,.119,.123,21);
    oval(root,m.amber,seat.x,seat.y,seat.z,.079,.076,.078,.13,18);
    cable(root,m.chest,[[1.091,.584,s*.177],[1.244,.461,s*.129],[1.37,.352,s*.12],[1.486,.251,s*.167],[1.493,.162,s*.159]],
      t=>.027+.046*sin(PI*t),19);
    cable(root,m.edge,[[1.529,-.243,s*.378],[1.58,-.271,s*.31],[1.617,-.288,s*.125],[1.614,-.29,0]],
      t=>.015-.005*t,12);
    compound(root,m,s,worker);
    jaws.push(jaw(root,m,s));
    palps.push([palp(root,m,s,false),palp(root,m,s,true)]);
  }
  if(!worker){
    const trio=group(root);trio.userData.part='ocelli';
    for(const [x,y,z] of [[.688,.785,.155],[.688,.785,-.155],[.929,.733,0]]){
      oval(trio,m.edge,x,y-.02,z,.084,.032,.076,-.138,15);
      oval(trio,m.ocellus,x,y-.003,z,.061,.032,.052,-.138,17)
    }
    fuse(trio)
  }
  down.mount(root,m.bristle);
  fuse(root);
  function speak(t,opening,flick){
    for(let i=0;i<2;i++){
      const s=i?1:-1;
      jaws[i].rotation.y=-s*(.015+.359*opening+.013*sin(t*6+s));
      jaws[i].rotation.z=-.043+.046*opening+.012*sin(t*3.9+s*.45);
      for(const [k,n] of palps[i].entries()){
        n.rotation.y=-s*(.06+.206*flick*sin(t*9.21+k+s*.572));
        n.rotation.z=.093+.18*flick*cos(t*8.74+k+s*.753)
      }
    }
  }
  return {root,speak}
}
