import React,{useState} from 'react'
import {Mic,ImagePlus,Check,Send} from 'lucide-react'
let classifier
export function Voice({onText,lang='en-IN',notify}){
 function listen(){
   const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
   if(!Speech)return notify('Voice unavailable here. Type your request instead.')
   const mic=new Speech()
   mic.lang=lang
   mic.onresult=e=>onText(e.results[0][0].transcript)
   mic.onerror=()=>notify('Speech unavailable. Try typing.')
   mic.start()
   notify('Listening…')
 }
 return <button className="icon" title="Speak using your browser speech service" aria-label="Voice input" onClick={listen}><Mic size={19}/></button>
}
export function Vision({items,accept,damage=false}){
 const [photo,set]=useState(''),[result,choose]=useState(null),[status,update]=useState('')
 async function analyze(){
  update('Downloading CLIP on first use…');choose(null)
  try{
   const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2')
   env.allowLocalModels=false
   classifier??=await pipeline('zero-shot-image-classification','Xenova/clip-vit-base-patch32',{device:'wasm',dtype:'q8'})
   const options=damage?['visibly crushed or torn packaging','intact packaging','unclear image']:items.map(p=>p.name)
   const predictions=await classifier(photo,options)
   choose(predictions.slice(0,3));update('Review the model suggestions. Relative scores can be wrong.')
  }catch{update('Model unavailable. Use manual selection or send a review request.')}
 }
 return <div className="box stack"><div className="flex"><ImagePlus/><b>{damage?'Package check':'Fridge vision'}</b></div>
 <p>{damage?'Check a package photo before requesting a manual review.':'Photograph one ingredient at a time. Select a match to add one pack.'} Local photo processing. The optional CLIP model needs a large first download.</p>
 <input type="file" aria-label="Choose photo" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files[0];if(!f)return;if(f.size>7000000)return update('Use an image under 7 MB');const reader=new FileReader();reader.onload=()=>{set(reader.result);choose(null);update('')};reader.readAsDataURL(f)}}/>
 {photo&&<><img style={{width:'100%',maxHeight:180,objectFit:'contain'}} src={photo} alt="Your selection"/><button disabled={status.startsWith('Downloading')} onClick={analyze}>Analyze with CLIP</button></>}
 <small>{status}</small>{result?.map(r=><button key={r.label} disabled={damage} onClick={()=>accept(items.find(p=>p.name===r.label).id)}>{r.label} · {Math.round(100*r.score)}% {!damage&&<Check size={16}/>}</button>)}</div>
}
export function Support({order,request,notify,chat,save}){
 const [q,set]=useState(''),[lang,language]=useState('en')
 const hindi=lang==='hi'
 function send(text){
  if(!text.trim())return
  const msg=text.toLowerCase()
  let answer=hindi?'ऑर्डर, रिफंड या सामान बदलने के बारे में पूछें।':'Ask about delivery, refunds, stock or your latest order. For a human review, use Orders.'
  if(/refund|return|damage|paise|पैस|रिफंड|खराब/.test(msg))answer=hindi?'डिलीवरी के बाद ऑर्डर में रिव्यू माँगें। रिफंड के लिए मंज़ूरी ज़रूरी है।':'Open Orders after delivery and request review. One case per order. A reviewer must approve any simulated refund. [TQ-02]'
  else if(/order|track|eta|kab|kaha|कब|ऑर्डर|कहाँ|status/.test(msg))answer=order?(hindi?'आपका ऑर्डर ':'Order ')+order.id+' · '+(hindi?['मिल गया','पैक हो रहा है','रास्ते में','डिलीवर हो गया']:['Accepted','Packing','On the road','Delivered'])[order.stage]+(order.stage<3?' · '+order.eta+' min estimate':''):(hindi?'अभी कोई ऑर्डर नहीं है।':'No order yet. Start with a meal plan.')
  else if(/swap|stock|replace|बदल|badal/.test(msg))answer=hindi?'आपकी मंज़ूरी के बाद ही सामान बदलेगा।':'If stock changes before dispatch, review the price difference in Orders. Only an approved swap changes the basket. [TQ-01]'
  else if(/budget|price|cost|बजट/.test(msg))answer=hindi?'प्लानर में लोगों की संख्या और बजट डालें।':'Choose a meal and budget in Planner. Economy picks the cheapest available packs after pantry deductions.'
  save([...chat,{text,answer}].slice(-8));set('')
 }
 return <div className="stack"><select value={lang} onChange={e=>language(e.target.value)} aria-label="Support language"><option value="en">English / Hinglish</option><option value="hi">हिन्दी</option></select>
 <div className="chat">{hindi?'नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?':'Hi! Ask me about your basket or your latest order.'}</div>
 {chat.map(({text,answer},i)=><React.Fragment key={i}><div className="chat me">{text}</div><div className="chat">{answer}</div></React.Fragment>)}
 <div className="chips">{(hindi?['ऑर्डर कहाँ है?','रिफंड','बदलना']:['Track order','Refund rules','Swap items']).map(x=><button key={x} onClick={()=>send(x)}>{x}</button>)}</div>
 <div className="prompt"><input aria-label="Message" value={q} maxLength={300} placeholder="Message TokriQ" onChange={e=>set(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(q)}/><Voice onText={set} lang={hindi?'hi-IN':'en-IN'} notify={notify}/><button aria-label="Send" onClick={()=>send(q)}><Send size={17}/></button></div>
 <button onClick={request}>Order help & reviews</button><a href="https://jadon0509.github.io/Relay-Support/" target="_blank" rel="noreferrer">Explore Relay’s separate support sandbox ↗</a></div>
}
