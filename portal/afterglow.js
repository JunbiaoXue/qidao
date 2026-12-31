/* Two recorded plates at the ends. Every other point is a replay of the
 * original phase model. This module is deliberately independent of a DOM,
 * of a server clock, and of the particular year or swarm being observed. */
(function(root,build){
  const api=build();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.QiAfterglow=api
})(globalThis,function(){
  'use strict';
  const slot=600000,count=96,lit=.36,tz=28800000;
  const midnight=year=>Date.UTC(year,0,1)-tz;
  const clock=stamp=>new Date(Math.round(stamp)+tz).toISOString().slice(11,19);
  const date=stamp=>new Date(Math.round(stamp)+tz).toISOString().slice(0,10);
  const round=n=>Math.round(n*100);
  const zero=n=>String(n).padStart(2,'0');
  const name=id=>(id<48?'西岸':'东岸')+' '+zero(id%48+1)+' 号';
  const limit=(n,max)=>Math.max(0,Math.min(n,max));
  const near=(v,p)=>Number.isFinite(v)&&Number.isFinite(p)&&Math.abs(v-p)<=.00000501;
  const isNum=n=>Number.isSafeInteger(n)&&n>=0;
  function lightIds(plate){
    return plate.scene.flies.filter(f=>f.level>lit).map(f=>f.id)
  }
  function detail(p){
    if(!isNum(p?.tick)||!isNum(p.stamp)||!isNum(p.m?.night)||p.m.night!==p.scene?.night||
       !Array.isArray(p.scene.flies)||p.scene.flies.length!==count)return false;
    return p.scene.flies.every((f,i)=>f?.id===i&&['x','y','z','phase','level','angle','water','tint','span'].every(k=>Number.isFinite(f[k])))
  }
  function select(frames,year,stamp){
    const list=frames.filter(detail).sort((a,b)=>a.stamp-b.stamp);
    if(year){
      const t=midnight(year);
      return [list.findLast(p=>p.stamp<t&&p.stamp>=t-slot),
        list.find(p=>p.stamp>=t&&p.stamp<t+slot)].filter(Boolean);
    }
    if(stamp){
      const i=list.findIndex(p=>p.stamp===stamp);
      if(i<0)return [];
      const t=list[i],before=list[i-1],after=list[i+1];
      if(after&&consecutive(t,after))return [t,after];
      if(before&&consecutive(before,t))return [before,t];
      if(before&&sameSlotStep(before,t))return [before,t];
      if(after&&sameSlotStep(t,after))return [t,after];
      return [t]
    }
    for(let i=list.length-1;i>0;i--){
      if(consecutive(list[i-1],list[i]))return [list[i-1],list[i]]
    }
    return list.slice(-2)
  }
  const sameSlotStep=(a,b)=>Math.floor(b.stamp/slot)-Math.floor(a.stamp/slot)===1;
  const consecutive=(a,b)=>sameSlotStep(a,b)&&a.tick<b.tick&&a.m.night===b.m.night&&a.segment===b.segment;
  function preferred(a,b){
    // Tie-break by intensity, then by number for deterministic marginal cases.
    let best=-Infinity,id=0;
    for(const p of a.scene.flies){
      const q=b.scene.flies[p.id];
      const left=+(p.level>lit),right=+(q.level>lit);
      const score=left*8+right*4+p.level*2+q.level;
      if(score>best){best=score;id=p.id}
    }
    return id
  }
  function matches(S,w,p){
    const copy=S.frame(w),m=S.measure(w);
    if(!near(copy.t,p.scene.t)||!near(copy.link,p.scene.link)||m.lit!==p.m.lit||
        !['sync','west','east','link'].every(k=>round(m[k])===p.m[k]))return false;
    const fields=['x','y','z','water','phase','level','tint','angle','span'];
    return copy.flies.every((f,i)=>fields.every(k=>near(f[k],p.scene.flies[i][k])))
  }
  function build(S,seed,rows){
    if(rows.length!==2||!rows.every(detail))return {error:'missing'};
    const [a,b]=rows;
    if(!consecutive(a,b))return {error:'change'};
    if(!isNum(seed)||!isNum(a.tick)||!isNum(b.tick)||[a,b].some(p=>p.m.night!==1+Math.floor(p.tick/S.END)))return {error:'origin'};
    const start=a.tick%S.END,steps=b.tick-a.tick,seconds=steps/S.FPS;
    if(start+steps>=S.END||Math.abs((b.stamp-a.stamp)*.001-seconds)>2)return {error:'clock'};
    const w=S.create(seed,a.m.night);
    S.advance(w,start);
    if(!matches(S,w,a))return {error:'origin'};
    const flies=w.flies.map(({id,span,angle,tint,side,seat,depth,drift,height,free})=>
      ({id,span,angle,tint,side,seat,depth,drift,height,free}));
    const peaks=flies.map(()=>[]),phase=new Float32Array(count*(steps+1));
    const lights=new Uint8Array(steps+1);
    let crest=0,dark=0,all=0;
    for(let i=0;i<=steps;i++){
      if(i)S.advance(w,start+i);
      let n=0;
      for(const f of w.flies){
        phase[i*count+f.id]=f.phase;
        if(S.light(f.phase)>lit)n++;
        if(i&&f.last!==null&&f.last>(w.k-1)/S.FPS){
          peaks[f.id].push(f.last-start/S.FPS);all++
        }
      }
      lights[i]=n;
      if(n>lights[crest])crest=i;
      if(n===0)dark++;
    }
    if(!matches(S,w,b))return {error:'destination'};
    return {start,steps,seconds,flies,offset:w.offset,peaks,phase,lights,crest,dark,all}
  }
  function ordinal(list,elapsed){
    let lo=0,hi=list.length;
    while(lo<hi){
      const i=(lo+hi)>>>1;
      if(list[i]<=elapsed+1e-8)lo=i+1;
      else hi=i
    }
    return lo
  }
  function event(list,s,direction){
    const i=ordinal(list,s);
    if(direction>0)return list[i]??null;
    return list[i-1]!==undefined&&Math.abs(list[i-1]-s)>.00001?list[i-1]:list[i-2]??null
  }
  // Preserve a peak by number, not a rounded timestamp. A link to the
  // hundredth flash must still say 100 when it is reopened.
  function anchor(data,id,s,zero,FPS,chart){
    const list=data.peaks[id],idx=ordinal(list,s);
    const key=zero>=0&&s===zero?'zero':s===data.crest/FPS?'peak':
      list[idx-1]===s?'p'+idx:s===data.seconds?'end':String(Math.round(s*1e6)/1e6);
    return key+(chart?'~map':'')
  }
  function resolve(data,id,key,zero,FPS,initial=0){
    const here=typeof key==='string'?key:'';
    const chart=here.endsWith('~map'),pos=chart?here.slice(0,-4):here;
    const list=data.peaks[id];
    const s=pos==='zero'&&zero>=0?zero:pos==='peak'?data.crest/FPS:pos==='end'?data.seconds:
      /^p[1-9]\d{0,3}$/.test(pos)?list[+pos.slice(1)-1]??initial:
      /^\d{1,4}(?:\.\d{1,6})?$/.test(pos)&&+pos<=data.seconds?+pos:initial;
    return {s,chart}
  }
  function at(rows,data,seconds){
    return rows[0].stamp+(rows[1].stamp-rows[0].stamp)*limit(seconds/data.seconds,1)
  }
  function elapsed(rows,data,stamp){
    return data.seconds*limit((stamp-rows[0].stamp)/(rows[1].stamp-rows[0].stamp),1)
  }
  function frame(S,rows,data,s){
    // Always show the archived coordinates and intensities at both ends.
    if(s<=0)return rows[0].scene;
    if(s>=data.seconds)return rows[1].scene;
    const k=s*S.FPS,i=Math.floor(k),q=k-i,t=data.start/S.FPS+s;
    const p=i*count,n=Math.min(p+count,data.steps*count);
    const flies=data.flies.map(a=>{
      const id=a.id,u=data.phase[p+id],v=data.phase[n+id];
      const phase=(u+(v-u+(v<u?1:0))*q)%1;
      return {id,angle:a.angle,span:a.span,tint:a.tint,...S.flight(a,t),phase,level:S.light(phase)}
    });
    return {night:rows[0].scene.night,t,flies,link:S.water({mode:'bay',offset:data.offset},data.start+k)}
  }
  function points(S,data,id){
    return data.peaks[id].map(s=>{
      const {x,y,z}=S.flight(data.flies[id],s+data.start/S.FPS);
      return {s,x,y,z}
    })
  }
  // One minute of a single light. Leave eight seconds for the brass wings
  // to open before midnight. If the last exposure is too close to midnight
  // to centre the strip, move the playback cue, never extend the recording.
  function strip(S,rows,data,year){
    const night=midnight(year);
    if(!data||data.error||data.seconds<=0||rows.length!==2||
       !(rows[0].stamp<night&&rows[1].stamp>=night))return null;
    const id=preferred(...rows),fps=S.FPS,span=Math.min(data.seconds,60);
    const zero=elapsed(rows,data,night);
    const start=limit(zero-8,data.seconds-span);
    const cue=limit(zero-8-start,span);
    const flashes=data.peaks[id],a=event(flashes,zero,-1),b=event(flashes,zero,1);
    const gap=Number.isFinite(a)&&Number.isFinite(b)&&start<=a&&a<zero&&b>zero&&b<start+span?
      (at(rows,data,b)-at(rows,data,a))/1000:null;
    const k=Math.floor(start*fps),end=Math.min(k+Math.ceil(span*fps)+1,data.steps);
    const phase=Array.from({length:end-k+1},(_,j)=>data.phase[(k+j)*count+id]);
    return {year,id,label:name(id),fps,span,cue,gap,offset:start*fps-k,phase,
      at:at(rows,data,start),until:at(rows,data,start+span),start}
  }
  // A moving average is only used when fast play needs a longer exposure.
  // The observer sees exact frames when stopped and at natural speed.
  function exposure(S,data,scene,s,width){
    if(!width||s<=0||s>=data.seconds)return scene;
    const first=Math.max(0,Math.floor((s-width*.5)*S.FPS));
    const last=Math.min(data.steps,Math.ceil((s+width*.5)*S.FPS));
    const flies=scene.flies.map(f=>{
      let sum=0;
      for(let i=first;i<=last;i++)sum+=S.light(data.phase[i*count+f.id]);
      return {...f,level:sum/(last-first+1)}
    });
    return {...scene,flies}
  }
  return {count,slot,lit,clock,date,name,midnight,select,detail,preferred,lightIds,build,ordinal,event,anchor,resolve,at,elapsed,frame,exposure,points,strip};
});
