// app/models.json
var models_default = { terms: ["and", "banana", "birthday", "biryani", "bowl", "box", "breakfast", "brunch", "chahiye", "chawal", "coming", "cucumber", "dinner", "doston", "family", "for", "fresh", "friends", "fruit", "greens", "hai", "home", "indian", "italian", "ka", "ki", "light", "lunch", "make", "margherita", "meal", "morning", "mozzarella", "nashta", "night", "party", "pasta", "penne", "pizza", "pizzeria", "pulao", "quick", "red", "rice", "salad", "sauce", "spaghetti", "subah", "toast", "tomato", "two", "vegetable", "vegetables", "vegetarian"], classes: ["breakfast", "pasta", "pizza", "rice", "salad"], weights: [[0.7629922779224008, 0.008571997314035582, -0.14967236838847747, -0.4548301824141976, -0.33177621125963075, -0.247133629440963, 2.1148458014242113, 1.5608634310344247, -0.21609254062233646, -0.4210467446239751, -0.21958855941041766, -0.11952188751122307, -0.6676310943277508, -0.1113234207508212, -0.28907280149074494, 0.3025947730961797, -0.49004831050605363, -0.21958855941041766, 0.7629922779224008, -0.24502415525302682, -0.3009820414202402, -0.21958855941041766, -0.10745090037666158, -0.26060267586430735, 0.4774282645092955, -0.1113234207508212, -0.11952188751122307, -0.46491742782312695, -0.11649724101679297, -0.4571261349575544, 0.9154123252336728, 1.1856990638729599, -0.16642573551473103, 1.764181523625735, -0.16642573551473103, -0.5919595923589668, -0.661303973009423, -0.48566745727031146, -0.5425089460967771, -0.24156231773096382, -0.4310051189728306, 0.5219567824968544, -0.08912302434030975, -0.36663738245792166, -0.7488904012215574, -0.08912302434030975, -0.48566745727031146, 0.4774282645092955, 0.7629922779224008, -0.11649724101679297, 0.41292767110168205, -0.32525723523753297, -0.24502415525302682, -0.14967236838847747], [-0.18010703124316244, -0.23023741553761493, -0.11778045825918915, -0.36138909748139897, -0.270037623160427, -0.20656064246081007, -0.45877781639029264, -0.36502390208219937, -0.1755985296985615, -0.28223161702831195, -0.1790494422225431, -0.1020105421890699, -0.017233441521784465, -0.08852609283839093, -0.3208950150726571, -0.15926997473035803, -0.40321304360038934, -0.1790494422225431, -0.18010703124316244, -0.20160652180019467, 0.3484772443587026, -0.1790494422225431, -0.08642525319138611, 0.27370659747457654, -0.11292568854612016, -0.08852609283839093, -0.1020105421890699, -0.35807008109031085, 0.3958732953023232, -0.36351717017174046, -0.21590522470696102, -0.28100079584482773, -0.1304062858262619, -0.4149833305180407, -0.1304062858262619, -0.5409167533913013, 2.8283659078415413, 1.7527185791329098, -0.49146032480081053, -0.30665625277356257, -0.3524983084216119, -0.1272278685202929, 0.3065252454558018, -0.36356548138041794, -0.5872641534316841, 0.3065252454558018, 1.7527185791329098, -0.11292568854612016, -0.18010703124316244, 0.3958732953023232, -0.09418578929224329, -0.2736926831243278, -0.20160652180019467, -0.11778045825918915], [-0.2207176587789449, -0.20499303913086814, 0.5146590816261984, -0.4527949765439919, -0.3091187989731122, -0.25128881305367207, -0.5673353953684405, -0.45671742336504645, -0.216596437081236, -0.367373162824075, 0.7603465577721485, -0.12319503691856049, 0.3902566679293184, 0.3850038609691685, -0.518677333889746, -0.18829805910998815, -0.489914298137817, 0.7603465577721485, -0.2207176587789449, -0.2449571490689085, 0.5384192728971533, 0.7603465577721485, -0.09703824953390179, 0.4078911212897649, -0.1380528797883785, 0.3850038609691685, -0.12319503691856049, -0.42368737924926336, -0.10199552726075396, 1.5581767991388598, -0.2644893301166582, -0.3454757531951497, 0.5658236746863419, -0.5123949566264141, 0.5658236746863419, 2.1168437493584067, -0.8709318849438168, -0.4836039974973966, 1.9805914882146138, 1.382205374312269, -0.4300501119559193, -0.1543618606040096, -0.07994688494520975, -0.5419071159513303, -0.7077084255759244, -0.07994688494520975, -0.4836039974973966, -0.1380528797883785, -0.2207176587789449, -0.10199552726075396, -0.11293774244829864, -0.32735504288494444, -0.2449571490689085, 0.5146590816261984], [-0.22875516391330075, 0.35650220523074766, -0.15489619700708362, 1.526971525152412, 0.588897644835339, 0.9250993533093228, -0.6868156474623405, -0.4784785863161901, 0.7314308680889754, 1.3194992940297636, -0.22743929428756432, -0.10060915680967843, 0.7253902162775411, -0.11487126246780209, 1.3430350714637531, -0.3147726248908008, -0.5069822156729487, -0.22743929428756432, -0.22875516391330075, -0.2534911078364743, -0.3843616008948955, -0.22743929428756432, 0.3910402472990683, -0.25529948393404805, -0.13981755416637673, -0.11487126246780209, -0.10060915680967843, 1.1001849334222153, -0.10550091018668627, -0.4766152841963797, -0.2774242485384588, -0.35157527031873764, -0.1671892952569301, -0.5339348698517864, -0.1671892952569301, -0.6115340681848782, -0.8677721120858498, -0.5058611849827594, -0.6017482806532297, -0.6794265336691702, 1.5453839240121172, -0.1489612777609841, -0.08103470972486596, 1.5739444557195943, -1.0530235882118304, -0.08103470972486596, -0.5058611849827594, -0.13981755416637673, -0.22875516391330075, -0.10550091018668627, -0.09881795770462545, 0.6022779931044326, -0.2534911078364743, -0.15489619700708362], [-0.1334124239869927, 0.07015625212370029, -0.09231005797144808, -0.2579572687128232, 0.3220349885578309, -0.22011626835387751, -0.40191694220313706, -0.26064351927098867, -0.12314336068684172, -0.24884776955340157, -0.13426926185162352, 0.4453366234285319, -0.43078234835732443, -0.0702830849121544, -0.214389921010605, 0.359745885634967, 1.8901578679172082, -0.13426926185162352, -0.1334124239869927, 0.9450789339586041, -0.2015528749407195, -0.13426926185162352, -0.10012584419711881, -0.16569555896598592, -0.08663214200841969, -0.0702830849121544, 0.4453366234285319, 0.14648995474048546, -0.07187961683808994, -0.2609182098131856, -0.1575935218715948, -0.20764724451424463, -0.10180235808841905, -0.30286836662949335, -0.10180235808841905, -0.37243333542325974, -0.42835793780245135, -0.2775859393824428, -0.34487393666379645, -0.15456027013857307, -0.3318303846617561, -0.09140577561156758, -0.056420626445416254, -0.3018344759299242, 3.096886568440996, -0.056420626445416254, -0.2775859393824428, -0.08663214200841969, -0.1334124239869927, -0.07187961683808994, -0.10698618165651474, 0.3240269681423723, 0.9450789339586041, -0.09231005797144808]], bias: [0.20743883182036532, -0.1299649949922146, 0.21811964971274322, 0.2713599547458193, -0.5669534412867159], intent: 1, phrases: 45, eta: { weights: [3.5036406266466398, 1.9853672482612514, 1.0008896129270861, 3.9764303565200385], bias: 1.966094194719684, mae: 1.614 }, demand: { weights: [0.6580992573535234, 0.32763382695088006, 0.14428375760540205], bias: 0.036581534057509746, mae: 1.041 }, risk: { weights: [0.001310331095018594, 1.5728926564254786, 2.8127282015634183], bias: -17.853053727352062, accuracy: 0.935 } };

