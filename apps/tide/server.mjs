import {createRequire} from 'node:module';const require=createRequire(import.meta.url);

// src/family-log.ts
import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";
function fishLog(root2) {
  const db = new DatabaseSync(join(root2, "lineage.sqlite"));
  db.exec(`PRAGMA busy_timeout=1000;
 CREATE TABLE IF NOT EXISTS members(uid INTEGER PRIMARY KEY, info TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS history(uid INTEGER, at INTEGER, action TEXT, nest INTEGER, PRIMARY KEY(uid,at,action,nest));`);
  const write = db.prepare("INSERT INTO members VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET info=excluded.info WHERE info<>excluded.info");
  const member = db.prepare("SELECT info FROM members WHERE uid=?");
  const dead = db.prepare("UPDATE members SET info=json_remove(json_set(info,'$.stage','\u5DF2\u7EC8\u8001'),'$.slot') WHERE uid=? AND json_extract(info,'$.stage')<>'\u5DF2\u7EC8\u8001'");
  const log = db.prepare("INSERT OR IGNORE INTO history VALUES(?,?,?,?)");
  const all = db.prepare("SELECT info FROM members ORDER BY uid");
  const histories = db.prepare("SELECT uid,at,action,nest FROM history ORDER BY at");
  function record(w2) {
    const l = w2.life, now = l.now;
    const mark = (uid, t, action, nest = 0) => {
      if (Number.isSafeInteger(t) && t > 0 && t <= now) log.run(uid, t, action, nest);
    };
    const save2 = (a, k, name, stage, parents, slot) => {
      const uid = a.uid ?? a.id;
      const row = { uid, k, name: name || "", generation: a.generation, sex: a.sex, marking: a.marking, genes: a.genes, parents, nest: a.nest || 0, stage, slot, born: a.born };
      write.run(uid, JSON.stringify(row));
    };
    db.exec("BEGIN");
    try {
      for (const y of [...l.archive, ...l.young]) {
        const away = "name" in y;
        save2(y, y.k, away ? y.name : w2.names?.[y.id], away ? "\u5DF2\u8FC1\u51FA" : now >= y.mature ? "\u5DF2\u6210\u5E74" : now >= y.grown ? "\u5E7C\u9C7C" : "\u4ED4\u9C7C", [y.kin.mother.uid, y.kin.father.uid]);
        mark(y.id, y.born, "\u5B75\u5316", y.nest);
        mark(y.id, y.grown, "\u957F\u6210\u5E7C\u9C7C", y.nest);
        mark(y.id, y.mature, "\u6027\u6210\u719F", y.nest);
        if (away) {
          mark(y.id, y.depart, "\u8FC1\u5F80\u5916\u7901", y.nest);
          if (y.returned) mark(y.id, y.returned, "\u56DE\u5230\u6D45\u6E7E", y.nest);
        }
      }
      for (const f of w2.animals) {
        const p = l.fish[f.id];
        if (p) save2(p, f.k, w2.names?.[f.id], p.origin + " \xB7 \u5E38\u9A7B", p.parents, f.id);
      }
      for (const e of l.events) {
        if (e.child) mark(e.child, e.at, e.type, e.nest);
        else for (const uid of [e.fatherUid, e.motherUid]) mark(uid, e.at, e.type === "\u5B75\u5316" ? "\u5B50\u4EE3\u5B75\u5316" : e.type === "\u4EA7\u5375" ? "\u5DE2\u4E2D\u6709\u5375" : e.type, e.nest);
      }
      for (const e of l.succession.log) {
        mark(e.uid, e.at, "\u81EA\u7136\u7EC8\u8001");
        mark(e.successor, e.at, e.origin === "\u56DE\u6E38" ? "\u56DE\u5230\u6D45\u6E7E" : "\u8FC1\u5165\u6D45\u6E7E", e.origin === "\u56DE\u6E38" ? 1 + Math.floor((e.successor - 1e3) / 2) : 0);
        dead.run(e.uid);
      }
      db.exec("COMMIT");
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  }
  const read = () => ({ members: all.all().map((a) => JSON.parse(a.info)), history: histories.all() });
  return { record, read, member: (uid) => JSON.parse(String(member.get(uid)?.info || "null")), close: () => db.close() };
}

// src/safety.ts
import { existsSync, readFileSync, writeFileSync, renameSync, readdirSync, unlinkSync, mkdirSync } from "node:fs";
import { join as join2 } from "node:path";

// src/foodweb.ts
var unit = (v) => Math.min(1, Math.max(0, v));
var relax = (v, target, rate, d) => v + (target - v) * -Math.expm1(-rate * d);
var initial = { forage: 0.59, hunters: 0.4, recyclers: 0.42, refuge: 0.35, hunt: 0, recycle: 0, production: 0, competition: 0, balance: 0.88 };
var valid = (v) => Number.isFinite(v) && v >= 0 && v <= 1;
var checkKeys = Object.keys(initial);
var equivalents = 12e3;
function restoreWeb(now, saved) {
  if (saved === void 0) return { ...initial, since: now, captures: 0, pending: 0, lastCatch: 0 };
  if (!saved || typeof saved !== "object" || Array.isArray(saved) || Object.keys(saved).length !== checkKeys.length + 4 || !checkKeys.every((k) => valid(saved[k])) || !Number.isFinite(saved.since) || saved.since < 0 || saved.since > now || !Number.isSafeInteger(saved.captures) || saved.captures < 0 || !valid(saved.pending) || saved.pending >= 1 || !Number.isFinite(saved.lastCatch) || (saved.captures === 0 ? saved.lastCatch !== 0 : saved.lastCatch < saved.since || saved.lastCatch > now))
    throw Error("invalid food web");
  return saved;
}
var resources = ["algae", "phyto", "zoo", "prey", "waste"];
var cost = { algae: 46e-5, phyto: 36e-5, zoo: 36e-5, prey: 49e-5, waste: 11e-4 };
function appetite() {
  return { algae: 0, phyto: 0, zoo: 0, prey: 0, waste: 0 };
}
function rations(e, demand, d) {
  const share = appetite();
  let pressure = 0, total = 0;
  for (const r of resources) {
    const pool = e[r], wanted = demand[r] * cost[r];
    if (!wanted) continue;
    const competing = wanted / d / (pool + 0.045);
    const access = pool / (pool + (r === "waste" ? 0.032 : 0.139));
    const interference = competing / (2.6 + competing);
    const fraction2 = Math.min(pool / wanted, access * (1 - 0.31 * interference));
    e[r] = Math.max(0, pool - fraction2 * wanted);
    share[r] = fraction2;
    pressure += wanted * interference;
    total += wanted;
  }
  e.web.competition = relax(e.web.competition, total ? pressure / total : 0, 32, d);
  return share;
}
function planktonCycle(e, tide, d) {
  const g = e.web, h = e.habitat;
  const quiet = 1 - h.flow, clean = unit(0.4 * e.quality + 0.6 * e.oxygen);
  g.refuge = unit(0.44 * h.grass + 0.36 * h.coral + 0.12 * h.film + 0.08 * quiet);
  const exchange = tide * (0.84 + 0.36 * h.flow + 0.82 * Math.max(0, 0.77 - e.quality));
  const decay = e.waste * -Math.expm1(-(1.13 + e.oxygen * (1.48 + 4.25 * g.recyclers)) * d);
  e.waste -= Math.min(e.waste, decay + e.waste * exchange * d * 0.77);
  const growthD = Math.min(0.14 * (1 - g.recyclers), 0.113 * decay);
  const lossD = 0.14 * g.recyclers * (0.32 + 0.46 * (1 - clean)) * d;
  g.recyclers = unit(g.recyclers + (growthD - lossD) / 0.14);
  g.recyclers = relax(g.recyclers, 0.32, 0.26 * exchange, d);
  g.recycle = unit(decay / (d * 0.56));
  e.nutrients = unit(e.nutrients + 0.72 * decay + 0.55 * lossD);
  const sunlight2 = e.light * e.nutrients / (0.18 + e.nutrients) * d;
  const wantA = 4.6 * sunlight2 * e.algae * (1 - e.algae);
  const wantP = 9.3 * sunlight2 * e.phyto * (1 - e.phyto);
  const fraction2 = Math.min(1, e.nutrients / Math.max(1e-20, wantA + wantP));
  const growthA = wantA * fraction2, growthP = wantP * fraction2;
  e.nutrients = unit(e.nutrients - growthA - growthP);
  g.production = unit((growthA + growthP) / (d * 1.62));
  const grazed = Math.min(e.phyto, 0.94 * e.zoo * e.phyto * d);
  const hunted = Math.min(e.zoo, 0.31 * e.prey * e.zoo * d);
  const scavenged = Math.min(e.waste, 0.48 * e.prey * e.waste * d);
  const losses = (0.16 * e.algae + 0.22 * e.phyto + 0.16 * e.zoo + 0.093 * e.prey) * d;
  e.algae = unit(e.algae + growthA - 0.16 * e.algae * d);
  e.phyto = unit(e.phyto + growthP - 0.22 * e.phyto * d - grazed);
  e.zoo = unit(e.zoo + 0.61 * grazed - 0.16 * e.zoo * d - hunted);
  e.prey = unit(e.prey + 0.6 * hunted + 0.56 * scavenged - 0.093 * e.prey * d);
  e.waste = unit(e.waste - scavenged + 0.53 * losses + 0.19 * (grazed + hunted + scavenged) + 0.28 * lossD);
  e.algae = relax(e.algae, 0.55, 0.32 * exchange, d);
  e.phyto = relax(e.phyto, 0.53, 0.66 * exchange, d);
  e.zoo = relax(e.zoo, 0.57, 0.85 * exchange, d);
  e.prey = relax(e.prey, 0.54, 0.38 * exchange, d);
  e.nutrients = relax(e.nutrients, 0.44, 1.04 * exchange, d);
}
function microSchools(e, d, seconds2, food) {
  const g = e.web;
  const clean = unit(0.42 * e.quality + 0.58 * e.oxygen);
  const find = (0.33 + 0.67 * Math.sqrt(e.light)) * (1 - 0.72 * g.refuge) * (0.48 + 0.52 * clean);
  const eaten = Math.min(g.forage, 0.88 * find * g.hunters * g.forage * d);
  const rate = eaten / d;
  g.hunt = unit(rate / 0.18);
  const added = eaten * equivalents, progress = g.pending + added;
  const catches = Math.floor(progress);
  g.pending = progress - catches;
  if (catches) {
    g.captures += catches;
    g.lastCatch = e.lastUpdate + seconds2 * (1 - g.pending / added);
  }
  const gainF = 0.59 * food * (1 - g.forage) * clean;
  const gainH = 0.49 * (0.62 * eaten) * (1 - g.hunters) * clean;
  const lossF = 0.62 * g.forage * (0.057 + 0.16 * (1 - clean)) * d;
  const lossH = 0.35 * g.hunters * (0.096 + 0.18 * (1 - clean)) * d;
  g.forage = unit(g.forage - eaten + (gainF - lossF) / 0.62);
  g.hunters = unit(g.hunters + (gainH - lossH) / 0.35);
  const tide = 0.15 + 0.46 * e.habitat.flow;
  g.forage = relax(g.forage, 0.62 + 0.14 * g.refuge, tide, d);
  g.hunters = relax(g.hunters, 0.35, 0.58 * tide, d);
  e.waste = unit(e.waste + 0.25 * (food - gainF + 0.62 * eaten - gainH) + 0.51 * (lossF + lossH));
}
function webBalance(e) {
  const g = e.web;
  const weakest = Math.min(1, g.forage / 0.36, g.hunters / 0.25, g.recyclers / 0.21, e.zoo / 0.25, e.prey / 0.27, e.phyto / 0.3, e.algae / 0.35);
  g.balance = unit(0.4 * e.quality + 0.27 * e.oxygen + 0.21 * weakest + 0.12 * (1 - g.competition));
}

// src/sky.ts
var offset = 8 * 3600;
var day = 86400;
var latitude = 31.221;
var longitude = 121.545;
var weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=31.221&longitude=121.545&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FShanghai&forecast_days=2&timeformat=unixtime&wind_speed_unit=ms";
var clip = (v) => Math.min(1, Math.max(0, v));
function smooth(v) {
  const x = clip(v);
  return x * x * (3 - 2 * x);
}
var midnight = (now) => Math.floor((now + offset) / day) * day - offset;
var within = (n, a, b) => Number.isFinite(n) && n >= a && n <= b;
function parseData(raw, now) {
  const c = raw?.current, d = raw?.daily;
  if (raw?.timezone !== "Asia/Shanghai" || raw?.utc_offset_seconds !== offset || !c || !Array.isArray(d?.time) || !Array.isArray(d.sunrise) || !Array.isArray(d.sunset)) throw Error("Incorrect time zone or daylight table");
  if (!within(c.time, now - 3600, now + 300) || !within(c.temperature_2m, -60, 65) || !Number.isInteger(c.weather_code) || !within(c.weather_code, 0, 99) || !within(c.cloud_cover, 0, 100) || !within(c.precipitation, 0, 500) || !within(c.wind_speed_10m, 0, 120)) throw Error("Missing or outdated current weather");
  if (raw.current_units?.wind_speed_10m !== "m/s" || raw.current_units?.precipitation !== "mm" || raw.current_units?.temperature_2m !== "\xB0C") throw Error("Unexpected weather units");
  const days = d.time.slice(0, 2).map((date, i) => ({ date, rise: d.sunrise[i], set: d.sunset[i] }));
  if (!days.length || days.some((s, i) => s.date !== midnight(now) + i * day || !within(s.rise, s.date + 4 * 3600, s.date + 8 * 3600) || !within(s.set, s.date + 16 * 3600, s.date + 20 * 3600))) throw Error("Unexpected sunrise/sunset");
  return { fetched: now, days, weather: { observed: c.time, temp: c.temperature_2m, code: c.weather_code, cloud: c.cloud_cover, rain: c.precipitation, wind: c.wind_speed_10m } };
}
function solar(now) {
  const date = midnight(now), year = new Date((date + offset) * 1e3).getUTCFullYear();
  const yearStart = Date.UTC(year, 0, 1) / 1e3;
  const r = Math.PI / 180, a = 2 * Math.PI * (date + offset - yearStart) / (Date.UTC(year + 1, 0, 1) / 1e3 - yearStart);
  const { sin: sin8, cos: cos7, tan, acos } = Math;
  const eq = 229.18 * (75e-6 + 1868e-6 * cos7(a) - 0.032077 * sin8(a) - 0.014615 * cos7(2 * a) - 0.040849 * sin8(2 * a));
  const dec = 6918e-6 - 0.399912 * cos7(a) + 0.070257 * sin8(a) - 6758e-6 * cos7(2 * a) + 907e-6 * sin8(2 * a) - 2697e-6 * cos7(3 * a) + 148e-5 * sin8(3 * a);
  const half = acos(cos7(90.833 * r) / (cos7(latitude * r) * cos7(dec)) - tan(latitude * r) * tan(dec)) / r * 240;
  const noon = date + offset + (720 - 4 * longitude - eq) * 60;
  return { date, rise: Math.round(noon - half), set: Math.round(noon + half) };
}
function weatherName(c) {
  if (c === 0) return "\u6674";
  if (c === 1) return "\u5C11\u4E91";
  if (c === 2) return "\u591A\u4E91";
  if (c === 3) return "\u9634";
  if (c === 45 || c === 48) return "\u96FE";
  if (c >= 95) return "\u96F7\u96E8";
  if (c === 85 || c === 86) return "\u9635\u96EA";
  if (c >= 80 && c <= 82) return "\u9635\u96E8";
  if (c >= 71 && c <= 77) return "\u96EA";
  if ([56, 57, 66, 67].includes(c)) return "\u51BB\u96E8";
  if (c >= 51 && c <= 55) return "\u6BDB\u6BDB\u96E8";
  if (c === 61 || c === 63 || c === 65) return c === 61 ? "\u5C0F\u96E8" : c === 63 ? "\u4E2D\u96E8" : "\u5927\u96E8";
  return "\u5929\u6C14\u53D8\u5316\u4E2D";
}
function sceneSky(now, data, failed = false) {
  const info = data?.days.find((s) => s.date === midnight(now));
  const { rise, set: set2 } = info || solar(now);
  const morning = now < (rise + set2) / 2;
  const minutes = (morning ? now - rise : set2 - now) / 60;
  const night = 1 - smooth((minutes + 38) / 48), sun = smooth((minutes + 5) / 70);
  const twilight = (1 - night) * (1 - sun), daylight = (1 - night) * sun;
  const mix = [daylight, morning ? 0 : twilight, night, morning ? twilight : 0];
  const height = clip(Math.sin(Math.PI * clip((now - rise) / (set2 - rise))));
  const x = clip((now - rise) / (set2 - rise));
  const age = data ? now - data.weather.observed : Infinity;
  const w2 = data && age >= -300 && age <= 7200 ? data.weather : null;
  const status2 = !w2 ? "offline" : failed || age > 2100 || now - data.fetched > 1500 ? "cached" : "fresh";
  const code = w2?.code ?? -1;
  const snow = code >= 71 && code <= 77 || code === 85 || code === 86;
  const wet = code >= 51 && code <= 67 || code >= 80 && code <= 82 || code >= 95;
  const rain = w2 ? clip(Math.sqrt(w2.rain / 1.65) + (wet ? 0.19 : snow ? 0.1 : 0)) : 0;
  const cloud = w2 ? clip(w2.cloud / 100) : 0;
  const wind = w2 ? clip(w2.wind / 12) : 0;
  const fog = code === 45 || code === 48 ? 1 : snow ? 0.47 : 0;
  const name = w2 ? weatherName(code) : null;
  const stage = night > 0.56 ? "\u591C\u95F4" : twilight > 0.32 ? morning ? "\u6668\u66E6" : "\u66AE\u8272" : "\u767D\u5929";
  return {
    now,
    location: "\u4E0A\u6D77 \xB7 \u6D66\u4E1C",
    zone: "Asia/Shanghai",
    rise,
    set: set2,
    estimated: !info,
    mix,
    stage,
    height,
    x,
    status: status2,
    weather: w2 ? { ...w2, name } : null,
    cloud,
    wind,
    rain,
    fog,
    rest: clip(night + 0.27 * twilight + 0.11 * cloud + 0.065 * rain)
  };
}

// src/habitat.ts
var initial2 = { coral: 0.35, grass: 0.35, film: 0.18, plankton: 0.45, flow: 0.5 };
var clamp = (n) => Math.max(0, Math.min(1, n));
function restoreHabitat(saved) {
  if (saved === void 0) return { ...initial2 };
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) throw Error("invalid habitat");
  for (const key of Object.keys(initial2)) {
    const n = saved[key];
    if (!Number.isFinite(n) || n < 0 || n > 1) throw Error("invalid habitat " + key);
  }
  return saved;
}
function growHabitat(e, wind, seconds2) {
  const h = e.habitat, t = e.lastUpdate + seconds2 * 0.5;
  const drift = (now, goal, days) => now + (clamp(goal) - now) * -Math.expm1(-seconds2 / (day * days));
  const tidal = 0.43 + 0.24 * Math.sin(t * 2 * Math.PI / 44714);
  h.flow = drift(h.flow, tidal + 0.32 * clamp(wind), 4e-3);
  const vitality = clamp(1.25 * Math.min(e.quality, e.oxygen + 0.12) - 0.24);
  const fertilized = e.nutrients / (0.12 + e.nutrients);
  const lit = Math.sqrt(e.light);
  h.plankton = drift(h.plankton, 0.54 * e.phyto + 0.36 * e.zoo + 0.16 * h.flow, 0.11);
  h.film = drift(h.film, e.algae * (0.27 + 0.6 * lit + 0.33 * fertilized) + e.waste * 0.32 - h.flow * 0.11, 0.74);
  h.grass = drift(h.grass, vitality * (0.26 + fertilized * (0.26 + 1.52 * lit)), 1.65);
  h.coral = drift(h.coral, vitality * (0.39 + 0.44 * lit + 0.34 * h.plankton + 0.14 * h.flow - 0.31 * Math.max(0, h.film - 0.57)), 3.8);
}

