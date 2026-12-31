/* The source is a snapshot. A second species on the same page must never
 * inherit a date or branch number just because it is also a bird. */
'use strict';
window.TreeRecord=(()=>{
 const order=['larva','bee','bulbul','blackbird','moss'];
 const birds=[['beak','鸟喙'],['wing','覆羽'],['foot','抓握']];
 const pluck=[['侧耳',1.42,'wide'],['衔起',5.68,'beak'],['仰头',6.94,'wide']];
 const data={
   larva:{name:'食叶幼虫',title:'一片叶子的缺口',when:'嫩叶期',section:1,
     text:'前面三对小足先够到叶缘，后面的腹足一对对松开，再落下来。留意它低头时，缺口怎样往左挪。',
     views:[['head','口器'],['foot','腹足']],steps:[['攀行',1.22,'foot'],['下口',6.94,'head'],['缺口',11.78,'head']]},
   bee:{name:'访花蜂',title:'花序上的短暂停留',when:'花期',section:2,
     text:'先看透着光的翅，再看后足外侧那团金黄的花粉。它正向花序探身，很快又会离开。',
     views:[['head','复眼'],['wing','翅脉'],['foot','花粉']],steps:[['悬停',.98,'wide'],['落足',4.1,'foot'],['访花',6.76,'head']]},
   bulbul:{name:'白头鹎',title:'白籽离枝的那一刻',when:'白籽期',section:3,
     text:'白头鹎先侧了侧头。脚趾还勾着原来那一段树皮，喙尖已经探到开裂的果壳里。',
     views:birds,steps:pluck},
   blackbird:{name:'乌鸫',title:'橙黄的喙，雪白的籽',when:'白籽期',section:4,
     text:'低头时尾羽抬起，抬头时尾羽又落下。盯住最上面的白籽，看它在哪一刻离开果壳。',
     views:birds,steps:pluck},
   moss:{name:'苔藓',title:'一滴雨的去处',when:'湿润的树皮',section:5,
     text:'一滴水慢慢聚拢。等它离开蒴柄，看看那一小片翠绿的起伏。手镜里的雨是湿润环境的示意。',
     views:[['drop','水滴'],['stem','孢蒴'],['bed','苔丛']],steps:[['聚起',2.75,'stem'],['悬停',6.89,'drop'],['溅开',8.41,'bed']]}
 };
 const calendar=at=>Yimu.cal(at).date.replaceAll('-','.');
 function first(v,kind){
   return (v.events||[]).find(e=>kind==='bulbul'||kind==='blackbird'?
     e.key.startsWith('bird-')&&e.title.startsWith(data[kind].name):e.key.startsWith(kind+'-'));
 }
 function choose(v,id){
   if(order.includes(id))return id;
   const active=order.find(k=>v.visitor===data[k].name);
   if(active)return active;
   if(v.moss>.12)return 'moss';
   const recent=order.map(k=>[k,first(v,k)]).filter(a=>a[1]).sort((a,b)=>b[1].at-a[1].at);
   return recent[0]?.[0]||'bulbul'
 }
 function story(v,mode,kind){
   const d=data[kind],moss=kind==='moss',live=mode==='live',archive=mode==='archive';
   const who=live?'主树':archive?'主树日影':mode==='film'?'主树留影':mode==='year'?'第一年推演':'成年推演';
   const present=moss?v.moss>.12:d.name===v.visitor,earlier=present?null:first(v,kind);
   const at=present?v.at:earlier?.at;
   const thread=at?who+(earlier?' · 季内首访':''):'图鉴示意';
   const branch=moss?0:present?v.perch:earlier?.branch||0;
   const host=present&&v.branches?.find(b=>b.i===branch);
   let sentence=earlier?earlier.detail:'';
   if(present){
     if(moss)sentence='树干上已经出现苔色，手镜把这一小片放大了。';
     else if(kind==='larva')sentence='这次取食后，'+(host?'第 '+branch+' 号枝上还留着 '+host.n+' 片叶。':'树上还留着 '+v.leaves+' 片叶。');
     else if(kind==='bee')sentence='这棵乌桕正开着 '+v.flowers+' 串花，访花蜂落在其中一串上。';
     else sentence='这次来访带走一粒白籽。树上还剩 '+v.seeds+' 粒。'
   }
   if(!at)sentence='这幅图展示'+(moss?'湿润时的苔丛':'一次可能的来访')+'。';
   const place=moss?'树干':branch?'第 '+branch+' 号枝':'';
   const source=at?[thread,calendar(at),place].filter(Boolean).join('　·　'):thread+'　·　'+d.when;
   const tag=at?calendar(at):'图鉴';
   const seed=((v.seed||1)^Math.floor((at||0)/86400000)^d.section*2551)>>>0;
   return {kind,d,present,thread,source,seed,sentence,tag,branch,at,archived:!!earlier}
 }
 return {order,data,story,choose}
})();
