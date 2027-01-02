![SuJiao Mold injection molding calculators, with an exploded two-cavity mold](docs/cover.png)

# Injection molding calculators

[Developer center ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en) · [Industry examples · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en&case=cube) · [Contribute](CONTRIBUTING.md) · [Release checklist · v1.0](docs/stable.md)

[Factory case studies](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#fieldReports) · [Published examples · arithmetic only](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#references) · [First contributions](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#first)

**Recalculate** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#review-C06)

**Can screw recovery finish before cooling ends?** [Compare both timings in C06. Check the result against your measured cycle.](https://becpae-tech.github.io/injection-molding-calculators/?lang=en&tool=C06)

![C06 · Can screw recovery finish before cooling ends?](docs/cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Cycle time](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=en&format=wordpress&tool=C06)

[Download a review worksheet](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=en#reviewLabel) for any calculator. Work offline before sharing approved evidence. Run `node examples/reconcile.mjs` to reproduce the two unresolved production comparisons.

[Local API and examples](docs/api.md) · `npm run api` · [MCP Server](docs/mcp.md) · [Evidence](docs/evidence.md) · [Materials API](docs/materials.md)

[Try all 16 calculators](https://becpae-tech.github.io/injection-molding-calculators/) · [Embed a calculator](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=en) · [Integration guide](docs/widgets.md)

Generate HTML, React, Vue or an auto-sizing Web Component. Copy the configuration link or download a test page that loads the hosted calculator.

[![Release](https://img.shields.io/github/v/release/becpae-tech/injection-molding-calculators?color=0865c4)](https://github.com/becpae-tech/injection-molding-calculators/releases) [![Regression tests](https://github.com/becpae-tech/injection-molding-calculators/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/becpae-tech/injection-molding-calculators/actions/workflows/test.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-155a91)](LICENSE) [![Language guides](https://img.shields.io/badge/guides-13_languages-107867)](https://github.com/becpae-tech/injection-molding-calculators/tree/main/docs/languages) [![Stars](https://img.shields.io/github/stars/becpae-tech/injection-molding-calculators?style=flat)](https://github.com/becpae-tech/injection-molding-calculators/stargazers)

**Open-source engineering calculators for injection molding professionals.**

[Download the offline demo](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [Check a formula](https://github.com/becpae-tech/injection-molding-calculators/issues/1) · [Share a cycle study](https://github.com/becpae-tech/injection-molding-calculators/issues/2) · [Improve a translation](https://github.com/becpae-tech/injection-molding-calculators/issues/3)

**[SuJiao Mold](https://sujiaomoju.com/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=en)** · [Online calculators](https://sujiaomoju.com/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=en) · [Try mold shrinkage](https://sujiaomoju.com/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=en)

Sixteen free, open-source tools for injection molding engineers, mold makers and buyers. Estimate part weight, shrinkage, clamping force, cycle time, resin use and tooling and part costs. Compare two quotes at the same order volume.

[English](README.md) · [简体中文](README.zh-CN.md) · [Deutsch](docs/languages/de.md) · [Español](docs/languages/es.md) · [Français](docs/languages/fr.md) · [Português (Brasil)](docs/languages/pt-br.md) · [日本語](docs/languages/ja.md) · [Italiano](docs/languages/it.md) · [Türkçe](docs/languages/tr.md) · [한국어](docs/languages/ko.md) · [Русский](docs/languages/ru.md) · [العربية](docs/languages/ar.md) · [Tiếng Việt](docs/languages/vi.md)

The English and Chinese guides include worked cases. The other 11 languages include localized shrinkage and cycle checks. All sixteen calculators support all 13 languages offline. Select C06 for an animated cycle example.

[Worked cases](docs/cases.md) · [Formulas and units](docs/formulas.md) · [Contribute a test case](CONTRIBUTING.md)

How much machine time could you save on an order for 1,000 housings? In this example, starting screw recovery and cooling together saves **8 seconds per shot**. Across 511 shots that saves just over **68 minutes**, worth **$68.13** at $60 per machine hour.

Run the JavaScript library offline in a browser or Node.js without an account or third-party dependencies.

> **Independent engineering review pending.** The examples use synthetic inputs. Tests check software behavior. Verify material data and operating conditions before quoting, machining or production.

## Plan a production order in Python, Excel or Jupyter

[Download center](https://sujiaomoju.com/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=en#downloads) · [Python guide](python/README.md) · [Excel workbook](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Executed notebook](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [Sample orders](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

For 50,000 parts at 85% OEE, a two-cavity mold needs **16 working days** if screw recovery overlaps cooling and **20 days** if the stages run in sequence. Change the yellow inputs in Excel or run the same example in Jupyter. The schedule allows two 8-hour shifts a day and two hours of setup.

Python 3.10+ supports all 16 calculators. [Download sample inputs](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/models.json) for every model. The six Excel sheets cover C01–C16. The notebook focuses on part weight, shrinkage, cycle time and production output. The wheel has no runtime dependencies. Download the sample orders before running the second command.

```sh
python -m pip install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/sujiao_molding-0.9.15-py3-none-any.whl
python -m sujiao_orders orders.csv -o schedule.csv
```

## Engineering screens C09–C16

Explore cooling time, draft, steel blanks, throughput, slider and lifter travel, gates and cooling circuits. For a two-cavity tool with a 30 s cycle, 85% OEE gives 204 parts/h. At 16 operating hours per day that is 3,264 parts before one-time setup. Check the OEE basis before adding a reject allowance.

[Three method checks and trial comparisons](docs/methods.md) · [Review scope](docs/review.md) · [Evidence register](docs/review.json) · [Distribution checks](docs/reach.md)

## Install the JavaScript and TypeScript SDK

```sh
npm install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/injection-molding-calculators-0.9.15.tgz
```

```js
import { cycleTime } from "injection-molding-calculators"
const run = cycleTime({ mode: "measured", n: 2, t: 30 })
if (run.valid) console.log(run.results.hour) // 240
```

[SDK · JavaScript / TypeScript](https://github.com/becpae-tech/injection-molding-calculators/blob/v0.9.15/docs/sdk.md) · Node.js 22+ · ESM · GitHub Releases

## The last five seconds of a two-cavity cycle

![The mold opens, pins push two shells off the cores, the shells drop clear and the mold closes](docs/mold-motion.gif)

The 3D model illustrates the opening, ejection and closing sequence. Individual motion times are illustrative. It does not predict melt flow, temperature or ejection force.

## Change one setting

![The offline cycle calculator switches between 30 and 38 seconds as simultaneous recovery is toggled](docs/cycle-time.gif)

Toggle **C06 → Cooling and recovery start together** in the offline demo. After hold, 15 seconds of cooling and 8 seconds of recovery take 23 seconds in sequence or 15 seconds with a shared start. For partial overlap, use the measured cycle time.

| Question | Example result | Tools |
|---|---|---|
| Can recovery run during cooling? | Theoretical output rises from 189.47 to 240 parts/h | C06, C01 |
| What if the runner drops from 6 g to 2 g per shot? | 2.044 kg less resin per batch | C02, C07 |
| When do the two quotes tie? | Both cost $15,000 at 7,500 parts | C08 |

[See the inputs and checks](docs/cases.md) · [Read the case code](examples/cases.mjs)

## Run it locally

Unpack the source and run these commands from the project folder with Node.js 22 or newer. No install step is needed.

```sh
node examples/compare.mjs
node examples/batch.mjs
npm test
node examples/build-demo.mjs
```

Open the generated **demo.html** in a browser. You can move this file to an offline workstation. The links below open more detailed SuJiao Mold tools. Their presets and available models may differ.

| ID | Online calculator | What you can do with the library |
|---|---|---|
| C01 | [Part cost](https://sujiaomoju.com/calculators/injection-molding-cost/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Separate unit allocation from first-order cash |
| C02 | [Part weight](https://sujiaomoju.com/calculators/part-weight/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Convert net volume and density to mass |
| C03 | [Mold shrinkage](https://sujiaomoju.com/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Find the cavity size or measure linear shrinkage |
| C04 | [Clamping force](https://sujiaomoju.com/calculators/clamping-force/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Combine projected area and cavity pressure |
| C05 | [Mold cost](https://sujiaomoju.com/calculators/mold-cost/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Budget purchased items, work hours and reserve |
| C06 | [Cycle time](https://sujiaomoju.com/calculators/cycle-time/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Compare concurrent and sequential recovery |
| C07 | [Resin consumption](https://sujiaomoju.com/calculators/resin-consumption/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Estimate shot count, runner mass and purge |
| C08 | [Quote comparison](https://sujiaomoju.com/calculators/quote-comparison/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Find the break-even quantity in a common price tier |
| C09 | [Plastic cooling time](https://sujiaomoju.com/calculators/plastic-cooling-time/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Separate cooling from post-hold time |
| C10 | [Draft angle](https://sujiaomoju.com/calculators/draft-angle/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Check the two-sided dimensional change |
| C11 | [Steel blank cost](https://sujiaomoju.com/calculators/mold-steel-weight/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Allow for machining and price rectangular blanks |
| C12 | [Output and lead time](https://sujiaomoju.com/calculators/production-output/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Convert cycle time and OEE to working days |
| C13 | [Slider and angle pin](https://sujiaomoju.com/calculators/slider-stroke/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Check the opening required for a side action |
| C14 | [Lifter travel](https://sujiaomoju.com/calculators/lifter-stroke/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Check release travel and remaining space |
| C15 | [Gate size](https://sujiaomoju.com/calculators/gate-size/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Compare round and edge gate sections |
| C16 | [Cooling circuit sizing](https://sujiaomoju.com/calculators/cooling-channel-heat-load/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=en) | Estimate heat removal and water flow |

## Use the module

For 1% linear shrinkage relative to the cavity, a target of 99 mm needs an estimated 100 mm cavity.

```js
import { calculate, VERSION } from './src/tool-core.js'

const r = calculate('C03', VERSION, {mode: 'cavity', x: 99, s: 1})
if (!r.valid) throw Error(JSON.stringify(r.errors))
console.log(r.results.mm) // 100
```

Use numeric values from `results`, formatted strings and units from `steps`, and check `warnings` and `assumptions`. If `valid` is false, inspect `errors` by field. [All inputs and limits](docs/formulas.md) · [Regression vectors](tests/vectors.mjs)

## Help review a model

A particularly useful case is a cycle where screw recovery overlaps only part of cooling. Share anonymized timestamps, the units and an independently computed cycle. [How to contribute](CONTRIBUTING.md) · [Reporting security issues](SECURITY.md)

## License

[Apache-2.0](LICENSE) covers this repository. The commercial website, its databases, artwork and brand rights are outside the distribution.

## Distribution metrics

From a source checkout, run `python examples/downloads.py` for public GitHub release asset counts by file and version. These cumulative events include repeat and test downloads. They do not measure installs or visitors. See the [measurement guide](docs/releases/v0.9.15.md) for attribution limits.

## Check website synchronization

From a checkout run `node examples/site-status.mjs` for 13 hubs and two shared pages. Use `--full` for all 249 paths. The report checks public HTTP status, release and content markers. A redirect, blocked request or missing result prevents a pass. A mismatch alone cannot identify the state of the origin server.
