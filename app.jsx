import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowRight,ArrowUpRight,MapPin,Search,ShoppingBag,Sparkles,Sun,Moon,Plus,Minus,X,Heart,ChevronRight,ScanLine,Wallet,RefreshCcw,Play,MessagesSquare,LayoutGrid,Check,Timer,Leaf,Truck,ShieldCheck,Package,ChartColumn,ShoppingBasket,ArrowLeft,Utensils} from 'lucide-react'
import {products,groups,recipes,plans,total,money,parse,models,forecast,dot,route,swap} from './core.mjs'
import {Voice,Vision,Support} from './ai.jsx'
const steps=['Accepted','Packing','On the road','Delivered']
const roles=['Seller','Rider','Admin','AI lab','Security']
const pages=['Shop','Planner','Pantry','Orders']
const zones=['Sector 62','Sector 18','Sector 50','Sector 76']
const stops=[[1,2],[4,1],[3,3],[1,4]]
const now=Date.now()
const initial={items:products,pantry:{},cart:{},orders:[],favorites:[],audit:[],zone:0,month:6000,chat:[],theme:false,
 history:Array.from({length:12},(_,i)=>({time:now-(i*2+1)*86400000,cart:i%2?{14:2,13:1,7:1}:{12:1,14:1,16:1},cost:i%2?169:129}))}
