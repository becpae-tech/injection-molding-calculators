# Contribute an engineering case

## Start with one calculation

[Check a finished dimension (C03)](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#review-C03) · [Check clamp force (C04)](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#review-C04) · [Check elapsed cycle time (C06)](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#review-C06)

Choose a language, then record your method and absolute tolerance in the worksheet before comparing. Use the target unit. Enter numbers without thousands separators. A dot or comma marks the decimal point. The difference is SDK output minus your reference. The app allows four machine epsilons times the larger magnitude for floating-point rounding. A result inside your tolerance only checks one synthetic output. It cannot validate a process or approve a formula.

The public page includes the software values in its source. For a blind review, distribute only the reviewer worksheets from the review kit. The share field gives a clean public link to the latest exercise. Record the release and formula revision for reproducibility. Typed answers stay in the browser and are cleared when you close or switch exercises. A GitHub draft opens separately with public prompts only.

## Submit evidence

You can help without writing code. Open a calculation review issue in your preferred language. Include the tool ID, symbols and units so other readers can reproduce your result. For translation feedback, give the language, file, current wording and your suggested correction. Start with one case, for example **C03 · measured shrinkage of a molded plaque**.

1. Give the calculator ID, formula version, input values with units, actual output and your independent calculation.
2. Identify the reference or measurement, its date, test method, conditions, sample count and uncertainty as applicable. Mark synthetic data explicitly.
3. Describe assumptions that could explain the difference. For shrinkage, include direction and conditioning. For cycle time, give actual timestamps and overlaps.
4. Provide only data you may publish. Omit identifying details, drawings, prices under NDA, customer orders, passwords and proprietary data sheets.

## First contributions

- [Check linear shrinkage by hand](https://github.com/becpae-tech/injection-molding-calculators/issues/1)
- [Compare a recorded cycle with C06](https://github.com/becpae-tech/injection-molding-calculators/issues/2)
- [Review a technical term in any language](https://github.com/becpae-tech/injection-molding-calculators/issues/3)

## Code changes

Use Node.js 22 or newer. Work on a branch. Add a regression test to `tests/calculators.test.mjs`; keep the 48 baseline vectors stable for comparison. Update the formula reference and changelog for changed behavior. Run:

```sh
node --test tests/calculators.test.mjs
node examples/batch.mjs
node examples/build-demo.mjs
```

Check the example in a browser. Submit a small pull request with results and a reproducible case. Contributions must be yours to submit under Apache-2.0. Do not commit generated demo files or private data.

## Engineering review

Maintainers check reproduction, units and assumptions separately from engineering validity. A passing test or a merged change cannot establish engineering approval. A review record should identify the exact revision, scope, evidence, deviations, limitations, independent reviewer and date with permission. All sixteen models currently await independent review.

欢迎用中文提交案例。请提供工具编号、单位、输入、实际输出、独立复算过程和试验条件。仅提供可公开的匿名数据，标明示例或实测。通过测试或合并代码不代表已完成工程复核。


## From an observation to a decision

Find the tool in the [developer center](https://becpae-tech.github.io/injection-molding-calculators/developers/), then choose Submit evidence. The issue draft carries the tool, revision, software version, language and public prompts. Search text, measurements and worksheet content stay off the URL. Review all text before submitting a public issue. Never attach private CAD or unredacted business records. Include the test conditions, rounding policy, uncertainty and a tolerance chosen before comparison. Link a reproducible, licensed source.

Maintainers first reproduce the calculation, then request an independent review and check any conflicting observations. Record provenance and the scoped decision against the exact revision. The [stable checklist](docs/stable.md) describes required fields. Check progress with `npm run review:status`. For UI changes build with `npm run demo`, then run `python tests/developers.py` with Python Playwright and Chrome.

在[开发者中心](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn)搜索工具编号，点击“提交复核资料”。链接预填工具编号、公式版本、软件版本、语言和公开复核提纲，不传入搜索内容、测量值或复核表。请自行审核拟公开的信息。维护者先复现结果，再核验独立复核与适用范围。

## Reproduce a reference

Try [the public examples](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#references). Run `node examples/reference-checks.mjs` for the inputs and published targets. Compare a new calculation independently before reading the answers. Specify metric or US ton-force, the projection boundary, shrinkage direction and the time basis when applicable. Keep the original baseline for each intervention.

For an open discrepancy, state what the evidence can resolve. C02 needs the exact weighed specimen and geometry revision. C12 needs shift-level aggregation and the performance numerator. A comment, case study or arithmetic match cannot approve a formula.
