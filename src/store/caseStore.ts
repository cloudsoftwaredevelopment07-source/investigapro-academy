import { create } from 'zustand'
import { createEmptyRun, type CaseRun } from '../core/cases'
import { loadAllCaseRuns, saveCaseRun } from '../core/caseStore'
import { PROGRESSIVE_CASES } from '../data/cases'

interface CaseState {
  runs: CaseRun[]
  loaded: boolean
  loadAll: () => Promise<void>
  persistRun: (run: CaseRun) => Promise<void>
}

export const useCaseStore = create<CaseState>((set) => ({
  runs: PROGRESSIVE_CASES.map((item) => createEmptyRun(item.id)),
  loaded: false,
  loadAll: async () => {
    const runs = await loadAllCaseRuns()
    set({ runs, loaded: true })
  },
  persistRun: async (run) => {
    const saved = await saveCaseRun(run)
    set((state) => {
      const others = state.runs.filter((item) => item.caseId !== saved.caseId)
      return { runs: [...others, saved] }
    })
  },
}))
