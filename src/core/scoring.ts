import { COMPETENCY_DIMENSIONS } from '../data/program'
import { getAllQuizQuestions, type QuizQuestion } from '../data/quizzes'
import type { CompetencyDimensionId } from '../data/curriculum'
import type { QuizAttemptRecord } from './db'
import { COMPETENCY_PASS_PERCENT } from '../data/quizzes'

export interface DimensionScore {
  id: CompetencyDimensionId
  label: string
  weight: number
  correct: number
  total: number
  percent: number
}

export interface CompetencyIndex {
  dimensions: DimensionScore[]
  overall: number
  recommendedMastery: boolean
}

export function bestAttemptsByModule(attempts: QuizAttemptRecord[]): Map<string, QuizAttemptRecord> {
  const best = new Map<string, QuizAttemptRecord>()
  for (const attempt of attempts) {
    const current = best.get(attempt.moduleId)
    if (!current || attempt.percent > current.percent) {
      best.set(attempt.moduleId, attempt)
    }
  }
  return best
}

export function computeCompetencyIndex(attempts: QuizAttemptRecord[]): CompetencyIndex {
  const best = bestAttemptsByModule(attempts)
  const questions = getAllQuizQuestions()
  const answeredCorrect = new Map<string, boolean>()

  for (const attempt of best.values()) {
    for (const detail of attempt.details) {
      answeredCorrect.set(detail.questionId, detail.correct)
    }
  }

  const dimensions = COMPETENCY_DIMENSIONS.map((dimension) => {
    const scoped = questions.filter((question) => question.dimension === dimension.id)
    return scoreDimension(dimension.id, dimension.label, dimension.weight, scoped, answeredCorrect)
  })

  const overall = Math.round(
    dimensions.reduce((sum, dimension) => sum + dimension.percent * dimension.weight, 0),
  )

  return {
    dimensions,
    overall,
    recommendedMastery: overall >= COMPETENCY_PASS_PERCENT,
  }
}

function scoreDimension(
  id: CompetencyDimensionId,
  label: string,
  weight: number,
  questions: QuizQuestion[],
  answeredCorrect: Map<string, boolean>,
): DimensionScore {
  const total = questions.length
  const correct = questions.filter((question) => answeredCorrect.get(question.id) === true).length
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100)
  return { id, label, weight, correct, total, percent }
}

export function moduleMasteryVerdict(bestPercent: number | null, passPercent: number): {
  mastered: boolean
  label: string
} {
  if (bestPercent === null) {
    return { mastered: false, label: 'Sin evaluar' }
  }
  if (bestPercent >= passPercent) {
    return { mastered: true, label: 'Dominio del módulo' }
  }
  return { mastered: false, label: 'Aún no alcanza el umbral' }
}
