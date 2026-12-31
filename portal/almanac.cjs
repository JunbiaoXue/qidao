'use strict';
// A photograph is a projection of the main simulation, never a save game.
// No cookies, account IDs, names given by visitors, lab data, or actions are copied.
const path = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const {deflateRawSync, inflateRawSync} = require('node:zlib');
const INTERVAL = 10 * 60_000, DAY = 86_400_000;
const cameras = new Set(['ants', 'tree', 'fungi', 'ciliate', 'flybrain', 'tide', 'firefly']);
const take = (o, keys) => Object.fromEntries(keys.split(' ').filter(k => o && k in o).map(k => [k, o[k]]));
const list = (items, keys, limit = 100) => (items || []).slice(0, limit).map(o => take(o, keys));
const count = x => Number.isSafeInteger(x) && x >= 0;
const strip = (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e5) / 1e5 : v;
const bodyFields = 'id stage x y px py room role action carry carryId born age alive size source energy protein water fullness progress';
const points = a => (a || []).slice(-100).map(([x, y]) => [x, y]);

// Only current, model-generated quantities enter the public timeline. The simulation
// time in a photograph and the civil time on its envelope are independent.
async function expose(id, read, row) {
  if (id === 'firefly') {
    const frame = await read.request(id, '/api/plate'), s=frame.scene;
    if (!count(frame.tick) || !count(s?.night) || !Array.isArray(s.flies) || s.flies.length!==96) return;
    const m=take(frame.m,'night sync lit west east link');
    const scene={...take(s,'night t link'),flies:list(s.flies,'id x y z water phase level angle span tint',96)};
    return {tick:frame.tick,m,scene};
  }
  if (id === 'fungi') {
    const {tick, log, branches} = row.cursor;
    const caps = parseInt(row.metrics[1].value, 10), decay = parseInt(row.metrics[2].value, 10);
    if (![tick, log, branches, caps, decay].every(count)) return;
    return {tick, m:{log, branches, caps, decay}, scene:{log, h:tick % 720}};
  }
  if (id === 'tide') {
    const [s, saved] = await Promise.all([read.request(id, '/health'), read.reef().catch(() => null)]);
    const l = s.life, e = s.eco, sky = s.sky;
    if (!l || !e || !sky) return;
    const m = {fish:s.fish, ...take(l, 'eggs young hatched departed returns deaths immigrants'),
      oxygen:Math.round(e.oxygen * 100), quality:Math.round(e.quality * 100), stage:sky.stage};
    // Fish positions come from the last completed checkpoint, not an inferred trajectory.
    const scene = {light:take(sky, 'height x stage rain cloud fog rest')};
    const checkpoint = saved?.life?.now;
    if (count(checkpoint) && Math.abs(checkpoint - sky.now) < 600) {
      scene.at = checkpoint * 1000;
      m.checkpoint = scene.at;
      scene.tick = saved.tick;
      scene.animals = list(saved.animals, 'id k L x y z a pitch beat v seed', 128);
      for (const a of scene.animals) a.uid = saved.life.fish?.[a.id]?.uid ?? a.id;
      scene.young = list(saved.life.young, 'id nest k x y born grown mature count mother father', 128);
      scene.nests = list(saved.life.nests, 'id k x y count laid hatch mother father', 64);
    }
    if (!scene.animals?.length) return; // retry when a current reef checkpoint becomes available
    return {tick:s.tick, m, scene};
  }
  const s = await read.request(id, '/api/state'), v = s?.view;
  if (s?.lab?.slot && s.lab.slot !== 'M') return;
  if (id === 'tree') {
    const m = take(v, 'at days height leaves water stageLabel red root carbon flowers fruit visitor');
    const scene = take(v, 'at seed stage phase red leaf root flowers seeds fruit visitor perch moss top lower carbon seasons stageLabel days height leaves water createdMs tick born estimated');
    scene.climate = take(v.climate, 'temp rainMM wind cloud estimate');
    scene.uptake = take(v.uptake, 'top lower leak evap count');
    scene.branches = list(v.branches, 'i parent x0 y0 x y angle max len r n light birth year off children bites', 1500);
    return {tick:v.tick, m:{...m, speed:s.speed, running:s.running}, scene};
  }
  if (id === 'ants') {
    const m = {...take(v.counts, 'workers eggs larvae pupae foragers alates'), ...take(v.stats, 'born laid deliveries'),
      day:v.day, time:v.time, season:v.season, stage:v.stage, rooms:v.rooms.length,
      temp:v.nest.temp, humidity:v.nest.humidity, energy:v.queen?.energy, speed:s.speed, running:s.running};
    const scene = take(v, 'hour day time month season seed winter ended');
    scene.nest = take(v.nest, 'x y sealed open soil depth progress humidity temp water plug hardness target drainage energy protein');
    scene.weather = take(v.weather, 'temp light cloud wind rain label');
    scene.rooms = list(v.rooms, 'id from x y rx ry progress exposure temp humidity water brood ants built by firstBrood', 256);
    scene.food = list(v.food, 'id x y type amount capacity trail visits returned');
    scene.queen = v.queen ? take(v.queen, bodyFields) : null;
    scene.ants = list(v.ants, bodyFields, 360);
    return {tick:v.hour, m, scene};
  }
  if (id === 'ciliate') {
    const {cell, hab, stats, life} = s, sites = hab.sites;
    const m = {serial:s.serial, x:cell.x, y:cell.y, mode:cell.mode, zone:hab.zone, alive:cell.alive,
      west:sites[0].visits, east:sites[1].visits, energy:Math.round(cell.w / 384), pulses:life.pulses,
      absorbed:stats.absorbed, running:s.run};
    const scene = {t:s.t, day:s.day, pix:s.pix, trail:points(s.trail),
      cell:take(cell, 'x y a vx vy mode alive w store stockC reflex sign stress hungry deadAt volume pump power'),
      hab:take(hab, 'mask flow active k zone extra'), life:{patches:list(life.patches, 'k x y t')},
      markers:[], pulses:[]};
    return {tick:s.t, m, scene};
  }
  if (id === 'flybrain') {
    const {f, life, net} = s;
    const m = {serial:s.serial, x:f.x, y:f.y, mode:f.s, bites:f.bites, travel:f.travel,
      phase:s.phase, spikes:net.spikes, running:s.run, slept:life.slept};
    const scene = {t:s.t, brightness:s.brightness, trail:points(s.trail),
      f:take(f, 'x y z a v s travel turn h thirst fatigue stress dust escape away air stop groom shock'),
      rocks:list(s.rocks, 'x y r h'), items:list(s.items, 'id kind x y q birth rot'),
      hazards:list(s.hazards, 'x y left'), life:{rain:life.rain, blocks:list(life.blocks, 'x y r')}};
    return {tick:s.t, m, scene};
  }
}

