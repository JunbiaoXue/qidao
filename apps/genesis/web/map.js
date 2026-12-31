'use strict';
// Pure surface rasterizer shared by the live canvas and the portal thumbnail.
const OceanMap=(()=>{
  const palettes={
    temp:{col:4,max:5,scale:1000,title:'相对温度',stops:[0x122a57,0x337fe2,0x35cfcb,0xd1dc79,0xff955e,0xe64359]},
    water:{col:3,max:1.2,scale:1e6,title:'水量',stops:[0x342d34,0x7a644e,0x696c68,0x297194,0x1c9aca,0x8cecdc]},
    ad:{col:0,max:8,scale:1,title:'A–D 库存',stops:[0x0b192c,0x225985,0x28b6d0,0x9cfcce,0xffeda4]},
    c:{col:1,max:12,scale:1,title:'C 库存',stops:[0x0a182b,0x353875,0x8b57bd,0xec87cd,0xffebbd]},
    b:{col:2,max:3,scale:1,title:'B★ 库存',stops:[0x0c1e30,0xc57235,0xffbc4e,0xffff9c]}
  };
  const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(x,hi));
  const rgb=x=>[x>>16,(x>>8)&255,x&255];
  function ramp(stops,t) {
    const u=clamp(t)*(stops.length-1),j=Math.min(stops.length-2,Math.floor(u));
    const a=rgb(stops[j]),b=rgb(stops[j+1]);
    return a.map((v,k)=>v+(b[k]-v)*(u-j));
  }
  function sun(i,tick) {
    const t=10*Math.floor(Math.max(tick-1,0)/10);
    const lat=((i>>7)-63.5)/63.5;
    const phase=2*Math.PI*((t%1200)/1200+(i%128)/128);
    const season=Math.sin(2*Math.PI*Math.floor(t/100)*100/120000);
    return Math.max(0,Math.sin(phase))*(1-.55*lat*lat)*(1+lat*season*.15);
  }
  function image(atlas,grid,tick,layer,night) {
    const {height:h,terrain:t}=atlas;
    const out=new Uint8ClampedArray(16384*4);
    const p=palettes[layer];
    for(let i=0;i<t.length;i++) {
      const x=i%128,y=i>>7,n=y===0?i:i-128,s=y===127?i:i+128,w=x===0?i+127:i-1,e=x===127?i-127:i+1;
      const dh=(h[e]-h[w])*.65+(h[s]-h[n])*.8;
      const shade=clamp(dh/(t[i]===0?8300:t[i]===1?4100:880),-.25,.25);
      let col;
      if(!p){
        const light=night?sun(i,tick):.71;
        const base=t[i]===0?ramp([0x133458,0x155389,0x197a9f],(h[i]+9200)/9000):
          t[i]===1?ramp([0x17667e,0x178e9f,0x4dbdb2],(h[i]+3600)/3600):
          t[i]===2?ramp([0x74cbb3,0xc8d7a5,0xdcc38a],(h[i]-22)/222):
          ramp([0x6f9770,0x436f55,0x849258,0xc0ab79,0xf4ddaf],(h[i]-244)/1020);
        const k=(.55+.55*Math.pow(light,.6))*(1+shade);
        const sea=t[i]===0 && (t[e]===1||t[w]===1||t[s]===1||t[n]===1);
        col=[base[0]*k*(.78+.34*light)+2,base[1]*k+3+(sea?7:0),base[2]*(.17+.86*k)+7+(sea?7:0)];
      }else{
        const v=grid[i][p.col]/(p.scale*p.max);
        col=ramp(p.stops,v);
        if(v===0 && t[i]>=2 && p.col<3)col=t[i]===3?[35,47,52]:[38,62,66];
      }
      out[i*4]=col[0];out[i*4+1]=col[1];out[i*4+2]=col[2];out[i*4+3]=255;
    }
    return out;
  }
  return {image,palettes,clamp,sun};
})();
if(typeof module!=='undefined')module.exports=OceanMap;
