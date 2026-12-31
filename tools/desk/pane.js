import {T,vec,abs,max,min,clip} from './lathe.js';

// The pictures drawn in condensation belong to this piece of glass. The
// ray test is shared with the post-process, so they stay there when the
// camera moves and when a high-resolution exposure is made in tiles.
export const paneDepth=-45.723;
const bounds=[-53,7,53,120],size=1024;
export function sash(){
  const pad=document.createElement('canvas');
  pad.width=pad.height=size;
  const ink=pad.getContext('2d',{alpha:false});
  const tex=new T.CanvasTexture(pad);tex.generateMipmaps=true;
  const [x0,y0,x1,y1]=bounds;
  ink.scale(size/(x1-x0),size/(y1-y0));ink.translate(-x0,-y0);
  ink.lineCap=ink.lineJoin='round';
  function clear(){
    ink.fillStyle='#000';ink.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2);
    tex.needsUpdate=true
  }
  clear();
  function mark(a,b,r=1){
    ink.save();ink.globalCompositeOperation='lighten';
    const layer=(radius,color)=>{
      ink.lineWidth=radius;ink.strokeStyle=color;
      ink.beginPath();ink.moveTo(a.x,a.y);ink.lineTo(b.x,b.y);ink.stroke()
    };
    const width=max(.36,min(3.916,r));
    layer(width*1.269,'#181818');layer(width*1.099,'#464646');
    layer(width,'#efefef');layer(width*.868,'#fff');
    ink.restore();
    tex.needsUpdate=true
  }
  const plane=new T.Plane(vec(0,0,1),-paneDepth),pointer=new T.Raycaster();
  const cast=(camera,x,y)=>{
    pointer.setFromCamera({x:2*x-1,y:1-2*y},camera);
    const p=pointer.ray.intersectPlane(plane,vec());
    if(p&&(abs(p.x)>49.73||p.y<8.67||p.y>117.98||abs(p.x)<1.851||abs(p.y-63.07)<1.764))return null;
    return p
  };
  const u={glassAt:{value:paneDepth},wipe:{value:tex},veil:{value:0},drizzle:{value:0},
    glassTick:{value:0},paneLight:{value:0},paneNight:{value:0},
    filmView:{value:new T.Vector4()},basisRoom:{value:new T.Matrix4()}};
  function step(t,rain,night,lamp,amount=0){
    u.glassTick.value=t;u.drizzle.value=rain;u.paneNight.value=night;
    u.paneLight.value=lamp;u.veil.value=clip(amount,0,1)
  }
  function film(camera){
    const p=camera.projectionMatrix.elements;
    u.filmView.value.set(1/p[0],1/p[5],p[8],p[9]);
    u.basisRoom.value.copy(camera.matrixWorld)
  }
  return {uniforms:u,step,film,clear,cast,mark,destroy:()=>tex.dispose()}
}
