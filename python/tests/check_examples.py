"""Verify published examples in an environment with the built wheel installed."""
import csv
import io
import json
import math
from pathlib import Path
import subprocess
import sys
import xml.etree.ElementTree as ET
from zipfile import ZipFile

import nbformat
from nbclient import NotebookClient
import sujiao_molding as sdk

ROOT = Path(__file__).resolve().parents[1]
EXAMPLES = ROOT / "examples"


def check_workbook():
    with ZipFile(EXAMPLES / "production.xlsx") as book:
        assert not any("vbaProject" in p or "externalLinks/" in p for p in book.namelist())
        sheet = ET.fromstring(book.read("xl/worksheets/sheet1.xml"))
        cells = {c.get("r"): c for c in sheet.findall(".//{*}c")}
        assert all(c.get("t") != "e" for c in cells.values())
    def number(address):
        return float(cells[address].findtext("{*}v"))

    def verify(address, reference):
        assert cells[address].find("{*}f") is not None, address
        assert math.isclose(number(address), reference, abs_tol=1e-10, rel_tol=1e-12), address

    mass = sdk.part_weight(dict(v=number("C7"), d=number("C8")))["results"]
    verify("G7", mass["g"])
    verify("G8", mass["oz"])
    size = sdk.mold_shrinkage(dict(mode="cavity", x=number("C9"), s=number("C10")))["results"]["mm"]
    verify("G9", size)
    verify("G10", size - number("C9"))
    timing = dict(zip("fhcuo", (number(f"C{i}") for i in range(14, 19))))
    order = dict(n=number("C20"), qty=number("C24"), oee=number("C25"),
                 hours=number("C26"), shifts=number("C27"), setup=number("C28"))
    verify("G28", mass["g"] * order["qty"] / 1000)
    days = []
    for row, overlap in [(32, True), (33, False)]:
        cycle = sdk.cycle_time(dict(timing, n=order["n"], overlap=overlap))["results"]
        result = sdk.production_output(dict(order, cycle=cycle["sec"]))["results"]
        verify(f"C{row}", cycle["sec"])
        verify(f"D{row}", math.ceil(order["qty"] / order["n"]))
        for col, key in zip("FGH", ["daily", "totalHours", "days"]):
            verify(f"{col}{row}", result[key])
        if int(overlap) == number("C19"):
            verify("G14", cycle["sec"])
            verify("G15", cycle["hour"])
            verify("G16", sum(timing.values()) - cycle["sec"])
            for idx, key in enumerate(["hour", "daily", "totalHours", "days"], 24):
                verify(f"G{idx}", result[key])
        days.append(result["days"])
    verify("C35", days[1] - days[0])
    assert days == [16, 20]
    print("Excel results agree with the installed SDK")


def check_engineering_sheets():
    samples = json.loads((EXAMPLES / "models.json").read_text("utf8"))
    fields = {
        2: [("C07", 7, "kg shot cycles made good runner"),
            ("C01", 17, "unit hours resin machine finish cash amortized batch allocation")],
        3: [("C05", 7, "total job0 subtotal contingency"),
            ("C08", 18, "delta totalA totalB - cross first")],
        4: [("C04", 7, "kn area base tf short"), ("C10", 16, "minimum offset both margin"),
            ("C11", 25, "kg net - cost")],
        5: [("C13", 7, "margin travel opening pin"), ("C14", 16, "margin minimum travel spaceLeft"),
            ("C15", 25, "size width shear margin - flow")],
        6: [("C09", 7, "seconds remaining fourier"),
            ("C16", 17, "kw flow circuits btu positions margin")],
    }
    with ZipFile(EXAMPLES / "production.xlsx") as book:
        for index, blocks in fields.items():
            sheet = ET.fromstring(book.read(f"xl/worksheets/sheet{index}.xml"))
            cells = {c.get("r"): c for c in sheet.findall(".//{*}c")}
            assert all(c.get("t") != "e" for c in cells.values()), index
            for code, start, names in blocks:
                expected = sdk.calculate(code, samples[code]["input"])["results"]
                for row, key in enumerate(names.split(), start):
                    if key == "-":
                        continue
                    cell = cells[f"G{row}"]
                    assert cell.find("{*}f") is not None, (code, key)
                    value = float(cell.findtext("{*}v"))
                    assert math.isclose(value, expected[key], rel_tol=1e-9, abs_tol=1e-8), (
                        code, key, value, expected[key])
    print("Five additional sheets agree with the installed SDK for 12 calculators")


def check_notebook(out):
    doc = nbformat.read(EXAMPLES / "production.ipynb", as_version=4)
    nbformat.validate(doc)
    NotebookClient(doc, timeout=120, kernel_name="python3").execute(cwd=str(out))
    text = "".join(o.get("text", "") for c in doc.cells for o in c.get("outputs", []))
    assert "2600.0" in text and "1 days over" not in text
    assert "17 working days" in text and "1 day over" in text
    assert "85% 16 20 4" in " ".join(text.split())
    for cell in doc.cells:
        cell.metadata.pop("execution", None)
    nbformat.validate(doc)
    nbformat.write(doc, out / "production.ipynb")
    print("Notebook ran with scenario and deadline checks")


def check_orders():
    data = subprocess.check_output([sys.executable, "-I", "-m", "sujiao_orders",
                                    str(EXAMPLES / "orders.csv")], encoding="utf8")
    rows = list(csv.DictReader(io.StringIO(data)))
    assert [row["workdays"] for row in rows] == ["16", "5", "1"]
    assert not any(row["errors"] for row in rows)
    print("Batch jobs verified")


if __name__ == "__main__":
    out = Path(sys.argv[1]).resolve()
    out.mkdir(exist_ok=True, parents=True)
    expected = json.loads((ROOT.parent / "package.json").read_text("utf8"))["version"]
    assert sdk.__version__ == expected
    check_workbook()
    check_engineering_sheets()
    check_orders()
    check_notebook(out)
