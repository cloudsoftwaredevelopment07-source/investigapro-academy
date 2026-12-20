import { describe, expect, it } from 'vitest'
import { isModuleUnlockedInPath, moduleCleared, pathProgress } from '../core/paths'
import type { LessonProgressRecord, QuizAttemptRecord } from '../core/db'

function completedLessons(moduleId: string, count: number): LessonProgressRecord[] {
  return Array.from({ length: count }, (_, index) => ({
    lessonId: `${moduleId}-l${index + 1}`,
    moduleId,
    status: 'completed' as const,
    updatedAt: '2026-03-12T00:00:00.000Z',
    completedAt: '2026-03-12T00:00:00.000Z',
  }))
}

function passedQuiz(moduleId: string): QuizAttemptRecord {
  return {
    id: `quiz-${moduleId}`,
    moduleId,
    percent: 100,
    correct: 5,
    total: 5,
    passed: true,
    submittedAt: '2026-03-12T00:00:00.000Z',
    details: [],
  }
}

describe('rutas de estudio y desbloqueo', () => {
  it('desbloquea solo el primer módulo de cada ruta', () => {
    expect(isModuleUnlockedInPath('m1', 'integral', [], [])).toBe(true)
    expect(isModuleUnlockedInPath('m2', 'integral', [], [])).toBe(false)
    expect(isModuleUnlockedInPath('m5', 'avanzado', [], [])).toBe(true)
    expect(isModuleUnlockedInPath('m6', 'avanzado', [], [])).toBe(false)
    expect(isModuleUnlockedInPath('m1', 'avanzado', [], [])).toBe(false)
    expect(isModuleUnlockedInPath('m5', 'fundamentos', [], [])).toBe(false)
  })

  it('comparte progreso: completar M1 en Fundamentos desbloquea M2 también en Integral', () => {
    const records = completedLessons('m1', 4)
    expect(moduleCleared('m1', records, [])).toBe(true)
    expect(isModuleUnlockedInPath('m2', 'fundamentos', records, [])).toBe(true)
    expect(isModuleUnlockedInPath('m2', 'integral', records, [])).toBe(true)
    expect(isModuleUnlockedInPath('m3', 'integral', records, [])).toBe(false)
  })

  it('también desbloquea con un quiz aprobado aunque falten lecciones', () => {
    expect(isModuleUnlockedInPath('m2', 'integral', [], [passedQuiz('m1')])).toBe(true)
    const progress = pathProgress('avanzado', completedLessons('m5', 5), [])
    expect(progress.unlocked).toBe(2)
    expect(progress.cleared).toBe(1)
    expect(progress.total).toBe(4)
  })
})