// app/core.mjs
var groups = ["All", "Fresh", "Dairy", "Pantry", "Bakery", "Drinks"];
var products = [
  ["Mozzarella", "200 g", 149, 2, "mozzarella", "cheese"],
  ["Cherry tomatoes", "250 g", 65, 1, "cherry_tomatoes", "tomato"],
  ["Pizza bases", "2 bases", 79, 4, "pizza_base", "base"],
  ["Fresh basil", "30 g", 39, 1, "basil", "herb"],
  ["Button mushrooms", "200 g", 89, 1, "mushrooms", "topping"],
  ["Orange juice", "1 litre", 119, 5, "orange_juice", "juice"],
  ["Cheddar", "200 g", 125, 2, "cheddar_cheese", "cheese"],
  ["Tomatoes", "500 g", 45, 1, "tomatoes", "tomato"],
  ["Flatbread", "2 pieces", 55, 4, "naan_bread", "base"],
  ["Coriander", "50 g", 25, 1, "coriander", "herb"],
  ["Sweetcorn", "200 g", 49, 1, "sweetcorn", "topping"],
  ["Lemonade", "1 litre", 79, 5, "lemon", "juice"],
  ["Brown bread", "400 g", 55, 4, "bread", "bread"],
  ["Bananas", "6 pieces", 60, 1, "bananas", "fruit"],
  ["Whole milk", "500 ml", 32, 2, "milk", "milk"],
  ["Apples", "4 pieces", 115, 1, "apple", "fruit"],
  ["Cucumber", "2 pieces", 42, 1, "cucumber", "veg"],
  ["Carrots", "500 g", 48, 1, "carrots", "veg"],
  ["Basmati rice", "1 kg", 155, 3, "basmati_rice", "rice"],
  ["Long grain rice", "1 kg", 98, 3, "rice", "rice"],
  ["Penne pasta", "500 g", 128, 3, "penne_rigate", "pasta"],
  ["Spaghetti", "500 g", 110, 3, "spaghetti", "pasta"],
  ["Greek yogurt", "400 g", 115, 2, "greek_yogurt", "yogurt"],
  ["Plain yogurt", "400 g", 70, 2, "yogurt", "yogurt"],
  ["Green peppers", "250 g", 54, 1, "green_pepper", "topping"],
  ["Whole wheat bread", "400 g", 85, 4, "wholegrain_bread", "bread"],
  ["Full cream milk", "500 ml", 40, 2, "milk", "milk"],
  ["Olive oil", "250 ml", 250, 3, "olive_oil", "oil"],
  ["Sunflower oil", "250 ml", 65, 3, "sunflower_oil", "oil"],
  ["Onions", "500 g", 40, 1, "onion", "veg"]
].map(([name, unit, price, g, img, slot], id) => ({ id, name, unit, price, group: groups[g], img, slot, stock: 16 }));
var recipes = {
  pizza: { name: "Garden pizza", slots: { base: 4, cheese: 4, tomato: 4, herb: 8, topping: 4 }, steps: ["Heat the oven and slice the vegetables.", "Spread crushed tomatoes and layer cheese and toppings.", "Bake until the cheese bubbles. Finish with herbs."], time: 30 },
  pasta: { name: "Tomato pasta", slots: { pasta: 5, tomato: 4, cheese: 6, herb: 8 }, steps: ["Boil pasta and reserve some cooking water.", "Simmer chopped tomatoes with a splash of pasta water.", "Toss together and top with cheese and herbs."], time: 25 },
  rice: { name: "Vegetable pulao", slots: { rice: 10, veg: 4, topping: 4, herb: 8, yogurt: 5 }, steps: ["Rinse the rice and chop the vegetables.", "Cook vegetables and rice with water and spices.", "Rest briefly and serve with herbs and yogurt."], time: 40 },
  breakfast: { name: "Fruit & toast", slots: { bread: 6, fruit: 4, milk: 2, yogurt: 4 }, steps: ["Toast the bread.", "Slice fruit and fold into yogurt.", "Serve with a glass of milk."], time: 10 },
  salad: { name: "Garden salad", slots: { veg: 4, tomato: 4, herb: 8, topping: 4, yogurt: 6 }, steps: ["Wash and slice the vegetables.", "Whisk yogurt with herbs and seasoning.", "Dress the salad just before serving."], time: 15 }
};
var dot = (m, x) => m.weights.reduce((v, w, i) => v + w * x[i], m.bias);
var total = (cart, items) => Object.entries(cart).reduce((s, [id, n]) => s + items[id].price * n, 0);
function forecast(orders, items) {
  const day2 = 864e5;
  return items.map((p) => {
    const packs = (n) => orders.reduce((v, o) => v + (Date.now() - o.time < n * day2 && o.stage === 3 && !o.refunded ? o.cart[p.id] || 0 : 0), 0);
    const rate = Math.max(0, dot(models_default.demand, [packs(7) / 7, packs(28) / 28, 2 / 7]));
    return { p, rate: packs(28) ? rate : 0, days: rate > 0 ? Math.ceil(1 / rate) : 0 };
  }).filter((r) => r.rate > 0).sort((a, b) => b.rate - a.rate);
}

// app/logic.mjs
var stages = ["Placed", "Packing", "Ready", "On the way", "Delivered", "Cancelled"];
function bill(cart, mode, coupon, list = products, credit = 0) {
  const sub = total(cart, list), fee = !sub || mode === "Pickup" || sub >= (list.plus ? 199 : 499) ? 0 : 29, off = coupon && sub >= 399 ? 40 : 0;
  const redeemed = Math.min(credit, sub);
  return { sub, fee, off, redeemed, sum: sub ? Math.max(0, sub + fee - off - redeemed) : 0 };
}
function rescue(cart, stock, id, mode, coupon, cap, avoid = [], list = products, credit = 0) {
  const q = cart[id];
  return products.filter((p) => q && p.slot === products[id].slot && p.id != id && !avoid.includes(p.id) && stock[p.id] >= (cart[p.id] || 0) + q).map((p) => {
    const next = { ...cart, [p.id]: (cart[p.id] || 0) + q };
    delete next[id];
    return { p, next, ...bill(next, mode, coupon, list, credit) };
  }).filter((a) => a.sum <= cap).sort((a, b) => a.sum - b.sum);
}

// app/life.mjs
var day = (t) => new Date(t + 198e5).toISOString().slice(0, 10);
var today = () => day(Date.now());
function priceList(discount = 0, context = {}) {
  const list = products.map((p) => ({ ...p, price: context.prices?.[p.id] ?? Math.round(p.price * (100 - Math.max(discount, context.markdown?.[p.id] || 0)) / 100) }));
  list.plus = !!context.plus;
  return list;
}
function score(s, amount) {
  const recent = s.orders.filter((o) => Date.now() - o.events[0][0] < 36e5).length;
  const claims = (s.tickets || []).filter((t) => t.reason === "Refund").length;
  return { recent, claims, value: Math.round(100 / (1 + Math.exp(-dot(models_default.risk, [amount, Math.min(recent, 6), Math.min(claims, 4)])))) };
}
function split(sum, n) {
  return Array.from({ length: n }, (_, i) => Math.floor(sum / n) + (i < sum % n ? 1 : 0));
}
var menu = {
  ...recipes,
  toast: { name: "Banana toast", slots: { bread: 6, fruit: 6 }, time: 8, steps: ["Toast bread. Top with sliced bananas."] },
  bowl: { name: "Tomato rice", slots: { rice: 10, tomato: 6, veg: 8, herb: 12 }, time: 25, steps: ["Cook rice. Saut\xE9 chopped vegetables with spices, fold into rice and finish with herbs."] },
  curd: { name: "Yogurt rice", slots: { rice: 10, yogurt: 5, herb: 12 }, time: 20, steps: ["Cook rice and cool. Fold in yogurt with seasoning and chopped herbs."] },
  corn: { name: "Sweetcorn pilaf", slots: { rice: 10, topping: 6, veg: 6 }, time: 25, steps: ["Saut\xE9 the vegetables and topping. Add rinsed rice, water and spices and simmer until tender."] },
  rolls: { name: "Tomato toast", slots: { bread: 6, tomato: 6, herb: 10 }, time: 10, steps: ["Chop tomatoes and herbs. Pile onto hot toast with seasoning."] }
};

