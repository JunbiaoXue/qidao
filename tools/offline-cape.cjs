'use strict';
// A self-contained copy of the headland. No account, remote clock,
// cross-world links, local storage, fetch or external media are needed.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = (file, encoding = 'utf8') => fs.readFileSync(path.join(__dirname, '../portal', file), encoding);
const dist = path.resolve(__dirname, '../dist');
const css = read('cape.css'), code = read('headland.js');
const icon = 'data:image/svg+xml;base64,' + read('favicon.svg', 'base64');
const data = read('cape.mp3','base64');
if (/<\/script/i.test(code) || /<\/style|url\s*\(|@import/i.test(css)) throw Error('Inline bundle is unsafe');
new vm.Script(code);
const start = [
  "const bytes=Uint8Array.from(atob('" + data + "'),ch=>ch.charCodeAt(0));",
  "const [place,light,take]=location.hash.slice(1).split('/');",
  "const closeView=QiCape.open(document.getElementById('cape'),{place,light,take,sound:bytes});",
  "window.addEventListener('pagehide',e=>{if(!e.persisted)closeView()});"
].join('\n');
new vm.Script(start);
const html = [
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<meta name="theme-color" content="#102e38">',
  '<link rel="icon" href="' + icon + '"><title>灯塔岬 · 听海漫游 · 栖岛</title>',
  '<style>' + css + '</style></head><body class="cp-exploring">',
  '<main id="cape" class="cp-root"><div class="cp-loading"><h1>灯塔岬</h1>',
  '<p role="status">正在靠岸…</p><noscript>请在支持 JavaScript 和 WebGL 2 的浏览器里打开。</noscript></div></main>',
  '<script>' + code + '</script><script>' + start + '</script></body></html>'
].join('\n');
fs.mkdirSync(dist, {recursive:true});
fs.writeFileSync(path.join(dist,'cape.html'), html);
console.log('已生成 dist/cape.html');
