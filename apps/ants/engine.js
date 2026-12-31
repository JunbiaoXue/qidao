// 蚁境 · 黑园蚁独立建群的小时模型。所有数值都是模拟参数，E、P 为相对量。
// CommonJS, also wrapped in a browser Worker. Only data goes into world.
'use strict';
const MAXPOP = 2100,
  MAXROOMS = 26;
const labels = {
  queen: '蚁后',
  egg: '卵',
  larva: '幼虫',
  pupa: '蛹',
  worker: '工蚁',
  male: '有翅雄蚁',
  gyne: '有翅雌蚁',
};
const clip = (a, b = 0, c = 1) => Math.min(c, Math.max(b, a)),
  fmt = (n) => Math.round(n * 100) / 100;
const seasonMap = ['冬', '冬', '春', '春', '春', '夏', '夏', '夏', '秋', '秋', '秋', '冬'];
const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function rng(w, k = 'rng') {
  let n = (w[k] = (w[k] + 0x6d2b79f5) >>> 0);
  n = Math.imul(n ^ (n >>> 15), n | 1);
  n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
  return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
}
const rand = (w, a, b) => a + (b - a) * rng(w);
// Simulation day 1 starts at 14:00 on 10 July; calendar rollover is at local midnight.
function timeOf(h) {
  let yearDay = 190 + Math.floor((h + 14) / 24),
    d = yearDay % 365,
    m = 0;
  const doy = d;
  while (d >= days[m]) d -= days[m++];
  return {
    hour: h,
    day: 1 + Math.floor(h / 24),
    time: (h + 14) % 24,
    year: 1 + Math.floor(yearDay / 365),
    month: m + 1,
    date: d + 1,
    season: seasonMap[m],
    doy,
  };
}
function push(list, v, max) {
  if (list.length >= max) list.pop();
  list.unshift(v);
}
function line(w, a, msg, contact = false) {
  const text = '第' + (1 + Math.floor(w.hour / 24)) + '天 · ' + msg;
  push(contact ? a.contacts : a.history, text, contact ? 3 : 12);
}
function event(w, type, title, text, ant = 1, room = 0, keep = false) {
  let e = { id: ++w.seq, hour: w.hour, day: 1 + Math.floor(w.hour / 24), type, title, text, ant, room };
  push(w.events, e, 90);
  if (keep && !Object.hasOwn(w.first, type)) {
    w.first[type] = w.hour;
    w.milestones.unshift(e);
  }
}
function logOnce(w, type, title, text, ant, room) {
  if (!Object.hasOwn(w.first, type)) event(w, type, title, text, ant, room, true);
}
function actor(w, stage, x, y, room) {
  return {
    id: ++w.serial,
    stage,
    x,
    y,
    px: x,
    py: y,
    room,
    born: w.hour,
    since: w.hour,
    alive: true,
    action: '静息',
    why: '附近暂时没有新的需求',
    carry: '',
    carryId: 0,
    energy: 0,
    protein: 0,
    water: 0.86,
    progress: 0,
    size: 1,
    source: 0,
    contacts: [],
    history: [],
    marks: { [stage]: w.hour },
    mother: stage === 'queen' ? 0 : 1,
  };
}
function create(seed = 2026) {
  if (typeof seed !== 'number') {
    let n = 9;
    for (const ch of String(seed)) n = (Math.imul(n, 31) + ch.charCodeAt(0)) >>> 0;
    seed = n;
  }
  seed = seed >>> 0;
  const w = {
    version: 1,
    seed,
    rng: seed,
    skyRng: (seed ^ 0xb79f128f) >>> 0,
    hour: 0,
    serial: 0,
    seq: 0,
    events: [],
    milestones: [],
    first: {},
    history: [],
    dead: [],
    founders: {},
    brood: [],
    workers: [],
    rooms: [],
    food: [],
    trail: Array(50).fill(0),
    queen: null,
    winter: false,
    ended: false,
    weather: { temp: 25, light: 0.9, cloud: 0.21, wind: 0.22, rain: 0, label: '晴' },
    rainUntil: 0,
    rainSet: 0,
    tree: 1,
    air: 0,
    wet: 0,
    cold: 0,
    warm: 0,
    dry: 0,
    supply: 0,
    help: 0,
    laidCredit: 0,
    layAt: 0,
    flightYear: 0,
    moveAt: -500,
    floodAt: -500,
    garden: { e: 0, p: 0 },
    stats: {
      laid: 0,
      born: 0,
      deaths: 0,
      lost: 0,
      trips: 0,
      deliveries: 0,
      energyIn: 0,
      proteinIn: 0,
      flights: 0,
      winters: 0,
      care: 0,
      workerCare: 0,
      spentE: 0,
      spentP: 0,
      discardE: 0,
      discardP: 0,
      drain: 0,
      runoff: 0,
      soilMoved: 0,
      forageLostE: 0,
      forageLostP: 0,
      collectedE: 0,
      collectedP: 0,
    },
    lastTrip: null,
  };
  const x = fmt(rand(w, 43, 57));
  w.nest = {
    x,
    y: 30,
    sealed: false,
    open: false,
    soil: 0,
    depth: 0,
    progress: 0,
    humidity: rand(w, 0.47, 0.72),
    temp: 22,
    water: 0,
    plug: 0,
    hardness: rand(w, 0.7, 1.3),
    target: rand(w, 13, 21),
    drainage: rand(w, 0.7, 1.3),
  };
  const q = (w.queen = actor(w, 'queen', x, 29, 0));
  q.progress = 1;
  q.action = '探查裂隙';
  q.why = '正在比较土的湿度与遮蔽，身体储备有限';
  q.size = 1;
  let factor = rand(w, 0.8, 1.2);
  q.energy = 100 * factor;
  q.protein = 60 * factor;
  w.startE = q.energy;
  w.startP = q.protein;
  w.firstBudget = Math.floor(rand(w, 8, 17));
  line(w, q, '婚飞后落地，独自寻找第一处巢址');
  for (const [i, s] of [9, 24, 36, 64, 78, 92].entries()) {
    let sugar = i % 2 === 0;
    const capacity = [20, 14, 11, 11, 18, 22][i];
    w.food.push({
      id: i + 1,
      x: fmt(s + rand(w, -1.45, 1.45)),
      y: fmt(rand(w, 28.2, 29.4)),
      name: ['树上蜜露', '昆虫残体', '野花花蜜', '小虫碎片', '蚜虫蜜露', '落叶下的虫体'][i],
      type: sugar ? 'sugar' : 'protein',
      amount: capacity * rand(w, 0.58, 0.94),
      capacity,
      trail: 0,
      visits: 0,
      returned: 0,
    });
  }
  event(
    w,
    'start',
    '盛夏，一只蚁后落地了',
    '已完成婚飞的黑园蚁正沿着土壤裂隙寻找遮蔽。第一窝只能靠她自己的储备。',
    1,
    0,
    true,
  );
  return w;
}
function rainName(c) {
  return c.rain > 0.62
    ? '大雨'
    : c.rain > 0.24
      ? '小雨'
      : c.rain > 0.03
        ? '细雨'
        : c.cloud > 0.72
          ? '阴'
          : c.cloud > 0.29
            ? '多云'
            : '晴';
}
function intervene(w, op, value = 1) {
  if (!Number.isFinite(value) || value < 0 || value > 1 || w.ended) return false;
  if (op === 'wash') {
    w.trail.fill(0);
    event(w, 'wash', '地表的气味消失了', '食物仍在原处，工蚁只能凭记忆或重新探路。同伴仍可沿途再铺。');
  } else if (op === 'scarcity') {
    for (const f of w.food) f.amount = 0;
    w.scarceUntil = w.hour + 24 * 7;
    event(w, 'scarcity', '地表食物短缺', '原有食源耗尽，接下来七天暂停自然补给。巢内存粮和途中携带的食物仍在。');
  } else if (op === 'illness') {
    if (!w.workers.some(a => a.stage === 'worker')) return false;
    w.sickUntil = w.hour + 72;
    w.firstSickId = w.workers.find(a => a.stage === 'worker').id;
    event(w, 'illness', '部分工蚁暂时休养', '三天内按编号分组，让一半左右的工蚁在巢内休养，模拟疾病对分工的影响。');
  } else if (op === 'rain') {
    w.rainSet = value;
    w.rainUntil = w.hour + 12;
    w.weather.rain = value;
    w.weather.label = rainName(w.weather);
    event(w, 'rain', '降水条件改变', '接下来 12 个模拟小时降水强度为 ' + Math.round(value * 100) + '%。');
  } else if (op === 'tree') {
    w.tree = value;
    event(w, 'tree', '树上蜜露补给改变', '树上的补充速率调至 ' + Math.round(value * 100) + '%。');
  } else if (op === 'sugar' || op === 'protein') {
    let s = op === 'sugar',
      id = s ? 7 : 8,
      name = s ? '补充花蜜' : '补充虫体',
      f = w.food.find((a) => a.id === id);
    if (!f) {
      f = {
        id,
        x: w.nest.x + (s ? -7 : 7),
        y: 29,
        name,
        type: op,
        amount: 0,
        capacity: 16,
        trail: 0,
        visits: 0,
        returned: 0,
      };
      w.food.push(f);
    }
    f.amount = Math.min(f.capacity, f.amount + 16 * value);
    event(
      w,
      'food',
      name + '放在了巢口附近',
      '地表现有 ' + fmt(f.amount) + ' 份。只有工蚁带回并交付后，食物才计入巢内。',
    );
  } else return false;
  return true;
}
// Weather has a separate seeded stream, so a food-only experiment keeps its original sky.
function climate(w, d) {
  const c = w.weather,
    n = w.nest,
    r = () => rng(w, 'skyRng');
  const seasonal = Math.cos(((d.doy - 195) * Math.PI * 2) / 365),
    len = 12 + 4 * seasonal;
  c.light = clip(Math.sin(((d.time - 12 + len / 2) * Math.PI) / len));
  w.air = clip(0.963 * w.air + (r() - 0.5) * 1.5, -7.5, 7.5);
  w.wet = clip(0.92 * w.wet + (r() - 0.5) * 0.37, -1, 1);
  c.wind = clip(c.wind * 0.75 + 0.25 * r());
  c.cloud = clip(0.42 + w.wet + 0.08 * (r() - 0.5));
  c.rain = w.hour <= w.rainUntil ? w.rainSet : clip((w.wet - 0.32) * 1.62);
  c.light *= 1 - 0.68 * c.cloud;
  c.temp = 13 + 11.1 * seasonal + 4.4 * Math.cos(((d.time - 15) * Math.PI) / 12) + w.air - c.rain * 3;
  c.label = rainName(c);
  n.temp += (c.temp - n.temp) * 0.067;
  const sat = c.rain * (n.open ? 0.082 : 0.048),
    evap = (0.0007 + 0.0015 * c.light) * clip((c.temp + 2) / 22, 0.2, 1.55);
  n.humidity = clip(n.humidity + sat - evap + (0.46 - n.humidity) * 0.0058);
  const incoming = sat * clip((n.humidity - 0.73) / 0.27),
    drain = Math.min(n.water + incoming, 0.014 * n.drainage);
  w.stats.drain += drain;
  w.stats.runoff += Math.max(0, n.water + incoming - drain - 1);
  n.water = clip(n.water + incoming - drain);
  if (c.rain < 0.02 && n.humidity < 0.36) w.dry++;
  else w.dry = 0;
  if (w.dry === 48 && n.progress === 1) event(w, 'dry', '巢壁变干了', '连续两天巢土偏干，卵和幼虫的失水风险上升。');
  if (n.water > 0.25 && w.hour - w.floodAt > 72) {
    w.floodAt = w.hour;
    event(
      w,
      'wet',
      '水进入巢道',
      '巢口积水达到 ' + Math.round(n.water * 100) + '%。不同巢室渗水的速度各异。',
      1,
      0,
      true,
    );
  }
  w.cold = n.temp < 9 ? w.cold + 1 : Math.max(0, w.cold - 1);
  w.warm = n.temp > 10.5 ? w.warm + 1 : Math.max(0, w.warm - 1);
  if (!w.winter && d.doy > 250 && w.cold > 96) {
    w.winter = true;
    w.warm = 0;
    w.stats.winters++;
    event(w, 'winter', '进入第 ' + w.stats.winters + ' 个冬天', '产卵暂停，巢内仍会缓慢消耗养分。', 1, 1, true);
  }
  if (w.winter && d.doy > 44 && d.doy < 190 && w.warm > 80) {
    w.winter = false;
    w.cold = 0;
    event(w, 'spring', '巢土重新转暖', '越冬后的蚁群恢复活动，发育进度从入冬时接续。', 1, 1, true);
  }
  for (let i = 0; i < 50; i++) w.trail[i] = w.trail[i] < 0.00001 ? 0 : w.trail[i] * (0.815 - 0.29 * c.rain);
  for (const f of w.food) {
    let supply = clip((c.temp - 5) / 15) * (0.3 + 0.7 * c.light);
    let gen =
      (f.id < 7 ? (f.type === 'sugar' ? (f.id === 1 ? w.tree : 1) * 3.52 : r() < 0.44 ? 5.7 : 0) : 0) * supply;
    if (w.scarceUntil >= w.hour) gen = 0;
    f.amount = clip(f.amount * (1 - (f.type === 'sugar' ? 0.084 * c.rain + 0.002 : 0.012)) + gen, 0, f.capacity);
  }
  for (const z of w.rooms) {
    z.temp += (c.temp - z.temp) * (0.075 - (z.y - 30) * 0.00087);
    z.humidity += (n.humidity + (z.y - 30) * 0.0012 - z.humidity) * 0.123;
    z.humidity = clip(z.humidity);
    z.water = clip(z.water + (n.water * clip(1.35 - (z.y - 30) * 0.013, 0.33, 1.19) * z.exposure - z.water) * 0.34);
    z.ants = 0;
    z.brood = 0;
  }
}
function room(w, from, x, y, by) {
  let id = w.rooms.length + 1;
  let z = {
    id,
    from,
    x,
    y,
    rx: 0,
    ry: 0,
    progress: 0,
    name: id === 1 ? '初生室' : '支室 ' + id,
    exposure: id === 1 ? 1 : clip(0.98 - Math.abs(x - w.nest.x) * 0.038, 0.24, 0.98),
    temp: w.nest.temp,
    humidity: w.nest.humidity,
    water: 0,
    brood: 0,
    ants: 0,
    built: w.hour,
    by,
    firstBrood: 0,
  };
  w.rooms.push(z);
  return z;
}
function dig(w, z, v) {
  const old = z.progress;
  z.progress = clip(z.progress + v);
  z.rx = (z.id === 1 ? 5 : 4.05) * Math.sqrt(z.progress);
  z.ry = (z.id === 1 ? 4.5 : 3.6) * Math.sqrt(z.progress);
  if (old < 1 && z.progress === 1) z.finished = w.hour;
  const soil = (z.progress - old) * 80;
  w.nest.soil += soil;
  w.stats.soilMoved += soil;
}
function move(a, x, y, loc = 0) {
  a.x = x;
  a.y = y;
  a.room = loc;
}
function startNest(w) {
  let n = w.nest,
    q = w.queen;
  if (w.hour < 3) {
    move(q, n.x + (w.hour === 1 ? -1.4 : 0.8), 29);
    q.action = '试探湿土';
    return;
  }
  q.carry = '土粒';
  q.action = '挖掘巢道';
  q.why = '入口仍然敞开，需要一处可封闭的巢室';
  if (n.depth < n.target) {
    let speed = ((0.85 + n.humidity) * rand(w, 0.76, 1.43)) / n.hardness,
      amt = Math.min(n.target - n.depth, speed);
    n.depth += amt;
    n.soil += amt * 2;
    w.stats.soilMoved += amt * 2;
    n.progress = (0.5 * n.depth) / n.target;
    move(q, n.x, 30 + n.depth);
    if (n.depth + 1e-9 >= n.target) {
      n.depth = n.target;
      room(w, 0, n.x, 30 + n.depth, 1);
    }
  } else {
    let z = w.rooms[0];
    dig(w, z, rand(w, 0.06, 0.11) / n.hardness);
    n.progress = 0.5 + 0.5 * z.progress;
    move(q, z.x + z.rx * 0.67 * Math.sin(w.hour), z.y, z.id);
    q.action = '拓宽初生室';
    if (z.progress >= 1) {
      n.sealed = true;
      n.plug = 3;
      n.soil -= 3;
      q.carry = '';
      q.action = '封闭入口';
      q.why = '压紧入口的湿土，减少巢室暴露';
      w.layAt = w.hour + Math.floor(rand(w, 24, 97));
      line(w, q, '完成初生室并封闭巢口');
      event(w, 'sealed', '她封住了入口', '从现在到工蚁出巢，蚁后独自承担整窝的消耗。', 1, 1, true);
    }
  }
}
function addRoom(w, by) {
  let i = w.rooms.length,
    root = w.rooms[0],
    row = Math.floor(i / 7),
    col = i % 7,
    off = [0, -1, 1, -2, 2, -3, 3][col],
    from = col === 0 ? i - 6 : col <= 2 ? i - col + 1 : i - 1;
  let x = root.x + off * 11.8 + rand(w, -1.2, 1.2),
    y = root.y + row * 12.65 + Math.abs(off) * 1.16 + rand(w, -1.35, 1.35);
  let z = room(w, from, clip(x, 5, 95), clip(y, 36, 93), by);
  event(
    w,
    'expand',
    '第 ' + z.id + ' 间巢室动工',
    '工蚁 #' + by + ' 从第 ' + from + ' 室向相邻土层拓展。',
    by,
    z.id,
    true,
  );
  return z;
}
// The ledger covers available nutrients only. Biomass already incorporated into brood
// is marked as spent. Carriers lost en route never generate energy in the nest.
function reserve(w, e, p) {
  let q = w.queen,
    stock = w.garden;
  if (stock.e + q.energy < e || stock.p + q.protein < p) return false;
  let a = Math.min(stock.e, e),
    b = Math.min(stock.p, p);
  stock.e -= a;
  stock.p -= b;
  q.energy -= e - a;
  q.protein -= p - b;
  w.stats.spentE += e;
  w.stats.spentP += p;
  return true;
}
function die(w, a, reason, lost = false) {
  if (!a.alive) return;
  a.alive = false;
  a.died = w.hour;
  a.marks.death = w.hour;
  a.action = lost ? '未归' : '死亡';
  a.why = reason;
  if (a.source) {
    w.stats.forageLostE += a.loadE;
    w.stats.forageLostP += a.loadP;
    a.loadE = 0;
    a.loadP = 0;
    a.carry = '';
    a.source = 0;
  }
  if (a.stage === 'queen') {
    w.stats.discardE += a.energy;
    w.stats.discardP += a.protein;
    a.energy = a.protein = 0;
    event(w, 'orphan', '蚁后去世了', reason + '。已有幼体仍可由工蚁照料，巢内不再新增受精卵。', 1, a.room, true);
  } else if (a.id < 8 || w.stats.deaths === 0 || (a.stage === 'worker' && w.workers.length < 6))
    event(
      w,
      lost ? 'lost' : 'death',
      labels[a.stage] + ' #' + a.id + (lost ? ' 没有回来' : ' 结束了一生'),
      reason,
      a.id,
      a.room,
      true,
    );
  line(w, a, reason);
  w.stats.deaths++;
  if (lost) w.stats.lost++;
  if (a.id <= 18) w.founders[a.id] = a;
  push(w.dead, a, 96);
}
function lay(w, d) {
  const q = w.queen,
    n = w.nest,
    adults = w.workers.length;
  if (
    !q.alive ||
    w.winter ||
    !w.layAt ||
    w.hour < w.layAt ||
    n.temp < 12 ||
    q.water < 0.28 ||
    adults + w.brood.length + 1 >= MAXPOP
  )
    return;
  let initial = w.stats.laid < w.firstBudget;
  if (!initial) {
    const rescue = adults === 0 && !w.brood.length && q.energy > 17 && q.protein > 7;
    if (
      !rescue &&
      (!adults ||
        w.hour % 4 !== 0 ||
        w.brood.length > 18 + 0.92 * adults ||
        w.brood.length >= 500 ||
        q.energy + w.garden.e < 12 ||
        q.protein + w.garden.p < 4)
    )
      return;
    if (!rescue) {
      w.laidCredit = Math.min(
        1.9,
        w.laidCredit +
          ((0.48 + Math.min(20, adults * 0.059)) *
            clip((n.temp - 10) / 9) *
            clip(w.supply / (0.04 + 0.005 * adults), 0.09, 1) *
            clip((adults * 1.8 + 13 - w.brood.length) / (adults + 9), 0.17, 1)) /
            6,
      );
      if (w.laidCredit < 1) return;
      w.laidCredit--;
    }
  }
  if (!reserve(w, 0.5, 1)) return;
  const z = w.rooms[q.room - 1] || w.rooms[0];
  let a = actor(w, 'egg', z.x + rand(w, -1.7, 1.7), z.y + rand(w, 0.35, 2.1), z.id);
  let sexual =
    w.stats.winters >= 2 &&
    d.doy > 85 &&
    d.doy < 167 &&
    w.garden.e > adults * 0.65 &&
    rng(w) < 0.17 * clip((adults - 500) / 750);
  a.caste = sexual ? (rng(w) < 0.34 ? 'gyne' : 'male') : 'worker';
  a.size =
    (a.caste === 'gyne' ? 1.9 : a.caste === 'male' ? 1.18 : initial ? 0.78 : clip(0.8 + adults / 800, 0.8, 1)) *
    rand(w, 0.94, 1.06);
  a.cost = a.caste === 'gyne' ? 4.8 : a.caste === 'male' ? 1.65 : initial ? 1 : 1.2;
  a.need = rand(w, 10, 16) * 24;
  a.work = 0;
  a.deficit = 0;
  a.lastFeed = 0;
  a.action = '胚胎发育';
  a.why = '依靠卵内养分缓慢发育';
  // Activate only in colonies whose first egg is laid with this engine. A pre-existing
  // mature nest keeps its original work rules when old checkpoints are replayed.
  if(w.stats.laid===0)w.division=2;
  w.brood.push(a);
  w.stats.laid++;
  w.layAt = w.hour + (initial ? Math.floor(rand(w, 6, 17)) : 1);
  if (!z.firstBrood) z.firstBrood = a.id;
  q.action = '产下一枚卵';
  q.why = '巢温适宜，已从储备中划出 0.5 E 和 1 P';
  line(w, a, '蚁后在第 ' + z.id + ' 室产下这枚卵');
  if (w.stats.laid <= 3 || w.stats.laid % 100 === 0) line(w, q, '产下第 ' + w.stats.laid + ' 枚卵');
  logOnce(w, 'egg', '第一枚卵', '蚁后把刚产下的卵聚到身边。', a.id, z.id);
}
function stage(w, a, s, action) {
  a.stage = s;
  a.since = w.hour;
  a.marks[s] = w.hour;
  a.progress = 0;
  a.work = 0;
  a.action = action;
  line(w, a, action);
}
function grow(w, a, z, care, carer) {
  const q = w.queen;
  let phase = a.stage;
  if (phase === 'larva' && w.winter) {
    a.slept = true;
    a.action = '越冬滞育';
    a.why = '保存入冬时的发育进度';
    if (z.water > 0.72 && rng(w) < 0.03) die(w, a, '越冬巢室进水');
    return;
  }
  let speed =
    clip((z.temp - 9) / 11) * clip((36 - z.temp) / 8) * clip((z.humidity - 0.085) * 4) * clip(1.5 - z.water);
  if (z.water > 0.45 || z.humidity < 0.2) {
    if (rng(w) < (z.water > 0.45 ? 0.0045 : 0.001)) {
      die(w, a, z.water > 0.45 ? '长时间积水' : '巢土过干');
      return;
    }
  }
  if (!care && rng(w) < 0.028) {
    die(w, a, '未得到成蚁照料');
    return;
  }
  if (phase === 'larva') {
    let amt = Math.min(1 - a.progress, speed / a.need),
      e = amt * 3 * a.cost,
      p = amt * 5 * a.cost;
    if (a.slept && amt > 0) {
      a.slept = false;
      logOnce(w, 'awake', '去年的幼虫醒来了', '越冬幼虫 #' + a.id + ' 继续生长。', a.id, z.id);
    }
    if (amt > 0 && care && reserve(w, e, p)) {
      a.deficit = Math.max(0, a.deficit - 1);
      a.energy += e;
      a.protein += p;
      a.lastFeed = w.hour;
      a.action = '幼虫生长';
      a.why = carer ? '由工蚁照料并获得养分' : '蚁后动用储备喂养';
      if (carer) w.stats.workerCare++;
      else w.stats.care++;
      if (w.hour % 24 === a.id % 24 || a.contacts.length === 0)
        line(w, a, carer ? '工蚁 #' + carer.id + ' 分送食物' : '蚁后喂食', true);
      if (carer && !carer.carry && carer.action === '照料幼体' && w.hour % 8 === a.id % 8)
        line(w, carer, '照料幼虫 #' + a.id, true);
      if (!carer && q.alive && q.action === '整理卵堆') {
        q.action = '喂养幼虫';
        q.why = '身旁的幼虫仍需补充养分';
      }
    } else if (amt > 0) {
      a.deficit++;
      a.action = '等待食物';
      a.why = !care ? '附近缺少照料者' : '生长材料或能量暂时不足';
      speed = 0;
      if (a.deficit > 140 && rng(w) < 0.026) {
        die(w, a, '幼虫连续缺食');
        return;
      }
    } else {
      a.action = '发育放缓';
      a.why = '巢室温度或水分暂不适宜';
    }
  }
  a.work += speed;
  a.progress = clip(a.work / a.need);
  if (a.progress < 0.99999999) return;
  if (phase === 'egg') {
    stage(w, a, 'larva', '孵化为幼虫');
    a.why = '开始依靠成蚁喂养';
    a.need = rand(w, 11, 19) * 24 * (a.caste === 'gyne' ? 1.4 : 1);
    logOnce(w, 'hatch', '第一只幼虫孵化', '从现在起需要成蚁喂食才能长大。', a.id, z.id);
  } else if (phase === 'larva') {
    stage(w, a, 'pupa', '结茧化蛹');
    a.need = rand(w, 13, 20) * 24;
    a.why = '不再进食，依靠幼虫期积累完成变态';
    logOnce(w, 'pupa', '第一枚茧', '幼虫 #' + a.id + ' 已完成生长，开始变态。', a.id, z.id);
  } else {
    stage(w, a, a.caste, '刚刚羽化');
    a.why = '体表尚软，先在巢内停留';
    a.need = rand(w, 24, 72);
    a.energy = 0.85;
    a.protein = 0;
    a.route = 0;
    a.want = 0;
    a.trips = 0;
    a.personal = rand(w, 0.7, 1.3);
    a.memory = 0;
    a.direction = 0;
    a.feedAt = 0;
    w.workers.push(a);
    if (a.caste === 'worker') {
      w.stats.born++;
      logOnce(
        w,
        'eclose',
        '第一只女儿羽化了',
        '工蚁 #' + a.id + ' 从茧中出来。她还要等体表变硬，才会尝试出巢。',
        a.id,
        z.id,
      );
      if ([5, 10, 25, 50, 100, 250, 500, 1000].includes(w.stats.born))
        event(w, 'cohort', '第 ' + w.stats.born + ' 只工蚁羽化', '新成员 #' + a.id + ' 加入了蚁群。', a.id, z.id);
    } else logOnce(w, 'wing', '有翅繁殖蚁羽化', '巢中出现了第一只有翅繁殖蚁。', a.id, z.id);
  }
}
function nestReturn(w, a) {
  const room = w.rooms[a.room - 1] || w.rooms[0];
  a.route = 0;
  a.direction = 0;
  move(a, room.x, room.y, room.id);
  if (!a.source) {
    a.action = '空手回巢';
    a.why = '没有找到可以带回的食物';
    return;
  }
  const f = w.food.find((f) => f.id === a.source),
    e = a.loadE,
    p = a.loadP;
  // Book a return only after the worker is back underground and has unloaded.
  const q = w.queen,
    s = w.stats,
    recipient = q.alive && room.id === q.room ? q : null;
  let qe = recipient ? Math.min(Math.max(0, 46 - q.energy), e * 0.53) : 0;
  let qp = recipient ? Math.min(Math.max(0, 25 - q.protein), p * 0.56) : 0;
  q.energy += qe;
  q.protein += qp;
  w.garden.e += e - qe;
  w.garden.p += p - qp;
  w.supply += e * 0.39 + p * 0.61;
  s.energyIn += e;
  s.proteinIn += p;
  s.deliveries++;
  f.returned++;
  w.lastTrip = {
    out: a.outAt, collect: a.grabAt,
    queenE: fmt(qe), queenP: fmt(qp), storedE: fmt(e-qe), storedP: fmt(p-qp),
    hour: w.hour,
    ant: a.id,
    source: f.id,
    name: f.name,
    energy: fmt(e),
    protein: fmt(p),
    recipient: recipient && (qe > 0 || qp > 0) ? 1 : 0,
    room: room.id,
  };
  f.lastTrip=w.lastTrip;
  let isSugar = f.type === 'sugar';
  if(isSugar&&!w.firstSweet)w.firstSweet=w.lastTrip;
  a.action = isSugar ? '巢内交哺' : '分送虫体';
  a.why = f.name + '送达，携入 ' + fmt(e) + ' E 和 ' + fmt(p) + ' P';
  line(w, a, a.why, true);
  if (recipient && (qe > 0 || qp > 0)) line(w, q, '收到 #' + a.id + ' 带回的' + f.name, true);
  logOnce(
    w,
    isSugar ? 'sugar' : 'protein',
    isSugar ? '第一滴甜食回到了地下' : '第一份昆虫食物送抵巢室',
    '工蚁 #' + a.id + ' 带回了' + f.name + '。' + a.why + '。',
    a.id,
    room.id,
  );
  a.deliveries = (a.deliveries || 0) + 1;
  if (a.marks.delivery == null) {
    a.marks.delivery = w.hour;
    a.firstCargo = f.name;
    line(w, a, '第一次把食物送回巢内');
  }
  if (s.deliveries === 1) w.firstTrip = w.lastTrip;
  a.loadE = a.loadP = 0;
  a.source = 0;
  a.carry = '';
}
// Route 0 is in a room, 1 travelling out, 2 returning along the ground;
// 3 entering the nest. The worker only detects food crossed in this hour.
function travel(w, a, nAdults) {
  const n = w.nest,
    c = w.weather;
  if (rng(w) < 0.00027 + 0.0011 * c.rain + 0.009 * n.water + 0.009 * (a.energy < 0.1)) {
    die(w, a, '外出后未能回到已知巢道', true);
    return;
  }
  if (a.route === 3) {
    nestReturn(w, a);
    return;
  }
  if (a.route === 1) {
    let x = clip(a.x + a.direction * rand(w, 7, 11) * a.size, 1, 99);
    let found = 0;
    for (const f of w.food) {
      if ((f.x - a.x) * a.direction < -0.5 || (x - f.x) * a.direction < -1.6 || f.amount < 0.12) continue;
      if (a.memory && a.memory !== f.id && rng(w) < 0.79) continue;
      if (f.type !== a.want && rng(w) < 0.66) continue;
      if (rng(w) > 0.86) continue;
      if (!found || Math.abs(f.x - a.x) < Math.abs(found.x - a.x)) found = f;
    }
    a.range++;
    if (found) {
      let f = found,
        load = Math.min(f.amount, a.size * rand(w, 0.83, 1.13));
      f.amount -= load;
      f.visits++;
      a.grabAt=w.hour;
      a.source = f.id;
      a.memory = f.id;
      const sugar = f.type === 'sugar';
      a.loadE = load * (sugar ? 2.75 : 0.55);
      a.loadP = load * (sugar ? 0.125 : 3.65);
      w.stats.collectedE += a.loadE;
      w.stats.collectedP += a.loadP;
      a.carry = f.name;
      a.action = sugar ? '采集甜食' : '切分虫体';
      a.why = '沿途接触到' + f.name;
      a.lay = rng(w) < (0.12 + 0.86 * (1 - Math.exp(-nAdults / 49))) * Math.min(1, load * 1.45);
      a.route = 2;
      x = f.x;
      line(w, a, a.why, true);
    } else if (a.range >= a.maxRange || x === 1 || x === 99 || c.rain > 0.65) {
      a.action = '折返';
      a.why = '本次搜索无收获';
      a.route = 2;
      if (rng(w) < 0.64) a.memory = 0;
    } else {
      a.action = '沿地表探索';
      a.why = '比较沿途气味与熟悉的方向';
    }
    move(a, x, 29.35);
    return;
  }
  let dist = Math.abs(n.x - a.x),
    x = a.x + Math.sign(n.x - a.x) * Math.min(dist, rand(w, 8, 13) * a.size);
  if (a.source && a.lay) {
    if (a.marks.trail == null) {
      a.marks.trail = w.hour;
      line(w, a, '第一次在归途铺下气味');
      logOnce(w, 'trail', '有一段路开始发亮', '工蚁 #' + a.id + ' 在返巢途中第一次留下了引路的气味。', a.id, 0);
    }
    for (let i = Math.floor(Math.min(x, a.x) / 2); i <= Math.floor(Math.max(x, a.x) / 2); i++)
      w.trail[i] = Math.min(12, w.trail[i] + 0.31);
  }
  a.action = a.source ? (a.lay ? '铺路返回' : '携食返回') : '沿原路返回';
  a.why = a.source ? '根据回巢方向返回，尚未计入巢内收入' : '搜索未果，返回巢口';
  if (Math.abs(x - n.x) < 0.01) {
    a.route = 3;
    move(a, n.x, 30 + n.depth * 0.45);
    a.action = '进入巢道';
  } else move(a, x, 29.6);
}
function leave(w, a) {
  const n = w.nest,
    x = n.x;
  if (!n.open) {
    n.open = true;
    n.sealed = false;
    n.soil += n.plug;
    n.plug = 0;
    event(
      w,
      'open',
      '第一只工蚁打通了巢口',
      '工蚁 #' + a.id + ' 在入口移开了封土，第一次探索附近地表。',
      a.id,
      0,
      true,
    );
  }
  let f = a.memory && w.food.find((f) => f.id === a.memory);
  let left = w.trail[Math.floor((x - 4) / 2)],
    right = w.trail[Math.floor((x + 4) / 2)];
  let useMemory = f && rng(w) < 0.68;
  a.direction = useMemory ? Math.sign(f.x - x) : rng(w) < (0.25 + left) / (0.5 + left + right) ? -1 : 1;
  a.outAt=w.hour;
  a.marks.leave ??= w.hour;
  a.cue = useMemory ? '记忆' : left + right > 0.15 ? '气味倾向' : '探路';
  a.trips++;
  w.stats.trips++;
  a.maxRange = Math.floor(rand(w, 3, 7));
  a.route = 1;
  a.range = 0;
  a.want = w.garden.p + w.queen.protein < (w.garden.e + w.queen.energy) * 0.65 ? 'protein' : 'sugar';
  a.action = '出巢觅食';
  a.why = useMemory
    ? '记得上次找到食物的方向'
    : left + right > 0.15
      ? '巢口仍有同伴留下的气味'
      : '巢内需要补给，向陌生方向试探';
  move(a, x, 29.5);
  if (a.trips === 1) line(w, a, '第一次离开巢穴');
}
// Each hour an available adult can switch jobs. Successful trips add a weak
// preference rather than forcing a caste. Scarce water/energy suppresses excursions.
function readiness(a) {
  return clip((a.energy - 0.12) / 0.67, 0.15, 1) * clip((a.water - 0.08) / 0.48, 0.15, 1)
}
function practice(a) {
  return clip((a.deliveries || 0) / 18)
}
function maintain(w, a, adults, stockNeed, task, d) {
  a.px = a.x;
  a.py = a.y;
  if (a.carryId) {
    a.carryId = 0;
    a.carry = '';
    const room = w.rooms[a.room - 1];
    if (room) a.x += a.x > room.x ? -1.1 : 1.1;
  }
  let age = w.hour - a.since,
    c = w.weather,
    n = w.nest;
  a.progress = clip(age / a.need);
  const hazard = (0.00067 + 0.0015 * (age / (24 * 350)) ** 2) / 24;
  if (rng(w) < hazard) {
    die(w, a, '个体老化与日常损耗');
    return;
  }
  if (a.route) {
    a.energy = clip(a.energy - 0.004);
    travel(w, a, adults);
    return;
  }
  const z = w.rooms[a.room - 1] || w.rooms[0];
  a.water = clip(a.water + 0.014 * (z.humidity - 0.32));
  if (z.water > 0.65 && rng(w) < 0.002) {
    die(w, a, '积水围困');
    return;
  }
  let upkeep =
    ((w.winter ? 0.009 : clip((n.temp - 5) / 13, 0.18, 1) * 0.072) * (a.stage === 'gyne' ? 2.3 : 1)) / 24;
  a.energy -= upkeep;
  if (a.energy < 0.82) {
    const portion = Math.min(w.garden.e, 1 - a.energy);
    w.garden.e -= portion;
    w.stats.spentE += portion;
    a.energy += portion;
  }
  if (a.energy <= 0 || a.water <= 0) {
    a.energy = Math.max(0, a.energy);
    die(w, a, a.energy <= 0 ? '未能及时补充能量' : '持续失水');
    return;
  }
  a.carry = '';
  if (w.winter) {
    a.action = '聚集越冬';
    a.why = '持续低温，减少巢内活动';
    return;
  }
  if (a.stage !== 'worker') {
    a.action = '等待婚飞';
    a.why = '等待温暖、风小的天气';
    if (
      a.progress >= 1 &&
      d.doy >= 163 &&
      d.doy < 235 &&
      c.temp > 20 &&
      c.rain < 0.04 &&
      c.wind < 0.48 &&
      c.light > 0.12 &&
      rng(w) < 0.12
    ) {
      a.alive = false;
      a.died = w.hour;
      a.marks.flight = w.hour;
      a.action = '婚飞离巢';
      a.why = '已离开本巢，能否交配或另建新巢尚未知';
      line(w, a, a.action);
      w.stats.flights++;
      push(w.dead, a, 96);
      if (w.flightYear !== d.year) {
        event(
          w,
          'flight',
          '有翅繁殖蚁起飞了',
          labels[a.stage] + ' #' + a.id + ' 离开原巢。离巢不等于另建新群。',
          a.id,
          0,
          true,
        );
        w.flightYear = d.year;
      }
    } else if (age > 24 * 122 && rng(w) < 0.01) die(w, a, '错过婚飞窗口后衰亡');
    return;
  }
  if (a.progress < 1) {
    a.action = '体表硬化';
    a.why = '刚羽化的工蚁先留在巢内';
    return;
  }
  if (w.sickUntil >= w.hour && a.id % 2 === (w.firstSickId % 2)) {
    a.action = '巢内休养';
    a.why = '推演中的临时减员，仍消耗能量，暂停出巢、挖掘和照料';
    return;
  }
  const skilled = w.division===2 && adults>=8;
  const rangeWeight = skilled ? readiness(a) * (1 + practice(a) * 0.18) : 1;
  const active = clip((c.temp - 6) / 9) * (1 - c.rain) * (0.66 + 0.34 * c.light);
  if (
    n.water < 0.34 &&
    stockNeed > 0.001 &&
    rng(w) < active * stockNeed * a.personal * clip(0.93 + (0.08 * age) / 720, 0.7, 1.25) * rangeWeight
  ) {
    leave(w, a);
    return;
  }
  if (task.dig && !task.done && rng(w) < 0.28) {
    let z = task.dig === true ? addRoom(w, a.id) : task.dig;
    task.done = true;
    dig(w, z, rand(w, 0.028, 0.092) / n.hardness);
    move(a, z.x + rand(w, -0.6, 0.6) * z.rx, z.y, z.id);
    a.action = '扩挖巢室';
    a.marks.dig ??= w.hour;
    a.digHours = (a.digHours || 0) + 1;
    a.why = '通道周围停留的个体增多，附近空间拥挤';
    return;
  }
  const nursery = skilled ? clip((a.nurseHours || 0) / 480) * 0.055 - practice(a) * 0.055 : 0;
  if (w.brood.length && rng(w) < clip(0.65 - age / 18000 + nursery, 0.27, 0.65)) {
    let b = w.brood[Math.floor(rng(w) * w.brood.length)],
      z = w.rooms[b.room - 1];
    move(a, z.x + rand(w, -0.56, 0.56) * z.rx, z.y + rand(w, -0.5, 0.5) * z.ry, z.id);
    a.action = '照料幼体';
    a.marks.nurse ??= w.hour;
    a.nurseHours = (a.nurseHours || 0) + 1;
    a.why = '检查身边尚未独立的幼体';
    if (!task.nurse[z.id]) task.nurse[z.id] = a;
    task.count++;
    return;
  }
  if (rng(w) < 0.12) {
    let z = w.rooms[Math.floor(rng(w) * w.rooms.length)];
    if (z.water < 0.3 && z.progress > 0.58)
      move(a, z.x + rand(w, -0.55, 0.55) * z.rx, z.y + rand(w, -0.5, 0.5) * z.ry, z.id);
  }
  if ((w.hour + a.id) % 5 === 0) {
    a.action = '整理巢壁';
    a.why = '巡视巢室附近的壁面';
  } else {
    a.action = '巢内休息';
    a.why = '当前未接到紧迫的食物或育幼需求';
  }
}
function queenHour(w, d) {
  let q = w.queen,
    n = w.nest;
  if (!q.alive) return;
  q.px = q.x;
  q.py = q.y;
  const cost = (w.winter ? 0.106 : 0.65) / 24 + (n.progress < 1 ? 0.058 : 0);
  const paid = Math.min(cost, q.energy);
  q.energy -= paid;
  w.stats.spentE += paid;
  let e = Math.min(w.garden.e, Math.max(0, 13 - q.energy)),
    p = Math.min(w.garden.p, Math.max(0, 6 - q.protein));
  w.garden.e -= e;
  w.garden.p -= p;
  q.energy += e;
  q.protein += p;
  q.water = clip(q.water + 0.009 * (n.humidity - 0.31));
  const yrs = w.hour / 8760;
  if (
    q.energy <= 0 ||
    q.water <= 0 ||
    rng(w) < (0.008 + 0.00005 * yrs ** 3) / 8760 + Math.max(0, n.water - 0.66) * 0.004
  ) {
    die(
      w,
      q,
      q.energy <= 0
        ? '蚁后的可用储备耗尽'
        : q.water <= 0
          ? '巢内持续干旱'
          : n.water > 0.66
            ? '积水造成了损失'
            : '蚁后的生命走到尽头',
    );
    return;
  }
  if (n.progress < 1) {
    startNest(w);
    return;
  }
  let z = w.rooms[q.room - 1];
  if (z.water > 0.38) {
    let safe = w.rooms.find((r) => r.water + 0.11 < z.water && r.progress > 0.63);
    if (safe) {
      z = safe;
      move(q, z.x, z.y, z.id);
      line(w, q, '避开积水，转往第 ' + z.id + ' 室');
    }
  }
  if (w.winter) {
    q.action = '越冬静息';
    q.why = '巢土持续低温，暂缓产卵';
    return;
  }
  move(q, z.x + Math.sin(w.hour * 0.235) * 1.02, z.y - 0.25 + 0.42 * Math.cos(w.hour * 0.33), z.id);
  if (w.brood.length && rng(w) < 1 / (1 + w.help)) {
    q.action = '整理卵堆';
    q.why = w.help < 0.5 ? '身旁没有足够的工蚁帮忙' : '检查身旁的幼体';
    if (w.help < 0.45 && w.lastHelp && w.hour - w.lastHelp > 18)
      logOnce(w, 'resume', '她又开始带孩子了', '工蚁近来的照料减少，蚁后重新整理幼体。', 1, z.id);
  } else {
    q.action = w.help > 0.5 ? '接受照料' : '清洁触角';
    q.why = w.help > 0.5 ? '工蚁分担了照料工作' : '等待适合产卵的时机';
  }
  lay(w, d);
}
function count(w) {
  let v = {
    queen: w.queen.alive ? 1 : 0,
    eggs: 0,
    larvae: 0,
    pupae: 0,
    workers: 0,
    callows: 0,
    foragers: 0,
    alates: 0,
    total: 0,
  };
  v.total = v.queen + w.brood.length + w.workers.length;
  for (let a of w.brood) {
    if (a.stage === 'egg') v.eggs++;
    else if (a.stage === 'larva') v.larvae++;
    else v.pupae++;
  }
  for (let a of w.workers) {
    if (a.stage === 'worker') {
      v.workers++;
      if (a.progress < 1) v.callows++;
      if (a.route) v.foragers++;
    } else v.alates++;
  }
  return v;
}
function compact(list, brood = false) {
  let n = 0;
  for (let i = 0; i < list.length; i++) {
    let a = list[i];
    if (a.alive && (!brood || a.route === undefined)) list[n++] = a;
  }
  list.length = n;
}
// One hour per tick. Never change the calculation based on camera or playback rate.
function tick(w) {
  w.hour++;
  let d = timeOf(w.hour);
  climate(w, d);
  queenHour(w, d);
  let N = w.workers.length,
    B = w.brood.length,
    g = w.garden,
    last = w.rooms.at(-1),
    n = w.nest,
    q = w.queen;
  const need = Math.max(clip(1 - g.e / (9 + N * 6 + B * 1.5)), clip(1 - g.p / (6 + N * 2.1 + B * 2.9)));
  const task = { nurse: [], resting: [], count: 0, done: false, dig: false };
  if (N && last) {
    if (last.progress < 1) task.dig = last;
    else if (w.rooms.length < MAXROOMS && N + B + 1 > 12 + 6 * w.rooms.length + 3 * w.rooms.length ** 2)
      task.dig = true;
  }
  let wd = 0;
  for (let i = 0; i < N; i++) {
    let a = w.workers[i];
    maintain(w, a, N, (0.009 + 0.15 * need) * Math.min(1, 0.34 + 8 / (N + 2)), task, d);
    if (a.alive && a.room) {
      w.rooms[a.room - 1].ants++;
      if (a.action === '巢内休养') task.resting[a.room] = (task.resting[a.room] || 0) + 1;
    }
    if (!a.alive) wd++;
  }
  if (wd) compact(w.workers);
  if (q.alive && q.room) w.rooms[q.room - 1].ants++;
  w.help = w.help * 0.91 + task.count * 0.09;
  if (w.help > 1.48) w.lastHelp = w.hour;
  w.supply *= 0.967;
  let nmove = 0,
    discard = 0;
  for (let i = 0; i < B; i++) {
    let a = w.brood[i],
      z = w.rooms[a.room - 1];
    a.px = a.x;
    a.py = a.y;
    let nurse = task.nurse[z.id],
      care = (q.alive && q.room === z.id) || !!nurse || z.ants > (task.resting[z.id] || 0);
    if ((z.water > 0.23 || (z.brood > 16 && w.rooms.length > 1)) && nurse && nmove < task.count) {
      let dry = null;
      for (let r of w.rooms) {
        if (r.progress < 0.66 || r === z || r.water > 0.22) continue;
        if (z.water < 0.23 && r.brood + 3 >= z.brood) continue;
        if (!dry || r.brood < dry.brood) dry = r;
      }
      if (dry) {
        task.nurse[z.id] = null;
        z.ants = Math.max(0, z.ants - 1);
        dry.ants++;
        nmove++;
        move(a, dry.x + rand(w, -1.85, 1.85), dry.y + rand(w, -1.45, 1.45), dry.id);
        move(nurse, a.x, a.y, dry.id);
        nurse.carryId = a.id;
        nurse.carry = '幼体 #' + a.id;
        line(w, a, '由工蚁 #' + nurse.id + ' 移入第 ' + dry.id + ' 室', true);
        nurse.action = '转移幼体';
        nurse.marks.transfer ??= w.hour;
        nurse.moves = (nurse.moves || 0) + 1;
        nurse.why = z.water > 0.23 ? '原来巢室有积水' : '附近可用空间减少';
        if (z.water > 0.23 && w.hour - w.moveAt > 24) {
          event(
            w,
            'evac',
            '工蚁把幼体转到较干的巢室',
            '工蚁 #' + nurse.id + ' 将 #' + a.id + ' 从第 ' + z.id + ' 室转入第 ' + dry.id + ' 室。',
            a.id,
            dry.id,
            true,
          );
          w.moveAt = w.hour;
        }
        if (!dry.firstBrood) dry.firstBrood = a.id;
        z = dry;
      }
    }
    z.brood++;
    grow(w, a, z, care, nurse);
    if (!a.alive || a.route === 0) discard++;
  }
  if (discard) compact(w.brood, true);
  if (N || w.workers.length) {
    let capE = 20 + N * 7 + B * 2,
      capP = 20 + N * 4 + B * 4;
    let le = Math.max(g.e - capE, 0.00008 * g.e),
      lp = Math.max(g.p - capP, 0.00022 * g.p);
    g.e -= le;
    g.p -= lp;
    w.stats.discardE += le;
    w.stats.discardP += lp;
  }
  if (!q.alive && !w.workers.length && !w.brood.length) {
    w.ended = true;
    event(w, 'end', '这座蚁巢已经安静下来', '巢内已没有存活个体。全部建群记录保留。', 1, 0, true);
  }
  if (!(w.hour % 24) || w.ended) {
    let c = count(w);
    w.history.push({
      day: Math.ceil(w.hour / 24),
      eggs: c.eggs,
      larvae: c.larvae,
      pupae: c.pupae,
      workers: c.workers,
      queen: c.queen,
      energy: fmt(q.energy + g.e),
      protein: fmt(q.protein + g.p),
      temp: fmt(n.temp),
      rain: fmt(w.weather.rain),
      deaths: w.stats.deaths,
    });
    if (w.history.length > 400) w.history.shift();
    // Permanent, lightweight record. Unlike the rolling chart, this retains one
    // entry per completed or partial 365-day colony year, including the last frame.
    const years = w.years ??= [];
    const year = 1 + Math.floor((w.hour - 1) / 8760);
    let page = years.at(-1);
    if(page?.year !== year){
      page={year, first:w.hour, peak:c.workers, peakAt:w.hour};
      years.push(page);
    }
    if(c.workers > page.peak){
      page.peak=c.workers;
      page.peakAt=w.hour;
    }
    page.until=w.hour;
    page.workers=c.workers;
    page.rooms=w.rooms.length;
    page.born=w.stats.born;
    page.deaths=w.stats.deaths;
    page.flights=w.stats.flights;
    page.deliveries=w.stats.deliveries;
  }
}
function advance(w, hours) {
  if (!Number.isSafeInteger(hours) || hours < 0) throw new RangeError('模拟时长必须是非负整数小时');
  for (let i = 0; i < hours && !w.ended; i++) tick(w);
  return w;
}
function describe(w, c) {
  let n = w.nest,
    q = w.queen;
  if (w.ended)
    return [
      '已封存',
      '这座蚁巢留下了什么？',
      '经历 ' + Math.ceil(w.hour / 24) + ' 天，共产卵 ' + w.stats.laid + ' 枚，羽化工蚁 ' + w.stats.born + ' 只。',
    ];
  if (!q.alive)
    return [
      '失后',
      '还有谁在守着这座巢？',
      '现有 ' + c.workers + ' 只工蚁和 ' + w.brood.length + ' 个幼体，已有的蛹仍可能羽化。',
    ];
  if (w.hour < 3) return ['寻找巢址', '她会在哪里停下来？', '婚飞刚结束。蚁后在湿土和裂隙间试探，身边还没有工蚁。'];
  if (n.progress < 1)
    return [
      '挖掘初生室',
      '她还要搬走多少土？',
      '建巢完成约 ' + Math.floor(n.progress * 100) + '%，深度约 ' + Math.round(n.depth * 0.5 * 10) / 10 + ' 厘米。',
    ];
  if (w.winter)
    return [
      '越冬',
      '还有多少储备可以过冬？',
      '蚁后与工蚁合计保有 ' + fmt(q.energy + w.garden.e) + ' E，' + c.larvae + ' 只幼虫处于滞育。',
    ];
  if (!w.stats.born && w.stats.laid && !w.brood.length)
    return [
      '建群受阻',
      '她还有机会再次育幼吗？',
      '第一窝没有存活的幼体。仅余 ' + fmt(q.energy) + ' E 和 ' + fmt(q.protein) + ' P，储备不足时无法再养出工蚁。',
    ];
  if (!w.stats.born)
    return [
      c.pupae ? '等待羽化' : c.larvae ? '独自育幼' : c.eggs ? '孵育第一窝' : '封巢静养',
      '她的储备还能支撑多久？',
      '仅计基础消耗约可维持 ' + Math.floor(q.energy / 0.65) + ' 天。产卵和喂养会缩短这一时间。',
    ];
  if (!c.workers && w.stats.born)
    return [
      '独自照料',
      '她身边还有幼体吗？',
      '巢内已经没有工蚁，尚有 ' + w.brood.length + ' 个幼体，蚁后可再次亲自照料。',
    ];
  if (!w.stats.deliveries)
    return [
      n.open ? '第一次觅食' : '工蚁初生',
      '第一份食物会从哪里回来？',
      n.open
        ? '工蚁已打开巢口，只有送到巢室的养分才计入收入。'
        : '新生工蚁正在硬化，能否开巢还取决于食物需求和地表天气。',
    ];
  if (n.water > 0.28)
    return [
      '巢道进水',
      '幼体转移了吗？',
      '巢道积水 ' + Math.round(n.water * 100) + '%，工蚁会尝试向较干的巢室搬运。',
    ];
  if (c.alates)
    return [
      '婚飞季',
      '有翼的后代会在何时离开？',
      '现有 ' + c.alates + ' 只有翅繁殖蚁，暖和而少风的日子更适合起飞。',
    ];
  if (n.temp < 15 && timeOf(w.hour).doy > 190)
    return [
      '准备越冬',
      '还有多少食物可用？',
      '巢内留有 ' + fmt(w.garden.e + q.energy) + ' E，气温持续降低时产卵和外出会放缓。',
    ];
  return [
    c.workers < 30 ? '初生蚁群' : '扩巢与育幼',
    '上一份食物是谁带回来的？',
    w.lastTrip
      ? '工蚁 #' +
        w.lastTrip.ant +
        ' 带回了' +
        w.lastTrip.name +
        '，送达 ' +
        w.lastTrip.energy +
        ' E 和 ' +
        w.lastTrip.protein +
        ' P。'
      : '最近还没有外采记录。',
  ];
}
// Emit plain values, with no live references to the simulation.
function describeAnt(w, a) {
  const end = a.alive ? w.hour : a.died;
  let fullness =
    a.stage === 'queen'
      ? clip(a.energy / w.startE)
      : a.stage === 'worker' || a.stage === 'gyne' || a.stage === 'male'
        ? clip(a.energy)
        : a.stage === 'larva'
          ? clip(1 - a.deficit / 168)
          : 1;
  return {
    id: a.id,
    stage: a.stage,
    label: a.stage === 'worker' && a.progress < 1 ? '初羽化工蚁' : labels[a.stage],
    x: fmt(a.x),
    y: fmt(a.y),
    px: fmt(a.px),
    py: fmt(a.py),
    room: a.room,
    loadE: fmt(a.loadE || 0),
    loadP: fmt(a.loadP || 0),
    born: a.born,
    age: fmt((end - a.born) / 24),
    alive: a.alive,
    action: a.action,
    why: a.why,
    carry: a.carry,
    carryId: a.carryId || 0,
    energy: fmt(a.energy),
    protein: fmt(a.protein),
    water: fmt(a.water),
    fullness: fmt(fullness),
    progress: Math.floor(a.progress * 1000) / 1000,
    size: fmt(a.size),
    contacts: a.contacts.slice(),
    history: a.history.slice(),
    source: a.source,
    marks: { ...a.marks },
    mother: a.mother,
    trips: a.trips || 0,
    ...(a.stage==='worker'?{
      role: a.alive ? workerRole(a) : '',
      deliveries: a.deliveries || 0, firstCargo: a.firstCargo || '',
      digHours: a.digHours || 0, nurseHours: a.nurseHours || 0, moves: a.moves || 0,
      cue: a.route ? a.cue || '' : '', memory: a.memory || 0,
      readiness: fmt(readiness(a)), practice: fmt(practice(a))
    }:{}),
    since: a.since,
    died: a.died ?? null,
  };
}
function detail(w, id) {
  id = Number(id);
  const a =
    id === 1
      ? w.queen
      : w.workers.find((a) => a.id === id) ||
        w.brood.find((a) => a.id === id) ||
        w.dead.find((a) => a.id === id) ||
        w.founders?.[id];
  return a ? describeAnt(w, a) : null;
}
// First clutch means the queen's initial laying budget. Never expose a future egg.
function firstClutch(w) {
  const members = [];
  for (let id = 2; id <= Math.min(w.serial, w.firstBudget + 1); id++) {
    const a = detail(w, id);
    if (a) members.push(a);
  }
  return members;
}
function workerRole(a) {
  if(a.route)return 'outside';
  if(a.action==='聚集越冬')return 'winter';
  if(a.progress<1)return 'callow';
  if(a.action==='巢内休养')return 'sick';
  if(a.action==='照料幼体'||a.action==='转移幼体')return 'nurse';
  if(a.action==='扩挖巢室')return 'dig';
  if(a.action==='巢内休息')return 'rest';
  return 'home';
}
function labour(w) {
  const roles = {callow:0, nurse:0, dig:0, home:0, winter:0, rest:0, sick:0, outside:0};
  const cues = { memory:0, trail:0, explore:0 };
  for (const a of w.workers) {
    if (a.stage !== 'worker') continue;
    roles[workerRole(a)]++;
    if (a.route) cues[a.cue === '记忆' ? 'memory' : a.cue === '气味倾向' ? 'trail' : 'explore']++;
  }
  const x = w.nest.x;
  const left = w.trail[Math.floor((x - 4) / 2)], right = w.trail[Math.floor((x + 4) / 2)];
  return { roles, cues, left:fmt(left), right:fmt(right),
    leftChance: fmt((0.25 + left) / (0.5 + left + right)),
    persistence: fmt(0.815 - 0.29 * w.weather.rain) };
}
function view(w) {
  let c = count(w),
    [stage, question, answer] = describe(w, c),
    queen = detail(w, 1),
    ants = queen.alive ? [queen] : [],
    trails = [];
  const collect = (list, max) => {
    for (let i = 0; i < list.length && i < max; i++)
      ants.push(describeAnt(w, list[Math.floor((i * list.length) / Math.min(max, list.length))]));
  };
  collect(w.brood, Math.max(96, 399 - w.workers.length));
  collect(w.workers, 400 - ants.length);
  for (let i = 0; i < 50; i++)
    if (w.trail[i] > 0.01)
      trails.push({ x1: 2 * i, y1: 29.7, x2: 2 * i + 2, y2: 29.7, strength: fmt(1 - Math.exp(-w.trail[i])) });
  const nest = { ...w.nest, energy: fmt(w.garden.e), protein: fmt(w.garden.p) };
  const rooms = w.rooms.map((r) => ({ ...r, brood: 0, ants: 0 }));
  for (let a of w.brood) rooms[a.room - 1].brood++;
  for (let a of w.workers) if (a.room) rooms[a.room - 1].ants++;
  if (queen.alive && queen.room) rooms[queen.room - 1].ants++;
  for (let r of rooms) if (r.brood && r.id !== 1) r.name = '育幼室 ' + r.id;
  const stats = {};
  for (const [k, v] of Object.entries(w.stats)) stats[k] = fmt(v);
  stats.initialE = fmt(w.startE);
  stats.initialP = fmt(w.startP);
  stats.inTransitE = fmt(w.stats.collectedE - w.stats.forageLostE - w.stats.energyIn);
  stats.inTransitP = fmt(w.stats.collectedP - w.stats.forageLostP - w.stats.proteinIn);
  return {
    ...timeOf(w.hour),
    seed: w.seed,
    version: w.version,
    winter: w.winter,
    stage,
    question,
    answer,
    ended: w.ended,
    weather: { ...w.weather, temp: fmt(w.weather.temp) },
    nest,
    rooms,
    food: w.food.map((f) => ({
      ...f, ...(f.lastTrip ? {lastTrip:{...f.lastTrip}} : {}),
      amount: fmt(f.amount),
      trail: fmt(1 - Math.exp(-w.trail[Math.floor(f.x / 2)])),
    })),
    trails,
    queen,
    ants,
    counts: c,
    stats,
    firstBrood: firstClutch(w),
    firstTrip: w.firstTrip ? {...w.firstTrip} : null,
    work: {...labour(w),specialised:w.division===2&&w.workers.length>=8},
    years:(w.years||[]).map((p,i,pages)=>{
      const before=pages[i-1];
      const annual={...p};
      for(const name of ['born','deaths','flights','deliveries'])annual[name]-=before?.[name]||0;
      return annual
    }),
    shortage: Math.max(0, (w.scarceUntil || 0) - w.hour),
    sick: Math.max(0, (w.sickUntil || 0) - w.hour),
    firstSweet: w.firstSweet ? {...w.firstSweet} : null,
    lastTrip: w.lastTrip ? { ...w.lastTrip } : null,
    events: w.events.map((e) => ({ ...e })),
    milestones: w.milestones.map((e) => ({ ...e })),
    history: w.history.map((e) => ({ ...e })),
    tree: w.tree,
  };
}
module.exports = { create, advance, view, detail, intervene, describeAnt };
