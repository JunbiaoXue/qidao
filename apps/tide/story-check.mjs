import {strict as assert} from 'node:assert'
import {create,restore,evolve} from './src/world.ts'
import {families,filmOf,sampleFilm} from './src/story.ts'
const w=create(),l=w.life
const [n]=l.nests
function to(t){w.eco.lastUpdate=t;evolve(w)}
assert.equal(filmOf(l,n.id),null)
to(n.laid)
const snapshot=structuredClone(w)
const reel=filmOf(l,n.id)
assert(reel.preview)
assert.equal(reel.length,22)
assert.equal(sampleFilm(reel,-1).at,n.laid)
assert.equal(sampleFilm(reel,8).at,n.hatch-2)
assert.equal(sampleFilm(reel,10).at,n.hatch)
assert.equal(sampleFilm(reel,50).at,n.hatch+12)
for(let i=0;i<1320;i++)assert(sampleFilm(reel,(i+1)/60).at>sampleFilm(reel,i/60).at)
assert.deepEqual(w,snapshot)
to(n.hatch+22)
assert.deepEqual(l.young.filter(f=>f.nest===n.id),reel.young)
const replay=filmOf(l,n.id)
assert(!replay.preview)
assert.deepEqual(replay.young,reel.young)
const f=reel.young[0]
w.names[f.id]='小满'
to(f.depart+86400*2)
const back=restore(structuredClone(w))
const film=filmOf(back.life,n.id)
assert.equal(film.length,31)
assert.equal(sampleFilm(film,31).at,Math.min(...film.young.map(k=>k.depart)))
assert.equal(families(back.life).find(a=>a.id===n.id).kids[0].name,'小满')
assert.equal(filmOf(back.life,-1),null)
delete back.life.archive.find(a=>a.id===f.id).laid
assert.equal(filmOf(back.life,n.id),null)
console.log('Preview matches hatch, no simulation writes, clock seeking, archived family and missing history OK')
