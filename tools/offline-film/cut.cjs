'use strict';
// 21 handle frames per end, exactly 12 s between cuts. The master is graded in BT.709.
const U=require('./common.cjs');
const {fs,path,rate,clip,handle,duration,frames,canvasOf,art,sat,mix,smooth,ease,PI,sin,cos}=U;
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const names=['','蚁境','菌落','一木','振翅','纤游','游光','萤汀',''];
const pad=i=>String(i).padStart(2,'0');
function captions(c,width,height,i,t){
  const {on,off,rect,fill,lg,line,dot}=art(c);
  const serif='"Songti SC","STSong","Noto Serif CJK SC",serif';
  function letters(s,x,y,size,spacing,font,weight=500,color='#fff5d7',align='left'){
    c.font=weight+' '+size+'px '+font;
    const glyphs=Array.from(s);
    if(align==='middle')x-=(c.measureText(s).width+spacing*(glyphs.length-1))*.5;
    c.fillStyle=color;
    for(const ch of glyphs){c.fillText(ch,x,y);x+=c.measureText(ch).width+spacing}
  }
  on(0,0,width/1920);
  if(i===0){
    const a=smooth(t,1.48,3.34)*smooth(t,9.04,7.43);
    if(a>0){
      c.globalAlpha*=a;
      rect(0,0,1360,1080,lg(0,0,1360,0,'#08282e91',[.36,'#081e2a78'],'#14132600'));
      c.shadowColor='#1f191d65';c.shadowBlur=width*.009;c.shadowOffsetY=width*.002;
      const x=472,y=472+19*(1-smooth(t,1.5,4.3))-7*smooth(t,6.8,9.2);
      letters('微光之间',x,y,115,25+t*.82,serif,540,'#fff7dc','middle');
      c.globalAlpha*=smooth(t,2.35,4.2);
      letters('栖岛    自然观察站',x,y+90,29,9,serif,500,'#ffefca','middle');
      for(const m of [-1,1]){line('M'+(x+m*203)+' '+(y+80)+'h'+m*75,'#f8e8bbcc',1.8);dot(x+m*193,y+80,2.6,2.6,'#ffedbc')}
    }
  }else if(i===frames.length-1){
    const a=smooth(t,2.4,4.1)*smooth(t,11.36,9.52);
    if(a>0){
      c.globalAlpha*=a;
      rect(0,0,1330,1080,lg(0,0,1330,0,'#04131f72',[.38,'#0a18266b'],'#0b1b2a00'));
      c.shadowColor='#071320a6';c.shadowBlur=8;c.shadowOffsetY=3;
      letters('栖岛',481,502,101,24,serif,600,'#fff8dc','middle');
      c.globalAlpha*=smooth(t,3.35,4.8);
      letters('明天，再来看看。',493,595,32,6,serif,500,'#f1e6ce','middle');
    }
  }else{
    const a=smooth(t,.64,1.47)*smooth(t,4.49,3.66);
    if(a>0){
      c.globalAlpha*=a;
      rect(0,680,1920,400,lg(0,680,0,1080,'#04151b00','#00132165'));
      c.shadowColor='#00162296';c.shadowBlur=6;c.shadowOffsetY=2;
      on(127,956+9*(1-a));c.lineJoin='round';c.lineCap='round';
      letters(pad(i),0,-6,43,3,'Georgia,serif',500,'#ffedc1');
      line('M77 -49V1','#fff4c8bd',1.8);
      letters(names[i],106,0,57,11,serif,620,'#fff8e7');
      off();
    }
  }
  off()
}
async function camera(i,width,height,clean=false){
  if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<32||width>8192||height<18||height>4320)throw RangeError("Invalid frame dimensions");
  const id=frames[i];if(!id)throw Error('No such shot');
  const make=require('./'+(id==='return'?'beacon':id)+'.cjs');
  const shoot=await make(width,height,i);
  const [film,c]=canvasOf(width,height);
  const capture=async t=>{
    c.save();
    c.setTransform(1,0,0,1,0,0);c.fillStyle='#08151f';c.fillRect(0,0,width,height);
    c.lineJoin='round';c.lineCap='round';c.imageSmoothingQuality='high';
    await shoot(c,t);
    c.restore();
    if(!clean)captions(c,width,height,i,t);
    const a=i===0?1-smooth(t,-.37,1.15):i===8?smooth(t,9.94,12.17):0;
    if(a>0){c.save();c.globalAlpha=a;c.fillStyle='#07151c';c.fillRect(0,0,width,height);c.restore()}
    return film
  };
  capture.close=shoot.close||(()=>{});
  return capture
}
async function proof(id,at,W=832,name=id,columns=2,clean=false){
  const i=frames.indexOf(id),shots=at.split(',').map(Number);
  if(!shots.length||!shots.every(Number.isFinite)||!Number.isSafeInteger(columns)||columns<1)throw RangeError("Invalid proof sheet");
  let start=performance.now();const H=Math.round(W*9/16),build=await camera(i,W,H,clean);
  const n=Math.min(columns,shots.length),[grid,c]=canvasOf(n*W,Math.ceil(shots.length/n)*H);let timing=[],prev=performance.now();
  try{for(const [k,t]of shots.entries()){
    const f=await build(t);c.drawImage(f,W*(k%n),H*Math.floor(k/n));c.getImageData(1,1,1,1);
    timing.push(Math.round(performance.now()-prev));prev=performance.now();
  }}finally{await build.close()}
  fs.writeFileSync(path.join('proof',name+'.jpg'),grid.toBuffer('image/jpeg',95));
  console.log(id,Math.round(performance.now()-start)+' ms',timing.slice(0,12));
}
async function render(id,W=2560,out='render',clean=false){
  if(!Number.isSafeInteger(W)||W%32)throw Error('Width must be divisible by 32');
  const i=frames.indexOf(id),H=W*9/16,start=performance.now(),build=await camera(i,W,H,clean);
  const count=rate*(clip+2*handle),file=path.resolve(out,pad(i)+'-'+id+'.mkv');
  const recording=file+'.partial.mkv';
  const encoder=spawn('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-n','-f','rawvideo','-pixel_format','rgba','-video_size',W+'x'+H,
    '-framerate',String(rate),'-i','pipe:0','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv444p',
    '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-threads','4','-preset','veryfast','-crf','10','-an',recording],{stdio:['pipe','ignore','inherit']});
  const exit=once(encoder,'exit');
  encoder.stdin.on('error',e=>{if(e.code!=='EPIPE')console.warn(e.code)});
  try{
    for(let j=0;j<count;j++){
      const time=j/rate-handle,im=await build(time);
      const rgba=Buffer.from(im.getContext('2d').getImageData(0,0,W,H).data.buffer);
      if(encoder.exitCode!=null||encoder.stdin.destroyed)throw Error('Encoder stopped at '+j);
      if(!encoder.stdin.write(rgba))await once(encoder.stdin,'drain');
      if(j%45===0)console.log(id,j+'/'+count,(Math.round((performance.now()-start)/(j+1)))+' ms/frame',
        Math.round(process.memoryUsage().rss/1048576)+' MiB');
    }
    encoder.stdin.end();if((await exit)[0])throw Error('Encoding failed');
    fs.renameSync(recording,file);
    console.log('done',file,Math.round((performance.now()-start)/1000)+'s')
  }finally{if(encoder.exitCode==null)encoder.kill();await build.close()}
}
const [op,name,other,width,file,n]=process.argv.slice(2);
if(require.main===module){
  for(const d of ['proof','render'])fs.mkdirSync(d,{recursive:true});
  (op==='render'?render(name,other?+other:undefined,width,process.env.PLATES==='1'):
    proof(name,other||'1,5,8,11',+width||832,file,+n||2,process.env.PLATES==='1')).catch(e=>{console.error(e);process.exitCode=1})
}
module.exports={camera,proof,render,captions};
