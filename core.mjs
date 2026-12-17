import models from './models.json' with {type:'json'}
export {models}
export const groups=['All','Fresh','Dairy','Pantry','Bakery','Drinks']
export const products=[
 ['Mozzarella','200 g',149,2,'mozzarella','cheese'],
 ['Cherry tomatoes','250 g',65,1,'cherry_tomatoes','tomato'],
 ['Pizza bases','2 bases',79,4,'pizza_base','base'],
 ['Fresh basil','30 g',39,1,'basil','herb'],
 ['Button mushrooms','200 g',89,1,'mushrooms','topping'],
 ['Orange juice','1 litre',119,5,'orange_juice','juice'],
 ['Cheddar','200 g',125,2,'cheddar_cheese','cheese'],
 ['Tomatoes','500 g',45,1,'tomatoes','tomato'],
 ['Flatbread','2 pieces',55,4,'naan_bread','base'],
 ['Coriander','50 g',25,1,'coriander','herb'],
 ['Sweetcorn','200 g',49,1,'sweetcorn','topping'],
 ['Lemonade','1 litre',79,5,'lemon','juice'],
 ['Brown bread','400 g',55,4,'bread','bread'],
 ['Bananas','6 pieces',60,1,'bananas','fruit'],
 ['Whole milk','500 ml',32,2,'milk','milk'],
 ['Apples','4 pieces',115,1,'apple','fruit'],
 ['Cucumber','2 pieces',42,1,'cucumber','veg'],
 ['Carrots','500 g',48,1,'carrots','veg'],
 ['Basmati rice','1 kg',155,3,'basmati_rice','rice'],
 ['Long grain rice','1 kg',98,3,'rice','rice'],
 ['Penne pasta','500 g',128,3,'penne_rigate','pasta'],
 ['Spaghetti','500 g',110,3,'spaghetti','pasta'],
 ['Greek yogurt','400 g',115,2,'greek_yogurt','yogurt'],
 ['Plain yogurt','400 g',70,2,'yogurt','yogurt'],
 ['Green peppers','250 g',54,1,'green_pepper','topping'],
 ['Whole wheat bread','400 g',85,4,'wholegrain_bread','bread'],
 ['Full cream milk','500 ml',40,2,'milk','milk'],
 ['Olive oil','250 ml',250,3,'olive_oil','oil'],
 ['Sunflower oil','250 ml',65,3,'sunflower_oil','oil'],
 ['Onions','500 g',40,1,'onion','veg']
].map(([name,unit,price,g,img,slot],id)=>({id,name,unit,price,group:groups[g],img,slot,stock:16}))
export const recipes={
 pizza:{name:'Garden pizza',slots:{base:4,cheese:4,tomato:4,herb:8,topping:4},steps:['Heat the oven and slice the vegetables.','Spread crushed tomatoes and layer cheese and toppings.','Bake until the cheese bubbles. Finish with herbs.'],time:30},
 pasta:{name:'Tomato pasta',slots:{pasta:5,tomato:4,cheese:6,herb:8},steps:['Boil pasta and reserve some cooking water.','Simmer chopped tomatoes with a splash of pasta water.','Toss together and top with cheese and herbs.'],time:25},
 rice:{name:'Vegetable pulao',slots:{rice:10,veg:4,topping:4,herb:8,yogurt:5},steps:['Rinse the rice and chop the vegetables.','Cook vegetables and rice with water and spices.','Rest briefly and serve with herbs and yogurt.'],time:40},
 breakfast:{name:'Fruit & toast',slots:{bread:6,fruit:4,milk:2,yogurt:4},steps:['Toast the bread.','Slice fruit and fold into yogurt.','Serve with a glass of milk.'],time:10},
 salad:{name:'Garden salad',slots:{veg:4,tomato:4,herb:8,topping:4,yogurt:6},steps:['Wash and slice the vegetables.','Whisk yogurt with herbs and seasoning.','Dress the salad just before serving.'],time:15}
}
export const money=n=>'₹'+Math.round(n).toLocaleString('en-IN')
export const dot=(m,x)=>m.weights.reduce((v,w,i)=>v+w*x[i],m.bias)
export function classify(q){
 const words=new Set(q.toLowerCase().match(/[a-z]+/g)||[])
 const features=models.terms.map(t=>Number(words.has(t)))
 if(!features.includes(1))return null
 const scores=models.weights.map((w,i)=>dot({weights:w,bias:models.bias[i]},features))
 return models.classes[scores.indexOf(Math.max(...scores))]
}
export function parse(q){
 const text=q.toLowerCase().replace(/(\d),(?=\d{3})/g,'$1')
 const budget=text.match(/(?:₹|rs\.?|inr|budget(?: of)?|under)\s*(\d+)/)?.[1]||text.match(/(\d+)\s*(?:rupees|rupaye|ka budget)/)?.[1]
 const guests=text.match(/(\d+)\s*(?:people|guests|friends|log|dost|persons|servings)/)?.[1]||text.match(/for\s+(\d{1,2})\b/)?.[1]
 return {meal:classify(text),guests:guests?Number(guests):undefined,budget:budget?Number(budget):undefined}
}
export const total=(cart,items)=>Object.entries(cart).reduce((s,[id,n])=>s+items[id].price*n,0)
export function plans(meal,guests,items,pantry){
 if(!recipes[meal]||!Number.isInteger(guests)||guests<1||guests>24)throw Error('Choose 1–24 guests')
 return ['Economy','Balanced','Premium'].map((label,tier)=>{
   const cart={},used={},missing=[]
   for(const [slot,size] of Object.entries({...recipes[meal].slots,...(tier?{juice:5}:{}),...(tier===2&&meal!=='breakfast'?{fruit:4}:{})})){
     let need=Math.ceil(guests/size)
     const options=items.filter(p=>p.slot===slot)
     for(const p of options){
       const n=Math.min(need,pantry[p.id]||0)
       if(n){used[p.id]=n;need-=n}
     }
     if(!need)continue
     if(tier!==1)options.sort((a,b)=>tier===0?a.price-b.price:b.price-a.price)
     for(const p of options){
       const take=Math.min(p.stock,need)
       if(take>0){cart[p.id]=take;need-=take}
       if(!need)break
     }
     if(need)missing.push(slot)
   }
   return {label,cart,used,missing,cost:total(cart,items)}
 })
}
export function swap(order,items,id){
 const p=items[id],qty=order.cart[id]
 if(!qty||order.stage>1)return []
 return items.filter(x=>x.id!==p.id&&x.slot===p.slot&&x.stock>=qty).map(x=>{
   const cart={...order.cart,[x.id]:(order.cart[x.id]||0)+qty}
   delete cart[id]
   const delta=(x.price-order.prices[id])*qty
   return {cart,delta,id:x.id,qty,cost:order.cost+delta,over:order.cost+delta>order.budget}
 }).sort((a,b)=>a.delta-b.delta)
}
export function forecast(orders,items){
 const day=86400000
 return items.map(p=>{
   const packs=n=>orders.reduce((v,o)=>v+(Date.now()-o.time<n*day&&o.stage===3&&!o.refunded?(o.cart[p.id]||0):0),0)
   const rate=Math.max(0,dot(models.demand,[packs(7)/7,packs(28)/28,2/7]))
   return {p,rate:packs(28)?rate:0,days:rate>0?Math.ceil(1/rate):0}
 }).filter(r=>r.rate>0).sort((a,b)=>b.rate-a.rate)
}
export function route(stops){
 let prev=[0,0],dist=0,result=[]
 const remaining=[...stops]
 while(remaining.length){
   const d=p=>Math.hypot(p[0]-prev[0],p[1]-prev[1])
   remaining.sort((a,b)=>d(a)-d(b))
   const next=remaining.shift()
   dist+=d(next);result.push(next);prev=next
 }
 return {result,dist}
}
