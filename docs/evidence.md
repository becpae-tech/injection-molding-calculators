# Production evidence and discrepancies

[Review status](review.json) · [Method checks](methods.md) · [Local comparison inputs](../examples/benchmarks.json)

All 16 formula reviews remain pending. The checks below cover distinct questions. They cannot establish a general accuracy bound.

## C12 · One factory month

[Production study, Table 1 and performance method](https://www.mdpi.com/2504-4494/10/5/159) reports December 2024 counts, operating hours, downtime and OEE. Using two cavities, a 45 s ideal cycle and reported OEE of 73.55%, C12 gives 117.68 good parts per scheduled hour. Treating 128.69 operating hours plus 19.06 downtime hours as scheduled time gives 17,387.22 expected parts. The count is 17,528 less 71 defects, or 17,457 good parts. Difference is −69.78 parts (−0.400%). This is a retrospective consistency check. OEE itself uses production counts. Shift weighting and the exact time denominator require clarification. Do not deduct rejects or speed loss twice. The test only consumes the hourly result, with no assumed factory shift pattern.

## C02 · Open mass discrepancy

[Pérez-González, Sánchez-Calleja, Fernandez-Gorgojo, Ferrero-Guillén, Martínez-Gutiérrez and Díez-González, 2026, Zenodo v1](https://doi.org/10.5281/zenodo.20309380), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We computed new aggregates and geometry unions from the original measurements and STEP. No raw data or CAD is bundled.

From 1,000 batch records, use only the 689 labelled G with all five weights and average their five-value means. The recorded mean is 5.700283 g. It is one controlled two-cavity PP experiment. No inference about general factory yield is made.

With Gmsh 5.0.0, the 20 bodies include overlaps. Boolean union of each group of nine solids on either side of the central feed gives 2.676427 cm³ each. Using the [PP 579S sheet, 23 °C, ASTM D1505](https://www.chemategroup.com/wp-content/uploads/2023/09/SABIC%C2%AE-PP_579S-TDS.pdf) at 0.905 g/cm³, C02 gives 2.422166 g for one part, 4.844333 g for two, and 5.170301 g for the full union including the feed. The reported individual weights disagree even with the shot estimate. Retain all three hypotheses for investigation. Confirm scale, geometry revision, whether the sample includes runners and what was put on the balance. Never fit density to remove the discrepancy.

Download both original files to a private folder. With Gmsh 5.0.0 for Python and Node 22+, run `python examples/pp-study.py PATH_TO_FOLDER`. The script verifies the original hashes and processes files locally. The normal test suite checks the resulting calculation without requiring Gmsh.

## C06 and C12 · Manufacturer examples

- [ARBURG, pipette tips](https://www.arburg.com/en/company/news-press/detail/arburg-at-the-industry-fair-2022/) — 32 cavities at approximately six seconds correspond to about 19,200 parts/h.
- [ENGEL, connectors](https://www.engelglobal.com/en/us/company/media-center/news-press/where-crates-meet-connectors-engel-at-plastimagen-2026-in-mexico) — 128 cavities at eight seconds yield 57,600 parts/h.

These check theoretical throughput arithmetic only. Neither source provides synchronized stage traces or sustained good output.

## Local records

In PowerShell run `Get-Content -Raw examples/benchmarks.json | node examples/deviations.mjs`. Each synthetic case names the one field checked for that calculator. Use the matching unit including the currency, and positive observations. C03 uses part mode and C06 uses stage mode. For private trials use a new input file with kind measured, reference, conditions, uncertainty and a prespecified absolute tolerance as described in [methods](methods.md). Keep confidential records outside the repository. An in-tolerance flag does not change review status.

## 中文说明

16 款均已提供数值对照样例。C12 使用公开工厂月报中的 OEE 回算，预计合格品比记录少约 0.40%。该指标本身使用产量计算，不能据此推断未来排产精度。C02 的公开 PP 实验中，单件、双件和整模含流道的计算重量与记录均不一致，须核实称重对象、模型版本和比例。两家设备商案例只核对理论时产。各项仍待独立工程复核。

## C06 · Replay manufacturer demonstrations

The [developer center](https://becpae-tech.github.io/injection-molding-calculators/developers/) converts reported seconds and finished parts per shot with C06 measured mode. The sources describe demonstrations. The derived rates assume continuous steady-state operation. They do not measure saleable output, yield or sustained shifts.

| Source and scope | Finished parts per cycle | Seconds | Calculated parts/h | Replay |
| --- | ---: | ---: | ---: | --- |
| [ENGEL e-cap 380, 38 mm closures](https://www.engelglobal.com/us/company/media-center/news-press/engel-presents-energy-saving-e-cap-production-cell-with-innovative-features) | 48 | 4 | 43,200 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=closures) |
| [ARBURG 720 A, thin-wall PP cups](https://www.arburg.com/en/us/company/news-press-releases/detail/allrounder-720-a-efficient-injection-compression-molding-of-iml-thin-walled-cups/) | 4 | 3.95 | ≈ 3,645.57 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=cups) |
| [ARBURG CUBE 1800, two-color caps](https://www.arburg.com/en/company/news-press/detail/allrounder-cube-1800-compact-cube-mould-machine-reduces-cycle-times/) | 4 | ≈ 9 | ≈ 1,600 | [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?case=cube) |

The CUBE example uses four first-stage positions and four second-stage positions. Counting eight finished caps would double the output incorrectly. These cases check throughput arithmetic only. See the [inputs and sources](../examples/industry.json).

[中文案例](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn&case=cube)使用设备商公开演示数据。双色模两工位各有四穴，稳定运行时每周期完成四个成品。换算出的理论时产不能代替合格产量、实测工厂节拍或独立工程复核。
