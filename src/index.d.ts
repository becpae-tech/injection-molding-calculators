/** Formula revision, independent of the npm package version. */
export const VERSION: '1.0.0'
export type Scalar = number | string | Ratio
export interface Ratio {
 readonly n: bigint
 readonly d: bigint
 add(value: Scalar): Ratio
 sub(value: Scalar): Ratio
 mul(value: Scalar): Ratio
 div(value: Scalar): Ratio
 valueOf(): number
 toJSON(): number
 fixed(places: number): string
 ceil(): Ratio
 floor(): Ratio
}
export type Currency = 'USD' | 'EUR' | 'CNY'
type Production = { q: Scalar, n: Scalar, w: Scalar, r: Scalar, b: Scalar, z: Scalar }
type Pair = readonly [Scalar, Scalar]
type Dimensions<Names extends string> = Record<Names, Scalar>
interface Models {
 C09: Dimensions<'wall'|'alpha'|'melt'|'mold'|'eject'|'hold'>
 C10: Dimensions<'depth'|'base'|'textureMin'|'angle'> & {unit:'mm'|'in'}
 C11: Dimensions<'l'|'w'|'h'|'density'|'extra'|'blocks'> & {price?:Scalar}
 C12: Dimensions<'qty'|'cycle'|'n'|'oee'|'hours'|'shifts'|'setup'>
 C13: Dimensions<'under'|'clear'|'angle'|'open'|'seat'>
 C14: Dimensions<'under'|'clear'|'stroke'|'angle'|'space'>
 C15: Dimensions<'wall'|'g'|'rho'|'fill'|'gates'|'fraction'|'limit'> & {shape:'edge'|'pin'|'tunnel'}
 C16: Dimensions<'rate'|'cp'|'drop'|'latent'|'rise'|'d'|'speed'|'span'|'pitch'|'edge'>
 C01: Production & { t: Scalar, price: Scalar, rate: Scalar, setup: Scalar, post: Scalar, mold: Scalar, life: Scalar }
 C02: { d: Scalar, d2?: Scalar } & ({ mode?: 'volume', v: Scalar } | { mode: 'block', L: Scalar, W: Scalar, H: Scalar })
 C03: { mode: 'cavity' | 'part', x: Scalar, s: Scalar, s2?: Scalar } | { mode: 'measure', x: Scalar, y: Scalar }
 C04: { a: Scalar, p: Scalar, k: Scalar } & ({ mode?: 'part', n: Scalar, r: Scalar } | { mode: 'total' })
 C05: { steel: Scalar, parts: Scalar, trial: Scalar, other: Scalar, reserve: Scalar, jobs: readonly Pair[] }
 C06: { n: Scalar } & ({ mode?: 'stages', f: Scalar, h: Scalar, c: Scalar, u: Scalar, o: Scalar, overlap: boolean } | { mode: 'measured', t: Scalar })
 C07: Production
 C08: { q: Scalar, A: Pair, B: Pair, min?: Scalar, max?: Scalar, comparable?: boolean, currencyB?: Currency }
}
export type Tool = keyof Models
export type Input<K extends Tool> = Models[K] & { units?: 'metric', currency?: K extends "C01"|"C02"|"C03"|"C04"|"C05"|"C06"|"C07"|"C08" ? Currency : "USD", material?: unknown }
type Batch = Record<'kg'|'shot'|'cycles'|'made'|'good'|'surplus'|'runner'|'purge', number>
export interface Outputs {
 C09: Record<'seconds'|'remaining'|'fourier', number>
 C10: Record<'minimum'|'offset'|'both'|'margin', number>
 C11: {kg:number,net:number,cost?:number}
 C12: Record<'hour'|'daily'|'days'|'minutes'|'shift'|'totalHours', number>
 C13: Record<'travel'|'opening'|'pin'|'margin', number>
 C14: Record<'minimum'|'travel'|'spaceLeft'|'margin', number>
 C15: Record<'size'|'width'|'flow'|'shear'|'margin', number>
 C16: Record<'kw'|'flow'|'circuits'|'btu'|'positions'|'margin', number>
 C01: Batch & Record<'hours'|'resin'|'machine'|'setup'|'finish'|'batch'|'net'|'allocation'|'unit'|'amortized'|'cash', number>
 C02: { g: number, oz: number, volume: number, high?: number, highOz?: number }
 C03: { pct: number, mm?: never, high?: never } | { mm: number, high?: number, pct?: never }
 C04: { kn: number, area: number, base: number, tf: number, short: number }
 C05: Record<'steel'|'parts'|'trial'|'other'|'subtotal'|'contingency'|'total', number> & Partial<Record<`job${number}`, number>>
 C06: { sec: number, hour: number }
 C07: Batch
 C08: { totalA: number, totalB: number, delta: number, cross: number | null, first?: number }
}
export type Calculation<K extends Tool> = {
 id: K, version: string, inputs: Record<string,Ratio>, material: unknown,
 warnings: string[], assumptions: string, errors: Record<string,string>,
 steps: Array<{k:string, label:string, unit:string, text:string}>,
 exact: Record<string, Ratio | undefined>
} & ({valid:true, results: Outputs[K]} | {valid:false, results: Record<string,never>})
export function calculate<K extends Tool>(id: K, version: string, input: Input<K>): Calculation<K>
type Calculator<K extends Tool> = (input: Input<K>) => Calculation<K>
export const partCost: Calculator<'C01'>
export const partWeight: Calculator<'C02'>
export const moldShrinkage: Calculator<'C03'>
export const clampingForce: Calculator<'C04'>
export const moldCost: Calculator<'C05'>
export const cycleTime: Calculator<'C06'>
export const resinConsumption: Calculator<'C07'>
export const compareQuotes: Calculator<'C08'>
export const specs: { [K in Tool]: [string,string,string,string,string,Input<K>,string] }
export const codes: readonly ['cost','weight','shrink','force','tooling','cycle','resin','compare-quotes','cooling','draft','stock','output','slider','lifter','gate','water']
export function codeFor(slug: typeof codes[number]): Tool
export function pathFor(slug: typeof codes[number]): string
export function parse(input: Scalar): Ratio
export const factors: Record<string,[string,string|Ratio]>
export function imperial(unit:string): string
export function convert(input:Scalar, unit:string, us?:boolean|'bar', inverse?:boolean): Ratio
export function decimal(value: Scalar, places?:number): string
export function serialize(value:unknown): unknown
export function revive(value:unknown): unknown
export function fields(id:Tool,input:object): string[][]
export function expand<K extends Tool>(id:K,input:Input<K>): Record<string,unknown>
export const coolingTime: Calculator<'C09'>
export const draftAngle: Calculator<'C10'>
export const steelBlankCost: Calculator<'C11'>
export const productionOutput: Calculator<'C12'>
export const sliderStroke: Calculator<'C13'>
export const lifterStroke: Calculator<'C14'>
export const gateSize: Calculator<'C15'>
export const coolingCircuit: Calculator<'C16'>
