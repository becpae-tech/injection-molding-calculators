"""Audit CC BY 4.0 dataset 10.5281/zenodo.20309380 offline. See docs/evidence.md."""
import csv
import hashlib
import json
from pathlib import Path
import statistics
import subprocess
import sys

import gmsh


def checked(path, digest):
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError("Expected the original Zenodo v1 file " + path.name)
    return path


def volume(step):
    gmsh.initialize()
    try:
        gmsh.option.setNumber("General.Terminal", 0)
        gmsh.option.setString("Geometry.OCCTargetUnit", "MM")
        occ = gmsh.model.occ
        parts = occ.importShapes(str(step))
        if len(parts) != 20 or any(d != 3 for d, _ in parts):
            raise ValueError("Unexpected topology")
        # Groups by Y extent, independent of solid ordering.
        groups = [[], [], []]
        for p in parts:
            _, lo, _, _, hi, _ = occ.getBoundingBox(*p)
            groups[0 if lo > 0 else 1 if hi < 0 else 2].append(p)
        if list(map(len, groups)) != [9, 9, 2]:
            raise ValueError("Review part and feed system boundaries")

        def union(items):
            solids, _ = occ.fuse(items[:1], items[1:], removeObject=False, removeTool=False)
            if len(solids) != 1:
                raise ValueError("Unexpected disconnected solids")
            return occ.getMass(*solids[0]) / 1000

        return [union(items) for items in groups + [parts]]
    finally:
        gmsh.finalize()


def main(folder):
    step = checked(folder / "Parts_geometry.step", "26203a449f09c9ab69a5c95d6c391e8113ffb65aca3eddc569271b2f5a5ef359")
    data = checked(folder / "Dataset.csv", "b2513da917611c8d8bc39ff6c3424e4656dbeebcdbf85551549028e12fac38e0")
    a, b, feed, shot = volume(step)
    if abs(a - b) > 1e-6:
        raise ValueError("Different part volumes")
    with data.open(encoding="utf8", newline="") as f:
        rows = list(csv.DictReader(f))
    good = [row for row in rows if row["label_viability"] == "G"]
    samples = [[float(row[f"P{i}_weight"]) for i in range(1, 6)]
               for row in good if all(row[f"P{i}_weight"] for i in range(1, 6))]
    if (len(rows), len(good), len(samples)) != (1000, 691, 689) or len({r["batch"] for r in rows}) != len(rows):
        raise ValueError("Unexpected population or duplicate batch")
    values = [statistics.mean(batch) for batch in samples]
    recorded = [float(row["weight_avg"]) for row in good
                if all(row[f"P{i}_weight"] for i in range(1, 6))]
    if any(abs(a - b) > 0.0005 for a, b in zip(values, recorded, strict=True)):
        raise ValueError("Batch mean inconsistent with recorded precision")
    weights = [w for batch in samples for w in batch]
    # Use nominal grade density without fitting it to weights.
    density = 0.905
    js = """import {run} from './service/run.mjs'
const r=JSON.parse(process.argv[1]).map(v=>run('C02',{v,d:Number(process.argv[2])}).results.g)
console.log(JSON.stringify(r))"""
    volumes = [round(v, 9) for v in [a, a+b, shot]]
    masses = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", js, json.dumps(volumes), str(density)],
        cwd=Path(__file__).resolve().parents[1], text=True))
    def summary(series):
        return dict(n=len(series), minG=min(series), medianG=round(statistics.median(series), 9),
                    maxG=round(max(series), 9), aboveShot=sum(x > masses[2] for x in series))

    report = dict(gmsh=gmsh.__version__, rows=len(rows), labelledG=len(good),
                  meanRecordedG=round(statistics.mean(values), 9), weights=summary(weights),
                  batchMeans=summary(values), feedCm3=round(feed, 9), volumeCm3=volumes,
                  densityGcm3=density, massG=[round(m, 9) for m in masses],
                  status="unresolved weighing basis")
    if "--check" in sys.argv[2:]:
        expected = json.loads(Path(__file__).with_name("pp-summary.json").read_text("utf8"))
        if report != expected:
            raise ValueError("PP audit differs from the published summary")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
