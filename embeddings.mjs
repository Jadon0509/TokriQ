import {products} from './core.mjs'
import {clean} from './assist.mjs'
let encoder,catalogue
const descriptions=['melty pizza cheese','salad sandwich vegetable','homemade pizza bread crust','pasta seasoning herb','savoury toppings','citrus breakfast drink','cheese sandwich filling','salad curry vegetable','quick wraps lunch','curry garnish','snack kernels','refreshing summer drink','morning toast sandwiches','sweet fruit smoothie breakfast','tea cereal breakfast drink','crunchy fruit lunchbox','salad snack','crunchy salad snack','pulao fragrant dinner','budget dinner','Italian dinner','noodle dinner','breakfast smoothie','raita curd rice','bell pepper toppings','whole grain toast breakfast','milk tea','salad dressing','cooking oil','curry base']
export async function embeddings(text,items,s){
 const src='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2/+esm'
 const {pipeline,env}=await import(/* @vite-ignore */ src)
 env.allowLocalModels=false
 encoder??=await pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2',{device:'wasm',dtype:'q8'})
 const options={pooling:'mean',normalize:true}
 catalogue??=(await encoder(products.map(p=>p.name+' '+p.group+' '+descriptions[p.id]),options)).tolist()
 const feature=(await encoder(text,options)).data
 const cap=Number(clean(text.replace(/,(?=\d{3})/g,'')).match(/(?:under|below|within|upto|₹|rs|budget)\s*₹?\s*(\d+)/)?.[1]??Infinity)
 return items.filter(p=>p.stock&&p.price<=cap&&!s.avoid.includes(p.id)&&!((s.noDairy||/dairy.free|no dairy|without milk/i.test(text))&&p.group==='Dairy')).map(p=>({...p,score:catalogue[p.id].reduce((v,w,k)=>v+w*feature[k],0),why:'Related to '+descriptions[p.id]})).sort((a,b)=>b.score-a.score).slice(0,6)
}
