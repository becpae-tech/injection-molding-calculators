# Three injection molding decisions

[简体中文](cases.zh-CN.md) · [Home](../README.md) · [Case inputs](../examples/cases.mjs) · [Tests](../tests/calculators.test.mjs)

Run `node examples/compare.mjs` from the repository root. All three cases use synthetic inputs in metric units and USD. No shop trials or supplier offers are represented. Independent review is pending.

## 1. Is recovery on the critical path?

**C06 → C01.** Use 4 s for close and fill, 6 s for hold, 15 s for remaining cooling, 8 s for screw recovery and 5 s for the final mechanical interval. For this example the 4 s input is fill alone. Closing is grouped with opening and ejection in the last 5 s. Count each stage once.

| Schedule | Seconds per shot | Theoretical parts/h | Machine cost for 511 shots |
|---|---:|---:|---:|
| Sequential | 38 | 189.47 | $323.63 |
| Shared start | 30 | 240.00 | $255.50 |

Two parts per shot give 7,200 ÷ cycle seconds per hour. The machine cost difference is 511 × 8 ÷ 3,600 × $60 = **$68.13**. The order and reject assumptions are in case 2. For amortized unit cost the example also uses $3/kg, $100 setup, $0.20 finishing per good part and $9,900 tooling over 30,000 good parts.

**Check on the press.** Compare timestamps for the end of hold, recovery, cooling and mold opening. If the intervals overlap for only 4 s, the cycle is 34 s. Use `{mode:'measured', t:34, n:2}` in C06. Theoretical output excludes availability losses and rejects.

## 2. Does a 4 g runner reduction save 4 kg?

**C02 → C07.** Net volume is 50 cm³ and assumed density is 1.04 g/cm³, giving a 52 g part. Model 1,000 good parts, two parts per shot, 2% expected rejects, 1 kg purge and no regrind. Round up 1,000 ÷ (2 × 0.98) to 511 shots.

| Runner per shot | Shot mass | Resin including purge |
|---|---:|---:|
| 6 g | 110 g | 57.210 kg |
| 2 g | 106 g | 55.166 kg |

The difference is **511 × 4 g = 2.044 kg**. Count the runner once per shot. This comparison assumes fill balance, pressure, cycle and yield stay unchanged. Weigh runners separately and verify the process before considering a design change.

## 3. When does the higher tool price pay back?

**C08.** Quote A charges $6,000 plus $1.20 per part. B charges $9,000 plus $0.80. Both cover 1 to 30,000 delivered parts in one price tier. These are separate examples from the tooling assumptions in case 1.

| Quantity | A | B | Lower total |
|---:|---:|---:|---|
| 5,000 | $12,000 | $13,000 | A by $1,000 |
| 7,500 | $15,000 | $15,000 | Equal |
| 10,000 | $18,000 | $17,000 | B by $1,000 |

The additional $3,000 divided by $0.40 per part yields **7,500 parts**. B first costs less at 7,501. Verify tooling ownership, life, trials, quality, delivery and currency before comparing. Recalculate at each price break.

[Contribute an anonymized calculation](../CONTRIBUTING.md). A recovery trace with partial overlap would be especially useful.
