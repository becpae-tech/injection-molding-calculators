# Production evidence and discrepancies

[Review status](review.json) · [Method checks](methods.md) · [Local comparison inputs](../examples/benchmarks.json)

All 16 formula reviews remain pending. The checks below cover distinct questions. They cannot establish a general accuracy bound.

## Factory changes and scope

- [Renishaw on Kärcher K2](https://www.renishaw.com/en/responding-to-production-pressure-with-conformal-cooling--42510) reports cooling falling from 22 to 10 s (−54.55%) and output rising from 1,500 to 2,100 parts per tool per day (+40%). Handling and feed also changed. The cooling interval alone cannot predict daily output.
- [K-Rain tooling report, page 3](https://xactmetal.com/wp-content/uploads/2025/10/Krain_CaseStudy_voestalpine_web.pdf#page=3) records 52 s initially, 49 s after a motor change and 41 s after the new insert. The whole project reduced cycle time by 21.15% using the reported seconds. The insert stage accounts for 8 s, or 16.33% relative to 49 s. The report headline rounds the overall reduction to 20%.

These are vendor accounts. Neither provides the synchronized stage and quality records needed for independent validation.

## C03 and C04 · published arithmetic

Replay the [KEYENCE examples](https://www.keyence.com/ss/products/measure-sys/machining/formula/injection-molding.jsp) with `node examples/reference-checks.mjs`.

- [C03](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=en&api=C03&case=shrinkage) uses a 400 mm cavity and a 399 mm part. The 1 mm difference divided by cavity length gives 0.25%. Tests also check both inverse calculations.
- [C04](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=en&api=C04&case=clamp) uses 400 kgf/cm² (39.2266 MPa) over one 16 cm² cavity plus a 5 cm² runner, or 2,100 mm² total. A multiplier of 1 reproduces 8.4 metric tonne-force (82.37586 kN). The example does not set a production safety margin or select a press.

两项仅核对公式、单位与公开算例。复算通过不等于独立工程复核。工厂数据请区分冷却时间、整周期与每副模具日产量。

## C12 · One factory month

[Production study, Table 1 and performance method](https://www.mdpi.com/2504-4494/10/5/159) reports December 2024 counts, operating hours, downtime and OEE. Using two cavities, a 45 s ideal cycle and reported OEE of 73.55%, C12 gives 117.68 good parts per scheduled hour. Using the table’s approximate planned duration of 147.75 h (128.69 operating plus 19.06 downtime) gives 17,387.22 expected parts. The count is 17,528 less 71 defects, or 17,457 good parts. Difference is −69.78 parts (−0.400%). This is a retrospective consistency check. OEE itself uses production counts. Shift weighting and the exact time denominator require clarification. Do not deduct rejects or speed loss twice. The test only consumes the hourly result, with no assumed factory shift pattern.

Run `node examples/reconcile.mjs` in a checkout to reproduce both investigations. For C12 keep the planned hours fixed and compute the ideal rate as 3,600 × 2 / 45 = 160 parts/h. Availability is 128.69 / 147.75 and quality is 17,457 / 17,528. Divide the performance numerator by (128.69 × 160). Use unrounded factors until the SDK input boundary.

| Performance numerator | Performance | OEE | Calculated good parts |
| --- | ---: | ---: | ---: |
| Published OEE used directly | 84.78% reported | 73.55% | 17,387.22 |
| Total parts (17,528), as described in the method | 85.12705% | 73.84518% | 17,457.00 |
| Good parts (17,457), then multiply by quality again | 84.78223% | 73.54606% | 17,386.29 |

The second row recovers the observed count by cancellation. It cannot validate a forecast. The last row reproduces both published percentages at two decimal places. It is a hypothesis, not a finding about the factory's implementation. Rounding only the final OEE to the nearest 0.01 percentage point moves the count by at most 1.182 parts with the other inputs fixed. Ask for the counter definition used in performance, unrounded shift totals, planned time exclusions and aggregation weights. C12 consumes OEE including quality once.

## C02 · Open mass discrepancy

[Pérez-González, Sánchez-Calleja, Fernandez-Gorgojo, Ferrero-Guillén, Martínez-Gutiérrez and Díez-González, 2026, Zenodo v1](https://doi.org/10.5281/zenodo.20309380), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We computed new aggregates and geometry unions from the original measurements and STEP. No raw data or CAD is bundled.

From 1,000 batch records, use only the 689 labelled G with all five weights and average their five-value means. The recorded mean is 5.700283 g. It is one controlled two-cavity PP experiment. No inference about general factory yield is made.

With Gmsh 5.0.0, the 20 bodies include overlaps. Boolean union of each group of nine solids on either side of the central feed gives 2.676427 cm³ each. Using the [PP 579S sheet, 23 °C, ASTM D1505](https://www.chemategroup.com/wp-content/uploads/2023/09/SABIC%C2%AE-PP_579S-TDS.pdf) at 0.905 g/cm³, C02 gives 2.422166 g for one part, 4.844333 g for two, and 5.170301 g for the full union including the feed. The reported individual weights disagree even with the shot estimate. Retain all three hypotheses for investigation. Confirm scale, geometry revision, whether the sample includes runners and what was put on the balance. Never fit density to remove the discrepancy.

The [university data description](https://portalcientifico.unileon.es/documentos/6a0f3c5b88a62d224221d3e1) specifies millimetres for the CAD and grams for individual measurements. Of 691 G batches, one has only four weights and one has none. For the 689 complete batches, the recalculated means differ from the recorded averages by no more than 0.0005 g. The 3,445 weights span 5.057–8.829 g with median 5.749 g. Even the minimum exceeds the nominal two-part prediction. 3,314 individual readings and 662 batch means exceed the nominal full-shot estimate. The 8.829 g observation is retained. Ask for a shot-by-shot mapping to the balance, tare and calibration records, and the as-built cavity revision. These comparisons do not justify altering density or changing C02.

Download both original files to a private folder. With Gmsh 5.0.0 for Python and Node 22+, run `python examples/pp-study.py PATH_TO_FOLDER --check`. The script verifies the original hashes and checks the derived statistics against [the aggregate snapshot](../examples/pp-summary.json) locally. The normal test suite checks the resulting calculation without requiring Gmsh.

## C06 and C12 · Manufacturer examples

- [ARBURG, pipette tips](https://www.arburg.com/en/company/news-press/detail/arburg-at-the-industry-fair-2022/) — 32 cavities at approximately six seconds correspond to about 19,200 parts/h.
- [ENGEL, connectors](https://www.engelglobal.com/en/us/company/media-center/news-press/where-crates-meet-connectors-engel-at-plastimagen-2026-in-mexico) — 128 cavities at eight seconds yield 57,600 parts/h.

These check theoretical throughput arithmetic only. Neither source provides synchronized stage traces or sustained good output.

## Local records

In PowerShell run `Get-Content -Raw examples/benchmarks.json | node examples/deviations.mjs`. Each synthetic case names the one field checked for that calculator. Use the matching unit including the currency, and positive observations. C03 uses part mode and C06 uses stage mode. For private trials use a new input file with kind measured, reference, conditions, uncertainty and a prespecified absolute tolerance as described in [methods](methods.md). Keep confidential records outside the repository. An in-tolerance flag does not change review status.

## 中文说明

16 款均已提供数值对照样例。C12 使用公开工厂月报中的 OEE 回算，预计合格品比记录少约 0.40%。该指标本身使用产量计算，不能据此推断未来排产精度。C02 的公开 PP 实验中，单件、双件和整模含流道的计算重量与记录均不一致，须核实称重对象、模型版本和比例。两家设备商案例只核对理论时产。各项仍待独立工程复核。

运行 `node examples/reconcile.mjs` 可复算两项差异。C02 的 689 个完整批次中有 662 个批次均重超过含流道的整模估重，需核对实物与图纸版本、天平去皮及每次实际称量范围。C12 用总件数算性能可按恒等式还原记录产量。若用合格数算性能再乘良率，性能与 OEE 均能重现论文公布的两位小数。需原始计数器和班次汇总规则确认原因。

## C06 · Replay manufacturer demonstrations

The [developer center](https://becpae-tech.github.io/injection-molding-calculators/developers/) converts reported seconds and finished parts per shot with C06 measured mode. The sources describe demonstrations. The derived rates assume continuous steady-state operation. They do not measure saleable output, yield or sustained shifts.

| Source and scope | Finished parts per cycle | Seconds | Calculated parts/h | Replay |
| --- | ---: | ---: | ---: | --- |
| [ENGEL e-cap 380, 38 mm closures](https://www.engelglobal.com/us/company/media-center/news-press/engel-presents-energy-saving-e-cap-production-cell-with-innovative-features) | 48 | 4 | 43,200 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=closures) |
| [ARBURG 720 A, thin-wall PP cups](https://www.arburg.com/en/us/company/news-press-releases/detail/allrounder-720-a-efficient-injection-compression-molding-of-iml-thin-walled-cups/) | 4 | 3.95 | ≈ 3,645.57 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=cups) |
| [ARBURG CUBE 1800, two-color caps](https://www.arburg.com/en/company/news-press/detail/allrounder-cube-1800-compact-cube-mould-machine-reduces-cycle-times/) | 4 | ≈ 9 | ≈ 1,600 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=cube) |
| [ARBURG 520 H, pipette tips](https://www.arburg.com/en/company/news-press/detail/arburg-at-the-industry-fair-2022/) | 32 | ≈ 6 | ≈ 19,200 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=tips) |
| [WINTEC e-win 1800, automotive connectors](https://www.engelglobal.com/en/us/company/media-center/news-press/where-crates-meet-connectors-engel-at-plastimagen-2026-in-mexico) | 128 | 8 | 57,600 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=connectors) |
| [ENGEL e-mac 165/110 LIM, silicone soap dishes](https://www.engelglobal.com/en/us/company/media-center/news-press/where-crates-meet-connectors-engel-at-plastimagen-2026-in-mexico) | 2 | 51 | ≈ 141.18 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=dish) |

The CUBE example uses four first-stage positions and four second-stage positions. Counting eight finished caps would double the output incorrectly. These cases check throughput arithmetic only. See the [inputs and sources](../examples/industry.json).

[中文案例](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn&case=cube)使用设备商公开演示数据。双色模两工位各有四穴，稳定运行时每周期完成四个成品。换算出的理论时产不能代替合格产量、实测工厂节拍或独立工程复核。