// src/ecology.ts
var menus = [
  ["\u8089\u98DF", "\u5E95\u6816\u5C0F\u52A8\u7269", "prey", "prey", 1, 1],
  ["\u6742\u98DF", "\u85FB\u7C7B\u3001\u6D6E\u6E38\u52A8\u7269", "algae", "zoo", 0.7, 1],
  ["\u6742\u98DF", "\u6D6E\u6E38\u52A8\u7269\u3001\u85FB\u7C7B", "zoo", "algae", 0.72, 1.08],
  ["\u6742\u98DF", "\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u85FB\u7C7B", "prey", "algae", 0.61, 0.98],
  ["\u8349\u98DF", "\u7901\u9762\u85FB\u7C7B", "algae", "algae", 1, 1.04],
  ["\u8089\u98DF", "\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269", "zoo", "zoo", 1, 1.12],
  ["\u6742\u98DF", "\u6D6E\u6E38\u52A8\u7269\u3001\u6D6E\u6E38\u690D\u7269", "zoo", "phyto", 0.8, 1.13],
  ["\u8089\u98DF", "\u6D6E\u6E38\u52A8\u7269", "zoo", "zoo", 1, 1.12],
  ["\u6EE4\u98DF", "\u6D6E\u6E38\u52A8\u7269", "zoo", "zoo", 1, 0.68],
  ["\u8349\u98DF", "\u6D77\u85FB\u4E0E\u6D77\u8349", "algae", "algae", 1, 0.72],
  ["\u8089\u98DF", "\u5E95\u6816\u5C0F\u52A8\u7269", "prey", "prey", 1, 0.87],
  ["\u8089\u98DF", "\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269", "zoo", "zoo", 1, 1.18],
  ["\u8089\u98DF", "\u5E95\u6816\u5C0F\u52A8\u7269", "prey", "prey", 1, 0.89, true],
  ["\u6742\u98DF", "\u5C0F\u578B\u5E95\u6816\u52A8\u7269\u3001\u788E\u5C51", "prey", "waste", 0.67, 0.92],
  ["\u8150\u98DF", "\u6709\u673A\u788E\u5C51\u3001\u85FB\u7C7B", "waste", "algae", 0.76, 0.83, true],
  ["\u8089\u98DF", "\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u788E\u5C51", "prey", "waste", 0.85, 0.57, true],
  ["\u6DF7\u5408\u8425\u517B", "\u5171\u751F\u85FB\u4F9B\u80FD\u3001\u6D6E\u6E38\u52A8\u7269", "zoo", "zoo", 1, 0.48],
  ["\u6444\u98DF", "\u6D6E\u6E38\u690D\u7269\u3001\u6D6E\u6E38\u52A8\u7269", "phyto", "zoo", 0.85, 0.46, true]
];
var { max, min, abs, exp, sin, PI } = Math;
var unit2 = (x) => min(1, max(0, x));
var finite = (x) => Number.isFinite(x) && x >= 0;
var fraction = (x) => finite(x) && x <= 1;
var integer = (x) => Number.isSafeInteger(x) && x >= 0;
var waterFields = ["algae", "phyto", "zoo", "prey", "nutrients", "waste", "oxygen", "quality", "light"];
var personalFields = ["hunger", "energy", "health", "bold", "curiosity", "activity", "aggression"];
function verify(w2) {
  const e = w2.eco;
  if (!e || !e.fish || Array.isArray(e.fish) || typeof e.fish !== "object" || Object.keys(e.fish).length !== w2.animals.length || !waterFields.every((key) => fraction(e[key])) || !finite(e.day) || !finite(e.lastUpdate) || e.lastUpdate > 253402300799 || !integer(e.consumed) || !integer(e.uneaten) || !finite(e.natural)) throw Error("invalid reef ecology");
  let consumed = 0, natural2 = 0;
  for (const f of w2.animals) {
    const p = e.fish[f.id];
    if (!p || !personalFields.every((key) => fraction(p[key])) || !finite(p.ageDays) || !finite(p.mass) || p.mass < 0.86 || p.mass > 1.12 || !integer(p.fed) || !finite(p.natural) || typeof p.foraging !== "boolean" || p.kind !== menus[f.k][0] || p.diet !== menus[f.k][1]) throw Error("invalid resident ecology");
    consumed += p.fed;
    natural2 += p.natural;
  }
  if (consumed !== e.consumed || abs(natural2 - e.natural) > 1e-6 * max(1, natural2)) throw Error("invalid feeding totals");
  e.habitat = restoreHabitat(e.habitat);
  const legacy = e.web === void 0;
  e.web = restoreWeb(e.lastUpdate, e.web);
  if (legacy) webBalance(e);
  return e;
}
function sunlight(s) {
  const direct = unit2(s.height ?? 1 - (s.rest ?? 0));
  const diffuse = (s.mix?.[0] ?? direct) + 0.23 * ((s.mix?.[1] ?? 0) + (s.mix?.[3] ?? 0));
  return unit2((0.72 * direct + 0.28 * diffuse) * (1 - 0.39 * unit2(s.cloud ?? 0) - 0.14 * unit2(s.rain ?? 0) - 0.09 * unit2(s.fog ?? 0)));
}
function water(e) {
  e.quality = unit2(1 - 0.65 * e.waste - 0.44 * max(0, e.nutrients - 0.53) - 0.12 * max(0, e.phyto - 0.78) - 0.78 * max(0, 0.81 - e.oxygen));
  webBalance(e);
}
function initEco(w2, nowSec = Math.floor(Date.now() / 1e3), fresh = false) {
  if (w2.version >= 4 && !fresh) return verify(w2);
  if (!finite(nowSec)) throw Error("invalid ecology clock");
  const age = w2.tick / 15 / day;
  const e = {
    habitat: restoreHabitat(),
    web: restoreWeb(nowSec),
    fish: {},
    algae: 0.61,
    phyto: 0.56,
    zoo: 0.52,
    prey: 0.57,
    nutrients: 0.38,
    waste: 0.075,
    oxygen: 0.89,
    quality: 0,
    light: sunlight(sceneSky(nowSec, null)),
    day: age,
    consumed: 0,
    uneaten: 0,
    natural: 0,
    lastUpdate: nowSec
  };
  for (const f of w2.animals) {
    let seed = (Math.floor(f.seed * 4294967296) ^ Math.imul(f.id, 2654435761)) >>> 0;
    const random = () => {
      seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
      return seed / 4294967296;
    };
    const [kind, diet2] = menus[f.k];
    e.fish[f.id] = {
      kind,
      diet: diet2,
      ageDays: age,
      mass: 1,
      foraging: false,
      natural: 0,
      fed: 0,
      hunger: 0.48 + 0.22 * random(),
      energy: 0.79 + 0.16 * random(),
      health: 0.95 + 0.05 * random(),
      bold: 0.12 + 0.81 * random(),
      curiosity: 0.1 + 0.84 * random(),
      activity: 0.2 + 0.75 * random(),
      aggression: 0.06 + 0.78 * random()
    };
  }
  water(e);
  w2.eco = e;
  return e;
}
var satiation = (p) => 0.063 + 0.022 * (1 - p.activity);
function feedEco(w2, fishId) {
  const e = w2.eco, p = e.fish[fishId];
  if (!p) throw Error("unrecognized consumer");
  const benefit = min(satiation(p), p.hunger);
  p.hunger = unit2(p.hunger - benefit);
  p.energy = unit2(p.energy + 0.42 * benefit);
  p.foraging = false;
  p.fed++;
  e.consumed++;
  e.waste = unit2(e.waste + 52e-5 + 18e-4 * (1 - benefit / satiation(p)));
  water(e);
}
function wasteEco(w2, n) {
  if (!integer(n)) throw Error("invalid pellet count");
  const e = w2.eco;
  e.uneaten += n;
  e.waste = unit2(e.waste + n * 52e-4);
  water(e);
}
function relax2(x, target, rate, d) {
  return x + (target - x) * (1 - exp(-rate * d));
}
function regulation(e) {
  return unit2(max((0.79 - e.quality) / 0.32, (0.71 - e.oxygen) / 0.19, (e.waste - 0.28) / 0.49));
}
function advance(w2, sky2, seconds2) {
  const e = w2.eco, d = seconds2 / day, t = e.lastUpdate + seconds2 * 0.5;
  const light = e.light = sunlight(sky2);
  const night = unit2(sky2.mix?.[2] ?? sky2.rest ?? 1 - light);
  const tide = 0.84 + 0.16 * sin(t * 2 * PI / 44714);
  planktonCycle(e, tide, d);
  const demand = appetite();
  let consumption = 0, activity = 0, fry = 0;
  for (const f of w2.life?.young ?? []) {
    if (t < f.born || t >= f.depart) continue;
    fry += 0.14 + 0.86 * unit2((t - f.born) / (f.mature - f.born));
  }
  activity += fry;
  demand.zoo = d * fry * 10.5;
  demand.phyto = d * fry * 3.5;
  const shoals = e.web.forage * (0.48 + 0.52 * Math.sqrt(light)) * d;
  demand.zoo += shoals * 420;
  demand.phyto += shoals * 310;
  const meals = [];
  for (const f of w2.animals) {
    const p = e.fish[f.id];
    const [, , a, b, ratio, base, nocturnal] = menus[f.k];
    const awake = nocturnal ? night : 1 - night;
    const motion = (0.52 + 0.48 * awake) * (0.76 + 0.48 * p.activity);
    const metabolic = base * (0.49 + 0.55 * motion);
    activity += motion;
    p.ageDays += d;
    const symbiosis = f.k === 16 ? 0.78 * light : 0;
    p.hunger = unit2(p.hunger + max(0, metabolic - symbiosis) * d);
    const phase = sin(t % 3600 * 2 * PI / 3600 + f.seed * 42 + f.id * 0.94);
    const drive = unit2((p.hunger - 0.265 + 0.025 * p.curiosity) * 4.6);
    const bout = unit2((phase + 0.22) * 1.52 + 0.55 * drive);
    const hunting = unit2(0.135 + 0.76 * bout + 0.35 * max(0, p.hunger - 0.56));
    const urgency = unit2((p.hunger - 0.6) / 0.22);
    const opportunity = 0.34 + 0.66 * max(awake, 0.78 * urgency);
    const wanted = d * base * 3.65 * drive * hunting * opportunity / satiation(p);
    const first = wanted * ratio, second = wanted - first;
    demand[a] += first;
    demand[b] += second;
    meals.push({ p, a, b, first, second, motion, foraging: drive > 0.23 && hunting > 0.58 && (awake > 0.4 || p.hunger > 0.63) });
  }
  const share = rations(e, demand, d);
  const fryIntake = fry * d * (share.zoo * 10.5 + share.phyto * 3.5);
  e.waste = unit2(e.waste + fryIntake * 14e-5);
  microSchools(e, d, seconds2, shoals * (share.zoo * 420 + share.phyto * 310) * 36e-5);
  for (const { p, a, b, first, second, foraging, motion } of meals) {
    const actual = share[a] * first + share[b] * second;
    const intake = actual * satiation(p);
    p.hunger = unit2(p.hunger - intake);
    p.foraging = actual > 0 && foraging;
    consumption += actual;
    p.natural += actual;
    const resilience = min(e.oxygen + 0.08, e.quality + 0.11, 1);
    const fatigue = unit2((p.hunger - 0.48) * 1.88);
    const target = unit2(1.02 - 0.128 * motion - 0.51 * fatigue - 0.54 * (1 - resilience));
    p.energy = unit2(relax2(p.energy, target, 5.8, d) + 0.32 * intake);
    const stress = 0.65 * fatigue + 0.51 * max(0, 0.64 - p.energy) + 0.76 * max(0, 0.83 - e.quality) + 0.56 * max(0, 0.73 - e.oxygen);
    p.health = unit2(relax2(p.health, unit2(0.987 - stress), stress > 0.2 ? 1.48 : 0.87, d));
    const massTarget = 0.86 + 0.26 * unit2(0.622 + 0.93 * (0.384 - p.hunger) - 0.73 * (1 - p.health));
    p.mass = max(0.86, min(1.12, relax2(p.mass, massTarget, 0.39, d)));
  }
  e.natural += consumption;
  e.waste = unit2(e.waste + consumption * 14e-5);
  const response = regulation(e);
  if (response > 0) {
    e.waste *= Math.exp(-3.5 * response * d);
    e.nutrients = relax2(e.nutrients, 0.4, 1.9 * response, d);
    e.oxygen = relax2(e.oxygen, 0.91, 14 * response, d);
  }
  const air = 0.846 + 0.03 * (sky2.wind ?? 0) + 0.021 * tide;
  const dissolved = 0.032 * light * e.habitat.grass - 0.014 * e.web.recycle - 8e-3 * (e.web.forage + e.web.hunters);
  const oxygen = air + dissolved + 0.143 * light * (e.algae + e.phyto) - 0.41 * e.waste - 0.042 * (1 - light) * (e.algae + e.phyto) - 0.021 * activity / 48;
  e.oxygen = unit2(relax2(e.oxygen, unit2(oxygen), 10.4, d));
  water(e);
  growHabitat(e, sky2.wind ?? 0, seconds2);
  e.day += d;
  e.lastUpdate += seconds2;
}
function updateEco(w2, sky2, elapsedSeconds = 15) {
  if (!finite(elapsedSeconds)) throw Error("invalid ecology duration");
  if (elapsedSeconds > day) return catchUpEco(w2, w2.eco.lastUpdate + elapsedSeconds);
  for (let remaining = elapsedSeconds; remaining > 0; remaining -= 300) advance(w2, sky2, min(remaining, 300));
}
function catchUpEco(w2, nowSec, afterStep) {
  const e = w2.eco;
  if (!finite(nowSec) || nowSec > 253402300799) throw Error("invalid ecology clock");
  if (nowSec <= e.lastUpdate) return;
  const skipped = max(0, nowSec - e.lastUpdate - 30 * day);
  if (skipped) {
    e.day += skipped / day;
    e.lastUpdate += skipped;
    for (const f of w2.animals) e.fish[f.id].ageDays += skipped / day;
    afterStep?.(e.lastUpdate);
  }
  while (nowSec - e.lastUpdate > 1e-6) {
    const span = min(300, nowSec - e.lastUpdate);
    advance(w2, sceneSky(e.lastUpdate + span / 2, null), span);
    afterStep?.();
  }
  e.lastUpdate = nowSec;
}
var round = (n) => Math.round(n * 1e4) / 1e4;
function ecoSnapshot(w2) {
  const e = w2.eco, out = { ...e, web: { ...e.web }, habitat: { ...e.habitat }, fish: {}, day: round(e.day), natural: round(e.natural) };
  for (const key of waterFields) out[key] = round(e[key]);
  for (const f of w2.animals) {
    const p = e.fish[f.id];
    const q = { ...p, ageDays: round(p.ageDays), mass: round(p.mass), natural: round(p.natural) };
    for (const key of personalFields) q[key] = round(p[key]);
    out.fish[f.id] = q;
  }
  return out;
}

// src/traits.ts
var fields = ["hue", "density", "build", "bold", "curiosity", "activity", "aggression"];
var unit3 = (x) => Math.max(0, Math.min(1, x));
var valid2 = (x) => Number.isFinite(x) && x >= 0 && x <= 1;
function validGenes(g) {
  if (!g || typeof g !== "object" || Array.isArray(g) || Object.keys(g).length !== fields.length + 1) return false;
  const a = g;
  return typeof a.rare === "boolean" && fields.every((k) => valid2(a[k]));
}
function samples(id) {
  let state = (Math.imul(id, 2654435761) ^ 1919247718) >>> 0;
  return () => {
    state = Math.imul(1664525, state) + 1013904223 >>> 0;
    return state / 4294967296;
  };
}
function founderGenes(id, marking, p) {
  const roll = samples(id);
  return {
    hue: 0.075 + 0.85 * roll(),
    density: 0.55 * marking + 0.45 * roll(),
    build: 0.06 + 0.88 * roll(),
    rare: roll() < 0.0125,
    bold: p?.bold ?? 0.12 + 0.81 * roll(),
    curiosity: p?.curiosity ?? 0.1 + 0.84 * roll(),
    activity: p?.activity ?? 0.2 + 0.75 * roll(),
    aggression: p?.aggression ?? 0.06 + 0.78 * roll()
  };
}
function inheritGenes(id, mother, father) {
  const roll = samples(id);
  const child = {};
  for (const key of fields) {
    const share = 0.18 + 0.64 * roll();
    const centre = share * mother[key] + (1 - share) * father[key];
    const deviation = (roll() + roll() - 1) * (roll() < 0.075 ? 0.32 : 0.105);
    child[key] = unit3(centre + deviation);
  }
  child.rare = roll() < [0.0125, 0.27, 0.61][Number(mother.rare) + Number(father.rare)];
  return child;
}
function expressGenes(p, g) {
  p.bold = g.bold;
  p.curiosity = g.curiosity;
  p.activity = g.activity;
  p.aggression = g.aggression;
}
var matches = (g, h) => g.rare === h.rare && fields.every((key) => g[key] === h[key]);
function migrateGenes(life, eco) {
  const old = life.heredity === void 0;
  if (!old && life.heredity !== 1) throw Error("invalid heredity version");
  const entries = /* @__PURE__ */ new Map();
  function add(id, entry) {
    if (!Number.isSafeInteger(id) || !entry || !valid2(entry.marking)) throw Error("invalid inherited identity");
    const found = entries.get(id) ?? { copies: [] };
    if (found.copies.length && found.copies[0].marking !== entry.marking) throw Error("conflicting inherited pattern");
    if (old ? entry.genes !== void 0 : !validGenes(entry.genes)) throw Error("invalid inherited traits");
    found.copies.push(entry);
    entries.set(id, found);
    return found;
  }
  for (const [slot, p] of Object.entries(life.fish)) {
    const actor = eco.fish[+slot];
    if (!actor) throw Error("missing resident phenotype");
    add(p.uid, p).actor = actor;
  }
  for (const item of [...life.succession.outer, ...life.succession.log]) add(item.uid, item);
  for (const n of [...life.nests, ...life.young, ...life.archive]) {
    const { mother, father } = n.kin;
    add(mother.uid, mother);
    add(father.uid, father);
    if (!("hatch" in n)) add(n.id, n).parents = [mother.uid, father.uid];
  }
  const cache = /* @__PURE__ */ new Map(), visiting = /* @__PURE__ */ new Set();
  function resolve(id) {
    const hit = cache.get(id);
    if (hit) return hit;
    if (visiting.has(id)) throw Error("circular inherited traits");
    visiting.add(id);
    const { copies, actor, parents } = entries.get(id);
    const first = copies[0];
    const g = parents ? inheritGenes(id, resolve(parents[0]), resolve(parents[1])) : old ? founderGenes(id, first.marking, actor) : first.genes;
    if (!validGenes(g) || !old && copies.some((item) => !matches(g, item.genes))) throw Error("conflicting inherited traits");
    if (actor && !old && (actor.bold !== g.bold || actor.curiosity !== g.curiosity || actor.activity !== g.activity || actor.aggression !== g.aggression)) throw Error("inconsistent resident phenotype");
    cache.set(id, g);
    visiting.delete(id);
    return g;
  }
  for (const id of entries.keys()) resolve(id);
  if (old) {
    for (const [id, { copies, actor }] of entries) {
      const g = cache.get(id);
      for (const item of copies) item.genes = { ...g };
      if (actor) expressGenes(actor, g);
    }
    life.heredity = 1;
  }
  return life;
}

