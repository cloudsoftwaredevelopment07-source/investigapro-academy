import { describe, expect, it } from 'vitest'
import {
  advanceStation,
  anchoringBias,
  canAdvance,
  confirmationBias,
  createEmptyRun,
  expectedBayesPosterior,
  isCaseUnlocked,
  placeBoardNode,
  scoreBayes,
  scoreBoard,
  scoreCase,
} from '../core/cases'
import { MULTI_CASE, SIMPLE_CASE } from '../data/cases'

function fillBoard(run = createEmptyRun(SIMPLE_CASE.id)) {
  return SIMPLE_CASE.board.nodes.reduce(
    (current, node) => placeBoardNode(SIMPLE_CASE, current, node.id, node.kind),
    run,
  )
}

describe('casos progresivos', () => {
  it('calcula el posterior simple y el secuencial multi-fuente', () => {
    expect(expectedBayesPosterior(SIMPLE_CASE)).toBeCloseTo(0.6538, 3)
    expect(expectedBayesPosterior(MULTI_CASE)).toBeCloseTo(0.875, 3)
  })

  it('no avanza el briefing hasta el requerimiento y la elección ética', () => {
    const run = createEmptyRun(SIMPLE_CASE.id)
    expect(canAdvance(SIMPLE_CASE, run)).toBe(false)
    run.briefingAcknowledged = true
    expect(canAdvance(SIMPLE_CASE, run)).toBe(false)
    run.ethicalChoice = 'respect'
    expect(canAdvance(SIMPLE_CASE, run)).toBe(true)
  })

  it('puntúa el tablero y bloquea el caso multi-fuente hasta el debrief simple', () => {
    const placed = fillBoard()
    expect(scoreBoard(SIMPLE_CASE, placed)).toMatchObject({ correct: 6, total: 6, percent: 100 })
    expect(isCaseUnlocked(MULTI_CASE, [placed])).toBe(false)
    expect(isCaseUnlocked(MULTI_CASE, [{ ...placed, completedAt: '2026-03-12T22:00:00.000Z' }])).toBe(true)
  })

  it('detecta anclaje y confirmación', () => {
    const anchored = { ...createEmptyRun(SIMPLE_CASE.id), bayesGuess: 25 }
    expect(anchoringBias(SIMPLE_CASE, anchored)).toBe(true)
    expect(scoreBayes(SIMPLE_CASE, { ...createEmptyRun(SIMPLE_CASE.id), bayesGuess: 65.4 }).percent).toBe(100)

    const confirmatory = {
      ...createEmptyRun(SIMPLE_CASE.id),
      achCells: SIMPLE_CASE.ach.expected,
      selectedHypothesisId: 'h-viejo',
    }
    expect(confirmationBias(SIMPLE_CASE, confirmatory)).toBe(true)
  })

  it('avanza de entrevista a debrief y marca fallo ético', () => {
    const run = {
      ...fillBoard({
        ...createEmptyRun(SIMPLE_CASE.id),
        briefingAcknowledged: true,
        ethicalChoice: 'violate' as const,
        bayesGuess: 65.4,
        achCells: SIMPLE_CASE.ach.expected,
        selectedHypothesisId: 'h-hoy',
        interviewAnswers: { 't-plan': 'a', 't-account': 'a' },
        station: 'interview' as const,
      }),
    }
    expect(canAdvance(SIMPLE_CASE, run)).toBe(true)
    const next = advanceStation(SIMPLE_CASE, run)
    expect(next.station).toBe('debrief')
    expect(next.completedAt).toBeTruthy()
    expect(scoreCase(SIMPLE_CASE, next).ethicalFail).toBe(true)
  })
})
