import {hatchlings,type Life} from './life.ts'

// One family is a clutch. Older saves can lack the start of incubation.
// In that case keep the album entry but don't invent a date for a film.
export function families(life:Life){
 const fish=[...life.young,...(life.archive||[])].sort((a,b)=>a.id-b.id)
 const all=new Set([...life.nests.map(n=>n.id),...fish.map(f=>f.nest)])
 return [...all].sort((a,b)=>b-a).map(id=>{
  const nest=life.nests.find(n=>n.id===id),kids=fish.filter(f=>f.nest===id)
  const pair=nest||kids[0]
  return {id,nest,kids,mother:pair.mother,father:pair.father,k:pair.k}
 })
}
export function filmOf(life:Life,id:number){
 const family=families(life).find(a=>a.id===id)
 if(!family)return null
 const {nest,kids}=family
 const f=kids[0]
 if(nest?nest.laid>life.now:!f?.laid||f.count!==kids.length)return null
 const n=nest?{...nest}:{
  id,k:f.k,x:f.x,y:f.y,mother:f.mother,father:f.father,
  laid:f.laid!,paired:f.paired,hatch:f.born,count:kids.length
 }
 const young=nest?hatchlings(life,nest):kids.map(k=>({...k}))
 const until=nest?n.hatch+12:Math.min(life.now,...young.map(y=>y.depart))
 const length=until-n.hatch>120?31:10+Math.min(12,until-n.hatch)
 return {nest:n,young,preview:!!nest,until,length}
}
export type Film=NonNullable<ReturnType<typeof filmOf>>
const unit=(x:number)=>Math.min(1,Math.max(0,x))
export function sampleFilm(f:Film,s:number){
 const {laid,hatch}=f.nest
 // The last two seconds before hatching and the first twelve seconds after
 // are shown in real time. The rest is condensed into two short sequences.
 const elapsed=Math.min(f.length,Math.max(0,s))
 const at=elapsed<8?laid+(hatch-laid-2)*elapsed/8:
  elapsed<=22?hatch+(elapsed-10):hatch+12+(f.until-hatch-12)*unit((elapsed-22)/9)
 const progress=unit((at-laid)/(hatch-laid))
 const phase=elapsed<8?(progress<.4?'卵黄初现':progress<.8?'胚胎显形':'即将破壳'):
  elapsed<10?'即将破壳':elapsed<14?'破壳而出':elapsed<=22?'初次游动':
  at>=f.young[0].mature?'长成成鱼':at>=f.young[0].grown?'幼鱼成长':'仔鱼成长'
 return {at,phase,progress,elapsed}
}
