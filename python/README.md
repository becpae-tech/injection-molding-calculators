# SuJiao Mold for Python

Version 0.8.1 runs on Python 3.10+ without runtime dependencies. Install the wheel from GitHub Releases.

```sh
python -m pip install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.8.1/sujiao_molding-0.8.1-py3-none-any.whl
```

For offline use, download the wheel first and run `python -m pip install --no-index sujiao_molding-0.8.1-py3-none-any.whl` from its directory. To build from source, run `python -m pip wheel --no-deps .` in this directory.

```python
from sujiao_molding import production_output

plan = production_output(dict(qty=50000, n=2, cycle=30, oee=85, hours=8, shifts=2, setup=2))
print(plan["results"] if plan["valid"] else plan["errors"])
```

| Function | Metric input fields | Output |
| --- | --- | --- |
| part_weight | v in cm³ or mode="block" with L, W, H in mm. d and optional upper d2 in g/cm³ | g, oz and volume |
| mold_shrinkage | mode="cavity" from part x or "part" from cavity x with s and optional s2 in percent. For "measure", use cavity x and part y in mm | mm and optional high, or pct |
| cycle_time | n cavities. f fill, h hold, c post-hold cooling, u recovery and o open/eject/close in seconds. Boolean overlap. Or mode="measured" with t and n | sec and theoretical hour |
| production_output | qty parts, n cavities, cycle seconds, oee as 85 for 85%, hours per shift, shifts per day and setup hours | hour, daily, days, minutes (parts/min), shift and totalHours |

The four shortcuts accept dictionaries. The equivalent generic call is `calculate("C02", {"v": 50, "d": 1.04})`. Errors use field names as codes. Check valid before reading results. Formula version 1.0.0 is separate from the distribution version. Use numeric inputs or plain decimal strings up to 12 decimal places.

## Run a batch or compare recovery schedules

- Download [orders.csv](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.8.1/orders.csv) and run `python -m sujiao_orders orders.csv -o schedule.csv`. You can also use the installed `sujiao-orders` command. Omit `-o` to write to stdout. Existing output files are protected.
- Keep the eight headers in the sample. Each row represents a separate order. Use UTF-8 and a decimal point. A rejected row has blank estimates and an errors field. Exit codes are 0 for success, 1 for rejected rows and 2 for file or format errors. Correct invalid fields before using the schedule.
- Open [production.xlsx](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.8.1/production.xlsx) directly in Excel. Yellow inputs use percentage points. Set C19 to 1 for overlapping recovery or 0 for sequential stages. Compare H32 and H33 under the same operating assumptions. The worksheet uses a single density and shrinkage value and supports 1 to 512 cavities.
- Open [production.ipynb](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.8.1/production.ipynb) in Jupyter with the wheel installed in the selected kernel. Run all cells to compare OEE assumptions and check a measured cycle against the deadline. OEE includes quality and setup is counted once. Replace the example values with verified process data.

Run `python -I -m unittest discover -s tests` after installing the wheel. From this directory, regenerate the shared vectors with `node tests/compare.mjs` against the [v0.8.1 JS source](https://github.com/becpae-tech/injection-molding-calculators/tree/v0.8.1). Tests compare units, validity, field codes and numerical values with relative and absolute tolerance 1e-12. With nbclient and ipykernel installed, run `python -I tests/check_examples.py ../artifacts` to verify the workbook's cached results and execute the notebook. Independent engineering review is pending.

中文使用说明见随包示例。黄色格输入数字，缩水率 1 表示 1%，OEE 85 表示 85%。净用料不含水口和损耗，排产不含运输。示例仅供试算，报价和投产前需工程复核。

[SuJiao Mold](https://sujiaomoju.com/open-source/) · [塑胶模具网](https://sujiaomoju.com/zh-cn/open-source/) · Apache-2.0