// app/agents.mjs
var pairs = Object.entries;
function inventoryAgent(s, base, keep, pantry) {
  const cart = {}, used = {}, missing = [], changes = [], available = s.stock.slice(), list = priceList(s.discount, s);
  for (const [i, n] of pairs(base).sort(([a], [b]) => Number(keep.includes(+b)) - Number(keep.includes(+a)))) {
    const item = products[i], home = s.pantry[i];
    const left = pantry && home && !(s.noDairy && products[i].group === "Dairy") && !s.avoid.includes(+i) && (!home.until || home.until >= today()) ? Math.min(n, home.n) : 0;
    if (left) used[i] = left;
    let needed = n - left;
    const options = list.filter((p) => !(s.noDairy && p.group === "Dairy") && !s.avoid.includes(p.id) && (p.id == i || !keep.includes(+i) && p.slot === item.slot && p.unit === item.unit)).sort((a, b) => a.price - b.price || Number(b.id == i) - Number(a.id == i));
    for (const p of options) {
      const take = Math.min(needed, available[p.id]);
      if (take > 0) {
        available[p.id] -= take;
        needed -= take;
        cart[p.id] = (cart[p.id] || 0) + take;
        if (p.id != i) changes.push({ from: +i, to: p.id, n: take });
      }
    }
    if (needed) missing.push({ id: +i, n: needed });
  }
  return { cart, used, missing, changes };
}
function negotiator(s, cart, target) {
  const rate = s.discount || 0, quote = (d) => bill(cart, "Express", true, priceList(d, s));
  const ceiling = quote(0).sub >= 399 ? Math.max(rate, s.ceiling || 0) : rate;
  let discount = rate;
  while (discount < ceiling && quote(discount).sum > target) discount++;
  let best = { discount: rate, receipt: quote(rate) };
  for (let d = rate; d <= discount; d++) {
    const receipt = quote(d);
    if (receipt.sum < best.receipt.sum) best = { discount: d, receipt };
  }
  return best;
}

// app/fulfil.mjs
var hubs = [["Central \u2022 Sector 18", 28.5706, 77.326], ["North \u2022 Sector 62", 28.6276, 77.372], ["East \u2022 Sector 76", 28.572, 77.38], ["Delhi \u2022 CP", 28.6328, 77.2197], ["Gurugram \u2022 Sector 29", 28.466, 77.064]];
var zones = [["Sector 18", 28.57, 77.32], ["Sector 15", 28.581, 77.312], ["Sector 62", 28.626, 77.367], ["Sector 63", 28.63, 77.386], ["Sector 75", 28.578, 77.378], ["Sector 76", 28.574, 77.385], ["Connaught Place", 28.632, 77.217], ["Mandi House", 28.625, 77.234], ["Sector 29", 28.468, 77.063], ["IFFCO Chowk", 28.472, 77.072]];
function nearby(lat, lon, choices = hubs) {
  return choices.map(([name, a, b], id) => ({ id, name, km: Math.hypot((a - lat) * 111, (b - lon) * 97) })).sort((a, b) => a.km - b.km)[0];
}
function service(zone, orders = []) {
  const [, a, b] = zones[zone], h = nearby(a, b);
  return { ...h, eta: Math.ceil(7 + h.km * 3) + Math.min(15, orders.filter((o) => o.stage < 2 && o.hub === h.id).length * 2) };
}
var isRider = (r) => r === "Rider" || r.startsWith("Courier-");
function prepare(s) {
  s.zone ??= 0;
  s.hub ??= 0;
  s.depots ??= {};
  s.wallet ??= 5e3;
  s.ledger ??= [];
  s.drivers ??= { Rider: { name: "Rider 1", online: false, hub: 0 } };
  for (const o of s.orders) o.hub ??= 0;
}
function inventory(s, hub) {
  return hub === s.hub ? s.stock : s.depots[hub] ??= products.map((p, i) => 6 + (i * 7 + hub * 4) % 19);
}
function pay(s, o, n, reason) {
  if (!n) return;
  if (s.wallet < n) throw Error("Insufficient pilot credits. Select pay at handoff.");
  s.wallet -= n;
  s.ledger = [[Date.now(), o.id, -n, reason], ...s.ledger].slice(0, 100);
}
var check = (v, msg = "Action unavailable") => {
  if (!v) throw Error(msg);
};
function allocate(s) {
  const load = (k) => s.orders.filter((o) => o.driver === k && [2, 3].includes(o.stage)).length;
  for (const o of [...s.orders].reverse()) {
    if (o.stage !== 2 || o.mode === "Pickup" || o.driver) continue;
    const eligible = Object.keys(s.drivers).filter((k) => s.drivers[k].online && s.drivers[k].hub === o.hub && !o.skipped?.includes(k) && load(k) < 3);
    const driver = eligible.sort((a, b) => load(a) - load(b))[0];
    if (driver) {
      o.driver = driver;
      o.accepted = false;
      o.events.push([Date.now(), "Offered to " + s.drivers[driver].name]);
    }
  }
}
var sku = (i) => "TQ-" + String(+i + 1).padStart(4, "0");
function logistics(s, r, a) {
  const owner = r === "Customer", seller = r === "Seller", driver = s.drivers[r], o = s.orders.find((x) => x.id === a.order), time = Date.now();
  switch (a.type) {
    case "area": {
      check(owner && Number.isInteger(a.zone) && zones[a.zone]);
      const target = service(a.zone).id, stock = inventory(s, target);
      if (target !== s.hub) {
        check(Object.entries(s.cart).every(([i, n]) => stock[i] >= n), "Some packs are unavailable here. Update the basket before switching.");
        s.depots[s.hub] = s.stock;
        s.stock = stock;
        delete s.depots[target];
        s.hub = target;
      }
      s.zone = a.zone;
      break;
    }
    case "addRider": {
      check(owner && Object.keys(s.drivers).length < 6 && typeof a.name === "string" && a.name.trim() && a.name.length <= 20);
      const k = "Courier-" + crypto.randomUUID().slice(0, 10);
      s.drivers[k] = { name: a.name, online: false, hub: s.hub };
      s.keys[k] = crypto.randomUUID();
      break;
    }
    case "duty": {
      check(driver && Number.isInteger(a.hub) && hubs[a.hub]);
      check(!s.orders.some((x) => x.driver === r && x.stage === 3), "Finish active deliveries first.");
      driver.online = !!a.online;
      driver.hub = a.hub;
      for (const x of s.orders) if (x.stage === 2 && x.driver === r && (!driver.online || driver.hub !== x.hub)) {
        delete x.driver;
        x.accepted = false;
      }
      break;
    }
    case "retryDispatch":
      check(seller && o?.stage === 2 && !o.driver);
      o.skipped = [];
      break;
    case "respond":
      check(driver && o?.driver === r && o.stage === 2 && !o.accepted);
      if (a.accept) {
        o.accepted = true;
        o.events.push([time, "Rider accepted"]);
      } else {
        o.skipped = [...o.skipped || [], r];
        delete o.driver;
        o.events.push([time, "Reassigning rider"]);
      }
      break;
    case "pick": {
      check(seller && o?.stage === 1 && o.issue === null);
      const i = Object.keys(o.cart).find((k) => sku(k) === a.sku);
      check(i !== void 0, "Wrong product for this order.");
      o.picked ??= {};
      check((o.picked[i] || 0) < o.cart[i], "All packs of this item are checked.");
      o.picked[i] = (o.picked[i] || 0) + 1;
      break;
    }
    case "expiry": {
      check(seller && Number.isInteger(a.id) && products[a.id] && typeof a.date === "string" && (!a.date || /^\d{4}-\d\d-\d\d$/.test(a.date)));
      s.expiries ??= {};
      s.expiries[s.hub] ??= {};
      s.expiries[s.hub][a.id] = a.date;
      break;
    }
    case "handoverReset":
      check(seller && o?.stage === 2);
      o.handoff = pin();
      o.attempts = 0;
      break;
    case "refund": {
      const ticket = s.tickets.find((x) => x.order === o?.id && x.reason === "Refund");
      check(seller && ticket && o?.stage === 4 && !o.refunded, "Delivered orders with a refund request only.");
      pay(s, o, -o.receipt.sum, "Refund \u2022 pilot credits");
      o.refunded = true;
      s.points = Math.max(0, s.points - Math.floor(o.receipt.sum / 10)) + (o.credit ? 50 : 0);
      ticket.status = "Resolved";
      ticket.reply = "Refunded to the pilot wallet.";
      o.events.push([time, "Refunded to pilot wallet"]);
      break;
    }
    default:
      return false;
  }
  allocate(s);
  s.audit = [[time, r, a.type], ...s.audit].slice(0, 40);
  return true;
}
var pin = () => String(1e5 + crypto.getRandomValues(new Uint32Array(1))[0] % 9e5);

