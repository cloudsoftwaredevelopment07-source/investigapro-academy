import { create } from 'zustand'
import { ACADEMY_NAME } from '../data/program'
import { openLocalStore, readMeta, writeMeta } from '../core/db'

export type PersistenceStatus = 'idle' | 'opening' | 'ready' | 'error'

interface AcademyState {
  academyName: string
  persistence: PersistenceStatus
  lastOpenedAt: string | null
  errorMessage: string | null
  initializeLocalAcademy: () => Promise<void>
}

export const useAcademyStore = create<AcademyState>((set) => ({
  academyName: ACADEMY_NAME,
  persistence: 'idle',
  lastOpenedAt: null,
  errorMessage: null,
  initializeLocalAcademy: async () => {
    set({ persistence: 'opening', errorMessage: null })
    try {
      await openLocalStore()
      const previous = await readMeta('lastOpenedAt')
      const now = new Date().toISOString()
      await writeMeta('lastOpenedAt', now)
      await writeMeta('academyName', ACADEMY_NAME)
      set({
        persistence: 'ready',
        lastOpenedAt: previous ?? now,
        errorMessage: null,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo abrir el almacén local'
      set({ persistence: 'error', errorMessage: message })
    }
  },
}))
