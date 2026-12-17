import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
import {randomUUID,timingSafeEqual} from 'node:crypto'
import pg from 'pg'
import {createClient} from 'redis'
import {WebSocketServer} from 'ws'
import {OAuth2Client} from 'google-auth-library'
import {handle,openRoom,seal,guard,digest,syncSchedules} from './engine.mjs'
import {backup} from './snapshot.mjs'
const {APP_ORIGIN,GOOGLE_CLIENT_ID,VAULT_KEY,REDIS_URL,DATABASE_URL,PORT=8080,METRICS_TOKEN}=process.env
const origin=APP_ORIGIN||process.env.RENDER_EXTERNAL_URL
if(!origin||new URL(origin).origin!==origin||(!origin.startsWith('https://')&&!/^http:\/\/(localhost|127\.0\.0\.1):/.test(origin))||!REDIS_URL||!DATABASE_URL||!(VAULT_KEY?.length>=32))throw Error('Check origin, database, cache and vault configuration')
export const db=new pg.Pool({connectionString:DATABASE_URL,max:8,connectionTimeoutMillis:5000,statement_timeout:8000})
db.on('error',()=>console.error('PostgreSQL connection error'))
export const cache=createClient({url:REDIS_URL,disableOfflineQueue:true})
cache.on('error',()=>console.error('Redis connection error'))
await cache.connect()
await db.query(`CREATE TABLE IF NOT EXISTS rooms(id text primary key,rev integer NOT NULL,data text NOT NULL);
CREATE TABLE IF NOT EXISTS request_limits(bucket text primary key,"window" bigint NOT NULL,hits integer NOT NULL);
CREATE TABLE IF NOT EXISTS snapshots(room text,slot integer,stamp bigint,data text,primary key(room,slot));
CREATE TABLE IF NOT EXISTS identities(subject text primary key,room text unique references rooms(id));`)
const subscriber=cache.duplicate()
subscriber.on('error',()=>console.error('Subscription unavailable'))
await subscriber.connect()
const wss=new WebSocketServer({noServer:true,maxPayload:2000})
const metrics={requests:0,errors:0,rejected:0,cacheHits:0,totalMs:0,backupAt:null,backupErrors:0}
await subscriber.subscribe('tq:update',id=>{for(const ws of wss.clients)if(ws.room===id&&ws.readyState===1)ws.send('changed')})
async function readRoom(id){
 // Authoritative revisions prevent a stale cache entry from authorizing a revoked role.
 const rev=(await db.query('SELECT rev FROM rooms WHERE id=$1',[id])).rows[0]?.rev
 if(!rev)return null
 const key='tq:room:'+id+':'+rev
 const data=await cache.get(key).catch(()=>null)
 if(data){metrics.cacheHits++;return {rev,id,data}}
 const row=(await db.query('SELECT * FROM rooms WHERE id=$1',[id])).rows[0]
 if(row)await cache.set('tq:room:'+id+':'+row.rev,row.data,{EX:90}).catch(()=>{})
 return row
}
const DB={prepare(sql){
 let i=0
 const query=sql.replaceAll('?',()=>'$'+(++i)).replace(/\bwindow\b/g,'"window"').replace('WHEN "window"','WHEN request_limits."window"').replace("THEN hits+","THEN request_limits.hits+")
 return {bind(...args){
 const run=async()=>{
 if(sql==='SELECT * FROM rooms WHERE id=?')return {rows:[await readRoom(args[0])]}
 const result=await db.query(query,args)
 if(sql.startsWith('UPDATE rooms')&&result.rowCount)await cache.publish('tq:update',args[2]).catch(()=>{})
 return result
 }
 return {first:async()=>(await run()).rows[0],run:async()=>({meta:{changes:(await run()).rowCount}})}
 }}
}}
const env={DB,VAULT_KEY,store:'PostgreSQL',ws:true,google:!!GOOGLE_CLIENT_ID}
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.webmanifest':'application/manifest+json'}
async function authorize(a,agent,owner=false){
 if(!a||typeof a.idRoom!=='string'||typeof a.token!=='string')return
 const row=await readRoom(a.idRoom)
 if(!row)return
 const s=await openRoom(row.data,a.idRoom,VAULT_KEY)
 const r=Object.keys(s.keys).find(x=>s.keys[x]===a.token)
 if(!r||(owner&&r!=='Customer')||await guard(s,r,{type:'read',session:a.session},agent))return
 return s
}
const google=new OAuth2Client(GOOGLE_CLIENT_ID)
async function signIn(a,agent){
 if(!GOOGLE_CLIENT_ID||typeof a.nonce!=='string'||!a.credential||await cache.getDel('tq:nonce:'+a.nonce)!=='1')return
 const ticket=await google.verifyIdToken({idToken:a.credential,audience:GOOGLE_CLIENT_ID})
 const claims=ticket.getPayload()
 if(!claims?.sub||!claims.email_verified||claims.nonce!==a.nonce)return
 const subject=await digest('google:'+claims.sub)
 let linked=(await db.query('SELECT room FROM identities WHERE subject=$1',[subject])).rows[0]
 if(!linked){
 if(!await authorize(a,agent,true))return
 linked=(await db.query('INSERT INTO identities VALUES($1,$2) ON CONFLICT DO NOTHING RETURNING room',[subject,a.idRoom])).rows[0]
 }
 if(!linked)return
 const row=await readRoom(linked.room)
 const room=await openRoom(row.data,linked.room,VAULT_KEY)
 return {id:linked.room,token:room.keys.Customer}
}
const ipOf=req=>process.env.TRUST_PROXY==='1'?String(req.headers['x-forwarded-for']||'').split(',').at(-1).trim()||req.socket.remoteAddress:req.socket.remoteAddress
async function allowed(req){
 const key='tq:gate:'+await digest(ipOf(req))+':'+Math.floor(Date.now()/60000)
 const [n]=await cache.multi().incr(key).expire(key,90).exec()
 return n<=40
}
const docs={openapi:'3.0.3',info:{title:'TokriQ household API',version:'1.0'},paths:{
 '/health':{get:{summary:'Check database and cache',responses:{200:{description:'Ready'},503:{description:'Service unavailable'}}}},
 '/api/live':{post:{summary:'Create, read or update a room',description:'Send type=create to start. For other commands supply idRoom, role token and current rev. Protected roles also require a session. Never include tokens in URLs.',requestBody:{required:true,content:{'application/json':{schema:{type:'object',required:['type'],properties:{type:{type:'string',example:'create'},idRoom:{type:'string'},token:{type:'string',format:'password'},session:{type:'string',format:'password'},rev:{type:'integer'},cart:{type:'object',additionalProperties:{type:'integer'}}}}}}},responses:{200:{description:'Role-filtered state or command result'},400:{description:'Invalid command'},401:{description:'Locked role'},403:{description:'Invalid invitation'},409:{description:'Revision conflict'},429:{description:'Rate limit'}}}}
}}
export const server=createServer(async(req,res)=>{
 const now=performance.now()
 res.on('finish',()=>{metrics.requests++;metrics.totalMs+=Math.round(performance.now()-now);if(res.statusCode>=500)metrics.errors++;else if(res.statusCode>=400)metrics.rejected++})
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Cache-Control','no-store');res.setHeader('X-Frame-Options','DENY')
 const send=(code,obj)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
 try{
 const path=new URL(req.url,origin).pathname
 if(req.method==='GET'){
 if(path==='/health'){await db.query('SELECT 1');await cache.ping();return send(200,{ready:true})}
 if(path==='/metrics'){
 const value=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Bearer '+METRICS_TOKEN)
 if(!METRICS_TOKEN||value.length!==expected.length||!timingSafeEqual(value,expected))return send(403,{})
 return send(200,{...metrics,sockets:wss.clients.size})}
 if(path==='/auth/challenge'){
 if(!GOOGLE_CLIENT_ID)return send(200,{clientId:null})
 if(!await allowed(req))return send(429,{})
 const nonce=randomUUID();await cache.set('tq:nonce:'+nonce,'1',{EX:240})
 return send(200,{clientId:GOOGLE_CLIENT_ID,nonce})}
 if(path==='/openapi.json')return send(200,docs)
 if(path==='/docs'){res.setHeader('Content-Type','text/html');return res.end('<link rel="stylesheet" href="/swagger-ui.css"><div id="swagger"></div><script src="/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({url:"/openapi.json",dom_id:"#swagger",validatorUrl:null})</script>')}
 const name=path==='/'?'/index.html':path
 if(!/^\/[\w./-]+$/.test(name)||name.includes('..')||!types[extname(name)])return send(404,{})
 const bytes=await readFile((['/swagger-ui.css','/swagger-ui-bundle.js'].includes(name)?'node_modules/swagger-ui-dist':'web')+name).catch(()=>null)
 if(!bytes)return send(404,{})
 res.writeHead(200,{'Content-Type':types[extname(name)]});return res.end(bytes)
 }
 if(req.method!=='POST'||!['/api/live','/auth/google'].includes(path))return send(404,{})
 if(req.headers.origin&&req.headers.origin!==origin)return send(403,{})
 if(!req.headers['content-type']?.startsWith('application/json'))return send(415,{})
 const agent=req.headers['user-agent']||'unknown'
 let bytes=0,buf=[]
 for await(const chunk of req){bytes+=chunk.length;if(bytes>10000)return send(413,{});buf.push(chunk)}
 const body=Buffer.concat(buf).toString()
 if(path==='/auth/google'){
 if(req.headers.origin!==origin||!await allowed(req))return send(403,{})
 const linked=await signIn(JSON.parse(body),agent).catch(()=>null)
 return linked?send(200,linked):send(401,{error:'Unable to verify Google account'})
 }
 const response=await handle(new Request(origin+path,{method:'POST',body,headers:{'content-type':'application/json','user-agent':agent,'cf-connecting-ip':ipOf(req)}}),env)
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text())
 }catch{send(503,{error:'Service unavailable'})}
})
server.on('upgrade',async(req,socket,head)=>{
 try{
 if(req.url!=='/events'||req.headers.origin!==origin||!await allowed(req))return socket.destroy()
 wss.handleUpgrade(req,socket,head,ws=>{
 ws.on('error',()=>ws.terminate())
 const timeout=setTimeout(()=>ws.close(),5000)
 ws.once('message',async bytes=>{
 try{
 const a=JSON.parse(bytes)
 if(!await authorize(a,req.headers['user-agent']||'unknown'))return ws.close(1008)
 clearTimeout(timeout);ws.room=a.idRoom;ws.send('ready')
 const expiry=setTimeout(()=>ws.close(),300000)
 ws.once('close',()=>clearTimeout(expiry))
 }catch{ws.close(1008)}
 })
 })
 }catch{socket.destroy()}
})
let running=false
export async function tick(){
 if(running)return
 running=true
 try{
 if(await cache.set('tq:scheduled','1',{NX:true,EX:45})){
 let cursor=''
 for(;;){
 const rows=(await db.query('SELECT * FROM rooms WHERE id>$1 ORDER BY id LIMIT 100',[cursor])).rows
 for(const row of rows){
 cursor=row.id
 const s=await openRoom(row.data,row.id,VAULT_KEY)
 if(syncSchedules(s))await DB.prepare('UPDATE rooms SET data=?,rev=? WHERE id=? AND rev=?').bind(await seal(s,row.id,VAULT_KEY),s.rev,row.id,row.rev).run()
 }
 if(rows.length<100)break
 }}
 await backup(db,cache,metrics)
 }catch{console.error('Scheduled task failed')}finally{running=false}
}
const interval=setInterval(tick,60000)
export async function stop(){
 clearInterval(interval);for(const ws of wss.clients)ws.terminate()
 await new Promise(r=>server.close(r));await subscriber.close();await cache.close();await db.end()
}
server.listen(+PORT,()=>console.log('TokriQ household server ready'))
if(process.env.NODE_ENV!=='test')tick()
process.once('SIGTERM',stop)
