# Household intelligence

[Public shopping pilot](https://tokriq-live.gardengnat32.chatgpt.site) · [Planner](autopilot.mjs) · [Approval checks](autopilot.mjs) · [FastAPI](inference.py) · [Benchmark](benchmark-results.json)

## One household, one decision

Try “Fresh groceries for 4 people under ₹2000”. Autopilot uses a set of starter staples for a new household. It prioritizes recently delivered products as history accumulates. The planner removes inventoried packs, observes exclusions and checks seller-authorized discounts. It fills the basket one pack per round, then checks whether a coupon or free delivery makes the full list cheaper. This is a heuristic and does not guarantee a globally optimal basket.

The shopping pilot runs the included JavaScript decision modules in the browser and on the hosted worker. The Python endpoints are a portable inference service for the separate Docker deployment. No household data is sent to that service by the hosted pilot.

```mermaid
flowchart TD
  H[Delivered history] --> R[Ridge demand forecast]
  P[Confirmed pantry] --> B[Budget planner]
  R --> B
  S[Stock and seller limits] --> B
  B --> V[Household review]
  V -->|Approve one slot| W[Worker validates snapshot]
  W --> D[(Versioned store state)]
  D -->|Authenticated sync| C{Slot and limits valid?}
  C -->|Yes| O[Pilot order]
  C -->|No| X[Skip with reason]
  O --> Q[Seller review queue]
```

An approved plan is a single basket. Changed terms above the approved amount, low stock, a different delivery zone or a missed slot can prevent placement. The scheduler runs during authenticated sync. No silent catch-up after one hour. Fixed weekly subscriptions are separately opted into. Payment and dispatch are simulated.

## Reproduce

From the repository root with Node 22 and Python 3.12, run the existing build instructions, then run the commands below. The Dockerfile packages the inference router. The regular GitHub Actions workflow runs the JS and Python suites and starts the container before the browser smoke test.

```sh
npm test
python -m unittest tests -v
python benchmark.py
docker build -t tokriq .
docker run --rm -p 127.0.0.1:8000:8000 tokriq
```

Open [interactive API docs](http://127.0.0.1:8000/docs) or [OpenAPI JSON](http://127.0.0.1:8000/openapi.json) on the running instance. These inference endpoints are stateless and accept aggregate inputs only. Restrict external access and set request limits before exposing the service.

| Method | Route | Input and result |
|---|---|---|
| POST | /api/ml/forecast | 1–30 unique rows with sku, last7, last28, pantry. Returns daily pack rate, estimated days left and seven-day refill. Cold start returns null days. |
| POST | /api/ml/review | amount in rupees, prior orders in one hour as recent, prior refund requests as claims. Returns a 0–100 review score and review flag. |
| GET | /api/ml/evaluation | Exported model metrics and evaluation context |

```sh
curl http://127.0.0.1:8000/api/ml/forecast -H 'Content-Type: application/json' -d '[{"sku":14,"last7":4,"last28":10,"pantry":1}]'
```

## Evaluation limits

The [training script](train.py) uses illustrative meal prompts and simulated demand, ETA and risk examples. See [81 budget scenarios](check-intelligence.mjs) including approval and permission tests. The risk estimate ranks manual reviews. It cannot establish fraud. Stockouts depend on logged pantry counts, which users must keep current.

The [recorded run](benchmark-results.json) used eight concurrent clients and 400 in-process ASGI requests of 30 products each. Median latency was 8.88 ms and p95 was 16.08 ms. This excludes network, container startup and database time. Re-run on target hardware before sizing capacity.
