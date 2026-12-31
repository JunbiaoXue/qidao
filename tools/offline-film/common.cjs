'use strict';
// Emulate only the shared, deterministic Canvas2D interfaces of the island's
// painters. The studio has no sockets, credentials or saved worlds.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createCanvas,Image,Path2D,ImageData,loadImage}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'../..');
const frames=['beacon','ants','fungi','tree','fly','cell','tide','marsh','return'];
const rate=30,clip=12,dissolve=1.4,handle=.7,duration=frames.length*clip;
const PI=Math.PI,tau=2*PI,{sin,cos,sqrt,abs,floor,ceil,min,max,round,exp,pow}=Math;
const sat=(u,a=0,b=1)=>min(b,max(a,u)),mix=(x,y,t)=>x+(y-x)*t;
const span=(value,from,to)=>sat((value-from)/(to-from));
const ease=x=>sat(x)**2*(3-2*sat(x)),smooth=(value,from,to)=>ease((value-from)/(to-from));
const rnd=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
function context(files=[]){
  const o=vm.createContext({console,performance,Image,Path2D,ImageData,document:{createElement:()=>createCanvas(1,1)}});
  vm.runInContext('window=globalThis;self=window',o);
  o.read=name=>fs.readFileSync(path.join(root,name+'.js'),'utf8');
  o.run=(name,map=s=>s)=>vm.runInContext(map(o.read(name)),o,{filename:name});
  o.world=(app,files)=>files.forEach(file=>o.run('apps/'+app+'/web/'+file));
  o.light=files=>files.forEach(file=>o.run('portal/'+file));
  o.light(files);
  return o
}
function gradient(g,stops){
  stops.forEach((col,k)=>Array.isArray(col)?g.addColorStop(...col):g.addColorStop(k/(stops.length-1),col));
  return g
}
function art(c){
  const on=(x=0,y=0,s=1,a=0,h=s)=>{c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1||h!==1)c.scale(s,h)};
  const off=()=>c.restore();
  const shape=d=>typeof d==='string'?new Path2D(d):d;
  const fill=(d,ink,st=null,sw=.5)=>{
    const p=shape(d);
    if(ink){c.fillStyle=ink;c.fill(p)}
    if(st){c.strokeStyle=st;c.lineWidth=sw;c.stroke(p)}
    return p
  };
  const line=(d,col,w)=>fill(d,null,col,w);
  const lg=(x,y,a,b,...stops)=>gradient(c.createLinearGradient(x,y,a,b),stops);
  const gl=(x,y,r,...stops)=>gradient(c.createRadialGradient(x,y,0,x,y,r),stops);
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const dot=(x,y,w,h,col,rot=0)=>{
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,max(.0001,w),max(.0001,h),rot,0,tau);c.fill()
  };
  const glow=(x,y,w,h,col,alpha=1,mode='screen',a=0)=>{
    on(x,y,w,a,h);c.globalAlpha*=sat(alpha);c.globalCompositeOperation=mode;
    rect(-1,-1,2,2,gl(0,0,1,col+'ff',[.21,col+'87'],[.56,col+'39'],col+'00'));off()
  };
  const grain=(opacity=.04)=>{
    const t=noise();
    c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=opacity;
    c.fillStyle=c.createPattern(t,'repeat');c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()
  };
  return {c,on,off,fill,line,lg,gl,rect,dot,glow,grain}
}
let linen;
function noise(){
  if(linen)return linen;
  const r=rnd(7296),l=createCanvas(519,514),c=l.getContext('2d'),m=c.createImageData(l.width,l.height),a=m.data;
  for(let i=0;i<a.length;i+=4){
    const v=r()*255|0;a[i]=a[i+1]=a[i+2]=v;a[i+3]=255
  }
  c.putImageData(m,0,0);return linen=l
}
function vignette(c,alpha=.25,x=.51,y=.49){
  const {gl,rect}=art(c),w=c.canvas.width,h=c.canvas.height;
  c.save();c.setTransform(w,0,0,h,0,0);c.globalAlpha*=alpha;
  rect(0,0,1,1,gl(x,y,.71,'#04090f00',[.41,'#04081400'],[.68,'#06091232'],'#04100edd'));
  c.restore()
}
function cross(c,u,a,b){
  if(u<1)a();
  if(u>0){
    if(u>=1){b(c);return}
    const tmp=createCanvas(c.canvas.width,c.canvas.height);
    b(tmp.getContext('2d'));c.save();c.globalAlpha*=u;c.drawImage(tmp,0,0);c.restore();tmp.width=2
  }
}
function canvasOf(w,h){const canvas=createCanvas(w,h);return [canvas,canvas.getContext('2d')]}
module.exports={fs,vm,path,root,rate,clip,dissolve,handle,duration,frames,createCanvas,Path2D,loadImage,
  PI,tau,sin,cos,sqrt,abs,floor,ceil,min,max,round,exp,pow,sat,mix,span,ease,smooth,rnd,context,gradient,art,vignette,cross,canvasOf};
