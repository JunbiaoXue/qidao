import * as T from 'three'
import {chooseRate,defaultRate} from './playback.ts'
import {population} from './feeding.ts'
import {clockCN,sceneSky} from './sky.ts'
const $=(id:string)=>document.getElementById(id)!
const limits=[691200,1179648,2073600]
const names=['晴昼','落日','月夜','晨曦']
const store='tide-012-'
function read(k,d){
 try{return Number(localStorage.getItem(store+k)??d)}catch{return d}
}
function save(k,v){try{localStorage.setItem(store+k,String(v))}catch{}}
let timer
export function note(message='',delay=2400){
 clearTimeout(timer)
 $('notice').textContent=message;$('notice').hidden=!message
 if(delay)timer=setTimeout(()=>{$('notice').hidden=true},delay)
}
export const skyMix={value:new T.Vector4(1,0,0,0)},glow={value:0},focus={value:0}
let sky=read('pudong',-1),tier=read('quality',1),sound=false,audio:HTMLAudioElement
if(![0,1,2].includes(tier))tier=1
if(![-1,0,1,2,3].includes(sky))sky=-1
const targets=defaultRate.map((fps,i)=>chooseRate(i,read('fps-'+i,fps)))
let tapSound=read('knock',1)!==0
export const detail=()=>tier,hearTap=()=>tapSound
let adaptive=read('adaptive',1)!==0,stepDown=0,samples=0,startAt=0,slow=0,fast=0
export const renderLevel=()=>Math.max(0,tier-(stepDown>0?1:0))
export const renderScale=()=>[1,.85,.72][stepDown]
export function resetLoad(){
 stepDown=samples=startAt=slow=fast=0
 $('perf').textContent='正在测量帧率…'
}
export function monitorLoad(now:number){
 if(!startAt){startAt=now;return false}
 samples++
 const elapsed=now-startAt
 if(elapsed<4000)return false
 const fps=samples*1000/elapsed
 startAt=now;samples=0
 if(!adaptive){
  $('perf').textContent='当前 '+Math.round(fps)+' 帧/秒'
  return false
 }
 slow=fps<rate()*.92?slow+1:0
 fast=fps>rate()*.97?fast+1:0
 const before=stepDown
 if((slow>=2||fps<rate()*.79)&&stepDown<2)stepDown++
 if(fast>=12&&stepDown>0)stepDown--
 $('perf').textContent='当前 '+Math.round(fps)+' 帧/秒 · 分辨率 '+Math.round(renderScale()*100)+'%'
 if(before===stepDown)return false
 slow=fast=0
 return true
}
export const conditions={value:new T.Vector4()},sunArc={value:new T.Vector2(.5,1)}
export const rate=()=>targets[tier],sizeLimit=()=>limits[tier],eco=()=>tier===0
export function pop(open=false){
 $('settings').hidden=!open
 $('tune').setAttribute('aria-expanded',String(open))
}
export async function ambience(on){
 if(!on){audio?.pause();return}
 if(!sound)return
 audio??=new Audio('lagoon.mp3')
 audio.loop=true;audio.volume=.42
 try{await audio.play()}catch(e){
  if(!document.hidden&&sound){sound=false;$('sound').setAttribute('aria-checked','false');note('声音未能播放，请重新开启')}
 }
}
export function initialize(changed,wake,reset){
 function paint(){
  $('auto').setAttribute('aria-pressed',String(sky===-1))
  document.querySelectorAll<HTMLButtonElement>('[data-sky]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.sky===sky)))
  document.querySelectorAll<HTMLButtonElement>('[data-quality]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.quality===tier)))
  document.querySelectorAll<HTMLButtonElement>('[data-fps]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.fps===rate())))
  $('budget').textContent=population[tier]+' 常住 · 最多 '+[2,6,12][tier]+' 尾子代'
 }
 function choose(v){sky=v;save('pudong',v);paint();describe();wake()}
 $('auto').onclick=()=>choose(-1)
 for(const el of document.querySelectorAll<HTMLButtonElement>('[data-sky]'))el.onclick=()=>choose(+el.dataset.sky)
 for(const el of document.querySelectorAll<HTMLButtonElement>('[data-quality]'))el.onclick=()=>{
  tier=+el.dataset.quality;resetLoad();save('quality',tier);paint();changed();wake()
 }
 for(const el of document.querySelectorAll<HTMLButtonElement>('[data-fps]'))el.onclick=()=>{
  targets[tier]=chooseRate(tier,Number(el.dataset.fps))
  save('fps-'+tier,targets[tier]);resetLoad();paint();changed(false);wake()
 }
 $('adaptive').setAttribute('aria-checked',String(adaptive))
 $('adaptive').onclick=()=>{adaptive=!adaptive;save('adaptive',Number(adaptive));$('adaptive').setAttribute('aria-checked',String(adaptive));resetLoad();changed(false);wake()}
 $('knock').setAttribute('aria-checked',String(tapSound))
 $('knock').onclick=()=>{tapSound=!tapSound;save('knock',Number(tapSound));$('knock').setAttribute('aria-checked',String(tapSound));wake()}
 $('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-checked',String(sound));ambience(sound);wake()}
 $('tune').onclick=()=>{reset();pop($('settings').hidden);wake()}
 paint()
}
const temp=new T.Vector4(),water=new T.Vector4(),arc=new T.Vector2()
let initialized=false
let climate=sceneSky(Date.now()/1000,null),stamp=performance.now()
export function updateSky(info){
 if(!info)return
 climate=info;stamp=performance.now();describe()
}
function describe(){
 const {location,rise,set,weather:w,status,stage,estimated}=climate
 const cached=status==='cached'
 const label=sky<0?(w?(cached?'缓存 · ':'')+w.name+' '+Math.round(w.temp)+'°':stage):names[sky]
 $('dayName').textContent=label
 $('skyIcon').setAttribute('href',sky<0&&w&&(w.code>=51)?'#rainIcon':sky===2||(sky===-1&&stage==='夜间')?'#moonIcon':sky<0&&w&&w.cloud>=35?'#cloudIcon':'#sunIcon')
 $('city').textContent=location
 $('wx').textContent=w?w.name+'  '+w.temp.toFixed(1)+' °C':'天气暂不可用'
 $('meteo').textContent=w?'云量 '+Math.round(w.cloud)+'%  ·  风速 '+w.wind.toFixed(1)+' m/s  ·  '+clockCN(w.observed)+(cached?' 缓存':' 数据'):'继续按上海时间切换光影'
 $('dawn').textContent=(estimated?'约 ':'')+clockCN(rise)
 $('dusk').textContent=(estimated?'约 ':'')+clockCN(set)
 $('auto').textContent=sky<0?'同步浦东 · '+stage:'恢复浦东实景'
 $('wxPanel').classList.toggle('manual',sky>=0)
 renderTime()
}
function renderTime(){
 const time=clockCN(climate.now+(performance.now()-stamp)*.001)
 if($('localTime').textContent!==time)$('localTime').textContent=time
}
export function lighting(dt,light,zoom){
 if(!$('settings').hidden)renderTime()
 const {mix,cloud,rain,wind,fog,x,height}=climate
 if(sky<0){
  temp.fromArray(mix);water.set(cloud,rain,wind,fog);arc.set(x,height)
 }else{
  temp.set(0,0,0,0).setComponent(sky,1)
  water.set(0,0,0,0);arc.set(.5,1)
 }
 const f=initialized?1-Math.exp(-dt*1.65):1
 skyMix.value.lerp(temp,f);conditions.value.lerp(water,f);sunArc.value.lerp(arc,f)
 initialized=true
 const v=conditions.value,{y,z,w}=skyMix.value
 glow.value=z
 light.value=1-.082*y-.328*z-.031*w-(.073*v.x+.039*v.y+.03*v.w)*(1-.55*z)
 focus.value=Math.max(0,Math.log2(zoom)*.82)
}
