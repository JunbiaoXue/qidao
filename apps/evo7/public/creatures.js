// The field guide and the map use the same animated illustrations.
// Each renderer faces right. One body length is about 40 logical pixels.
(function(root){
 const tau=Math.PI*2,ink='#061626',white='#f5fffc';
 const tint=['#c2f287','#9bd7ff','#dcbeff','#ffcf7f','#ffadb9','#8bffe3'];
 function dot(c,x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function oval(c,x,y,a,b,f,s=null,w=.9,rot=0){
  c.beginPath();c.ellipse(x,y,a,b,rot,0,tau);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
 }
 function shape(c,d,f,s=ink,w=1.2){
  const path=new Path2D(d);if(f){c.fillStyle=f;c.fill(path)}
  if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(path)}
 }
 function shade(c,a,b,h=10){
  const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,a);g.addColorStop(.8,b);g.addColorStop(1,b);return g
 }
 function eye(c,x,y,r=2.35){
  dot(c,x,y,r+.5,ink);dot(c,x,y,r,white);dot(c,x+.45,y+.2,r*.71,ink);dot(c,x+.78,y-.54,r*.23,white)
 }
 function pair(c,fn){for(const s of [-1,1]){c.save();c.scale(1,s);fn();c.restore()}}
 const models={
 ray(c,t,k){
  const flap=1+.21*Math.sin(t),f=Math.sin(t+.6)*6;
  shape(c,'M-3 0 Q-13 '+(-f)+' -25 '+f,null,ink,3);
  shape(c,'M-3 0 Q-13 '+(-f)+' -25 '+f,null,'#abffdc',1.35);
  pair(c,()=>{
   c.scale(1,flap);
   shape(c,'M13 0 C13 6 3 13 -8 18 Q-12 19 -10 14 Q-6 5 -13 1 L-5 -2Z',shade(c,'#a9ffdc','#228783',16),'#8bffda',1.2);
   for(let j=0;j<3;j++)shape(c,'M3 2 Q-2 6 '+(-7+j*3)+' '+(15-j*2),null,'#dbffe76b',.68);
   dot(c,-5,11,1.55,k);dot(c,-1,8,.87,white)
  });
  oval(c,1,0,12,6.9,shade(c,k,'#46b598'),'#cefde3');
  pair(c,()=>eye(c,8,3.25,2.2));
  shape(c,'M-6 0 Q0 -3 4 0 Q0 3 -6 0',white,null)
 },
 shark(c,t,k){
  const wiggle=5*Math.sin(t);
  c.save();c.translate(-11,0);c.rotate(.44*Math.sin(t));
  shape(c,'M4 -3 Q-1 -3 -12 -12 Q-10 -5 -7 0 Q-11 4 -12 11 Q-5 5 4 3Z','#ff7666','#ffc6a0');c.restore();
  pair(c,()=>shape(c,'M6 4 Q-1 10 -9 13 L-5 3Z','#ee6767','#ffb8a3'));
  shape(c,'M-14 -2 C-5 -9 6 -11 19 -1 L15 3 Q7 11 -5 6 L-14 2Z',shade(c,'#ffccb1','#c23e56'),'#ffc8be');
  shape(c,'M-10 '+wiggle*.18+' Q-1 -3 7 0 L-1 3Z',k,null);
  pair(c,()=>{
   eye(c,9,3.3,2.05);
   for(let j=0;j<3;j++)shape(c,'M'+(j*2)+' 4 l1 2',null,'#773447',1.2)
  });
  shape(c,'M11 1 L18 0 L14 4Z',ink,null);
  shape(c,'M12 1 L13 3 L14 1 L15 2 L16 1',white,null)
 },
 crab(c,t,k){
  pair(c,()=>{
   for(let j=0;j<3;j++){
    const x=5-j*5,f=Math.cos(t+2*j)*2.5;
    const path='M'+x+' 5 l-4 6 l'+(-4+f)+' 4';
    shape(c,path,null,ink,4.3);shape(c,path,null,'#ffbd6f',2.25)
   }
   c.translate(10,8);c.rotate(.13*Math.cos(t));
   shape(c,'M-5 -2 L0 2 L4 1',null,'#ffae58',5);
   shape(c,'M2 1 C1 -6 9 -5 12 -1 L6 0 L12 3 C7 8 2 6 2 1Z',shade(c,'#ffecae','#ef6b3b',6),'#ffdc83')
  });
  shape(c,'M-11 -5 L-6 -11 L5 -11 Q10 -9 10 -4 L10 5 Q9 10 5 11 L-6 11 L-11 6Z',shade(c,'#ffdb84','#c3552e'),'#ffcd84');
  shape(c,'M-8 0 L-4 -7 L4 -6 L6 0 L3 6 L-4 7Z','#b45731','#ffb566');
  shape(c,'M-5 0 L-1 -4 L3 0 L-1 4Z',k,null);
  pair(c,()=>eye(c,9,4,2.9))
 },
 shrimp(c,t,k){
  const f=4*Math.sin(t);
  pair(c,()=>{
   shape(c,'M8 1 Q21 4 23 '+(12+f),null,'#e3c8ff',1);
   for(let j=0;j<4;j++)shape(c,'M'+(6-j*3)+' 2 q'+(-3+Math.sin(t+j)*3)+' 6 -7 7',null,'#d1bbff',1.2)
  });
  c.save();c.translate(-13,4+f);c.rotate(-.6-.25*Math.sin(t));
  pair(c,()=>oval(c,-4,2,6,3.3,'#b099f0','#f0d5ff',.86,-.48));c.restore();
  for(let j=4;j>=0;j--){
   const x=1-j*3.6,y=(4+f)*(j/4)**2;
   oval(c,x,y,3.6,6-j*.62,shade(c,k,'#7241ae',6),'#3a2458',.85,-j*.12)
  }
  shape(c,'M-1 -5 Q6 -10 14 -3 L19 0 L12 1 Q7 8 -1 5Z',shade(c,'#f7d5ff','#9966d9'),'#f2caff');
  eye(c,9,-2,2.8);dot(c,4,2,1.65,white)
 },
 lion(c,t,k){
  c.save();c.translate(-9,0);c.rotate(Math.sin(t)*.35);
  shape(c,'M0 0 L-12 -10 Q-18 0 -12 10Z','#da5446','#ffc7a3');c.restore();
  pair(c,()=>{
   c.save();c.rotate(.12*Math.sin(t));
   shape(c,'M6 4 Q4 20 -14 17 L-6 5Z','#f47855','#ffc690');
   for(let j=0;j<5;j++)shape(c,'M'+(4-2*j)+' 4 L'+(2-4.6*j)+' '+(16+4*Math.cos(j*.8)),null,'#ffdea1',1);
   c.restore()
  });
  oval(c,0,0,14,8,shade(c,'#ff9947','#b43655',8),'#ffe3b4');
  for(let i=-9;i<=3;i+=5)shape(c,'M'+i+' -6 q5 5 0 12 l-2 -1 q3 -5 0 -10Z','#fff1c9',null);
  pair(c,()=>eye(c,9,3.8,2.3));dot(c,14,0,1.45,k)
 },
 bell(c,t,k){
  const pulse=Math.sin(t);
  for(let j=-2;j<=2;j++){
   const v=j*4,f=5*Math.sin(t+j);
   shape(c,'M0 '+v+' C-7 '+(v+f)+' -13 '+(v-f)+' '+(-19+Math.abs(j)*2)+' '+(v+f*.56),null,j%2?'#bbf7ff':'#65ccff',j%2?1.7:1.1);
   dot(c,-19+Math.abs(j)*2,v+f*.56,1,k)
  }
  c.scale(1+.1*pulse,1-.17*pulse);
  shape(c,'M-3 -13 C20 -14 20 14 -3 13 Q-8 9 -3 6 Q-8 3 -3 0 Q-8 -3 -3 -6 Q-8 -9 -3 -13Z',shade(c,'#d2faff','#3777ce',13),'#9cefff');
  for(let j=-1;j<=1;j++)shape(c,'M-2 '+(j*8)+' Q8 '+(j*7)+' 12 0',null,'#d6f9ff99',1);
  oval(c,3,0,5,6,k+'aa');dot(c,3,0,2.2,white);
  pair(c,()=>eye(c,8,4,1.9))
 }
 };
 const cache=new Map();
 function draw(c,model,phase,variant,size){
  const frame=(Math.floor(phase*16/tau)%16+16)%16;
  const key=model+':'+frame+':'+variant;
  let cv=cache.get(key);
  if(!cv){
   cv=document.createElement('canvas');cv.width=cv.height=132;
   const g=cv.getContext('2d');g.translate(66,66);g.scale(2.3,2.3);g.lineCap='round';g.lineJoin='round';
   (models[model]||models.ray)(g,frame*tau/16,tint[variant%6]);
   cache.set(key,cv)
  }
  c.drawImage(cv,-size/2,-size/2,size,size)
 }
 root.Creatures={draw};
})(window);
