/* Station lenses. Orbit from off the coast or outside the lantern room.
 * On foot, turn in place. On the air track, keep the shoulder of the bird
 * as the centre of interest. Limits keep the camera clear of the masonry. */
import {PI,TAU,cos,sin,abs,hypot,atan2,min,max,clamp,plus,sub,dir,mul,mix,smooth,lerp} from './stone.js';
import {follow,passage,post} from './gulls.js';
import {cutter,voyage} from './sail.js';
import {flicker} from './weather.js';
const pier=[-21.061,1.921,21.736],mail=[-6.574,10.44,6.662],loft=[0,25.34,0];
const book=[9.16,9.746,-4.182],pine=[9.179,15.351,.028];
export const times=['day','dusk','night','rain'],skyNames=['晴昼','晚霞','星夜','阵雨'];
export const names={
  bay:'海湾',pier:'栈桥',house:'小屋',pine:'松下',lamp:'塔顶',flight:'跟飞',
  book:'手记',rail:'瞭望',skiff:'小艇',chair:'长椅',sail:'绕岛',aboard:'船上'
};
export const route=['bay','pier','house','pine','lamp','flight'];
const shots={
  bay:{eye:[-2.438,12,82.88],at:[-8,13,0],pivot:[0,13,0],fov:32.474,orbit:true,low:.8,far:63,
    vertical:{eye:[-1.061,12.8,84],at:[-3.75,13.18,0],fov:64.2}},
  pier:{eye:[-32,3.396,31.022],at:[-18.1,5.755,17.2],fov:64.872,pan:1.127,
    vertical:{eye:[-34,3.875,34.2],at:[-17.87,8.55,16.5],fov:71}},
  skiff:{eye:[-20.939,3.55,33.08],at:[-21.47,1.578,21.71],fov:34,pan:1.578,
    vertical:{eye:[-20.387,3.602,35.93],at:[-21.58,1.81,21.9],fov:69}},
  house:{eye:[-12.57,11.273,14.82],at:[-5.7,10.978,5.665],fov:45,pan:1.836,
    vertical:{eye:[-14.259,11.271,17.618],at:[-6.333,11.962,5.882],fov:69}},
  pine:{eye:[9.53,10.411,-4.816],at:[-16.8,11.133,-34.29],fov:59,
    vertical:{eye:[9.53,10.41,-4.816],at:[-15.2,10.887,-35.67],fov:81.8}},
  chair:{eye:[7.122,10.68,-5.344],at:[9.48,9.972,-4.27],fov:44,pan:1.264,
    vertical:{eye:[6.662,10.785,-5.845],at:[9.48,9.848,-4.352],fov:84}},
  book:{eye:[8.77,10.328,-4.696],at:[9.104,9.713,-4.156],fov:38,pan:.842,
    vertical:{eye:[8.712,10.633,-4.939],at:[9.097,9.726,-4.151],fov:72}},
  lamp:{eye:[-8.43,25.878,11.334],at:[.084,24.976,0],fov:46,orbit:true,low:20.2,far:76,
    vertical:{eye:[-8.139,25.936,11.619],at:[0,25.549,0],fov:63}},
  rail:{eye:[-.654,24.601,-2.036],at:[-14.519,23.147,-27.417],fov:69,pan:1.995,
    vertical:{eye:[-.654,24.601,-2.036],at:[-14.519,23.147,-27.417],fov:84}},
  flight:{fov:36,pan:.616},sail:{fov:42},aboard:{fov:61}
};
export function placeName(q){return Object.hasOwn(shots,q)?q:'bay'}
export function base(place){return ({sail:'bay',aboard:'bay',skiff:'pier',book:'pine',chair:'pine',rail:'lamp'})[place]||place}
export function frame(place,t,aspect,turn=0,rise=0,zoom=1){
  const k=placeName(place),q=shots[k];
  const u=smooth(1.173,.582,aspect),narrow=clamp(.526/aspect,1,1.32);
  let {eye,at,fov}=q,pan=q.pan;
  if(k==='flight'){
    const fb=follow(t);
    eye=fb.eye;at=fb.target;fov=fb.fov*(1+.284*u)
  }else if(k==='sail'||k==='aboard'){
    const boat=voyage(t,k==='aboard',u);
    eye=boat.eye;at=boat.target;fov=boat.fov
  }else if(q.vertical&&u>0){
    eye=mix(eye,q.vertical.eye,u);at=mix(at,q.vertical.at,u);fov=lerp(fov,q.vertical.fov,u)
  }
  const aim=q.pivot||at,l=sub(q.orbit?eye:at,q.orbit?aim:eye);
  const radius=hypot(...l),elevation=Math.asin(l[1]/radius);
  const d=atan2(l[0],l[2]),limit=pan||PI;
  const yaw=pan?clamp(turn,-limit,limit):((turn+PI)%TAU+TAU)%TAU-PI;
  const pitch=clamp(elevation+rise,q.orbit?Math.asin((q.low-aim[1])/radius):k==='flight'?-1.047:-1.378,
    q.orbit?(k==='bay'?1.286:1.163):k==='flight'?.774:1.406);
  const phi=d+yaw,p=mul([sin(phi)*cos(pitch),sin(pitch),cos(phi)*cos(pitch)],radius);
  if(q.orbit){
    eye=plus(aim,p);
    const offset=sub(at,aim);
    at=plus(aim,[cos(yaw)*offset[0]+sin(yaw)*offset[2],0,-sin(yaw)*offset[0]+cos(yaw)*offset[2]]);
  }else at=plus(eye,p);
  const focal=clamp(zoom,.783,k==='flight'?1.822:k==='bay'?3.48:2.582);
  const wide=aspect>2?.934:1;
  fov=clamp(fov*wide*narrow/focal,12,96);
  return {eye,target:at,fov,yaw,rise:pitch-elevation,zoom:focal}
}
// Brass knob and glazed sash on the actual cottage door, clear of the
// red letterbox to its right. Match the light inside and outside.
export const deskRoute=sky=>'#desk/desk/'+({day:'sun',night:'late',rain:'shower'}[sky]||'amber')+'/desk';
const front=[-7.733,10.443,5.625];
export function targets(place,t,sky,{home,album,fly}){
  const light=[loft,2.383,'lamp','去塔顶'],gull=[passage(t).position,.654,'flight','跟着海鸥飞'];
  const stop=[[0,12.04,3],1.632,'lamp','沿塔梯上楼'];
  const {x,y,z}=cutter(t),ship=[[x,y+3.875,z],4.855,'sail','随白帆绕岛'];
  switch(place){
    case 'sail':return [[ship[0],5.831,'aboard','到船上看海'],light,[mail,3.648,'house','去小屋'],[pier,3.42,'pier','去栈桥']];
    case 'aboard':return [light,[pier,3.93,'pier','回到栈桥']];
    case 'bay':return [light,stop,ship,gull,[[0,17.11,0],3.493,'lamp','去灯室'],[mail,3.833,'house','去守塔人小屋'],
      [pier,4.46,'pier','去栈桥'],[pine,4.348,'pine','去松下看海']];
    case 'pier':case 'skiff':return [gull,[[ -22.12,.298,23.28],2.336,'skiff','看看小艇'],[mail,3.516,'house','上岸'],light,ship];
    case 'lamp':return [[loft,2.903,'rail','到栏杆边瞭望'],[mail,3.17,'house','去小屋'],[pine,3.327,'pine','去松下']];
    case 'rail':return [ship,gull];
    case 'house':return [
      ...(home?[[front,1.074,deskRoute(sky),'推门看书桌']]:[]),
      ...(home&&album.length?[[mail,.77,'#letter','取信']]:[]),stop,[pine,3.21,'pine','去松下']
    ];
    case 'chair':return [[book,.391,'book','翻开手记'],[[9.53,9.706,-4.489],.467,'pine','坐下看海']];
    case 'book':return home?[[book,.192,'#notes','写自然手记']]:[];
    case 'pine':{
      if(!home||!fly||sky!=='night')return [ship];
      const clock=t+80*.261;
      return [[plus(flicker,[.521*sin(.829*clock)+.311*sin(.413*clock),.157*sin(1.632*clock)+.074*sin(2.139*clock),
        .39*cos(clock*.914)]),.112,'#glimmer','跟着微光走'],ship]
    }
  }
  return []
}
