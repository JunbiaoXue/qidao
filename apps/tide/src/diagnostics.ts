import type {Playback} from './playback.ts'

// Read-only measurements stay in this tab. Issue RTT probes only while the
// details are visible. Probes include the local network and the portal proxy.
export function diagnostics(current:()=>Playback){
 const get=(id:string)=>document.getElementById(id)!
 const panel=get('linkStats') as HTMLDetailsElement,settings=get('settings')
 const set=(key:string,text:string)=>{
  const el=get('link'+key)
  if(el.textContent!==text)el.textContent=text
 }
 let nextProbe=0,request:AbortController|null=null
 const ms=(value:number)=>Math.round(value)+' 毫秒'
 async function ping(){
  const controller=new AbortController()
  request=controller
  const start=performance.now(),timer=setTimeout(()=>controller.abort(),3000)
  nextProbe=start+5000
  try{
   const r=await fetch('./ping?at='+Math.floor(start),{cache:'no-store',signal:controller.signal})
   if(request===controller)set('Rtt',r.status===204?ms(performance.now()-start):'无法测量')
  }catch{if(request===controller)set('Rtt','未响应')}
  finally{clearTimeout(timer);if(request===controller)request=null}
 }
 function update(){
  const show=!settings.hidden&&!document.hidden
  if(!show||!panel.open){
   if(request){request.abort();request=null}
   nextProbe=0
   if(!show)return
  }
  const p=current(),now=performance.now()
  const waiting=p.lastArrival<0?0:now-p.lastArrival
  set('Brief',p.lastArrival<0?'连接中':waiting>700?'等待数据':p.predicted?'预测游动':p.delay>185?'缓冲调节中':'实时播放')
  if(!panel.open)return
  set('Buffer',ms(p.delay))
  set('Max',ms(Math.max(p.longestGap,waiting)))
  set('Gaps',p.gaps+' 次')
  set('Coast',p.predictions+' 次')
  set('Stops',p.freezes+' 次')
  set('Draw',p.slowFrames+' 次')
  if(!request&&now>=nextProbe)void ping()
 }
 panel.addEventListener('toggle',update)
 document.addEventListener('visibilitychange',update)
 new MutationObserver(update).observe(settings,{attributes:true,attributeFilter:['hidden']})
 setInterval(update,1000)
}
