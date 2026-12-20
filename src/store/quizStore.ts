import { create } from 'zustand'
import type { QuizAttemptRecord } from '../core/db'
import { listQuizAttempts, submitModuleQuiz } from '../core/quizStore'
import type { QuizAnswerMap } from '../core/quiz'

interface QuizState {
  attempts: QuizAttemptRecord[]
  loaded: boolean
  loadAttempts: () => Promise<void>
  submitQuiz: (moduleId: string, answers: QuizAnswerMap) => Promise<QuizAttemptRecord>
}

export const useQuizStore = create<QuizState>((set, get) => ({
  attempts: [],
  loaded: false,
  loadAttempts: async () => {
    const attempts = await listQuizAttempts()
    set({ attempts, loaded: true })
  },
  submitQuiz: async (moduleId, answers) => {
    const record = await submitModuleQuiz(moduleId, answers)
    await get().loadAttempts()
    return record
  },
}))
