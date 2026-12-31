'use strict';
// Pack the same oscillator, lake, interaction and camera used on the island.
// A fresh lab night starts on open. There is no connection to a station.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=(f,enc='utf8')=>fs.readFileSync(path.join(__dirname,'../apps/firefly/web',f),enc);
const dest=path.resolve(__dirname,'../dist');
const icon='data:image/svg+xml;base64,'+read('spark.svg','base64');
let page=read('index.html').replace(/<a href="\/"[^>]*><\/a>/,'').replaceAll('spark.svg',icon)
  .replace(/<a class="link" id="film"[^>]*>[^<]*<\/a>/,'<span id="film" hidden></span>')
  .replace('<title>萤汀 · 栖岛</title>','<title>萤汀 · 夏夜观萤</title>')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>');
const bootstrap="globalThis.QiFieldKit={created:Date.now(),initial:78,seed:2027,river:'"+read('river.mp3','base64')+"'};";
const scripts=['<script>'+bootstrap+'</script>'];
page=page.replace(/<script defer src="([a-z]+\.js)"><\/script>/g,(_,file)=>{
  let code=read(file);
  if(file==='app.js'){
    code=code.replace(/    const req=await fetch\('api\/state'[\s\S]*?return req\.json\(\);/,'    throw Error("Missing offline clock");')
      .replace(/const bytes=offline\?([\s\S]+?)\n\s*:await fetch\('river\.mp3'[^;]*;return r\.arrayBuffer\(\)}\);/,'const bytes=$1;');
  }
  if(/<\/script|fetch\(/i.test(code))throw Error('External dependency in '+file);
  new vm.Script(code);
  scripts.push('<script>'+code+'</script>');return '';
}).replace('</body>',()=>scripts.join('\n')+'</body>');
if(scripts.length!==7||/(?:src|href)="(?!data:)/.test(page))throw Error('Missing component');
fs.mkdirSync(dest,{recursive:true});
fs.writeFileSync(path.join(dest,'firefly.html'),page);
console.log('已生成 dist/firefly.html');
