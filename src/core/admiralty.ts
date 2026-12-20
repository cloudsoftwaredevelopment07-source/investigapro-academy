export const RELIABILITY_GRADES = ['A', 'B', 'C', 'D', 'E', 'F'] as const
export const CREDIBILITY_GRADES = ['1', '2', '3', '4', '5', '6'] as const

export type ReliabilityGrade = (typeof RELIABILITY_GRADES)[number]
export type CredibilityGrade = (typeof CREDIBILITY_GRADES)[number]

export interface AdmiraltyGrade {
  reliability: ReliabilityGrade
  credibility: CredibilityGrade
}

export interface AdmiraltyExercise {
  id: string
  title: string
  sourceDescription: string
  informationDescription: string
  expected: AdmiraltyGrade
  rationale: string
}

export const RELIABILITY_LABELS: Record<ReliabilityGrade, string> = {
  A: 'Completamente fiable',
  B: 'Usualmente fiable',
  C: 'Bastante fiable',
  D: 'No usualmente fiable',
  E: 'No fiable',
  F: 'La fiabilidad no puede juzgarse',
}

export const CREDIBILITY_LABELS: Record<CredibilityGrade, string> = {
  '1': 'Confirmado por otras fuentes independientes',
  '2': 'Probablemente cierto',
  '3': 'Posiblemente cierto',
  '4': 'Dudoso',
  '5': 'Improbable',
  '6': 'La verdad no puede juzgarse',
}

export function formatAdmiralty(grade: AdmiraltyGrade): string {
  return `${grade.reliability}${grade.credibility}`
}

export function gradeAdmiraltyExercise(
  exercise: AdmiraltyExercise,
  answer: AdmiraltyGrade,
): { correct: boolean; expectedCode: string; givenCode: string; rationale: string } {
  const expectedCode = formatAdmiralty(exercise.expected)
  const givenCode = formatAdmiralty(answer)
  return {
    correct: expectedCode === givenCode,
    expectedCode,
    givenCode,
    rationale: exercise.rationale,
  }
}

export function isReliabilityGrade(value: string): value is ReliabilityGrade {
  return (RELIABILITY_GRADES as readonly string[]).includes(value)
}

export function isCredibilityGrade(value: string): value is CredibilityGrade {
  return (CREDIBILITY_GRADES as readonly string[]).includes(value)
}
