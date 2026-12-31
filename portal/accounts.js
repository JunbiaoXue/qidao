'use strict';
const fs=require('node:fs'), path=require('node:path'),crypto=require('node:crypto');
const {DatabaseSync}=require('node:sqlite');
const scrypt=require('node:util').promisify(crypto.scrypt);
const admin=process.env.QIDAO_ADMIN||'admin';
if(!/^[a-z0-9_-]{3,32}$/.test(admin))throw Error('Invalid QIDAO_ADMIN');
const store=process.env.PORTAL_STORE||path.join(__dirname,'data');
process.umask(0o077);
fs.mkdirSync(store,{recursive:true,mode:0o700});
const db=new DatabaseSync(path.join(store,'accounts.db'));
db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT UNIQUE NOT NULL,salt TEXT NOT NULL,pass BLOB NOT NULL,role TEXT NOT NULL,disabled INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS sessions(digest TEXT PRIMARY KEY,uid INTEGER NOT NULL,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS invites(digest TEXT PRIMARY KEY,role TEXT NOT NULL,expires INTEGER NOT NULL);
CREATE UNIQUE INDEX IF NOT EXISTS owner ON users(role) WHERE role='admin';`);
const run=(sql,...p)=>db.prepare(sql).run(...p),one=(sql,...p)=>db.prepare(sql).get(...p);
const key=()=>crypto.randomBytes(32).toString('base64url');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const derive=(pass,salt)=>scrypt(pass,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024});
function cleanup(){
 run('DELETE FROM sessions WHERE expires<=?',Date.now());run('DELETE FROM invites WHERE expires<=?',Date.now());
}
function invite(role){
 cleanup();
 if(role==='admin'){
  if(one("SELECT 1 FROM users WHERE role='admin'"))throw Error('管理员已激活');
  run("DELETE FROM invites WHERE role='admin'");
 }
 const code=crypto.randomBytes(12).toString('hex'),ttl=role==='admin'?1800000:86400000;
 run('INSERT INTO invites VALUES(?,?,?)',hash(code),role,Date.now()+ttl);return code;
}
async function register(name,pw,code){
 const digest=hash(code),inv=one('SELECT role FROM invites WHERE digest=? AND expires>?',digest,Date.now());
 if(!inv || (inv.role==='admin')!==(name===admin))return;
 const salt=key(),pass=await derive(pw,salt);
 db.exec('BEGIN IMMEDIATE');
 try{
  if(!run('DELETE FROM invites WHERE digest=? AND expires>?',digest,Date.now()).changes||one('SELECT 1 FROM users WHERE name=?',name)){db.exec('ROLLBACK');return}
  const id=run('INSERT INTO users(name,salt,pass,role) VALUES(?,?,?,?)',name,salt,pass,inv.role).lastInsertRowid;
  db.exec('COMMIT');return id;
 }catch(e){db.exec('ROLLBACK');throw e}
}
async function login(name,pw){
 const u=one('SELECT * FROM users WHERE name=? AND disabled=0',name);
 const got=await derive(pw,u?.salt||key());
 if(u&&crypto.timingSafeEqual(got,u.pass))return u.id;
}
function logout(token){run('DELETE FROM sessions WHERE digest=?',hash(token))}
function start(id){
 const token=key();run('INSERT INTO sessions VALUES(?,?,?)',hash(token),id,Date.now()+7*86400000);return token;
}
function user(token){
 if(!token)return;
 return one('SELECT u.id,u.role,u.name FROM sessions s JOIN users u ON s.uid=u.id WHERE s.digest=? AND s.expires>? AND u.disabled=0',hash(token),Date.now());
}
if(require.main===module){
 const [action,name]=process.argv.slice(2);
 if(action==='bootstrap'){
  if(one("SELECT 1 FROM users WHERE role='admin'"))console.log('管理员已激活，请直接登录。');
  else console.log('管理员 '+admin+' 的一次性邀请码（30 分钟有效，重新领取会作废旧码）\n'+invite('admin'));
 }else if(action==='list')console.table(db.prepare('SELECT name,role,disabled FROM users').all());
 else if(action==='disable'&&name){
  const u=one("SELECT id FROM users WHERE name=? AND role='viewer'",name);
  if(!u)throw Error('未找到普通用户');
  run('UPDATE users SET disabled=1 WHERE id=?',u.id);run('DELETE FROM sessions WHERE uid=?',u.id);console.log('已停用');
 }else process.exitCode=1;
}else module.exports={user,register,login,logout,start,cleanup,invite};
