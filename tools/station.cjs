'use strict';
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const apps = require('../portal/apps.json');

process.umask(0o077);
const root = path.resolve(__dirname, '..');
const home = path.resolve(process.env.QIDAO_HOME || path.join(root, '.qidao'));
const store = path.join(home, 'portal');
const pem = path.resolve(process.env.PEM || path.join(home, 'tls'));
const env = { ...process.env, PORTAL_STORE: store, APP_BASE: home, PEM: pem };
const programs = {
  tide: 'server.mjs', ants: 'server.cjs', tree: 'server.cjs', fungi: 'server.cjs', firefly: 'server.cjs',
  flybrain: 'server.js', ciliate: 'server.js', evo7: 'server.js', genesis: 'server.js'
};
const children = new Set();
const lock = path.join(home, 'station.pid');
const location = id => path.join(home, apps.find(a => a.id === id).socket);
let closing = false;
let ownsLock = false;

function claim() {
  if (fs.existsSync(lock)) {
    const pid = Number(fs.readFileSync(lock, 'utf8'));
    if (!Number.isSafeInteger(pid) || pid <= 0) throw Error('Invalid instance lock');
    try { process.kill(pid, 0); throw Error('This instance is already running'); }
    catch (err) { if (err.code !== 'ESRCH') throw err; }
    fs.unlinkSync(lock);
  }
  fs.writeFileSync(lock, String(process.pid), { flag: 'wx' });
  ownsLock = true;
}

function running(file) {
  return new Promise((resolve, reject) => {
    const connection = net.connect(file);
    connection.once('connect', () => { connection.destroy(); resolve(true); });
    connection.once('error', e => {
      if (['ENOENT', 'ECONNREFUSED'].includes(e.code)) resolve(false);
      else reject(e);
    });
  });
}

function shutdown(code) {
  if (closing) return;
  closing = true;
  process.exitCode = code;
  for (const c of children) c.kill('SIGTERM');
}

function launch(name, cwd, entry, vars) {
  const child = spawn(process.execPath, [entry], { cwd, env: vars, stdio: 'inherit' });
  children.add(child);
  child.on('error', err => { console.error(name, err.message); shutdown(1); });
  child.once('exit', (code, signal) => {
    children.delete(child);
    if (!closing) {
      console.error(name, 'stopped unexpectedly', signal || code);
      shutdown(1);
    }
  });
}

async function start() {
  if (!fs.existsSync(path.join(pem, 'portal.key')) || !fs.existsSync(path.join(pem, 'portal.crt'))) {
    throw Error('Missing portal.key or portal.crt. See README for local HTTPS setup.');
  }
  claim();
  for (const { id } of apps) {
    const socket = location(id);
    if (Buffer.byteLength(socket) > 102) throw Error('Choose a shorter QIDAO_HOME path');
    if (await running(socket)) throw Error('Application already running: ' + id);
  }
  for (const [id, entry] of Object.entries(programs)) {
    if (closing) return;
    const socket = location(id);
    const vars = { ...env, WORLD_DATA: path.dirname(socket), TIDE_SOCK: location('tide') };
    delete vars.WORLD_STATE;
    if (id === 'tide') {
      vars.TIDE_SOCKET = socket;
      vars.TIDE_STATE = path.join(vars.WORLD_DATA, 'state');
    }
    if (id === 'ants' || id === 'tree') {
      vars.WORLD_KIND = id;
      vars.WORLD_SEED = id === 'ants' ? '4' : '31001';
    }
    launch(id, path.join(root, 'apps', id), entry, vars);
  }
  const deadline = Date.now() + 30000;
  for (const { id } of apps) {
    while (!closing && !(await running(location(id)))) {
      if (Date.now() > deadline) throw Error('Startup timeout: ' + id);
      await delay(80);
    }
  }
  if (!closing) launch('portal', path.join(root, 'portal'), 'portal.js', env);
}

if (Number(process.versions.node.split('.')[0]) < 24) throw Error('Node.js 24+ required');
fs.mkdirSync(home, { recursive: true, mode: 0o700 });
if (process.argv[2] === 'bootstrap') {
  const result = spawnSync(process.execPath, [path.join(root, 'portal/accounts.js'), 'bootstrap'],
    { env, stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} else if (process.argv[2] === 'start') {
  for (const signame of ['SIGTERM', 'SIGINT']) process.on(signame, () => shutdown(0));
  process.once('exit', () => {
    if (ownsLock && fs.existsSync(lock) && fs.readFileSync(lock, 'utf8') === String(process.pid)) fs.unlinkSync(lock);
  });
  start().catch(err => { console.error(err.message); shutdown(1); });
} else throw Error('Use start or bootstrap');
