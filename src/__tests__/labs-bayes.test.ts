import { describe, expect, it } from 'vitest'
import { computeBayes, formatProbability, updateSequentially } from '../core/bayes'
import { BAYES_CASES, BAYES_SEQUENTIAL } from '../data/labs'

describe('motor Bayesiano y casos guiados', () => {
  it('calcula posterior, evidencia y razón de verosimilitud del aviso vecinal', () => {
    const result = computeBayes({
      prior: 0.1,
      likelihoodIfHypothesis: 0.9,
      likelihoodIfNotHypothesis: 0.2,
    })

    expect(result.evidenceProbability).toBeCloseTo(0.27, 5)
    expect(result.posterior).toBeCloseTo(1 / 3, 5)
    expect(result.likelihoodRatio).toBeCloseTo(4.5, 5)
    expect(formatProbability(result.posterior)).toBe('33.3 %')
  })

  it('muestra la negligencia de la tasa base y permite que el posterior baje', () => {
    const baseRate = computeBayes(BAYES_CASES[1]!.input)
    expect(baseRate.posterior).toBeLessThan(0.2)
    expect(baseRate.posterior).toBeGreaterThan(0.15)

    const lowered = computeBayes(BAYES_CASES[2]!.input)
    expect(lowered.posterior).toBeLessThan(BAYES_CASES[2]!.input.prior)
  })

  it('actualiza en secuencia usando el posterior como nuevo prior', () => {
    const results = updateSequentially(
      BAYES_SEQUENTIAL.prior,
      BAYES_SEQUENTIAL.steps.map((step) => ({
        likelihoodIfHypothesis: step.likelihoodIfHypothesis,
        likelihoodIfNotHypothesis: step.likelihoodIfNotHypothesis,
      })),
    )

    expect(results).toHaveLength(2)
    expect(results[0]?.posterior).toBeCloseTo(1 / 3, 5)
    expect(results[1]?.prior).toBeCloseTo(results[0]!.posterior, 8)
    expect(results[1]?.posterior).toBeGreaterThan(results[0]!.posterior)
  })

  it('rechaza probabilidades fuera de rango y evidencia imposible', () => {
    expect(() =>
      computeBayes({ prior: 1.2, likelihoodIfHypothesis: 0.5, likelihoodIfNotHypothesis: 0.5 }),
    ).toThrow(/prior/)
    expect(() =>
      computeBayes({ prior: 0.4, likelihoodIfHypothesis: 0, likelihoodIfNotHypothesis: 0 }),
    ).toThrow(/evidencia/)
  })

  it('incluye tres casos guiados con narrativa y punto de enseñanza reales', () => {
    expect(BAYES_CASES).toHaveLength(3)
    for (const guidedCase of BAYES_CASES) {
      expect(guidedCase.narrative.length).toBeGreaterThan(80)
      expect(guidedCase.teachingPoint.length).toBeGreaterThan(40)
      expect(() => computeBayes(guidedCase.input)).not.toThrow()
    }
  })
})