// app/assist.mjs
var aliases = ["mozzarella|\u092E\u094B\u091C\u0930\u0947\u0932\u093E", "cherry tomatoes|\u091A\u0947\u0930\u0940 \u091F\u092E\u093E\u091F\u0930", "pizza base|\u092A\u093F\u091C\u094D\u091C\u093E \u092C\u0947\u0938", "basil|\u092C\u0947\u0938\u093F\u0932", "mushrooms|mushroom|\u092E\u0936\u0930\u0942\u092E", "orange juice|santre ka juice|\u0938\u0902\u0924\u0930\u0947 \u0915\u093E \u091C\u0942\u0938", "cheddar|cheese|\u091A\u0940\u091C\u093C|\u092A\u0928\u0940\u0930 \u091A\u0940\u091C", "tomato|tomatoes|tamatar|\u091F\u092E\u093E\u091F\u0930", "naan|flatbread|\u0928\u093E\u0928", "dhania|coriander|\u0927\u0928\u093F\u092F\u093E", "corn|sweetcorn|\u092E\u0915\u094D\u0915\u093E", "lemonade|nimbu pani|\u0928\u0940\u0902\u092C\u0942 \u092A\u093E\u0928\u0940", "bread|\u092C\u094D\u0930\u0947\u0921", "banana|bananas|kele|kela|\u0915\u0947\u0932\u093E|\u0915\u0947\u0932\u0947", "milk|doodh|dudh|\u0926\u0942\u0927", "apple|apples|seb|\u0938\u0947\u092C", "cucumber|kheera|\u0916\u0940\u0930\u093E", "carrot|carrots|gajar|\u0917\u093E\u091C\u0930", "basmati|basmati rice|\u092C\u093E\u0938\u092E\u0924\u0940 \u091A\u093E\u0935\u0932", "rice|chawal|\u091A\u093E\u0935\u0932", "pasta|penne|\u092A\u093E\u0938\u094D\u0924\u093E", "spaghetti|\u0938\u094D\u092A\u0947\u0917\u0947\u091F\u0940", "greek yogurt|\u0917\u094D\u0930\u0940\u0915 \u092F\u094B\u0917\u0930\u094D\u091F", "curd|yogurt|dahi|\u0926\u0939\u0940", "capsicum|green peppers|\u0936\u093F\u092E\u0932\u093E \u092E\u093F\u0930\u094D\u091A", "whole wheat bread|\u0917\u0947\u0939\u0942\u0902 \u092C\u094D\u0930\u0947\u0921", "full cream milk|\u092B\u0941\u0932 \u0915\u094D\u0930\u0940\u092E \u0926\u0942\u0927", "olive oil|\u091C\u0948\u0924\u0942\u0928 \u0924\u0947\u0932", "oil|sunflower oil|\u0924\u0947\u0932", "onion|onions|pyaz|pyaaz|\u092A\u094D\u092F\u093E\u091C|\u092A\u094D\u092F\u093E\u091C\u093C"];
var numerals = ["zero|\u0936\u0942\u0928\u094D\u092F", "one|ek|\u090F\u0915", "two|do|\u0926\u094B", "three|teen|\u0924\u0940\u0928", "four|char|\u091A\u093E\u0930", "five|paanch|\u092A\u093E\u0902\u091A|\u092A\u093E\u0901\u091A", "six|chhe|\u091B\u0939", "seven|saat|\u0938\u093E\u0924", "eight|aath|\u0906\u0920", "nine|nau|\u0928\u094C", "ten|das|\u0926\u0938"];
var names = products.flatMap((p, i) => [p.name.toLowerCase(), ...aliases[i].split("|")].map((w) => [w, i])).sort((a, b) => b[0].length - a[0].length);
function clean(x) {
  let y = x.toLowerCase().replace(/[०-९]/g, (n) => String(n.charCodeAt(0) - 2406)).replace(/[^\p{L}\p{M}\d₹]+/gu, " ").trim();
  return y.split(/\s+/).map((w) => {
    const n = numerals.findIndex((a) => a.split("|").includes(w));
    return n < 0 ? w : n;
  }).join(" ");
}

