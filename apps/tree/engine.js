/* Yimu | the shared and preview trees use the very same hourly integrator.
   Coefficients below are simulation parameters in relative units, not measured
   site-specific estimates for Triadica sebifera. No DOM or network dependencies. */
(function(load){
  const api=load();
  if(typeof module!=='undefined' && module.exports)module.exports=api;
  else window.Yimu=api;
})(function(){
'use strict';
const H=3600000,D=24*H,TZ=8*H,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),round=x=>Math.round(x*100)/100;
function cal(t){const d=new Date(t+TZ),y=d.getUTCFullYear(),m=d.getUTCMonth()+1;
  return {y,m,day:d.getUTCDate(),hour:d.getUTCHours(),date:d.toISOString().slice(0,10),doy:1+Math.floor((d.getTime()-Date.UTC(y,0,1))/D)}}
function hash(n){let u=n|0;u=Math.imul((u>>>16)^u,0x45d9f3b);u=Math.imul((u>>>16)^u,0x45d9f3b);return ((u>>>16^u)>>>0)/4294967296}
function stamp(w){return w.createdMs+w.tick*H}
function event(w,key,title,detail,branch=0){const at=stamp(w);w.events.unshift({key:key+'-'+w.tick,title,detail,at,sim:cal(at).date,...(branch?{branch}:{})});w.events=w.events.slice(0,90)}
function weatherAt(w,t){
  const h=Math.floor(t/H)+8,d=Math.floor(h/24),q=hash(w.seed+d*37),cloud=hash(w.seed+d*53)*100,
    theta=2*Math.PI*((d-18)/365.2425),summer=(1-Math.cos(theta))/2;
  let rain=q<.29+.13*summer&&Math.abs(h%24-13)<4?(.5+hash(w.seed+d*71)*3):0;
  return {temp:round(5+24*summer+4.9*Math.cos((h%24-14)*Math.PI/12)+5*(hash(w.seed+d*17)-.5)),
    rainMM:round(rain),cloud:rain?90:round(cloud),wind:round(5+hash(h+w.seed)*14),source:'季节估算',estimate:true}
}
function metrics(w){const v=w.stage==='seed'?['待萌发','一粒乌桕种子，正在土里等候春天。']:w.stage==='root'?['生根','胚根已经突破种皮，幼芽还在土里。']:w.stage==='dead'?['树史封存','这棵乌桕的生命已结束，记录仍可回看。']:
  [w.seasons>=3?'成树':w.seasons>1?'幼树':'幼苗',w.leaf<.03?'枝上的芽留到下个生长季。':w.red>.3?'树冠渐次变色。':w.flowers?'枝梢有花序，留意飞来的昆虫。':'叶片在阳光下积累生长所需的养分。'];
  return {stageLabel:v[0],caption:v[1],days:Math.floor(w.tick/24),height:round(w.branches.reduce((a,b)=>Math.max(a,b.y),0)),leaves:w.branches.reduce((a,b)=>a+b.n,0),water:Math.round(100*w.top/35)}
}
function frame(w){return {at:stamp(w),seed:w.seed,stage:w.stage,phase:w.phase,red:w.red,leaf:w.leaf,root:w.root,flowers:w.flowers,seeds:w.seeds,
  fruit:w.fruit,visitor:w.visitor,perch:w.perch||0,moss:w.moss||0,uptake:w.log[0]?.uptake||null,top:round(w.top),lower:round(w.lower),carbon:round(w.carbon),name:w.name,seasons:w.seasons,
  branches:w.branches.map(b=>({...b})),...metrics(w)}}
function snapshot(w){let a=frame(w);w.frames.unshift(a);if(w.frames.length>14)w.frames.length=14}
function create(seed,createdMs){
  seed=(Number.isFinite(+seed)?(+seed>>>0):Array.from(String(seed)).reduce((a,c)=>(Math.imul(a,31)+c.codePointAt(0))>>>0,17))||147;
  const w={version:1,seed,createdMs,tick:0,name:'乌桕',stage:'seed',events:[],frames:[],log:[],branches:[],top:20,lower:70,carbon:12,phase:0,red:0,leaf:0,
    heat:0,root:0,born:0,seasons:0,chill:0,dry:0,wet:0,stress:0,decline:0,nectar:0,flowers:0,seeds:0,fruit:0,visitor:'',estimated:0,day:null,climate:null};
  event(w,'begin','一粒种子落在岸边','这一天记作落种日。乌桕将和上海的四季一起生长。');snapshot(w);return w
}
function branch(w,parent,angle,len){
  const i=w.branches.length+1,x0=parent?parent.x:0,y0=parent?parent.y:0;
  if(y0<0||i>640)return;
  const b={i,parent:parent?parent.i:0,x0,y0,x:x0,y:y0,angle:round(angle),max:round(len),len:0,r:.09,n:0,light:1,birth:stamp(w),year:w.seasons,off:false,children:0};
  if(parent)parent.children++;w.branches.push(b)
}
function flush(w){
  w.seasons++;w.red=0;w.fruit=w.seeds=w.flowers=w.nectar=0;w.pollination=0;w.spring=stamp(w);
  if(!w.branches.length){branch(w,null,(hash(w.seed)-.5)*.22,25+12*hash(w.seed+9))}
  else{
    let tips=w.branches.filter(b=>!b.children&&!b.off&&b.len>0);
    tips.sort((a,b)=>b.light-a.light);
    for(const b of tips){
      const j=b.i*4409+w.seed+w.seasons*973,main=b.i===1||Math.abs(b.angle)<.52,
        n=w.seasons<4?3:2+(hash(j+2)>.78?1:0);
      if(b.light<.24&&hash(j+53)<.76)continue;
      for(let i=0;i<n;i++){
        const a=clamp(b.angle*.80+(i===0?0:i===1?-1:1)*(.52+hash(j+i)*.65)+(hash(j+77+i)-.5)*.42,-1.83,1.83);
        let l=(main?46:38)*(.67+.50*hash(j+81+i))*(i?1:1.15)*clamp(1.2-w.seasons*.056,.42,1);
        const limit=(a>0?1:-1)*b.x;if(limit>200&&Math.abs(a)>1.2)l*=.25;
        branch(w,b,a,l)
      }
    }
  }
  event(w,'bud',w.seasons===1?'幼芽破土':'枝梢开始展芽','第 '+w.seasons+' 个生长季开始，留意新梢与上一年的分叉。')
}
function dayEnd(w,c,b){
  const t=b.temp/b.count,light=b.sun/Math.max(1,b.daytime),moist=w.top/35,rootshare=clamp(w.root/40),
    water=clamp((moist*(1-.7*rootshare)+w.lower/120*.7*rootshare)/.36)*clamp(1-w.wet/300,.2,1),
    warmth=clamp((t-6)/12)*clamp((41-t)/8),q=hash(w.seed+Math.floor(stamp(w)/D)*23);
  w.visitor='';w.perch=0;
  const entry={at:stamp(w),t:round(t),rain:round(b.rain),water:round(w.top),uptake:{top:round(b.taken||0),lower:round(b.deep||0),leak:round(b.leak||0),evap:round(b.evap||0),count:b.count},est:b.est,carbon:round(w.carbon),gain:0,cost:0};
  w.log.unshift(entry);w.log=w.log.slice(0,31);
  if(w.stage==='dead')return;
  if(w.stage==='seed'){
    if(c.m>=2&&c.m<=8&&moist>.18&&moist<.99)w.heat+=Math.max(0,t-10)*clamp((b.hi-b.lo+2)/8,.36,1);
    if(c.m===1&&c.day===1)w.heat=0;
    w.phase=clamp(w.heat/(80+hash(w.seed+89)*72));
    if(w.phase>=1){w.stage='root';w.root=.25;w.phase=0;event(w,'radicle','种皮裂开了','第一条胚根正在向下探进泥土。')}
    else if(w.tick>24*365*4){w.stage='dead';event(w,'spent','种子失去活性','四季循环多次后，这粒种子未能破土。')}
    return
  }
  if(w.stage==='root'){
    w.root+=warmth*water*.65;w.carbon=Math.max(0,w.carbon-.055);w.phase=clamp(w.root/3.6);
    if(w.phase>=1){w.stage='tree';w.born=stamp(w);w.heat=0;flush(w)}
    else if(!w.carbon){w.stage='dead';event(w,'spent','胚根停止生长','种子的储备已耗尽。')}
    else return
  }
  if(c.m>=11||c.m<3)w.chill+=clamp((14-t)/9);
  if(c.m===1&&c.day===1)w.heat=0;
  if(c.m<=7&&cal(w.spring).y!==c.y){
    w.heat+=Math.max(0,t-7)*clamp(w.chill/28,.55,1);
    if(w.heat>236&&c.m>=2&&water>.22){w.chill=0;flush(w)}
  }
  const age=(stamp(w)-w.spring)/D,photo=clamp((b.hours-9.5)/4),
    red=c.m>=9?clamp((c.doy-281+(17-t)*.85)/47):c.m<=2?1:0;
  if(red>.15&&w.red<=.15&&w.leaf>.12)event(w,'colour','第一片叶子泛红','光照与气温变化让叶子开始转色。');
  w.red=red;
  let loss=c.m>=10?clamp((c.doy-314+(10-t)*.8)/35):c.m<3?1:0;
  const target=cal(w.spring).y===c.y?clamp(age/15)*(1-loss):0;
  const old=w.leaf;
  w.leaf=clamp(Math.min(target,w.leaf+.10*warmth*water)-(w.dry>65?.04:0));
  if(old>0&&w.leaf===0&&c.m>9)event(w,'rest','最后一批叶片落下','枝干和休眠芽留在原位。');
  w.stress=clamp(w.stress+(water<.16||w.wet>220?.051:-.025),0,3);
  if(w.seasons>65)w.decline=clamp((w.seasons-65)/95);
  let total=0,biomass=0;
  const bins=new Map();
  for(const z of w.branches)if(!z.off){const x=Math.round(z.x/19);bins.set(x,Math.max(bins.get(x)||0,z.y))}
  for(const z of w.branches){
    if(z.off)continue;
    z.light=round(clamp(1-((bins.get(Math.round(z.x/19))||z.y)-z.y)/105,.17,1));
    let active=z.year===w.seasons||z.children===0;
    z.n=active?Math.round(w.leaf*(2+z.len*.31)*clamp(z.light+.26)*(1-w.decline*.45)):0;
    total+=z.n*z.light;biomass+=z.len
  }
  // A single small animal can feed on one leaf. Mark the host before
  // accounting for intercepted light. Moss is a visual humidity indicator.
  const tips=w.branches.filter(z=>!z.children&&!z.off&&z.len>1);
  if(w.seasons>=3)w.moss=round(clamp((w.moss||0)+(moist>.44&&t>7?.021:-.012)));
  if(c.m>=4&&c.m<9&&q<.095&&t>14&&w.leaf>.52&&b.rain<4){
    const leafy=tips.filter(z=>z.n>=3);
    if(leafy.length){
      const host=leafy[Math.floor(hash(w.seed+w.tick+102)*leafy.length)];
      w.visitor='食叶幼虫';w.perch=host.i;
      host.n--;total-=host.light;host.bites=(host.bites||0)+1;
      if(w.lastLarva!==w.seasons){
        w.lastLarva=w.seasons;event(w,'larva','一片叶子的缺口','食叶幼虫在第 '+host.i+' 号枝上取食，枝头少了一片叶。',host.i)
      }
    }
  }
  const gain=total*.050*light*water*warmth,cost=(.013+biomass*.00015)*clamp((t+14)/33,.32,1.6);
  w.carbon=Math.max(0,w.carbon+gain-cost);entry.gain=round(gain);entry.cost=round(cost);
  const funded=clamp(w.carbon/Math.max(3,biomass*.008)),vigor=warmth*water*funded*(1-.55*w.decline);
  if(w.leaf>0&&age<164){
    const budget=w.carbon*.065,shoots=w.branches.filter(z=>!z.off&&z.year===w.seasons);
    let planned=0;
    for(const z of shoots){planned+=Math.min(z.max-z.len,z.max*.016*vigor*z.light)}
    const factor=planned?Math.min(1,budget/(.036*planned)):0;
    for(const z of shoots){
      let add=Math.max(0,Math.min(z.max-z.len,z.max*.016*vigor*z.light)*factor);
      z.len+=add;z.x=round(z.x0+Math.sin(z.angle)*z.len);z.y=round(z.y0+Math.cos(z.angle)*z.len);w.carbon-=add*.036;
    }
    for(const z of w.branches)if(!z.off)z.r=round(.09+z.len*.008+(w.seasons-z.year)*.267+z.children*.07);
    const rootGrowth=clamp((110-w.root)/100)*.22*vigor;
    w.root+=rootGrowth;w.carbon=Math.max(0,w.carbon-rootGrowth*.021);
  }
  if(w.seasons>=3&&age>48&&c.m>=5&&c.m<=7&&w.leaf>.56&&funded>.35&&w.bloomYear!==c.y){
    w.bloomYear=c.y;w.flowers=Math.max(1,Math.floor(total/21));event(w,'bloom','枝梢抽出花序','这次共有 '+w.flowers+' 串花序，等候昆虫来访。')
  }
  if(w.flowers&&q>.34&&b.rain<6&&c.m<=7){
    w.visitor='访花蜂';w.perch=tips[1%tips.length]?.i||0;w.pollination+=Math.ceil(w.flowers*.026);
    if(w.firstBee!==w.seasons){w.firstBee=w.seasons;event(w,'bee','蜜蜂落在花序上','花期里第一次有昆虫来访。',w.perch)}
  }
  if(w.flowers&&c.m>=8){w.fruit=Math.floor(Math.min(w.flowers*2,w.pollination)*water*funded);w.flowers=0;
    if(w.fruit)event(w,'fruit','枝上结出青果','有 '+w.fruit+' 枚幼果继续生长。')}
  if(w.fruit&&c.doy>297){w.seeds=w.fruit*3;w.fruit=0;event(w,'white','蒴果开裂','白色的乌桕籽露出来了。')}
  if(w.seeds>0&&q<.31){w.visitor=q<.2?'白头鹎':'乌鸫';w.seeds--;w.perch=tips[1%tips.length]?.i||0;
    if(w.firstBird!==w.seasons){w.firstBird=w.seasons;event(w,'bird',w.visitor+'来过','枝头少了一粒白籽，去向未知。',w.perch)}}
  if(b.wind>78&&w.branches.length>5&&q<.42){
    let choices=w.branches.filter(z=>!z.children&&!z.off&&z.len>7).sort((a,b)=>b.len*b.n/b.r-a.len*a.n/a.r);
    if(choices.length){const z=choices[0];z.off=true;z.n=0;z.crack=stamp(w);event(w,'storm','风折断了一根枝梢','第 '+z.i+' 号枝条留下了断口。',z.i)}
  }
  w.drain=w.carbon<.002?(w.drain||0)+1:0;
  if(w.stress>2.35||w.drain>33||w.decline>=1){
    w.stage='dead';w.visitor='';w.perch=0;w.leaf=w.seeds=w.fruit=w.flowers=0;w.branches.forEach(z=>z.n=0);
    event(w,'end','树的最后一页',w.stress>2.35?'持续的水分胁迫让乌桕停止了生长。':'生长已经结束，旧影和树史仍在。')
  }
  entry.carbon=round(w.carbon)
}
function advance(w,hours,weather){
  if(!Number.isInteger(hours)||hours<0)throw Error('小时数无效');
  for(let i=0;i<hours;i++){
    const at=stamp(w),c=cal(at);
    const ok=weather&&Number.isFinite(weather.temp),v=ok?weather:weatherAt(w,at);
    const T=clamp(v.temp,-50,60),rain=clamp(Number(v.rainMM)||0,0,200),wind=clamp(Number(v.wind)||0,0,260),
    cloud=clamp(Number.isFinite(v.cloud)?v.cloud:56,0,100),span=12+2.04*Math.sin((c.doy-80)*Math.PI*2/365.2425),
    sun=clamp(Math.cos((c.hour-12)*Math.PI/span))*(1-cloud*.007);
    const e=(!ok||v.estimate||/估算|假设/.test(String(v.source)));
    if(e)w.estimated++;
    const a=w.day||(w.day={hours:span,temp:0,rain:0,wind:0,count:0,lo:100,hi:-100,sun:0,daytime:0,est:0});
    a.temp+=T;a.rain+=rain;a.wind=Math.max(a.wind,wind);a.count++;a.hi=Math.max(a.hi,T);a.lo=Math.min(a.lo,T);a.sun+=sun;if(sun>.005)a.daytime++;if(e)a.est++;
    let total=w.top+rain,leak=Math.max(0,total-25)*.09+Math.max(0,total-35)*.91;
    w.top=clamp(total-leak,0,35);w.lower=clamp(w.lower+leak*.86-.00064*w.lower,0,120);
    const evap=(.05+sun)*clamp((T+6)/26,0,1.85)*(.16+wind*.0026),need=w.stage==='tree'?evap*w.leaf*.72:0,low=need*clamp(w.root/50)*.75;
    a.evap=(a.evap||0)+Math.min(w.top,evap);
    a.leak=(a.leak||0)+leak;
    a.taken=(a.taken||0)+Math.min(Math.max(0,w.top-evap),need-low);
    a.deep=(a.deep||0)+Math.min(w.lower,low);
    w.top=clamp(w.top-evap-need+low,0,35);w.lower=Math.max(0,w.lower-low);
    w.wet=w.top>31?w.wet+1:Math.max(0,w.wet-2);w.dry=w.top<4?w.dry+1:Math.max(0,w.dry-3);
    w.climate={temp:round(T),rainMM:rain,wind,cloud,estimate:!!e};w.tick++;
    if(c.hour===23){dayEnd(w,c,a);w.day=null;if(c.day===1||w.tick===24||w.born===stamp(w))snapshot(w)}
  }
  return w
}
function view(w){return {...frame(w),createdMs:w.createdMs,tick:w.tick,born:w.born,climate:w.climate,estimated:w.estimated,log:w.log,frames:w.frames,events:w.events}}
function control(w,action,data){
  if(action!=='name'||typeof data?.name!=='string')throw Error('操作无效');
  let name=data.name.trim();if(!name||Array.from(name).length>12||/[<>\x00-\x1f\x7f]/.test(name))throw Error('名称需为 1 至 12 个字');
  w.name=name;return true
}
function summary(w){let m=metrics(w);return {running:w.stage!=='dead',clock:'落种 '+m.days+' 天',summary:m.stageLabel+' · '+m.caption,
  metrics:[{label:'表层水分',value:m.water+'%'},{label:w.stage==='tree'?'叶片':'胚根',value:w.stage==='tree'?m.leaves+' 片':round(w.root)+' cm'}],
  cursor:{tick:w.tick},events:w.events.slice(0,12),visitor:w.visitor,branches:w.branches.map(({i,parent,birth,off,n,len})=>({i,parent,birth,off,n,len:round(len)}))}}
return {create,advance,view,control,summary,weatherAt,frame,cal}
});
