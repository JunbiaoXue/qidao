import {PI,sin,abs,min,max,floor,mix,smooth} from './lathe.js';
import {interval} from './automaton.js';
import {stops,tripod} from './director.js';
import {skies} from './shop.js';
import Swarm from '../../apps/firefly/web/swarm.js';

const wrap=(i,n)=>(i%n+n)%n;
const phase=(p,t)=>smooth(p.at,p.end,t);
function slide(from,to,t,d){
  return d>0?{from,to,at:t,end:t+d}:{from:to,to,at:t-1,end:t}
}
const read=(p,t)=>mix(p.from,p.to,phase(p,t));
const nextValue=(p,value,t,d)=>slide(read(p,t),value,t,d);
const still=value=>slide(value,value,0,.001);
export function flash(record,elapsed){
  const {fps,offset,span,phase}=record;
  const k=wrap(elapsed,span)*fps+offset;
  const i=floor(k),q=k-i,u=phase[i],v=phase[i+1];
  return Swarm.light((u+(v-u+(v<u?1:0))*q)%1)
}
export function motions(s,{sky='amber',flat=false,sound=()=>{}}={}){
  const dolly=tripod(s);
  const ink={sky:Object.hasOwn(skies,sky)?sky:'amber',lit:true,station:'desk',lens:'desk',
    fish:0,chapter:4,cap:5,lensNo:0,reverse:false,veins:false,flying:false,jumping:false,
    record:null,ticker:0,painting:false};
  let t=0,due=0,trace=-1,adjust=0;
  let dial=still(0),objective=still(0),tilt=still(0),hand=still(4),code=4;
  let hold=still(0),lace=still(0),reverse=still(0),air=still(0),lamp=still(1),fog=still(0);
  let trip=-99,groom=-99,strike=-99,pull=-99,spores=-99,call=-99,seal=-99;
  let done=0,prior='',changed=false,paused=false;
  const duration=d=>flat||paused?0:d;
  function sample(now){
    t=now;
    const f=phase(hand,t);
    const h=read(hand,t);
    const visible=f<.5?code:ink.chapter;
    const away=t-trip;
    const active=t-groom;
    const perch=t-call;
    const echo=perch>=0&&perch<19.773;
    const flight=away>=0&&away<interval;
    const leap=active>=0&&active<=7.342;
    if(flight!==ink.flying||leap!==ink.jumping)changed=true;
    ink.flying=flight;ink.jumping=leap;
    ink.ticker=max(0,t-trace+adjust);
    const during=ink.record&&trace>=0;
    const dark=t-seal;
    s.detail.seal.tool.position.y=1.477+.916*sin(PI*smooth(.001,.408,dark))+.233*sin(PI*smooth(.401,.657,dark));
    s.detail.seal.tool.rotation.y=.169*sin(PI*smooth(.001,.487,dark));
    const spin=read(dial,t);
    const zoom=read(objective,t);
    const near=smooth(.113,.911,phase(objective,t));
    const view=read(hold,t);
    const n=ink.station;
    const phaseAt=ink.lens==='bird'?min(12.734,perch):echo?perch:undefined;
    const iris=f<1?sin(PI*f)**2:0;
    const live=t+4.51;
    const o={sky:ink.sky,lamp:read(lamp,t),pull:t-pull,kind:wrap(Math.round(spin),8),strike:t-strike,spin,
      cap:ink.cap,turn:read(tilt,t),spores:max(0,t-spores),air:read(air,t),zoom,glass:mix(objective.from,objective.to,near),
      trip:flight?away:-1,lumens:during?flash(ink.record,ink.ticker):undefined,
      groom:leap?active:n==='flybrain'?8:-1,
      chapter:visible,hand:h,shut:iris,hold:view,face:read(reverse,t),etch:read(lace,t),
      visitor:phaseAt,fog:read(fog,t),force:changed};
    if(n==='tree'&&view>0&&view<1)o.force=true;
    s.sample(live,o);
    const key=n+'|'+visible+'|'+o.kind+'|'+flight+'|'+leap;
    if(prior!==key){changed=true;prior=key}
    return o
  }
  function shift(lens,instant=false){
    const before=ink.lens,key=ink.station;
    const via=[];
    const base=Object.keys(stops).find(k=>stops[k].includes(before));
    const skip=flat||paused||instant;
    if(!skip){
      const a=stops[base][0],b=stops[key][0];
      // Approach the microscope over the barrel. The straight line to
      // its eyepiece otherwise goes through the back of the instrument.
      if(key!==base){
        if(before==='bird'||before==='pane')via.push('sea');
        else if(['legs','ruby','leap','eye','gill','dew','dial','third'].includes(before))via.push(a);
        if(key!=='desk'&&base!=='desk')via.push('desk');
        if(b!==lens)via.push(b)
      }else if((before==='glass'&&lens==='eye')||(before==='eye'&&lens==='glass'))via.push(a);
      else if(before==='dessert'&&['legs','leap','ruby'].includes(lens))via.push('dew');
      else if(before==='pane'&&lens==='bird'||before==='bird'&&lens==='pane')via.push('sea')
    }
    ink.lens=lens;
    due=dolly.start(lens,t,skip,via);
    const lift=lens==='lift',open=lens==='garden'||lens==='gill';
    if(!lift){
      ink.reverse=ink.veins=false;
      reverse=nextValue(reverse,0,t,duration(.427));
      lace=nextValue(lace,0,t,duration(.387))
    }
    ink.painting=lens==='pane';
    fog=nextValue(fog,ink.painting?.895:0,t,duration(.753));
    hold=nextValue(hold,+lift,t,duration(max(.619,min(1.47,due-t))));
    air=nextValue(air,+open,t,duration(.919));
    if(lens==='bird'&&before!=='bird')call=t-(skip?8.7:3.087);
    if(key!=='firefly')trip=-99;
    if(key!=='flybrain')groom=-99;
    if(before==='bird'&&lens!=='bird'&&t-call>12.734)call=t-12.734;
    if(instant){
      hold=still(+lift);air=still(+open);
      fog=still(ink.painting?.895:0)
    }
    changed=true;
    return due
  }
  function change(key,lens,instant=false){
    ink.station=key;
    return shift(stops[key].includes(lens)?lens:stops[key][0],instant)
  }
  function reset(){
    ink.fish=ink.lensNo=0;
    ink.cap=5;ink.chapter=code=4;
    ink.veins=ink.reverse=false;
    dial=still(0);hand=still(4);objective=still(0);
    tilt=still(0);reverse=still(0);lace=still(0);
    trip=groom=strike=spores=call=-99;
    changed=true
  }
  function weather(value){
    if(!Object.hasOwn(skies,value))return;
    ink.sky=value;changed=true
  }
  function pause(value){
    paused=value;
    if(!paused)return;
    // Never park the shutters over an earlier specimen than the label
    // on the watch, even if the visitor paused in the middle of a turn.
    code=ink.chapter;hand=still(hand.to);dial=still(dial.to);
    objective=still(objective.to);lamp=still(+ink.lit);
    changed=true
  }
  function record(flash){
    if(!flash||!(flash.span>0&&flash.fps>0&&flash.phase?.length>flash.span*flash.fps+flash.offset))return;
    ink.record=flash;
    trace=ink.flying?trip:t;adjust=ink.flying?flash.cue||0:0;changed=true
  }
  function action(id,num){
    const cue=(name,pan=0,tempo=1,level=1)=>sound(name,pan,tempo,level);
    const move=key=>shift(key);
    const i=ink,here=i.lens;
    switch(id){
      case 'lamp':
        i.lit=!i.lit;pull=t;lamp=nextValue(lamp,+i.lit,t+duration(.171),duration(.116));
        cue('pull',-.76);break;
      case 'fish':
        i.fish=wrap(i.fish+num,8);
        dial=nextValue(dial,dial.to+num,t,duration(.754));
        strike=t;cue('turn',0,1.18);break;
      case 'reef':move(here==='reef'?'pearl':'reef');break;
      case 'dial':move(here==='dial'?'pearl':'dial');break;
      case 'bubbles':strike=t;cue('bubbles');break;
      case 'look':move(here==='eye'?'brass':'eye');cue('turn',-.23,.85,.665);break;
      case 'stage':move(here==='glass'?'brass':'glass');break;
      case 'zoom':
        i.lensNo=wrap(i.lensNo+num,3);
        objective=nextValue(objective,objective.to+num,t,duration(.793));
        cue('turn',-.21,.911);break;
      case 'lid':
        move(here==='bell'?'garden':'bell');cue('wood',.514,1.36,.57);break;
      case 'gill':
        tilt=nextValue(tilt,0,t,duration(.617));i.cap=5;
        move(here==='gill'?'garden':'gill');break;
      case 'cap':
        if(here==='bell')move('garden');
        if(num)i.cap=num;
        spores=t;cue('wood',.34,1.49,.433);break;
      case 'turn':
        tilt=nextValue(tilt,tilt.to+num,t,duration(.679));break;
      case 'wind':
        if(here!=='ride')move('ride');
        trip=t;
        if(i.record){trace=t;adjust=i.record.cue||0}
        cue('wind',.376);break;
      case 'ride':move(here==='ride'?'case':'ride');break;
      case 'blink':trace=t;adjust=0;break;
      case 'time':{
        const n=s.clock.slides.length;
        const until=wrap(num,n);
        if(until===i.chapter)break;
        code=phase(hand,t)<.5?code:i.chapter;
        const distance=wrap(until-i.chapter+n/2,n)-n/2;
        i.chapter=until;
        hand=nextValue(hand,hand.to+distance,t,duration(.793+.193*abs(distance)));
        cue('turn',-.184,1.037);break
      }
      case 'third':move(here==='third'?'watch':'third');break;
      case 'lift':move(here==='lift'?'leaf':'lift');cue('leaf',.139);break;
      case 'flip':
        i.reverse=!i.reverse;reverse=nextValue(reverse,+i.reverse,t,duration(1.379));cue('leaf',.189,1.413,.837);break;
      case 'lace':i.veins=!i.veins;lace=nextValue(lace,+i.veins,t,duration(.686));break;
      case 'dew':move(here==='dew'?'dessert':'dew');break;
      case 'wash':
        if(here!=='legs'&&here!=='ruby')move('legs');
        groom=max(t,due-.157);break;
      case 'leap':
        if(here!=='leap')move('leap');
        groom=max(t,due-.041)-4.147;break;
      case 'ruby':
        move(here==='ruby'?'legs':'ruby');groom=due;break;
      case 'sea':move('sea');break;
      case 'bird':
        if(here!=='bird')move('bird');
        else call=t-6.82;break;
      case 'mist':
        if(here==='pane')move('sea');
        else move('pane');
        break;
      case 'clear':s.pane.clear();break;
      case 'letter':move('letter');cue('leaf',-.573,.93,.829);break;
      case 'seal':
        if(here!=='seal')move('seal');
        seal=max(t,due-.369);break;
      default:return false
    }
    changed=true;return true
  }
  function update(now,dt,hidden=0,dx=0,dy=0){
    const state=sample(now);
    const pose=dolly.aim(t,hidden,dx,dy,flat||paused);
    if(t-seal>=.407&&seal!==done){done=seal;if(seal>=0)sound('seal',.64)}
    s.view(pose.eye,pose.to,pose.fov,pose.option);
    const dirty=changed;changed=false;
    return {dirty,state}
  }
  return {dolly,ink,reset,action,record,change,weather,update,sample,now:()=>t,
    arriving:()=>due,flat:value=>{flat=value},paused:pause}
}
