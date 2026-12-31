'use strict';
// A fictional habitat model. All stocks and water indices are dimensionless.
// Each island has rooted producers, suspended grazers and a decomposer population.
const {DAY}=require('./origin/world');
const {zone,place,animals}=require('./ecology');
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),round=x=>Math.round(x*10)/10;
const light=w=>Math.max(0,Math.sin((w.tick%DAY/DAY-.25)*2*Math.PI));
const phase=w=>['深夜','黎明','白昼','黄昏','入夜'][[5,8,17,20,24].findIndex(v=>w.tick%DAY/DAY*24<v)];
const roles=['微藻','水草嫩芽','浮游虫','外部补给'];
function habitat(w,i){
 const local=()=>[i%2*720+55+610*w.rng(),(i>>1)*450+55+345*w.rng()];
 const beds=Array.from({length:9},(_,k)=>[...local(),k<5?0:1,.35+w.rng()*.6,0]);
 return {beds,detritus:8,minerals:55+w.eco.nutrients[i]/2,flora:22,oxygen:79,clarity:93,temp:21,
  grazers:0,available:0,ill:0,parasites:0,hosts:0}
}
function traits(w,b,p,mate){
 b.line=p?p.line:b.ecotype+1;b.donor=mate?.id||0;
 b.fin=clamp(p?(p.fin+(mate?.fin??p.fin))/2+(w.rng()-.5)*.13:.75+.5*w.rng(),.62,1.42);
 b.localAge=p&&p.island===b.island?p.localAge+1:0;
 b.sick=b.parasite=b.paired=0;
 if(mate){
  for(let j=0;j<b.w.length;j++)if(w.rng()<.22)b.w[j]=mate.w[j];
  w.bio.cross++;
 }

}
function start(w){
 const env=w.bio={start:w.tick,legacy:w.supply,zones:[0,1,2,3].map(i=>habitat(w,i)),totals:[0,0,0,0],eaten:[0,0,0,0],
  decayed:0,ill:0,infested:0,pairs:0,splits:0,cross:0,next:animals.length,settlers:0,history:[],last:-1};
 w.supply=0;w.frac=0;
 while(w.eco.feeds.length<animals.length)w.eco.feeds.push([0,0,0]);
 for(const b of w.b)traits(w,b);
 for(const p of w.f){p[3]=0;p[4]=w.tick}
 for(const [i,z] of env.zones.entries()){
  for(let j=0;j<5;j++)fruit(w,i,z.beds[j],2);
 }
 survey(w);w.log('潮生纪开启 · 关闭外部补给，引入水草、浮游虫和分解菌群')
}
function fruit(w,i,bed,kind){
 if(w.f.length>=510)return false;
 const r=28+90*w.rng(),a=6.283*w.rng();
 w.food(...place(bed[0]+Math.cos(a)*r,bed[1]+Math.sin(a)*r,i));
 const p=w.f.at(-1);p[3]=kind;p[4]=w.tick;
 w.bio.totals[kind]++;if(kind<2)w.climate.food[i]++;
 return true
}
function survey(w){
 const zones=w.bio.zones;
 for(const z of zones)z.ill=z.parasites=z.hosts=z.available=z.grazers=0;
 for(const p of w.f){const z=zones[zone(p[0],p[1])];z.available++;if(p[3]===2)z.grazers++}
 for(const b of w.b){
  const z=zones[zone(b.x,b.y)];z.hosts++;if(b.sick>w.tick)z.ill++;if(b.parasite>w.tick)z.parasites++
 }
}
function advance(w,weather){
 const e=w.bio,t=w.tick;
 for(const [x,y,,end,v] of w.carrion)if(end<=t)e.zones[zone(x,y)].detritus+=v*.44;
 if(t%6)return;
 survey(w);
 const lum=light(w),season=w.climate.index%4;
 for(let i=0;i<4;i++){
  const z=e.zones[i],a=z.beds;
  z.temp=(w.chill||0)+(w.evo.disaster?.i===i&&w.evo.disaster.kind==='volcano'?10:0)+[18,26,20,11][season]+[0,1,6,-2][i]+4*lum-(w.climate.storm==='freeze'?7:0);
  const breakdown=Math.min(z.detritus,z.flora*.019*(.5+z.temp/40)*(.3+z.oxygen/100));
  z.detritus-=breakdown;e.decayed+=breakdown;
  z.flora=clamp(z.flora*.981+breakdown*1.7,2,125);
  z.minerals=clamp(z.minerals+breakdown*.9+.025*(44-z.minerals),0,120);
  const mass=a.reduce((s,p)=>s+p[3],0);
  z.clarity=clamp(100-.37*z.available-.69*z.detritus-.16*z.flora,8,100);
  z.oxygen=clamp(z.oxygen+.056*(84-z.oxygen)+mass*(lum*.37-.046)-.025*z.hosts-.5*breakdown-.06*Math.max(0,z.temp-25),8,100);
  const sun=lum*(.32+.008*z.clarity),fertility=clamp(z.minerals/32,.12,1.26);
  const productivity=(.65+weather.weights[i]*.014)*[1.1,1,.96,.84][season]*(w.climate.storm==='freeze'?.66:w.climate.storm==='bloom'?1.65:1);
  const thermal=clamp(1.18-Math.abs(z.temp-22)*.026,.36,1);
  for(let j=a.length-1;j>=0;j--){
   const p=a[j],growth=sun*fertility*thermal*productivity*(p[2]?.29:.36)*(1-z.available/145);
   p[3]=clamp(p[3]+growth*.11-.004,.09,1.22);
   p[4]=clamp(p[4]+growth*(.42+p[3]*.68),0,2);
   if(p[4]>=1&&fruit(w,i,p,p[2])){p[4]--;z.minerals=Math.max(0,z.minerals-.49);p[3]-=.021}
   if(p[3]>1&&a.length<13&&a.filter(q=>q[2]===p[2]).length<(p[2]?6:7)&&w.rng()<.12){
    const [x,y]=place(p[0]+(w.rng()-.5)*240,p[1]+(w.rng()-.5)*210,i);
    p[3]=.6;a.push([x,y,p[2],.36,0])
   }else if(a.length>7&&w.rng()<.0028&&a.filter(q=>q[2]===p[2]).length>2){
    z.detritus+=p[3]*4;a.splice(j,1)
   }
  }
 }
 // Plankton drift within a lagoon. Grazing converts nearby algal food to offspring.
 for(let j=w.f.length-1;j>=0;j--){
  const p=w.f[j],i=zone(p[0],p[1]),z=e.zones[i];
  if(t-p[4]>DAY*(p[3]===2?5:3)){z.detritus+=1.3;w.f.splice(j,1);continue}
  if(p[3]===2){
   [p[0],p[1]]=place(p[0]+Math.cos(t*.02+p[2])*8,p[1]+Math.sin(t*.03+p[2])*7,i);
   if(z.grazers<30&&w.rng()<.21){
    const q=w.f.find(f=>f[3]===0&&zone(f[0],f[1])===i&&Math.hypot(f[0]-p[0],f[1]-p[1])<125);
    if(q){q[3]=2;q[4]=t;z.grazers++;e.totals[2]++}
   }
  }else if(p[3]===0&&z.grazers===0&&w.rng()<.09){
   p[3]=2;p[4]=t;z.grazers++;e.totals[2]++ // dormant eggs on algal mats
  }
 }
 if(t%DAY===0){
  e.history.push([t,w.b.length,w.f.length,e.totals[0]+e.totals[1],e.totals[3],Math.round(e.decayed),Math.round(e.zones.reduce((s,z)=>s+z.oxygen,0)/4)]);
  if(e.history.length>49)e.history.shift()
 }
}
function cost(w,b,i){
 const z=w.bio.zones[i],t=w.tick;
 if(t%12===0){
  if(b.sick<=t&&w.rng()<.001+.00023*Math.max(0,74-z.clarity)+.000085*Math.max(0,z.hosts-22)){
   b.sick=t+240;w.bio.ill++
  }
  if(b.parasite<=t&&b.ecotype!==3&&w.rng()<.002+.00009*z.detritus){
   b.parasite=t+360;w.bio.infested++
  }
 }
 return Math.max(0,53-z.oxygen)*.003+Math.abs(z.temp-[21,24,19,16,23,25][b.ecotype])*.0016+
 (b.sick>t?.073:0)+(b.parasite>t?.064:0)-(b.paired>t?.021:0)
}
function meet(w,b,p){
 if(!p)return;
 const u=b.ecotype===3?b:p.ecotype===3?p:null,v=u===b?p:b,t=w.tick;
 if(u&&v.ecotype!==3&&v.parasite>t){
  v.parasite=0;u.energy+=5;v.paired=u.paired=t+80;w.bio.pairs++;
 }
 if(b.sick>t&&p.sick<=t&&w.rng()<.004){p.sick=t+180;w.bio.ill++}
}
function release(w,value){
 if(!Number.isInteger(value)||value<0||value>=4*animals.length||w.b.length>647||w.bio.last>=0&&w.tick-w.bio.last<DAY)return false;
 const i=value%4,k=Math.floor(value/4);
 for(let j=0;j<3;j++){
  const b=w.child(null,j+1);b.ecotype=k;b.island=i;b.line=k+1;
  b.x=(i%2)*720+245+w.rng()*210;b.y=(i>>1)*450+134+w.rng()*180;
  // Stock founders use a local navigation network, but carry independent founder IDs.
  const mentor=w.b.filter(q=>q.birth<w.tick).sort((a,b)=>b.eaten-a.eaten)[j];
  if(mentor){
   b.w=mentor.w.slice();b.donor=mentor.id;
   if(k===5||k===1){b.w[114]=1.15;b.tr[6]=.83}
  }
  b.energy=96;const evo=require("./evolution");evo.founder(b);evo.remember(w,b);w.b.push(b)
 }
 require('./evolution').event(w,'release',animals[k].name+' ×3 引入'+require('./ecology').areas[i][0],w.b.at(-1));w.bio.last=w.tick;w.bio.settlers+=3;
 w.log('人工引入 · '+require('./ecology').areas[i][0]+' · '+animals[k].name+' ×3');survey(w);return true
}
function packet(w){
 const e=w.bio;
 return {start:e.start,light:round(light(w)),phase:phase(w),totals:e.totals,eaten:e.eaten,decayed:Math.floor(e.decayed),pairs:e.pairs,ill:e.ill,infested:e.infested,cross:e.cross,splits:e.splits,settlers:e.settlers,last:e.last,
 zones:e.zones.map(z=>({temp:round(z.temp),oxygen:Math.round(z.oxygen),clarity:Math.round(z.clarity),flora:Math.round(z.flora),minerals:Math.floor(z.minerals),detritus:Math.floor(z.detritus),
 beds:z.beds.map(p=>[Math.round(p[0]),Math.round(p[1]),p[2],round(p[3])]),grazers:z.grazers,ill:z.ill,parasites:z.parasites}))}
}
module.exports={start,traits,advance,meet,cost,packet,release,roles};
