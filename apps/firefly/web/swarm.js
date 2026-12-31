/* 萤汀 · A coupling experiment, not a species-specific fit.
 * Time is in seconds and phases are in cycles. Only the light field couples
 * the two banks. A response from a visitor lives entirely in a private copy.
 */
(function(root, build) {
  const api = build();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QiSwarm = api;
})(globalThis, function() {
  'use strict';
  const N = 96, HALF = N / 2, FPS = 12, NIGHT = 18 * 60, END = NIGHT * FPS;
  const TAU = 2 * Math.PI, clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => (x = clamp(x), x*x*(3-2*x));
  const turn = p => p - Math.floor(p);
  function dice(seed) {
    let t = seed | 0;
    return () => {
      t = (t + 0x6d2b79f5) | 0;
      let a = t;
      a = Math.imul(a ^ a >>> 15, a | 1);
      a ^= a + Math.imul(a ^ a >>> 7, a | 61);
      return ((a ^ a >>> 14) >>> 0) / 4294967296;
    };
  }
  function create(seed, night = 1) {
    const random = dice(Math.imul(night, 113321) ^ seed);
    const offset = random()*TAU, sign = random()<.5 ? -1 : 1;
    const variation = .015 + random()*.009;
    const flies = Array.from({length:N}, (_, id) => {
      const side = id < HALF ? -1 : 1, free = id % 7 === 1;
      const depth = random(), t = random(), seat = .5 + side*(.076+.352*t);
      return {
        id, side, seat, depth, free, angle:random()*TAU, drift:random()*TAU,
        height:.032 + Math.pow(random(), 1.55)*.174, span:.69 + random()*.39, tint:random(),
        base:.447 + variation*side*sign + (free ? (random()-.5)*.212 : (random()+random()-1)*.049),
        sensitivity:free ? .044 + random()*.12 : .68 + .52*random(),
        phase:random(), rate:.45, previous:null, last:null, beats:0
      };
    });
    const buf = () => new Float64Array(N);
    const w = {seed, night, offset, flies, k:0, mode:'bay', calls:[],
      edges:[], x:buf(), y:buf(), z:buf(), sin:buf(), cos:buf(),
      local:buf(), river:buf(), weight:buf(), across:buf(), seen:buf(), near:buf()};
    for (const a of flies) a.rate = a.base;
    connect(w);
    return w;
  }
  // Smooth closed flight paths are shared by the display and the graph sampler.
  // Depth is also used to place reflections on the water, independently of altitude.
  function flight(a, t) {
    const {angle:p, drift:q, span:d, side} = a;
    const z = .073 + .836*a.depth + .049*Math.sin(t*.223*d + p) + .023*Math.sin(t*.54+q);
    const breeze = Math.sin(.58*t + p)*.014 + .009*Math.sin(t*.82*d + q);
    const x = a.seat + .045*Math.sin(t*.28*d + q) + breeze
      - side*(a.free ? .092 : .019)*Math.cos(t*.163 + q + p);
    const h = a.height + .036*Math.sin(t*.49*d + p)
      + .012*Math.sin(t*.98 + q) + .0071*Math.sin(t*1.67*d + q + p);
    const y0 = .49 + z*.44;
    return {x:.013 + .974*clamp(x), y:y0 - .02 - Math.abs(h)*(.78+.63*z), z, water:y0};
  }
  // Undirected, distance-weighted interaction graph. Rebuild twice a second.
  function connect(w) {
    const {flies, x, y, z, weight, across, edges, seen, near} = w;
    edges.length = 0;
    weight.fill(0); across.fill(0); seen.fill(0); near.fill(0);
    for (let i=0;i<N;i++) {
      const a = flight(flies[i], w.k/FPS);
      x[i] = a.x; y[i] = a.y; z[i] = a.z;
      for (let j=0;j<i;j++) {
        const cross = i>=HALF && j<HALF;
        const dx = (x[i]-x[j])*(cross?1.45:3.72), dy = (y[i]-y[j])*(cross?2.04:3.54);
        const dz = (z[i]-z[j])*(cross?1.13:1.79);
        const gap = 1 - dx*dx - dy*dy - dz*dz;
        if (gap <= 0) continue;
        const v = gap*gap, tally = cross ? across : weight, n = cross ? seen : near;
        edges.push(i,j,cross?-v:v);
        tally[i] += v; tally[j] += v;
        n[i]++; n[j]++;
      }
    }
  }
  function water(w, k=w.k) {
    const t = k/FPS;
    if (typeof w.mode === 'number') return clamp(w.mode);
    if (w.mode === 'screen') return 0;
    if (w.mode === 'open') return 1;
    return ease(.45+.64*Math.sin(t*.061+w.offset)+.26*Math.sin(t*.103+w.offset*2));
  }
  function light(phase) {
    const d = turn(phase+.5)-.5;
    return Math.exp(-(d*d)*(d<0?151:49));
  }
  function send(w, x, y, strength=1) {
    w.calls.push({x:clamp(x), y:clamp(y), t:w.k/FPS, strength:clamp(strength)});
    if (w.calls.length>8) w.calls.shift();
  }
  function step(w) {
    const {sin, cos, edges, flies, river, local, weight, across, calls} = w;
    const t=w.k/FPS, link=water(w);
    for (let i=0;i<N;i++) {
      const p = flies[i].phase*TAU;
      cos[i] = Math.cos(p); sin[i] = Math.sin(p);
      river[i] = local[i] = 0;
    }
    for (let e=0;e<edges.length;e+=3) {
      const i = edges[e], j = edges[e+1], v = edges[e+2];
      const push = (cos[i]*sin[j] - sin[i]*cos[j])*Math.abs(v);
      const channel = v<0 ? river : local;
      channel[i] += push; channel[j] -= push;
    }
    while (calls.length && t-calls[0].t > 1.4) calls.shift();
    for (let i=0;i<N;i++) {
      const a = flies[i];
      let delta = .154*local[i]/(weight[i]+.88) + .133*link*river[i]/(across[i]+3.75);
      for (const p of calls) {
        const dx=w.x[i]-p.x, dy=w.y[i]-p.y;
        const influence=clamp(1-10*dx*dx-14*dy*dy);
        if (influence>0) delta += p.strength*influence*.46*Math.sin(TAU*((t-p.t)*.44-a.phase))*ease(1-(t-p.t)/1.4);
      }
      a.rate = Math.min(.91, Math.max(.118, a.base + delta*a.sensitivity));
      a.phase += a.rate/FPS;
      if (a.phase>=1) {
        a.phase -= 1;
        a.previous = a.last;
        a.last = (w.k+1)/FPS - a.phase/a.rate;
        a.beats++;
      }
    }
    if (++w.k % (FPS/2) === 0) connect(w);
  }
  function advance(w, target) {
    if (!Number.isSafeInteger(target) || target<0 || target>END) throw RangeError('Night step outside the bay');
    while (w.k<target) step(w);
    return w;
  }
  // A compact checkpoint and enough pulse history for honest interval readings.
  // The graph is reconstructed at its original sample, never at wall-clock time.
  function snapshot(w) {
    return {seed:w.seed, night:w.night, k:w.k, mode:w.mode, calls:w.calls.map(c=>({...c})),
      pulses:w.flies.map(a=>[a.phase,a.rate,a.last,a.previous,a.beats])};
  }
  function restore(p) {
    const w=create(p.seed,p.night);
    w.k=p.k - p.k%(FPS/2); connect(w); w.k=p.k;
    w.mode=p.mode; w.calls=p.calls.map(c=>({...c}));
    for (let i=0;i<N;i++) {
      const a=w.flies[i];
      [a.phase,a.rate,a.last,a.previous,a.beats] = p.pulses[i];
    }
    return w;
  }
  function measure(w) {
    let u=0,v=0,x=0,y=0,lit=0;
    for (const a of w.flies) {
      const p=TAU*a.phase, c=Math.cos(p), s=Math.sin(p);
      if (a.side<0) {u+=c;v+=s} else {x+=c;y+=s}
      if (light(a.phase)>.36) lit++;
    }
    return {lit, sync:Math.hypot(u+x,v+y)/N, west:Math.hypot(u,v)/HALF, east:Math.hypot(x,y)/HALF,
      lag:Math.abs(turn(.5+(Math.atan2(v,u)-Math.atan2(y,x))/TAU)-.5), link:water(w)};
  }
  function position(a, t, fraction=0) {
    const p=turn(a.phase+a.rate*fraction);
    return {...flight(a,t), phase:p, level:light(p), id:a.id, tint:a.tint, angle:a.angle, span:a.span};
  }
  function frame(w, fraction=0) {
    const t = w.k/FPS+fraction;
    return {night:w.night, t, link:water(w), seed:w.seed, flies:w.flies.map(a=>position(a,t,fraction))};
  }
  function at(origin, ms) {
    const ticks=Math.max(0, (ms-origin.created)*FPS/1000 + (origin.initial||0)), tick=Math.floor(ticks);
    return {tick, night:1+Math.floor(tick/END), k:tick%END, frac:(ticks-tick)/FPS};
  }
  return {N, HALF, FPS, NIGHT, END, TAU, clamp, ease, dice, create, advance, flight, light,
    send, snapshot, restore, measure, frame, at, water, position};
});
