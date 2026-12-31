import * as T from 'three';
import {vec,group,plus,lerp,diff,clip,sin,cos,mix,hypot,smooth,pulse,PI,TAU,abs,min,max,sqrt} from './form.js';
import {thorax,abdomen} from './plates.js';
import {head} from './face.js';
import {legs,walking} from './legs.js';
import {feelers} from './feelers.js';

export function ant(parent,m,worker=false){
  const root=group(parent);
  const trunk=group(root),chest=thorax(trunk,m,worker),tail=abdomen(trunk,m,worker),face=head(trunk,m,worker);
  const feet=legs(root,m,worker),tips=feelers(root,m);
  const skull=face.root,headMatrix=new T.Matrix4();
  const ground=()=>0;
  function pose(t,options={}){
    const {contact=0,target=vec(4,.48,-.32),side=1,at=0,walk=0,pace=1.24,stride=1.471,rest=0,weight=.88,
      pitch=0,air=.0,toeHold=null,aim=null,watch=t,still=false,step=null,gait=0,floor=ground,amplitude=1,reach=0}=options;
    const shift=sin(t*1.39+.146),count=cos(t*1.021),scout=amplitude*(cos(.83*t)*.112+sin(.527*t)*.067);
    const pulse=sin(t*1.76+.09)*.5+.5;
    const swing=step?gait:walk*sin(TAU*t*pace);
    const y0=worker?1.372:1.493;
    const incline=.018*sin(.734*t)-.048*contact+.026*walk*sin(3.2*t);
    trunk.position.set(at+.124*contact+.036*shift,y0+.017*pulse+.029*swing*swing-.061*rest+air,.034*count+.031*swing);
    trunk.rotation.set(.016*shift+side*contact*.042+.025*swing,-.025*shift-.01*count,-.01+incline,'YXZ');
    skull.rotation.set(.026*count+.026*sin(1.84*t),-scout*.7+contact*clip(-target.z*.305,-.362,.362),(worker?-.129:-.231)-.056*shift-.073*contact+.057*scout+pitch,'YXZ');
    tail.rotation.set(.028*sin(1.07*t)+.014*swing,.053*cos(.411*t)-.029*shift,.051+.026*sin(.946*t)-.037*contact-.059*rest);
    const g=clip(.717+.32*weight,.746,1.064);
    tail.scale.set(.97+.035*g,g+.0091*pulse,g+.0062*pulse);
    const meet=options.mouth;
    if(meet){
      // Angles solve the height of a particular point on the lower lip
      // rather than stretching either insect to bridge the separation.
      const lean=.018*sin(t*1.514),z=.0086*cos(1.14*t);
      trunk.rotation.set(0,z,lean,'YXZ');
      const {x,y}=skull.position,base=trunk.position.y+x*sin(lean)+y*cos(lean);
      const lip=meet.lip;
      const inc=Math.asin(clip((meet.place.y-base)/hypot(lip.x,lip.y),-.87,.87));
      const pitch=inc-Math.atan2(lip.y,lip.x)-lean;
      skull.rotation.set(0,0,pitch,'YXZ');
      const p=lip.clone().applyEuler(skull.rotation).add(skull.position).applyEuler(trunk.rotation);
      trunk.position.x=meet.place.x-p.x;
      trunk.position.z=meet.place.z-p.z
    }
    face.speak(t,meet?meet.gape:.186+.154*sin(2.016*t)+.468*contact,.454+.47*contact);
    trunk.updateMatrix();skull.updateMatrix();headMatrix.multiplyMatrices(trunk.matrix,skull.matrix);
    const limbs=feet.map(({i,j,origin,d,flex})=>{
      const phase=step?step(i,origin):walking(i,t,pace,stride),lift=phase.lift*(step?1:walk);
      const toe=step?phase.point:toeHold?toeHold(i,origin.clone()):origin.clone();
      if(!step)toe.x+=mix(at,phase.x,walk);
      toe.y+=floor(toe.x,toe.z)+.037+lift*d.lift;
      return flex(trunk.matrix,toe,lift)
    });
    const sensors=tips.map(({s,flex})=>{
      const wave=sin(1.41*watch+(s<0?.51:2.98));
      const move=sin(2.103*watch+.73*s);
      const q=contact*(s===side?1:.0);
      const y=.971+.536*wave+.323*move+.113*sin(t*4.18+s);
      const local=vec(4.41+.484*move+.157*wave+reach,y,s*(1.292+.509*cos(t*1.163+1.147*s)+.18*sin(3.07*t)));
      local.y=max(.167,local.y);
      if(still)local.lerp(vec(3.78,.39,1.307*s),.852);
      if(aim)aim(s,local,q);
      else local.lerp(target,q);
      local.x+=at;
      return flex(headMatrix,local,q,wave)
    });
    return {limbs,sensors,skull:headMatrix,trunk:trunk.matrix,
      eye:vec(.799,.089,.89).applyMatrix4(headMatrix),
      jaw:vec(1.868,-.441,.093).applyMatrix4(headMatrix),
      thorax:vec(.072,.045,.41).applyMatrix4(trunk.matrix)}
  }
  return {root,trunk,tail,skull,pose}
}
