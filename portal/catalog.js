'use strict';
// A deployment lists the installed services. Site settings may only change their
// public names, order and visibility, never sockets or application state.
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const nameOK=s=>typeof s==='string'&&s.trim()===s&&/^(?:\p{Script=Han}{1,8}|[A-Za-z0-9 ]{1,12})$/u.test(s);
function catalog(apps,store){
 const db=new DatabaseSync(path.join(store,'catalog.db'));
 db.exec(`PRAGMA busy_timeout=2000; PRAGMA synchronous=FULL;
  CREATE TABLE IF NOT EXISTS catalog(id INTEGER PRIMARY KEY,revision INTEGER NOT NULL,data TEXT NOT NULL);
  INSERT OR IGNORE INTO catalog VALUES(1,0,'[]');`);
 const read=db.prepare('SELECT revision,data FROM catalog WHERE id=1');
 const change=db.prepare('UPDATE catalog SET revision=revision+1,data=? WHERE id=1 AND revision=?');
 const installed=new Map(apps.map(a=>[a.id,a]));
 if(installed.size!==apps.length)throw Error('Repeated app id');
 function check(values){
  if(!Array.isArray(values)||values.length!==installed.size)return false;
  const ids=new Set(),names=new Set();
  for(const a of values){
   if(!a||!installed.has(a.id)||!nameOK(a.name)||typeof a.hidden!=='boolean')return false;
   ids.add(a.id);names.add(a.name.toLowerCase().replace(/ +/g,' '))
  }
  return ids.size===installed.size&&names.size===ids.size
 }
 function get(){
  const row=read.get(),values=[],remaining=new Map(installed);
  for(const a of JSON.parse(row.data))if(remaining.delete(a.id))values.push(a);
  // An installation may add a world after somebody has already used its
  // default name. Keep the existing choice and give only the newcomer a
  // unique, editable name. Installing a service must not break sign-in.
  const used=new Set(values.map(v=>v.name.toLowerCase().replace(/ +/g,' ')));
  for(const {id,name:base,hidden} of remaining.values()){
   let name=base,n=1;
   while(used.has(name.toLowerCase().replace(/ +/g,' '))){
    const suffix=String(++n);
    name=/^\p{Script=Han}/u.test(base)
     ?Array.from(base).slice(0,8-suffix.length).join('')+suffix.replace(/\d/g,d=>'零一二三四五六七八九'[d])
     :base.slice(0,12-suffix.length).trim() + suffix;
   }
   used.add(name.toLowerCase().replace(/ +/g,' '));
   values.push({id,name,hidden:!!hidden});
  }
  if(!check(values))throw Error('Invalid app preferences');
  const all=values.map(({id,name,hidden})=>{
   const {label,description,name:defaultName}=installed.get(id);
   return {id,name,label,description,hidden,defaultName}
  });
  const visible=all.filter(a=>!a.hidden).map(({id,name,label,description})=>({id,name,label,description}));
  return {revision:row.revision,apps:all,visible,names:Object.fromEntries(all.map(a=>[a.id,a.name]))}
 }
 function update(input){
  if(!input||!Number.isSafeInteger(input.revision)||input.revision<0||!check(input.apps))return 400;
  const values=input.apps.map(({id,name,hidden})=>({id,name,hidden}));
  return change.run(JSON.stringify(values),input.revision).changes===1?200:409
 }
 function managed(){const {revision,apps}=get();return {revision,apps}}
 function listing(){const {revision,visible:apps}=get();return {revision,apps}}
 function filter(data){
  const {revision,apps}=listing(),ids=new Set(apps.map(a=>a.id));
  const rows=new Map(data.worlds.map(w=>[w.id,w]));
  const keep=c=>Object.fromEntries(Object.entries(c||{}).filter(([id])=>ids.has(id)));
  const previous=data.previous?{...data.previous,cursors:keep(data.previous.cursors)}:null;
  return {...data,revision,apps,previous,cursors:keep(data.cursors),worlds:apps.map(a=>rows.get(a.id)).filter(Boolean),feed:data.feed.filter(e=>ids.has(e.app))}
 }
 return {get,update,listing,managed,filter}
}
module.exports={catalog};
