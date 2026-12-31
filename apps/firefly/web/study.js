/* Two matched copies. Their flight paths, clocks, and starting phases are
 * identical. Only transmission between banks is changed. */
globalThis.QiStudy=(()=>{
  'use strict';
  const S=QiSwarm, seconds=40, total=seconds*S.FPS, warmup=10*S.FPS;
  const pct=v=>Math.round(v*100)+'%';
  function group(seed,night,pass) {
    const w=S.create(seed,night);
    w.mode=S.clamp(pass);
    const sums=[], values=[], checkpoints=[];
    let sum=0;
    for(let k=0;k<=total;k++) {
      S.advance(w,k);
      const m=S.measure(w);
      values.push(m.sync);
      if (k>warmup)sum+=m.sync;
      sums.push(k>warmup?sum/(k-warmup):null);
      if(k%S.FPS===0)checkpoints.push(S.snapshot(w));
    }
    let live;
    function seek(k){
      if(!live||live.k>k||k-live.k>S.FPS)live=S.restore(checkpoints[Math.floor(k/S.FPS)]);
      return S.frame(S.advance(live,k));
    }
    return {values,sums,seek};
  }
  function run(seed,night,pass=1) {
    return {a:group(seed,night,0), b:group(seed,night,pass)};
  }
  function init({$,icon,save}) {
    const modal=$('study'), pair=$('pair'), A=$('nightA'), B=$('nightB');
    const scene=QiMarsh.create();
    const blue='#88dded', gold='#ffe49a';
    let seed,night,data,k=0,playing=false,pace=2,prior,spent=0,raf,timer;
    function graph() {
      const c=pair.getContext('2d'), w=pair.width,h=pair.height;
      c.clearRect(0,0,w,h);c.save();c.translate(5,6);
      const width=w-10,height=h-12;
      c.fillStyle='#e2f3fb0c';c.fillRect(0,0,width*.25,height);
      c.lineJoin='round';c.lineCap='round';
      for(let i=0;i<=8;i++) {
        QiShore.line(c,width*i/8,0,width*i/8,height,1,i===2?'#d4ede083':'#cee8f637');
      }
      for(let i=0;i<=4;i++)QiShore.line(c,0,height*i/4,width,height*i/4,1,'#cee8f637');
      for (const [sample,col] of [[data.a,blue],[data.b,gold]]) {
        const y=i=>height*(1-sample.values[i]);
        c.strokeStyle=col;c.lineWidth=w>900?3.5:2.91;
        c.beginPath();
        for(let i=0;i<=k;i++){
          const x=width*i/total;if(i===0)c.moveTo(x,y(i));else c.lineTo(x,y(i));
        }
        c.stroke();QiShore.oval(c,k*width/total,y(k),4.4,4.4,col);
      }
      c.restore();
    }
    function advice() {
      const x=data.a.sums[k], y=data.b.sums[k];
      if(x==null)return '前 10 秒让虫群适应环境，再比较两组的平均合拍度。';
      const delta=Math.round(100*y)-Math.round(100*x);
      const time=k===total?'最后 30 秒':'从第 10 秒到现在';
      return time+'，第二组的平均合拍度'+(delta===0?'和第一组相同。':'比第一组'+(delta>0?'高 ':'低 ')+Math.abs(delta)+' 个百分点。');
    }
    function size() {
      if(!modal.open)return;
      const d=Math.min(devicePixelRatio||1,2);
      const rect=A.getBoundingClientRect();
      A.width=B.width=Math.max(1,Math.round(rect.width*d));
      A.height=B.height=Math.max(1,Math.round(rect.height*d));
      pair.width=Math.round(pair.clientWidth*d);pair.height=Math.round(pair.clientHeight*d);
    }
    function draw() {
      if (!data||!modal.open) return;
      scene.paint(A.getContext('2d'),data.a.seek(k),{reduced:$('slow').checked});
      scene.paint(B.getContext('2d'),data.b.seek(k),{reduced:$('slow').checked});
      $('sA').textContent=pct(data.a.values[k]);$('sB').textContent=pct(data.b.values[k]);
      $('seek').value=k;$('seconds').textContent=(k/S.FPS).toFixed(1)+' 秒';
      const x=data.a.sums[k], y=data.b.sums[k];
      $('averages').textContent=x===null?'起始阶段':'平均　'+pct(x)+' / '+pct(y);
      const tip=playing&&k<total&&x!==null?'看两条曲线什么时候靠近，什么时候分开。':advice();
      if ($('figure').textContent!==tip) $('figure').textContent=tip;
      graph();
    }
    function play(on) {
      if (on && k===total) {k=0;spent=0}
      playing=on;
      prior=performance.now();
      icon($('pause'),on?'pause':'play',on?'暂停实验':'继续实验');
      cancelAnimationFrame(raf);
      draw();
      if(on)raf=requestAnimationFrame(turn);
    }
    function turn(now) {
      if(!playing||!modal.open)return;
      spent+=Math.max(0,Math.min(150,now-prior))*S.FPS*pace*.001;
      prior=now;
      if(spent>=1) {
        k=Math.min(total,k+Math.floor(spent));
        spent=spent%1;
        if(k===total){play(false);return}
        draw();
      }
      raf=requestAnimationFrame(turn);
    }
    function compare() {
      k=0;spent=0;
      data=run(seed,night,Number($('light').value)/100);
      $('openLabel').textContent='透光 '+$('light').value+'%';
      $('pairName').textContent=Number($('light').value)===0?'同样隔开':'让光穿过';
      play(true);
    }
    function open(w) {
      if(!w||modal.open)return;
      seed=w.seed;night=w.night;
      modal.showModal();modal.scrollTop=0;
      size();compare();
    }
    function print() {
      play(false);
      const out=QiShore.canvas(1520,964),c=out.getContext('2d');
      c.fillStyle='#071f30';c.fillRect(0,0,out.width,out.height);
      c.fillStyle='#fff3cd';c.font='600 47px serif';c.fillText($('name').textContent+'　/　两岸实验',62,80);
      c.fillStyle='#c9e2eb';c.font='26px sans-serif';c.fillText('同样的 96 只萤火虫，从相同的初始节奏出发',62,136);
      c.textAlign='right';c.fillText('模拟至 '+(k/S.FPS).toFixed(1)+' 秒',1458,136);c.textAlign='left';
      const pane=QiShore.canvas(680,346),painter=QiMarsh.create();
      for(const [i,g,label,col] of [[0,data.a,'隔开两岸  ·  透光 0%',blue],[1,data.b,$('pairName').textContent+'  ·  '+$('openLabel').textContent,gold]]) {
        const x=62+i*716;
        painter.paint(pane.getContext('2d'),g.seek(k),{plain:true});
        c.drawImage(pane,x,176);
        c.fillStyle=col;c.font='500 26px sans-serif';c.fillText(label,x,571);
        c.textAlign='right';c.fillText('合拍度 '+pct(g.values[k]),x+680,571);c.textAlign='left';
      }
      painter.drop();
      const w=pair.width,h=pair.height;
      pair.width=1396;pair.height=164;graph();c.drawImage(pair,62,610);
      pair.width=w;pair.height=h;graph();
      c.fillStyle='#acd0db';c.font='23px sans-serif';
      c.fillText('0 秒',62,811);c.fillText('10 秒',394,811);c.fillText('20 秒',743,811);c.fillText('30 秒',1092,811);
      c.textAlign='right';c.fillText('40 秒',1458,811);c.textAlign='left';
      c.font='28px sans-serif';c.fillStyle='#f6f0d0';c.fillText(advice(),62,879);
      if(data.a.sums[k]!==null) {
        c.fillStyle='#b4cfd4';c.font='23px sans-serif';
        c.fillText('平均合拍度　　第一组 '+pct(data.a.sums[k])+'　　第二组 '+pct(data.b.sums[k]),62,927);
      }
      save(out,'两岸实验');
    }
    $('light').oninput=()=>{$('permeability').textContent=$('light').value+'%'};
    $('light').onchange=compare;
    $('pace').onclick=()=>{pace=pace===4?1:pace*2;$('pace').textContent=pace+'×'};
    $('another').onclick=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;compare()};
    $('again').onclick=()=>{k=0;spent=0;play(true)};
    $('seek').oninput=()=>{k=Number($('seek').value);spent=0;play(false)};
    $('pause').onclick=()=>play(!playing);
    $('quit').onclick=()=>modal.close();
    $('savePair').onclick=print;
    modal.addEventListener('close',()=>{
      playing=false;cancelAnimationFrame(raf);scene.drop();
      data=null;A.width=B.width=1;
    });
    addEventListener('resize',()=>{
      if(modal.open){clearTimeout(timer);timer=setTimeout(()=>{if(modal.open){size();draw()}},155)}
    });
    return {open};
  }
  return {run,init,total};
})();
