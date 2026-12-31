const A=require('node:assert/strict'),E=require('../apps/ants/engine'),fs=require('node:fs'),vm=require('node:vm'),p=require('node:path');
const draw=fs.readFileSync(p.resolve(__dirname,'../apps/ants/web/scene.js'),'utf8');
let frame,draws=0,ids=0;
const no=()=>{},mock=new Proxy({measureText:()=>({width:30}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop:no}),createRadialGradient:()=>({addColorStop:no}),ellipse:(...arg)=>{draws++;A.ok(arg.every(Number.isFinite))}},{get:(t,k)=>t[k]??no});
const field={replaceChildren:no,getBoundingClientRect:()=>({width:390,height:853})};
const env={document:{createElement:()=>({style:{},setAttribute:no,getContext:()=>mock,addEventListener:no,remove:no})},window:{},Path2D:class{constructor(){return mock}},ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:fn=>frame=fn,cancelAnimationFrame:no,devicePixelRatio:2,matchMedia:()=>({matches:false})};
vm.runInNewContext(draw,env);
const canvas=env.window.createScene(field,no,new Proxy({}, {get:()=>{ids++;return '#ffac9e'}}));
const w=E.create(4);let t=0;for(const hour of [0,16,100,1230,1650,1829,9001,20000]) {
 E.advance(w,hour-w.hour);const v=E.view(w);canvas.update(v);
 for(const layer of ['normal','work','trails','soil','temperature','water','care','traffic']){
  canvas.layer(layer);frame(t+=45);canvas.focus(1);frame(t+=45);canvas.reset()
 }
}
canvas.destroy();
A(draws>0);A(ids>0);console.log('PASS simulated camera + canvas, 8 colony states x 8 layers',draws,ids);
