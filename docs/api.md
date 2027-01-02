# Local engineering API

Use Node.js 22 or newer. From the extracted source directory run `npm run api`. From an installed package run `node node_modules/injection-molding-calculators/service/api.mjs`. No runtime dependencies, credentials or database are required. Open [API Explorer](http://127.0.0.1:7316/docs) or [OpenAPI JSON](http://127.0.0.1:7316/openapi.json). Set SUJIAO_PORT before starting if necessary. Stop with Ctrl+C.

This local tool binds to 127.0.0.1. Do not expose it as an unauthenticated internet service. Use a server-side client or the built-in page. Browser requests from other origins are rejected. POST accepts UTF-8 JSON up to 64 KiB, with a shared limit of 120 POST requests per minute per process. Data stays in memory for the request.

See [materials and tooling](materials.md) for resin and steel catalogs and four material tools.

## Try it

```sh
curl -H 'Content-Type: application/json' --data '{"mode":"cavity","x":99,"s":1}' http://127.0.0.1:7316/api/v1/calculate/mold-shrinkage/
```

```python
import json
from urllib.request import Request, urlopen
base = "http://127.0.0.1:7316"
spec = json.load(urlopen(base + "/openapi.json"))
plan = spec["paths"]["/api/v1/plan"]["post"]["requestBody"]["content"]["application/json"]["example"]
plan["order"] = 20000
request = Request(base + "/api/v1/plan", data=json.dumps(plan).encode(), headers={"Content-Type":"application/json"})
print(json.load(urlopen(request))["summary"])
```

| Endpoint | Contract |
| --- | --- |
| GET /api/v1/calculators | IDs, slugs, input schemas, sample data, method, limits and review status |
| POST /api/v1/calculate/{slug} | One SDK input object. Use the exact catalog slug and JSON numbers. |
| POST /api/v1/batch | Object with items, each containing calculator (ID or slug) and input. Up to 32, ordered. Check allValid and each item. |
| POST /api/v1/convert | Example `{"pair":"in:mm","value":1}`. Reverse pairs are supported. Convert explicitly before passing metric quantities. |
| POST /api/v1/plan | Complete order, part, process, schedule and tooling inputs. No implicit commercial defaults. |

Check valid before consuming results. Errors include code and field errors. HTTP 400 means malformed JSON, 403 invalid local origin, 404 unknown path, 405 wrong method, 413 oversized input, 415 wrong media type, 422 invalid fields and 429 request cap. C01, C05 and C08 support USD, CNY and EUR with no currency conversion. The plan uses USD. C10 allows an explicit depth unit.

## One estimate from nine models

The plan returns a summary and stages keyed by calculator. C03 compensates one finished dimension. C02 needs independent net volume and solid density. C04 needs actual projection and cavity pressure. C09 passes only post-hold cooling to C06. Use shared starts or serial motion. For partial overlap use standalone C06 measured mode. C07 and C01 use the same shot and yield assumptions. C05 supplies the bottom-up tooling budget to C01, not a geometry-derived price. C12 uses the original order with OEE including quality. Do not add reject losses a second time. Inter-stage decimal inputs are rounded to 12 fractional digits.

All examples are illustrative. Check the [review register](review.json). No press, material suitability or production quote is certified.

## 中文快速开始

用 Node.js 22 或更高版本，在解压后的源码根目录运行 `npm run api`。打开 [本地交互文档](http://127.0.0.1:7316/docs)，左侧筛选计算器，中间修改 JSON 数值，点击 Run locally 后查看结果。Reset example 可恢复示例。服务只监听本机，关闭终端前按 Ctrl+C 停止。

联动方案以毫米、秒、克和美元为主。净体积使用 cm³，密度使用 g/cm³，投影面积使用 mm²。模具造价按钢材、配件、加工工时和费用等明细汇总。保压后剩余冷却时间只计一次，排产 OEE 已含质量因素。部分重叠工况请单独调用 C06 实测模式。工具只提供试算，不代替工程复核或工厂报价。
