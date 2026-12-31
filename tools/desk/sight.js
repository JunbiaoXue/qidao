import {T,shape,PI} from './lathe.js';
import glass from './sight.glsl';

// A demonstration painted into the eyepiece; no request to the simulation
// and no live measurements inferred from these images.
const vertex=/* glsl */`
  varying vec2 field;
  varying vec3 p,axis;
  void main(){
    field=uv*2.-1.;
    axis=normalize(mat3(modelMatrix)*vec3(0.,0.,1.));
    vec4 w=modelMatrix*vec4(position,1.);
    p=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
export function ocular(parent,r){
  const u={lens:{value:0},rise:{value:0}};
  const view=parent.userData.shop.make(u,vertex,glass,{side:T.FrontSide,defines:{SHADES:1}});
  shape(parent,new T.CircleGeometry(r,87),view,0,.002,0,[-PI/2,0,0]);
  return (t,lens,raise)=>{
    u.lens.value=lens;u.rise.value=raise
  }
}
