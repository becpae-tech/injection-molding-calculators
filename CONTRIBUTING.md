# Contribute an engineering case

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