// src/succession.ts
var day2 = 86400;
var unit4 = (n) => Number.isFinite(n) && n >= 0 && n <= 1;
var int = Number.isSafeInteger;
var natural = (n) => int(n) && n >= 0;
var chance = (n) => {
  const v = Math.sin(n * 17.63 + 5.21) * 87482.12;
  return v - Math.floor(v);
};
var endOf = (elder, id) => elder + Math.round((45 + 72 * chance(id)) * day2);
function emptySuccession() {
  return { deaths: 0, returns: 0, immigrants: 0, outer: [], log: [] };
}
function founder(p, slot, now) {
  const end = Math.max(endOf(p.elder, slot), now + Math.round((7 + chance(slot + 1) * 28) * day2));
  return { ...p, uid: slot, generation: 1, origin: "\u539F\u4F4F", nest: 0, end, parents: [], ancestors: [], fedBase: 0, naturalBase: 0 };
}
function capture(w2, mother, father) {
  function parent(slot) {
    const { uid, generation, born, marking, sex, ancestors } = w2.life.fish[slot];
    return { uid, generation, born, marking, sex, genes: w2.life.fish[slot].genes, ancestors: [...ancestors], name: w2.names?.[slot] ?? "" };
  }
  return { mother: parent(mother), father: parent(father) };
}
var nextGeneration = (kin) => Math.max(kin.mother.generation, kin.father.generation) + 1;
function related(a, b) {
  return a.uid === b.uid || b.ancestors.includes(a.uid) || a.ancestors.includes(b.uid) || a.ancestors.some((n) => b.ancestors.includes(n));
}
function offshore(l, y) {
  const { id: uid, k, born, mature, elder, marking, sex, generation, nest, depart, name, kin } = y;
  const parents = [kin.mother.uid, kin.father.uid];
  const ancestors = [...parents, ...kin.mother.ancestors.slice(0, 2), ...kin.father.ancestors.slice(0, 2)];
  const f = { uid, k, born, mature, elder, marking, sex, generation, nest, depart, name, parents, ancestors, genes: y.genes };
  const outer = l.succession.outer;
  outer.push(f);
  const pool = outer.filter((a) => a.k === k && a.sex === sex);
  if (pool.length > 2) outer.splice(outer.indexOf(pool[0]), 1);
}
function migrateLineage(w2) {
  const l = w2.life;
  if (l.succession !== void 0) return;
  for (const [id, p] of Object.entries(l.fish)) {
    if (!p || "uid" in p || "generation" in p) throw Error("partial lineage");
    l.fish[+id] = founder(p, +id, l.now);
  }
  l.succession = emptySuccession();
  for (const n of l.nests) n.kin = capture(w2, n.mother, n.father);
  for (const y of [...l.young, ...l.archive]) {
    y.kin = capture(w2, y.mother, y.father);
    y.generation = nextGeneration(y.kin);
  }
  for (const y of l.archive) if (y.elder > l.now) offshore(l, y);
  for (const e of l.events) {
    e.motherUid = e.mother;
    e.fatherUid = e.father;
  }
}
function pick(w2, slot, k, sex) {
  const l = w2.life, outer = l.succession.outer;
  const mates = w2.animals.filter((a) => a.k === k && l.fish[a.id].sex !== sex && (k !== 2 || slot >= 8 === a.id >= 8)).map((f) => l.fish[f.id]);
  for (let i = 0; i < outer.length; i++) {
    const f = outer[i];
    if (f.k !== k || f.sex !== sex || f.depart >= l.now || !mates.some((p) => !related(f, p))) continue;
    outer.splice(i, 1);
    const album = l.archive.find((y) => y.id === f.uid);
    if (album) album.returned = l.now;
    return f;
  }
}
function forget(w2, id) {
  if (w2.names) delete w2.names[id];
  const social = w2.social;
  if (social) {
    const { fish, call } = social;
    for (const p of Object.values(fish)) {
      if (p.friend === id) p.friend = p.bond = 0;
      if (p.rival === id) p.rival = p.rivalSeconds = 0;
    }
    fish[id] = { trust: 0, bond: 0, friend: 0, rival: 0, rivalSeconds: 0 };
    if (call) {
      call.ids = call.ids.filter((i) => i !== id);
      call.met = call.met.filter((i) => i !== id);
      if (!call.ids.length) social.call = null;
    }
  }
  if (w2.behavior) {
    for (const p of Object.values(w2.behavior)) if (p.target === id) {
      p.mode = "\u5DE1\u6E38";
      p.target = p.until = p.blend = 0;
    }
    w2.behavior[id] = {
      mode: "\u5DE1\u6E38",
      target: 0,
      ink: 0,
      sand: 0,
      buried: 0,
      until: 0,
      cooldown: 0,
      alarm: -1e3,
      route: (w2.tick ?? 0) / 15,
      blend: 0,
      foodMemory: 0,
      foodX: 0,
      foodY: 0,
      fearMemory: 0,
      fearX: 0,
      fearY: 0,
      memoryAt: 0
    };
  }
}
function replace(w2, slot, k, traits2) {
  const l = w2.life, s = l.succession, at = l.now, old = l.fish[slot];
  const name = w2.names?.[slot] ?? "", sex = old.sex;
  const y = pick(w2, slot, k, sex);
  const origin = y ? "\u56DE\u6E38" : "\u8FC1\u5165", uid = y?.uid ?? -++s.immigrants;
  if (y) s.returns++;
  const successorName = y?.name ?? "";
  const { born, marking, mature, elder } = y ?? traits2(k, sex, at - Math.round((45 + 65 * chance(uid)) * day2), chance(uid + 77));
  const e = w2.eco.fish[slot];
  const next = {
    uid,
    sex,
    born,
    mature,
    elder,
    marking,
    origin,
    end: endOf(elder, uid),
    nextPair: Math.max(old.nextPair, at + 2 * day2),
    generation: y?.generation ?? 1,
    nest: y?.nest ?? 0,
    parents: y?.parents ?? [],
    ancestors: y?.ancestors ?? [],
    fedBase: e.fed,
    naturalBase: e.natural
  };
  l.fish[slot] = next;
  Object.assign(e, {
    ageDays: 0,
    hunger: 0.34,
    health: 0.97,
    energy: 0.89,
    mass: 1,
    foraging: false,
    bold: 0.12 + 0.81 * chance(uid + 121),
    curiosity: 0.1 + 0.84 * chance(uid + 122),
    activity: 0.2 + 0.75 * chance(uid + 123),
    aggression: 0.06 + 0.78 * chance(uid + 124)
  });
  next.genes = y?.genes ?? founderGenes(uid, marking, e);
  expressGenes(e, next.genes);
  forget(w2, slot);
  if (successorName && w2.names) w2.names[slot] = successorName;
  s.deaths++;
  s.log.push({
    at,
    k,
    slot,
    genes: old.genes,
    uid: old.uid,
    born: old.born,
    name,
    generation: old.generation,
    sex: old.sex,
    marking: old.marking,
    successor: uid,
    successorName,
    origin,
    nextGeneration: next.generation
  });
  if (s.log.length > 32) s.log.shift();
}
function settle(w2, traits2, end) {
  const l = w2.life, s = l.succession;
  for (let i = s.outer.length - 1; i >= 0; i--) if (s.outer[i].elder <= l.now) s.outer.splice(i, 1);
  for (const { id, k } of w2.animals) {
    const p = l.fish[id];
    if (!p || p.end > l.now) continue;
    const n = l.nests.find((n2) => n2.mother === id || n2.father === id);
    if (n) p.end = n.hatch + 3600;
    else if (end - l.now < 30 && w2.events?.some((e) => e.ids.includes(id))) p.end = end + 30;
    else replace(w2, id, k, traits2);
  }
}
function validateLineage(w2, validName2, validTraits2) {
  const l = w2.life, s = l.succession;
  if (!s || ![s.deaths, s.returns, s.immigrants].every(natural) || s.deaths !== s.returns + s.immigrants || !Array.isArray(s.log) || s.log.length !== Math.min(32, s.deaths) || !Array.isArray(s.outer) || s.outer.length > 32)
    throw Error("invalid succession");
  const species = new Map(w2.animals.filter((f) => f.k < 8).map((f) => [f.id, f.k]));
  const uid = (v, k) => int(v) && (v < 0 ? v >= -s.immigrants : v < 1e3 ? species.get(v) === k : v < 1e3 + (l.serial - 1) * 2);
  const gen = (v) => int(v) && v > 0 && v <= l.serial;
  const validKin = (ids, id, k) => Array.isArray(ids) && [0, 2, 4, 6].includes(ids.length) && ids.every((n) => uid(n, k) && n !== id) && new Set(ids).size === ids.length;
  const seen = /* @__PURE__ */ new Set();
  const register = (f, k) => {
    if (!uid(f.uid, k) || seen.has(f.uid) || !gen(f.generation) || !validKin(f.ancestors, f.uid, k) || !Array.isArray(f.parents) || f.parents.length !== (f.uid >= 1e3 ? 2 : 0) || f.ancestors.length < f.parents.length || f.parents.some((v, i) => f.ancestors[i] !== v) || (f.uid >= 1e3 ? f.nest !== 1 + Math.floor((f.uid - 1e3) / 2) || f.generation < 2 : f.nest !== 0 || f.generation !== 1 || f.ancestors.length !== 0)) throw Error("invalid identity");
    seen.add(f.uid);
  };
  for (const { id, k } of w2.animals) {
    if (k >= 8) continue;
    const p = l.fish[id], e = w2.eco.fish[id];
    register(p, k);
    if (p.uid > 0 && p.uid < 1e3 && p.uid !== id || p.origin !== (p.uid === id ? "\u539F\u4F4F" : p.uid < 0 ? "\u8FC1\u5165" : "\u56DE\u6E38") || !int(p.end) || p.end <= l.now || p.end <= p.elder || !natural(p.fedBase) || p.fedBase > e.fed || !Number.isFinite(p.naturalBase) || p.naturalBase < 0 || p.naturalBase > e.natural) throw Error("invalid lifetime");
  }
  const pools = /* @__PURE__ */ new Map();
  for (const f of s.outer) {
    if (!validTraits2(f) || !speciesHas(f.k) || f.uid < 1e3 || !validName2(f.name) || !natural(f.depart) || f.depart <= f.mature || f.depart > l.now || f.elder <= l.now) throw Error("invalid outer reef");
    register(f, f.k);
    const key = f.k + f.sex;
    const size = (pools.get(key) ?? 0) + 1;
    if (size > 2) throw Error("outer reef capacity");
    pools.set(key, size);
  }
  function speciesHas(k) {
    return int(k) && k >= 0 && k <= 7;
  }
  const retired = /* @__PURE__ */ new Set(), successors = /* @__PURE__ */ new Set();
  const latest = /* @__PURE__ */ new Map();
  let last = 0;
  for (const r of s.log) {
    if (!r || !int(r.at) || r.at < last || r.at > l.now || species.get(r.slot) !== r.k || !uid(r.uid, r.k) || !uid(r.successor, r.k) || r.successor === r.uid || seen.has(r.uid) || retired.has(r.uid) || successors.has(r.successor) || r.uid > 0 && r.uid < 1e3 && r.uid !== r.slot || latest.has(r.slot) && latest.get(r.slot) !== r.uid || !int(r.born) || r.born >= r.at || !unit4(r.marking) || r.sex !== l.fish[r.slot]?.sex || !validName2(r.name) || !validName2(r.successorName) || !gen(r.generation) || !gen(r.nextGeneration) || (r.origin === "\u56DE\u6E38" ? r.successor < 1e3 : r.origin !== "\u8FC1\u5165" || r.successor >= 0)) throw Error("invalid memorial");
    retired.add(r.uid);
    successors.add(r.successor);
    latest.set(r.slot, r.successor);
    last = r.at;
  }
  for (const [slot, id] of latest) if (l.fish[slot].uid !== id) throw Error("invalid successor");
  const fromSlot = (id, k, slot) => uid(id, k) && (id < 0 || id >= 1e3 || id === slot);
  for (const e of l.events) if (!fromSlot(e.motherUid, e.k, e.mother) || !fromSlot(e.fatherUid, e.k, e.father) || e.motherUid === e.fatherUid)
    throw Error("invalid parent identity");
  function validParent(p, k, sex, t) {
    return p && uid(p.uid, k) && p.sex === sex && gen(p.generation) && validName2(p.name) && int(p.born) && p.born + 15 * day2 <= t && unit4(p.marking) && validKin(p.ancestors, p.uid, k);
  }
  const kinByNest = /* @__PURE__ */ new Map();
  for (const f of [...l.nests, ...l.young, ...l.archive]) {
    const k = f.k, t = "hatch" in f ? f.paired : f.paired ?? f.born, kin = f.kin;
    if (!kin || !validParent(kin.mother, k, "\u96CC", t) || !validParent(kin.father, k, "\u96C4", t) || related(kin.mother, kin.father))
      throw Error("invalid family lineage");
    if (!fromSlot(kin.mother.uid, k, f.mother) || !fromSlot(kin.father.uid, k, f.father)) throw Error("invalid parent slot");
    if ("hatch" in f) {
      if (kin.mother.uid !== l.fish[f.mother].uid || kin.father.uid !== l.fish[f.father].uid || kin.mother.marking !== l.fish[f.mother].marking || kin.father.marking !== l.fish[f.father].marking)
        throw Error("invalid active parents");
    } else {
      if (f.generation !== nextGeneration(kin) || seen.has(f.id) && !("name" in f)) throw Error("invalid generation");
      if ("name" in f && f.returned !== void 0 && (!int(f.returned) || f.returned <= f.depart || f.returned > l.now || s.outer.some((y) => y.uid === f.id))) throw Error("invalid return");
      const mark = JSON.stringify(kin);
      if (kinByNest.has(f.nest) && kinByNest.get(f.nest) !== mark) throw Error("inconsistent parent snapshots");
      kinByNest.set(f.nest, mark);
    }
  }
}

// src/life.ts
var stages = ["\u7ED3\u5BF9\u6C42\u5076", "\u4EA7\u5375", "\u5B75\u5316", "\u957F\u6210\u5E7C\u9C7C", "\u6027\u6210\u719F", "\u8FC1\u5F80\u5916\u7901", "\u6682\u7F13\u7E41\u6B96"];
var H = 3600;
var D = 24 * H;
var capacity = 12;
var historyLimit = 48;
var archiveLimit = 12;
var timing = [
  [473, 663, 54, 8, 25, 12],
  [1142, 649, 42, 9, 28, 14],
  [320, 590, 36, 7, 20, 9],
  [1003, 704, 60, 8, 26, 13],
  [1240, 590, 48, 9, 27, 12],
  [550, 690, 30, 6, 18, 8],
  [437, 639, 45, 6, 16, 8],
  [1083, 680, 33, 7, 19, 10]
];
var order = [2, 6, 1, 5, 0, 7, 4, 3];
var rand = (s) => {
  const v = 1e4 * Math.sin(s * 7.81 + 1.3);
  return v - Math.floor(v);
};
var windowAfter = (t) => {
  const localMidnight = Math.floor((t + 8 * H) / D) * D - 8 * H;
  const dawn = localMidnight + 6.5 * H, dusk = dawn + 11 * H;
  return t < dawn ? dawn : t < dusk ? dusk : dawn + D;
};
function traits(k, sex, born, marking) {
  const mature = born + timing[k][4] * D + Math.round((marking - 0.5) * D);
  return { sex, born, mature, elder: born + Math.round((216 + 138 * marking) * D), marking };
}
function event(l, type, f) {
  const { k, mother, father } = f;
  const details = "nest" in f ? { nest: f.nest, child: f.id, count: 1 } : { nest: f.id, count: f.count };
  l.events.push({ at: l.now, type, k, mother, father, motherUid: f.kin.mother.uid, fatherUid: f.kin.father.uid, ...details });
  if (l.events.length > historyLimit) l.events.shift();
}
var reserved = (l) => l.nests.reduce((n, s) => n + s.count, l.young.length);
function fit(e, id) {
  const p = e.fish[id];
  return e.quality >= 0.72 && e.oxygen >= 0.63 && p.health >= 0.76 && p.energy >= 0.56 && p.hunger < 0.77;
}
function canSpawn(e, f) {
  return fit(e, f.mother) && fit(e, f.father);
}
function pair(l, w2) {
  const free = capacity - reserved(l);
  if (!free || l.nests.length >= 4) return;
  const ready = w2.animals.filter((f) => {
    const p = l.fish[f.id];
    return p && p.mature <= l.now && p.nextPair <= l.now && fit(w2.eco, f.id) && !l.nests.some((n2) => n2.k === f.k);
  });
  const candidates = [];
  for (const a of ready) {
    const p = l.fish[a.id];
    if (p.sex !== "\u96CC") continue;
    for (const b of ready) {
      const q = l.fish[b.id];
      if (b.k !== a.k || q.sex !== "\u96C4" || related(p, q) || a.k === 2 && a.id >= 8 !== b.id >= 8) continue;
      const siblings = l.young.filter((y2) => y2.k === a.k).length;
      candidates.push({ k: a.k, mother: a.id, father: b.id, siblings, due: Math.max(p.nextPair, q.nextPair) });
    }
  }
  const best = candidates.sort((a, b) => a.siblings - b.siblings || a.due - b.due)[0];
  if (!best) return;
  const { k, mother, father } = best, id = l.serial++;
  const [cx, cy, hours] = timing[k], first = id === 1 && mother === 5 && father === 6;
  const x = first ? cx : k === 2 && mother >= 8 ? 1330 : cx + Math.round(44 * rand(id) - 22);
  const y = first ? cy : cy + Math.round(24 * rand(id + 8) - 12);
  const paired = l.now, laid = paired + (first ? 600 : 300 + Math.round(600 * rand(id + 7)));
  const hatch2 = laid + hours * H;
  const count2 = Math.min(free, first || rand(id + 19) > 0.6 ? 2 : 1);
  const n = { id, k, x, y, mother, father, paired, laid, hatch: hatch2, count: count2, kin: capture(w2, mother, father) };
  l.nests.push(n);
  event(l, "\u7ED3\u5BF9\u6C42\u5076", n);
}
function lay(l, n, e) {
  const ok = canSpawn(e, n);
  for (const id of [n.mother, n.father]) {
    const p = l.fish[id];
    const recovery = l.now >= p.elder ? 15 : timing[n.k][5];
    p.nextPair = l.now + (ok ? recovery * D : 12 * H);
  }
  if (!ok) l.nests.splice(l.nests.indexOf(n), 1);
  event(l, ok ? "\u4EA7\u5375" : "\u6682\u7F13\u7E41\u6B96", n);
}
function patternOf(l, f) {
  return {
    mother: f.kin?.mother.marking ?? l.fish[f.mother].marking,
    father: f.kin?.father.marking ?? l.fish[f.father].marking,
    variation: f.variation
  };
}
function patternValue(l, f) {
  const { mother, father, variation } = patternOf(l, f);
  return 0.4 * (mother + father) + 0.2 * variation;
}
function hatchlings(l, n) {
  const { k, x, y, mother, father, paired, laid, hatch: born, count: count2 } = n;
  const kids = [];
  for (let i = 0; i < n.count; i++) {
    const id = 1e3 + (n.id - 1) * 2 + i;
    const variation = rand(id);
    const kin = structuredClone(n.kin), generation = nextGeneration(kin);
    const marking = patternValue(l, { mother, father, variation, kin });
    const profile = traits(k, rand(id + 19) < 0.5 ? "\u96CC" : "\u96C4", born, marking);
    const grown = born + timing[k][3] * D + Math.round((marking - 0.5) * D);
    const depart = profile.mature + D + Math.round(rand(id + 31) * D);
    const genes = inheritGenes(id, kin.mother.genes, kin.father.genes);
    kids.push({ id, kin, genes, generation, nest: n.id, k, x, y, mother, father, ...profile, grown, depart, variation, paired, laid, count: count2 });
  }
  return kids;
}
function hatch(l, n) {
  const kids = hatchlings(l, n);
  l.young.push(...kids);
  l.hatched += kids.length;
  l.nests.splice(l.nests.indexOf(n), 1);
  event(l, "\u5B75\u5316", n);
}
function recordDeparture(l, y, name) {
  const departure = { ...y, name };
  l.archive.push(departure);
  offshore(l, departure);
  const clutches = new Set(l.archive.map((f) => f.nest).reverse());
  if (clutches.size <= archiveLimit) return;
  const live = new Set(l.young.map((f) => f.nest));
  const expired = [...clutches].reverse().find((id) => !live.has(id));
  l.archive = l.archive.filter((f) => f.nest !== expired);
}
function skipPairings(w2, cutoff) {
  const l = w2.life;
  if (l.nextCheck < cutoff) l.nextCheck = windowAfter(cutoff);
}
function advanceLife(w2) {
  const l = w2.life, e = w2.eco, end = Math.floor(e.lastUpdate);
  if (!Number.isSafeInteger(end) || end < 0) throw Error("invalid life clock");
  if (l.now >= end) return;
  if (l.nextCheck < end - 30 * D) l.nextCheck = windowAfter(end - 30 * D);
  while (l.now < end) {
    let at = Math.min(end, l.nextCheck);
    for (const p of Object.values(l.fish)) at = Math.min(at, p.end);
    for (const n of l.nests) at = Math.min(at, l.now < n.laid ? n.laid : n.hatch);
    for (const y of l.young) at = Math.min(at, l.now < y.grown ? y.grown : l.now < y.mature ? y.mature : y.depart);
    if (!(at > l.now)) throw Error("invalid life schedule");
    l.now = at;
    for (const y of [...l.young]) {
      if (at === y.grown) event(l, "\u957F\u6210\u5E7C\u9C7C", y);
      if (at === y.mature) event(l, "\u6027\u6210\u719F", y);
      if (at === y.depart) {
        event(l, "\u8FC1\u5F80\u5916\u7901", y);
        l.young.splice(l.young.indexOf(y), 1);
        l.departed++;
        recordDeparture(l, y, w2.names?.[y.id] ?? "");
      }
    }
    for (const n of [...l.nests]) {
      if (at === n.laid) lay(l, n, e);
      if (at === n.hatch) hatch(l, n);
    }
    settle(w2, traits, end);
    if (at === l.nextCheck) {
      pair(l, w2);
      l.nextCheck = windowAfter(at);
    }
  }
}
function initLife(w2) {
  const now = Math.floor(w2.eco.lastUpdate);
  if (!Number.isSafeInteger(now) || now < 0) throw Error("invalid life clock");
  if (w2.version >= 5) return migrateGenes(verify2(w2, now), w2.eco);
  const l = { succession: emptySuccession(), now, fish: {}, nests: [], young: [], events: [], archive: [], hatched: 0, departed: 0, serial: 1, nextCheck: windowAfter(now + 6 * H) };
  const groups = Array(8).fill(0);
  for (const { id, k, seed } of w2.animals) {
    if (k >= 8) continue;
    const rank = groups[k]++;
    const sex = k === 2 ? id === 5 || id === 8 ? "\u96CC" : "\u96C4" : rank % 2 ? "\u96C4" : "\u96CC";
    const born = now - Math.round((35 + rand(seed + id) * 165) * D);
    const nextPair = now + order.indexOf(k) * 18 * H + Math.floor(rank / 2) * 2 * D;
    l.fish[id] = founder({ ...traits(k, sex, born, rand(id + seed * 8)), nextPair }, id, now);
  }
  w2.life = l;
  migrateGenes(l, w2.eco);
  pair(l, w2);
  return l;
}
var int2 = Number.isSafeInteger;
var count = (n) => int2(n) && n >= 0;
var within2 = (n, a, b) => int2(n) && n >= a && n <= b;
function validTraits(p) {
  return p && (p.sex === "\u96CC" || p.sex === "\u96C4") && int2(p.born) && int2(p.mature) && int2(p.elder) && within2(p.mature - p.born, 15 * D, 30 * D) && p.elder > p.mature && Number.isFinite(p.marking) && p.marking >= 0 && p.marking <= 1;
}
function recoverDetails(l, y) {
  y.variation = rand(y.id);
  const entries = l.events.filter((e) => e.nest === y.nest);
  const pairing = entries.find((e) => e.type === "\u7ED3\u5BF9\u6C42\u5076");
  const laying = entries.find((e) => e.type === "\u4EA7\u5375");
  const hatch2 = entries.find((e) => e.type === "\u5B75\u5316");
  if (laying) y.laid = laying.at;
  if (pairing && laying) y.paired = pairing.at;
  if (hatch2) y.count = hatch2.count;
  else if (l.young.some((f) => f.nest === y.nest && f.id !== y.id) || y.id % 2 || entries.some((e) => e.child && e.child !== y.id)) y.count = 2;
}
function validArchiveName(s) {
  return typeof s === "string" && s.trim() === s && [...s].length <= 12 && /^[\p{L}\p{N}\p{M} ·_-]*$/u.test(s);
}
function verify2(w2, now) {
  const l = w2.life;
  const residents = w2.animals.filter((f) => f.k < 8);
  if (!l || l.now !== now || !within2(l.nextCheck, now + 1, now + D) || !within2(l.serial, 1, 1e8) || !l.fish || Array.isArray(l.fish) || typeof l.fish !== "object" || Object.keys(l.fish).length !== residents.length || !Array.isArray(l.events) || l.events.length > historyLimit || !Array.isArray(l.nests) || l.nests.length > 4 || !Array.isArray(l.young) || l.young.length > capacity || !count(l.hatched) || !count(l.departed) || l.hatched !== l.departed + l.young.length || l.hatched > 2 * (l.serial - 1)) throw Error("invalid life record");
  const legacy = l.archive === void 0;
  if (legacy) l.archive = [];
  if (!Array.isArray(l.archive) || l.archive.length > Math.min(archiveLimit * 2, l.departed)) throw Error("invalid family archive");
  migrateLineage(w2);
  const species = new Map(residents.map((f) => [f.id, f.k]));
  for (const { id } of residents) {
    const p = l.fish[id];
    if (!validTraits(p) || p.mature > now || !within2(p.nextPair, 0, now + 15 * D)) throw Error("invalid life profile");
  }
  const parents = ({ k, mother, father }, at, active = false) => {
    const a = l.fish[mother], b = l.fish[father];
    return within2(k, 0, 7) && species.get(mother) === k && species.get(father) === k && a.sex === "\u96CC" && b.sex === "\u96C4" && (!active || a.mature <= at && b.mature <= at);
  };
  const site2 = (f) => within2(f.x, 0, 1600) && within2(f.y, 0, 900);
  const records = /* @__PURE__ */ new Map();
  function family(id, p) {
    if (!within2(id, 1, l.serial - 1)) return false;
    const other = records.get(id);
    if (!other) {
      records.set(id, p);
      return true;
    }
    return other.k === p.k && other.mother === p.mother && other.father === p.father;
  }
  const nests = /* @__PURE__ */ new Set(), kinds = /* @__PURE__ */ new Set();
  for (const n of l.nests) {
    if (!n || !family(n.id, n) || nests.has(n.id) || kinds.has(n.k) || !parents(n, n.paired, true) || !site2(n) || !within2(n.count, 1, 2) || !within2(n.paired, 0, now) || !within2(n.laid, n.paired + 300, n.paired + 900) || !within2(n.hatch, n.laid + D, n.laid + 3 * D) || n.hatch <= now)
      throw Error("invalid nest");
    nests.add(n.id);
    kinds.add(n.k);
  }
  if (reserved(l) > capacity) throw Error("invalid nursery capacity");
  const childIds = /* @__PURE__ */ new Set();
  const childId = (id, nest) => within2(id, 1e3 + (nest - 1) * 2, 1001 + (nest - 1) * 2);
  let previous2 = 0;
  for (const e of l.events) {
    if (!e || !stages.includes(e.type) || !within2(e.at, previous2, now) || !family(e.nest, e) || !parents(e, e.at) || !within2(e.count, 1, 2) || (["\u957F\u6210\u5E7C\u9C7C", "\u6027\u6210\u719F", "\u8FC1\u5F80\u5916\u7901"].includes(e.type) ? !childId(e.child, e.nest) || e.count !== 1 : e.child !== void 0)) throw Error("invalid life event");
    previous2 = e.at;
  }
  const siblings = /* @__PURE__ */ new Map();
  const archived = /* @__PURE__ */ new Set();
  previous2 = 0;
  for (const y of l.archive) {
    if (!y || !within2(y.depart, previous2, now) || !validArchiveName(y.name)) throw Error("invalid departure");
    previous2 = y.depart;
    archived.add(y.nest);
  }
  if (archived.size > archiveLimit) throw Error("too many archived families");
  for (const y of l.young) if (!y || y.depart <= now) throw Error("expired nursery record");
  for (const y of [...l.archive, ...l.young]) {
    if (!validTraits(y) || !family(y.nest, y) || nests.has(y.nest) || !childId(y.id, y.nest) || childIds.has(y.id) || !parents(y, y.born) || !site2(y) || !within2(y.born, 0, now) || !within2(y.grown, y.born + 5 * D, y.born + 10 * D) || !within2(y.depart, y.mature + D, y.mature + 2 * D)) throw Error("invalid young fish");
    if (legacy) recoverDetails(l, y);
    if (!Number.isFinite(y.variation) || y.variation < 0 || y.variation > 1 || Math.abs(patternValue(l, y) - y.marking) > 1e-9 || y.paired !== void 0 && (!within2(y.paired, 0, y.born) || !within2(y.laid, y.paired + 300, y.paired + 900)) || y.laid !== void 0 && !within2(y.laid, y.born - 3 * D, y.born - D) || y.count !== void 0 && !within2(y.count, y.id % 2 ? 2 : 1, 2)) throw Error("invalid family details");
    const sibling = siblings.get(y.nest);
    if (sibling && (sibling.born !== y.born || sibling.x !== y.x || sibling.y !== y.y || sibling.laid !== y.laid || sibling.paired !== y.paired || sibling.count !== 2 || y.count !== 2)) throw Error("conflicting sibling records");
    siblings.set(y.nest, y);
    childIds.add(y.id);
  }
  validateLineage(w2, validArchiveName, validTraits);
  return l;
}

