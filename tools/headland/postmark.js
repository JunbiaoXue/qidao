/* A compact, read-only bookmark. Only a viewing time and a camera pose
 * belong in the link, never an account, application seed or audio setting.
 * A time on its own is the default framing of the given location. */
const round=(v,scale)=>Math.round(v*scale)/scale;
export function mark(t,{yaw=0,rise=0,zoom=1}={}){
  const sec=round(t,1000);
  const a=round(yaw,1e5),b=round(rise,1e5),c=round(zoom,1e4);
  return !a&&!b&&c===1?String(sec):[sec,a,b,c].join(',')
}
export function decode(s){
  if(typeof s!=='string'||s.length>66||!s.length)return null;
  const fields=s.split(',');
  if(fields.length!==1&&fields.length!==4)return null;
  if(!fields.every(v=>/^-?\d{1,8}(?:\.\d{1,6})?$/.test(v)))return null;
  const [clock,yaw=0,rise=0,zoom=1]=fields.map(Number);
  if(clock<0||clock>31536000||Math.abs(yaw)>3.142||Math.abs(rise)>3||zoom<.78||zoom>3.5)return null;
  return {clock,yaw,rise,zoom}
}
