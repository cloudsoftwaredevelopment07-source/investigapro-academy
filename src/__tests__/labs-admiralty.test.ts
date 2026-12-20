import { describe, expect, it } from 'vitest'
import {
  CREDIBILITY_GRADES,
  RELIABILITY_GRADES,
  formatAdmiralty,
  gradeAdmiraltyExercise,
} from '../core/admiralty'
import { ADMIRALTY_EXERCISES } from '../data/labs'

describe('grading Admiralty/NATO', () => {
  it('mantiene las escalas A–F y 1–6 independientes', () => {
    expect(RELIABILITY_GRADES).toEqual(['A', 'B', 'C', 'D', 'E', 'F'])
    expect(CREDIBILITY_GRADES).toEqual(['1', '2', '3', '4', '5', '6'])
    expect(formatAdmiralty({ reliability: 'F', credibility: '1' })).toBe('F1')
    expect(formatAdmiralty({ reliability: 'A', credibility: '2' })).toBe('A2')
  })

  it('exige el par exacto y no promedia las dos escalas', () => {
    const exercise = ADMIRALTY_EXERCISES[1]
    expect(exercise).toBeDefined()
    if (!exercise) return

    const correct = gradeAdmiraltyExercise(exercise, { reliability: 'F', credibility: '1' })
    expect(correct.correct).toBe(true)
    expect(correct.expectedCode).toBe('F1')

    const swappedLogic = gradeAdmiraltyExercise(exercise, { reliability: 'A', credibility: '1' })
    expect(swappedLogic.correct).toBe(false)
    expect(swappedLogic.givenCode).toBe('A1')
  })

  it('cubre ejercicios reales de fuente fiable, anónima, copia y testigo', () => {
    expect(ADMIRALTY_EXERCISES).toHaveLength(4)
    const codes = ADMIRALTY_EXERCISES.map((exercise) => formatAdmiralty(exercise.expected))
    expect(codes).toEqual(['A2', 'F1', 'D4', 'B3'])

    for (const exercise of ADMIRALTY_EXERCISES) {
      expect(exercise.sourceDescription.length).toBeGreaterThan(40)
      expect(exercise.informationDescription.length).toBeGreaterThan(40)
      expect(exercise.rationale.length).toBeGreaterThan(50)
    }
  })
})
