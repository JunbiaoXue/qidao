/* One local loop, opened by a user gesture only. Depth and high-frequency
 * rolloff follow distance from the surf, including during the bird flight. */
export function seaside(url,update,message){
  let audio,filter,gain,source,buf,fetching,version=0,listen=false,dead=false;
  let loudness=.726,frequency=12900;
  const bytes=url instanceof Uint8Array?url:null;
  function position(eye){
    const level=Math.max(0,Math.min(1,(eye[1]-1)/23));
    const radius=Math.hypot(eye[0],eye[2]);
    const cliff=Math.max(0,Math.min(1,(radius-34)/38));
    const volume=.898-.417*level-.187*cliff;
    const high=16800-11790*level-2730*cliff;
    if(audio&&listen){
      if(Math.abs(volume-loudness)>.004)gain.gain.setTargetAtTime(volume,audio.currentTime,.359);
      if(Math.abs(high-frequency)>95)filter.frequency.setTargetAtTime(high,audio.currentTime,.271)
    }
    if(!audio||Math.abs(volume-loudness)>.004)loudness=volume;
    if(!audio||Math.abs(high-frequency)>95)frequency=high;
  }
  function stop(){
    version++;listen=false;
    if(source&&audio){
      const t=audio.currentTime;
      gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(0,t,.037);
      source.stop(t+.177);source=null
    }
    update(false,false)
  }
  async function toggle(){
    if(dead)return;
    if(listen){stop();return}
    const key=++version;
    listen=true;update(true,true);
    try{
      if(!audio){
        audio=new (window.AudioContext||window.webkitAudioContext)();
        filter=audio.createBiquadFilter();filter.type='lowpass';filter.Q.value=-3;
        gain=audio.createGain();gain.gain.value=0;
        filter.connect(gain);gain.connect(audio.destination);
      }
      await audio.resume();
      if(dead||key!==version)return;
      if(!buf){
        if(!fetching){
          const abort=new AbortController();
          const timer=setTimeout(()=>abort.abort(),17000);
          const data=bytes?Promise.resolve(bytes.slice().buffer):
            fetch(url,{signal:abort.signal,credentials:'same-origin'})
            .then(r=>{if(!r.ok)throw Error('unavailable');return r.arrayBuffer()});
          fetching={abort,load:data.then(b=>audio.decodeAudioData(b)).finally(()=>{clearTimeout(timer);fetching=null})};
        }
        buf=await fetching.load
      }
      if(dead||key!==version)return;
      source=audio.createBufferSource();
      source.loop=true;source.buffer=buf;source.connect(filter);
      filter.frequency.setValueAtTime(frequency,audio.currentTime);
      gain.gain.cancelScheduledValues(audio.currentTime);
      gain.gain.setTargetAtTime(loudness,audio.currentTime,.267);
      source.start(0);update(true,false);
      if(document.hidden)audio.suspend().catch(()=>{});
    }catch{
      if(dead||key!==version)return;
      stop();message('海声暂时听不到，点一下可以重试')
    }
  }
  function visibility(){
    if(!audio||dead)return;
    if(document.hidden)audio.suspend().catch(()=>{});
    else if(listen)audio.resume().catch(()=>{if(!dead)stop()})
  }
  function dispose(){
    dead=true;stop();fetching?.abort.abort();
    if(audio)audio.close().catch(()=>{});
    buf=source=null
  }
  return {position,toggle,visibility,dispose}
}
