import React,{useState as state,useEffect} from 'react'
import {products as P,money as m} from './core.mjs'
import {twin,weekly} from './twin.mjs'
import {plan,defaults} from './intelligence.mjs'
import {Activity,Leaf,ArrowRight,ShieldCheck,Box,Wallet} from 'lucide-react'
export const telemetry={requests:0,errors:0,latencies:[],last:0,failures:[],connection:'Polling'}
export function sample(ms,status){
 const t=telemetry;t.requests++;t.latencies=[...t.latencies,Math.round(ms)].slice(-100)
 if(status>=400||!status){t.errors++;t.failures=[[Date.now(),status],...t.failures].slice(0,6)}
 else t.last=Date.now()
}
export function Monitor({room,api,go}){
 const [data,D]=state(),[clock,C]=state(Date.now()),[error,E]=state('')
 async function load(){try{D(await api({idRoom:room.id,token:room.token,type:'sessions'}));E('')}catch(e){E(e.message)}}
 useEffect(()=>{load();const i=setInterval(()=>C(Date.now()),3000);return()=>clearInterval(i)},[])
 const a=telemetry,times=a.latencies.slice().sort((x,y)=>x-y),h=data?.health
 const warnings=data?.events.filter(e=>/rejected|Suspicious|review|Recovery/.test(e[2]))||[]
 return <><h2>Trust & performance</h2><div className="cards7">
 <article><h3><Activity/> Session health</h3><h2>{times.length?times[Math.ceil(times.length*.95)-1]+' ms':'—'}</h2><small>95th percentile · latest {times.length} requests on this page</small>
 <p>{a.requests} requests · {a.errors} failed or rejected</p><p>{a.connection} · {a.last?'last response '+Math.max(0,Math.floor((clock-a.last)/1000))+'s ago':'connecting'}</p>{a.failures.map(([t,status],i)=><div key={i}>{new Date(t).toLocaleTimeString()} · {status||'Offline'}</div>)}</article>
 <article><h3><ShieldCheck/> Access review</h3><h2>{warnings.length} signals</h2><p>{data?(data.enabled?'Authenticator enabled':'Authenticator optional'):'Checking…'}</p>
 {warnings.slice(0,4).map(([t,r,label],i)=><p key={i}>{label} · {r} · {new Date(t).toLocaleString()}</p>)}<button onClick={()=>go('Security')}>Devices & audit history</button></article>
 <article><h3><Box/> Storage</h3>{h&&<><b>{h.store} · revision {h.revision}</b><p>{h.encrypted?'AES-GCM protected room':'Room migration pending'}</p><small>Most recent automatic snapshot</small><p>{h.last?new Date(+h.last).toLocaleString():'No snapshot yet'}</p><p>One snapshot per active day, seven rotating slots. Stored in the same database.</p></>}
 {error&&<p>{error}</p>}<button onClick={load}>Refresh status</button></article></div></>
}
export function Seasonal({s}){
 const values=weekly(s)
 return <article><h3>Weekly demand pattern</h3>{values.length?<>{values.map(v=><div className="heat7" key={v.date} style={{backgroundSize:100*v.n/Math.max(1,...values.map(x=>x.n))+'% 100%'}}>{v.date} · {v.n} packs</div>)}<small>Based on the past four matching weekdays and the 28-day average. Delivered orders only, excluding refunds.</small></>:<p>Needs deliveries on four distinct days in the last 28 days, including one at least 15 days ago.</p>}</article>
}
export function Twin({s,go,review}){
 const a=twin(s),prefs=s.autopilot||defaults,next=plan(s,prefs)
 const [n,N]=state(0)
 const entries=a.pantry.filter(x=>!n||x.atRisk)
 return <><section className="twin9"><div><small>HOUSEHOLD DIGITAL TWIN</small><h2>What’s left at home?</h2><p>{prefs.people} people · {prefs.style} basket · {m(prefs.monthly)} monthly cap</p><button onClick={()=>go('Fridge')}>Scan a shelf</button> <button onClick={()=>go('Kitchen')}>Edit inventory</button></div>
 <div className="dial9" style={{'--pct':Math.min(100,a.paid*100/prefs.monthly)+'%'}}><div><b>{m(Math.max(0,prefs.monthly-a.paid))}</b><small>left this month</small></div></div></section>
 <div className="cards7"><article><h3><Box/> Pantry</h3><h2>{a.units} packs</h2><p>{a.pantry.length} products logged. Update quantities as you use them.</p></article>
 <article><h3><Leaf/> Expiry risk</h3><h2>{m(a.exposure)}</h2><p>Current replacement value of packs at risk, including expired packs. Without a consumption estimate, we flag packs due within three days.</p></article>
 <article><h3><Wallet/> Month-end estimate</h3><h2>{a.projected==null?'Learning…':m(a.projected)}</h2><p>{m(a.paid)} committed so far. {a.projected==null?'Needs two recent deliveries.':'Forecast uses your last 28 days of delivered spend.'}</p></article></div>
 <div className="split"><article><h3>Use first</h3><button aria-pressed={!!n} onClick={()=>N(!n)}>{n?'All packs':'At risk only'}</button>
 {!entries.length&&<p>{n?'No packs flagged.':'Add pantry items to see runout estimates.'}</p>}
 {entries.map(x=><div className="row" key={x.id}><span>{P[x.id].name} × {x.n}<small>{x.left==null?'No date':x.left<0?'Expired · separate from usable stock':'Use by in '+x.left+' days'} · {x.days==null?'No demand history':'~'+x.days+' days of supply'}</small></span>{!!x.atRisk&&<b>{x.atRisk} at risk</b>}</div>)}</article>
 <article><h3>Next weekly shop</h3><h2>{m(next.receipt.sum)}</h2><p>Prioritizes recent purchases and {prefs.style.toLowerCase()} staples. Excludes blocked items and subtracts usable pantry stock.</p>
 <p>{Object.entries(next.cart).map(([i,n])=>n+' × '+P[i].name).join(' · ')||'No eligible refills within your remaining budget.'}</p>
 <button className="solid" disabled={!next.receipt.sum} onClick={()=>review(next.cart,next.limit,next.discount)}>Replace basket & review</button> <button onClick={()=>go('Auto')}>Adjust plan <ArrowRight size={16}/></button></article></div></>
}
export function Appearance(){
 const [mode,D]=state('auto')
 useEffect(()=>D(localStorage.getItem('theme')||'auto'),[])
 return <label>Theme <select value={mode} onChange={e=>{const v=e.target.value;D(v);localStorage.setItem('theme',v);window.dispatchEvent(new Event('tq-theme'))}}><option value="auto">Use device</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
}
export function useAppearance(){
 useEffect(()=>{
 const media=matchMedia('(prefers-color-scheme: dark)')
 const refresh=()=>{const mode=localStorage.getItem('theme');document.documentElement.dataset.theme=!mode||mode==='auto'?(media.matches?'dark':'light'):mode}
 refresh();media.addEventListener('change',refresh);window.addEventListener('tq-theme',refresh)
 return()=>{media.removeEventListener('change',refresh);window.removeEventListener('tq-theme',refresh)}
 },[])
}
