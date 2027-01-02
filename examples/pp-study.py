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
    values = [statistics.mean(float(row[f"P{i}_weight"]) for i in range(1, 6))
              for row in rows if row["label_viability"] == "G" and
              all(row[f"P{i}_weight"] for i in range(1, 6))]
    if (len(rows), len(values)) != (1000, 689):
        raise ValueError("Unexpected population")
    # Use nominal grade density without fitting it to weights.
    js = """import {run} from './service/run.mjs'
const r=JSON.parse(process.argv[1]).map(v=>run('C02',{v,d:0.905}).results.g)
console.log(JSON.stringify(r))"""
    volumes = [round(v, 9) for v in [a, a+b, shot]]
    masses = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", js, json.dumps(volumes)],
        cwd=Path(__file__).resolve().parents[1], text=True))
    print(json.dumps(dict(gmsh=gmsh.__version__, batches=len(values),
                          meanRecordedG=statistics.mean(values), feedCm3=feed,
                          volumeCm3=volumes, massG=masses,
                          differenceG=[m-statistics.mean(values) for m in masses],
                          status="unresolved weighing basis"), indent=2))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
