import { create } from 'zustand'
import type { LabId, LabResultRecord } from '../core/db'
import { listLabResults, saveLabResult } from '../core/labStore'

interface LabState {
  results: LabResultRecord[]
  loaded: boolean
  loadResults: () => Promise<void>
  recordResult: (labId: LabId, scorePercent: number, summary: string) => Promise<LabResultRecord>
}

export const useLabStore = create<LabState>((set, get) => ({
  results: [],
  loaded: false,
  loadResults: async () => {
    const results = await listLabResults()
    set({ results, loaded: true })
  },
  recordResult: async (labId, scorePercent, summary) => {
    const record = await saveLabResult(labId, scorePercent, summary)
    await get().loadResults()
    return record
  },
}))
