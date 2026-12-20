import { describe, expect, it } from 'vitest'
import { currentTurn, interviewComplete, recordAnswer, scoreInterview } from '../core/peace'
import { PEACE_SCENARIO, createSeedPeaceSession } from '../data/analysis'

describe('simulador PEACE y Cognitive Interview', () => {
  it('cubre las cinco fases y rechaza sugestivas o acusación prematura', () => {
    expect(new Set(PEACE_SCENARIO.turns.map((turn) => turn.phase)).size).toBe(5)
    expect(PEACE_SCENARIO.turns.length).toBeGreaterThanOrEqual(6)
    const challenge = PEACE_SCENARIO.turns.find((turn) => turn.id === 't-challenge')
    expect(challenge?.options.some((option) => option.correct && option.text.includes('19:12'))).toBe(true)
    expect(challenge?.options.some((option) => /usted miente/i.test(option.text))).toBe(true)
  })

  it('avanza turno a turno y puntúa solo las opciones correctas', () => {
    let session = createSeedPeaceSession()
    expect(currentTurn(PEACE_SCENARIO, session)?.id).toBe('t-plan')

    for (const turn of PEACE_SCENARIO.turns) {
      const correct = turn.options.find((option) => option.correct)
      expect(correct).toBeDefined()
      if (!correct) continue
      session = recordAnswer(session, turn.id, correct.id)
    }

    expect(interviewComplete(PEACE_SCENARIO, session)).toBe(true)
    expect(scoreInterview(PEACE_SCENARIO, session).percent).toBe(100)
    expect(currentTurn(PEACE_SCENARIO, session)).toBeNull()
  })

  it('penaliza una pregunta sugestiva en Account', () => {
    let session = createSeedPeaceSession()
    session = recordAnswer(session, 't-challenge', 'b')
    const score = scoreInterview(PEACE_SCENARIO, session)
    expect(score.correct).toBe(0)
    expect(score.suggestiveChosen).toBe(1)
  })
})
