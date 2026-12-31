'use strict';

// /api/state defaults to the main world. Both apps timestamp observations in
// simulation steps, including the ciliate's misleadingly named "at" field.
const count = n => n.toLocaleString('zh-CN');
const isCount = n => Number.isSafeInteger(n) && n >= 0;
const pad = n => String(n).padStart(2, '0');

function flyTime(t) {
  const s = Math.floor(t / 10);
  return '模拟 ' + [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(pad).join(':');
}

function cellDay(t) {
  return '模拟第 ' + (Math.floor(t / 1200) + 1) + ' 日';
}

function cellTime(t) {
  return cellDay(t) + ' · ' + (t % 1200 < 600 ? '白昼' : '夜间');
}

// Keep the most recent example of each action. Repeated turns around one
// rock, for example, can account for nearly all 45 entries in the log.
function observations(s, fly) {
  const entries = fly ? [...s.log] : [...s.events, ...s.hab.recent];
  const tick = e => fly ? e.t : e.at;
  const seen = new Set(), out = [];
  let bite = fly ? s.f.bites : 0;
  for (const e of entries.sort((a, b) => tick(b) - tick(a))) {
    const t = tick(e);
    if (!isCount(t) || t > s.t || typeof e.msg !== 'string' || !e.msg.trim()) continue;
    const msg = e.msg.trim().replace(/ *B★ */g, '食物');
    const meal = fly && /^尝到(香蕉|莓果)，/.test(msg);
    const spring = /^(西泉|东泉)附近摄入了食物$/.exec(msg);
    const [head, ...rest] = msg.split(/ · |，/);
    let title = head, detail = rest.join('，');
    if (meal && bite > 0) {
      // Each new fruit entry increments f.bites exactly once in world.js.
      detail = '第 ' + count(bite--) + ' 次进食';
    } else if (spring) {
      title = '在' + spring[1] + '附近进食';
      detail = '从水中吸收了食物';
    } else if (!fly && head === '趋食') {
      title = '转向食物';
      detail = '朝食物更密集的一侧转弯';
    } else if (!fly && head === '探访新水域') {
      detail = '游向较少去的地方';
    } else if (!detail) {
      title = fly ? '果园记录' : '双泉岩湾记录';
      detail = msg;
    }
    if (seen.has(head)) continue;
    seen.add(head);
    const key = [fly ? 'flybrain' : 'ciliate', s.serial, t, head].join(':');
    const sim = fly ? flyTime(t) : cellDay(t) + ' · ' + Math.floor(t % 1200 / 20) + ' 秒';
    out.push({key, title, detail, sim});
    if (out.length === 3) break;
  }
  return out;
}

const swim = {
  scout: '探索较少去的地方', sidestep: '横穿水流', drift: '随水漂流',
  remember: '根据先前的经历调整方向', chem: '避开水质异常的区域',
  rock: '沿着岩面转弯', returning: '循着地标游回泉边', predict: '试探着寻找食物',
  seek: '向光环靠近', escape: '游离光环', wander: '缓缓游动',
  feed: '向食物更密集的地方游去', avoid: '避开排斥剂', hot: '向凉一些的地方游去',
  cold: '向暖一些的地方游去', shade: '游离强光', back: '受触碰后倒退',
  turn: '后退后转身', wall: '沿着边缘转向', reserve: '停止主动游动以节省能量'
};

function ciliate(s) {
  const {cell, hab, stats} = s;
  if (typeof cell?.alive !== 'boolean' || !Number.isFinite(cell.w) || !hab?.zone ||
      !isCount(stats?.absorbed) || hab.sites?.length !== 2 || !hab.sites.every(z => isCount(z.visits))) {
    throw new Error('纤游状态不完整');
  }
  const visits = hab.sites[0].visits + hab.sites[1].visits;
  const summary = !cell.alive ? '草履虫已解体，本次个体观察结束。'
    : !s.run ? '模拟暂停时，草履虫位于' + hab.zone + '。'
    : '草履虫在' + hab.zone + (swim[cell.mode] || '活动') + '。';
  return {
    running: s.run, clock: cellTime(s.t), summary,
    metrics: [
      {label: '可用能量', value: Math.round(100 * cell.w / (12 * 3200)) + '%'},
      {label: '两泉到访合计', value: count(visits) + ' 次'}
    ],
    events: observations(s, false),
    cursor: {tick: s.t, absorbed: stats.absorbed, visits}
  };
}

const actions = {
  scout: '探索较少去的角落', sidestep: '向侧方探索', remember: '凭记忆调整方向',
  signal: '对光环作出反应', sleep: '睡觉', feed: '进食', sip: '喝水',
  seek: '循着果香寻找食物', walk: '四处探索', flight: '短距离飞行', escape: '避让',
  groom: '用前足清理触角和复眼', rest: '休息', light: '向亮处移动', drink: '寻找水滴'
};

function flybrain(s) {
  if (!isCount(s.f?.bites) || !isCount(s.net?.spikes) || !s.f.s) throw new Error('果蝇状态不完整');
  const hour = Math.floor(s.phase * 24);
  const sky = {day: '白昼', dusk: '暮色', dark: '夜间',
    auto: hour < 5 || hour >= 19 ? '夜间' : hour < 8 ? '清晨' : hour < 17 ? '白昼' : '暮色'}[s.light];
  const context = !s.run ? '模拟暂停时，' : sky ? '果园里' + (sky === '暮色' ? '暮色渐浓' : '正是' + sky) + '，' : '';
  return {
    running: s.run, clock: flyTime(s.t),
    summary: context + '果蝇正在' + (actions[s.f.s] || s.label || '活动') + '。',
    metrics: [
      {label: '累计进食', value: count(s.f.bites) + ' 次'},
      {label: '本步放电神经元', value: count(s.net.spikes) + ' 个'}
    ],
    events: observations(s, true),
    cursor: {tick: s.t, bites: s.f.bites}
  };
}

async function micro(id, request) {
  if (id !== 'ciliate' && id !== 'flybrain') throw new Error('未知观察室');
  const s = await request(id, '/api/state');
  if (!isCount(s?.t) || typeof s.run !== 'boolean' || (s.lab?.slot && s.lab.slot !== 'M')) {
    throw new Error('主世界状态不可用');
  }
  return id === 'ciliate' ? ciliate(s) : flybrain(s);
}

module.exports = micro;
