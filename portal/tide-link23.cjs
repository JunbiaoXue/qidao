'use strict';

// Only patch the known Tide UI. On a changed build keep the upstream app intact.
// The query is read by the client, never interpolated into the script.
const stream = 'function dm(){if(document.hidden)return;let n=new EventSource("./live")';
const ready = 'mn.classList.add("ready"),kt()),Fi.push(s,performance.now())';
const markers = [stream, ready, 'function Yh(n){let e=[...n.young,...n.archive||[]]',
  'yt.open(!0),hs.openAlbum(cm)', 'yt.open(!0),hs.tab(!0)', 'yt.water?.life',
  'Me=Ze("lifeEvents")', 'Me.replaceChildren(...[...J].reverse().map('];

// First ready frame only. Returning from another tab or reconnecting must not
// take the user back to the requested family after they have navigated away.
const hook = String.raw`
let qidaoNest23Done=false;
function qidaoNest23(){
  if(qidaoNest23Done)return;
  qidaoNest23Done=true;
  try{
    const ids=new URLSearchParams(location.search).getAll("nest");
    if(ids.length!==1||!/^[1-9][0-9]{0,15}$/.test(ids[0]))return;
    const id=Number(ids[0]),life=yt.water?.life;
    if(!Number.isSafeInteger(id)||!life)return;
    // openAlbum itself defaults to the newest family for a missing ID.
    if(Yh(life).some(row=>row.id===id)){
      yt.open(true);
      hs.openAlbum(id);
      return;
    }
    const index=[...(life.events||[])].reverse().findIndex(row=>row.nest===id);
    if(index<0){
      Dt("当前相册和日记中没有第 "+id+" 窝的记录。",5200);
      return;
    }
    yt.open(true);
    hs.tab(true);
    const row=ue("lifeEvents").children[index];
    if(row){
      row.style.outline="2px solid #80f5ec";
      row.scrollIntoView({block:"center"});
    }
    Dt("第 "+id+" 窝仅保留了繁育日记。",4200);
  }catch{Dt("暂时无法打开这窝鱼的记录。",4200)}
}
`;
module.exports=function(id,resource,source){
  if(id!=='tide'||resource!=='/app.js'||typeof source!=='string')return source;
  if(!markers.every(part=>source.includes(part))||source.includes('qidaoNest23'))return source;
  return source.replace(stream,()=>hook+stream)
    .replace(ready,()=>ready.replace('kt()', 'kt(),qidaoNest23()'));
};
