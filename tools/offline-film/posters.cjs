'use strict';
// Capture before the final encode so thumbnails never need upscaling.
const {frames,canvasOf,path,fs,handle}=require('./common.cjs');
const {execFileSync}=require('node:child_process');
const {ImageData}=require('@napi-rs/canvas');
function still(i,t,w){
  const file=path.join('render',String(i).padStart(2,'0')+'-'+frames[i]+'.mkv');
  const args=['-nostdin','-v','error','-ss',String(t+handle),'-threads','2','-i',file,
    '-frames:v','1','-vf','scale='+w+':-2:in_color_matrix=bt709:flags=lanczos','-pix_fmt','rgba','-f','rawvideo','pipe:1'];
  const data=execFileSync('ffmpeg',args,{maxBuffer:12*1024*1024});
  return new ImageData(new Uint8ClampedArray(data),w,w*9/16)
}
function save(file,c,quality){
  fs.writeFileSync(file+'.webp',c.toBuffer('image/webp',quality),{flag:'wx'})
}
const [one,c]=canvasOf(1600,900);
c.putImageData(still(0,9.54,1600),0,0);
save('coast',one,90);
c.putImageData(still(8,1.85,1600),0,0);
save('coast-night',one,90);
const [grid,g]=canvasOf(960,540);
const times=[9.69,6.31,7.51,5.05,5.37,4.14,9.5,8.63,1.54];
times.forEach((t,i)=>g.putImageData(still(i,t,320),i%3*320,Math.floor(i/3)*180));
save('stills',grid,88);
