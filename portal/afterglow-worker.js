'use strict';
importScripts('/apps/firefly/swarm.js','/afterglow.js');
self.onmessage=e=>{
  const {rows,seed}=e.data;
  try{
    const replay=QiAfterglow.build(QiSwarm,seed,rows);
    self.postMessage(replay,replay.error?[]:[replay.phase.buffer,replay.lights.buffer])
  }catch{self.postMessage({error:'model'})}
};
