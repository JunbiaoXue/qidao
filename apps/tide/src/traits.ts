import type {Life} from './life.ts'
import type {Eco} from './ecology.ts'

// Display traits for the simulated reef. All choices are indexed by the
// lifelong fish ID, never the array slot, wall clock, viewer or draw order.
// A hatch preview and a replay therefore see the same child as the tank.
const fields=['hue','density','build','bold','curiosity','activity','aggression'] as const
type Trait=typeof fields[number]
export type Genes=Record<Trait,number>&{rare:boolean}
type Personality=Pick<Genes,'bold'|'curiosity'|'activity'|'aggression'>
const unit=(x:number)=>Math.max(0,Math.min(1,x))
const valid=(x:number)=>Number.isFinite(x)&&x>=0&&x<=1
export function validGenes(g:unknown):g is Genes{
 if(!g||typeof g!=='object'||Array.isArray(g)||Object.keys(g).length!==fields.length+1)return false
 const a=g as Genes
 return typeof a.rare==='boolean'&&fields.every(k=>valid(a[k]))
}
function samples(id:number){
 // Small seeded generator. Each fish owns a separate sequence so adding or
 // removing a sibling never changes the appearance of an existing fish.
 let state=(Math.imul(id,0x9e3779b1)^0x72656566)>>>0
 return ()=>{
  state=(Math.imul(1664525,state)+1013904223)>>>0
  return state/4294967296
 }
}
export function founderGenes(id:number,marking:number,p?:Personality):Genes{
 const roll=samples(id)
 // Preserve a resident's old personality exactly during migration.
 return {
  hue:.075+.85*roll(),density:.55*marking+.45*roll(),build:.06+.88*roll(),
  rare:roll()<.0125,
  bold:p?.bold??.12+.81*roll(),curiosity:p?.curiosity??.1+.84*roll(),
  activity:p?.activity??.2+.75*roll(),aggression:p?.aggression??.06+.78*roll()
 }
}
export function inheritGenes(id:number,mother:Genes,father:Genes):Genes{
 const roll=samples(id)
 const child={} as Genes
 for(const key of fields){
  // Every trait gets a distinct split and an independent small deviation.
  // Occasional larger shifts keep generations from converging to one colour.
  const share=.18+.64*roll()
  const centre=share*mother[key]+(1-share)*father[key]
  const deviation=(roll()+roll()-1)*(roll()<.075?.32:.105)
  child[key]=unit(centre+deviation)
 }
 child.rare=roll()<[.0125,.27,.61][Number(mother.rare)+Number(father.rare)]
 return child
}
export function expressGenes(p:Personality,g:Genes){
 p.bold=g.bold;p.curiosity=g.curiosity;p.activity=g.activity;p.aggression=g.aggression
}
export function describeGenes(g?:Genes){
 if(!g)return ''
 return [
  g.rare?'珍珠异色':g.hue<.36?'冷色调':g.hue>.64?'暖色调':'自然色',
  g.density<.36?'疏纹':g.density>.64?'密纹':'中纹',
  g.build<.36?'修长':g.build>.64?'圆润':'匀称'
 ].join(' · ')
}
export function geneHighlights(g?:Genes,mother?:Genes,father?:Genes){
 if(!g||!mother||!father)return ''
 const notes:string[]=[]
 if(g.rare)notes.push(mother.rare||father.rare?'与亲鱼同为珍珠异色':'出现双亲未显现的珍珠异色')
 const labels=['体色','花纹','体型','胆量','好奇心','活跃度','领地性']
 const comparisons=fields.map((key,i)=>{
  const m=Math.abs(g[key]-mother[key]),f=Math.abs(g[key]-father[key])
  const beyond=g[key]>Math.max(mother[key],father[key])+.085||g[key]<Math.min(mother[key],father[key])-.085
  return {score:beyond?1+Math.min(m,f):Math.abs(m-f),text:labels[i]+(beyond?'超出双亲范围':m<f?'更像母鱼':'更像父鱼')}
 })
 for(const {score,text} of comparisons.sort((a,b)=>b.score-a.score)){
  if(notes.length>=2||score<.055)break
  notes.push(text)
 }
 return notes.join('，')||'各项特征接近双亲'
}

type Entry={marking:number,genes?:Genes}
type RecordSet={copies:Entry[],actor?:Personality,parents?:[number,number]}
const matches=(g:Genes,h:Genes)=>g.rare===h.rare&&fields.every(key=>g[key]===h[key])

// A portrait, a resident, an offshore record and a child's parent snapshot may
// all refer to the same individual. Resolve by lifetime ID and ancestry, not
// array order. This also handles old albums whose earlier nests have expired.
export function migrateGenes(life:Life&{heredity?:number},eco:Eco){
 const old=life.heredity===undefined
 if(!old&&life.heredity!==1)throw Error('invalid heredity version')
 const entries=new Map<number,RecordSet>()
 function add(id:number,entry:Entry){
  if(!Number.isSafeInteger(id)||!entry||!valid(entry.marking))throw Error('invalid inherited identity')
  const found:RecordSet=entries.get(id)??{copies:[]}
  if(found.copies.length&&found.copies[0].marking!==entry.marking)throw Error('conflicting inherited pattern')
  if(old?entry.genes!==undefined:!validGenes(entry.genes))throw Error('invalid inherited traits')
  found.copies.push(entry)
  entries.set(id,found)
  return found
 }
 for(const [slot,p] of Object.entries(life.fish)){
  const actor=eco.fish[+slot]
  if(!actor)throw Error('missing resident phenotype')
  add(p.uid,p).actor=actor
 }
 for(const item of [...life.succession.outer,...life.succession.log])add(item.uid,item)
 for(const n of [...life.nests,...life.young,...life.archive]){
  const {mother,father}=n.kin
  add(mother.uid,mother);add(father.uid,father)
  if(!('hatch' in n))add(n.id,n).parents=[mother.uid,father.uid]
 }
 const cache=new Map<number,Genes>(),visiting=new Set<number>()
 function resolve(id:number):Genes{
  const hit=cache.get(id)
  if(hit)return hit
  if(visiting.has(id))throw Error('circular inherited traits')
  visiting.add(id)
  const {copies,actor,parents}=entries.get(id)!
  const first=copies[0]
  const g=parents?inheritGenes(id,resolve(parents[0]),resolve(parents[1])):
    old?founderGenes(id,first.marking,actor):first.genes!
  if(!validGenes(g)||!old&&copies.some(item=>!matches(g,item.genes!)))throw Error('conflicting inherited traits')
  if(actor&&!old&&(actor.bold!==g.bold||actor.curiosity!==g.curiosity||
    actor.activity!==g.activity||actor.aggression!==g.aggression))throw Error('inconsistent resident phenotype')
  cache.set(id,g);visiting.delete(id)
  return g
 }
 for(const id of entries.keys())resolve(id)
 if(old){
  for(const [id,{copies,actor}] of entries){
   const g=cache.get(id)!
   for(const item of copies)item.genes={...g}
   if(actor)expressGenes(actor,g)
  }
  life.heredity=1
 }
 return life
}