// src/feeding.ts
var { sin: sin2, cos, max: max2, min: min2, hypot } = Math;
var pellets = 18;
var diet = [1, 3, 5, 14, 16, 17, 37, 53];
function visibleFish(f, index, tier) {
  return tier === 2 || tier === 1 && index < 29 || tier === 0 && (f.k <= 7 ? diet.includes(f.id) : [93, 96, 97, 98, 99, 100, 101, 102, 104, 106].includes(f.id));
}
function grain(e, i, tick) {
  const age = max2(0, (tick - e.start) / 15);
  const angle2 = i * 2.39996 + e.serial * 1.07;
  const r = Math.sqrt(i + 0.9) * (4.4 + min2(age, 5) * 2.1);
  const x = min2(1567, max2(33, e.x + cos(angle2) * r + sin2(age * 0.66 + i) * min2(17, age)));
  const y = min2(743, e.y - 14 + age * (6.3 + i % 5 * 0.57)) + sin2(angle2) * r * 0.64;
  return { x, y, z: 96 + 38 * cos(angle2 * 3.1) };
}
var jaw = [-0.06, -0.028, -0.012, -0.079, -0.055, 0.011, 0.012, 6e-3];
function mouth(f) {
  const scale = f.L * (1 + f.z * 85e-5), a = f.a, p = f.pitch;
  const forward = scale * (0.5 * cos(p) + jaw[f.k] * sin2(p));
  return { x: f.x + forward * cos(a), y: f.y + scale * (0.5 * sin2(p) - jaw[f.k] * cos(p)), z: f.z + forward * sin2(a) };
}
function closest(e, f, tick) {
  const m = mouth(f);
  let best = Infinity, food = null;
  for (let i = 0; i < pellets; i++) {
    if (e.bites?.some((b) => b.i === i)) continue;
    const g = grain(e, i, tick);
    const cost2 = hypot(g.x - m.x, g.y - m.y, 0.14 * (g.z - m.z));
    if (cost2 < best) {
      best = cost2;
      food = { ...g, i, d: cost2, xy: hypot(g.x - m.x, g.y - m.y) };
    }
  }
  return food;
}
function wantsFood(f, w2) {
  return f.k <= 7 && (w2.eco?.fish?.[f.id]?.hunger ?? 1) > 0.055;
}
function eat(w2) {
  const bites = [];
  for (const e of w2.events) {
    if (e.type !== "feed" || !e.bites || e.bites.length === pellets) continue;
    for (const f of w2.animals) {
      if (!wantsFood(f, w2) || !e.ids.includes(f.id)) continue;
      if (w2.events.some((d) => d.bites?.some((b) => b.by === f.id && w2.tick - b.at < 6))) continue;
      const g = closest(e, f, w2.tick);
      if (!g || g.xy > 7 + f.L * 0.058 || g.d > 15 + f.L * 0.055) continue;
      const bite = { i: g.i, by: f.id, at: w2.tick };
      e.bites.push(bite);
      bites.push({ serial: e.serial, bite });
      if (e.bites.length === pellets) {
        e.expires = Math.min(e.expires, w2.tick + 13);
        break;
      }
    }
  }
  return bites;
}

// src/reef-life.ts
var { cos: cos2, sin: sin3, atan2, hypot: hypot2, PI: PI2, abs: abs2, max: max3, min: min3, pow } = Math;
var tau = PI2 * 2;
var clamp2 = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
var hz = 15;
var reef = [
  // kind, x, y, depth, size, phase
  [9, 825, 222, 82, 224, 0.15],
  [10, 856, 574, 55, 246, 0.73],
  [11, 1419, 653, 253, 78, 0.78],
  [12, 1194, 747, 145, 134, 0.57],
  [13, 391, 686, 234, 69, 0.33],
  [14, 683, 830, 271, 87, 0.63],
  [15, 548, 825, 269, 86, 0.25],
  [15, 1121, 842, 278, 72, 0.77],
  [16, 310, 654, 215, 138, 0.25],
  [16, 1338, 656, 259, 129, 0.71],
  [17, 642, 650, 52, 106, 0.26]
];
function resident(i, t) {
  const [k, x, y, z, L, seed] = reef[i];
  const f = { id: 96 + i, k, x, y, z, L, seed, p: -1, a: 0, pitch: 0, turn: 0, beat: 0, v: 0, off: seed * tau, bx: x, by: y, bz: z };
  swim(f, t);
  return f;
}
function swim(f, t) {
  const { k, bx, by, bz, off: q } = f;
  let x = bx, y = by, z = bz, heading = 0, pitch = 0, bank = 0, pulse = t + q, speed = 0;
  if (k === 9 || k === 10) {
    const turtle = k === 9, rate = turtle ? 0.048 : 0.065, u = t * rate + q, r = turtle ? 616 : 540;
    x += r * sin3(u);
    z += (turtle ? 87 : 69) * cos2(u);
    const up = turtle ? pow(max3(0, cos2(t * 0.052 + 2.48)), 6) : 0;
    y += turtle ? 87 * sin3(u * 1.56 + 1.6) - 123 * up : 86 * sin3(1.7 * u) + 23 * cos2(u * 3.3);
    y = clamp2(y, turtle ? 60 : 398, turtle ? 330 : 680);
    const dx = r * rate * cos2(u), dz = -(turtle ? 87 : 69) * rate * sin3(u);
    heading = atan2(dz, dx);
    const dy = turtle ? 87 * rate * 1.56 * cos2(u * 1.56 + 1.6) + 38 * pow(up, 0.83) * sin3(t * 0.052 + 2.48) : 86 * rate * 1.7 * cos2(1.7 * u) - 23 * rate * 3.3 * sin3(u * 3.3);
    pitch = clamp2(atan2(dy, 13 + hypot2(dx, dz)), -0.42, 0.42);
    if (y <= 60) pitch = -0.05;
    pulse = (turtle ? 1.69 : 2.13) * t + q + 0.55 * sin3(0.65 * t);
    bank = (turtle ? 0.4 : 0.43) + 0.17 * sin3(1.2 * u) + 0.12 * cos2(0.271 * t);
    speed = hypot2(dx, dz, dy);
  } else if (k === 11) {
    const lift = pow(max3(0, sin3(t * 0.26 + q)), 2);
    x += 4 * sin3(t * 0.85 + q) + 16 * lift * cos2(q + t * 0.33);
    y -= 17 * lift + 4 * cos2(0.76 * t);
    z += 6 * sin3(0.5 * t + q);
    heading = (bx < 800 ? 0 : PI2) + 0.18 * cos2(0.48 * t + q);
    pitch = 0.11 * cos2(0.57 * t + q);
    pulse = 9 * t + q;
  } else if (k === 12) {
    const out = 0.5 + 0.5 * cos2(0.129 * t + q);
    x -= 188 * out;
    y += 21 * out + 5 * sin3(0.68 * t);
    z += 22 * out;
    bank = out;
    heading = 0.15 * sin3(0.21 * t);
    pitch = 0.077 * cos2(t * 0.55);
    pulse = t * 1.75;
  } else if (k === 13) {
    const u = t * 0.46 + q, v = 0.5 + 0.5 * sin3(t * 0.63 + 3 * q);
    x += 28 * sin3(u) + 10 * cos2(0.8 * t);
    y += 3 * cos2(u) + 4 * sin3(0.8 * t) - 50 * v ** 7;
    pitch = 0.18 * cos2(t + q);
    heading = (bx < 800 ? 0 : PI2) + 0.35 * cos2(u * 0.7);
    pulse = t * 8 + q;
  } else if (k === 14) {
    const u = t * 0.108 + q;
    x += 55 * sin3(u);
    y += 7 * sin3(u * 2);
    heading = atan2(-0.11 * sin3(u), cos2(u));
    bank = shellStage(u);
    pulse = 9 * u * 5 + 0.5 * sin3(4 * u);
    speed = abs2(cos2(u)) * 6;
  } else if (k === 15) {
    x += 21 * cos2(0.021 * t + q);
    y += 10 * sin3(0.031 * t + q);
    pitch = 0.44 * sin3(0.014 * t + q) + q;
    pulse = 0.34 * t + q;
  } else if (k === 16) {
    pulse = 1.56 * t + q;
    pitch = 0.024 * sin3(0.9 * t + q);
  } else {
    x += 66 * sin3(t * 0.051 + q);
    y += 50 * cos2(t * 0.048 + q) + 26 * sin3(0.086 * t);
    pulse = t * 0.88 + q;
  }
  Object.assign(f, { x, y, z, a: heading, pitch, turn: bank, beat: pulse % tau, v: speed });
}
function shellStage(u) {
  const progress = clamp2((0.19 - abs2(cos2(u))) / 0.16, 0, 1);
  return progress === 0 ? 0 : (sin3(u) < 0 ? -1 : 1) * progress;
}
function disturb(w2, type, x, y, tier = 1) {
  const r = type === "feed" ? 640 : 400;
  if (type === "feed") {
    x = clamp2(x, 66, 1534);
    y = clamp2(y, 79, 692);
  }
  const feeding = type === "feed";
  const ids = w2.animals.filter((f, i) => feeding ? visibleFish(f, i, tier) && wantsFood(f, w2) : f.k <= 7).map((f) => {
    const traits2 = w2.eco?.fish?.[f.id];
    const dist = hypot2(f.x - x, f.y - y);
    const s = w2.behavior?.[f.id];
    const familiar = feeding && s?.foodMemory ? s.foodMemory * max3(0, 1 - hypot2(s.foodX - x, s.foodY - y) / 213) : 0;
    const priority = feeding ? dist / (0.72 + 0.57 * (traits2?.hunger ?? 0.55) + 0.11 * (traits2?.curiosity ?? 0.5) + 0.32 * familiar) : dist;
    return { id: f.id, dist, priority };
  }).sort((a, b) => a.priority - b.priority).filter(({ dist }, i) => dist < r || i < 4).slice(0, feeding ? 8 : 26).map((a) => a.id);
  const ev = { type, x, y, start: w2.tick, expires: w2.tick + (type === "feed" ? 330 : 55), ids, serial: ++w2.serial };
  if (feeding) ev.bites = [];
  else for (const f of w2.animals) {
    const s = w2.behavior?.[f.id];
    if (!s || !ids.includes(f.id)) continue;
    const proximity = 1 - hypot2(f.x - x, f.y - y) / 298;
    if (proximity <= 0) continue;
    const alarm = (0.91 - 0.41 * (w2.eco?.fish?.[f.id]?.bold ?? 0.5)) * proximity;
    if (!s.foodMemory && !s.fearMemory) s.memoryAt = w2.eco?.lastUpdate ?? 0;
    if (s.fearMemory && hypot2(x - s.fearX, y - s.fearY) < 144) {
      s.fearMemory += alarm * (1 - s.fearMemory);
      s.fearX += 0.35 * (x - s.fearX);
      s.fearY += 0.35 * (y - s.fearY);
    } else if (alarm > s.fearMemory * 0.74) {
      s.fearX = x;
      s.fearY = y;
      s.fearMemory = alarm;
    }
  }
  w2.events = w2.events.filter((e) => type === "feed" || e.type !== "tap").concat(ev);
  return ev;
}
function react(f, w2, t, dx, dy, dz) {
  let boost = 0, urgency = 0;
  const eTap = w2.events.find((e) => e.type === "tap" && e.ids.includes(f.id));
  const startled = eTap && w2.tick - eTap.start < hz;
  const feeding = !startled && wantsFood(f, w2) ? w2.events.filter((e) => e.type === "feed" && e.ids.includes(f.id) && e.bites?.length < pellets) : [];
  const target = feeding.sort((a, b) => hypot2(f.x - a.x, f.y - a.y) - hypot2(f.x - b.x, f.y - b.y))[0];
  for (const e of [target, eTap]) {
    if (!e) continue;
    const age = (w2.tick - e.start) / hz;
    if (e.type === "feed") {
      const g = closest(e, f, w2.tick);
      if (!g) continue;
      const u = clamp2(age * 2.6, 0, 1) * clamp2((22 - age) / 2, 0, 1);
      const len = f.L * (1 + f.z * 85e-5), dist = hypot2(g.x - f.x, g.y - f.y), near = dist < len * 1.1;
      const lead = near ? 0.23 : 0.87;
      const tx = g.x + 0.56 * sin3(t * 0.8 + f.off), ty = g.y + lead * 7;
      dx = dx * (1 - u) + (tx - f.x) * u * 2.1;
      dy = dy * (1 - u) + (ty - f.y) * u * 2.43;
      dz = dz * (1 - u) + (g.z - f.z) * u * (near ? 0.42 : 1.24);
      const appetite2 = clamp2(0.72 + (w2.eco?.fish?.[f.id]?.hunger ?? 0.55) * 0.7, 0.77, 1.18);
      boost = u * clamp2((dist - len * 0.44) / 101, 0, 1.65) * appetite2;
      urgency = u;
    } else {
      const u = clamp2(1 - age / 3.6, 0, 1) ** 2, rx = f.x - e.x, ry = f.y - e.y, r = max3(8, hypot2(rx, ry));
      const alarm = (1.27 - 0.5 * (w2.eco?.fish?.[f.id]?.bold ?? 0.5)) * u;
      dx += rx / r * 315 * alarm;
      dy += ry / r * 215 * alarm;
      dz -= 105 * alarm;
      boost += alarm * 2.75;
      urgency = max3(urgency, u);
    }
  }
  return [dx, dy, dz, boost, urgency];
}

