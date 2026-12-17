"""Train on illustrative intent phrases and simulated store history. Export portable weights."""
import json
from pathlib import Path
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import LogisticRegression, Ridge
from sklearn.metrics import mean_absolute_error, accuracy_score
from sklearn.preprocessing import StandardScaler

phrases = {
    "pizza": ["pizza night", "mozzarella pizza", "Italian party", "pizza party", "friends coming home", "vegetarian party", "birthday party", "pizzeria dinner", "doston ki party", "margherita", "pizza banana hai"],
    "breakfast": ["morning breakfast", "breakfast for two", "brunch", "nashta", "subah ka nashta", "toast and fruit", "morning meal", "banana breakfast", "quick breakfast"],
    "rice": ["rice dinner", "vegetable pulao", "chawal banana", "Indian family lunch", "biryani", "rice bowl", "lunch box", "family dinner", "pulao chahiye"],
    "salad": ["salad bowl", "fresh greens", "light salad", "vegetable salad", "salad for lunch", "fresh vegetables", "cucumber salad", "salad banana"],
    "pasta": ["pasta dinner", "red sauce pasta", "Italian pasta", "penne", "spaghetti", "tomato pasta", "pasta banana hai", "make pasta"]
}
checks = {"pizza night for 8":"pizza", "party for friends":"pizza", "Sunday brunch":"breakfast",
          "nashta banao":"breakfast","family pulao":"rice","biryani for 5":"rice","fresh salad for two":"salad",
          "a light salad":"salad","penne for 4":"pasta","spaghetti tonight":"pasta"}
texts, labels = zip(*[(s, k) for k, group in phrases.items() for s in group])
vec = CountVectorizer(binary=True, token_pattern=r"[a-z]+")
x = vec.fit_transform(texts)
model = LogisticRegression(C=5, max_iter=500, random_state=42).fit(x, labels)
score = accuracy_score(list(checks.values()), model.predict(vec.transform(checks.keys())))
rng = np.random.default_rng(29)
# Arrival time features: road distance, open stops, packing minutes and rain.
def learn(x, y):
    scaler = StandardScaler().fit(x[:-200])
    reg = Ridge().fit(scaler.transform(x[:-200]), y[:-200])
    pred = reg.predict(scaler.transform(x[-200:]))
    weights = reg.coef_ / scaler.scale_
    return dict(weights=weights.tolist(), bias=float(reg.intercept_ - weights @ scaler.mean_),
                mae=round(float(mean_absolute_error(y[-200:], pred)), 3))
n = 1600
eta_x = np.column_stack((rng.uniform(.4, 6, n), rng.integers(0, 6, n), rng.integers(3, 13, n), rng.integers(0, 2, n)))
eta = learn(eta_x, eta_x @ [3.5, 2, 1, 4] + 2 + rng.normal(0, 2, n))
# Daily demand from recency, longer trend and weekend.
old = rng.uniform(0, 4, n)
demand_x = np.column_stack([np.clip(old + rng.normal(0, .55, n), 0, None), old, rng.integers(0, 2, n)])
demand = learn(demand_x, rng.poisson(demand_x @ [.65,.35,.25]))
# Supervised review prioritization on synthetic order features.
risk_x = np.column_stack([rng.uniform(0, 6500, n), rng.integers(0, 7, n), rng.integers(0, 5, n)])
risk_y = risk_x @ [.0007, .9, 1.6] + rng.normal(0,1,n) > 10
sc = StandardScaler().fit(risk_x[:-200])
clf = LogisticRegression().fit(sc.transform(risk_x[:-200]), risk_y[:-200])
w = clf.coef_[0]/sc.scale_
risk = dict(weights=w.tolist(), bias=float(clf.intercept_[0]-w @ sc.mean_),
            accuracy=round(float(clf.score(sc.transform(risk_x[-200:]), risk_y[-200:])),3))
output = dict(terms=vec.get_feature_names_out().tolist(), classes=model.classes_.tolist(),
              weights=model.coef_.tolist(), bias=model.intercept_.tolist(), intent=score,
              phrases=len(texts), eta=eta, demand=demand, risk=risk)
Path("models.json").write_text(json.dumps(output))
print(score, eta, demand, risk)
