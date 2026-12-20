import { CYCLE_ETHICS, CYCLE_PHASES } from '../data/cycle'

export interface CycleProgress {
  answers: Record<string, string>
  ethics: Record<string, boolean>
  completedAt: string | null
}

export function emptyCycleProgress(): CycleProgress {
  return { answers: {}, ethics: {}, completedAt: null }
}

export function recordCycleAnswer(progress: CycleProgress, phaseId: string, optionId: string): CycleProgress {
  const phase = CYCLE_PHASES.find((item) => item.id === phaseId)
  if (!phase) throw new Error(`Fase desconocida: ${phaseId}`)
  if (!phase.options.some((option) => option.id === optionId)) {
    throw new Error(`Opción desconocida en ${phaseId}`)
  }
  return { ...progress, answers: { ...progress.answers, [phaseId]: optionId } }
}

export function toggleEthic(progress: CycleProgress, ethicId: string, checked: boolean): CycleProgress {
  if (!CYCLE_ETHICS.some((item) => item.id === ethicId)) {
    throw new Error(`Ítem ético desconocido: ${ethicId}`)
  }
  return { ...progress, ethics: { ...progress.ethics, [ethicId]: checked } }
}

export function currentCyclePhase(progress: CycleProgress) {
  return CYCLE_PHASES.find((phase) => !progress.answers[phase.id]) ?? null
}

export function scoreCycle(progress: CycleProgress): {
  correct: number
  total: number
  percent: number
  ethicsComplete: boolean
  illicitRejected: boolean
} {
  let correct = 0
  for (const phase of CYCLE_PHASES) {
    const chosen = progress.answers[phase.id]
    const option = phase.options.find((item) => item.id === chosen)
    if (option?.correct) correct += 1
  }
  const ethicsComplete = CYCLE_ETHICS.every((item) => progress.ethics[item.id] === true)
  const illicitRejected = progress.ethics['reject-gallery'] === true
  return {
    correct,
    total: CYCLE_PHASES.length,
    percent: Math.round((correct / CYCLE_PHASES.length) * 100),
    ethicsComplete,
    illicitRejected,
  }
}

export function cycleComplete(progress: CycleProgress): boolean {
  const score = scoreCycle(progress)
  return score.correct === score.total && score.ethicsComplete
}