// src/social.ts
var { min: min4, max: max4, hypot: hypot3, cos: cos3, sin: sin4 } = Math;
var unit5 = (n) => Number.isFinite(n) && n >= 0 && n <= 1;
var time = (n) => Number.isFinite(n) && n >= 0 && n <= 253402300799;
var table = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var duration = (hover) => hover ? 4 : 9;
function initSocial(w2) {
  const residents = w2.animals.filter((f) => f.k < 8);
  if (w2.version < 5 || w2.social === void 0) {
    const fish2 = {};
    for (const { id } of residents) {
      const fed = w2.eco.fish[id].fed;
      fish2[id] = { trust: min4(0.55, 1 - 0.94 ** fed), friend: 0, bond: 0, rival: 0, rivalSeconds: 0 };
    }
    w2.social = { at: w2.eco.lastUpdate, fish: fish2, call: null };
    return;
  }
  const group = w2.social;
  if (!table(group) || Object.keys(group).length !== 3 || !time(group.at) || !table(group.fish) || Object.keys(group.fish).length !== residents.length) throw Error("invalid social table");
  const { fish, call } = group;
  const byId = new Map(residents.map((f) => [f.id, f]));
  for (const { id, k } of residents) {
    const a = fish[id];
    if (!table(a) || Object.keys(a).length !== 5 || !unit5(a.trust) || !unit5(a.bond) || !(a.friend === 0 ? a.bond === 0 : a.friend !== id && byId.get(a.friend)?.k === k && a.bond > 0 && fish[a.friend]?.friend === id && fish[a.friend]?.bond === a.bond) || !Number.isFinite(a.rivalSeconds) || a.rivalSeconds < 0 || a.rivalSeconds > 480 || !(a.rival === 0 ? a.rivalSeconds === 0 : a.rival !== id && a.rival !== a.friend && byId.has(a.rival) && a.rivalSeconds > 0)) throw Error("invalid social profile " + id);
  }
  if (call === null) return;
  if (!table(call) || Object.keys(call).length !== 7 || typeof call.hover !== "boolean" || !time(call.at) || !Number.isSafeInteger(call.start) || call.start < 0 || call.start > w2.tick || w2.tick - call.start >= hz * duration(call.hover) || !Number.isFinite(call.x) || call.x < 0 || call.x > 1600 || !Number.isFinite(call.y) || call.y < 0 || call.y > 900 || !Array.isArray(call.ids) || call.ids.length < 1 || call.ids.length > (call.hover ? 1 : 3) || new Set(call.ids).size !== call.ids.length || call.ids.some((id) => !byId.has(id)) || !Array.isArray(call.met) || new Set(call.met).size !== call.met.length || call.met.some((id) => call.hover || !call.ids.includes(id))) throw Error("invalid social call");
}
function socialSnapshot(w2, f) {
  const a = w2.social?.fish[f.id];
  if (!a) return;
  const home = f.k === 2 ? f.p === 2 ? "\u5DE6\u4FA7\u6D77\u8475" : "\u53F3\u4FA7\u6D77\u8475" : f.k === 4 ? f.p === 6 ? "\u5DE6\u4FA7\u85FB\u7901" : "\u53F3\u4FA7\u85FB\u7901" : "";
  return { trust: Math.round(a.trust * 100) / 100, friend: a.friend, bond: Math.round(a.bond * 20) / 20, rival: a.rival, home };
}
function updateSocial(w2) {
  const group = w2.social, { fish, call } = group;
  const now = w2.eco.lastUpdate;
  if (call && (w2.tick - call.start >= duration(call.hover) * hz || now - call.at > 30)) group.call = null;
  if (w2.tick % hz) return;
  const seconds2 = max4(1, now - group.at);
  group.at += seconds2;
  const fade = 0.5 ** (seconds2 / (7 * 86400));
  for (const f of w2.animals) {
    if (f.k >= 8) continue;
    const a = fish[f.id];
    a.trust *= fade;
    if (a.rival) {
      a.rivalSeconds = max4(0, a.rivalSeconds - seconds2);
      if (!a.rivalSeconds) a.rival = 0;
    }
    if (a.friend) {
      if (f.id > a.friend) continue;
      const h = w2.animals.find((h2) => h2.id === a.friend);
      const peer = fish[h.id];
      const d = hypot3(f.x - h.x, f.y - h.y, 0.55 * (f.z - h.z));
      const close = d < max4(168, (f.L + h.L) * 0.95);
      const gain = close ? 0.018 + 9e-3 * cos3(f.a - h.a) : 0;
      a.bond = peer.bond = a.bond * (close ? 1 : d > 310 ? 0.982 : 0.996) + gain * (1 - a.bond);
      if (a.bond < 0.04) {
        a.friend = peer.friend = 0;
        a.bond = peer.bond = 0;
      }
      continue;
    }
    let partner = 0, best = 185;
    for (const h of w2.animals) {
      if (h.k !== f.k || h === f || fish[h.id].friend || a.rival === h.id || fish[h.id].rival === f.id) continue;
      const score = hypot3(f.x - h.x, f.y - h.y, 0.55 * (f.z - h.z)) + (h.p === f.p ? 0 : 68) - 18 * cos3(f.a - h.a);
      if (score < best) {
        best = score;
        partner = h.id;
      }
    }
    if (partner) {
      a.friend = partner;
      fish[partner].friend = f.id;
      a.bond = fish[partner].bond = 0.08;
    }
  }
}
function rememberRival(w2, guard2, other) {
  const fish = w2.social.fish;
  fish[guard2.id].rival = other.id;
  fish[other.id].rival = guard2.id;
  fish[guard2.id].rivalSeconds = fish[other.id].rivalSeconds = 480;
}
function rewardBite(w2, id) {
  const a = w2.social.fish[id];
  a.trust += 0.06 * (1 - a.trust);
}
var busy = /* @__PURE__ */ new Set([
  "\u53D7\u60CA\u8EB2\u907F",
  "\u5BFB\u627E\u7901\u7F1D",
  "\u7ED5\u5F00\u60CA\u5413\u533A",
  "\u56DE\u5DE2",
  "\u7901\u95F4\u4F11\u606F",
  "\u7ED3\u4F34\u6C42\u5076",
  "\u5B88\u62A4\u9C7C\u5375",
  "\u5DE2\u8FB9\u5DE1\u62A4",
  "\u9A71\u8D76\u95EF\u5165\u8005",
  "\u4E89\u593A\u9886\u5730",
  "\u9000\u8BA9",
  "\u9760\u8FD1\u6E05\u6D01\u7AD9",
  "\u63A5\u53D7\u6E05\u6D01",
  "\u8FFD\u98DF",
  "\u5544\u98DF"
]);
function beckon(w2, x, y, tier, hover = false) {
  const group = w2.social;
  if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1600 || y < 0 || y > 900 || ![0, 1, 2].includes(tier) || typeof hover !== "boolean" || hover && group.call && !group.call.hover) return 0;
  const options = [];
  for (const [i, f] of w2.animals.entries()) {
    if (f.k >= 8 || !visibleFish(f, i, tier)) continue;
    const s = w2.behavior[f.id], p = w2.eco.fish[f.id], a = group.fish[f.id];
    if (busy.has(s.mode) || w2.events.some((e) => e.ids.includes(f.id)) || w2.tick - s.alarm < 8 * hz || s.fearMemory > 0.1 && hypot3(x - s.fearX, y - s.fearY) < 230 || w2.life?.nests.some((n) => w2.life.now >= n.paired && w2.life.now < n.hatch && (n.mother === f.id || n.father === f.id))) continue;
    const d = hypot3(x - f.x, y - f.y);
    const interest = 0.6 * p.curiosity + 0.4 * p.bold + 0.9 * a.trust;
    const reach = hover ? 76 + 92 * interest : 261 + 184 * interest;
    if (d > reach || f.k === 2 && d > 150) continue;
    options.push({ id: f.id, score: (d + 27) / (0.7 + interest) });
  }
  const ids = options.sort((a, b) => a.score - b.score).slice(0, hover ? 1 : 3).map((a) => a.id);
  if (ids.length) group.call = { x, y, ids, hover, start: w2.tick, at: w2.eco.lastUpdate, met: [] };
  return ids.length;
}
function approach(f, w2) {
  const call = w2.social.call;
  if (!call) return null;
  const rank = call.ids.indexOf(f.id);
  if (rank < 0) return null;
  const a = w2.social.fish[f.id], s = w2.behavior[f.id], age = (w2.tick - call.start) / hz;
  if (s.alarm >= call.start || s.fearMemory > 0.1 && hypot3(call.x - s.fearX, call.y - s.fearY) < 230) return null;
  const x = max4(67, min4(1533, call.x)), y = max4(109, min4(703, call.y));
  const d = hypot3(x - f.x, y - f.y);
  if (!call.hover && age >= 1 && d < 85 && !call.met.includes(f.id)) {
    call.met.push(f.id);
    a.trust += 0.025 * (1 - a.trust);
  }
  const u = age * 0.67 + rank * 2.4 + f.off, r = min4(54, f.L * 0.44 + rank * 8);
  const tx = x + cos3(u) * r, ty = y + sin4(u) * r * 0.62;
  const pace = d < 82 ? 0.68 : call.hover ? 0.96 : 1.22 + 0.18 * a.trust;
  s.mode = call.hover ? "\u597D\u5947\u9760\u8FD1" : "\u56DE\u5E94\u62DB\u624B";
  s.target = 0;
  return [tx - f.x, 1.25 * (ty - f.y), 0.51 * (107 + rank * 34 - f.z), pace];
}
function accompany(f, w2, phase, dx, dy, dz, pace) {
  const a = w2.social.fish[f.id];
  if (a.bond < 0.48 || cos3(phase * 2.1 + f.id) < 0.71) return null;
  const h = w2.animals.find((h2) => h2.id === a.friend);
  if (h.p !== f.p || busy.has(w2.behavior[h.id].mode) || cos3(f.a - h.a) < 0.52) return null;
  const d = hypot3(h.x - f.x, h.y - f.y, 0.5 * (h.z - f.z));
  if (d > 185 || d < (f.L + h.L) * 0.52) return null;
  const side = f.id < h.id ? -1 : 1;
  const s = w2.behavior[f.id];
  s.mode = "\u7ED3\u4F34\u5E76\u6E38";
  s.target = h.id;
  const weight = 0.14 * a.bond;
  return [
    dx + weight * (cos3(h.a) * h.v - dx + 0.48 * (h.x - f.x)),
    dy + weight * (sin4(h.pitch) * h.v - dy + 0.38 * (h.y - f.y + side * f.L * 0.75)),
    dz + weight * (sin4(h.a) * h.v - dz),
    pace
  ];
}

