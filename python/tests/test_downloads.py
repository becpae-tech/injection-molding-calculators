"""Offline coverage of the standalone counter in a repository checkout."""
import runpy
from pathlib import Path
import unittest


class DownloadTest(unittest.TestCase):
    def test_pagination(self):
        script = Path(__file__).resolve().parents[2] / "examples" / "downloads.py"
        snapshot = runpy.run_path(str(script))["snapshot"]
        row = dict(draft=False, id=1, tag_name="v1", assets=[
            dict(id=7, name="same.xlsx", download_count=3),
            dict(id=8, name="example.csv", download_count=0)])
        pages = {1: [row] + [dict(row, draft=True)] * 99, 2: [
            row, dict(row, id=2, tag_name="v2", assets=[
                dict(id=9, name="same.xlsx", download_count=5)])]}
        result = snapshot(pages.__getitem__)
        self.assertEqual(result["downloads"], 8)
        self.assertEqual([r["downloads"] for r in result["releases"]], [3, 5])
        self.assertEqual(snapshot(lambda _: [])["downloads"], 0)
