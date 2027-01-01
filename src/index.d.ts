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
interface Models {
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
export type Input<K extends Tool> = Models[K] & { units?: 'metric', currency?: Currency, material?: unknown }
type Batch = Record<'kg'|'shot'|'cycles'|'made'|'good'|'surplus'|'runner'|'purge', number>
export interface Outputs {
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
export const codes: readonly ['cost','weight','shrink','force','tooling','cycle','resin','compare-quotes']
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
