import assert from 'node:assert/strict'
import {create,act,view,syncSchedules} from './autopilot.mjs'
import {defaults,plan,parseRequest,answer,depletion,evaluateRisk,spent} from './autopilot.mjs'
import {priceList} from './autopilot.mjs'
import {bill} from './autopilot.mjs'
const s=create(),get=()=>view(s,'Customer'),run=(type,data)=>act(s,'Customer',{type,...data})
assert.equal(parseRequest('₹2,000 for 4 people',defaults).weekly,2000)
assert.equal(parseRequest('₹2,000 for 4 people',defaults).people,4)
assert.equal(answer(get(),'delivery fee').title,'Fee policy')
assert.equal(answer(get(),'order kaha hai').title,'Delivery')
assert.equal(answer(get(),'xyz').title,undefined)
assert.throws(()=>act(s,'Friend',{type:'autoPrefs',prefs:defaults}))
run('fridge',{packs:{7:2,13:1}})
assert.throws(()=>run('fridge',{packs:{7:1,8:-1}}))
assert.equal(s.pantry[7].n,2)
act(s,'Seller',{type:'ceiling',n:20})
for(const style of ['Fresh','Balanced','Staples'])for(const people of [1,4,12])for(const weekly of [5,199,380,399,500,620,850,1200,2000]){
 const v=get(),a=plan(v,{...defaults,people,style,weekly})
 assert(a.receipt.sum<=weekly&&a.discount<=20)
 assert.equal(a.receipt.sum,bill(a.cart,'Express',true,priceList(a.discount,v)).sum)
 for(const [i,n] of Object.entries(a.cart))assert(n>0&&n<=v.stock[i])
}
run('diet',{enabled:true});const at=Date.now()+60000,prefs={...defaults,weekday:new Date(at+19800000).getUTCDay()}
const v=get(),a=plan(v,prefs)
assert(!a.cart[14]&&!a.cart[23]&&!a.cart[7])
const args={auto:true,at,prefs,cap:a.receipt.sum,cart:a.cart,n:0,drop:'Test'}
assert.throws(()=>run('schedule',{...args,cart:{0:1}}))
run('schedule',args)
assert.throws(()=>run('schedule',args))
syncSchedules(s,at);syncSchedules(s,at)
assert.equal(s.orders.length,1);assert.equal(spent(s),a.receipt.sum)
const o=s.orders[0];assert.equal(o.receipt.sum,a.receipt.sum)
assert.throws(()=>run('checkRisk',{order:o.id,result:'Reviewed'}))
act(s,'Seller',{type:'checkRisk',order:o.id,result:'Reviewed'})
assert.equal(o.manualReview.result,'Reviewed');assert(evaluateRisk({risk:{recent:4,value:85}}).reasons.length>=2)
o.stage=4;assert(depletion(get()).length>0)
o.refunded=true;assert.equal(depletion(get()).length,0)
console.log('81 household and budget scenarios, consent, review, depletion and retrieval passed')
import {regions} from './autopilot.mjs'
assert.deepEqual(regions([220,15,15,255,25,172,25,255],2,1).map(r=>r.id),[7,16])
assert.deepEqual(regions([245,245,245,255],1,1),[])
