# Calculator embeds

[Open the widget builder](https://becpae-tech.github.io/injection-molding-calculators/?builder=1) · [中文生成器](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=zh-cn)

1. Select a calculator and a language. Choose light, dark or system colors. The accent stripe uses your exact color. The text shade adjusts for legibility.
2. Leave width on automatic for a responsive frame or choose a width from 280 to 1600 px. Set a height from 320 to 2400 px. Long forms can scroll inside the frame.
3. Enable the optional source link if desired. Copy the code and try it on a narrow page before publishing.

## Example

```html
<iframe src="https://becpae-tech.github.io/injection-molding-calculators/?embed=1&amp;tool=C03&amp;lang=en&amp;theme=light&amp;color=0856b4&amp;brand=0"
  width="100%" height="760" loading="lazy" title="Mold shrinkage"
  style="border:0;max-width:100%" referrerpolicy="no-referrer"></iframe>
```

- **HTML** — insert the generated iframe where the calculator should appear.
- **WordPress** — paste the iframe into a Custom HTML block if your site allows frames.
- **Shopify** — paste it into a Custom Liquid section on a test theme.
- If the host strips iframes or blocks the source, link to the calculator instead. For a content security policy, check the frame source with the site administrator.

| Parameter | Values |
| --- | --- |
| tool | C01 part cost, C02 weight, C03 shrinkage, C04 clamp, C05 tooling, C06 cycle, C07 resin, C08 quotes, C09 cooling, C10 draft, C11 stock, C12 output, C13 slider, C14 lifter, C15 gate, C16 water circuits |
| lang | en, zh-cn, de, es, fr, pt-br, ja, it, tr, ko, ru, ar, vi |
| theme | light, dark, auto |
| color | Six hexadecimal digits without a hash |
| brand | 1 for a link to the full calculator, 0 to omit it |

To pin a version, serve the release file **demo.html** on your own HTTPS host and use its URL before the query string. The public Pages version follows main. Local file previews generate links to the public host. Inputs stay inside the frame. The hosting provider receives ordinary page requests. No account or API key is needed. The included example rates are illustrative. Check units, cavity pressure, time overlap and quote scope before use.

## 中文使用方法

选择计算器和语言，设置主题色、宽高和可选的来源链接。复制代码后，粘贴到允许 iframe 的普通网页、WordPress 自定义 HTML 区块或 Shopify 自定义 Liquid 区块。窄屏建议使用自动宽度。先在预览页检查显示和交互。

默认不显示来源链接。计算在浏览器内完成，嵌入时需联网加载页面。需要固定版本时，可把下载的 demo.html 放在自己的 HTTPS 网站，替换代码中问号前的网址。报价和生产前请独立复核参数与结果。