// app/intelligence.mjs
var defaults = { people: 2, monthly: 8e3, weekly: 2e3, style: "Balanced", weekday: 6 };
function settings(x) {
  const { people, monthly, weekly, style, weekday } = x || {};
  const valid3 = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  if (!valid3(people, 1, 12) || !valid3(monthly, 1, 1e5) || !valid3(weekly, 1, monthly) || !valid3(weekday, 0, 6) || !["Balanced", "Fresh", "Staples"].includes(style)) throw Error("Use 1\u201312 people and a weekly cap within your monthly budget (up to \u20B9100,000).");
  return { people, monthly, weekly, style, weekday };
}
function spent(s, now = Date.now()) {
  const month = day(now).slice(0, 7);
  return s.orders.filter((o) => o.stage !== 5 && !o.refunded && day(o.events[0][0]).startsWith(month)).reduce((a, o) => a + o.receipt.sum, 0);
}
function depletion(s, now = Date.now()) {
  const orders = s.orders.filter((o) => o.stage === 4 && !o.refunded).map((o) => ({ stage: 3, time: o.events.find((e) => e[1] === "Delivered")?.[0] || o.events.at(-1)[0], cart: o.cart }));
  return forecast(orders, products).filter(({ p }) => !s.avoid.includes(p.id) && !(s.noDairy && p.group === "Dairy")).map(({ p, rate }) => {
    const v = s.pantry[p.id], left = v && (!v.until || v.until >= day(now)) ? v.n : 0;
    return { id: p.id, rate, left, days: Math.ceil(left / rate), need: Math.ceil(rate * 7) };
  });
}
function plan(s, input, now = Date.now()) {
  const prefs = settings(input), { people, weekly, monthly, style } = prefs, paid = spent(s, now), limit = Math.max(0, Math.min(weekly, monthly - paid));
  const list = priceList(s.discount, s), rows = depletion(s, now);
  const ids = { Balanced: [19, 12, 7, 29, 13, 14, 16, 17, 23, 20, 10, 28], Fresh: [16, 13, 7, 17, 15, 24, 12, 19, 23, 5, 9, 4], Staples: [19, 29, 12, 7, 28, 20, 14, 18, 10, 13] }[style];
  const base = {};
  for (const x of rows) base[x.id] = Math.min(30, x.need);
  for (const id of ids) if (!s.avoid.includes(id) && !(s.noDairy && products[id].group === "Dairy")) base[id] = Math.max(base[id] || 0, Math.ceil(people / ([19, 20, 28, 18].includes(id) ? 5 : 2)));
  const priority = [.../* @__PURE__ */ new Set([...rows.map((x) => x.id), ...ids])].filter((i) => base[i]);
  const proposal = inventoryAgent(s, base, [16, 17, 29, 13, 15, 10, 24], true);
  const cart = {}, deferred = {};
  const order = [...new Set(priority.flatMap((i) => [i, ...proposal.changes.filter((x) => x.from === i).map((x) => x.to)]))];
  const left = { ...proposal.cart };
  let proceed = true;
  while (proceed) {
    proceed = false;
    for (const i of order) if (left[i]) {
      const candidate = { ...cart, [i]: (cart[i] || 0) + 1 };
      if (negotiator(s, candidate, limit).receipt.sum <= limit) {
        cart[i] = candidate[i];
        left[i]--;
        proceed = true;
      }
    }
  }
  for (const [i, n] of Object.entries(left)) if (n) deferred[i] = n;
  const full = negotiator(s, proposal.cart, limit);
  if (full.receipt.sum <= limit) {
    Object.assign(cart, proposal.cart);
    for (const k of Object.keys(deferred)) delete deferred[k];
  }
  const offer = negotiator(s, cart, limit), original = bill(cart, "Express", true, list).sum;
  return { ...proposal, ...offer, cart, rows, paid, limit, deferred, original, changes: proposal.changes.filter((x) => cart[x.to]), prefs };
}
function parseRequest(q, current) {
  const text = clean(q.replace(/,(?=\d{3})/g, "")), out = { ...current };
  const people = text.match(/(\d+)\s*(?:people|persons?|लोग|members|log|adults)/)?.[1] || text.match(/(?:family of|for|family)\s*(\d+)/)?.[1];
  const amount = text.match(/(?:₹|rs|under|inr|budget)\s*(\d+)/)?.[1] || text.match(/(\d+)\s*(?:rupees|रुप|rs)/)?.[1];
  if (people) out.people = +people;
  if (amount) {
    if (/month|मही|mahina/.test(text)) {
      out.monthly = +amount;
      out.weekly = Math.floor(+amount / 4);
    } else out.weekly = +amount;
  }
  if (/fresh|फल|fruits/.test(text)) out.style = "Fresh";
  if (/staples|ration|राशन/.test(text)) out.style = "Staples";
  if (/balanced/.test(text)) out.style = "Balanced";
  return out;
}
function evaluateRisk(o) {
  const { value = 0, recent = 0, claims = 0 } = o.risk || {};
  return { value, reasons: [recent >= 3 && "3+ orders in an hour", claims >= 2 && "Multiple refund requests", value >= 65 && "Elevated model score"].filter(Boolean) };
}
function answer(s, q, previous = "") {
  const o = s.orders[0], total2 = bill(s.cart, "Express", true, priceList(s.discount, s)).sum;
  const docs = [
    ["Refund", "refund return damaged broken \u0916\u0930\u093E\u092C \u0930\u093F\u092B\u0902\u0921 kharab paisa", "Help", o ? o.refunded ? "This order was refunded." : "Send a refund request in Help. The seller reviews delivered orders. Pilot wallet credits return to the pilot wallet." : "There is no order to refund."],
    ["Delivery", "where order orders track status late delivery kaha kab \u0915\u0939\u093E\u0901 \u0911\u0930\u094D\u0921\u0930", "Orders", o ? "Latest order #" + o.id + " is " + ["placed", "being packed", "ready", "on the way", "delivered", "cancelled"][o.stage] + ". " + (o.stage === 3 ? "Current rider location needs rider consent." : "") : "No orders yet."],
    ["Cancellation", "cancel cancellation stop \u0930\u0926\u094D\u0926", "Orders", o && o.stage < 3 ? "Open Orders and choose Cancel order before dispatch." : "No cancellable latest order. Check earlier orders in Orders."],
    ["Fee policy", "fee fees shipping charges cost charge delivery \u0936\u0941\u0932\u094D\u0915 free plus", "Club", "Express delivery costs \u20B929 below \u20B9" + (s.plus ? 199 : 499) + ". Pickup has no delivery fee. Your basket is \u20B9" + total2 + " with applicable Express offers."],
    ["Savings", "discount coupon meal40 save offer cheaper \u0938\u0938\u094D\u0924\u093E", "FutureCart", "MEAL40 takes \u20B940 off eligible baskets from \u20B9399. FutureCart compares alternatives within seller limits."],
    ["Schedule", "refill recurring subscription daily repeat schedule weekly \u0926\u0942\u0927", "Club", "Refills run at the next workspace sync within one hour of the slot. Manage or pause them in My TokriQ."],
    ["Budget", "budget basket cart \u0915\u093F\u0924\u0928\u093E kitna total price", "Basket", "Current Express estimate is \u20B9" + total2 + ". Review stock and your spending cap before placing a test order."],
    ["Pantry", "pantry fridge photo scan expiry camera", "Fridge", "Review the detected ingredients before saving. Confirmed pantry quantities reduce the next shopping list."],
    ["Payments", "payment pay wallet money upi cash balance", "Account", "Pilot credits available \u20B9" + s.wallet + ". Orders use simulated credits or test COD. No real money moves."]
  ];
  const terms = new Set(clean(q).split(" ")), matches = docs.map(([title, keys, tab, body]) => {
    const words = keys.split(" "), score2 = words.filter((w) => terms.has(w)).reduce((sum, w) => sum + 1 / docs.filter((d) => d[1].split(" ").includes(w)).length, 0);
    return { title, tab, body, score: score2 };
  }).sort((a, b) => b.score - a.score);
  if (matches[0].score) return matches[0];
  if (previous && /how|why|more|kaise|कैसे|what next/i.test(q)) return matches.find((x) => x.title === previous);
  return { body: "Try \u201CWhere is my order?\u201D, \u201Cdelivery fee\u201D or \u201Crefund\u201D. I could not match this question to a store policy." };
}

