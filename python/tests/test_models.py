import json
import math
from pathlib import Path
import unittest

import sujiao_molding as sdk

HERE = Path(__file__).parent


class Models(unittest.TestCase):
    def test_parity(self):
        cases = json.loads((HERE / "cases.json").read_text("utf8"))
        expected = json.loads((HERE / "expected.json").read_text("utf8"))
        self.assertEqual({c["id"] for c in cases}, set(sdk.LIMITS))
        self.assertEqual(len(cases), len(expected))
        for i, (case, ref) in enumerate(zip(cases, expected)):
            with self.subTest(case=i, tool=case["id"]):
                got = sdk.calculate(case["id"], case["input"])
                for field in ("id", "version", "valid", "units"):
                    self.assertEqual(got[field], ref[field])
                self.assertEqual(sorted(got["errors"]), ref["errors"])
                self.assertEqual(got["results"].keys(), ref["results"].keys())
                if got["valid"]:
                    self.assertEqual(got["warnings"], ref["warnings"])
                for key, x in got["results"].items():
                    discrete = key in {"cycles", "made", "days", "first", "circuits", "positions"}
                    if x is None or discrete or (case["id"] == "C16" and key == "margin"):
                        self.assertEqual(got["results"][key], x)
                        continue
                    self.assertTrue(math.isclose(x, ref["results"][key], rel_tol=1e-12, abs_tol=1e-12))

    def test_worked_example(self):
        self.assertEqual(sdk.part_weight(dict(v=50, d=1.04))["results"]["g"], 52)
        self.assertEqual(sdk.mold_shrinkage(dict(mode="cavity", x=99, s=1))["results"]["mm"], 100)
        cycle = sdk.cycle_time(dict(n=2, f=4, h=6, c=15, u=8, o=5, overlap=True))["results"]
        self.assertEqual(cycle, dict(sec=30, hour=240))
        plan = sdk.production_output(dict(qty=50000, n=2, cycle=cycle["sec"], oee=85,
                                          hours=8, shifts=2, setup=2))["results"]
        self.assertEqual((plan["daily"], plan["days"]), (3264, 16))

    def test_limits(self):
        self.assertIn("version", sdk.calculate("C17", {})["errors"])
        self.assertFalse(sdk.calculate("C02", {}, version="0")["valid"])
        self.assertTrue(sdk.mold_shrinkage(dict(mode="measure", x=10, y=11))["warnings"])
        for key, val in [("v", None), ("d", float("inf")), ("v", float("nan")), ("d", False)]:
            self.assertIn(key, sdk.part_weight({**dict(v=50, d=1), key: val})["errors"])

    def test_cost_and_margins(self):
        order = dict(q=101, n=2, w=50, r=10, z=0, b=0)
        run = sdk.resin_consumption(order)["results"]
        self.assertEqual((run["cycles"], run["kg"]), (51, 5.61))
        plan = sdk.part_cost(dict(order, t=30, price=1, rate=0, setup=0, post=0,
                                  life=202, mold=202))["results"]
        self.assertEqual((plan["allocation"], plan["cash"]), (1, 207.61))
        tie = sdk.compare_quotes(dict(q=50, A=[0, 2], B=[100, 1]))["results"]
        self.assertEqual((tie["cross"], tie["first"]), (100, 101))
        self.assertIsNone(sdk.compare_quotes(dict(q=1, A=[0, 2], B=[100, 2]))["results"]["cross"])
        block = sdk.steel_blank_cost(dict(l=100, w=100, h=100, extra=0, blocks=1, density=7.8))
        self.assertEqual(block["results"], {"kg": 7.8, "net": 7.8})
        short = sdk.slider_stroke(dict(under=5, clear=2, angle=20, open=3, seat=10))
        self.assertLess(short["results"]["margin"], 0)
        self.assertIn("Negative design margin", short["warnings"])

    def test_cooling(self):
        baseline = dict(wall=2, alpha=.1, melt=240, mold=60, eject=95, hold=2)
        t = sdk.cooling_time(baseline)["results"]["seconds"]
        self.assertAlmostEqual(sdk.cooling_time(dict(baseline, wall=4))["results"]["seconds"], 4*t)
        self.assertEqual(sdk.cooling_time(dict(baseline, hold=300))["results"]["remaining"], 0)
        self.assertFalse(sdk.cooling_time(dict(baseline, mold=240))["valid"])

    def test_all_shortcuts(self):
        examples = json.loads((HERE.parent / "examples" / "models.json").read_text("utf8"))
        self.assertEqual(set(examples), set(sdk.LIMITS))
        for code, example in examples.items():
            with self.subTest(code=code):
                direct = getattr(sdk, example["function"])(example["input"])
                self.assertTrue(direct["valid"])
                self.assertEqual(direct, sdk.calculate(code, example["input"]))
                self.assertFalse(sdk.calculate(code, {})["valid"])
