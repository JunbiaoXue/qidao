import {updateEco,wasteEco} from './ecology.ts'
import {sceneSky} from './sky.ts'
// Run on the viewer's device. Both copies share the same daylight schedule.
export function compareWater(seed:any,mode:string){
 const experiment=()=>{
  const {eco,animals}=structuredClone(seed)
  return {version:5,tick:0,animals,eco,life:{young:eco.life.young}}
 }
 const a=experiment(),b=experiment(),rows=[]
 if(mode==='grass')b.eco.habitat.grass*=.4
 const measure=e=>[e.quality,e.oxygen,e.waste,e.phyto,e.web.refuge,e.web.forage,e.web.captures-a0]
 const a0=a.eco.web.captures
 for(let t=0;t<=864;t++){
  if(t%36===0)rows.push({t:t/12,a:measure(a.eco),b:measure(b.eco)})
  if(t===864)break
  const sky=sceneSky(a.eco.lastUpdate+150,null)
  if(mode==='waste'&&t%288===0)wasteEco(b,24)
  updateEco(a,sky,300)
  updateEco(b,mode==='cloud'?{...sky,cloud:1}:sky,300)
 }
 return rows
}
