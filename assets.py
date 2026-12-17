"""Build local thumbnails for the educational demo. Keep a labeled fallback."""
import concurrent.futures
import json
import re
import urllib.request
from pathlib import Path

out = Path("public")
out.mkdir(exist_ok=True)
images = set(re.findall(r",\d,'([a-z_]+)','[a-z]+'\]", Path("core.mjs").read_text()))
aliases = {"pizza_base":["pizza_dough","naan_bread","bread"],"wholegrain_bread":["bread"],
           "tomatoes":["tomato"],"cherry_tomatoes":["tomato","tomatoes"],"bananas":["banana"],
           "yogurt":["greek_yogurt"],"penne_rigate":["penne","pasta","spaghetti"],"cheddar_cheese":["cheese"],
           "basmati_rice":["rice"],"carrots":["carrot"],"green_pepper":["green_bell_pepper","red_pepper"],
           "sunflower_oil":["vegetable_oil","olive_oil"],"orange_juice":["orange"],"sweetcorn":["corn"],
           "mushrooms":["mushroom"],"naan_bread":["bread"],"mozzarella":["mozzarella_cheese","cheese"]}
def get(url):
    req=urllib.request.Request(url,headers={'User-Agent':'TokriQ-Educational-Demo/1.0'})
    with urllib.request.urlopen(req,timeout=12) as r:
        return r.read()

def image(key):
    for slug in [key]+aliases.get(key,[]):
        try:
            raw=get(f"https://www.themealdb.com/images/ingredients/{slug}.png")
            if len(raw)>1400 and raw.startswith(b'\x89PNG'):
                (out/(key+".png")).write_bytes(raw)
                print(key,slug,len(raw))
                return
        except OSError:
            continue
    print("missing",key)
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    list(pool.map(image, sorted(images)))
for photo in ["1574071318508-1cdbab80d002","1604382355076-af4b0eb60143","1513104890138-7c749659a591"]:
    try:
        raw=get("https://images.unsplash.com/photo-"+photo+"?w=1500&q=87&fit=crop&fm=jpg")
        if raw.startswith(b'\xff\xd8'):
            (out/"pizza.jpg").write_bytes(raw)
            print("hero",photo)
            break
    except OSError:
        continue
assert (out/'pizza.jpg').exists()
