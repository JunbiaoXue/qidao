// Build against the copy of three already pinned by 游光. No network/CDN at runtime.
import {createRequire} from 'node:module';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const at=url=>fileURLToPath(new URL(url,import.meta.url));
const from=at('../../apps/tide/');
const require=createRequire(from+'package.json');
const {build}=require('esbuild');
const license=await readFile(from+'node_modules/three/LICENSE','utf8');
const result=await build({
  entryPoints:[at('./index.js')],bundle:true,format:'iife',platform:'browser',target:'es2021',
  minify:true,legalComments:'none',write:false,nodePaths:[from+'node_modules'],
  banner:{js:'/*! three.js\n'+license.trim()+'\n*/'}
});
// Trim the library shader templates' incidental trailing whitespace.
const packed=Buffer.from(result.outputFiles[0].text.replace(/[ \t]+$/gm,''));
const file=at('../../portal/headland.js');
if(process.argv.includes('--check')){
  const old=await readFile(file);
  if(!old.equals(packed))throw Error('Rebuild the headland first');
}else await writeFile(file,packed);
console.log('灯塔岬 · '+Math.round(packed.length/1024)+' KiB');
