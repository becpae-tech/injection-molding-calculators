import csv
import io
import unittest
from contextlib import redirect_stderr
from pathlib import Path
from tempfile import TemporaryDirectory

from sujiao_orders import main, schedule

HEADER = "order,qty,n,cycle,oee,hours,shifts,setup\n"


class Orders(unittest.TestCase):
    def test_mixed_orders(self):
        src = io.StringIO(HEADER + '"Housing, blue",50000,2,30,85,8,2,2\n'
                          'Missing,50000,2,30,,8,2,2\n'
                          '=10,50000,2,30,85,8,2,2\n'
                          'Extra,50000,2,30,85,8,2,2,99\n'
                          '试产,250,1,40,75,6,1,0\n')
        dest = io.StringIO()
        self.assertEqual(schedule(src, dest), 3)
        rows = list(csv.reader(io.StringIO(dest.getvalue())))
        self.assertEqual(rows[1], ["Housing, blue", "204.0", "3264.0", "16", ""])
        self.assertEqual(rows[2][1:], ["", "", "", "oee"])
        self.assertEqual(rows[3][0], "Row 4")
        self.assertEqual(rows[4][-1], "columns")
        self.assertEqual(rows[5], ["试产", "67.5", "405.0", "1", ""])

    def test_duplicate_header(self):
        with self.assertRaises(ValueError):
            schedule(io.StringIO(HEADER.replace("qty", "n")), io.StringIO())

    def test_preserve_existing_output(self):
        with TemporaryDirectory() as tmp:
            dest = Path(tmp) / "result.csv"
            src = Path(__file__).resolve().parents[1] / "examples/orders.csv"
            argv = [str(src), "-o", str(dest)]
            self.assertEqual(main(argv), 0)
            original = dest.read_bytes()
            with redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                main(argv)
            self.assertEqual(original, dest.read_bytes())
