export const UNIVERSAL_EMOTIONS = [
  'alegria',
  'tristeza',
  'miedo',
  'ira',
  'sorpresa',
  'asco',
  'desprecio',
] as const

export type UniversalEmotion = (typeof UNIVERSAL_EMOTIONS)[number]

export const EMOTION_LABELS: Record<UniversalEmotion, string> = {
  alegria: 'Alegría',
  tristeza: 'Tristeza',
  miedo: 'Miedo',
  ira: 'Ira',
  sorpresa: 'Sorpresa',
  asco: 'Asco',
  desprecio: 'Desprecio',
}

export interface FaceStimulus {
  id: string
  emotion: UniversalEmotion
  description: string
  facsHint: string
}

export interface ClusterExercise {
  id: string
  baseline: string
  observation: string
  options: Array<{ id: string; text: string }>
  correctOptionId: string
  explanation: string
}

export function scoreEmotionGuess(stimulus: FaceStimulus, guess: UniversalEmotion): boolean {
  return stimulus.emotion === guess
}

export function scoreClusterChoice(exercise: ClusterExercise, optionId: string): boolean {
  return exercise.correctOptionId === optionId
}

export function emotionAccuracy(correct: number, total: number): number {
  if (total === 0) return 0
  return Math.round((correct / total) * 100)
}
