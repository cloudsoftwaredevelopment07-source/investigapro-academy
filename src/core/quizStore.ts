import { db, type QuizAttemptRecord } from './db'
import { getQuizByModuleId } from '../data/quizzes'
import { gradeQuiz, unansweredQuestionIds, type QuizAnswerMap } from './quiz'

export async function listQuizAttempts(): Promise<QuizAttemptRecord[]> {
  return db.quizAttempts.orderBy('submittedAt').reverse().toArray()
}

export async function submitModuleQuiz(
  moduleId: string,
  answers: QuizAnswerMap,
): Promise<QuizAttemptRecord> {
  const quiz = getQuizByModuleId(moduleId)
  if (!quiz) {
    throw new Error(`No hay quiz para el módulo ${moduleId}`)
  }

  const missing = unansweredQuestionIds(quiz, answers)
  if (missing.length > 0) {
    throw new Error('Hay preguntas sin responder')
  }

  const grade = gradeQuiz(quiz, answers)
  const record: QuizAttemptRecord = {
    id: `${moduleId}-${Date.now()}`,
    moduleId,
    percent: grade.percent,
    correct: grade.correct,
    total: grade.total,
    passed: grade.passed,
    submittedAt: new Date().toISOString(),
    details: grade.details,
  }
  await db.quizAttempts.put(record)
  return record
}