// app/business.mjs
var valid = (v, msg = "Action unavailable") => {
  if (!v) throw Error(msg);
};
var timeCode = () => crypto.randomUUID().slice(0, 12);
function businessInit(s) {
  s.recurring ??= [];
  s.watches ??= {};
  s.historyLog ??= [];
  s.costs ??= {};
  s.clearance ??= {};
  s.alerts ??= [];
  s.plus ??= false;
  s.noDairy ??= false;
}
function rates(s) {
  const date = today(), out = {};
  for (const [i, v] of Object.entries(s.clearance?.[s.hub] || {})) {
    const d = s.expiries?.[s.hub]?.[i];
    if (d && d >= date && d <= day(Date.now() + 3 * 864e5) && v) out[i] = v;
  }
  return out;
}
function recordPrices(s) {
  const prices = priceList(s.discount, { markdown: rates(s) }).map((p) => p.price);
  const before = s.historyLog.find((x) => x.hub === s.hub);
  if (before && prices.every((n, i) => n === before.prices[i])) return;
  s.historyLog = [{ t: Date.now(), hub: s.hub, prices }, ...s.historyLog].slice(0, 90);
  for (const [i, t] of Object.entries(s.watches)) {
    if (before && prices[i] <= t && before.prices[i] > t) {
      s.alerts.unshift({ id: timeCode(), t: Date.now(), product: +i, price: prices[i], hub: s.hub });
    }
  }
  s.alerts = s.alerts.slice(0, 20);
}
function business(s, r, a) {
  const { type, id, n } = a, customer = r === "Customer", seller = r === "Seller", product = Number.isInteger(id) && products[id], now = Date.now();
  switch (type) {
    case "autoPrefs":
      valid(customer);
      s.autopilot = settings(a.prefs);
      break;
    case "checkRisk": {
      const o = s.orders.find((o2) => o2.id === a.order);
      valid(seller && o && ["Reviewed", "Needs follow-up"].includes(a.result));
      o.manualReview = { result: a.result, time: now };
      break;
    }
    case "fridge": {
      valid((customer || r.startsWith("Family-")) && a.packs && typeof a.packs === "object" && Object.keys(a.packs).length > 0);
      for (const [i, num] of Object.entries(a.packs)) {
        valid(products[i]?.id === +i && Number.isInteger(num) && num > 0 && num <= 99 && num + (s.pantry[i]?.n || 0) <= 999, "Check pack counts");
        valid(!s.pantry[i]?.until || s.pantry[i].until >= today(), "Remove expired packs first");
      }
      for (const [i, num] of Object.entries(a.packs)) s.pantry[i] = { n: (s.pantry[i]?.n || 0) + num, until: s.pantry[i]?.until || "" };
      break;
    }
    case "member":
      valid(customer);
      s.plus = !!a.enabled;
      break;
    case "diet":
      valid(customer);
      s.noDairy = !!a.enabled;
      if (s.noDairy) {
        for (const i of Object.keys(s.cart)) if (products[i].group === "Dairy") delete s.cart[i];
      }
      break;
    case "sellerProfile":
      valid(seller && typeof a.name === "string" && a.name.trim() && a.name.length <= 45 && typeof a.hours === "string" && a.hours.length <= 60);
      s.shopInfo = { name: a.name.trim(), hours: a.hours, submitted: now, approved: false };
      break;
    case "approveShop":
      valid(customer && s.shopInfo);
      s.shopInfo.approved = !!a.approve;
      break;
    case "cost":
      valid(seller && product && Number.isInteger(n) && n >= 0 && n <= 1e4);
      s.costs[id] = n;
      break;
    case "rescuePrice": {
      const d = s.expiries?.[s.hub]?.[id];
      valid(seller && product && Number.isInteger(n) && n >= 0 && n <= 70 && (n === 0 || d && d >= today() && d <= day(now + 3 * 864e5)), "Set a use-by date within three days first.");
      s.clearance[s.hub] ??= {};
      s.clearance[s.hub][id] = n;
      break;
    }
    case "watch":
      valid(customer && product && Number.isInteger(n) && n >= 0 && n < 1e4);
      if (n) s.watches[id] = n;
      else delete s.watches[id];
      break;
    case "clearAlerts":
      valid(customer);
      s.alerts = [];
      break;
    case "schedule": {
      valid(customer && s.recurring.length < 15 && Number.isSafeInteger(a.at) && a.at > now && a.at <= now + 365 * 864e5 && [0, 1, 7].includes(n) && typeof a.drop === "string" && a.drop.trim() && a.drop.length <= 80 && Number.isSafeInteger(a.cap) && a.cap > 0 && a.cap <= 1e5, "Choose a future date, spending cap and alias.");
      let cart = a.milk ? { 14: 1 } : { ...s.cart }, details = {};
      if (a.auto) {
        const prefs = settings(a.prefs), stock = s.stock.map((q, i) => s.expiries?.[s.hub]?.[i] && s.expiries[s.hub][i] < today() ? 0 : q);
        const result = plan({ ...s, stock, markdown: rates(s) }, prefs);
        valid(n === 0 && a.cap === result.receipt.sum && JSON.stringify(a.cart) === JSON.stringify(result.cart) && new Date(a.at + 198e5).getUTCDay() === prefs.weekday, "Plan changed. Review it again.");
        valid(!s.recurring.some((x) => x.auto && !x.done && day(x.at) === day(a.at)), "Autopilot already scheduled on this date");
        cart = result.cart;
        s.autopilot = prefs;
        details = { auto: true, monthly: prefs.monthly, deal: result.discount };
      }
      valid(Object.keys(cart).length, "Basket empty");
      s.recurring.unshift({ ...details, id: timeCode(), cart, zone: s.zone, drop: a.drop, cap: a.cap, at: a.at, interval: n, active: true, result: "Scheduled" });
      break;
    }
    case "removePlan":
      valid(customer && s.recurring.some((x) => x.id === id));
      s.recurring = s.recurring.filter((x) => x.id !== id);
      break;
    case "pausePlan": {
      const p = s.recurring.find((x) => x.id === id);
      valid(customer && p && !p.done);
      p.active = !p.active;
      break;
    }
    case "sharePaid": {
      const o = s.orders.find((x) => x.id === a.order);
      valid(o && o.stage !== 5 && o.shares && Array.isArray(o.members) && o.members[n] === r && Number.isInteger(n) && n >= 0 && n < o.shares.length);
      o.settled = o.settled.includes(n) ? o.settled.filter((i) => i !== n) : [...o.settled, n];
      break;
    }
    default:
      return false;
  }
  s.audit = [[now, r, type], ...s.audit].slice(0, 40);
  return true;
}
function due(s, now, buy) {
  let changed = false;
  for (const p of s.recurring) {
    if (!p.active || p.at > now) continue;
    changed = true;
    const saved = s.cart;
    try {
      valid(now - p.at < 36e5, "Missed slot \xB7 no order");
      valid(p.zone === s.zone, "Delivery area changed \xB7 skipped");
      s.cart = { ...p.cart };
      const cap = p.auto ? Math.min(p.cap, Math.min(p.monthly, s.autopilot?.monthly ?? p.monthly) - spent(s, now)) : p.cap;
      valid(cap > 0, "Monthly cap reached");
      buy({ type: "buy", mode: "Express", payment: "COD", deal: p.auto ? Math.max(s.discount, Math.min(p.deal, s.ceiling || 0)) : void 0, cap, drop: p.drop, coupon: true });
      p.result = "Created #" + s.orders[0].id;
      s.orders[0].scheduled = p.id;
    } catch (e) {
      p.result = e.message;
    } finally {
      s.cart = saved;
    }
    if (!p.interval) {
      p.active = false;
      p.done = true;
    } else {
      const step = p.interval * 864e5;
      p.at += step * (1 + Math.floor((now - p.at) / step));
    }
  }
  if (changed) s.rev++;
  return changed;
}

