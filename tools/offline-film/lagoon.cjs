'use strict';
const {T,scene}=require('./lens.cjs');
const {path,root}=require('./common.cjs');
const {waters}=require(path.join(root,'apps/tide/src/water-column.ts'));
function surface(){
  return scene(new T.PlaneGeometry(2,2),
    'void main(){gl_Position=vec4(position.xy,1.,1.);}',
    waters+`
void main(){
  vec2 uv=gl_FragCoord.xy/filmSize;
  vec3 c=volume(uv,filmTime,skyLevel);
  gl_FragColor=vec4(c,1.);
}`)
}
module.exports={surface,waters};
