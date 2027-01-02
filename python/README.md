# SuJiao Mold for Python

Version 0.9.10 runs on Python 3.10+ without runtime dependencies. Install the wheel from GitHub Releases.

```sh
python -m pip install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.10/sujiao_molding-0.9.10-py3-none-any.whl
```

For offline use, download the wheel first and run `python -m pip install --no-index sujiao_molding-0.9.10-py3-none-any.whl` from its directory. To build from source, run `python -m pip wheel --no-deps .` in this directory.

```python
from sujiao_molding import production_output

plan = production_output(dict(qty=50000, n=2, cycle=30, oee=85, hours=8, shifts=2, setup=2))
print(plan["results"] if plan["valid"] else plan["errors"])
```

| Function | Metric input fields | Output |
| --- | --- | --- |
| C01 `part_cost` | q good parts, n cavities, w part g, r runner g/shot, b reject %, z purge kg, t seconds, price/kg, rate/h, setup cost, post/part, mold cost, life parts | kg, batch, unit, amortized, cash |
| C02 `part_weight` | v cm³ and d g/cm³. Or mode="block" with L, W, H in mm. Optional d2 upper density | g, oz, volume |
| C03 `mold_shrinkage` | x mm, s shrinkage %, optional s2. Use mode="cavity" or "part". For "measure" enter x cavity and y part | mm, high or pct |
| C04 `clamping_force` | a mm²/cavity, n cavities, r runner mm², p cavity MPa, k multiplier ≥ 1. For mode="total", a includes runners and all cavities | kn, area, base, tf, short |
| C05 `mold_cost` | steel, parts, trial, other in one currency, reserve %, jobs as up to 20 [hours, rate] pairs | subtotal, contingency, total |
| C06 `cycle_time` | n cavities, f fill, h hold, c post-hold cooling, u recovery, o other seconds, overlap boolean. Or mode="measured" with t and n | sec, hour |
| C07 `resin_consumption` | q, n, w, r, b, z as in C01. No regrind credit | kg, shot, cycles, good, surplus |
| C08 `compare_quotes` | q units, A and B as [fixed, per part]. Optional min, max and currencyB. Confirm equal scope | totalA, totalB, delta, cross, first |
| C09 `cooling_time` | wall mm, alpha mm²/s, melt, mold and eject °C, hold seconds. Use remaining for C06 cooling | seconds, remaining, fourier |
| C10 `draft_angle` | depth, unit mm or in, base, textureMin and angle in degrees per side | minimum, offset, both, margin |
| C11 `steel_blank_cost` | l, w, h and extra per face in mm, density g/cm³, blocks, optional price USD/kg | kg, net, cost if priced |
| C12 `production_output` | qty parts, n cavities, cycle s, oee %, hours per shift, shifts per day, setup hours | hour, daily, days, totalHours |
| C13 `slider_stroke` | under, clear, open, seat in mm and angle in degrees from opening axis | travel, opening, pin, margin |
| C14 `lifter_stroke` | under, clear, stroke, space in mm and angle in degrees | minimum, travel, spaceLeft, margin |
| C15 `gate_size` | shape edge/pin/tunnel, wall mm, g part grams, rho melt g/cm³, fill s, gates, fraction %, limit 1/s | size, width, flow, shear, margin |
| C16 `cooling_circuit` | rate kg/h, cp kJ/(kg·K), drop K, latent kJ/kg, rise K, speed m/s, d, span, pitch and edge in mm | kw, flow, circuits, positions, margin |

Download [all 16 sample inputs](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.10/models.json) into the current folder and run this example offline.

```python
import json
from pathlib import Path
from sujiao_molding import calculate

for code, example in json.loads(Path("models.json").read_text("utf8")).items():
    out = calculate(code, example["input"])
    print(code, out["results"] if out["valid"] else out["errors"], out["warnings"])
```

Use USD, CNY or EUR consistently for C01–C08. Engineering models C09–C16 use USD where prices apply. C08 returns `cross=None` if there is no valid positive intersection. A negative margin warrants review even when inputs are valid. A stock quote without a price omits the cost field. Use [formula notes](https://github.com/becpae-tech/injection-molding-calculators/blob/v0.9.10/docs/formulas.md) for assumptions.

The 16 shortcuts accept dictionaries. The equivalent generic call is `calculate("C02", {"v": 50, "d": 1.04})`. Errors use field names as codes. Check valid before reading results. Formula version 1.0.0 is separate from the distribution version. Use numeric inputs or plain decimal strings up to 12 decimal places.

## Run a batch or compare recovery schedules

- Download [orders.csv](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.10/orders.csv) and run `python -m sujiao_orders orders.csv -o schedule.csv`. You can also use the installed `sujiao-orders` command. Omit `-o` to write to stdout. Existing output files are protected.
- Keep the eight headers in the sample. Each row represents a separate order. Use UTF-8 and a decimal point. A rejected row has blank estimates and an errors field. Exit codes are 0 for success, 1 for rejected rows and 2 for file or format errors. Correct invalid fields before using the schedule.
- Open [production.xlsx](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.10/production.xlsx) directly in Excel. The six sheets cover all 16 calculators. Enter percentages in points. On Production, set C19 to 1 for overlapping recovery or 0 for sequential stages. Compare H32 and H33 under the same operating assumptions. The Production sheet uses a single density and shrinkage value and supports 1 to 512 cavities.
- Open [production.ipynb](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.10/production.ipynb) in Jupyter with the wheel installed in the selected kernel. Run all cells to compare OEE assumptions and check a measured cycle against the deadline. OEE includes quality and setup is counted once. Replace the example values with verified process data.

Run `python -I -m unittest discover -s tests` after installing the wheel. From this directory, regenerate the shared vectors with `node tests/compare.mjs` against the [v0.9.10 JS source](https://github.com/becpae-tech/injection-molding-calculators/tree/v0.9.10). Tests compare units, validity, field codes and numerical values with relative and absolute tolerance 1e-12. With nbclient and ipykernel installed, run `python -I tests/check_examples.py ../artifacts` to verify the workbook's cached results and execute the notebook. Independent engineering review is pending.

Python 已支持全部 16 款开源计算器。批量订单命令仅用于产能排期，Excel 的六张工作表覆盖 C01–C16，Jupyter 聚焦重量、缩水、周期、交期四项。黄色格输入数字，缩水率 1 表示 1%，OEE 85 表示 85%。净用料不含水口和损耗，排产不含运输。示例仅供试算，报价和投产前需工程复核。

[SuJiao Mold](https://sujiaomoju.com/open-source/) · [塑胶模具网](https://sujiaomoju.com/zh-cn/open-source/) · Apache-2.0
