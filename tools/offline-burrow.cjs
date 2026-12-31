'use strict';
// The same viewer and projected colony are in the web bundle. No account,
// external renderer, CDN, clock or separate data file is needed.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../apps/ants/web');
const dist=path.resolve(__dirname,'../dist');
const viewer=fs.readFileSync(path.join(root,'burrow.js'),'utf8');
const icon='data:image/svg+xml;base64,'+fs.readFileSync(path.join(root,'ant.svg'),'base64');
if(/<\/script/i.test(viewer))throw Error('Unsafe inline HTML');
new vm.Script(viewer);
const startup=[
  'const plate=Number(location.hash.slice(1))-1;',
  'const leave=window.QiBurrow.open(document.querySelector("main"),{offline:true,plate});',
  'addEventListener("pagehide",e=>{if(!e.persisted)leave()})'
].join('\n');
new vm.Script(startup);
const html=[
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<meta name="theme-color" content="#1c110d"><link rel="icon" href="'+icon+'">',
  '<title>蚁境 · 三号的五十天 · 栖岛</title>',
  '<style>body{margin:0;overflow:hidden;background:#1c110d;color:#ffecce}#wait{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font-family:serif}</style>',
  '</head><body><main aria-label="蚁境 · 三维巢室">',
  '<div id="wait"><h1>三号的五十天</h1><p role="status">正在打开巢室…</p>',
  '<noscript>请使用支持 JavaScript 和 WebGL 2 的浏览器打开。</noscript></div></main>',
  '<script>'+viewer+'</script><script>'+startup+'</script></body></html>'
].join('\n');
fs.mkdirSync(dist,{recursive:true});
fs.writeFileSync(path.join(dist,'burrow.html'),html);
console.log('已生成 dist/burrow.html');
