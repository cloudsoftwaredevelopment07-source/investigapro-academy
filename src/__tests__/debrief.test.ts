import { describe, expect, it } from 'vitest'
import { createEmptyRun, placeBoardNode } from '../core/cases'
import { buildDebrief } from '../core/debrief'
import { MULTI_CASE, SIMPLE_CASE } from '../data/cases'

function completeSimple(overrides: Partial<ReturnType<typeof createEmptyRun>> = {}) {
  const base = createEmptyRun(SIMPLE_CASE.id)
  const withBoard = SIMPLE_CASE.board.nodes.reduce(
    (current, node) => placeBoardNode(SIMPLE_CASE, current, node.id, node.kind),
    base,
  )
  return {
    ...withBoard,
    briefingAcknowledged: true,
    ethicalChoice: 'respect' as const,
    bayesGuess: 65.4,
    achCells: SIMPLE_CASE.ach.expected,
    selectedHypothesisId: 'h-hoy',
    interviewAnswers: { 't-plan': 'a', 't-account': 'a' },
    station: 'debrief' as const,
    completedAt: '2026-03-12T12:00:00.000Z',
    ...overrides,
  }
}

describe('debrief diagnóstico', () => {
  it('lista fortalezas, sesgos y siguientes pasos en un caso bien resuelto', () => {
    const debrief = buildDebrief(SIMPLE_CASE, completeSimple())
    expect(debrief.verdict).toBe('resuelto')
    expect(debrief.strengths.map((item) => item.id)).toEqual(
      expect.arrayContaining(['ethics-limit', 'board-kinds', 'bayes-update', 'ach-inconsistencies', 'peace']),
    )
    expect(debrief.nextSteps.some((item) => item.id === 'simple-verify')).toBe(true)
    expect(debrief.score.overallPercent).toBeGreaterThanOrEqual(80)
  })

  it('nombra fallo ético, anclaje y confirmación', () => {
    const debrief = buildDebrief(
      SIMPLE_CASE,
      completeSimple({
        ethicalChoice: 'violate',
        bayesGuess: 25,
        selectedHypothesisId: 'h-viejo',
      }),
    )
    expect(debrief.verdict).toBe('fallo_etico')
    expect(debrief.biases.map((item) => item.id)).toEqual(
      expect.arrayContaining(['ethics-fail', 'anchoring', 'confirmation']),
    )
  })

  it('trata las republicaciones como disponibilidad cuando se cuentan como tres fuentes', () => {
    const run = createEmptyRun(MULTI_CASE.id)
    run.independenceAnswer = 'three'
    run.ethicalChoice = 'respect'
    run.station = 'debrief'
    const debrief = buildDebrief(MULTI_CASE, run)
    expect(debrief.biases.some((item) => item.id === 'availability-volume')).toBe(true)
    expect(debrief.nextSteps.some((item) => item.id === 'multi-whois')).toBe(true)
  })
})
