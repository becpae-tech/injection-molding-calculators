# Browser API sandbox

[Open in English](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=en) · [简体中文](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=zh-cn)

Start with PA66-GF30. Switch between flow and cross-flow for the same target dimension. A 50 cm³ part at 1.363 g/cm³ weighs 68.15 g in both scenarios. The 100 mm target requires approximately 100.503 mm along flow and 101.112 mm across flow with the example grade. Check the exact resin, orientation, conditioning and tolerance with a toolmaker.

- Search by name, route or calculator ID. Edit JSON and run with the button or Ctrl/Command + Enter. Each operation keeps its draft in memory until reload. Reset restores the published example.
- Select Schema for the input contract. Select Code to copy a local cURL (POSIX shell), Python or JavaScript request. Start [the local API](api.md) first. JavaScript examples use Node 22+ with module support. No public API host is included.
- Use the response JSON view to inspect warnings, field errors, intermediate calculations or partial batch failures. HTTP-style status codes are simulated. Browser execution does not test transport, origin checks or rate limits.
- URL shares the selected operation and language. Request values are excluded. Offline HTML exports the original sandbox and examples. Download in the response panel saves the actual result, which can contain private business data. Manage downloaded files and clipboard contents accordingly.
- From a source checkout run `npm run demo` and open `public/sandbox/index.html`. The page is self-contained. No external scripts, fonts, storage, AI models or telemetry are required. API identifiers, schema descriptions and raw messages remain in the original technical language.

## 中文说明

[打开沙盒](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=zh-cn)。选择接口后编辑 JSON，点击运行或按 Ctrl/Command + Enter。切换沿流向与横流向时，示例使用相同体积和密度，克重保持不变，型腔尺寸随收缩率变化。试算结果仍需工程复核。

页面在浏览器内运行，不向服务器提交输入。链接只包含接口和语言。下载离线 HTML 只保留原始示例，导出的响应 JSON 可能包含业务数据，请妥善保管。代码示例需自行启动[本地 API](api.md)，网页不提供公网调用地址。
