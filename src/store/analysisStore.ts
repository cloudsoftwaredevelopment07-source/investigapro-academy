import { create } from 'zustand'
import type { AchMatrix } from '../core/ach'
import type { AssumptionCheck } from '../core/assumptions'
import type { PeaceSession } from '../core/peace'
import { loadAch, loadAssumptions, loadPeace, saveAch, saveAssumptions, savePeace } from '../core/analysisStore'

interface AnalysisState {
  ach: AchMatrix | null
  assumptions: AssumptionCheck | null
  peace: PeaceSession | null
  loaded: boolean
  loadAll: () => Promise<void>
  persistAch: (matrix: AchMatrix) => Promise<void>
  persistAssumptions: (check: AssumptionCheck) => Promise<void>
  persistPeace: (session: PeaceSession) => Promise<void>
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  ach: null,
  assumptions: null,
  peace: null,
  loaded: false,
  loadAll: async () => {
    const [ach, assumptions, peace] = await Promise.all([loadAch(), loadAssumptions(), loadPeace()])
    set({ ach, assumptions, peace, loaded: true })
  },
  persistAch: async (matrix) => {
    const saved = await saveAch(matrix)
    set({ ach: saved })
  },
  persistAssumptions: async (check) => {
    const saved = await saveAssumptions(check)
    set({ assumptions: saved })
  },
  persistPeace: async (session) => {
    const saved = await savePeace(session)
    set({ peace: saved })
  },
}))
