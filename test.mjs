import {recipes,plans,total,products,parse,swap,route} from './core.mjs'
import assert from 'node:assert/strict'
for(const meal in recipes)for(let count=1;count<=24;count++){
 const baskets=plans(meal,count,products,{})
 for(const b of baskets){
  assert.equal(b.cost,total(b.cart,products))
  assert.deepEqual(b.missing,[])
  for(const [slot,size] of Object.entries(recipes[meal].slots)){
   assert.equal(products.filter(p=>p.slot===slot).reduce((n,p)=>n+(b.cart[p.id]||0),0),Math.ceil(count/size))
  }
 }
}
assert.equal(parse('pizza night for 8 friends ₹1,500').budget,1500)
const b=plans('pizza',8,products,{})[1]
assert.equal(b.cost,1041)
assert.equal(plans('pizza',8,products,{0:2})[1].cost,743)
const o={...b,stage:0,budget:1500,prices:products.map(p=>p.price)}
const a=swap(o,products,0)[0]
assert.equal(a.cost,993)
assert.equal(o.cart[0],2)
assert.equal(swap({...o,stage:2},products,0).length,0)
assert.equal(route([[3,4],[1,0]]).result[0][0],1)
console.log('360 baskets, pantry, recovery and route checks passed')
await import('./check-intelligence.mjs')
