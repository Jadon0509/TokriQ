# TokriQ · Plan the meal. Save the cart.

 
[Household app on GitHub Pages](https://jadon0509.github.io/TokriQ/live/) · [Self-hosting guide](HOUSEHOLD.md) · [Server](platform.mjs) · [Household source](household-source.tar.gz)
 
[Open TokriQ Live](https://tokriq-live.gardengnat32.chatgpt.site) · [Autopilot architecture, evaluation and API](ENGINEERING.md)

The live multi-role pilot and the original static pitch walkthrough are separate deployments. To try the household planner, open the live pilot and choose **Autopilot**.
[Launch the product demo](https://jadon0509.github.io/TokriQ/) · [Build and browser checks](https://github.com/Jadon0509/TokriQ/actions/workflows/launch.yml) · [Model training](train.py) · [Order API](server.py)

A shopper has eight guests and ₹1,500 to spend. What happens if the cheese sells out after checkout? TokriQ plans a basket around the meal, pauses dispatch when an ingredient goes missing and asks the shopper to approve a priced alternative.

![TokriQ storefront captured during automated browser testing](https://jadon0509.github.io/TokriQ/showcase.png)

## Pitch walkthrough

1. Open **Pitch demo** in a fresh session. Compare Economy ₹573, Balanced ₹1,041 and Premium ₹1,271 for eight guests. The demo includes fictional prices, twelve prior purchases and five vegetarian menus.
2. Choose **Use this basket** on Balanced, then **Confirm demo order**. No real charge is made.
3. Select **Simulate stockout · Mozzarella**. The basket stays at ₹1,041 while dispatch is paused. Cheddar reduces the total to ₹993 and adds three estimated minutes. Approve the replacement to change the order.
4. Advance delivery and request refund review. **Studio → Admin** handles the decision. **Security** shows an activity log, while **AI lab** shows how models were evaluated.
5. For a second demonstration, add mozzarella to **Pantry** before planning and compare the shopping list. Use the footer reset only when you want to clear the current device's demo history.

## Product surfaces

| Surface | What to try |
| --- | --- |
| Shop | Search 30 items, save favorites, compare categories, switch themes, preview rain and delivery estimates |
| Planner | Type “pulao for 6 under ₹900” or “pizza for 8”. Confirm the inferred meal, guest count and cap. Review pack quantities, timeline and pantry offsets. |
| Pantry | Add packs manually or try optional CLIP classification for one ingredient at a time. Confirm suggestions manually. Inspect refill timing and estimated monthly spend. |
| Orders | Compare replacements, pause fulfilment, cancel a shortage, inspect an illustrative route or request manual review |
| Studio | Edit inventory and pricing, inspect a nearest-stop route and demo earnings, compare zone demand and view order review signals |
| Support | Rule-based English, Hindi and Hinglish prompts for the latest order, refunds and substitutions. Voice input depends on the browser's speech service. A separate link opens [Relay Support](https://github.com/Jadon0509/Relay-Support). |

## Engineering choices

```mermaid
flowchart TD
  A[Shopping mission] --> B[Intent and quantity extraction]
  B --> C[Pack allocation]
  D[Pantry and store stock] --> C
  C --> E[Compare baskets]
  E --> F[Customer confirmation]
  F --> G{Stock available?}
  G -->|Yes| H[Dispatch]
  G -->|No| I[Hold order]
  I --> J[Reprice alternatives]
  J --> K{Customer decision}
  K -->|Accept| H
  K -->|Cancel| L[Restore available stock]
```

The public React PWA runs client-side inference from exported scikit-learn coefficients. The app uses local storage so one visitor can switch roles during a demo. No payment details are collected. Stock changes, deliveries and credits are simulated. The public UI does not synchronize with the separate FastAPI reference service.

The server demonstrates single-household role checks and transactional order handling with SQLite. It uses separate customer, seller, rider, admin and security keys. Stock reservations and order totals commit together. Failed validation rolls back the transaction. The service exposes Prometheus-compatible event counters. The keys are demo capabilities. A production service needs per-user identity, ownership checks, retention rules, rate limiting, authenticated integrations and a payment ledger.

## Model evaluation

| Component | Method | Reproducible check |
| --- | --- | --- |
| Mission routing | Logistic regression over binary word features | 10 curated checks across five menus |
| ETA | Ridge regression on distance, open stops, packing time and rain | Mean absolute error on 200 simulated trips |
| Refill demand | Ridge regression using recent and longer purchase windows | Mean absolute error on 200 simulated examples |
| Order review | Logistic regression on value, velocity and past reviews | Accuracy on 200 simulated orders |
| Photo suggestions | Optional Transformers.js CLIP zero-shot classifier | User confirmation required. No validated accuracy claim. |

The operations models use 1,400 synthetic training examples each. Their metrics describe the simulator only. Review scores never block a purchase. Product grouping is heuristic and does not check allergens or nutrition. The image feature needs a large first download from external model hosts. Avoid sensitive pictures or voice input. The meal selector uses a small intent vocabulary and explicit numbers, so confirm inferred values.

## Build and run

Use Python 3.12, Node 22 and Docker. The asset step downloads illustrative grocery thumbnails and a pizza photo. The checked-in model weights allow a build without retraining.

```bash
git clone https://github.com/Jadon0509/TokriQ.git
cd TokriQ
python -m venv .venv
source .venv/bin/activate
pip install scikit-learn==1.8.0 numpy==2.3.5 scipy==1.17.0 fastapi==0.141.1 httpx==0.28.1
python train.py
npm install
npm run build
python assets.py
npm test
python -m unittest tests -v
docker build -t tokriq .
for role in CUSTOMER SELLER RIDER ADMIN SECURITY
do
  export "TOKRI_$role=$(openssl rand -hex 24)"
done
docker run --rm -p 127.0.0.1:8000:8000 -v tq-data:/data -e TOKRI_CUSTOMER -e TOKRI_SELLER -e TOKRI_RIDER -e TOKRI_ADMIN -e TOKRI_SECURITY tokriq
```

Open [the storefront](http://127.0.0.1:8000/) or [API docs](http://127.0.0.1:8000/docs). Use the generated X-Role-Key header for protected requests. Post a basket such as `{"basket":{"0":2},"cap":500}` to `/api/orders`. Post actions to `/api/orders/{oid}`. A seller can report `{"action":"shortage","product":0}` and a customer can authorize `{"action":"swap","product":6}`.

The workflow exercises 360 menu and guest combinations, API authorization and rollback, Docker startup, and a Playwright order journey at 390px and 1280px. See [verify.mjs](verify.mjs) for the exact assertions.

## Pilot proposal

Compare a consent-based substitute flow against a refund-only flow at one participating store. Measure completed meals, cancellation rate after a shortage, substitution acceptance and actual fulfilment delay. The demo has no live merchant data or measured business lift.

Product and meal imagery from [TheMealDB](https://www.themealdb.com/) and [Unsplash](https://unsplash.com/). Product imagery is illustrative. Review licensing before commercial distribution. Fonts from Google Fonts and icons from Lucide.

[Harshit Singh Jadon](https://www.linkedin.com/in/jadon-harshit-singh) · [Portfolio](https://jadon0509.github.io/)
