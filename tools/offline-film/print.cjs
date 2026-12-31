'use strict';
// Assemble the nine shots. Self-contained, always offline. No audio input
// produces a silent print. Only pass music you have permission to use.
const {fs,path,frames,duration,rate,clip,dissolve,handle}=require('./common.cjs');
const {execFileSync}=require('node:child_process');
const {tmpdir}=require('node:os');
const names=['灯塔','蚁境','菌落','一木','振翅','纤游','游光','萤汀','归航'];
const ff=(...args)=>execFileSync('ffmpeg',['-loglevel','error','-stats','-stats_period','10','-nostdin','-n',...args],{stdio:'inherit'});
const pad=i=>String(i).padStart(2,'0');
const codec=['-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',
  '-c:v','libx264','-profile:v','high','-threads','6','-pix_fmt','yuv420p','-g','90','-bf','4',
  '-force_key_frames','expr:gte(t,n_forced*12)','-movflags','+faststart'];
function collect(tmp,out,music){
  const title=path.join(tmp,'chapters.txt');
  const chapters=names.map((name,k)=>'[CHAPTER]\nTIMEBASE=1/1000\nSTART='+k*clip*1000+'\nEND='+(k+1)*clip*1000+'\ntitle='+name+'\n');
  const meta=';FFMETADATA1\ntitle=栖岛 · 微光之间\nartist=栖岛自然观察站\n'+chapters.join('');
  fs.writeFileSync(title,meta);
  let files=[],filter=[],prev='';
  frames.forEach((id,i)=>{
    const file=path.join('render',pad(i)+'-'+id+'.mkv');
    if(!fs.existsSync(file))throw Error('Missing shot '+file);
    files.push('-threads','2','-i',file);
    filter.push('['+i+':v]settb=expr=1/'+rate+',setpts=N,setsar=1[v'+i+']');
    if(!i)prev='[v0]';
    else{
      const next='[f'+i+']';
      filter.push(prev+'[v'+i+']xfade=transition=fade:duration='+dissolve+':offset='+i*clip+next);
      prev=next
    }
  });
  const start=Math.round(handle*rate),end=start+rate*duration,j=frames.length;
  filter.push(prev+'trim=start_frame='+start+':end_frame='+end+',setpts=PTS-STARTPTS,format=yuv420p[video]');
  files.push('-f','ffmetadata','-i',title);
  if(music)files.push('-i',music);
  const sound=music?['-map',(j+1)+':a:0','-c:a','aac','-b:a','256k','-ar','48000',
    '-af','atrim=0:'+duration+',afade=t=in:st=0:d=0.03,volume=19.75dB,alimiter=limit=.79:attack=7:release=155:level=false:latency=true,afade=t=out:st=107.76:d=0.24']:['-an'];
  ff(...files,'-filter_complex_threads','5','-filter_complex',filter.join(';'),'-map','[video]',...sound,
    '-map_metadata',String(j),'-map_chapters',String(j),...codec,'-level:v','5.0','-preset','slow','-crf','16','-t',String(duration),out)
}
function online(tmp,out,master,bitrate='1240k'){
  if(!master)throw Error('Pass a master MP4 to encode');
  const args=['-threads','3','-i',master,'-map','0:v:0','-vf','scale=1280:720:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709',
    ...codec,'-level:v','4.0','-preset','slow','-b:v',bitrate,'-maxrate','2900k','-bufsize','4200k','-passlogfile',path.join(tmp,'pass')];
  ff(...args,'-pass','1','-an','-f','null','-');
  ff(...args,'-pass','2','-map','0:a?','-c:a','aac','-b:a','144k','-map_chapters','-1','-map_metadata','-1','-metadata','title=微光之间',out);
  if(fs.statSync(out).size>=20000000)throw Error('Large print. Use a lower bitrate for streaming.')
}
const [mode,out,src,rateOption]=process.argv.slice(2);
if(mode!=='master'&&mode!=='web'||!out)throw Error('print.cjs master film.mp4 [score.wav] | print.cjs web coast.mp4 film.mp4 [bitrate]');
const tmp=fs.mkdtempSync(path.join(tmpdir(),'qi-print-'));
try{
  if(mode==='master')collect(tmp,out,src);
  else online(tmp,out,src,rateOption);
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
