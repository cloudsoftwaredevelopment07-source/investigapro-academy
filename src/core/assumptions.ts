export const ASSUMPTION_SOLIDITY = ['solida', 'vulnerable', 'no_comprobada'] as const
export type AssumptionSolidity = (typeof ASSUMPTION_SOLIDITY)[number]

export const ASSUMPTION_IMPACT = ['alto', 'medio', 'bajo'] as const
export type AssumptionImpact = (typeof ASSUMPTION_IMPACT)[number]

export const SOLIDITY_LABELS: Record<AssumptionSolidity, string> = {
  solida: 'Sólida',
  vulnerable: 'Vulnerable',
  no_comprobada: 'No comprobada',
}

export const IMPACT_LABELS: Record<AssumptionImpact, string> = {
  alto: 'Alto impacto',
  medio: 'Impacto medio',
  bajo: 'Bajo impacto',
}

export interface KeyAssumption {
  id: string
  statement: string
  whyItMatters: string
  currentSupport: string
  breakIndicator: string
  collectionAction: string
  solidity: AssumptionSolidity
  impact: AssumptionImpact
}

export interface AssumptionCheck {
  id: string
  title: string
  judgment: string
  items: KeyAssumption[]
  updatedAt: string
}

export function updateAssumption(
  check: AssumptionCheck,
  assumptionId: string,
  patch: Partial<Pick<KeyAssumption, 'solidity' | 'impact' | 'breakIndicator' | 'collectionAction'>>,
): AssumptionCheck {
  const exists = check.items.some((item) => item.id === assumptionId)
  if (!exists) {
    throw new Error(`Asunción desconocida: ${assumptionId}`)
  }
  return {
    ...check,
    items: check.items.map((item) => (item.id === assumptionId ? { ...item, ...patch } : item)),
    updatedAt: new Date().toISOString(),
  }
}

export function isWatchItem(assumption: KeyAssumption): boolean {
  return (
    assumption.impact === 'alto' &&
    (assumption.solidity === 'vulnerable' || assumption.solidity === 'no_comprobada')
  )
}

export function watchList(check: AssumptionCheck): KeyAssumption[] {
  return check.items.filter(isWatchItem)
}

export function completedBreakIndicators(check: AssumptionCheck): number {
  return check.items.filter((item) => item.breakIndicator.trim().length > 20).length
}