const num=c=>Object.values(c).reduce((a,b)=>a+b,0)
const qty=(c,id,n)=>{const next={...c};if(n>0)next[id]=n;else delete next[id];return next}
const price=n=>n<0?money(-n)+' less':n>0?money(n)+' more':'Same price'
const img=p=>'./'+p.img+'.png'
const path='tokriq-v1'
function Picture({p,small=false}){
 return <img className={small?'thumb':''} src={img(p)} alt={p.name} loading="lazy" onError={e=>{e.target.onerror=null;if(!e.target.src.endsWith('logo.svg'))e.target.src='./logo.svg'}}/>
}
function Counter({value=0,onChange,max=24}){
 return value?<span className="counter"><button aria-label="Decrease" onClick={()=>onChange(value-1)}><Minus size={14}/></button><b>{value}</b><button disabled={value>=max} aria-label="Increase" onClick={()=>onChange(value+1)}><Plus size={14}/></button></span>:<button className="add" disabled={!max} onClick={()=>onChange(1)}>{max?'Add':'Sold out'} {!!max&&<Plus size={15}/>}</button>
}
function Stat({title,value,note}){return <div className="box"><small>{title}</small><div className="stat">{value}</div><small>{note}</small></div>}
function MapView({order}){
 const pts=route([stops[order.zone],[.6,1.2],[1.3,.8]]).result
 const points=[[0,0],...pts],coords=points.map(([x,y])=>[38+x*82,180-y*36])
 const dest=coords[points.findIndex(p=>p===stops[order.zone])]
 const pos=order.stage===3?dest:order.stage===2?coords[1]:coords[0]
 return <svg className="map" viewBox="0 0 430 215" role="img" aria-label="Simulated delivery route">
 {Array.from({length:12},(_,i)=><g key={i}><path d={'M'+(i*52-60)+' 0l-60 225'} stroke="#fcfcf6" strokeWidth="9"/><path d={'M0 '+i*50+'l430 -27'} stroke="#fff" strokeWidth="8"/></g>)}
 <path d="M-20 24Q140 28 165 125T460 152" stroke="#afd8ea" fill="none" strokeWidth="22"/>
 <polyline points={coords.map(c=>c.join(',')).join(' ')} stroke="#126442" strokeWidth="5" fill="none" strokeLinejoin="round" strokeDasharray="8 4"><animate attributeName="stroke-dashoffset" values="24;0" dur="2s" repeatCount="indefinite"/></polyline>
 {coords.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="7" fill="#fff" stroke="#113c2a" strokeWidth="3"/>)}
 <circle cx={pos[0]} cy={pos[1]} r="10" fill="#f87337" stroke="white" strokeWidth="3"/>
 <g fill="#143b2b" fontSize="13" fontWeight="700"><text x="15" y="205">Hub</text><text x={dest[0]-30} y={dest[1]-14}>{zones[order.zone]}</text></g></svg>
}
function App(){
 const [s,set]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('tokriq-return')?sessionStorage.getItem('tq-session'):localStorage.getItem(path))||initial}catch{return initial}})
 const [page,view]=useState('Shop'),[modal,show]=useState(''),[q,search]=useState(''),[filter,group]=useState('All'),[pitch,guide]=useState(()=>!!sessionStorage.getItem('tokriq-return'))
 const [meal,choose]=useState('pizza'),[guests,people]=useState(8),[budget,limit]=useState(1500),[prompt,edit]=useState('Pizza night for 8 friends under ₹1500')
 const [tier,pick]=useState(1),[toast,msg]=useState(''),[rain,weather]=useState(false),[mode,changeMode]=useState('All')
 const [vision,scan]=useState(false),[active,select]=useState(''),[replace,substitute]=useState(null),[damage,report]=useState(false)
 const timer=useRef(),drawer=useRef()
 const {items,cart,pantry,orders,history,month,zone}=s
 const recent=orders[0], bag=num(cart),cost=total(cart,items)
 const historyAll=[...orders,...history.map(x=>({...x,stage:3}))]
 const projected=forecast(historyAll,items),spent=historyAll.filter(o=>!o.refunded&&Date.now()-o.time<30*86400000).reduce((v,o)=>v+o.cost,0)
 const baskets=plans(meal,guests,items,pantry),plan=baskets[tier]
 const rec=recipes[meal],curr=orders.find(o=>o.id===active)||recent
 const results=items.filter(p=>(filter==='All'||filter===p.group||filter==='Saved'&&s.favorites.includes(p.id))&&p.name.toLowerCase().includes(q.trim().toLowerCase()))
 const count=Math.min(5,orders.filter(o=>o.stage<3).length)
 const eta=Math.round(dot(models.eta,[Math.hypot(...stops[zone]),count,5,Number(rain)]))
 const rolesPage=roles.includes(page)
 function notify(t){msg(t);clearTimeout(timer.current);timer.current=setTimeout(()=>msg(''),3400)}
 function patch(obj,event){set(old=>({...old,...obj,...(event?{audit:[new Date().toLocaleTimeString()+' · '+event,...old.audit].slice(0,80)}:{})}))}
 function go(p){view(p);show('');window.scrollTo(0,0);substitute(null);report(false)}
 
 function cartQty(id,n){if(n>items[id].stock&&n>(cart[id]||0))return notify('Stock limit reached');patch({cart:qty(cart,id,n),mission:null})}
 function store(id,n){patch({pantry:qty(pantry,id,n)})}
 function productRow(id,n,kind='static'){
  const p=items[id]
  return <div className="listrow" key={id}><Picture p={p} small/><div className="grow"><b>{p.name}</b><br/><small>{p.unit} · {money(p.price)} per pack</small></div>
    {kind==='cart'?<Counter value={n} max={p.stock} onChange={v=>cartQty(id,v)}/>:kind==='stock'?<Counter value={n} onChange={v=>store(id,v)}/>:<b>× {n}</b>}</div>
 }
 function interpret(){
  const r=parse(prompt)
  if(!r.meal)return notify('Try a pizza, rice, pasta, salad or breakfast mission.')
  if(r.guests!==undefined&&(r.guests<1||r.guests>24))return notify('Choose 1–24 guests')
  choose(r.meal);people(r.guests||guests);limit(r.budget??budget);pick(1);notify('Plan updated. Verify the meal and quantities before checkout.')
 }
 function usePlan(){
  if(bag&&!window.confirm('Replace your current basket with this plan?'))return
  patch({cart:plan.cart,mission:{meal,guests,budget,used:plan.used,tier}},'Selected '+plan.label+' '+rec.name)
  show('Your basket')
 }
 function place(){
  if(!bag||cost>budget||spent+cost>month)return notify('Check your basket and budgets first')
  if(Object.entries(cart).some(([id,n])=>items[id].stock<n))return notify('Stock changed. Update quantities.')
  const used=s.mission?.used||{}
  if(Object.entries(used).some(([id,n])=>(pantry[id]||0)<n))return notify('Pantry changed. Rebuild the plan.')
  let stock={...pantry};for(const [id,n] of Object.entries(used))stock=qty(stock,id,stock[id]-n)
  const velocity=orders.filter(o=>Date.now()-o.time<3600000).length
  const refunds=orders.filter(o=>o.review).length
  const risk=1/(1+Math.exp(-dot(models.risk,[cost,velocity,refunds])))
  const order={id:'TQ-'+(4101+orders.length),zone,eta,cost,cart,stage:0,time:Date.now(),budget,
    prices:items.map(p=>p.price),mission:s.mission,risk,velocity,refunds}
  patch({orders:[order,...orders],items:items.map(p=>({...p,stock:p.stock-(cart[p.id]||0)})),cart:{},pantry:stock,mission:null},order.id+' placed · '+money(cost))
  select(order.id);go('Orders')
 }
 function update(order,fields,event,extra={}){
  patch({orders:orders.map(o=>o.id===order.id?{...o,...fields}:o),...extra},order.id+' · '+event)
 }
 function recover(order,id){
  if(order.stage>1||order.issue!=null)return
  update(order,{issue:id},'Stock exception reported for '+items[id].name,{items:items.map(p=>p.id===id?{...p,stock:0}:p)})
  substitute(null)
 }
 function confirmSwap(o,a){
  if(a.over||spent+a.delta>month||o.stage>1)return
  const next=items.map(p=>p.id===a.id?{...p,stock:p.stock-a.qty}:p)
  const prices=[...o.prices];prices[a.id]=items[a.id].price
  update(o,{cart:a.cart,cost:a.cost,eta:o.eta+3,prices,issue:null,before:o.cost,change:items[o.issue].name+' → '+items[a.id].name+' · '+price(a.delta)},'Customer approved '+items[a.id].name,{items:next})
  substitute(null);notify('Replacement confirmed · '+price(a.delta))
 }
 function alternate(o){
  const stock=items.map(p=>({...p,stock:p.stock+(p.id===o.issue?0:o.cart[p.id]||0)}))
  const home=Object.entries(o.mission?.used||{}).reduce((a,[k,n])=>({...a,[k]:(a[k]||0)+n}),pantry)
  const size=o.mission?.guests||guests
  const options=Object.keys(recipes).filter(k=>k!==o.mission?.meal).map(k=>({meal:k,...plans(k,size,stock,home)[0]})).filter(b=>!b.missing.length&&b.cost<=o.budget&&b.cost+spent-o.cost<=month&&num(b.cart))
  return options.sort((a,b)=>a.cost-b.cost)[0]
 }
 function advance(o){
  if(o.issue!=null||o.stage>=3)return
  update(o,{stage:o.stage+1},steps[o.stage+1])
 }
 function refund(o){
  if(o.stage!==3||o.review)return notify('Only one review per delivered order')
  update(o,{review:'Pending'},'Refund review requested');notify('Review queued for demo admin')
 }
 function newPitch(){
  if(!pitch){
    if((s.audit.length||num(pantry)||month!==6000||bag)&&!window.confirm('Start a fresh pitch in a temporary store? Your current demo returns when you end the pitch.'))return
    window.sessionStorage.setItem('tokriq-return',JSON.stringify(s))
    set(initial);weather(false)
  }
  guide(true);choose('pizza');people(8);limit(1500);edit('Pizza night for 8 friends under ₹1500');pick(1);go('Planner')}
 useEffect(()=>{document.documentElement.dataset.mode=s.theme?'dark':'light';try{if(!sessionStorage.getItem('tokriq-return'))localStorage.setItem(path,JSON.stringify(s));else sessionStorage.setItem('tq-session',JSON.stringify(s))}catch{notify('Storage unavailable. This session is temporary.')}},[s])
 useEffect(()=>{document.body.style.overflow=modal?'hidden':'';if(modal)drawer.current?.focus();function esc(e){if(e.key==='Escape')show('')}window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[modal])
 function title(name,desc){return <div className="title"><h2>{name}</h2><p>{desc}</p></div>}
 function endPitch(){
  const previous=sessionStorage.getItem('tokriq-return')
  if(previous){set(JSON.parse(previous));sessionStorage.removeItem('tokriq-return');sessionStorage.removeItem('tq-session');go('Shop')}
  guide(false)
 }
 function guard(){return <div className="box stack"><div className="spread"><b>30-day budget</b><span>{money(spent)} / {money(month)}</span></div><progress max={month} value={spent}/><small>Includes sample purchase history. Remaining {money(Math.max(0,month-spent))}.</small><label>Spending limit　<input type="number" min="1" value={month||''} onChange={e=>patch({month:Math.max(0,Math.round(+e.target.value))})}/></label></div>}
 function shop(){return <>
  <div className="hero"><img src="./pizza.jpg" alt="Freshly baked pizza with basil and mozzarella"/>
   <div className="heroText"><div className="eyebrow"><Sparkles size={16}/> AI meal planner</div><h1>Pizza night,<br/><em>sorted.</em></h1>
    <p>Tell us who's coming and what you want to spend. Get three baskets built around your pantry.</p>
    <div className="actions"><button className="lime" onClick={()=>go('Planner')}>Plan my meal <ArrowRight size={18}/></button><button className="glass" onClick={newPitch}><Play size={15} fill="currentColor"/> Pitch demo</button></div>
   </div><div className="badge glass"><ShoppingBasket size={28}/><div><small>Pizza for 8 · from</small><strong>{money(plans('pizza',8,items,pantry)[0].cost)}</strong></div></div>
  </div>
  <div className="shortcuts">{[[ScanLine,'Fridge scan','Use what you have','',()=>{scan(true);go('Pantry')}],[Wallet,'Budget guard',money(Math.max(0,month-spent))+' left this month','peach',()=>show('Budget guard')],[RefreshCcw,'Smart refills','See predicted restocks','lilac',()=>show('Smart refills')]].map(([Icon,label,note,style,click])=><button key={label} onClick={click}><span className={'tile '+style}><Icon size={23}/></span><div><b>{label}</b><small>{note}</small></div><ChevronRight size={17}/></button>)}</div>
  <div className="spread"><h2>Market picks</h2><div className="search"><Search size={20}/><input aria-label="Search groceries" placeholder="Search groceries…" value={q} onChange={e=>search(e.target.value)}/><Voice onText={search} notify={notify}/></div></div>
  <div className="filters">{[...groups,'Saved'].map(g=><button className={filter===g?'on':''} key={g} onClick={()=>group(g)}>{g}</button>)}</div>
  {!results.length&&<p>No matches. Try another category or save an item with the heart.</p>}
  <div className="products">{results.map(p=><article key={p.id} className="product"><div className="photo"><Picture p={p}/><button aria-label={'Save '+p.name} aria-pressed={s.favorites.includes(p.id)} onClick={()=>patch({favorites:s.favorites.includes(p.id)?s.favorites.filter(id=>id!==p.id):[...s.favorites,p.id]})}><Heart size={16} fill={s.favorites.includes(p.id)?'#fc8359':'none'}/></button></div>
  <h3>{p.name}</h3><small>{p.unit}{pantry[p.id]?' · '+pantry[p.id]+' at home':''}</small><div className="spread"><strong>{money(p.price)}</strong><Counter value={cart[p.id]} max={p.stock} onChange={n=>cartQty(p.id,n)}/></div></article>)}</div></>}
 function planner(){return <>{title('Plan a meal','Five vegetarian menus. Pack counts include what you already have at home.')}
  <div className="stack"><div className="panel stack"><div className="eyebrow"><Sparkles size={16}/> Shopping mission</div><div className="prompt"><input aria-label="Shopping mission" value={prompt} maxLength={300} onChange={e=>edit(e.target.value)} onKeyDown={e=>e.key==='Enter'&&interpret()}/><Voice onText={edit} notify={notify}/><button className="primary" onClick={interpret}>Build plan <ArrowRight size={17}/></button></div>
   <div className="spread"><div className="chips">{Object.entries(recipes).map(([k,r])=><button key={k} className={meal===k?'on':''} onClick={()=>choose(k)}>{r.name}</button>)}</div>
   <div className="flex"><label>Guests <select aria-label="Guests" value={guests} onChange={e=>people(+e.target.value)}>{Array.from({length:24},(_,i)=><option key={i}>{i+1}</option>)}</select></label><label>Budget ₹ <input aria-label="Meal budget" type="number" value={budget||''} onChange={e=>limit(Math.max(0,Math.round(+e.target.value)))}/></label></div></div>
   <small>Intent classifier + pack allocation · Assumes water, oil, seasoning and basic equipment. Review substitutions before ordering.</small>
  </div>
  <div className="three">{baskets.map((b,i)=><article key={b.label} className={'panel stack '+(i===tier?'chosen':'')}><div className="spread"><h3>{b.label}</h3>{tier===i&&<Check color="#439c63"/>}</div><b className="big">{money(b.cost)}</b><p>{['Lowest-priced packs for the core meal.','House picks and drinks for the group.','Premium ingredients, drinks and seasonal fruit.'][i]}</p>
    <div className="flex" style={{gap:0}}>{Object.keys(b.cart).slice(0,5).map(id=><img key={id} width="45" height="45" style={{objectFit:'contain',borderRadius:'50%',padding:4,marginRight:-5,background:'#fafaf0',border:'2px solid white'}} src={img(items[id])} alt={items[id].name}/>)}</div><div>{num(b.cart)} packs · {money(b.cost/guests)} per guest</div><span className={'chip '+(b.cost>budget||b.missing.length?'bad':'')}>{b.missing.length?'Missing '+b.missing.join(', '):b.cost>budget?money(b.cost-budget)+' over budget':money(budget-b.cost)+' under budget'}</span>
    <button className={tier===i?'primary':''} onClick={()=>pick(i)}>Select {b.label}</button></article>)}</div>
  <div className="two"><div className="panel stack"><div className="spread"><h3>Shopping list</h3><b>{money(plan.cost)}</b></div>
    {Object.entries(plan.cart).map(([id,n])=>productRow(id,n))}
    {!num(plan.cart)&&!plan.missing.length&&<p>Your pantry covers this plan.</p>}
    {!!num(plan.used)&&<div className="box accent"><b>From your pantry · {money(total(plan.used,items))} in packs</b><p>{Object.entries(plan.used).map(([id,n])=>items[id].name+' × '+n).join(', ')}</p></div>}
    <button className="primary" disabled={!num(plan.cart)||plan.cost>budget||!!plan.missing.length} onClick={usePlan}>Use this basket <ArrowRight size={18}/></button></div>
    <div><div className="panel stack"><div className="eyebrow"><Utensils size={17}/>{rec.time} min prep</div><h2>{rec.name}</h2>{rec.steps.map((step,i)=><div key={i} className="flex"><span className="chip">+{Math.floor(rec.time*i/3)} min</span><span className="grow">{step}</span></div>)}<p>Projected start to table · {rec.time+eta} minutes including delivery.</p><button onClick={()=>go('Pantry')}>Edit pantry</button></div></div></div></div></>}
 function pantryPage(){return <>{title('My pantry','Track full packs at home. The planner deducts them before pricing a basket.')}
 <div className="two"><div className="stack"><div className="panel stack"><div className="spread"><h3>{num(pantry)} packs at home</h3><button onClick={()=>scan(!vision)}>Fridge scan</button></div>
 {vision&&<Vision items={items} accept={id=>{store(id,(pantry[id]||0)+1);notify('Added '+items[id].name)}}/>}
 {Object.entries(pantry).map(([id,n])=>productRow(id,n,'stock'))}
 <select value="" aria-label="Add pantry item" onChange={e=>{if(e.target.value!=='')store(e.target.value,1)}}><option value="">Add a pack manually</option>{items.filter(p=>!pantry[p.id]).map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
 <button className="primary" onClick={()=>go('Planner')}>Plan with these ingredients</button></div>
 <div className="box stack"><h3>Use what you have</h3>{Object.entries(recipes).map(([k,r])=>({k,r,n:num(plans(k,guests,items,pantry)[0].used)})).sort((a,b)=>b.n-a.n).map(({k,r,n})=><button key={k} onClick={()=>{choose(k);pick(0);go('Planner')}}>{r.name} · uses {n} packs</button>)}</div></div>
 <div className="stack"><div className="panel stack">{refills()}</div>{guard()}</div></div></>}
 function refills(){return <><h3>Refill forecast</h3><p>Based on 28 days of sample purchases and your delivered orders. Confirm household use before buying.</p>
 {projected.map(({p,rate})=><div key={p.id} className="listrow"><Picture p={p} small/><div className="grow"><b>{p.name}</b><p>{pantry[p.id]?'~'+Math.ceil(pantry[p.id]/rate)+' days left':'Check stock today'} · {rate.toFixed(2)} packs/day</p></div><Counter value={cart[p.id]} max={p.stock} onChange={n=>cartQty(p.id,n)}/></div>)}
 <small>Projected 30-day spend at current prices · {money(projected.reduce((v,x)=>v+x.rate*x.p.price*30,0))}</small></>}
 function orderPage(){
  if(!curr)return <div className="panel stack"><h2>No orders yet</h2><p>Try the pizza mission, approve the basket and explore a stock change.</p><button className="primary" onClick={newPitch}>Start pitch demo</button></div>
  const o=curr,id=o.issue,choices=id==null?[]:swap(o,items,id),choice=choices.find(c=>c.id===replace)||choices[0]
  const backup=id!=null?alternate(o):null
  const issueId=Number(Object.keys(o.cart).find(k=>swap(o,items,+k).length)??Object.keys(o.cart)[0])
  return <>{title('Your orders','Simulated fulfilment · Customer decisions are recorded in the local audit trail.')}
  <div className="filters">{orders.map(x=><button key={x.id} className={x.id===o.id?'on':''} onClick={()=>{select(x.id);substitute(null);report(false)}}>{x.id} · {x.cancelled?'Cancelled':steps[x.stage]}</button>)}</div>
  <div className="two"><div className="stack">
    <div className="panel stack"><div className="spread"><h2>{o.id}</h2><span className="chip">{o.cancelled?'Cancelled':steps[o.stage]}</span></div>
    <MapView order={o}/><div className="spread"><h3>{zones[o.zone]} · Noida</h3><b>{o.cancelled?'Cancelled':o.stage===3?'Delivered':id!=null?'On hold':Math.ceil(o.eta*(3-o.stage)/3)+' min remaining'}</b></div>
    <progress max="3" value={o.stage}/><small>Illustrative route · Advance each demo step to move the rider.</small>
    {o.stage<3&&<button className="primary" disabled={id!=null} onClick={()=>advance(o)}>Advance to {steps[o.stage+1]} <Truck size={18}/></button>}
    {o.stage<=1&&id==null&&!o.change&&Number.isInteger(issueId)&&<button onClick={()=>recover(o,issueId)}>Simulate stockout · {items[issueId].name}</button>}
    {o.change&&<div className="box accent stack"><div className="eyebrow"><Check size={18}/> Basket recovered</div>
    <div className="spread"><div><small>Original</small><h3><s>{money(o.before??o.cost)}</s></h3></div><ArrowRight size={22}/><div><small>Approved</small><h3>{money(o.cost)}</h3></div><div><small>ETA change</small><h3>+3 min</h3></div></div>
    <b>{o.change}</b><small>{money(o.budget-o.cost)} remaining from your order cap.</small></div>}</div>
    {o.stage===3&&!o.cancelled&&<div className="panel stack"><h3>Order support</h3>{o.review?<p>Review · {o.review} {o.refunded?'· Simulated credit '+money(o.cost):''}</p>:<><button onClick={()=>report(!damage)}>Check a damaged package</button>{damage&&<Vision damage/>}<button onClick={()=>refund(o)}>Request refund review</button></>}</div>}
  </div>
  <div className="stack"><div className="panel stack">
   {id!=null&&<div className="box stack accent"><div className="eyebrow">Stock recovery</div><h3>{items[id].name} unavailable</h3><p>Dispatch paused. Your order stays unchanged until you decide.</p>
     {choices.map(c=><button key={c.id} className={choice.id===c.id?'chosen':''} onClick={()=>substitute(c.id)}>{items[c.id].name} × {c.qty} · {price(c.delta)}</button>)}
     {choice&&<><div className="spread"><b>New total {money(choice.cost)}</b><span>Estimate +3 min</span></div><small>Same recipe, different ingredient. Confirm pack size, preferences and allergies yourself.</small>
     <button className="primary" disabled={choice.over||spent+choice.delta>month} onClick={()=>confirmSwap(o,choice)}>Approve replacement</button></>}
     {(!choice||choice.over||spent+choice.delta>month)&&<p>No selected swap fits available stock and both spending limits.</p>}
     {backup&&<div className="box stack"><small>Alternative menu · {o.mission?.guests||guests} guests</small><h3>{recipes[backup.meal].name} · {money(backup.cost)}</h3><p>{Object.keys(backup.cart).map(k=>items[k].name).join(', ')}</p><small>Cancel this hold first to release your budget, then choose the alternative in Planner.</small></div>}
     <button onClick={()=>update(o,{stage:3,issue:null,refunded:true,cancelled:true,review:'Cancelled'},'Cancelled after stockout',{items:items.map(p=>({...p,stock:p.stock+(p.id===id?0:o.cart[p.id]||0)})),pantry:Object.entries(o.mission?.used||{}).reduce((a,[k,n])=>({...a,[k]:(a[k]||0)+n}),pantry)})}>Cancel & restore budget</button>
    </div>}
   <div className="spread"><h3>{o.mission?recipes[o.mission.meal].name:'Basket'}</h3><b>{money(o.cost)}</b></div>
   {Object.entries(o.cart).map(([k,n])=><div key={k} className="listrow"><Picture p={items[k]} small/><b className="grow">{items[k].name} × {n}</b><span>{money(o.prices[k]*n)}</span></div>)}
   <button onClick={()=>show('Ask TokriQ')}>Chat with support</button>
  </div></div></div></>}
 function workspace(){
  const sales=orders.filter(o=>!o.refunded),sum=sales.reduce((n,o)=>n+o.cost,0),drops=orders.filter(o=>!o.refunded&&o.stage<3)
  const counts=zones.map((z,i)=>historyAll.filter((o,j)=>(o.zone??j%zones.length)===i).length)
  const path=route([...new Set(drops.map(o=>o.zone))].map(z=>stops[z]))
  return <>{title('Operations studio','Switch roles in the demo. All views share the same local store.')}
  <div className="filters">{roles.map(r=><button key={r} className={page===r?'on':''} onClick={()=>go(r)}>{r}</button>)}</div>
  <div className="stack"><div className="four"><Stat title="Placed orders" value={orders.length}/><Stat title="Net basket value" value={money(sum)}/><Stat title="Open deliveries" value={drops.length}/><Stat title="Refund queue" value={orders.filter(o=>o.review==='Pending').length}/></div>
  {page==='Seller'&&<div className="panel stack"><h3>Price & inventory</h3><p>Changes affect new baskets. Confirmed orders retain their original prices.</p>
  {items.map(p=><div key={p.id} className="listrow line"><Picture p={p} small/><b className="grow">{p.name}</b><label>₹ <input aria-label={p.name+' price'} type="number" min={1} max={5000} value={p.price} onChange={e=>patch({items:items.map(x=>x===p?{...p,price:Math.min(5000,Math.max(1,Math.round(+e.target.value)))}:x)},'Price updated · '+p.name)}/></label><span>Stock</span><Counter value={p.stock} max={100} onChange={n=>patch({items:items.map(x=>x===p?{...p,stock:n}:x)},'Inventory · '+p.name+' '+n)}/></div>)}</div>}
  {page==='Rider'&&<div className="panel stack"><h3>Dispatch board</h3><p>Simulated earnings · {money(orders.filter(o=>o.stage===3&&!o.cancelled).length*45)} · ₹45 per drop</p><p>Suggested nearest-stop route · Hub → {path.result.map(r=>zones[stops.indexOf(r)]).join(' → ')||'No open stops'} · {path.dist.toFixed(1)} km</p>
    {drops.map(o=><div className="box stack" key={o.id}><b>{o.id} · {zones[o.zone]}</b><MapView order={o}/><button disabled={o.issue!=null} onClick={()=>advance(o)}>{o.issue!=null?'Awaiting customer decision':'Advance to '+steps[o.stage+1]}</button></div>)}</div>}
  {page==='Admin'&&<div className="two"><div className="panel stack"><h3>Demand by zone</h3><small>Includes 12 sample orders.</small>{zones.map((z,i)=><div key={z}><div className="spread"><b>{z}</b>{counts[i]}</div><progress max={Math.max(...counts)} value={counts[i]}/></div>)}</div>
  <div className="panel stack"><h3>Refund decisions</h3><small>Manual review · no real funds move.</small>{orders.filter(o=>o.review).map(o=><div className="box" key={o.id}><b>{o.id} · {money(o.cost)} · {o.review}</b>{o.review==='Pending'&&<div className="flex">{['Approve','Decline'].map(x=><button key={x} onClick={()=>update(o,{review:x+'d',refunded:x==='Approve'},'Refund '+x+'d')}>{x}</button>)}</div>}</div>)}</div></div>}
  {page==='AI lab'&&<><div className="four"><Stat title="Menu routing" value={models.intent*100+'%'} note="10 curated prompts"/><Stat title="ETA error" value={models.eta.mae+' min'} note="Mean absolute error"/><Stat title="Demand error" value={models.demand.mae} note="Packs/day · MAE"/><Stat title="Review accuracy" value={(models.risk.accuracy*100).toFixed(1)+'%'} note="Synthetic labels"/></div><div className="panel stack"><h3>Model card</h3><p>Logistic regression routes {models.phrases} training phrases into five meal types. Two ridge models estimate travel time and daily demand. A logistic classifier prioritizes order review. Each operations model uses 1,400 generated training rows and 200 held-out examples. Results measure synthetic behavior only.</p><p>CLIP image classification is optional and runs separately. Its scores depend on the available labels. No accuracy claim is made for photos.</p><a href="https://github.com/Jadon0509/TokriQ/blob/main/train.py">Inspect training code ↗</a></div></>}
  {page==='Security'&&<div className="two"><div className="panel stack"><h3>Review signals</h3><p>Scores guide human review. No automatic blocks. Duplicate refund requests are disabled per order.</p>
    {orders.map(o=><div key={o.id} className="line"><div className="spread"><b>{o.id}</b><span className={'chip '+(o.risk>.5?'bad':'')}>{o.risk>.5?'Review':'Routine'} · {(o.risk*100).toFixed(1)}%</span></div><small>{o.velocity} prior orders in one hour · {o.refunds} earlier reviews · {money(o.cost)}</small></div>)}</div><div className="panel stack"><h3>Activity log</h3><small>Local, editable demo history</small>{s.audit.map((x,i)=><p key={i}>{x}</p>)}</div></div>}
  </div></>}
 const help='Ask TokriQ'
 return <>
 <header><div className="wrap nav"><button className="brand" onClick={()=>go('Shop')}><img src="./logo.svg" alt=""/>TokriQ</button>
 <button className="flat place" onClick={()=>show('Delivery zone')}><MapPin size={17}/>{zones[zone]} · {eta} min</button>
 <nav className="links">{pages.map(p=><button key={p} className={page===p?'on':''} onClick={()=>go(p)}>{p}</button>)}<button className={rolesPage?'on':''} onClick={()=>go('Seller')}>Studio</button></nav>
 <div className="actions"><button className="icon" title="Change theme" aria-label="Change theme" onClick={()=>patch({theme:!s.theme})}>{s.theme?<Sun size={18}/>:<Moon size={18}/>}</button><button className="icon" title="Support" aria-label="Support" onClick={()=>show(help)}><MessagesSquare size={18}/></button><button className="bag" aria-label="Open basket" onClick={()=>show('Your basket')}><ShoppingBag size={18}/><span>Basket</span><b>{bag}</b></button></div></div></header>
 <main className="wrap">{pitch&&<div className="pitch spread"><div className="grow"><b>Pitch demo · {page==='Planner'?'01 / Plan':page==='Orders'?'02 / Recover':'Explore'}</b><div>{page==='Planner'?'Compare the three plans. Use Balanced, then confirm the simulated checkout.':page==='Orders'?(curr?.change?'Advance delivery or explore Studio for model results.':'Simulate a stockout, compare the price and approve a swap.'):'Your simulated store is shared across roles.'}</div></div><button onClick={endPitch}>End demo</button></div>}
 {page==='Shop'?shop():page==='Planner'?planner():page==='Pantry'?pantryPage():page==='Orders'?orderPage():workspace()}</main>
 <footer className="wrap spread"><div>TokriQ · Simulated store · <a href="https://jadon0509.github.io/">Harshit Singh Jadon</a></div><div className="flex"><a href="https://github.com/Jadon0509/TokriQ">GitHub ↗</a><a href="https://www.themealdb.com/">TheMealDB</a><a href="https://unsplash.com/">Unsplash</a><button className="flat" onClick={()=>{if(window.confirm('Clear this device’s demo orders, pantry and settings?')){if(pitch){sessionStorage.removeItem('tq-session');set(initial);go('Planner')}else{localStorage.removeItem(path);location.reload()}}}}>Reset demo</button></div></footer>
 {modal&&<div className="overlay" onClick={e=>{if(e.target===e.currentTarget)show('')}}><div className="drawer" tabIndex={-1} ref={drawer} role="dialog" aria-modal="true" aria-label={modal}>
  <div className="spread"><h2>{modal}</h2><button className="icon" aria-label="Close" onClick={()=>show('')}><X size={18}/></button></div>
  <div className="stack">
  {modal===help&&<Support order={recent} request={()=>go('Orders')} notify={notify} chat={s.chat} save={chat=>patch({chat})}/>}
  {modal==='Budget guard'&&guard()}{modal==='Smart refills'&&refills()}
  {modal==='Delivery zone'&&zones.map((z,i)=><button key={z} onClick={()=>{patch({zone:i});show('')}}>{z} · Noida {zone===i&&<Check size={18}/>}</button>)}
  {modal==='Your basket'&&(bag?<><div className="box stack">{Object.entries(cart).map(([id,n])=>productRow(id,n,'cart'))}</div>
  <div className="box stack"><div className="spread"><b><Timer size={16}/> {eta} min estimate</b><label><input type="checkbox" checked={rain} onChange={()=>weather(!rain)}/> Simulate rain</label></div>
  <select aria-label="Delivery zone" value={zone} onChange={e=>patch({zone:+e.target.value})}>{zones.map((z,i)=><option key={z} value={i}>{z} · Noida</option>)}</select>
  <label>Order cap ₹ <input type="number" aria-label="Order cap" value={budget||''} onChange={e=>limit(Math.max(0,Math.round(+e.target.value)))}/></label>
  <div className="spread"><span>Delivery fee</span><b>₹0</b></div><div className="spread line"><h3>Total</h3><h2>{money(cost)}</h2></div>
  {cost>budget&&<span className="chip bad">Over order cap by {money(cost-budget)}</span>}
  {cost+spent>month&&<button onClick={()=>show('Budget guard')}>Review monthly limit</button>}
  <button className="primary" disabled={cost>budget||cost+spent>month} onClick={place}>Confirm demo order <ArrowRight size={17}/></button><small>Simulation only. No payment or delivery will be initiated.</small></div></>:<><p>Your basket is empty.</p><button onClick={()=>go('Planner')}>Plan a meal</button></>)}
  </div></div></div>}
 {toast&&<div role="status" className="toast">{toast}</div>}</>
}
createRoot(document.getElementById('root')).render(<App/>)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
