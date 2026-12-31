'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs');
const https = require('node:https');
const net = require('node:net');
const path = require('node:path');
const crypto = require('node:crypto');
const { setTimeout: delay } = require('node:timers/promises');
const launcher = path.resolve(__dirname, '../tools/station.cjs');
const apps = require('../portal/apps.json');

test('clean install, HTTPS, accounts, installed apps, camera permissions and restart', { timeout: 90000 }, async t => {
  const dir = fs.mkdtempSync('/tmp/qidao-');
  let proc;
  async function stop() {
    if (proc && proc.exitCode === null && proc.signalCode === null) {
      const done = once(proc, 'exit');
      proc.kill('SIGTERM');
      const [result] = await done;
      assert.equal(result, 0);
    }
  }
  t.after(async () => {
    try { await stop(); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
  const probe = net.createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(res => probe.close(res));
  const tls = path.join(dir, 'tls');
  fs.mkdirSync(tls);
  fs.writeFileSync(path.join(tls, 'test.cnf'), [
    '[req]', 'distinguished_name=dn', 'x509_extensions=ext', 'prompt=no',
    '[dn]', 'CN=127.0.0.1', '[ext]', 'subjectAltName=IP:127.0.0.1',
    'basicConstraints=critical,CA:FALSE','extendedKeyUsage=serverAuth'
  ].join('\n'));
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1',
    '-config', 'test.cnf', '-out', 'portal.crt', '-keyout', 'portal.key'], { cwd: tls, stdio: 'ignore' });
  const ca = fs.readFileSync(path.join(tls, 'portal.crt'));
  const offline = path.join(dir, 'offline.cjs');
  fs.writeFileSync(offline, "globalThis.fetch=async()=>{throw Error('Offline weather test')};");
  const env = {
    PATH: process.env.PATH, HOME: dir, QIDAO_HOME: dir, QIDAO_ADMIN: 'observer',
    PORT: String(port), BIND: '127.0.0.1', NODE_OPTIONS: '--require=' + offline
  };
  const origin = 'https://127.0.0.1:' + port;
  const code = execFileSync(process.execPath, [launcher, 'bootstrap'], { env, encoding: 'utf8' })
    .trim().split('\n').at(-1);
  assert.match(code, /^[a-f0-9]{24}$/);
  function request(route, cookie = '', body, extra = {}, method = body ? 'POST' : 'GET') {
    const headers = { cookie, ...extra };
    if (body) Object.assign(headers, { origin, 'content-type': 'application/json', 'x-portal': '1' });
    return new Promise((resolve, reject) => {
      const req = https.request(origin + route, { ca, method,
        headers, timeout: 6000, agent: false }, res => {
        const chunks = [];
        res.on('data', b => chunks.push(b));
        res.on('error', reject);
        res.on('end', () => {
          const bytes = Buffer.concat(chunks);
          resolve({ code: res.statusCode, headers:res.headers, data: () => JSON.parse(bytes), bytes,
            cookie: res.headers['set-cookie']?.[0]?.split(';')[0] });
        });
      });
      req.on('timeout', () => req.destroy(new Error('Timeout: ' + route)));
      req.on('error', reject);
      req.end(body ? JSON.stringify(body) : undefined);
    });
  }
  async function start() {
    proc = spawn(process.execPath, [launcher, 'start'], { env, stdio: ['ignore', 'ignore', 'pipe'] });
    let messages = '';
    proc.stderr.on('data', s => { messages += s; });
    for (let n = 0; n < 300; n++) {
      if (proc.exitCode !== null) throw Error(messages);
      try { if ((await request('/')).code === 200) return; }
      catch (e) { if (e.code !== 'ECONNREFUSED') throw e; }
      await delay(100);
    }
    throw Error('Startup timed out ' + messages);
  }
  await start();
  for (const asset of ['favicon.ico', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png']) {
    const r = await request('/' + asset + '?v=beacon1');
    assert.equal(r.code, 200);
    assert.deepEqual(r.bytes, fs.readFileSync(path.join(__dirname, '../portal', asset)));
  }
  assert.equal((await request('/api/me')).code, 401);
  assert.equal((await request('/apps/fungi/api/state')).code, 401);
  const nav = {'sec-fetch-dest':'document'};
  const gate = await request('/apps/tide/?nest=417', '', undefined, nav);
  assert.equal(gate.code,200);
  assert.deepEqual(gate.bytes,fs.readFileSync(path.join(__dirname,'../portal/index.html')));
  for (const url of ['/apps/firefly/api/state','/apps/ants/scene.js','/apps/ants/burrow.js','/apps/ants/brood-history.js','/api/island']) {
    assert.equal((await request(url,'',undefined,nav)).code,401,url);
  }
  const pw = crypto.randomBytes(22).toString('hex');
  const registered = await request('/auth/register', '', { name: 'observer', code, pw });
  assert.equal(registered.code, 200);
  const cookie = registered.cookie;
  assert.ok(cookie);
  const profile = (await request('/api/me', cookie)).data();
  assert.ok(profile.admin);
  assert.equal((await request('/apps/tide/?nest=417',cookie,undefined,nav)).bytes.toString().includes('<title>游光 · 栖岛</title>'),true);
  for(const file of ['burrow.js','brood-plate.js','brood-history.js','nursery.js','nursery.css']){
    const r=await request('/apps/ants/'+file,cookie);
    assert.equal(r.code,200,file);
    assert.deepEqual(r.bytes,fs.readFileSync(path.join(__dirname,'../apps/ants/web',file)));
  }
  const optics=['diopter.js','finder-field.js','finder-record.js','finder-panel.js','finder-plate.js','finder.js','finder.css'];
  const subjects={flybrain:['fly-shell.js','fly-art.js','orchard-floor.js','orchard.js'],ciliate:['cell-art.js','drop.js']};
  for(const file of [...optics,...subjects.flybrain,...subjects.ciliate]){
    const r=await request('/'+file,cookie);
    assert.equal((await request('/'+file)).code,401,file);
    assert.equal(r.code,200,file);
    assert.deepEqual(r.bytes,fs.readFileSync(path.join(__dirname,'../portal',file)));
  }
  for(const [id,files] of Object.entries(subjects)){
    const html=(await request('/apps/'+id+'/?lens=map',cookie,undefined,nav)).bytes.toString();
    for(const file of [...optics,...files]){
      assert.ok(html.includes('"/'+file+'"'),id+' '+file);
      assert.ok(html.indexOf('"/'+file+'"')<html.indexOf('"app.js?'));
    }
    assert.ok(!html.includes(id==='ciliate'?'/fly-art.js':'/cell-art.js'));
    assert.equal((await request('/apps/'+id+'/api/state')).code,401);
  }
  assert.deepEqual(profile.apps.map(a => a.id), apps.filter(a => !a.hidden).map(a => a.id));
  const snap = (await request('/api/island', cookie)).data();
  const visible = apps.filter(a=>!a.hidden).map(a=>a.id);
  assert.equal(snap.worlds.length, visible.length);
  const film='/api/island/film?app=';
  assert.equal((await request(film+'ants')).code,401);
  for (const asset of ['plates.js','film.js','home.js','film.css','home.css','bay.js','letters.js','mail.js','mail.css','postage.js','atlas.js','post.css','edition.js','post.js',
     'book-art.js','book-ink.js','book-print.js','book-editor.js','notebook.js','notebook.css','screen.css','screen.js','cape.css','headland.js','desk.js',
     'trace.css','trace.js','afterglow.js','afterglow-worker.js','trace-art.js','trace-book.js']) {
    const r=await request('/'+asset,cookie);
    assert.equal(r.code,200,asset);
    assert.deepEqual(r.bytes,fs.readFileSync(path.join(__dirname,'../portal',asset)));
  }
  // A guest may load the skin on the login page. Geometry and the sound
  // of the cape require a session and contain no private scene data.
  assert.equal((await request('/cape.css')).code,200);
  assert.equal((await request('/headland.js')).code,401);
  for(const asset of ['/trace.css','/trace.js'])assert.equal((await request(asset)).code,200);
  for(const asset of ['/afterglow.js','/afterglow-worker.js','/trace-art.js','/trace-book.js']){
    assert.equal((await request(asset)).code,401);
  }
  assert.equal((await request('/desk.js')).code,401);
  assert.equal((await request('/desk-album.json',cookie)).code,404);
  const plates=require('../portal/desk-album.json');
  assert.equal(plates.length,18);
  for(const [,lens] of plates){
    const asset='/desk'+(lens==='desk'?'':'-'+lens)+'.webp';
    assert.equal((await request(asset)).code,401);
    const r=await request(asset,cookie);
    assert.equal(r.code,200,asset);
    assert.equal(r.headers['content-type'],'image/webp');
    assert.deepEqual(r.bytes,fs.readFileSync(path.join(__dirname,'../portal',asset)));
    assert.equal(r.bytes.toString('ascii',8,12),'WEBP')
  }
  const foley='/desk.mp3';
  assert.equal((await request(foley)).code,401);
  const desk=await request(foley,cookie,undefined,{range:'bytes=0-1023'});
  assert.equal(desk.code,206);
  assert.equal(desk.headers['content-type'],'audio/mpeg');
  assert.deepEqual(desk.bytes,fs.readFileSync(path.join(__dirname,'../portal',foley)).subarray(0,1024));
  const surf='/cape.mp3';
  const sand=fs.readFileSync(path.join(__dirname,'../portal',surf));
  assert.equal((await request(surf,'',undefined,{},'HEAD')).code,401);
  const audio=await request(surf,cookie,undefined,{},'HEAD');
  assert.equal(audio.code,200);
  assert.equal(audio.bytes.length,0);
  assert.equal(audio.headers['content-type'],'audio/mpeg');
  assert.equal(+audio.headers['content-length'],sand.length);
  assert.equal(audio.headers['accept-ranges'],'bytes');
  const section=await request(surf,cookie,undefined,{range:'bytes=43-899'});
  assert.equal(section.code,206);
  assert.deepEqual(section.bytes,sand.subarray(43,900));
  assert.equal((await request(surf,cookie,undefined,{range:'bytes=-0'})).code,416);
  const movie='/coast.mp4';
  const print=fs.readFileSync(path.join(__dirname,'../portal',movie));
  assert.ok(print.length<20_000_000);
  assert.equal(print.toString('ascii',4,8),'ftyp');
  const headers=await request(movie,cookie,undefined,{},'HEAD');
  assert.equal(headers.code,200);
  assert.equal(headers.bytes.length,0);
  assert.equal(headers.headers['accept-ranges'],'bytes');
  assert.equal(+headers.headers['content-length'],print.length);
  assert.equal(headers.headers['content-type'],'video/mp4');
  assert.match(headers.headers['cache-control'],/private/);
  assert.equal((await request(movie,'',undefined,{},'HEAD')).code,401);
  const third=['/burrow.mp4','/burrow.webp','/burrow-home.webp','/burrow-reel.webp'];
  const young=fs.readFileSync(path.join(__dirname,'../portal',third[0]));
  assert.ok(young.length<20_000_000&&young.length>1_000_000);
  assert.equal(young.toString('ascii',4,8),'ftyp');
  const sample=await request(third[0],cookie,undefined,{range:'bytes=101-678'});
  assert.equal(sample.code,206);
  assert.deepEqual(sample.bytes,young.subarray(101,679));
  assert.equal((await request(third[0],cookie,undefined,{range:'bytes='+young.length+'-'})).code,416);
  for(const asset of [movie,'/coast.webp','/coast-night.webp','/stills.webp',surf,...third]){
    assert.equal((await request(asset)).code,401);
    assert.equal((await request(asset,'',undefined,{range:'bytes=0-1'})).code,401);
    assert.equal((await request(asset,cookie,{})).code,405);
    const whole=await request(asset,cookie);
    assert.equal(whole.code,200);
    assert.deepEqual(whole.bytes,fs.readFileSync(path.join(__dirname,'../portal',asset)));
  }
  for(const [range,lo,end] of [['0-1',0,2],['9-4096',9,4097],['-22',print.length-22,print.length],
      [(print.length-4)+'-',print.length-4,print.length],[(print.length-3)+'-9999999999',print.length-3,print.length]]){
    const r=await request(movie,cookie,undefined,{range:'bytes='+range,'if-range':headers.headers.etag});
    assert.equal(r.code,206);
    assert.equal(r.headers['content-range'],'bytes '+lo+'-'+(end-1)+'/'+print.length);
    assert.equal(+r.headers['content-length'],end-lo);
    assert.deepEqual(r.bytes,print.subarray(lo,end));
  }
  for(const range of ['bytes=0-2,8-11','bytes=3-1','bytes=-0','bytes=002.6-','bytes='+print.length+'-','bytes=-','bytes=x']){
    const r=await request(movie,cookie,undefined,{range});
    assert.equal(r.code,416);
    assert.equal(r.bytes.length,0);
    assert.equal(r.headers['content-range'],'bytes */'+print.length);
  }
  const stale=await request('/coast.webp',cookie,undefined,{range:'bytes=0-1','if-range':'"different"'});
  assert.equal(stale.code,200);
  assert.ok(stale.bytes.length>2048);
  let strips=snap.album;
  for(let attempts=0;attempts<25&&strips.length<visible.length;attempts++){
    await delay(80);strips=(await request('/api/island',cookie)).data().album;
  }
  assert.deepEqual(strips.map(s=>s.id),visible);
  const now=Date.now();
  const mail='/api/island/letter?from='+(now-86_400_000)+'&to='+now;
  assert.equal((await request(mail)).code,401);
  const letter=(await request(mail,cookie)).data();
  assert.deepEqual(letter.worlds.map(w=>w.id),visible);
  assert(!JSON.stringify(letter).includes('"scene"'));
  assert(!JSON.stringify(letter).includes('"serial"'));
  for(const q of ['','from=3&to=','from=1&to='+now,'from=3&to=1','from=-1&to=2','from=NaN&to=3']){
    assert.equal((await request('/api/island/letter?'+q,cookie)).code,400,q);
  }
  for(const {id,end} of strips){
    const shot=await request(film+id+'&from='+end+'&to='+end,cookie);
    assert.equal(shot.code,200,id);
    const {frames}=shot.data();
    assert.equal(frames.length,1);
    assert.equal(frames[0].stamp,end);
    assert.ok(frames[0].scene);
    assert.equal(frames[0].scene.admin,undefined);
    const metrics=await request(film+id+'&metrics=1',cookie);
    assert.equal(metrics.code,200);
    assert.equal(metrics.data().frames[0].scene,undefined);
  }
  for(const invalid of ['&samples=5000','&from=NaN','&to=-1','&from=4&to=3']){
    assert.equal((await request(film+'tree'+invalid,cookie)).code,400,invalid);
  }
  assert.equal((await request(film+'evo7',cookie)).code,404);
  assert.equal((await request(film+'unknown',cookie)).code,404);
  for (const w of snap.worlds) assert.notEqual(w.running, null, w.id);
  for (const app of apps) {
    const route = '/apps/' + app.id + '/';
    const r = await request(route, cookie);
    assert.equal(r.code, 200, route);
    assert.ok(r.bytes.toString().includes(app.name), app.id);
    for (const file of ['_thumb', '_cover']) assert.equal((await request(route + file, cookie)).code, 200);
  }
  assert.equal((await request('/apps/genesis/api/state', cookie)).data().ready, false);
  const bay='/apps/firefly/';
  const fresh=(await request(bay+'api/state',cookie)).data();
  assert.equal(fresh.pulses.length,96);
  assert.equal((await request(bay+'api/state',cookie,{speed:22})).code,403);
  assert.equal((await request(bay+'river.mp3',cookie)).bytes.length,fs.statSync(path.join(__dirname,'../apps/firefly/web/river.mp3')).size);
  const still=(await request(film+'firefly',cookie)).data().frames.at(-1);
  assert.equal(still.scene.flies.length,96);
  assert.equal(still.scene.seed,undefined);
  assert.equal(still.scene.calls,undefined);
  assert.equal(still.m.lit,still.scene.flies.filter(f=>f.level>.36).length);
  const book='/api/island/notebook';
  assert.equal((await request(book)).code,401);
  const pin={op:'add',app:'firefly',stamp:still.stamp,perspective:'portrait',title:'仔细看',body:'私人的观察 🌾',tag:'first',strokes:[[0,2,300,17,275,11]]};
  assert.equal((await request(book,cookie,pin,{'x-qi-writer':'guest'})).code,409);
  const pinned=await request(book,cookie,pin,{'x-qi-writer':encodeURIComponent(profile.name)});
  assert.equal(pinned.code,200);
  const key=pinned.data().id;
  const note=book+'?id='+key;
  assert.equal((await request(note,cookie)).data().frame.tick,still.tick);
  assert.equal((await request(book,cookie,pin)).code,409);
  assert.equal((await request(book,cookie,{...pin,body:'x'.repeat(50000)})).code,413);
  const mushroom={...pin,app:'fungi',stamp:strips.find(v=>v.id==='fungi').end,perspective:'under'};
  const kept=(await request(book,cookie,mushroom)).data().id;
  assert.ok(kept);
  const settings = (await request('/api/manage', cookie)).data();
  const fungi = settings.apps.find(a => a.id === 'fungi');
  fungi.hidden = true;
  settings.apps.find(a=>a.id==='firefly').name='霁月';
  assert.equal((await request('/api/manage', cookie, settings)).code, 200);
  for(const asset of [movie,'/coast.webp','/coast-night.webp','/stills.webp','/desk.webp','/desk-gill.webp',
       '/desk-garden.webp','/desk-shower.webp','/desk-pearl.webp','/desk-ride.webp']){
    assert.equal((await request(asset,cookie,undefined,{range:'bytes=0-1'})).code,404);
  }
  assert.equal((await request(surf,cookie,undefined,{range:'bytes=0-1'})).code,206);
  assert.equal((await request('/headland.js',cookie)).code,200);
  for(const k of ['/desk.js','/desk-seal.webp','/desk-case.webp','/desk-reef.webp','/desk.mp3'])
    assert.equal((await request(k,cookie)).code,200,k);
  for(const asset of third)assert.equal((await request(asset,cookie,undefined,{range:'bytes=0-1'})).code,206);
  const invite = (await request('/auth/invite', cookie, {})).data().code;
  const guest = await request('/auth/register', '', { name: 'guest', code: invite, pw });
  assert.equal(guest.code, 200);
  assert.equal((await request('/api/manage', guest.cookie)).code, 403);
  assert.equal((await request(book+'?id='+kept,cookie)).code,404);
  assert.equal((await request(book,cookie,mushroom)).code,404);
  assert.equal((await request(book,cookie)).data().items.length,1);
  assert.equal((await request(note,guest.cookie)).code,404);
  assert.equal((await request(book,cookie,undefined,{'x-qi-writer':'guest'})).code,409);
  assert.ok((await request(book+'?index=1',cookie)).data().items.every(x=>!x.title&&!x.body&&!x.scene));
  assert.equal((await request(book,guest.cookie)).data().items.length,0);
  assert.equal((await request(book,guest.cookie,{op:'retire',id:key,revision:1})).code,404);
  const guestLeaf=(await request(book,guest.cookie,{...pin,body:'访客手记'})).data().id;
  assert.ok(guestLeaf&&guestLeaf!==key);
  assert.equal((await request(book+'?id='+guestLeaf,cookie)).code,404);
  for(const who of [cookie,guest.cookie]){
    const list=(await request('/api/island',who)).data();
    assert.ok(!list.album.some(w=>w.id==='fungi'));
    const message=(await request(mail,who)).data();
    assert(!message.worlds.some(w=>w.id==='fungi'));
    assert(message.worlds.some(w=>w.id==='firefly'));
    assert.equal((await request(film+'fungi',who)).code,404);
    assert.equal((await request(film+'tree',who)).code,200);
  }
  await stop();
  await start();
  const after = (await request('/api/me', cookie)).data();
  assert.equal(after.apps.length, visible.length-1);
  const first=strips.find(s=>s.id==='ants').end;
  assert.equal((await request(film+'ants&from='+first+'&to='+first,guest.cookie)).data().frames[0].stamp,first);
  assert.ok(!after.apps.some(a => a.id === 'fungi'));
  assert.equal((await request(note,cookie)).data().item.body,pin.body);
  assert.equal((await request(book+'?id='+guestLeaf,guest.cookie)).data().item.body,'访客手记');
  const continued=(await request(bay+'api/state',guest.cookie)).data();
  assert.equal(continued.seed,fresh.seed);
  assert.ok(continued.tick>=fresh.tick);
  const html=(await request(bay,guest.cookie)).bytes.toString();
  assert.ok(html.includes('<title>霁月 · 栖岛</title>'));
  assert.ok(html.includes('<span id="name">霁月</span>'));
  assert.ok((await request('/apps/fungi/api/state', cookie)).data().tick >= 203);
  const alone=(await request('/api/manage',cookie)).data();
  alone.apps.find(a=>a.id==='ants').hidden=true;
  assert.equal((await request('/api/manage',cookie,alone)).code,200);
  for(const asset of third){
    for(const user of [cookie,guest.cookie]){
      assert.equal((await request(asset,user,undefined,{range:'bytes=0-1'})).code,404)
    }
  }
});
