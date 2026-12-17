import {build} from 'esbuild'
import {products} from './core.mjs'
import fs from 'node:fs'
fs.mkdirSync('public',{recursive:true})
fs.writeFileSync('catalog.json',JSON.stringify(products))
for(const path of ['index.html','style.css','logo.svg','app.webmanifest']) fs.copyFileSync(path,'public/'+path)
fs.writeFileSync('public/sw.js',fs.readFileSync('sw.js','utf8').replace('REVISION',process.env.GITHUB_SHA||Date.now().toString()))
await build({entryPoints:['app.jsx'],bundle:true,minify:true,format:'esm',outfile:'public/bundle.js',external:['https://*'],define:{'process.env.NODE_ENV':'"production"'}})

// CI for the pitch demo also publishes the full pilot at /TokriQ/live/.
if(fs.existsSync('household-source.tar.gz')){
 const {execFileSync}=await import('node:child_process')
 const {tmpdir}=await import('node:os')
 const {join}=await import('node:path')
 const cwd=fs.mkdtempSync(join(tmpdir(),'tokriq-'))
 try{
 execFileSync('tar',['-xzf','household-source.tar.gz','-C',cwd])
 fs.copyFileSync('bundle-household.mjs',join(cwd,'build.mjs'))
 for(const f of ['twin.mjs','pulse.jsx','embeddings.mjs'])fs.copyFileSync(f,join(cwd,'app',f))
 for(const args of [['ci','--no-audit','--ignore-scripts'],['audit','--omit=dev','--audit-level=high']])execFileSync('npm',args,{cwd,stdio:'inherit'})
 for(const entry of fs.readdirSync(cwd).filter(x=>/^check.*\.mjs$/.test(x)))execFileSync('node',[entry],{cwd,stdio:'inherit'})
 execFileSync('node',['build.mjs','--pages'],{cwd,stdio:'inherit'})
 fs.cpSync(join(cwd,'web'),'public/live',{recursive:true})
 }finally{fs.rmSync(cwd,{force:true,recursive:true})}
}
