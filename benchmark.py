"""Use only against this repository's local ASGI application."""
import asyncio, httpx, json, sys, time, statistics
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from server import api

async def run():
    times=[]
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=api),base_url="http://test") as c:
        async def worker():
            for _ in range(50):
                start=time.perf_counter()
                r=await c.post("/api/ml/forecast",json=[dict(sku=i,last7=3,last28=9,pantry=1) for i in range(30)])
                r.raise_for_status()
                assert len(r.json())==30
                times.append(1000*(time.perf_counter()-start))
        start=time.perf_counter()
        await asyncio.gather(*(worker() for _ in range(8)))
        elapsed=time.perf_counter()-start
    print(json.dumps(dict(requests=len(times),workers=8,sku_per_request=30,
        median_ms=round(statistics.median(times),2),p95_ms=round(sorted(times)[379],2),
        requests_per_second=round(len(times)/elapsed,1),environment="Local in-process ASGI, no network or database"),indent=2))
asyncio.run(run())
