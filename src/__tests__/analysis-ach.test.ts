import { describe, expect, it } from 'vitest'
import {
  compareToExpected,
  diagnosticity,
  filledCellCount,
  leadingHypothesis,
  rankHypotheses,
  sensitivityWithout,
  setRating,
} from '../core/ach'
import { ACH_EXPECTED, createSeedAch } from '../data/analysis'

function fillExpected() {
  let matrix = createSeedAch()
  for (const [key, rating] of Object.entries(ACH_EXPECTED)) {
    const [evidenceId, hypothesisId] = key.split('|') as [string, string]
    matrix = setRating(matrix, evidenceId, hypothesisId, rating)
  }
  return matrix
}

describe('motor ACH', () => {
  it('exige al menos tres hipótesis y cinco evidencias reales', () => {
    const seed = createSeedAch()
    expect(seed.hypotheses.length).toBeGreaterThanOrEqual(3)
    expect(seed.evidences.length).toBeGreaterThanOrEqual(5)
    expect(seed.requirement.length).toBeGreaterThan(40)
    expect(filledCellCount(seed).filled).toBe(0)
  })

  it('prioriza la hipótesis con menos inconsistencias, no la más confirmada', () => {
    const matrix = fillExpected()
    const ranked = rankHypotheses(matrix)
    const leader = leadingHypothesis(matrix)
    expect(leader?.hypothesisId).toBe('h2')
    const h2 = ranked.find((item) => item.hypothesisId === 'h2')
    const h1 = ranked.find((item) => item.hypothesisId === 'h1')
    expect(h2?.inconsistencies).toBeLessThan(h1?.inconsistencies ?? 99)
    expect(h1?.consistencies).toBeGreaterThan(0)
  })

  it('marca como no diagnóstica la evidencia compatible con todas las hipótesis', () => {
    const matrix = fillExpected()
    const cut = diagnosticity(matrix, 'e3')
    expect(cut.diagnostic).toBe(false)
    expect(diagnosticity(matrix, 'e2').diagnostic).toBe(true)
  })

  it('mide sensibilidad al retirar un ítem dudoso y compara con la matriz de referencia', () => {
    const matrix = fillExpected()
    const score = compareToExpected(matrix, ACH_EXPECTED)
    expect(score.correct).toBe(score.total)
    const sensitivity = sensitivityWithout(matrix, 'e4')
    expect(sensitivity.beforeId).toBe('h2')
    expect(typeof sensitivity.rankingChanged).toBe('boolean')
  })
})
