# プラスチック射出成形の計算ツール

[SuJiao Mold](https://sujiaomoju.com/ja/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ja) · [オンライン計算ツール](https://sujiaomoju.com/ja/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ja) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

部品重量、成形収縮率、型締力、成形サイクル、樹脂使用量、部品単価、金型費の試算と見積もりの比較ができる、8 種類の JavaScript ツールです。英語版のデモはオフラインで動作します。

> 第三者による技術検証は未完了です。見積もりや製造に使う前に必ず結果を確認してください。

## [C03 · 成形収縮率の計算](https://sujiaomoju.com/ja/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ja)

キャビティ寸法を基準とする線収縮率が 1% で、目標の成形品寸法が 99 mm の場合、キャビティ寸法の計算値は 100 mm です。

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.2/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [参加方法](../../CONTRIBUTING.md)

結果が異なる場合は、入力値、単位、測定条件、ご自身の計算方法をお知らせください。公開許可を得た匿名データのみを使用してください。