// src/behavior.ts
var { sin: sin5, cos: cos4, hypot: hypot4, atan2: atan22, max: max5, min: min5, abs: abs3, PI: PI3 } = Math;
var clamp3 = (x, a = 0, b = 1) => max5(a, min5(b, x));
function smooth2(x) {
  const u = clamp3(x);
  return u * u * (3 - 2 * u);
}
var direction = (a) => atan22(sin5(a), cos4(a));
var dt = 1 / hz;
var modes = /* @__PURE__ */ new Set([
  "\u5DE1\u6E38",
  "\u7ED3\u7FA4\u5DE1\u6E38",
  "\u8FFD\u9010\u540C\u4F34",
  "\u907F\u8BA9\u5927\u9C7C",
  "\u53D7\u60CA\u8EB2\u907F",
  "\u8FFD\u98DF",
  "\u5544\u98DF",
  "\u56DE\u5DE2",
  "\u4F9D\u504E\u6D77\u8475",
  "\u5B88\u62A4\u6D77\u8475",
  "\u9A71\u8D76\u95EF\u5165\u8005",
  "\u9000\u8BA9",
  "\u5BFB\u627E\u7901\u7F1D",
  "\u7901\u95F4\u4F11\u606F",
  "\u591C\u95F4\u6162\u6E38",
  "\u9760\u8FD1\u7901\u77F3",
  "\u5543\u98DF\u85FB\u7C7B",
  "\u7901\u95F4\u89C5\u98DF",
  "\u8FFD\u9010\u6D6E\u6E38\u751F\u7269",
  "\u9760\u8FD1\u6E05\u6D01\u7AD9",
  "\u63A5\u53D7\u6E05\u6D01",
  "\u6F02\u6D6E\u6EE4\u98DF",
  "\u987A\u6D41\u6F02\u6D6E",
  "\u5411\u6C34\u9762\u6E38\u53BB",
  "\u4E0A\u6D6E\u6362\u6C14",
  "\u4E0B\u6F5C",
  "\u6ED1\u7FD4",
  "\u6C99\u5E95\u4F11\u606F",
  "\u8D34\u5E95\u6ED1\u884C",
  "\u6F5C\u5165\u6C99\u5730",
  "\u57CB\u6C99\u4F11\u606F",
  "\u62C2\u6C99\u8D77\u6E38",
  "\u5377\u5C3E\u6816\u606F",
  "\u63A2\u5BFB\u6D6E\u6E38\u751F\u7269",
  "\u63A2\u51FA\u7901\u6D1E",
  "\u9690\u5165\u7901\u6D1E",
  "\u55B7\u58A8\u64A4\u9000",
  "\u5DE1\u67E5\u7901\u5E95",
  "\u6446\u52A8\u89E6\u987B",
  "\u9760\u8FD1\u8BBF\u5BA2",
  "\u6E05\u6D01\u9C7C\u4F53",
  "\u5BFB\u627E\u65B0\u58F3",
  "\u66F4\u6362\u8D1D\u58F3",
  "\u6CBF\u6C99\u89C5\u98DF",
  "\u7F13\u6162\u722C\u884C",
  "\u968F\u6D41\u8212\u5C55",
  "\u5E87\u62A4\u5C0F\u4E11\u9C7C",
  "\u968F\u6D41\u6F02\u79FB",
  "\u53D1\u51FA\u5FAE\u5149",
  "\u597D\u5947\u9760\u8FD1",
  "\u56DE\u5E94\u62DB\u624B",
  "\u7ED3\u4F34\u5E76\u6E38",
  "\u5DE1\u5B88\u9886\u5730",
  "\u4E89\u593A\u9886\u5730",
  "\u91CD\u8BBF\u6295\u5582\u70B9",
  "\u7ED5\u5F00\u60CA\u5413\u533A",
  "\u7ED3\u4F34\u6C42\u5076",
  "\u5B88\u62A4\u9C7C\u5375",
  "\u5DE2\u8FB9\u5DE1\u62A4"
]);
var emptyMemory = () => ({ foodMemory: 0, foodX: 0, foodY: 0, fearMemory: 0, fearX: 0, fearY: 0, memoryAt: 0 });
var initial3 = (tick) => ({ mode: "\u5DE1\u6E38", target: 0, ink: 0, sand: 0, buried: 0, until: 0, cooldown: 0, alarm: -1e3, route: tick / hz, blend: 0, ...emptyMemory() });
function initBehavior(w2) {
  const ids = new Set(w2.animals.map((f) => f.id));
  if (w2.version < 4) {
    w2.behavior = Object.fromEntries(w2.animals.map((f) => [f.id, initial3(w2.tick)]));
    return;
  }
  const states = w2.behavior, keys = Object.keys(initial3(0)), defaults = emptyMemory();
  if (!states || Array.isArray(states) || typeof states !== "object" || Object.keys(states).length !== ids.size) throw Error("invalid behavior table");
  for (const id of ids) {
    const s = states[id];
    if (w2.version === 4 && s && typeof s === "object" && !Object.keys(defaults).some((k) => k in s)) Object.assign(s, defaults);
    if (!s || typeof s !== "object" || Array.isArray(s) || Object.keys(s).length !== keys.length || !modes.has(s.mode) || !(s.target === 0 || ids.has(s.target) && s.target !== id) || ![s.foodX, s.fearX].every((v) => Number.isFinite(v) && v >= 0 && v <= 1600) || ![s.foodY, s.fearY].every((v) => Number.isFinite(v) && v >= 0 && v <= 900) || !Number.isFinite(s.memoryAt) || s.memoryAt < 0 || s.memoryAt > 253402300799 || ![s.ink, s.sand, s.buried, s.blend, s.foodMemory, s.fearMemory].every((v) => Number.isFinite(v) && v >= 0 && v <= 1) || ![s.until, s.cooldown].every((v) => Number.isSafeInteger(v) && v >= 0 && v <= w2.tick + hz * 180) || !Number.isSafeInteger(s.alarm) || s.alarm < -1e3 || s.alarm > w2.tick || !Number.isFinite(s.route) || s.route < 0 || s.route > w2.tick / hz * 2 + 1) throw Error("invalid behavior state " + id);
  }
}
function behaviorSnapshot(w2) {
  const out = {};
  for (const f of w2.animals) {
    const { mode, target, ink, sand, buried, foodMemory, foodX, foodY, fearMemory } = w2.behavior[f.id];
    out[f.id] = {
      mode,
      target,
      ink,
      sand,
      buried,
      foodMemory: Math.round(foodMemory * 100) / 100,
      foodX: Math.round(foodX),
      foodY: Math.round(foodY),
      fearMemory: Math.round(fearMemory * 100) / 100,
      ...socialSnapshot(w2, f)
    };
  }
  return out;
}
function rememberMeal(w2, fishId, x, y) {
  const s = w2.behavior?.[fishId];
  if (!s || !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1600 || y < 0 || y > 900) return;
  if (!s.foodMemory && !s.fearMemory) s.memoryAt = w2.eco?.lastUpdate ?? 0;
  if (s.foodMemory > 0 && hypot4(x - s.foodX, y - s.foodY) < 153) {
    s.foodX += 0.28 * (x - s.foodX);
    s.foodY += 0.28 * (y - s.foodY);
    s.foodMemory += 0.18 * (1 - s.foodMemory);
  } else if (s.foodMemory > 0.44) s.foodMemory *= 0.68;
  else {
    s.foodX = x;
    s.foodY = y;
    s.foodMemory = 0.32;
  }
}
function rememberBite(w2, serial, bite) {
  const e = w2.events.find((e2) => e2.type === "feed" && e2.serial === serial);
  if (e?.bites?.some((b) => b.by === bite.by && b.i === bite.i && b.at === bite.at)) rememberMeal(w2, bite.by, e.x, e.y);
}
function fadeMemory(w2, s) {
  if (!s.foodMemory && !s.fearMemory || w2.tick % hz) return;
  const seconds2 = max5(1, (w2.eco?.lastUpdate ?? 0) - s.memoryAt);
  s.memoryAt += seconds2;
  if (s.foodMemory) {
    s.foodMemory *= 0.5 ** (seconds2 / (3 * 3600));
    if (s.foodMemory < 0.01) s.foodMemory = s.foodX = s.foodY = 0;
  }
  if (s.fearMemory) {
    s.fearMemory *= 0.5 ** (seconds2 / 150);
    if (s.fearMemory < 0.01) s.fearMemory = s.fearX = s.fearY = 0;
  }
}
var metrics = (w2, f) => w2.eco?.fish?.[f.id] ?? {
  hunger: 0.5,
  energy: 0.85,
  health: 1,
  bold: f.seed,
  curiosity: 0.5,
  activity: 0.55,
  aggression: 0.45,
  foraging: false
};
function set(s, mode, target = 0) {
  s.mode = mode;
  s.target = target;
}
function touched(w2, f, r) {
  const e = w2.events.find((e2) => e2.type === "tap");
  return e && hypot4(e.x - f.x, e.y - f.y) < r ? e : null;
}
var distance = (f, h) => hypot4(h.x - f.x, h.y - f.y, 0.5 * (h.z - f.z));
var cleanerId = 100;
var station = [427, 568, 175];
function tendingNest(w2, f) {
  return w2.life?.nests?.find((n) => n.k === f.k && (n.mother === f.id || n.father === f.id) && w2.life.now >= n.paired && w2.life.now < n.hatch);
}
function cleaner(f, w2, t, s, prev, rest) {
  const startled = touched(w2, f, 145);
  if (startled || rest > 0.83) {
    if (s.target || startled) s.cooldown = w2.tick + hz * 11;
    s.target = 0;
  }
  let visitor = s.target ? w2.animals.find((h) => h.id === s.target) : null;
  if (visitor && (w2.tick >= s.until || tendingNest(w2, visitor) || hypot4(visitor.x - station[0], visitor.y - station[1]) > 328 || w2.events.some((e) => e.ids.includes(visitor.id)))) {
    visitor = null;
    s.cooldown = w2.tick + hz * 17;
    s.target = 0;
  }
  if (!visitor && rest < 0.83 && s.cooldown <= w2.tick && w2.tick % hz === 0) {
    let score = 282;
    for (const [index, h] of w2.animals.entries()) {
      if (h.k > 4 || h.k === 2 || !visibleFish(h, index, 0) || tendingNest(w2, h) || w2.events.some((e) => e.ids.includes(h.id))) continue;
      const d = hypot4(h.x - station[0], h.y - station[1], 0.6 * (h.z - station[2]));
      const v = d - 41 * metrics(w2, h).curiosity;
      if (v < score) {
        score = v;
        visitor = h;
      }
    }
    if (visitor) {
      s.target = visitor.id;
      s.until = w2.tick + hz * 16;
    }
  }
  if (visitor) {
    const r = visitor.L * 0.22;
    f.x = visitor.x + r * cos4(visitor.a) + 7 * cos4(3 * t);
    f.y = visitor.y + visitor.L * 0.18 + 3 * sin5(3.2 * t);
    f.z = visitor.z + min5(40, 0.22 * visitor.L);
    f.pitch = -0.35 + 0.16 * cos4(t * 3.5);
    f.a = cos4(visitor.a) > 0 ? PI3 : 0;
    set(s, distance(prev, visitor) < visitor.L * 0.43 ? "\u6E05\u6D01\u9C7C\u4F53" : "\u9760\u8FD1\u8BBF\u5BA2", visitor.id);
  } else set(s, "\u6446\u52A8\u89E6\u987B");
  steer(f, prev, visitor ? 53 : 42, 0.24);
}
function steer(f, prev, speed, alpha) {
  const dx = f.x - prev.x, dy = f.y - prev.y, dz = f.z - prev.z;
  const mix = min5(alpha, speed * dt / max5(1e-3, hypot4(dx, dy, dz)));
  f.x = prev.x + dx * mix;
  f.y = prev.y + dy * mix;
  f.z = prev.z + dz * mix;
  f.a = direction(prev.a + clamp3(direction(f.a - prev.a), -0.13, 0.13));
  f.pitch = prev.pitch + clamp3(f.pitch - prev.pitch, -0.055, 0.055);
  f.turn = prev.turn + clamp3(f.turn - prev.turn, -0.05, 0.05);
  f.v = hypot4(f.x - prev.x, f.y - prev.y, f.z - prev.z) * hz;
}
function glide(f, w2, t, s, prev, rest) {
  const turtle = f.k === 9;
  const rate = turtle ? 0.048 : 0.065;
  const u = s.route * rate + f.off;
  const centre = turtle ? -0.14 : 0.184;
  const delta = abs3(sin5(u) - centre);
  const dive = turtle ? cos4(u) > 0 ? smooth2((0.695 - delta) / 0.57) * smooth2((rest + 0.26 * (1 - metrics(w2, f).energy) - 0.28) / 0.49) : 0 : cos4(u) < 0 ? smooth2((0.52 - delta) / 0.447) : 0;
  const startled = touched(w2, prev, 190);
  if (startled) s.alarm = startled.start;
  const alarm = clamp3(1 - (w2.tick - s.alarm) / (hz * 7));
  const low = clamp3(dive * (1 - alarm));
  s.blend += clamp3(low - s.blend, turtle ? -5e-3 : -0.013, turtle ? 5e-3 : 0.013);
  const d = s.blend;
  const speed = (1 - 0.19 * rest) * (1 - (turtle ? 0.62 : 0.76) * smooth2((d - 0.42) / 0.56)) + 0.38 * alarm;
  s.route += speed * dt;
  swim(f, s.route);
  const baseY = f.y;
  const anchor2 = turtle ? 736 : 955;
  f.x += (anchor2 - f.x) * smooth2((d - 0.19) / 0.78);
  if (turtle) {
    const breath = smooth2((-cos4(u) - 0.79) / 0.19);
    f.y = baseY + (61 - baseY) * breath + (770 - baseY) * d;
    f.z += d * 125;
    f.turn *= 1 - 0.68 * d;
    set(s, d > 0.944 ? "\u6C99\u5E95\u4F11\u606F" : f.y < 78 ? "\u4E0A\u6D6E\u6362\u6C14" : f.y < 136 && f.y < prev.y ? "\u5411\u6C34\u9762\u6E38\u53BB" : f.y > prev.y + 1.1 ? "\u4E0B\u6F5C" : "\u6ED1\u7FD4");
  } else {
    const floor = 798 + 5 * cos4(0.68 * t);
    f.y = baseY + (floor - baseY) * d;
    f.z += 154 * d;
    f.turn *= 1 - 0.81 * d;
    s.buried = smooth2((d - 0.69) / 0.3);
    s.sand = clamp3(4 * s.buried * (1 - s.buried) + alarm * 0.36 * d);
    set(s, s.buried > 0.85 ? "\u57CB\u6C99\u4F11\u606F" : d > 0.56 ? sin5(u) < centre || alarm > 0.04 ? "\u62C2\u6C99\u8D77\u6E38" : "\u6F5C\u5165\u6C99\u5730" : "\u8D34\u5E95\u6ED1\u884C");
  }
  const y = f.y - prev.y;
  f.pitch = clamp3(atan22(y * hz * 0.42, prev.v + 19), -0.48, 0.48) * (1 - d * 0.94);
  steer(f, prev, turtle ? 67 : 80, 0.42);
}
function residentMotion(f, w2, t, rest) {
  const s = w2.behavior[f.id];
  if (f.k === 9 || f.k === 10) {
    glide(f, w2, t, s, { ...f }, rest);
    return;
  }
  const prev = f.k === 12 || f.k === 13 ? { ...f } : null;
  swim(f, t);
  if (f.k === 11) {
    set(s, f.by - f.y > 7 ? "\u63A2\u5BFB\u6D6E\u6E38\u751F\u7269" : "\u5377\u5C3E\u6816\u606F");
  } else if (f.k === 12) {
    const e = touched(w2, prev, 234);
    if (e && e.start > s.alarm && s.cooldown <= w2.tick) {
      s.alarm = e.start;
      s.cooldown = e.start + hz * 9;
    }
    const age = (w2.tick - s.alarm) * dt;
    s.ink = smooth2(age / 0.22) * (1 - smooth2((age - 0.52) / 3.4));
    const retreat = smooth2(age / 1.24) * (1 - smooth2((age - 4.9) / 3.7));
    f.turn *= 1 - retreat;
    f.x += (f.bx + 9 - f.x) * retreat;
    f.y += (f.by - f.y) * retreat;
    f.z -= 28 * retreat;
    steer(f, prev, 145, 0.42);
    set(s, s.ink > 0.09 ? "\u55B7\u58A8\u64A4\u9000" : f.turn < 0.2 ? "\u9690\u5165\u7901\u6D1E" : f.turn < 0.8 ? "\u63A2\u51FA\u7901\u6D1E" : "\u5DE1\u67E5\u7901\u5E95");
  } else if (f.k === 13) cleaner(f, w2, t, s, prev, rest);
  else if (f.k === 14) set(s, abs3(f.turn) > 0.03 ? "\u66F4\u6362\u8D1D\u58F3" : metrics(w2, f).foraging ? "\u6CBF\u6C99\u89C5\u98DF" : "\u5BFB\u627E\u65B0\u58F3");
  else if (f.k === 15) set(s, metrics(w2, f).foraging ? "\u6CBF\u6C99\u89C5\u98DF" : "\u7F13\u6162\u722C\u884C");
  else if (f.k === 16) {
    const guest = w2.animals.find((h) => h.k === 2 && distance(h, f) < 83);
    set(s, guest ? "\u5E87\u62A4\u5C0F\u4E11\u9C7C" : "\u968F\u6D41\u8212\u5C55", guest?.id || 0);
  } else set(s, rest > 0.51 ? "\u53D1\u51FA\u5FAE\u5149" : "\u968F\u6D41\u6F02\u79FB");
}
function jellyMotion(f, w2, t, rest) {
  const s = w2.behavior[f.id];
  f.x = clamp3(f.x + dt * (6 * sin5(t * 0.094 + f.off) - 4 * rest), 66, 1534);
  f.y = clamp3(f.y + dt * (3.8 * cos4(t * 0.076 + f.off) - 5 * rest), 72, 660);
  f.a += 0.08 * sin5(t * 0.123 + f.off);
  set(s, metrics(w2, f).foraging ? "\u6F02\u6D6E\u6EE4\u98DF" : "\u987A\u6D41\u6F02\u6D6E");
}
var sanctuaries = [
  [140, 521, 82],
  [242, 568, 153],
  [433, 626, 146],
  [556, 611, 61],
  [1069, 636, 97],
  [1192, 613, 128],
  [1321, 551, 99],
  [1480, 515, 183]
];
function site(f) {
  return sanctuaries[(f.p === 1 || f.p === 4 || f.p === 5 || f.p === 7 ? 4 : 0) + f.id * 3 % 4];
}
function refuge(f) {
  if (f.k === 2) return f.p === 2 ? [310, 635, 200] : [1338, 630, 207];
  return site(f);
}
function foragingSpot(f) {
  const [x, y, z] = site(f);
  return [x + (x < 800 ? 54 : -58), y - 13, z + 16];
}
function steerTo(f, x, y, z, pace, weight = 1) {
  return [weight * (x - f.x), weight * 1.16 * (y - f.y), weight * 0.71 * (z - f.z), pace];
}
function chasedBy(f, w2) {
  return w2.animals.find((h) => (h.k === 2 && w2.behavior[h.id].mode === "\u9A71\u8D76\u95EF\u5165\u8005" || h.k === 4 && w2.behavior[h.id].mode === "\u4E89\u593A\u9886\u5730") && w2.behavior[h.id].target === f.id);
}
function guard(f, w2, t, s, p) {
  const [x, y, z] = refuge(f);
  const home = hypot4(f.x - x, f.y - y);
  let intruder = s.mode === "\u9A71\u8D76\u95EF\u5165\u8005" && w2.tick < s.until ? w2.animals.find((h) => h.id === s.target) : null;
  if (intruder && hypot4(intruder.x - x, intruder.y - y) > 192) intruder = null;
  if (!intruder && home < 126 && s.cooldown <= w2.tick && (w2.tick + f.id) % 8 === 0) {
    let best = 96 + 68 * p.aggression;
    for (const h of w2.animals) {
      if (h.k > 7 || h.k === 2 || distance(f, h) > 194 || h.L > f.L * 2.4) continue;
      const d = hypot4(h.x - x, h.y - y, 0.49 * (h.z - z)) - (w2.social.fish[f.id].rival === h.id ? 21 : 0);
      if (d < best) {
        intruder = h;
        best = d;
      }
    }
    if (intruder) {
      rememberRival(w2, f, intruder);
      s.until = w2.tick + Math.round(hz * (1.6 + 1.9 * p.aggression));
      s.cooldown = s.until + Math.round(hz * (12 + 13 * (1 - p.aggression)));
    }
  }
  if (intruder) {
    set(s, "\u9A71\u8D76\u95EF\u5165\u8005", intruder.id);
    return steerTo(f, intruder.x, intruder.y, intruder.z, 1.34 + 0.25 * p.aggression, 1.2);
  }
  if (home > 178 || s.mode === "\u9A71\u8D76\u95EF\u5165\u8005" || home > 67 && s.mode === "\u56DE\u5DE2") {
    set(s, "\u56DE\u5DE2", f.p === 2 ? 104 : 105);
    return steerTo(f, x, y - 20, z, 1.02);
  }
  const rank = f.id - (f.p === 2 ? 5 : 8);
  const orbit = t * 0.31 + rank * (f.p === 2 ? 2 * PI3 / 3 : PI3) + 0.27 * sin5(0.16 * t + f.off);
  if (home < 86 || cos4(orbit * 0.57) > 0.45) {
    set(s, home < 65 ? "\u4F9D\u504E\u6D77\u8475" : "\u5B88\u62A4\u6D77\u8475", f.p === 2 ? 104 : 105);
    return steerTo(f, x + cos4(orbit) * 60, y - 21 + 19 * sin5(orbit * 1.7), z + 56 * sin5(orbit), 0.71 + p.activity * 0.3, 0.72);
  }
  return null;
}
function territory(f, w2, t, s, aggression, phase) {
  const [x, y, z] = foragingSpot(f);
  const d = hypot4(x - f.x, y - f.y);
  if (d > 180) return null;
  let guest = s.mode === "\u4E89\u593A\u9886\u5730" && w2.tick < s.until ? w2.animals.find((h) => h.id === s.target) : null;
  const profile = w2.social.fish[f.id];
  if (guest && (profile.friend === guest.id || hypot4(guest.x - x, guest.y - y) > 165)) guest = null;
  if (!guest && d < 113 && s.cooldown <= w2.tick && (w2.tick + f.id) % hz === 0) {
    let radius = 105 + 40 * aggression;
    for (const h of w2.animals) {
      if (h.k !== 1 && h.k !== 4 || h === f || profile.friend === h.id || tendingNest(w2, h) || w2.events.some((e) => e.ids.includes(h.id))) continue;
      const gap = hypot4(x - h.x, y - h.y, 0.42 * (z - h.z)) - (profile.rival === h.id ? 24 : 0);
      if (gap < radius) {
        guest = h;
        radius = gap;
      }
    }
    if (guest) {
      rememberRival(w2, f, guest);
      s.until = w2.tick + hz * 3;
      s.cooldown = s.until + hz * 26;
    }
  }
  if (guest) {
    set(s, "\u4E89\u593A\u9886\u5730", guest.id);
    return steerTo(f, 0.22 * x + 0.78 * guest.x, 0.22 * y + 0.78 * guest.y - 19, guest.z, 1.26, 0.86);
  }
  if (cos4(phase * 2.4) < 0.54) return null;
  const u = t * 0.33 + f.off;
  set(s, "\u5DE1\u5B88\u9886\u5730");
  return steerTo(f, x + 85 * cos4(u), y - 46 + 32 * sin5(u), z + 48 * sin5(u * 0.8), 0.91, 0.64);
}
function nesting(f, w2, t, s, rest) {
  const life = w2.life;
  const nest = tendingNest(w2, f);
  if (!nest) return null;
  const { id, x, y, mother, father, laid } = nest;
  const side = f.id === mother ? 1 : -1, partner = side > 0 ? father : mother;
  const depth = f.k === 2 ? 190 : 108, span = clamp3(f.L / 80, 0.72, 1.3);
  const approach2 = (tx, ty, tz, pace, room) => {
    if (s.fearMemory > 0.1) {
      const rx = tx - s.fearX, ry = ty - s.fearY, d = hypot4(rx, ry);
      const shift = room * s.fearMemory * smooth2(1 - d / 221) / max5(42, d);
      tx += rx * shift;
      ty += ry * shift;
    }
    return steerTo(f, tx, ty, tz, pace, 0.96);
  };
  if (life.now < laid) {
    const u2 = t * 0.213 + id * 1.61, r = (84 + 17 * cos4(t * 0.27 + id)) * span;
    set(s, "\u7ED3\u4F34\u6C42\u5076", partner);
    return approach2(
      x + side * r * cos4(u2),
      y - 44 + side * 39 * sin5(u2) + 9 * sin5(2 * u2),
      depth + side * 55 * sin5(u2),
      0.98 - 0.18 * rest,
      48
    );
  }
  const wave = sin5(0.157 * t + id * 1.3), watch = smooth2(0.5 + side * wave * 1.3);
  const patrol = 1 - watch, u = t * 0.32 + id + side;
  const aimX = x + side * (24 + patrol * (90 + 28 * cos4(u))) * span;
  const aimY = y - 15 - 58 * patrol + (5 + 23 * patrol) * sin5(u * 1.36);
  const aimZ = depth + 12 - 42 * patrol + side * 21 * sin5(u);
  const arriving = hypot4(aimX - f.x, aimY - f.y) > 67;
  set(s, watch > 0.5 ? "\u5B88\u62A4\u9C7C\u5375" : "\u5DE2\u8FB9\u5DE1\u62A4", partner);
  return approach2(aimX, aimY, aimZ, arriving ? 1.2 : (0.46 + 0.52 * patrol) * (1 - 0.17 * rest), 22 + 39 * patrol);
}
function avoidTap(f, s, bold, dx, dy, dz) {
  if (s.fearMemory < 0.1) return null;
  const rx = f.x - s.fearX, ry = f.y - s.fearY, d = hypot4(rx, ry);
  const radius = 98 + 118 * s.fearMemory + 39 * (1 - bold);
  if (d >= radius) return null;
  const side = f.id % 2 ? 1 : -1, nx = d > 1 ? rx / d : side, ny = d > 1 ? ry / d : 0;
  const pressure = smooth2((radius - d) / (radius * 0.62)) * s.fearMemory;
  if (pressure < 0.05) return null;
  const drift = 1 - 0.76 * pressure;
  set(s, "\u7ED5\u5F00\u60CA\u5413\u533A");
  return [dx * drift + pressure * (nx * 142 - ny * side * 72), dy * drift + pressure * (ny * 124 + nx * side * 57), dz * 0.84, 1];
}
function decide(f, w2, t, rest, dx, dy, dz) {
  const s = w2.behavior[f.id], p = metrics(w2, f), tiny = f.k >= 5;
  fadeMemory(w2, s);
  const tap = w2.events.find((e) => e.type === "tap" && e.ids.includes(f.id));
  const food = w2.events.some((e) => e.type === "feed" && e.ids.includes(f.id) && e.bites?.length < pellets) && wantsFood(f, w2);
  if (tap && w2.tick - tap.start < hz) {
    s.alarm = tap.start;
    set(s, "\u53D7\u60CA\u8EB2\u907F");
    return [dx, dy, dz, 1];
  }
  if (food) {
    const nibbling = w2.events.some((e) => e.bites?.some((b) => b.by === f.id && w2.tick - b.at < 6));
    set(s, nibbling ? "\u5544\u98DF" : "\u8FFD\u98DF");
    return [dx, dy, dz, 1];
  }
  if (tap || w2.tick - s.alarm < hz * (4 + 5 * (1 - p.bold))) {
    if (f.k === 1 || f.k === 2 || !tiny && p.bold < 0.38) {
      const [x, y, z] = refuge(f);
      set(s, "\u5BFB\u627E\u7901\u7F1D");
      return steerTo(f, x, y, z - 49, 1.29);
    }
    if (tap) {
      set(s, "\u53D7\u60CA\u8EB2\u907F");
      return [dx, dy, dz, 1];
    }
  }
  const pair2 = nesting(f, w2, t, s, rest);
  if (pair2) return pair2;
  const shrimp = w2.behavior[cleanerId];
  if (shrimp?.target === f.id && w2.tick < shrimp.until) {
    set(s, shrimp.mode === "\u6E05\u6D01\u9C7C\u4F53" ? "\u63A5\u53D7\u6E05\u6D01" : "\u9760\u8FD1\u6E05\u6D01\u7AD9", cleanerId);
    const [x, y, z] = station;
    return steerTo(f, x + 8 * sin5(t * 0.6), y + 6 * cos4(t), z, hypot4(x - f.x, y - f.y) < 52 ? 0.24 : 1.02, 0.72);
  }
  const avoid = avoidTap(f, s, p.bold, dx, dy, dz);
  if (avoid) return avoid;
  const cycle = t * (0.044 + 0.018 * f.seed) + f.off + f.id * 2.39996;
  const sleep = rest > 0.6 && !tiny && (f.k === 2 || sin5(cycle) > 0.5 - 0.75 * rest + 0.25 * p.activity);
  const tired = !tiny && p.energy < 0.38 && sin5(cycle) > 0.45;
  if (sleep || tired) {
    const [x, y, z] = refuge(f);
    const close = hypot4(x - f.x, y - f.y) < 64;
    set(s, close ? "\u7901\u95F4\u4F11\u606F" : "\u56DE\u5DE2", f.k === 2 ? f.p === 2 ? 104 : 105 : 0);
    return steerTo(f, x + 24 * sin5(0.18 * t + f.off), y + 13 * cos4(0.22 * t + f.id), z - 18, close ? 0.16 : 0.96, 0.79);
  }
  const call = approach(f, w2);
  if (call) return call;
  if (s.foodMemory > 0.12 && rest < 0.67 && p.hunger > 0.22 && cos4(cycle * 1.32) > 0.92 - 0.22 * s.foodMemory - 0.15 * p.hunger && (s.fearMemory < 0.1 || hypot4(s.foodX - s.fearX, s.foodY - s.fearY) > 240)) {
    const u = t * 0.34 + f.off, near = hypot4(f.x - s.foodX, f.y - s.foodY) < 95;
    set(s, "\u91CD\u8BBF\u6295\u5582\u70B9");
    return steerTo(
      f,
      s.foodX + 67 * cos4(u),
      s.foodY + 24 + 21 * sin5(u * 1.4),
      96 + 36 * sin5(u),
      near ? 0.63 : 1 + 0.21 * p.hunger,
      0.77
    );
  }
  if (f.k === 2) {
    const effort = guard(f, w2, t, s, p);
    if (effort) return effort;
  } else if (f.y > 370 && (f.x < 632 || f.x > 960)) {
    const h = chasedBy(f, w2);
    if (h) {
      set(s, "\u9000\u8BA9", h.id);
      return [dx * 0.22 + (f.x - h.x) * 1.31, dy * 0.21 + (f.y - h.y) * 1.44 - 49, dz * 0.28 + (f.z - h.z) * 0.75, 1.37];
    }
  }
  if (f.k === 4 && rest < 0.7) {
    const patrol = territory(f, w2, t, s, p.aggression, cycle);
    if (patrol) return patrol;
  }
  const pace = clamp3((0.82 + 0.31 * p.activity) * (0.79 + 0.21 * p.energy) * (0.81 + 0.19 * p.health), 0.56, 1.18);
  if (!tiny && f.k !== 2 && rest < 0.7) {
    const forage = (p.foraging || p.hunger > 0.42) && cos4(cycle * 1.15) > 0.7 - 0.38 * p.hunger - 0.22 * p.curiosity;
    if (forage) {
      const [x, y, z] = foragingSpot(f);
      const near = hypot4(f.x - x, f.y - y) < 74;
      const feeding = f.k === 1 || f.k === 4 ? "\u5543\u98DF\u85FB\u7C7B" : "\u7901\u95F4\u89C5\u98DF";
      set(s, near ? feeding : "\u9760\u8FD1\u7901\u77F3");
      const peck = near ? sin5(t * 4 + f.off) : 0;
      return steerTo(f, x + 18 * cos4(t * 0.6 + f.off), y + 11 * peck, z + 11 * sin5(t * 0.8), near ? 0.52 : pace * 1.18, 0.74);
    }
  }
  if (tiny) {
    let closest2 = null, range = 143 + 59 * (1 - p.bold);
    for (const h of w2.animals) {
      if (h.k !== 9 && h.k !== 10 || abs3(h.x - f.x) > 214 || abs3(h.y - f.y) > 214) continue;
      const d = distance(f, h);
      if (d < range) {
        range = d;
        closest2 = h;
      }
    }
    if (closest2) {
      set(s, "\u907F\u8BA9\u5927\u9C7C", closest2.id);
      return [dx * 0.47 + (f.x - closest2.x) * 0.68, dy * 0.5 + (f.y - closest2.y) * 0.57, dz - 36, pace * 1.19];
    }
    let lead = s.mode === "\u8FFD\u9010\u540C\u4F34" && w2.tick < s.until ? w2.animals.find((a) => a.id === s.target) : null;
    if (!lead && s.cooldown <= w2.tick && (w2.tick + f.id) % hz === 0 && cos4(cycle * 2.9) > 0.69 - 0.39 * p.curiosity) {
      lead = w2.animals.find((h) => h.p === f.p && h.id !== f.id && distance(f, h) < 160 && distance(f, h) > 1.24 * f.L && w2.behavior[h.id].target !== f.id);
      if (lead) {
        s.until = w2.tick + hz * 3;
        s.cooldown = s.until + Math.floor(hz * (16 + 14 * f.seed));
      }
    }
    if (lead && distance(f, lead) < 210) {
      set(s, "\u8FFD\u9010\u540C\u4F34", lead.id);
      return [0.42 * dx + (lead.x - f.x) * 0.85, 0.5 * dy + (lead.y - f.y) * 0.74, 0.46 * dz + (lead.z - f.z) * 0.71, pace * 1.26];
    }
    if (p.foraging && sin5(cycle * 0.85) > 0.03) {
      set(s, "\u8FFD\u9010\u6D6E\u6E38\u751F\u7269");
      return [dx + 23 * sin5(1.54 * t + f.off), dy + 27 * cos4(1.7 * t + f.id), dz, pace * 1.08];
    }
  }
  if (rest < 0.67 && f.k !== 2) {
    const company = accompany(f, w2, cycle, dx, dy, dz, pace);
    if (company) return company;
  }
  set(s, rest > 0.67 ? "\u591C\u95F4\u6162\u6E38" : tiny ? "\u7ED3\u7FA4\u5DE1\u6E38" : "\u5DE1\u6E38");
  return [dx, dy, dz, pace];
}

