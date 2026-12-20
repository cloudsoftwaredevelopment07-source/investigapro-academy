import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import {
  markLessonCompleted,
  markLessonStarted,
  summarizeModuleProgress,
  summarizeOverallProgress,
} from '../core/progress'
import { useProgressStore } from '../store/progressStore'

describe('progreso local de lecciones', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
    useProgressStore.setState({
      records: [],
      loaded: false,
      lastLessonId: null,
    })
  })

  it('marca una lección en curso y luego completada en IndexedDB', async () => {
    await markLessonStarted('m1-l1')
    const started = await db.lessonProgress.get('m1-l1')
    expect(started?.status).toBe('in_progress')

    await markLessonCompleted('m1-l1')
    const completed = await db.lessonProgress.get('m1-l1')
    expect(completed?.status).toBe('completed')
    expect(completed?.moduleId).toBe('m1')
    expect(completed?.completedAt).toBeTruthy()
  })

  it('resume el progreso del módulo y del currículo completo', async () => {
    await markLessonCompleted('m1-l1')
    await markLessonCompleted('m1-l2')
    const records = await db.lessonProgress.toArray()

    const moduleSummary = summarizeModuleProgress('m1', records)
    expect(moduleSummary.totalLessons).toBe(4)
    expect(moduleSummary.completedLessons).toBe(2)
    expect(moduleSummary.percent).toBe(50)

    const overall = summarizeOverallProgress(records)
    expect(overall.completedLessons).toBe(2)
    expect(overall.totalLessons).toBeGreaterThanOrEqual(30)
    expect(overall.percent).toBeGreaterThan(0)
  })

  it('hidrata el store Zustand desde Dexie', async () => {
    await markLessonCompleted('m2-l3')
    await useProgressStore.getState().loadProgress()

    const state = useProgressStore.getState()
    expect(state.loaded).toBe(true)
    expect(state.records).toHaveLength(1)
    expect(state.lastLessonId).toBe('m2-l3')
  })
})
