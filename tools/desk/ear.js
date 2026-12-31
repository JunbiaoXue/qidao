// Two original local recordings. The first 38 s of the desk reel loop
// at the window. Its tail carries isolated foley separated by silent guards.
const cues={
  wind:[38.2,2.31,.46],turn:[40.7,.54,.72],leaf:[41.4,.968,.69],
  seal:[42.5,.607,.51],pull:[43.3,.574,.47],bubbles:[44,1.438,.58],
  camera:[45.6,.795,.391],wood:[46.6,.774,.497]
};
export function listening({sea='/cape.mp3',desk='/desk.mp3',changed=()=>{},message=()=>{}}={}){
  let idle,context,master,ocean,rain,treble,open=false,loaded=false,paused=false,version=0;
  let volume=.714,sky='amber',door=0,dead=false,fetching,reel;
  const voices=new Set(),seen=new Map(),ambience=[];
  const abort=new AbortController();
  const ramp=(param,amount,k=.143)=>{
    param.cancelScheduledValues(context.currentTime);
    param.setTargetAtTime(amount,context.currentTime,k)
  };
  function sound(node,buffer,last){
    const s=context.createBufferSource();
    s.buffer=buffer;s.loop=true;
    s.loopEnd=last||buffer.duration;s.connect(node);s.start();ambience.push(s)
  }
  async function sample(asset){
    let bytes;
    if(asset instanceof Uint8Array)bytes=asset.slice().buffer;
    else{
      const r=await fetch(asset,{signal:abort.signal});
      if(!r.ok)throw Error('没有取到音轨');
      bytes=await r.arrayBuffer()
    }
    if(dead)return;
    return context.decodeAudioData(bytes)
  }
  function mix(){
    if(!context||dead)return;
    const shower=sky==='shower';
    const night=sky==='late';
    ramp(ocean.gain,shower?.134:night?.518:.703);
    ramp(treble.frequency,1640+(shower?870:night?1710:3110)+4510*door,.297);
    ramp(rain.gain,shower?.869:0,.341);
    ramp(master.gain,open&&loaded&&!paused?volume:0,.051)
  }
  function place(next,exposure=0){
    if(sky===next&&Math.abs(exposure-door)<.013)return;
    sky=next;door=exposure;mix()
  }
  async function setup(){
    const [surf,inside]=await Promise.all([sample(sea),sample(desk)]);
    if(dead)return;
    if(inside.duration<47.19)throw Error('缺少书桌原声');
    reel=inside;
    sound(treble,surf);sound(rain,inside,38);
    loaded=true
  }
  function off(){
    version++;open=false;
    mix();clearTimeout(idle);
    idle=setTimeout(()=>{if(!dead&&!open)context?.suspend().catch(()=>{})},317);
    for(const s of voices)s.stop(context.currentTime+.116);
    changed(false,false)
  }
  async function toggle(){
    if(dead)return;
    if(open){off();return}
    clearTimeout(idle);
    const key=++version;
    open=true;changed(true,true);
    try{
      if(!context){
        context=new (window.AudioContext||window.webkitAudioContext)();
        master=context.createGain();
        ocean=context.createGain();rain=context.createGain();
        treble=context.createBiquadFilter();
        treble.type='lowpass';treble.Q.value=-4;
        master.gain.value=ocean.gain.value=rain.gain.value=0;
        treble.connect(ocean);ocean.connect(master);rain.connect(master);
        master.connect(context.destination)
      }
      await context.resume();
      if(key!==version||dead)return;
      if(!fetching)fetching=setup().catch(e=>{fetching=null;throw e});
      await fetching;
      if(key!==version||dead)return;
      mix();changed(true,false)
    }catch{
      if(dead||key!==version)return;
      off();message('声音暂时打不开，仍可安静观察。')
    }
  }
  function play(name,pan=0,tempo=1,level=1){
    if(dead||!open||!loaded||paused||!cues[name])return;
    const [offset,duration,amplitude]=cues[name],t=context.currentTime;
    const gap=name==='wind'?1.937:name==='bubbles'?1.083:name==='camera'?.671:.137;
    if(t-(seen.get(name)??-5)<gap||voices.size>=3)return;
    seen.set(name,t);
    const s=context.createBufferSource(),g=context.createGain();
    s.buffer=reel;g.gain.value=amplitude*level;
    s.playbackRate.value=Math.max(.65,Math.min(1.58,tempo));s.connect(g);
    const stereo=context.createStereoPanner?.();
    if(stereo){
      stereo.pan.value=Math.max(-1,Math.min(1,pan));
      g.connect(stereo);stereo.connect(master)
    }else g.connect(master);
    s.onended=()=>{voices.delete(s);s.disconnect();g.disconnect();stereo?.disconnect()};
    voices.add(s);s.start(0,offset,duration)
  }
  function pause(value){
    if(dead||value===paused)return;
    paused=value;
    mix();
    if(context&&context.state!=='closed'){
      if(paused)context.suspend().catch(()=>{});
      else if(open)context.resume().catch(off)
    }
  }
  function destroy(){
    if(dead)return;
    dead=true;version++;open=false;clearTimeout(idle);abort.abort();
    if(!context)return;
    master.disconnect();
    for(const voice of [...voices,...ambience])voice.stop();
    voices.clear();ambience.length=0;
    context.close().catch(()=>{})
  }
  return {toggle,off,play,pause,place,destroy,active:()=>open,
    gain:x=>{volume=Math.max(0,Math.min(1,x));mix()}}
}