// src/school.ts
var { sin: sin6, cos: cos5 } = Math;
var buffer = /* @__PURE__ */ new WeakMap();
function neighbors(fish) {
  let table2 = buffer.get(fish);
  if (!table2) {
    table2 = [];
    buffer.set(fish, table2);
  }
  for (const f of fish) {
    if (f.k > 7) continue;
    const v = table2[f.id] ??= { x: 0, y: 0, z: 0, length: 0 };
    const speed = f.v * cos5(f.pitch);
    v.x = cos5(f.a) * speed;
    v.y = sin6(f.pitch) * f.v;
    v.z = sin6(f.a) * speed;
    v.length = f.L * (1 + 85e-5 * f.z);
  }
  return table2;
}
function shoalFlow(f, t, rest) {
  if (f.k < 5) {
    const phase = f.off + t * (0.083 + 0.037 * f.seed);
    return { x: 45 * sin6(phase), y: 26 * cos5(phase * 0.86 + f.id), z: 16 * sin6(phase * 1.33), coast: 0 };
  }
  const stream = t * (0.129 + 0.019 * (f.k - 5)) + f.p * 1.79;
  const arc = stream + f.bx * 65e-4;
  const ease = 1 - rest * 0.43;
  const spread = 0.18 * sin6(0.79 * stream) + 0.21 * rest;
  return {
    coast: Math.max(0, sin6(2.2 * arc + 0.23 * f.off) - 0.65) * (f.k === 5 ? 1.16 : f.k === 6 ? 0.87 : 0.64),
    x: f.bx * spread + ease * (43 * cos5(arc) + 19 * sin6(0.63 * stream + f.off)),
    y: f.by * (0.21 - spread) + ease * (44 * sin6(arc) + 13 * sin6(1.63 * stream + f.off)),
    z: 19 * cos5(arc * 1.42) + 11 * cos5(0.81 * stream + f.off)
  };
}

// src/world.ts
var { sin: sin7, cos: cos6, hypot: hypot5, PI: PI4 } = Math;
var TAU = PI4 * 2;
var dt2 = 1 / 15;
var clamp4 = (v, a, b) => Math.min(b, Math.max(a, v));
var angle = (a) => Math.atan2(sin7(a), cos6(a));
var pods = [];
function pod(type, n, x, y, z, L, dist, amp, velocity, span, phase, depth = 55) {
  pods.push({ type, n, cx: x, cy: y, cz: z, L, dist, amp, speed: velocity, span, phase, depth });
}
pod(0, 2, 580, 384, 150, 122, 465, 97, 27, 127, 0.14);
pod(1, 2, 916, 489, 125, 136, 522, 128, 39, 141, 2.49);
pod(2, 3, 316, 575, 172, 82, 178, 75, 24, 93, 4.6);
pod(2, 2, 1223, 614, 154, 68, 146, 54, 23, 73, 2.2);
pod(3, 2, 957, 329, 73, 134, 493, 97, 30, 135, 4.62);
pod(4, 2, 1087, 509, 19, 98, 384, 74, 37, 142, 1.6);
pod(4, 1, 474, 457, 70, 108, 322, 140, 33, 100, 3.7);
pod(0, 1, 941, 635, 181, 117, 335, 70, 31, 110, 4.6);
pod(3, 1, 528, 479, 175, 148, 376, 120, 34, 97, 1.8);
pod(5, 12, 571, 309, -23, 61, 457, 124, 45, 64, 2.2, 48);
pod(5, 8, 1105, 421, -67, 53, 398, 166, 43, 59, 4.2, 39);
pod(6, 16, 722, 217, -106, 51, 515, 84, 47, 54, 5.6, 37);
pod(7, 19, 803, 344, -172, 57, 617, 141, 58, 52, 2.75, 36);
pod(6, 7, 905, 575, -19, 37, 367, 89, 36, 47, 2.28, 30);
pod(7, 14, 869, 202, -305, 47, 532, 65, 57, 41, 5.05, 22);
pod(8, 2, 1304, 270, -25, 86, 147, 108, 10, 157, 4.5, 28);
pod(8, 1, 345, 303, -60, 105, 122, 66, 8, 89, 1.63, 25);
function anchor(p, t) {
  const u = p.phase + t * p.speed / p.dist, v = 0.37 + p.phase * 2.8 + t * p.speed / p.dist * 0.79;
  return { x: p.cx + p.dist * (sin7(u) * 0.86 + 0.14 * sin7(2 * u + 0.44)), y: p.cy + p.amp * (0.7 * sin7(v) + 0.3 * cos6(u * 2.3 + 0.2)), z: p.cz + p.depth * cos6(u), dir: cos6(u) + 0.1 };
}
var kept = [1, 3, 5, 6, 8, 14, 15, 16, 17, 18, 19, 37, 38, 39, 53, 54, 55, 93];
var extras = [2, 4, 7, 9, 10, 12, 20, 21, 29, 30, 31, 40, 41, 42, 72, 73, 56, 57, 79];
function extraFish(t) {
  const all = founders().animals;
  return extras.map((id) => {
    const f = all[id - 1], o = anchor(pods[f.p], t);
    return { ...f, x: clamp4(o.x + f.bx, 38, 1562), y: clamp4(o.y + f.by, 70, 742), z: o.z + f.bz, a: o.dir > 0 ? 0 : PI4 };
  });
}
function founders() {
  let st = 7486513;
  const rnd = () => {
    st = Math.imul(st, 1664525) + 1013904223 >>> 0;
    return st / 4294967296;
  };
  const w2 = { version: 3, tick: 0, animals: [], epoch: 100, events: [], serial: 0 };
  pods.forEach((p, i) => {
    const a = anchor(p, 0);
    for (let j = 0; j < p.n; j++) {
      const q = j * 2.39996, r = Math.sqrt(j + 0.27) * p.span * 0.69, bx = r * cos6(q) * 1.41, by = r * sin7(q) * 0.63, bz = (rnd() - 0.5) * p.depth * 1.3;
      w2.animals.push({ id: w2.animals.length + 1, k: p.type, p: i, L: p.L * (0.84 + 0.29 * rnd()), x: a.x + bx, y: a.y + by, z: a.z + bz, a: a.dir > 0 ? 0 : PI4, pitch: 0, turn: 0, beat: TAU * rnd(), v: p.speed * 0.7, off: TAU * rnd(), bx, by, bz, seed: rnd() });
    }
  });
  return w2;
}
var hasAnimal = (w2, id) => Number.isSafeInteger(id) && (w2.animals.some((f) => f.id === id) || w2.life.young.some((f) => f.id === id));
var validName = (name) => typeof name === "string" && name.trim() === name && [...name].length <= 12 && /^[\p{L}\p{N}\p{M} ·_-]*$/u.test(name);
function evolve(w2) {
  advanceLife(w2);
  for (const key of Object.keys(w2.names)) if (!hasAnimal(w2, Number(key))) delete w2.names[key];
}
function hydrate(w2) {
  initEco(w2);
  initLife(w2);
  initBehavior(w2);
  initSocial(w2);
  if (w2.version < 4) w2.history = [];
  if (w2.version < 5) w2.names = {};
  if (!w2.names || typeof w2.names !== "object" || Array.isArray(w2.names) || Object.entries(w2.names).some(([key, value]) => !hasAnimal(w2, Number(key)) || String(Number(key)) !== key || !value || !validName(value))) throw Error("invalid name registry");
  if (!Array.isArray(w2.history) || w2.history.length > 97 || w2.history.some((line, i, rows) => !Array.isArray(line) || line.length !== 5 || !Number.isSafeInteger(line[0]) || line[0] < 0 || line[0] > w2.eco.lastUpdate || i > 0 && line[0] <= rows[i - 1][0] || line.slice(1).some((v) => !Number.isFinite(v) || v < 0 || v > 1))) throw Error("invalid water history");
  w2.version = 5;
  return w2;
}
function assemblage() {
  const w2 = founders();
  w2.animals = kept.map((id) => w2.animals[id - 1]);
  for (let i = 0; i < reef.length; i++) w2.animals.push(resident(i, 0));
  w2.animals.push(...extraFish(0));
  return w2;
}
function create() {
  const w2 = hydrate(assemblage());
  for (let i = 0; i < 100; i++) step(w2);
  return w2;
}
function restore(raw) {
  const expected = raw.version === 1 ? founders() : assemblage();
  if (!Number.isSafeInteger(raw.tick) || raw.tick < 0 || ![1, 2, 3, 4, 5].includes(raw.version) || !Array.isArray(raw.animals)) throw Error("invalid snapshot");
  const n = raw.version === 1 ? 95 : raw.version === 2 ? 29 : expected.animals.length;
  if (raw.animals.length !== n || raw.animals.some((f, i) => !f || f.id !== expected.animals[i].id || f.k !== expected.animals[i].k || f.p !== expected.animals[i].p || Object.keys(expected.animals[i]).some((k) => !Number.isFinite(f[k])))) throw Error("incompatible animal record");
  if (raw.version === 1) {
    expected.tick = raw.tick;
    expected.epoch = raw.tick;
    expected.animals = [...kept.map((id) => raw.animals[id - 1]), ...reef.map((_, i) => resident(i, raw.tick * dt2)), ...extraFish(raw.tick * dt2)];
    return hydrate(expected);
  }
  if (!Number.isSafeInteger(raw.epoch) || raw.epoch < 0 || !Array.isArray(raw.events) || !Number.isSafeInteger(raw.serial) || raw.serial < 0) throw Error("invalid world time");
  if (raw.events.length > 4 || raw.events.some((e) => !e || !["feed", "tap"].includes(e.type) || !Array.isArray(e.ids) || ![e.x, e.y, e.start, e.expires, e.serial].every(Number.isFinite))) throw Error("invalid event");
  if (raw.events.some((e) => e.x < 0 || e.x > 1600 || e.y < 0 || e.y > 900 || !Number.isSafeInteger(e.start) || e.start < 0 || e.start > raw.tick || !Number.isSafeInteger(e.expires) || e.expires <= e.start || e.expires > raw.tick + 330 || e.ids.some((id) => !raw.animals.some((f) => f.id === id && f.k <= 7)) || e.serial > raw.serial)) throw Error("incompatible interaction");
  if (raw.version === 2) {
    raw.version = 3;
    raw.animals.push(...extraFish(raw.tick * dt2));
    for (const e of raw.events) if (e.type === "feed") e.bites = [];
  }
  for (const e of raw.events) if (e.type === "feed" && (!Array.isArray(e.bites) || e.bites.length > pellets || new Set(e.bites.map((b) => b.i)).size !== e.bites.length || e.bites.some((b) => !Number.isInteger(b.i) || b.i < 0 || b.i >= pellets || !Number.isSafeInteger(b.at) || b.at < e.start || b.at > raw.tick || !e.ids.includes(b.by)))) throw Error("invalid feeding record");
  return hydrate(raw);
}
function step(w2, rest = 0) {
  const t = ++w2.tick * dt2, centers = pods.map((p) => anchor(p, t));
  const velocity = neighbors(w2.animals);
  updateSocial(w2);
  if (w2.events.length) w2.events = w2.events.filter((e) => {
    if (w2.tick < e.expires) return true;
    if (e.type === "feed" && e.bites.length < pellets) wasteEco(w2, pellets - e.bites.length);
    return false;
  });
  for (const f of w2.animals) {
    if (f.k > 8) {
      residentMotion(f, w2, t, rest);
      continue;
    }
    const p = pods[f.p], o = centers[f.p], q = f.off, tiny = f.k >= 5;
    if (f.k === 8) {
      f.x += dt2 * 0.25 * (o.x + f.bx * 1.22 - f.x + 28 * sin7(q + t * 0.19));
      f.y += dt2 * (0.22 * (o.y + f.by * 1.8 - f.y) - 9 * Math.sin(f.beat) + 3 * sin7(t * 0.3 + q));
      f.z += dt2 * 0.2 * (o.z + f.bz - f.z);
      f.beat = (f.beat + dt2 * (1.59 + 0.42 * f.seed)) % TAU;
      f.a = 0.15 * sin7(q + t * 0.44);
      jellyMotion(f, w2, t, rest);
      continue;
    }
    const flow = shoalFlow(f, t, rest);
    const wave = sin7(t * 0.36 + q), sway = sin7(t * 0.27 + q * 4);
    const lead = clamp4(o.dir * 2, -1, 1);
    const goalX = o.x + f.bx * (1 + 0.19 * wave) + (tiny ? 15 : 53) * sway + flow.x;
    const goalY = o.y + f.by + (tiny ? 12 : 42) * wave + (tiny ? 6 : 12) * cos6(t * 0.69 + q) + flow.y;
    const goalZ = o.z + f.bz + sin7(0.24 * t + q) * (tiny ? 12 : 22) + flow.z;
    const pair2 = f.k === 2 ? (0.5 + 0.5 * cos6(0.29 * t + q * 0.16)) ** 2 : 0;
    const host = p.cx < 800 ? 310 : 1338;
    const nearX = goalX + pair2 * (host + 54 * cos6(t * 0.51 + q) - goalX);
    const nearY = goalY + pair2 * (603 + 26 * sin7(t * 0.65 + q) - goalY);
    let dx = (nearX - f.x) * 0.47 + lead * p.speed * 0.8, dy = (nearY - f.y) * 0.61, dz = (goalZ - f.z) * 0.38 + pair2 * (255 - f.z) * 0.57;
    let stimulus = 0, rush = 0, pace = 1;
    [dx, dy, dz, pace] = decide(f, w2, t, rest, dx, dy, dz);
    if (w2.events.length) [dx, dy, dz, stimulus, rush] = react(f, w2, t, dx, dy, dz);
    if (!rush && w2.life && w2.life.now >= w2.life.fish[f.id].elder) pace *= 0.87;
    const hunting = rush > 0 && w2.events.some((e) => e.type === "feed" && e.ids.includes(f.id));
    const mode = w2.behavior[f.id].mode;
    const cruising = !rush && (mode === "\u7ED3\u7FA4\u5DE1\u6E38" || mode === "\u7ED3\u4F34\u5E76\u6E38" || mode === "\u591C\u95F4\u6162\u6E38" || mode === "\u5DE1\u6E38");
    const schooling = tiny && cruising;
    const avoid = !rush && (cruising || mode === "\u5DE1\u5B88\u9886\u5730" || mode === "\u597D\u5947\u9760\u8FD1" || mode === "\u56DE\u5E94\u62DB\u624B" || mode === "\u8FFD\u9010\u540C\u4F34" || mode === "\u8FFD\u9010\u6D6E\u6E38\u751F\u7269" || mode === "\u4F9D\u504E\u6D77\u8475" || mode === "\u5B88\u62A4\u6D77\u8475" || mode === "\u56DE\u5DE2" || mode === "\u9760\u8FD1\u7901\u77F3");
    const v = velocity[f.id];
    let ax = 0, ay = 0, az = 0, n = 0, boost = 0, dodge = 0;
    for (const h of w2.animals) {
      if (h === f || h.k > 10) continue;
      const x = f.x - h.x, y = f.y - h.y, z = f.z - h.z;
      if (Math.abs(x) > 200 || Math.abs(y) > 145 || Math.abs(z) > 210) continue;
      const d = Math.sqrt(x * x + y * y * 1.8 + z * z * 0.47) + 0.01;
      const limit = (f.L + h.L) * (f.p === h.p ? 0.52 : 0.59);
      if (d < limit) {
        const rep = (1 - d / limit) * (90 - (hunting ? 72 : 31) * rush) / d;
        dx += x * rep;
        dy += y * rep * 1.65;
        dz += z * rep * 0.65;
        if (h.L > 2 * f.L) boost = Math.max(boost, 1 - d / limit);
      }
      const u = velocity[h.id];
      if (avoid && u) {
        const L = 0.5 * (v.length + u.length);
        const futureX = x + (v.x - u.x) * 0.95, futureY = y + (v.y - u.y) * 0.62;
        const pressure = 1 - (futureX * futureX + 3.1 * futureY * futureY + 0.11 * z * z) / (1.5 * L * L);
        if (pressure > 0) dodge += pressure * clamp4((futureY + (f.id < h.id ? -3 : 3)) * 0.14, -1, 1);
      }
      if (schooling && h.p === f.p && d < 194) {
        const weight = (1 - d / 194) * clamp4(1 - x * v.x * 12e-5, 0.5, 1.5) * clamp4(3.1 - h.v * 1.65 / p.speed, 0, 1);
        ax += weight * u.x;
        ay += weight * u.y;
        az += weight * u.z;
        n += weight;
      }
    }
    if (n > 1e-3) {
      const mix = (0.46 + 0.07 * rest) * Math.min(1, n * 1.55);
      dx += (ax / n - dx) * mix;
      dy += (ay / n - dy) * mix;
      dz += (az / n - dz) * mix;
    }
    dy += clamp4(dodge, -1.3, 1.3) * (tiny ? 35 : 55);
    if (f.x < 100) dx += (100 - f.x) * 1.45;
    if (f.x > 1500) dx -= (f.x - 1500) * 1.45;
    if (f.y < 119) dy += (119 - f.y) * 1.34;
    if (f.y > 695) dy -= (f.y - 695) * 1.62;
    const tending = mode === "\u7ED3\u4F34\u6C42\u5076" || mode === "\u5B88\u62A4\u9C7C\u5375" || mode === "\u5DE2\u8FB9\u5DE1\u62A4";
    if (!hunting && !tending) {
      const depth = p.cz - f.z;
      const pull = tiny ? clamp4((Math.abs(depth) - 65) / 40, 0, 1) : Number(Math.abs(depth) > 85);
      dz += depth * 0.56 * pull;
    }
    const aim = Math.atan2(dz, dx), diff = angle(aim - f.a), maxTurn = (schooling ? 1.94 : tiny ? 2.54 : 1.76) + rush * 2.72;
    f.turn += (clamp4(diff * (2.32 + 2 * rush), -maxTurn, maxTurn) - f.turn) * dt2 * (4.1 + 4 * rush);
    f.a = angle(f.a + f.turn * dt2);
    f.pitch += (clamp4(Math.atan2(dy, hypot5(dx, dz) + 7), hunting ? -1.05 : -0.52, hunting ? 1.05 : 0.52) - f.pitch) * dt2 * (hunting ? 4.8 : 2.23);
    const power = clamp4(hypot5(dx, dy, dz) / p.speed, 0.34, 1.38) * (1 - 0.48 * Math.abs(f.turn) / maxTurn);
    const glide2 = 0.5 + 0.5 * sin7(0.93 * t + q + 0.53 * sin7(0.31 * t + q)), pause = clamp4((sin7(0.4 * t + q) + 0.88 * sin7(0.17 * t + q) - 1.27) * 2, 0, 0.92) * (1 - rush);
    const drift = schooling ? 0.47 * pause + flow.coast : pause;
    const demand = p.speed * (power * (0.75 + 0.37 * glide2) * (1 - drift) * (1 - (schooling ? 0.31 : 0.18) * rest) * pace + 0.82 * boost + stimulus);
    f.v += (demand - f.v) * dt2 * (demand > f.v ? 2.65 + 2 * rush : hunting ? 4.9 : 0.95 + 1.3 * pause);
    f.x = clamp4(f.x + dt2 * (f.v * cos6(f.a) * cos6(f.pitch) + 1.2 * sin7(0.7 * t + q)), 22, 1578);
    f.y = clamp4(f.y + dt2 * (sin7(f.pitch) * f.v + 2.1 * sin7(t * 0.91 + q) + clamp4(dy * 0.094, -8, 8)), 61, 753);
    f.z = clamp4(f.z + dt2 * (f.v * sin7(f.a) * cos6(f.pitch) + dz * 0.19), -409, 315);
    f.beat = (f.beat + dt2 * (1.25 + f.v / f.L * (6.4 + 3.7 * glide2) + f.seed * 0.54 + 0.91 * glide2)) % TAU;
  }
  const bites = w2.events.length ? eat(w2) : [];
  for (const { serial, bite } of bites) {
    feedEco(w2, bite.by);
    rewardBite(w2, bite.by);
    rememberBite(w2, serial, bite);
  }
  return bites;
}
function frame(w2) {
  const b = new Float32Array(w2.animals.length * 8 + 1);
  b[0] = w2.tick % 8388608;
  let i = 1;
  for (const f of w2.animals) {
    b[i++] = f.x;
    b[i++] = f.y;
    b[i++] = f.z;
    b[i++] = f.a;
    b[i++] = f.pitch;
    b[i++] = f.beat;
    b[i++] = f.turn;
    b[i++] = f.v;
  }
  return b;
}

