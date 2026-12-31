// Beat times are local to this visit. They can be stopped and photographs
// can be taken without touching the time of any of the seven worlds.
const walk=[
  ['desk','amber',4.97,'我去塔顶换班。窗边的台灯给你留着。',[]],
  ['ants','amber',20,'这块表只有六个日子。表里的蚂蚁，始终是三号。',[
    [1.94,'time',0,'七月十五日，一枚卵。'],
    [4.37,'time',1,'身子先弯了起来。'],
    [6.86,'time',2,'接着，它给自己织了一间小屋。'],
    [9.18,'time',3,'八月二十八日，工蚁的颜色还很浅。'],
    [12.45,'time',4,'等脚站稳了，三号会往哪边走？'],
    [14.13,'third',0,'留意它的六只脚。']
  ]],
  ['tree','amber',16.61,'翻过一页，一片乌桕叶落在纸上。',[
    [4.11,'lift',0,'拿起来，让光从它背后透过来。'],
    [8.68,'flip',0,'叶柄连着最粗的那条脉。'],
    [12.06,'lace',0,'再细一层，像从山上望见的水网。']
  ]],
  ['ciliate','sun',16.75,'显微镜的玻片上，留着一滴水。',[
    [4.02,'look',0,'那个匆匆游过的亮点，会拐弯。'],
    [8.75,'zoom',1,'草履虫。把它留在视野中央。'],
    [12.86,'zoom',1,'这一圈细密的纤毛，一排排摆过去。']
  ]],
  ['flybrain','sun',17.371,'树莓碟上有只访客，比一颗小果粒还小。',[
    [4.41,'wash',0,'顺着叶脉过去。看它拿前脚梳眼睛。'],
    [10.53,'ruby',0,'靠近看，一只复眼里挨着许多小眼。'],
    [14.16,'leap',0,'这就走了？']
  ]],
  ['tide','sun',16.44,'玻璃球里，海湾刚好装得下一束光。',[
    [4.67,'bubbles',0,'敲一敲，让气泡升起来。'],
    [6.974,'fish',1,'转一格，蓝倒吊。尾巴像一枚黄扇。'],
    [9.711,'reef',0,'别把黑纹看成眼睛。'],
    [13.12,'fish',1,'这一条更会骗人。真眼睛藏在第一道竖带里。']
  ]],
  ['fungi','shower',17.712,'雨来了。一号朽木上的三对小伞，也在这里。',[
    [4.457,'lid',0,'第 314 小时，最小的那一朵刚冒出头。'],
    [7.811,'turn',.729,'雾青挨着蜜金，脚底下是苔藓。'],
    [11.212,'gill',0,'往上看，伞下的褶子有长有短。'],
    [13.613,'cap',5,'落进苔藓里的，是细细的孢子。']
  ]],
  ['window','shower',12.339,'窗外的雨，敲了一下午。',[
    [4.62,'bird',0,'左边的窗台，是老朋友落脚的地方。'],
    [8.119,'sky','amber','它等到了雨停。']
  ]],
  ['firefly','late',20.36,'天黑了，最后借你一点光。',[
    [4.411,'wind',0,'把发条拧紧。门就开了。'],
    [10.618,'crossing',0,'它从纸上飞过去。'],
    [15.748,'say',0,'然后，认得回灯里的路。']
  ]],
  ['desk','late',5.619,'我在桌角留了一只信封。',[]]
];
export function plan(ids){
  let duration=0;
  const steps=[];
  for(const [key,sky,length,verse,marks] of walk){
    if(key!=='desk'&&key!=='window'&&!ids.includes(key))continue;
    steps.push({key,sky,length,verse,at:duration,marks});
    duration+=length
  }
  return {steps,duration}
}
export function sequence(ids,player){
  const {steps,duration}=plan(ids);
  let start=0,place=-1,mark=0;
  const active=()=>place!==-1;
  function arrive(t,index){
    place=index;mark=0;
    const step=steps[place];
    start=t-step.at;
    player.start(step.key,step.sky,step.verse)
  }
  function stop(finished=false){
    if(!active())return;
    place=-1;player.stop(finished)
  }
  function tick(t){
    if(!active())return;
    let step=steps[place],u=t-start-step.at;
    if(u>=step.length){
      if(place+1===steps.length)return stop(true);
      arrive(t,place+1);
      step=steps[place];u=0
    }
    while(mark<step.marks.length&&u>=step.marks[mark][0]){
      const [,id,num,line]=step.marks[mark++];
      player.act(id,num,line)
    }
    player.progress(steps[place].at+u,duration,place+1,steps.length)
  }
  function jump(t,delta){
    if(!active()||place+delta<0)return arrive(t,0);
    if(place+delta>=steps.length)return stop(true);
    arrive(t,place+delta)
  }
  return {tick,duration,steps,active,stop,jump,begin:t=>arrive(t,0)}
}
