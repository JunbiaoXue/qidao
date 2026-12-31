'use strict';
// Bundle a stand-alone viewfinder. All frames are composed on the local GPU.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const book=require('../burrow/album.cjs')();
const file=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const viewer=file('../../apps/ants/web/burrow.js');
const icon=fs.readFileSync(path.join(__dirname,'../../apps/ants/web/ant.svg'),'base64');
const script='const book='+JSON.stringify(book)+';\n'+file('shots.js')+'\n'+file('viewfinder.js');
for(const src of [viewer,script]){
 if(/<\/script/i.test(src))throw Error('Unsafe inline HTML');
 new vm.Script(src)
}
const html=[
 '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
 '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">',
 '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
 '<meta name="theme-color" content="#191515"><link rel="icon" href="data:image/svg+xml;base64,'+icon+'">',
 '<title>逐帧看蚁境 · 三号的五十天</title>',
 '<style>'+file('viewfinder.css')+'</style></head>',
 '<body><main><header><b>蚁境<span>／</span>三号的五十天</b><span>摄影台　25 帧／秒</span></header>',
 '<figure aria-label="取景器"></figure>',
 '<div class="bar"><label>镜头<select aria-label="选择镜头" id="shot"></select></label><output for="frame"></output></div>',
 '<input id="frame" aria-label="画格" type="range" step="1">',
 '<p id="note"></p><div class="buttons">',
 '<button id="start" aria-pressed="false">预演镜头</button><button id="save">保存这帧 · 4K</button><button id="render" hidden>导出全部镜头</button>',
 '<button id="stop" hidden>停止导出</button></div><footer aria-live="polite"></footer>',
 '<noscript>请开启 JavaScript 和 WebGL 2。</noscript></main>',
 '<script>'+viewer+'</script><script>'+script+'</script></body></html>'
].join('\n');
const dist=path.resolve(__dirname,'../../dist');
fs.mkdirSync(dist,{recursive:true});fs.writeFileSync(path.join(dist,'viewfinder.html'),html);
console.log('已生成 dist/viewfinder.html');
