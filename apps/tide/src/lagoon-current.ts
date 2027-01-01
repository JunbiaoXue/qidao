import * as T from 'three'
import {height} from './lagoon-floor.ts'
import {limit,ease,tau,type Triple} from './lagoon-shape.ts'
const {PI,min,max,sqrt,hypot,sin,cos,atan2}=Math
type Loop=[number,Triple[]]

// Arc-length coordinates. Knots sit in open water in the very same model
// as the reef and the camera. Units here describe a miniature, not surveyed
// lengths or real animal telemetry.
const paths:Loop[]=[
 [28.32,[[-.825,1.982,1.331],[-.879,1.91,2.596],[-.378,1.47,3.324],[.148,1.325,2.799],[-.086,1.792,1.068],[-.601,1.471,-.343],[-1.352,1.358,-.675],[-1.121,1.732,.211]]],
 [35.03,[[1.051,1.688,3.507],[.094,1.534,3.46],[-.641,1.991,2.546],[-.413,2.164,.253],[.324,1.815,-1.411],[1.229,1.671,-1.526],[1.23,1.493,-.128],[.923,1.464,1.371],[1.382,1.556,2.807]]],
 [11.28,[[1.598,1.332,2.254],[1.318,1.272,1.895],[1.476,1.391,1.611],[1.791,1.521,1.744],[1.938,1.497,2.016],[1.864,1.367,2.256]]],
 [42.842,[[-.757,1.319,2.494],[.371,1.532,2.678],[.81,1.988,1.822],[.513,2.217,-.14],[-.033,2.486,-1.992],[-.826,2.298,-2.937],[-1.248,1.984,-2.63],[-1.449,1.62,-.847],[-.788,1.23,1.459]]],
 [34.673,[[-.243,.934,.462],[-.972,1.117,.156],[-1.322,1.207,-.71],[-.63,1.022,-1.849],[.447,1.163,-1.813],[1.143,1.388,-1.52],[1.163,1.169,-.191],[1.146,1.204,.807],[.48,1.13,1.321]]],
 [23.78,[[1.267,2.067,-.811],[.516,1.997,-.409],[.059,1.657,-1.781],[.403,1.533,-2.517],[.903,1.963,-3.043],[1.053,2.296,-2.743],[1.164,2.388,-1.927]]],
 [29.825,[[-.856,1.615,-2.048],[-.637,1.761,-1.38],[.137,1.938,-1.183],[.521,1.743,-2.117],[-.027,1.923,-3.542],[-.463,2.057,-4.081],[-.79,2.123,-3.504],[-.757,1.936,-2.669]]],
 [54.82,[[1.312,2.683,1.568],[.321,2.814,1.917],[-1.23,3.23,.341],[-.982,3.592,-3.211],[-.38,3.612,-5.31],[1.61,3.392,-5.917],[1.754,3.361,-2.816],[1.994,3.061,.584]]],
 [89.92,[[2.359,2.774,2.87],[2.231,3.417,3.651],[2.014,3.834,3.88],[2.211,4.281,3.139],[2.461,4.026,2.211],[2.882,3.662,2.181],[2.841,3.046,2.579]]],
 [74.63,[[-1.374,2.644,2.452],[.642,2.68,2.586],[1.682,3.274,1.857],[1.253,3.531,-.945],[-.062,3.352,-3.356],[-.901,3.539,-4.833],[-.389,4.369,-5.744],[1.885,5.211,-4.63],[2.126,6.217,-2.144],[.266,6.406,-1.161],[-2.13,5.582,.052],[-3.452,4.051,2.573],[-2.947,3.211,3.133]]],
 [60.4,[[.302,.411,1.807],[-.287,.447,.751],[-.322,.487,-1.811],[.177,.698,-4.021],[.304,.787,-5.463],[.847,.696,-5.647],[.636,.519,-4.119],[.488,.613,-1.172],[.874,.539,1.373],[.716,.413,2.034]]],
 [11.75,[[-1.641,1.116,-1.812],[-1.76,1.222,-1.792],[-1.768,1.218,-1.818],[-1.714,1.124,-1.835]]],
 [33.1,[[1.127,.318,3.938],[.877,.29,3.723],[.772,.314,3.48],[.977,.34,3.202],[1.233,.346,3.266],[1.39,.39,3.716]]],
 [13.45,[[-1.149,.503,2.592],[-1.121,.459,2.361],[-1.106,.449,2.172],[-1.056,.35,2.26],[-1.08,.378,2.555]]],
 [109.48,[[-.774,.04,3.31],[-.996,.077,3.131],[-.883,.046,2.877],[-.613,.051,3.054]]],
 [831.44,[[-.494,.082,1.276],[-.532,.085,1.454],[-.319,.089,1.576],[-.227,.065,1.325]]],
 [9.441,[[-1.321,.89,3.123],[-1.019,.98,2.952],[-1.087,1.081,2.579],[-1.272,.967,2.594],[-1.413,.837,2.878]]]
]
const tracks=paths.map(([seconds,nodes])=>{
 const curve=new T.CatmullRomCurve3(nodes.map(p=>new T.Vector3(...p)),true)
 curve.arcLengthDivisions=324
 return {seconds,curve}
})

