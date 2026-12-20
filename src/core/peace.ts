export const PEACE_PHASES = ['planning', 'engage', 'account', 'closure', 'evaluate'] as const
export type PeacePhase = (typeof PEACE_PHASES)[number]

export const PEACE_PHASE_LABELS: Record<PeacePhase, string> = {
  planning: 'Planning and preparation',
  engage: 'Engage and explain',
  account: 'Account',
  closure: 'Closure',
  evaluate: 'Evaluate',
}

export interface PeaceOption {
  id: string
  text: string
  correct: boolean
  feedback: string
}

export interface PeaceTurn {
  id: string
  phase: PeacePhase
  title: string
  prompt: string
  teachingPoint: string
  options: PeaceOption[]
}

export interface PeaceScenario {
  id: string
  title: string
  interviewee: string
  context: string
  turns: PeaceTurn[]
}

export interface PeaceSession {
  id: string
  answers: Record<string, string>
  completedAt: string | null
  updatedAt: string
}

export function optionById(turn: PeaceTurn, optionId: string): PeaceOption | undefined {
  return turn.options.find((option) => option.id === optionId)
}

export function isCorrectChoice(turn: PeaceTurn, optionId: string): boolean {
  return optionById(turn, optionId)?.correct === true
}

export function recordAnswer(session: PeaceSession, turnId: string, optionId: string): PeaceSession {
  return {
    ...session,
    answers: { ...session.answers, [turnId]: optionId },
    updatedAt: new Date().toISOString(),
  }
}

export function scoreInterview(scenario: PeaceScenario, session: PeaceSession): {
  correct: number
  total: number
  percent: number
  suggestiveChosen: number
} {
  let correct = 0
  let suggestiveChosen = 0
  for (const turn of scenario.turns) {
    const chosen = session.answers[turn.id]
    if (!chosen) continue
    if (isCorrectChoice(turn, chosen)) {
      correct += 1
    } else {
      const option = optionById(turn, chosen)
      if (option && /sugestiv|acus|miente|cerrada/i.test(option.text)) {
        suggestiveChosen += 1
      }
    }
  }
  const total = scenario.turns.length
  return {
    correct,
    total,
    percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    suggestiveChosen,
  }
}

export function currentTurn(scenario: PeaceScenario, session: PeaceSession): PeaceTurn | null {
  return scenario.turns.find((turn) => !session.answers[turn.id]) ?? null
}

export function interviewComplete(scenario: PeaceScenario, session: PeaceSession): boolean {
  return scenario.turns.every((turn) => Boolean(session.answers[turn.id]))
}
