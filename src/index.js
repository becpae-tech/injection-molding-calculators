import { calculate, VERSION } from './tool-core.js'
export * from './tool-core.js'

// Preserve versioned calculate() for archived cases. Shortcuts use the current formula.
export const partCost = input => calculate('C01', VERSION, input)
export const partWeight = input => calculate('C02', VERSION, input)
export const moldShrinkage = input => calculate('C03', VERSION, input)
export const clampingForce = input => calculate('C04', VERSION, input)
export const moldCost = input => calculate('C05', VERSION, input)
export const cycleTime = input => calculate('C06', VERSION, input)
export const resinConsumption = input => calculate('C07', VERSION, input)
export const compareQuotes = input => calculate('C08', VERSION, input)
