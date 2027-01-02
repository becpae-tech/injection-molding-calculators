![塑胶模具网 · 双穴模具与两件通风外壳的分解图](docs/cover.png)

# 注塑工程计算器

[开发者中心 ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn) · [行业案例 · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn&case=cube) · [参与贡献](CONTRIBUTING.md) · [发布验收清单 · v1.0](docs/stable.md)

[工厂改造实绩](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#fieldReports) · [公开算例 · 仅核对算术](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#references) · [参与复核](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#first)

**独立复算** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#review-C06)

**螺杆回料能在冷却结束前完成吗？** [用 C06 对比两种时序，再与实测周期核对。](https://becpae-tech.github.io/injection-molding-calculators/?lang=zh-cn&tool=C06)

![C06 · 螺杆回料能在冷却结束前完成吗？](docs/cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · 成型周期](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=zh-cn&format=wordpress&tool=C06)

在[开发者中心](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=zh-cn#reviewLabel)下载任一计算器的复核表，先离线复算，再分享允许公开的证据。运行 `node examples/reconcile.mjs` 可核对 C02 与 C12 的两项待查差异。

[本地接口与示例](docs/api.md) · `npm run api` · [MCP Server](docs/mcp.md) · [工程验证](docs/evidence.md) · [材料接口](docs/materials.md)

[![Release](https://img.shields.io/github/v/release/becpae-tech/injection-molding-calculators?color=0865c4)](https://github.com/becpae-tech/injection-molding-calculators/releases) [![Regression tests](https://github.com/becpae-tech/injection-molding-calculators/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/becpae-tech/injection-molding-calculators/actions/workflows/test.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-155a91)](LICENSE) [![Language guides](https://img.shields.io/badge/guides-13_languages-107867)](https://github.com/becpae-tech/injection-molding-calculators/tree/main/docs/languages) [![Stars](https://img.shields.io/github/stars/becpae-tech/injection-molding-calculators?style=flat)](https://github.com/becpae-tech/injection-molding-calculators/stargazers)

**打造面向全球注塑行业的开源工程计算工具库。**

[在线试算](https://becpae-tech.github.io/injection-molding-calculators/?lang=zh-cn) · [生成嵌入代码](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=zh-cn) · [接入说明](docs/widgets.md)

支持 HTML、React、Vue 和可自动调高的 Web Component。可复制配置链接，或下载联网测试页。

[下载离线演示](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [公式复核](https://github.com/becpae-tech/injection-molding-calculators/issues/1) · [提供周期案例](https://github.com/becpae-tech/injection-molding-calculators/issues/2) · [纠正术语](https://github.com/becpae-tech/injection-molding-calculators/issues/3)

**[塑胶模具网](https://sujiaomoju.com/zh-cn/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=zh-cn)** · [在线计算器](https://sujiaomoju.com/zh-cn/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=zh-cn) · [试算模具缩水率](https://sujiaomoju.com/zh-cn/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=zh-cn)

面向注塑工程师、模具厂和采购人员的免费开源工具。可估算零件重量、收缩率、锁模力、成型周期、原料用量、模具费和单件成本，也可以按同一订单量比较两份供应商报价。

[English](README.md) · [简体中文](README.zh-CN.md) · [Deutsch](docs/languages/de.md) · [Español](docs/languages/es.md) · [Français](docs/languages/fr.md) · [Português (Brasil)](docs/languages/pt-br.md) · [日本語](docs/languages/ja.md) · [Italiano](docs/languages/it.md) · [Türkçe](docs/languages/tr.md) · [한국어](docs/languages/ko.md) · [Русский](docs/languages/ru.md) · [العربية](docs/languages/ar.md) · [Tiếng Việt](docs/languages/vi.md)

中英文说明附有完整案例。其余 11 种语言提供快速入门、可手算的示例和对应语言的官网入口。16 款离线工具均支持这 13 种语言。选择 C06 可查看成型周期动画。

[工程案例](docs/cases.zh-CN.md) · [公式和单位](docs/formulas.md) · [参与复核](CONTRIBUTING.md)

交付 1,000 件外壳，回料与冷却同时开始，能省下多少机时费？用下面的示例参数计算，每模缩短 **8 秒**，整批 511 模少用约 **68 分钟**，按每小时 60 美元计，机时费减少 **68.13 美元**。

16 款工具都可以在浏览器或 Node.js 中离线运行，无需第三方依赖或账号。

> **独立工程复核待完成。** 案例采用合成数据。测试用于核对程序行为。报价、加工或量产前，请按实际材料和工艺复核。

## 用 Python、Excel 或 Jupyter 复算生产订单

[下载中心](https://sujiaomoju.com/zh-cn/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=zh-cn#downloads) · [Python 指南](python/README.md) · [Excel 计算表](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [已运行的 Notebook](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [订单样例](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

以 5 万件、两穴、OEE 85% 为例，每天两班、每班 8 小时，另计一次 2 小时的准备时间。回料与冷却同时进行需要 **16 个工作日**，依次进行需要 **20 个工作日**。实际能否同时进行，须根据机台和工艺确认。

Python 3.10 及以上版本支持全部 16 款开源计算器。[下载 16 组输入样例](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/models.json)。Excel 的六张工作表覆盖全部 16 款计算器。Jupyter 演示零件重量、缩水、周期和产能。下载订单样例后，在文件所在目录运行以下命令。Excel 用户可以直接修改黄色输入格，无需安装 Python。

```sh
python -m pip install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/sujiao_molding-0.9.15-py3-none-any.whl
python -m sujiao_orders orders.csv -o schedule.csv
```

## 工程计算与复核

C09–C16 覆盖冷却时间、拔模斜度、钢材毛坯、产能、滑块、斜顶、浇口和冷却水路。以每模 2 件、周期 30 秒、OEE 85% 为例，有效产量为每小时 204 件，每天开机 16 小时可生产 3,264 件。准备时间单独扣除。OEE 已含良率时请勿重复扣减。

[首批三款复算与偏差对照](docs/methods.zh-CN.md) · [复核要求](docs/review.md) · [逐项证据清单](docs/review.json) · [SDK 输入与输出](docs/sdk.md)

## 安装 JavaScript 和 TypeScript 开发包

```sh
npm install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/injection-molding-calculators-0.9.15.tgz
```

```js
import { cycleTime } from "injection-molding-calculators"
const run = cycleTime({ mode: "measured", n: 2, t: 30 })
if (run.valid) console.log(run.results.hour) // 240
```

[SDK · JavaScript / TypeScript](https://github.com/becpae-tech/injection-molding-calculators/blob/v0.9.15/docs/sdk.md) · Node.js 22+ · ESM · GitHub Releases

## 一模两穴的最后 5 秒

![开模后两个外壳随动模移动，顶针推出零件并复位，模具闭合](docs/mold-motion.gif)

这段三维动画演示开模、顶出、落件和合模。动作时长为示例分配，模型只演示机构运动，未求解充填、温度场或脱模力。

## 只改变回料时序

![在实际离线计算器中切换同时回料，周期从 30 秒变为 38 秒，再切回 30 秒](docs/cycle-time.gif)

在 **C06 → Cooling and recovery start together** 切换回料方式。保压后剩余冷却 15 秒，回料 8 秒。串行需要 23 秒，同时开始则只用 15 秒。部分重叠时应使用实测总周期。

| 案例 | 示例结果 | 复算工具 |
|---|---|---|
| 回料能否与冷却同时开始？ | 理论产量从 189.47 增至 240 件/小时 | C06、C01 |
| 每模水口料从 6 g 降至 2 g | 预计节省 2.044 kg 原料 | C02、C07 |
| 两家供应商的报价何时持平？ | 7,500 件时均为 15,000 美元 | C08 |

[查看输入与复核步骤](docs/cases.zh-CN.md) · [查看案例源码](examples/cases.mjs)

## 本地运行

解压源码，在项目目录使用 Node.js 22 或更高版本，依次执行示例、测试和离线演示生成命令。

```sh
node examples/compare.mjs
node examples/batch.mjs
npm test
node examples/build-demo.mjs
```

双击生成的 **demo.html** 可离线使用并切换语言。下表链接可进入官网中文版，在线工具可能有更多模型或不同默认值。

| 编号 | 在线工具 | 开源版用途 |
|---|---|---|
| C01 | [注塑单件成本](https://sujiaomoju.com/zh-cn/calculators/injection-molding-cost/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 区分模具摊销与首批现金支出 |
| C02 | [零件重量](https://sujiaomoju.com/zh-cn/calculators/part-weight/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 按净体积和密度计算克重 |
| C03 | [模具缩水补偿](https://sujiaomoju.com/zh-cn/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 反推型腔尺寸或核算实际线收缩率 |
| C04 | [锁模力](https://sujiaomoju.com/zh-cn/calculators/clamping-force/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 按投影面积和型腔压力估算 |
| C05 | [开模成本](https://sujiaomoju.com/zh-cn/calculators/mold-cost/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 汇总钢材、配件、工时、试模与预备费 |
| C06 | [成型周期](https://sujiaomoju.com/zh-cn/calculators/cycle-time/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 比较冷却与螺杆回料并行或串行的节拍 |
| C07 | [原料采购量](https://sujiaomoju.com/zh-cn/calculators/resin-consumption/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 计算整模次数、水口和清机料 |
| C08 | [两份报价比较](https://sujiaomoju.com/zh-cn/calculators/quote-comparison/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 在共同报价有效范围内计算盈亏平衡点 |
| C09 | [塑料冷却时间](https://sujiaomoju.com/zh-cn/calculators/plastic-cooling-time/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 分开计算总冷却时间与保压后剩余冷却时间 |
| C10 | [拔模斜度](https://sujiaomoju.com/zh-cn/calculators/draft-angle/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 核对单边偏移和双边尺寸差 |
| C11 | [钢材毛坯成本](https://sujiaomoju.com/zh-cn/calculators/mold-steel-weight/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 按加工余量估算毛坯重量和采购价 |
| C12 | [产能与交期](https://sujiaomoju.com/zh-cn/calculators/production-output/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 按周期和 OEE 估算产能与工期 |
| C13 | [滑块与斜导柱](https://sujiaomoju.com/zh-cn/calculators/slider-stroke/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 核对侧向抽芯需要的开模行程 |
| C14 | [斜顶行程](https://sujiaomoju.com/zh-cn/calculators/lifter-stroke/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 检查脱扣行程和剩余空间 |
| C15 | [浇口尺寸](https://sujiaomoju.com/zh-cn/calculators/gate-size/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 比较圆形和侧浇口截面 |
| C16 | [冷却水路与热负荷](https://sujiaomoju.com/zh-cn/calculators/cooling-channel-heat-load/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=zh-cn) | 估算热负荷与冷却水流量 |

## 代码示例

若以型腔尺寸为分母的线收缩率为 1%，成品目标尺寸为 99 mm，估算型腔尺寸为 100 mm。

```js
import { calculate, VERSION } from './src/tool-core.js'

const r = calculate('C03', VERSION, {mode: 'cavity', x: 99, s: 1})
if (!r.valid) throw Error(JSON.stringify(r.errors))
console.log(r.results.mm) // 100
```

先检查 `valid`。若为假，按 `errors` 中的字段排查。若为真，可从 `results` 取数值，从 `steps` 获取带单位的展示数据，同时关注 `warnings` 和 `assumptions`。

## 参与复核

欢迎提供可匿名公开的对照案例。比如冷却和螺杆回料只有部分重叠时，请列出两个阶段实际的起止时刻、单位、独立计算结果和差异原因。请勿上传客户图纸、采购合同、账号或未获许可的资料。

本仓库采用 [Apache-2.0](LICENSE)。网站后台、商业数据库、官网素材及商标权不在本次开源范围内。

## 分发统计

在源码目录运行 `python examples/downloads.py`，按版本和文件查看 GitHub 附件累计下载次数。统计包含重复下载和测试下载，不能当作安装量或官网访客数。详见[计数说明](docs/releases/v0.9.15.md)。

## 核对官网同步

在源码目录运行 `node examples/site-status.mjs`，检查 13 个语言入口和两个共享页面。加上 `--full` 可核对全部 249 个地址的响应、版本与内容标志。跳转、拦截和未返回结果均不能通过。公网差异还需要对照源站安装记录排查。
