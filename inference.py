"""Portable inference using the same exported weights as the web pilot."""
import math
from fastapi import APIRouter
from pydantic import BaseModel, Field, ConfigDict
from typing import Annotated

class Input(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)

class Item(Input):
    sku: int = Field(ge=0, le=29)
    last7: int = Field(ge=0, le=10000)
    last28: int = Field(ge=0, le=10000)
    pantry: int = Field(ge=0, le=999)

class Review(Input):
    amount: int = Field(ge=0, le=100000)
    recent: int = Field(ge=0, le=10000)
    claims: int = Field(ge=0, le=10000)

def router(models):
    api = APIRouter(prefix="/api/ml", tags=["Inference"])
    def dot(name, xs):
        model = models[name]
        return model["bias"] + sum(x*w for x,w in zip(xs,model["weights"], strict=True))

    @api.get("/evaluation")
    def evaluation():
        """Offline validation, not observed customer performance."""
        return {"synthetic_holdout":200, "demand_mae":models["demand"]["mae"],
                "eta_mae":models["eta"]["mae"], "review_accuracy":models["risk"]["accuracy"],
                "example_intent_accuracy":models["intent"]}

    @api.post("/forecast")
    def forecast(items: Annotated[list[Item], Field(min_length=1,max_length=30)]):
        """Daily demand and expected runout given overlapping 7 and 28 day windows."""
        from fastapi import HTTPException
        if len({x.sku for x in items}) != len(items) or any(x.last7>x.last28 for x in items):
            raise HTTPException(422,"Use unique SKUs and nested purchase windows")
        result=[]
        for x in items:
            rate=max(0,dot("demand",[x.last7/7,x.last28/28,2/7])) if x.last28 else 0
            result.append(dict(sku=x.sku,rate=rate,days=math.ceil(x.pantry/rate) if rate else None,
                                refill=max(0,math.ceil(7*rate)-x.pantry)))
        return result

    @api.post("/review")
    def review(body: Review):
        """Review priority only. This endpoint never changes orders."""
        z=dot("risk",[body.amount,min(6,body.recent),min(4,body.claims)])
        score=math.floor(100/(1+math.exp(-z))+.5)
        return {"score":score,"review":score>=50}

    return api
