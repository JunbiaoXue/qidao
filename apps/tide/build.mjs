import {build} from 'esbuild'
import {copyFileSync} from 'node:fs'
await build({entryPoints:['src/server.ts'],bundle:true,platform:'node',target:'node22',outfile:'server.mjs',format:'esm',external:['bufferutil','utf-8-validate'],banner:{js:"import {createRequire} from 'node:module';const require=createRequire(import.meta.url);"}})
await build({entryPoints:['src/aquarium.ts'],bundle:true,minify:true,legalComments:'eof',platform:'browser',target:'es2021',outfile:'web/app.js',format:'iife'})
copyFileSync('node_modules/three/LICENSE','LICENSE-three.txt')
