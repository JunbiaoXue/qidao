'use strict';
// Exercise the actual network renderer without a browser or native canvas.
const A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const Grove=require('../apps/fungi/web/grove.js'),world=Grove.compute(1,203);
const noop=()=>{},gradient=()=>({addColorStop:noop});
let repaints=0,strokes=0,transform,blit;
function context(methods){
 return new Proxy({globalAlpha:1,createLinearGradient:gradient,createRadialGradient:gradient,...methods},
   {get:(o,key)=>o[key]??noop})
}
const display=context({setTransform(...m){transform=m},drawImage(img,...args){
 blit={width:img.width,height:img.height,matrix:img.matrix,transform,args}
},stroke(){strokes++}});
const document={createElement(){
 const canvas={},c=context({clearRect(){repaints++},setTransform(...m){canvas.matrix=m}});
 canvas.getContext=()=>c;return canvas
}};
const window={Grove,paintCap:noop};
vm.runInNewContext(fs.readFileSync(require.resolve('../apps/fungi/web/mycelium.js'),'utf8'),{window,document});
const scene=window.makeWoodland({draw:noop});
// A 1200 × 720 CSS viewport on a 2× display. World coordinates stay fixed.
function frame(zoom,x,moving=false,layer='normal',w=world){
 const px=2*zoom,y=348;
 blit=null;transform=null;strokes=0;
 scene.draw(display,w,{scale:zoom,layer,view:{x,y,w:2400/px,h:1440/px,px,moving}});
 if(moving){A.equal(blit,null);A.ok(strokes>0);return}
 // The cache covers exactly the viewport. Its destination has no scaling.
 A.deepEqual(blit,{width:2400,height:1440,matrix:[px,0,0,px,-x*px,-y*px],
   transform:[1,0,0,1,0,0],args:[0,0]})
}
frame(5,580); A.equal(repaints,1);
frame(30,580); A.equal(repaints,2);
frame(30,580); A.equal(repaints,2);
frame(30,581,true); A.equal(repaints,2);
frame(30,581); A.equal(repaints,3);
frame(30,581,false,'flow'); A.equal(repaints,4);
frame(30,581,false,'flow',Grove.compute(1,204)); A.equal(repaints,5);
scene.dispose();
console.log('PASS fungi at 30×, native viewport pixels, pan, cache reuse and invalidation');
