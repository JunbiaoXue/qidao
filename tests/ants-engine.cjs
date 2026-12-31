'use strict';
const assert = require('node:assert/strict'),
  { readFileSync } = require('node:fs'),
  vm = require('node:vm');
const { create, advance, view, detail, intervene } = require('../apps/ants/engine.js');
const clone = (w) => JSON.parse(JSON.stringify(w));
function approx(a, b, e = 1e-7) {
  assert.ok(
    Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < e * (1 + Math.max(Math.abs(a), Math.abs(b))),
    a + ' != ' + b,
  );
}
function check(w) {
  const s = w.stats,
    g = w.garden,
    n = w.nest,
    q = w.queen,
    v = view(w),
    c = v.counts;
  assert.equal(c.total, 1 + s.laid - s.deaths - s.flights);
  assert.equal(c.total, c.queen + c.workers + c.alates + c.eggs + c.larvae + c.pupae);
  assert.equal(
    v.rooms.reduce((a, b) => a + b.brood, 0),
    w.brood.length,
  );
  assert.equal(
    v.rooms.reduce((a, b) => a + b.ants, 0),
    w.workers.filter((a) => a.room).length + Number(!!(w.queen.alive && w.queen.room)),
  );
  assert.equal(new Set(w.brood.concat(w.workers).map((a) => a.id)).size, w.workers.length + w.brood.length);
  assert.equal(
    w.food.reduce((a, b) => a + b.returned, 0),
    s.deliveries,
  );
  assert.ok([g.e, g.p, q.energy, q.protein].every((a) => a >= -1e-8));
  approx(s.soilMoved, n.soil + n.plug);
  approx(w.startE + s.energyIn, q.energy + g.e + s.spentE + s.discardE);
  approx(w.startP + s.proteinIn, q.protein + g.p + s.spentP + s.discardP);
  approx(s.collectedE, s.energyIn + s.forageLostE + w.workers.reduce((a, b) => a + (b.loadE || 0), 0));
  approx(s.collectedP, s.proteinIn + s.forageLostP + w.workers.reduce((a, b) => a + (b.loadP || 0), 0));
  for (const a of v.ants) {
    assert.ok(a.x >= 0 && a.x <= 100 && a.y >= 0 && a.y <= 100, '界外个体 ' + JSON.stringify(a));
    for (const k of ['progress', 'water', 'fullness']) assert.ok(a[k] >= 0 && a[k] <= 1);
    if (a.room) assert.ok(v.rooms[a.room - 1]);
  }
  assert.ok(w.food.every((f) => f.amount >= 0 && f.amount <= f.capacity));
  assert.ok(
    c.total <= 2100 &&
      w.rooms.length <= 26 &&
      w.events.length <= 90 &&
      w.history.length <= 400 &&
      w.dead.length <= 96 &&
      v.ants.length <= 400,
  );
  return v;
}
const seed = 4;
let w = create(seed);
assert.equal(check(w).counts.total, 1);
assert.equal(w.rooms.length, 0);
assert.equal(detail(w, 2026), null);
assert.equal(detail(w, 1).stage, 'queen');
assert.throws(() => advance(w, 1.5));
assert.throws(() => advance(w, -2));
assert.equal(intervene(w, 'dummy', 0.3), false);
const snapshot = JSON.stringify(w);
let obs = view(w);
obs.weather.wind = 11;
obs.ants[0].history.push('x');
obs.events[0].title = 'x';
obs.nest.temp = 75;
obs.food[0].amount = 0;
assert.equal(snapshot, JSON.stringify(w), 'view must be read-only');
let bulk = advance(create(seed), 24 * 100),
  checkpoint = create(seed);
for (let h = 0; h < 24 * 100; h++) {
  advance(w, 1);
  if (w.nest.sealed) {
    assert.equal(w.stats.deliveries, 0);
    assert.equal(w.stats.energyIn, 0);
  }
  if (h % 24 === 0) check(w);
  if (h === 1200 || h === 1863 || h === 2333) w = clone(w);
}
for (let day = 0; day < 100; day++) {
  advance(checkpoint, 24);
  if (day % 17 === 0) checkpoint = clone(checkpoint);
}
assert.deepEqual(w, bulk);
assert.deepEqual(w, checkpoint);
assert.ok(
  w.first.sealed < w.first.egg &&
    w.first.egg < w.first.hatch &&
    w.first.hatch < w.first.pupa &&
    w.first.pupa < w.first.eclose &&
    w.first.eclose < w.first.open &&
    w.first.open < w.first.sugar,
);
let sealed = advance(create(seed), 100),
  shift = clone(sealed);
