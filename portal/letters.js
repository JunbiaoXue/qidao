/* Write from the photographs. A letter can describe only what the station
 * actually recorded, even for a partial day or a restarted world. */
(function(root,fn) {
  const api=fn();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.QiLetters=api;
})(globalThis,()=>{
  'use strict';
  const DAY=86400000,zone=8*3600e3;
  const iso=ms=>new Date(ms+zone).toISOString().slice(0,10);
  const hour=ms=>new Date(ms+zone).toISOString().slice(11,16);
  const day=ms=>{const d=new Date(ms+zone);return (d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 日'};
  const count=v=>Number(v).toLocaleString('zh-CN');
  const amount=(v,places=1)=>Number(v.toFixed(places)).toString();
  const percent=x=>amount(100*x,1)+'%';
  const dotTime=ms=>day(ms)+' '+hour(ms);
  const span=(a,b)=>iso(a)===iso(b)?day(a):day(a)+'到'+day(b);
  const seasonStart=y=>Date.UTC(y-1,11,31)-zone;
  function periods(stamp,album) {
    const today=iso(stamp), year=Number(today.slice(0,4))+(today.endsWith('-12-31')?1:0);
    const y0=seasonStart(year),y1=y0+8*DAY-1;
    const all=[
      {key:'day',label:'近 24 小时',headline:'水边的一天',from:stamp-DAY,to:stamp},
      {key:'week',label:'近 7 天',headline:'这一周的岛上见闻',from:stamp-7*DAY,to:stamp}
    ];
    if (y0<=stamp && album.some(w=>w.end>=y0&&w.start<=y1)) {
      const active=stamp<=y1, eve=stamp<y0+DAY;
      const greeting=eve?'岁末的一封岛信':year+' 年的第一封岛信';
      const crossing={key:String(year),label:active?'跨年信':year+' 跨年',headline:greeting,year,eve,
        from:y0,to:Math.min(stamp,y1)};
      if(active)all.unshift(crossing);else all.push(crossing);
    }
    return all;
  }
  function envelope(when,album) {
    const period=periods(when,album)[0];
    if(!period.year)return;
    const available=album.filter(w=>w.end>=period.from);
    if(!available.length)return;
    const start=Math.max(period.from,Math.min(...available.map(w=>w.start)));
    const time=span(start,when);
    return {key:period.key,title:period.headline,
      detail:time+'，灯塔替你记下了 '+available.length+' 个世界的变化。'};
  }
  const facts=(...values)=>values.filter(Boolean);
  const pair=(label,value)=>[label,String(value)];
  const hint={ants:'看看蚁后',tree:'去树下',tide:'去看鱼',ciliate:'回双泉岩湾',
    flybrain:'走进果园',fungi:'去林下',firefly:'去芦苇湾'};
  // The text of a chapter covers a span. The figures always travel with the
  // selected picture, even when a mid-period observation is the subject.
  function readings(id,m) {
    switch(id) {
      case 'ants':return facts(pair('巢温',amount(m.temp)+' °C'),pair('工蚁',count(m.workers)+' 只'),
        m.larvae?pair('幼虫',m.larvae+' 只'):m.pupae?pair('蛹',m.pupae+' 枚'):pair('卵',m.eggs+' 枚'));
      case 'tree':return facts(pair('树历',iso(m.at).replaceAll('-','.')),pair('根深',amount(m.root,2)+' cm'),pair('表土水分',amount(m.water)+'%'));
      case 'tide':return facts(pair('常住生物',m.fish+' 个'),pair('幼鱼',m.young+' 尾'),pair('鱼卵',m.eggs+' 枚'));
      case 'ciliate':return facts(pair('所在水域',m.zone),pair('能量',m.energy+'%'),pair('收缩总数',count(m.pulses)));
      case 'flybrain':return facts(pair('当步放电',count(m.spikes)+' 个'),pair('累计进食',count(m.bites)+' 次'));
      case 'fungi':return facts(pair('朽木','第 '+m.log+' 块'),pair('分枝',count(m.branches)+' 处'),pair('分解进度',m.decay+'%'));
      case 'firefly':return facts(pair('模拟夏夜','第 '+m.night+' 夜'),pair('合拍度',m.sync+'%'),pair('透光率',m.link+'%'));
    }
  }
  function story(row) {
    const {id,first,last,peak,n,part}=row;
    const a=first.m, m=last.m, h=peak.m, one=part===1;
    const when=dotTime(peak.stamp);
    const difference=(key)=>Math.max(0,(m[key]||0)-(a[key]||0));
    let title,body=[],focus=last,angle='main';
    const delta=key=>Number(m[key])-Number(a[key]);
    switch(id) {
      case 'ants':{
        const e=row.brood, adults=difference('born');
        const start=e&&percent(e.start), end=e&&percent(e.end);
        title=m.workers?(adults?'有 '+count(adults)+' 只工蚁羽化了':'现在，巢里有 '+count(m.workers)+' 只工蚁'):
          m.pupae?'地下的蛹室':m.larvae?'卵堆里有了幼虫':m.eggs?'蚁后守着 '+m.eggs+' 枚卵':m.stage;
        if (e&&e.stage==='egg'&&end!==start){
          body.push('留意 '+e.id+' 号卵。第一张里，它走过了卵期的 '+start+'，最近这张已经到了 '+end+'。');
        } else if(e&&e.stage==='egg') {
          body.push('在卵堆里找到 '+e.id+' 号。按模拟的发育进度算，这枚卵已经走过卵期的 '+end+'。');
        } else if(e&&e.stage==='larva') {
          body.push('最早那张照片里的 '+e.id+' 号卵，现在已经是一只幼虫了。');
        } else if (m.workers) {
          body.push('把镜头拉远，地下已有 '+m.rooms+' 间巢室。快门按下时，有 '+m.foragers+' 只工蚁正在外出。');
        } else if(m.eggs||m.larvae||m.pupae) {
          body.push('卵堆里有 '+m.eggs+' 枚卵、'+m.larvae+' 只幼虫和 '+m.pupae+' 枚蛹。');
        } else body.push('这是建巢的第 '+m.day+' 天。镜头停在泥土下方，巢温 '+amount(m.temp)+' °C。');
        if(m.workers&&difference('deliveries')>0)body.push('从第一张到这一张，巢口记录到 '+count(difference('deliveries'))+' 次食物送达。');
        else if(m.eggs&&!m.workers)body.push('还没有工蚁。眼下，照看这一窝的事都落在蚁后身上。');
        else if(m.larvae||m.pupae)body.push('地下的日历翻到了第 '+m.day+' 天。');
        break;
      }
      case 'tree':{
        const gain=delta('leaves'), stem=delta('height'), root=delta('root');
        title=m.stageLabel==='树史封存'?'乌桕的最后一页':gain>0?'枝头多了 '+count(gain)+' 片叶':gain<0?'枝头少了 '+count(-gain)+' 片叶':
          m.leaves?'乌桕的 '+count(m.leaves)+' 片叶':'乌桕 · '+m.stageLabel;
        if(m.stageLabel==='树史封存')body.push('从落种到封存，树历走过了 '+count(m.days)+' 天。它留在这里的枝影还可以回看。');
        else if (stem>=.05)body.push('把最早和最近的两张树影叠在一起看，树梢抬高了 '+amount(stem)+' 厘米。');
        else if(root>=.005)body.push('把目光移到土下。两张留影之间，根又往前伸了 '+amount(root,2)+' 厘米。');
        else if(m.leaves)body.push('最近一次量，乌桕有 '+amount(m.height)+' 厘米高。土里的根向下探了 '+amount(m.root,2)+' 厘米。');
        else if(m.height>0)body.push(amount(m.height)+' 厘米高的乌桕，枝条清清楚楚，暂时看不见叶子。');
        else body.push((m.days?'落种已有 '+m.days+' 天':'种子刚落下不满一天')+'，土壤表层的水分是 '+amount(m.water)+'%。'+(m.root>0?'种子下方已经能看见根。':'种子还在土里。'));
        if(h.visitor) {
          focus=peak;
          body.push((peak.stamp===last.stamp?'仔细看看叶片，能找到':'另有一张拍在 '+when+'，枝头停着')+h.visitor+'。');
        } else if(gain&&m.leaves) body.push('最早能数到 '+count(a.leaves)+' 片，最近这张有 '+count(m.leaves)+' 片。');
        break;
      }
      case 'tide':{
        const hatched=difference('hatched');
        title=hatched?count(hatched)+' 尾小鱼破卵而出':m.young?'育幼区的 '+m.young+' 尾小鱼':m.eggs?'珊瑚间的 '+m.eggs+' 枚卵':'浅湾的'+m.stage;
        body.push('最近一张拍在浅湾的'+m.stage+'。'+(m.young?'有 '+m.young+' 尾幼鱼在育幼区活动。':'有 '+m.fish+' 个常住生物。'));
        if(m.eggs)body.push('再往珊瑚丛里找找，还有 '+m.eggs+' 枚卵正在发育。');
        else if(difference('departed'))body.push('在这段记录里，另有 '+difference('departed')+' 尾鱼迁往外礁。');
        else body.push('水里留下了它们的位置。切到育幼区，可以把镜头推近一点。');
        break;
      }
      case 'ciliate':{
        const west=difference('west'),east=difference('east'),p=difference('pulses');
        title=west+east===0?'这一滴水里的路':west===east?'两处泉眼，一样多的回访':west>east?'这回，它更常去西泉':'这回，它更常去东泉';
        body.push(west+east?'这段时间里，草履虫到过西泉 '+count(west)+' 次，东泉 '+count(east)+' 次。':'这张留影里，草履虫在'+m.zone+'。');
        if(p)body.push('它在水里游，体内的伸缩泡忙着排水，一共收缩了 '+count(p)+' 次。');
        else if(m.alive)body.push('贴近一点看，身体四周排列着细密的纤毛。');
        if(!m.alive)title='双泉岩湾的一段记录';
        break;
      }
      case 'flybrain':{
        const meals=difference('bites');
        title=meals?'果蝇又进食了 '+count(meals)+' 次':'在果园里停一停';
        body.push('把时间停在 '+when+'。这一小步里，'+count(h.spikes)+' 个神经元放了电。');
        body.push(meals?'再对照首尾的记录，进食计数从 '+count(a.bites)+' 变成 '+count(m.bites)+'。':'留影只记住了这一步。下一步往哪里去，可以回果园继续看。');
        focus=peak;
        break;
      }
      case 'fungi':{
        title=h.caps?'朽木上有 '+h.caps+' 朵蘑菇':m.branches?'菌丝织进木纹':'木头上的第一颗孢子';
        focus=peak;
        if(h.caps)body.push(one?'快门按下时，它们散在第 '+h.log+' 块朽木上。':'翻完这段留影，蘑菇最多的一张拍在 '+when+'。刚冒头的小伞和快要枯萎的都算在内。');
        else body.push('站在木头外面还看不出什么。沿着木纹往里看，已经有 '+count(m.branches)+' 处分枝。');
        if(row.logs>1)body.push('翻到最近一张，镜头已经到了第 '+m.log+' 块朽木。这些页里一共出现过 '+row.logs+' 块朽木。');
        else if(delta('branches')>0)body.push('把首尾两张留影对在一起，木头里多了 '+count(delta('branches'))+' 处分枝。');
        else body.push('最近一张里，木头的分解进度是 '+m.decay+'%。');
        break;
      }
      case 'firefly':{
        const best=row.clearest||peak;
        title=h.lit?h.lit+' 盏小灯一起亮着':'雾里的芦苇湾';
        focus=peak;
        body.push('在 '+when+' 的留影里，96 只萤火虫中有 '+h.lit+' 只正亮着光。');
        if(!one&&best.stamp!==peak.stamp)body.push('最合拍的却是另一刻。'+dotTime(best.stamp)+'，合拍度有 '+best.m.sync+'%，当时亮着的有 '+best.m.lit+' 只。');
        else body.push('有时候，两岸会一起暗下去。再等一等，看下一道光从哪儿亮起。');
        break;
      }
    }
    if(one&&body.length>1&&!['firefly','ants','tree','tide'].includes(id))body=body.slice(0,1);
    const stats=readings(id,focus.m),entries=[];
    const views=[['起初',first],['信中此刻',focus],['最近',last]];
    if(id==='firefly'&&row.clearest)views.push(['最合拍',row.clearest]);
    views.sort((a,b)=>a[1].stamp-b[1].stamp);
    for(const [label,f] of views) {
      if(!entries.some(x=>x.frame.stamp===f.stamp))entries.push({label,frame:f});
    }
    if(entries.length>1){entries[0].label='起初';entries.at(-1).label='最近'}
    const individual=id==='ants'&&Number.isSafeInteger(row.brood?.id)&&row.brood.id>1?row.brood.id:null;
    return {id,title,body,stats,angle,focus,entries,n,individual,open:individual?'看 '+individual+' 号':hint[id],
      note:part<n?'记录曾重新开始，只比较最近一段。':one?'这里暂时只有一张留影。':''};
  }
  function write(period,report) {
    const rows=report.worlds, pages=rows.map(story);
    if(!pages.length)return {pages};
    const from=Math.min(...rows.map(w=>w.since)),to=Math.max(...rows.map(w=>w.last.stamp)),
      total=rows.reduce((v,w)=>v+w.n,0);
    const label=span(from,to);
    const lead=period.year?(period.eve?'见字如面。':'新年好。'):'见字如面。';
    const a=rows.find(w=>w.id==='ants'),b=rows.find(w=>w.id==='tree'),
      c=rows.find(w=>w.id==='tide'),d=rows.find(w=>w.id==='firefly');
    const first=period.year&&!period.eve&&from<seasonStart(period.year)+DAY?'去年最后一天的 '+hour(from):
      dotTime(from);
    const body=[first+'，灯塔按下快门。'+(a?.first.stamp===from&&a.first.m.eggs?'蚁后身边有 '+a.first.m.eggs+' 枚卵。':
      b?.first.stamp===from&&b.first.m.leaves?'乌桕枝头有 '+b.first.m.leaves+' 片叶。':'这是信里最早的一张留影。')];
    let change='';
    if(a?.brood?.stage==='egg'&&percent(a.brood.end)!==percent(a.brood.start))
      change='我来回翻了两张照片。'+a.brood.id+' 号卵还在，里面的胚胎又长了一点。';
    else if(a?.brood?.stage==='larva')change='再看时，卵堆里已经有了幼虫。';
    else if(c?.last.m.young)change='再往浅湾走，育幼区里有 '+c.last.m.young+' 尾小鱼。';
    else if(b?.last.m.visitor)change='乌桕也有了访客，留意枝头的'+b.last.m.visitor+'。';
    if(change)body.push(change);
    body.push(d?.peak.m.lit>0?'我还留了一张芦苇湾的夜景。拍下来的时候，有 '+d.peak.m.lit+' 只萤火虫同时亮着。':
      '从 '+count(total)+' 张留影里，挑了几页给你。慢慢翻。');
    return {pages,lead,body,from,to,total,label,title:period.headline};
  }
  return {iso,hour,day,count,span,periods,envelope,readings,story,write};
});
