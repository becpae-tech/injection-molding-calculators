# Injection molding SDK

Install the GitHub release tarball in your project. Node.js 22 or newer with ES modules is supported. TypeScript resolves the included declarations. There are no runtime dependencies, lifecycle scripts or network requests. The repository stays private to npm publishing and the tarball is public on GitHub.

```sh
npm install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.10/injection-molding-calculators-0.9.10.tgz
```

```ts
import { cycleTime, moldShrinkage, type Input } from 'injection-molding-calculators'

const stages: Input<'C06'> = { f:4, h:6, c:15, u:8, o:5, n:2, overlap:true }
const run = cycleTime(stages)
if (run.valid) console.log(run.results.sec, run.results.hour) // 30, 240
else console.error(run.errors)

const cavity = moldShrinkage({ mode:'cavity', x:99, s:1 })
if (cavity.valid) console.log(cavity.results.mm) // 100
```

## Core tools C01–C08

Use metric inputs. Enter percentages as percentage points (1 for 1%). Numbers and plain decimal strings are accepted. Use a single currency per case (USD, CNY or EUR). Read [formula definitions and units](formulas.md) for assumptions.

| Function | Example input | Read after checking valid |
|---|---|---|
| partCost | `{q:1000,n:2,w:52,r:6,b:2,z:1,t:30,price:2,rate:60,setup:100,post:0.1,mold:5000,life:50000}` | unit, cash |
| partWeight | `{v:50,d:1.04}` | g |
| moldShrinkage | `{mode:'cavity',x:99,s:1}` | mm |
| clampingForce | `{mode:'total',a:16500,p:40,k:1.1}` | kn, tf |
| moldCost | `{steel:2000,parts:500,trial:300,other:0,jobs:[[60,50]],reserve:10}` | total |
| cycleTime | `{mode:'measured',t:30,n:2}` | sec, hour |
| resinConsumption | `{q:1000,n:2,w:52,r:6,b:2,z:1}` | cycles, kg |
| compareQuotes | `{q:7500,A:[6000,1.2],B:[9000,0.8]}` | totalA, totalB, cross |

The versioned API remains available as `calculate('C03', VERSION, input)`. VERSION identifies the formula revision (1.0.0). Package releases follow their own version sequence. Keep the release URL and lock file with each application. Verify the tarball against the release SHA256SUMS.txt before redistributing it.

Invalid inputs return field errors and empty results. A quote intersection may be null. Check warnings and assumptions even for valid results. Estimates are pending independent engineering review. Confirm actual production data before using outputs for decisions.

## Engineering screens C09–C16

Use plain decimals in the units below. These functions return floating-point estimates in `results`. The `exact` map is empty for engineering screens. Negative margins need review. The diagrams illustrate the entered geometry and do not represent validated CAD or CAE results. The examples use synthetic values.

| Function | Example input | Outputs to check |
|---|---|---|
| coolingTime | `{wall:2.5,alpha:0.1,melt:240,mold:60,eject:95,hold:2.5}` | seconds, remaining |
| draftAngle | `{depth:32,unit:'mm',base:1,textureMin:2,angle:2}` | minimum, offset, both, margin |
| steelBlankCost | `{l:250,w:180,h:75,density:7.8,extra:3,blocks:2,price:4}` | kg, net, cost if price supplied |
| productionOutput | `{qty:50000,cycle:30,n:2,oee:85,hours:8,shifts:2,setup:2}` | hour, daily, days |
| sliderStroke | `{under:5,clear:2,angle:18,open:30,seat:12}` | travel, opening, pin, margin |
| lifterStroke | `{under:5,clear:2,stroke:45,angle:10,space:10}` | minimum, travel, spaceLeft, margin |
| gateSize | `{shape:'edge',wall:2,g:32,rho:0.94,fill:1.2,gates:1,fraction:50,limit:30000}` | size, width, flow, shear, margin |
| coolingCircuit | `{rate:35,cp:2,drop:160,latent:0,rise:3,d:10,speed:1.5,span:220,pitch:35,edge:25}` | kw, flow, circuits, positions, margin |

Use USD for stock quotes. C10 accepts a separate depth unit ('mm' or 'in') and returns both offsets in that unit. C15 accepts 'edge', 'pin' or 'tunnel'. All other lengths are in mm. Use the [model notes](formulas.md) for process units and limits.

## 中文快速说明

通过上面的 GitHub 安装命令引入 16 款计算器。使用公制单位，1% 输入 1。先检查 valid，再读取 results，失败时按 errors 提示修正输入。成型周期示例为每模 30 秒、每模 2 件，理论每小时 240 件。公式仍待独立工程复核，报价与投产前请核对实测参数。


## Browser embeds

The optional `injection-molding-calculators/widget` export provides `defineCalculator()`, `widgetOptions()` and `widgetURL()`. See the [integration guide](widgets.md) for HTML, React, Vue and Web Components. The hosted iframe needs an internet connection.
