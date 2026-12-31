'use strict';
// Private portal state is kept apart from the catalog, account store and simulation files.
const {DatabaseSync}=require('node:sqlite');
const path=require('node:path');
const isId=n=>Number.isSafeInteger(n)&&n>0;
function subject(e){
 if(e.app==='tree'&&isId(e.branch))return 'branch:'+e.branch
 if(e.app==='tide'&&Number.isSafeInteger(e.fish)&&e.fish!==0)return 'fish:'+e.fish
 if(e.app==='ants'&&isId(e.ant))return 'ant:'+e.ant;
 if(e.app==='tide'&&isId(e.nest))return 'nest:'+e.nest;
 return 'main'
}
function createPersonal(dir){
 const db=new DatabaseSync(path.join(dir,'personal.db'));
 db.exec(`PRAGMA busy_timeout=2000;
 CREATE TABLE IF NOT EXISTS settings(uid INTEGER PRIMARY KEY,mode TEXT NOT NULL DEFAULT 'letter',last TEXT);
 CREATE TABLE IF NOT EXISTS follows(uid INTEGER NOT NULL,app TEXT NOT NULL,target TEXT NOT NULL,PRIMARY KEY(uid,app,target));
 CREATE TABLE IF NOT EXISTS reads(uid INTEGER NOT NULL,seq INTEGER NOT NULL,PRIMARY KEY(uid,seq));
 CREATE TABLE IF NOT EXISTS observations(uid INTEGER NOT NULL,app TEXT NOT NULL,cursor TEXT NOT NULL,PRIMARY KEY(uid,app));`);
 const sql=s=>db.prepare(s);
 const prefs=sql('SELECT mode,last FROM settings WHERE uid=?');
 const mode=sql('INSERT INTO settings(uid,mode) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET mode=excluded.mode');
 const resume=sql('INSERT INTO settings(uid,last) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET last=excluded.last');
 const record=sql('INSERT OR REPLACE INTO observations VALUES(?,?,?)');
 const recent=sql('SELECT app,cursor FROM observations WHERE uid=?');
 const seen=sql('SELECT seq FROM reads WHERE uid=? ORDER BY seq DESC');
 const mark=sql('INSERT OR IGNORE INTO reads VALUES(?,?)');
 const prune=sql('DELETE FROM reads WHERE uid=? AND seq NOT IN (SELECT value FROM json_each(?))');
 const follows=sql('SELECT app,target FROM follows WHERE uid=? ORDER BY rowid DESC');
 const follow=sql('INSERT OR IGNORE INTO follows VALUES(?,?,?)');
 const unfollow=sql('DELETE FROM follows WHERE uid=? AND app=? AND target=?');
 const marked=sql('SELECT 1 FROM follows WHERE uid=? AND app=? AND target=?');
 function get(uid,data){
  const {mode='letter',last}=prefs.get(uid)||{};
  const visible=new Set(data.apps.map(a=>a.id)),keep=r=>visible.has(r.app);
  const item=last&&JSON.parse(last),available=new Set(data.feed.map(e=>e.seq));
  const read=seen.all(uid).map(r=>r.seq).filter(n=>available.has(n));
  const following=follows.all(uid).filter(keep);
  const observed=Object.fromEntries(recent.all(uid).filter(keep).map(r=>[r.app,JSON.parse(r.cursor)]));
  return {mode,read,following,last:item&&keep(item)?item:null,observed}
 }
 function apply(uid,input,data){
  if(!input||typeof input!=='object'||Array.isArray(input))return false;
  const {op,app,target,seq,on}=input;
  if(op==='mode'){
   if(!['letter','roam'].includes(input.mode))return false;
   mode.run(uid,input.mode);return true
  }
  const entry=isId(seq)&&data.feed.find(e=>e.seq===seq);
  if(op==='read'){
   if(!entry)return false;
   mark.run(uid,seq);
   // Prune only archived notes. Hidden applications may reappear later.
   if(data.retained?.length)prune.run(uid,JSON.stringify(data.retained));
   return true
  }
  if(!data.apps.some(a=>a.id===app)||typeof target!=='string'||target.length>60)return false;
  if(!data.verified&&target!=='main'&&!data.feed.some(e=>e.app===app&&e.target===target)&&!marked.get(uid,app,target))return false;
  if(op==='follow'){
   if(typeof on!=='boolean')return false;
   (on?follow:unfollow).run(uid,app,target);return true
  }
  if(op==='resume'){
   if(seq!==undefined&&(!entry||entry.app!==app||entry.target!==target))return false;
   const last={app,target};if(entry)last.seq=seq;
   db.exec('BEGIN');
   try{
    resume.run(uid,JSON.stringify(last));
    if(data.cursors[app])record.run(uid,app,JSON.stringify(data.cursors[app]));
    db.exec('COMMIT')
   }catch(e){db.exec('ROLLBACK');throw e}
   return true
  }
  return false
 }
 return {get,apply,mode:uid=>prefs.get(uid)?.mode||'letter',close:()=>db.close()}
}
module.exports={createPersonal,subject};
