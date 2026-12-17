import {products as P} from './core.mjs'
import {priceList,day} from './life.mjs'
import {voiceList,clean} from './assist.mjs'
import {spent,depletion} from './intelligence.mjs'
const DAY=86400000
const concepts=[
 ['Breakfast',/breakfast|morning|nashta|नाश्ता|नाश्ते|subah|toast/,[25,12,13,14,15,22,23,26,5]],
 ['Fruit & veg',/healthy|light|fresh|salad|fruit|ph[a]?l|फल|ताजा|सेहत|sabzi|vegetable/,[15,13,16,17,7,24,1,10,4,9,29]],
 ['Dairy',/protein|dairy|milk|दूध|doodh/,[14,26,22,23,6,0]],
 ['Pasta night',/pasta|italian|पास्ता/,[20,21,7,3,6,4,27]],
 ['Pizza night',/pizza|party|पिज्जा/,[2,0,7,10,4,24,11]],
 ['Drinks',/juice|drink|beverage|cold|ठंडा|पेय/,[5,11]],
 ['Staples',/rice|lunch|dinner|ration|pantry|chawal|चावल|राशन/,[18,19,28,29,10,17,7,23]],
 ['Snack',/snack|quick|tiffin|नाश्ता/,[13,15,23,12,25,5,10]]
]
export function search(items,q,s,fav=[]){
 const x=clean(q.replace(/,(?=\d{3})/g,'')),terms=x.split(' '),direct=voiceList(x).cart
 const cap=Number(x.match(/(?:under|below|within|upto|तक|₹|rs|budget)\s*₹?\s*(\d+)/)?.[1]??x.match(/(\d+)\s*(?:rupees|रुप|rs|के अंदर)/)?.[1]??Infinity)
 const found=concepts.filter(([,rx])=>rx.test(x)),noMilk=/dairy free|no dairy|without milk|बिना दूध/.test(x)
 const orders=s.orders.filter(o=>o.stage===4&&!o.refunded)
 const matches=items.filter(p=>p.price<=cap&&!(noMilk&&p.group==='Dairy')&&!s.avoid.includes(p.id)&&!(s.noDairy&&p.group==='Dairy')).map(p=>{
 const i=p.id,group=found.filter(c=>c[2].includes(i)),name=p.name.toLowerCase()
 const directHit=direct[i]||terms.some(t=>t.length>2&&name.includes(t))||name.includes(x)
 const n=orders.filter(o=>o.cart[i]).length
 const why=[directHit&&'Name match',...group.map(c=>c[0]),fav.includes(i)&&'Saved',n&&'Ordered '+n+'×',cap<Infinity&&'Within limit'].filter(Boolean)
 const relevant=directHit||group.length||(!found.length&&cap<Infinity&&/^(?:under|below|within|budget|rs|₹|upto|\s|\d)+$/.test(x))
 return {...p,why:why.join(' · '),rank:relevant?(directHit?20:0)+group.length*7+Math.min(n,3)+2*Number(fav.includes(i))+1+(p.stock?0:-.5):0}
 }).filter(p=>p.rank>0).sort((a,b)=>b.rank-a.rank||a.price-b.price)
 return matches
}
export function twin(s,now=Date.now()){
 const today=day(now),date=new Date(today+'T00:00:00Z'),month=date.getUTCMonth(),days=new Date(Date.UTC(date.getUTCFullYear(),month+1,0)).getUTCDate()
 const orders=s.orders.filter(o=>o.stage===4&&!o.refunded)
 const paid=spent(s,now),list=priceList(s.discount,s),rows=depletion(s,now)
 const recent=orders.filter(o=>o.events[0][0]>=now-28*DAY)
 const projected=recent.length>=2?Math.round(paid+(days-date.getUTCDate())*recent.reduce((sum,o)=>sum+o.receipt.sum,0)/28):null
 let units=0,exposure=0
 const pantry=Object.entries(s.pantry).map(([i,p])=>{
 const left=p.until?Math.round((Date.parse(p.until)-date.getTime())/DAY):null
 const row=rows.find(x=>x.id===+i)
 const atRisk=left===null?0:left<0?p.n:row?Math.max(0,p.n-Math.floor(row.rate*(left+1))):left<=3?p.n:0
 units+=p.n;exposure+=atRisk*list[i].price
 return {id:+i,n:p.n,left,days:row?.days,atRisk}
 }).sort((a,b)=>(a.left??1e6)-(b.left??1e6))
 return {units,exposure,pantry,paid,projected,history:recent.length,rows}
}
// Blend a same-weekday seasonal baseline with overall demand. Do not invent a seasonal pattern for a new store.
export function weekly(s,now=Date.now()){
 const anchor=Date.parse(day(now)),bins=Array(28).fill(0)
 for(const o of s.orders)if(o.stage===4&&!o.refunded){
 const age=Math.round((anchor-Date.parse(day(o.events[0][0])))/DAY)
 if(age>=1&&age<=28)bins[age-1]+=Object.values(o.cart).reduce((a,b)=>a+b,0)
 }
 const mean=bins.reduce((a,b)=>a+b,0)/28
 if(bins.filter(Boolean).length<4||!bins.slice(14).some(Boolean))return []
 return Array.from({length:7},(_,k)=>{
 const n=[7,14,21,28].reduce((a,d)=>a+bins[d-k-1],0)/4
 return {date:day(now+k*DAY),n:+(.65*n+.35*mean).toFixed(1)}
 })
}
export const language=(s,raw,old='')=>{
 const q=clean(raw)
 if(/^(?:my |show |open |मेरी )?(?:cart|basket|कार्ट|टोकरी)$/.test(q))return {tab:'Basket',text:'Review your shared basket.'}
 if(/^(?:pantry|twin|stock at home|घर का सामान)$/.test(q))return {tab:'Twin',text:'Your pantry and spending forecast.'}
 if(/cheaper|less than|under|below|सस्ता|कम में/.test(q)&&old&&!concepts.some(c=>c[1].test(q))&&!Object.keys(voiceList(q).cart).length)return {tab:'Market',q:old.replace(/(under|below|₹|rs)\s*₹?\s*\d+/g,'')+' '+q.replace('less than','under')}
 if(concepts.some(c=>c[1].test(q))||/find|search|दिखाओ|dikhao/.test(q))return {tab:'Market',q}
 return null
}
