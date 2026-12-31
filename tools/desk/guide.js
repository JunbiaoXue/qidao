// Each key is also an explicit allow-list for public deep links. The
// envelope, lamp and window remain even on a desk with no open worlds.
export const order=['ants','tree','ciliate','flybrain','tide','fungi','firefly'];
export const appNames={ants:'蚁境',tree:'一木',ciliate:'纤游',flybrain:'振翅',tide:'游光',fungi:'菌落',firefly:'萤汀'};
export const title='守塔人的书桌';
export const headings={
  desk:title,ants:'三号的怀表',tree:'乌桕书签',ciliate:'黄铜显微镜',flybrain:'树莓碟',tide:'掌中海',
  fungi:'林间钟罩',firefly:'发条提灯',window:'朝海的窗',post:'栖岛邮局',lamp:'台灯'
};
export const hints={
  ants:'拨动表针，看三号长大',tree:'把秋叶举到窗前',ciliate:'在一滴水里寻找草履虫',
  flybrain:'看前足怎样梳理复眼',tide:'转动黄铜底座，换一条鱼',fungi:'揭开钟罩，轻点菌伞',
  firefly:'上紧发条，跟着它飞',window:'在玻璃上写几个字',post:'写一张有邮戳的明信片',lamp:'拉一下灯绳'
};
export const look={
  ants:'表上的六个日期属于同一只蚂蚁。它来自「三号的五十天」的独立推演。轻点表圈上的日期换一幕，点表心看近处。',
  tree:'夹在书里的，是一木图鉴里那片乌桕红叶。对光看时，叶柄向上分出粗脉。再翻到背面找一找，细脉在哪里接了回去？',
  ciliate:'先找亮蓝的轮廓，再转一格，看看边缘上细密的纤毛。目镜里是一段放大的动作示意，水滴里没有长度标尺。',
  flybrain:'树莓上有一片绿叶。循着叶脉找过去，小小的果蝇正用两只前足交替清理复眼。这段慢动作可以重复看。',
  tide:'球里演示了八种鱼的外形和游姿。转到底座看铭牌上的名字。点一下水面，注意玻璃边缘的气泡怎样变形。',
  fungi:'朽木一号第 314 小时，三对菌伞同框。为了装进钟罩，挪近了它们的间距。转一转，再试着从下往上看。',
  firefly:'夜里上紧发条，先开小门，再展开两层翅。它绕过手记，又会回到灯里。想看清这段路，可以把镜头留在灯旁。',
  window:'海鸥的腿上有一只蓝环。来信的船从两扇窗间经过。玻璃上哈一口气，手指就能把水雾擦开。',
  post:'这里收着你这次到访的印记。走过一处便多一枚，不必集齐。照片和字都留在本机，明信片可以随时取走。'
};
export const stamps={
  ants:'蚁',tree:'叶',tide:'鱼',fungi:'伞',ciliate:'滴',flybrain:'翅',firefly:'萤',post:'信',window:'鸥'
};
export const capeSky={amber:'dusk',sun:'day',shower:'rain',late:'night'};
const insect=['一枚卵','蜷起的幼虫','茧里的蛹','浅色的新工蚁','三号出发了','五十天以后'];
const glass=['低倍 · 一滴水','中倍 · 草履虫','高倍 · 纤毛'];
const dive=['copper','blue','clown','banner','yellow','anthias','chromis','fusilier'];
const pad=x=>String(x).padStart(2,'0');
export function moment(i){
  const r=i.record;
  if(!r)return '';
  const stamp=r.at+(r.until-r.at)*(i.ticker%r.span)/r.span;
  return new Date(Math.round(stamp)+28800000).toISOString().slice(11,19)
}
export function winter(record,stamp){
  if(!record||!(record.gap>0&&record.gap<60))return '';
  const {year,label,gap}=record;
  const date=new Date(stamp+28800000).toISOString().slice(0,10);
  const who=date===year+'-01-04'?'给四号回岛的你，':'给回岛的你，';
  const years=date.startsWith(year+'-')?'一次在去年，一次在今年。':
    '一次在 '+(year-1)+' 年，一次在 '+year+' 年。';
  return [who,label+'有两次闪光，','前后只差 '+gap.toFixed(2)+' 秒。',years,
    '我把它们装进了桌角的提灯里。','　　　　　　　　守塔人'].join('\n')
}
export function closer(s,i){
  const n=i.station,l=i.lens;
  switch(n){
    case 'desk':return '轻点桌上物件，收集这一程的邮戳';
    case 'ants':{
      const {month,date}=s.clock.slides[i.chapter];
      return pad(month)+' 月 '+pad(date)+' 日　'+insect[i.chapter]
    }
    case 'tree':return l==='lift'?(i.veins?'对光看脉络':i.reverse?'叶背朝上':'朝着天光'):'纸上的一片秋色';
    case 'ciliate':return l==='eye'?glass[i.lensNo]:l==='brass'?'在水滴里散步':'载玻片上的一滴水';
    case 'flybrain':return ({legs:'前足拂过复眼',dew:'停在叶脉旁',dessert:'藏在叶子上的访客',ruby:'红宝石般的复眼',leap:'从一片叶子起飞'})[l];
    case 'tide':return s.bowl.custom[i.fish].name+'　'+pad(i.fish+1)+' / 08';
    case 'fungi':{
      const f=s.dome.mushrooms.find(k=>k.id===i.cap);
      return l==='bell'?'一号朽木 · 第 314 小时':f.name+' '+pad(i.cap)+' 号　'+f.maturity
    }
    case 'firefly':return i.record?i.record.label+'　'+moment(i):i.flying?'请跟我来':'小小的机械萤火虫';
    case 'window':return l==='bird'?'脚环是海水的颜色':l==='pane'?'在雾气上画点什么':'远处有帆船经过';
    case 'post':return l==='seal'?'盖一枚灯塔邮戳':'有一封信，寄给你自己'
  }
}
export function detail(s,i){
  const a=look[i.station]||'';
  switch(i.station){
    case 'tide':{
      const {name,hint}=s.bowl.custom[i.fish];
      return a+' '+name+'。'+hint
    }
    case 'firefly':return a+(i.record?' 腹部的光跟着 '+i.record.year+' 年元旦零点前后的'+i.record.label+'一起明灭。这段光迹来自两张模拟留影之间的复演。'+(i.record.gap?'零点前后两次闪光只隔了 '+i.record.gap.toFixed(2)+' 秒。':'')+'飞行路线由发条决定。':' 这里的微光按演示节律闪烁。');
    case 'fungi':return a+' 大伞下正在落孢子，小伞还要等些时候。';
    default:return a
  }
}
// Each tuple names the action, the inscription, an optional numeric
// argument, an optional selected state, and a small illustration.
export function controls(s,i){
  const l=i.lens;
  switch(i.station){
    case 'ants':return [['time','上一幕',i.chapter-1,null,'previous'],['time','下一幕',i.chapter+1,null,'next'],
      ['third',l==='third'?'看表盘':'看近处',0,l==='third','loupe']];
    case 'tree':return l==='leaf'?[['lift','举到窗前',0,null,'tree']]:
      [['flip','翻面',0,i.reverse,'flip'],['lace','脉络',0,i.veins,'tree'],['lift','放回书里',0,null,'lower']];
    case 'ciliate':return l==='eye'?[['zoom','换物镜',1,null,'turn'],['look','移开眼睛',0,null,'lower']]:
      [['look','望进去',0,null,'eye'],['stage',l==='glass'?'看全貌':'看玻片',0,l==='glass','flat'],['zoom','转一格',1,null,'turn']];
    case 'flybrain':return ['dessert','dew'].includes(l)?
      [['wash','看它梳眼',0,null,'flybrain'],['dew',l==='dew'?'看果碟':'找果蝇',0,l==='dew','loupe']]:
      [['wash','梳眼'],['ruby',l==='ruby'?'退后':'复眼',0,l==='ruby'],['leap','起飞',0,null,'flybrain'],['dew','回叶上']];
    case 'tide':return [['fish','上一条',-1,null,'previous'],['fish','下一条',1,null,'next'],['reef',l==='reef'?'退后':'近看',0,l==='reef'],['dial',l==='dial'?'全貌':'铭牌',0,l==='dial']];
    case 'fungi':return l==='bell'?[['lid','揭开钟罩',0,null,'fungi'],['turn','转一转',1.037,null,'turn']]:
      [['cap','轻敲',0,null,'tap'],['gill',l==='gill'?'退后':'伞下',0,l==='gill'],['turn','旋转',.883,null,'turn'],['lid','盖好']];
    case 'firefly':return [['wind',i.flying?'再飞一圈':'上发条',0,null,'key'],['ride',l==='ride'?'看提灯':'跟近看',0,l==='ride','eye']];
    case 'window':return l==='pane'?[['clear','重新哈气',0,null,'breeze'],['mist','擦亮玻璃',0,null,'lower']]:
      [...(s.simple()?[]:[['mist','雾上写字',0,null,'pen']]),l==='bird'?['sea','望向海面',0,null,'bay']:['bird','看海鸥',0,null,'flight']];
    case 'post':return [['write','写明信片',0,null,'pen'],l==='seal'?['letter','回信封',0,null,'post']:['seal','玩印章',0,null,'stamp']];
    default:return []
  }
}
export function voyage(s,i){
  const key=i.station;
  const world='/apps/'+key+'/';
  const k=capeSky[i.sky]||'dusk';
  const list=[];
  switch(key){
    case 'ants':{
      const {plate}=s.clock.slides[i.chapter];
      list.push(['走进这一幕',world+'?den=study&plate='+plate],['看三号的电影','#screen/third/'+plate]);break
    }
    case 'tree':list.push(['走进叶间',world+'?leaf='+(i.veins?'vein':i.reverse?'reverse':'blade')+'&specimen=autumn']);break;
    case 'tide':{
      const f=s.bowl.custom[i.fish];
      list.push(['跟它潜水',world+'?dive='+(f.uid||dive[f.k])],['看鱼群追逐',world+'?shoal=chase']);break
    }
    case 'fungi':{
      const f=s.dome.mushrooms.find(x=>x.id===i.cap);
      list.push([f.maturity==='散孢'?'看孢子印':'看这朵菌伞',world+f.link]);break
    }
    case 'ciliate':list.push(['去水滴里',world],['看它的反应',world+'?neuro=1']);break;
    case 'flybrain':list.push(['跟它飞',world],['看神经活动',world+'?neuro=1']);break;
    case 'firefly':{
      const r=i.record;
      if(r)list.push(['看零点','#flash/'+r.year+'/'+r.id+'/zero']);
      list.push(['去芦苇湾',world]);break
    }
    case 'window':{
      const t=s.cape.mail().toFixed(2);
      list.push(i.lens==='bird'?['跟着海鸥','#cape/flight/'+k+'/'+t]:['登上帆船','#cape/aboard/'+k+'/'+t]);
      list.push(['走到屋外','#cape/house/'+k]);break
    }
    default:return list
  }
  if(order.includes(key)&&!list.some(([,url])=>url===world))list.push(['打开'+appNames[key],world]);
  return list
}