// app/upgrade.mjs
var valid2 = (ok, msg = "Action unavailable") => {
  if (!ok) throw Error(msg);
};
var str = (v, n) => typeof v === "string" && v.trim() && v.length <= n;
function init(s) {
  s.pantry ??= {};
  s.tickets ??= [];
  s.reviews ??= {};
  s.family ??= {};
  s.points ??= 0;
  s.discount ??= 0;
  s.subs ??= {};
  s.audit ??= [];
}
function extra(s, r, a) {
  const { type, id, n } = a, owner = r === "Customer", seller = r === "Seller", family = r.startsWith("Family-"), shop = owner || family || r === "Friend";
  const o = s.orders.find((o2) => o2.id === a.order);
  const item = Number.isInteger(id) && products[id], t = Date.now();
  switch (type) {
    case "profile": {
      valid2(owner && str(a.name, 20) && Object.keys(s.family).length < 6, "Use a name, up to six members");
      const k = "Family-" + crypto.randomUUID().slice(0, 8);
      s.family[k] = a.name;
      s.keys[k] = crypto.randomUUID();
      break;
    }
    case "revoke":
      valid2(owner && Object.hasOwn(s.family, a.member));
      delete s.keys[a.member];
      delete s.family[a.member];
      break;
    case "refer":
      valid2(r === "Friend" && !s.referred);
      s.referred = true;
      s.points += 10;
      break;
    case "rotate":
      valid2(owner && (["Friend", "Seller", "Rider"].includes(a.member) || Object.hasOwn(s.drivers, a.member)));
      if (s.guards) delete s.guards[a.member];
      s.keys[a.member] = crypto.randomUUID();
      s.subs[a.member] = [];
      break;
    case "quote":
      valid2(seller);
      s.quote = crypto.randomUUID();
      break;
    case "ceiling":
      valid2(seller && Number.isInteger(n) && n >= 0 && n <= 40);
      s.ceiling = n;
      break;
    case "discount":
      valid2(seller && Number.isInteger(n) && n >= 0 && n <= 40);
      s.discount = n;
      break;
    case "pantry":
      valid2((owner || family) && item && Number.isInteger(n) && n >= 0 && n <= 999 && typeof a.until === "string" && (!a.until || /^\d{4}-\d\d-\d\d$/.test(a.until)));
      if (n) s.pantry[id] = { n, until: a.until };
      else delete s.pantry[id];
      break;
    case "savePlan":
      valid2(owner && Number.isInteger(a.people) && a.people > 0 && a.people <= 12 && Number.isInteger(n) && n >= 1 && n <= 31 && Number.isInteger(a.budget) && a.budget > 0 && ["Fresh", "Quick", "Comfort", "Value"].includes(a.mood));
      s.plan = { people: a.people, days: n, budget: a.budget, mood: a.mood, protein: !!a.protein };
      break;
    case "review":
      valid2(owner && item && s.orders.some((o2) => o2.stage === 4 && o2.cart[id]) && Number.isInteger(n) && n >= 1 && n <= 5 && str(a.text, 140));
      s.reviews[id] = { n, text: a.text, t };
      break;
    case "ticket":
      valid2(owner && o && str(a.text, 300) && ["Delivery", "Refund", "Quality", "Other"].includes(a.reason) && !s.tickets.some((v) => v.order === o.id && v.status !== "Resolved") && s.tickets.length < 150, "One open ticket per order");
      s.tickets.unshift({ id: crypto.randomUUID().slice(0, 8), order: o.id, text: a.text, reason: a.reason, t, status: "Open" });
      break;
    case "reply": {
      valid2(seller && str(a.text, 300));
      const ticket = s.tickets.find((v) => v.id === a.ticket);
      valid2(ticket);
      ticket.reply = a.text;
      ticket.status = a.done ? "Resolved" : "In review";
      break;
    }
    case "locate":
      valid2(r === "Rider" && o?.stage === 3);
      if (a.stop) delete o.gps;
      else {
        valid2(Number.isFinite(a.lat) && Number.isFinite(a.lon) && Math.abs(a.lat) <= 90 && Math.abs(a.lon) <= 180);
        o.gps = { lat: +a.lat.toFixed(4), lon: +a.lon.toFixed(4), t };
      }
      return true;
    case "split":
      valid2(owner && o && Number.isInteger(n) && n >= 1 && n <= 12);
      o.shares = split(o.receipt.sum, n);
      o.members = ["Customer", ...Object.keys(s.family)].slice(0, n);
      o.settled = [];
      break;
    case "settle":
      valid2(owner && o?.shares && Number.isInteger(n) && n >= 0 && n < o.shares.length);
      o.settled = o.settled.includes(n) ? o.settled.filter((i) => i !== n) : [...o.settled, n];
      break;
    case "subscribe": {
      valid2((seller || owner || r === "Rider") && str(a.endpoint, 1400));
      const url = new URL(a.endpoint);
      valid2(url.protocol === "https:" && !url.port && !url.username && !url.password && ["fcm.googleapis.com", "updates.push.services.mozilla.com", "web.push.apple.com"].includes(url.hostname) && /^\/(fcm\/send\/|wp\/|wpush\/v[12]\/|[A-Za-z0-9_-]{25})/.test(url.pathname), "Unsupported push provider");
      const entries = (s.subs[r] || []).filter((x) => x !== a.endpoint);
      s.subs[r] = a.remove ? entries : [...entries, a.endpoint].slice(-3);
      return true;
    }
    default:
      return false;
  }
  s.audit = [[t, r, type], ...s.audit].slice(0, 40);
  return true;
}

