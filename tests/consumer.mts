import { calculate, VERSION, specs, partCost, partWeight, moldShrinkage, clampingForce,
 moldCost, cycleTime, resinConsumption, compareQuotes } from 'injection-molding-calculators'

partCost(specs.C01[5])
partWeight({mode:'block',L:100,W:40,H:2,d:1.04})
moldShrinkage({mode:'measure',x:100,y:99})
clampingForce({mode:'total',a:8500,p:40,k:1.1})
moldCost({steel:10,parts:20,trial:30,other:0,reserve:5,jobs:[[10,12]]})
const r = cycleTime({mode:'measured',n:2,t:'30'})
if (!r.valid || r.results.hour !== 240) throw new Error('C06')
resinConsumption(specs.C07[5])
compareQuotes({q:7500,A:[6000,1.2],B:[9000,0.8]})
calculate('C03', VERSION, {mode:'cavity', x:99, s:1})
// @ts-expect-error A measured cycle needs a time.
cycleTime({mode:'measured', n:2})
// @ts-expect-error Restrict currency to supported price units.
partCost({...specs.C01[5],currency:'xxx'})
// @ts-expect-error Never silently mix input units.
partWeight({v:10,d:1,units:'imperial'})
