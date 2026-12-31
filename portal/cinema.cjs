'use strict';
// The film and the contact sheet are illustrations. They never include
// an account or a photograph from the shared island.
const fs=require('node:fs'),path=require('node:path');
const {pipeline}=require('node:stream/promises');
const assets=new Map([['/coast.mp4','video/mp4'],['/coast.webp','image/webp'],['/coast-night.webp','image/webp'],['/stills.webp','image/webp']]);
// The independent headland soundscape contains no application material.
assets.set('/cape.mp3','audio/mpeg');
assets.set('/desk.mp3','audio/mpeg');
// These are stills of the scale models, served on demand. A plate can
// include more than one object, for instance on the open spread.
const tabletop=new Map();
for(const [station,lens,,,others=[]] of require('./desk-album.json')){
  const route='/desk'+(lens==='desk'?'':'-'+lens)+'.webp';
  assets.set(route,'image/webp');
  const subjects=[...others];
  if(!['post','desk','window'].includes(station))subjects.push(station);
  tabletop.set(route,subjects)
}
const colony=new Map([['/burrow.mp4','video/mp4'],['/burrow.webp','image/webp'],
  ['/burrow-reel.webp','image/webp'],['/burrow-home.webp','image/webp']]);
for(const [route,type] of colony)assets.set(route,type);
const cast=['ants','fungi','tree','flybrain','ciliate','tide','firefly'];
const owns=route=>assets.has(route);
const available=apps=>cast.every(id=>apps.some(a=>a.id===id));

// Exactly one contiguous range. This includes the two-byte Safari probe,
// a suffix read of a movie index and requests open-ended on the right.
function range(header,n){
  const m=typeof header==='string'&&/^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if(!m||!n||!m[1]&&!m[2])return null;
  const start=m[1]?Number(m[1]):Math.max(0,n-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(n-1,Number(m[2])):n-1;
  return start<=end&&start>=0&&start<n?{start,end}:null
}
async function send(route,req,res,apps,reject){
  if(!owns(route))return reject(404);
  if(tabletop.has(route)){
    if(!tabletop.get(route).every(id=>apps.some(a=>a.id===id)))return reject(404)
  }else if(colony.has(route)){
    if(!apps.some(a=>a.id==='ants'))return reject(404)
  }else if(route!=='/cape.mp3'&&route!=='/desk.mp3'&&!available(apps))return reject(404);
  if(req.method!=='GET'&&req.method!=='HEAD')return reject(405);
  let file;
  try{
    file=await fs.promises.open(path.join(__dirname,route.slice(1)),'r');
    const stat=await file.stat(),bytes=stat.size;
    if(!stat.isFile()||bytes<=0)return reject(404);
    const tag='"coast-'+bytes.toString(36)+'-'+stat.mtimeMs.toString(36)+'"';
    const headers={'Content-Type':assets.get(route),'Accept-Ranges':'bytes','ETag':tag,
      'Cross-Origin-Resource-Policy':'same-origin','Content-Length':bytes};
    const head=req.method==='HEAD',field=req.headers.range,ifRange=req.headers['if-range'];
    let section;
    if(!head&&field!=null&&(ifRange==null||ifRange===tag)){
      section=range(field,bytes);
      if(!section){
        res.writeHead(416,{...headers,'Content-Range':'bytes */'+bytes,'Content-Length':0});
        return res.end()
      }
      headers['Content-Range']='bytes '+section.start+'-'+section.end+'/'+bytes;
      headers['Content-Length']=section.end-section.start+1
    }
    if(res.destroyed)return;
    res.writeHead(section?206:200,headers);
    if(head)return res.end();
    await pipeline(file.createReadStream(section||{}),res)
  }catch(err){
    if(!res.headersSent&&!res.destroyed)return reject(err.code==='ENOENT'?404:503);
    if(!res.destroyed)res.destroy()
  }finally{if(file)await file.close().catch(()=>{})}
}
module.exports={send,available,owns,range};
