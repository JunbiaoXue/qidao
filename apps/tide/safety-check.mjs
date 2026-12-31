import {vault} from './src/safety.ts'
import {create,step} from './src/world.ts'
import {join} from 'node:path'
import {mkdtempSync,readFileSync,writeFileSync,readdirSync,rmSync} from 'node:fs'
import assert from 'node:assert/strict'
const folder=mkdtempSync('/tmp/tide-safety-')
const reef=join(folder,'reef.json'),history=join(folder,'history')
const read=path=>JSON.parse(readFileSync(path,'utf8'))
const now=Date.parse('2026-12-29T23:40:00+08:00')
try{
 const store=vault(folder),w=create()
 assert.equal(store.read(),null)
 assert(store.write(w,false,now))
 assert.equal(store.snapshots,2)
 assert(readdirSync(history).includes('hour-2026-12-29-23.json'))
 for(let h=1;h<24*10;h++){
  step(w)
  assert(store.write(w,false,now+h*3600000))
 }
 assert.equal(store.snapshots,31)
 const files=readdirSync(history)
 assert.equal(files.filter(f=>f.startsWith('hour')).length,24)
 assert.equal(files.filter(f=>f.startsWith('day')).length,7)
 const broken=structuredClone(w)
 broken.life.fish[5].genes.hue=2
 assert.throws(()=>store.write(broken,false,now))
 assert.deepEqual(store.read().world,w)
 const backup=read(reef+'.bak')
 writeFileSync(reef,'{')
 const recovery=store.read()
 assert(recovery.recovered)
 assert.deepEqual(recovery.world,backup)
 assert(store.write(recovery.world,true,now+24*10*3600000))
 assert.deepEqual(read(reef+'.bak'),backup)
 writeFileSync(reef,'{');writeFileSync(reef+'.bak','{')
 const copy=store.read()
 assert(copy.recovered&&copy.source.includes('/history/'))
 assert.deepEqual(copy.world,backup)
 rmSync(history,{recursive:true})
 assert.throws(()=>store.read(),/No usable/)
 assert.equal(readFileSync(reef,'utf8'),'{')
 console.log('Validated atomic saves, rejected corrupt traits, Shanghai rotation 24+7 and recovery from both levels')
}finally{rmSync(folder,{recursive:true,force:true})}
