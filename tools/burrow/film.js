// Render a crop plus a margin on each side. Screen-space shadows and the
// aperture stay in the coordinates of the full photograph. Only the final
// 2D print occupies the full area, even on integrated graphics.
export function negative(canvas,camera,size,shoot,option,edge){
  const w=canvas.width,h=canvas.height;
  const scale=Math.min(edge/Math.max(w,h),Math.sqrt(9560000/(w*h)));
  const width=Math.round(w*scale),height=Math.round(h*scale);
  const output=document.createElement('canvas');
  output.width=width;output.height=height;
  const c=output.getContext('2d',{alpha:false});
  if(!c)throw Error('Canvas failed');
  const border=164;
  const nx=Math.ceil(width/1280),ny=Math.ceil(height/1152);
  const cw=Math.ceil(width/nx),ch=Math.ceil(height/ny);
  const tw=cw+border*2,th=ch+border*2;
  try{
    size(tw,th);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=cw*i,y=ch*j;
      camera.setViewOffset(width,height,x-border,y-border,tw,th);
      shoot(option);
      c.drawImage(canvas,border,border,cw,ch,x,y,cw,ch)
    }
    return output
  }finally{
    camera.clearViewOffset();
    size(w,h);shoot(option)
  }
}
export function storePicture(photo,title){
  return new Promise((resolve,reject)=>{
    photo.toBlob(file=>{
      if(!file)return reject(Error('Blob failed'));
      const link=document.createElement('a'),url=URL.createObjectURL(file);
      try{
        link.href=url;link.download=title+'.png';link.click();
        resolve(file)
      }catch(e){reject(e)}
      finally{setTimeout(()=>URL.revokeObjectURL(url),45000)}
    },'image/png')
  })
}
