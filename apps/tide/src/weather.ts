import {existsSync,readFileSync,writeFileSync,renameSync} from 'node:fs'
import {join} from 'node:path'
import {parseData,sceneSky,weatherUrl,type RecordSet} from './sky.ts'
const seconds=()=>Math.floor(Date.now()/1000)
export function environment(root:string,changed:()=>void){
 const file=join(root,'pudong-weather.json')
 let data:RecordSet|null=null,failed=false,delay=60000
 if(existsSync(file)){
  try{
   const {raw,fetched}=JSON.parse(readFileSync(file,'utf8'))
   if(Number.isSafeInteger(fetched)&&fetched<=seconds()+60&&seconds()-fetched<172800)data=parseData(raw,fetched)
  }catch{console.warn('Weather cache ignored')}
 }
 function current(){return sceneSky(seconds(),data,failed)}
 async function update(){
  let next=900000
  try{
   const resp=await fetch(weatherUrl,{signal:AbortSignal.timeout(12000),redirect:'error'})
   if(!resp.ok)throw Error('HTTP '+resp.status)
   const raw=await resp.json(),fetched=seconds()
   data=parseData(raw,fetched)
   failed=false;delay=60000
   try{
    writeFileSync(file+'.tmp',JSON.stringify({raw,fetched}),{mode:0o600})
    renameSync(file+'.tmp',file)
   }catch{console.warn('Weather cache write failed')}
   // Poll just after the next quarter-hour, including after startup or a retry.
   next=Math.max(60000,(900-fetched%900+25)*1000)
  }catch(error){
   failed=true;next=delay;delay=Math.min(delay*2,900000)
   console.warn('Weather unavailable, retry in',next/1000,'seconds:',error.message)
  }
  changed()
  setTimeout(update,next).unref()
 }
 const age=data?seconds()-data.weather.observed:Infinity
 if(data&&age>=0&&age<900&&seconds()-data.fetched<900){
  setTimeout(update,Math.max(1000,(925-age)*1000)).unref()
 }else void update()
 return {current}
}
