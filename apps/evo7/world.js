'use strict';
const {World:Base,W,H,DAY,names}=require('./origin/world');
const evo=require('./evolution');
const sea=require('./seasons'),lineage=require('./lineage');
const eco=require('./ecology'),bio=require('./biosphere');
const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),r2=x=>Math.round(x*100)/100;
const diff=x=>x;
const bounds=[[75,175],[2.3,4.1],[.24,.59],[.060,.14],[100,164],[770,1550],[.12,.96],[.16,.92],[.05,.94],[.48,1]];
function mutate(w,R){return w.map(v=>R()<.10?clamp(v+(R()+R()-1)*.52,-3,3):v)}
function evolve(b,parent,R){
 b.root=parent?parent.root:b.root||b.id;
 b.tr=parent?parent.tr.map((v,i)=>{
  const [lo,hi]=bounds[i];return clamp(v+(R()+R()-1)*(hi-lo)*.105,lo,hi)
 }):bounds.map(([lo,hi])=>lo+(.09+.82*R())*(hi-lo));
 b.tr[5]=Math.round(b.tr[5]);b.limit=b.tr[5];
 // Inherited networks keep their original 106 parameters. Add a contact decision.
 if(b.w.length===106)b.w=b.w.concat(Array.from({length:9},()=>1.6*R()-.8));
 b.o[2]=0;b.bites=0;b.kills=0;b.scraps=0;b.hit=0;b.ready=0;b.hp=1;b.fresh=0;b.attack=0;
 return b;
}
function species(b){
 const [s,v,turn,m,gate,limit,fang,shell,stomach,fov]=b.tr;
 if(fang>.62&&fang>stomach)return 2;
 if(stomach>.62)return 3;
 if(shell>.62)return 4;
 if(v>3.32)return 1;
 return 0;
}
function brain(b){
 const {w,h,z,o}=b;
 for(let j=0;j<8;j++){let p=11*j,u=w[p+10]+b.mem[j]*w[115+j]+b.site*w[123+j];for(let i=0;i<10;i++)u+=z[i]*w[p+i];h[j]=Math.tanh(u)}
 for(let j=0;j<8;j++)b.mem[j]=.94*b.mem[j]+.06*h[j];
 for(let j=0;j<3;j++){let p=88+j*9,u=w[p+8];for(let i=0;i<8;i++)u+=h[i]*w[p+i];o[j]=Math.tanh(u)}
}
class World extends Base{
 // A clean install uses the same founders and upgrade stages as the simulation.
 static fresh(hooks){
  const w=World.restore(new Base(),hooks);
  Object.assign(w,{family:w.b.map(b=>b.id),cutoff:0,branch:0,paused:true,predation:true,
   metrics:{plant:0,scavenge:0,bites:0,hunt:0,energy:0,age:0},
   flashes:[],carrion:[],remainsID:0,
   eco:{start:0,nutrients:[0,0,0,0],feeds:[],moves:0,responses:0,recycled:0,
    signals:[],open:false,gates:'auto',social:true}});
  for(const b of w.b)evolve(b,null,()=>w.rng());
  lineage.start(w);
  for(const b of w.b)eco.evolve(w,b,null);
  sea.start(w);
  bio.start(w);
  return w;
 }
 static restore(state,hooks={}){return Object.assign(Object.create(World.prototype),state,{hooks,onBorn:()=>{}})}
 child(parent,c,mate){
  const b=super.child(parent,c);
  const R=()=>this.rng();
  evolve(b,parent,R);lineage.equip(this,b,parent);eco.evolve(this,b,parent);bio.traits(this,b,parent,mate);evo.inherit(this,b,parent,mate);
  if(!parent)this.family.push(b.id);
  this.hooks.birth?.(b,parent);return b;
 }
 food(x,y){
  const n=this.f.length;super.food(x,y);
  if(this.f.length>n){this.f.at(-1).push(3,this.tick)}
 }
 pulse(x,y){
  const n=this.f.length,i=eco.zone(x,y);
  for(let j=0;j<36;j++){const a=this.rng()*TAU,r=90*Math.sqrt(this.rng());this.food(...eco.place(x+r*Math.cos(a),y+r*Math.sin(a),i))}
  this.bio.totals[3]+=this.f.length-n;this.log('局部投食 · +'+(this.f.length-n)+' 颗')
 }
 drop(b,size){
  if(this.carrion.length>=240){const [x,y,,,v]=this.carrion.shift();this.bio.zones[eco.zone(x,y)].detritus+=v*.44}
  this.carrion.push([b.x,b.y,++this.remainsID,this.tick+260,Math.min(46,size)]);
 }
 signal(a,b,kind){
  this.flashes.push([this.tick,a.x,a.y,b.x,b.y,kind]);
  if(this.flashes.length>70)this.flashes.shift();
 }
 step(){
  this.tick++;
  const tick=this.tick,R=()=>this.rng(),cells=this.b,food=this.f,stat=this.metrics;
  this.flashes=this.flashes.filter(f=>tick-f[0]<10);
  const open=eco.advance(this);

  const weather=sea.weather(this);
  evo.begin(this);
  Object.defineProperty(this,'lastFallen',{value:{},configurable:true,enumerable:false});
  bio.advance(this,weather);this.carrion=this.carrion.filter(p=>p[3]>tick);
  this.frac+=weather.rate;while(this.frac>=DAY){this.frac-=DAY;sea.scatter(this,weather.weights)}
  const grid=Array.from({length:160},()=>[]);
  for(const b of cells)grid[Math.floor(b.x/90)+16*Math.floor(b.y/90)].push(b);
  for(let i=cells.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[cells[j],cells[i]]=[cells[i],cells[j]]}
  const dead=new Map(),mates=new Map();
  function kill(b,why,killer=0){if(dead.has(b.id))return;dead.set(b.id,[why,killer]);stat[why]++}
  for(const b of cells){
   if(dead.has(b.id))continue;
   const form=eco.animals[b.ecotype];
   const [range,vmax,steer,base,gate,life,fang,armor,stomach,fov]=b.tr;
   const sight=range*(.84+.32*b.genes[0]);
   const cs=Math.cos(b.a),sn=Math.sin(b.a),cosFov=Math.cos(Math.PI*fov);
   let ds=sight*sight,dx=0,dy=0,target=0,score=Infinity;
   for(let u=0;u<2;u++){
    const items=u?this.carrion:food;
    for(const item of items){
     const x=diff(item[0]-b.x,W);if(Math.abs(x)>sight)continue;
     const y=diff(item[1]-b.y,H),d=x*x+y*y;if(d>sight*sight)continue;
     if(!eco.visible(b.x,b.y,item[0],item[1],open))continue;
     const niche=u?.42+b.genes[5]*.45+stomach*.8:item[3]===2?.55+b.genes[5]:1.36-.86*b.genes[5];
     if(!u&&item[3]!==2&&b.genes[5]>.9&&b.energy>28)continue;
     if((u||item[3]===2)&&b.genes[5]<.08&&b.energy>28)continue;
     const dist=d/(niche*form.food[u]*(u?(.45+1.22*stomach):1));
     if(dist>=score||(d>225&&x*cs+y*sn<cosFov*Math.sqrt(d)))continue;
     score=dist;ds=d;dx=x;dy=y;target=u?-item[2]:item[2];
    }
   }
   b.target=target;
   const flock=[0,0];let prey=null,pd=8100,threat=null,danger=8100;
   let neighbor=null,nx=0,ny=0,ns=8100,count=0;
   const ix=Math.floor(b.x/90),iy=Math.floor(b.y/90);
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    for(const p of grid[(ix+u+16)%16+16*((iy+v+10)%10)]){
     if(p===b||dead.has(p.id))continue;
     const x=diff(p.x-b.x,W),y=diff(p.y-b.y,H),d=x*x+y*y;
     if(d<8100&&eco.visible(b.x,b.y,p.x,p.y,open)){
      if(p.line===b.line)mates.set(b,evo.near(this,b,p,d,mates.get(b)));
      if(p.ecotype!==b.ecotype&&eco.animals[p.ecotype].attack>Math.max(.4,form.attack)&&d<danger&&d<sight*sight){danger=d;threat=p}
      if(p.ecotype===b.ecotype){
       if(d<2600)b.pack++;
       if(d<550){flock[0]-=x/30;flock[1]-=y/30}
       else{flock[0]+=x/240+.16*Math.cos(p.a);flock[1]+=y/240+.16*Math.sin(p.a)}
      }else if(d<pd){pd=d;prey=p}
      count++;if(d<ns){neighbor=p;nx=x;ny=y;ns=d}}
    }
   }
   if(ns<520)bio.meet(this,b,neighbor);
   // A nearby vulnerable neighbour can become the movement target; the net controls turns, thrust and bites.
   if(prey&&form.attack>0){neighbor=prey;nx=prey.x-b.x;ny=prey.y-b.y;ns=pd}
   const hunting=this.predation&&prey&&form.attack>0&&b.o[2]>.12-.92*form.attack&&ns<ds*(.55+fang+form.attack*2)&&b.energy<gate;
   if(hunting){dx=nx;dy=ny;ds=ns;b.target=0}
   b.attack=hunting?neighbor.id:0;
   const fd=Math.max(1,Math.sqrt(ds)),nd=Math.max(1,Math.sqrt(ns)),z=b.z;
   z[0]=(dx*cs+dy*sn)/fd;z[1]=(dy*cs-dx*sn)/fd;z[2]=Math.max(0,1-fd/sight);
   z[3]=(nx*cs+ny*sn)/nd;z[4]=(ny*cs-nx*sn)/nd;z[5]=Math.min(1,count/6);
   z[6]=clamp(b.energy/(gate*.5)-1,-1,1);z[7]=b.o[0];z[8]=b.o[1];z[9]=R()*2-1;
   const before=sea.zone(b.x,b.y);
   b.site=clamp(-12*sea.regionCost(b,before,weather.ice),-1,1);
   brain(b);evo.neural(b);
   b.turn=clamp(b.o[0]*steer+eco.social(this,b,flock,open)+(hunting?z[1]*.3*form.attack:0),-steer,steer);b.a=(b.a+b.turn+TAU)%TAU;
   b.v=(.30+(vmax-.30)*(b.o[1]+1)/2)*form.speed*(.82+.18*b.fin)*(hunting?1.17:1);
   if(b.ecotype===4)b.v*=1+.32*Math.cos((tick+b.id)*.47);
   if(b.ecotype===3)b.v*=1+.17*Math.sin((tick+b.id)*.72);

   evo.behavior(this,b,threat,mates.get(b),hunting,prey);
   eco.move(this,b,open);
   const after=sea.zone(b.x,b.y);
   if(before!==after){
    this.climate.inflow[after]++;
    if(!this.evo.seen.move||tick-this.evo.seen.move>DAY*4)evo.event(this,'move',form.name+' #'+b.id+' 迁入'+eco.areas[after][0],b);
   }
   b.energy-=sea.regionCost(b,after,weather.ice)+bio.cost(this,b,after);
   b.energy-=base+(.014*form.armor+.011*form.attack)+.019*this.drag*b.v*b.v+.004*(b.radius-6)+.018*(armor+fang)+.019*(sight/128)**2*fov+.012*(vmax-2.3)+.014*(steer-.24)+.009*stomach+.015*(life-770)/780;
   if(tick-b.hit>45)b.hp=Math.min(1,b.hp+.004);
   if(!hunting&&target&&ds<256){
    const items=target<0?this.carrion:food;
    const idx=items.findIndex(p=>p[2]===Math.abs(target));
    if(idx>=0){
     const item=items[idx],x=diff(item[0]-b.x,W),y=diff(item[1]-b.y,H);
     if(x*x+y*y<(b.radius+(b.ecotype===4?9:3))**2&&eco.visible(b.x,b.y,item[0],item[1],open)){
      if(target<0){b.energy+=item[4]*(.47+.50*stomach)*form.food[1];b.scraps++;stat.scavenge++;this.signal(b,b,'scrap')}
      else{
       const kind=item[3],gain=kind===2?[.63,2,1.05,1.24,1.62,2.4][b.ecotype]:kind===1?[1.02,.52,1.62,.72,.63,.46][b.ecotype]:1;
       this.bio.eaten[kind]++;this.bio.zones[after].detritus+=.49;
       b.energy+=32*gain*(kind===2?.84+.49*b.genes[5]:1.12-.25*b.genes[5])*(1-.22*fang-.08*stomach)*form.food[0]*form.adapt[after];b.eaten++;stat.plant++}
      this.eco.feeds[b.ecotype][target<0?1:0]++;
      eco.signal(this,b,0);
      items[idx]=items.at(-1);items.pop();b.fresh=tick;
     }
    }
   }
   if(this.predation&&prey&&form.attack>0&&b.o[2]>.10-.92*form.attack&&b.ready<=tick&&b.energy>3.2){
    const p=neighbor,d2=diff(p.x-b.x,W)**2+diff(p.y-b.y,H)**2;
    let factor;
    if(d2<(b.radius+p.radius+2.5)**2&&eco.visible(b.x,b.y,p.x,p.y,open)&&(factor=evo.strike(this,b,p))){
     b.ready=tick+(form.attack>.8?5:9);b.bites++;stat.bites++;b.energy-=2.6;
     eco.signal(this,p,1);
     const damage=factor*(.20+.52*fang+.40*form.attack)*(1-.34*p.tr[7])*(1-eco.animals[p.ecotype].armor);
     const transfer=Math.min(Math.max(0,p.energy),6+12*damage);
     p.energy-=transfer;b.energy+=transfer*(.49+.26*fang)*form.food[2];p.hp-=damage;p.hit=tick;
     if(p.hp<=0||p.energy<=0){
      kill(p,'hunt',b.id);evo.hunt(this,b,p);b.kills++;this.eco.feeds[b.ecotype][2]++;b.energy+=Math.max(0,p.energy)*(.34+.26*fang);
      this.drop(p,6+Math.max(0,p.energy)*.37);this.signal(b,p,'kill');
      if(stat.hunt===1||stat.hunt%100===0)this.log('捕食 #'+b.id+' → #'+p.id+' · 第 '+stat.hunt+' 次')
     }else this.signal(b,p,'bite');
    }
   }
   if(b.energy<=0)kill(b,'energy');else if(tick-b.birth>=b.limit)kill(b,'age');
  }
  const live=[],kids=[];
  for(const b of cells){
   if(dead.has(b.id)){
    const [why,who]=dead.get(b.id);
    if(why!=='hunt')this.drop(b,6+Math.max(0,b.energy)*.55);
    this.lastFallen[b.ecotype]=b;this.deaths++;this.hooks.death?.(b,tick,why,who);continue;
   }
   if(b.energy>=b.tr[4]&&cells.length-dead.size+kids.length<650){
    const mate=mates.get(b);
    const match=mate&&!dead.has(mate)&&mate.line===b.line&&Math.hypot(mate.x-b.x,mate.y-b.y)<57&&mate.energy>20;
    if(!match&&b.energy<1.08*b.tr[4]&&tick-b.birth<b.limit-12){live.push(b);continue}
    b.energy/=2;b.kids++;const child=this.child(b,b.c,match?mate:null);
    if(match){mate.energy-=4;child.energy+=4}
    kids.push(child);
   }
   b.energy=Math.min(170,b.energy);live.push(b);
  }
  this.b=live.concat(kids);
  if(!this.b.length){this.eco.signals=[];this.runs++;for(let i=0;i<96;i++)this.b.push(this.child(null,i%6));this.log('全部消亡 · 新一轮随机播种')}
  if(tick%DAY===0)this.record();
  sea.finish(this);lineage.step(this);evo.end(this);
 }
 packet(){
  let p=super.packet();
  p.cells.forEach((a,i)=>{const b=this.b[i];a.push(b.ecotype,r2(b.tr[1]),r2(b.tr[0]),r2(b.tr[6]),r2(b.hp),r2(b.tr[9]),b.clan,b.p,b.kills,b.line,r2(b.fin),(b.sick>this.tick?1:0)+(b.parasite>this.tick?2:0)+(b.paired>this.tick?4:0),b.genes,b.mode,b.nodes.length,b.cover)});
  this.f.forEach((f,i)=>p.food[i].push(f[3]));
  return Object.assign(p,{evo:evo.packet(this),bio:bio.packet(this),eco:eco.packet(this),round:{index:this.round.index,at:this.round.at,initial:this.round.initial,span:lineage.span},sea:sea.packet(this),branch:this.branch,remains:this.carrion.map(([x,y,id,t])=>[r2(x),r2(y),id,t]),flashes:this.flashes,metrics:this.metrics,predation:this.predation});
 }
}
module.exports={World,W,H,DAY,names,species,bounds};
