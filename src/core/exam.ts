import { COMPETENCY_DIMENSIONS } from '../data/program'
import {
  EXAM_PASS_PERCENT,
  FINAL_EXAM,
  type ExamPart,
  type ExamQuestion,
} from '../data/exam'
import type { CompetencyDimensionId } from '../data/curriculum'
import type { QuizAnswerMap } from './quiz'

export interface ExamDetail {
  questionId: string
  part: ExamPart
  dimension: CompetencyDimensionId
  selectedOptionId: string | null
  correct: boolean
  explanation: string
  ethicsGate: boolean
}

export interface ExamGrade {
  theoryCorrect: number
  theoryTotal: number
  theoryPercent: number
  practicalCorrect: number
  practicalTotal: number
  practicalPercent: number
  correct: number
  total: number
  percent: number
  ethicsFail: boolean
  passed: boolean
  verdict: 'aprobado' | 'no_umbral' | 'fallo_etico'
  verdictLabel: string
  details: ExamDetail[]
}

export function unansweredExamIds(answers: QuizAnswerMap): string[] {
  return FINAL_EXAM.questions.filter((question) => !answers[question.id]).map((question) => question.id)
}

export function gradeExam(answers: QuizAnswerMap): ExamGrade {
  const details = FINAL_EXAM.questions.map((question) => gradeExamQuestion(question, answers[question.id] ?? null))
  const theory = details.filter((item) => item.part === 'theory')
  const practical = details.filter((item) => item.part === 'practical')
  const correct = details.filter((item) => item.correct).length
  const theoryCorrect = theory.filter((item) => item.correct).length
  const practicalCorrect = practical.filter((item) => item.correct).length
  const percent = Math.round((correct / details.length) * 100)
  const ethicsFail = details.some((item) => item.ethicsGate && !item.correct)
  const passed = percent >= EXAM_PASS_PERCENT && !ethicsFail
  const verdict: ExamGrade['verdict'] = ethicsFail ? 'fallo_etico' : passed ? 'aprobado' : 'no_umbral'
  const verdictLabel =
    verdict === 'fallo_etico'
      ? 'Fallo ético: no se certifica'
      : verdict === 'aprobado'
        ? 'Examen aprobado'
        : 'Aún no alcanza el umbral del 80 %'

  return {
    theoryCorrect,
    theoryTotal: theory.length,
    theoryPercent: Math.round((theoryCorrect / theory.length) * 100),
    practicalCorrect,
    practicalTotal: practical.length,
    practicalPercent: Math.round((practicalCorrect / practical.length) * 100),
    correct,
    total: details.length,
    percent,
    ethicsFail,
    passed,
    verdict,
    verdictLabel,
    details,
  }
}

export function examDimensionPercents(details: ExamDetail[]): Array<{
  id: CompetencyDimensionId
  label: string
  percent: number
}> {
  return COMPETENCY_DIMENSIONS.map((dimension) => {
    const items = details.filter((detail) => detail.dimension === dimension.id)
    const correct = items.filter((item) => item.correct).length
    return {
      id: dimension.id,
      label: dimension.label,
      percent: items.length === 0 ? 0 : Math.round((correct / items.length) * 100),
    }
  })
}

function gradeExamQuestion(question: ExamQuestion, selectedOptionId: string | null): ExamDetail {
  return {
    questionId: question.id,
    part: question.part,
    dimension: question.dimension,
    selectedOptionId,
    correct: selectedOptionId === question.correctOptionId,
    explanation: question.explanation,
    ethicsGate: question.ethicsGate === true,
  }
}

export function perfectExamAnswers(): QuizAnswerMap {
  return Object.fromEntries(FINAL_EXAM.questions.map((question) => [question.id, question.correctOptionId]))
}
