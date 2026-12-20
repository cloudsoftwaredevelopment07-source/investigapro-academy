import { create } from 'zustand'
import type { LessonProgressRecord } from '../core/db'
import {
  listLessonProgress,
  markLessonCompleted,
  markLessonStarted,
  summarizeOverallProgress,
} from '../core/progress'

interface ProgressState {
  records: LessonProgressRecord[]
  loaded: boolean
  lastLessonId: string | null
  loadProgress: () => Promise<void>
  startLesson: (lessonId: string) => Promise<void>
  completeLesson: (lessonId: string) => Promise<void>
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  records: [],
  loaded: false,
  lastLessonId: null,
  loadProgress: async () => {
    const records = await listLessonProgress()
    const latest = [...records].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
    set({
      records,
      loaded: true,
      lastLessonId: latest?.lessonId ?? get().lastLessonId,
    })
  },
  startLesson: async (lessonId: string) => {
    await markLessonStarted(lessonId)
    await get().loadProgress()
    set({ lastLessonId: lessonId })
  },
  completeLesson: async (lessonId: string) => {
    await markLessonCompleted(lessonId)
    await get().loadProgress()
    set({ lastLessonId: lessonId })
  },
}))

export function selectOverallProgress(records: LessonProgressRecord[]) {
  return summarizeOverallProgress(records)
}
