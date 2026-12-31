'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync}=require('node:child_process');
const {shots}=require('./shots.js'),{name,keys}=require('./timeline.cjs');
const [action,input,file='burrow.mp4']=process.argv.slice(2);
if(!input||!['gallery','web'].includes(action))throw Error('node finish.cjs gallery frames | web master.mp4 output.mp4');
function fresh(file){
 if(fs.existsSync(file))throw Error('File exists '+file)
}
async function gallery(){
 const sharp=require('sharp');
 const frames=[276,548,673,834,1021,1209,1329,1586,1792,2002,2123,2444];
 for(const f of ['burrow.webp','burrow-reel.webp','burrow-home.webp'])fresh(f);
 const jpeg=f=>name(input,shots.findLast(s=>s.first<=f).i,f);
 const items=[];
 for(let i=0;i<frames.length;i++){
   const bytes=await sharp(jpeg(frames[i])).resize(832,468).toBuffer();
   items.push({input:bytes,left:(i%3)*832,top:(i/3|0)*468})
 }
 await sharp({create:{width:2496,height:1872,channels:3,background:'#261807'}}).composite(items).webp({quality:85}).toFile('burrow-reel.webp');
 await sharp(jpeg(113)).resize(1728,972).webp({quality:91}).toFile('burrow.webp');
 await sharp(jpeg(2126)).resize(1728,972).webp({quality:91}).toFile('burrow-home.webp')
}
function web(){
 if(!file.endsWith('.mp4'))throw Error('Please choose an MP4 filename');
 fresh(file);
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'burrow-'));
 try{
   for(const pass of [1,2]){
     const args=['-nostdin','-hide_banner','-loglevel','warning','-n','-threads','4','-i',path.resolve(input),
       '-map','0:v:0','-vf','scale=1280:720:flags=lanczos+accurate_rnd:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p',
       '-c:v','libx264','-preset','slow','-b:v','1380k','-g','75','-threads','6','-x264-params','aq-mode=3:aq-strength=0.78',
       '-force_key_frames',keys,'-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709',
       '-pass',String(pass),'-passlogfile',path.join(temp,'movie')];
     if(pass===1)args.push('-an','-f','null','-');
     else args.push('-map','0:a:0?','-map_metadata','0','-map_chapters','0','-c:a','aac','-b:a','144k','-ar','48000','-movflags','+faststart',path.resolve(file));
     execFileSync('ffmpeg',args,{stdio:['ignore','ignore','inherit']})
   }
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
}
if(action==='web')web();else gallery().catch(e=>{console.error(e);process.exitCode=1});
