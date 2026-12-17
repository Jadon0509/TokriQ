import {S3Client,PutObjectCommand} from '@aws-sdk/client-s3'
import {gzipSync,gunzipSync} from 'node:zlib'
import {seal,openRoom} from './engine.mjs'
const sections=['rooms','identities','snapshots']
export async function dump(db,secret){
 const snapshot=(await db.query("SELECT json_build_object('rooms',(SELECT json_agg(r) FROM rooms r),'identities',(SELECT json_agg(i) FROM identities i),'snapshots',(SELECT json_agg(s) FROM snapshots s)) AS data")).rows[0].data
 return gzipSync(await seal(snapshot,'tokriq:snapshot:v1',secret))
}
export async function restore(db,bytes,backupKey,vaultKey){
 const data=await openRoom(gunzipSync(bytes).toString(),'tokriq:snapshot:v1',backupKey)
 for(const room of data.rooms||[])await openRoom(room.data,room.id,vaultKey)
 const c=await db.connect()
 try{
 await c.query('BEGIN')
 await c.query('LOCK TABLE rooms,identities,snapshots IN ACCESS EXCLUSIVE MODE')
 for(const k of sections){
 if((await c.query('SELECT 1 FROM '+k+' LIMIT 1')).rowCount)throw Error('Restore only into empty tables')
 await c.query('INSERT INTO '+k+' SELECT * FROM json_populate_recordset(NULL::'+k+',$1)',[JSON.stringify(data[k]||[])])
 }
 await c.query('COMMIT')
 }catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}
}
export async function backup(db,cache,metrics){
 const {S3_BUCKET,BACKUP_KEY,VAULT_KEY,S3_ENDPOINT}=process.env
 if(!S3_BUCKET)return
 const date=new Date().toISOString().slice(0,10),key='tq:daily:'+date
 if(!await cache.set(key,'pending',{NX:true,EX:600}))return
 try{
 if(!BACKUP_KEY||BACKUP_KEY===VAULT_KEY)throw Error('Separate backup key required')
 const client=new S3Client({endpoint:S3_ENDPOINT||undefined,forcePathStyle:!!S3_ENDPOINT})
 await client.send(new PutObjectCommand({Bucket:S3_BUCKET,Key:'tokriq/'+date+'.enc.gz',Body:await dump(db,BACKUP_KEY)}))
 await cache.set(key,'ok',{EX:172800});metrics.backupAt=Date.now()
 }catch{metrics.backupErrors++;console.error('Offsite backup failed. Will retry.')}
}
