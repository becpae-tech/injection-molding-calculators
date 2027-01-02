# Stable release checklist

[Developer center](https://becpae-tech.github.io/injection-molding-calculators/developers/) · [Review register](review.json) · [Open questions](open-questions.json) · [Evidence](evidence.md)

## Current decision

Version 0.9.14 remains an estimate-only release. All 16 independent reviews are pending. The C02 specimen definition and C12 performance numerator and shift aggregation are open. A formula revision such as 1.0.0 identifies the calculation method, independently of the package version.

## Independent review worksheets

From a checkout run `node examples/review-kit.mjs ../private-review` with a new destination outside Git. Give the reviewer only the relevant files in `reviewer/` and the instructions. The maintainer folder contains the answer key, evidence notes, a snapshot of unresolved issues and the current gate report. Keep completed forms private. A single synthetic example cannot validate the whole calculator.

## Reproduce the decision

Use Node 22+ in a source checkout. Run `npm run --silent review:status` for the JSON report. Use `npm run check:v1` as the blocking check. Exit 1 means evidence is missing or the checks failed. The ordinary test command reports the open items on 0.x builds and enforces them when the package major reaches 1. No automated check can authenticate a measurement or establish a reviewer's independence.

1. Reproduce each case with units, revision, uncertainty, sample size, operating conditions and a prespecified tolerance. Keep confidential records out of Git, including issue descriptions.
2. Obtain an independent technical review. With permission, record the reviewer and public evidence in [review.json](review.json). Keep the scope, limitations, deviations and acceptance criteria. Record a UTC date as YYYY-MM-DD and a public HTTPS evidence reference. A different maintainer must verify provenance, independence and scope and record their name in `verifiedBy`. Only then set `independenceVerified` to true, `decision` to `accepted` and `status` to `reviewed`. Use `rework` for an adverse finding. Archive prior decisions in version control. Reopen affected records for changed methods.
3. Preserve both discrepancy records. To close one, record a resolution, a supporting HTTPS reference and `status: resolved`. Reopen it when contradictory evidence appears. Do not fit assumptions to erase a residual.
4. Run `npm test`, `node python/tests/compare.mjs --check`, the Python wheel tests, spreadsheet and notebook checks. Install the packed archive in a clean consumer. Exercise the 13-language demo, sandbox, developer center and hosted widget. Confirm review warnings match the approved scope.
5. Before tagging v1, run the strict check again on the release commit. A maintainer must inspect evidence, documentation, license and release artifacts. Retain the estimates notice until an explicit wording review. Verify attachment digests and deployed URLs after publishing.

## 中文验收说明

V0.9.14 仍为试算版。运行 `node examples/review-kit.mjs ../private-review` 在仓库外新建独立复算表与维护者对照资料。不会覆盖已有目录。使用源码运行 `npm run review:status` 查看明细，运行 `npm run check:v1` 做严格验收。当前应返回非零退出码。工具公式版本与软件包版本分别管理。

- 每项公式都需要独立工程师复核实际条件、单位、样本、测量误差、事先确定的验收标准与适用范围。另一名维护者核验独立性与来源后才能登记通过。
- C02 须核实称重对象及是否包含流道。C12 须核对性能分子采用总数还是合格数，并确认班次工时与 OEE 加权方法。保留原始差异及处理依据。
- 复跑软件一致性与真实浏览器测试。自动检查仅验证登记完整性，正式发布前仍须人工审阅证据和声明。
