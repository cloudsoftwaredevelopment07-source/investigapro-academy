import { describe, expect, it } from 'vitest'
import {
  UNIVERSAL_EMOTIONS,
  emotionAccuracy,
  scoreClusterChoice,
  scoreEmotionGuess,
} from '../core/microexpressions'
import { CLUSTER_EXERCISES, FACE_STIMULI } from '../data/labs'

describe('entrenador de microexpresiones y clusters', () => {
  it('cubre las siete emociones universales con estímulos procedurales', () => {
    expect(UNIVERSAL_EMOTIONS).toHaveLength(7)
    expect(FACE_STIMULI.map((stimulus) => stimulus.emotion)).toEqual([...UNIVERSAL_EMOTIONS])
    for (const stimulus of FACE_STIMULI) {
      expect(stimulus.description.length).toBeGreaterThan(20)
      expect(stimulus.facsHint.length).toBeGreaterThan(30)
      expect(scoreEmotionGuess(stimulus, stimulus.emotion)).toBe(true)
      expect(scoreEmotionGuess(stimulus, 'alegria')).toBe(stimulus.emotion === 'alegria')
    }
  })

  it('puntúa clusters que rechazan el juicio por una sola señal', () => {
    expect(CLUSTER_EXERCISES).toHaveLength(3)
    for (const exercise of CLUSTER_EXERCISES) {
      expect(exercise.options).toHaveLength(4)
      expect(scoreClusterChoice(exercise, exercise.correctOptionId)).toBe(true)
      expect(exercise.explanation.length).toBeGreaterThan(40)
      expect(exercise.baseline.length).toBeGreaterThan(20)
    }

    const first = CLUSTER_EXERCISES[0]
    expect(first).toBeDefined()
    if (!first) return
    expect(scoreClusterChoice(first, 'a')).toBe(false)
    expect(first.explanation).toMatch(/sola señal/)
  })

  it('calcula la precisión del entrenador sin inflar un total vacío', () => {
    expect(emotionAccuracy(7, 7)).toBe(100)
    expect(emotionAccuracy(5, 7)).toBe(71)
    expect(emotionAccuracy(0, 0)).toBe(0)
  })
})
