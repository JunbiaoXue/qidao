import {Patch,random,tint,porites,lobe,tau} from './lagoon-shape.ts'
import {tables,plume,lace,stag,field,sponge,massif,thicket} from './lagoon-polyp.ts'

type Group='lace'|'stag'|'plate'|'fan'|'cup'|'bulb'|'grass'|'brain'|'head'
type Thicket=[Group,number,number,number,number,number?,number?]
const beds:Thicket[][]=[
 [ // A crimson sea fan frames the near end of the cut.
  ['lace',-2.483,1.784,1.83,0xff3812,2,-.213],['fan',-2.233,1.379,1.17,0xf78c31,1,-.214],
  ['plate',-2.482,2.473,.698,0xc8712b,2,4],['plate',-2.896,1.092,.566,0xc58435,1,3],
  ['cup',-1.995,2.915,.599,0x2178a5,2,7],['cup',-1.726,2.812,.334,0x486ab6,1,4],
  ['stag',-1.576,2.464,.526,0xe74755,1],['brain',-1.722,2.028,.221,0xafd361,2],
  ['head',-2.34,3.183,.294,0xed8334,1],['stag',-2.682,3.368,.697,0xa46cc4,1],
  ['cup',-1.819,1.121,.268,0x9552bd,1,7],['grass',-1.259,2.413,.368,0,0,17]
 ],[
  ['plate',-3.483,.716,.967,0xf9983d,1,5],['plate',-3.713,1.955,.683,0x63b79a,1,4],
  ['stag',-3.336,1.697,1.072,0xb298ce,1],['stag',-3.748,.171,.864,0xcc5263,0],
  ['cup',-3.123,-.491,.863,0x963f8d,1,9],['plate',-2.711,-.974,.804,0x66c29c,1,3],
  ['head',-3.596,-.62,.791,0xb48731,1],['brain',-3.031,-1.582,.419,0x84b391,1]
 ],[
  // The orange host on the south ledge is a refuge for the clownfish.
  ['bulb',1.923,1.941,.472,0xe45835,2],['bulb',2.306,1.765,.331,0xea8049,1],
  ['head',1.729,2.227,.169,0xeb6f38,1],['stag',1.877,2.373,.356,0xfcba48,1],['cup',2.506,2.708,.706,0x0d8c95,2,8],['cup',2.111,2.719,.446,0x287e88,1,6],
  ['brain',1.83,2.487,.188,0xa0cb2d,1],['plate',2.914,1.878,.579,0x9873c2,1,5],
  ['stag',2.947,2.413,.93,0xa874be,1],['head',2.772,2.885,.409,0xf79835,1],
  ['lace',2.821,.924,1.574,0xf62557,1,.212],['plate',2.64,.617,.931,0xa9ba43,1,3],
  ['cup',1.694,.467,.41,0xb37ad9,1,6],['stag',2.544,-.195,.704,0x5371b9,1],
  ['grass',1.439,2.613,.431,0,0,17],['bulb',-1.604,2.892,.391,0x42ac87,2]
 ],[
  // Sheltered side of the blue stag.
  ['stag',-1.741,-2.216,.931,0x4078b3,2],['stag',-2.293,-2.051,.736,0x69b89b,1],
  ['cup',-1.101,-2.604,.383,0xbb792c,1,4],['brain',-1.971,-2.721,.254,0xbc9754,2],
  ['plate',-2.145,-3.463,.718,0x9e775b,2,5],['plate',-1.677,-3.065,.537,0xe8893e,1,3],
  ['stag',-2.591,-3.012,.762,0xb571c1,1],['fan',-3.263,-3.633,1.376,0xff6341,1,.621],
  ['cup',-2.661,-2.116,.862,0x8274c4,1,8],['head',-2.437,-1.893,.157,0xf8a738,1],
  ['stag',-1.111,-4.161,.617,0xe48eb5,1],['grass',-1.183,-2.082,.356,0,0,15],
  ['fan',-3.09,-.786,1.396,0xde385e,1,1.131]
 ],[
  ['cup',1.73,-2.96,.666,0x23838b,1,8],['plate',1.869,-3.316,.866,0xcea638,1,5],
  ['plate',2.452,-4.032,.741,0x83a175,1,5],['stag',2.274,-2.976,.71,0xe95d53,1],
  ['head',1.806,-2.722,.258,0xf9953e,1],['lace',2.436,-2.781,1.563,0xcc4480,1,-.441],
  ['brain',2.603,-3.779,.517,0x85c9aa,1],['stag',3.492,-1.562,1.19,0x8fc9b4,0],
  ['plate',3.863,-.052,1.201,0xb16a36,1,4],['stag',3.33,.241,1.173,0xe98a70,1],
  ['plate',2.124,-.628,.738,0xe88a31,1,4],['head',1.714,-.417,.251,0xcb678e,1],
  ['cup',1.946,-.907,.356,0x457f9a,1,9]
 ],[
  ['plate',-2.751,-5.183,1.122,0xc7a964,1,3],['plate',-3.672,-4.687,1.28,0xb7783d,1,3],
  ['stag',-3.283,-4.697,1.15,0x649abc,1],['stag',-1.177,-5.418,.871,0x56c8b3,1],
  ['fan',-3.723,-4.826,1.915,0xe15241,1,.328],['plate',2.323,-5.778,1.11,0x54bc94,1,3],
  ['brain',3.003,-5.091,.442,0xafc473,1],['plate',3.008,-5.663,.786,0xb7883c,1,4],
  ['stag',-1.242,-7.661,1.061,0xd73747,1],['fan',-1.334,-7.603,1.277,0xd07532,0,.068],
  ['fan',2.927,-7.344,1.72,0xe56739,1,.91],['plate',2.911,-7.382,.804,0x739672,1,4],
  ['cup',-.121,-7.883,.574,0x31799c,1,7],['stag',2.021,-7.802,.982,0xdf625d,1]
 ]
]
export function garden(place:(piece:Patch)=>void,height:(x:number,z:number)=>number,mobile=false){
 const seeds=random(16234)
 const colors=[0x81b18c,0xf19551,0x61b985,0xc34546,0xb08fb1,0xd67e7c,0x9a864b,0x99ba44]
 function grow(p:Patch,[kind,x,z,w,c,d=1,n=5]:Thicket){
  const rng=random(kind==='bulb'&&x<0?473861:Math.floor(9191922*seeds()))
  const q=Math.max(0,d-(mobile?1:0))
  const y=height(x,z)-.027
  if(kind==='brain'||kind==='head')massif(p,rng,x,y,z,w,c,q,kind==='brain'?lobe:porites)
  if(kind==='lace')lace(p,rng,x,y,z,w,n,c,q)
  if(kind==='fan')plume(p,rng,x,y,z,w,n,c,q)
  if(kind==='grass')thicket(p,rng,x,y,z,w,n)
  if(kind==='cup')sponge(p,rng,x,y,z,w,c,q,n)
  if(kind==='bulb')field(p,rng,x,y,z,w,c,q)
  if(kind==='plate')tables(p,rng,x,y,z,w,c,q,n)
  if(kind==='stag')stag(p,rng,x,y,z,w,c,q)
 }
 for(const field of beds){
  const p=new Patch()
  for(const row of field)grow(p,row)
  place(p)
 }
 const r=random(597123)
 for(let j=0;j<12;j++){
  const p=new Patch()
  for(let n=0;n<38;n++){
   const x=(j%2?1:-1)*(.711+r()**1.4*(j>7?8.35:3.122)),z=6.52-Math.floor(j/2)*3.25-3.09*r()
   const h=height(x,z),col=colors[Math.floor(r()*colors.length)]
   const w=.097+r()**1.63*.303
   const reserved=Math.hypot(x-1.88,z-1.95)<.868||Math.hypot(x+1.767,z+2.161)<.812||Math.hypot(x+2.05,z-2.624)<.566
   if(h>.32&&!reserved){
    const species:Group=h>1.56&&r()<.465?'plate':r()<.11?'cup':r()<.45?'head':'brain'
    grow(p,[species,x,z,species==='plate'?w*2.01:w*.849,col,0,3])
   }else if(Math.abs(x)>.915&&r()<.767&&h<.17)grow(p,['grass',x,z,.132+.28*r(),col,0,5+Math.floor(9*r())])
  }
  if(p.points.length)place(p)
 }
}
