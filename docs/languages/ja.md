# プラスチック射出成形の計算ツール

[開発者センター ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja) · [産業事例 · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja&case=cube) · [開発に参加](../../CONTRIBUTING.md) · [リリース確認項目 · v1.0](../../docs/stable.md)

[工場での改善事例](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja#fieldReports) · [公開例・計算のみ照合](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja#references) · [初めての参加](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja#first)

**再計算する** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ja#review-C06)

**冷却が終わるまでに計量は完了しますか？** [C06 で両方のタイミングを比較し、実測値と照合してください。](https://becpae-tech.github.io/injection-molding-calculators/?lang=ja&tool=C06)

![C06 · 冷却が終わるまでに計量は完了しますか？](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · 成形サイクル](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ja&format=wordpress&tool=C06)

[API サンドボックス ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=ja)

[ローカル API と使用例](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [検証データ](../evidence.md) · [材料 API](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/ja/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ja) · [オンライン計算ツール](https://sujiaomoju.com/ja/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ja) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[射出成形のためのオープンソース計算ツール · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=ja) · JavaScript / TypeScript · C01–C16

> 第三者による技術検証は未完了です。見積もりや製造に使う前に必ず結果を確認してください。

## [C03 · 成形収縮率の計算](https://sujiaomoju.com/ja/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ja)

キャビティ寸法を基準とする線収縮率が 1% で、目標の成形品寸法が 99 mm の場合、キャビティ寸法の計算値は 100 mm です。

`99 mm / (1 − 0.01) = 100 mm`

## [ダウンロードセンター](https://sujiaomoju.com/ja/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=ja#downloads)

2個取りの金型で5万個を生産する場合の所要日数を、サイクルタイム30秒と38秒で比較します。

[Python · インストール手順](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · 計算例](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · 受注データ例](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [参加方法](../../CONTRIBUTING.md)

結果が異なる場合は、入力値、単位、測定条件、ご自身の計算方法をお知らせください。公開許可を得た匿名データのみを使用してください。

## [C06 · 成形サイクル](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=ja)

2個取りで、保圧後の冷却と計量を同時に始めると、長い方の時間だけが必要です。順番に行うと理論生産量は下がります。

型閉じと充填 4 s · 保圧 6 s · 残りの冷却 15 s · 計量 8 s · 型開きと突き出し 5 s

| 成形サイクル | 理論生産数 |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 個/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 個/h |

同時開始は長い方、順次開始は合計を使用。停止時間を除く。

## [計算ツールを埋め込む](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ja&tool=C03)

**HTML · React · Vue**

HTML ブロックに iframe を貼り付け、スマートフォンで高さを確認してください。 テストページにはネット接続が必要です。React と Vue も同じ iframe を使用します。

**Web Component**

モジュールをページごとに一度だけ読み込みます。高さは自動で調整されます。

[設定リンクをコピー · テストページをダウンロード](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ja&format=element&tool=C03) · [組み込み方法 (EN / 中文)](../widgets.md)
