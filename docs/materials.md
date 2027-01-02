# Material references and mold stock selection

Use Node.js 22+ in the extracted project. Run `npm run api`, open [the local explorer](http://127.0.0.1:7316/docs) and filter for "materials". The endpoints also have [MCP tools](mcp.md). No external lookup is performed at runtime.

| HTTP under /api/v1/ | MCP | Use |
| --- | --- | --- |
| GET resins | — | 24 example resin grades |
| GET steels | — | 16 tooling stock references, including 7075 aluminum |
| POST materials/lookup | lookup_molding_material | Exact slug in resins or steels |
| POST materials/part | estimate_resin_part | C02 part mass and optional C03 cavity compensation |
| POST materials/steel-selector | screen_mold_steel | C07 shot count and two cavity stock candidates |
| POST materials/blank | estimate_stock_blank | C11 blank stock weight, optional USD cost |

## Trial workflow

```python
from urllib.request import Request, urlopen
import json

base = "http://127.0.0.1:7316/api/v1/"
def post(path, **data):
    req = Request(base+"materials/"+path, data=json.dumps(data).encode(),
                  headers={"Content-Type": "application/json"})
    with urlopen(req) as r:
        return json.load(r)

print(post("lookup", catalog="resins", slug="pa66-gf30"))
for basis in ("flow", "cross"):
    print(post("part", resin="pa66-gf30", netVolumeCm3=50, targetMm=100, direction=basis)["summary"])
screen = post("steel-selector", resin="pa66-gf30", order=200000, cavities=2,
              rejectPct=2, finish="standard", abrasive=False, corrosive=False)
print(screen["summary"], screen["warnings"])
for grade in screen["candidates"]:
    print(post("blank", stock=grade["slug"], l=250, w=180, h=75, extra=3, blocks=2, price=4)["summary"])
```

The illustration produces 68.15 g, different cavity dimensions along and across flow, and 102,041 expected shots. The same demonstration price of 4 USD/kg isolates density effects. Enter a separate quote per grade in practice. Omit price for mass only. All tooling dimensions and allowance per face are in mm. A blank price excludes machining, hardening and delivered freight.

## Data boundaries

- The offline snapshot contains selected facts from the SuJiao Mold reference pages. Each record links to the site and source documents. Some sources are distributor copies or comparisons. Confirm the exact producer, grade, color, delivery condition, test method and lot. Null means unavailable. Records are not interchangeable family averages or independently verified certificates.
- Solid density is in g/cm³. Never substitute it for melt density. The PVC example only has specific gravity. PAK90 and DAC have no mass density supplied. Missing values block the affected estimate. PET represents a GF30 example. LSR is a cured silicone reference and is excluded from the thermoplastic steel selector.
- Choose direction range only for an explicit interval, flow or cross for directional data, and none with targetMm omitted for mass alone. Ranges are not statistical tolerances. Drying, melt and mold values refer only to the named examples. Verify them before processing. Machine settings are never changed.
- C07 counts full shots for the expected yield. Corrosion (including PVC) takes priority, with additional warnings for wear. Reinforced grades trigger a wear check even when abrasive is false. Mirror finish requires sample approval. High-temperature PEEK is excluded from the prototype aluminum shortcut. For routine unfilled applications the quote bands are below 50,000 shots, 50,000 through 299,999 and 300,000 or more. These are project heuristics. The output order carries no price or suitability ranking.
- [Uddeholm mold steel guide](https://www.uddeholm.com/app/uploads/sites/242/2024/05/Tech-Uddeholm-Steel-for-moulds-EN.pdf) and [Stavax ESR](https://www.uddeholm.com/en/products/uddeholm-stavax-esr/) give general material context. They do not certify these rules or a particular tool life. Check corrosion, abrasion and service temperature together with an engineer.

## 中文说明

运行 `npm run api` 后进入[本地交互文档](http://127.0.0.1:7316/docs)，搜索 materials。目录包括 24 个树脂示例牌号和 16 个模具材料条目，其中包含 7075 铝。先确认具体牌号和数据来源，再分别试算沿流向、横流向或资料中明确给出的区间。缺失参数返回空值，不自动补齐。

钢材初选按预计模次、腐蚀、磨损和镜面需求提供两种询价候选。5 万和 30 万模次是示例分档。毛坯价格由使用者提供。需复核供货状态、热处理、样件表面、耐磨与耐腐蚀要求。结果仅供估算。
