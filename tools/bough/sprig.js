import * as T from 'three';
import {vec,group,mesh,oval,body,cable,fuse,rgb,random,plus,diff,lerp,cos,sin,TAU,PI,abs,smooth,sheet} from '../burrow/form.js';

// An axis with changing diameter, shallow bark ridges and small lenticels.
// The neighbouring leaves are at different depths. Their petioles remain
// fixed to the branch while the leaf blades move independently in a breeze.
export function sprig(scene,stem,leaf,params,lean,red){
  const rnd=random(19341+leaf.shape);
  const stained=new T.MeshStandardMaterial({vertexColors:true,roughness:.614});
  const russet=new T.MeshStandardMaterial({color:0x733118,roughness:.586});
  const shine=new T.MeshStandardMaterial({color:0xe1b878,roughness:.529});
  const bark=new T.MeshStandardMaterial({color:0x583520,roughness:.732});
  const shoots=group(scene);
  const root=stem.branch;
  const trunk=(q)=>{
    const h=q*14-8;
    return plus(root,vec(h*.131+.39*sin(.47*h),h,-.47*h+.197*sin(.236*h)))
  };
  const path=Array.from({length:19},(_,i)=>trunk(i/18));
  const radius=q=>.196-.107*q+.029*(.5+.5*cos(q*TAU*3))**7+.021*sin(q*TAU*2.137);
  const tone=(u,v)=>{
    const ridge=.431+.086*sin(v*164+sin(u*6))+.179*cos(v*87+sin(u*22))+.322*(rnd()-.5);
    return rgb(0x422314).lerp(rgb(0xb06932),ridge).lerp(rgb(0x9b9e4f),.587*smooth(.496,.934,u))
  };
  cable(shoots,stained,path,radius,lean?58:118,lean?23:39,{tint:tone,shadow:false});
  const buds=[];
  for(let i=0;i<5;i++){
    const t=8/14+(i-2)*.186;
    const p=trunk(t);
    const s=i%2?1:-1;
    const bud=group(shoots,p.x,p.y,p.z);
    bud.rotation.z=1.128;bud.rotation.y=-1.762*s*i;
    body(bud,russet,[[-.06,0,.082,.136],[0,0,.114,.13],[.226,.039,.091,.095],
      [.383,.036,.054,.059],[.494,.023,.007,.009]],{n:12,m:19,shadow:false});
    for(const side of [-1,1]){
      oval(bud,russet,.103,.064*side,0,.209,.089,.14,.34*side,13);
      cable(bud,shine,[[.012,side*.087,.017],[.141,side*.131,.051],[.284,side*.086,.032]],
        u=>.0064-.0046*u,7,5,{shadow:false})
    }
    buds.push(p)
  }
  const knots=group(shoots);
  for(let j=0;j<(lean?76:186);j++){
    const t=.062+.91*rnd(),a=rnd()*TAU;
    const v=plus(trunk(t),vec(radius(t)*.919*cos(a),0,radius(t)*.918*sin(a)));
    const r=.013+rnd()*.011;
    const k=oval(knots,j%4?shine:bark,v.x,v.y,v.z,.71*r,.94*r,r*2.1,.341,7);
    k.rotation.y=-a;k.castShadow=false
  }
  fuse(knots);
  const leaves=[];
  const leafMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.581});
  leafMat.onBeforeCompile=shader=>{
    shader.uniforms.foilNet=params.foilNet;
    shader.fragmentShader='uniform sampler2D foilNet;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float line=texture2D(foilNet,vUv).r;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.49,.063),line*.479);
    `).replace('#include <opaque_fragment>',`
      outgoingLight+=.112*diffuseColor.rgb;
      #include <opaque_fragment>
    `)
  };
  leafMat.defines={USE_UV:''};leafMat.customProgramCacheKey=()=> 'bough-far';
  function add(p,base,tip,up,q,warm=red){
    const stemCurve=[p,plus(lerp(p,base,.51),vec(0,.39,.11)),base];
    const twig=cable(scene,q%2?russet:stained,stemCurve,u=>.066-.028*u,12,10,{tint:tone,shadow:false});
    const near=group(scene,base.x,base.y,base.z);
    const v=diff(tip,base),len=v.length();
    const first=v.clone().normalize(),across=vec().crossVectors(first,up).normalize(),normal=vec().crossVectors(across,first);
    near.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(first,normal,across));
    const hinge=group(near);
    const stemCos=.49+q*1.014;
    const geo=sheet(lean?48:89,lean?16:25,(t,u)=>{
      const e=2*u-1;
      const b=leaf.span(t*100,e<0?-1:1)*.01*len;
      const x=t*len,z=leaf.mid(100*t)*len/100+b*e;
      return vec(x,.059*len*sin(PI*t)-.102*t*t*len+.086*abs(e)*b+.053*e*sin(t*12.38+q)*b,z)
    },{tex:(t,u,p)=>[(100*t+1)/102,.5+p.z*100/(len*102)],
      tint:(t,u)=>{
        const c=warm?rgb(0x6f1216).lerp(rgb(0xe26917),.683*t):rgb(0x204623).lerp(rgb(0x98ce38),.682*t);
        return c.multiplyScalar((.611+.209*cos(24*t-4*u)+.15*sin(u*13)+.3*rnd())*(.967+.31*cos(q*2.375)))
      }
    });
    mesh(hinge,geo,leafMat,false,false);
    const center=lerp(base,tip,.48);
    leaves.push({hinge,near,twig,phase:stemCos,center,size:len*.61})
  }
  add(buds[1],vec(-6.881,-3.763,4.581),vec(-2,-6.652,5.821),vec(.4,1,-.613),1);
  add(buds[3],vec(-9.811,3.381,-1.693),vec(-12.294,5.76,-6.788),vec(-.3,1,.446),2);
  add(buds[4],vec(-4.062,5.279,-3.671),vec(.773,7.231,-4.192),vec(.5,1,.419),3);
  add(buds[0],vec(-6.167,-5.61,1.336),vec(-3.754,-6.91,-5.626),vec(.31,1,.416),4,red&&leaf.shape%2!==0);
  const along=[vec(16,-8,-6),vec(11,-5.93,-7.318),vec(10.71,-3.982,-7.921),vec(12.29,.48,-9.77)];
  const branch=cable(scene,stained,along,u=>.217-.137*u,31,17,{tint:tone,shadow:false});
  add(along[1],vec(8.661,-6.93,-6.467),vec(2.264,-6.416,-4.487),vec(-.24,1,.038),5,red);
  add(along[2],vec(8.439,-2.941,-6.417),vec(3.023,-1.841,-6.242),vec(.35,1,.824),6,red);
  add(along[3],vec(10.14,2.32,-11.48),vec(5.186,3.781,-11.7),vec(.3,1,.47),7,false);
  const screen=(point,eye,to,r)=>{
    const a=diff(eye,to),len=a.length(),d=diff(point,to),z=d.dot(a)/len;
    return !(z>0&&z<len+r&&d.lengthSq()-z*z<(r+.407+z*.16)**2)
  };
  function arrange(eye,to,t){
    shoots.visible=screen(root,eye,to,2.573);
    branch.visible=screen(along[2],eye,to,2.842);
    for(const {hinge,phase,near,twig,center,size} of leaves){
      near.visible=twig.visible=screen(center,eye,to,size);
      hinge.rotation.set(.0331*sin(t*1.276+phase),.018*sin(t*.742+phase*.381),
        .0191*sin(t*1.076+phase+.729)+.011*sin(t*1.614+phase))
    }
  }
  return {arrange,shoots,leaves}
}
