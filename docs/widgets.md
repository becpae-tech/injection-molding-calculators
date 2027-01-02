# Calculator embeds

[Open the widget builder](https://becpae-tech.github.io/injection-molding-calculators/?builder=1) · [中文生成器](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=zh-cn)

1. Select a calculator and a language. Choose light, dark or system colors. The accent stripe uses your exact color. The text shade adjusts for legibility.
2. Leave width on automatic for a responsive frame or choose a width from 280 to 1600 px. Set a height from 320 to 2400 px. Long forms can scroll inside the frame.
3. Select HTML, React, Vue or Web Component. Preview at 320 px, 375 px or the available width. The preview selector never changes the generated width.
4. Copy the code or share the setup link. It records the tool, language, theme, color, credit, format and dimensions. It omits calculator inputs and results. Download a test page to check the hosted calculator in a browser. An internet connection is required.

## Integration choices

- **HTML** works without scripts in the host page. The calculator itself requires JavaScript inside its iframe.
- **React** exports a default component. Save it as `MoldCalculator.jsx`, import it and render `<MoldCalculator />`.
- **Vue** exports a single-file component. Save it as `MoldCalculator.vue` and import it into your page. The downloaded HTML test page for both frameworks uses their underlying iframe. Validate the component in your own build as well.
- **Web Component** runs an external module on the host. Load it once on an HTTP(S) page and reuse the element. If external scripts are restricted, use the plain iframe or review and bundle the module from the [installable archive](sdk.md).

```html
<script type="module" src="https://becpae-tech.github.io/injection-molding-calculators/widget.js" referrerpolicy="no-referrer"></script>
<sujiao-calculator tool="C03" lang="en" theme="auto" title="Mold shrinkage"></sujiao-calculator>
<sujiao-calculator tool="C06" lang="en" width="375" title="Cycle time"></sujiao-calculator>
```

For the packaged module, call this once in a browser instead of loading the remote script.

```js
import { defineCalculator } from 'injection-molding-calculators/widget'
defineCalculator()
```

The module loads each calculator from GitHub Pages, even when installed from the archive. It requests dimensions from its own frame and accepts height updates from that frame and origin only. The message contains the height, without field values or results. Changing the tool, language, theme, color or attribution reloads the frame and resets entered values. The height setting is a fallback for unconnected frames, including local file previews. To test auto-height, serve the downloaded page over HTTP(S). No public API endpoint is involved.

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


## 开发者接入

[打开中文配置器](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=zh-cn&tool=C03&format=element)。选择 HTML、React JSX、Vue 单文件组件或 Web Component。320 和 375 像素为预览宽度，实际嵌入尺寸取决于宽高设置。

- React 和 Vue 代码请分别保存为 `MoldCalculator.jsx` 和 `MoldCalculator.vue`，在项目中导入后使用。下载的 HTML 测试页用同一 iframe 演示，仍需在项目内构建验证。
- Web Component 在宿主页面执行模块，每页加载一次即可。可使用上面的模块脚本，或从安装包导入 `defineCalculator` 并在浏览器中调用一次。两种方式都从 GitHub Pages 加载计算器。
- 在 HTTP(S) 页面上，每个实例单独调整高度，消息只传递尺寸。直接打开本地文件时使用预设高度。切换计算器或更改语言、主题、颜色、来源链接会重新加载并重置输入。
- 配置链接不含计算器输入和结果。测试页需要联网。如需完全离线使用，请下载发布附件 demo.html。

## WordPress

[Download the plugin](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [Generate a shortcode](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=en&format=wordpress&tool=C06)

1. Upload the plugin ZIP on a test site, activate SuJiao Mold Calculators and add a Shortcode block.
2. Paste `[sujiao_calculator tool="C06" lang="en" theme="auto" color="0856b4" brand="0"]`. Use a separate block for each tool.
3. Preview the published page. Check that the height adjusts and no horizontal scroll appears on a phone. The initial height is a fallback. Only enable the optional credit with `brand="1"`.

The ZIP bundles the calculation engine, translations and resize helper. No server API or third-party iframe is needed on WordPress. If your site moves plugin assets to a CDN, check your frame and script policies. The HTML test page uses the hosted preview. Rebuild from source with `npm run demo` and install a new ZIP to update the embedded engine.

[中文短代码生成器](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=zh-cn&format=wordpress&tool=C03)支持 16 款计算器和 13 种界面语言。请在测试站上传 ZIP 并启用插件，添加短代码区块，将生成结果粘贴进去。插件自带计算引擎和翻译，来源署名默认关闭。使用新版本时请重新安装插件包。
