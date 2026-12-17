import os
import tempfile
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
import server

class Check(unittest.TestCase):
    def setUp(self):
        tmp=self.enterContext(tempfile.TemporaryDirectory(dir="."))
        self.enterContext(patch.object(server,"DB",tmp+"/test.db"))
        self.enterContext(patch.dict(os.environ,{"TOKRI_"+r.upper():r for r in ["customer","seller","rider","admin","security"]}))
        self.c=self.enterContext(TestClient(server.api))

    def post(self,role,action=None,p=0,cap=500,expected=200):
        body={"action":action,"product":p} if action else {"basket":{"0":2},"cap":cap}
        response=self.c.post("/api/orders"+("/1" if action else ""),headers={"X-Role-Key":role},json=body)
        self.assertEqual(response.status_code,expected,response.text)
        return response.json()

    def test_flow(self):
        self.post("customer")
        self.post("seller","shortage")
        self.post("rider","dispatch",expected=409)
        self.post("seller","swap",6,expected=409)
        self.post("customer","swap",1,expected=409)
        self.assertEqual(self.post("customer","swap",6)["total"],250)
        self.post("rider","dispatch")
        self.post("rider","deliver")
        self.post("customer","refund")
        self.post("customer","refund",expected=409)
        self.post("customer","approve",expected=409)
        self.post("admin","approve")
        self.post("admin","approve",expected=409)

    def test_budget_rollback(self):
        self.post("customer",cap=100,expected=409)
        self.assertEqual(self.c.get("/api/store",headers={"X-Role-Key":"customer"}).json()["items"][0]["qty"],16)

    def test_roles(self):
        self.post("invalid",expected=403)
        self.post("rider",expected=409)
        self.assertEqual(self.c.get("/api/metrics",headers={"X-Role-Key":"security"}).status_code,200)

    def test_intent(self):
        self.assertEqual(self.c.get("/api/intent?q=pizza").json()["meal"],"pizza")
        self.assertIsNone(self.c.get("/api/intent?q=xyz").json()["meal"])

class Intelligence(unittest.TestCase):
    def test_inference(self):
        with TestClient(server.api) as c:
            item=dict(sku=14,last7=4,last28=10,pantry=1)
            x=c.post('/api/ml/forecast',json=[item]).json()[0]
            self.assertGreater(x['refill'],0)
            self.assertEqual(c.post('/api/ml/forecast',json=[item,item]).status_code,422)
            self.assertEqual(c.post('/api/ml/forecast',json=[dict(item,last7=31)]).status_code,422)
            self.assertEqual(c.post('/api/ml/forecast',json=[dict(item,last7=0,last28=0)]).json()[0]['days'],None)
            self.assertTrue(c.post('/api/ml/review',json=dict(amount=6000,recent=5,claims=4)).json()['review'])
            self.assertFalse(c.post('/api/ml/review',json=dict(amount=100,recent=0,claims=0)).json()['review'])
            self.assertIn('demand_mae', c.get('/api/ml/evaluation').json())
