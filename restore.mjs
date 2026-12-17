import {readFile} from 'node:fs/promises'
import pg from 'pg'
import {restore} from './snapshot.mjs'
if(!process.env.RESTORE_DATABASE_URL||!process.argv[2])throw Error('Provide empty initialized RESTORE_DATABASE_URL and snapshot path')
const db=new pg.Pool({connectionString:process.env.RESTORE_DATABASE_URL})
try{await restore(db,await readFile(process.argv[2]),process.env.BACKUP_KEY,process.env.VAULT_KEY)}finally{await db.end()}
