import {build} from 'esbuild'
import fs from 'node:fs'
fs.rmSync('web',{recursive:true,force:true})
fs.cpSync('public','web',{recursive:true})
const cfg={bundle:true,format:'esm',target:'es2022',logLevel:'warning'}
await build({...cfg,platform:'node',entryPoints:['app/ops.mjs'],outfile:'engine.mjs'})
await build({...cfg,stdin:{contents:"import React from 'react';import {createRoot} from 'react-dom/client';import App from './app/page.jsx';import './app/globals.css';createRoot(document.getElementById('root')).render(<App/>)",loader:'jsx',resolveDir:process.cwd()},external:['/*.woff2','/*.woff','https://*'],outfile:'web/store.js',minify:true,define:{'process.env.NODE_ENV':'"production"'}})
fs.writeFileSync('web/index.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>TokriQ · Household</title><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="/favicon.svg"><link rel="manifest" href="/manifest.webmanifest"><link rel="stylesheet" href="/store.css"><div id="root"></div><script>window.tqStandalone=true</script><script type="module" src="/store.js"></script></html>')

if(process.argv.includes('--pages')){
 const base='/TokriQ/live/'
 for(const path of ['store.js','store.css','index.html','manifest.webmanifest','sw.js','offline.html']){
 let text=fs.readFileSync('web/'+path,'utf8')
 text=text.replace('window.tqStandalone=true','window.tqStandalone=false')
 .replaceAll('"/api/live"','"https://tokriq-live.gardengnat32.chatgpt.site/api/live"')
 .replaceAll('"/#"','"'+base+'#"').replaceAll('"/?start=1"','"'+base+'?start=1"')
 .replaceAll('href="/"','href="'+base+'"').replaceAll('href:"/"','href:"'+base+'"')
 .replace(/(["'(])\/(?=(motion\/|outfit\.woff|manrope\.woff|store\.(js|css)|manifest\.webmanifest|sw\.js|192\.png|512\.png|offline\.html|labels\.html|favicon\.svg))/g,'$1'+base)
 .replaceAll('tq-active','tq-pages-active').replaceAll('tq-favs','tq-pages-favs')
 if(path==='manifest.webmanifest'){const object=JSON.parse(text);object.start_url=base;object.scope=base;text=JSON.stringify(object)}
 if(path==='sw.js')text=text.replace("openWindow('/')","openWindow('"+base+"')")
 if(path==='store.js'&&!text.includes('https://tokriq-live.gardengnat32.chatgpt.site/api/live'))throw Error('Missing Pages API origin')
 fs.writeFileSync('web/'+path,text)
 }
}
