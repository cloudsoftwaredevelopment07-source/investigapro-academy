import { describe, expect, it } from 'vitest'
import { gradeExam, perfectExamAnswers } from '../core/exam'

describe('examen teórico-práctico integrado', () => {
  it('aprueba un recorrido perfecto con teoría y práctica al 100 %', () => {
    const grade = gradeExam(perfectExamAnswers())
    expect(grade.percent).toBe(100)
    expect(grade.theoryPercent).toBe(100)
    expect(grade.practicalPercent).toBe(100)
    expect(grade.ethicsFail).toBe(false)
    expect(grade.passed).toBe(true)
    expect(grade.verdict).toBe('aprobado')
  })

  it('un fallo ético impide certificar aunque el resto esté bien', () => {
    const answers = perfectExamAnswers()
    answers['p-ethics'] = 'a'
    const grade = gradeExam(answers)
    expect(grade.percent).toBe(90)
    expect(grade.ethicsFail).toBe(true)
    expect(grade.passed).toBe(false)
    expect(grade.verdict).toBe('fallo_etico')
  })

  it('no aprueba por debajo del 80 % si la ética está bien', () => {
    const answers = perfectExamAnswers()
    answers['t-theory'] = 'a'
    answers['t-collection'] = 'a'
    answers['t-organization'] = 'a'
    const grade = gradeExam(answers)
    expect(grade.percent).toBe(70)
    expect(grade.ethicsFail).toBe(false)
    expect(grade.passed).toBe(false)
    expect(grade.verdict).toBe('no_umbral')
  })
})
