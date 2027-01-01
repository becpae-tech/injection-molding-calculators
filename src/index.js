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
export const coolingTime = input => calculate('C09', VERSION, input)
export const draftAngle = input => calculate('C10', VERSION, input)
export const steelBlankCost = input => calculate('C11', VERSION, input)
export const productionOutput = input => calculate('C12', VERSION, input)
export const sliderStroke = input => calculate('C13', VERSION, input)
export const lifterStroke = input => calculate('C14', VERSION, input)
export const gateSize = input => calculate('C15', VERSION, input)
export const coolingCircuit = input => calculate('C16', VERSION, input)