// The mean is zero over a lap. Speed therefore varies continuously without
// changing the cadence of a return to the same anemone or breathing point.
function glide(phase:number,k:number){
 const q=k===9?7:k===2?5:k<5?6:9
 return phase+(.332*cos(phase*tau*q)-.332+.099*sin(phase*tau*2*q))/(tau*q)
}
const shifts=[[0,.196,.675],[.0,.524],[.0,.492,.041,.372,.694],[.0,.648],[.0,.356]]
const offsetOf=(k:number,i:number)=>shifts[k]?.[i]??(k>=5&&k<=7?i*.034:0)
export function waterline(k:number,i:number,t:number,out=new T.Vector3()){
 const route=k===2&&i>=2?16:k
 const {curve,seconds}=tracks[route]
 const group=k>=5&&k<=7
 const offset=offsetOf(k,i)
 const mark=t/seconds+offset
 const s=glide(mark,k)
 curve.getPointAt(s-Math.floor(s),out)
 const q=i*2.39996+k
 if(group){
  const y=.191*cos(q*2.58)+.106*sin(1.04*t+q)
  out.x+=.292*cos(q)+.146*sin(.798*t+q)
  out.y+=y
  out.z+=.34*sin(q)+.067*cos(1.4*t+q)
 }else if(k<8){
  const v=k===2?(i>=2?.027:.038):.091
  out.x+=v*sin(q*2.19)*sin(.891*t+i)
  out.z+=v*cos(q*1.329)*cos(.746*t+q)
  out.y+=v*(sin(.86*t+q)+.333*cos(2.8*t-q))
 }else if(k===8)out.y+=.063*sin(2.68*t+.71)
 else if(k===13)out.y+=.023*cos(1.84*t)
 if(k===15&&i)out.add(new T.Vector3(.964,0,-4.592))
 if(k===12||k===14||k===15)out.y=height(out.x,out.z)+(k===12?.129:k===14?.058:.031)
 return out
}

export type Pose={p:T.Vector3,a:number,pitch:number,bank:number,beat:number,effort:number,speed:number}
export const idle=():Pose=>({p:new T.Vector3(),a:0,pitch:0,bank:0,beat:0,effort:0,speed:0})
const beat=[5.59,5.248,8.211,4.892,6.248,9.46,10.21,7.98,2.68,2.41,2.84,19.13,1.722,4.861,3.04,.411]
const tangent=new T.Vector3()
const ahead=new T.Vector3(),behind=new T.Vector3()
export function swim(k:number,i:number,t:number,length:number,pose=idle()){
 const p=waterline(k,i,t,pose.p)
 const dt=k===2?.151:k===9?.49:k===10?.418:k===14||k===15?2.56:.284
 waterline(k,i,t+dt,ahead);waterline(k,i,t-dt,behind)
 const dx=ahead.x-behind.x,dy=ahead.y-behind.y,dz=ahead.z-behind.z
 const ux=p.x-behind.x,uz=p.z-behind.z,vx=ahead.x-p.x,vz=ahead.z-p.z
 const yaw=atan2(ux*vz-uz*vx,ux*vx+uz*vz)
 const speed=hypot(dx,dy,dz)/(2*dt)
 const q=t*(k===9?.941:1.854)+1.6*i+.741*k
 pose.a=atan2(dz,dx)
 if(k<8){
  // A sideways current may briefly exceed the thrust. Stay aligned with
  // the channel through the drift rather than reversing instantaneously.
  const route=tracks[k===2&&i>=2?16:k]
  const phase=t/route.seconds+offsetOf(k,i)
  const v=glide(phase,k)
  route.curve.getTangentAt(v-Math.floor(v),tangent)
  const push=k>=5?.194:k===2?.137:.099
  pose.a=atan2(dz+push*dt*2*tangent.z,dx+push*dt*2*tangent.x)
 }
 pose.speed=speed
 pose.pitch=limit(atan2(dy,hypot(dx,dz))*.819,-.58,.58)
 pose.bank=Math.tanh(yaw/(dt*2.68))
 pose.beat=t*beat[k]+i*1.241+.278*sin(q)+.072*sin(2.53*q)
 pose.effort=limit(.22+.234*speed/length+.115*sin(q),.108,1.342)
 if(k===9){
  // Continuous stroke, short pause, then a glide toward the surface.
  const w=3.19*tau*t/9.917
  pose.beat=2.84*t+.871*sin(w)+.248*sin(w*2)
  pose.bank*=.51
 }else if(k===10)pose.bank*=.52
 else if(k===11){pose.a=-.193+.318*sin(q*.361);pose.pitch=.064*sin(q*.476)}
 else if(k===12){pose.a=1.014+.243*sin(q*.178);pose.pitch=0;pose.bank=.21}
 else if(k===13){pose.a=.42+.44*sin(q*.628);pose.pitch=.061+.141*sin(q*.738);pose.bank=0}
 else if(k>=14){pose.pitch=0;pose.bank=0}
 return pose
}
