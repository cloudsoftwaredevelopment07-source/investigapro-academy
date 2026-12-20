import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { gradeQuiz, unansweredQuestionIds } from '../core/quiz'
import { submitModuleQuiz, listQuizAttempts } from '../core/quizStore'
import { computeCompetencyIndex, moduleMasteryVerdict } from '../core/scoring'
import { getAllQuizQuestions, getQuizByModuleId, MODULE_QUIZZES } from '../data/quizzes'

describe('motor de quizzes y scoring multidimensional', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('cubre los ocho módulos con preguntas reales y umbral de 80 %', () => {
    expect(MODULE_QUIZZES).toHaveLength(8)
    for (const quiz of MODULE_QUIZZES) {
      expect(quiz.passPercent).toBe(80)
      expect(quiz.questions.length).toBeGreaterThanOrEqual(5)
      for (const question of quiz.questions) {
        expect(question.prompt.length).toBeGreaterThan(20)
        expect(question.options).toHaveLength(4)
        expect(question.explanation.length).toBeGreaterThan(40)
        expect(question.options.some((option) => option.id === question.correctOptionId)).toBe(true)
      }
    }
    expect(getAllQuizQuestions().length).toBe(40)
  })

  it('corrige un quiz y exige todas las respuestas', () => {
    const quiz = getQuizByModuleId('m1')
    expect(quiz).toBeDefined()
    if (!quiz) return

    expect(unansweredQuestionIds(quiz, {})).toHaveLength(5)

    const perfect = Object.fromEntries(quiz.questions.map((question) => [question.id, question.correctOptionId]))
    const grade = gradeQuiz(quiz, perfect)
    expect(grade.percent).toBe(100)
    expect(grade.passed).toBe(true)

    const failedAnswers = { ...perfect, [quiz.questions[0].id]: 'a' }
    const failed = gradeQuiz(quiz, failedAnswers)
    expect(failed.correct).toBe(4)
    expect(failed.percent).toBe(80)
    expect(failed.passed).toBe(true)
  })

  it('persiste intentos y calcula el índice multidimensional con pesos iguales', async () => {
    const quiz = getQuizByModuleId('m2')
    expect(quiz).toBeDefined()
    if (!quiz) return

    const answers = Object.fromEntries(quiz.questions.map((question) => [question.id, question.correctOptionId]))
    const attempt = await submitModuleQuiz('m2', answers)
    expect(attempt.passed).toBe(true)

    const stored = await listQuizAttempts()
    expect(stored).toHaveLength(1)
    expect(stored[0]?.moduleId).toBe('m2')

    const index = computeCompetencyIndex(stored)
    expect(index.dimensions).toHaveLength(5)
    expect(index.dimensions.every((dimension) => dimension.weight === 0.2)).toBe(true)
    expect(index.overall).toBeGreaterThan(0)
    expect(moduleMasteryVerdict(100, 80).mastered).toBe(true)
    expect(moduleMasteryVerdict(60, 80).mastered).toBe(false)
    expect(moduleMasteryVerdict(null, 80).label).toBe('Sin evaluar')
  })
})
