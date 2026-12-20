import { db } from './db'
import { DEFAULT_STUDY_PATH, isStudyPathId, type StudyPathId } from '../data/paths'

const PREFERENCE_ID = 'current'

export async function loadStudyPath(): Promise<StudyPathId> {
  const stored = await db.studyPreferences.get(PREFERENCE_ID)
  if (stored && isStudyPathId(stored.pathId)) return stored.pathId
  return DEFAULT_STUDY_PATH
}

export async function saveStudyPath(pathId: StudyPathId): Promise<StudyPathId> {
  await db.studyPreferences.put({
    id: PREFERENCE_ID,
    pathId,
    updatedAt: new Date().toISOString(),
  })
  return pathId
}
