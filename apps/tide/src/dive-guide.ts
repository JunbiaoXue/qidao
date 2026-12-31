import {specimen,type Specimen} from './print-model.ts'

// In model coordinates. The orbit goes through the selected point, so a
// close-up stays under the lens when the observer looks around it.
export type Bearing={x:number,y:number,z:number,yaw:number,pitch:number,span:number}
export type Stop=Bearing&{title:string,caption:string}
export const diveNames=[
 'copper','blue','clown','banner','yellow','anthias','chromis','fusilier',
 'jelly','turtle','ray','seahorse','octopus','shrimp','hermit','star','anemone','spark',
 'hunter','school'
]
export function diveItem(water,data,k:number){
 if(!Number.isInteger(k)||k<0||k>=diveNames.length)return null
 return specimen(water,data.find(f=>f.k===k),null,k>=18?diveNames[k]:false)
}
export function diveLink(s:string,water,data){
 const i=diveNames.indexOf(s)
 if(i>=0)return diveItem(water,data,i)
 if(!/^-?[1-9][0-9]{0,12}$/.test(s))return null
 // Lifetime IDs take precedence over slot numbers after succession.
 const id=Number(s)
 const f=data.find(f=>(water?.life?.fish[f.id]?.uid??f.id)===id)
 return specimen(water,f,f?null:{type:'young',id},false)
}
function lens(title:string,caption:string,x:number,y:number,z:number,yaw:number,pitch:number,span:number):Stop{
 return {title,caption,x,y,z,yaw,pitch,span}
}
const eyeX=[.268,.285,.307,.247,.274,.302,.316,.324]
const eyeY=[.062,.064,.044,.074,.053,.029,.029,.02]
const fishWatch=[
 ['对照眼睛和头部橙带，再看背鳍上那枚深色的假眼。','假眼','背上的圆斑朝向尾部，前方才是真眼。',-.133,.21],
 ['靠近胸鳍，看看黑纹怎样沿着体侧转成一圈。','蓝环','细看黑色弧线围住的一小片蓝。',-.04,.06],
 ['从嘴边数到尾巴，有几道带黑边的白纹？','白带','宽宽的白带绕过背部，转个角度看另一面。',.061,.025],
 ['细长的背鳍转弯时比身体慢半拍。','长鳍','沿黑白交界往上看，鳍尖正在弯向身后。',-.074,.339],
 ['整条鱼的黄色会随鳞片的朝向改变。','尾柄','尾鳍前方有一道很浅的白痕。',-.237,.004],
 ['侧着光看，橙色的身体上会浮起一排排细鳞。','尾鳍','叉开的两端比尾鳍中部伸得更远。',-.37,.01],
 ['从背上向下看，再转到侧面，银色慢慢变成蓝绿。','鳞片','转动身体，看每排细鳞如何依次接住一道光。',-.051,.022],
 ['沿着背部的黄色一直看到深叉的尾巴。','背线','金黄色从背部向尾柄延伸。',-.124,.071]
] as const

