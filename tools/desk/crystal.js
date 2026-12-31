import {T,shape} from './lathe.js';
import shine from './crystal.glsl';
const vertex=/* glsl */`
  varying vec3 N,P,local;
  void main(){
    vec4 world=modelMatrix*vec4(position,1.);
    P=world.xyz;
    N=normalize(normal*mat3(inverse(modelMatrix)));
    local=position;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`;

// Thin, clear glass. Render the inside before dust and the outside after it.
// Thicker objects like the water globe and magnifier have their own optics.
export function crystal(parent,geometry,settings={}){
  const {tint=0x87ffe8,order=228,transmission=.956,glow=0,roughness=.046}=settings;
  const shop=parent.userData.shop;
  const u={tint:{value:new T.Color(tint)},clarity:{value:transmission},gleam:{value:glow},blur:{value:roughness}};
  for(const k of [-1,1]){
    const m=shop.make(u,vertex,shine,{side:k===1?T.FrontSide:T.BackSide,defines:{SHADES:1,INNER:k===1?0:1},transparent:true,depthWrite:false});
    const s=shape(parent,geometry,m);
    s.renderOrder=k===1?order+52:order
  }
  return u
}
export function blown(parent,profile,settings){
  const points=profile.map(([r,y])=>new T.Vector2(Math.max(.0001,r),y));
  return crystal(parent,new T.LatheGeometry(points,parent.userData.shop.lean?44:86),settings)
}
