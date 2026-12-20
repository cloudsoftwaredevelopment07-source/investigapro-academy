import { create } from 'zustand'
import { DEFAULT_STUDY_PATH, type StudyPathId } from '../data/paths'
import { loadStudyPath, saveStudyPath } from '../core/pathStore'

interface PathState {
  pathId: StudyPathId
  loaded: boolean
  loadPath: () => Promise<void>
  selectPath: (pathId: StudyPathId) => Promise<void>
}

export const usePathStore = create<PathState>((set) => ({
  pathId: DEFAULT_STUDY_PATH,
  loaded: false,
  loadPath: async () => {
    const pathId = await loadStudyPath()
    set({ pathId, loaded: true })
  },
  selectPath: async (pathId) => {
    const saved = await saveStudyPath(pathId)
    set({ pathId: saved, loaded: true })
  },
}))
