'use strict';
const W=1440,H=900,DAY=120,PI=Math.PI,TAU=2*PI,cap=650;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const delta=(x,n)=>x>n/2?x-n:x<-n/2?x+n:x;
const r2=x=>Math.round(x*100)/100;
const vec=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const names=['青柠','海蓝','紫藤','琥珀','蔷薇','薄荷'];
function brain(b,z){
 const w=b.w,hidden=b.h,output=b.o;
 for(let j=0;j<8;j++){
  let p=j*11,v=w[p+10];
  for(let i=0;i<10;i++)v+=z[i]*w[p+i];
  hidden[j]=Math.tanh(v);
 }
 for(let j=0;j<2;j++){
  let p=88+j*9,v=w[p+8];
  for(let i=0;i<8;i++)v+=hidden[i]*w[p+i];
  output[j]=Math.tanh(v);
 }
}
class World{
 constructor(seed=379121,onBorn=()=>{}){
  this.seed=seed;this.onBorn=onBorn;this.tick=0;this.born=0;this.deaths=0;this.peak=1;
  this.speed=1;this.supply=135;this.drag=1;this.frac=0;this.paused=false;this.runs=1;
  this.b=[];this.f=[];this.nextFood=0;this.events=[];this.history=[];
  this.init(168);this.log('创世 · 168 个个体，6 个色系');this.record();
 }
 rng(){return (this.seed=Math.imul(this.seed,1664525)+1013904223>>>0)/4294967296}
 log(t){this.events.unshift([this.tick,t]);this.events.length=Math.min(this.events.length,40)}
 init(n){
  for(let i=0;i<225;i++)this.food();
  for(let i=0;i<n;i++)this.b.push(this.child(null,i%6));
 }
 food(x,y){
  if(this.f.length>=510)return;
  this.f.push([x===undefined?this.rng()*W:(x+W)%W,y===undefined?this.rng()*H:(y+H)%H,++this.nextFood]);
 }
 child(parent,c){
  const R=()=>this.rng(),g=parent?parent.g+1:1,a=R()*TAU;
  if(parent&&R()<.065)c=(c+(R()<.5?5:1))%6;
  const w=parent?parent.w.map(v=>R()<.1?clamp(v+(R()+R()-1)*.52,-3,3):v):vec(106,()=>(R()*2-1)*.72);
  const b={id:++this.born,p:parent?.id||0,c,g,birth:this.tick,a,
   x:parent?(parent.x+Math.cos(a)*12+W)%W:R()*W,y:parent?(parent.y+Math.sin(a)*12+H)%H:R()*H,
   energy:parent?parent.energy:58+R()*36,turn:0,v:1,eaten:0,kids:0,w,
   h:Array(8).fill(0),o:[0,0],z:Array(10).fill(0),radius:parent?clamp(parent.radius+(R()-.5)*.7,6,11):6.5+3.5*R(),
   limit:Math.floor(920+R()*420),target:0};
  if(g>this.peak){this.peak=g;if(g%25===0)this.log(names[c]+'色个体率先抵达第 '+g+' 代')}
  this.onBorn(b);return b;
 }
 pulse(x,y){
  let n=this.f.length;
  for(let i=0;i<36;i++){let t=this.rng()*TAU,l=90*Math.sqrt(this.rng());this.food(x+l*Math.cos(t),y+l*Math.sin(t))}
  this.log('局部投食 · +'+(this.f.length-n)+' 颗');
 }
 step(){
  this.tick++;
  this.frac+=this.supply;
  while(this.frac>=DAY){this.frac-=DAY;this.food()}
  const cells=this.b,food=this.f;
  const index=Array.from({length:160},()=>[]);
  for(let c of cells)index[Math.floor(c.x/90)+Math.floor(c.y/90)*16].push([c.x,c.y,c.id]);
  for(let i=cells.length-1;i>0;i--){let j=Math.floor(this.rng()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
  const alive=[],kids=[];
  for(let b of cells){
   let ds=128*128,dx=0,dy=0,id=0;
   for(let i=0;i<food.length;i++){
    const p=food[i],x=delta(p[0]-b.x,W);if(Math.abs(x)>128)continue;
    const y=delta(p[1]-b.y,H),d=x*x+y*y;
    if(d<ds){ds=d;dx=x;dy=y;id=p[2]}
   }
   b.target=id;
   let nx=0,ny=0,ns=90*90,count=0;
   const ix=Math.floor(b.x/90),iy=Math.floor(b.y/90);
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    const sector=index[(ix+u+16)%16+16*((iy+v+10)%10)];
    for(let p of sector){if(p[2]===b.id)continue;
     let x=delta(p[0]-b.x,W),y=delta(p[1]-b.y,H),d=x*x+y*y;
     if(d<8100){count++;if(d<ns){ns=d;nx=x;ny=y}}
    }
   }
   const cs=Math.cos(b.a),sn=Math.sin(b.a),fd=Math.max(1,Math.sqrt(ds)),nd=Math.max(1,Math.sqrt(ns)),z=b.z;
   z[0]=(dx*cs+dy*sn)/fd;z[1]=(dy*cs-dx*sn)/fd;z[2]=1-fd/128;
   z[3]=(nx*cs+ny*sn)/nd;z[4]=(ny*cs-nx*sn)/nd;z[5]=Math.min(1,count/6);
   z[6]=b.energy/65-1;z[7]=b.o[0];z[8]=b.o[1];z[9]=this.rng()*2-1;
   brain(b,z);
   b.turn=b.o[0]*.43;b.a=(b.a+b.turn+TAU)%TAU;
   b.v=.35+1.45*(b.o[1]+1);
   b.x=(b.x+Math.cos(b.a)*b.v+W)%W;b.y=(b.y+Math.sin(b.a)*b.v+H)%H;
   b.energy-=.096+this.drag*.019*b.v*b.v+.004*(b.radius-6);
   if(id&&ds<225){
    const i=food.findIndex(p=>p[2]===id);
    if(i>=0){
     const x=delta(food[i][0]-b.x,W),y=delta(food[i][1]-b.y,H);
     if(x*x+y*y<(b.radius+2)**2){food[i]=food[food.length-1];food.pop();b.energy+=32;b.eaten++}
    }
   }
   if(b.energy<=0||this.tick-b.birth>=b.limit){this.deaths++;continue}
   if(b.energy>=130&&cells.length+kids.length<cap){
    b.energy/=2;b.kids++;kids.push(this.child(b,b.c))
   }
   b.energy=Math.min(165,b.energy);alive.push(b);
  }
  this.b=alive.concat(kids);
  if(!this.b.length){this.runs++;this.f=[];this.init(96);this.log('全部消亡 · 第 '+this.runs+' 轮重新播种')}
  if(this.tick%DAY===0)this.record();
 }
 record(){
  const n=this.b.length,counts=Array(6).fill(0);let v=0,g=0;
  for(let b of this.b){counts[b.c]++;v+=b.v;g+=b.g}
  this.history.push([this.tick,n,r2(v/n),r2(g/n),...counts]);if(this.history.length>180)this.history.shift();
 }
 packet(){
  return {tick:this.tick,n:this.b.length,born:this.born,deaths:this.deaths,peak:this.peak,paused:this.paused,speed:this.speed,
   supply:this.supply,drag:this.drag,events:this.events.slice(0,6),runs:this.runs,
   cells:this.b.map(b=>[b.id,r2(b.x),r2(b.y),r2(b.a),r2(b.v),b.c,b.g,Math.round(b.energy),r2(b.radius),b.birth,b.kids]),
   food:this.f.map(p=>[Math.round(p[0]),Math.round(p[1]),p[2]])};
 }
}
module.exports={World,W,H,DAY,names};
