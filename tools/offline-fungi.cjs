'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=(f,enc='utf8')=>fs.readFileSync(path.join(__dirname,'../apps/fungi/web',f),enc);
const icon='data:image/svg+xml;base64,'+read('fungi.svg','base64');
let h=read('index.html').replace(/<a href="\/"[^>]*><\/a>/,'').replaceAll('fungi.svg',icon)
  .replace('<title>菌落 · 栖岛</title>','<title>菌落 · 离线版</title>')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>');
let scripts=[];
h=h.replace(/<script defer src="([a-z]+\.js)"><\/script>/g,(_,f)=>{
 let s=read(f);
 if(f==='veil.js')s=s.replace(/const conn=location[^;]+;/,'const conn=false;');
 if(f==='app.js'){
   s=s.replace(/async function sync\(\)\{/,'const zero=Date.now();\nasync function sync(){')
   .replace(/const r=await fetch\('api\/state'[\s\S]*?const state=await r\.json\(\),first=/,
   'const delta=Math.max(0,Date.now()-zero),tick=203+Math.floor(delta/G.STEP);\n   const state={...G.frame(tick),tick,initial:203,portion:(delta%G.STEP)/G.STEP,step:G.STEP},first=')
   .replace('主世界 · 时间 30 倍速','离线 · 时间 30 倍速').replace('栖岛    /    林下观察站','离线版    /    林下观察站')
   .replace('首块从落孢预演到第 9 天 11:00，之后按共同的时钟推进。','离线版每次打开都从第 9 天 11:00 开始，只在本次打开期间推进，进度与栖岛相互独立。')
   .replace('连接中断，暂时保留上次的画面。','暂时保留上次的画面。')
   .replace("if(q.has('moment')||q.has('lab')||q.has('archive')||q.has('cap'))history.replaceState(null,'',location.pathname)",'');
 }
 new vm.Script(s);scripts.push('<script>'+s+'</script>');return '';
}).replace('</body>',()=>scripts.join('\n')+'</body>');
if(!h.includes('const zero=Date.now()')||h.includes('fetch('))throw Error('offline clock missing');
const dest=path.resolve(__dirname,'../dist');
fs.mkdirSync(dest,{recursive:true});
fs.writeFileSync(path.join(dest,'fungi.html'),h);
console.log('已生成 dist/fungi.html');
