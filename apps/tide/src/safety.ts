import {existsSync,readFileSync,writeFileSync,renameSync,readdirSync,unlinkSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {restore,type World} from './world.ts'

const stamp=(ms:number)=>new Date(ms+28800000).toISOString()
const intervalPattern=/^(?:day-\d{4}-\d\d-\d\d|hour-\d{4}-\d\d-\d\d-\d\d)\.json$/
function replace(file:string,body:string){
 writeFileSync(file+'.tmp',body,{mode:0o600,flush:true})
 renameSync(file+'.tmp',file)
}
export function vault(root:string){
 const file=join(root,'reef.json'),previous=file+'.bak',folder=join(root,'history')
 const names=()=>existsSync(folder)?readdirSync(folder).filter(n=>intervalPattern.test(n)).sort().reverse():[]
 function read(){
  let failed=false
  // Try primary and previous before walking the rotating snapshots. A valid
  // primary always wins, even if a manual restore deliberately moved time back.
  const label=(s:string)=>s.startsWith('day-')?s.slice(4,14)+'-00':s.slice(5,18)
  const order=names().sort((a,b)=>label(b).localeCompare(label(a)))
  for(const source of [file,previous,...order.map(n=>join(folder,n))]){
   if(!existsSync(source))continue
   try{
    const raw=JSON.parse(readFileSync(source,'utf8'))
    const converted=raw.version!==5||!raw.life?.archive||!raw.eco?.habitat||!raw.social||!raw.life?.succession||!raw.life?.heredity||!raw.eco?.web
    const world=restore(raw)
    return {world,converted,recovered:source!==file,source}
   }catch(e){failed=true;console.error('Could not load snapshot',source,e.message)}
  }
  if(failed)throw Error('No usable Tide snapshot')
  return null
 }
 let lastHour='',lastDay='',snapshots=0
 function write(world:World,recovered:boolean,ms=Date.now()){
  const text=JSON.stringify(world)
  // Validate exactly what a restart will see before rotating the good copy.
  restore(JSON.parse(text))
  if(existsSync(file)&&!recovered){
   const old=readFileSync(file,'utf8')
   let good=true
   try{restore(JSON.parse(old))}catch{good=false}
   if(good)replace(previous,old)
  }
  replace(file,text)
  const now=stamp(ms),date=now.slice(0,10),hour=date+'-'+now.slice(11,13)
  if(lastHour===hour&&lastDay===date)return true
  try{
   mkdirSync(folder,{recursive:true,mode:0o700})
   for(const name of ['hour-'+hour+'.json','day-'+date+'.json']){
    const dst=join(folder,name)
    if(!existsSync(dst))replace(dst,text)
   }
   const all=names()
   let hourly=0,daily=0
   for(const name of all){
    if(name.startsWith('hour-')?++hourly>24:++daily>7)unlinkSync(join(folder,name))
   }
   lastHour=hour;lastDay=date;snapshots=Math.min(24,hourly)+Math.min(7,daily)
   return true
  }catch(e){console.error('Archive failed',e.message);return false}
 }
 return {read,write,get snapshots(){return snapshots}}
}