// src/safety.ts
var stamp = (ms) => new Date(ms + 288e5).toISOString();
var intervalPattern = /^(?:day-\d{4}-\d\d-\d\d|hour-\d{4}-\d\d-\d\d-\d\d)\.json$/;
function replace2(file, body) {
  writeFileSync(file + ".tmp", body, { mode: 384, flush: true });
  renameSync(file + ".tmp", file);
}
function vault(root2) {
  const file = join2(root2, "reef.json"), previous2 = file + ".bak", folder = join2(root2, "history");
  const names = () => existsSync(folder) ? readdirSync(folder).filter((n) => intervalPattern.test(n)).sort().reverse() : [];
  function read() {
    let failed = false;
    const label = (s) => s.startsWith("day-") ? s.slice(4, 14) + "-00" : s.slice(5, 18);
    const order2 = names().sort((a, b) => label(b).localeCompare(label(a)));
    for (const source of [file, previous2, ...order2.map((n) => join2(folder, n))]) {
      if (!existsSync(source)) continue;
      try {
        const raw = JSON.parse(readFileSync(source, "utf8"));
        const converted = raw.version !== 5 || !raw.life?.archive || !raw.eco?.habitat || !raw.social || !raw.life?.succession || !raw.life?.heredity || !raw.eco?.web;
        const world = restore(raw);
        return { world, converted, recovered: source !== file, source };
      } catch (e) {
        failed = true;
        console.error("Could not load snapshot", source, e.message);
      }
    }
    if (failed) throw Error("No usable Tide snapshot");
    return null;
  }
  let lastHour = "", lastDay = "", snapshots = 0;
  function write(world, recovered, ms = Date.now()) {
    const text = JSON.stringify(world);
    restore(JSON.parse(text));
    if (existsSync(file) && !recovered) {
      const old = readFileSync(file, "utf8");
      let good = true;
      try {
        restore(JSON.parse(old));
      } catch {
        good = false;
      }
      if (good) replace2(previous2, old);
    }
    replace2(file, text);
    const now = stamp(ms), date = now.slice(0, 10), hour = date + "-" + now.slice(11, 13);
    if (lastHour === hour && lastDay === date) return true;
    try {
      mkdirSync(folder, { recursive: true, mode: 448 });
      for (const name of ["hour-" + hour + ".json", "day-" + date + ".json"]) {
        const dst = join2(folder, name);
        if (!existsSync(dst)) replace2(dst, text);
      }
      const all = names();
      let hourly = 0, daily = 0;
      for (const name of all) {
        if (name.startsWith("hour-") ? ++hourly > 24 : ++daily > 7) unlinkSync(join2(folder, name));
      }
      lastHour = hour;
      lastDay = date;
      snapshots = Math.min(24, hourly) + Math.min(7, daily);
      return true;
    } catch (e) {
      console.error("Archive failed", e.message);
      return false;
    }
  }
  return { read, write, get snapshots() {
    return snapshots;
  } };
}

// src/weather.ts
import { existsSync as existsSync2, readFileSync as readFileSync2, writeFileSync as writeFileSync2, renameSync as renameSync2 } from "node:fs";
import { join as join3 } from "node:path";
var seconds = () => Math.floor(Date.now() / 1e3);
function environment(root2, changed2) {
  const file = join3(root2, "pudong-weather.json");
  let data = null, failed = false, delay = 6e4;
  if (existsSync2(file)) {
    try {
      const { raw, fetched } = JSON.parse(readFileSync2(file, "utf8"));
      if (Number.isSafeInteger(fetched) && fetched <= seconds() + 60 && seconds() - fetched < 172800) data = parseData(raw, fetched);
    } catch {
      console.warn("Weather cache ignored");
    }
  }
  function current() {
    return sceneSky(seconds(), data, failed);
  }
  async function update() {
    let next = 9e5;
    try {
      const resp = await fetch(weatherUrl, { signal: AbortSignal.timeout(12e3), redirect: "error" });
      if (!resp.ok) throw Error("HTTP " + resp.status);
      const raw = await resp.json(), fetched = seconds();
      data = parseData(raw, fetched);
      failed = false;
      delay = 6e4;
      try {
        writeFileSync2(file + ".tmp", JSON.stringify({ raw, fetched }), { mode: 384 });
        renameSync2(file + ".tmp", file);
      } catch {
        console.warn("Weather cache write failed");
      }
      next = Math.max(6e4, (900 - fetched % 900 + 25) * 1e3);
    } catch (error) {
      failed = true;
      next = delay;
      delay = Math.min(delay * 2, 9e5);
      console.warn("Weather unavailable, retry in", next / 1e3, "seconds:", error.message);
    }
    changed2();
    setTimeout(update, next).unref();
  }
  const age = data ? seconds() - data.weather.observed : Infinity;
  if (data && age >= 0 && age < 900 && seconds() - data.fetched < 900) {
    setTimeout(update, Math.max(1e3, (925 - age) * 1e3)).unref();
  } else void update();
  return { current };
}

// src/server.ts
import { createServer } from "node:http";
import { readFileSync as readFileSync3, mkdirSync as mkdirSync2, existsSync as existsSync3 } from "node:fs";
import { join as join4, extname } from "node:path";
import { lstatSync, unlinkSync as unlinkSync2, chmodSync } from "node:fs";
var port = Number(process.env.PORT || 31006);
var socketPath = process.env.TIDE_SOCKET;
var root = process.env.TIDE_STATE || "./state";
mkdirSync2(root, { recursive: true });
var archive = vault(root);
var initial4 = archive.read();
var w = initial4?.world ?? create();
var loaded = !!initial4;
var repair = !!initial4?.recovered;
var startup = Math.floor(Date.now() / 1e3);
var elapsed = Math.max(0, startup - w.eco.lastUpdate);
if (loaded && elapsed > 30) {
  for (const e of w.events) {
    if (e.type === "feed") wasteEco(w, pellets - e.bites.length);
  }
  w.events = [];
  w.social.call = null;
}
function resumeEcology(until) {
  catchUpEco(w, until, (cutoff) => {
    if (cutoff) skipPairings(w, cutoff);
    evolve(w);
  });
  evolve(w);
}
var pedigree;
function rememberFish() {
  try {
    if (!pedigree) pedigree = fishLog(root);
    pedigree.record(w);
  } catch (e) {
    console.warn("Lineage storage unavailable", e.message);
  }
}
rememberFish();
resumeEcology(startup);
function sample() {
  const { lastUpdate, quality, oxygen, waste, algae } = w.eco;
  return [lastUpdate, quality, oxygen, waste, algae].map((n, i) => i ? Math.round(n * 1e4) / 1e4 : n);
}
function track() {
  const history = w.history;
  if (!history.length || w.eco.lastUpdate - history.at(-1)[0] >= 900) {
    history.push(sample());
    while (history.length > 97 || history[0][0] < w.eco.lastUpdate - 86400) history.shift();
  }
}
track();
var lastSave = 0;
var lastRename = 0;
var health = "ok";
function save() {
  try {
    health = archive.write(w, repair) ? "ok" : "archive";
    rememberFish();
    repair = false;
    lastSave = Date.now();
    return true;
  } catch (e) {
    health = "error";
    console.error("Snapshot failed", e.message);
    return false;
  }
}
function status() {
  return {
    lastSave,
    health,
    snapshots: archive.snapshots,
    recovered: !!initial4?.recovered,
    age: Math.round(process.uptime()),
    MB: Math.round(process.memoryUsage().rss / 1048576),
    regulation: regulation(w.eco)
  };
}
if (!save()) throw Error("Cannot establish a valid Tide snapshot");
var assets = /* @__PURE__ */ new Map();
var mime = { ".mp3": "audio/mpeg", ".png": "image/png", ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" };
for (const f of ["index.html", "app.js", "style.css", "lagoon.mp3", "reef.png", "tide.svg"]) assets.set("/" + f, readFileSync3("./web/" + f));
var clients = /* @__PURE__ */ new Set();
function sendToAll(name, body) {
  if (!clients.size) return;
  const message = "event: " + name + "\ndata: " + JSON.stringify(body) + "\n\n";
  for (const c of clients) {
    if (c.destroyed) continue;
    if (c.writableLength > 256 * 1024) {
      c.destroy();
      continue;
    }
    c.write(message);
  }
}
function readings() {
  const ec = ecoSnapshot(w);
  return { ...ec, system: status(), history: w.history, life: w.life, names: w.names };
}
function measures() {
  const { quality, oxygen, waste, day: day3, consumed, uneaten, natural: natural2, lastUpdate } = w.eco;
  return { quality, oxygen, waste, day: day3, consumed, uneaten, natural: natural2, lastUpdate, samples: w.history.length };
}
var changed = false;
var previous = /* @__PURE__ */ new Map();
function announceBehavior() {
  if (!clients.size) {
    previous.clear();
    return;
  }
  const states = behaviorSnapshot(w);
  const diff = {};
  let count2 = 0;
  for (const [id, state] of Object.entries(states)) {
    const newValue = JSON.stringify(state);
    if (previous.get(id) === newValue) continue;
    previous.set(id, newValue);
    diff[id] = state;
    count2++;
  }
  if (count2) sendToAll("behavior", diff);
}
setInterval(announceBehavior, 330).unref();
function sendEcology() {
  if (clients.size) sendToAll("ecology", readings());
  changed = false;
}
setInterval(() => {
  if (changed) sendEcology();
}, 1500).unref();
var weather = environment(root, sendSky);
var sky = weather.current();
function sendSky() {
  sky = weather.current();
  const message = "event: sky\ndata: " + JSON.stringify(sky) + "\n\n";
  for (const c of clients) if (!c.destroyed && !c.writableNeedDrain) c.write(message);
}
setInterval(() => {
  sendSky();
  const gap = sky.now - w.eco.lastUpdate;
  if (gap > 120) resumeEcology(sky.now);
  else if (gap > 0) updateEco(w, sky, gap);
  evolve(w);
  rememberFish();
  track();
  sendEcology();
}, 15e3).unref();
var lastGesture = { wave: -Infinity, hover: -Infinity };
var server = createServer((req, res) => {
  const file = req.url.split("?")[0].replace(/^\/$/, "/index.html");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Security-Policy", "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'self'");
  const canTouch = socketPath ? req.headers["x-portal-role"] === "admin" : true;
  if (req.method === "POST" && file === "/interact") {
    res.setHeader("Content-Type", "application/json");
    const send = (code) => res.writeHead(code).end(JSON.stringify({ ok: code === 200 }));
    if (!canTouch || !socketPath && req.headers.origin !== "http://" + req.headers.host) {
      send(403);
      return;
    }
    if (req.headers["content-type"] !== "application/json") {
      send(415);
      return;
    }
    let body = "", size = 0;
    req.setEncoding("utf8");
    req.on("data", (b) => {
      size += Buffer.byteLength(b);
      if (size <= 512) body += b.toString();
    });
    req.on("error", () => res.destroy());
    req.on("end", () => {
      if (size > 512) {
        send(413);
        return;
      }
      let input;
      try {
        input = JSON.parse(body);
      } catch {
        send(400);
        return;
      }
      const { x, y, type, tier = 1 } = input || {};
      if (type === "name") {
        const { id, name } = input;
        if (!hasAnimal(w, id) || !validName(name)) {
          send(400);
          return;
        }
        if (input.uid !== void 0 && input.uid !== (w.life.fish[id]?.uid ?? id)) {
          send(409);
          return;
        }
        if (w.names[id] === name || !w.names[id] && !name) {
          send(200);
          return;
        }
        if (Date.now() - lastRename < 500) {
          send(429);
          return;
        }
        const old = w.names;
        w.names = { ...old };
        if (name) w.names[id] = name;
        else delete w.names[id];
        if (!save()) {
          w.names = old;
          send(503);
          return;
        }
        lastRename = Date.now();
        sendToAll("names", w.names);
        send(200);
        return;
      }
      if (![0, 1, 2].includes(tier) || !["feed", "tap", "wave", "hover"].includes(type) || !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1600 || y < 0 || y > 900) {
        send(400);
        return;
      }
      if (type === "wave" || type === "hover") {
        const now = performance.now(), hover = type === "hover";
        if (now - lastGesture[type] < (hover ? 12e3 : 3e3)) {
          send(429);
          return;
        }
        lastGesture[type] = now;
        const count2 = beckon(w, x, y, tier, hover);
        if (!hover) sendToAll("wave", { x, y });
        res.writeHead(200).end(JSON.stringify({ ok: true, count: count2 }));
        return;
      }
      if (w.events.some((e) => e.type === type && w.tick - e.start < (type === "feed" ? 36 : 12))) {
        send(429);
        return;
      }
      if (type === "feed" && w.events.filter((e) => e.type === "feed").length >= 3) {
        send(429);
        return;
      }
      if (type === "feed" && (w.eco.waste > 0.55 || w.eco.oxygen < 0.52 || w.eco.quality < 0.57)) {
        res.writeHead(409).end(JSON.stringify({ ok: false, reason: "recovery" }));
        return;
      }
      const ev = disturb(w, type, x, y, tier);
      changed = true;
      sendToAll("action", ev);
      send(200);
    });
    return;
  }
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405).end();
    return;
  }
  if (file === "/live" && req.method === "GET") {
    if (clients.size >= 24) {
      res.writeHead(503).end();
      return;
    }
    res.writeHead(200, { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" });
    res.write("retry: 1800\nevent: lagoon\ndata: " + JSON.stringify({ version: w.version, dt: dt2, tickBase: w.tick - w.tick % 8388608, epoch: w.epoch, eco: readings(), behavior: behaviorSnapshot(w), sky: weather.current(), events: w.events, canTouch, fish: w.animals.map(({ k, id, L, seed }) => ({ k, id, L, seed })) }) + "\n\n");
    res.on("close", () => clients.delete(res));
    res.on("error", () => clients.delete(res));
    clients.add(res);
    previous.clear();
    return;
  }
  if (file === "/lineage") {
    try {
      const uid = new URL(req.url, "http://localhost").searchParams.get("uid");
      const body = JSON.stringify(uid === null ? pedigree.read() : { member: /^-?[1-9]\d{0,12}$/.test(uid) ? pedigree.member(+uid) : null });
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(body);
    } catch {
      res.writeHead(503).end();
    }
    return;
  }
  if (file === "/ping") {
    res.writeHead(204, { "Cache-Control": "no-store" }).end();
    return;
  }
  if (file === "/health") {
    res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(JSON.stringify({ app: "Tide", system: status(), version: "1.0.1", tick: w.tick, fish: w.animals.length, eco: measures(), habitat: w.eco.habitat, web: w.eco.web, life: { nests: w.life.nests.length, eggs: w.life.nests.reduce((n, f) => n + (f.laid <= w.life.now ? f.count : 0), 0), young: w.life.young.length, hatched: w.life.hatched, departed: w.life.departed, archived: w.life.archive.length, deaths: w.life.succession.deaths, returns: w.life.succession.returns, immigrants: w.life.succession.immigrants }, sky: weather.current(), online: clients.size, uptime: Math.round(process.uptime()), lastSave, MB: Math.round(process.memoryUsage().rss / 1048576) }));
    return;
  }
  if (!assets.has(file)) {
    res.writeHead(404).end();
    return;
  }
  const buf = assets.get(file);
  res.writeHead(200, { "Content-Type": mime[extname(file)], "Content-Length": buf.length, "Cache-Control": file === "/reef.png" ? "public, max-age=86400" : "no-cache" });
  res.end(req.method === "HEAD" ? void 0 : buf);
});
var due = performance.now();
function pump() {
  const now = performance.now();
  let ticks = 0;
  const bites = [];
  const oldWaste = w.eco.uneaten;
  while (now >= due && ticks < 4) {
    bites.push(...step(w, sky.rest));
    ticks++;
    due += dt2 * 1e3;
  }
  if (bites.length || w.eco.uneaten !== oldWaste) changed = true;
  if (bites.length && clients.size) {
    sendToAll("bites", bites);
  }
  if (now - due > 500) due = now + dt2 * 1e3;
  if (ticks && clients.size) {
    const packet = "data: " + Buffer.from(frame(w).buffer).toString("base64") + "\n\n";
    for (const res of clients) if (!res.writableNeedDrain) res.write(packet);
  }
  setTimeout(pump, Math.max(2, due - performance.now()));
}
function online() {
  console.log("Tide 1.0.1", w.tick, w.animals.length);
  pump();
}
if (socketPath) {
  mkdirSync2(join4(socketPath, ".."), { recursive: true, mode: 448 });
  if (existsSync3(socketPath)) {
    if (!lstatSync(socketPath).isSocket()) throw Error("Bad socket path");
    unlinkSync2(socketPath);
  }
  server.listen(socketPath, () => {
    chmodSync(socketPath, 384);
    online();
  });
} else server.listen(port, "127.0.0.1", online);
setInterval(save, 6e4);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => {
  process.exit(save() ? 0 : 1);
});