function openAlmanac(dir, read) {
  const db = new DatabaseSync(path.join(dir, 'almanac.db'));
  db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=600; PRAGMA synchronous=NORMAL;');
  db.exec('CREATE TABLE IF NOT EXISTS frames(app TEXT, slot INTEGER, stamp INTEGER NOT NULL, tick INTEGER NOT NULL, metrics TEXT NOT NULL, scene BLOB NOT NULL, PRIMARY KEY(app,slot)); CREATE INDEX IF NOT EXISTS by_time ON frames(app,stamp)');
  const query = sql => db.prepare(sql);
  const stored = query('SELECT 1 FROM frames WHERE app=? AND slot=?');
  const save = query('INSERT OR IGNORE INTO frames VALUES(?,?,?,?,?,?)');
  // Keep actual captures even across outages. Pick one existing frame per older
  // bucket instead of assuming a camera was present on the hour.
  // Keep the two exposures that straddle each Shanghai New Year for the
  // annual diptych. Test only candidates which would otherwise be removed.
  const thin = query(`DELETE FROM frames WHERE slot < ?
    AND rowid NOT IN (SELECT min(rowid) FROM frames WHERE slot < ? GROUP BY app, CAST((slot+48)/? AS INTEGER))
    AND rowid NOT IN (SELECT min(rowid) FROM frames GROUP BY app)
    AND ((slot+48)%144 NOT IN (0,143)
      OR strftime('%m-%d %H:%M',slot*600,'unixepoch','+8 hours') NOT IN ('12-31 23:50','01-01 00:00'))`);
  const span = query('SELECT count(*) AS n, min(stamp) AS start, max(stamp) AS end FROM frames WHERE app=?');
  const range = query('SELECT stamp,tick,metrics FROM frames WHERE app=? AND stamp BETWEEN ? AND ? ORDER BY stamp');
  function segment(rows) {
    let epoch = 0, prior;
    for (const frame of rows) {
      frame.m = JSON.parse(frame.metrics);
      if (prior && (frame.tick < prior.tick || frame.m.serial !== prior.m.serial)) epoch++;
      frame.segment = epoch;
      prior = frame;
    }
    return rows;
  }
  const latest = query('SELECT stamp,metrics FROM frames WHERE app=? ORDER BY stamp DESC LIMIT 1');
  function overview(apps, from) {
    const worlds = [];
    for (const {id} of apps) {
      if (!cameras.has(id)) continue;
      const {n, start, end} = span.get(id);
      if (!n) continue;
      const recent = segment(range.all(id, from, end));
      const last = recent.at(-1) || latest.get(id);
      const prior = recent.find(f => f.segment === last.segment) || last;
      worlds.push({id, n, start, end, since:prior.stamp, before:JSON.parse(prior.metrics), now:JSON.parse(last.metrics)});
    }
    return worlds;
  }
  const find = query('SELECT scene FROM frames WHERE app=? AND stamp=?');
  let lastClean = null, pending = null, closed = false;

  async function run(rows, now) {
    const slot = Math.floor(now / INTERVAL);
    const due = rows.filter(r => cameras.has(r.id) && r.cursor && !stored.get(r.id, slot));
    if (!due.length) return;
    await Promise.all(due.map(async r => {
      try {
        const f = await expose(r.id, read, r);
        if (closed || !count(f?.tick)) return;
        const raw = Buffer.from(JSON.stringify(f.scene, strip));
        if (raw.length > 512 * 1024) throw Error('Photograph too large');
        save.run(r.id, slot, now, f.tick, JSON.stringify(f.m, strip), deflateRawSync(raw, {level:3}));
      } catch {
        console.warn('Missed observation', r.id);
      }
    }));
    const day = Math.floor(now / DAY);
    if (!closed && lastClean !== day) {
      for (const [age, stride] of [[14, 6], [120, 144], [1095, 1008]]) {
        const before = (day - age) * 144;
        thin.run(before, before, stride);
      }
      lastClean = day;
    }
  }

  function collect(rows, now = Date.now()) {
    if (closed) return Promise.resolve();
    if (!pending) pending = run(rows, now).finally(() => {pending = null});
    return pending;
  }

  function roll(id, start, end, limit = 48, pictures = true) {
    if (!cameras.has(id) || !count(start) || !count(end) || end < start || !count(limit) || limit < 2 || limit > 192) return;
    const all = segment(range.all(id, start, end)), frames = [];
    // Bound the amount of synchronous decompression, including mature colonies.
    const maxBytes = pictures ? 2 * 1024 * 1024 : Infinity;
    let used = 0;
    const size = Math.min(limit, all.length);
    for (let i = 0; i < size; i++) {
      const j = size < 2 ? 0 : Math.round(i * (all.length - 1) / (size - 1));
      const {stamp, tick, m, segment} = all[j];
      const frame = {stamp, tick, m, segment};
      if (pictures) {
        const bytes = inflateRawSync(find.get(id, stamp).scene, {maxOutputLength:524288});
        used += bytes.length;
        if (used > maxBytes && size > 2) return roll(id, start, end, Math.max(2, Math.floor(size / 2)), true);
        frame.scene = JSON.parse(bytes);
      }
      frames.push(frame);
    }
    return {id, total:all.length, frames};
  }

  // The lighthouse reads every recorded value inside a short, closed interval.
  // A day with a gap stays a day with a gap. A restarted model is never subtracted
  // from its predecessor. Full pictures stay behind the existing per-world route.
  function letter(apps, from, to) {
    if (!count(from)||!count(to)||to<from||to-from>8*DAY) return;
    const worlds=[];
    const weight={
      firefly:f=>f.lit*2+f.sync*.025,
      fungi:f=>f.caps,
      tide:f=>f.young*4+f.eggs,
      tree:f=>f.visitor?1:0,
      ants:f=>f.workers*100+f.pupae*4+f.larvae*2+f.eggs,
      ciliate:f=>f.energy,
      flybrain:f=>f.spikes
    };
    const visit=f=>{
      const {serial,...m}=f.m;
      return {stamp:f.stamp,tick:f.tick,m};
    };
    for (const {id} of apps) {
      if(!cameras.has(id))continue;
      const rows=segment(range.all(id,from,to)), last=rows.at(-1);
      if(!last)continue;
      const live=rows.filter(f=>f.segment===last.segment);
      const first=live[0], score=weight[id]||(()=>0);
      const feature=live.reduce((p,f)=>score(f.m)>=score(p.m)?f:p,first);
      const world={id,n:rows.length,since:rows[0].stamp,part:live.length,
        first:visit(first),last:visit(last),peak:visit(feature)};
      if(id==='ants') {
        // Follow a specific member of the first brood across the two plates.
        // Older plates already contain these public poses. Never read a live save.
        const antFrame=f=>JSON.parse(inflateRawSync(find.get(id,f.stamp).scene,{maxOutputLength:524288})).ants;
        try {
          const before=antFrame(first), after=antFrame(last);
          const eggs=before.filter(a=>a.stage==='egg'&&a.alive!==false&&Number.isFinite(a.progress))
            .sort((a,b)=>b.progress-a.progress);
          for(const a of eggs) {
            const b=after.find(b=>b.id===a.id&&b.alive!==false);
            if(!b||!Number.isFinite(b.progress))continue;
            world.brood={id:a.id,start:a.progress,end:b.progress,stage:b.stage};
            break;
          }
        } catch {/* A missing photograph cannot prevent other pages from opening. */}
      }
      if(id==='firefly')world.clearest=visit(live.reduce((p,f)=>f.m.sync>=p.m.sync?f:p,first));
      if(id==='fungi')world.logs=new Set(live.map(f=>f.m.log)).size;
      worlds.push(world);
    }
    return {from,to,worlds};
  }

  return {collect, roll, overview, letter, span:id => span.get(id), close() {closed = true; db.close()}};
}
module.exports = {openAlmanac, INTERVAL};
