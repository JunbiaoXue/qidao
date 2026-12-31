'use strict';
// Single-file exhibition, containing illustrations of the specimens. An
// optional brightness strip for a private print must be provided explicitly.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=path.resolve(__dirname,'../portal');
const read=(name,enc='utf8')=>fs.readFileSync(path.join(dir,name),enc);
const encode=value=>JSON.stringify(value).replaceAll('<','\\u003c');
function bind({record=null,letter=''}={}){
  const code=read('desk.js');
  if(/<\/script/i.test(code))throw Error('Inline bundle is unsafe');
  new vm.Script(code);
  const icon='data:image/svg+xml;base64,'+read('favicon.svg','base64');
  const plates=JSON.parse(read('desk-album.json'));
  const photos={};
  for(const [,lens] of plates){
    const name='desk'+(lens==='desk'?'':'-'+lens)+'.webp';
    photos[lens]='data:image/webp;base64,'+read(name,'base64')
  }
  const start=[
    'const bytes=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));',
    'const photos='+encode(photos)+';',
    'const sound={sea:bytes("'+read('cape.mp3','base64')+'"),desk:bytes("'+read('desk.mp3','base64')+'")};',
    'const [place,light,lens]=location.hash.slice(1).split("/");',
    'const dispose=QiDesk.open(document.getElementById("desk"),{place,light,lens,photos,sound,',
    '  record:'+encode(record)+',letter:'+encode(letter)+'});',
    'window.addEventListener("pagehide",e=>{if(!e.persisted)dispose()});'
  ].join('\n');
  new vm.Script(start);
  return [
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
    '<meta name="theme-color" content="#152321"><link rel="icon" href="'+icon+'">',
    '<title>守塔人的书桌 · 栖岛</title><style>body{margin:0;color:#fff7df;background:#152321}</style></head>',
    '<body><main id="desk"><h1>守塔人的书桌</h1><p role="status">正在擦亮玻璃…</p>',
    '<noscript>请在支持 JavaScript 的浏览器里打开。</noscript></main>',
    '<script>'+code+'</script><script>'+start+'</script></body></html>'
  ].join('\n')
}
if(require.main===module){
  const root=path.resolve(__dirname,'../dist');
  fs.mkdirSync(root,{recursive:true});fs.writeFileSync(path.join(root,'desk.html'),bind());
  console.log('已生成 dist/desk.html')
}
module.exports={bind};
