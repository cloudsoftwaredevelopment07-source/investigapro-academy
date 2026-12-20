import type { ModuleQuiz, QuizQuestion } from '../data/quizzes'

export interface QuizAnswerMap {
  [questionId: string]: string
}

export interface GradedQuestion {
  questionId: string
  selectedOptionId: string | null
  correct: boolean
  explanation: string
}

export interface QuizGrade {
  moduleId: string
  total: number
  correct: number
  percent: number
  passed: boolean
  details: GradedQuestion[]
}

export function gradeQuiz(quiz: ModuleQuiz, answers: QuizAnswerMap): QuizGrade {
  const details = quiz.questions.map((question) => gradeQuestion(question, answers[question.id] ?? null))
  const correct = details.filter((item) => item.correct).length
  const total = quiz.questions.length
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100)

  return {
    moduleId: quiz.moduleId,
    total,
    correct,
    percent,
    passed: percent >= quiz.passPercent,
    details,
  }
}

function gradeQuestion(question: QuizQuestion, selectedOptionId: string | null): GradedQuestion {
  return {
    questionId: question.id,
    selectedOptionId,
    correct: selectedOptionId === question.correctOptionId,
    explanation: question.explanation,
  }
}

export function unansweredQuestionIds(quiz: ModuleQuiz, answers: QuizAnswerMap): string[] {
  return quiz.questions.filter((question) => !answers[question.id]).map((question) => question.id)
}
