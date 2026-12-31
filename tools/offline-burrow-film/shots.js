'use strict';
// frame, incoming dissolve, observation, camera, source seconds, source end
const cut=[
 [0,0,1,'eye',.32,4.31],
 [191,24,1,'room',4.23,9.63],
 [333,0,2,'touch',3.81,7.51],
 [478,13,2,'one',9.85,12.62],
 [592,8,3,'touch',.021,2.55],
 [753,0,4,'one',3.61,9.99],
 [916,17,5,'one',3.12,10.1],
 [1113,20,6,'one',3.28,8.2],
 [1284,18,7,'plan',.025,4.877],
 [1491,0,8,'nurse',.555,8.376],
 [1704,18,9,'nurse',7.76,12.205],
 [1815,15,10,'nurse',.777,3.998],
 [1915,0,10,'stride',10.71,15.75],
 [2099,0,11,'share',.004,3.62],
 [2237,12,11,'drop',3.58,6.016],
 [2345,13,12,'plan',1.875,5.412]
];
const shots=cut.map(([first,over,plate,kind,source,end],i)=>{
 const a=first-Math.floor(over/2),b=(cut[i+1]?.[0]??2500)+Math.ceil((cut[i+1]?.[1]??0)/2);
 return {first,over,plate,kind,source,end,a,b,i}
});
if(typeof module==='object')module.exports={shots,position};
const pi=Math.PI,sat=x=>Math.max(0,Math.min(1,x)),ramp=(x)=>x*x*(3-2*x);
const ease=(a,b,x)=>ramp(sat((x-a)/(b-a))),mix=(a,b,x)=>a+(b-a)*x;
function position(H,menu,item,QiBurrow=window.QiBurrow){
 const {a,b,i,kind,source,end}=item;
 let one;
 if(kind==='one'){
   H.sample(source);
   const pod=H.brood.pods.find(p=>p.item.id===3);
   one=QiBurrow.portrait(H,pod).frame(16/9)
 }
 return function expose(frame){
   const u=(frame-a)/(b-a-1),w=u*.52+ramp(u)*.48;
   const lerp=(a,b)=>mix(a,b,w),t=mix(source,end,u);
   const pose=H.sample(t);
   const spot=one?{...one,to:one.to.clone(),depth:one.depth.clone()}:
    menu.lens(({stride:'nurse',drop:'share'})[kind]||kind,16/9,pose);
   let {yaw:y,alt:k,field:h,dist:d,to:c,depth:f,spread:r}=spot;
   const vec=(...p)=>c.clone().set(...p);
   // The overhead pullback on the cocoons keeps its focus still as it pans.
   const linked=c===f&&i!==8;
   c=c.clone();f=linked?c:f.clone();
   let angle=0,iris=2.83,lamp='honey',gain=1.045,step=0;
   let shiftX=0,shiftY=0;
   switch(i){
    case 0:
      y=lerp(.05,.713);k=lerp(.411,.156);h=lerp(1.82,1.242);d=lerp(3.912,2.722);
      shiftX=lerp(-.37,-.484);shiftY=lerp(.085,-.035);
      r=.133;iris=3.61;step=-.95*(1-ease(0,.43,u));gain=lerp(.693,1.051);
      lamp='side';angle=lerp(.87,.578);break;
    case 1:
      y=lerp(.114,.598);k=lerp(.148,.36);h=lerp(6.167,7.941);d=lerp(11.248,13.873);
      shiftX=lerp(.017,-.031);shiftY=lerp(0,-.018);r=1.576;iris=2.792;
      lamp='side';angle=.47;gain=1.13;break;
    case 2:
      y+=lerp(.18,-.136);k+=lerp(.168,.024);
      c.lerp(H.brood.centre,lerp(.093,.76));d*=lerp(1.16,.771);h*=lerp(1.414,.716);
      f.lerp(pose.eye,.782*(1-ease(.07,.79,u)));r=.367;iris=3.114;angle=.21;break;
    case 3:
      y+=lerp(-.161,.116);k+=lerp(.043,.154);h*=lerp(1.96,1.24);d*=lerp(.927,.771);r*=1.27;iris=3.776;
      lamp='pearl';angle=-.251;break;
    case 4:
      h*=lerp(.742,1.15);d*=lerp(.834,1.04);c.lerp(f,lerp(.831,.176));y+=lerp(-.217,.128);k+=lerp(.315,.027);r=.517;
      angle=.143;break;
    case 5:
      y+=lerp(.439,-.465);k+=lerp(.328,-.032);h*=lerp(1.78,.927);d*=lerp(1.04,.836);r*=1.188;
      lamp='pearl';angle=-.487;break;
    case 6:
      y+=lerp(.336,-.212);k+=lerp(.085,-.167);h*=lerp(.761,1.158);d*=lerp(.894,1.157);r*=1.072;
      lamp='honey';angle=.286;break;
    case 7:
      y+=lerp(-.253,-.61);k+=lerp(.229,-.104);h*=lerp(1.09,.713);d*=lerp(1.114,.915);r*=1.032;
      lamp='pearl';angle=.339;break;
    case 8:
      k=lerp(.617,.727);y=lerp(1.646,1.517);
      c.copy(H.brood.centre);shiftY=lerp(.006,.15);h*=lerp(.504,.873);d*=lerp(.73,1.08);f.copy(H.brood.centre);r=2.861;
      lamp='pearl';gain=.97;angle=.514;break;
    case 9:case 10:case 11:{
      const v=(frame-1491)/(1915-1491);
      y=mix(-3.716,-2.873,v);k=mix(.534,.517,v)+.316*Math.sin(pi*v);
      h=mix(2.322,3.664,v);d=mix(4.677,6.318,v);
      c.lerp(pose.nurse.eye,.646*(1-ease(0,.673,v)));f.lerp(pose.nurse.eye,lerp(.58,.51));
      shiftX=mix(.171,.128,v);shiftY=mix(-.093,-.049,v);angle=2.38;iris=3.32;r=.773;break
    }
    case 12:
      y=lerp(-2.613,-2.859);k=lerp(.663,.443);h=lerp(3.91,2.061);d=lerp(6.311,4.377);
      c.lerp(pose.nurse.eye,.29);shiftX=lerp(.117,.057);shiftY=-.041;
      f.copy(pose.nurse.eye);r=.87;iris=3.163;angle=2.47;break;
    case 13:
      y=lerp(.241,-.063);k=lerp(.288,.108);h=lerp(3.727,1.883);d=lerp(6.29,4.257);
      c.lerp(f,lerp(.042,.537));r=lerp(.78,.476);angle=-.363;break;
    case 14:
      y=lerp(-.081,-.236);k=lerp(.112,.355);h=lerp(1.114,.623);d=lerp(3.047,1.897);
      c.lerp(f,lerp(.799,1));r=.145;iris=3.32;angle=lerp(.453,.18);break;
    case 15:
      y=lerp(.044,-.134);k=lerp(1.175,1.535);h=lerp(8.25,12.468);d=lerp(12.63,19.89);
      c.lerp(H.brood.centre,lerp(.713,.082));r=1.91;angle=.347;break
   }
   c.addScaledVector(vec(Math.cos(y),0,-Math.sin(y)),h*shiftX)
    .addScaledVector(vec(-Math.sin(y)*Math.sin(k),Math.cos(k),-Math.cos(y)*Math.sin(k)),h*shiftY);
   const {eye,to,fov,focus}=QiBurrow.orbit({yaw:y,alt:k,field:h,dist:d,to:c,depth:f});
   H.view(eye,to,fov,{focus:focus+step,spread:r,lamp,gain,angle,iris});
 }
}
