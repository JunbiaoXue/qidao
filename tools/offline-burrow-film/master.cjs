'use strict';
// Reads local JPEGs. Optionally name your own licensed, mixed stereo file.
// The default render contains no audio.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const {loadImage,createCanvas}=require('@napi-rs/canvas');
const {overlay}=require('./text.cjs'),{name,plan,keys,count,fps,metadata}=require('./timeline.cjs');
const [dir,file,mix]=process.argv.slice(2);
if(!dir||!file||!file.endsWith('.mp4'))throw Error('node --expose-gc master.cjs directory output.mp4 [sound.wav]');
if(fs.existsSync(file))throw Error('File exists');
if(mix&&!fs.statSync(mix).isFile())throw Error('Audio must be a local file');
for(const [n,{plates}] of plan.entries()){
 for(const s of plates)fs.accessSync(name(dir,s.i,n),fs.constants.R_OK)
}
const output=path.resolve(file),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'burrow-'));
const title=path.join(tmp,'titles');
fs.writeFileSync(title,metadata);
const args=[
 '-nostdin','-n','-hide_banner','-v','warning','-f','rawvideo','-s:v','3840x2160','-pix_fmt','rgba','-framerate',String(fps),'-i','pipe:0',
 '-f','ffmetadata','-i',title,...(mix?['-i',path.resolve(mix)]:[]),
 '-map','0:v:0','-map_metadata','1','-map_chapters','1','-t',String(count/fps),
 '-vf','scale=3840:2160:flags=lanczos+accurate_rnd+full_chroma_int:out_color_matrix=bt709:out_range=tv,format=yuv420p',
 '-c:v','libx264','-preset','medium','-threads','6','-crf','16.75','-tune','film',
 '-maxrate','36M','-bufsize','54M','-profile:v','high','-level:v','5.1','-g','100','-fps_mode','cfr','-force_key_frames',keys,
 '-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709',
 ...(mix?['-map','2:a:0','-c:a','aac','-b:a','256k','-ar','48000']:['-an']),'-movflags','+faststart',output
];
async function print(){
 const start=Date.now(),plate=createCanvas(3840,2160),c=plate.getContext('2d',{alpha:false});
 const video=spawn('ffmpeg',args,{stdio:['pipe','ignore','inherit']});
 const close=once(video,'close');
 let failure;
 close.catch(e=>failure=e);video.stdin.on('error',e=>failure=e);
 const ready=[];
 function read(n){
   return Promise.all(plan[n].plates.map(async s=>{
     const pic=await loadImage(name(dir,s.i,n));
     if(pic.width!==3840||pic.height!==2160)throw Error('Expected a 4K frame at '+n);
     return pic
   })).catch(e=>{failure=e;return []})
 }
 try{
   let z=0;
   for(let i=0;i<count;i++){
     while(z<count&&ready.length<3)ready.push(read(z++));
     const [first,second]=await ready.shift();
     if(failure)throw failure;
     c.globalAlpha=1;c.drawImage(first,0,0);
     if(second){c.globalAlpha=plan[i].alpha;c.drawImage(second,0,0);c.globalAlpha=1}
     overlay(c,i/fps);
     if(!video.stdin.write(plate.data()))await once(video.stdin,'drain');
     if(i%20===0)global.gc?.();
     if(i%100===0)console.log(i+' / '+count,((i+1)*1000/(Date.now()-start)).toFixed(2)+' fps')
   }
 }finally{video.stdin.end()}
 const [code]=await close;
 if(failure)throw failure;
 if(code!==0)throw Error('ffmpeg '+code);
 console.log('完成',file,count+' 帧',Math.ceil((Date.now()-start)/1000)+' 秒')
}
print().catch(err=>{console.error(err);process.exitCode=1}).finally(()=>fs.rmSync(tmp,{recursive:true,force:true}));