intervene(shift, 'tree', 0);
intervene(shift, 'sugar', 1);
intervene(shift, 'protein', 1);
advance(shift, 900);
advance(sealed, 900);
assert.deepEqual(shift.queen, sealed.queen);
assert.deepEqual(shift.brood, sealed.brood);
assert.deepEqual(shift.nest, sealed.nest);
let storm = advance(create(seed), 72 * 24),
  plain = clone(storm);
intervene(storm, 'rain', 1);
advance(storm, 12);
advance(plain, 12);
assert.ok(storm.nest.water > plain.nest.water && storm.first.evac);
check(storm);
let reached = advance(create(seed), w.first.eclose);
let e = reached.milestones.find((v) => v.type === 'eclose'),
  child = detail(reached, e.ant);
assert.equal(child.stage, 'worker');
assert.ok(
  child.marks.egg < child.marks.larva &&
    child.marks.larva < child.marks.pupa &&
    child.marks.pupa < child.marks.worker,
);
const env = { module: { exports: {} } };
vm.runInNewContext(readFileSync(require.resolve('../apps/ants/engine.js'), 'utf8'), env);
let E = env.module.exports;
assert.equal(
  JSON.stringify(E.advance(E.create(seed), 2400)),
  JSON.stringify(w),
  'browser Worker without Node APIs',
);
console.log('100 days', check(w).counts, w.first, 'annual inundation test', storm.first.evac);
let population = { alive: 0, produced: 0, noWorkers: 0, collapsed: 0, delivery: 0, elapsed: [] };
for (let i = 1; i <= 200; i++) {
  let t = advance(create(i), 93 * 24);
  check(t);
  if (t.queen.alive) population.alive++;
  if (t.stats.born) {
    population.produced++;
    population.elapsed.push(t.first.eclose / 24);
  } else if (t.queen.alive) population.noWorkers++;
  if (t.ended) population.collapsed++;
  if (t.stats.deliveries) population.delivery++;
}
let hrs = population.elapsed.sort((a, b) => a - b);
population.elapsed = [hrs[0], hrs[Math.floor(hrs.length / 2)], hrs.at(-1)];
console.log('200 seeds, day 93', population);
assert.ok(
  population.alive > 100 &&
    population.produced > 90 &&
    population.produced < 200 &&
    population.noWorkers > 0 &&
    population.collapsed > 0,
);
const w0 = advance(create(2027), 365 * 24);
assert.ok(w0.ended);
const frozen = JSON.stringify(w0);
advance(w0, 500);
assert.equal(frozen, JSON.stringify(w0));
let fast = create(4),
  testStart = Date.now(),
  larva;
for (let d of [160, 290, 365, 550, 780, 1200, 1500, 1825]) {
  advance(fast, d * 24 - fast.hour);
  let c = check(fast).counts;
  if (d === 160) {
    assert.ok(fast.winter);
    larva = fast.brood.find((a) => a.slept);
    assert.ok(larva);
  }
  if (d === 290) {
    assert.ok(!fast.winter && fast.first.awake);
    assert.ok(detail(fast, larva.id));
  }
  if (d === 365) {
    const r = clone(fast);
    advance(r, 1440);
    advance(fast, 1440);
    assert.deepEqual(fast, r);
  }
  console.log(
    'day',
    d,
    'adults',
    c.workers,
    'total',
    c.total,
    'flights',
    fast.stats.flights,
    'winter',
    fast.stats.winters,
    'serialized',
    JSON.stringify(fast).length,
  );
  if (d === 1200) {
    let q = clone(fast);
    q.queen.energy = 0;
    q.garden.e = 0;
    advance(q, 1);
    assert.ok(!q.queen.alive && !q.ended && q.workers.length > 0);
    let before = q.stats.laid;
    advance(q, 96);
    assert.equal(q.stats.laid, before);
  }
  assert.ok(!fast.ended);
}
assert.ok(fast.stats.winters > 3 && fast.stats.flights > 0);
console.log(
  '5 years elapsed ms',
  Date.now() - testStart,
  'last milestone day',
  fast.milestones[0].day,
  'events',
  fast.first,
);
