import {build} from 'esbuild'
import {products} from './core.mjs'
import fs from 'node:fs'
fs.mkdirSync('public',{recursive:true})
fs.writeFileSync('catalog.json',JSON.stringify(products))
for(const path of ['index.html','style.css','logo.svg','app.webmanifest']) fs.copyFileSync(path,'public/'+path)
fs.writeFileSync('public/sw.js',fs.readFileSync('sw.js','utf8').replace('REVISION',process.env.GITHUB_SHA||Date.now().toString()))
await build({entryPoints:['app.jsx'],bundle:true,minify:true,format:'esm',outfile:'public/bundle.js',external:['https://*'],define:{'process.env.NODE_ENV':'"production"'}})
