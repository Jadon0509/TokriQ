"""Single-household demo API. Role keys are provided by the operator."""
from contextlib import closing
from pathlib import Path
import hmac
import json
import os
import re
import sqlite3

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.responses import PlainTextResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

api = FastAPI(title="TokriQ store", version="1.0")
DB = os.getenv("TOKRI_DB", "store.db")
models = json.loads(Path("models.json").read_text())
catalog = json.loads(Path("catalog.json").read_text())


def role(key: str = Header("", alias="X-Role-Key")):
    for name in ["customer", "seller", "rider", "admin", "security"]:
        expected = os.getenv("TOKRI_" + name.upper())
        if expected and hmac.compare_digest(expected.encode(), key.encode()):
            return name
    raise HTTPException(403, "Missing or unknown role")


def db():
    cx = sqlite3.connect(DB)
    cx.row_factory = sqlite3.Row
    cx.executescript("""
    CREATE TABLE IF NOT EXISTS stock(id INTEGER PRIMARY KEY, qty INTEGER, price INTEGER);
    CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, basket TEXT, cost INTEGER,
        cap INTEGER, stage TEXT, issue INTEGER, review TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY, actor TEXT, action TEXT,
        target INTEGER, stamp TEXT DEFAULT CURRENT_TIMESTAMP);
    """)
    cx.executemany("INSERT OR IGNORE INTO stock VALUES(?,?,?)",
                   [(p["id"], p["stock"], p["price"]) for p in catalog])
    cx.commit()
    cx.execute("BEGIN IMMEDIATE")
    return cx


def require(ok, message="Invalid transition"):
    if not ok:
        raise HTTPException(409, message)


def record(cx, user, action, target):
    cx.execute("INSERT INTO audit(actor,action,target) VALUES(?,?,?)", (user, action, target))


class Purchase(BaseModel):
    basket: dict[str, int] = Field(min_length=1, max_length=30)
    cap: int = Field(gt=0, le=100000)


class Change(BaseModel):
    action: str
    product: int = Field(default=0, ge=0, lt=len(catalog))


@api.get("/api/health")
def health():
    return {"ready": True}


@api.get("/api/metrics", response_class=PlainTextResponse)
def metrics(user: str = Depends(role)):
    require(user in ("admin", "security"))
    with closing(db()) as cx, cx:
        rows=cx.execute("SELECT action,count(*) FROM audit GROUP BY action")
        return "# TYPE tokri_events_total counter\n"+"".join('tokri_events_total{action="%s"} %s\n' % tuple(row) for row in rows)


@api.get("/api/intent")
def intent(q: str):
    terms = set(re.findall("[a-z]+", q.lower()))
    x = [int(w in terms) for w in models["terms"]]
    scores = [b + sum(a*v for a,v in zip(x,w)) for b,w in zip(models["bias"],models["weights"])]
    return {"meal": models["classes"][scores.index(max(scores))] if any(x) else None}


@api.get("/api/store")
def read(user: str = Depends(role)):
    with closing(db()) as cx, cx:
        return {"items": [{**catalog[row["id"]], **dict(row)} for row in cx.execute("SELECT * FROM stock")],
                "orders": [dict(r) for r in cx.execute("SELECT * FROM orders ORDER BY id DESC LIMIT 50")],
                "audit": [dict(r) for r in cx.execute("SELECT * FROM audit ORDER BY id DESC LIMIT 100")]
                if user in ("admin","security") else []}


@api.post("/api/orders")
def checkout(body: Purchase, user: str = Depends(role)):
    require(user == "customer")
    with closing(db()) as cx, cx:
        cost = 0
        for key, qty in body.basket.items():
            require(key in {str(p["id"]) for p in catalog} and 0 < qty <= 100)
            require(cx.execute("UPDATE stock SET qty=qty-? WHERE id=? AND qty>=?",
                               (qty,int(key),qty)).rowcount, "Insufficient stock")
            cost += qty * catalog[int(key)]["price"]
        require(cost <= body.cap, "Budget exceeded")
        oid = cx.execute("INSERT INTO orders(basket,cost,cap,stage) VALUES(?,?,?,'placed')",
                         (json.dumps(body.basket),cost,body.cap)).lastrowid
        record(cx,user,"checkout",oid)
        return {"id": oid,"total":cost}


@api.post("/api/orders/{oid}")
def transition(oid: int, body: Change, user: str = Depends(role)):
    with closing(db()) as cx, cx:
        row = cx.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone()
        require(row is not None)
        stage,issue,review,cost = (row[k] for k in ("stage","issue","review","cost"))
        basket = json.loads(row["basket"])
        act, p = body.action,body.product
        if act == "shortage":
            require(user=="seller" and stage=="placed" and issue is None and str(p) in basket)
            issue = p
        elif act == "swap":
            require(user=="customer" and issue is not None and issue!=p and stage=="placed")
            require(catalog[issue]["slot"]==catalog[p]["slot"])
            n = basket.pop(str(issue))
            cost += n*(catalog[p]["price"]-catalog[issue]["price"])
            require(cost<=row["cap"])
            require(cx.execute("UPDATE stock SET qty=qty-? WHERE id=? AND qty>=?",(n,p,n)).rowcount)
            basket[str(p)] = basket.get(str(p),0)+n
            issue = None
        elif act == "cancel":
            require(user=="customer" and stage=="placed")
            for key,n in basket.items():
                if int(key)!=issue:
                    cx.execute("UPDATE stock SET qty=qty+? WHERE id=?", (n,int(key)))
            stage,issue="cancelled",None
        elif act == "dispatch":
            require(user=="rider" and stage=="placed" and issue is None)
            stage="transit"
        elif act == "deliver":
            require(user=="rider" and stage=="transit")
            stage="delivered"
        elif act == "refund":
            require(user=="customer" and stage=="delivered" and not review)
            review="pending"
        elif act in ("approve","decline"):
            require(user=="admin" and review=="pending")
            review=act+"d"
        else:
            raise HTTPException(400,"Unknown action")
        cx.execute("UPDATE orders SET basket=?,stage=?,issue=?,review=?,cost=? WHERE id=?",
                   (json.dumps(basket),stage,issue,review,cost,oid))
        record(cx,user,act,oid)
        return dict(stage=stage,issue=issue,review=review,total=cost,basket=basket)


from inference import router
api.include_router(router(models))

if Path("public").exists():
    api.mount("/", StaticFiles(directory="public", html=True))
