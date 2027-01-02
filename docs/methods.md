# Numerical checks and their limits

[中文](methods.zh-CN.md) · [Evidence register](review.json) · [Executable checks](../tests/methods.test.mjs)

Run `node --test tests/methods.test.mjs` in a source checkout. These checks compare calculations under controlled assumptions. All independent reviews remain pending. No plant, resin grade or tolerance is certified by these tests.

## C03 · Reference length

[KEYENCE](https://www.keyence.com/ss/products/measure-sys/machining/formula/injection-molding.jsp) gives a worked example with a 400 mm cavity and 399 mm part. Dividing the 1 mm change by the cavity length gives 0.25%. The test also solves for each length. Reversing the arithmetic checks implementation only. [ISO 294-4:2018](https://www.iso.org/standard/70413.html) describes different directions relative to melt flow and distinguishes molding and post-molding shrinkage. The public abstract is used for scope only.

For a prediction trial, select the grade and rate before measuring the test parts. Record direction, conditioning, sampling time, reference temperature, uncertainty and the same pair of datums. Use held-out specimens. Do not estimate shrinkage on a specimen and use it to validate itself.

## C06 · Critical path

[Autodesk Moldflow](https://help.autodesk.com/cloudhelp/2015/ENU/MoldflowComm/files/GUID-0D68C3B7-B64C-419C-B114-C5DABF71FECA.htm) distinguishes pressure holding, cooling and mold motion. [ENGEL](https://www.engelglobal.com/en/blog/tips-for-process-optimisation-in-injection-moulding) discusses using the cooling interval for plasticizing. Neither supplies these synthetic timings. With a 4 s fill, 6 s hold, 15 s of residual cooling and 5 s of other actions, the cooling interval is [10,25] s. Include closing exactly once.

| Recovery interval, s | Next cycle start, s | Mode |
| --- | ---: | --- |
| 10–18 | 30 | Simultaneous start |
| 25–33 | 38 | Sequential |
| 21–29 | 34 | Measured duration only |

Partial overlap fits neither preset. The demo accepts a measured cycle for throughput. Independent timing validation instead needs an unrounded event trace and two consecutive cycle starts. Do not compare the measured input to itself.

## C09 · Center temperature in a slab

For the plane wall on [University of New Mexico · p. 10](https://www.unm.edu/~megrad/Heat/Fall_2011.pdf#page=10), let the Biot number tend to infinity, set the evaluation coordinate to the center, and use half-thickness L = h/2. The eigenvalues approach odd multiples of π/2. Substitution gives the alternating series in [formula notes](formulas.md). Both faces stay fixed at the same temperature. This is a mathematical limiting case, not a measurement of mold contact. [Autodesk Moldflow](https://help.autodesk.com/cloudhelp/2017/ENU/MoldflowComm-UsersGuide/files/GUID-AB418281-9302-4465-A007-7D7EB5388794.htm) defines the post-pack interval. Here the thermal clock begins at end of fill. Pass only max(0, elapsed − hold) to the cycle model.

The separate solver steps a uniform full-wall grid using an explicit three-point stencil with α Δt / Δx² = 0.4. A linear interpolation locates the first center threshold crossing. Absolute time differences must shrink on 40, 80 and 160 intervals. At 160 intervals, the chosen software tolerance is 0.02% of the series time. It is not an allowable production error.

| h (mm) | α (mm²/s) | Melt / wall / target (°C) | Series (s) | Grid 160 (s) | Difference |
| ---: | ---: | --- | ---: | ---: | ---: |
| 2.5 | 0.1 | 240 / 60 / 95 | 11.900003 | 11.899264 | 0.00621% |
| 5 | 0.1 | 240 / 60 / 95 | 47.600012 | 47.597058 | 0.00621% |
| 1 | 0.2 | 240 / 60 / 160 | 0.419932 | 0.419897 | 0.00823% |
| 2.5 | 0.075 | 320 / 85 / 97 | 27.156132 | 27.154639 | 0.00550% |

Test against real center temperature histories with documented time origin and thermal properties. A mold-open signal alone cannot verify the center threshold. Check latent heat, contact resistance and three-dimensional features separately.

## Compare local observations

From the source checkout use `node examples/deviations.mjs < examples/review-cases.json` (PowerShell: `Get-Content -Raw examples/review-cases.json | node examples/deviations.mjs`). Copy the [example array](../examples/review-cases.json) outside the repository before editing. The sample rows and absolute tolerances are illustrative. A row outside tolerance is included intentionally.

Supply a unique anonymous caseId, conditions, tool, SDK input, unit, observed value and prespecified absolute tolerance. For kind measured or literature include a traceable reference and nonnegative uncertainty in the same units. C03 predicts finished length in mm, C06 predicts stage-based cycle seconds and C09 predicts seconds from end of fill to center threshold. Signed error is predicted minus observed. Relative error is absolute error divided by the positive observation, expressed as a percentage. Uncertainty is recorded separately and does not widen the threshold. The tool omits the reference and conditions from the output, performs no upload and makes no review decision. Keep both files private until authorized.
