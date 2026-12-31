'use strict';
// Same geometry, stage and camera as 一木, with four independent specimens.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../apps/tree/web');
const dist=path.resolve(__dirname,'../dist');
function script(name){
  const content=fs.readFileSync(path.join(root,name+'.js'),'utf8');
  if(/<\/script/i.test(content))throw Error('Unsafe inline HTML');
  new vm.Script(content);
  return '<script>'+content+'</script>'
}
const icon='data:image/svg+xml;base64,'+fs.readFileSync(path.join(root,'leaf.svg'),'base64');
const start=[
  'const q=new URLSearchParams(location.search);',
  'const cleanup=YimuBough.open(document.querySelector("main"),{',
  '  offline:true,lens:q.get("leaf")||location.hash.slice(1),lamp:q.get("sky"),specimen:q.get("specimen")',
  '});',
  'addEventListener("pagehide",e=>{if(!e.persisted)cleanup()})'
].join('\n');
new vm.Script(start);
const html=[
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<meta name="theme-color" content="#132820"><link rel="icon" href="'+icon+'">',
  '<title>一叶之间 · 一木 · 栖岛</title>',
  '<style>body{margin:0;overflow:hidden;background:#102820;color:#edf6dd}#wait{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font-family:serif}</style>',
  '</head><body><main aria-label="一木 · 一叶之间">',
  '<div id="wait"><h1>一叶之间</h1><p role="status">正在打开乌桕叶片图鉴…</p>',
  '<noscript>请使用支持 JavaScript 的浏览器打开。</noscript></div></main>',
  script('leaves'),script('bough'),'<script>'+start+'</script></body></html>'
].join('\n');
fs.mkdirSync(dist,{recursive:true});
fs.writeFileSync(path.join(dist,'bough.html'),html);
console.log('已生成 dist/bough.html');
