// A short fingertip impact excites damped modes of the water-filled pane.
// Synthesis starts only on the initiating viewer's gesture, independent of ambient playback.
let ctx:AudioContext|null=null
export function knock(pan:number){
 try{
  ctx??=new AudioContext()
  if(ctx.state==='suspended')void ctx.resume().catch(()=>{})
  const player=ctx.createBufferSource(),hz=ctx.sampleRate
  const buf=ctx.createBuffer(1,Math.ceil(hz*.32),hz)
  const channel=buf.getChannelData(0)
  const tilt=1+Math.random()*.036-.018
  let last=0
  for(let i=0;i<channel.length;i++){
   const t=i/hz,a=t*6.2831853*tilt,r=Math.random()*2-1
   const rim=.29*Math.sin(a*932)*Math.exp(-26*t)+.104*Math.sin(a*1666)*Math.exp(-36*t)+.045*Math.sin(a*2827)*Math.exp(-59*t)
   const body=.183*Math.sin(a*294)*Math.exp(-45*t)+.177*Math.sin(a*513)*Math.exp(-25*t)
   channel[i]=(rim+body+.124*(r-last)*Math.exp(-325*t))*Math.min(1,t*2900)
   last=r
  }
  player.buffer=buf
  if(ctx.createStereoPanner){
   const out=ctx.createStereoPanner()
   out.pan.value=Math.max(-.67,Math.min(.67,pan))
   player.connect(out);out.connect(ctx.destination)
  }else player.connect(ctx.destination)
  player.start()
  return true
 }catch{return false}
}
