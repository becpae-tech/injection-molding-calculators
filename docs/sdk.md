# Injection molding SDK

Install the GitHub release tarball in your project. Node.js 22 or newer with ES modules is supported. TypeScript resolves the included declarations. There are no runtime dependencies, lifecycle scripts or network requests. The repository stays private to npm publishing and the tarball is public on GitHub.

```sh
npm install https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.6.0/injection-molding-calculators-0.6.0.tgz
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

## Eight entry points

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

## 中文快速说明

通过上面的 GitHub 安装命令引入 8 款计算器。使用公制单位，1% 输入 1。先检查 valid，再读取 results，失败时按 errors 提示修正输入。成型周期示例为每模 30 秒、每模 2 件，理论每小时 240 件。公式仍待独立工程复核，报价与投产前请核对实测参数。
