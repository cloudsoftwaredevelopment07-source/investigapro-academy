import { create } from 'zustand'
import type { AssociationMatrix, EvidenceBoard, TimelineBoard } from '../core/organization'
import { loadBoard, loadMatrix, loadTimeline, saveBoard, saveMatrix, saveTimeline } from '../core/organizationStore'

interface OrganizationState {
  board: EvidenceBoard | null
  timeline: TimelineBoard | null
  matrix: AssociationMatrix | null
  loaded: boolean
  loadAll: () => Promise<void>
  persistBoard: (board: EvidenceBoard) => Promise<void>
  persistTimeline: (timeline: TimelineBoard) => Promise<void>
  persistMatrix: (matrix: AssociationMatrix) => Promise<void>
}

export const useOrganizationStore = create<OrganizationState>((set) => ({
  board: null,
  timeline: null,
  matrix: null,
  loaded: false,
  loadAll: async () => {
    const [board, timeline, matrix] = await Promise.all([loadBoard(), loadTimeline(), loadMatrix()])
    set({ board, timeline, matrix, loaded: true })
  },
  persistBoard: async (board) => {
    const saved = await saveBoard(board)
    set({ board: saved })
  },
  persistTimeline: async (timeline) => {
    const saved = await saveTimeline(timeline)
    set({ timeline: saved })
  },
  persistMatrix: async (matrix) => {
    const saved = await saveMatrix(matrix)
    set({ matrix: saved })
  },
}))
