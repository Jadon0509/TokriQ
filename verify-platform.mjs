import assert from 'node:assert/strict'
import {once} from 'node:events'
import {WebSocket} from 'ws'
import {dump,restore} from './snapshot.mjs'
import pg from 'pg'
import {randomUUID} from 'node:crypto'
if(process.env.NODE_ENV!=='test'||!process.env.DATABASE_URL?.includes('@127.0.0.1:'))throw Error('Requires local disposable test database')
process.env.METRICS_TOKEN=randomUUID()
const {db,cache,server,stop}=await import('./platform.mjs')
if(!server.listening)await once(server,'listening')
const origin=process.env.APP_ORIGIN
const send=async (payload,code=200,path='/api/live')=>{
 const res=await fetch(origin+path,{method:'POST',body:JSON.stringify(payload),headers:{origin,'content-type':'application/json','user-agent':'test'}})
 const x=await res.json()
 assert.equal(res.status,code,JSON.stringify(x.error))
 return x
}
try{
 assert.equal((await fetch(origin+'/health')).status,200)
 assert.equal((await fetch(origin+'/docs')).status,200)
 assert.equal((await fetch(origin+'/metrics')).status,403)
 assert.equal((await fetch(origin+'/store.js')).status,200)
 await send({credential:'invalid'},401,'/auth/google')
 const {id,keys}=await send({type:'create'})
 const who={idRoom:id,token:keys.Customer},s=await send({...who,type:'read'})
 await send({...who,token:keys.Friend,type:'member',enabled:true,rev:s.rev},400)
 const addr=origin.replace('http','ws')+'/events'
 const ws=new WebSocket(addr,{origin,headers:{'user-agent':'test'}})
 await once(ws,'open')
 ws.send(JSON.stringify(who))
 assert.equal(String((await once(ws,'message',{signal:AbortSignal.timeout(4000)}))[0]),'ready')
 const change=once(ws,'message',{signal:AbortSignal.timeout(4000)})
 const next=await send({...who,rev:s.rev,type:'set',cart:{14:1}})
 assert.equal(String((await change)[0]),'changed')
 ws.close()
 await send({...who,rev:s.rev,type:'set',cart:{}},409)
 const order=await send({...who,type:'buy',mode:'Express',cap:300,drop:'Test',payment:'COD',coupon:true,rev:next.rev})
 assert.equal(order.orders.length,1)
 assert.equal((await send({idRoom:id,token:keys.Seller,type:'read'})).orders[0].pin,undefined)
 await send({...who,type:'read'})
 const m=await (await fetch(origin+'/metrics',{headers:{authorization:'Bearer '+process.env.METRICS_TOKEN}})).json()
 assert(m.cacheHits>0)
 const data=(await db.query('select data from rooms where id=$1',[id])).rows[0].data
 assert(data.startsWith('v1.')&&!data.includes(keys.Customer))
 const k=randomUUID(),blob=await dump(db,k)
 const schema='restore_'+randomUUID().replaceAll('-','')
 await db.query('create schema '+schema)
 const copy=new pg.Pool({connectionString:process.env.DATABASE_URL,options:'-c search_path='+schema})
 try{
 for(const table of ['rooms','snapshots','identities'])await copy.query('create table '+table+' (like public.'+table+' including all)')
 await assert.rejects(restore(copy,blob,randomUUID(),process.env.VAULT_KEY))
 await restore(copy,blob,k,process.env.VAULT_KEY)
 assert.equal((await copy.query('select data from rooms where id=$1',[id])).rows[0].data,data)
 await assert.rejects(restore(copy,blob,k,process.env.VAULT_KEY))
 }finally{await copy.end();await db.query('drop schema '+schema+' cascade')}
 console.log('PASS PostgreSQL, Redis cache, authorized WebSocket invalidation, checkout, stale revisions, protected metrics, snapshot recovery and role isolation')
}finally{await stop()}