export function diveStops(item:Specimen,early=false):Stop[]{
 const k=item.k
 if(k<8){
  const [caption,tip,why,x,y]=fishWatch[k]
  if(early)return [
   lens('全身','从下方看透明的腹部。用生长尺比较同一尾鱼在不同阶段的样子。',0,0,0,-.16,.08,1.15),
   lens('卵黄囊','拨到「初生」看腹下的卵黄囊。往后拖动生长尺，它会逐渐收小。',.115,-.062,.018,-.16,-.46,.447),
   lens('摆尾','留意脊索末端，摆动会一路传到尾尖。',-.287,0,0,.23,.71,.61)
  ]
  return [
   lens('全身',caption,0,k===3?.071:0,0,-.218,.091,k===3?1.38:1.19),
   lens('眼睛','看虹膜上的反光和微小的视线变化，再留意嘴边的呼吸动作。',eyeX[k],eyeY[k],.058,-.21,.023,.334),
   lens(tip,why,x,y,.015,.148,k<2?.284:-.113,k===3?.69:.484)
  ]
 }
 switch(k){
  case 8:return [
   lens('全貌','等伞缘收起，看看细丝还会飘多久。',0,-.173,0,.22,.346,1.442),
   lens('伞顶','从上方找四枚马蹄形的粉色环，再顺着细纹看到伞缘。',0,.151,0,-.23,1.52,.921),
   lens('伞下','中央是褶皱的口腕，细长的触手从伞边垂下来。',0,-.079,0,.42,-.722,.91)
  ]
  case 9:return [
   lens('全貌','一次前肢下划之后，海龟会滑行一小段。',0,0,0,-.57,.58,1.53),
   lens('背甲','从背面看盾片的轮廓，再看前后两对鳍肢的大小。',-.044,.057,0,-.19,1.48,1.26),
   lens('吻部','沿喙的弧线绕过去，看看小小的鼻孔。',.411,.045,.044,-.57,.09,.389)
  ]
  case 10:return [
   lens('全貌','看两侧的波浪怎样由前向后传。',-.209,0,0,-.213,1.082,1.83),
   lens('蓝点','靠近背面，找出蓝点之间的间隙。',.003,.051,0,-.07,1.32,.743),
   lens('迎面','从头部平视，追踪两边起伏的胸鳍。',.08,0,0,-1.42,.176,1.38)
  ]
  case 11:return [
   lens('全貌','眼睛往下，越过拱起的胸腹，一直看到打卷的尾尖。',0,-.072,0,-.236,.153,1.456),
   lens('卷尾','换一面看，尾端和那枝青色的海草几乎重合。',-.15,-.421,.023,.276,-.097,.417),
   lens('背鳍','背上的小鳍扇得很快。把速度调低再看。',-.122,.103,0,.322,.136,.384)
  ]
  case 12:return [
   lens('全貌','围着它看一圈，八条腕的卷曲各不相同。',0,.027,0,.21,.217,1.49),
   lens('吸盘','从下面沿着一条腕看过去，吸盘成双排列，越靠近腕尖越小。',.241,-.132,.163,-.39,-1.18,.763),
   lens('瞳孔','留意两条横着的深色瞳孔。',.084,.083,.16,-.238,.026,.493)
  ]
  case 13:return [
   lens('全貌','身体只有这么长，触须却能扫到很远。',.24,.028,0,-.138,.313,2.075),
   lens('触须','一边有两条。绕到头部正前方，看看它们在哪儿分开。',.345,.131,0,-.829,.29,.87),
   lens('尾扇','几片薄薄的红色尾扇叠在一起。',-.394,-.084,0,.17,1.052,.493)
  ]
  case 14:return [
   lens('全貌','先找到壳口，再看看从下面探出来的步足。',.027,.05,0,-.53,.251,1.323),
   lens('螺壳','顺着螺旋，从壳顶转到外缘。',-.129,.072,.189,.246,.317,.876),
   lens('双螯','从正前方看，一对螯伸在眼睛下方。',.327,-.048,0,-1.38,.045,.759)
  ]
  case 15:return [
   lens('全貌','先数五条腕，再看看腕尖向哪个方向翘。',0,0,0,.18,-.154,1.21),
   lens('体表','浅色的小颗粒一直铺到每一条腕上。',.172,.019,.065,.223,-.241,.548),
   lens('侧面','沿着一条腕看过去，中间比腕尖厚得多。',0,0,0,.04,-1.307,1.225)
  ]
  case 16:return [
   lens('全貌','触手跟着水流倾斜，回摆的时间又各有不同。',0,.012,0,-.23,.48,1.193),
   lens('指尖','从侧面看，末端一颗颗圆珠迎着水流晃。',.108,.174,.167,-.232,.101,.495),
   lens('俯望','从上面看每根触手的间距如何变化。',0,.104,0,.182,1.501,1.13)
  ]
  case 17:return [
   lens('单体','浅湾里的一点微光，在镜下放大成这一颗。轻点水面，看看它的回应。',.119,0,0,-.058,.094,1.117),
   lens('细丝','从一侧看过去，细丝向着靠近凹口的一点聚拢。',.071,-.017,.039,.184,.199,.449),
   lens('触手','转一转，找出凹口处伸出的触手。',.351,-.092,.017,.21,-.179,.713)
  ]
  case 18:return [
   lens('全身','看金线穿过脸颊，接到叉开的尾鳍。',0,0,0,-.31,.124,1.165),
   lens('吻部','追击时张开的嘴，合上后只剩一条细线。',.352,.011,.04,-.421,.039,.364),
   lens('金尾','上下两叶摆到最远的位置后，鳍尖紧接着回弹。',-.34,.002,0,.148,.168,.603)
  ]
  default:return [
   lens('结队','回游的小鱼会错开一点，给身边的同伴留出空隙。',0,0,0,-.141,.174,1.782),
   lens('银鳞','靠近前排的一尾，从斜侧面找最亮的一道反光。',.426,.047,.114,-.434,.059,.498),
   lens('俯瞰','看鱼群怎样前后错开，再转回侧面。',0,0,0,.184,1.476,1.702)
  ]
 }
}