// app/store.mjs
var key = () => crypto.randomUUID();
function check2(ok, msg = "Action unavailable") {
  if (!ok) throw Error(msg);
}
function create() {
  return { keys: { Customer: key(), Seller: key(), Rider: key(), Friend: key() }, stock: products.map((p) => p.stock), cart: {}, avoid: [], orders: [], chat: [], rev: 1 };
}
function view(s, r) {
  init(s);
  prepare(s);
  businessInit(s);
  recordPrices(s);
  const { autopilot, costs, historyLog, alerts, watches, recurring, wallet, ledger, depots, guards, securityLog, keys, subs, pushKeys, quote, audit, orders, tickets, pantry, plan: plan2, ...rest } = s;
  const owner = r === "Customer", seller = r === "Seller", family = r.startsWith("Family-");
  const adminKeys = owner ? Object.fromEntries(Object.entries(keys).filter(([k]) => k !== "Customer")) : void 0;
  return {
    ...rest,
    autopilot: owner || family ? autopilot : void 0,
    sharedPlans: family ? recurring.map(({ id, cart, active, at, interval, done, result }) => ({ id, cart, active, at, interval, done, result })) : [],
    markdown: rates(s),
    costs: seller || owner ? costs : void 0,
    historyLog: owner ? historyLog : [],
    alerts: owner ? alerts : [],
    watches: owner ? watches : {},
    recurring: owner ? recurring : [],
    myShares: family ? orders.filter((o) => o.stage !== 5 && o.members?.includes(r)).map((o) => {
      const n = o.members.indexOf(r);
      return { order: o.id, n, amount: o.shares[n], paid: o.settled.includes(n) };
    }) : [],
    adminKeys,
    role: isRider(r) ? "Rider" : r,
    actor: r,
    wallet: owner ? wallet : void 0,
    ledger: owner ? ledger : void 0,
    earnings: isRider(r) ? orders.filter((o) => o.driver === r && o.stage === 4).length * 35 : void 0,
    stock: rest.stock.map((n, i) => !seller && expired(s, s.hub, i) ? 0 : n),
    quote: seller ? quote : void 0,
    audit: owner || seller ? audit : [],
    tickets: owner || seller ? tickets : [],
    pantry: owner || family ? pantry : {},
    plan: owner || family ? plan2 : null,
    orders: orders.filter((o) => owner || seller || isRider(r) && o.mode !== "Pickup" && [2, 3].includes(o.stage) && (!o.flow || o.driver === r)).map(({ pin: pin2, tries, gps, risk, handoff, costs: costs2, ...o }) => ({ ...o, costs: seller || owner ? costs2 : void 0, handoff: seller ? handoff : void 0, pin: owner ? pin2 : void 0, risk: seller || owner ? risk : void 0, gps: (owner || isRider(r)) && gps && Date.now() - gps.t < 12e4 ? gps : void 0 }))
  };
}
var expired = (s, h, i) => s.expiries?.[h]?.[i] && s.expiries[h][i] < today();
function act(s, r, a) {
  init(s);
  prepare(s);
  businessInit(s);
  recordPrices(s);
  const order = s.orders.find((o) => o.id === a.order);
  if (business(s, r, a) || logistics(s, r, a)) {
    s.rev++;
    recordPrices(s);
    return;
  }
  if (isRider(r) && order?.flow) check2(order.driver === r, "Order assigned to a different rider");
  const hub = order && ["missing", "cancel", "swap", "next"].includes(a.type) ? order.hub : s.hub;
  const stock = inventory(s, hub);
  const real = s.stock;
  s.stock = stock;
  try {
    mutate(s, isRider(r) ? "Rider" : r, a, hub);
  } finally {
    s.stock = real;
  }
  allocate(s);
  recordPrices(s);
}
function syncSchedules(s, now = Date.now()) {
  init(s);
  prepare(s);
  businessInit(s);
  const before = s.historyLog[0];
  recordPrices(s);
  const changed = s.historyLog[0] !== before;
  if (changed) s.rev++;
  return due(s, now, (a) => act(s, "Customer", a)) || changed;
}
function mutate(s, r, a, hub) {
  const { type, id, n } = a, customer = r === "Customer", seller = r === "Seller", rider = r === "Rider", shop = customer || r === "Friend" || r.startsWith("Family-");
  init(s);
  if (extra(s, r, a)) {
    s.rev++;
    return;
  }
  const item = Number.isInteger(id) && products[id];
  const cartOK = (c) => {
    check2(c && typeof c === "object" && !Array.isArray(c));
    for (const [i, q] of Object.entries(c)) check2(products[i]?.id === Number(i) && Number.isInteger(q) && q > 0 && s.stock[i] >= q && !expired(s, hub, i) && !s.avoid.includes(+i) && !(s.noDairy && products[i].group === "Dairy"), "Check stock and exclusions");
  };
  let o = s.orders.find((x) => x.id === a.order);
  const log = (t) => o.events.push([Date.now(), t]);
  const reserve = (sign) => Object.entries(o.cart).forEach(([i, q]) => s.stock[i] += sign * q);
  if (type === "chat") {
    check2(typeof a.msg === "string" && a.msg.trim() && a.msg.length <= 200);
    s.chat = [...s.chat, [r, a.msg, Date.now()]].slice(-25);
  } else if (type === "set" && shop) {
    cartOK(a.cart);
    s.cart = a.cart;
  } else if (type === "avoid" && shop && item) {
    if (s.avoid.includes(id)) s.avoid = s.avoid.filter((i) => i !== id);
    else {
      s.avoid.push(id);
      delete s.cart[id];
    }
  } else if (type === "stock" && seller && item && Number.isInteger(n) && n >= 0 && n <= 999) s.stock[id] = n;
  else if (type === "buy" && customer) {
    check2(s.orders.length < 100, "Room full. Start a new store.");
    check2(Object.keys(s.cart).length, "Basket empty");
    cartOK(s.cart);
    const { mode, coupon, cap, drop } = a;
    check2(["Express", "Evening 6\u20138 pm", "Pickup"].includes(mode) && typeof coupon === "boolean" && typeof drop === "string" && drop.trim() && drop.length <= 90, "Enter a drop point or pickup alias");
    const credit = a.redeem && s.points >= 50 ? 20 : 0;
    const discount = a.deal ?? s.discount;
    check2(Number.isInteger(discount) && discount >= s.discount && discount <= Math.max(s.discount, s.ceiling || 0) && (discount === s.discount || bill(s.cart, mode, coupon).sub >= 399), "Offer changed. Recalculate FutureCart.");
    const prices = priceList(discount, { plus: s.plus, markdown: rates(s) });
    const receipt = bill(s.cart, mode, coupon, prices, credit);
    check2((a.expected === void 0 || receipt.sum === a.expected) && (a.zone === void 0 || s.zone === a.zone), "Order changed. Please review again.");
    check2(Number.isSafeInteger(cap) && cap >= receipt.sum && cap <= 1e5, "Increase your spending limit");
    check2(!a.payment || ["COD", "Wallet"].includes(a.payment));
    if (credit) s.points -= 50;
    o = { prices: prices.map((p) => p.price), plus: s.plus, costs: { ...s.costs }, flow: true, hub: s.hub, eta: service(s.zone, s.orders).eta, zone: s.zone, payment: a.payment || "COD", picked: {}, discount, credit, risk: score(s, receipt.sum), id: key().slice(0, 8), mode, coupon, cap, drop, receipt, cart: s.cart, stage: 0, pin: String(1e5 + crypto.getRandomValues(new Uint32Array(1))[0] % 9e5), tries: 0, events: [], issue: null };
    if (o.payment === "Wallet") pay(s, o, receipt.sum, "Order");
    log("Placed");
    reserve(-1);
    s.cart = {};
    s.orders.unshift(o);
  } else {
    check2(o, "Order unavailable");
    if (type === "cancel" && (seller || customer) && o.stage < 3) {
      reserve(1);
      if (o.issue !== null) s.stock[o.issue] -= o.cart[o.issue];
      if (o.credit) s.points += 50;
      if (o.payment === "Wallet") pay(s, o, -o.receipt.sum, "Cancellation");
      o.stage = 5;
      o.issue = null;
      log("Cancelled by " + r);
    } else if (type === "missing" && seller && o.stage < 2 && item && o.cart[id] && o.issue === null) {
      s.stock[id] = 0;
      o.issue = id;
      log(item.name + " unavailable");
    } else if (type === "swap" && customer && o.issue !== null) {
      const stock = s.stock.map((v, i) => v + (o.cart[i] || 0));
      const alt = rescue(o.cart, stock, o.issue, o.mode, o.coupon, o.cap, s.avoid, priceList(o.discount, o), o.credit).find((x) => x.p.id === id);
      check2(alt && !(s.noDairy && products[id].group === "Dairy") && !expired(s, hub, id), "Replacement unavailable");
      if (o.payment === "Wallet") pay(s, o, alt.sum - o.receipt.sum, "Replacement");
      o.picked = {};
      const missing = o.issue;
      reserve(1);
      s.stock[missing] -= o.cart[missing];
      o.cart = alt.next;
      reserve(-1);
      o.receipt = bill(o.cart, o.mode, o.coupon, priceList(o.discount, o), o.credit);
      if (o.shares) {
        o.shares = split(o.receipt.sum, o.shares.length);
        o.settled = [];
      }
      o.issue = null;
      log("Approved " + alt.p.name);
    } else if (type === "next" && o.issue === null) {
      const pickup = o.mode === "Pickup";
      if (seller && o.stage < 2 || rider && !pickup && o.stage === 2) {
        if (o.flow && o.stage === 1) {
          check2(Object.keys(o.cart).every((i) => o.picked[i] === o.cart[i] && !expired(s, hub, i)), "Check all packs and dates first.");
          o.handoff = pin();
        }
        if (o.flow && rider) {
          check2(o.accepted && (o.attempts || 0) < 5, "Accept order or ask seller for a new code.");
          if (a.handoff !== o.handoff) {
            o.attempts = (o.attempts || 0) + 1;
            log("Incorrect collection code");
            s.rev++;
            return;
          }
          delete o.handoff;
        }
        o.stage++;
      } else if ((seller && pickup && o.stage === 2 || rider && !pickup && o.stage === 3) && o.tries < 5) {
        if (a.pin !== o.pin) {
          o.tries++;
          log("Incorrect PIN \xB7 " + (5 - o.tries) + " attempts left");
          s.rev++;
          return;
        }
        o.stage = 4;
        delete o.gps;
        s.points += Math.floor(o.receipt.sum / 10);
        for (const [i, q] of Object.entries(o.cart)) {
          const v = s.pantry[i];
          s.pantry[i] = { n: (v?.n || 0) + q, until: v?.until || "" };
        }
      } else throw Error("Stage unavailable or PIN locked");
      log(stages[o.stage]);
    } else if (type === "reset" && customer && [2, 3].includes(o.stage)) {
      o.tries = 0;
      o.pin = String(1e5 + crypto.getRandomValues(new Uint32Array(1))[0] % 9e5);
      log("New PIN issued");
    } else throw Error("Action unavailable");
  }
  s.rev++;
}

// app/colour.mjs
function regions(data, w, h) {
  const labels = [["Red", 7, 0, 15], ["Orange", 17, 22, 14], ["Yellow", 13, 54, 15], ["Green", 16, 113, 48], ["Purple", 29, 300, 27]];
  const hits = labels.map(() => 0);
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]], hi = Math.max(r, g, b), d = hi - Math.min(r, g, b);
    if (data[i + 3] < 120 || hi < 48 || d < 40 || d / hi < 0.38) continue;
    const hue = ((hi === r ? (g - b) / d : hi === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 + 360) % 360;
    let best = -1, dist = 1e3;
    labels.forEach(([, id, center, width], k) => {
      const x = Math.abs(hue - center), a = Math.min(x, 360 - x);
      if (a <= width && a < dist) {
        dist = a;
        best = k;
      }
    });
    if (best >= 0) hits[best]++;
  }
  return labels.map(([name, id], k) => ({ id, label: name + " area", ratio: hits[k] / (w * h) })).filter((x) => x.ratio > 0.035).sort((a, b) => b.ratio - a.ratio);
}
export {
  act,
  answer,
  bill,
  create,
  defaults,
  depletion,
  evaluateRisk,
  parseRequest,
  plan,
  priceList,
  regions,
  settings,
  spent,
  syncSchedules,
  view
};
