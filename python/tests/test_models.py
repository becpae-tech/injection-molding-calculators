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
        self.assertEqual(len(cases), len(expected))
        for i, (case, ref) in enumerate(zip(cases, expected)):
            with self.subTest(case=i, tool=case["id"]):
                got = sdk.calculate(case["id"], case["input"])
                for field in ("id", "version", "valid", "units"):
                    self.assertEqual(got[field], ref[field])
                self.assertEqual(sorted(got["errors"]), ref["errors"])
                self.assertEqual(got["results"].keys(), ref["results"].keys())
                for key, x in got["results"].items():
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
        self.assertFalse(sdk.calculate("C01", {})["valid"])
        self.assertFalse(sdk.calculate("C02", {}, version="0")["valid"])
        self.assertTrue(sdk.mold_shrinkage(dict(mode="measure", x=10, y=11))["warnings"])
        for key, val in [("v", None), ("d", float("inf")), ("v", float("nan")), ("d", False)]:
            self.assertIn(key, sdk.part_weight({**dict(v=50, d=1), key: val})["errors"])
